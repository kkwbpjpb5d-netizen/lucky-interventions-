// Lucky Installations : le bureau change le mot de passe d'un compte de l'équipe (mot de passe oublié).
// Le mot de passe est tapé dans l'application par le bureau ; il n'est ni stocké ni renvoyé.
import { withSupabase } from 'npm:@supabase/server@1.10.0'

const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json' } })

export default {
  fetch: withSupabase({ auth: 'user' }, async (r: Request, ctx: any) => {
    if (r.method !== 'POST') return json({ error: 'Méthode non autorisée' }, 405)
    try {
      const sb = ctx.supabase
      const { data: me } = await sb.from('profiles').select('role').eq('id', ctx.userClaims?.id).maybeSingle()
      if (me?.role !== 'bureau') return json({ error: 'Réservé au bureau.' }, 403)
      const body = await r.json().catch(() => ({}))
      const id = String(body.user_id || ''), pw = String(body.password || '')
      if (!/^[0-9a-f-]{36}$/i.test(id)) return json({ error: 'Compte inconnu.' }, 400)
      if (pw.length < 8) return json({ error: 'Le mot de passe doit faire au moins 8 caractères.' }, 400)
      // le compte doit faire partie de l'équipe
      const { data: prof } = await sb.from('profiles').select('id,name').eq('id', id).maybeSingle()
      if (!prof) return json({ error: 'Compte introuvable dans l\'équipe.' }, 404)
      const { error } = await ctx.supabaseAdmin.auth.admin.updateUserById(id, { password: pw })
      if (error) return json({ error: /weak|pwned|short/i.test(error.message) ? 'Mot de passe trop simple : choisissez-en un plus long ou moins courant.' : error.message }, 400)
      return json({ ok: true, name: prof.name })
    } catch (e) {
      console.error(e)
      return json({ error: (e as Error)?.message || String(e) }, 500)
    }
  }),
}
