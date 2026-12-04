// Lucky Installations : envoi par mail d'un bon d'intervention (PDF + photos + tickets)
// ou d'un ticket de dépense, à l'adresse réglée dans l'application (Réglages).
// Secret à créer dans Supabase : RESEND_API_KEY. Facultatif : MAIL_FROM.
import { withSupabase } from 'npm:@supabase/server@1.10.0'
import { PDFDocument, StandardFonts, rgb } from 'npm:pdf-lib@1.17.1'

const CO = {
  name: 'LUCKY INSTALLATIONS',
  addr: '10 rue des Pyrénées - DIDENHEIM 68350',
  tel: '03 89 45 72 23 - 06 34 84 37 12',
}
const MAX_ATTACH = 30 * 1024 * 1024 // reste sous la limite de 40 Mo du service d'envoi

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}
const json = (o: unknown, status = 200) =>
  new Response(JSON.stringify(o), { status, headers: { ...cors, 'Content-Type': 'application/json' } })

// ---------- petits outils ----------
const num = (v: unknown) => {
  const n = parseFloat(String(v ?? '').replace(',', '.'))
  return isFinite(n) ? n : 0
}
const eurF = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })
const eur = (n: number) => eurF.format(n).replace(/[  ]/g, ' ')
const nb = (n: unknown) => String(n ?? '').padStart(6, '0')
const fd = (s: string) => (s && /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4) : s || '')
const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
// Les polices standard du PDF ne connaissent que l'alphabet latin (WinAnsi)
const WIN = /[\x20-\x7e\xa0-\xff€ŒœŠšŸŽž‘’“”–—…•]/
const clean = (s: unknown) =>
  [...String(s ?? '').replace(/[  ]/g, ' ').replace(/\t/g, ' ')].map((c) => (c === '\n' || WIN.test(c) ? c : '?')).join('')
const b64 = (buf: ArrayBuffer | Uint8Array) => {
  const u = buf instanceof Uint8Array ? buf : new Uint8Array(buf)
  let s = ''
  for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode(...u.subarray(i, i + 0x8000))
  return btoa(s)
}
const ext = (p: string) => (p.split('.').pop() || 'jpg').toLowerCase()
const isJpg = (u: Uint8Array) => u[0] === 0xff && u[1] === 0xd8
const isPng = (u: Uint8Array) => u[0] === 0x89 && u[1] === 0x50
const dataUrlBytes = (d: string) => {
  const m = /^data:image\/png;base64,(.+)$/.exec(d || '')
  if (!m) return null
  return Uint8Array.from(atob(m[1]), (c) => c.charCodeAt(0))
}

type Bon = Record<string, any>
function calc(b: Bon, S: Record<string, any>) {
  const pieces = (b.lignes || []).reduce((s: number, l: any) => s + num(l.q) * num(l.pu), 0)
  const diag = b.diag ? num(S[String(b.diag).toLowerCase()]) : 0
  const km = b.horsZone ? num(b.km) * num(S.km) : 0
  const taux = num(b.taux) || num(S.taux)
  const mo = num(b.temps) * taux
  const prest = diag + km + mo, ht = pieces + prest, tva = (ht * num(S.tva)) / 100, ttc = ht + tva
  return { pieces, diag, km, mo, taux, prest, ht, tva, ttc }
}

// ---------- le PDF du bon, sur le modèle du bon papier ----------
export async function bonPdf(b: Bon, S: Record<string, any>, tech: string, scans: Uint8Array[]) {
  const pdf = await PDFDocument.create()
  pdf.setTitle(`Bon d'intervention N° ${nb(b.num)}`)
  pdf.setAuthor(CO.name)
  const R = await pdf.embedFont(StandardFonts.Helvetica)
  const B = await pdf.embedFont(StandardFonts.HelveticaBold)
  const W = 595.28, H = 841.89, M = 36, CW = W - 2 * M
  const ink = rgb(0.07, 0.07, 0.07), pen = rgb(0.1, 0.2, 0.55), grey = rgb(0.45, 0.45, 0.45), line = rgb(0.75, 0.75, 0.75)
  let page = pdf.addPage([W, H])
  let y = H - M
  const ensure = (h: number) => {
    if (y - h < M + 34) { page = pdf.addPage([W, H]); y = H - M }
  }
  const t = (x: number, yy: number, s: unknown, size = 9, f = R, color = ink) =>
    page.drawText(clean(s), { x, y: yy, size, font: f, color })
  const wrap = (s: unknown, width: number, size = 9, f = R) => {
    const out: string[] = []
    for (const para of clean(s).split('\n')) {
      let cur = ''
      for (const w of para.split(/ +/)) {
        const tr = cur ? cur + ' ' + w : w
        if (f.widthOfTextAtSize(tr, size) <= width) cur = tr
        else {
          if (cur) out.push(cur)
          let piece = w
          while (f.widthOfTextAtSize(piece, size) > width) {
            let k = piece.length
            while (k > 1 && f.widthOfTextAtSize(piece.slice(0, k), size) > width) k--
            out.push(piece.slice(0, k)); piece = piece.slice(k)
          }
          cur = piece
        }
      }
      out.push(cur)
    }
    return out
  }
  const right = (xr: number, yy: number, s: string, size = 9, f = R, color = ink) =>
    t(xr - f.widthOfTextAtSize(clean(s), size), yy, s, size, f, color)
  const hr = (yy: number) => page.drawLine({ start: { x: M, y: yy }, end: { x: W - M, y: yy }, thickness: 0.6, color: line })
  // champ "Libellé : valeur" sur une demi-largeur ou toute la largeur
  const field = (x: number, width: number, label: string, val: unknown) => {
    const lw = B.widthOfTextAtSize(clean(label) + ' ', 8)
    const lines = wrap(val, width - lw, 9.5)
    t(x, y, label, 8, B, grey)
    lines.forEach((l, i) => t(x + lw, y - i * 12, l, 9.5, R, pen))
    return lines.length * 12
  }
  const pair = (l1: string, v1: unknown, l2: string, v2: unknown) => {
    ensure(14)
    const h = Math.max(field(M, CW / 2 - 8, l1, v1), l2 ? field(M + CW / 2 + 8, CW / 2 - 8, l2, v2) : 0)
    y -= Math.max(h, 12) + 4
  }
  const full = (label: string, v: unknown) => {
    const h = wrap(v, CW - 100, 9.5).length * 12
    ensure(h + 4)
    y -= field(M, CW, label, v) + 4
  }
  const section = (s: string) => {
    ensure(30); y -= 6
    page.drawRectangle({ x: M, y: y - 4, width: CW, height: 16, color: ink })
    t(M + 6, y, s, 9, B, rgb(1, 1, 1)); y -= 22
  }

  // En-tête
  t(M, y - 8, 'Installations', 8, B)
  t(M, y - 30, 'Lucky', 24, B)
  t(M, y - 42, 'La valeur ajoutée · ' + CO.tel.split(' - ')[0], 7.5, R, grey)
  t(M + 170, y - 14, "BON D'INTERVENTION", 15, B)
  const box = (x: number, label: string) => {
    page.drawRectangle({ x, y: y - 36, width: 9, height: 9, borderColor: ink, borderWidth: 0.8 })
    if (b.type === label) t(x + 1.5, y - 34.5, 'X', 8.5, B, pen)
    t(x + 13, y - 35, label, 9)
  }
  box(M + 170, 'Devis'); box(M + 225, 'Garantie'); box(M + 290, 'Hors garantie')
  right(W - M, y - 14, 'N° ' + nb(b.num), 15, B)
  right(W - M, y - 30, 'Technicien : ' + (tech || '—'), 9, R, grey)
  y -= 54; hr(y); y -= 16

  const cli = b.cli || {}, mat = b.mat || {}
  section('CLIENT')
  pair('Raison sociale :', cli.rs, 'Personne à contacter :', cli.contact)
  pair('Adresse :', cli.adresse, "Jour de l'intervention :", fd(b.date))
  pair('Ville :', [cli.cp, cli.ville].filter(Boolean).join(' '), 'Entrepôt de rattachement :', cli.entrepot)
  pair('Téléphone :', cli.tel, "N° carte d'achat :", cli.carte)

  section('MATÉRIEL')
  pair('Appareil / Type :', mat.design, 'Référence :', mat.ref)
  pair('Marque / fournisseur :', mat.marque, 'N° de série :', mat.serie)
  full('Défauts signalés :', mat.defauts)
  full('Travaux effectués :', mat.travaux)

  section('FACTURATION')
  const cols = [M, M + 80, M + 330, M + 375, M + 450]
  ensure(16)
  ;['Référence', 'Désignation des pièces et prestations', 'Qté', 'Prix unit.', 'Total HT'].forEach((h, i) =>
    i >= 2 ? right(i === 2 ? cols[3] - 10 : i === 3 ? cols[4] - 10 : W - M, y, h, 8, B, grey) : t(cols[i], y, h, 8, B, grey))
  y -= 4; hr(y); y -= 12
  const lignes = (b.lignes || []).filter((l: any) => l && (l.ref || l.des || num(l.q) || num(l.pu)))
  if (!lignes.length) { t(M, y, 'Aucune pièce', 9, R, grey); y -= 14 }
  for (const l of lignes) {
    const d = wrap(l.des, 240, 9.5)
    ensure(d.length * 12 + 4)
    t(cols[0], y, wrap(l.ref, 75, 9.5)[0], 9.5, R, pen)
    d.forEach((s, i) => t(cols[1], y - i * 12, s, 9.5, R, pen))
    right(cols[3] - 10, y, String(num(l.q)).replace('.', ','), 9.5, R, pen)
    right(cols[4] - 10, y, eur(num(l.pu)), 9.5, R, pen)
    right(W - M, y, eur(num(l.q) * num(l.pu)), 9.5, R, pen)
    y -= d.length * 12 + 4
  }
  hr(y + 6)
  const c = calc(b, S)
  const tot = (label: string, v: number, bold = false) => {
    ensure(14)
    t(M + 230, y, label, 9, bold ? B : R); right(W - M, y, eur(v), 9.5, bold ? B : R, pen); y -= 14
  }
  y -= 6
  tot('Total pièces détachées HT', c.pieces)
  tot('Forfait diagnostic ' + (b.diag || '—'), c.diag)
  tot('Hors zone' + (b.horsZone ? ' (' + num(b.km) + ' km)' : ''), c.km)
  tot("Main d'œuvre : " + String(num(b.temps)).replace('.', ',') + ' h × ' + eur(c.taux), c.mo)
  tot('Total prestations HT', c.prest, true)
  y -= 4; hr(y + 8)
  tot('Total HT', c.ht)
  tot('TVA ' + num(S.tva) + ' %', c.tva)
  ensure(20)
  page.drawRectangle({ x: M + 222, y: y - 5, width: CW - 222, height: 18, color: rgb(0.98, 0.86, 0.25) })
  t(M + 230, y, 'Total à payer TTC', 11, B); right(W - M - 4, y, eur(c.ttc), 11, B); y -= 24

  section('PAIEMENT ET HORAIRES')
  pair('Mode de paiement :', b.paiement || '—', 'Acompte reçu :', num(b.acompte) ? eur(num(b.acompte)) : '—')
  pair("Date d'intervention :", fd(b.date), 'Technicien :', tech)
  pair("Heure d'arrivée :", b.arrivee, 'Heure de départ :', b.depart)

  section('SIGNATURES')
  ensure(110)
  t(M, y, 'Client : ' + (b.nomClient || ''), 8.5, B, grey)
  t(M + CW / 2 + 8, y, 'Technicien : ' + (tech || ''), 8.5, B, grey)
  const sig = async (d: string, x: number) => {
    page.drawRectangle({ x, y: y - 92, width: CW / 2 - 8, height: 84, borderColor: line, borderWidth: 0.6 })
    const u = dataUrlBytes(d)
    if (!u) { t(x + 6, y - 50, 'Non signé', 9, R, grey); return }
    try {
      const img = await pdf.embedPng(u)
      const s = Math.min((CW / 2 - 20) / img.width, 76 / img.height)
      page.drawImage(img, { x: x + 6, y: y - 88, width: img.width * s, height: img.height * s })
    } catch { t(x + 6, y - 50, 'Signature illisible', 9, R, grey) }
  }
  await sig(b.sigClient, M); await sig(b.sigTech, M + CW / 2 + 8)
  y -= 104

  // Pied de page sur chaque page du bon
  const bonPages = pdf.getPages().length
  pdf.getPages().forEach((p) => {
    p.drawText(clean("Original : CLIENT · 2e exemplaire : Technicien · délai de règlement : 8 jours date de l'intervention."), { x: M, y: M + 6, size: 7, font: R, color: grey })
    p.drawText(clean(CO.name + ' - ' + CO.addr + ' - ' + CO.tel), { x: M, y: M - 4, size: 7, font: B, color: ink })
  })

  // Pages du bon papier scanné
  for (const u of scans) {
    try {
      const img = isPng(u) ? await pdf.embedPng(u) : await pdf.embedJpg(u)
      const p = pdf.addPage([W, H])
      const s = Math.min((W - 2 * M) / img.width, (H - 2 * M) / img.height)
      p.drawImage(img, { x: (W - img.width * s) / 2, y: (H - img.height * s) / 2, width: img.width * s, height: img.height * s })
    } catch { /* format non pris en charge : l'image reste en pièce jointe */ }
  }
  pdf.getPages().forEach((p, i, a) => {
    if (a.length > 1) p.drawText(clean(`N° ${nb(b.num)} · page ${i + 1}/${a.length}${i >= bonPages ? ' · bon papier scanné' : ''}`), { x: W - M - 150, y: 16, size: 7, font: R, color: grey })
  })
  return await pdf.save()
}

// ---------- mail ----------
const mailHtml = (title: string, rows: [string, string][], note = '') => `<!doctype html><html><body style="margin:0;background:#f3f3f1;font-family:Arial,Helvetica,sans-serif;color:#111">
<div style="max-width:560px;margin:0 auto;padding:20px">
<div style="background:#111;color:#fff;padding:14px 18px;border-radius:8px 8px 0 0"><div style="font-size:11px;font-weight:bold">Installations</div><div style="font-size:24px;font-weight:900;font-style:italic">Lucky</div></div>
<div style="background:#fff;border:1px solid #ddd;border-top:0;padding:18px;border-radius:0 0 8px 8px">
<h1 style="font-size:19px;margin:0 0 14px">${esc(title)}</h1>
<table style="width:100%;border-collapse:collapse;font-size:14px">${rows.filter((r) => r[1]).map(([k, v]) => `<tr><td style="padding:6px 8px 6px 0;color:#666;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:6px 0;border-bottom:1px solid #eee">${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')}</table>
${note ? `<p style="font-size:13px;color:#555;margin:14px 0 0">${esc(note)}</p>` : ''}
</div><p style="font-size:11px;color:#888;text-align:center">${esc(CO.name)} · envoyé automatiquement par l'application</p></div></body></html>`

async function sendMail(to: string, subject: string, html: string, attachments: { filename: string; content: string }[]) {
  const key = Deno.env.get('RESEND_API_KEY')
  if (!key) throw new Error("La clé d'envoi (RESEND_API_KEY) n'est pas configurée dans Supabase.")
  const from = Deno.env.get('MAIL_FROM') || 'Lucky Installations <onboarding@resend.dev>'
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: to.split(/[;,]/).map((s) => s.trim()).filter(Boolean), subject, html, attachments }),
  })
  const out = await r.json().catch(() => ({}))
  if (!r.ok) throw new Error("Le service d'envoi a refusé le mail : " + (out?.message || r.status))
  return out?.id as string
}

export default {
  // withSupabase vérifie que l'appel vient d'un utilisateur connecté et gère le CORS
  fetch: withSupabase({ auth: 'user' }, async (r: Request, ctx: any) => {
      if (r.method !== 'POST') return json({ error: 'Méthode non autorisée' }, 405)
      try {
        const sb = ctx.supabase // limité à ce que l'utilisateur a le droit de voir
        const body = await r.json().catch(() => ({}))
        const { data: S, error: se } = await sb.from('settings').select('*').eq('id', 1).maybeSingle()
        if (se) throw se
        const to = String(S?.email || '').trim()
        if (!to) return json({ error: "Aucune adresse mail n'est réglée pour le bureau (Réglages)." }, 400)
        const { data: profs } = await sb.from('profiles').select('id,name')
        const tname = (id: string) => (profs || []).find((p: any) => p.id === id)?.name || ''
        const files: { filename: string; content: string }[] = []
        let size = 0, skipped = 0
        const add = (filename: string, u: Uint8Array) => {
          if (size + u.length > MAX_ATTACH) { skipped++; return }
          size += u.length; files.push({ filename, content: b64(u) })
        }
        const dl = async (bucket: string, path: string) => {
          if (!path) return null
          const { data, error } = await sb.storage.from(bucket).download(path)
          if (error || !data) return null
          return new Uint8Array(await data.arrayBuffer())
        }

        if (body.bon_id) {
          const { data: row, error } = await sb.from('bons').select('*').eq('id', body.bon_id).maybeSingle()
          if (error) throw error
          if (!row) return json({ error: 'Bon introuvable' }, 404)
          const b: Bon = { ...(row.data || {}), num: row.num, status: row.status }
          b.cli = b.cli || {}; b.mat = b.mat || {}; b.lignes = b.lignes || []
          const tech = tname(row.tech_id)
          const { data: ph } = await sb.from('photos').select('*').eq('bon_id', row.id).order('created_at')
          const { data: tk } = await sb.from('tickets').select('*').eq('bon_id', row.id).order('date')
          const scans: Uint8Array[] = [], photos: [string, Uint8Array][] = []
          for (const p of ph || []) {
            const u = await dl('photos', p.path)
            if (!u) continue
            if (p.kind === 'scan') scans.push(u); else photos.push([p.path, u])
          }
          const pdfBytes = await bonPdf(b, S, tech, scans.filter((u) => isJpg(u) || isPng(u)))
          add(`Bon_${nb(row.num)}.pdf`, pdfBytes)
          photos.forEach(([p, u], i) => add(`Bon_${nb(row.num)}_photo_${i + 1}.${ext(p)}`, u))
          let tkTotal = 0
          for (const [i, t] of (tk || []).entries()) {
            tkTotal += num(t.montant)
            const u = await dl('tickets', t.path)
            if (u) add(`Bon_${nb(row.num)}_ticket_${i + 1}_${(t.category || 'depense').replace(/[^\wÀ-ÿ]+/g, '-')}.${ext(t.path)}`, u)
          }
          const c = calc(b, S)
          const scanOnly = scans.length && !b.mat.travaux
          const html = mailHtml(`Bon d'intervention N° ${nb(row.num)}`, [
            ['Technicien', tech],
            ['Client', [b.cli.rs, [b.cli.cp, b.cli.ville].filter(Boolean).join(' ')].filter(Boolean).join(' — ')],
            ["Date d'intervention", fd(b.date)],
            ['Horaires', [b.arrivee, b.depart].filter(Boolean).join(' → ')],
            ['Type', b.type],
            ['Appareil', [b.mat.design, b.mat.marque].filter(Boolean).join(' · ')],
            ['Défauts', b.mat.defauts],
            ['Travaux', b.mat.travaux],
            ['Total TTC', scanOnly ? 'voir le bon papier scanné' : eur(c.ttc)],
            ['Paiement', b.paiement],
            ['Pièces jointes', [`le bon en PDF${scans.length ? ' (avec ' + scans.length + ' page' + (scans.length > 1 ? 's' : '') + ' scannée' + (scans.length > 1 ? 's' : '') + ')' : ''}`,
              photos.length ? photos.length + ' photo' + (photos.length > 1 ? 's' : '') : '',
              tk?.length ? tk.length + ' ticket' + (tk.length > 1 ? 's' : '') + ' (' + eur(tkTotal) + ')' : ''].filter(Boolean).join(', ')],
          ], skipped ? `${skipped} fichier(s) trop lourd(s) pour le mail : ils restent visibles dans l'application.` : '')
          const id = await sendMail(to, `Bon N° ${nb(row.num)} · ${b.cli.rs || 'client'} · ${tech}`, html, files)
          const at = new Date().toISOString()
          // L'accès au bon a été vérifié ci-dessus avec les droits de l'utilisateur ; on note seulement la date d'envoi.
          await ctx.supabaseAdmin.from('bons').update({ mailed_at: at }).eq('id', row.id)
          return json({ ok: true, id, to, mailed_at: at })
        }

        if (body.ticket_id) {
          const { data: t, error } = await sb.from('tickets').select('*').eq('id', body.ticket_id).maybeSingle()
          if (error) throw error
          if (!t) return json({ error: 'Ticket introuvable' }, 404)
          let bonN = ''
          if (t.bon_id) {
            const { data: bn } = await sb.from('bons').select('num,data').eq('id', t.bon_id).maybeSingle()
            if (bn) bonN = nb(bn.num) + (bn.data?.cli?.rs ? ' — ' + bn.data.cli.rs : '')
          }
          const tech = tname(t.tech_id)
          const u = await dl('tickets', t.path)
          if (u) add(`Ticket_${tech}_${t.date}.${ext(t.path)}`, u)
          const fuel = (t.category || 'Carburant') === 'Carburant'
          const html = mailHtml(`Dépense de ${tech} : ${eur(num(t.montant))}`, [
            ['Technicien', tech],
            ['Date', fd(t.date)],
            ['Type', t.category || 'Carburant'],
            ['Montant', eur(num(t.montant))],
            ['Litres', fuel && num(t.litres) ? num(t.litres).toFixed(2).replace('.', ',') + ' L' : ''],
            ['Station / magasin', t.station],
            ['Véhicule', t.immat],
            ['Kilométrage', t.km],
            ['Bon lié', bonN ? 'N° ' + bonN : ''],
          ], u ? 'La photo du ticket est jointe.' : 'Aucune photo de ticket.')
          const id = await sendMail(to, `Dépense · ${tech} · ${eur(num(t.montant))} · ${t.category || 'Carburant'} · ${fd(t.date)}`, html, files)
          const at = new Date().toISOString()
          await ctx.supabaseAdmin.from('tickets').update({ mailed_at: at }).eq('id', t.id)
          return json({ ok: true, id, to, mailed_at: at })
        }
        if (body.test) {
          const who = tname(ctx.userClaims?.id) || ctx.userClaims?.email || ''
          const html = mailHtml("Mail d'essai", [['Demandé par', who], ['Adresse de réception', to]],
            "Si vous lisez ce message, l'envoi automatique des bons et des tickets fonctionne.")
          const id = await sendMail(to, "Lucky Installations · mail d'essai", html, [])
          return json({ ok: true, id, to })
        }
        return json({ error: 'Rien à envoyer' }, 400)
      } catch (e) {
        console.error(e)
        return json({ error: (e as Error)?.message || String(e) }, 500)
      }
  }),
}
