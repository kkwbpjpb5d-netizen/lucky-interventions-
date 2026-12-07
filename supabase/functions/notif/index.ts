// Lucky Installations : notification sur le téléphone des techniciens quand le bureau leur envoie
// un programme ou leur ajoute une intervention. Réservé au bureau.
import { createClient } from 'npm:@supabase/supabase-js@2'
import webpush from 'npm:web-push@3.6.7'

const APP = 'https://kkwbpjpb5d-netizen.github.io/lucky-interventions-/'
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' }
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, 'Content-Type': 'application/json' } })
const JOURS = ['dim.', 'lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.']
const ld = (s: string) => { const [y, m, d] = s.split('-').map(Number); return `${JOURS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]} ${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}` }

Deno.serve(async (r) => {
  if (r.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (r.method !== 'POST') return json({ error: 'Méthode non autorisée' }, 405)
  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } })
  const token = (r.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '')
  const { data: u } = await admin.auth.getUser(token)
  if (!u?.user) return json({ error: 'Non connecté' }, 401)
  const { data: me } = await admin.from('profiles').select('role').eq('id', u.user.id).maybeSingle()
  if (me?.role !== 'bureau') return json({ error: 'Réservé au bureau.' }, 403)
  const body = await r.json().catch(() => ({})) as { job_ids?: string[]; mode?: string }
  const ids = (Array.isArray(body.job_ids) ? body.job_ids : []).map(String).slice(0, 300)
  if (!ids.length) return json({ error: 'Aucune intervention.' }, 400)
  const { data: v } = await admin.rpc('vapid_admin')
  if (!v?.pub) return json({ error: 'Notifications pas prêtes' }, 500)
  webpush.setVapidDetails(APP, v.pub, v.priv)
  const { data: jobs } = await admin.from('jobs').select('id,tech_id,date,time,client_id').in('id', ids)
  const byT: Record<string, { date: string; time: string; client_id: string }[]> = {}
  for (const j of jobs || []) if (j.tech_id) (byT[j.tech_id] = byT[j.tech_id] || []).push(j)
  const out: unknown[] = []
  for (const [tid, js] of Object.entries(byT)) {
    const { data: p } = await admin.from('profiles').select('name,role').eq('id', tid).maybeSingle()
    if (!p || p.role !== 'tech') continue
    js.sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')))
    let title: string, txt: string
    if (body.mode === 'one' && js.length === 1) {
      const { data: c } = await admin.from('clients').select('rs,ville').eq('id', js[0].client_id).maybeSingle()
      title = '📅 Nouvelle intervention'
      txt = `Bonjour ${p.name}, une intervention a été ajoutée à votre programme : ${c?.rs || ''}${c?.ville ? ' (' + c.ville + ')' : ''}, ${ld(js[0].date)}${js[0].time ? ' vers ' + String(js[0].time).slice(0, 5).replace(':', 'h') : ''}.`
    } else {
      const d0 = js[0].date, d1 = js[js.length - 1].date
      title = '📅 Nouveau programme'
      txt = `Bonjour ${p.name}, votre programme est arrivé : ${js.length} intervention${js.length > 1 ? 's' : ''} ${d0 === d1 ? 'le ' + ld(d0) : `du ${ld(d0)} au ${ld(d1)}`}. Ouvrez l'appli pour le voir.`
    }
    const { data: subs } = await admin.from('push_subs').select('endpoint,sub').eq('user_id', tid)
    let ok = false
    for (const s of subs || []) {
      try { await webpush.sendNotification(s.sub, JSON.stringify({ title, body: txt, url: APP + '?go=prog', tag: 'prog-' + Date.now() }), { TTL: 24 * 3600, urgency: 'high' }); ok = true }
      catch (e) { const c = (e as { statusCode?: number }).statusCode; if (c === 404 || c === 410) await admin.from('push_subs').delete().eq('endpoint', s.endpoint) }
    }
    out.push({ name: p.name, ok })
  }
  return json({ ok: true, sent: out })
})
