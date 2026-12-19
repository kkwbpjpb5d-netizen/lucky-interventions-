// Lucky Installations : envoi par mail d'un bon d'intervention (PDF + photos + tickets)
// ou d'un ticket de dépense, à l'adresse réglée dans l'application (Réglages).
// Secret à créer dans Supabase : RESEND_API_KEY. Facultatif : MAIL_FROM.
import { withSupabase } from 'npm:@supabase/server@1.10.0'
import { PDFDocument, StandardFonts, rgb } from 'npm:pdf-lib@1.17.1'
import Anthropic from 'npm:@anthropic-ai/sdk@1.22.0'

const CO = {
  name: 'LUCKY INSTALLATIONS',
  addr: '10 rue des Pyrénées - DIDENHEIM 68350',
  tel: '03 89 45 72 23 - 06 34 84 37 12',
}
const KLONG: Record<string, string> = { metro: "Bon d'intervention Métro", lucky: "Bon d'intervention Lucky SAV", lrms: "Rapport d'intervention LRMS", pv: 'PV de réception Métro', be: "Rapport d'intervention - Bureau d'études", previsite: 'Rapport de prévisite' }
const KFILE: Record<string, string> = { metro: 'Bon_Metro', lucky: 'Bon_Lucky_SAV', lrms: 'Rapport_LRMS', pv: 'PV_reception_Metro', be: 'Rapport_Bureau_etudes', previsite: 'Rapport_previsite' }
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
const eur = (n: number) => eurF.format(n).replace(/[\u202f\u00a0]/g, ' ')
const nb = (n: unknown) => String(n ?? '').padStart(6, '0')
const fd = (s: string) => (s && /^\d{4}-\d{2}-\d{2}/.test(s) ? s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4) : s || '')
const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
// Les polices standard du PDF ne connaissent que l'alphabet latin (WinAnsi)
const WIN = /[\x20-\x7e\xa0-\xff€ŒœŠšŸŽž‘’“”–—…•]/
const clean = (s: unknown) =>
  [...String(s ?? '').replace(/[\u202f\u2009]/g, ' ').replace(/\t/g, ' ')].map((c) => (c === '\n' || WIN.test(c) ? c : '?')).join('')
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
// SAV Métro : le numéro qui compte est celui tapé par le technicien (n° de dossier S.A.V., sinon n° du carnet),
// précédé de quatre 0. Le numéro interne de l'appli ne part jamais chez Métro.
const savNo = (b: Bon) => { const x = String(b.metro?.dossier || b.metro?.num || '').replace(/\s/g, ''); return x ? '0000' + x : '' }
const savLab = (b: Bon) => (savNo(b) ? 'SAV N° ' + savNo(b) : 'SAV Métro')
const refOf = (b: Bon) => (b.kind === 'metro' ? savLab(b) : 'N° ' + nb(b.num))
// recharge de fluide frigorigène cochée sur le bon : « R449A · 1,2 kg »
const flTxt = (b: Bon) => { const F = b.fluide || {}; return F.recharge ? [F.gaz === 'Autre' ? F.autre || 'autre fluide' : F.gaz || 'fluide non précisé', F.kg ? String(F.kg).replace('.', ',') + ' kg' : ''].filter(Boolean).join(' · ') : '' }
type Prix = Record<string, { prix_ht: number | null }>
// Prix d'une ligne : celui du catalogue pour un article du catalogue, sinon celui saisi
const lpu = (l: any, P: Prix) => (l?.code ? num(P[l.code]?.prix_ht) : num(l?.pu))
function tf(S: Record<string, any>, kind: string, key: string) {
  const T = S?.tarifs?.[kind === 'metro' ? 'metro' : 'lucky']
  const v = T?.[key]
  return v !== undefined && v !== null && v !== '' ? num(v) : num(S?.[key])
}
// recharge de fluide cochée : R290 / R600a au forfait ; autres fluides au prix d'1 kg jusqu'à 1 kg, au-delà au prorata
const FL_OK = (g: string) => /^R(290|600A?)$/i.test(String(g || '').replace(/[\s-]/g, ''))
const foldS = (x: unknown) => String(x || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
function flQ(b: Bon, S: Record<string, any>) {
  const F = b.fluide || {}
  if (!['metro', 'lucky'].includes(b.kind) || !F.recharge || !F.gaz) return null
  // déjà facturée par une ligne « recharge » : pas de doublon
  if ((b.lignes || []).some((l: any) => { const t = [l.ref, l.des].filter(Boolean).join(' '); return /\b(re)?charges?\b|forfait|appoint|complement/i.test(foldS(t)) && /fluide|frigorig|\bgaz\b|\bR\s?-?\d{3}/i.test(t) && !/(plancha|four|friteuse|grillade|fourneau|plaque|bruleur|brûleur)/i.test(t) })) return null
  const n = F.gaz === 'Autre' ? (String(F.autre || '').trim() || 'autre fluide') : String(F.gaz)
  if (FL_OK(n)) return { n, kg: false, des: `Recharge de fluide ${n} (forfait)`, q: 1, pu: tf(S, b.kind, 'fl_a3') }
  let kg = num(F.kg); if (kg > 50) kg = kg / 1000
  const q = Math.round(Math.max(1, kg) * 1000) / 1000
  return { n, kg: true, des: `Recharge de fluide ${n}${kg ? ' - ' + String(Math.round(kg * 1000) / 1000).replace('.', ',') + ' kg' : ''}${q > 1 ? ' (au prorata)' : " (jusqu'à 1 kg)"}`, q, pu: tf(S, b.kind, 'fl') }
}
function calc(b: Bon, S: Record<string, any>, P: Prix = {}) {
  const pieces = (b.lignes || []).reduce((s: number, l: any) => s + num(l.q) * lpu(l, P), 0)
  const diag = b.diag ? tf(S, b.kind, String(b.diag).toLowerCase()) : 0
  const km = b.horsZone ? num(b.km) * tf(S, b.kind, 'km') : 0
  const taux = num(b.taux) || tf(S, b.kind, 'taux')
  const mo = num(b.temps) * taux
  const FQ = flQ(b, S), fl = FQ ? FQ.q * FQ.pu : 0
  const prest = diag + km + mo + fl, ht = pieces + prest, tva = (ht * num(S.tva)) / 100, ttc = ht + tva
  return { pieces, diag, km, mo, fl, taux, prest, ht, tva, ttc }
}

// ---------- le PDF du bon, sur le modèle du bon papier ----------
// sansPrix : version pour les copies et le client (aucun prix, aucun total)
export async function bonPdf(b: Bon, S: Record<string, any>, tech: string, scans: Uint8Array[], P: Prix = {}, sansPrix = false) {
  const pdf = await PDFDocument.create()
  pdf.setTitle(b.kind === 'metro' ? savLab(b) : `${KLONG[b.kind || 'lucky'] || "Bon d'intervention"} N° ${nb(b.num)}`)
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

  const kind = b.kind || 'lucky'
  const cli = b.cli || {}, mat = b.mat || {}
  const sig = async (d: string, x: number, w = CW / 2 - 8) => {
    page.drawRectangle({ x, y: y - 92, width: w, height: 84, borderColor: line, borderWidth: 0.6 })
    const u = dataUrlBytes(d)
    if (!u) { t(x + 6, y - 50, 'Non signé', 9, R, grey); return }
    try {
      const img = await pdf.embedPng(u)
      const s = Math.min((w - 12) / img.width, 76 / img.height)
      page.drawImage(img, { x: x + 6, y: y - 88, width: img.width * s, height: img.height * s })
    } catch { t(x + 6, y - 50, 'Signature illisible', 9, R, grey) }
  }
  const chk = (x: number, yy: number, on: boolean, label: string, size = 9) => {
    page.drawRectangle({ x, y: yy - 1, width: 8.5, height: 8.5, borderColor: ink, borderWidth: 0.8 })
    if (on) t(x + 1.4, yy + 0.3, 'X', 8, B, pen)
    t(x + 12, yy, label, size)
    return x + 12 + R.widthOfTextAtSize(clean(label), size) + 14
  }
  const metroLogo = (x: number, yy: number, size = 20) => {
    const w = B.widthOfTextAtSize('METRO', size) + 14
    page.drawRectangle({ x, y: yy - 6, width: w, height: size + 6, color: rgb(0.04, 0.17, 0.42) })
    t(x + 7, yy, 'METRO', size, B, rgb(1, 0.82, 0))
    return w
  }
  let foot1 = "Original : CLIENT · 2e exemplaire : Technicien · délai de règlement : 8 jours date de l'intervention."
  let foot2 = CO.name + ' - ' + CO.addr + ' - ' + CO.tel

  if (kind === 'lucky' || kind === 'metro') {
    const MT = kind === 'metro'
    // En-tête
    if (MT) {
      metroLogo(M, y - 30, 20)
      const bx = W - M - 165
      page.drawRectangle({ x: bx, y: y - 62, width: 165, height: 62, borderColor: ink, borderWidth: 0.8 })
      t(bx + 6, y - 11, 'Cachet du réparateur', 7.5, B, grey)
      t(bx + 6, y - 25, CO.name, 8.5, B)
      wrap(CO.addr, 150, 7.5).forEach((l, i) => t(bx + 6, y - 36 - i * 9, l, 7.5))
      t(bx + 6, y - 56, CO.tel, 7)
      t(M + 120, y - 14, "BON D'INTERVENTION", 14, B)
      // en gros : le numéro SAV tapé par le technicien (jamais le numéro interne)
      t(M + 120, y - 54, savLab(b), 13, B, pen)
      const sub = [b.metro?.num ? 'N° du carnet : ' + b.metro.num : '', b.metro?.dossier ? 'N° de dossier S.A.V. : ' + b.metro.dossier : ''].filter(Boolean).join('   ·   ')
      if (sub) t(M + 120, y - 66, sub, 8, R, grey)
    } else {
      t(M, y - 8, 'Installations', 8, B)
      t(M, y - 30, 'Lucky', 24, B)
      t(M, y - 42, 'La valeur ajoutée · ' + CO.tel.split(' - ')[0], 7.5, R, grey)
      t(M + 170, y - 14, "BON D'INTERVENTION", 15, B)
      right(W - M, y - 14, 'N° ' + nb(b.num), 15, B)
      right(W - M, y - 30, 'Technicien : ' + (tech || '—'), 9, R, grey)
    }
    const bx0 = MT ? M + 120 : M + 170
    const box = (x: number, label: string) => {
      page.drawRectangle({ x, y: y - 36, width: 9, height: 9, borderColor: ink, borderWidth: 0.8 })
      if (b.type === label) t(x + 1.5, y - 34.5, 'X', 8.5, B, pen)
      t(x + 13, y - 35, label, 9)
    }
    box(bx0, 'Devis'); box(bx0 + 55, 'Garantie'); box(bx0 + 120, 'Hors garantie')
    y -= MT ? 70 : 54; hr(y); y -= 16

    section('CLIENT')
    pair('Raison sociale :', cli.rs, 'Personne à contacter :', cli.contact)
    pair('Adresse :', cli.adresse, "Jour de l'intervention :", fd(b.date))
    pair('Ville :', [cli.cp, cli.ville].filter(Boolean).join(' '), 'Entrepôt de rattachement :', cli.entrepot)
    pair('Téléphone :', cli.tel, "N° carte d'achat :", cli.carte)

    section('MATÉRIEL')
    pair('Appareil / Type :', mat.design, MT ? 'Référence Métro :' : 'Référence :', mat.ref)
    pair('Marque / fournisseur :', mat.marque, 'N° de série :', mat.serie)
    full('Défauts signalés :', mat.defauts)
    full('Travaux effectués :', mat.travaux)
    if (MT) full('Code panne :', b.metro?.panne)
    if (flTxt(b)) full('Recharge de fluide :', flTxt(b))

    section('FACTURATION')
    const cols = [M, M + 80, M + 330, M + 375, M + 450]
    ensure(16)
    ;(sansPrix ? ['Référence', 'Désignation des pièces et prestations', 'Qté'] : ['Référence', 'Désignation des pièces et prestations', 'Qté', 'Prix unit.', 'Total HT']).forEach((h, i) =>
      i >= 2 ? right(sansPrix ? W - M : i === 2 ? cols[3] - 10 : i === 3 ? cols[4] - 10 : W - M, y, h, 8, B, grey) : t(cols[i], y, h, 8, B, grey))
    y -= 4; hr(y); y -= 12
    const lignes = (b.lignes || []).filter((l: any) => l && (l.ref || l.des || num(l.q) || num(l.pu)))
    if (!lignes.length) { t(M, y, 'Aucune pièce', 9, R, grey); y -= 14 }
    for (const l of lignes) {
      const d = wrap(l.des, sansPrix ? 360 : 240, 9.5)
      ensure(d.length * 12 + 4)
      t(cols[0], y, wrap(l.ref, 75, 9.5)[0], 9.5, R, pen)
      d.forEach((s, i) => t(cols[1], y - i * 12, s, 9.5, R, pen))
      if (sansPrix) right(W - M, y, String(num(l.q)).replace('.', ','), 9.5, R, pen)
      else {
        right(cols[3] - 10, y, String(num(l.q)).replace('.', ','), 9.5, R, pen)
        right(cols[4] - 10, y, eur(lpu(l, P)), 9.5, R, pen)
        right(W - M, y, eur(num(l.q) * lpu(l, P)), 9.5, R, pen)
      }
      y -= d.length * 12 + 4
    }
    hr(y + 6)
    const c = calc(b, S, P)
    const tot = (label: string, v: number, bold = false) => {
      ensure(14)
      t(M + 230, y, label, 9, bold ? B : R); right(W - M, y, eur(v), 9.5, bold ? B : R, pen); y -= 14
    }
    y -= 6
    if (sansPrix) {
      // prestations sans montant
      const pr = (label: string) => { ensure(14); t(M + 230, y, label, 9, R); y -= 14 }
      if (b.diag) pr('Forfait diagnostic ' + b.diag)
      if (b.horsZone) pr('Hors zone (' + num(b.km) + ' km)')
      if (num(b.temps)) pr("Main d'œuvre : " + String(num(b.temps)).replace('.', ',') + ' h')
      const FQ0 = flQ(b, S)
      if (FQ0) pr(FQ0.des)
      y -= 6
    } else {
    tot('Total pièces détachées HT', c.pieces)
    tot('Forfait diagnostic ' + (b.diag || '—'), c.diag)
    tot('Hors zone' + (b.horsZone ? ' (' + num(b.km) + ' km)' : ''), c.km)
    tot("Main d'œuvre : " + String(num(b.temps)).replace('.', ',') + ' h × ' + eur(c.taux), c.mo)
    const FQ = flQ(b, S)
    if (FQ) tot(FQ.q > 1 ? `Recharge ${FQ.n} : ${String(FQ.q).replace('.', ',')} kg × ${eur(FQ.pu)}` : `Recharge ${FQ.n} (${FQ.kg ? "jusqu'à 1 kg" : 'forfait'})`, c.fl)
    tot('Total prestations HT', c.prest, true)
    y -= 4; hr(y + 8)
    tot('Total HT', c.ht)
    tot('TVA ' + num(S.tva) + ' %', c.tva)
    ensure(20)
    page.drawRectangle({ x: M + 222, y: y - 5, width: CW - 222, height: 18, color: rgb(0.98, 0.86, 0.25) })
    t(M + 230, y, 'Total à payer TTC', 11, B); right(W - M - 4, y, eur(c.ttc), 11, B); y -= 24
    }

    section(sansPrix ? 'HORAIRES' : 'PAIEMENT ET HORAIRES')
    if (!sansPrix) pair('Mode de paiement :', b.paiement || '—', 'Acompte reçu :', num(b.acompte) ? eur(num(b.acompte)) : '—')
    pair("Date d'intervention :", fd(b.date), 'Technicien :', tech)
    pair("Heure d'arrivée :", b.arrivee, 'Heure de départ :', b.depart)

    section('SIGNATURES')
    ensure(110)
    t(M, y, 'Nom et signature du client : ' + (b.nomClient || ''), 8.5, B, grey)
    t(M + CW / 2 + 8, y, 'Nom et signature du technicien : ' + (tech || ''), 8.5, B, grey)
    await sig(b.sigClient, M); await sig(b.sigTech, M + CW / 2 + 8)
    y -= 104
    if (MT) {
      foot1 = "Original : CLIENT · 2e exemplaire : Technicien · 3e : à retourner à l'entrepôt concerné · 4e (SOUCHE) : archivage par A.T.R."
      foot2 = "*délai de règlement : 8 jours date de l'intervention. Règlement à envoyer à votre entrepôt de rattachement."
    }
  } else if (kind === 'lrms') {
    const L = b.liv || {}
    const ctr = (s: string, yy: number, size: number, f = R) => t((W - f.widthOfTextAtSize(clean(s), size)) / 2, yy, s, size, f)
    ctr(CO.name, y - 12, 15, B)
    ctr('10 rue des Pyrénées – 68350 DIDENHEIM', y - 26, 9)
    ctr('06 34 84 37 12 – exploitation@lucky-installations.fr', y - 38, 9)
    y -= 48
    page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 1.6, color: ink })
    ctr("RAPPORT D'INTERVENTION", y - 18, 15, B)
    right(W - M, y - 18, 'N° ' + nb(b.num), 9, R, grey)
    y -= 26
    page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 1.6, color: ink })
    y -= 18
    full('Raison sociale / Nom du réceptionnaire :', cli.rs)
    pair('Adresse :', cli.adresse, 'Ville :', cli.ville)
    pair('Date de livraison :', fd(b.date), 'Métro de :', L.metroDe)
    y -= 4
    // tableau des produits
    const PK = [['livre', 'Livré/déballé'], ['racc', 'Raccordé'], ['serv', 'Mis en service'], ['expl', 'Explication fonct.']]
    const x0 = M + 210, cw = (W - M - x0) / 4
    ensure(40)
    page.drawRectangle({ x: M, y: y - 26, width: CW, height: 34, color: rgb(0.93, 0.93, 0.93) })
    t(M + 6, y - 12, 'Produits', 9, B)
    PK.forEach(([, l], i) => {
      const cx = x0 + i * cw
      t(cx + (cw - B.widthOfTextAtSize(l, 8)) / 2, y - 3, l, 8, B)
      t(cx + cw / 4 - 7, y - 20, 'OUI', 7.5, B, grey); t(cx + (3 * cw) / 4 - 8, y - 20, 'NON', 7.5, B, grey)
    })
    y -= 26
    const prods = (L.produits || []).filter((p: any) => p && (p.nom || PK.some(([k]) => p[k])))
    const rows = prods.length ? prods : [{}]
    for (const p of rows) {
      const nl = wrap(p.nom || '', 200, 9.5)
      const h = Math.max(18, nl.length * 12 + 6)
      ensure(h)
      page.drawRectangle({ x: M, y: y - h, width: CW, height: h, borderColor: line, borderWidth: 0.6 })
      nl.forEach((s, i) => t(M + 6, y - 13 - i * 12, s, 9.5, R, pen))
      PK.forEach(([k], i) => {
        const cx = x0 + i * cw
        page.drawLine({ start: { x: cx, y }, end: { x: cx, y: y - h }, thickness: 0.6, color: line })
        page.drawLine({ start: { x: cx + cw / 2, y }, end: { x: cx + cw / 2, y: y - h }, thickness: 0.3, color: line })
        if (p[k] === 'oui') t(cx + cw / 4 - 3, y - 13, 'X', 10, B, pen)
        if (p[k] === 'non') t(cx + (3 * cw) / 4 - 3, y - 13, 'X', 10, B, pen)
      })
      y -= h
    }
    y -= 14
    full('Commentaires signalés par le technicien / livreur :', L.comTech)
    ensure(16)
    t(M, y, 'Produits uniquement déposés (demande du client) mais contrôlés :', 8.5, B, grey)
    chk(chk(M + 300, y, L.deposes === 'oui', 'oui'), y, L.deposes === 'non', 'non, produit(s) installés')
    y -= 18
    full('Fourniture facturée :', L.fourniture)
    ensure(110)
    t(M, y, 'Nom et signature du technicien / livreur : ' + (tech || ''), 8.5, B, grey)
    await sig(b.sigTech, M)
    y -= 108
    ensure(150)
    ctr('Partie réservée au client', y, 12, B)
    page.drawLine({ start: { x: W / 2 - 70, y: y - 2 }, end: { x: W / 2 + 70, y: y - 2 }, thickness: 0.8, color: ink })
    y -= 20
    const AV = [['conf', 'Conformité du produit :'], ['dep', 'Produits déposés (à ma demande) :'], ['racc', 'Raccordement effectué :'], ['expl', 'Explication du fonctionnement :'], ['qual', 'Qualité de la prestation, satisfait :'], ['degats', 'Dégâts subis lors de la livraison :']]
    for (const [k, l] of AV) {
      ensure(14)
      t(M, y, l, 9, B)
      const v = (L.avis || {})[k]
      chk(chk(M + 230, y, v === 'oui', 'oui'), y, v === 'non', k === 'dep' ? 'non, produit(s) installés' : 'non')
      y -= 15
    }
    y -= 4
    full('Commentaires supplémentaires signalés par le client :', L.comClient)
    ensure(110)
    t(M, y, 'Nom et signature du client en toute lettre : ' + (b.nomClient || ''), 8.5, B, grey)
    t(M + CW / 2 + 8, y, "CACHET DE L'ENTREPRISE", 8.5, B, grey)
    await sig(b.sigClient, M)
    page.drawRectangle({ x: M + CW / 2 + 8, y: y - 92, width: CW / 2 - 8, height: 84, borderColor: line, borderWidth: 0.6 })
    y -= 108
    ensure(16)
    const nx = chk(M, y, !!L.paye, 'Paiement donné au livreur :', 9)
    chk(chk(nx + 10, y, L.payeMode === 'Espèce', 'Espèce'), y, L.payeMode === 'Chèque', 'Chèque')
    y -= 18
    foot1 = 'Rapport rempli en ligne · ' + CO.name + ' · N° ' + nb(b.num)
    foot2 = CO.name + ' - ' + CO.addr + ' - 06 34 84 37 12'
  } else if (kind === 'be') {
    // Rapport d'intervention · Bureau d'études (5 étapes)
    const E = b.be || {}, NAVY = rgb(0.13, 0.2, 0.37), LIME = rgb(0.67, 0.78, 0), LN = rgb(0.79, 0.8, 0.82), MUT = rgb(0.33, 0.36, 0.39)
    const Q = (Array.isArray(E.equip) ? E.equip : []).filter((p: any) => String(p.nom || '').trim())
    const on = (o: any, k: string) => !!o && o[k] === 'oui'
    page.drawRectangle({ x: M, y: y - 58, width: CW, height: 58, color: NAVY })
    t(M + 12, y - 16, CO.name, 8.5, B, rgb(1, 1, 1))
    t(M + 12, y - 34, "Rapport d'intervention · Bureau d'études", 14, B, rgb(1, 1, 1))
    t(M + 12, y - 48, '10 rue des Pyrénées – 68350 DIDENHEIM · 06 34 84 37 12', 8, R, rgb(0.85, 0.87, 0.92))
    const bw = 150, bx = W - M - bw - 10
    page.drawRectangle({ x: bx, y: y - 48, width: bw, height: 38, color: rgb(1, 1, 1) })
    t(bx + 8, y - 21, 'N° DE DOSSIER BE', 7, B, rgb(0.31, 0.37, 0))
    t(bx + 8, y - 38, E.dossier || '', 12, B)
    page.drawLine({ start: { x: bx + 8, y: y - 41 }, end: { x: bx + bw - 8, y: y - 41 }, thickness: 1.2, color: LIME })
    y -= 74
    const dates = fd(b.date) + (E.dateFin && E.dateFin !== b.date ? ' au ' + fd(E.dateFin) : '')
    const cw3 = CW / 3
    const g3 = (items: [string, unknown][]) => {
      ensure(30)
      let h = 0
      items.forEach(([l, v], i) => {
        const x = M + i * cw3
        t(x, y, l, 7.5, R, MUT)
        const ls = wrap(v, cw3 - 10, 9, B)
        ls.forEach((s, j) => t(x, y - 11 - j * 11, s, 9, B))
        h = Math.max(h, 11 + ls.length * 11)
      })
      y -= h + 6
    }
    g3([['Raison sociale', cli.rs], ['Adresse', [cli.adresse, [cli.cp, cli.ville].filter(Boolean).join(' ')].filter(Boolean).join(', ')], ['Contact sur place', [cli.contact, cli.tel].filter(Boolean).join(' · ')]])
    g3([['Rapport n°', nb(b.num)], ["Entrepôt / donneur d'ordre", cli.entrepot || "Bureau d'études"], ["Date(s) d'intervention", dates]])
    y -= 2
    // une étape : pastille + titre, puis cases sur 1 ou 2 colonnes
    const step = (n: number, title: string, boxes: [boolean, string][], cols: number, note = '') => {
      const colW = (CW - 44) / cols, rows = Math.ceil(boxes.length / cols)
      const noteL = note ? wrap(note, CW - 44, 9) : []
      const h = 24 + Math.max(rows, boxes.length ? 1 : 0) * 14 + noteL.length * 12 + 8
      ensure(h + 6)
      page.drawRectangle({ x: M, y: y - h, width: CW, height: h, borderColor: LN, borderWidth: 0.8 })
      page.drawCircle({ x: M + 18, y: y - 16, size: 9, color: NAVY })
      const ns = String(n)
      t(M + 18 - B.widthOfTextAtSize(ns, 9) / 2, y - 19, ns, 9, B, rgb(1, 1, 1))
      t(M + 36, y - 19, title, 10, B)
      let yy = y - 36
      boxes.forEach(([o, l], i) => {
        const c = i % cols, r = Math.floor(i / cols)
        const lab = wrap(l, colW - 26, 9)[0] || ''
        chk(M + 36 + c * colW, yy - r * 14, o, lab)
      })
      yy -= rows * 14
      noteL.forEach((s) => { t(M + 36, yy, s, 9, R, n === 5 ? pen : MUT); yy -= 12 })
      y -= h + 6
    }
    step(1, 'Livraison et pose des équipements', Q.map((p: any) => [p.pose === 'oui', String(p.nom)] as [boolean, string]), 2)
    step(2, 'Raccordements', [['elec', 'Électricité'], ['eau', 'Eau'], ['evac', 'Évacuation'], ['gaz', 'Gaz'], ['extr', 'Extraction / hotte'], ['froid', 'Froid']].map(([k, l]) => [on(E.racc, k), l] as [boolean, string]), 3, E.raccNote ? 'Remarque : ' + E.raccNote : '')
    step(3, 'Essais et mise en service', Q.map((p: any) => [p.ess === 'oui', String(p.nom)] as [boolean, string]), 2)
    step(4, 'Contrôles avant départ', [['gaz', 'Étanchéité gaz contrôlée'], ['essais', 'Essais de fonctionnement'], ['form', "Formation du client à l'utilisation"], ['notice', 'Notice et garanties remises'], ['net', 'Chantier nettoyé, déchets évacués']].map(([k, l]) => [on(E.ctrl, k), l] as [boolean, string]), 2)
    step(5, 'Réserves et travaux restants', [], 1, E.reserves || ' ')
    // commentaires
    {
      const hw = CW / 2 - 6
      const a = wrap(E.comTech || '', hw - 16, 9), c = wrap(E.comCli || '(facultatif)', hw - 16, 9)
      const h = 26 + Math.max(a.length, c.length, 2) * 12
      ensure(h + 6)
      ;[[M, 'Commentaire du technicien', a, pen], [M + hw + 12, 'Commentaire du client', c, E.comCli ? pen : MUT]].forEach(([x, l, ls, col]: any) => {
        page.drawRectangle({ x, y: y - h, width: hw, height: h, borderColor: LN, borderWidth: 0.8 })
        t(x + 8, y - 14, l, 9, B)
        ls.forEach((s: string, i: number) => t(x + 8, y - 28 - i * 12, s, 9, R, col))
      })
      y -= h + 8
    }
    ensure(26)
    page.drawRectangle({ x: M, y: y - 20, width: CW, height: 22, color: rgb(0.95, 0.96, 0.89) })
    {
      let x = M + 8
      t(x, y - 13, 'Réception du client :', 9, B); x += B.widthOfTextAtSize('Réception du client :', 9) + 12
      ;[['conf', 'Conforme'], ['res', 'Avec réserves'], ['form', 'Formation reçue']].forEach(([k, l]) => { x = chk(x, y - 13, on(E.recep, k), l) })
    }
    y -= 30
    // signatures : technicien, client, cachet
    ensure(110)
    const w3 = (CW - 20) / 3
    const sgb = async (x: number, label: string, name: string, d: string) => {
      page.drawRectangle({ x, y: y - 100, width: w3, height: 100, borderColor: LN, borderWidth: 0.8 })
      wrap(label, w3 - 12, 8.5).forEach((s, i) => t(x + 6, y - 12 - i * 10, s, 8.5))
      if (name) t(x + 6, y - 34, name, 9, B, pen)
      const u = dataUrlBytes(d)
      if (u) { try { const img = await pdf.embedPng(u); const s = Math.min((w3 - 12) / img.width, 54 / img.height); page.drawImage(img, { x: x + 6, y: y - 96, width: img.width * s, height: img.height * s }) } catch { /* ignorée */ } }
    }
    await sgb(M, 'Nom et signature du technicien', tech, b.sigTech)
    await sgb(M + w3 + 10, 'Nom et signature du client, en toutes lettres', b.nomClient || '', b.sigClient)
    await sgb(M + 2 * (w3 + 10), "Cachet de l'entreprise", '', '')
    y -= 110
    foot1 = 'Rapport rempli en ligne · ' + CO.name + ' · N° ' + nb(b.num) + (E.dossier ? ' · Dossier BE ' + E.dossier : '')
    foot2 = CO.name + ' - ' + CO.addr + ' - 06 34 84 37 12'
  } else if (kind === 'previsite') {
    // Rapport de prévisite (visite avant devis)
    const P = b.prev || {}, NAVY = rgb(0.13, 0.2, 0.37), LIME = rgb(0.67, 0.78, 0), LN = rgb(0.79, 0.8, 0.82), MUT = rgb(0.33, 0.36, 0.39)
    const GRN = rgb(0.11, 0.48, 0.23), YEL = rgb(0.55, 0.42, 0), RED = rgb(0.78, 0.16, 0.16)
    const ob = (o: any) => (o && typeof o === 'object' ? o : {})
    const arr = ob(P.arr), acc = ob(P.acc), conf = ob(P.conf), why = ob(P.why)
    page.drawRectangle({ x: M, y: y - 58, width: CW, height: 58, color: NAVY })
    t(M + 12, y - 16, CO.name, 8.5, B, rgb(1, 1, 1))
    t(M + 12, y - 34, 'Rapport de prévisite', 14, B, rgb(1, 1, 1))
    t(M + 12, y - 48, '10 rue des Pyrénées – 68350 DIDENHEIM · 06 34 84 37 12', 8, R, rgb(0.85, 0.87, 0.92))
    const bw = 130, bx = W - M - bw - 10
    page.drawRectangle({ x: bx, y: y - 48, width: bw, height: 38, color: rgb(1, 1, 1) })
    t(bx + 8, y - 21, 'RAPPORT N°', 7, B, rgb(0.31, 0.37, 0))
    t(bx + 8, y - 38, nb(b.num), 12, B)
    page.drawLine({ start: { x: bx + 8, y: y - 41 }, end: { x: bx + bw - 8, y: y - 41 }, thickness: 1.2, color: LIME })
    y -= 74
    const cw3 = CW / 3
    const g3 = (items: [string, unknown][]) => {
      ensure(30)
      let h = 0
      items.forEach(([l, v], i) => {
        const x = M + i * cw3
        t(x, y, l, 7.5, R, MUT)
        const ls = wrap(v, cw3 - 10, 9, B)
        ls.forEach((s, j) => t(x, y - 11 - j * 11, s, 9, B))
        h = Math.max(h, 11 + ls.length * 11)
      })
      y -= h + 6
    }
    g3([['Client', cli.rs], ['Adresse', [cli.adresse, [cli.cp, cli.ville].filter(Boolean).join(' ')].filter(Boolean).join(', ')], ['Contact sur place', [cli.contact, cli.tel].filter(Boolean).join(' · ')]])
    g3([['Date de la visite', fd(b.date)], ['Technicien', tech]])
    y -= 2
    const LAB: Record<string, [string, any]> = { ok: ['OK', GRN], prevoir: ['À prévoir', YEL], conf: ['Conforme', GRN], nonconf: ['Non conforme', RED] }
    // une étape : pastille + titre, puis lignes « libellé ........ état »
    const step = (n: number, title: string, rows: [string, string, string][], note = '') => {
      const lines: [string, string, string, boolean][] = []
      rows.forEach(([l, v, w]) => { lines.push([l, v, '', false]); if (w) wrap('Pourquoi : ' + w, CW - 60, 8.5).forEach((s) => lines.push([s, '', '', true])) })
      const noteL = note ? wrap(note, CW - 48, 9) : []
      const h = 24 + lines.length * 12 + noteL.length * 12 + 4
      ensure(h + 6)
      page.drawRectangle({ x: M, y: y - h, width: CW, height: h, borderColor: LN, borderWidth: 0.8 })
      page.drawCircle({ x: M + 18, y: y - 16, size: 9, color: NAVY })
      const ns = String(n)
      t(M + 18 - B.widthOfTextAtSize(ns, 9) / 2, y - 19, ns, 9, B, rgb(1, 1, 1))
      t(M + 36, y - 19, title, 10, B)
      let yy = y - 34
      lines.forEach(([l, v, , sub]) => {
        if (sub) { t(M + 46, yy, l, 8.5, R, RED); yy -= 12; return }
        t(M + 36, yy, l, 9)
        const [lab, col] = LAB[v] || ['—', MUT]
        right(W - M - 12, yy, lab, 9, B, col)
        page.drawLine({ start: { x: M + 36, y: yy - 4 }, end: { x: W - M - 12, y: yy - 4 }, thickness: 0.4, color: LN, dashArray: [1, 2] })
        yy -= 12
      })
      noteL.forEach((s) => { t(M + 36, yy, s, 9, R, pen); yy -= 12 })
      y -= h + 5
    }
    step(1, 'Demande du client', [], (P.dem ? P.dem : '—') + (P.equip ? ' · Équipements souhaités : ' + P.equip : ''))
    step(2, 'Arrivées et raccordements', [['elec', 'Électricité'], ['eau', 'Eau froide / chaude'], ['evac', 'Évacuation'], ['gaz', 'Gaz'], ['extr', 'Extraction / hotte'], ['froid', 'Froid / groupe']].map(([k, l]) => [l, arr[k], ''] as [string, string, string]))
    step(3, 'Accès et chantier', [['livr', 'Accès livraison (porte, étage)'], ['place', 'Place pour le matériel'], ['hor', "Horaires d'intervention"]].map(([k, l]) => [l, acc[k], ''] as [string, string, string]), P.accNote ? 'Remarque : ' + P.accNote : '')
    const CF = [['pass', 'Passage des appareils (portes, couloirs)'], ['taille', 'Taille des appareils / place au sol'], ['haut', 'Hauteur sous plafond (hotte)'], ['elec', 'Électricité aux normes'], ['san', 'Sanitaire / écoulement aux normes']]
    step(4, 'Conformité du chantier', CF.map(([k, l]) => [l, conf[k], conf[k] === 'nonconf' ? String(why[k] || '') : ''] as [string, string, string]))
    const nNc = CF.filter(([k]) => conf[k] === 'nonconf').length
    const nPr = Object.values(arr).filter((v) => v === 'prevoir').length + Object.values(acc).filter((v) => v === 'prevoir').length
    const band = (txt: string, bg: any, col: any) => { ensure(24); page.drawRectangle({ x: M, y: y - 18, width: CW, height: 20, color: bg }); t(M + 8, y - 12, txt, 9, B, col); y -= 26 }
    if (nNc) band(`${nNc} point${nNc > 1 ? 's' : ''} non conforme${nNc > 1 ? 's' : ''} : à signaler au client avant le devis`, rgb(0.99, 0.93, 0.93), RED)
    if (nPr) band(`${nPr} point${nPr > 1 ? 's' : ''} « À prévoir » : à reprendre dans le devis`, rgb(1, 0.97, 0.84), YEL)
    step(5, 'Photos et mesures', [], 'Dimensions de la pièce : ' + (P.dims || '—'))
    {
      const a = wrap(P.comTech || '', CW - 16, 9)
      const h = 22 + Math.max(a.length, 1) * 12
      ensure(h + 6)
      page.drawRectangle({ x: M, y: y - h, width: CW, height: h, borderColor: LN, borderWidth: 0.8 })
      t(M + 8, y - 14, 'Commentaire du technicien', 9, B)
      a.forEach((s: string, i: number) => t(M + 8, y - 28 - i * 12, s, 9, R, pen))
      y -= h + 8
    }
    ensure(96)
    const w2 = (CW - 10) / 2
    const sgb = async (x: number, label: string, name: string, d: string) => {
      page.drawRectangle({ x, y: y - 88, width: w2, height: 88, borderColor: LN, borderWidth: 0.8 })
      t(x + 6, y - 12, label, 8.5)
      if (name) t(x + 6, y - 26, name, 9, B, pen)
      const u = dataUrlBytes(d)
      if (u) { try { const img = await pdf.embedPng(u); const s = Math.min((w2 - 12) / img.width, 54 / img.height); page.drawImage(img, { x: x + 6, y: y - 84, width: img.width * s, height: img.height * s }) } catch { /* ignorée */ } }
    }
    await sgb(M, 'Signature du technicien', tech, b.sigTech)
    await sgb(M + w2 + 10, 'Signature du client (facultatif)', b.nomClient || '', b.sigClient)
    y -= 96
    foot1 = 'Rapport de prévisite rempli en ligne · ' + CO.name + ' · N° ' + nb(b.num)
    foot2 = CO.name + ' - ' + CO.addr + ' - 06 34 84 37 12'
  } else {
    // PV de réception Métro
    const P = b.pv || {}
    metroLogo(M, y - 26, 20)
    t(M + 92, y - 18, 'Cash & Carry France', 10, B)
    t(M + 92, y - 30, 'Service après-vente', 9, R, grey)
    right(W - M, y - 18, 'Réf. ' + nb(b.num), 9, R, grey)
    y -= 56
    const title = ['Contrôle du Raccordement et de la Mise en Service', 'des appareils CHR']
    page.drawRectangle({ x: M + 20, y: y - 34, width: CW - 40, height: 42, color: rgb(0.35, 0.35, 0.35) })
    title.forEach((s, i) => t((W - R.widthOfTextAtSize(s, 13)) / 2, y - 8 - i * 17, s, 13, R, rgb(1, 1, 1)))
    y -= 62
    const para = (s: string) => { wrap(s, CW, 10.5).forEach((l) => { ensure(14); t(M, y, l, 10.5); y -= 14 }); y -= 10 }
    para("Après avoir procédé sur place aux examens et vérifications nécessaires, le SAV METRO représenté par le Manager Technique Régional, déclare, la conformité du raccordement et l'opérationnalité des appareils CHR, du dossier suivant :")
    const top = y + 8
    y -= 6
    pair('N° CARTE CLIENT :', cli.carte, 'NOM CLIENT :', cli.rs)
    pair('N° DOSSIER BE :', P.dossierBE, 'ENSEIGNE :', P.enseigne)
    pair('ENTREPOT :', cli.entrepot, '', '')
    page.drawRectangle({ x: M - 6, y: y - 2, width: CW + 12, height: top - y + 2, borderColor: ink, borderWidth: 0.9 })
    y -= 24
    para("Après avoir été formé sur le fonctionnement et l'entretien des appareils par le représentant du SAV, le client déclare la réception définitive des appareils. Cette réception déclenche le début de la période de garantie.")
    y -= 10
    ensure(230)
    const half = CW / 2 - 10, xr = M + CW / 2 + 10
    t(M, y, 'Le représentant du SAV METRO :', 10, B); t(xr, y, 'Le client :', 10, B)
    const boxTop = y - 8
    y -= 26
    const kv = (x: number, k: string, v: unknown) => { t(x + 8, y, k, 9.5, B); t(x + 8 + B.widthOfTextAtSize(clean(k) + ' ', 9.5), y, v, 9.5, R, pen) }
    kv(M, 'Date :', fd(P.repDate || b.date)); kv(xr, 'Date :', fd(b.date)); y -= 18
    kv(M, 'Nom :', P.repNom || tech); kv(xr, 'Nom :', b.nomClient); y -= 18
    kv(M, 'Fonction :', P.repFonction); t(xr + 8, y, 'Signature Bon pour accord :', 9.5, B); y -= 14
    t(M + 8, y, 'Signature :', 9.5, B)
    y -= 4
    const sg = async (d: string, x: number) => {
      const u = dataUrlBytes(d)
      if (!u) return
      try { const img = await pdf.embedPng(u); const s = Math.min((half - 24) / img.width, 70 / img.height); page.drawImage(img, { x: x + 10, y: y - 74, width: img.width * s, height: img.height * s }) } catch { /* ignorée */ }
    }
    await sg(b.sigTech, M); await sg(b.sigClient, xr)
    y -= 86
    t(xr + 8, y, 'Cachet Commercial :', 9.5, B)
    y -= 70
    page.drawRectangle({ x: M, y, width: half, height: boxTop - y, borderColor: ink, borderWidth: 0.9 })
    page.drawRectangle({ x: xr, y, width: half, height: boxTop - y, borderColor: ink, borderWidth: 0.9 })
    foot1 = 'PV rempli en ligne par ' + CO.name + ' · Réf. ' + nb(b.num)
    foot2 = CO.name + ' - ' + CO.addr + ' - ' + CO.tel
  }

  // Pied de page sur chaque page du rapport
  const bonPages = pdf.getPages().length
  pdf.getPages().forEach((p) => {
    p.drawText(clean(foot1), { x: M, y: M + 6, size: 7, font: R, color: grey })
    p.drawText(clean(foot2), { x: M, y: M - 4, size: 7, font: B, color: ink })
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
    if (a.length > 1) p.drawText(clean(`${refOf(b)} · page ${i + 1}/${a.length}${i >= bonPages ? ' · bon papier scanné' : ''}`), { x: W - M - 150, y: 16, size: 7, font: R, color: grey })
  })
  return await pdf.save()
}


// ---------- lecture automatique d'un ticket (montant, litres, station) ----------
// Facultatif : ne fait rien tant que le secret ANTHROPIC_API_KEY n'est pas dans Supabase.
async function lireTicket(u: Uint8Array, carburant: boolean): Promise<{ montant: number; litres: number; station: string } | null> {
  if (!Deno.env.get('ANTHROPIC_API_KEY')) return null
  const media = isPng(u) ? 'image/png' : isJpg(u) ? 'image/jpeg' : (u[8] === 0x57 && u[9] === 0x45) ? 'image/webp' : ''
  if (!media || u.length > 4.5 * 1024 * 1024) return null
  try {
    const client = new Anthropic()
    const r: any = await client.beta.messages.create({
      model: 'claude-opus-5-5',
      max_tokens: 2000,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: {
        effort: 'low',
        format: {
          type: 'json_schema',
          schema: {
            type: 'object',
            properties: {
              montant: { type: 'number', description: 'Total payé TTC en euros, 0 si illisible' },
              litres: { type: 'number', description: 'Litres de carburant, 0 si absent ou illisible' },
              station: { type: 'string', description: 'Nom du magasin ou de la station et sa ville, vide si illisible' },
            },
            required: ['montant', 'litres', 'station'],
            additionalProperties: false,
          },
        },
      },
      messages: [{
        role: 'user',
        content: [
          { type: 'image', source: { type: 'base64', media_type: media, data: b64(u) } },
          { type: 'text', text: `Photo d'un ticket de caisse français${carburant ? ' de carburant' : ''}. Lis le total payé TTC (ligne TOTAL / MONTANT / CB), ${carburant ? 'le nombre de litres, ' : ''}et le nom du magasin ou de la station. Ne devine pas : mets 0 ou vide si ce n'est pas lisible.` },
        ],
      }],
    } as any)
    if (r.stop_reason === 'refusal') return null
    const txt = (r.content || []).find((b: any) => b.type === 'text')?.text || ''
    const o = JSON.parse(txt)
    const m = Math.round(num(o.montant) * 100) / 100, l = Math.round(num(o.litres) * 100) / 100
    if (!(m > 0 && m < 5000)) return null
    return { montant: m, litres: carburant && l > 0 && l < 500 ? l : 0, station: String(o.station || '').trim().slice(0, 60) }
  } catch (e) { console.error('lecture ticket', e); return null }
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

// copie automatique de tous les mails (Réglages → Mail), lue au début de chaque appel
let ALLCC: string[] = ['exploitation@lucky-installations.fr']
let MODE_SECOURS = false
async function sendMail(to: string, subject: string, html: string, attachments: { filename: string; content: string }[], replyTo = '', cc: string[] = [], secours = false, seul = false): Promise<string> {
  const key = Deno.env.get('RESEND_API_KEY')
  if (!key) throw new Error("La clé d'envoi (RESEND_API_KEY) n'est pas configurée dans Supabase.")
  const from = Deno.env.get('MAIL_FROM') || 'Lucky Installations <onboarding@resend.dev>'
  const toList = to.split(/[;,]/).map((s) => s.trim().toLowerCase()).filter(Boolean)
  cc = [...new Set([...cc.map((e) => e.toLowerCase()), ...(seul ? [] : ALLCC)])].filter((e) => !toList.includes(e))
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from, to: to.split(/[;,]/).map((s) => s.trim()).filter(Boolean), subject, html, attachments, ...(cc.length ? { cc } : {}), ...(replyTo ? { reply_to: replyTo.split(/[;,]/)[0].trim() } : {}) }),
  })
  const out = await r.json().catch(() => ({}))
  if (!r.ok) {
    // Domaine pas encore validé : le service n'accepte que l'adresse du compte. Pour les mails du bureau,
    // on envoie alors une seule copie à cette adresse, sans les copies, pour ne rien perdre.
    const own = /only send testing emails to your own email address \(([^)\s]+@[^)\s]+)\)/i.exec(String(out?.message || ''))
    if (secours && own) return await sendMail(own[1], '[Copie bureau] ' + subject, html, attachments, '', [], false, true).then((id) => (MODE_SECOURS = true, id))
    throw new Error("Le service d'envoi a refusé le mail : " + (out?.message || r.status))
  }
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
        MODE_SECOURS = false
        ALLCC = String(S?.copie_globale ?? 'exploitation@lucky-installations.fr').split(/[;,\s]+/).map((e) => e.trim().toLowerCase()).filter((e) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(e))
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
          const b: Bon = { kind: 'lucky', ...(row.data || {}), num: row.num, status: row.status }
          const K = KFILE[b.kind] ? b.kind : 'lucky', base = K === 'metro' && savNo(b) ? `SAV_N_${savNo(b)}` : `${KFILE[K]}_${nb(row.num)}`
          b.cli = b.cli || {}; b.mat = b.mat || {}; b.lignes = b.lignes || []
          const tech = tname(row.tech_id)
          const { data: ph } = await sb.from('photos').select('*').eq('bon_id', row.id).order('created_at')
          const { data: tk } = await sb.from('tickets').select('*').eq('bon_id', row.id).order('date')
          const scans: Uint8Array[] = [], photos: [string, Uint8Array][] = [], cerfa: [string, Uint8Array][] = []
          for (const p of ph || []) {
            const u = await dl('photos', p.path)
            if (!u) continue
            if (p.kind === 'scan') scans.push(u); else if (p.kind === 'cerfa') cerfa.push([p.path, u]); else photos.push([p.path, u])
          }
          // Prix du catalogue : lus avec la clé du serveur, car les techniciens n'y ont pas accès.
          // Ils ne vont que dans le mail adressé au bureau, jamais dans la réponse renvoyée à l'appli.
          const codes = [...new Set([...(b.lignes || []), ...((b.liv || {}).produits || []), ...((b.be || {}).equip || [])].map((l: any) => l?.code).filter(Boolean))]
          const P: Prix = {}
          if (codes.length) {
            const { data: pr } = await ctx.supabaseAdmin.from('catalogue_prix').select('code,prix_ht').in('code', codes)
            for (const x of pr || []) P[x.code] = x
          }
          // un seul mail, vu aussi par les copies : le PDF est sans prix (les prix se font en préfacturation)
          let pdfBytes = await bonPdf(b, S, tech, scans.filter((u) => isJpg(u) || isPng(u)), P, true)
          // Bureau d'études pour Métro : le PV de réception rempli en dessous part dans le même PDF, et aussi à part
          const withPv = K === 'be' && !b.be?.noPv
          let pvBytes: Uint8Array | null = null
          if (withPv) {
            const E = b.be || {}, PV0 = b.pv || {}
            const pvB: Bon = { ...b, kind: 'pv', cli: { ...b.cli, entrepot: PV0.entrepot || '' }, pv: { ...PV0, dossierBE: E.dossier || PV0.dossierBE || '' }, date: PV0.cliDate || E.dateFin || b.date, nomClient: PV0.nomClient || b.nomClient, sigTech: b.sigTechPv || '', sigClient: b.sigClientPv || '' }
            pvBytes = await bonPdf(pvB, S, tech, [], P, true)
            const doc = await PDFDocument.load(pdfBytes), pv = await PDFDocument.load(pvBytes)
            ;(await doc.copyPages(pv, pv.getPageIndices())).forEach((pg) => doc.addPage(pg))
            pdfBytes = await doc.save()
          }
          add(`${base}.pdf`, pdfBytes)
          if (pvBytes) add(`PV_reception_Metro_${nb(row.num)}.pdf`, pvBytes)
          cerfa.forEach(([p, u], i) => add(`${base}_CERFA_fluides${cerfa.length > 1 ? '_page_' + (i + 1) : ''}.${ext(p)}`, u))
          photos.forEach(([p, u], i) => add(`${base}_photo_${i + 1}.${ext(p)}`, u))
          let tkTotal = 0
          for (const [i, t] of (tk || []).entries()) {
            tkTotal += num(t.montant)
            const u = null as Uint8Array | null // les tickets partent seuls à l'exploitation, jamais aux copies
            if (u) add(`${base}_ticket_${i + 1}_${(t.category || 'depense').replace(/[^\wÀ-ÿ]+/g, '-')}.${ext(t.path)}`, u)
          }
          const c = calc(b, S, P)
          const scanOnly = scans.length && !b.mat?.travaux
          const fact = K === 'lucky' || K === 'metro', L = b.liv || {}, PV = b.pv || {}
          const yn = (v: string) => (v === 'oui' ? 'oui' : v === 'non' ? 'non' : '—')
          const specific: [string, string][] = K === 'lrms'
            ? [['Métro de', L.metroDe], ['Produits', (L.produits || []).filter((p: any) => p?.nom).map((p: any) => `${p.code ? p.code + ' · ' : ''}${p.nom} (livré ${yn(p.livre)}, raccordé ${yn(p.racc)}, mis en service ${yn(p.serv)}, expliqué ${yn(p.expl)})`).join('\n')],
               ['Commentaires technicien', L.comTech], ['Fourniture facturée', L.fourniture], ['Commentaires client', L.comClient],
               ['Client satisfait', yn(L.avis?.qual)], ['Dégâts à la livraison', yn(L.avis?.degats)], ['Paiement au livreur', L.paye ? (L.payeMode || 'oui') : '']]
            : K === 'be'
            ? [['N° dossier BE', b.be?.dossier || ''], ["Entrepôt / donneur d'ordre", b.cli.entrepot], ['Jusqu\'au', b.be?.dateFin && b.be.dateFin !== b.date ? fd(b.be.dateFin) : ''],
               ['Équipements', (b.be?.equip || []).filter((p: any) => p?.nom).map((p: any) => `${p.code ? p.code + ' · ' : ''}${p.nom} (posé ${yn(p.pose)}, mis en service ${yn(p.ess)})`).join('\n')],
               ['Réserves', b.be?.reserves || ''], ['Commentaire technicien', b.be?.comTech || ''], ['Commentaire client', b.be?.comCli || ''],
               ['PV de réception Métro', b.be?.noPv ? 'non' : 'oui, joint' + (b.pv?.entrepot ? ' · ' + b.pv.entrepot : '')]]
            : K === 'previsite'
            ? [['Demande du client', b.prev?.dem || ''], ['Équipements souhaités', b.prev?.equip || ''],
               ['Points à prévoir', [['elec', 'Électricité'], ['eau', 'Eau'], ['evac', 'Évacuation'], ['gaz', 'Gaz'], ['extr', 'Extraction / hotte'], ['froid', 'Froid']].filter(([k]) => b.prev?.arr?.[k] === 'prevoir').map(([, l]) => l).concat([['livr', 'Accès livraison'], ['place', 'Place pour le matériel'], ['hor', "Horaires d'intervention"]].filter(([k]) => b.prev?.acc?.[k] === 'prevoir').map(([, l]) => l)).join(', ')],
               ['Non conforme', [['pass', 'Passage des appareils'], ['taille', 'Taille des appareils'], ['haut', 'Hauteur sous plafond'], ['elec', 'Électricité'], ['san', 'Sanitaire / écoulement']].filter(([k]) => b.prev?.conf?.[k] === 'nonconf').map(([k, l]) => l + (b.prev?.why?.[k] ? ' (' + b.prev.why[k] + ')' : '')).join('\n')],
               ['Dimensions de la pièce', b.prev?.dims || ''], ['Commentaire technicien', b.prev?.comTech || '']]
            : K === 'pv'
            ? [['Enseigne', PV.enseigne], ['N° carte client', b.cli.carte], ['N° dossier BE', PV.dossierBE], ['Entrepôt', b.cli.entrepot], ['Représentant SAV', [PV.repNom || tech, PV.repFonction].filter(Boolean).join(', ')]]
            : [...(K === 'metro' ? [['N° bon Métro', b.metro?.num || ''], ['N° dossier S.A.V.', b.metro?.dossier || '']] as [string, string][] : []),
               ['Type', b.type], ['Appareil', [b.mat.design, b.mat.marque].filter(Boolean).join(' · ')], ['Défauts', b.mat.defauts], ['Travaux', b.mat.travaux], ['Recharge de fluide', flTxt(b)],
               ...(K === 'metro' ? [['Code panne', b.metro?.panne || '']] as [string, string][] : []),
               ['Paiement', b.paiement]]
          const html = mailHtml(K === 'metro' ? savLab(b) : `${KLONG[K]} N° ${nb(row.num)}`, [
            ['Technicien', tech],
            ['Client', [b.cli.rs, [b.cli.cp, b.cli.ville].filter(Boolean).join(' ')].filter(Boolean).join(' — ')],
            [K === 'lrms' ? 'Date de livraison' : K === 'previsite' ? 'Date de la visite' : "Date d'intervention", fd(b.date)],
            ['Horaires', fact ? [b.arrivee, b.depart].filter(Boolean).join(' → ') : ''],
            ...specific,
            ['Pièces jointes', [`le rapport en PDF${scans.length ? ' (avec ' + scans.length + ' page' + (scans.length > 1 ? 's' : '') + ' scannée' + (scans.length > 1 ? 's' : '') + ')' : ''}`,
              cerfa.length ? 'la fiche CERFA fluides (' + cerfa.length + ' page' + (cerfa.length > 1 ? 's' : '') + ')' : '',
              photos.length ? photos.length + ' photo' + (photos.length > 1 ? 's' : '') : '',
              ].filter(Boolean).join(', ')],
          ], skipped ? `${skipped} fichier(s) trop lourd(s) pour le mail : ils restent visibles dans l'application.` : '')
          const short: Record<string, string> = { metro: 'Bon Métro', lucky: 'Bon Lucky SAV', lrms: 'Rapport LRMS', pv: 'PV réception Métro', be: "Rapport Bureau d'études", previsite: 'Rapport de prévisite' }
          // copies : celles réglées par le bureau pour ce type de rapport, moins celles décochées, plus celles ajoutées sur le bon
          const MRE = /^[^\s@,;]+@[^\s@,;]+\.[a-z]{2,}$/i
          const split = (x: unknown) => String(x || '').split(/[;,\s]+/).map((e) => e.trim()).filter((e) => MRE.test(e))
          const d: any = row.data || {}
          const off = new Set((Array.isArray(d.ccOff) ? d.ccOff : []).map((e: string) => String(e).toLowerCase()))
          const toL = new Set(split(to).map((e) => e.toLowerCase()))
          const cc = [...new Set([...[...split(S?.copies?.[K]), ...(withPv ? split(S?.copies?.pv) : [])].filter((e) => !off.has(e.toLowerCase())), ...(Array.isArray(d.ccPlus) ? d.ccPlus : []).flatMap(split)].map((e) => e.toLowerCase()))].filter((e) => !toL.has(e)).slice(0, 10)
          const subj = `${K === 'metro' ? savLab(b) : short[K] + ' N° ' + nb(row.num)} · ${b.cli.rs || 'client'} · ${tech}`
          // un seul mail : à l'exploitation, avec les adresses cochées en copie (visibles par tous)
          const id = await sendMail(to, subj, html, files, '', cc, true)
          const pdfNP = pdfBytes, ccErr = ''
          const at = new Date().toISOString()
          // L'accès au bon a été vérifié ci-dessus avec les droits de l'utilisateur ; on note seulement la date d'envoi.
          // en mode secours, le bon reste « pas encore envoyé » : on le renverra à tout le monde une fois le domaine validé
          if (!MODE_SECOURS) await ctx.supabaseAdmin.from('bons').update({ mailed_at: at }).eq('id', row.id)
          // Le rapport en PDF part aussi au client final (une seule fois), sauf si c'est désactivé pour ce type ou pour ce rapport.
          let clientTo = '', clientErr = ''
          // en mode secours, rien ne part chez le client : il le recevra quand le mail sera renvoyé une fois le domaine validé
          const autoOn = !MODE_SECOURS && !(S?.envoi_client && S.envoi_client[K] === false) && !d.noClient
          if (autoOn && !row.client_mailed_at && row.client_id) {
            const { data: cr } = await sb.from('clients').select('email,rs').eq('id', row.client_id).maybeSingle()
            const ce = split(cr?.email)[0] || ''
            if (ce && !toL.has(ce.toLowerCase())) {
              try {
                const lab: Record<string, string> = { metro: "le bon d'intervention du SAV Métro", lucky: "le bon d'intervention de notre SAV", lrms: 'le rapport de livraison et de mise en service', pv: 'le procès-verbal de réception', be: "le rapport d'intervention (bureau d'études)", previsite: 'le rapport de prévisite' }
                const chtml = mailHtml(`Votre rapport d'intervention`, [
                  ['Client', b.cli.rs || cr?.rs || ''],
                  [K === 'lrms' ? 'Date de livraison' : "Date d'intervention", fd(b.date)],
                  ['Technicien', tech],
                  ['Document', K === 'metro' ? savLab(b) : `${KLONG[K]} N° ${nb(row.num)}`],
                ], `Bonjour, vous trouverez ci-joint ${lab[K] || 'le rapport'} de notre passage. Pour toute question, répondez simplement à ce mail ou appelez le ${CO.tel}. Merci de votre confiance.`)
                await sendMail(ce, `${CO.name} · ${short[K]} du ${fd(b.date)}`, chtml, [{ filename: `${base}.pdf`, content: b64(pdfNP) }], to, [], false, true)
                clientTo = ce
                await ctx.supabaseAdmin.from('bons').update({ client_mailed_at: new Date().toISOString() }).eq('id', row.id)
              } catch (x) { clientErr = (x as Error).message }
            }
          }
          return json({ ok: true, id, to: MODE_SECOURS ? 'copie de secours' : to, cc: MODE_SECOURS ? [] : cc, mailed_at: MODE_SECOURS ? null : at, client_to: clientTo, client_error: [ccErr ? 'Copies : ' + ccErr : '', clientErr].filter(Boolean).join(' · '), secours: MODE_SECOURS })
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
          const cptPath = t.compteur || (String(t.km || '').startsWith('photo:') ? String(t.km).slice(6) : '')
          const uc = cptPath ? await dl('tickets', cptPath) : null
          if (uc) add(`Compteur_${tech}_${t.date}.${ext(cptPath)}`, uc)
          const fuel = (t.category || 'Carburant') === 'Carburant'
          // montant pas tapé : lu automatiquement sur la photo, puis enregistré sur le ticket
          let lu: Record<string, unknown> | null = null
          if (!num(t.montant) && u) {
            const L = await lireTicket(u, fuel)
            if (L) {
              const up: Record<string, unknown> = { montant: L.montant }
              if (fuel && L.litres && !num(t.litres)) up.litres = L.litres
              if (L.station && !String(t.station || '').trim()) up.station = L.station
              const { error: ue } = await ctx.supabaseAdmin.from('tickets').update(up).eq('id', t.id)
              if (!ue) { Object.assign(t, up); lu = up }
            }
          }
          // le technicien ne tape plus le montant : il se lit sur la photo du ticket
          const mt = num(t.montant) ? eur(num(t.montant)) : 'voir la photo du ticket'
          const html = mailHtml(`Dépense de ${tech}${num(t.montant) ? ' : ' + mt : ''}`, [
            ['Technicien', tech],
            ['Date', fd(t.date)],
            ['Type', t.category || 'Carburant'],
            ['BE / chantier', t.be || ''],
            ['Montant', mt],
            ['Litres', fuel && num(t.litres) ? num(t.litres).toFixed(2).replace('.', ',') + ' L' : ''],
            ['Station / magasin', t.station],
            ['Véhicule', t.immat],
            ['Kilométrage', cptPath ? '' : t.km],
            ['Photo du compteur', fuel ? (uc ? 'jointe' : 'MANQUANTE') : ''],
            ['Bon lié', bonN ? 'N° ' + bonN : ''],
          ], (u ? 'La photo du ticket est jointe.' : 'Aucune photo de ticket.') + (uc ? ' La photo du compteur kilométrique est jointe.' : ''))
          const id = await sendMail(to, `Dépense · ${tech}${num(t.montant) ? ' · ' + mt : ''} · ${t.category || 'Carburant'} · ${fd(t.date)}`, html, files, '', [], true)
          const at = new Date().toISOString()
          await ctx.supabaseAdmin.from('tickets').update({ mailed_at: at }).eq('id', t.id)
          return json({ ok: true, id, to, mailed_at: at, lu })
        }
        if (body.bl_id) {
          // BL (bon de livraison) scanné par un technicien : part seul à l'exploitation, avec ses pages
          const { data: l, error } = await sb.from('bls').select('*').eq('id', body.bl_id).maybeSingle()
          if (error) throw error
          if (!l) return json({ error: 'BL introuvable' }, 404)
          const tech = tname(l.tech_id)
          const pages: string[] = Array.isArray(l.pages) ? l.pages : []
          let n = 0
          for (const [i, p] of pages.entries()) {
            const u = await dl('tickets', p)
            if (u) { add(`BL_${(l.fournisseur || 'fournisseur').replace(/[^\wÀ-ÿ]+/g, '-')}_${l.date}${pages.length > 1 ? '_page_' + (i + 1) : ''}.${ext(p)}`, u); n++ }
          }
          const html = mailHtml(`BL scanné par ${tech}`, [
            ['Technicien', tech],
            ['Date', fd(l.date)],
            ['Fournisseur', l.fournisseur],
            ['N° du BL', l.numero],
            ['Remarque', l.note],
            ['Pages', String(pages.length)],
          ], n ? `Le BL est joint (${n} page${n > 1 ? 's' : ''}).` : 'Aucune photo jointe.')
          const id = await sendMail(to, `BL · ${l.fournisseur || 'fournisseur'}${l.numero ? ' · N° ' + l.numero : ''} · ${tech} · ${fd(l.date)}`, html, files, '', [], true)
          const at = new Date().toISOString()
          await ctx.supabaseAdmin.from('bls').update({ mailed_at: at }).eq('id', l.id)
          return json({ ok: true, id, to, mailed_at: at })
        }
        if (body.programme) {
          // programme : réservé au bureau ; destinataires lus dans la base, jamais fournis par l'application
          const { data: me } = await sb.from('profiles').select('role').eq('id', ctx.userClaims?.id).maybeSingle()
          if (me?.role !== 'bureau') return json({ error: 'Réservé au bureau.' }, 403)
          const P = body.programme
          const ids = (Array.isArray(P.job_ids) ? P.job_ids : []).map(String).slice(0, 300)
          if (!ids.length) return json({ error: 'Aucune intervention.' }, 400)
          const { data: jobs, error: je } = await sb.from('jobs').select('*').in('id', ids)
          if (je) throw je
          const cids = [...new Set((jobs || []).map((j: any) => j.client_id).filter(Boolean))]
          const { data: cls } = cids.length ? await sb.from('clients').select('*').in('id', cids) : { data: [] }
          const cl = (id: string) => (cls || []).find((c: any) => c.id === id) || {}
          const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']
          const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
          const ld = (s: string) => { const [y, m, d] = s.split('-').map(Number); const dt = new Date(Date.UTC(y, m - 1, d)); return `${JOURS[dt.getUTCDay()]} ${d} ${MOIS[m - 1]}` }
          const hh = (t: string) => (t ? String(t).slice(0, 5).replace(':', 'h') : '')
          const sorted = [...(jobs || [])].sort((a: any, b: any) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')))
          const results: any[] = []
          if (P.mode === 'ent') {
            const name = String(P.entrepot || '').trim()
            const ents = Array.isArray(S?.entrepots) ? S.entrepots : []
            const e = ents.find((x: any) => String(x.nom || '').trim().toLowerCase() === name.toLowerCase())
            const key = 'ent-' + name
            const list = sorted.filter((j: any) => String(j.entrepot || cl(j.client_id).entrepot || '').trim().toLowerCase() === name.toLowerCase())
            if (!e?.email) results.push({ key, ok: false, error: 'Pas d\'adresse pour cet entrepôt (Réglages → Entrepôts).' })
            else if (!list.length) results.push({ key, ok: false, error: 'Aucune intervention pour cet entrepôt.' })
            else {
              const rowsHtml = list.map((j: any) => { const c: any = cl(j.client_id); return `<tr><td style="padding:6px;border-bottom:1px solid #eee;white-space:nowrap">${esc(ld(j.date))}<br>${esc(hh(j.time))}</td><td style="padding:6px;border-bottom:1px solid #eee"><b>${esc(c.rs || '')}</b><br>${esc([c.adresse, [c.cp, c.ville].filter(Boolean).join(' ')].filter(Boolean).join(', '))}</td><td style="padding:6px;border-bottom:1px solid #eee">${esc(j.type || '')}<br>${esc(j.defaut || '')}</td><td style="padding:6px;border-bottom:1px solid #eee">${esc(tname(j.tech_id))}</td></tr>` }).join('')
              const html = `<!doctype html><html><body style="margin:0;background:#f4f4f2;font-family:Arial,sans-serif;color:#111"><div style="max-width:720px;margin:0 auto;padding:16px"><div style="background:#111;color:#fff;padding:12px 18px;border-radius:8px 8px 0 0;font-weight:bold">${esc(CO.name)}</div><div style="background:#fff;border:1px solid #ddd;border-top:0;padding:18px;border-radius:0 0 8px 8px"><h1 style="font-size:19px;margin:0 0 6px">Programme d'interventions – ${esc(name)}</h1><p style="margin:0 0 14px;color:#555">Bonjour, voici nos prochaines interventions pour vos clients.</p><table style="width:100%;border-collapse:collapse;font-size:14px"><tr style="background:#eee"><th style="text-align:left;padding:6px">Date</th><th style="text-align:left;padding:6px">Client</th><th style="text-align:left;padding:6px">Intervention</th><th style="text-align:left;padding:6px">Technicien</th></tr>${rowsHtml}</table><p style="font-size:13px;color:#555;margin:14px 0 0">${esc(CO.name)} · ${esc(CO.tel)}</p></div></div></body></html>`
              try { await sendMail(e.email, `Programme ${CO.name} – ${name} – ${list.length} intervention${list.length > 1 ? 's' : ''}`, html, [], to); results.push({ key, ok: true, to: e.email }) }
              catch (x) { results.push({ key, ok: false, error: (x as Error).message }) }
            }
          } else {
            for (const j of sorted) {
              const c: any = cl(j.client_id); const key = 'cli-' + j.id
              const em = String(c.email || '').split(/[;,]/)[0].trim()
              if (!em) { results.push({ key, ok: false, error: 'Pas d\'email dans la fiche client.' }); continue }
              const html = mailHtml('Confirmation de notre passage', [['Date', ld(j.date)], ['Heure', hh(j.time) ? 'vers ' + hh(j.time) : ''], ['Adresse', [c.adresse, [c.cp, c.ville].filter(Boolean).join(' ')].filter(Boolean).join(', ')], ['Technicien', tname(j.tech_id)], ['Objet', [j.type, j.defaut].filter(Boolean).join(' – ')]],
                `Bonjour, ${CO.name} vous confirme le passage de notre technicien. Pour toute question ou pour décaler le rendez-vous, répondez simplement à ce mail ou appelez le ${CO.tel}.`)
              // le client seul : pas de copie à l'exploitation pour chaque mail (un seul récapitulatif à la fin)
              try { await sendMail(em, `${CO.name} – intervention prévue le ${ld(j.date)}${hh(j.time) ? ' vers ' + hh(j.time) : ''}`, html, [], to, [], false, true); results.push({ key, ok: true, to: em, j, c }) }
              catch (x) { results.push({ key, ok: false, error: (x as Error).message, j, c }) }
            }
            // un seul mail pour l'exploitation : la liste des clients prévenus
            const done = results.filter((r) => r.j)
            if (done.some((r) => r.ok)) {
              const rowsHtml = done.map((r: any) => `<tr><td style="padding:6px;border-bottom:1px solid #eee;white-space:nowrap">${esc(ld(r.j.date))}<br>${esc(hh(r.j.time))}</td><td style="padding:6px;border-bottom:1px solid #eee"><b>${esc(r.c.rs || '')}</b><br>${esc(r.to || '')}</td><td style="padding:6px;border-bottom:1px solid #eee">${esc(tname(r.j.tech_id))}</td><td style="padding:6px;border-bottom:1px solid #eee">${r.ok ? 'Prévenu' : 'Échec : ' + esc(r.error)}</td></tr>`).join('')
              const nOk = done.filter((r) => r.ok).length
              const html = `<!doctype html><html><body style="margin:0;background:#f4f4f2;font-family:Arial,sans-serif;color:#111"><div style="max-width:720px;margin:0 auto;padding:16px"><div style="background:#111;color:#fff;padding:12px 18px;border-radius:8px 8px 0 0;font-weight:bold">${esc(CO.name)}</div><div style="background:#fff;border:1px solid #ddd;border-top:0;padding:18px;border-radius:0 0 8px 8px"><h1 style="font-size:19px;margin:0 0 6px">Programme envoyé aux clients</h1><p style="margin:0 0 14px;color:#555">${nOk} client${nOk > 1 ? 's' : ''} prévenu${nOk > 1 ? 's' : ''} par mail.</p><table style="width:100%;border-collapse:collapse;font-size:14px"><tr style="background:#eee"><th style="text-align:left;padding:6px">Date</th><th style="text-align:left;padding:6px">Client</th><th style="text-align:left;padding:6px">Technicien</th><th style="text-align:left;padding:6px">Envoi</th></tr>${rowsHtml}</table></div></div></body></html>`
              try { await sendMail(to, `Programme envoyé · ${nOk} client${nOk > 1 ? 's' : ''} prévenu${nOk > 1 ? 's' : ''}`, html, []) } catch { /* le récapitulatif n'empêche pas l'envoi */ }
            }
            for (const r of results) { delete r.j; delete r.c }
          }
          return json({ ok: true, results })
        }
        if (body.relance) {
          // relance d'une facture impayée : réservée au bureau, l'adresse vient de la facture enregistrée
          const { data: me } = await sb.from('profiles').select('role').eq('id', ctx.userClaims?.id).maybeSingle()
          if (me?.role !== 'bureau') return json({ error: 'Réservé au bureau.' }, 403)
          const R = body.relance
          const { data: f, error: fe } = await sb.from('factures').select('*').eq('kind', String(R.kind || '')).eq('periode', String(R.periode || '')).eq('groupe', String(R.groupe || '')).maybeSingle()
          if (fe) throw fe
          if (!f) return json({ error: "Facture introuvable : enregistrez-la d'abord." }, 404)
          const D: any = f.data || {}, B: any = D.buyer || {}
          const dest = String(B.email || '').split(/[;,\s]+/).map((e: string) => e.trim()).filter((e: string) => /^[^\s@,;]+@[^\s@,;]+\.[a-z]{2,}$/i.test(e))
          if (!dest.length) return json({ error: "Pas d'email de facturation sur cette facture (bloc CLIENT)." }, 400)
          let ht = 0; const byT: Record<string, number> = {}
          for (const s of D.sections || []) for (const l of s.lines || []) { const t = Math.round(num(l.q) * num(l.pu) * 100) / 100; ht += t; byT[String(num(l.tva))] = (byT[String(num(l.tva))] || 0) + t }
          const tva = Object.entries(byT).reduce((s, [r, base]) => s + Math.round(base * num(r)) / 100, 0)
          const ttc = ht + tva - num(D.acompte)
          const late = D.echeance ? Math.max(0, Math.round((Date.now() - Date.parse(D.echeance + 'T00:00:00')) / 864e5)) : 0
          const soc: any = S?.societe || {}
          const html = mailHtml(`Rappel : facture ${D.numero || ''}`, [
            ['Facture', D.numero || ''], ['Objet', D.titre || ''], ['Date', fd(D.date)], ['Échéance', fd(D.echeance) + (late ? ` (dépassée de ${late} jour${late > 1 ? 's' : ''})` : '')],
            ['Montant TTC', eur(ttc)], ['Règlement', soc.iban ? 'Virement · IBAN ' + soc.iban + (soc.bic ? ' · BIC ' + soc.bic : '') : ''],
          ], `Bonjour, sauf erreur de notre part, nous n'avons pas encore reçu le règlement de cette facture. Si le paiement est déjà parti, merci de ne pas tenir compte de ce message. Pour toute question, répondez simplement à ce mail. Cordialement, ${soc.nom || CO.name}.`)
          const id = await sendMail(dest.join(','), `Rappel · facture ${D.numero || ''} · ${soc.nom || CO.name}`, html, [], to, to.split(/[;,]/).map((s) => s.trim()).filter(Boolean))
          return json({ ok: true, id, to: dest.join(', ') })
        }
        if (body.pennylane || body.pennylane_test) {
          // Pennylane : réservé au bureau ; la clé (PENNYLANE_API_KEY) reste dans les secrets de Supabase
          const { data: me } = await sb.from('profiles').select('role').eq('id', ctx.userClaims?.id).maybeSingle()
          if (me?.role !== 'bureau') return json({ error: 'Réservé au bureau.' }, 403)
          const pk = Deno.env.get('PENNYLANE_API_KEY')
          if (!pk) return json({ error: "La clé Pennylane (PENNYLANE_API_KEY) n'est pas encore dans les secrets de Supabase." }, 400)
          const PL = 'https://app.pennylane.com/api/external/v2'
          const pl = async (path: string, init: RequestInit = {}) => {
            const r = await fetch(PL + path, { ...init, headers: { Authorization: `Bearer ${pk}`, Accept: 'application/json', 'Content-Type': 'application/json' } })
            const t = await r.text(); let j: any = null; try { j = JSON.parse(t) } catch { /* texte brut */ }
            if (!r.ok) {
              const m = j ? (j.message || j.error || (Array.isArray(j.errors) ? j.errors.map((e: any) => e.message || JSON.stringify(e)).join(' ; ') : '') || JSON.stringify(j)) : t.slice(0, 300)
              throw new Error(`Pennylane a répondu ${r.status} sur ${path.split('?')[0]} : ${m}`)
            }
            return j
          }
          if (body.pennylane_test) {
            const j = await pl('/me')
            return json({ ok: true, company: j?.company?.name || j?.company_name || '', user: j?.user?.email ? 'oui' : '' })
          }
          const R = body.pennylane
          const { data: f, error: fe } = await sb.from('factures').select('*').eq('kind', String(R.kind || '')).eq('periode', String(R.periode || '')).eq('groupe', String(R.groupe || '')).maybeSingle()
          if (fe) throw fe
          if (!f) return json({ error: "Facture introuvable : enregistrez-la d'abord." }, 404)
          const D: any = f.data || {}, B: any = D.buyer || {}
          if (D.pennylane?.id && !R.force) return json({ error: 'Cette facture est déjà dans Pennylane.', pennylane: D.pennylane }, 409)
          if (!String(B.rs || '').trim()) return json({ error: 'Le nom du client (bloc CLIENT) est vide.' }, 400)
          const slug = (x: string) => x.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)
          const ext = 'lucky-' + (String(B.siret || '').replace(/\s/g, '') || slug(String(B.rs)))
          // client : retrouvé par sa référence, sinon créé
          let cid: number | null = null
          try {
            const filter = encodeURIComponent(JSON.stringify([{ field: 'external_reference', operator: 'eq', value: ext }]))
            const l = await pl('/customers?filter=' + filter)
            const it = (l?.items || l?.data || [])[0]
            if (it?.id) cid = it.id
          } catch { /* recherche impossible : on crée le client */ }
          if (!cid) {
            const mails = String(B.email || '').split(/[;,\s]+/).filter((e: string) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(e))
            const siret = String(B.siret || '').replace(/\s/g, '')
            const c = await pl('/company_customers', { method: 'POST', body: JSON.stringify({
              name: String(B.rs).trim(),
              billing_address: { address: B.adresse || '', postal_code: B.cp || '', city: B.ville || '', country_alpha2: 'FR' },
              ...(mails.length ? { emails: mails } : {}),
              ...(siret.length >= 9 ? { reg_no: siret.slice(0, 9) } : {}),
              ...(B.tva ? { vat_number: String(B.tva).replace(/\s/g, '') } : {}),
              external_reference: ext,
            }) })
            cid = c?.id
          }
          if (!cid) throw new Error("Pennylane n'a pas renvoyé de numéro de client.")
          const VAT: Record<string, string> = { '20': 'FR_200', '10': 'FR_100', '5.5': 'FR_55', '2.1': 'FR_21', '0': 'exempt' }
          const lines: any[] = []
          for (const sct of D.sections || []) for (const l of sct.lines || []) {
            if (!num(l.q) && !num(l.pu)) continue
            const v = VAT[String(num(l.tva))] || 'FR_200'
            lines.push({ label: String(l.des || 'Prestation').slice(0, 250), quantity: num(l.q), unit: String(l.unit || 'piece'), raw_currency_unit_price: num(l.pu).toFixed(2), vat_rate: v, ...(sct.titre ? { description: String(sct.titre).slice(0, 250) } : {}) })
          }
          if (!lines.length) return json({ error: 'La facture ne contient aucune ligne.' }, 400)
          const inv = await pl('/customer_invoices', { method: 'POST', body: JSON.stringify({
            customer_id: cid, date: D.date, deadline: D.echeance || D.date, draft: true, currency: 'EUR',
            label: String(D.titre || D.numero || 'Facture').slice(0, 250), external_reference: String(D.numero || ''),
            ...(D.note ? { pdf_invoice_free_text: String(D.note).slice(0, 1000) } : {}),
            invoice_lines: lines,
          }) })
          const P = { id: inv?.id, numero: inv?.invoice_number || '', at: new Date().toISOString(), customer_id: cid }
          await sb.from('factures').update({ data: { ...D, pennylane: P } }).eq('id', f.id)
          return json({ ok: true, pennylane: P })
        }
        if (body.test) {
          const who = tname(ctx.userClaims?.id) || ctx.userClaims?.email || ''
          const html = mailHtml("Mail d'essai", [['Demandé par', who], ['Adresse de réception', to]],
            "Si vous lisez ce message, l'envoi automatique des bons et des tickets fonctionne.")
          const id = await sendMail(to, "Lucky Installations · mail d'essai", html, [], '', [], true)
          return json({ ok: true, id, to })
        }
        return json({ error: 'Rien à envoyer' }, 400)
      } catch (e) {
        console.error(e)
        return json({ error: (e as Error)?.message || String(e) }, 500)
      }
  }),
}
