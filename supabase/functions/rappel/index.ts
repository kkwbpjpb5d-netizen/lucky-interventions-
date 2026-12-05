// Lucky Installations : rappel des heures à 16h (heure de Paris), du lundi au vendredi.
// Lancé par la base (pg_cron) avec une clé gardée dans la base ; envoie un mail à chaque technicien
// qui a travaillé aujourd'hui et n'a pas encore rempli ses heures du jour.
import { createClient } from 'npm:@supabase/supabase-js@2'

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
  const { data: list, error } = await admin.rpc('rappel_heures_liste', { k })
  if (error) return json({ error: error.message }, 500)
  if (list === null) return json({ error: 'Non autorisé' }, 401)
  const rk = Deno.env.get('RESEND_API_KEY')
  if (!rk) return json({ error: 'RESEND_API_KEY manquante' }, 500)
  const from = Deno.env.get('MAIL_FROM') || 'Lucky Installations <onboarding@resend.dev>'
  const { data: S } = await admin.from('settings').select('email,copie_globale').eq('id', 1).maybeSingle()
  const allcc = String(S?.copie_globale ?? 'exploitation@lucky-installations.fr').split(/[;,\s]+/).map((e) => e.trim().toLowerCase()).filter((e) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(e))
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
        body: JSON.stringify({ from, to: [t.email], ...(allcc.filter((e) => e !== String(t.email).toLowerCase()).length ? { cc: allcc.filter((e) => e !== String(t.email).toLowerCase()) } : {}), subject: `⏰ ${t.name}, pensez à remplir vos heures du jour`, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
      })
      out.push({ name: t.name, ok: res.ok })
    } catch (e) { out.push({ name: t.name, ok: false, error: (e as Error).message }) }
  }
  return json({ ok: true, sent: out })
})
