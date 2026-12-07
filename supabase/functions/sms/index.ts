// Lucky Installations : prévient les clients par SMS de leur rendez-vous (réservé au bureau).
// Secret à créer dans Supabase : BREVO_API_KEY. Facultatif : SMS_SENDER (11 lettres maximum, ex. LUCKY).
import { withSupabase } from 'npm:@supabase/server@1.10.0'

const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json' } })
const TEL = '03 89 45 72 23'
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']

// premier numéro de portable français de la fiche, au format international (33612345678)
export function mobile(tel: unknown) {
  for (const part of String(tel || '').split(/[\/;,]|\s{2,}/)) {
    const d = part.replace(/[^\d+]/g, '').replace(/^\+?33/, '0').replace(/^0033/, '0')
    if (/^0[67]\d{8}$/.test(d)) return '33' + d.slice(1)
  }
  const all = String(tel || '').replace(/[^\d+]/g, '')
  const m = all.match(/(?:\+33|0033|0)([67]\d{8})/)
  return m ? '33' + m[1] : ''
}
export const kindOf = (j: any) => j.kind || (/m[eé]tro/i.test(String(j.entrepot || '')) ? 'metro' : 'lucky')
// texte sans accents : un SMS accentué coûte plus cher (70 caractères au lieu de 160)
export function texte(j: any) {
  const [y, m, d] = String(j.date).split('-').map(Number)
  const jr = JOURS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]
  const h = String(j.time || '').slice(0, 5)
  const quand = `le ${jr} ${String(d).padStart(2, '0')}/${String(m).padStart(2, '0')}${/^\d\d:\d\d$/.test(h) ? ' vers ' + h.replace(':', 'h').replace(/^0/, '') : ''}`
  const k = kindOf(j)
  if (k === 'lrms') return `Bonjour, ici Lucky Installations, partenaire Metro pour votre livraison. Nous passerons chez vous ${quand}. Une question : ${TEL}`
  if (k === 'metro') return `Bonjour, ici Lucky Installations, technicien SAV Metro. Nous interviendrons chez vous ${quand}. Une question : ${TEL}`
  if (k === 'pv') return `Bonjour, ici Lucky Installations, SAV Metro. Mise en service de vos appareils ${quand}. Une question : ${TEL}`
  return `Bonjour, ici le SAV Lucky Installations. Notre technicien interviendra chez vous ${quand}. Une question : ${TEL}`
}

async function brevo(to: string, content: string) {
  const key = Deno.env.get('BREVO_API_KEY')
  if (!key) throw new Error("La clé SMS (BREVO_API_KEY) n'est pas encore dans les secrets de Supabase.")
  const body = JSON.stringify({ sender: (Deno.env.get('SMS_SENDER') || 'LUCKY').slice(0, 11), recipient: to, content, type: 'transactional' })
  const call = (path: string) => fetch('https://api.brevo.com/v3/transactionalSMS/' + path, { method: 'POST', headers: { 'api-key': key, 'Content-Type': 'application/json', Accept: 'application/json' }, body })
  let r = await call('send')
  if (r.status === 404) r = await call('sms')
  const out = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error('Le service SMS a refusé : ' + (out?.message || r.status))
  return out
}

export default {
  fetch: withSupabase({ auth: 'user' }, async (r: Request, ctx: any) => {
    if (r.method !== 'POST') return json({ error: 'Méthode non autorisée' }, 405)
    try {
      const sb = ctx.supabase
      const { data: me } = await sb.from('profiles').select('role').eq('id', ctx.userClaims?.id).maybeSingle()
      if (me?.role !== 'bureau') return json({ error: 'Réservé au bureau.' }, 403)
      const body = await r.json().catch(() => ({}))
      if (body.test) {
        const to = mobile(body.test)
        if (!to) return json({ error: 'Numéro de portable invalide.' }, 400)
        await brevo(to, 'Lucky Installations : SMS d\'essai. Si vous le recevez, les SMS aux clients fonctionnent.')
        return json({ ok: true })
      }
      const ids = (Array.isArray(body.job_ids) ? body.job_ids : []).map(String).slice(0, 200)
      if (!ids.length) return json({ error: 'Aucune intervention.' }, 400)
      const { data: jobs, error } = await sb.from('jobs').select('*').in('id', ids)
      if (error) throw error
      const cids = [...new Set((jobs || []).map((j: any) => j.client_id))]
      const { data: cls } = cids.length ? await sb.from('clients').select('id,rs,tel').in('id', cids) : { data: [] }
      const cl = (id: string) => (cls || []).find((c: any) => c.id === id) || {}
      // une équipe a la même intervention en double : un seul SMS par client et par jour
      const groups = new Map<string, any[]>()
      for (const j of jobs || []) { const k = j.client_id + '|' + j.date; groups.set(k, [...(groups.get(k) || []), j]) }
      const results: any[] = []
      for (const g of groups.values()) {
        const j = g.sort((a: any, b: any) => String(a.time || '').localeCompare(String(b.time || '')))[0]
        const c: any = cl(j.client_id), to = mobile(c.tel)
        const res: any = { job_ids: g.map((x: any) => x.id), client: c.rs || '' }
        if (!to) { results.push({ ...res, ok: false, error: c.tel ? 'Pas de portable dans la fiche (fixe seulement)' : 'Pas de téléphone dans la fiche' }); continue }
        try {
          await brevo(to, texte(j))
          const at = new Date().toISOString()
          await sb.from('jobs').update({ sms_at: at }).in('id', res.job_ids)
          results.push({ ...res, ok: true, at })
        } catch (x) { results.push({ ...res, ok: false, error: (x as Error).message }) }
      }
      return json({ ok: true, results })
    } catch (e) {
      console.error(e)
      return json({ error: (e as Error)?.message || String(e) }, 500)
    }
  }),
}
