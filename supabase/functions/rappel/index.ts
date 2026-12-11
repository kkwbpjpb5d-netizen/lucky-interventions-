// Lucky Installations : rappel des heures à 16h (heure de Paris), du lundi au vendredi.
// Lancé par la base (pg_cron) avec une clé gardée dans la base ; envoie un mail à chaque technicien
// qui a travaillé aujourd'hui et n'a pas encore rempli ses heures du jour.
// À 19h30 (mode « push ») : notification sur le téléphone des techniciens qui n'ont toujours pas rempli leurs heures,
// et de ceux qui ont oublié d'envoyer un rapport d'une intervention de leur programme.
import { createClient } from 'npm:@supabase/supabase-js@2'
import webpush from 'npm:web-push@3.6.7'

const APP = 'https://kkwbpjpb5d-netizen.github.io/lucky-interventions-/'
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json' } })
const esc = (s: unknown) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

Deno.serve(async (r) => {
  if (r.method !== 'POST') return json({ error: 'Méthode non autorisée' }, 405)
  const k = r.headers.get('x-rappel') || ''
  if (!k) return json({ error: 'Non autorisé' }, 401)
  const url = Deno.env.get('SUPABASE_URL')!
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
  const admin = createClient(url, key, { auth: { persistSession: false } })
  const body = await r.json().catch(() => ({})) as { mode?: string }
  if (body.mode === 'demain') {
    // 19h : chaque technicien reçoit son programme du lendemain (rien n'est envoyé au moment où le bureau le prépare)
    const { data: list, error } = await admin.rpc('rappel_demain_liste', { k })
    if (error) return json({ error: error.message }, 500)
    if (list === null) return json({ error: 'Non autorisé' }, 401)
    const { data: v } = await admin.rpc('vapid_get', { k })
    if (!v) return json({ error: 'Notifications pas prêtes' }, 500)
    webpush.setVapidDetails(APP, v.pub, v.priv)
    const hh = (t: string) => (t ? String(t).slice(0, 5).replace(':', 'h') : '')
    const dm = (s: string) => (s ? s.slice(8, 10) + '/' + s.slice(5, 7) : '')
    const out: unknown[] = []
    for (const t of (list || []) as { id: string; name: string; jobs: { time: string; rs: string; ville: string; fin: string | null; debut: string }[] }[]) {
      const lst = t.jobs.map((j) => `${hh(j.time) ? hh(j.time) + ' ' : ''}${j.rs || 'client'}${j.ville ? ' (' + j.ville + ')' : ''}${j.fin && j.fin !== j.debut ? ` – chantier du ${dm(j.debut)} au ${dm(j.fin)}` : ''}`)
      const n = lst.length
      const txt = `Bonjour ${t.name}, demain : ${n} intervention${n > 1 ? 's' : ''}. ${lst.slice(0, 4).join(' · ')}${n > 4 ? '…' : ''}`
      const { data: subs } = await admin.from('push_subs').select('endpoint,sub').eq('user_id', t.id)
      let ok = false
      for (const s of subs || []) {
        try { await webpush.sendNotification(s.sub, JSON.stringify({ title: '📅 Votre programme de demain', body: txt, url: APP + '?go=prog', tag: 'demain' }), { TTL: 12 * 3600, urgency: 'high' }); ok = true }
        catch (e) { const c = (e as { statusCode?: number }).statusCode; if (c === 404 || c === 410) await admin.from('push_subs').delete().eq('endpoint', s.endpoint) }
      }
      out.push({ name: t.name, n, ok })
    }
    return json({ ok: true, sent: out })
  }
  if (body.mode === 'init' || body.mode === 'push') {
    // clés de notification (VAPID) : créées une seule fois ici, gardées dans la base
    const { data: list, error } = await admin.rpc('rappel_heures_liste', { k })
    if (error) return json({ error: error.message }, 500)
    if (list === null) return json({ error: 'Non autorisé' }, 401)
    let { data: v } = await admin.rpc('vapid_get', { k })
    if (!v) {
      const g = webpush.generateVAPIDKeys()
      await admin.rpc('vapid_set', { k, p: g.publicKey, s: g.privateKey })
      v = (await admin.rpc('vapid_get', { k })).data
    }
    if (body.mode === 'init') return json({ ok: true, ready: !!v })
    webpush.setVapidDetails(APP, v.pub, v.priv)
    const out: unknown[] = []
    const send = async (id: string, name: string, what: string, m: Record<string, string>) => {
      const { data: subs } = await admin.from('push_subs').select('endpoint,sub').eq('user_id', id)
      for (const s of subs || []) {
        try { await webpush.sendNotification(s.sub, JSON.stringify(m), { TTL: 4 * 3600, urgency: 'high' }); out.push({ name, what, ok: true }) }
        catch (e) {
          const c = (e as { statusCode?: number }).statusCode
          if (c === 404 || c === 410) await admin.from('push_subs').delete().eq('endpoint', s.endpoint)
          out.push({ name, what, ok: false, code: c })
        }
      }
      if (!(subs || []).length) out.push({ name, what, ok: false, why: 'notifications pas activées' })
    }
    for (const t of (list || []) as { id: string; name: string }[]) {
      await send(t.id, t.name, 'heures', { title: '⏰ Heures de la journée', body: `Bonjour ${t.name}, merci de nous envoyer les heures de la journée.`, url: APP + '?go=heures', tag: 'heures' })
    }
    // rapports oubliés : interventions du programme (7 derniers jours) sans rapport envoyé
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date())
    const { data: rl } = await admin.rpc('rappel_rapports_liste', { k })
    for (const t of (rl || []) as { id: string; name: string; jobs: { date: string; rs: string }[] }[]) {
      const lst = t.jobs.map((j) => `${j.rs}${j.date === today ? '' : ` (${j.date.slice(8, 10)}/${j.date.slice(5, 7)})`}`)
      const n = lst.length
      const body = `Bonjour ${t.name}, ${n > 1 ? `${n} rapports n'ont pas été envoyés` : "un rapport n'a pas été envoyé"} : ${lst.slice(0, 5).join(', ')}${n > 5 ? '…' : ''}. Merci de les envoyer.`.replace('Merci de les envoyer', n > 1 ? 'Merci de les envoyer' : "Merci de l'envoyer")
      await send(t.id, t.name, 'rapports', { title: '📝 Rapport oublié', body, url: APP + '?go=prog', tag: 'rapports' })
    }
    return json({ ok: true, sent: out })
  }
  const { data: list, error } = await admin.rpc('rappel_heures_liste', { k })
  if (error) return json({ error: error.message }, 500)
  if (list === null) return json({ error: 'Non autorisé' }, 401)
  const rk = Deno.env.get('RESEND_API_KEY')
  if (!rk) return json({ error: 'RESEND_API_KEY manquante' }, 500)
  const from = Deno.env.get('MAIL_FROM') || 'Lucky Installations <onboarding@resend.dev>'
  const { data: S } = await admin.from('settings').select('email').eq('id', 1).maybeSingle()
  const replyTo = String(S?.email || '').split(/[;,]/)[0].trim()
  const out: unknown[] = []
  for (const t of list as { name: string; email: string }[]) {
    const html = `<!doctype html><html><body style="margin:0;background:#f3f3f1;font-family:Arial,Helvetica,sans-serif;color:#111"><div style="max-width:520px;margin:0 auto;padding:20px">
<div style="background:#111;color:#fff;padding:14px 18px;border-radius:8px 8px 0 0"><div style="font-size:11px;font-weight:bold">Installations</div><div style="font-size:24px;font-weight:900;font-style:italic">Lucky</div></div>
<div style="background:#fff;border:1px solid #ddd;border-top:0;padding:18px;border-radius:0 0 8px 8px">
<h1 style="font-size:19px;margin:0 0 12px">⏰ Pensez à vos heures, ${esc(t.name)}</h1>
<p style="font-size:15px;margin:0 0 16px">Vos heures d'aujourd'hui ne sont pas encore complètes (arrivée et fin de journée). Remplissez-les dans l'application, rubrique <b>Heures</b> : ça prend 10 secondes.</p>
<p style="margin:0"><a href="${APP}" style="display:inline-block;background:#ffd400;color:#111;font-weight:bold;text-decoration:none;padding:12px 18px;border-radius:8px">Ouvrir l'application</a></p>
</div><p style="font-size:11px;color:#888;text-align:center">Rappel automatique envoyé à 16h les jours travaillés</p></div></body></html>`
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST', headers: { Authorization: `Bearer ${rk}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ from, to: [t.email], subject: `⏰ ${t.name}, pensez à remplir vos heures du jour`, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
      })
      out.push({ name: t.name, ok: res.ok })
    } catch (e) { out.push({ name: t.name, ok: false, error: (e as Error).message }) }
  }
  return json({ ok: true, sent: out })
})
