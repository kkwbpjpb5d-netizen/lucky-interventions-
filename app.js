{
/* ========= Configuration ========= */
const SUPABASE_URL='https://kxmvwsskcajjcvylyyes.supabase.co';
const SUPABASE_KEY=window.LUCKY_KEY||'';
const NAMES=['Kevin','Tommy','Burak','Joseph','Luc'];
const APPV='20261221.1100';
const CO={name:'LUCKY INSTALLATIONS',addr:'10 rue des Pyrénées - DIDENHEIM 68350',tel:'03 89 45 72 23 - 06 34 84 37 12'};

const sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);

/* ========= Outils ========= */
const $=id=>document.getElementById(id);

/* ========= Icônes (traits fins) : remplacent les emojis partout dans l'application ========= */
const IC={chev:'<path d="m9 6 6 6-6 6"/>',plus:'<path d="M12 5v14M5 12h14"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="3.5"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',msg:'<path d="M4 5h16v11H9l-5 4z"/>',nav:'<path d="M3 11 21 3l-8 18-2-8z"/>',hist:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',fiche:'<rect x="4" y="4" width="16" height="16" rx="2"/><circle cx="12" cy="10" r="2.5"/><path d="M8 16.5c.8-1.6 2.2-2.5 4-2.5s3.2.9 4 2.5"/>',pen:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',clip:'<path d="m20 11-8.5 8.5a5 5 0 0 1-7-7L13 4a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4L15 7"/>',alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',down:'<path d="M12 4v12M6 11l6 6 6-6M4 20h16"/>',up:'<path d="M12 20V8M6 13l6-6 6 6M4 4h16"/>',bell:'<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"/>',build:'<path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6"/>',image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 17-5-5-9 8"/>',map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3"/>',cut:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 8.5 20 20M8.5 15.5 20 4"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',off:'<path d="M3 3l18 18M8 6h8a2 2 0 0 1 2 2v8M6 8v10a2 2 0 0 0 2 2h8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',pin:'<path d="M12 21s-7-6-7-11a7 7 0 1 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',ban:'<circle cx="12" cy="12" r="9"/><path d="m5.7 5.7 12.6 12.6"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',euro:'<path d="M18 6a7 7 0 1 0 0 12M4 10h10M4 14h10"/>',send:'<path d="M12 16V4M7 9l5-5 5 5M4 14v6h16v-6"/>',receipt:'<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',print:'<path d="M7 9V3h10v6M7 17H4v-8h16v8h-3"/><rect x="7" y="14" width="10" height="7"/>',zap:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',file:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>',users:'<circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9" r="2.5"/><path d="M2 20c.8-3.5 3.5-5.5 7-5.5s6.2 2 7 5.5M16 14.5c3 0 5 1.8 5.6 4.5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',ok:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',truck:'<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',tool:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/>',box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',folder:'<path d="M3 6h6l2 2h10v11H3z"/>',fuel:'<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M4 10h10M14 8l3 3v6a2 2 0 0 0 4 0V9l-3-3"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',home:'<path d="M3 11 12 4l9 7M5 10v10h14V10"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'};
const ic=(n,c='')=>IC[n]?`<svg class="ic${c?' '+c:''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`:'';
const EMI={'📷':'camera','📞':'phone','☎':'phone','💬':'msg','🚗':'nav','🧭':'compass','📋':'hist','ℹ':'fiche','✍':'pen','📎':'clip','⚠':'alert','⬇':'down','⬆':'up','🔔':'bell','🏗':'build','🖼':'image','🗺':'map','🔎':'search','🔑':'key','✂':'cut','📧':'mail','✉':'mail','📴':'off','🔢':'list','📅':'cal','📌':'pin','📍':'pin','⛔':'ban','🎤':'mic','💶':'euro','📤':'send','🧾':'receipt','🖨':'print','⚡':'zap','⚙':'gear','📄':'file','👥':'users','✅':'ok','🚚':'truck','🛠':'tool','🔧':'tool','📦':'box','📂':'folder','📁':'folder','⛽':'fuel','🏠':'home','⏳':'clock','⏰':'clock','⏱':'clock'};
const EMRE=/(?![©®™])\p{Extended_Pictographic}\uFE0F?\u20E3? ?/gu;
const unEmoji=s=>String(s).replace(EMRE,'').replace(/\uFE0F/g,'');
function deEmoji(root){
  const one=t=>{const v=t.nodeValue;if(!v||!/\p{Extended_Pictographic}/u.test(v))return;const p=t.parentNode;if(!p||p.nodeType!==1)return;
    if(p.closest('script,style,textarea,svg,[contenteditable],[data-keep-emoji]'))return;
    if(p.closest('option,optgroup,title')){if(EMRE.test(v)){EMRE.lastIndex=0;t.nodeValue=unEmoji(v)}EMRE.lastIndex=0;return}
    EMRE.lastIndex=0;if(!EMRE.test(v)){EMRE.lastIndex=0;return}EMRE.lastIndex=0;
    const tpl=document.createElement('template');
    tpl.innerHTML=v.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'})[c]).replace(EMRE,m=>{const k=m.replace(/[\uFE0F\u20E3 ]/g,'');return ic(EMI[k])||''}).replace(/\uFE0F/g,'');
    p.replaceChild(tpl.content,t)};
  if(root.nodeType===3)return one(root);
  if(root.nodeType!==1)return;
  if(root.closest&&root.closest('svg'))return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const L=[];while(w.nextNode())L.push(w.currentNode);L.forEach(one);
  const strip=e=>['title','aria-label','placeholder','alt'].forEach(a=>{const v=e.getAttribute&&e.getAttribute(a);if(v&&/\p{Extended_Pictographic}/u.test(v)){const n=unEmoji(v).trim();if(n!==v)e.setAttribute(a,n)}});
  strip(root);root.querySelectorAll('[title],[aria-label],[placeholder],[alt]').forEach(strip);
}
if(typeof MutationObserver!=='undefined')document.addEventListener('DOMContentLoaded',()=>{deEmoji(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')deEmoji(m.target);else m.addedNodes.forEach(n=>deEmoji(n))}}).observe(document.body,{childList:true,subtree:true,characterData:true})});
if(document.readyState!=='loading'&&document.body){deEmoji(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')deEmoji(m.target);else m.addedNodes.forEach(n=>deEmoji(n))}}).observe(document.body,{childList:true,subtree:true,characterData:true})}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const num=v=>{const n=parseFloat(String(v??'').replace(',','.').replace(/\s/g,''));return isFinite(n)?n:0};
const eurF=new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'});
const eur=n=>eurF.format(n||0);
const dF=new Intl.DateTimeFormat('fr-FR',{day:'2-digit',month:'2-digit',year:'numeric'});
const fd=s=>s?dF.format(parse(s)):'';
const wdF=new Intl.DateTimeFormat('fr-FR',{weekday:'short'});
const longF=new Intl.DateTimeFormat('fr-FR',{weekday:'long',day:'numeric',month:'long'});
const monF=new Intl.DateTimeFormat('fr-FR',{month:'long',year:'numeric'});
const nowHM=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const nb=n=>n?String(n).padStart(6,'0'):'(en attente)';
const rid=()=>crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2);
const CATS=['Carburant','Pièces / matériel','Péage / parking','Repas','Outillage','Achat BE','Autre'];
const STATUS={prevue:'Prévue',brouillon:'En cours',envoye:'Envoyé au bureau',traite:'Traité'};
const BONKEYS=['kind','metro','liv','pv','type','cli','mat','lignes','diag','horsZone','km','temps','taux','acompte','paiement','date','arrivee','depart','nomClient','sigClient','sigTech','ccOff','ccPlus','noClient','fluide','be','sigTechPv','sigClientPv','prev'];
const errMsg=e=>{const m=(e&&e.message)||String(e);if(/Failed to fetch|NetworkError|network/i.test(m))return 'Pas de connexion internet.';if(/row-level security|permission/i.test(m))return "Action non autorisée pour ce compte.";return m};

/* ========= État ========= */
let TKP=[],cumRO=null;
let ME=null,PROF=[],S={email:'',z1:39,z2:49,z3:59,taux:55,km:.6,tva:20},CL=[],JB=[],BN=[],TK=[],PH=[],CFX=new Set();
let V='prog',cur=null,day=iso(today()),month=iso(today()).slice(0,7),q='',ftech='';
const URLS={};
const isB=()=>ME&&ME.role==='bureau';
const client=id=>CL.find(c=>c.id===id);
const fold=x=>String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const cliHay=c=>fold([c.rs,c.ville,c.cp,c.adresse,c.contact,c.tel,c.tel&&c.tel.replace(/\s/g,''),c.email,c.code].join(' '));
// analyse d'un client collé en un bloc (bordereau Métro, mail…) : nom / contact (n° carte) adresse CP ville Tél.
function cliParse(txt){
  let s=String(txt||'').replace(/\s+/g,' ').trim();if(!s)return null;const o={};
  const em=s.match(/[^\s@,;:()]+@[^\s@,;:()]+\.[a-z]{2,}/i);if(em){o.email=em[0];s=s.replace(em[0],' ')}
  const tl=s.match(/(?:t[ée]l(?:[ée]phone)?\.?|portable|mobile|gsm)?\s*:?\s*((?:\+33\s?|0)[1-9](?:[\s.-]?\d{2}){4})(?!\d)/i);
  if(tl){o.tel=tl[1].replace(/^\+33\s?/,'0').replace(/\D/g,'').replace(/(\d{2})(?=\d)/g,'$1 ');s=s.replace(tl[0],' ')}
  const ca=s.match(/\(\s*(\d{9,14})\s*\)/);if(ca){o.carte=ca[1];s=s.replace(ca[0],' ')}
  s=s.replace(/\s+/g,' ').replace(/[\s,;:-]+$/,'').trim();
  const cv=s.match(/(?:^|[\s,])(\d{5})\s+([A-Za-zÀ-ÿ'’][A-Za-zÀ-ÿ'’ -]*?)\s*$/);
  if(!cv)return Object.keys(o).length?Object.assign({rs:s},o):null;
  o.cp=cv[1];o.ville=cv[2].trim();s=s.slice(0,cv.index).replace(/[\s,]+$/,'').trim();
  const ST='rue|r\\.|passage|avenue|av\\.?|bd|boulevard|place|pl\\.|chemin|ch\\.|route|rte|faubourg|fbg|impasse|imp\\.?|all[ée]e|quai|cours|square|zone|za|zi|zac|lieu[- ]dit|lotissement|lot\\.|parc|centre|cc|cit[ée]|domaine|mont[ée]e|sentier|voie|esplanade|promenade|r[ée]sidence|hameau';
  const re=new RegExp(`(?:^|\\s)((?:\\d{1,4}\\s?(?:bis|ter|[a-c])?,?\\s+)?(?:${ST})(?=\\s|$))`,'ig');let m,at=-1;
  while((m=re.exec(s))){const i=m.index+(m[0].length-m[1].length);if(i>0){at=i;break}}
  if(at<0){const n=s.match(/\s(\d{1,4}\s?(?:bis|ter)?\s+[A-Za-zÀ-ÿ])/);if(n)at=n.index+1}
  let name=at>0?s.slice(0,at).trim():s;if(at>0)o.adresse=s.slice(at).trim();
  name=name.replace(/[\s,;:-]+$/,'');const sl=name.split(/\s+\/\s+/);
  o.rs=sl[0].trim();if(sl.length>1)o.contact=sl.slice(1).join(' / ').trim();
  return o;
}
// adresse ou téléphone tapés dans la mauvaise case (panne, entrepôt, contact…) : on les retrouve quand même pour Waze et Appeler
const ADR_ST='rue|passage|avenue|av\\.?|bd|boulevard|place|pl\\.|chemin|route|rte|faubourg|fbg|impasse|imp\\.?|all[ée]e|quai|cours|square|zone|za|zi|zac|lieu[- ]dit|lotissement|parc|centre|cc|cit[ée]|domaine|mont[ée]e|sentier|voie|esplanade|promenade|r[ée]sidence|hameau';
function infoIn(txt){
  const o={raw:[]};const all=String(txt||'');if(!all.trim())return o;
  const tl=all.match(/((?:\+33\s?|0)[1-9](?:[\s.-]?\d{2}){4})(?!\d)/);
  if(tl){o.tel=tl[1].replace(/^\+33\s?/,'0').replace(/\D/g,'').replace(/(\d{2})(?=\d)/g,'$1 ');o.raw.push(tl[0])}
  for(const seg of all.split(/[\n;|\t]+/)){if(o.adresse)break;
    const sg=tl?seg.replace(tl[0],' '):seg;
    const cv=sg.match(/(?:^|[\s,])(\d{5})\s+((?:(?:saint|sainte|st|ste|le|la|les)[\s-]+)?[A-Za-zÀ-ÿ'’][A-Za-zÀ-ÿ'’-]*(?:\s+(?:cedex|(?:sur|sous|en|lès|lez|les|le|la)\s+[A-Za-zÀ-ÿ'’-]+))?)/i);
    const sre=new RegExp(`(\\d{1,4}\\s?(?:bis|ter|[a-c])?,?\\s+)?\\b(?:${ADR_ST})\\s+[A-Za-zÀ-ÿ'’0-9]`,'i');
    if(cv){const before=sg.slice(0,cv.index);const m=before.match(sre);
      if(m){const a=before.slice(m.index).replace(/[\s,]+$/,'').trim();o.adresse=a;o.cp=cv[1];o.ville=cv[2].trim();o.raw.push(sg.slice(m.index,cv.index+cv[0].length).trim())}
      else{const n=before.match(/(\d{1,4}\s?(?:bis|ter)?,?\s+[A-Za-zÀ-ÿ][^,]*?)[\s,]*$/);
        if(n){o.adresse=n[1].trim();o.raw.push(sg.slice(n.index,cv.index+cv[0].length).trim())}else o.raw.push(cv[0].trim());o.cp=cv[1];o.ville=cv[2].trim()}}
    else{const m=sg.match(new RegExp(`\\d{1,4}\\s?(?:bis|ter)?,?\\s+(?:${ADR_ST})\\s+[^,]{2,60}`,'i'));if(m){o.adresse=m[0].trim();o.raw.push(m[0])}}}
  return o}
const JTXT=['defaut','entrepot','note','consigne','info'];
const jInfo=(j,c)=>infoIn([...JTXT.map(k=>j&&typeof j[k]==='string'?j[k]:''),c&&c.contact,c&&c.rs].filter(Boolean).join('\n'));
function jcli(j){const c=client(j.client_id);if(!c)return c;const noA=!(c.adresse||c.ville),noT=!c.tel;if(!noA&&!noT)return c;
  const d=jInfo(j,c);if(!(noA&&(d.adresse||d.ville))&&!(noT&&d.tel))return c;
  return {...c,...(noA&&(d.adresse||d.ville)?{adresse:d.adresse||'',cp:d.cp||c.cp||'',ville:d.ville||''}:{}),...(noT&&d.tel?{tel:d.tel}:{})}}
/* ========= Code postal retrouvé tout seul (Base Adresse Nationale) ========= */
// grandes villes à plusieurs codes : il faut la rue ; sans rue, on ne devine que si la commune n'a qu'un code postal
const CPC={};
async function cpFind(adr,ville){
  adr=String(adr||'').replace(/\s+/g,' ').trim();ville=String(ville||'').replace(/\s+/g,' ').trim();if(!ville)return null;
  const k=fold(adr+'|'+ville);if(k in CPC)return CPC[k];const fv=fold(ville).replace(/[^a-z0-9]+/g,' ').replace(/\bcedex\b.*$/,'').trim();
  const same=c=>{const x=fold(c||'').replace(/[^a-z0-9]+/g,' ').trim();return x===fv||x.replace(/\bst\b/g,'saint')===fv.replace(/\bst\b/g,'saint')};
  let res=null;
  if(adr&&/[a-z]{3}/i.test(adr)){for(const u of ['https://data.geopf.fr/geocodage/search?limit=5&q=','https://api-adresse.data.gouv.fr/search/?limit=5&q=']){
    try{const r=await fetch(u+encodeURIComponent(adr+' '+ville));if(!r.ok)continue;const j=await r.json();
      const f=(j.features||[]).find(f=>f.properties&&f.properties.postcode&&['housenumber','street','locality'].includes(f.properties.type)&&(f.properties.score||0)>=.45&&same(f.properties.city));
      res=f?{cp:f.properties.postcode,ville:f.properties.city}:null;break}catch(e){}}}
  if(!res){try{const r=await fetch('https://geo.api.gouv.fr/communes?fields=nom,codesPostaux&limit=8&nom='+encodeURIComponent(ville));if(r.ok){const L=(await r.json()).filter(c=>same(c.nom));
    const cps=[...new Set(L.flatMap(c=>c.codesPostaux||[]))];if(cps.length===1)res={cp:cps[0],ville:L[0].nom}}}catch(e){}}
  CPC[k]=res;return res}
// fiche client sans code postal : on le cherche et on l'enregistre
async function cliCpFix(c){if(!c||String(c.cp||'').trim()||!String(c.ville||'').trim())return false;const r=await cpFind(c.adresse,c.ville);if(!r)return false;
  c.cp=r.cp;const u=await sb.from('clients').update({cp:r.cp}).eq('id',c.id);return !u.error}
async function cpBon(b){if(!b||!b.cli||String(b.cli.cp||'').trim()||!String(b.cli.ville||'').trim())return;const r=await cpFind(b.cli.adresse,b.cli.ville);if(!r||String(b.cli.cp||'').trim())return;
  b.cli.cp=r.cp;touchBon();const e=document.querySelector('[data-b="cli.cp"]');if(e&&!e.value)e.value=r.cp}
async function cpAll(btn){const L=CL.filter(c=>!c.passage&&!String(c.cp||'').trim()&&String(c.ville||'').trim());if(!L.length)return toast('Toutes les fiches avec une ville ont déjà leur code postal.');
  let ok=0;const ko=[];for(const [i,c] of L.entries()){if(btn)btn.textContent=`Recherche… ${i+1}/${L.length}`;(await cliCpFix(c))?ok++:ko.push(c.rs);await new Promise(r=>setTimeout(r,120))}
  render();open(`<button class="x" type="button" data-act="close">Fermer</button><h2>Codes postaux</h2><p>${ok} fiche${ok>1?'s':''} complétée${ok>1?'s':''}.</p>${ko.length?`<p><b>${ko.length} à vérifier</b> (rue absente ou ville à plusieurs codes postaux) :</p><ul>${ko.slice(0,60).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}`)}
const cpTimed=(p,ms=3500)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(null),ms))]);
// nouveau client tapé ou collé : on range les infos dans la fiche, et on réutilise la fiche si elle existe déjà (même n° de carte ou même nom)
async function newCli(text){
  const o=cliParse(text)||{rs:String(text||'').trim()};o.rs=(o.rs||String(text).trim()).slice(0,120);
  const ex=CL.find(c=>!c.passage&&((o.carte&&c.carte===o.carte)||fold(c.rs).trim()===fold(o.rs).trim()));
  if(ex){const fill={};for(const k of ['contact','carte','adresse','cp','ville','tel','email'])if(o[k]&&!ex[k])fill[k]=o[k];
    if(Object.keys(fill).length){const u=await sb.from('clients').update(fill).eq('id',ex.id).select().single();if(!u.error)Object.assign(ex,u.data)}await cpTimed(cliCpFix(ex));return ex}
  const c=await must(sb.from('clients').insert(o).select().single());CL.push(c);CL.sort((a,b)=>a.rs.localeCompare(b.rs,'fr'));await cpTimed(cliCpFix(c));return c}
const cliPrev=t=>{const o=cliParse(t);return o&&(o.ville||o.tel||o.carte)?[o.rs,o.contact,o.adresse,[o.cp,o.ville].filter(Boolean).join(' '),o.tel?'☎ '+o.tel:'',o.carte?'carte '+o.carte:''].filter(Boolean).join(' · '):''};
function cliFind(text,n=8){const w=fold(text).split(/\s+/).filter(Boolean);if(!w.length)return [];const r=[];for(const c of CL){if(c.passage)continue;const h=cliHay(c);if(w.every(x=>h.includes(x))){r.push(c);if(r.length>=n)break}}return r}
const bon=id=>BN.find(b=>b.id===id);
const techs=()=>PROF.filter(p=>p.role==='tech').sort((a,b)=>{const i=NAMES.indexOf(a.name),j=NAMES.indexOf(b.name);return (i<0?99:i)-(j<0?99:j)||a.name.localeCompare(b.name)});
const tname=id=>(PROF.find(p=>p.id===id)||{}).name||'';
const KINDS=[['metro','Métro'],['lucky','Lucky SAV'],['lrms','Lucky LRMS'],['pv','PV réception Métro'],['be',"Bureau d'études"],['previsite','Prévisite']];
const KLONG={metro:"Bon d'intervention Métro",lucky:"Bon d'intervention Lucky SAV",lrms:"Rapport d'intervention LRMS (livraison)",pv:'PV de réception Métro',be:"Rapport d'intervention · Bureau d'études",previsite:'Rapport de prévisite'};
const kname=k=>(KINDS.find(x=>x[0]===k)||KINDS[1])[1];
const isFact=b=>b.kind==='lucky'||b.kind==='metro';
const ttcOf=(b,withCat=true)=>isFact(b)?calc(b,withCat).ttc:0;
const money=b=>isFact(b)?eur(calc(b).ttc):'—';
const PRODK=[['livre','Livré / déballé'],['racc','Raccordé'],['serv','Mis en service'],['expl','Explication fonctionnement']];
const AVISK=[['conf','Conformité du produit'],['dep','Produits déposés (à ma demande)'],['racc','Raccordement effectué'],['expl','Explication du fonctionnement'],['qual','Qualité de la prestation, satisfait'],['degats','Dégâts subis lors de la livraison']];
const blankProd=()=>({nom:'',livre:'',racc:'',serv:'',expl:''});
const blankX=()=>({metro:{num:'',dossier:'',panne:'',clos:false},liv:{metroDe:'',produits:[blankProd()],comTech:'',deposes:'',fourniture:'',avis:{conf:'',dep:'',racc:'',expl:'',qual:'',degats:''},comClient:'',paye:false,payeMode:''},pv:{dossierBE:'',enseigne:'',repNom:'',repFonction:'',repDate:''},be:{dossier:'',dateFin:'',equip:[blankEq()],racc:{},raccNote:'',ctrl:{},reserves:'',recep:{},comTech:'',comCli:''},prev:{dem:'',equip:'',arr:{},acc:{},accNote:'',conf:{},why:{},dims:'',comTech:''}});
const blankEq=()=>({nom:'',code:'',pose:'',ess:''});
const BERAC=[['elec','Électricité'],['eau','Eau'],['evac','Évacuation'],['gaz','Gaz'],['extr','Extraction / hotte'],['froid','Froid']];
const BECTL=[['gaz','Étanchéité gaz contrôlée'],['essais','Essais de fonctionnement'],['form',"Formation du client à l'utilisation"],['notice','Notice et garanties remises'],['net','Chantier nettoyé, déchets évacués']];
const BEREC=[['conf','Conforme'],['res','Avec réserves'],['form','Formation reçue']];
const isBE=s=>/bureau\s*d.?\s*[ée]tudes?/i.test(String(s||''));
const lastKind=()=>{const k=localStorage.getItem('lucky-kind');return KINDS.some(x=>x[0]===k)?k:'lucky'};
function blankBon(){return {kind:lastKind(),...blankX(),type:'Hors garantie',cli:{rs:'',adresse:'',ville:'',cp:'',contact:'',tel:'',entrepot:'',carte:''},mat:{design:'',marque:'',ref:'',serie:'',defauts:'',travaux:''},lignes:[],diag:'',horsZone:false,km:'',temps:'',taux:'',acompte:'',paiement:'',date:iso(today()),arrivee:'',depart:'',nomClient:'',sigClient:'',sigTech:'',ccOff:[],ccPlus:[],fluide:{recharge:false,gaz:'',autre:'',kg:''}}}
function pick(c){return {rs:c.rs||'',adresse:c.adresse||'',ville:c.ville||'',cp:c.cp||'',contact:c.contact||'',tel:c.tel||'',entrepot:c.entrepot||'',carte:c.carte||''}}
function fromRow(r){const b=Object.assign(blankBon(),{kind:'lucky'},r.data||{});b.fluide=Object.assign({recharge:false,gaz:'',autre:'',kg:''},b.fluide||{});const X=blankX();b.metro=Object.assign(X.metro,b.metro||{});b.liv=Object.assign(X.liv,b.liv||{});b.liv.avis=Object.assign(X.liv.avis,b.liv.avis||{});if(!Array.isArray(b.liv.produits))b.liv.produits=[];b.pv=Object.assign(X.pv,b.pv||{});b.be=Object.assign(X.be,b.be||{});['racc','ctrl','recep'].forEach(k=>{if(!b.be[k]||typeof b.be[k]!=='object')b.be[k]={}});if(!Array.isArray(b.be.equip))b.be.equip=[];b.prev=Object.assign(X.prev,b.prev||{});['arr','acc','conf','why'].forEach(k=>{if(!b.prev[k]||typeof b.prev[k]!=='object')b.prev[k]={}});b.cli=Object.assign(blankBon().cli,b.cli||{});b.mat=Object.assign(blankBon().mat,b.mat||{});b.lignes=b.lignes||[];return Object.assign(b,{id:r.id,num:r.num,job_id:r.job_id,client_id:r.client_id,tech_id:r.tech_id,status:r.status,total_ttc:r.total_ttc,updated_at:r.updated_at,sent_at:r.sent_at,mailed_at:r.mailed_at,client_mailed_at:r.client_mailed_at})}
const bonData=b=>{const o={};BONKEYS.forEach(k=>o[k]=b[k]);return o};
const locked=b=>!isB()&&b.status==='traite';

/* ========= Chargement ========= */
async function must(p){const {data,error}=await p;if(error)throw error;return data}
let CAT=[],PRIX={};
const catOf=code=>CAT.find(c=>c.code===code);
// Prix du catalogue : lisibles uniquement par le bureau (table protégée côté base)
const lpu=l=>l.code?(PRIX[l.code]&&PRIX[l.code].prix_ht!=null?num(PRIX[l.code].prix_ht):0):num(l.pu);
async function loadCat(){
  const {data,error}=await sb.from('catalogue').select('code,designation,description,unite,tva,actif').order('designation');
  CAT=error?[]:data;PRIX={};
  if(isB()){const r=await sb.from('catalogue_prix').select('code,prix_ht,prix_achat');if(!r.error)r.data.forEach(p=>PRIX[p.code]=p)}
}
async function loadAll(){
  const from=iso(addD(today(),isB()?-125:-60));
  const [pr,st,cl,jb,bn]=await Promise.all([
    must(sb.from('profiles').select('id,name,role,budget,tel,patron')),
    must(sb.from('settings').select('*').eq('id',1).maybeSingle()),
    must(sb.from('clients').select('*').order('rs')),
    must(sb.from('jobs').select('*').gte('date',from).order('date').order('time')),
    must(sb.from('bons').select('*').order('num',{ascending:false}).limit(1000))
  ]);
  PROF=pr;if(st)S=st;CL=cl;JB=jb.filter(j=>!j.planif);BN=bn.map(fromRow);
  if(ME&&PROF.some(p=>p.id===ME.id&&p.role!=='tech')){const r=await sb.from('jobs').select('*').eq('planif',true).order('created_at');RDV=r.error?[]:r.data}else RDV=[];
  {const r=await sb.from('photos').select('bon_id,kind').in('kind',['cerfa','scan']);if(!r.error){CFX=new Set(r.data.filter(x=>x.kind==='cerfa').map(x=>x.bon_id));SCX=new Set(r.data.filter(x=>x.kind==='scan').map(x=>x.bon_id))}}
  await loadNotes();
  ME=PROF.find(p=>p.id===ME.id)||ME;
  await loadCat();await loadPF();await loadFac();
  HTD=null;  if(OQU===ME.id)qApply();setOff(false);snapSave();if(OQ.length)setTimeout(qFlush,0);setTimeout(signPj,0);
}
async function loadTickets(){
  const [y,m]=month.split('-').map(Number);
  const [a,b]=await Promise.all([
    must(sb.from('tickets').select('*').gte('date',month+'-01').lt('date',iso(new Date(y,m,1))).order('date',{ascending:false})),
    must(sb.from('tickets').select('id,tech_id,date,montant,litres,category,carte').gte('date',iso(new Date(y,m-2,1))).lt('date',month+'-01'))]);
  TK=a;TKP=b;
  await signUrls('tickets',TK.flatMap(t=>[t.path,cptOf(t)]).filter(Boolean));
}
let BT=[];
async function loadBonTickets(id){if(OFF){BT=[];return}BT=await must(sb.from('tickets').select('*').eq('bon_id',id).order('date'));await signUrls('tickets',BT.flatMap(t=>[t.path,cptOf(t)]).filter(Boolean))}
async function refreshTickets(){if(V==='bon')await loadBonTickets(cur);else if(V==='compta')await loadR();else if(V==='pfs')await loadPFT();else await loadTickets()}
async function loadPhotos(filter){
  let qy=sb.from('photos').select('*').order('created_at');
  qy=filter.bon?qy.eq('bon_id',filter.bon):qy.eq('client_id',filter.client);
  const pk='ph-'+(filter.bon?'b'+filter.bon:'c'+filter.client);let r=null;
  if(!OFF){try{r=await must(qy);IDB.set(pk,r)}catch(e){if(!isNet(e))throw e;setOff(true)}}
  if(!r)r=(await IDB.get(pk))||[];
  PH=[...r,...qPhotos(filter)];
  if(!OFF)await signUrls('photos',r.map(p=>p.path));
}
async function signUrls(bucket,paths){
  const need=paths.filter(p=>!URLS[bucket+'/'+p]);if(!need.length)return;
  const {data}=await sb.storage.from(bucket).createSignedUrls(need,3600*6);
  (data||[]).forEach(d=>{if(d.signedUrl)URLS[bucket+'/'+d.path]=d.signedUrl});
}
const purl=(bucket,p)=>URLS[bucket+'/'+p]||'';

/* ========= Enregistrement ========= */
let pend=0;
function sv(state){const el=$('sv');if(!el)return;el.textContent=state==='busy'?'Enregistrement…':state==='err'?'Non enregistré, vérifiez la connexion':OFF?'Enregistré sur le téléphone':'Enregistré';el.style.color=state==='err'?'var(--red)':''}
const timers={};
function later(key,fn,ms=700){clearTimeout(timers[key]);sv('busy');timers[key]=setTimeout(async()=>{pend++;try{await fn();sv('ok')}catch(e){sv('err');toast(errMsg(e))}finally{pend--}},ms)}
async function saveBon(b){
  const row={data:bonData(b),total_ttc:Math.round(ttcOf(b,false)*100)/100,tech_id:b.tech_id||null,client_id:b.client_id||null};
  if(OFF||qHas(b.id)){qAdd({t:'bon',id:b.id,row});return snapSave()}
  const {error}=await sb.from('bons').update(row).eq('id',b.id);
  if(error){if(!isNet(error))throw error;setOff(true);qAdd({t:'bon',id:b.id,row});return}
  snapSave();
}
async function newBon(row){
  if(!OFF){const {data,error}=await sb.from('bons').insert(row).select().single();if(!error){BN.unshift(fromRow(data));snapSave();return data.id}if(!isNet(error))throw error;setOff(true)}
  row=Object.assign({id:rid()},row);qAdd({t:'newbon',row,at:new Date().toISOString()});BN.unshift(fromRow(Object.assign({num:0,status:'brouillon'},row)));snapSave();return row.id}
async function phUp(path,blob,row){
  if(!OFF&&!qHas(row.bon_id)){try{const {error}=await sb.storage.from('photos').upload(path,blob,{contentType:'image/jpeg'});if(error)throw error;return await must(sb.from('photos').insert(row).select().single())}catch(e){if(!isNet(e))throw e;setOff(true)}}
  const at=new Date().toISOString();qAdd({t:'photo',row,blob,at});return Object.assign({id:'local-'+path,local:true,created_at:at},row)}
/* ========= Hors connexion ========= */
// Sans réseau : l'appli s'ouvre avec les dernières données, et tout ce qui est fait (rapports, photos, envoi, heures)
// est gardé sur le téléphone puis envoyé tout seul dès que le réseau revient.
let OFF=false,OQ=[],OQU='',flushing=false;
const isNet=e=>{if(typeof navigator!=='undefined'&&navigator.onLine===false)return true;const m=String((e&&(e.message||e.name))||e||'');return /Failed to fetch|Load failed|NetworkError|network|FetchError|timed? ?out|aborted/i.test(m)};
const IDB=(()=>{let p;const db=()=>p||(p=new Promise((res,rej)=>{const r=indexedDB.open('lucky',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
  const tx=(m,f)=>db().then(d=>new Promise((res,rej)=>{const t=d.transaction('kv',m);const q=f(t.objectStore('kv'));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)}));
  return {get:k=>tx('readonly',s=>s.get(k)).catch(()=>undefined),set:(k,v)=>tx('readwrite',s=>s.put(v,k)).catch(()=>{})}})();
const toRow=b=>({id:b.id,num:b.num,job_id:b.job_id||null,client_id:b.client_id||null,tech_id:b.tech_id||null,status:b.status,total_ttc:b.total_ttc,updated_at:b.updated_at,sent_at:b.sent_at,mailed_at:b.mailed_at,client_mailed_at:b.client_mailed_at,data:bonData(b)});
let snapT=null;
function snapSave(){if(!ME||!ME.id||!ME.name)return;clearTimeout(snapT);snapT=setTimeout(()=>{
  IDB.set('snap-'+ME.id,{at:new Date().toISOString(),ME,PROF,S,CL,JB,BN:BN.map(toRow),CFX:[...CFX],CAT,PRIX:isB()?PRIX:{}});
  try{localStorage.setItem('lucky-last-uid',ME.id)}catch(e){}},300)}
async function snapLoad(uid){const s=uid&&await IDB.get('snap-'+uid);if(!s)return false;
  ME=s.ME;PROF=s.PROF||[];S=s.S||S;CL=s.CL||[];JB=s.JB||[];BN=(s.BN||[]).map(fromRow);CFX=new Set(s.CFX||[]);CAT=s.CAT||[];PRIX=s.PRIX||{};OFFAT=s.at;
  await qLoad();qApply();return true}
let OFFAT='';
async function qLoad(){if(!ME)return;const q=await IDB.get('q-'+ME.id);OQ=Array.isArray(q)?q:[];OQU=ME.id}
function qSave(){if(OQU)IDB.set('q-'+OQU,OQ);offBar()}
// rejoue sur les données chargées ce qui attend encore d'être envoyé
function qApply(){for(const o of OQ){
  if(o.t==='newbon'&&!BN.some(b=>b.id===o.row.id))BN.unshift(fromRow(Object.assign({num:0,status:'brouillon'},o.row)));
  if(o.t==='bon'||o.t==='status'){const b=BN.find(x=>x.id===o.id);if(b)Object.assign(b,fromRow(Object.assign(toRow(b),o.row)),{num:b.num})}
}}
function qAdd(op){
  if(op.t==='bon'){const nb_=OQ.find(o=>o.t==='newbon'&&o.row.id===op.id);if(nb_){Object.assign(nb_.row,op.row);return qSave()}
    const ex=OQ.find(o=>o.t==='bon'&&o.id===op.id);if(ex){ex.row=op.row;return qSave()}}
  if(op.t==='heures'){const ex=OQ.find(o=>o.t==='heures'&&o.key===op.key);if(ex){ex.row=op.row;return qSave()}}
  OQ.push(op);qSave();snapSave();
}
const qHas=id=>OQ.some(o=>o.id===id||(o.row&&o.row.id===id));
const qPhotos=f=>OQ.filter(o=>o.t==='photo'&&(f.bon?o.row.bon_id===f.bon:o.row.client_id===f.client)).map(o=>{const k='photos/'+o.row.path;if(!URLS[k])URLS[k]=URL.createObjectURL(o.blob);return Object.assign({id:'local-'+o.row.path,local:true,created_at:o.at},o.row)});
function setOff(v){if(OFF===v)return;OFF=v;offBar();if(!v)OFFAT=''}
function offBar(){let el=$('offb');if(!el){el=document.createElement('div');el.id='offb';el.className='offb';el.setAttribute('role','status');document.body.appendChild(el)}
  const n=OQ.length,err=OQ.find(o=>o.err);
  if(!OFF&&!n){if(el._had){el._had=0;el.hidden=false;el.className='offb okb';el.innerHTML=`${ic('ok')} <b>Réseau revenu</b> · tout est envoyé`;clearTimeout(el._t);el._t=setTimeout(()=>{el.hidden=true},3500);return}el.hidden=true;return}
  el._had=1;el.hidden=false;el.className='offb'+(OFF?' off':'');
  el.innerHTML=(OFF?`📴 <b>Hors connexion</b>${OFFAT?' · données du '+esc(dtF.format(new Date(OFFAT))):''}`:`<span class="spin">${ic('down')}</span> <b>Envoi en cours</b>`)
   +(n?` · ${n} envoi${n>1?'s':''} en attente sur ce téléphone`:'')+(err&&!OFF?` · <span title="${esc(err.err)}">un envoi bloque : ${esc(err.err)}</span>`:'')
   +(n?` <button type="button" data-act="qflush">Réessayer</button>`:'');
}
async function qFlush(){
  if(flushing||!OQ.length||!ME)return;flushing=true;offBar();
  try{const {data}=await sb.auth.getSession();if(!data||!data.session){if(await reach()){setOff(false);started=null;ME=null;vLogin("Reconnectez-vous : rien n'est perdu, les envois en attente partiront juste après.")}else setOff(true);return}
    const failed=new Set();
    for(const o of [...OQ]){
      const id=o.id||(o.row&&o.row.id)||(o.row&&o.row.bon_id);
      if(failed.has(id))continue;
      try{
        if(o.t==='newbon'){const r=await must(sb.from('bons').upsert(o.row,{onConflict:'id'}).select().single());const b=BN.find(x=>x.id===r.id);if(b){b.num=r.num;b.updated_at=r.updated_at}}
        else if(o.t==='bon')await must(sb.from('bons').update(o.row).eq('id',o.id));
        else if(o.t==='status'){await must(sb.from('bons').update(o.row).eq('id',o.id));
          if(o.mail&&!o.mailed){const r=await mailIt({bon_id:o.id});o.mailed=1;const b=BN.find(x=>x.id===o.id);if(b){b.mailed_at=r.mailed_at;if(r.client_to)b.client_mailed_at=new Date().toISOString()}toast(r.secours?'Rapport transmis au bureau':'Rapport envoyé au bureau'+(r.to?' ('+r.to+')':''))}}
        else if(o.t==='photo'){const up=await sb.storage.from('photos').upload(o.row.path,o.blob,{contentType:'image/jpeg'});
          if(up.error&&!/exist|duplicate/i.test(up.error.message))throw up.error;
          const row=await must(sb.from('photos').insert(o.row).select().single());const i=PH.findIndex(p=>p.path===row.path);if(i>=0)PH[i]=row}
        else if(o.t==='heures'){const {error}=await sb.from('heures').upsert(o.row,{onConflict:'tech_id,date,personne'});if(error)throw error}
        OQ.splice(OQ.indexOf(o),1);qSave();
      }catch(e){if(isNet(e)){setOff(true);return}
        o.err=errMsg(e);qSave();if(id)failed.add(id)}
    }
    const was=OFF;setOff(false);const typing=document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||!$('ov').hidden;
    if(was&&!['bon','reglages'].includes(V)){try{await loadAll()}catch(e){}}
    if(!typing)render();
  }finally{flushing=false;offBar();snapSave()}
}
window.addEventListener('online',()=>setTimeout(qFlush,1500));
setInterval(()=>{if(OQ.length||OFF)qFlush().then(()=>{if(OFF&&!OQ.length&&navigator.onLine)loadAll().then(()=>{setOff(false);render()}).catch(()=>{})})},30000);
async function offStart(uid){if(!(await snapLoad(uid)))return false;setOff(true);started=uid;V='prog';cur=null;if(isB()){eqDay=iso(today());go('equipe')}else render();return true}

window.addEventListener('beforeunload',e=>{if(pend||Object.values(timers).some(Boolean)&&$('sv')?.textContent==='Enregistrement…'){e.preventDefault();e.returnValue=''}});

/* ========= Interface générale ========= */
const VIEWS=[['prog','Programme'],['bons','Rapports'],['frais','Dépenses'],['bl','BL'],['heures','Heures'],['clients','Clients']];
// bureau : 5 rubriques, chacune avec ses sous-onglets
const GRP={equipe:['equipe','heures'],prog:['agenda','semaine','prog','plan'],bons:['bons'],clients:['clients'],argent:['compta','facs','pfs','frais','patron','bl']};
const GLAB={equipe:'Équipe',prog:'Programme',bons:'Rapports',clients:'Clients',argent:'Comptabilité'};
const SUBL={accueil:'Cockpit',semaine:'Semaine par technicien',equipe:"Aujourd'hui",heures:'Heures',prog:'Planning par technicien',agenda:'Agenda',plan:'Créer un programme',compta:'Rentabilité',facs:'Factures du mois',pfs:'Préfacturation au bon',frais:'Dépenses',patron:'Tickets patron',bl:'BL scannés'};
const vBase=v=>v==='bon'?'bons':v==='pf'?'pfs':v==='fac'?'facs':v==='client'?'clients':v==='tech'?'equipe':v;
const gOf=v=>Object.keys(GRP).find(g=>GRP[g].includes(vBase(v)))||'';
function subnav(){if(!isB())return '';const g=gOf(V);if(!g||GRP[g].length<2)return '';const b=vBase(V);
  return `<nav class="subnav" aria-label="${esc(GLAB[g])}">${GRP[g].map(k=>`<button type="button" data-go="${k}" aria-current="${b===k}">${SUBL[k]}</button>`).join('')}</nav>`}
function chrome(){
  const v=isB()?gOf(V):vBase(V);
  const list=isB()?Object.keys(GRP).map(g=>[GRP[g][0],GLAB[g],g]):VIEWS.map(([k,l])=>[k,l,k]);
  const btns=list.map(([k,l,g])=>`<button type="button" data-go="${k}" aria-current="${v===g}">${l}</button>`).join('');
  const NAVI={accueil:'home',semaine:'cal',equipe:'users',prog:'cal',agenda:'cal',bons:'file',clients:'fiche',argent:'euro',compta:'euro',frais:'receipt',patron:'receipt',bl:'box',heures:'clock'};
  $('nav').innerHTML=btns;
  $('bot').innerHTML=list.map(([k,l,g])=>`<button type="button" data-go="${k}" aria-current="${v===g}">${ic(NAVI[g]||NAVI[k]||'file')}<span>${l}</span></button>`).join('');
  $('bot').style.gridTemplateColumns=`repeat(${list.length},minmax(0,1fr))`;
  sideBuild();
  document.body.classList.toggle('b6tech',!isB());
  if(!isB()){$('who').innerHTML=`<button type="button" class="b6tsy" data-act="refresh" aria-label="Actualiser" title="Actualiser">↻</button><button type="button" class="b6tme${V==='reglages'?' on':''}" data-go="reglages" aria-label="Mon compte" title="Mon compte">${b6av(ME.id,'s')}</button>`;return}
  $('who').innerHTML=`<span class="me">${esc(ME.name)}</span><button type="button" class="gear" data-go="reglages" aria-label="${isB()?'Réglages':'Mon compte'}" title="${isB()?'Réglages':'Mon compte'}">⚙</button><button type="button" data-act="refresh" aria-label="Actualiser" title="Actualiser">↻</button><button type="button" data-act="logout">Sortir</button>`;
}
// --- Menu latéral en verre (bureau, sur ordinateur) ---
const SIDEI={equipe:'users',prog:'cal',bons:'file',clients:'fiche',argent:'euro'};
const SIDEC=['#f2b84b','#5fd38d','#e98bb5','#7cb6ff','#c9a7ff','#ffd27a'];
const sideOn=()=>isB()&&typeof matchMedia==='function'&&matchMedia('(min-width:1100px)').matches;
function sideBuild(){
  let el=$('side');
  if(!isB()){if(el)el.remove();document.body.classList.remove('bside');return}
  if(!el){el=document.createElement('div');el.id='side';el.className='lside';document.body.insertBefore(el,$('main'))}
  document.body.classList.add('bside');
  const g=gOf(V),b=vBase(V),mo=iso(today()).slice(0,7);
  const todo=BN.filter(x=>x.status==='envoye').length;
  const badge={prog:RDV.length?[RDV.length,RDV.length+' RDV à planifier']:null,bons:todo?[todo,todo+' rapport'+(todo>1?'s':'')+' à traiter']:null};
  const subB={pfs:todo?todo+' à chiffrer':''};
  const grp=Object.keys(GRP).map(k=>{const on=k===g,bd=badge[k];
    const subs=on&&GRP[k].length>1?`<div class="sdsubs">${GRP[k].map(s=>`<button type="button" class="sdsub" data-go="${s}" aria-current="${b===s}">${SUBL[s]}${subB[s]?`<small>${subB[s]}</small>`:''}</button>`).join('')}</div>`:'';
    return `<div class="sdg${on?' on':''}"><button type="button" class="sdit" data-go="${GRP[k][0]}" aria-current="${on}"${bd?` aria-describedby="sdb-${k}"`:''}>${ic(SIDEI[k])}<span>${GLAB[k]}</span>${bd?`<span class="sdbadge" id="sdb-${k}" title="${bd[1]}"><span class="sr-only">${bd[1]}</span><span aria-hidden="true">${bd[0]}</span></span>`:''}</button>${subs}</div>`}).join('');
  // un seul entrée par entrepôt : « Metro Strasbourg » = « Métro  strasbourg » (accents, majuscules, espaces ignorés)
  const ek=x=>fold(x).replace(/\s+/g,' ').trim(),eN={},eV={},cnt={};
  (Array.isArray(S.entrepots)?S.entrepots:[]).forEach(e=>{const n=String(e.nom||'').trim(),k=ek(n);if(k&&!eN[k])eN[k]=n});
  BN.filter(x=>(x.date||'').slice(0,7)===mo&&x.status!=='brouillon').forEach(x=>{const e=(x.cli.entrepot||'').trim(),k=ek(e);if(!k)return;cnt[k]=(cnt[k]||0)+1;(eV[k]=eV[k]||{})[e]=(eV[k][e]||0)+1});
  const eLab=k=>eN[k]||Object.entries(eV[k]||{}).sort((a,c)=>c[1]-a[1])[0][0];
  const ents=[...new Set([...Object.keys(eN),...Object.keys(cnt)])].sort((a,c)=>(cnt[c]||0)-(cnt[a]||0)||eLab(a).localeCompare(eLab(c),'fr')).slice(0,6);
  const ini=String(ME.name||'?').trim().slice(0,2).toUpperCase();
  const act=document.activeElement&&document.activeElement.id==='sq'?[document.activeElement.selectionStart]:null;
  el.innerHTML=`<nav class="sdnav" aria-label="Menu du bureau">
   <div class="sdhd"><img src="logo.png" alt="Lucky Installations" width="98" height="40"><span>Espace bureau</span></div>
   <label class="sdq">${ic('search')}<span class="sr-only">Rechercher un rapport</span><input type="search" id="sq" autocomplete="off" placeholder="Client, n° de rapport…" value="${esc(q)}"></label>
   ${grp}
   ${ents.length?`<span class="sdh">Entrepôts · ce mois</span><div class="sdents">${ents.map((e,i)=>`<button type="button" class="sdsub sdent" data-sideent="${esc(eLab(e))}"><i style="background:${SIDEC[i%SIDEC.length]}"></i><span>${esc(eLab(e))}</span><small>${cnt[e]||0}</small></button>`).join('')}</div>`:''}
   <div class="sdme"><span class="sdav">${esc(ini)}<i></i></span><span class="sdmn"><b>${esc(ME.name||'')}</b><small>Connecté</small></span>
    <button type="button" data-go="reglages" aria-label="Réglages" title="Réglages">${ic('gear')}</button><button type="button" data-act="logout" aria-label="Sortir" title="Sortir">${ic('off')}</button></div>
  </nav>
  <div class="sdrail"><button type="button" class="pri" data-act="newbon" aria-label="Nouveau rapport" title="Nouveau rapport">${ic('plus')}</button><button type="button" data-act="newjob" aria-label="Nouvelle intervention" title="Nouvelle intervention">${ic('cal')}</button><button type="button" data-act="newclient" aria-label="Nouveau client" title="Nouveau client">${ic('user')}</button><button type="button" data-act="refresh" aria-label="Actualiser" title="Actualiser">↻</button><span class="sdlab" aria-hidden="true">${esc((GLAB[g]||(V==='reglages'?'Réglages':'')).toUpperCase())}</span></div>`;
  if(act){const n=$('sq');n.focus();n.setSelectionRange(act[0],act[0])}
}
// --- Cartes statistiques animées (le mois en cours comparé à la même date le mois dernier) ---
function statBand(){
  const t=today(),d=t.getDate(),a1=iso(new Date(t.getFullYear(),t.getMonth(),1)),a2=iso(t);
  const pl=new Date(t.getFullYear(),t.getMonth(),0),b1=iso(new Date(pl.getFullYear(),pl.getMonth(),1)),b2=iso(new Date(pl.getFullYear(),pl.getMonth(),Math.min(d,pl.getDate())));
  const inR=(x,f,l)=>x&&x>=f&&x<=l;
  const J=(f,l)=>JB.filter(j=>inR(j.date,f,l)),R=(f,l)=>BN.filter(x=>x.status!=='brouillon'&&inR(x.date,f,l));
  const C=(f,l)=>new Set([...R(f,l).map(x=>x.client_id||fold(x.cli.rs||'')),...J(f,l).map(j=>j.client_id)].filter(Boolean)).size;
  const vs='vs '+shortF.format(new Date(pl.getFullYear(),pl.getMonth(),Math.min(d,pl.getDate())));
  const dl=(c,p)=>{if(!p&&!c)return `<span class="stdl eq">stable <small>${vs}</small></span>`;if(!p)return `<span class="stdl up">nouveau <small>${vs}</small></span>`;const n=Math.round((c-p)/p*100);
    return `<span class="stdl ${n>0?'up':n<0?'dn':'eq'}">${n>0?'↗ +'+n+' %':n<0?'↘ '+n+' %':'stable'} <small>${vs}</small></span>`};
  const todo=BN.filter(x=>x.status==='envoye').length;
  const card=(go,ico,l,v,sub)=>`<button type="button" class="stc" data-go="${go}"><span class="stt"><span class="stl"><span>${l}</span><b data-cnt="${v}">${v}</b></span><span class="sti">${ic(ico)}</span></span>${sub}</button>`;
  return `<section class="stband" aria-label="Statistiques du mois">
   ${card('agenda','cal','Interventions du mois',J(a1,a2).length,dl(J(a1,a2).length,J(b1,b2).length))}
   ${card('bons','file','Rapports envoyés',R(a1,a2).length,dl(R(a1,a2).length,R(b1,b2).length))}
   ${card('clients','users','Clients servis',C(a1,a2),dl(C(a1,a2),C(b1,b2)))}
   ${card('pfs','euro','Rapports à traiter',todo,`<span class="stdl eq">${todo?'à préfacturer':'tout est à jour'}</span>`)}
  </section>`;
}
// les chiffres montent de 0 quand on arrive sur la page
function statCount(){if(RM())return;document.querySelectorAll('.stband [data-cnt]').forEach(el=>{const n=+el.dataset.cnt;if(!(n>0))return;const t0=performance.now(),D=700;
  const f=now=>{const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3);el.textContent=Math.round(n*e);if(k<1&&el.isConnected)requestAnimationFrame(f)};el.textContent='0';requestAnimationFrame(f)})}
async function go(v,id){
  if(v==='accueil')v='equipe';
  V=v;cur=id??null;if(v==='reglages')PUSHW=null;
  try{
    if(v==='frais'||v==='patron')await loadTickets();
    if(v==='accueil'){month=iso(today()).slice(0,7);await Promise.all([loadTickets(),loadBL(),loadNotes()])}
    if(v==='bl')await loadBL();
    if(v==='equipe'){month=eqDay.slice(0,7);await loadTickets()}
    if(v==='tech'){ftech=id;tDay=null;await loadTickets()}
    if(v==='bon'){await loadPhotos({bon:id});await loadBonTickets(id)}
    if(v==='client')await loadPhotos({client:id});
    if(v==='compta'){render();await loadR()}
    if(v==='heures')await loadH();
    if(v==='facs'||v==='fac')await loadFac();
    if(v==='facs')await loadFacX();
    if(v==='pfs'||v==='pf')await loadPFT();
  }catch(e){if(isNet(e))setOff(true);else toast(errMsg(e))}
  render();window.scrollTo(0,0);
}
async function checkUpdate(){
  try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const {v}=await r.json();
    if(v&&v!==APPV&&V!=='bon'&&new URLSearchParams(location.search).get('v')!==v){location.replace(location.pathname+'?v='+encodeURIComponent(v)+(new URLSearchParams(location.search).get('go')?'&go='+encodeURIComponent(new URLSearchParams(location.search).get('go')):''))}}catch(e){}
}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState!=='visible')return;checkUpdate();
  // notifications coupées ou autorisées entre-temps dans les réglages du téléphone
  if(ME&&!isB()&&PUSH_OK()){const p=Notification.permission;if(p!=='granted'&&PUSHON===true){PUSHON=null;render()}else if(p==='granted'&&PUSHON!==true){PUSHERR='';pushSub(false).then(ok=>{if(ok)render()}).catch(e=>{PUSHERR=errMsg(e);render()})}}});
setTimeout(checkUpdate,1500);
function render(){
  if(!ME)return;
  if(typeof micStop==='function')micStop();
  chrome();
  const m=$('main');
  const pg=pushGate();if(pg){m.innerHTML=pg;return}
  m.innerHTML=subnav()+(V==='prog'?vProg():V==='agenda'?vAgenda():V==='bons'?vBons():V==='bon'?vBon():V==='clients'?vClients():V==='client'?vClient():V==='frais'?(isPat(ME.id)?vPatron():vFrais()):V==='patron'?vPatron():V==='bl'?vBL():V==='reglages'?(isB()?vReglages():vCompte()):V==='equipe'?vEquipe():V==='tech'?vTech():V==='catalogue'?vCatalogue():V==='plan'?vPlan():V==='pfs'?vPfs():V==='pf'?vPf():V==='compta'?vCompta():V==='heures'?vHeures():V==='facs'?vFacs():V==='fac'?vFac():V==='accueil'?vAccueil():V==='semaine'?vSemaine():'');
  if(LASTV!==V){LASTV=V;VINAT=Date.now()}if(Date.now()-VINAT<2500&&!RM()){m.classList.remove('vin');void m.offsetWidth;m.classList.add('vin')}else m.classList.remove('vin');
  if(V==='accueil')setTimeout(ckMap,0);fxKV();if(Date.now()-VINAT<300)statCount();
  m.insertAdjacentHTML('beforeend',`<p class="ver">Version ${APPV} · connecté : ${esc(ME.name||'?')} (${isB()?'compte bureau':'compte technicien'})</p>`);
  if(V==='bon'){initSigs();updTot();tProg()}
  if(V==='fac'&&FCHF){FCHF=false;setTimeout(()=>{const e=[...document.querySelectorAll('[data-fcl$=".pu"]')].find(x=>!num(x.value));if(e){e.focus();e.select&&e.select();e.scrollIntoView({block:'center'})}},60)}
  if(cumRO){cumRO.disconnect();cumRO=null}
  if(V==='frais'||V==='tech')drawCum();
  if(V==='compta')drawR();else{rRO.forEach(o=>o.disconnect());rRO=[]}
  document.querySelectorAll('.days').forEach(el=>{const b=el.querySelector('[aria-pressed=true]');if(b)el.scrollLeft=b.offsetLeft-el.offsetLeft-(el.clientWidth-b.offsetWidth)/2});
  if(V==='prog'){const a=m.querySelector('.days [aria-pressed=true]');if(a)a.scrollIntoView({inline:'center',block:'nearest'})}
}
let toastT;
function toast(msg){const t=$('toast');t.textContent=msg;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,4500)}
const B6X='<button class="x b6x" type="button" data-act="close" aria-label="Fermer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
function open(html,wide){html=html.replace('<button class="x" type="button" data-act="close">Fermer</button>',B6X).replace('<button type="button" data-act="close">Fermer</button>',B6X);$('sheet').className='sheet b6sh'+(wide?' wide':'');$('sheet').innerHTML=html;$('ov').hidden=false}
function close(){$('ov').hidden=true;$('sheet').innerHTML=''}
async function busy(btn,fn){if(btn){btn.disabled=true}try{await fn()}catch(e){toast(errMsg(e))}finally{if(btn&&btn.isConnected)btn.disabled=false}}

/* ========= Connexion ========= */
function vLogin(msg){
  $('nav').innerHTML='';$('bot').innerHTML='';$('who').innerHTML='';
  let last='';try{last=localStorage.getItem('lucky-email')||''}catch(x){}
  $('main').innerHTML=`<form class="login" id="lf"><h1>Connexion</h1><p class="note" style="margin:6px 0 16px">Entrez votre adresse mail et votre mot de passe. <span style="opacity:.6">(version ${APPV})</span></p>
   <label class="f">Adresse mail<input id="le" type="email" autocomplete="username" inputmode="email" autocapitalize="off" value="${esc(last)}" required></label>
   <label class="f" style="margin-top:10px">Mot de passe<input id="lp" type="password" autocomplete="current-password" required></label>
   <p id="lerr" style="color:var(--red);min-height:1.4em;margin:8px 0">${esc(msg||'')}</p>
   <button class="btn-k" type="submit" style="width:100%">Se connecter</button>
   <p class="note" style="margin:12px 0 0">Mot de passe oublié : demandez au bureau (Réglages → Équipe → 🔑 Mot de passe).</p></form>`;
  if(!SUPABASE_KEY)$('lerr').textContent="Configuration incomplète (config.js).";
  (last?$('lp'):$('le')).focus();
  $('lf').onsubmit=async e=>{e.preventDefault();const em=$('le').value.trim().toLowerCase();try{localStorage.setItem('lucky-email',em)}catch(x){}
    const btn=e.submitter;btn.disabled=true;$('lerr').textContent='';
    const {error}=await sb.auth.signInWithPassword({email:em,password:$('lp').value});
    btn.disabled=false;
    if(error){$('lerr').textContent=/Invalid login/i.test(error.message)?'Adresse ou mot de passe incorrect.':errMsg(error);return}
  };
}
async function start(session){
  if(!session){ME=null;return vLogin()}
  ME={id:session.user.id,name:'',role:'tech'};V='prog';cur=null;ftech='';q='';
  $('main').innerHTML='<div class="skel" aria-label="Chargement…"><i></i><i></i><i></i><i></i><i></i></div>';
  await qLoad();
  try{await loadAll()}catch(e){if(isNet(e)&&await offStart(session.user.id))return;$('main').innerHTML=`<p style="color:var(--red)">${esc(errMsg(e))}</p><button type="button" data-act="refresh">Réessayer</button>`;return}
  if(!ME.name){$('main').innerHTML='<p>Ce compte n\'a pas de profil. Le bureau doit vérifier sa création dans Supabase.</p><button type="button" data-act="logout">Sortir</button>';return}
  if(isB()){eqDay=iso(today());return go('equipe')}
  PUSHON=null;PUSHERR='';if(PUSH_OK()&&Notification.permission==='granted')pushSub(false).then(ok=>{if(!ok)PUSHON=false;render()}).catch(e=>{PUSHON=false;PUSHERR=errMsg(e);render()});
  const gq=new URLSearchParams(location.search).get('go');if(gq){history.replaceState(null,'',location.pathname);if(gq==='heures')return go('heures')}
  render();
}

function techTabs(all){
  return `<div class="b6tt" role="tablist" aria-label="Technicien"><button type="button" role="tab" class="b6chip${ftech?'':' on'}" data-ft="" aria-selected="${!ftech}">${all}</button>${techs().map(t=>`<button type="button" role="tab" class="b6chip${t.id===ftech?' on':''}" data-ft="${t.id}" aria-selected="${t.id===ftech}">${b6av(t.id,'s')}${esc(t.name)}</button>`).join('')}</div>`;
}
/* ========= Calendrier du mois (bureau) ========= */
let progMode='jour',eqMode='jour',RDV=[];
const HMIN=()=>iso(addD(today(),-120));
const calTitle=ref=>cap(monF.format(parse(ref)));
function calMonth(ref,cell,which){
  const d=parse(ref),m0=new Date(d.getFullYear(),d.getMonth(),1),st=wkStart(m0),prevOk=iso(addD(m0,-1))>=HMIN().slice(0,8)+'01';
  let h='';for(let i=0;i<42;i++){const x=addD(st,i);if(i%7===0&&i&&x.getMonth()!==m0.getMonth()&&x>m0)break;h+=cell(iso(x),x.getMonth()!==m0.getMonth())}
  return `<div class="rnav calnav"><button type="button" data-calm="-1" data-which="${which}" aria-label="Mois précédent" ${prevOk?'':'disabled'}>←</button><b>${calTitle(ref)}</b><button type="button" data-calm="1" data-which="${which}" aria-label="Mois suivant" ${which==='eq'&&new Date(m0.getFullYear(),m0.getMonth()+1,1)>today()?'disabled':''}>→</button>${iso(m0).slice(0,7)===iso(today()).slice(0,7)?'':`<button type="button" data-calm="0" data-which="${which}">Ce mois-ci</button>`}</div>
  <div class="cal"><div class="calh">${['lun.','mar.','mer.','jeu.','ven.','sam.','dim.'].map(x=>`<span>${x}</span>`).join('')}</div><div class="calg">${h}</div></div>`;
}
const modeSeg=(which,cur)=>`<div class="seg" role="group" aria-label="Affichage"><button type="button" data-cmode="jour" data-which="${which}" aria-pressed="${cur==='jour'}">Jour</button><button type="button" data-cmode="mois" data-which="${which}" aria-pressed="${cur==='mois'}">Mois</button></div>`;
const shiftBtns=(which,canPrev,canNext,showToday)=>`<div class="dshift"><button type="button" data-dshift="-7" data-which="${which}" aria-label="Semaine précédente" ${canPrev?'':'disabled'}>← 7 jours</button>${showToday?`<button type="button" data-dshift="0" data-which="${which}">Aujourd'hui</button>`:''}<button type="button" data-dshift="7" data-which="${which}" aria-label="Semaine suivante" ${canNext?'':'disabled'}>7 jours →</button></div>`;
/* ========= Notifications sur le téléphone (rappel des heures à 19h30) ========= */
const PUSH_OK=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window&&location.protocol==='https:';
const IOS=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)&&!navigator.standalone;
let PUSHON=null; // true : ce téléphone recevra les rappels
const b64k=s=>{const p='='.repeat((4-s.length%4)%4);const r=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(r,c=>c.charCodeAt(0))};
async function pushSub(ask){
  if(!PUSH_OK()||!ME||isB())return false;
  if(ask&&Notification.permission==='default'&&await Notification.requestPermission()!=='granted')return false;
  if(Notification.permission!=='granted')return false;
  const reg=await navigator.serviceWorker.ready;
  const {data:key,error}=await sb.rpc('vapid_pub');if(error||!key)throw new Error('Notifications pas encore prêtes, réessayez plus tard');
  let sub=await reg.pushManager.getSubscription();
  if(sub&&sub.options&&sub.options.applicationServerKey){const a=new Uint8Array(sub.options.applicationServerKey),b=b64k(key);if(a.length!==b.length||a.some((x,i)=>x!==b[i])){await sub.unsubscribe();sub=null}}
  if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64k(key)});
  const {error:e2}=await sb.from('push_subs').upsert({endpoint:sub.endpoint,user_id:ME.id,sub:sub.toJSON(),ua:navigator.userAgent.slice(0,200)},{onConflict:'endpoint'});
  if(e2)throw e2;
  PUSHON=true;return true;
}
// Obligatoire pour les techniciens : l'appli reste bloquée tant que les notifications ne sont pas autorisées
const IOSV=()=>{const m=navigator.userAgent.match(/OS (\d+)_(\d+)/);return m?+m[1]+m[2]/100:0};
let PUSHERR='';
function pushGate(){
  if(isB()||!ME||PUSHON===true||OFF)return '';
  const out=`<p style="margin-top:18px"><button type="button" data-act="logout">Se déconnecter</button></p>`;
  const box=(t,b)=>`<div class="pushgate"><div class="pgi">🔔</div><h1>${t}</h1>${b}${out}</div>`;
  if(!PUSH_OK()){
    if(/iPhone|iPad|iPod/.test(navigator.userAgent)&&!navigator.standalone&&IOSV()>=16.04)return box('Installez l\'appli sur l\'écran d\'accueil',`<p>Bonjour ${esc(ME.name)}, pour utiliser l'appli, elle doit être installée sur l'iPhone (sinon vous ne recevez pas les rappels) :</p><ol><li>Touchez le bouton <b>Partager</b> ⬆️ en bas de Safari</li><li>Touchez <b>« Sur l'écran d'accueil »</b>, puis <b>Ajouter</b></li><li>Fermez Safari et ouvrez l'appli <b>Lucky</b> depuis son icône</li><li>Touchez <b>Autoriser</b> pour les notifications</li></ol>`);
    return ''; // téléphone trop ancien : on ne bloque pas
  }
  const p=Notification.permission;
  if(p==='granted'&&PUSHON===null&&!PUSHERR)return ''; // activation en cours
  if(p==='denied')return box('Notifications bloquées',`<p>Bonjour ${esc(ME.name)}, les notifications de l'appli sont obligatoires (rappel des heures, rapports oubliés). Elles sont bloquées sur ce téléphone.</p><p><b>Pour les autoriser :</b> réglages du téléphone → Notifications → <b>Lucky</b> (ou Chrome) → autoriser. Sur Android, vous pouvez aussi toucher le cadenas à côté de l'adresse → Autorisations → Notifications.</p><button type="button" class="btn-k big" data-act="pushre">C'est fait, vérifier</button>`);
  return box('Autorisez les notifications',`<p>Bonjour ${esc(ME.name)}, l'appli vous prévient le soir si vos heures ou un rapport n'ont pas été envoyés. <b>C'est obligatoire</b> pour utiliser l'appli.</p>${PUSHERR?`<p class="mailko">${esc(PUSHERR)}</p>`:''}<button type="button" class="btn-k big" data-act="pushon">Autoriser les notifications</button><p class="note">Le téléphone va demander : touchez <b>Autoriser</b>.</p>`);
}
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('message',e=>{if(ME&&e.data&&['heures','prog'].includes(e.data.go))go(e.data.go)});
/* ========= Programme ========= */
// une intervention peut durer plusieurs jours (chantier) : date → date_fin
const onDay=(j,s)=>j.date===s||(!!j.date_fin&&j.date<=s&&s<=j.date_fin);
// le technicien n'est prévenu que la veille à 19h (envoi automatique) ; tout de suite seulement si c'est pour aujourd'hui, ou pour demain après 19h
const notifNow=d=>{const t=iso(today()),tm=iso(addD(today(),1));return d<=t||(d===tm&&new Date().getHours()>=19)};
function jobStatus(j){const b=BN.find(x=>x.job_id===j.id);return b?b.status:'prevue'}
// pièces jointes d'une intervention (bordereau Métro, bon de commande…) : ajoutées par le bureau, ouvertes par le technicien
const pjList=j=>(j.pj||[]).length?`<div class="pjs">${j.pj.map(f=>{const u=purl('pj',f.path),lb=`${/pdf/i.test(f.type||f.name)?'📄':'🖼️'} ${esc(f.name)}`;return u?`<a class="btnl pjl" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${lb}</a>`:`<button type="button" data-pjo="${esc(f.path)}">${lb}</button>`}).join('')}</div>`:'';
async function pjUpload(jobId,files){const up=[];
  for(const f of files){const ex=(f.name.split('.').pop()||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,5)||(/pdf/.test(f.type)?'pdf':'jpg');
    const path=jobId+'/'+rid()+'.'+ex;const {error}=await sb.storage.from('pj').upload(path,f,{contentType:f.type||undefined});
    if(error){toast('Envoi impossible : '+f.name+' ('+error.message+')');continue}up.push({path,name:f.name.slice(0,80),type:f.type||'',size:f.size})}
  return up}
const PLF=new WeakMap(); // fichiers joints aux lignes de « Créer un programme » (gardés en mémoire jusqu'à l'envoi)
const pjAccept=(list,files)=>{for(const f of files){if(f.size>20*1024*1024){toast(f.name+' : trop lourd (20 Mo maximum)');continue}list.push(f)}};
// liens des pièces jointes signés à l'avance : un vrai lien s'ouvre dans un onglet indépendant, sans bloquer l'appli
let PJT=0;
async function signPj(){if(OFF)return;if(Date.now()-PJT>5*3600e3){for(const k of Object.keys(URLS))if(k.startsWith('pj/'))delete URLS[k];PJT=Date.now()}
  const p=[...JB,...RDV].flatMap(j=>(j.pj||[]).map(f=>f.path)).filter(Boolean);if(!p.length)return;
  const before=Object.keys(URLS).length;try{await signUrls('pj',[...new Set(p)])}catch(e){return}if(Object.keys(URLS).length!==before&&$('ov').hidden&&!['bon','reglages','client'].includes(V))render()}
function pjOpen(path){
  sb.storage.from('pj').createSignedUrl(path,3600).then(({data,error})=>{if(error||!data){toast(OFF?'Pas de réseau : la pièce jointe ne peut pas s\'ouvrir.':'Pièce jointe introuvable.');return}
    URLS['pj/'+path]=data.signedUrl;const w=window.open(data.signedUrl,'_blank','noopener');if(!w)render()})}
function jobCard(j){
  if(!isB())return tJobCard(j);
  const c=jcli(j)||{rs:'Client supprimé',ville:''};const st=jobStatus(j);
  return `<div class="job st-${st}" data-jid="${j.id}"><div class="row" style="justify-content:space-between"><span class="tm">${esc(j.time||'--:--')}</span><span class="tag ${st}">${STATUS[st]}</span></div>
  <div class="cl">${esc(c.rs)}</div>
  <div class="note">${esc([[c.adresse,[c.cp,c.ville].filter(Boolean).join(' ')].filter(Boolean).join(', ')||c.ville,j.type].filter(Boolean).join(' · '))}${(()=>{const n=BN.filter(b=>b.client_id===j.client_id&&b.job_id!==j.id).length;return n?` · déjà venu ${n} fois`:''})()}</div>
  ${j.date_fin&&j.date_fin!==j.date?`<p class="jchan">🏗️ Chantier du ${fd(j.date).slice(0,5)} au ${fd(j.date_fin).slice(0,5)}</p>`:''}
  ${j.defaut?`<p class="jdef">${esc(j.defaut)}</p>`:''}
  ${(j.equipe||[]).length>1?`<p class="jteam">👥 En équipe avec <b>${esc(j.equipe.filter(id=>id!==j.tech_id).map(tname).join(', '))}</b>${isB()?'':' · un seul rapport suffit pour l\'équipe'}</p>`:''}
  ${pjList(j)}
  ${j.client_id&&client(j.client_id)?`<div class="jact">${c.tel?`<a class="btnl" href="tel:${esc(c.tel.split('/')[0].replace(/\s/g,''))}">📞 Appeler</a>${isB()?`<button type="button" data-jmsg="${j.id}">💬 Message</button>`:`<a class="btnl" href="${esc(smsHref(c.tel,`Bonjour, ici ${ME?ME.name:'le technicien'} de Lucky Installations. Je serai chez vous dans environ 15 minutes pour l'intervention prévue.`))}">💬 SMS</a>`}`:''}${c.adresse||c.ville?`<button type="button" data-route="${j.id}">🚗 Waze</button>`:''}<button type="button" data-hist="${j.client_id}">📋 Historique</button><button type="button" data-cli="${j.client_id}">ℹ️ Fiche client</button><button type="button" data-notes="${j.id}" class="jnb">✉️ ${isB()?'Messages':'Bureau'}${notesOf(j.id).length?` <b class="nbad">${notesOf(j.id).length}</b>`:''}</button></div>`:''}
  ${st==='prevue'?`<button type="button" class="btn-k jmain" data-job="${j.id}">✍️ Faire le rapport</button><button type="button" class="lnk jscan" data-jobscan="${j.id}">ou scanner le papier rempli</button>`:`<button type="button" class="jmain" data-job="${j.id}">Ouvrir le rapport</button>`}
  ${isB()?`<div class="row" style="margin-top:6px"><button type="button" data-jpan="${j.id}" style="flex:1">Tout voir</button><button type="button" data-ejob="${j.id}" style="flex:1">Modifier</button></div>`:''}</div>${isB()?`<button type="button" class="jplus" data-jplus="${j.id}" title="Ajouter une intervention juste après, même jour, même technicien">＋ Ajouter un client après</button>`:''}`;
}
// « + » sous une intervention : nouvelle intervention le même jour, même technicien, juste après
function jobAfter(id){const j=JB.find(x=>x.id===id);if(!j)return;
  const m=t=>{const [h,mi]=String(t||'08:00').split(':').map(Number);return h*60+(mi||0)},f=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
  const nx=JB.filter(x=>x.date===j.date&&x.tech_id===j.tech_id&&m(x.time)>m(j.time)).sort((a,b)=>m(a.time)-m(b.time))[0];
  let t=nx?Math.round((m(j.time)+m(nx.time))/2/15)*15:m(j.time)+90;if(t<=m(j.time))t=m(j.time)+15;t=Math.min(t,20*60);
  jobForm({client_id:'',tech_id:j.tech_id||'',date:j.date,time:f(t),type:'Hors garantie',defaut:''});
  const h=$('sheet').querySelector('h2');if(h)h.textContent='Ajouter un client après '+((jcli(j)||{}).rs||'cette intervention');
  if($('jq'))$('jq').focus()}

/* ---- bureau : glisser une intervention (vers un autre jour, un autre technicien, ou à la place d'un autre client) ---- */
let JDRAG=null;
function jdTarget(x,y){const el=document.elementFromPoint(x,y);if(!el)return null;
  const card=el.closest('.job[data-jid]');if(card&&card.dataset.jid!==JDRAG.id)return card;
  return el.closest('.days [data-day]')||el.closest('[data-dtech]')}
function jdMark(t,y){document.querySelectorAll('.dropon,.dropbef,.dropaft').forEach(e=>e.classList.remove('dropon','dropbef','dropaft'));if(!t)return;
  if(t.dataset.jid){const r=t.getBoundingClientRect();JDRAG&&(JDRAG.after=y>r.top+r.height/2);t.classList.add(JDRAG&&JDRAG.after?'dropaft':'dropbef')}else t.classList.add('dropon')}
document.addEventListener('pointerdown',e=>{const h=e.target.closest('.jdrag');if(!h||!isB())return;const j=JB.find(x=>x.id===h.dataset.jdrag);if(!j)return;
  e.preventDefault();const c=jcli(j)||{};
  const g=document.createElement('div');g.className='jghost';g.textContent=`${j.time||''} · ${c.rs||'Client'}`;document.body.appendChild(g);
  JDRAG={id:j.id,g,x0:e.clientX,y0:e.clientY,moved:false,t:null};document.body.classList.add('dragging');
  const mv=ev=>{if(!JDRAG)return;if(Math.hypot(ev.clientX-JDRAG.x0,ev.clientY-JDRAG.y0)>6)JDRAG.moved=true;
    g.style.left=(ev.clientX+12)+'px';g.style.top=(ev.clientY+12)+'px';JDRAG.t=jdTarget(ev.clientX,ev.clientY);jdMark(JDRAG.t,ev.clientY);
    // défilement automatique près des bords (bande des jours, haut et bas de l'écran)
    const st=document.querySelector('.days');if(st){const r=st.getBoundingClientRect();if(ev.clientY>=r.top&&ev.clientY<=r.bottom){if(ev.clientX<r.left+40)st.scrollLeft-=14;else if(ev.clientX>r.right-40)st.scrollLeft+=14}}
    if(ev.clientY<60)window.scrollBy(0,-14);else if(ev.clientY>innerHeight-90)window.scrollBy(0,14)};
  const up=ev=>{document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);
    const D=JDRAG;JDRAG=null;g.remove();document.body.classList.remove('dragging');jdMark(null);
    if(ev.type==='pointercancel'||!D)return;
    if(!D.moved){toast('Maintenez « ✥ Glisser » et faites glisser jusqu\'à un jour, un technicien ou un autre client.');return}
    if(D.t)jdDrop(j,D.t,D.after)};
  document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
});
// change le technicien d'une intervention (et l'équipe, si elle était en équipe)
const jdTech=(j,tid)=>{const p={tech_id:tid||null};if((j.equipe||[]).length)p.equipe=j.equipe.map(x=>x===j.tech_id?tid:x).filter((x,i,a)=>x&&a.indexOf(x)===i);return p};
async function jdDrop(j,t,after){
  const save=async(x,patch)=>{const r=await must(sb.from('jobs').update(patch).eq('id',x.id).select().single());JB=JB.filter(y=>y.id!==x.id).concat(r);return r};
  const nm=x=>(client(x.client_id)||{}).rs||'Client';
  busy(null,async()=>{
    if(t.dataset.day){if(t.dataset.day===j.date)return;await save(j,{date:t.dataset.day});render();toast(`${nm(j)} déplacé au ${fd(t.dataset.day)}`);return}
    if(t.dataset.jid){const o=JB.find(x=>x.id===t.dataset.jid);if(!o)return;
      // on range le client au-dessus ou en dessous d'un autre, dans la tournée de ce jour-là ;
      // les heures prévues restent les mêmes, elles sont redistribuées dans le nouvel ordre
      const same=x=>x.date===o.date&&(x.tech_id||'')===(o.tech_id||'')&&jobStatus(x)==='prevue';
      const grp=JB.filter(x=>same(x)&&x.id!==j.id).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
      const moved=!same(j);
      if(jobStatus(o)!=='prevue'){toast('Ce client a déjà son rapport : placez-le à côté d\'un autre.');return}
      const slots=[...grp.map(x=>x.time||''),j.time||''].sort();
      const at=grp.findIndex(x=>x.id===o.id)+(after?1:0);grp.splice(at,0,j);
      for(const [n,x] of grp.entries()){const patch={};if((x.time||'')!==slots[n])patch.time=slots[n];
        if(x.id===j.id&&moved){patch.date=o.date;if((j.tech_id||'')!==(o.tech_id||''))Object.assign(patch,jdTech(j,o.tech_id))}
        if(Object.keys(patch).length)await save(x,patch)}
      render();toast(`${nm(j)} placé ${after?'après':'avant'} ${nm(o)}`);return}
    if(t.dataset.dtech!==undefined){const tid=t.dataset.dtech;if(tid===(j.tech_id||'')&&j.date===day)return;
      await save(j,{date:day,...(tid!==(j.tech_id||'')?jdTech(j,tid):{})});render();toast(`${nm(j)} → ${tname(tid)||'sans technicien'}, ${fd(day)}`)}
  });
}

/* ---- agenda (bureau) : prendre une intervention et la glisser plus haut / plus bas dans la journée, ou sur un autre jour ---- */
let AGD=null,AGDX=0;
const hm2m=t=>{const m=String(t||'').match(/^(\d{1,2}):(\d{2})/);return m?+m[1]*60+ +m[2]:null};
const m2hm=m=>{m=Math.max(6*60,Math.min(21*60,Math.round(m/15)*15));return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
function agdTarget(x,y){const el=document.elementFromPoint(x,y);if(!el)return null;
  const it=el.closest('.agw [data-ejob]');if(it&&it.dataset.ejob!==AGD.id&&it.closest('[data-agdrop]'))return it;
  return el.closest('.agw [data-agdrop]')}
function agdMark(t,y){document.querySelectorAll('.dropon,.dropbef,.dropaft').forEach(e=>e.classList.remove('dropon','dropbef','dropaft'));if(!t)return;
  if(t.dataset.ejob){const r=t.getBoundingClientRect();AGD.after=y>r.top+r.height/2;t.classList.add(AGD.after?'dropaft':'dropbef')}else t.classList.add('dropon')}
function agdStart(D,e){D.on=true;const j=JB.find(x=>x.id===D.id),c=jcli(j)||{};
  const g=document.createElement('div');g.className='jghost';g.textContent=`${agHm(j.time)||''} · ${c.rs||'Client'}`;document.body.appendChild(g);D.g=g;
  document.body.classList.add('dragging');D.el.classList.add('aglift');g.style.left=(e.clientX+12)+'px';g.style.top=(e.clientY+12)+'px';if(navigator.vibrate)try{navigator.vibrate(15)}catch(x){}}
document.addEventListener('pointerdown',e=>{if(e.button||!isB()||V!=='agenda')return;const el=e.target.closest('.agw [data-ejob]');if(!el||!el.closest('[data-agdrop]'))return;
  const j=JB.find(x=>x.id===el.dataset.ejob);if(!j)return;
  const D=AGD={id:j.id,el,x0:e.clientX,y0:e.clientY,on:false,t:null,touch:e.pointerType!=='mouse'};
  // au doigt : appui long pour prendre l'intervention (sinon on fait défiler la page normalement)
  if(D.touch)D.lp=setTimeout(()=>{if(AGD===D)agdStart(D,{clientX:D.x0,clientY:D.y0})},380);
  const mv=ev=>{if(AGD!==D)return;const far=Math.hypot(ev.clientX-D.x0,ev.clientY-D.y0)>6;
    if(!D.on){if(!far)return;if(D.touch){clearTimeout(D.lp);end();AGD=null;return}agdStart(D,ev)}
    ev.preventDefault();D.g.style.left=(ev.clientX+12)+'px';D.g.style.top=(ev.clientY+12)+'px';D.t=agdTarget(ev.clientX,ev.clientY);agdMark(D.t,ev.clientY);
    if(ev.clientY<70)window.scrollBy(0,-14);else if(ev.clientY>innerHeight-90)window.scrollBy(0,14)};
  const end=()=>{clearTimeout(D.lp);document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);document.removeEventListener('touchmove',tm)};
  const up=ev=>{end();if(AGD!==D)return;AGD=null;if(!D.on)return;D.g.remove();D.el.classList.remove('aglift');document.body.classList.remove('dragging');agdMark(null);
    AGDX=Date.now();if(ev.type==='pointercancel'||!D.t)return;agdDrop(j,D.t,D.after)};
  const tm=ev=>{if(D.on)ev.preventDefault()};
  document.addEventListener('pointermove',mv,{passive:false});document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);document.addEventListener('touchmove',tm,{passive:false});
});
// après un glisser, on n'ouvre pas la fiche de l'intervention
document.addEventListener('click',e=>{if(Date.now()-AGDX<400&&e.target.closest('.agw')){e.stopPropagation();e.preventDefault()}},true);
document.addEventListener('contextmenu',e=>{if(AGD&&AGD.touch)e.preventDefault()});
async function agdDrop(j,t,after){
  const all=JB.filter(x=>x.client_id===j.client_id&&x.date===j.date&&(x.date_fin||'')===(j.date_fin||'')&&(x.time||'')===(j.time||''));
  const nm=(jcli(j)||{}).rs||'Client';
  if(all.some(x=>jobStatus(x)!=='prevue')){toast('Cette intervention a déjà son rapport : elle ne se déplace plus.');return}
  const day=t.dataset.ejob?t.closest('[data-agdrop]').dataset.agdrop:t.dataset.agdrop;
  if(day<HMIN()){toast('Jour trop ancien.');return}
  const patch={};
  if(day!==j.date){patch.date=day;if(j.date_fin)patch.date_fin=iso(addD(parse(j.date_fin),Math.round((parse(day)-parse(j.date))/864e5)))}
  if(t.dataset.ejob&&!j.date_fin){
    // on se place avant / après l'intervention visée : l'heure est prise entre ses voisines
    const L=[...t.closest('[data-agdrop]').querySelectorAll('[data-ejob]')].map(x=>JB.find(y=>y.id===x.dataset.ejob)).filter(x=>x&&x.id!==j.id&&!x.date_fin&&hm2m(x.time)!=null&&!all.includes(x));
    const seen=new Set(),U=L.filter(x=>{const k=x.time;if(seen.has(k))return false;seen.add(k);return true}).sort((a,b)=>hm2m(a.time)-hm2m(b.time));
    const o=JB.find(y=>y.id===t.dataset.ejob),i=U.findIndex(x=>x.time===o.time);
    if(i>=0){const a=after?U[i]:U[i-1],b=after?U[i+1]:U[i];
      const m=a&&b?(hm2m(a.time)+hm2m(b.time))/2:a?hm2m(a.time)+60:hm2m(b.time)-60;let tt=m2hm(m);
      if(a&&tt<=a.time.slice(0,5))tt=m2hm(hm2m(a.time)+15);if(b&&tt>=b.time.slice(0,5)&&(!a||hm2m(b.time)-hm2m(a.time)>15))tt=m2hm(hm2m(b.time)-15);
      if(tt!==String(j.time||'').slice(0,5))patch.time=tt}}
  if(!Object.keys(patch).length)return;
  busy(null,async()=>{for(const x of all){const r=await must(sb.from('jobs').update(patch).eq('id',x.id).select().single());JB=JB.filter(y=>y.id!==x.id).concat(r)}
    render();toast(`${nm} → ${fd(patch.date||j.date)}${patch.time?' à '+agHm(patch.time):''}`)});
}

/* ---- bureau : changer l'ordre de la tournée d'un technicien avec des numéros 1, 2, 3… ---- */
// les heures restent à leur place (1re heure, 2e heure…) : ce sont les clients qui changent de rang
function ordSheet(tid,dt){
  const all=JB.filter(j=>onDay(j,dt)&&j.tech_id===tid&&!j.date_fin).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
  const L=all.filter(j=>jobStatus(j)==='prevue'),done=all.filter(j=>jobStatus(j)!=='prevue');
  if(!L.length){toast('Aucune intervention à réorganiser ce jour-là.');return}
  const ids=L.map(j=>j.id),slots=L.map(j=>j.time||'');
  const draw=()=>{$('ordl').innerHTML=ids.map((id,i)=>{const j=JB.find(x=>x.id===id),c=jcli(j)||{};
    return `<div class="ordr"><select data-ordn="${i}" aria-label="Rang de ${esc(c.rs||'client')}">${ids.map((_,k)=>`<option value="${k}" ${k===i?'selected':''}>${k+1}</option>`).join('')}</select>
     <input type="time" data-ordt="${i}" value="${esc(slots[i])}" aria-label="Heure du rang ${i+1}">
     <span class="ordc"><b>${esc(c.rs||'Client')}</b><small>${esc([[c.adresse,c.ville].filter(Boolean).join(', '),j.type].filter(Boolean).join(' · '))}</small></span>
     <span class="ordm"><button type="button" data-ordup="${i}" ${i?'':'disabled'} aria-label="Monter">▲</button><button type="button" data-orddn="${i}" ${i<ids.length-1?'':'disabled'} aria-label="Descendre">▼</button></span></div>`}).join('')};
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>Ordre de la tournée</h2>
   <p class="note" style="margin-top:0">${esc(tname(tid))} · ${cap(longF.format(parse(dt)))}. Changez le numéro (ou ▲ ▼) pour déplacer un client : les heures restent à leur place, ce sont les clients qui changent de rang. Vous pouvez aussi corriger une heure.</p>
   <div id="ordl"></div>
   ${done.length?`<p class="note">Déjà fait${done.length>1?'s':''}, non déplaçable${done.length>1?'s':''} : ${done.map(j=>esc((j.time||'')+' '+((jcli(j)||{}).rs||''))).join(', ')}</p>`:''}
   <div class="row" style="justify-content:flex-end;margin-top:12px"><button type="button" class="btn-k" id="ordsave">Enregistrer l'ordre</button></div>`);
  draw();
  const mv=(a,b)=>{if(b<0||b>=ids.length||a===b)return;const [x]=ids.splice(a,1);ids.splice(b,0,x);draw()};
  $('ordl').onchange=e=>{const t=e.target;if(t.dataset.ordn!==undefined)mv(+t.dataset.ordn,+t.value);else if(t.dataset.ordt!==undefined)slots[+t.dataset.ordt]=t.value};
  $('ordl').onclick=e=>{const t=e.target.closest('button');if(!t)return;e.stopPropagation();if(t.dataset.ordup!==undefined)mv(+t.dataset.ordup,+t.dataset.ordup-1);else if(t.dataset.orddn!==undefined)mv(+t.dataset.orddn,+t.dataset.orddn+1)};
  $('ordsave').onclick=ev=>busy(ev.currentTarget,async()=>{let n=0;
    for(const [i,id] of ids.entries()){const j=JB.find(x=>x.id===id);if(!j||(j.time||'')===slots[i])continue;
      const r=await must(sb.from('jobs').update({time:slots[i]}).eq('id',id).select().single());JB=JB.filter(y=>y.id!==id).concat(r);n++}
    close();render();toast(n?'Ordre de la tournée enregistré':'Rien n\'a changé')});
}
// rappel des heures : à partir de 16h, un jour travaillé, si les heures du jour ne sont pas complètes
let HTD=null;
function hRemind(){
  if(isB()||!ME)return '';const n=new Date(),d=iso(today()),wd=n.getDay();
  if(wd===0||wd===6||n.getHours()<16||S.rappel_heures===false)return '';
  if(!JB.some(j=>onDay(j,d)&&j.tech_id===ME.id)&&!BN.some(b=>b.date===d&&b.tech_id===ME.id))return '';
  const r=Object.values(HR||{}).find(x=>x.tech_id===ME.id&&x.date===d&&!x.personne);
  if(r&&r.debut&&r.fin)return '';
  if(!r&&!OFF&&(!HTD||HTD.d!==d)){HTD={d};sb.from('heures').select('*').eq('tech_id',ME.id).eq('date',d).eq('personne','').maybeSingle().then(({data})=>{if(data){HR[hKey(data.tech_id,data.date,data.personne)]=data;if(data.debut&&data.fin&&V==='prog')render()}})}
  return `<button type="button" class="hrem" data-go="heures">⏰ <b>Pensez à vos heures</b> : celles d'aujourd'hui ne sont pas complètes. Touchez ici pour les remplir.</button>`;
}
function vProg(){
  const t=today();const days=[];const c0=isB()?parse(day):t;// technicien : il ne voit le lendemain qu'à partir de 19h (comme la notification), rien au-delà
  for(let i=isB()?-3:-2;i<=(isB()?35:(notifNow(iso(addD(t,1)))?1:0));i++)days.push(addD(c0,i));
  const pf=isB()&&ftech?(j=>j.tech_id===ftech):isB()?(()=>true):(j=>j.date<=iso(t)||notifNow(j.date));
  const strip=days.map(d=>{const s=iso(d);const n=JB.filter(j=>onDay(j,s)&&pf(j)).length;
    return `<button type="button" data-day="${s}" aria-pressed="${s===day}" class="${s===iso(t)?'tod':''}"><small>${wdF.format(d)}</small><b>${d.getDate()}</b><small>${n?n+' interv.':'—'}</small></button>`}).join('');
  const js=JB.filter(j=>onDay(j,day)&&pf(j)).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
  const T=techs();
  let body;
  if(isB()&&ftech){
    const tp=PROF.find(x=>x.id===ftech);
    const wk=[];for(let i=0;i<7;i++)wk.push(iso(addD(t,i)));
    const up=JB.filter(j=>j.tech_id===ftech&&wk.includes(j.date)&&!onDay(j,day)).sort((a,b)=>(a.date+(a.time||'')).localeCompare(b.date+(b.time||'')));
    body=`<div class="psplit"><div data-dtech="${ftech}"><h3 class="ph">${esc(tp?tp.name:'')} · ${cap(longF.format(parse(day)))}${js.length?` <button type="button" class="mapb" data-pmap="${ftech}">🗺️ Tournée</button> <button type="button" class="mapb" data-pord="${ftech}">🔢 Ordre</button>`:''}</h3>${js.map(jobCard).join('')||'<div class="col free">Aucune intervention prévue ce jour.</div>'}</div>
     <div><h3 class="ph">Les 7 prochains jours</h3>${up.length?up.map(j=>`<div class="pday">${cap(wdF.format(parse(j.date)))} ${parse(j.date).getDate()}</div>${jobCard(j)}`).join(''):'<div class="col free">Rien d\'autre de prévu cette semaine.</div>'}</div></div>`;
  }else if(isB()){
    const unassigned=js.filter(j=>!j.tech_id);
    body=`<div class="cols">${T.map(tp=>{const mine=js.filter(j=>j.tech_id===tp.id);
      return `<div class="col" data-dtech="${tp.id}"><h3><span class="b6pch">${b6av(tp.id,'s')}${esc(tp.name)}</span><span class="row">${mine.length?`<button type="button" class="mapb" data-pord="${tp.id}" title="Changer l'ordre de la tournée" aria-label="Ordre de la tournée de ${esc(tp.name)}">🔢</button><button type="button" class="mapb" data-pmap="${tp.id}" title="Tournée sur la carte" aria-label="Tournée de ${esc(tp.name)} sur la carte">🗺️</button>`:''}<small>${mine.length}</small></span></h3>${mine.map(jobCard).join('')||'<div class="free">Libre</div>'}</div>`}).join('')}</div>
      ${unassigned.length?`<h2 style="margin-top:16px">Sans technicien</h2><div class="cols">${unassigned.map(j=>`<div>${jobCard(j)}</div>`).join('')}</div>`:''}
      ${T.length?'':'<p class="note">Aucun compte technicien pour l\'instant : créez-les dans Supabase (Authentication → Users).</p>'}`;
  }else{
    body=`<div class="tjl" style="max-width:560px">${js.map(jobCard).join('')||'<div class="col free tfree">Aucune intervention prévue ce jour.</div>'}${tQuick()}</div>`;
  }
  const head=`<div class="b6 b6v b6prog">`+b6head(isB()&&progMode==='mois'?'Touchez un jour pour voir ou ajouter des interventions':cap(longF.format(parse(day)))+' · '+js.length+' intervention'+(js.length>1?'s':''),ftech?'Programme de '+esc(tname(ftech)):'Planning par technicien',`${modeSeg('prog',progMode)}<button type="button" class="b6btn pri" data-act="newjob">${ic('plus')}Intervention</button>`);
  if(isB()&&progMode==='mois')return head+techTabs('Toute l\'équipe')+'<section class="b6card b6pad">'+calMonth(day,(s,out)=>{const l=JB.filter(j=>onDay(j,s)&&pf(j));const by=T.map(tp=>[tp,l.filter(j=>j.tech_id===tp.id).length]).filter(x=>x[1]);
    return `<button type="button" class="cd${out?' out':''}${s===iso(t)?' tod':''}${s===day?' sel':''}" data-calday="${s}" ${s<HMIN()?'disabled':''}><b>${parse(s).getDate()}</b>${l.length?`<span class="cn">${l.length} interv.</span><span class="ct">${by.map(([tp,n])=>`<i title="${esc(tp.name)}">${esc(tp.name.slice(0,3))} ${n}</i>`).join('')}</span>`:''}</button>`},'prog')+'</section></div>';
  if(!isB())return quickReports()+`<div class="head thead"><div><p class="tsub">${cap(longF.format(parse(day)))}</p><h1>Mon programme</h1></div></div>`+hRemind()+`<div class="days tdays" role="group" aria-label="Jour">${tStrip(days,pf,t)}</div>${body}`;
  return head+hRemind()+`${quickReports()}
  ${isB()?techTabs('Toute l\'équipe'):''}${isB()?shiftBtns('prog',iso(addD(parse(day),-7))>=HMIN(),true,day!==iso(t)).replace('</div>',`<label class="dgo">📅 Aller au<input type="date" id="dgo" value="${day}" min="${HMIN()}"></label></div>`):''}<div class="days" role="group" aria-label="Jour">${strip}</div>${body}</div>`;
}

/* ========= Agenda du mois (bureau) : toutes les interventions, chantiers sur plusieurs jours compris ========= */
// même client, même jour, même heure : une seule ligne avec tous les techniciens
function grpJobs(l){const m=new Map();for(const j of l){const k=[j.client_id,j.date,j.date_fin||'',j.time||''].join('|');const g=m.get(k);if(g){g.all.push(j);if(j.tech_id&&!g.techs.includes(j.tech_id))g.techs.push(j.tech_id)}else m.set(k,{j,techs:j.tech_id?[j.tech_id]:[],all:[j]})}return [...m.values()]}
const tnames=ids=>ids.length?ids.map(tname).join(' + '):'Sans technicien';
const TCOL=['#2563eb','#d97706','#059669','#db2777','#7c3aed','#0891b2','#65a30d','#dc2626'];
const tcol=id=>{const i=techs().findIndex(t=>t.id===id);return i<0?'#6b7280':TCOL[i%TCOL.length]};
// même intervention faite à plusieurs (même client, jour, heure)
const sameG=(a,b)=>a.client_id===b.client_id&&a.date===b.date&&(a.time||'')===(b.time||'')&&(a.date_fin||'')===(b.date_fin||'');
const grpOf=j=>{const r=RDV.find(x=>x.id===j.id);if(r)return [r];const g=JB.filter(x=>sameG(x,j));return g.length?g:[j]};
// statut d'une intervention, comme dans Artizen : à faire → en cours → rapport reçu → traitée → facturée
const AGST=[['afaire','À faire','#6b7280'],['encours','En cours','#d97706'],['recu','Rapport reçu','#2563eb'],['traite','Traitée','#059669'],['facture','Facturée','#7c3aed']];
function jStat(js){let n=0;for(const j of js){const b=BN.find(x=>x.job_id===j.id);if(!b)continue;let k=b.status==='envoye'?2:b.status==='traite'?3:1;if(k===3&&PF[b.id]&&PF[b.id].status==='exportee')k=4;n=Math.max(n,k)}return AGST[n][0]}
const stLab=k=>(AGST.find(x=>x[0]===k)||AGST[0])[1],stCol=k=>(AGST.find(x=>x[0]===k)||AGST[0])[2];
const lsSet=k=>{try{return new Set(JSON.parse(localStorage.getItem(k)||'[]'))}catch(e){return new Set()}};
const lsPut=(k,v)=>{try{localStorage.setItem(k,JSON.stringify([...v]))}catch(e){}};
let agMode=(()=>{try{return localStorage.getItem('lucky-agmode')||''}catch(e){return ''}})()||(innerWidth<700?'liste':'mois');
const agHidS=lsSet('lucky-ag-hs'),agHidT=lsSet('lucky-ag-ht');// statuts et techniciens masqués
const AGM=[['liste','Liste'],['mois','Mois'],['semaine','Semaine'],['3j','3 jours'],['jour','Journée']];
function agList(s){
  const l=JB.filter(j=>onDay(j,s)).sort((a,b)=>((b.date_fin?1:0)-(a.date_fin?1:0))||(a.time||'').localeCompare(b.time||''));
  return grpJobs(l).map(g=>Object.assign(g,{st:jStat(g.all)})).filter(g=>!agHidS.has(g.st)&&(g.techs.length?g.techs.some(x=>!agHidT.has(x)):!agHidT.has('none')));
}
const agHm=x=>String(x||'').slice(0,5).replace(':','h');
// petite ligne (vue Mois)
function agChip(g,s){const {j,techs}=g,c=jcli(j)||{},ch=j.date_fin&&j.date_fin!==j.date,first=s===j.date,last=s===j.date_fin;
  return `<button type="button" class="agj${ch?' agc'+(first?' agf':'')+(last?' agl':''):''}" data-ejob="${j.id}" style="--tc:${tcol(techs[0])};--sc:${stCol(g.st)}" title="${esc((c.rs||'')+' · '+tnames(techs)+' · '+stLab(g.st)+(ch?' · chantier du '+fd(j.date)+' au '+fd(j.date_fin):''))}"><span class="agsd" aria-hidden="true"></span>${ch?(first?'🏗️ ':'↳ '):`<i>${agHm(j.time)}</i> `}${esc(c.rs||'Client')} <small>${esc(techs.map(x=>(tname(x)||'—').slice(0,3)).join('+')||'—')}</small></button>`}
// carte (vues Liste, Semaine, 3 jours, Journée)
function agCard(g,s,big){const {j,techs}=g,c=jcli(j)||{},ch=j.date_fin&&j.date_fin!==j.date;
  return `<button type="button" class="agk" data-ejob="${j.id}" style="--tc:${tcol(techs[0])};--sc:${stCol(g.st)}">
   <span class="agkh"><i>${ch?(s===j.date?'🏗️ Début chantier':'🏗️ Chantier'):(agHm(j.time)||'--h--')}</i><span class="agtag">${stLab(g.st)}</span></span>
   <b>${esc(c.rs||'Client supprimé')}</b><small>${esc([c.ville,j.type].filter(Boolean).join(' · '))}</small>
   ${big&&j.defaut?`<small class="agdf">${esc(j.defaut)}</small>`:''}
   <span class="agtn">${techs.length?techs.map(x=>`<span style="--tc:${tcol(x)}">${esc(tname(x)||'?')}</span>`).join(''):'<span style="--tc:#6b7280">Sans technicien</span>'}</span></button>`}
function agRange(){const d=parse(day);
  if(agMode==='semaine'){const a=wkStart(d);return [...Array(7)].map((_,i)=>iso(addD(a,i)))}
  if(agMode==='3j')return [0,1,2].map(i=>iso(addD(d,i)));
  if(agMode==='jour')return [day];
  const m0=new Date(d.getFullYear(),d.getMonth(),1),n=new Date(d.getFullYear(),d.getMonth()+1,0).getDate();return [...Array(n)].map((_,i)=>iso(addD(m0,i)))}
const shortF=new Intl.DateTimeFormat('fr-FR',{day:'numeric',month:'short'});
function agTitle(r){if(agMode==='mois'||agMode==='liste')return calTitle(day);if(agMode==='jour')return cap(longF.format(parse(day)));
  return shortF.format(parse(r[0]))+' – '+shortF.format(parse(r[r.length-1]))+' '+r[r.length-1].slice(0,4)}
function vAgenda(){
  if(!isB())return '';
  const t=today(),ts=iso(t),R=agRange();
  let body='';
  if(agMode==='mois'){
    const d0=parse(day),m0=new Date(d0.getFullYear(),d0.getMonth(),1),st=wkStart(m0);let cells='';
    for(let i=0;i<42;i++){const x=addD(st,i);if(i%7===0&&i&&x.getMonth()!==m0.getMonth()&&x>m0)break;const s=iso(x),out=x.getMonth()!==m0.getMonth();
      cells+=`<div class="agd${out?' out':''}${s===ts?' tod':''}" data-agdrop="${s}"><div class="agn"><button type="button" class="agdn" data-agday="${s}" title="Voir la journée"><b>${x.getDate()}</b></button><button type="button" class="agpl" data-calday="${s}" title="Ajouter une intervention le ${fd(s)}" aria-label="Ajouter une intervention le ${fd(s)}" ${s<HMIN()?'disabled':''}>＋</button></div>${agList(s).map(g=>agChip(g,s)).join('')}</div>`}
    body=`<div class="cal ag"><div class="calh">${['lun.','mar.','mer.','jeu.','ven.','sam.','dim.'].map(x=>`<span>${x}</span>`).join('')}</div><div class="calg">${cells}</div></div>`;
  }else if(agMode==='liste'){
    const rows=R.map(s=>[s,agList(s)]).filter(([,l])=>l.length);
    body=rows.length?`<div class="agls">${rows.map(([s,l])=>`<div class="aglr${s===ts?' tod':''}" data-agdrop="${s}"><div class="agld"><button type="button" data-agday="${s}"><small>${wdF.format(parse(s))}</small><b>${parse(s).getDate()}</b></button><button type="button" class="agpl" data-calday="${s}" aria-label="Ajouter une intervention le ${fd(s)}" ${s<HMIN()?'disabled':''}>＋</button></div><div class="agli">${l.map(g=>agCard(g,s)).join('')}</div></div>`).join('')}</div>`:'<p class="col free">Aucune intervention ce mois-ci avec ces filtres.</p>';
  }else{
    body=`<div class="agcols" style="--n:${R.length}">${R.map(s=>{const l=agList(s);return `<div class="agcol${s===ts?' tod':''}" data-agdrop="${s}"><div class="agch">${agMode==='jour'?`<b>${l.length} intervention${l.length>1?'s':''}</b>`:`<button type="button" data-agday="${s}"><small>${wdF.format(parse(s))}</small> <b>${parse(s).getDate()}</b></button>`}<button type="button" class="agpl" data-calday="${s}" aria-label="Ajouter une intervention le ${fd(s)}" ${s<HMIN()?'disabled':''}>＋</button></div>${l.map(g=>agCard(g,s,agMode!=='semaine')).join('')||'<p class="agfree">Rien de prévu</p>'}</div>`}).join('')}</div>`;
  }
  const side=`<aside class="agside">
    <button type="button" class="b6btn pri agnew" data-act="newjob">${ic('plus')}Créer une intervention</button>
    <button type="button" class="b6btn agrdv" data-agrdv="1">${ic('pin')}<span>RDV à planifier</span><span class="b6pill b6-warn">${RDV.length}</span></button>
    <div class="agfl b6card b6pad"><h3>Statuts</h3>${AGST.map(([k,l,c])=>`<label class="agcb" style="--c:${c}"><input type="checkbox" data-agst="${k}" ${agHidS.has(k)?'':'checked'}><i></i>${l}</label>`).join('')}</div>
    <div class="agfl b6card b6pad"><h3>Techniciens</h3>${techs().map(x=>`<label class="agcb agct" style="--c:${tcol(x.id)}"><input type="checkbox" data-agtx="${x.id}" ${agHidT.has(x.id)?'':'checked'}>${b6av(x.id,'s')}${esc(x.name)}</label>`).join('')}<label class="agcb agct" style="--c:#6b7280"><input type="checkbox" data-agtx="none" ${agHidT.has('none')?'':'checked'}>Sans technicien</label></div>
  </aside>`;
  const isNow=agMode==='mois'||agMode==='liste'?day.slice(0,7)===ts.slice(0,7):R.includes(ts);
  const right=`<div class="b6seg" role="group" aria-label="Affichage">${AGM.map(([k,l])=>`<button type="button" class="b6chip${agMode===k?' on':''}" data-agv="${k}" aria-pressed="${agMode===k}">${l}</button>`).join('')}</div><button type="button" class="b6btn" data-agnav="0" ${isNow?'disabled':''}>Aujourd'hui</button><button type="button" class="b6btn ic" data-agnav="-1" aria-label="Précédent" ${R[0]<=HMIN()?'disabled':''}>${ic('back')}</button><button type="button" class="b6btn ic" data-agnav="1" aria-label="Suivant">${ic('chev')}</button>`;
  return `<div class="b6 b6ag">${b6head('Programme · Agenda',agTitle(R),right)}<div class="agw">${side}<section class="agmain b6card">${body}</section></div></div>`;
}
// RDV à planifier : demandes sans jour fixé
function rdvSheet(){
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>RDV à planifier</h2>
   <p class="note" style="margin-top:0">Les demandes reçues sans jour fixé. Touchez « Planifier » pour choisir le jour et les techniciens : l'intervention passe alors dans l'agenda.</p>
   <p><button type="button" class="btn-k" data-rdvn="1">＋ Nouveau RDV à planifier</button></p>
   ${RDV.length?`<div class="rdvl">${RDV.map(r=>{const c=client(r.client_id)||{};return `<div class="rdvr"><div><b>${esc(c.rs||'Client supprimé')}</b><small>${esc([c.ville,c.tel,r.type].filter(Boolean).join(' · '))} · demandé le ${fd(String(r.created_at||r.date).slice(0,10))}</small>${r.defaut?`<small class="agdf">${esc(r.defaut)}</small>`:''}</div><div class="row"><button type="button" data-ejob="${r.id}">Modifier</button><button type="button" class="btn-k" data-rdvp="${r.id}">📅 Planifier</button></div></div>`}).join('')}</div>`:'<p class="col free">Aucun RDV en attente.</p>'}`);
}
// vue Mois : toucher un jour ouvre une fiche pour y ajouter directement une intervention, sans quitter le calendrier
function calDay(s){
  jobForm({client_id:'',tech_id:ftech||'',date:s,time:'08:00',type:'Hors garantie',defaut:''});
  const l=JB.filter(j=>onDay(j,s)).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
  const h=$('sheet').querySelector('h2');if(h)h.textContent='Ajouter une intervention';
  $('jf').insertAdjacentHTML('beforebegin',`<p class="cdt">${cap(longF.format(parse(s)))}</p>
   ${l.length?(G=>`<div class="cdl"><b>Déjà prévu ce jour (${G.length})</b>${G.map(({j,techs})=>`<div><span class="tm">${esc(j.time||'--:--')}</span><span>${esc((jcli(j)||{}).rs||'Client supprimé')}${j.date_fin&&j.date_fin!==j.date?` <small class="note">🏗️ jusqu'au ${fd(j.date_fin).slice(0,5)}</small>`:''}</span><span class="note">${esc(tnames(techs))}</span><button type="button" class="lnk" data-ejob="${j.id}">Modifier</button></div>`).join('')}</div>`)(grpJobs(l)):'<p class="note" style="margin:0 0 10px">Rien de prévu ce jour pour l\'instant.</p>'}
   <p style="margin:0 0 12px"><button type="button" class="lnk" data-calgo="${s}">Voir la journée complète →</button></p>`);
  $('jq').focus();
}
function jobForm(j){
  const T=techs();
  j=j||{client_id:'',tech_id:ftech||'',date:day,time:'08:00',type:'Hors garantie',defaut:''};
  const sel0=j.id&&!j.planif?[...new Set(grpOf(j).map(x=>x.tech_id).filter(Boolean))]:(j.tech_id?[j.tech_id]:[]);
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>${j.id?'Modifier':'Nouvelle'} intervention</h2>
  <form id="jf" class="grid">
   <div class="f" style="grid-column:1/-1"><label class="f" for="jq">Client (tapez le nom, la ville ou le téléphone)</label><input type="hidden" id="jc" value="${esc(j.client_id||'')}"><input type="search" id="jq" autocomplete="off" placeholder="🔎 Rechercher dans les fiches clients" value="${esc(client(j.client_id)?.rs||'')}"><div id="jres" class="cres"></div><p class="note" id="jsel" style="margin:4px 0 0">${client(j.client_id)?'Fiche : '+esc([client(j.client_id).rs,client(j.client_id).ville].filter(Boolean).join(' · ')):''}</p></div>
   <div class="f" style="grid-column:1/-1;margin-top:-6px"><button type="button" class="lnk" id="jpsb">${client(j.client_id)?.passage?'':'Ou client de passage, sans créer de fiche'}</button></div>
   <fieldset id="jps" class="jps" style="grid-column:1/-1;display:none"><legend>Client de passage <span class="note">— pas ajouté à la liste des clients</span></legend>
    <label class="f">Nom<input id="jpn" maxlength="120" placeholder="ex. : M. Martin"></label>
    <label class="f">Téléphone<input id="jpt" type="tel" maxlength="40"></label>
    <label class="f" style="grid-column:1/-1">Adresse<input id="jpa" maxlength="200" placeholder="n° et rue"></label>
    <label class="f">Code postal<input id="jpc" maxlength="10" inputmode="numeric"></label>
    <label class="f">Ville<input id="jpv" maxlength="80"></label>
    <button type="button" class="lnk" id="jpsx" style="grid-column:1/-1;justify-self:start">Annuler : choisir une fiche client</button></fieldset>
   <label class="f" id="jnw" style="grid-column:1/-1;display:none">Nouveau client : nom, ou collez toutes les infos du bordereau (adresse, téléphone…)<input id="jnr" maxlength="400"><span class="note" id="jnp"></span></label>
   <label class="cbl jpl" style="grid-column:1/-1"><input type="checkbox" id="jpl" ${j.planif?'checked':''}> 📌 RDV à planifier : pas encore de jour fixé</label>
   <div class="f jnopl" style="grid-column:1/-1"><span class="pjt">Technicien(s) <span class="note">— cochez-en un ou plusieurs</span></span><div class="row b6jt" style="gap:8px">${T.map(t=>`<label class="cbl"><input type="checkbox" data-jtech="${t.id}" ${sel0.includes(t.id)?'checked':''}> ${esc(t.name)}</label>`).join('')}</div></div>
   <div class="b6jdt jnopl">
   <label class="f jnopl">Jour<input id="jd" type="date" value="${esc(j.planif?'':j.date)}"></label>
   <label class="f jnopl">Heure<input id="jh" type="time" value="${esc(j.time)}"></label>
   <label class="f jnopl"><span>Jusqu'au <span class="note">(si plusieurs jours)</span></span><input id="jdfin" type="date" value="${esc(j.date_fin||'')}"></label>
   </div>
   <div class="b6jrt"><label class="f">Rapport<select id="jk">${JKN.map(([v,l])=>`<option value="${v}" ${v===(j.kind||'')?'selected':''}>${l}</option>`).join('')}</select></label>
   <div class="f"><span class="pjt" id="jyl">Type</span><select id="jy" hidden aria-labelledby="jyl">${['Devis','Garantie','Hors garantie'].map(t=>`<option ${t===j.type?'selected':''}>${t}</option>`).join('')}</select><div class="b6jy" role="group" aria-labelledby="jyl">${['Devis','Garantie','Hors garantie'].map(t=>`<button type="button" class="b6chip${t===j.type?' on':''}" data-jyc="${t}" aria-pressed="${t===j.type}">${t}</button>`).join('')}</div></div></div>
   <label class="f" style="grid-column:1/-1">Défaut signalé, ou ce qu'il faut installer<textarea id="jdf" maxlength="400">${esc(j.defaut)}</textarea></label>
   <div class="f" style="grid-column:1/-1"><span class="pjt">Pièces jointes pour le technicien (bordereau, bon de commande…)</span><div id="jpj" class="pjed"></div><label class="btnl pjadd">📎 Joindre un fichier (PDF ou photo)<input type="file" id="jpf" accept="application/pdf,image/*" multiple hidden></label></div>
   <div class="row" style="grid-column:1/-1;justify-content:space-between">${j.id?`<button type="button" class="btn-r" data-djob="${j.id}">Supprimer</button>`:'<span></span>'}<button class="btn-k" type="submit">Enregistrer</button></div>
  </form>`);
  const jq=$('jq'),jres=$('jres');
  $('jf').querySelector('.b6jy').onclick=e=>{const b=e.target.closest('[data-jyc]');if(!b)return;$('jy').value=b.dataset.jyc;$('jf').querySelectorAll('[data-jyc]').forEach(x=>{const o=x===b;x.classList.toggle('on',o);x.setAttribute('aria-pressed',o)})};
  // client de passage : saisi ici, jamais montré dans la liste des clients
  const pc0=client(j.client_id)?.passage?client(j.client_id):null;
  const psOn=on=>{$('jps').style.display=on?'grid':'none';jq.closest('.f').style.display=on?'none':'';$('jpsb').style.display=on?'none':'';if(on){$('jc').value='__pass';jres.innerHTML='';showNew(false);if(!$('jpn').value&&jq.value.trim())$('jpn').value=jq.value.trim();$('jpn').focus()}else if($('jc').value==='__pass'){$('jc').value=''}};
  const plT=()=>{const on=$('jpl').checked;$('jf').querySelectorAll('.jnopl').forEach(x=>x.style.display=on?'none':'')};$('jpl').onchange=plT;plT();
  const keep=[...(j.pj||[])],gone=[],add=[];
  const pjR=()=>{$('jpj').innerHTML=[...keep.map((f,i)=>`<span>📎 ${esc(f.name)} <button type="button" data-pjk="${i}" aria-label="Retirer">✕</button></span>`),...add.map((f,i)=>`<span>📎 ${esc(f.name)} <i>(à enregistrer)</i> <button type="button" data-pja="${i}" aria-label="Retirer">✕</button></span>`)].join('')};pjR();
  $('jpj').onclick=e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();if(b.dataset.pjk!==undefined)gone.push(...keep.splice(+b.dataset.pjk,1));else add.splice(+b.dataset.pja,1);pjR()};
  $('jpf').onchange=e=>{pjAccept(add,e.target.files);e.target.value='';pjR()};
  const jnp=()=>{const t=cliPrev($('jnr').value);$('jnp').textContent=t?'✓ Fiche créée avec : '+t:''};$('jnr').oninput=jnp;
  const showNew=on=>{$('jnw').style.display=on?'flex':'none';if(on&&!$('jnr').value)$('jnr').value=jq.value.trim();jnp()};
  jq.oninput=()=>{$('jc').value='';$('jsel').textContent='';const r=cliFind(jq.value);
    jres.innerHTML=jq.value.trim()?r.map(c=>`<button type="button" data-jpick="${c.id}"><b>${esc(c.rs)}</b><span>${esc([c.adresse,[c.cp,c.ville].filter(Boolean).join(' ')].filter(Boolean).join(', '))}${c.tel?' · '+esc(c.tel):''}</span></button>`).join('')+'<button type="button" data-jpick="__new"><b>+ Nouveau client</b><span>Créer une fiche pour « '+esc(jq.value.trim())+' »</span></button><button type="button" data-jpick="__pass"><b>Client de passage</b><span>Juste pour cette intervention, sans fiche client</span></button>':'';showNew(false)};
  $('jpsb').onclick=()=>psOn(true);$('jpsx').onclick=()=>{psOn(false);jq.value='';jq.focus()};
  if(pc0){$('jpn').value=pc0.rs||'';$('jpt').value=pc0.tel||'';$('jpa').value=pc0.adresse||'';$('jpc').value=pc0.cp||'';$('jpv').value=pc0.ville||'';psOn(true)}
  jres.onclick=e=>{const bt=e.target.closest('[data-jpick]');if(!bt)return;const id=bt.dataset.jpick;jres.innerHTML='';
    if(id==='__pass'){psOn(true);return}
    if(id==='__new'){$('jc').value='__new';showNew(true);$('jsel').textContent='Nouveau client';return}
    const c=client(id);$('jc').value=id;jq.value=c.rs;showNew(false);$('jsel').textContent='Fiche : '+[c.rs,c.adresse,c.ville,c.tel].filter(Boolean).join(' · ')};
  $('jf').onsubmit=e=>{e.preventDefault();busy(e.submitter,async()=>{
    let cid=$('jc').value;
    if(cid==='__new'){const rs=$('jnr').value.trim();if(!rs){$('jnr').focus();return}
      const c=await newCli(rs);cid=c.id}
    if(cid==='__pass'){const o={rs:$('jpn').value.trim(),tel:$('jpt').value.trim(),adresse:$('jpa').value.trim(),cp:$('jpc').value.trim(),ville:$('jpv').value.trim(),passage:true};
      if(!o.rs){toast('Écrivez le nom du client.');$('jpn').focus();return}
      if(pc0){const u=await must(sb.from('clients').update(o).eq('id',pc0.id).select().single());Object.assign(pc0,u);cid=pc0.id}
      else{const c=await must(sb.from('clients').insert(o).select().single());CL.push(c);cid=c.id}}
    if(!cid){jq.focus();toast('Choisissez un client dans la liste (ou « + Nouveau client »)');return}
    const pl=$('jpl').checked,fin=$('jdfin').value;
    if(!pl&&!$('jd').value){toast('Choisissez le jour (ou cochez « RDV à planifier »).');$('jd').focus();return}
    if(!pl&&fin&&fin<$('jd').value){toast('La date de fin est avant le premier jour.');$('jdfin').focus();return}
    const row={client_id:cid,date:pl?(j.planif&&j.date?j.date:iso(today())):$('jd').value,date_fin:!pl&&fin&&fin>$('jd').value?fin:null,time:pl?'':$('jh').value,type:$('jy').value,defaut:$('jdf').value.trim(),kind:$('jk').value,planif:pl};
    const want=pl?[]:[...new Set([...document.querySelectorAll('[data-jtech]:checked')].map(x=>x.dataset.jtech))];
    const eq=want.length>1?want:[];
    const hasBon=x=>BN.some(b=>b.job_id===x.id);
    // intervention faite à plusieurs : une ligne par technicien ; on garde celles qui existent, on ajoute ou retire les autres
    const G=j.id?grpOf(j):[],T2=new Map();let keepJ=[],remJ=[],addT=[];
    if(pl&&G.some(hasBon)){toast('Cette intervention a déjà un rapport : elle ne peut pas repasser en « RDV à planifier ».');return}
    if(j.id){
      if(!want.length){const m=G.find(x=>x.id===j.id)||G[0];keepJ=[m];T2.set(m.id,null);remJ=G.filter(x=>x!==m)}
      else{const seen=new Set();for(const x of G){if(x.tech_id&&want.includes(x.tech_id)&&!seen.has(x.tech_id)){seen.add(x.tech_id);T2.set(x.id,x.tech_id);keepJ.push(x)}else remJ.push(x)}
        addT=want.filter(id=>!seen.has(id));
        remJ.sort((a,b)=>(hasBon(b)-hasBon(a))||((b.id===j.id)-(a.id===j.id)));
        while(addT.length&&remJ.length){const x=remJ.shift();T2.set(x.id,addT.shift());keepJ.push(x)}}
      const lost=remJ.filter(hasBon);
      if(lost.length){toast(`${tname(lost[0].tech_id)||'Ce technicien'} a déjà fait le rapport de cette intervention : il ne peut pas être retiré.`);return}
    }else addT=want.length?want:[null];
    const out=[];
    for(const x of keepJ)out.push(await must(sb.from('jobs').update({...row,tech_id:T2.get(x.id)??null,equipe:eq}).eq('id',x.id).select().single()));
    const ins=addT.length?await must(sb.from('jobs').insert(addT.map(id=>({...row,tech_id:id,equipe:eq}))).select()):[];
    if(remJ.length)await must(sb.from('jobs').delete().in('id',remJ.map(x=>x.id)));
    const all=[...out,...ins],main=all.find(x=>x.id===j.id)||all[0];
    // pièces jointes : modifiées sur la fiche ouverte, les nouvelles sont copiées pour chaque technicien
    if(add.length||(gone.length&&main.id===j.id)){const up=await pjUpload(main.id,add);
      Object.assign(main,await must(sb.from('jobs').update({pj:[...(main.id===j.id?keep:(main.pj||[])),...up]}).eq('id',main.id).select().single()));
      if(gone.length&&main.id===j.id)await sb.storage.from('pj').remove(gone.map(f=>f.path))}
    if(add.length)for(const x of all){if(x===main)continue;const up=await pjUpload(x.id,add);if(up.length)Object.assign(x,await must(sb.from('jobs').update({pj:[...(x.pj||[]),...up]}).eq('id',x.id).select().single()))}
    const ids=new Set([...G.map(x=>x.id),...all.map(x=>x.id)]);
    JB=JB.filter(x=>!ids.has(x.id));RDV=RDV.filter(x=>!ids.has(x.id));
    for(const x of all)(x.planif?RDV:JB).push(x);
    // prévenir les techniciens qui viennent d'être ajoutés
    const nw=all.filter(x=>x.tech_id&&!x.planif&&notifNow(x.date)&&!G.some(y=>y.id===x.id&&y.tech_id===x.tech_id&&!y.planif));
    if(nw.length)notifTech(nw.map(x=>x.id),'one');
    if(!pl)day=main.date;close();render();toast(pl?'Ajouté aux RDV à planifier':'Intervention enregistrée'+(want.length?' pour '+want.map(tname).join(' + '):' (sans technicien)'));
  })};
}
const KACT={metro:'bon Métro',lucky:'bon SAV Lucky',lrms:'rapport LRMS Lucky',pv:'PV de réception Métro',be:"rapport Bureau d'études",previsite:'rapport de prévisite'};
const KSUB={metro:"Bon d'intervention METRO (carnet Métro)",lucky:"Bon d'intervention Lucky Installations",lrms:"Rapport d'intervention livraison / installation",pv:'Contrôle raccordement et mise en service CHR',be:'Livraison, pose et mise en service (cuisine pro)',previsite:'Visite avant devis : raccordements, accès, conformité'};
function quickReports(){
  if(isB())return '';
  const lk=cerfaLock();
  return `${lk?`<button type="button" class="cerfalock" data-cerfago="${lk.id}">⛔ <b>CERFA à scanner</b> : ${esc(lk.cli.rs||'rapport'+(lk.num?' N° '+nb(lk.num):''))}. Tant qu'il manque, tu ne peux pas passer à un autre client. <u>Scanner maintenant</u></button>`:''}${V==='prog'?'':`<div class="big2"><button type="button" class="btn-k" data-act="newbon"><b>✍️ Faire un rapport</b><span>Métro, SAV Lucky, LRMS, PV, Bureau d'études ou prévisite</span></button><button type="button" data-act="newscan"><b>📷 Scanner un papier</b><span>Prendre en photo un rapport rempli</span></button></div>`}`;
  return `<section class="quick" aria-label="Faire un rapport"><h2>Faire un rapport</h2><div class="kgrid">${KINDS.map(([k])=>`<button type="button" class="kp-${k}" data-newkind="${k}" data-mode="fill"><b>✍️ ${KACT[k][0].toUpperCase()+KACT[k].slice(1)}</b><span>Remplir en ligne</span></button>`).join('')}</div><button type="button" class="qscan" data-act="newscan">📷 Scanner un rapport papier (Métro, SAV Lucky, LRMS, PV, BE)</button></section>`;
}
function kindPick(job,mode='scan'){
  const fill=mode==='fill';
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>${fill?'Quel rapport remplir ?':'Quel rapport scanner ?'}</h2><p class="note" style="margin-top:0">${fill?'Touchez le papier à remplir : il s\'ouvre en ligne, vous écrivez directement dessus et le client signe avec le doigt.':'Choisissez le papier que vous avez rempli, puis photographiez chaque page.'}</p>
  <div class="kpick">${KINDS.map(([k])=>`<button type="button" class="kp-${k}" data-newkind="${k}" data-mode="${fill?'fill':'scan'}" ${job?`data-jobid="${job}"`:''}><b>${fill?'✍️ Remplir':'📷 Scanner'} mon ${KACT[k]}</b><span>${KSUB[k]}</span></button>`).join('')}</div>`);
}
async function openJob(id,btn,scan,kind){
  const j=JB.find(x=>x.id===id);if(!j)return;
  const ex=BN.find(b=>b.job_id===id);if(ex){await go('bon',ex.id);if(scan)scanSheet();return}
  await busy(btn,async()=>{
    const c=jcli(j)||{};
    const d=Object.assign(blankBon(),kind?{kind}:{},{type:j.type,cli:pick(c),date:j.date,arrivee:j.date===iso(today())?nowHM():''});d.mat.defauts=j.defaut;if(d.kind==='be'&&!d.cli.entrepot)d.cli.entrepot="Bureau d'études";if(j.entrepot){if(d.liv&&!d.liv.metroDe)d.liv.metroDe=j.entrepot;if(d.cli&&!d.cli.entrepot)d.cli.entrepot=j.entrepot}
    const id=await newBon({job_id:j.id,client_id:j.client_id,tech_id:j.tech_id||(isB()?null:ME.id),data:d});
    await go('bon',id);if(scan)scanSheet();
  });
}

/* ========= Bon d'intervention ========= */
// tarifs : Métro et Lucky ont chacun leurs forfaits, taux horaire et prix au km
const TKIND=k=>k==='metro'?'metro':'lucky';
function tf(kind,key){const T=S.tarifs&&S.tarifs[TKIND(kind)];const v=T&&T[key];return v!==undefined&&v!==null&&v!==''?num(v):num(S[key])}
// recharge de fluide cochée : R290 / R600a au forfait ; autres fluides au prix d'1 kg jusqu'à 1 kg, au-delà au prorata du poids
const GZ_NOT=/(plancha|four|friteuse|grillade|fourneau|plaque|bruleur|brûleur)/i;
function flQ(b){
  const F=b.fluide||{};if(!['metro','lucky'].includes(b.kind)||!F.recharge||!F.gaz)return null;
  // déjà facturée par une ligne « recharge » du catalogue : pas de doublon
  if((b.lignes||[]).some(l=>{const t=[l.ref,l.des,(CAT.find(c=>c.code===l.code)||{}).designation].filter(Boolean).join(' ');return GZ_ACT.test(fold(t))&&GZ_FL.test(t)&&!GZ_NOT.test(t)}))return null;
  const n=flName(F);
  if(FL_OK(n))return {ref:'FLUIDE',des:`Recharge de fluide ${n} (forfait)`,q:1,unit:'forfait',pu:tf(b.kind,'fl_a3')};
  let kg=num(F.kg);if(kg>50)kg=kg/1000;// tapé en grammes
  const q=Math.round(Math.max(1,kg)*1000)/1000;
  return {ref:'FLUIDE',des:`Recharge de fluide ${n}${kg?' – '+String(Math.round(kg*1000)/1000).replace('.',',')+' kg':''}${q>1?' (au prorata)':' (jusqu\'à 1 kg)'}`,q,unit:'kg',pu:tf(b.kind,'fl')};
}
function calc(b,withCat=true){
  const pieces=b.lignes.reduce((s,l)=>s+num(l.q)*(l.code&&!withCat?0:lpu(l)),0);
  const diag=b.diag?tf(b.kind,b.diag.toLowerCase()):0;
  const km=b.horsZone?num(b.km)*tf(b.kind,'km'):0;
  const taux=num(b.taux)||tf(b.kind,'taux');
  const mo=num(b.temps)*taux;
  const F=flQ(b),fl=F?F.q*F.pu:0;
  const prest=diag+km+mo+fl,ht=pieces+prest,tva=ht*num(S.tva)/100,ttc=ht+tva;
  return {pieces,diag,km,mo,fl,taux,prest,ht,tva,ttc,reste:ttc-num(b.acompte)};
}
const F=(label,path,val,o={})=>`<label class="f" ${o.w?'style="grid-column:1/-1"':''}>${label}${o.area?`<textarea data-b="${path}" maxlength="1000">${esc(val)}</textarea>${micB(path)}`:`<input data-b="${path}" value="${esc(val)}" ${o.type?`type="${o.type}"`:''} ${o.im?`inputmode="${o.im}"`:''} maxlength="200">`}</label>`;
/* ========= Saisie directement sur le formulaire papier ========= */
// champ sur ligne pointillée, comme sur le papier
const L_=(label,path,val,o={})=>`<label class="pl${o.w?' w':''}"><span>${label}</span>${o.area?`<textarea class="ln" data-b="${path}" rows="${o.rows||2}" maxlength="1500">${esc(val)}</textarea>${micB(path)}`:`<input class="ln" data-b="${path}" value="${esc(val)}" ${o.type?`type="${o.type}"`:''} ${o.im?`inputmode="${o.im}"`:''} ${o.ph?`placeholder="${esc(o.ph)}"`:''} maxlength="200">`}</label>`;
// case à cocher du papier : un seul choix par groupe, recliquer pour décocher
const CB=(path,val,cur,label)=>`<label class="cbx"><input type="checkbox" data-tog="${path}" data-v="${esc(val)}" ${cur===val?'checked':''}><i></i>${label}</label>`;
const SIG=(key,hint)=>`<div class="psig"><div class="sigbox"><canvas data-sig="${key}"></canvas><span>${hint||'Signer ici avec le doigt'}</span></div><button type="button" class="sclr" data-csig="${key}">Effacer</button></div>`;
const SIDE=t=>`<div class="pside">${t.split('').map(c=>`<b>${c}</b>`).join('')}</div>`;
function paperTools(b){
  const cc=client(b.client_id);
  return `<div class="ptools"><div class="csearch"><label class="f" for="cq">Client déjà venu ? Tapez son nom, sa ville ou son téléphone : la fiche se remplit toute seule</label><input type="search" id="cq" autocomplete="off" placeholder="🔎 Nom du restaurant, ville ou téléphone" aria-controls="cres"><div id="cres" class="cres" role="listbox"></div>${cc?`<p class="note" style="margin:4px 0 0">Fiche client liée : <b>${esc(cc.rs)}</b>${cc.ville?' · '+esc(cc.ville):''}</p>`:''}</div>${techBox(b)}</div>`;
}
function paperFact(b){
  const M=b.kind==='metro',c=calc(b),hide=l=>l.code&&!isB();
  const rows=b.lignes.map((l,i)=>l.code
    ?`<tr class="catl"><td><span class="cc">${esc(l.code)}</span></td><td>${esc(l.des)}</td><td><input class="cell q" data-l="${i}.q" value="${esc(l.q)}" inputmode="decimal" aria-label="Quantité"></td><td class="n">${isB()?eur(lpu(l)):'<span class="note" title="Prix fixé par le bureau">bureau</span>'}</td><td class="n" data-lt="${i}">${hide(l)?'—':eur(num(l.q)*lpu(l))}</td><td class="x"><button type="button" data-dl="${i}" aria-label="Supprimer la ligne">✕</button></td></tr>`
    :`<tr><td><input class="cell" data-l="${i}.ref" value="${esc(l.ref)}" aria-label="Référence"></td><td><input class="cell" data-l="${i}.des" value="${esc(l.des)}" aria-label="Désignation"></td><td><input class="cell q" data-l="${i}.q" value="${esc(l.q)}" inputmode="decimal" aria-label="Quantité"></td><td><input class="cell q" data-l="${i}.pu" value="${esc(l.pu)}" inputmode="decimal" aria-label="Prix unitaire"></td><td class="n" data-lt="${i}">${eur(num(l.q)*num(l.pu))}</td><td class="x"><button type="button" data-dl="${i}" aria-label="Supprimer la ligne">✕</button></td></tr>`).join('');
  const empty=Math.max(0,4-b.lignes.length);
  return `<div class="pe">
  <div class="phd">
   <div class="plogo">${M?'<div class="mlogo">METRO</div>':'<div class="llogo"><small>Installations</small><b>Lucky</b><em>La valeur ajoutée<br>03.89.45.72.23</em></div>'}</div>
   <div class="ptitle"><h2>BON D'INTERVENTION</h2><div class="cbs">${CB('type','Devis',b.type,'DEVIS')}${CB('type','Garantie',b.type,'GARANTIE')}${CB('type','Hors garantie',b.type,'HORS GARANTIE')}</div></div>
   <div class="pnum">${M?`<div class="nbox"><small>N°</small><input class="ln big" data-b="metro.num" value="${esc(b.metro.num)}" inputmode="numeric" placeholder="n° du carnet" aria-label="N° du bon Métro"></div><div class="nbox"><small>N° de DOSSIER S.A.V.</small><input class="ln" data-b="metro.dossier" value="${esc(b.metro.dossier)}" aria-label="N° de dossier SAV"></div><div class="cachet"><small>Cachet du réparateur</small><b>${CO.name}</b><br>${CO.addr}</div>`:`<div class="nbox"><b>N° ${nb(b.num)}</b></div>`}</div>
  </div>
  ${M?`<label class="clos${b.metro.clos?' on':''}"><input type="checkbox" data-b="metro.clos" ${b.metro.clos?'checked':''}><span><b>DOSSIER CLÔTURÉ</b><small>À cocher quand plus rien n'est à faire (pas de pièce en attente, pas de retour prévu) : le dossier part alors sur la facture Métro du mois.</small></span></label>`:''}
  <div class="pb">${SIDE('CLIENT')}<div class="pbody two">
   <div>${L_('RAISON SOCIALE :','cli.rs',b.cli.rs)}${L_('Adresse :','cli.adresse',b.cli.adresse)}${L_('Ville :','cli.ville',b.cli.ville)}${L_('Code postal :','cli.cp',b.cli.cp,{im:'numeric'})}</div>
   <div>${L_('NOM de la personne à contacter :','cli.contact',b.cli.contact)}${L_("Jour de l'intervention :",'date',b.date,{type:'date'})}${L_('Entrepôt de rattachement :','cli.entrepot',b.cli.entrepot)}${L_("N° carte d'achat :",'cli.carte',b.cli.carte)}${L_('Téléphone :','cli.tel',b.cli.tel,{type:'tel'})}</div>
  </div></div>
  <div class="pb">${SIDE('MATÉRIEL')}<div class="pbody">
   <div class="two"><div>${L_("Désignation de l'appareil / Type :",'mat.design',b.mat.design)}${L_('Marque ou fournisseur :','mat.marque',b.mat.marque)}</div><div>${L_(M?'Référence Métro :':'Référence :','mat.ref',b.mat.ref)}${L_('N° de série :','mat.serie',b.mat.serie)}</div></div>
   ${L_('Défauts signalés par le client :','mat.defauts',b.mat.defauts,{area:1,w:1})}
   ${L_('Travaux effectués :','mat.travaux',b.mat.travaux,{area:1,rows:3,w:1})}
   ${M?L_('Code panne :','metro.panne',b.metro.panne):''}
  </div></div>
  <div class="pb">${SIDE('FACTURATION')}<div class="pbody">
   <div class="pscroll"><table class="ptab"><thead><tr><th style="width:16%">RÉFÉRENCE</th><th>DÉSIGNATION DES PIÈCES DÉTACHÉES ET PREST.</th><th style="width:10%">QUANTITÉ</th><th style="width:14%">PRIX UNITAIRE</th><th style="width:14%">PRIX TOTAL H.T.</th><th class="x"></th></tr></thead>
   <tbody>${rows}${'<tr class="blank"><td></td><td></td><td></td><td></td><td></td><td class="x"></td></tr>'.repeat(empty)}</tbody></table></div>
   <div class="padd"><button type="button" class="btn-k" data-act="catpick" data-for="lignes">+ Depuis le catalogue</button><button type="button" data-act="addline">+ Ligne libre</button></div>
   <table class="ptab ptot"><tbody>
    <tr><td colspan="2"><b>TOTAL PIÈCES DÉTACHÉES H.T.</b></td><td class="n" data-tv="pieces">${eur(c.pieces)}</td></tr>
    <tr><td><b>FORFAIT DIAGNOSTIC :</b> ${['Z1','Z2','Z3'].map(z=>CB('diag',z,b.diag,z)).join('')} <small class="note">(${['z1','z2','z3'].map(z=>eur(tf(b.kind,z))).join(' / ')})</small></td><td class="st">S/Total :</td><td class="n" data-tv="diag">${eur(c.diag)}</td></tr>
    <tr><td><label class="cbx"><input type="checkbox" data-b="horsZone" ${b.horsZone?'checked':''}><i></i>Hors zone</label> <span class="inl2">+ KM : <input class="ln sm" data-b="km" value="${esc(b.km)}" inputmode="decimal" aria-label="Kilomètres"> × TAUX : ${eur(tf(b.kind,'km'))}</span></td><td class="st">S/Total :</td><td class="n" data-tv="km">${eur(c.km)}</td></tr>
    <tr><td><b>MAIN D'ŒUVRE</b> <span class="inl2">TEMPS : <input class="ln sm" data-b="temps" value="${esc(b.temps)}" inputmode="decimal" placeholder="h" aria-label="Temps en heures"> × TAUX HORAIRE : <input class="ln sm" data-b="taux" value="${esc(b.taux)}" inputmode="decimal" placeholder="${esc(tf(b.kind,'taux'))}" aria-label="Taux horaire"></span></td><td class="st">S/Total :</td><td class="n" data-tv="mo">${eur(c.mo)}</td></tr>
    ${flQ(b)?(F=>`<tr><td><b>RECHARGE DE FLUIDE</b> <span class="inl2" data-fld>${esc(flLab(F))}</span></td><td class="st">S/Total :</td><td class="n" data-tv="fl">${eur(c.fl)}</td></tr>`)(flQ(b)):''}
    <tr><td colspan="2"><b>TOTAL PRESTATIONS H.T.</b></td><td class="n" data-tv="prest">${eur(c.prest)}</td></tr>
   </tbody></table>
   <p class="note" id="catnote" style="margin:6px 0 0"></p>
  </div></div>
  <div class="pscroll"><table class="ptab pay"><thead><tr><th>PAIEMENT</th><th>ACOMPTE REÇU</th><th>TOTAL H.T.</th><th>TOTAL T.V.A.</th><th>TOTAL À PAYER T.T.C.</th></tr></thead>
   <tbody><tr><td>${CB('paiement','Chèque',b.paiement,'Chèque')}<br>${CB('paiement','À régler',b.paiement,'À régler*')}</td><td><input class="cell" data-b="acompte" value="${esc(b.acompte)}" inputmode="decimal" aria-label="Acompte reçu"></td><td class="n" data-tv="ht">${eur(c.ht)}</td><td class="n" data-tv="tva">${eur(c.tva)}</td><td class="n big" data-tv="ttc">${eur(c.ttc)}</td></tr></tbody></table></div>
  <div class="pfoot3">
   <div class="ptimes">${L_("Date d'intervention :",'date',b.date,{type:'date'})}
    <label class="pl"><span>Heure d'arrivée :</span><span class="inl"><input class="ln" type="time" data-b="arrivee" value="${esc(b.arrivee)}"><button type="button" data-now="arrivee">Maintenant</button></span></label>
    <label class="pl"><span>Heure de départ :</span><span class="inl"><input class="ln" type="time" data-b="depart" value="${esc(b.depart)}"><button type="button" data-now="depart">Maintenant</button></span></label></div>
   <div class="pcol"><h4>NOM ET SIGNATURE DU CLIENT</h4><input class="ln" data-b="nomClient" value="${esc(b.nomClient)}" placeholder="Nom du client" aria-label="Nom du client">${SIG('sigClient')}</div>
   <div class="pcol"><h4>NOM ET SIGNATURE DU TECHNICIEN</h4><div class="pnm">${esc(tname(b.tech_id)||'—')}</div>${SIG('sigTech','Signer ici')}</div>
  </div>
  <p class="pft">${M?"Original : CLIENT • 2<sup>e</sup> exemplaire : Technicien • 3<sup>e</sup> exemplaire : à retourner à l'entrepôt concerné • 4<sup>e</sup> exemplaire : (SOUCHE) pour archivage par A.T.R.<br>*délai de règlement : 8 jours date de l'intervention. Règlement à envoyer à votre entrepôt de rattachement.":`Original : CLIENT • 2<sup>e</sup> exemplaire : Technicien<br>*délai de règlement : 8 jours date de l'intervention. Règlement à envoyer à ${CO.name}<br><b><i>${CO.name} - ${CO.addr} - ${CO.tel}</i></b>`}</p>
  </div>`;
}
function paperLrms(b){
  const L=b.liv;const PK=PRODK.map(x=>x[0]);
  const rows=L.produits.map((p,i)=>`<tr><td class="pn2">${p.code?`<span class="cc">${esc(p.code)}</span> ${esc(p.nom)}${isB()&&PRIX[p.code]&&PRIX[p.code].prix_ht!=null?` <b class="note">${eur(num(PRIX[p.code].prix_ht))} HT</b>`:''}`:`<input class="cell" data-b="liv.produits.${i}.nom" value="${esc(p.nom)}" placeholder="Produit ${i+1}" aria-label="Produit ${i+1}">`}</td>${PK.map(k=>`<td class="c">${CB('liv.produits.'+i+'.'+k,'oui',p[k],'')}</td><td class="c">${CB('liv.produits.'+i+'.'+k,'non',p[k],'')}</td>`).join('')}<td class="x"><button type="button" data-dp="${i}" aria-label="Supprimer le produit">✕</button></td></tr>`).join('');
  const empty=Math.max(0,3-L.produits.length);
  return `<div class="pe ser">
  <div class="lhd"><h3>${CO.name}</h3><div>10 rue des Pyrénées – 68350 DIDENHEIM</div><div>✆ 06 34 84 37 12 – <u>exploitation@lucky-installations.fr</u></div><div class="lbar">RAPPORT D'INTERVENTION <small>N° ${nb(b.num)}</small></div></div>
  ${L_('Raison social / Nom du Réceptionnaire :','cli.rs',b.cli.rs,{w:1})}
  <div class="two">${L_('Adresse :','cli.adresse',b.cli.adresse)}${L_('Ville :','cli.ville',b.cli.ville)}${L_('Date de livraison :','date',b.date,{type:'date'})}${L_('Métro de :','liv.metroDe',L.metroDe)}</div>
  <div class="pscroll"><table class="ptab lr"><thead><tr><th rowspan="2" class="pn2">Produits</th>${PRODK.map(([,l])=>`<th colspan="2">${l}</th>`).join('')}<th rowspan="2" class="x"></th></tr><tr>${PK.map(()=>'<th>OUI</th><th>NON</th>').join('')}</tr></thead>
  <tbody>${rows}${('<tr class="blank"><td></td>'+'<td></td>'.repeat(8)+'<td class="x"></td></tr>').repeat(empty)}</tbody></table></div>
  <div class="padd"><button type="button" class="btn-k" data-act="catpick" data-for="prod">+ Depuis le catalogue</button><button type="button" data-act="addprod">+ Produit libre</button></div>
  ${L_('Commentaires signalés par le technicien / livreur :','liv.comTech',L.comTech,{area:1,rows:3,w:1})}
  <div class="pline"><b>Produits uniquement déposés (demande du client) mais contrôlés :</b> ${CB('liv.deposes','oui',L.deposes,'oui')} ${CB('liv.deposes','non',L.deposes,'non, produit(s) installés')}</div>
  ${L_('Fourniture facturée :','liv.fourniture',L.fourniture,{w:1})}
  <div class="pline"><b>Nom et signature du technicien / livreur :</b> ${esc(tname(b.tech_id)||'—')}</div>${SIG('sigTech','Signature du technicien / livreur')}
  <h3 class="pcl">Partie réservée au client</h3>
  <div class="avis">${AVISK.map(([k,l])=>`<div><b>${l} :</b><span>${CB('liv.avis.'+k,'oui',L.avis[k],'oui')}${CB('liv.avis.'+k,'non',L.avis[k],k==='dep'?'non, produit(s) installés':'non')}</span></div>`).join('')}</div>
  ${L_('Commentaires supplémentaires signalés par le client :','liv.comClient',L.comClient,{area:1,rows:2,w:1})}
  <div class="two pbot"><div><b>Nom et signature du client en toute lettre</b><input class="ln" data-b="nomClient" value="${esc(b.nomClient)}" placeholder="Nom du client" aria-label="Nom du client">${SIG('sigClient')}</div><div><b>CACHET DE L'ENTREPRISE</b><div class="cachbox">Photographiez le cachet dans « Photos » ci-dessous</div></div></div>
  <div class="pline"><label class="cbx"><input type="checkbox" data-b="liv.paye" ${L.paye?'checked':''}><i></i><b>Paiement donné au livreur :</b></label> ${CB('liv.payeMode','Espèce',L.payeMode,'Espèce')} ${CB('liv.payeMode','Chèque',L.payeMode,'Chèque')}</div>
  </div>`;
}
// PV de réception Métro ; dans un rapport Bureau d'études (be), il se remplit en dessous, avec ses propres signatures
const pvBE=b=>b.kind==='be'&&!b.be.noPv;
function paperPv(b,inBe){
  const P=b.pv,E=b.be||{};
  const st=inBe?'sigTechPv':'sigTech',sc=inBe?'sigClientPv':'sigClient';
  const dos=inBe?`<div class="pl"><span>N° DOSSIER BE</span><b class="bern">${E.dossier?esc(E.dossier):'<span class="note">à mettre en haut du rapport</span>'}</b></div>`:L_('N° DOSSIER BE','pv.dossierBE',P.dossierBE);
  const ent=inBe?L_('ENTREPOT','pv.entrepot',P.entrepot,{ph:'ex. Métro Mulhouse'}):L_('ENTREPOT','cli.entrepot',b.cli.entrepot);
  const cliD=inBe?L_('Date :','pv.cliDate',P.cliDate||E.dateFin||b.date,{type:'date'}):L_('Date :','date',b.date,{type:'date'});
  const cliN=inBe?L_('Nom :','pv.nomClient',P.nomClient||b.nomClient):L_('Nom :','nomClient',b.nomClient);
  return `<div class="pe${inBe?' pvbe':''}">
  <div class="mhd"><div class="mlogo">METRO</div><div><b>Cash &amp; Carry</b><br><small>FRANCE · Service Après-vente</small></div></div>
  <div class="gbar">Contrôle du Raccordement et de la Mise en Service des appareils CHR</div>
  <p>Après avoir procédé sur place aux examens et vérifications nécessaires, le SAV METRO représenté par le Manager Technique Régional, déclare, la conformité du raccordement et l'opérationnalité des appareils CHR, du dossier suivant :</p>
  <div class="pvbox two">${L_('N° CARTE CLIENT','cli.carte',b.cli.carte)}${L_('NOM CLIENT','cli.rs',b.cli.rs)}${dos}${L_('ENSEIGNE','pv.enseigne',P.enseigne)}${ent}</div>
  <p>Après avoir été formé sur le fonctionnement et l'entretien des appareils par le représentant du SAV, le client déclare la réception définitive des appareils. Cette réception déclenche le début de la période de garantie.</p>
  <div class="two pvsig">
   <div><b>Le représentant du SAV METRO :</b><div class="pvb">${L_('Date :','pv.repDate',P.repDate||b.date,{type:'date'})}${L_('Nom :','pv.repNom',P.repNom||tname(b.tech_id))}${L_('Fonction :','pv.repFonction',P.repFonction)}<span class="slab">Signature :</span>${SIG(st,'Signature du représentant')}</div></div>
   <div><b>Le client :</b><div class="pvb">${cliD}${cliN}<span class="slab">Signature Bon pour accord :</span>${SIG(sc)}<span class="slab">Cachet Commercial :</span><div class="cachbox">Photographiez le cachet dans « Photos » ci-dessous</div></div></div>
  </div></div>`;
}
/* ========= Rapport d'intervention · Bureau d'études ========= */
const beStep=(n,t,inner,id='')=>`<div class="bestep"${id?` id="${id}"`:''}><i>${n}</i><div><h4>${t}</h4>${inner}</div></div>`;
function paperBe(b){
  const E=b.be,Q=E.equip;
  const eq=Q.map((p,i)=>`<div class="beeq">${p.code?`<span class="been"><span class="cc">${esc(p.code)}</span> ${esc(p.nom)}${isB()&&PRIX[p.code]&&PRIX[p.code].prix_ht!=null?` <b class="note">${eur(num(PRIX[p.code].prix_ht))} HT</b>`:''}</span>`:`<input class="ln" data-b="be.equip.${i}.nom" value="${esc(p.nom)}" placeholder="Équipement ${i+1} (ex. four mixte 10 niveaux)" aria-label="Équipement ${i+1}">`}${CB('be.equip.'+i+'.pose','oui',p.pose,'Livré et posé')}<button type="button" class="bedel" data-dbe="${i}" aria-label="Supprimer l'équipement">✕</button></div>`).join('');
  const named=Q.map((p,i)=>[p,i]).filter(([p])=>String(p.nom||'').trim());
  return `<div class="pe pbe">
  <div class="behd"><div><small>${CO.name}</small><h3>Rapport d'intervention · Bureau d'études</h3><span>10 rue des Pyrénées – 68350 DIDENHEIM · 06 34 84 37 12</span></div>
   <div class="bedos"><small>N° DE DOSSIER BE</small><input class="ln" data-b="be.dossier" value="${esc(E.dossier)}" placeholder="BE-…" aria-label="N° de dossier BE"></div></div>
  <div class="three">${L_('Raison sociale :','cli.rs',b.cli.rs)}${L_('Adresse :','cli.adresse',b.cli.adresse)}${L_('Ville :','cli.ville',b.cli.ville)}${L_('Contact sur place :','cli.contact',b.cli.contact)}${L_('Téléphone :','cli.tel',b.cli.tel,{im:'tel'})}${L_("Entrepôt / donneur d'ordre :",'cli.entrepot',b.cli.entrepot,{ph:"Bureau d'études"})}${L_("Date d'intervention :",'date',b.date,{type:'date'})}${L_('Jusqu\'au (si plusieurs jours) :','be.dateFin',E.dateFin,{type:'date'})}<div class="pl"><span>Rapport n° :</span><b class="bern">${nb(b.num)}</b></div></div>
  ${beStep(1,'Livraison et pose des équipements',`<div class="beeqs">${eq||'<p class="note" style="margin:0">Ajoutez les équipements installés.</p>'}</div><div class="padd"><button type="button" class="btn-k" data-act="catpick" data-for="beq">+ Depuis le catalogue</button><button type="button" data-act="addbeq">+ Équipement libre</button></div>`,'beq')}
  ${beStep(2,'Raccordements',`<div class="becks">${BERAC.map(([k,l])=>CB('be.racc.'+k,'oui',E.racc[k],l)).join('')}</div>${L_('Non concerné / remarque :','be.raccNote',E.raccNote,{w:1,ph:'ex. gaz : cuisson électrique'})}`)}
  ${beStep(3,'Essais et mise en service',named.length?`<div class="becks c2">${named.map(([p,i])=>CB('be.equip.'+i+'.ess','oui',p.ess,esc(p.nom))).join('')}</div>`:'<p class="note" style="margin:0">Les équipements de l\'étape 1 apparaissent ici : cochez ceux mis en service.</p>')}
  ${beStep(4,'Contrôles avant départ',`<div class="becks c2">${BECTL.map(([k,l])=>CB('be.ctrl.'+k,'oui',E.ctrl[k],l)).join('')}</div>`)}
  ${beStep(5,'Réserves et travaux restants',L_('','be.reserves',E.reserves,{area:1,rows:2,w:1}))}
  <div class="two becom">${L_('Commentaire du technicien','be.comTech',E.comTech,{area:1,rows:3,w:1})}${L_('Commentaire du client (facultatif)','be.comCli',E.comCli,{area:1,rows:3,w:1})}</div>
  <div class="berec"><b>Réception du client :</b> ${BEREC.map(([k,l])=>CB('be.recep.'+k,'oui',E.recep[k],l)).join('')}</div>
  <div class="three pbot" id="besig"><div><b>Nom et signature du technicien</b><div class="note">${esc(tname(b.tech_id)||'—')}</div>${SIG('sigTech','Signature du technicien')}</div><div><b>Nom et signature du client, en toutes lettres</b><input class="ln" data-b="nomClient" value="${esc(b.nomClient)}" placeholder="Nom du client" aria-label="Nom du client">${SIG('sigClient')}</div><div><b>Cachet de l'entreprise</b><div class="cachbox">Photographiez le cachet dans « Photos » ci-dessous</div></div></div>
  </div>
  <div class="bepvt" id="bepv"><label class="flr"><input type="checkbox" data-bepv ${b.be.noPv?'':'checked'}> <b>PV de réception Métro à remplir aussi</b></label><span class="note">${b.be.noPv?'Pas de PV pour ce chantier (pas pour Métro).':'Chantier pour Métro : le PV se remplit juste en dessous et part avec le rapport.'}</span></div>
  ${pvBE(b)?paperPv(b,true):''}`;
}
const PVDEM=['Installation neuve','Remplacement','Dépannage','Entretien'];
const PVARR=[['elec','Électricité'],['eau','Eau froide / chaude'],['evac','Évacuation'],['gaz','Gaz'],['extr','Extraction / hotte'],['froid','Froid / groupe']];
const PVACC=[['livr','Accès livraison (porte, étage)'],['place','Place pour le matériel'],['hor',"Horaires d'intervention"]];
const PVCONF=[['pass','Passage des appareils (portes, couloirs)'],['taille','Taille des appareils / place au sol'],['haut','Hauteur sous plafond (hotte)'],['elec','Électricité aux normes'],['san','Sanitaire / écoulement aux normes']];
const PVOK=[['ok','OK','g'],['prevoir','À prévoir','y'],['nc','—','n']],PVCF=[['conf','Conforme','g'],['nonconf','Non conforme','r'],['nc','—','n']];
const tri=(path,val,opts,lab)=>`<span class="tri" role="radiogroup" aria-label="${esc(lab)}">${opts.map(([v,l,c])=>`<label class="t${c}"><input type="radio" name="${path}" data-b="${path}" value="${v}" ${val===v?'checked':''}><span>${l}</span></label>`).join('')}</span>`;
const prevCount=P=>({prevoir:PVARR.filter(([k])=>P.arr[k]==='prevoir').length+PVACC.filter(([k])=>P.acc[k]==='prevoir').length,nonconf:PVCONF.filter(([k])=>P.conf[k]==='nonconf').length});
function paperPrev(b){
  const P=b.prev,n=prevCount(P);
  const row=(l,path,val,opts)=>`<div class="pvrow"><span>${l}</span>${tri(path,val,opts,l)}</div>`;
  return `<div class="pe pbe pprev">
  <div class="behd"><div><small>${CO.name}</small><h3>Rapport de prévisite</h3><span>10 rue des Pyrénées – 68350 DIDENHEIM · 06 34 84 37 12</span></div>
   <div class="bedos"><small>RAPPORT N°</small><b class="bern">${nb(b.num)}</b></div></div>
  <div class="three">${L_('Client :','cli.rs',b.cli.rs)}${L_('Adresse :','cli.adresse',b.cli.adresse)}${L_('Ville :','cli.ville',b.cli.ville)}${L_('Contact sur place :','cli.contact',b.cli.contact)}${L_('Téléphone :','cli.tel',b.cli.tel,{im:'tel'})}${L_('Date de la visite :','date',b.date,{type:'date'})}</div>
  ${beStep(1,'Demande du client',`<div class="pvdem" role="radiogroup" aria-label="Demande du client">${PVDEM.map(d=>`<label><input type="radio" name="prev.dem" data-b="prev.dem" value="${esc(d)}" ${P.dem===d?'checked':''}><span>${d}</span></label>`).join('')}</div>${L_('Équipements souhaités :','prev.equip',P.equip,{area:1,rows:2,w:1})}`)}
  ${beStep(2,'Arrivées et raccordements',`<div class="pvrows">${PVARR.map(([k,l])=>row(l,'prev.arr.'+k,P.arr[k],PVOK)).join('')}</div>`)}
  ${beStep(3,'Accès et chantier',`<div class="pvrows">${PVACC.map(([k,l])=>row(l,'prev.acc.'+k,P.acc[k],PVOK)).join('')}</div>${L_('Remarque :','prev.accNote',P.accNote,{w:1,ph:'ex. livraison par la cour, monte-charge'})}`)}
  ${beStep(4,'Conformité du chantier',`<p class="note" style="margin:0 0 6px">Ce qui peut bloquer l'installation le jour J.</p><div class="pvrows">${PVCONF.map(([k,l])=>`${row(l,'prev.conf.'+k,P.conf[k],PVCF)}${P.conf[k]==='nonconf'?`<div class="pvwhy">${L_('Pourquoi :','prev.why.'+k,P.why[k],{w:1,ph:'ex. porte de 70 cm, four de 85 cm'})}</div>`:''}`).join('')}</div>${n.nonconf?`<div class="pvband r">⚠️ <b>${n.nonconf} point${n.nonconf>1?'s':''} non conforme${n.nonconf>1?'s':''}</b> : à signaler au client avant le devis.</div>`:''}`,'pvconf')}
  ${beStep(5,'Photos et mesures',`${L_('Dimensions de la pièce :','prev.dims',P.dims,{w:1,ph:'ex. 4,20 × 3,10 m · hauteur 2,60 m'})}<p class="note" style="margin:4px 0 0">Ajoutez les photos (arrivées, accès, emplacement) dans « Photos » ci-dessous.</p>`)}
  ${n.prevoir?`<div class="pvband y">📝 <b>${n.prevoir} point${n.prevoir>1?'s':''} « À prévoir »</b> : à reprendre dans le devis.</div>`:''}
  <div class="becom">${L_('Commentaire du technicien','prev.comTech',P.comTech,{area:1,rows:3,w:1})}</div>
  <div class="two pbot" id="besig"><div><b>Signature du technicien</b><div class="note">${esc(tname(b.tech_id)||'—')}</div>${SIG('sigTech','Signature du technicien')}</div><div><b>Signature du client (facultatif)</b><input class="ln" data-b="nomClient" value="${esc(b.nomClient)}" placeholder="Nom du client" aria-label="Nom du client">${SIG('sigClient')}</div></div>
  </div>`;
}
function previewPrev(b){const v=x=>`<span class="pv">${esc(x)}</span>`;const P=b.prev;
  const st=(n,t,inner)=>`<div class="bepvs"><i>${n}</i><div><b>${t}</b>${inner}</div></div>`;
  const L=(o,x)=>(o.find(y=>y[0]===x)||[,'—'])[1];
  const rows=(list,obj,opts)=>`<div class="pvprow">${list.map(([k,l])=>`<div><span>${esc(l)}</span><b class="${obj[k]==='prevoir'?'y':obj[k]==='nonconf'?'r':''}">${esc(L(opts,obj[k]))}</b></div>${obj===P.conf&&obj[k]==='nonconf'&&P.why[k]?`<div class="note">Pourquoi : ${esc(P.why[k])}</div>`:''}`).join('')}</div>`;
  open(`<div class="row" style="justify-content:space-between;margin-bottom:10px"><h2 style="margin:0">Aperçu : ${KLONG.previsite}</h2><button type="button" data-act="close">Fermer</button></div>
  <div class="paper bepv"><div class="bepvh"><div><small>${CO.name}</small><b>Rapport de prévisite</b><span>10 rue des Pyrénées – 68350 DIDENHEIM · 06 34 84 37 12</span></div><div class="bepvd"><small>RAPPORT N°</small><b>${nb(b.num)}</b></div></div>
   <div class="bepvg"><div><small>Client</small>${v(b.cli.rs)}</div><div><small>Adresse</small>${v([b.cli.adresse,[b.cli.cp,b.cli.ville].filter(Boolean).join(' ')].filter(Boolean).join(', '))}</div><div><small>Contact sur place</small>${v([b.cli.contact,b.cli.tel].filter(Boolean).join(' · '))}</div><div><small>Date de la visite</small>${v(fd(b.date))}</div></div>
   ${st(1,'Demande du client',`<div>${v(P.dem||'—')}</div>${P.equip?`<div class="bepvl">${v(P.equip)}</div>`:''}`)}
   ${st(2,'Arrivées et raccordements',rows(PVARR,P.arr,PVOK))}
   ${st(3,'Accès et chantier',rows(PVACC,P.acc,PVOK)+(P.accNote?`<div class="note">${esc(P.accNote)}</div>`:''))}
   ${st(4,'Conformité du chantier',rows(PVCONF,P.conf,PVCF))}
   ${st(5,'Photos et mesures',`<div>Dimensions de la pièce : ${v(P.dims||'—')}</div>`)}
   <div class="bepv2"><div><b>Commentaire du technicien</b><div>${v(P.comTech)}</div></div></div>
   <div class="bepv3"><div>Signature du technicien<br>${v(tname(b.tech_id))}${b.sigTech?`<img src="${b.sigTech}" alt="Signature du technicien">`:''}</div><div>Signature du client (facultatif)<br>${v(b.nomClient)}${b.sigClient?`<img src="${b.sigClient}" alt="Signature du client">`:''}</div></div>
   ${pvScans(b)}</div>`,true);
}
function previewBe(b){const v=x=>`<span class="pv">${esc(x)}</span>`;const E=b.be;const bx=(on,l)=>`<span class="bebx">${on?'☒':'☐'} ${esc(l)}</span>`;
  const st=(n,t,inner)=>`<div class="bepvs"><i>${n}</i><div><b>${t}</b>${inner}</div></div>`;
  const Q=E.equip.filter(p=>String(p.nom||'').trim());
  const dates=fd(b.date)+(E.dateFin&&E.dateFin!==b.date?' au '+fd(E.dateFin):'');
  open(`<div class="row" style="justify-content:space-between;margin-bottom:10px"><h2 style="margin:0">Aperçu : ${KLONG.be}</h2><button type="button" data-act="close">Fermer</button></div>
  <div class="paper bepv"><div class="bepvh"><div><small>${CO.name}</small><b>Rapport d'intervention · Bureau d'études</b><span>10 rue des Pyrénées – 68350 DIDENHEIM · 06 34 84 37 12</span></div><div class="bepvd"><small>N° DE DOSSIER BE</small><b>${esc(E.dossier||' ')}</b></div></div>
   <div class="bepvg"><div><small>Raison sociale</small>${v(b.cli.rs)}</div><div><small>Adresse</small>${v([b.cli.adresse,[b.cli.cp,b.cli.ville].filter(Boolean).join(' ')].filter(Boolean).join(', '))}</div><div><small>Contact sur place</small>${v([b.cli.contact,b.cli.tel].filter(Boolean).join(' · '))}</div><div><small>Rapport n°</small>${v(nb(b.num))}</div><div><small>Entrepôt / donneur d'ordre</small>${v(b.cli.entrepot||"Bureau d'études")}</div><div><small>Date(s) d'intervention</small>${v(dates)}</div></div>
   ${st(1,'Livraison et pose des équipements',`<div class="bepvc c2">${Q.map(p=>bx(p.pose==='oui',p.nom)).join('')||'&nbsp;'}</div>`)}
   ${st(2,'Raccordements',`<div class="bepvc">${BERAC.map(([k,l])=>bx(E.racc[k]==='oui',l)).join('')}</div>${E.raccNote?`<div class="note">${esc(E.raccNote)}</div>`:''}`)}
   ${st(3,'Essais et mise en service',`<div class="bepvc c2">${Q.map(p=>bx(p.ess==='oui',p.nom)).join('')||'&nbsp;'}</div>`)}
   ${st(4,'Contrôles avant départ',`<div class="bepvc c2">${BECTL.map(([k,l])=>bx(E.ctrl[k]==='oui',l)).join('')}</div>`)}
   ${st(5,'Réserves et travaux restants',`<div class="bepvl">${v(E.reserves)||'&nbsp;'}</div>`)}
   <div class="bepv2"><div><b>Commentaire du technicien</b><div>${v(E.comTech)}</div></div><div><b>Commentaire du client</b><div>${E.comCli?v(E.comCli):'<span class="note">(facultatif)</span>'}</div></div></div>
   <div class="bepvr"><b>Réception du client :</b> ${BEREC.map(([k,l])=>bx(E.recep[k]==='oui',l)).join('')}</div>
   <div class="bepv3"><div>Nom et signature du technicien<br>${v(tname(b.tech_id))}${b.sigTech?`<img src="${b.sigTech}" alt="Signature du technicien">`:''}</div><div>Nom et signature du client, en toutes lettres<br>${v(b.nomClient)}${b.sigClient?`<img src="${b.sigClient}" alt="Signature du client">`:''}</div><div>Cachet de l'entreprise</div></div>
   ${pvScans(b)}</div>${pvBE(b)?pvHtml(b,true):''}`,true);
}
const yn=(path,val,labels=['Oui','Non'])=>`<span class="yn" role="radiogroup">${['oui','non'].map((v,i)=>`<label><input type="radio" name="${path}" data-b="${path}" value="${v}" ${val===v?'checked':''}>${labels[i]}</label>`).join('')}</span>`;
function techBox(b){const T=techs();return isB()?`<label class="f">Technicien<select data-act-change="tech"><option value="">—</option>${T.map(t=>`<option value="${t.id}" ${t.id===b.tech_id?'selected':''}>${esc(t.name)}</option>`).join('')}</select></label>`:''}
/* ========= Recharge de gaz : fiche CERFA obligatoire (sauf R290 et R600a) ========= */
// une ligne ou les travaux parlent d'une charge / recharge / forfait de fluide frigorigène
const GZ_ACT=/\b(re)?charges?\b|forfait|appoint|complement/i, GZ_FL=/fluide|frigorig|\bgaz\b|\bR\s?-?\d{3}/i, GZ_TYPE=/\bR\s?-?(\d{3,4})\s?([A-Z])?\b/gi;
const FLUIDES=['R600a','R290','R134a','R404A','R407C','R410A','R448A','R449A','R452A','R32','R513A','Autre'];
const FL_OK=g=>/^R(290|600A?)$/i.test(String(g||'').replace(/[\s-]/g,''));
const flName=f=>f.gaz==='Autre'?(String(f.autre||'').trim()||'autre fluide'):f.gaz;
function gasInfo(b){
  if(!b||!['metro','lucky'].includes(b.kind))return null;
  const F=b.fluide||{};
  if(F.recharge){const g=flName(F);return F.gaz&&FL_OK(g)?null:{types:F.gaz?[g]:[],box:1}}
  const d=gasDetect(b);return d?{...d,detect:1}:null;
}
function gasDetect(b){
  const txt=[...(b.lignes||[]).map(l=>[l.ref,l.des,(CAT.find(c=>c.code===l.code)||{}).designation].filter(Boolean).join(' ')),...String(b.mat?.travaux||'').split(/[\n.;]/)];
  const hits=txt.filter(t=>GZ_ACT.test(fold(t))&&GZ_FL.test(t)&&!GZ_NOT.test(t)&&!/\b(pas|sans|aucune?|ni)\b.{0,20}(re)?charge/i.test(fold(t)));
  if(!hits.length)return null;
  const types=[...new Set(hits.flatMap(t=>[...t.matchAll(GZ_TYPE)].map(m=>'R'+m[1]+(m[2]||'').toUpperCase())))];
  const ok=types.length&&types.every(t=>/^R(290|600A?)$/.test(t));
  return ok?null:{types};
}
const cerfas=b=>PH.filter(p=>p.bon_id===b.id&&p.kind==='cerfa');
const cerfaMiss=b=>!!gasInfo(b)&&!cerfas(b).length&&!CFX.has(b.id);
// technicien : tant qu'un de ses bons attend son CERFA, il ne peut pas passer à un autre client
const cerfaLock=keep=>!ME||isB()?null:BN.find(b=>b.tech_id===ME.id&&b.id!==keep&&cerfaMiss(b))||null;
function cerfaStop(keep){const b=cerfaLock(keep);if(!b)return false;const g=gasInfo(b);
  open(`<h2>⛔ CERFA à remplir d'abord</h2><p>Le rapport${b.num?' N° '+nb(b.num):''} chez <b>${esc(b.cli.rs||'le client')}</b>${b.date?' du '+fd(b.date):''} a une <b>recharge de gaz</b>${g&&g.types.length?' ('+esc(g.types.join(', '))+')':''}, mais la fiche <b>CERFA</b> n'est pas scannée.</p><p><b>Tant que le CERFA n'est pas scanné, tu ne peux pas passer à un autre client.</b></p><div class="row" style="justify-content:flex-end"><button type="button" data-act="close">Fermer</button><button type="button" class="btn-k" data-cerfago="${b.id}">📷 Scanner le CERFA maintenant</button></div>`);return true}
function cerfaBox(b,lk){
  if(!['metro','lucky'].includes(b.kind))return '';
  const F=b.fluide||{},g=gasInfo(b),cs=cerfas(b),dis=lk?'disabled':'';
  const t=g&&g.types.length?g.types.join(', '):'';
  const need=!!g&&(F.recharge?!!F.gaz:true);
  let st='';
  if(F.recharge&&!F.gaz)st='<p class="cerfako">Choisissez le fluide rechargé.</p>';
  else if(F.recharge&&!g)st=`<p class="mailok" style="margin:8px 0 0">✓ ${esc(flName(F))} : pas besoin de CERFA.</p>`;
  else if(g&&g.detect&&!cs.length)st=`<p class="cerfako">⚠️ Une <b>recharge de gaz${t?' '+esc(t):''}</b> est écrite dans le rapport : cochez « Recharge de fluide » et choisissez le fluide.${t?'':' Si c\'est du R290 ou du R600a, pas besoin de CERFA.'}</p>`;
  else if(need&&!cs.length)st=`<p class="cerfako">⚠️ <b>Recharge ${esc(t)}</b> : la fiche d'intervention <b>CERFA</b> (fluides frigorigènes) est <b>obligatoire</b>. Scannez-la une fois remplie : le rapport ne peut pas partir sans.</p>`;
  if(cs.length)st+=`<p style="margin:8px 0 0">✓ <b>Fiche CERFA jointe</b> : ${cs.length} page${cs.length>1?'s':''}.</p>`;
  const ko=need&&!cs.length;
  return `<div class="sheetf cerfa ${ko?'ko':cs.length||F.recharge?'ok':''}" id="cerfabox"><div class="side">FLUIDE</div><div class="sec">
   <label class="flr"><input type="checkbox" data-flr ${F.recharge?'checked':''} ${dis}> <b>Recharge de fluide frigorigène</b></label>
   ${F.recharge?`<div class="flg" role="group" aria-label="Fluide rechargé">${FLUIDES.map(x=>`<button type="button" data-flg="${x}" aria-pressed="${F.gaz===x}" class="${FL_OK(x)?'flok':''}" ${dis}>${x}</button>`).join('')}</div>
    <div class="row" style="margin-top:8px;gap:8px">${F.gaz==='Autre'?`<input data-b="fluide.autre" value="${esc(F.autre||'')}" placeholder="Nom du fluide (ex. R422D)" style="max-width:220px" ${dis}>`:''}<label class="flkg">Quantité <input data-b="fluide.kg" value="${esc(F.kg||'')}" inputmode="decimal" placeholder="0,0" style="width:80px" ${dis}> kg</label></div>`:''}
   ${st}
   ${cs.length?`<div class="photos">${cs.map(p=>`<figure><img src="${esc(purl('photos',p.path))}" alt="Page du CERFA" data-zoom="${esc(p.path)}" loading="lazy">${isB()?`<button type="button" data-dph="${p.id}" aria-label="Supprimer la page">✕</button>`:''}</figure>`).join('')}</div>`:''}
   ${(!lk&&(need||cs.length))||(lk&&cerfaMiss(b))?`<div class="row" style="margin-top:8px"><button type="button" class="${cs.length?'':'btn-k'}" data-act="scancerfa">📷 ${cs.length?'Ajouter une page au CERFA':'Scanner le CERFA'}</button></div>`:''}</div></div>`;
}
const B6CUT='<!--b6cut-->';
// bureau : haut du rapport dans la nouvelle DA (le papier en dessous ne change pas)
function b6BonTop(b,lk,scans){
  const stc={brouillon:'b6-warn',envoye:'b6-env',traite:'b6-ok',prevue:'b6-gray'}[b.status]||'b6-gray';
  const recv=b.sent_at?'reçu le '+dtF.format(new Date(b.sent_at)):'';
  const T=techs(),cc=client(b.client_id),nph=b6photos(b);
  const act=b.status==='envoye'?`<button type="button" class="b6btn lime" data-act="traite">${ic('ok')}Marquer traité</button>`:b.status==='traite'?`<button type="button" class="b6btn" data-act="reopen">Rouvrir</button>`:`<button type="button" class="b6btn lime" data-act="send">${ic('send')}Envoyer au bureau</button>`;
  const right=`<span class="sv" id="sv"></span><button type="button" class="b6btn" data-act="preview">${ic('eye')}Aperçu</button>${PFK.includes(b.kind)&&b.status!=='brouillon'?`<button type="button" class="b6btn" data-pf="${b.id}">${ic('euro')}Préfacture</button>`:''}${act}`;
  const hrs=[b.arrivee,b.depart].filter(Boolean).join(' → ');
  const kp=(l,v,x='')=>`<div class="b6card b6k${x}"><span>${l}</span><b>${v}</b></div>`;
  const scanTxt=b.kind==='pv'?'PV':b.kind==='lrms'||b.kind==='be'||b.kind==='previsite'?'rapport':'bon';
  return `<div class="b6 b6bon">${b6head(`<button type="button" class="b6back" data-go="bons">← Rapports</button> · ${esc(kname(b.kind))}${recv?' · '+recv:''}`,`Rapport N° ${nb(b.num)} <span class="b6pill ${stc}">${STATUS[b.status]}</span>`,right)}
  ${lk?`<div class="b6card b6pad b6lock">${ic('alert')}Ce bon a été traité : il ne peut plus être modifié. « Rouvrir » pour le corriger.</div>`:''}
  ${b.status!=='brouillon'?`<div class="b6card b6mail"><span class="b6mi${b.mailed_at?' ok':''}">${ic('mail')}</span><span class="b6mt">${b.mailed_at?`Envoyé par mail le ${dtF.format(new Date(b.mailed_at))}`:'Pas encore envoyé par mail'}</span><button type="button" class="b6btn" data-act="mail">${b.mailed_at?'Renvoyer le mail':'Envoyer par mail'}</button></div>`:''}
  <div class="b6ks">${kp('Technicien',b.tech_id?`${b6av(b.tech_id,'s')}${esc(tname(b.tech_id))}`:'<span class="b6pill b6-warn">À choisir</span>')}${kp('Intervention',`${b.date?fd(b.date):'—'}${hrs?' · '+esc(hrs):''}`)}${kp('Photos · signature',`${nph} photo${nph>1?'s':''} · ${b.sigClient?'signé':'non signé'}`)}${isFact(b)?kp('Total TTC',money(b),' b6kn'):kp('Type',esc(kname(b.kind)))}</div>
  <section class="b6card b6pad b6bt"><div class="b6r b6sb"><h3 class="b6h">Type de rapport</h3><small class="b6mut">Changer le type garde ce qui est déjà rempli</small></div>
   <div class="b6chips" role="tablist" aria-label="Type de rapport">${KINDS.map(([k,l])=>`<button type="button" role="tab" class="b6chip${b.kind===k?' on':''}" data-kind="${k}" aria-selected="${b.kind===k}" ${lk?'disabled':''}>${l}</button>`).join('')}</div>
   ${scans.length?'':lk?'':`<div class="b6scan"><span>${ic('camera')}${KLONG[b.kind]} déjà rempli sur papier ? Scannez-le, il remplace ce rapport.</span><button type="button" class="b6btn" data-act="scan">${ic('camera')}Scanner le ${scanTxt} papier</button></div>`}</section>
  ${lk?'':`<section class="b6card b6pad b6cli2"><div class="b6cc"><h3 class="b6h">Client</h3><div class="csearch"><label class="f" for="cq">Client déjà venu ? Nom, ville ou téléphone</label><input type="search" id="cq" autocomplete="off" placeholder="Rechercher une fiche client…" aria-controls="cres"><div id="cres" class="cres" role="listbox"></div></div>
   ${cc?`<div class="b6lk"><span class="b6avc">${esc(fold((cc.rs||'?')[0]).toUpperCase())}</span><span class="b6lkt"><b>${esc(cc.rs)}</b><small>${esc([cc.adresse,[cc.cp,cc.ville].filter(Boolean).join(' '),cc.entrepot?'Métro '+String(cc.entrepot).replace(/^m[ée]tro\s*/i,''):''].filter(Boolean).join(' · '))}</small></span><span class="b6pill b6-ok">Fiche liée</span><button type="button" class="b6btn" data-cli="${cc.id}">Ouvrir</button></div>`:'<p class="b6mut" style="margin:0">Pas encore de fiche liée : cherchez-la, ou remplissez le bon, la fiche se crée à l\'envoi.</p>'}</div>
   <div class="b6cc"><h3 class="b6h">Technicien</h3><div class="b6chips">${T.map(t=>`<button type="button" class="b6chip${t.id===b.tech_id?' on':''}" data-btech="${t.id}" aria-pressed="${t.id===b.tech_id}">${b6av(t.id,'s')}${esc(t.name)}</button>`).join('')}</div><small class="b6mut">Le rapport reste rangé chez le technicien choisi.</small></div></section>`}
  <div class="b6sepl"><span>Le bon d'intervention</span></div></div>`;
}
function vBon(){
  const b=bon(cur);if(!b)return '<p>Bon introuvable.</p>';
  const T=techs();const lk=locked(b);
  const photos=PH.filter(p=>p.bon_id===b.id&&p.kind!=='scan'&&p.kind!=='cerfa');
  const scans=PH.filter(p=>p.bon_id===b.id&&p.kind==='scan');
  const H=`<div class="bonbar"><div class="row"><button type="button" data-go="${isB()?'bons':'prog'}">← Retour</button><span class="bonno">N° ${nb(b.num)}</span><span class="tag ${b.status}">${STATUS[b.status]}</span><span class="sv" id="sv"></span></div>
  <div class="row"><button type="button" data-act="preview">Aperçu</button>${isB()&&PFK.includes(b.kind)&&b.status!=='brouillon'?`<button type="button" data-pf="${b.id}">€ Préfacture</button>`:''}${isB()?(b.status==='envoye'?'<button type="button" class="btn-y" data-act="traite">Marquer traité</button>':b.status==='traite'?'<button type="button" data-act="reopen">Rouvrir</button>':'<button type="button" class="btn-y" data-act="send">Envoyer au bureau</button>'):(lk?'':'<button type="button" class="btn-y" data-act="send">'+(b.status==='envoye'?'Renvoyer au bureau':'Envoyer au bureau')+'</button>')}</div></div>
  ${lk?'<p class="note" style="color:var(--red)">Ce bon a été traité par le bureau : il ne peut plus être modifié.</p>':''}
  ${b.status!=='brouillon'?`<div class="mailline">${b.mailed_at?`<span>✉ Envoyé par mail le ${dtF.format(new Date(b.mailed_at))}</span>`:'<span>✉ Pas encore envoyé par mail</span>'}<button type="button" data-act="mail">${b.mailed_at?'Renvoyer le mail':'Envoyer par mail'}</button></div>`:''}
  <div class="ttabs ktabs" role="tablist" aria-label="Type de rapport">${KINDS.map(([k,l])=>`<button type="button" role="tab" data-kind="${k}" aria-selected="${b.kind===k}" ${lk?'disabled':''}>${l}</button>`).join('')}</div>
  ${B6CUT}${scans.length?`<div class="sheetf"><div class="side">PAPIER</div><div class="sec"><p style="margin:0 0 8px">Bon rempli sur papier : <b>${scans.length} page${scans.length>1?'s':''} scannée${scans.length>1?'s':''}</b>. Le formulaire ci-dessous est facultatif, sauf le client.</p><div class="photos">${scans.map(p=>`<figure><img src="${esc(purl('photos',p.path))}" alt="Page scannée" data-zoom="${esc(p.path)}">${isB()?`<button type="button" data-dph="${p.id}" aria-label="Supprimer la page">✕</button>`:''}</figure>`).join('')}${lk?'':'<button type="button" class="addph" data-act="scan">+ Ajouter une page</button>'}</div></div></div>`
  :(lk||isB()?'':`<div class="scanask"><span>${KLONG[b.kind]} déjà rempli sur papier ?</span><button type="button" data-act="scan">Scanner le ${b.kind==='pv'?'PV':b.kind==='lrms'||b.kind==='be'||b.kind==='previsite'?'rapport':'bon'} papier</button></div>`)}
  <fieldset class="pen" ${lk?'disabled':''} style="border:0;padding:0;margin:0;min-width:0">
  ${lk||isB()?'':paperTools(b)}
  ${b.kind==='lrms'?paperLrms(b):b.kind==='pv'?paperPv(b):b.kind==='be'?paperBe(b):b.kind==='previsite'?paperPrev(b):paperFact(b)}
  </fieldset>${cerfaBox(b,lk)}<fieldset class="pen" ${lk?'disabled':''} style="border:0;padding:0;margin:0;min-width:0">
  ${rxPhotos(b,photos)}
  ${ccBox(b)}
  </fieldset>
  ${rxDep(BT,lk)}
  <div class="row" style="justify-content:space-between;margin-top:10px">${isB()?'<button type="button" class="btn-r" data-act="delbon">Supprimer ce bon</button>':'<span></span>'}${lk||isB()?'':'<button type="button" class="btn-y" data-act="send">Envoyer au bureau</button>'}</div>`;
  return isB()?b6BonTop(b,lk,scans)+H.slice(H.indexOf(B6CUT)+B6CUT.length):tBon(b,H,lk);
}
const flLab=F=>F.des.replace(/^Recharge de fluide /,'')+(F.unit==='kg'&&F.q>1?' : '+String(F.q).replace('.',',')+' kg × '+eur(F.pu):'');
function updTot(){
  const b=bon(cur);if(!b||!isFact(b))return;const c=calc(b);
  const fe=document.querySelector('[data-fld]'),FQ=flQ(b);if(fe&&FQ)fe.textContent=flLab(FQ);
  document.querySelectorAll('[data-tv]').forEach(e=>{e.textContent=eur(c[e.dataset.tv]||0)});
  b.lignes.forEach((l,i)=>{const t=document.querySelector(`[data-lt="${i}"]`);if(t)t.textContent=l.code&&!isB()?'—':eur(num(l.q)*lpu(l))});
  const n=$('catnote');if(n)n.textContent=!isB()&&b.lignes.some(l=>l.code)?'Les articles du catalogue sont chiffrés par le bureau : ils ne sont pas comptés dans les totaux.':'';
}
function setPath(o,p,v){const k=p.split('.');let x=o;while(k.length>1)x=x[k.shift()];x[k[0]]=v}
function touchBon(){const b=bon(cur);later('bon',()=>saveBon(b));if(V==='bon'&&!isB())tProg()}
function initSigs(){
  const b=bon(cur);const lk=locked(b);
  document.querySelectorAll('canvas[data-sig]').forEach(cv=>{
    const key=cv.dataset.sig,r=window.devicePixelRatio||1;
    cv.width=cv.clientWidth*r;cv.height=cv.clientHeight*r;const ctx=cv.getContext('2d');ctx.lineWidth=2.4*r;ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle='#1c3faa';
    if(b[key]){const im=new Image();im.onload=()=>ctx.drawImage(im,0,0,cv.width,cv.height);im.src=b[key];cv.nextElementSibling.style.display='none'}
    if(lk)return;
    let drawing=false,last=null;
    const pt=e=>{const rc=cv.getBoundingClientRect();return [(e.clientX-rc.left)*r,(e.clientY-rc.top)*r]};
    cv.onpointerdown=e=>{drawing=true;last=pt(e);cv.setPointerCapture(e.pointerId);cv.nextElementSibling.style.display='none'};
    cv.onpointermove=e=>{if(!drawing)return;const p=pt(e);ctx.beginPath();ctx.moveTo(...last);ctx.lineTo(...p);ctx.stroke();last=p};
    cv.onpointerup=cv.onpointercancel=()=>{if(!drawing)return;drawing=false;b[key]=cv.toDataURL('image/png');touchBon()};
  });
}
function preview(){
  const b=bon(cur);if(b.kind==='lrms')return previewLrms(b);if(b.kind==='pv')return previewPv(b);if(b.kind==='be')return previewBe(b);if(b.kind==='previsite')return previewPrev(b);
  const M=b.kind==='metro';const c=calc(b);const v=x=>`<span class="pv">${esc(x)}</span>`;const box=t=>b.type===t?'☒':'☐';const n=PH.filter(p=>p.bon_id===b.id&&p.kind!=='scan'&&p.kind!=='cerfa').length;
  open(`<div class="row" style="justify-content:space-between;margin-bottom:10px"><h2 style="margin:0">Aperçu : ${KLONG[b.kind]}</h2><button type="button" data-act="close">Fermer</button></div>
  <div class="paper"><div class="ph">${M?'<div><div class="wm2 metro">METRO</div></div>':'<div><div style="font-size:11px;font-weight:600">Installations</div><div class="wm2">Lucky</div><div style="font-size:11px">La valeur ajoutée · 03.89.45.72.23</div></div>'}
   <div><div class="pt">BON D'INTERVENTION</div><div>${box('Devis')} Devis &nbsp; ${box('Garantie')} Garantie &nbsp; ${box('Hors garantie')} Hors garantie</div></div><div><div class="pn">N° ${M?v(b.metro.num||'—'):nb(b.num)}</div>${M?`<div style="font-size:12px;margin-top:4px">N° de dossier S.A.V. : ${v(b.metro.dossier)}</div><div style="font-size:12px;margin-top:4px;font-weight:700">Dossier clôturé : ${b.metro.clos?'OUI':'NON'}</div><div style="font-size:11px;margin-top:4px;max-width:220px">Cachet du réparateur : <b>${CO.name}</b>, ${CO.addr}</div>`:''}</div></div>
   <div class="blk"><div>Raison sociale : ${v(b.cli.rs)}</div><div>Personne à contacter : ${v(b.cli.contact)}</div><div>Adresse : ${v(b.cli.adresse)}</div><div>Jour de l'intervention : ${v(fd(b.date))}</div><div>Ville : ${v(b.cli.ville)} ${v(b.cli.cp)}</div><div>Entrepôt de rattachement : ${v(b.cli.entrepot)}</div><div>Téléphone : ${v(b.cli.tel)}</div><div>N° carte d'achat : ${v(b.cli.carte)}</div></div>
   <div class="blk"><div>Appareil / Type : ${v(b.mat.design)}</div><div>${M?'Référence Métro':'Référence'} : ${v(b.mat.ref)}</div><div>Marque / fournisseur : ${v(b.mat.marque)}</div><div>N° de série : ${v(b.mat.serie)}</div><div class="w">Défauts signalés : ${v(b.mat.defauts)}</div><div class="w">Travaux effectués : ${v(b.mat.travaux)}</div>${M?`<div class="w">Code panne : ${v(b.metro.panne)}</div>`:''}</div>
   <div class="scroll"><table><thead><tr><th>Référence</th><th>Désignation des pièces et prest.</th><th>Qté</th><th>Prix unit.</th><th>Total HT</th></tr></thead><tbody>${b.lignes.map(l=>`<tr><td>${v(l.ref)}</td><td>${v(l.des)}</td><td class="num">${v(l.q)}</td><td class="num">${l.code&&!isB()?'—':v(eur(lpu(l)))}</td><td class="num">${l.code&&!isB()?'—':v(eur(num(l.q)*lpu(l)))}</td></tr>`).join('')||'<tr><td colspan="5">&nbsp;</td></tr>'}</tbody></table></div>
   <table><tbody><tr><td>Total pièces détachées HT</td><td class="num">${v(eur(c.pieces))}</td></tr><tr><td>Forfait diagnostic ${v(b.diag||'—')}</td><td class="num">${v(eur(c.diag))}</td></tr><tr><td>Hors zone ${b.horsZone?v(num(b.km)+' km'):''}</td><td class="num">${v(eur(c.km))}</td></tr><tr><td>Main d'œuvre : temps ${v(num(b.temps)+' h')} × taux ${v(eur(c.taux))}</td><td class="num">${v(eur(c.mo))}</td></tr><tr><td><b>Total prestations HT</b></td><td class="num">${v(eur(c.prest))}</td></tr></tbody></table>
   <table><thead><tr><th>Paiement</th><th>Acompte reçu</th><th>Total HT</th><th>Total TVA</th><th>Total à payer TTC</th></tr></thead><tbody><tr><td>${b.paiement==='Chèque'?'☒':'☐'} Chèque<br>${b.paiement==='À régler'?'☒':'☐'} À régler</td><td class="num">${v(num(b.acompte)?eur(num(b.acompte)):'')}</td><td class="num">${v(eur(c.ht))}</td><td class="num">${v(eur(c.tva))}</td><td class="num"><b>${v(eur(c.ttc))}</b></td></tr></tbody></table>
   <div class="sg"><div>Date d'intervention : ${v(fd(b.date))}<br>Heure d'arrivée : ${v(b.arrivee)}<br>Heure de départ : ${v(b.depart)}<br>Technicien : ${v(tname(b.tech_id))}</div><div>Nom et signature du client : ${v(b.nomClient)}${b.sigClient?`<img src="${b.sigClient}" alt="Signature du client">`:''}</div></div>
   <div class="sg"><div style="min-height:0">Nom et signature du technicien : ${v(tname(b.tech_id))}${b.sigTech?`<img src="${b.sigTech}" alt="Signature du technicien">`:''}</div><div style="min-height:0">${n} photo${n>1?'s':''} jointe${n>1?'s':''}</div></div>
   ${PH.filter(p=>p.bon_id===b.id&&p.kind==='scan').map(p=>`<img src="${esc(purl('photos',p.path))}" alt="Page scannée" style="width:100%;margin-top:10px;border:1px solid #111">`).join('')}
   <div class="ft">${M?"Original : CLIENT · 2e exemplaire : Technicien · 3e exemplaire : à retourner à l'entrepôt concerné · 4e exemplaire : (SOUCHE) pour archivage par A.T.R.<br>*délai de règlement : 8 jours date de l'intervention. Règlement à envoyer à votre entrepôt de rattachement.<br>Bon rempli en ligne par "+CO.name+" · réf. interne N° "+nb(b.num):`Original : CLIENT · 2e exemplaire : Technicien<br>*délai de règlement : 8 jours date de l'intervention. Règlement à envoyer à ${CO.name}<br><b>${CO.name} - ${CO.addr} - ${CO.tel}</b>`}</div></div>`,true);
}
const pvScans=b=>PH.filter(p=>p.bon_id===b.id&&p.kind==='scan').map(p=>`<img src="${esc(purl('photos',p.path))}" alt="Page scannée" style="width:100%;margin-top:10px;border:1px solid #111">`).join('');
const pvBox=(on,label)=>`${on?'☒':'☐'} ${label}`;
function previewLrms(b){const v=x=>`<span class="pv">${esc(x)}</span>`;const L=b.liv;
  open(`<div class="row" style="justify-content:space-between;margin-bottom:10px"><h2 style="margin:0">Aperçu : ${KLONG.lrms}</h2><button type="button" data-act="close">Fermer</button></div>
  <div class="paper"><div style="text-align:center"><div class="pt" style="font-size:18px">${CO.name}</div><div style="font-size:12px">10 rue des Pyrénées – 68350 DIDENHEIM<br>06 34 84 37 12 – exploitation@lucky-installations.fr</div>
   <div class="pt" style="border-top:2px solid #111;border-bottom:2px solid #111;margin:8px 0;padding:4px;font-style:italic">RAPPORT D'INTERVENTION <span style="font-size:13px;font-style:normal">N° ${nb(b.num)}</span></div></div>
   <div class="blk"><div class="w">Raison sociale / Nom du réceptionnaire : ${v(b.cli.rs)}</div><div>Adresse : ${v(b.cli.adresse)}</div><div>Ville : ${v(b.cli.ville)}</div><div>Date de livraison : ${v(fd(b.date))}</div><div>Métro de : ${v(L.metroDe)}</div></div>
   <div class="scroll"><table><thead><tr><th rowspan="2">Produits</th>${PRODK.map(([,l])=>`<th colspan="2">${l}</th>`).join('')}</tr><tr>${PRODK.map(()=>'<th>OUI</th><th>NON</th>').join('')}</tr></thead>
   <tbody>${L.produits.filter(p=>p.nom||PRODK.some(([k])=>p[k])).map(p=>`<tr><td>${v(p.nom)}</td>${PRODK.map(([k])=>`<td style="text-align:center">${p[k]==='oui'?'✕':''}</td><td style="text-align:center">${p[k]==='non'?'✕':''}</td>`).join('')}</tr>`).join('')||'<tr><td colspan="9">&nbsp;</td></tr>'}</tbody></table></div>
   <div style="margin-top:8px">Commentaires signalés par le technicien / livreur : ${v(L.comTech)}</div>
   <div>Produits uniquement déposés (demande du client) mais contrôlés : ${pvBox(L.deposes==='oui','oui')} &nbsp; ${pvBox(L.deposes==='non','non, produit(s) installés')}</div>
   <div>Fourniture facturée : ${v(L.fourniture)}</div>
   <div class="sg"><div style="min-height:0">Nom et signature du technicien / livreur : ${v(tname(b.tech_id))}${b.sigTech?`<img src="${b.sigTech}" alt="Signature du technicien">`:''}</div><div style="min-height:0;border:0"></div></div>
   <h3 style="text-align:center;text-decoration:underline;margin:12px 0 6px">Partie réservée au client</h3>
   <table><tbody>${AVISK.map(([k,l])=>`<tr><td>${l}</td><td>${pvBox(L.avis[k]==='oui','oui')}</td><td>${pvBox(L.avis[k]==='non',k==='dep'?'non, produit(s) installés':'non')}</td></tr>`).join('')}</tbody></table>
   <div style="margin-top:8px">Commentaires supplémentaires signalés par le client : ${v(L.comClient)}</div>
   <div class="sg"><div>Nom et signature du client en toute lettre : ${v(b.nomClient)}${b.sigClient?`<img src="${b.sigClient}" alt="Signature du client">`:''}</div><div>Cachet de l'entreprise</div></div>
   <div style="margin-top:8px">${pvBox(L.paye,'Paiement donné au livreur')} : ${pvBox(L.payeMode==='Espèce','Espèce')} &nbsp; ${pvBox(L.payeMode==='Chèque','Chèque')}</div>
   ${pvScans(b)}</div>`,true);
}
function previewPv(b){open(`<div class="row" style="justify-content:space-between;margin-bottom:10px"><h2 style="margin:0">Aperçu : ${KLONG.pv}</h2><button type="button" data-act="close">Fermer</button></div>${pvHtml(b)}`,true)}
function pvHtml(b,inBe){const v=x=>`<span class="pv">${esc(x)}</span>`;const P=b.pv,E=b.be||{};
  const st=inBe?b.sigTechPv:b.sigTech,sc=inBe?b.sigClientPv:b.sigClient,cd=inBe?(P.cliDate||E.dateFin||b.date):b.date,cn=inBe?(P.nomClient||b.nomClient):b.nomClient;
  return `<div class="paper"${inBe?' style="margin-top:14px"':''}><div class="ph"><div><div class="wm2 metro">METRO</div><div style="font-size:11px">Cash &amp; Carry France · Service après-vente</div></div><div class="pn">Réf. ${nb(b.num)}</div></div>
   <div class="pt" style="background:#555;color:#fff;text-align:center;padding:6px;margin:12px 0;font-size:16px">Contrôle du Raccordement et de la Mise en Service des appareils CHR</div>
   <p>Après avoir procédé sur place aux examens et vérifications nécessaires, le SAV METRO représenté par le Manager Technique Régional, déclare la conformité du raccordement et l'opérationnalité des appareils CHR, du dossier suivant :</p>
   <div class="blk"><div>N° CARTE CLIENT : ${v(b.cli.carte)}</div><div>NOM CLIENT : ${v(b.cli.rs)}</div><div>N° DOSSIER BE : ${v(inBe?E.dossier:P.dossierBE)}</div><div>ENSEIGNE : ${v(P.enseigne)}</div><div>ENTREPOT : ${v(inBe?P.entrepot:b.cli.entrepot)}</div></div>
   <p>Après avoir été formé sur le fonctionnement et l'entretien des appareils par le représentant du SAV, le client déclare la réception définitive des appareils. Cette réception déclenche le début de la période de garantie.</p>
   <div class="sg"><div><b>Le représentant du SAV METRO :</b><br>Date : ${v(fd(P.repDate||b.date))}<br>Nom : ${v(P.repNom||tname(b.tech_id))}<br>Fonction : ${v(P.repFonction)}<br>Signature :${st?`<img src="${st}" alt="Signature du représentant">`:''}</div>
   <div><b>Le client :</b><br>Date : ${v(fd(cd))}<br>Nom : ${v(cn)}<br>Signature bon pour accord :${sc?`<img src="${sc}" alt="Signature du client">`:''}<br>Cachet commercial :</div></div>
   ${inBe?'':pvScans(b)}<div class="ft">PV rempli en ligne par ${CO.name}</div></div>`;
}
async function setStatus(b,status,btn){
  await busy(btn,async()=>{clearTimeout(timers.bon);timers.bon=null;
    const row={status,data:bonData(b),total_ttc:Math.round(ttcOf(b,false)*100)/100,tech_id:b.tech_id||null,client_id:b.client_id||null};
    if(status==='envoye'&&(!b.sent_at||b.status==='brouillon'))row.sent_at=new Date().toISOString();
    const q=()=>qAdd({t:'status',id:b.id,row,mail:status==='envoye'&&!!b._send,at:new Date().toISOString()});
    if(OFF||qHas(b.id))q();else{const {error}=await sb.from('bons').update(row).eq('id',b.id);if(error){if(!isNet(error))throw error;setOff(true);q()}}
    b.status=status;if(row.sent_at)b.sent_at=row.sent_at;snapSave();render();});
}
/* ========= Envoi par mail (fonction Supabase « envoyer ») ========= */
const dtF=new Intl.DateTimeFormat('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
async function mailIt(body){
  let data,error;
  try{({data,error}=await sb.functions.invoke('envoyer',{body}))}catch(e){error=e}
  if(error){let m='';try{m=(await error.context.json()).error}catch(_){}
    const st=error.context&&error.context.status;
    if(m&&/testing emails|verify a domain/i.test(m))m="le service d'envoi (Resend) est encore en mode essai : il n'envoie qu'à l'adresse du compte. Il faut valider le domaine lucky-installations.fr dans Resend pour envoyer aux copies et aux clients";if(!m&&error.name==='FunctionsFetchError')m='Failed to fetch : pas de connexion internet';if(!m)m=(st===404||error.name==='FunctionsRelayError')?"l'envoi par mail n'est pas encore activé (voir le guide d'installation)":(error.message||'erreur inconnue');
    throw new Error(m)}
  return data;
}
async function mailBon(b){
  const el=()=>$('mailst');
  if(OQ.some(o=>o.t==='status'&&o.id===b.id&&o.mail)){if(el())el().innerHTML='<p class="mailok">📴 Pas de réseau ici : le rapport est gardé sur ce téléphone. Il partira tout seul au bureau, avec le mail, dès que le réseau revient. Vous pouvez continuer.</p>';return true}
  if(el())el().innerHTML='<span class="note">Envoi du mail en cours…</span>';
  try{const r=await mailIt({bon_id:b.id});b.mailed_at=r.mailed_at;
    if(r.secours){if(el())el().innerHTML='<p class="mailok">✓ Rapport enregistré et transmis au bureau. (Les mails aux copies et au client partiront quand la boîte mail sera branchée : rien à refaire de votre côté.)</p>';return true}
    if(el())el().innerHTML=`<p class="mailok">✉ Mail envoyé à ${esc(r.to)}${r.cc&&r.cc.length?' (copie : '+esc(r.cc.join(', '))+')':''} avec le PDF, les photos et les tickets.${r.client_to?' Le rapport en PDF est aussi parti au client ('+esc(r.client_to)+').':''}${r.client_error?' Le mail au client n\'est pas parti : '+esc(r.client_error):''}</p>`;if(r.client_to)b.client_mailed_at=new Date().toISOString();else toast('Mail envoyé à '+r.to);
    if(V==='bon')render();return true}
  catch(e){if(el())el().innerHTML=`<p class="mailko">Le mail n'est pas parti : ${esc(e.message)}. Le bon est bien enregistré, vous pourrez renvoyer le mail depuis le bon.</p>`;else toast("Mail non envoyé : "+e.message);return false}
}
async function send(btn){
  const b=bon(cur);const miss=[];
  const scans=PH.filter(p=>p.bon_id===b.id&&p.kind==='scan').length;
  if(scans){if(!b.cli.rs)miss.push('le client');if(!b.tech_id)miss.push('le technicien')}
  else if(b.kind==='lrms'){if(!b.cli.rs)miss.push('le nom du client');if(!b.liv.produits.some(p=>p.nom.trim()))miss.push('au moins un produit');if(!b.tech_id)miss.push('le technicien');if(!b.sigClient)miss.push('la signature du client')}
  else if(b.kind==='be'){if(!b.cli.rs)miss.push('la raison sociale');if(!b.be.equip.some(p=>String(p.nom||'').trim()))miss.push('au moins un équipement');if(!b.tech_id)miss.push('le technicien');if(!b.sigClient)miss.push('la signature du client');if(pvBE(b)&&!b.sigClientPv)miss.push('la signature du client sur le PV Métro')}
  else if(b.kind==='previsite'){if(!b.cli.rs)miss.push('le nom du client');if(!b.tech_id)miss.push('le technicien');if(!b.sigTech)miss.push('la signature du technicien')}
  else if(b.kind==='pv'){if(!b.cli.rs)miss.push('le nom du client');if(!b.tech_id)miss.push('le technicien');if(!b.sigClient)miss.push('la signature du client')}
  else{if(!b.cli.rs)miss.push('la raison sociale');if(!b.mat.travaux)miss.push('les travaux effectués');if(!b.tech_id)miss.push('le technicien');if(!b.depart)miss.push("l'heure de départ");if(!b.sigClient)miss.push('la signature du client')}
  if(['metro','lucky'].includes(b.kind)&&b.fluide?.recharge&&(!b.fluide.gaz||(b.fluide.gaz==='Autre'&&!String(b.fluide.autre||'').trim()))){toast('Recharge de fluide : choisissez le fluide rechargé.');$('cerfabox')?.scrollIntoView({block:'center',behavior:'smooth'});return}
  if(['metro','lucky'].includes(b.kind)&&b.fluide?.recharge&&b.fluide.gaz&&!FL_OK(flName(b.fluide))&&!num(b.fluide.kg)){toast('Recharge de fluide : indiquez la quantité en kg (elle sert à la facturation).');$('cerfabox')?.scrollIntoView({block:'center',behavior:'smooth'});return}
  if(cerfaMiss(b)){open(`<h2>⚠️ CERFA obligatoire</h2><p>Ce rapport comporte une <b>recharge de gaz</b>${gasInfo(b).types.length?' ('+esc(gasInfo(b).types.join(', '))+')':''}. Il faut scanner la <b>fiche d'intervention CERFA</b> (fluides frigorigènes) remplie avant d'envoyer le rapport.</p><p class="note">Seuls le R290 et le R600a n'ont pas besoin de CERFA.</p><div class="row" style="justify-content:flex-end"><button type="button" data-act="close">Plus tard</button><button type="button" class="btn-k" data-act="scancerfa">📷 Scanner le CERFA</button></div>`);return}
  if(miss.length){toast('Il manque : '+miss.join(', ')+'.');return}
  // nouveau client rempli à la main : on crée sa fiche pour la prochaine fois
  if(!b.client_id&&b.cli.rs.trim()){try{const ex=CL.find(c=>fold(c.rs)===fold(b.cli.rs.trim())&&(!b.cli.ville||!c.ville||fold(c.ville)===fold(b.cli.ville)));
    if(ex)b.client_id=ex.id;else{const c=await must(sb.from('clients').insert(Object.assign(pickRow(pick(b.cli)),{rs:b.cli.rs.trim()})).select().single());CL.push(c);CL.sort((x,y)=>x.rs.localeCompare(y.rs,'fr'));b.client_id=c.id}touchBon()}catch(e){}}
  if(!String(b.cli.cp||'').trim()&&String(b.cli.ville||'').trim())await cpTimed(cpBon(b));
  b._send=1;await setStatus(b,'envoye',btn);b._send=0;
  if(b.status==='envoye')open(`${fxSent()}<h2>${kname(b.kind)} N° ${nb(b.num)} envoyé au bureau</h2><p>Le bureau le voit maintenant dans la liste des bons, avec les photos et les signatures.</p>
  <div id="mailst"></div>
  <div class="row" style="justify-content:flex-end"><button type="button" data-act="preview">Voir l'aperçu</button><button type="button" class="btn-k" data-act="close">OK</button></div>`);
  if(b.status==='envoye'){await mailBon(b);fxDay()}
}

/* ========= Liste des bons ========= */
function vBons(){
  let list=[...BN];
  if(ftech)list=list.filter(b=>b.tech_id===ftech);
  if(q)list=list.filter(b=>(nb(b.num)+' '+b.cli.rs+' '+tname(b.tech_id)+' '+b.mat.design).toLowerCase().includes(q));
  const waiting=BN.filter(b=>b.status==='envoye').length;
  if(!isB())return tBons(list);
  return b6Bons();
  return `<div class="head"><div><h1>Rapports</h1><p>${list.length} bon${list.length>1?'s':''}${isB()&&waiting?` · <b>${waiting} à traiter</b>`:''}</p></div><div class="row">${isB()?'<button type="button" data-go="pfs">€ Préfacturation</button>':''}<button type="button" data-act="newscan">📷 Scanner un rapport papier</button><button type="button" class="btn-y" data-act="newbon">✍️ Nouveau rapport (sans rendez-vous)</button></div></div>
  ${isB()?techTabs('Tous'):''}<div class="row" style="margin-bottom:12px"><input type="search" id="q" placeholder="Rechercher un client, un N°…" value="${esc(q)}" style="max-width:320px"></div>
  <div class="scroll"><table class="tbl stack"><thead><tr><th>N°</th><th>Date</th><th>Client</th><th>Technicien</th><th>Type</th><th>État</th><th class="num">Total TTC</th></tr></thead><tbody>
  ${list.map(b=>`<tr class="click" data-bon="${b.id}"><td data-l="N°"><b>${nb(b.num)}</b></td><td data-l="Date">${fd(b.date)}</td><td data-l="Client">${esc(b.cli.rs)}</td><td data-l="Technicien">${esc(tname(b.tech_id)||'—')}</td><td data-l="Type"><span class="kd k-${b.kind}">${kname(b.kind)}</span></td><td data-l="État"><span class="tag ${b.status}">${STATUS[b.status]}</span>${cerfaMiss(b)?' <span class="tag cerfat" title="Recharge de gaz : CERFA à scanner">⚠️ CERFA</span>':''}</td><td data-l="Total TTC" class="num">${money(b)}</td></tr>`).join('')||'<tr><td colspan="7" class="free">Aucun bon pour l\'instant.</td></tr>'}
  </tbody></table></div>`;
}

/* ========= Clients ========= */
function vClients(){
  if(!isB())return tClients();
  return b6Clients();
  let list=CL.filter(c=>!c.passage);const nCL=list.length;
  if(q)list=cliFind(q,1e9);
  return `<div class="head"><div><h1>Clients</h1><p>${nCL} client${nCL>1?'s':''} recensé${nCL>1?'s':''}</p></div><div class="row">${CL.some(c=>!c.passage&&!String(c.cp||'').trim()&&String(c.ville||'').trim())?'<button type="button" data-act="cpall">📮 Compléter les codes postaux manquants</button>':''}<button type="button" class="btn-y" data-act="newclient">+ Client</button></div></div>
  <input type="search" id="q" placeholder="Rechercher un client, une ville, un téléphone…" value="${esc(q)}" style="max-width:420px;margin-bottom:12px">
  <div class="scroll"><table class="tbl stack"><thead><tr><th>Raison sociale</th><th>Ville</th><th>Contact</th><th>Téléphone</th><th class="num">Bons</th></tr></thead><tbody>
  ${list.map(c=>`<tr class="click" data-cli="${c.id}"><td data-l="Client"><b>${esc(c.rs)}</b></td><td data-l="Ville">${esc(c.ville)}</td><td data-l="Contact">${esc(c.contact)}</td><td data-l="Téléphone" style="white-space:nowrap">${esc(c.tel)}</td><td data-l="Bons" class="num">${BN.filter(b=>b.client_id===c.id).length}</td></tr>`).join('')||'<tr><td colspan="5" class="free">Aucun client. Ajoutez le premier avec « + Client ».</td></tr>'}
  </tbody></table></div>`;
}
function vClient(){
  const c=client(cur);if(!c)return '<p>Client introuvable.</p>';
  const bs=BN.filter(b=>b.client_id===c.id).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const photos=PH.filter(p=>p.client_id===c.id&&p.kind!=='scan'&&p.kind!=='cerfa');
  const G=(l,k,o={})=>`<label class="f">${l}<input data-cf="${k}" value="${esc(c[k])}" ${o.type?`type="${o.type}"`:''} ${o.im?`inputmode="${o.im}"`:''} ${o.ph?`placeholder="${o.ph}"`:''} maxlength="120"></label>`;
  const adr=[c.adresse,[c.cp,c.ville].filter(Boolean).join(' ')].filter(Boolean).join(' · ');
  const tc={};bs.forEach(b=>{if(b.tech_id)tc[b.tech_id]=(tc[b.tech_id]||0)+1});const th=Object.keys(tc).sort((a,b)=>tc[b]-tc[a])[0];
  const tel=String(c.tel||'').split('/')[0].trim();
  const acts=`${tel?`<a class="b6btn" href="tel:${esc(tel.replace(/[^\d+]/g,''))}">${ic('phone')}Appeler</a>`:''}${c.adresse||c.ville?`<a class="b6btn" target="_blank" rel="noopener" href="https://waze.com/ul?q=${encodeURIComponent([c.adresse,c.cp,c.ville].filter(Boolean).join(" "))}&navigate=yes">${ic('nav')}Waze</a>`:''}${c.email?`<a class="b6btn" href="mailto:${esc(c.email.split(',')[0].trim())}">${ic('mail')}Email</a>`:''}${isB()?`<button type="button" class="b6btn lime" data-act="jobforclient">${ic('plus')}Intervention</button>`:''}`;
  const stc={brouillon:'b6-warn',envoye:'b6-env',traite:'b6-ok',prevue:'b6-gray'};
  const kp=(l,v)=>`<div class="b6card b6k"><span>${l}</span><b>${v}</b></div>`;
  return `<div class="b6 b6fc">${b6head(`<button type="button" class="b6back" data-go="clients">← Clients</button>${c.ville?' · '+esc(c.ville):''}`,esc(c.rs||'Client'),`<span class="sv" id="sv"></span>${acts}`)}
  <p class="b6mut b6fca">${esc(adr||'Adresse à compléter')}</p>
  <div class="b6ks">${kp('Interventions',bs.length)}${kp('Dernière visite',bs[0]&&bs[0].date?fd(bs[0].date):'—')}${kp('Entrepôt',c.entrepot?esc(c.entrepot):'—')}${kp('Technicien habituel',th?`${b6av(th,'s')}${esc(tname(th))}`:'—')}</div>
  <div class="b6fcg">
   <section class="b6card b6pad b6fcf pen"><div class="b6r b6sb"><h3 class="b6h">${ic('user')}Coordonnées</h3><small class="b6mut">✓ Enregistré automatiquement</small></div>
    <div class="b6f2">${G('Raison sociale','rs')}${G('Personne à contacter','contact',{ph:'Nom'})}</div>
    <div class="b6f3">${G('Adresse','adresse')}${G('Code postal','cp',{im:'numeric'})}${G('Ville','ville')}</div>
    <div class="b6f2">${G('Téléphone','tel',{type:'tel'})}${G('Email','email',{type:'email'})}</div>
    <div class="b6hr2"></div><h3 class="b6h">${ic('box')}Métro & facturation</h3>
    <div class="b6f3e">${G('Entrepôt de rattachement','entrepot')}${G("N° carte d'achat",'carte')}${G('N° client (logiciel)','code')}</div>
    <div class="b6f2">${G('SIRET','siret')}${G('Notes','note',{ph:'Code portail, horaires…'})}</div></section>
   <section class="b6card b6pad b6fcp"><h3 class="b6h">${ic('image')}Photos chez le client</h3><div class="b6phs">${photos.map(p=>`<figure><img src="${esc(purl('photos',p.path))}" alt="Photo" data-zoom="${esc(p.path)}" loading="lazy">${isB()?`<button type="button" data-dph="${p.id}" aria-label="Supprimer">✕</button>`:''}</figure>`).join('')}
    <label class="b6addph">${ic('camera')}<span>Photo</span><input type="file" accept="image/*" capture="environment" multiple data-addph="client"></label><label class="b6addph">${ic('image')}<span>Galerie</span><input type="file" accept="image/*" multiple data-addph="client"></label></div></section>
  </div>
  <section class="b6card b6pad"><div class="b6r b6sb"><h3 class="b6h">${ic('hist')}Historique des interventions</h3><small class="b6mut">${bs.length} rapport${bs.length>1?'s':''}</small></div>
   <div class="b6tw"><table class="b6tbl"><thead><tr><th>N°</th><th>Date</th><th>Appareil</th><th>Technicien</th><th>État</th><th class="num">TTC</th></tr></thead><tbody>
   ${bs.map(b=>`<tr class="click" data-bon="${b.id}"><td><b>${nb(b.num)}</b></td><td>${fd(b.date)}</td><td>${esc(b.mat.design||kname(b.kind))}</td><td>${b.tech_id?`<span class="b6r">${b6av(b.tech_id,'s')}${esc(tname(b.tech_id))}</span>`:'—'}</td><td><span class="b6pill ${stc[b.status]||'b6-gray'}">${STATUS[b.status]}</span></td><td class="num">${money(b)}</td></tr>`).join('')||`<tr><td colspan="6" class="b6mut">${isB()?"Pas encore d'intervention.":'Pas de bon à votre nom pour ce client.'}</td></tr>`}
   </tbody></table></div></section>
  ${isB()?`<div class="b6r" style="justify-content:flex-end"><button type="button" class="b6btn b6danger" data-act="delclient">${ic('off')}Supprimer ce client</button></div>`:''}</div>`;
}


/* ========= Historique d'un client : ce qui a déjà été fait chez lui, par toute l'équipe ========= */
async function histOpen(cid){
  const c=client(cid)||{};
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>Historique · ${esc(c.rs||'client')}</h2><p class="note" id="histn">Chargement…</p><div id="histl"></div>`);
  const {data,error}=await sb.rpc('client_historique',{cid});
  if(!$('histl'))return;
  if(error){$('histn').textContent=/client_historique/.test(error.message)?"L'historique n'est pas encore disponible.":errMsg(error);return}
  $('histn').textContent=data.length?`${data.length===10?'Les 10 derniers passages':data.length+' passage'+(data.length>1?'s':'')} chez ce client.`:'Première visite chez ce client : aucun rapport avant celui-ci.';
  $('histl').innerHTML=data.map(h=>`<div class="hcard"><div class="row" style="justify-content:space-between"><b>${fd(h.date)}</b><span class="tag">${esc(kname(h.kind))}</span></div>
   <div class="note">${esc([h.tech,h.dossier&&'dossier '+h.dossier].filter(Boolean).join(' · '))}</div>
   ${h.appareil?`<div><b>Appareil :</b> ${esc(h.appareil)}</div>`:''}${h.defauts?`<div><b>Défaut :</b> ${esc(h.defauts)}</div>`:''}${h.travaux?`<div><b>Travaux :</b> ${esc(h.travaux)}</div>`:''}${h.pieces?`<div><b>${h.kind==='lrms'?'Produits':'Pièces'} :</b> ${esc(h.pieces)}</div>`:''}</div>`).join('');
}

/* ========= Dictée vocale : parler au lieu de taper (défauts, travaux, commentaires) ========= */
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;
const micB=path=>SRC?`<button type="button" class="mic" data-mic="${esc(path)}" aria-label="Dicter au lieu de taper" title="Dicter">🎤</button>`:'';
let MIC=null;
function micStop(){const m=MIC;if(!m)return;MIC=null;m.btn.classList.remove('on');try{m.r.stop()}catch(e){}}
function micGo(btn){
  if(MIC){const same=MIC.btn===btn;micStop();if(same)return}
  const ta=btn.parentNode.querySelector('textarea');if(!ta||ta.disabled)return;
  const r=new SRC();r.lang='fr-FR';r.interimResults=true;r.continuous=true;
  const base=ta.value.replace(/\s+$/,'');let done='';
  r.onresult=ev=>{let tmp='';for(let i=ev.resultIndex;i<ev.results.length;i++){const t=ev.results[i][0].transcript;if(ev.results[i].isFinal)done+=t;else tmp+=t}
    let s=(done+tmp).trim();if(s)s=s.charAt(0).toUpperCase()+s.slice(1);ta.value=(base?base+(/[.!?]$/.test(base)?' ':'. '):'')+s;ta.dispatchEvent(new Event('input',{bubbles:true}))};
  r.onerror=ev=>{toast(ev.error==='not-allowed'||ev.error==='service-not-allowed'?'Autorisez le micro pour dicter (réglages du téléphone).':ev.error==='no-speech'?"Je n'ai rien entendu : réessayez.":'Dictée interrompue.');micStop()};
  r.onend=()=>{if(MIC&&MIC.r===r)micStop()};
  MIC={r,btn};btn.classList.add('on');try{r.start();toast('Parlez… touchez 🎤 pour arrêter')}catch(e){micStop()}
}
/* ========= Photos & scan ========= */
function loadImg(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file);const im=new Image();im.onload=()=>{res(im);URL.revokeObjectURL(u)};im.onerror=rej;im.src=u})}
function toCanvas(im,max,rot=0){
  const s=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight));const w=Math.round(im.naturalWidth*s),h=Math.round(im.naturalHeight*s);
  const cv=document.createElement('canvas');const sw=rot%180!==0;cv.width=sw?h:w;cv.height=sw?w:h;
  const x=cv.getContext('2d');x.translate(cv.width/2,cv.height/2);x.rotate(rot*Math.PI/180);x.drawImage(im,-w/2,-h/2,w,h);return cv;
}
function scanFx(cv){
  const x=cv.getContext('2d');const d=x.getImageData(0,0,cv.width,cv.height);const p=d.data;const hist=new Array(256).fill(0);const L=new Uint8ClampedArray(p.length/4);
  for(let i=0,j=0;i<p.length;i+=4,j++){const l=(p[i]*.299+p[i+1]*.587+p[i+2]*.114)|0;L[j]=l;hist[l]++}
  const pct=f=>{let a=0;for(let i=0;i<256;i++){a+=hist[i];if(a>=L.length*f)return i}return 255};
  const white=Math.max(pct(.9),60),black=Math.min(pct(.02),white-80);
  for(let i=0,j=0;i<p.length;i+=4,j++){let v=(L[j]-black)/(white-black);v=v>=.88?1:Math.max(0,v)**1.6;v=v*255;p[i]=p[i+1]=p[i+2]=v}
  x.putImageData(d,0,0);return cv;
}
const blobOf=(cv,qual)=>new Promise(r=>cv.toBlob(r,'image/jpeg',qual));
async function addPhotos(files,target){
  const b=target==='bon'?bon(cur):null;const cid=b?b.client_id:cur;
  toast('Envoi de '+files.length+' photo'+(files.length>1?'s':'')+'…');
  let ok=0;
  for(const f of files){try{
    const im=await loadImg(f);const blob=await blobOf(toCanvas(im,1600),.75);
    const path=(cid||'sans-client')+'/'+rid()+'.jpg';
    const row=await phUp(path,blob,{client_id:cid||null,bon_id:b?b.id:null,path});
    URLS['photos/'+path]=URL.createObjectURL(blob);PH.push(row);ok++;
  }catch(e){toast(errMsg(e))}}
  render();if(ok)toast(ok>1?ok+' photos ajoutées':'Photo ajoutée');
}
function zoom(src){open(`<div class="row" style="justify-content:flex-end;margin-bottom:8px"><button type="button" data-act="close">Fermer</button></div><img src="${esc(src)}" alt="Photo" style="width:100%;border-radius:4px">`,true)}

/* ========= Dépenses (carte entreprise) ========= */
const isFuel=t=>(t.category||'Carburant')==='Carburant';
const dayOf=s=>+String(s).slice(8,10);
function fraisCtx(){
  const [y,mo]=month.split('-').map(Number);
  const who=isB()?ftech:ME.id;
  const mine=l=>who?l.filter(t=>t.tech_id===who):l;
  const curL=mine(TK.filter(t=>!t.carte)),prevL=mine(TKP.filter(t=>!t.carte));
  const dim=new Date(y,mo,0).getDate(),dimP=new Date(y,mo-1,0).getDate();
  const isNow=month===iso(today()).slice(0,7);
  const upTo=isNow?today().getDate():dim;
  const sum=l=>l.reduce((s,t)=>s+num(t.montant),0);
  let budget=null;
  if(who){const p=PROF.find(x=>x.id===who);budget=p&&p.budget!=null?num(p.budget):null}
  else{const bs=techs().map(p=>p.budget).filter(v=>v!=null);budget=bs.length?bs.reduce((s,v)=>s+num(v),0):null}
  return {y,mo,who,curL,prevL,dim,dimP,isNow,upTo,total:sum(curL),prevSame:sum(prevL.filter(t=>dayOf(t.date)<=upTo)),prevTotal:sum(prevL),budget};
}
function vFrais(){
  const C=fraisCtx();const {y,mo,who,curL,total,budget}=C;
  const name=who?(who===ME.id?'':tname(who)):'';
  const xl=curL.filter(t=>t.path);
  const title=!who?"Dépenses de l'équipe":who===ME.id?'Mes dépenses':'Dépenses de '+esc(name);
  const fuel=curL.filter(isFuel),lit=fuel.reduce((s,t)=>s+num(t.litres),0),fuelEur=fuel.reduce((s,t)=>s+num(t.montant),0);
  const diff=C.prevSame?((total-C.prevSame)/C.prevSame*100):null;
  const mname=monF.format(new Date(y,mo-1,1));
  let finding=`${who===ME.id?'Vous avez dépensé':(!who?"L'équipe a dépensé":esc(name)+' a dépensé')} <b>${eur(total)}</b> ${C.isNow?'depuis le début du mois':'en '+mname}`;
  if(diff!=null)finding+=`, soit <b style="color:${diff>0?'var(--red)':'var(--green)'}">${diff>0?'+':''}${diff.toFixed(0)} %</b> par rapport ${C.isNow?'au même jour du mois dernier':'au mois précédent'}`;
  finding+='.';
  const pct=budget?total/budget*100:0;
  const proj=C.isNow&&C.upTo>=7?total/C.upTo*C.dim:null;
  const byCat=CATS.map(c=>({c,v:curL.filter(t=>(t.category||'Carburant')===c).reduce((s,t)=>s+num(t.montant),0)})).filter(x=>x.v>0).sort((a,b)=>b.v-a.v);
  const mxc=Math.max(1,...byCat.map(x=>x.v));
  const per=isB()&&!who?techs().map(p=>{const m=TK.filter(x=>x.tech_id===p.id&&!x.carte);const e=m.reduce((s,x)=>s+num(x.montant),0);return {p,n:m.length,eur:e,b:p.budget!=null?num(p.budget):null}}):[];
  const mxp=Math.max(1,...per.map(p=>Math.max(p.eur,p.b||0)));
  const al=[];
  curL.forEach(t=>{const who2=tname(t.tech_id);
    if(isFuel(t)){const pl=num(t.litres)?num(t.montant)/num(t.litres):0;
      if(num(t.litres)>80)al.push(`${who2}, ${fd(t.date)} : ${num(t.litres).toFixed(1)} L, plus qu'un plein habituel`);
      if(pl&&(pl<1.3||pl>2.6))al.push(`${who2}, ${fd(t.date)} : prix de ${pl.toFixed(3)} €/L, à vérifier`);}
    if(!t.path)al.push(`${who2}, ${fd(t.date)} : ticket sans photo`);});
  const seen={};curL.filter(isFuel).forEach(t=>{const k=t.tech_id+'|'+t.date;seen[k]=(seen[k]||0)+1});
  Object.entries(seen).filter(([,n])=>n>1).forEach(([k,n])=>{const [id,dt]=k.split('|');al.push(`${tname(id)}, ${fd(dt)} : ${n} pleins le même jour`)});
  const prev=iso(new Date(y,mo-2,1)).slice(0,7),next=iso(new Date(y,mo,1)).slice(0,7);
  return `<div class="b6 b6v">${b6head(`${cap(mname)} · ${curL.length} ticket${curL.length>1?'s':''}`,title,`<button type="button" class="b6btn ic" data-month="${prev}" aria-label="Mois précédent">←</button><button type="button" class="b6btn ic" data-month="${next}" aria-label="Mois suivant">→</button><button type="button" class="b6btn" data-act="tkpdf" ${curL.length?'':'disabled'}>⬇ Exporter en PDF</button><button type="button" class="b6btn lime" data-act="newticket">${ic('camera')}Scanner un ticket</button>`)}
  ${isB()?techTabs('Toute l\'équipe'):''}<p class="finding">${finding}</p>
  ${budget?`<div class="budget"><div class="row" style="justify-content:space-between"><span>Budget du mois : <b>${eur(budget)}</b></span><span class="${pct>100?'over':''}">${pct>100?'Dépassé de '+eur(total-budget):'Reste '+eur(budget-total)}</span></div><div class="bm"><i style="width:${Math.min(100,pct).toFixed(1)}%" class="${pct>100?'over':pct>80?'warn':''}"></i></div>${proj!=null?`<p class="note" style="margin:6px 0 0">À ce rythme, fin du mois vers <b>${eur(proj)}</b>.</p>`:''}</div>`:(proj!=null?`<p class="note">À ce rythme, fin du mois vers <b>${eur(proj)}</b>.</p>`:'')}
  <div class="fgrid"><div class="panel"><h3>Cumul du mois</h3><div class="fig" id="cum"></div><p class="note legend"><span class="lg cur"></span>${cap(mname)} <span class="lg prv"></span>Mois précédent${budget?' <span class="lg bud"></span>Budget':''}</p></div>
  <div class="panel"><h3>Par type de dépense</h3>${byCat.length?`<div class="bars">${byCat.map(x=>`<div class="br"><span>${esc(x.c)}</span><div class="tr"><i style="width:${(x.v/mxc*100).toFixed(1)}%"></i></div><span class="num">${eur(x.v)}</span></div>`).join('')}</div>`:'<p class="note">Aucune dépense ce mois-ci.</p>'}
   ${fuel.length?`<p class="note" style="margin-top:12px">Carburant : ${lit.toFixed(0)} L · ${lit?(fuelEur/lit).toFixed(3)+' €/L en moyenne':''}</p>`:''}</div></div>
  ${per.length?`<h2 style="margin-top:22px">Par technicien</h2><div class="bars tech">${per.map(p=>`<button type="button" class="br" data-ft="${p.p.id}"><b>${esc(p.p.name)}</b><div class="tr"><i style="width:${(p.eur/mxp*100).toFixed(1)}%" class="${p.b&&p.eur>p.b?'over':''}"></i>${p.b?`<s style="left:${(p.b/mxp*100).toFixed(1)}%" title="Budget"></s>`:''}</div><span class="num">${eur(p.eur)}<br><small class="note">${p.b?'sur '+eur(p.b):p.n+' ticket'+(p.n>1?'s':'')}</small></span></button>`).join('')}</div>`:''}
  ${al.length?`<div class="alerts"><h3>À vérifier</h3><ul>${al.map(a=>`<li>${esc(a)}</li>`).join('')}</ul></div>`:''}
  <h2 style="margin-top:24px">Tickets</h2>
  <div class="tks">${curL.map(tkCard).join('')||'<p class="note">Aucun ticket ce mois-ci.</p>'}</div></div>`;
}
function drawCum(){
  const box=$('cum');if(!box)return;const C=fraisCtx();
  const cum=(l,n)=>{const a=new Array(n+1).fill(0);l.forEach(t=>{const d=dayOf(t.date);if(d>=1&&d<=n)a[d]+=num(t.montant)});for(let i=1;i<=n;i++)a[i]+=a[i-1];return a};
  const cur=cum(C.curL,C.dim),prv=cum(C.prevL,C.dimP);
  const draw=()=>{
    const W=box.clientWidth,H=box.clientHeight;if(!W)return;
    const L=58,Rm=14,T=14,B=26,iw=W-L-Rm,ih=H-T-B;
    const top=Math.max(10,cur[C.upTo],prv[C.dimP],C.budget||0)*1.12;
    const step=[10,20,50,100,200,250,500,1000,2000,5000].find(s=>top/s<=5)||10000;
    const X=d=>L+(d-1)/(C.dim-1)*iw,Y=v=>T+ih-v/top*ih;
    const line=(a,n)=>{let s='';for(let d=1;d<=n;d++)s+=(d===1?'M':'L')+X(Math.min(d,C.dim)).toFixed(1)+','+Y(a[d]).toFixed(1);return s};
    let g='';
    for(let v=0;v<=top;v+=step)g+=`<line x1="${L}" x2="${W-Rm}" y1="${Y(v)}" y2="${Y(v)}" class="gl"/><text x="${L-8}" y="${Y(v)+4}" text-anchor="end">${v.toLocaleString('fr-FR')} €</text>`;
    const ticks=W<520?[1,15,C.dim]:[1,8,15,22,C.dim];
    ticks.forEach(d=>g+=`<text x="${X(d)}" y="${H-6}" text-anchor="middle">${d}</text>`);
    if(C.budget)g+=`<line x1="${L}" x2="${W-Rm}" y1="${Y(C.budget)}" y2="${Y(C.budget)}" class="bud"/>`;
    const n=C.upTo;
    const area=line(cur,n)+`L${X(n).toFixed(1)},${Y(0)}L${X(1)},${Y(0)}Z`;
    g+=`<path d="${line(prv,Math.min(C.dimP,C.dim))}" class="prv"/><path d="${area}" class="area"/><path d="${line(cur,n)}" class="cur"/><circle cx="${X(n)}" cy="${Y(cur[n])}" r="5" class="dot"/>`;
    const lx=X(n),anchor=lx>W-120?'end':'start';
    g+=`<text x="${lx+(anchor==='end'?-10:10)}" y="${Y(cur[n])-10}" text-anchor="${anchor}" class="val">${eur(cur[n])}</text>`;
    box.innerHTML=`<svg width="${W}" height="${H}" role="img" aria-label="Dépenses cumulées du mois">${g}</svg>`;
  };
  draw();cumRO=new ResizeObserver(draw);cumRO.observe(box);
}
let scanSrc=null,scanRot=0,scanOn=true;
/* ---- scan : repérage automatique de la feuille / du ticket, découpe et redressement ---- */
let scanQ=null,scanAuto=false; // 4 coins (haut-gauche, haut-droite, bas-droite, bas-gauche), en fraction de l'image pivotée
function scanDetect(cv){
  const S=Math.min(1,320/Math.max(cv.width,cv.height)),w=Math.max(8,Math.round(cv.width*S)),h=Math.max(8,Math.round(cv.height*S));
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(cv,0,0,w,h);const p=g.getImageData(0,0,w,h).data;
  const L=new Uint8Array(w*h),hist=new Array(256).fill(0);
  for(let i=0,j=0;j<w*h;i+=4,j++){const l=(p[i]*.299+p[i+1]*.587+p[i+2]*.114)|0;L[j]=l;hist[l]++}
  // seuil d'Otsu : sépare le papier (clair) du fond (sombre)
  let sum=0;for(let i=0;i<256;i++)sum+=i*hist[i];let sB=0,wB=0,best=0,thr=128;
  for(let i=0;i<256;i++){wB+=hist[i];if(!wB)continue;const wF=w*h-wB;if(!wF)break;sB+=i*hist[i];const mB=sB/wB,mF=(sum-sB)/wF,v=wB*wF*(mB-mF)**2;if(v>best){best=v;thr=i}}
  // la plus grande zone claire d'un seul tenant
  const lab=new Int32Array(w*h),st=new Int32Array(w*h);let bestN=0,bestId=0,id=0;
  for(let k=0;k<w*h;k++){if(L[k]<=thr||lab[k])continue;id++;let n=0,sp=0;st[sp++]=k;lab[k]=id;
    while(sp){const q=st[--sp];n++;const x=q%w,y=(q/w)|0;
      if(x>0&&!lab[q-1]&&L[q-1]>thr){lab[q-1]=id;st[sp++]=q-1}if(x<w-1&&!lab[q+1]&&L[q+1]>thr){lab[q+1]=id;st[sp++]=q+1}
      if(y>0&&!lab[q-w]&&L[q-w]>thr){lab[q-w]=id;st[sp++]=q-w}if(y<h-1&&!lab[q+w]&&L[q+w]>thr){lab[q+w]=id;st[sp++]=q+w}}
    if(n>bestN){bestN=n;bestId=id}}
  if(!bestId||bestN<w*h*.04||bestN>w*h*.96)return null;
  // les 4 coins : points extrêmes de la zone
  let tl=[0,0,1e9],tr=[0,0,-1e9],br=[0,0,-1e9],bl=[0,0,1e9];
  for(let k=0;k<w*h;k++){if(lab[k]!==bestId)continue;const x=k%w,y=(k/w)|0;
    if(x+y<tl[2])tl=[x,y,x+y];if(x+y>br[2])br=[x,y,x+y];if(x-y>tr[2])tr=[x,y,x-y];if(x-y<bl[2])bl=[x,y,x-y]}
  const Q=[tl,tr,br,bl].map(([x,y])=>[(x+.5)/w,(y+.5)/h]);
  // une petite marge pour ne rien couper
  const cx=Q.reduce((a,q)=>a+q[0],0)/4,cy=Q.reduce((a,q)=>a+q[1],0)/4;
  const R=Q.map(([x,y])=>[Math.min(1,Math.max(0,cx+(x-cx)*1.015)),Math.min(1,Math.max(0,cy+(y-cy)*1.015))]);
  const ar=Math.abs(((R[0][0]*R[1][1]-R[1][0]*R[0][1])+(R[1][0]*R[2][1]-R[2][0]*R[1][1])+(R[2][0]*R[3][1]-R[3][0]*R[2][1])+(R[3][0]*R[0][1]-R[0][0]*R[3][1]))/2);
  return ar>.04&&ar<.97?R:null;
}
// redresse le quadrilatère Q (en pixels) de cv en un rectangle
function scanWarp(cv,Q){
  const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  let W=Math.max(d(Q[0],Q[1]),d(Q[3],Q[2])),H=Math.max(d(Q[0],Q[3]),d(Q[1],Q[2]));const k=Math.min(1,1600/Math.max(W,H));W=Math.max(2,Math.round(W*k));H=Math.max(2,Math.round(H*k));
  // homographie : (u,v) du rectangle -> (x,y) de la photo
  const P=[[0,0],[W,0],[W,H],[0,H]],A=[],B=[];
  for(let i=0;i<4;i++){const [u,v]=P[i],[x,y]=Q[i];A.push([u,v,1,0,0,0,-u*x,-v*x]);B.push(x);A.push([0,0,0,u,v,1,-u*y,-v*y]);B.push(y)}
  for(let i=0;i<8;i++){let m=i;for(let r=i+1;r<8;r++)if(Math.abs(A[r][i])>Math.abs(A[m][i]))m=r;[A[i],A[m]]=[A[m],A[i]];[B[i],B[m]]=[B[m],B[i]];
    for(let r=0;r<8;r++){if(r===i)continue;const f=A[r][i]/A[i][i];for(let c=i;c<8;c++)A[r][c]-=f*A[i][c];B[r]-=f*B[i]}}
  const h=B.map((b,i)=>b/A[i][i]);
  const sp=cv.getContext('2d').getImageData(0,0,cv.width,cv.height).data,sw=cv.width,shh=cv.height;
  const o=document.createElement('canvas');o.width=W;o.height=H;const og=o.getContext('2d');const od=og.createImageData(W,H),op=od.data;
  for(let v=0;v<H;v++)for(let u=0;u<W;u++){const z=h[6]*u+h[7]*v+1,x=(h[0]*u+h[1]*v+h[2])/z,y=(h[3]*u+h[4]*v+h[5])/z;
    const xi=Math.min(sw-1,Math.max(0,Math.round(x))),yi=Math.min(shh-1,Math.max(0,Math.round(y)));const s4=(yi*sw+xi)*4,o4=(v*W+u)*4;
    op[o4]=sp[s4];op[o4+1]=sp[s4+1];op[o4+2]=sp[s4+2];op[o4+3]=255}
  og.putImageData(od,0,0);return o;
}
function scanNote(){const n=$('scn');if(!n||!scanSrc)return;n.innerHTML=scanQ?(scanAuto?'✂️ Ticket / feuille repéré automatiquement : seul l\'intérieur du cadre est gardé.':'✂️ Cadre ajusté à la main.'):'⚠️ Pas repéré automatiquement : touchez « Ajuster le cadre » pour placer les 4 coins.'}
function drawScan(){const pv=$('spv');if(!pv||!scanSrc)return;let cv=toCanvas(scanSrc,1600,scanRot);
  if(scanQ)cv=scanWarp(cv,scanQ.map(([x,y])=>[x*cv.width,y*cv.height]));
  if(scanOn)scanFx(cv);pv.innerHTML='';pv.appendChild(cv);cv.id='scv';scanNote()}
function scanNew(){setTimeout(()=>fxScan($('scv')),0);const cv=toCanvas(scanSrc,1600,scanRot);scanQ=scanDetect(cv);scanAuto=!!scanQ;drawScan()}
// placer les 4 coins à la main
function scanEdit(){
  const pv=$('spv');if(!pv||!scanSrc)return;const cv=toCanvas(scanSrc,1200,scanRot);
  let Q=(scanQ||[[.08,.08],[.92,.08],[.92,.92],[.08,.92]]).map(q=>q.slice());
  pv.innerHTML=`<div class="scedit"><div class="scbox"></div><svg class="scsvg" viewBox="0 0 1 1" preserveAspectRatio="none"><polygon class="scpoly" points=""/></svg>${[0,1,2,3].map(i=>`<span class="sch" data-sch="${i}"></span>`).join('')}</div>`;
  const box=pv.querySelector('.scedit');cv.className='scimg';box.querySelector('.scbox').appendChild(cv);
  const upd=()=>{box.querySelector('.scpoly').setAttribute('points',Q.map(q=>q.join(',')).join(' '));box.querySelectorAll('.sch').forEach((e,i)=>{e.style.left=Q[i][0]*100+'%';e.style.top=Q[i][1]*100+'%'})};upd();
  let drag=-1;
  box.onpointerdown=e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;let m=0,md=9;Q.forEach((q,i)=>{const dd=Math.hypot(q[0]-x,q[1]-y);if(dd<md){md=dd;m=i}});drag=m;box.setPointerCapture(e.pointerId);e.preventDefault()};
  box.onpointermove=e=>{if(drag<0)return;const r=cv.getBoundingClientRect();Q[drag]=[Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),Math.min(1,Math.max(0,(e.clientY-r.top)/r.height))];upd()};
  box.onpointerup=box.onpointercancel=()=>{drag=-1};
  $('scn').innerHTML='Faites glisser les 4 ronds jaunes sur les coins du ticket, puis « Valider le cadre ».';
  const bar=document.createElement('div');bar.className='row';bar.style.cssText='gap:8px;margin-top:8px;justify-content:center';
  bar.innerHTML='<button type="button" class="btn-y" id="scok">✓ Valider le cadre</button><button type="button" id="scno">Garder la photo entière</button>';pv.appendChild(bar);
  $('scok').onclick=e=>{e.stopPropagation();scanQ=Q;scanAuto=false;drawScan()};
  $('scno').onclick=e=>{e.stopPropagation();scanQ=null;scanAuto=false;drawScan();$('scn').innerHTML='Photo gardée entière.'};
}
const scanUI=(btn,gal)=>`<div class="row" style="gap:8px"><label class="btn-k" style="display:inline-flex;align-items:center;padding:0 16px;min-height:44px;border-radius:4px;cursor:pointer">📷 ${btn}<input type="file" id="tf" accept="image/*" capture="environment" style="display:none"></label>${gal?`<label style="display:inline-flex;align-items:center;padding:0 16px;min-height:44px;border-radius:4px;cursor:pointer;border:1px solid var(--rule)">🖼️ Depuis la galerie<input type="file" id="tfg" accept="image/*" style="display:none"></label>`:''}</div>
  <div class="scanprev" id="spv" style="margin:12px 0"><span class="note" style="padding:16px">Posez la feuille à plat, bien éclairée, et cadrez-la en entier.</span></div>
  <p class="note" id="scn" style="margin:-4px 0 8px"></p><div class="row" style="margin-bottom:12px;gap:8px"><span class="types"><label><input type="checkbox" id="sfx" checked>Effet scan (noir et blanc net)</label></span><button type="button" id="scrop">✂️ Ajuster le cadre</button><button type="button" id="srot">Pivoter ↻</button></div>`;
function bindScan(){
  scanSrc=null;scanRot=0;scanOn=true;scanQ=null;scanAuto=false;
  $('tf').onchange=async ev=>{const f=ev.target.files[0];if(!f)return;try{scanSrc=await loadImg(f);scanNew()}catch(er){toast("Impossible de lire cette image.")}};
  if($('tfg'))$('tfg').onchange=ev=>$('tf').onchange(ev);
  $('sfx').onchange=ev=>{scanOn=ev.target.checked;drawScan()};
  $('srot').onclick=()=>{if(!scanSrc)return;scanRot=(scanRot+90)%360;scanNew()};
  $('scrop').onclick=()=>{if(!scanSrc){toast("Prenez d'abord la photo.");return}scanEdit()};
}
function scanSheet(kind='scan'){
  const b=bon(cur);if(!b)return;
  const count=()=>PH.filter(p=>p.bon_id===b.id&&p.kind===kind).length;
  open(`<h2>Scanner : ${kind==='cerfa'?'fiche CERFA fluides frigorigènes':KLONG[b.kind]}</h2><p class="note" style="margin:-6px 0 8px">Réf. N° ${nb(b.num)}</p>
  <p class="note" style="margin-top:0">Prenez chaque page en photo, puis « Ajouter cette page ». Recommencez pour la page suivante.</p>
  ${scanUI('Prendre la page en photo',1)}
  <div class="row" style="justify-content:space-between"><span id="scount" class="note">${count()} page(s) ajoutée(s)</span><span class="row"><button type="button" class="btn-y" id="sadd">Ajouter cette page</button><button type="button" class="btn-k" data-act="scandone">Terminé</button></span></div>`);
  bindScan();
  $('sadd').onclick=ev=>{if(!scanSrc){toast("Prenez d'abord la page en photo.");return}
    busy(ev.currentTarget,async()=>{const blob=await blobOf($('scv'),.8);const path=(b.client_id||'sans-client')+'/'+rid()+'.jpg';
      const row=await phUp(path,blob,{client_id:b.client_id||null,bon_id:b.id,path,kind});
      URLS['photos/'+path]=URL.createObjectURL(blob);PH.push(row);if(kind==='cerfa'){CFX.add(b.id);snapSave()}
      scanSrc=null;scanQ=null;if($('scn'))$('scn').innerHTML='';$('spv').innerHTML='<span class="note" style="padding:16px">Page ajoutée. Photographiez la suivante ou appuyez sur « Terminé ».</span>';$('scount').textContent=count()+' page(s) ajoutée(s)';toast('Page ajoutée')});
  };
}
// date, heure et nom incrustés dans la photo, au moment où elle est prise
const stampF=new Intl.DateTimeFormat('fr-FR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
function stamp(src,when,who,label){
  const cv=document.createElement('canvas');cv.width=src.width;cv.height=src.height;const g=cv.getContext('2d');g.drawImage(src,0,0);
  const txt=`${label} · ${stampF.format(when).replace(' ',' à ')} · ${who}`;const fs=Math.max(18,Math.round(cv.width/34));
  g.font=`bold ${fs}px Inter,Arial,sans-serif`;const h=Math.round(fs*1.9);
  g.fillStyle='rgba(0,0,0,.72)';g.fillRect(0,cv.height-h,cv.width,h);g.fillStyle='#ffe14d';g.textBaseline='middle';g.fillText(txt,Math.round(fs*.6),cv.height-h/2,cv.width-fs*1.2);
  return cv;
}
const fresh=f=>isB()||!f.lastModified||Date.now()-f.lastModified<=15*60e3;
function ticketForm(t,preset){
  const T=techs();
  const e=t||Object.assign({tech_id:isB()?(ftech||T[0]?.id):ME.id,date:iso(today()),category:'Carburant',montant:'',litres:'',station:'',immat:'',km:'',path:'',bon_id:null},preset||{});
  const ro=t&&!isB();
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>${t?'Ticket':'Scanner un ticket'}</h2>${e.bon_id&&bonNum(e.bon_id)?`<p class="note" style="margin-top:0">Lié au bon N° ${bonNum(e.bon_id)}</p>`:''}
  ${t?(e.path?`<img src="${esc(purl('tickets',e.path))}" alt="Ticket" style="max-width:100%;max-height:60vh;display:block;margin:0 auto 12px">`:''):scanUI('Prendre la photo du ticket')}
  ${t&&cptOf(e)?`<p class="f" style="margin:0 0 4px">Photo du compteur</p><img src="${esc(purl('tickets',cptOf(e)))}" alt="Compteur kilométrique" style="max-width:100%;max-height:50vh;display:block;margin:0 auto 12px">`:t&&isFuel(e)&&!e.km?'<p class="mailko">Pas de photo du compteur pour ce ticket.</p>':''}
  <form id="tkf" class="grid pen"><fieldset ${ro?'disabled':''} style="display:contents">
   <label class="f">Technicien<select id="tt" ${isB()?'':'disabled'}>${(isB()?T:[ME]).map(x=>`<option value="${x.id}" ${x.id===e.tech_id?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label>
   <div class="f tkcar" style="grid-column:1/-1"><span>Payé avec</span><div class="seg tkcs" role="group" aria-label="Carte">${CARTES.map(([k,l])=>`<button type="button" data-tkc="${k}" aria-pressed="${e.carte===k}">${l}</button>`).join('')}</div></div>
   <label class="f">Type de dépense<select id="tc">${CATS.map(c=>`<option ${c===(e.category||'Carburant')?'selected':''}>${c}</option>`).join('')}</select></label>
   <label class="f">Date<input id="td" type="date" value="${esc(e.date)}" required></label>
   <label class="f abe">N° du BE / chantier<input id="tbe" value="${esc(e.be||'')}" maxlength="60" placeholder="ex. BE 2412-018"></label>
   ${isB()?`<label class="f">Montant TTC (€)<input id="tm" inputmode="decimal" value="${esc(num(e.montant)?e.montant:'')}" placeholder="à lire sur la photo"></label>
   <label class="f fuel">Litres<input id="tl" inputmode="decimal" value="${esc(e.litres||'')}"></label>
   <label class="f">Magasin / station<input id="ts" value="${esc(e.station)}" maxlength="60"></label>`
   // technicien : montant, litres et station se lisent sur la photo du ticket, il n'a rien à taper
   :`<input type="hidden" id="tm" value="${esc(e.montant||'')}"><input type="hidden" id="tl" value="${esc(e.litres||'')}"><input type="hidden" id="ts" value="${esc(e.station||'')}">`}
   <label class="f fuel">Immatriculation<input id="ti" value="${esc(e.immat)}" maxlength="12"></label>
   <label class="f fuel">Kilomètres au compteur${t?'':' <b>(obligatoire)</b>'}<input id="tkm" inputmode="numeric" value="${esc(e.kmc??'')}" placeholder="ex. 128450" maxlength="8"></label>
   ${t?(e.km&&!cptOf(e)?`<label class="f fuel">Kilométrage noté (ancien ticket)<input value="${esc(e.km)}" disabled></label>`:''):`<div class="f fuel cptf"><span>Photo du compteur kilométrique <b>(obligatoire)</b></span><label class="btn-y cptb">📷 Photographier le compteur<input type="file" id="tcf" accept="image/*" capture="environment" hidden></label><span class="note">Prenez la photo maintenant, compteur bien lisible. Une ancienne photo n'est pas acceptée.</span><div id="tcp" class="tcp"></div></div>`}</fieldset>
   <div class="row" style="grid-column:1/-1;justify-content:space-between">${t&&isB()?`<button type="button" class="btn-r" data-dtk="${t.id}">Supprimer</button>`:'<span></span>'}${ro?'':'<button class="btn-k" type="submit">Enregistrer</button>'}</div>
  </form>`);
  const sync=()=>{const f=$('tc').value==='Carburant';document.querySelectorAll('#tkf .fuel').forEach(x=>x.style.display=f?'':'none');document.querySelectorAll('#tkf .abe').forEach(x=>x.style.display=$('tc').value==='Achat BE'?'':'none')};
  $('tc').onchange=sync;sync();
  let car=e.carte||null;const csync=()=>{const p=isPat($('tt').value);document.querySelector('#tkf .tkcar').style.display=p?'':'none';document.querySelectorAll('#tkf [data-tkc]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tkc===car)))};
  document.querySelectorAll('#tkf [data-tkc]').forEach(b=>b.onclick=ev=>{ev.preventDefault();if(ro)return;car=b.dataset.tkc;csync()});$('tt').addEventListener('change',csync);csync();
  if(!t){bindScan();const orig=$('tf').onchange;$('tf').onchange=ev=>{const f=ev.target.files[0];if(f&&!fresh(f)){ev.target.value='';toast('Cette photo est ancienne : prenez le ticket en photo maintenant.');return}tkAt=new Date();return orig(ev)}}
  let cpt=null,tkAt=null,cptAt=null;
  if(!t)$('tcf').onchange=async ev=>{const f=ev.target.files[0];ev.target.value='';if(!f)return;
    // anti-triche : la photo doit venir d'être prise (pas une vieille photo de la galerie)
    if(!fresh(f)){cpt=null;$('tcp').innerHTML='';toast('Cette photo est ancienne : prenez le compteur en photo maintenant.');return}
    try{const im=await loadImg(f);cptAt=new Date();const cv=stamp(toCanvas(im,1600,0),cptAt,tname($('tt').value)||ME.name,'Compteur');cpt=await blobOf(cv,.8);$('tcp').innerHTML=`<img src="${URL.createObjectURL(cpt)}" alt="Compteur">`;$('tcp').insertAdjacentHTML('beforeend','<span class="ok">✓ Photo du compteur prise</span>')}catch(er){toast("Impossible de lire cette image.")}};
  $('tkf').onsubmit=ev=>{ev.preventDefault();
    if(!t&&!scanSrc){toast("Prenez d'abord la photo du ticket.");return}
    if(isPat($('tt').value)&&!car){toast('Choisissez la carte : Visa ou American Express.');return}
    const kmv=parseInt(String($('tkm').value).replace(/\D/g,''),10);
    if(!t&&$('tc').value==='Carburant'&&!(kmv>0)){toast('Notez les kilomètres affichés au compteur.');$('tkm').focus();return}
    if(!t&&$('tc').value==='Carburant'&&!cpt){toast('Prenez aussi la photo du compteur kilométrique.');$('tcf').closest('label').scrollIntoView({block:'center'});return}
    busy(ev.submitter,async()=>{
      const f=$('tc').value==='Carburant';
      const row={tech_id:$('tt').value,category:$('tc').value,date:$('td').value,montant:num($('tm').value),litres:f?num($('tl').value):0,station:$('ts').value.trim(),immat:f?$('ti').value.trim().toUpperCase():'',be:$('tc').value==='Achat BE'?$('tbe').value.trim():'',carte:isPat($('tt').value)?car:null,...(f&&kmv>0?{kmc:kmv}:(t&&f?{kmc:null}:{}))};
      if(t){await must(sb.from('tickets').update(row).eq('id',t.id))}
      else{const blob=await blobOf(stamp($('scv'),tkAt||new Date(),tname(row.tech_id)||ME.name,'Ticket'),.78);const path=row.tech_id+'/'+rid()+'.jpg';
        const {error}=await sb.storage.from('tickets').upload(path,blob,{contentType:'image/jpeg'});if(error)throw error;
        row.path=path;row.bon_id=e.bon_id||null;URLS['tickets/'+path]=URL.createObjectURL(blob);
        if(f&&cpt){const cp=row.tech_id+'/'+rid()+'-compteur.jpg';const r2=await sb.storage.from('tickets').upload(cp,cpt,{contentType:'image/jpeg'});if(r2.error)throw r2.error;row.compteur=cp;URLS['tickets/'+cp]=URL.createObjectURL(cpt)}
        let ins;try{ins=await must(sb.from('tickets').insert(row).select('id').single())}
        catch(er){if(!row.compteur||!/compteur/.test(er.message||''))throw er;
          // colonne pas encore créée dans Supabase : on garde la photo du compteur dans le champ km
          const r3={...row,km:'photo:'+row.compteur};delete r3.compteur;ins=await must(sb.from('tickets').insert(r3).select('id').single())}
        mailIt({ticket_id:ins.id}).then(r=>{const L=r.lu;toast(L&&L.montant?`Lu sur le ticket : ${eur(L.montant)}${L.litres?' · '+String(L.litres).replace('.',',')+' L':''}${L.station?' · '+L.station:''}`:'Ticket envoyé par mail à '+r.to);if(L&&L.montant){const x=TK.find(y=>y.id===ins.id);if(x)Object.assign(x,L);if(['frais','equipe','accueil'].includes(V))render()}}).catch(er=>toast('Ticket enregistré, mail non envoyé : '+er.message))}
      if(V!=='bon')month=row.date.slice(0,7);close();await refreshTickets();render();toast('Ticket enregistré');
    });
  };
}

/* ========= BL (bons de livraison) scannés par les techniciens ========= */
let BLS=[];
async function loadBL(){
  const [y,m]=month.split('-').map(Number);
  BLS=await must(sb.from('bls').select('*').gte('date',month+'-01').lt('date',iso(new Date(y,m,1))).order('date',{ascending:false}).order('created_at',{ascending:false}));
  await signUrls('tickets',BLS.flatMap(l=>l.pages||[]));
}
function blCard(l){const p=(l.pages||[])[0];
  return `<button type="button" class="tk" data-bl="${l.id}">${p?`<img src="${esc(purl('tickets',p))}" alt="BL" loading="lazy">`:'<img alt="">'}<div><b>${esc(l.fournisseur||'BL')}</b>${l.numero?'<br>N° '+esc(l.numero):''}<br>${esc(tname(l.tech_id))} · ${fd(l.date)}<br><span class="note">${(l.pages||[]).length} page${(l.pages||[]).length>1?'s':''}${l.mailed_at?' · ✉ envoyé':''}</span></div></button>`}
function vBL(){
  const [y,mo]=month.split('-').map(Number);const mname=monF.format(new Date(y,mo-1,1));
  const L=BLS.filter(l=>!isB()||!ftech||l.tech_id===ftech);
  const prev=iso(new Date(y,mo-2,1)).slice(0,7),next=iso(new Date(y,mo,1)).slice(0,7);
  return `<div class="b6 b6v">${b6head(`${cap(mname)} · ${L.length} BL`,isB()?'BL scannés':'Mes BL',`<button type="button" class="b6btn ic" data-month="${prev}" aria-label="Mois précédent">←</button><button type="button" class="b6btn ic" data-month="${next}" aria-label="Mois suivant">→</button><button type="button" class="b6btn lime" data-act="newbl">${ic('camera')}Scanner un BL</button>`)}
  ${isB()?techTabs("Toute l'équipe"):''}
  <p class="note">Bons de livraison des fournisseurs : chaque BL scanné part tout de suite par mail à l'exploitation.</p>
  <section class="b6card b6pad"><div class="tks">${L.map(blCard).join('')||'<p class="note" style="margin:0">Aucun BL ce mois-ci.</p>'}</div></section></div>`;
}
function blForm(l){
  const T=techs();
  if(l){const ro=!isB();
    open(`<button class="x" type="button" data-act="close">Fermer</button><h2>BL ${esc(l.fournisseur||'')}</h2>
    ${(l.pages||[]).map((p,i)=>`<p class="note" style="margin:0 0 4px">Page ${i+1}</p><img src="${esc(purl('tickets',p))}" alt="BL page ${i+1}" style="max-width:100%;max-height:70vh;display:block;margin:0 auto 12px">`).join('')}
    <div style="display:grid;grid-template-columns:auto 1fr;gap:6px 14px;font-size:15px"><span class="note">Technicien</span><b>${esc(tname(l.tech_id))}</b><span class="note">Date</span><span>${fd(l.date)}</span><span class="note">Fournisseur</span><span>${esc(l.fournisseur||'—')}</span><span class="note">N° du BL</span><span>${esc(l.numero||'—')}</span>${l.note?`<span class="note">Remarque</span><span>${esc(l.note)}</span>`:''}<span class="note">Mail</span><span>${l.mailed_at?'envoyé le '+esc(dtF.format(new Date(l.mailed_at))):'pas encore envoyé'}</span></div>
    <div class="row" style="justify-content:space-between;margin-top:12px">${ro?'<span></span>':`<button type="button" class="btn-r" data-dbl="${l.id}">Supprimer</button>`}<button type="button" data-blm="${l.id}">✉ Renvoyer par mail</button></div>`);
    return}
  const pages=[];
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>Scanner un BL</h2>
  <p class="note" style="margin-top:0">Prenez chaque page du bon de livraison en photo, puis « Ajouter cette page ». Recommencez s'il y a plusieurs pages.</p>
  ${scanUI('Prendre la page en photo',1)}
  <div class="row" style="justify-content:space-between;margin-bottom:12px"><span id="blcount" class="note">0 page ajoutée</span><button type="button" class="btn-y" id="bladd">Ajouter cette page</button></div>
  <div id="blpv" class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:12px"></div>
  <form id="blf" class="grid pen">
   <label class="f">Technicien<select id="blt" ${isB()?'':'disabled'}>${(isB()?T:[ME]).map(x=>`<option value="${x.id}" ${x.id===(isB()?(ftech||T[0]?.id):ME.id)?'selected':''}>${esc(x.name)}</option>`).join('')}</select></label>
   <label class="f">Date<input id="bld" type="date" value="${iso(today())}" required></label>
   <label class="f">Fournisseur<input id="blfo" maxlength="80" placeholder="ex. Rexel, Cedeo…"></label>
   <label class="f">N° du BL<input id="bln" maxlength="40"></label>
   <label class="f" style="grid-column:1/-1">Remarque (chantier, client…)<input id="blno" maxlength="500"></label>
   <div class="row" style="grid-column:1/-1;justify-content:flex-end"><button class="btn-k" type="submit">Enregistrer et envoyer</button></div>
  </form>`);
  bindScan();
  const cnt=()=>{$('blcount').textContent=pages.length+' page'+(pages.length>1?'s':'')+' ajoutée'+(pages.length>1?'s':'')};
  $('bladd').onclick=async()=>{if(!scanSrc){toast("Prenez d'abord la page en photo.");return}
    if(pages.length>=20){toast('20 pages au maximum.');return}
    const blob=await blobOf($('scv'),.8);pages.push(blob);
    $('blpv').insertAdjacentHTML('beforeend',`<img src="${URL.createObjectURL(blob)}" alt="Page ${pages.length}" style="height:80px;border:1px solid var(--rule)">`);
    scanSrc=null;scanQ=null;if($('scn'))$('scn').innerHTML='';$('spv').innerHTML='<span class="note" style="padding:16px">Page ajoutée. Photographiez la suivante, ou remplissez le bas et enregistrez.</span>';cnt();toast('Page ajoutée')};
  $('blf').onsubmit=ev=>{ev.preventDefault();
    busy(ev.submitter,async()=>{
      // la page encore à l'écran, pas encore ajoutée, est gardée aussi
      if(scanSrc&&$('scv'))pages.push(await blobOf($('scv'),.8));
      if(!pages.length){toast("Prenez d'abord le BL en photo.");return}
      const tid=$('blt').value,paths=[];
      for(const b of pages){const path=tid+'/bl-'+rid()+'.jpg';const {error}=await sb.storage.from('tickets').upload(path,b,{contentType:'image/jpeg'});if(error)throw error;URLS['tickets/'+path]=URL.createObjectURL(b);paths.push(path)}
      const row={tech_id:tid,date:$('bld').value,fournisseur:$('blfo').value.trim(),numero:$('bln').value.trim(),note:$('blno').value.trim(),pages:paths};
      const ins=await must(sb.from('bls').insert(row).select('id').single());
      mailIt({bl_id:ins.id}).then(r=>{toast('BL envoyé par mail à '+r.to);if(V==='bl')loadBL().then(render)}).catch(er=>toast('BL enregistré, mail non envoyé : '+er.message));
      month=row.date.slice(0,7);close();await loadBL();render();toast('BL enregistré');
    });
  };
}

/* ========= Équipe (compte exploitation) ========= */
const tsF=new Intl.DateTimeFormat('fr-FR',{hour:'2-digit',minute:'2-digit'});
const dayLongF=new Intl.DateTimeFormat('fr-FR',{weekday:'long',day:'numeric',month:'long'});
const sentDay=b=>b.sent_at?iso(new Date(b.sent_at)):b.date;
const sentBons=()=>BN.filter(b=>b.status!=='brouillon');
const tkSum=l=>l.reduce((s,t)=>s+num(t.montant),0);
const cptOf=t=>t.compteur||(String(t.km||'').startsWith('photo:')?t.km.slice(6):'');
const bonNum=id=>{const b=bon(id);return b?nb(b.num):''};
let eqDay=iso(today()),tDay=null;
function bonRow(b){
  return `<button type="button" class="rrow" data-bon="${b.id}"><span class="rn">N° ${nb(b.num)}</span><span class="rc"><b>${esc(b.cli.rs||'Client ?')}</b><small>${esc([kname(b.kind),isFact(b)?b.mat.design:'',b.sent_at?'reçu à '+tsF.format(new Date(b.sent_at)):''].filter(Boolean).join(' · '))}${PH.length?'':''}</small></span><span class="tag ${b.status}">${STATUS[b.status]}</span><span class="num">${money(b)}</span></button>`;
}
function tkCard(t){
  return `<button type="button" class="tk" data-tk="${t.id}">${t.path?`<img src="${esc(purl('tickets',t.path))}" alt="Ticket" loading="lazy">`:'<img alt="">'}<div><b>${num(t.montant)?eur(num(t.montant)):'Montant sur la photo'}</b>${isFuel(t)&&num(t.litres)?' · '+num(t.litres).toFixed(1)+' L':''}<br>${esc(t.category||'Carburant')}${t.be?' · '+esc(t.be):''}${t.carte?' · '+(t.carte==='amex'?'Amex':'Visa'):''}<br>${esc(tname(t.tech_id))} · ${fd(t.date)}${isFuel(t)&&cptOf(t)?'<br><span class="note">📷 compteur</span>':''}${t.bon_id&&bonNum(t.bon_id)?`<br><span class="note">Bon N° ${bonNum(t.bon_id)}</span>`:''}</div></button>`;
}
/* ========= Tickets patron : cartes Visa et American Express ========= */
const CARTES=[['visa','Carte Visa'],['amex','American Express']];
const isPat=id=>!!(PROF.find(p=>p.id===id)||{}).patron;
const pats=()=>PROF.filter(p=>p.patron);
function vPatron(){
  const own=!isB();const [y,mo]=month.split('-').map(Number);const mname=monF.format(new Date(y,mo-1,1));
  const prev=iso(new Date(y,mo-2,1)).slice(0,7),next=iso(new Date(y,mo,1)).slice(0,7);
  const P=pats();const L=TK.filter(t=>own?t.tech_id===ME.id:isPat(t.tech_id));
  const tot=l=>l.reduce((s,t)=>s+num(t.montant),0);
  const sec=[...CARTES,['','Sans carte']].map(([k,l])=>({k,l,list:L.filter(t=>(t.carte||'')===k)})).filter(x=>x.k||x.list.length);
  const scan=P.length===1||own?CARTES.map(([k,l])=>`<button type="button" class="b6btn ${k==='visa'?'pri':'lime'}" data-tkscan="${k}">${ic('camera')}Scanner · ${l}</button>`).join(''):'';
  return `<div class="b6 b6v b6pat">${b6head(`${cap(mname)} · ${L.length} ticket${L.length>1?'s':''}${!own&&P.length?' · '+P.map(p=>esc(p.name)).join(', '):''}`,own?'Mes tickets':'Tickets patron',`<button type="button" class="b6btn ic" data-month="${prev}" aria-label="Mois précédent">←</button><button type="button" class="b6btn ic" data-month="${next}" aria-label="Mois suivant">→</button><button type="button" class="b6btn" data-tkpdf="" ${L.length?'':'disabled'}>⬇ Exporter tout en PDF</button>`)}
  ${scan?`<div class="pscan">${scan}</div>`:''}
  ${!own&&!P.length?'<p class="note">Aucun compte patron défini.</p>':''}
  <div class="pcards">${sec.map(x=>`<section class="b6card pcard pc-${x.k||'none'}"><div class="pch"><div><span class="pcl">${x.l}</span><b>${eur(tot(x.list))}</b><small>${x.list.length} ticket${x.list.length>1?'s':''}</small></div>${x.k?`<button type="button" class="b6btn" data-tkpdf="${x.k}" ${x.list.length?'':'disabled'}>⬇ PDF</button>`:''}</div>
   <div class="tks">${x.list.map(tkCard).join('')||'<p class="note" style="margin:0">Aucun ticket ce mois-ci.</p>'}</div></section>`).join('')}</div></div>`;
}
let PDFP=null;
function loadPdfLib(){if(window.PDFLib)return Promise.resolve();if(PDFP)return PDFP;
  PDFP=new Promise((res,rej)=>{const s=document.createElement('script');s.src='lib/pdf-lib.min.js?v='+APPV;s.onload=()=>res();s.onerror=()=>{PDFP=null;rej(new Error('Export PDF indisponible : vérifiez la connexion.'))};document.head.appendChild(s)});return PDFP}
async function ticketsPdf(list,title,file){
  if(!list.length){toast('Aucun ticket à exporter.');return}
  await loadPdfLib();const {PDFDocument,StandardFonts,rgb}=window.PDFLib;
  const doc=await PDFDocument.create();const F=await doc.embedFont(StandardFonts.Helvetica),FB=await doc.embedFont(StandardFonts.HelveticaBold);
  const ok=new Map();const san=x=>[...String(x??'')].map(c=>{if(!ok.has(c)){try{F.encodeText(c);ok.set(c,true)}catch(e){ok.set(c,false)}}return ok.get(c)?c:(c==='\u2019'?"'":'')}).join('');
  const W=595.28,H=841.89,M=40,navy=rgb(.106,.153,.278),mute=rgb(.42,.45,.5),line=rgb(.86,.87,.88);
  const txt=(p,x,y,t,o={})=>p.drawText(san(t),{x,y,size:o.s||10,font:o.b?FB:F,color:o.c||rgb(.1,.1,.12)});
  const L=[...list].sort((a,b)=>(a.date||'').localeCompare(b.date||''));
  const carL=k=>(CARTES.find(c=>c[0]===k)||[,''])[1];
  const total=L.reduce((s,t)=>s+num(t.montant),0);
  // page récapitulative
  let p=doc.addPage([W,H]);p.drawRectangle({x:0,y:H-70,width:W,height:70,color:navy});
  txt(p,M,H-38,'Lucky Installations',{s:16,b:1,c:rgb(1,1,1)});txt(p,M,H-56,title,{s:11,c:rgb(.85,.88,.95)});
  let y=H-100;txt(p,M,y,`${L.length} ticket${L.length>1?'s':''} · total TTC ${eur(total)}`,{s:12,b:1});y-=14;
  const byC={};L.forEach(t=>{const k=t.carte?carL(t.carte):'';if(k)byC[k]=(byC[k]||0)+num(t.montant)});
  if(Object.keys(byC).length){txt(p,M,y,Object.entries(byC).map(([k,v])=>k+' : '+eur(v)).join('   ·   '),{s:10,c:mute});y-=14}
  y-=12;const cols=[[M,'Date'],[M+62,'Personne'],[M+150,'Type'],[M+260,'Magasin / station'],[M+400,'Carte'],[W-M,'Montant TTC']];
  const head=()=>{cols.forEach(([x,l],i)=>i===cols.length-1?txt(p,x-FB.widthOfTextAtSize(san(l),9),y,l,{s:9,b:1,c:mute}):txt(p,x,y,l,{s:9,b:1,c:mute}));y-=6;p.drawLine({start:{x:M,y},end:{x:W-M,y},thickness:.8,color:line});y-=14};
  const cut=(t,w)=>{t=san(t);while(t&&F.widthOfTextAtSize(t,9.5)>w)t=t.slice(0,-1);return t};
  head();
  L.forEach((t,i)=>{if(y<M+30){p=doc.addPage([W,H]);y=H-M;head()}
    const m=num(t.montant)?eur(num(t.montant)):'à lire sur la photo';
    [[fd(t.date),58],[tname(t.tech_id)||'',84],[(t.category||'Carburant')+(t.be?' '+t.be:''),106],[t.station||'',136],[t.carte==='amex'?'Amex':carL(t.carte),62]].forEach(([v,w],j)=>txt(p,cols[j][0],y,cut(v,w),{s:9.5}));
    txt(p,W-M-F.widthOfTextAtSize(san(m),9.5),y,m,{s:9.5});y-=6;p.drawLine({start:{x:M,y},end:{x:W-M,y},thickness:.4,color:line});y-=13});
  y-=4;const tt='Total TTC  '+eur(total);txt(p,W-M-FB.widthOfTextAtSize(san(tt),11),y,tt,{s:11,b:1});
  // une page par ticket avec la photo
  for(const t of L){if(!t.path)continue;const pg=doc.addPage([W,H]);
    txt(pg,M,H-M,`${fd(t.date)} · ${tname(t.tech_id)||''} · ${t.category||'Carburant'}${t.carte?' · '+carL(t.carte):''}`,{s:11,b:1});
    txt(pg,M,H-M-15,`${num(t.montant)?eur(num(t.montant)):'Montant sur la photo'}${t.station?' · '+t.station:''}${isFuel(t)&&num(t.litres)?' · '+num(t.litres).toFixed(1)+' L':''}${t.be?' · '+t.be:''}`,{s:10,c:mute});
    try{const r=await fetch(purl('tickets',t.path));const buf=new Uint8Array(await r.arrayBuffer());
      const img=buf[0]===0x89?await doc.embedPng(buf):await doc.embedJpg(buf);
      const mw=W-2*M,mh=H-2*M-40,k=Math.min(mw/img.width,mh/img.height,1.6);
      pg.drawImage(img,{x:(W-img.width*k)/2,y:H-M-30-img.height*k,width:img.width*k,height:img.height*k})}
    catch(e){txt(pg,M,H-M-50,'Photo du ticket indisponible.',{s:10,c:mute})}}
  return savePdf(await doc.save(),file,title);
}
async function savePdf(bytes,file,title){
  const blob=new Blob([bytes],{type:'application/pdf'});const fl=new File([blob],file,{type:'application/pdf'});
  if(navigator.canShare&&navigator.canShare({files:[fl]})&&/iP(ad|hone)|Android/.test(navigator.userAgent)){try{await navigator.share({files:[fl],title});return}catch(e){if(e&&e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);
}
function vEquipe(){
  if(isB())return b6Equipe();
  const t=today();const days=[];const e0=parse(eqDay)<addD(t,-6)?addD(parse(eqDay),6):t;for(let i=-13;i<=0;i++)days.push(addD(e0,i));
  const strip=days.map(d=>{const s=iso(d);const n=sentBons().filter(b=>sentDay(b)===s).length+TK.filter(x=>x.date===s).length;
    return `<button type="button" data-eqday="${s}" aria-pressed="${s===eqDay}" class="${s===iso(t)?'tod':''}"><small>${wdF.format(d)}</small><b>${d.getDate()}</b><small>${n?n+' reçu'+(n>1?'s':''):'—'}</small></button>`}).join('');
  const T=techs();
  const dayBons=sentBons().filter(b=>sentDay(b)===eqDay),dayTk=TK.filter(x=>x.date===eqDay);
  const cards=T.map(p=>{
    const bs=dayBons.filter(b=>b.tech_id===p.id),tk=dayTk.filter(x=>x.tech_id===p.id);
    const js=JB.filter(j=>j.tech_id===p.id&&onDay(j,eqDay)),done=js.filter(j=>{const s=jobStatus(j);return s==='envoye'||s==='traite'}).length;
    const mon=tkSum(TK.filter(x=>x.tech_id===p.id)),bud=p.budget!=null?num(p.budget):null,pct=bud?mon/bud*100:0;
    return `<button type="button" class="tcard" data-tech="${p.id}"><span class="th"><span class="av">${esc(p.name[0]||'?')}</span><b>${esc(p.name)}</b></span>
     <span class="tbig"><b>${bs.length}</b> rapport${bs.length>1?'s':''} reçu${bs.length>1?'s':''}</span>
     <span class="tl">${js.length?`${done}/${js.length} intervention${js.length>1?'s':''} du jour terminée${done>1?'s':''}`:'Aucune intervention prévue'}</span>
     <span class="tl">Dépenses du jour : <b>${eur(tkSum(tk))}</b>${tk.length?' ('+tk.length+' ticket'+(tk.length>1?'s':'')+')':''}</span>
     <span class="tl">Mois : <b>${eur(mon)}</b>${bud?' sur '+eur(bud):''}</span>${bud?`<span class="bm"><i style="width:${Math.min(100,pct).toFixed(1)}%" class="${pct>100?'over':pct>80?'warn':''}"></i></span>`:''}
     <span class="more">Voir le détail →</span></button>`}).join('');
  const todo=BN.filter(b=>b.status==='envoye').sort((a,b)=>(b.sent_at||'').localeCompare(a.sent_at||''));
  return `<div class="head"><div><h1>Équipe</h1><p>${cap(dayLongF.format(parse(eqDay)))} · ${dayBons.length} rapport${dayBons.length>1?'s':''} et ${dayTk.length} ticket${dayTk.length>1?'s':''} reçus</p></div></div>
  ${(()=>{const A=facAlerts();const L=[];if(A.late.length)L.push(`💶 ${A.late.length} facture${A.late.length>1?'s':''} en retard de paiement`);if(A.old.length)L.push(`⏳ ${A.old.length} dossier${A.old.length>1?'s':''} Métro pas clôturé${A.old.length>1?'s':''} depuis plus de 15 jours`);
    return L.length?`<button type="button" class="falert fbtn" data-go="facs">${L.join(' · ')} <span>Voir →</span></button>`:''})()}
  ${eqMode==='mois'?calMonth(eqDay,(s,out)=>{const nb=sentBons().filter(b=>sentDay(b)===s).length,nt=TK.filter(x=>x.date===s).length,nj=JB.filter(j=>onDay(j,s)).length;
    return `<button type="button" class="cd${out?' out':''}${s===iso(t)?' tod':''}${s===eqDay?' sel':''}" data-caleq="${s}" ${s<HMIN()||s>iso(t)?'disabled':''}><b>${parse(s).getDate()}</b>${nb?`<span class="cn">${nb} rapport${nb>1?'s':''}</span>`:''}${nj?`<span class="ct opt"><i>${nj} prévue${nj>1?'s':''}</i></span>`:''}${nt&&!out?`<span class="ct opt"><i>${nt} ticket${nt>1?'s':''}</i></span>`:''}</button>`},'eq')+'<p class="note">Touchez un jour pour voir le détail de l\'équipe ce jour-là.</p>':`${shiftBtns('eq',iso(addD(parse(eqDay),-7))>=HMIN(),eqDay<iso(t),eqDay!==iso(t))}
  <div class="days" role="group" aria-label="Jour">${strip}</div>`}
  ${eqMode==='mois'?'':`<div class="tcards">${cards||'<p class="note">Aucun technicien.</p>'}</div>`}
  <h2 style="margin-top:24px">À traiter <small class="note">${todo.length} rapport${todo.length>1?'s':''} envoyé${todo.length>1?'s':''} par l'équipe</small></h2>
  <div class="rlist">${todo.map(b=>bonRow(b).replace('<span class="rc">',`<span class="rt">${esc(tname(b.tech_id))}<small>${fd(sentDay(b))}</small></span><span class="rc">`)).join('')||'<p class="note">Rien à traiter pour l\'instant.</p>'}</div>`;
}
function vTech(){
  const p=PROF.find(x=>x.id===cur);if(!p)return '<p>Technicien introuvable.</p>';
  const [y,mo]=month.split('-').map(Number);
  const bs=sentBons().filter(b=>b.tech_id===p.id&&sentDay(b).slice(0,7)===month);
  const enc=BN.filter(b=>b.tech_id===p.id&&b.status==='brouillon');
  const tk=TK.filter(x=>x.tech_id===p.id);
  const mon=tkSum(tk),bud=p.budget!=null?num(p.budget):null;
  const ca=bs.reduce((s,b)=>s+ttcOf(b),0);
  const map={};
  bs.forEach(b=>{const d=sentDay(b);(map[d]=map[d]||{b:[],t:[]}).b.push(b)});
  tk.forEach(x=>{(map[x.date]=map[x.date]||{b:[],t:[]}).t.push(x)});
  const dlist=Object.keys(map).sort().reverse();
  if(!tDay||!map[tDay])tDay=dlist[0]||null;
  const sel=tDay?map[tDay]:null;
  const byCat=CATS.map(c=>({c,v:tkSum(tk.filter(t=>(t.category||'Carburant')===c))})).filter(x=>x.v>0).sort((a,b)=>b.v-a.v);
  const mxc=Math.max(1,...byCat.map(x=>x.v));
  const prev=iso(new Date(y,mo-2,1)).slice(0,7),next=iso(new Date(y,mo,1)).slice(0,7);
  const kp=(l,v,x='')=>`<div class="b6card b6k${x}"><span>${l}</span><b>${v}</b></div>`;
  return `<div class="b6 b6tf">${b6head(`<button type="button" class="b6back" data-go="equipe">← Équipe</button> · ${cap(monF.format(new Date(y,mo-1,1)))}`,`<span class="b6tfn">${b6av(p.id)}${esc(p.name)}</span>`,`<button type="button" class="b6btn ic" data-month="${prev}" aria-label="Mois précédent">${ic('back')}</button><span class="b6chip on">${cap(new Intl.DateTimeFormat('fr-FR',{month:'long'}).format(new Date(y,mo-1,1)))}</span><button type="button" class="b6btn ic" data-month="${next}" aria-label="Mois suivant">${ic('chev')}</button>`)}
  <div class="b6ks">${kp('Rapports envoyés',bs.length)}${kp('À traiter',bs.filter(b=>b.status==='envoye').length,bs.some(b=>b.status==='envoye')?' b6kw':'')}${kp('Total TTC des bons',eur(ca))}${kp('Dépenses carte',`${eur(mon)}${bud?` <small>sur ${eur(bud)}</small>`:''}`)}</div>
  ${enc.length?`<div class="b6card b6pad b6mut">${enc.length} bon${enc.length>1?'s':''} en cours, pas encore envoyé${enc.length>1?'s':''}.</div>`:''}
  <div class="b6tfg"><section class="b6card b6pad"><h3 class="b6h">Dépenses cumulées du mois</h3><div class="fig" id="cum"></div><p class="note legend"><span class="lg cur"></span>Ce mois <span class="lg prv"></span>Mois précédent${bud?' <span class="lg bud"></span>Budget':''}</p></section>
   <section class="b6card b6pad"><h3 class="b6h">Par type de dépense</h3>${byCat.length?`<div class="bars">${byCat.map(x=>`<div class="br"><span>${esc(x.c)}</span><div class="tr"><i style="width:${(x.v/mxc*100).toFixed(1)}%"></i></div><span class="num">${eur(x.v)}</span></div>`).join('')}</div>`:'<p class="note">Aucune dépense ce mois-ci.</p>'}</section></div>
  ${b6h('Jour par jour')}
  ${dlist.length?`<div class="b6tfd"><div class="b6tfl">${dlist.map(d=>`<button type="button" class="b6card" data-tday="${d}" aria-pressed="${d===tDay}"><b>${cap(dayLongF.format(parse(d)))}</b><span>${map[d].b.length} rapport${map[d].b.length>1?'s':''} · ${eur(tkSum(map[d].t))} de dépenses</span></button>`).join('')}</div>
   <section class="b6card b6pad b6tfs"><h3 class="b6h">${cap(dayLongF.format(parse(tDay)))}</h3>
    <h4>Rapports (${sel.b.length})</h4><div class="rlist">${sel.b.map(bonRow).join('')||'<p class="note">Aucun rapport ce jour.</p>'}</div>
    <h4>Dépenses (${sel.t.length}) · ${eur(tkSum(sel.t))}</h4><div class="tks">${sel.t.map(tkCard).join('')||'<p class="note">Aucune dépense ce jour.</p>'}</div></section></div>`
  :'<p class="note">Aucun rapport ni dépense ce mois-ci.</p>'}</div>`;
}

/* ========= Catalogue des produits ========= */
// Analyse d'une liste collée : « CODE désignation PRIX [MARGE ACHAT] TVA [UNITÉ] » (une fiche peut tenir sur plusieurs lignes)
function parseCatalogue(text){
  const UNITS={u:'U',h:'h',m:'m','m3':'m³',ml:'ml',kg:'kg',l:'L'};
  const TVAS=[20,10,5.5,2.1,0];
  const isNum=t=>/^\d+(?:[.,]\d+)?$/.test(t);
  const val=t=>parseFloat(t.replace(',','.'));
  const entries=[];let cur=null;
  for(const raw of String(text).normalize('NFKC').split(/\r?\n/)){
    const line=raw.trim();
    const m=/^(\d{5,8})\s+(.*)$/.exec(line);
    if(m){cur={code:m[1],lines:[m[2]]};entries.push(cur)}
    else if(cur&&line)cur.lines.push(line);
  }
  const out=[],warn=[];
  for(const e of entries){
    // la ligne qui porte les prix est la dernière
    let toks=e.lines.join(' \n ').split(/ +/).filter(Boolean);
    let unite='U';
    const last=toks[toks.length-1];
    if(last&&!isNum(last)&&UNITS[last.toLowerCase()]&&toks.length>1&&isNum(toks[toks.length-2]||'')){unite=UNITS[last.toLowerCase()];toks.pop()}
    // un prix collé au mot précédent : « service150 »
    const t1=toks[toks.length-1];
    if(t1&&isNum(t1)){
      let k=toks.length-1;while(k>0&&isNum(toks[k-1]))k--;
      const before=toks[k-1];
      const g=before&&/^(.*[A-Za-zÀ-ÿ]{4,})(\d+(?:[.,]\d+)?)$/.exec(before);
      if(g){toks.splice(k-1,1,g[1],g[2])}
    }
    let block=[];
    while(toks.length&&isNum(toks[toks.length-1]))block.unshift(val(toks.pop()));
    let tva=20,prix=null,achat=null;
    if(block.length>=2&&TVAS.includes(block[block.length-1])){tva=block.pop()}
    const back=n=>{const r=block.splice(0,block.length-n);toks.push(...r.map(x=>String(x).replace('.',',')))};
    if(block.length>=3){const [v,mg,a]=block.slice(-3);if(a>0&&Math.abs(a*(1+mg/100)-v)<=Math.max(0.6,v*0.01)){prix=v;achat=a;back(3)}}
    if(prix==null&&block.length>=2){const [v,a]=block.slice(-2);if(v===a){prix=v;achat=a;back(2)}}
    if(prix==null&&block.length>=3&&block[block.length-2]>1000&&block[block.length-1]<=1){prix=block[0];block=[];warn.push(e.code)}
    if(prix==null&&block.length===2&&block[1]<=1&&block[0]>1){prix=block[0];block=[]}
    if(prix==null&&block.length){prix=block[block.length-1];back(1)}
    if(prix==null)warn.push(e.code);
    const txt=toks.join(' ').split(' \n ');
    let designation=txt[0].replace(/\s+/g,' ').replace(/\s*Caractéristiques$/i,'').replace(/^[-\s]+|[-\s]+$/g,'').trim();
    const description=txt.slice(1).map(s=>s.trim()).filter(Boolean).join('\n').replace(/^\n|\n$/g,'');
    if(designation.length>160){const d=designation;designation=d.slice(0,160).replace(/\s+\S*$/,'')+'…'}
    out.push({code:e.code,designation:designation||('Article '+e.code),description,unite,tva,prix_ht:prix,prix_achat:achat});
  }
  return {items:out,warn};
}

let catFor='lignes',catQ='';
const catMatch=(c,q)=>{const t=(c.code+' '+c.designation).toLowerCase();return q.toLowerCase().split(/\s+/).filter(Boolean).every(w=>t.includes(w))};
function catList(q,act){
  const l=CAT.filter(c=>c.actif!==false&&(!q||catMatch(c,q))).slice(0,60);
  return l.map(c=>`<button type="button" class="catr" ${act}="${esc(c.code)}"><span class="cc">${esc(c.code)}</span><span class="cn">${esc(c.designation)}</span>${isB()?`<span class="cp">${PRIX[c.code]&&PRIX[c.code].prix_ht!=null?eur(num(PRIX[c.code].prix_ht)):'—'}</span>`:''}</button>`).join('')||'<p class="note">Aucun article trouvé.</p>';
}
function catPick(target){
  catFor=target;
  if(!CAT.length){open(`<button class="x" type="button" data-act="close">Fermer</button><h2>Catalogue vide</h2><p>Le bureau doit d'abord importer la liste des produits (Réglages → Catalogue).</p>`);return}
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>Ajouter depuis le catalogue</h2>
  <input type="search" id="catq" placeholder="Chercher : armoire, vitrine, 279115…" autocomplete="off" style="margin-bottom:10px">
  <div class="catl-list" id="catres">${catList('','data-pick')}</div>`);
  const i=$('catq');i.focus();i.oninput=()=>{$('catres').innerHTML=catList(i.value,'data-pick')};
}
function addFromCat(code){
  const b=bon(cur),c=catOf(code);
  if(String(catFor).startsWith('fac:')){close();return facAddCat(+catFor.slice(4),code)}
  if(catFor==='pf'){const b0=bon(cur);if(b0&&c){const P=PRIX[c.code];pfDoc(b0).lines.push({ref:c.code,des:c.designation,q:1,unit:/h/i.test(c.unite)?'h':'U',pu:P?num(P.prix_ht):0,tva:num(c.tva)||num(S.tva)||20});pfSave(b0);toast('Ajouté : '+c.designation.slice(0,40))}return}
  if(!b||!c||locked(b))return;
  if(catFor==='beq'){const ix=b.be.equip.findIndex(p=>!p.nom&&!p.code);const p=Object.assign(blankEq(),{nom:c.designation,code:c.code});if(ix>=0)b.be.equip[ix]=p;else b.be.equip.push(p);touchBon();render();return toast('Ajouté : '+c.designation.slice(0,40))}
  if(catFor==='prod'){const ix=b.liv.produits.findIndex(p=>!p.nom&&!p.code);const p=Object.assign(blankProd(),{nom:c.designation,code:c.code});if(ix>=0)b.liv.produits[ix]=p;else b.liv.produits.push(p)}
  else b.lignes.push({code:c.code,ref:c.code,des:c.designation,q:'1',pu:''});
  touchBon();toast('Ajouté : '+c.designation.slice(0,40));
}
function vCatalogue(){
  if(!isB())return '<p>Réservé au bureau.</p>';
  const l=CAT.filter(c=>!catQ||catMatch(c,catQ));
  const noP=CAT.filter(c=>!PRIX[c.code]||PRIX[c.code].prix_ht==null).length;
  return `<div class="b6 b6cat">${b6head(`<button type="button" class="b6back" data-go="reglages">← Réglages</button> · les prix ne sont visibles que par le bureau`,'Catalogue des produits',`<button type="button" class="b6btn" data-act="catimport">${ic('up')}Importer une liste</button><button type="button" class="b6btn lime" data-act="catnew">${ic('plus')}Article</button>`)}
  <div class="b6ks b6k3"><div class="b6card b6k"><span>Articles</span><b>${CAT.length}</b></div><div class="b6card b6k${noP?' b6kw':''}"><span>Sans prix</span><b>${noP}</b></div><div class="b6card b6k"><span>Actifs</span><b>${CAT.filter(c=>c.actif!==false).length}</b></div></div>
  <label class="b6srch">${ic('search')}<input type="search" id="catq2" placeholder="Chercher un article ou un code…" value="${esc(catQ)}" aria-label="Chercher un article"></label>
  <section class="b6card b6tw"><table class="b6tbl"><thead><tr><th>Code</th><th>Désignation</th><th>Unité</th><th class="num">Prix HT</th><th class="num">Achat HT</th><th class="num">Marge</th></tr></thead><tbody>
  ${l.slice(0,400).map(c=>{const p=PRIX[c.code]||{};const v=p.prix_ht!=null?num(p.prix_ht):null,a=p.prix_achat!=null?num(p.prix_achat):null;
   return `<tr class="click${c.actif===false?' off':''}" data-cat="${esc(c.code)}"><td class="b6mut"><b>${esc(c.code)}</b></td><td><b>${esc(c.designation)}</b></td><td>${c.unite?`<span class="b6pill b6-gray">${esc(c.unite)}</span>`:''}</td><td class="num">${v!=null?eur(v):'<span class="b6pill b6-warn">Prix ?</span>'}</td><td class="num b6mut">${a!=null?eur(a):''}</td><td class="num">${v!=null&&a?`<span class="b6pill b6-ok">${Math.round((v-a)/a*100)} %</span>`:''}</td></tr>`}).join('')||'<tr><td colspan="6" class="b6mut">Catalogue vide : utilisez « Importer une liste ».</td></tr>'}
  </tbody></table></section></div>`;
}
function catForm(c){
  const p=c?PRIX[c.code]||{}:{};c=c||{code:'',designation:'',description:'',unite:'U',tva:20,actif:true};
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>${c.code?'Article '+esc(c.code):'Nouvel article'}</h2>
  <form id="cf" class="grid">
   <label class="f">Code<input id="cfc" value="${esc(c.code)}" ${c.code?'readonly':''} required maxlength="20"></label>
   <label class="f">Unité<input id="cfu" value="${esc(c.unite)}" maxlength="6"></label>
   <label class="f" style="grid-column:1/-1">Désignation<input id="cfd" value="${esc(c.designation)}" required maxlength="200"></label>
   <label class="f" style="grid-column:1/-1">Description (facultatif)<textarea id="cfx" maxlength="2000">${esc(c.description||'')}</textarea></label>
   <label class="f">Prix de vente HT (€)<input id="cfp" value="${p.prix_ht!=null?esc(String(p.prix_ht).replace('.',',')):''}" inputmode="decimal"></label>
   <label class="f">Prix d'achat HT (€)<input id="cfa" value="${p.prix_achat!=null?esc(String(p.prix_achat).replace('.',',')):''}" inputmode="decimal"></label>
   <label class="f">TVA (%)<input id="cft" value="${esc(c.tva)}" inputmode="decimal"></label>
   <label class="f"><span class="types"><label><input type="checkbox" id="cfo" ${c.actif!==false?'checked':''}>Proposé aux techniciens</label></span></label>
   <div class="row" style="grid-column:1/-1;justify-content:space-between">${c.code?`<button type="button" class="btn-r" data-dcat="${esc(c.code)}">Supprimer</button>`:'<span></span>'}<button class="btn-k" type="submit">Enregistrer</button></div>
  </form>`);
  $('cf').onsubmit=e=>{e.preventDefault();busy(e.submitter,async()=>{
    const code=$('cfc').value.trim();if(!/^[\w.-]{1,20}$/.test(code)){toast('Code invalide');return}
    const pv=$('cfp').value.trim(),pa=$('cfa').value.trim();
    await must(sb.from('catalogue').upsert({code,designation:$('cfd').value.trim(),description:$('cfx').value.trim(),unite:$('cfu').value.trim()||'U',tva:num($('cft').value),actif:$('cfo').checked}));
    await must(sb.from('catalogue_prix').upsert({code,prix_ht:pv?num(pv):null,prix_achat:pa?num(pa):null}));
    close();await loadCat();render();toast('Article enregistré')})};
}
function catImport(){
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>Importer une liste</h2>
  <p class="note" style="margin-top:0">Collez la liste telle quelle : une fiche par article, « code désignation prix … TVA unité ». Les articles déjà présents sont mis à jour, les autres sont ajoutés.</p>
  <textarea id="cil" style="min-height:220px;font-family:ui-monospace,monospace;font-size:13px" placeholder="931192 FORFAIT R600 50 20 U&#10;931088 TABLE D'ENTREE 145 20 U"></textarea>
  <div class="row" style="justify-content:space-between;margin-top:10px"><span id="cis" class="note"></span><span class="row"><button type="button" id="cia">Vérifier</button><button type="button" class="btn-k" id="cig" disabled>Importer</button></span></div>
  <div id="cip" class="catl-list" style="margin-top:10px"></div>`);
  let res=null;
  $('cia').onclick=()=>{res=parseCatalogue($('cil').value);$('cig').disabled=!res.items.length;
    $('cis').innerHTML=`<b>${res.items.length}</b> article${res.items.length>1?'s':''} reconnu${res.items.length>1?'s':''}${res.warn.length?` · <span style="color:var(--red)">${res.warn.length} à vérifier : ${res.warn.map(esc).join(', ')}</span>`:''}`;
    $('cip').innerHTML=res.items.slice(0,200).map(c=>`<div class="catr"><span class="cc">${esc(c.code)}</span><span class="cn">${esc(c.designation)}</span><span class="cp">${c.prix_ht!=null?eur(c.prix_ht):'—'}</span></div>`).join('')};
  $('cig').onclick=ev=>busy(ev.currentTarget,async()=>{if(!res)return;
    for(let i=0;i<res.items.length;i+=200){const ch=res.items.slice(i,i+200);
      await must(sb.from('catalogue').upsert(ch.map(c=>({code:c.code,designation:c.designation,description:c.description,unite:c.unite,tva:c.tva}))));
      const pr=ch.filter(c=>c.prix_ht!=null||c.prix_achat!=null).map(c=>({code:c.code,prix_ht:c.prix_ht,prix_achat:c.prix_achat}));
      if(pr.length)await must(sb.from('catalogue_prix').upsert(pr))}
    close();await loadCat();render();toast(res.items.length+' articles importés')});
}

/* ========= Réglages ========= */
function entSave(){later('ents',async()=>{const {error}=await sb.from('settings').update({entrepots:ENTS().filter(e=>e.nom||e.email)}).eq('id',1);if(error)toast(/entrepots/.test(error.message)?'Lancez le fichier SQL « programme » dans Supabase pour enregistrer les entrepôts.':errMsg(error))})}
let SVG=null;
function svgLoad(){SVG={wait:1};sb.rpc('sauvegardes_liste').then(({data,error})=>{SVG=error?{err:error.message}:(data||[]);if(V==='reglages')render()})}
function svgList(){if(!SVG){svgLoad();return '<p class="note">Chargement…</p>'}if(SVG.wait)return '<p class="note">Chargement…</p>';if(SVG.err)return `<p class="mailko">Sauvegardes indisponibles : ${esc(SVG.err)}</p>`;if(!SVG.length)return '<p class="note">Aucune sauvegarde pour l\'instant.</p>';
  return `<div class="svl">${SVG.map(x=>{const dt=new Date(x.created_at);return `<div class="svr"><span><b>${dt.toLocaleDateString('fr-FR',{weekday:'short',day:'numeric',month:'short',year:'numeric'})}</b> à ${dt.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})} · ${x.auto?'automatique':'manuelle'} · ${Math.max(1,Math.round(x.taille/1024))} Ko</span><button type="button" data-svdl="${x.id}">⬇ Télécharger</button></div>`}).join('')}</div>`}
let PUSHW=null;
function pushWho(){
  if(PUSHW===null){PUSHW=[];sb.from('push_subs').select('user_id').then(({data})=>{PUSHW=[...new Set((data||[]).map(x=>x.user_id))];if(V==='reglages')render()});return ''}
  const T=techs();const on=T.filter(x=>PUSHW.includes(x.id)),off=T.filter(x=>!PUSHW.includes(x.id));
  return `<p class="note" style="margin:10px 0 0">🔔 Notifications activées : <b>${on.length?on.map(x=>esc(x.name)).join(', '):'personne pour l\'instant'}</b>${off.length?`<br>Pas encore activées : ${off.map(x=>esc(x.name)).join(', ')} (l'appli leur demande d'autoriser à la prochaine ouverture, elle reste bloquée sinon)`:''}</p>`;
}
/* ========= Mon compte (techniciens) : téléphone et adresse mail ========= */
let MEMAIL='';
function vCompte(){
  if(!MEMAIL)Promise.resolve().then(()=>sb.auth.getSession()).then(({data})=>{MEMAIL=data?.session?.user?.email||'';const e=$('cmail');if(e&&!e.value)e.value=MEMAIL}).catch(()=>{});
  return `<div class="b6 b6rg b6cpt">${b6head(esc(ME.name),'Mon compte')}`+b6sheets(`
  <div class="sheetf"><div class="side">TÉLÉPHONE</div><div class="sec"><label class="f">Mon numéro de portable<input id="ctel" type="tel" inputmode="tel" autocomplete="tel" value="${esc(ME.tel||'')}" placeholder="06 12 34 56 78"></label>
  <p class="note" style="margin:4px 0 10px">Il est donné aux clients dans les messages envoyés par le bureau, pour qu'ils puissent vous joindre. Les SMS que vous envoyez depuis l'application partent de votre téléphone.</p>
  <button type="button" class="btn-k" data-act="ctelsave">Enregistrer le numéro</button></div></div>
  <div class="sheetf" style="margin-top:14px"><div class="side">MAIL</div><div class="sec"><label class="f">Mon adresse mail (pour me connecter et recevoir les rappels)<input id="cmail" type="email" autocomplete="email" value="${esc(MEMAIL)}" placeholder="prenom@exemple.fr"></label>
  <p class="note" style="margin:4px 0 10px">Après le changement, un mail de confirmation arrive sur la nouvelle adresse : cliquez sur le lien dedans pour valider. Tant que ce n'est pas validé, l'ancienne adresse reste active.</p>
  <button type="button" class="btn-k" data-act="cmailsave">Changer l'adresse mail</button><p id="cmst" class="note"></p></div></div>`)+`<button type="button" class="b6btn b6danger b6out" data-act="logout">Se déconnecter</button></div>`;
}
/* sections « à bandeau latéral » → cartes de la nouvelle DA */
const SFL={MAIL:['mail','Mails'],COPIES:['users','Copies automatiques'],PENNYLANE:['euro','Pennylane'],HEURES:['clock','Rappel des heures'],'ENTREPÔTS':['build','Entrepôts'],CATALOGUE:['box','Catalogue'],FACTURATION:['receipt','Facturation'],TARIFS:['euro','Tarifs'],SAUVEGARDES:['file','Sauvegardes'],'ÉQUIPE':['users','Équipe'],'TÉLÉPHONE':['phone','Mon portable']};
const b6sheets=h=>h.replace(/<div class="sheetf"( style="[^"]*")?><div class="side">([^<]+)<\/div>/g,(m,st,x)=>{const [k,l]=SFL[x.trim()]||['file',cap(x.trim().toLowerCase())];return `<div class="b6card b6pad b6sf" id="rg-${fold(x).replace(/[^a-z]/g,'')}"><h3 class="b6h"><span class="b6sfi">${ic(k)}</span>${l}</h3>`});
function vReglages(){
  const R=(l,k,im)=>`<label class="f">${l}<input data-set="${k}" value="${esc(S[k])}" ${im?`inputmode="${im}"`:''}></label>`;
  const H=`
  <div class="sheetf"><div class="side">MAIL</div><div class="sec"><div class="grid"><label class="f">Adresse mail de l'entreprise (reçoit chaque bon envoyé et chaque ticket)<input type="email" multiple data-set="email" value="${esc(S.email)}" placeholder="exploitation@…"></label><label class="f">Copie de TOUS les mails envoyés par l'appli (rapports, mails aux clients, programmes, relances, rappels)<input type="email" multiple data-set="copie_globale" value="${esc(S.copie_globale??'exploitation@lucky-installations.fr')}" placeholder="exploitation@lucky-installations.fr"></label></div><p class="note" style="margin-bottom:0">Chaque bon envoyé part par mail avec son PDF, ses photos, ses pages scannées et ses tickets. Chaque nouveau ticket part aussi par mail avec sa photo. Plusieurs adresses : séparez-les par une virgule.</p><div class="row" style="margin-top:10px"><button type="button" data-act="testmail">Envoyer un mail d'essai</button><span id="mailst"></span></div></div></div>
  <div class="sheetf"><div class="side">COPIES</div><div class="sec"><p style="margin:0 0 10px">Adresses mises <b>automatiquement en copie</b> du mail de chaque rapport envoyé, selon son type (ex. vos contacts SAV Métro). Séparez plusieurs adresses par des virgules. Sur chaque rapport, on peut décocher une copie ou en ajouter une.</p>
   <div class="grid">${KINDS.map(([k])=>`<label class="f">Copie des ${k==='metro'?'bons SAV Métro':k==='lucky'?'bons SAV Lucky':k==='lrms'?'rapports LRMS':k==='be'?'rapports Bureau d\'études':k==='previsite'?'rapports de prévisite':'PV de réception Métro'}<input type="text" inputmode="email" data-copy="${k}" value="${esc(COPIES()[k]||'')}" placeholder="adresse1@…, adresse2@…"></label>`).join('')}</div>
   <p style="margin:14px 0 6px"><b>Rapport envoyé au client final</b> (SAV Métro et SAV Lucky) : à l'envoi, le client reçoit aussi son rapport en PDF (une seule fois), s'il a un email dans sa fiche. Le technicien peut le décocher sur un rapport. Les rapports LRMS et les PV ne sont jamais envoyés au client.</p>
   <div class="row">${KINDS.filter(([k])=>k==='metro'||k==='lucky').map(([k])=>`<label class="cbl"><input type="checkbox" data-envc="${k}" ${ENVC()[k]===false?'':'checked'}> ${esc(kname(k))}</label>`).join('')}</div></div></div>
  <div class="sheetf"><div class="side">PENNYLANE</div><div class="sec"><p style="margin:0 0 8px">Le bouton « 📤 Envoyer à Pennylane » d'une facture du mois la crée dans Pennylane <b>en brouillon</b>, avec le client et toutes les lignes ; vous la vérifiez et la finalisez dans Pennylane.</p>
   <p class="note" style="margin:0 0 10px">Pour l'activer : dans Pennylane, Paramètres → Connectivité → Développeurs, générez un jeton d'API avec les droits « clients » et « factures clients » (lecture et écriture). Puis dans Supabase → Edge Functions → Secrets, ajoutez un secret nommé <b>PENNYLANE_API_KEY</b> avec ce jeton. Ne l'envoyez jamais par message.</p>
   <button type="button" data-act="pltest">Tester la connexion</button><div id="plst"></div></div></div>
  <div class="sheetf"><div class="side">HEURES</div><div class="sec"><label class="cbl"><input type="checkbox" data-rappel="1" ${S.rappel_heures===false?'':'checked'}> <span><b>Rappel des heures</b> : chaque technicien qui a travaillé dans la journée et n'a pas rempli ses heures (arrivée et fin) reçoit un mail à 16h (du lundi au vendredi), puis <b>une notification sur son téléphone à 19h30</b> : « Bonjour …, merci de nous envoyer les heures de la journée. » À 19h30, il reçoit aussi une notification s'il a oublié d'envoyer un rapport d'une intervention de son programme (7 derniers jours).</span></label>${pushWho()}</div></div>
  <div class="sheetf"><div class="side">ENTREPÔTS</div><div class="sec"><p style="margin:0 0 10px">Les entrepôts qui reçoivent le programme par mail (ex. Métro Mulhouse, Métro Colmar). Le nom doit correspondre à celui tapé dans « Créer un programme ».</p>
   ${ENTS().map((e,i)=>`<div class="entr"><input data-entf="${i}|nom" value="${esc(e.nom)}" placeholder="Nom (ex. Métro Mulhouse)" aria-label="Nom de l'entrepôt"><input type="email" data-entf="${i}|email" value="${esc(e.email)}" placeholder="adresse@mail.fr (plusieurs : séparez par des virgules)" aria-label="Email de l'entrepôt"><button type="button" data-entdel="${i}" aria-label="Supprimer">✕</button></div>`).join('')}
   <button type="button" data-entadd="1">+ Ajouter un entrepôt</button></div></div>
  <div class="sheetf"><div class="side">CATALOGUE</div><div class="sec"><p style="margin:0 0 10px">${CAT.length} article${CAT.length>1?'s':''} : les techniciens voient les références et les désignations, <b>jamais les prix</b>.</p><button type="button" class="btn-k" data-go="catalogue">Ouvrir le catalogue</button></div></div>
  <div class="sheetf"><div class="side">FACTURATION</div><div class="sec"><p style="margin:0 0 10px">Informations de l'entreprise reprises sur les préfactures et dans les fichiers de facturation électronique.</p>
   <div class="grid">${[['nom','Raison sociale'],['forme','Forme juridique et capital (ex. SAS au capital de 1 000 €)'],['siret','SIRET'],['tva','N° de TVA intracommunautaire (FR…)'],['adresse','Adresse'],['cp','Code postal'],['ville','Ville'],['email','Email de facturation'],['tel','Téléphone'],['iban','IBAN'],['bic','BIC'],['delai','Délai de paiement (jours)']].map(([k,l])=>`<label class="f">${l}<input data-soc="${k}" value="${esc(SOC()[k]??(k==='nom'?CO.name:k==='delai'?'30':''))}"></label>`).join('')}</div>
   <div class="grid" style="margin-top:10px">${[['penalites','Mention pénalités de retard','pmd'],['recouvrement','Mention indemnité de recouvrement (40 €)','pmt'],['escompte','Mention escompte','aab']].map(([k,l,m])=>`<label class="f">${l}<textarea data-soc="${k}" rows="2">${esc(pfMentions()[m])}</textarea></label>`).join('')}</div></div></div>
  <div class="sheetf"><div class="side">TARIFS</div><div class="sec"><p style="margin:0 0 10px">Métro et Lucky ne sont pas facturés pareil : chaque bon prend les tarifs de son type (bon Métro → tarifs Métro, bon SAV Lucky → tarifs Lucky). Montants en € HT.</p>
   <div class="tgrid"><div></div><b>Métro</b><b>Lucky</b>
   ${[['z1','Forfait diagnostic zone 1'],['z2','Forfait diagnostic zone 2'],['z3','Forfait diagnostic zone 3'],['taux',"Taux horaire main d'œuvre"],['km','Hors zone : prix au km'],['fl_a3','Recharge fluide R290 / R600a (forfait)'],['fl','Recharge autres fluides : jusqu\'à 1 kg (au-delà, au prorata du poids)']].map(([k,l])=>`<span>${l}</span>${['metro','lucky'].map(t=>`<input data-tarif="${t}|${k}" value="${esc(S.tarifs&&S.tarifs[t]&&S.tarifs[t][k]!=null?S.tarifs[t][k]:S[k])}" inputmode="decimal" aria-label="${l} ${t==='metro'?'Métro':'Lucky'}">`).join('')}`).join('')}
   </div>
   <div class="grid" style="margin-top:12px">${R('TVA (%)','tva','decimal')}</div></div></div>
  <div class="sheetf"><div class="side">SAUVEGARDES</div><div class="sec"><p style="margin:0 0 10px">Une copie complète des données (clients, bons, interventions, heures, factures, dépenses, catalogue…) est faite <b>automatiquement chaque dimanche</b> ; les 8 dernières sont gardées. Téléchargez-en une de temps en temps et rangez-la sur un ordinateur ou une clé USB. Les photos restent dans le stockage Supabase.</p>
   ${svgList()}
   <div class="row" style="margin-top:10px"><button type="button" class="btn-k" data-act="svnow">Sauvegarder maintenant</button></div></div></div>
  <div class="sheetf"><div class="side">ÉQUIPE</div><div class="sec"><h3 style="margin-bottom:8px">Budget mensuel carte entreprise</h3><p class="note" style="margin-top:0">Chaque technicien voit son budget et ce qu'il a déjà dépensé. Laissez vide pour ne pas fixer de budget.</p>
  <div class="grid">${techs().map(p=>`<label class="f">${esc(p.name)} (€ par mois)<input data-budget="${p.id}" value="${esc(p.budget??'')}" inputmode="decimal" placeholder="Pas de budget"></label>`).join('')||'<p class="note">Aucun technicien pour l\'instant.</p>'}</div>
  <h3 style="margin:22px 0 8px">Comptes de l'équipe</h3><p class="note" style="margin-top:0">Le prénom affiché dans l'application, et le rôle : un technicien ne voit que ses propres interventions, bons et dépenses ; le bureau voit tout.</p>
  <div class="team">${[...PROF].sort((x,y)=>x.name.localeCompare(y.name,'fr')).map(p=>`<div class="tm"><input data-pname="${p.id}" value="${esc(p.name)}" aria-label="Prénom" maxlength="40"><select data-prole="${p.id}" ${p.id===ME.id?'disabled title="Vous ne pouvez pas changer votre propre rôle"':''} aria-label="Rôle"><option value="tech" ${p.role==='tech'?'selected':''}>Technicien</option><option value="bureau" ${p.role==='bureau'?'selected':''}>Bureau</option></select><button type="button" data-pwd="${p.id}" title="Changer le mot de passe de ${esc(p.name)}">🔑 Mot de passe</button></div>`).join('')}</div>
  <p class="note">Mot de passe oublié : appuyez sur « 🔑 Mot de passe » à côté de la personne et choisissez-en un nouveau.</p><p class="note">Pour ajouter quelqu'un : Supabase → Authentication → Users → Add user, avec son adresse mail et un mot de passe, en cochant « Auto Confirm User ». Il apparaît ici à sa création ; corrigez son prénom si besoin.</p></div></div>`;
  const body=b6sheets(H),secs=[...body.matchAll(/id="(rg-[a-z]+)"><h3 class="b6h"><span class="b6sfi">(<svg[\s\S]*?<\/svg>)<\/span>([^<]+)<\/h3>/g)];
  return `<div class="b6 b6rg">${b6head('Visible uniquement par le bureau','Réglages','<span class="sv" id="sv"></span>')}<div class="b6rgw"><nav class="b6card b6rgn" aria-label="Rubriques">${secs.map((m,n)=>`<button type="button" data-rgjump="${m[1]}"${n?'':' class="on"'}>${m[2]}${m[3]}</button>`).join('')}</nav><div class="b6rgc">${body}</div></div></div>`;
}
/* ========= Créer un programme (bureau) ========= */
const PLT=['08:00','10:00','13:30','15:30'];
let PL=null;
function plLoad(){if(PL)return PL;try{PL=JSON.parse(localStorage.getItem('lucky-plan')||'null')}catch(e){}
  if(!PL||!PL.rows){const t=today(),dw=(t.getDay()+6)%7;PL={tech:'',start:iso(addD(t,dw===0?0:7-dw)),days:5,rows:{},notify:true,ents:true}}return PL}
// plusieurs gars sur le même programme : P.techs (le premier = P.tech)
const plTechs=()=>{const P=plLoad();if(!Array.isArray(P.techs))P.techs=P.tech?[P.tech]:[];P.techs=P.techs.filter(id=>techs().some(t=>t.id===id));P.tech=P.techs[0]||'';return P.techs};
const plWho=()=>plTechs().map(tname).join(' + ');
function plSave(){try{localStorage.setItem('lucky-plan',JSON.stringify(PL))}catch(e){}}
function plDates(){const P=plLoad();const out=[];for(let i=0;i<P.days;i++)out.push(iso(addD(parse(P.start),i)));return out}
function plRows(dt){const P=plLoad();if(!P.rows[dt])P.rows[dt]=PLT.map(time=>({time,cq:'',client_id:'',type:'Hors garantie',defaut:'',entrepot:''}));return P.rows[dt]}
const MAILRE=/^[^\s@,;]+@[^\s@,;]+\.[a-z]{2,}$/i;
const mails=x=>String(x||'').split(/[;,\s]+/).map(e=>e.trim()).filter(e=>MAILRE.test(e));
const ENVC=()=>S.envoi_client&&typeof S.envoi_client==='object'?S.envoi_client:{};
const COPIES=()=>S.copies&&typeof S.copies==='object'?S.copies:{};
let CCG=null; // entrepôt ouvert dans la liste des copies
// --- bas du rapport (photos, envoi du mail, dépenses) : même présentation pour le bureau et les techniciens ---
const rxH=(icn,t,sub='',right='')=>`<div class="rxh"><span class="rxi">${ic(icn)}</span><div><b>${t}</b>${sub?`<small>${sub}</small>`:''}</div>${right}</div>`;
function rxPhotos(b,photos){
  return `<section class="rxc" aria-label="Photos">${rxH('image','Photos','Rangées aussi dans la fiche du client',photos.length?`<span class="rxn">${photos.length}</span>`:'')}
  ${photos.length?`<div class="rxph">${photos.map(p=>`<figure><img src="${esc(purl('photos',p.path))}" alt="Photo" data-zoom="${esc(p.path)}" loading="lazy">${isB()?`<button type="button" data-dph="${p.id}" aria-label="Supprimer la photo">✕</button>`:''}</figure>`).join('')}</div>`:''}
  <div class="rxact"><label class="rxb pri">${ic('camera')}<span>Prendre une photo</span><input type="file" accept="image/*" capture="environment" multiple data-addph="bon"></label><label class="rxb">${ic('image')}<span>Depuis la galerie</span><input type="file" accept="image/*" multiple data-addph="bon"></label></div></section>`;
}
function rxDep(BT,lk){
  return `<section class="rxc" aria-label="Dépenses">${rxH('receipt','Dépenses','Tickets de cette intervention : pièces, carburant, péage…',BT.length?`<span class="rxn">${eur(tkSum(BT))}</span>`:'')}
  ${BT.length?`<div class="tks rxtks">${BT.map(tkCard).join('')}</div>`:''}
  ${lk?'':`<div class="rxact"><button type="button" class="rxb" data-act="bonticket">${ic('camera')}<span>Photographier un ticket</span></button></div>`}</section>`;
}
function ccBox(b){
  const pre=[...new Set([...mails(COPIES()[b.kind]),...(pvBE(b)?mails(COPIES().pv):[])])];const off=b.ccOff||[],plus=b.ccPlus||[];const can=!locked(b)||isB();
  const nOn=pre.filter(e=>!off.includes(e)).length+plus.length;
  const c=client(b.client_id);const ce=c&&mails(c.email)[0];const on=(b.kind==='metro'||b.kind==='lucky')&&ENVC()[b.kind]!==false;
  const cli=b.client_mailed_at?`<div class="rxok">${ic('ok')}<span>Rapport envoyé au client le ${fd(b.client_mailed_at.slice(0,10))}</span></div>`
    :!on?'':ce?`<label class="rxsw"><span><b>Envoyer aussi le PDF au client</b><small>${esc(ce)}</small></span><input type="checkbox" role="switch" data-noclient="1" ${b.noClient?'':'checked'} ${can?'':'disabled'}></label>`
    :b.client_id?`<p class="rxnote">Pas d'email dans la fiche client : le rapport ne lui sera pas envoyé.</p>`:'';
  const dest=`<div class="rxto"><span class="rxchip fix">${ic('mail')}<span>Exploitation${S.email&&isB()?' · '+esc(S.email):''}</span></span>
    ${pre.map(e=>`<label class="rxchip tog"><input type="checkbox" data-ccoff="${esc(e)}" ${off.includes(e)?'':'checked'} ${can?'':'disabled'}><span>${esc(e)}</span><small>copie ${esc(kname(b.kind))}</small></label>`).join('')}
    ${plus.map((e,i)=>`<span class="rxchip add"><span>${esc(e)}</span>${can?`<button type="button" data-ccdel="${i}" aria-label="Retirer ${esc(e)}">✕</button>`:''}</span>`).join('')}</div>`;
  const addp=can?(()=>{const have=new Set([...pre,...plus].map(x=>x.toLowerCase()));const sg=[];const seen=new Set();
    const addS=(e,l)=>{const k=e.toLowerCase();if(have.has(k)||seen.has(k))return;seen.add(k);sg.push([e,l])};
    ENTS().forEach(x=>mails(x.email).forEach(e=>addS(e,x.nom||'Entrepôt')));
    KINDS.forEach(([k])=>mails(COPIES()[k]).forEach(e=>addS(e,'Autres copies')));
    const G=[];sg.forEach(([e,l])=>{let g=G.find(x=>x[0]===l);if(!g)G.push(g=[l,[]]);g[1].push(e)});
    const og=G.find(g=>g[0]===CCG);
    return `<div class="rxadd"><p class="rxlab">Ajouter en copie</p>
    ${G.length?`<div class="rxents" role="group" aria-label="Entrepôts">${G.map(([l,es])=>`<button type="button" data-ccg="${esc(l)}" aria-pressed="${l===CCG}">${ic('pin')}<span>${esc(l)}</span><small>${es.length}</small></button>`).join('')}</div>
    ${og?`<div class="rxsug">${og[1].map(e=>`<button type="button" data-ccquick="${esc(e)}">${ic('plus')}<span>${esc(e)}</span></button>`).join('')}</div>`:''}`:''}
    <div class="rxin"><input type="email" id="ccnew" list="cclist" placeholder="Taper une adresse mail" autocomplete="email" aria-label="Adresse mail à ajouter en copie"><button type="button" class="rxb" data-act="ccadd">${ic('plus')}<span>Ajouter</span></button></div><datalist id="cclist">${sg.map(([e,l])=>`<option value="${esc(e)}">${esc(l)}</option>`).join('')}</datalist></div>`})():'';
  return `<section class="rxc" aria-label="Envoi du mail">${rxH('send','Envoi du mail',nOn?`À l'exploitation et ${nOn} copie${nOn>1?'s':''}`:"À l'exploitation")}
  <div class="rxcc"><div><p class="rxlab">Destinataires</p>${dest}${cli}</div>${addp}</div>
  ${isB()&&!pre.length?`<p class="rxnote">Astuce : réglez des copies automatiques pour chaque type de rapport dans Réglages → Copies.</p>`:''}</section>`;
}
const ENTS=()=>Array.isArray(S.entrepots)?S.entrepots:[];
const entMail=n=>{const e=ENTS().find(x=>fold(x.nom)===fold(n));return e?e.email:''};
const plCli=c=>c?`${esc(c.rs)}${c.ville?' · '+esc(c.ville):''}${c.code?` <span class="cc">${esc(c.code)}</span>`:''}`:'';
function vPlan(){
  if(!isB())return '<p>Réservé au bureau.</p>';
  const P=plLoad();const T=techs();const ds=plDates();
  const filled=ds.reduce((s,d)=>s+plRows(d).filter(r=>r.client_id||r.cq.trim()).length,0);
  return `<div class="b6 b6plan">${b6head('Remplissez la semaine d’un technicien en une fois, puis envoyez : il la voit tout de suite dans « Mon programme »','Créer un programme')}<div class="b6grid"><div class="b6col">
  <div class="plbar b6card">
   <div class="f"><span class="flab">Programme de</span><div class="plt">${(plTechs(),'')}${T.map(t=>`<button type="button" data-pltech="${t.id}" aria-pressed="${P.techs.includes(t.id)}"><span class="av">${esc(t.name[0]||'?')}</span>${esc(t.name)}</button>`).join('')||'<span class="note">Aucun technicien</span>'}</div><span class="note" style="margin-top:4px">Ils tournent ensemble ? Touchez 2 ou 3 gars : chacun aura le même programme.</span></div>
   <label class="f">À partir du<input type="date" id="plstart" value="${esc(P.start)}"></label>
   <label class="f">Nombre de jours<select id="pldays">${[1,2,3,4,5,6,7,10,14].map(n=>`<option ${n===P.days?'selected':''}>${n}</option>`).join('')}</select></label>
  </div>
  <p class="note">Dans la case client, tapez le <b>n° client</b> ou le nom, puis touchez la bonne fiche. Les lignes laissées vides sont ignorées. Votre brouillon reste enregistré sur cet appareil tant qu'il n'est pas envoyé (sauf les pièces jointes : joignez-les juste avant d'envoyer).</p>
  ${ds.map(dt=>{const rows=plRows(dt);const ex=JB.filter(j=>onDay(j,dt)&&j.tech_id===P.tech).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
   const fl=rows.filter(r=>r.client_id||r.cq.trim()),tms=fl.map(r=>r.time).filter(Boolean).sort();
   return `<section class="plday b6card b6pad"><div class="b6row b6sb"><h3>${cap(longF.format(parse(dt)))}</h3><small class="b6mut">${fl.length?fl.length+' intervention'+(fl.length>1?'s':'')+(tms.length?' · '+tms[0].slice(0,5)+(tms.length>1?' → '+tms[tms.length-1].slice(0,5):''):''):'rien de prévu'}</small></div>
   ${ex.length?`<p class="note plex">Déjà prévu : ${ex.map(j=>`${esc(j.time||'')} ${esc(client(j.client_id)?.rs||'?')}`).join(' · ')}</p>`:''}
   <div class="plrows">${rows.map((r,i)=>{const c=client(r.client_id);const k=dt+'|'+i;return `<div class="plr${c?' ok':''}${!c&&!r.cq.trim()&&r.defaut.trim()?' b6w':''}${c&&!c.adresse?' b6w':''}">
     <input type="time" data-pl="${k}|time" value="${esc(r.time)}" aria-label="Heure">
     <div class="plc"><input type="search" data-plc="${k}" value="${esc(c?c.rs:r.cq)}" placeholder="N° client ou nom" autocomplete="off" aria-label="Client"><div class="plsug" id="pls-${k.replace('|','-')}">${c?`<span class="plok">✓ ${plCli(c)}${c.adresse?' — '+esc(c.adresse):''}</span>`:(r.cq.trim()?'<span class="note">Nouveau client : sa fiche sera créée</span>':'')}</div></div>
     <select data-pl="${k}|kind" aria-label="Rapport">${JKN.map(([v,l])=>`<option value="${v}" ${v===(r.kind||'')?'selected':''}>${l}</option>`).join('')}</select>
     <select data-pl="${k}|type" aria-label="Type">${['Devis','Garantie','Hors garantie'].map(x=>`<option ${x===r.type?'selected':''}>${x}</option>`).join('')}</select>
     <input data-pl="${k}|defaut" value="${esc(r.defaut)}" placeholder="Défaut / travaux à faire" aria-label="Défaut">
     <input data-pl="${k}|entrepot" value="${esc(r.entrepot)}" placeholder="Entrepôt (ex. Métro Mulhouse)" list="entlist" aria-label="Entrepôt">
     <button type="button" class="plx" data-pldel="${k}" aria-label="Supprimer la ligne">✕</button>
     <div class="plpj">${(PLF.get(r)||[]).map((f,j)=>`<span>📎 ${esc(f.name)} <button type="button" data-plfx="${k}|${j}" aria-label="Retirer">✕</button></span>`).join('')}<label class="pjadd sm">📎 ${(PLF.get(r)||[]).length?'Autre pièce jointe':'Pièce jointe (bordereau…)'}<input type="file" data-plf="${k}" accept="application/pdf,image/*" multiple hidden></label></div></div>`}).join('')}</div>
   <div class="row"><button type="button" class="pladd" data-pladd="${dt}">+ Ajouter une intervention ce jour</button><button type="button" class="btn-y" data-plmap="${dt}">🗺️ Tournée sur la carte</button></div></section>`}).join('')}
  <datalist id="entlist"><option value="Bureau d'études">${ENTS().map(e=>`<option value="${esc(e.nom)}">`).join('')}</datalist>
  </div><div class="b6col b6stick"><section class="b6card b6pad plsend">${b6h('Avant d’envoyer')}${b6PlanChk(ds)}
   <label class="cbl"><input type="checkbox" id="plnotify" ${P.notify?'checked':''}> Prévenir automatiquement chaque client par email (quand son email est connu)</label>
   <label class="cbl"><input type="checkbox" id="plents" ${P.ents?'checked':''}> Envoyer le programme à chaque entrepôt concerné (adresses dans Réglages → Entrepôts)</label>
   <button type="button" class="btn-y big" data-act="plsend" ${P.tech&&filled?'':'disabled'}>Envoyer le programme${P.tech?' de '+esc(plWho()):''} (${filled} intervention${filled>1?'s':''})</button>
   ${P.tech?'':'<p class="note">Choisissez d\'abord le technicien en haut.</p>'}
  </section></div></div></div>`;
}
function plSug(k){
  const [dt,i]=k.split('|');const r=plRows(dt)[+i];const box=$('pls-'+dt+'-'+i);if(!box)return;
  const v=r.cq.trim();if(!v){box.innerHTML='';return}
  const byCode=CL.filter(c=>c.code&&c.code===v.replace(/\s/g,''));
  const list=byCode.length?byCode:cliFind(v,6);
  box.innerHTML=list.map(c=>`<button type="button" data-plpick="${k}|${c.id}">${plCli(c)}<small>${esc([c.adresse,c.cp].filter(Boolean).join(' '))}</small></button>`).join('')+(/^\d+$/.test(v)&&!list.length?'<span class="note">Aucun client avec ce numéro</span>':(!list.length?`<span class="note">Nouveau client : sa fiche sera créée à l'envoi${cliPrev(v)?'<br>✓ '+esc(cliPrev(v)):''}</span>`:''));
}
/* ===== type de rapport prévu pour une intervention ===== */
const JKN=[['','Rapport : auto'],['metro','Métro'],['lucky','SAV Lucky'],['lrms','LRMS livraison'],['pv','PV mise en service'],['be',"Bureau d'études"],['previsite','Prévisite']];
const jobKind=j=>j.kind||(isBE(j.entrepot)?'be':/m[eé]tro/i.test(j.entrepot||'')?'metro':'lucky');
// messages pré-écrits du bureau : demande de confirmation du rendez-vous, adaptée au type de rapport
function jobMsg(j,k){
  const t=today(),d=parse(j.date),dd=Math.round((d-t)/864e5);
  const quand=(dd===0?"aujourd'hui":dd===1?'demain, '+longF.format(d):'le '+longF.format(d))+(j.time?' vers '+j.time.slice(0,5).replace(':','h').replace(/^0/,''):'');
  const qui={lrms:'Bonjour, ici Lucky Installations, partenaire Métro, pour la livraison de votre produit.',
    metro:'Bonjour, ici Lucky Installations, technicien SAV Métro, pour l\'intervention sur votre appareil.',
    pv:'Bonjour, ici Lucky Installations, SAV Métro, pour la mise en service de vos appareils.',
    lucky:'Bonjour, ici le SAV Lucky Installations, pour l\'intervention sur votre appareil.',
    be:'Bonjour, ici Lucky Installations, pour l\'installation de votre matériel (bureau d\'études).'}[k]||'';
  const quoi=k==='lrms'?`Nous pouvons vous livrer ${quand}.`:`Nous pouvons passer chez vous ${quand}.`;
  const tp=PROF.find(p=>p.id===j.tech_id),tt=tp&&tp.tel?`\nVotre technicien : ${tp.name} (${tp.tel}).`:'';
  return `${qui}\n${quoi}${tt}\nMerci de bien vouloir nous confirmer ce rendez-vous en répondant à ce message.\nSans votre confirmation, le rendez-vous ne pourra pas être maintenu et la prestation ne sera pas réalisée.\nLucky Installations - 03 89 45 72 23`;
}
function jobMsgForm(id){
  const j=JB.find(x=>x.id===id);if(!j)return;const c=jcli(j)||{};let k=jobKind(j);
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>💬 Message au client</h2>
  <p class="note" style="margin-top:0"><b>${esc(c.rs||'')}</b> · ${esc(c.tel||'pas de téléphone')}</p>
  <div class="seg" role="group" aria-label="Type" id="jmk">${[['metro','Métro'],['lucky','SAV Lucky'],['lrms','LRMS'],['pv','PV'],['be','BE'],['previsite','Prévisite']].map(([v,l])=>`<button type="button" data-jmk="${v}" aria-pressed="${v===k}">${l}</button>`).join('')}</div>
  <textarea id="jmt" rows="9" style="width:100%;margin-top:10px;font-size:16px">${esc(jobMsg(j,k))}</textarea>
  <p class="note">Vous pouvez modifier le texte avant d'envoyer. Le SMS part depuis votre téléphone (gratuit).</p>
  <div class="row" style="justify-content:flex-end;gap:8px"><button type="button" id="jmc">📋 Copier (WhatsApp…)</button><a class="btnl btn-k" id="jms" href="#">💬 Ouvrir dans SMS</a></div>`);
  const upd=()=>{$('jms').href=smsHref(c.tel,$('jmt').value)};upd();$('jmt').oninput=upd;
  $('jmk').onclick=e=>{const b=e.target.closest('[data-jmk]');if(!b)return;e.stopPropagation();k=b.dataset.jmk;$('jmk').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('jmt').value=jobMsg(j,k);upd()};
  $('jmc').onclick=async()=>{try{await navigator.clipboard.writeText($('jmt').value);toast('Message copié')}catch(e){$('jmt').select();toast('Sélectionnez le texte et copiez-le')}};
  if(!c.tel)$('jms').classList.add('off');
}
const smsHref=(tel,txt)=>{const n=String(tel||'').split('/')[0].replace(/[^\d+]/g,'');return `sms:${n}${/iPhone|iPad|Mac/.test(navigator.userAgent)?'&':'?'}body=${encodeURIComponent(txt)}`};
const jobLine=j=>{const c=jcli(j)||{};return `${cap(wdF.format(parse(j.date)))} ${fd(j.date)} ${j.time||''} – ${c.rs||''}${c.ville?' ('+c.ville+')':''} – ${j.type||''}${j.defaut?' – '+j.defaut:''} – technicien : ${tname(j.tech_id)}`};
const cliMsg=j=>{const c=jcli(j)||{};return `Bonjour, ${CO.name} vous confirme le passage de notre technicien ${tname(j.tech_id)} le ${longF.format(parse(j.date))}${j.time?' vers '+j.time.replace(':','h'):''}${c.adresse?' ('+[c.adresse,c.ville].filter(Boolean).join(', ')+')':''}. Pour toute question : ${CO.tel.split(' - ')[0]}. Merci !`};
// notification sur le téléphone du technicien (programme envoyé, intervention ajoutée)
function notifTech(ids,mode){if(!ids.length||OFF)return;sb.functions.invoke('notif',{body:{job_ids:ids,mode}}).then(({data})=>{const L=(data&&data.sent)||[];if(!L.length)return;
  const ok=L.filter(x=>x.ok).map(x=>x.name),ko=L.filter(x=>!x.ok).map(x=>x.name);
  toast([ok.length?'🔔 Notification envoyée à '+ok.join(', '):'',ko.length?ko.join(', ')+" n'a pas encore autorisé les notifications":''].filter(Boolean).join(' · '))}).catch(()=>{})}
async function plSend(btn){
  const P=plLoad();const TT=plTechs();if(!P.tech)return toast('Choisissez le technicien');
  const items=[];const bad=[];
  for(const dt of plDates())plRows(dt).forEach((r,i)=>{if(!r.client_id&&!r.cq.trim())return;if(!r.client_id&&/^\d+$/.test(r.cq.trim()))bad.push(fd(dt)+' '+r.time+' (n° '+r.cq.trim()+')');items.push({dt,r})});
  if(bad.length)return toast('Client introuvable : '+bad.join(', ')+'. Choisissez la fiche dans la liste.');
  await busy(btn,async()=>{
    for(const it of items)if(!it.r.client_id){const c=await newCli(it.r.cq.trim());it.r.client_id=c.id}
    for(const it of items){const c=client(it.r.client_id);if(!c)continue;const d=infoIn([it.r.defaut,it.r.entrepot].join('\n'));if(!d.raw.length)continue;
      const fill={};if(!(c.adresse||c.ville)&&(d.adresse||d.ville)){fill.adresse=d.adresse||'';fill.cp=d.cp||c.cp||'';fill.ville=d.ville||''}if(!c.tel&&d.tel)fill.tel=d.tel;
      if(Object.keys(fill).length){const u=await sb.from('clients').update(fill).eq('id',c.id).select().single();if(!u.error)Object.assign(c,u.data)}
      for(const k of Object.keys(fill).length?['defaut','entrepot']:['entrepot']){let v=String(it.r[k]||'');for(const x of d.raw)v=v.replace(x,' ');it.r[k]=v.replace(/\s+/g,' ').replace(/^[\s,;:–-]+|[\s,;:–-]+$/g,'').trim()}}
    CL.sort((a,b)=>a.rs.localeCompare(b.rs,'fr'));
    await Promise.all([...new Set(items.map(it=>it.r.client_id))].map(id=>cpTimed(cliCpFix(client(id)))));
    const rows=TT.flatMap(tid=>items.map(({dt,r})=>({client_id:r.client_id,tech_id:tid,date:dt,time:r.time,type:r.type,defaut:r.defaut.trim(),entrepot:(r.entrepot||client(r.client_id)?.entrepot||'').trim(),...(r.kind?{kind:r.kind}:{}),...(TT.length>1?{equipe:TT}:{})})));
    let res=await sb.from('jobs').insert(rows).select();
    if(res.error&&/entrepot/.test(res.error.message||'')){res=await sb.from('jobs').insert(rows.map(({entrepot,...x})=>x)).select();if(!res.error)res.data.forEach((j,i)=>j.entrepot=rows[i].entrepot)}
    if(res.error)throw res.error;
    const saved=res.data;
    for(const [n,j] of saved.entries()){const fs=PLF.get(items[n%items.length].r);if(!fs||!fs.length||!j)continue;
      const pj=await pjUpload(j.id,fs);if(!pj.length)continue;const u=await sb.from('jobs').update({pj}).eq('id',j.id).select().single();if(!u.error)Object.assign(j,u.data)}
    JB=JB.concat(saved);
    for(const dt of plDates())delete P.rows[dt];plSave();
    plResult(saved.slice(0,items.length),P.notify,P.ents);
    notifTech(saved.filter(j=>notifNow(j.date)).map(j=>j.id),'prog');

  });
}
function plResult(jobs,notify,ents){
  const tech=(jobs[0]?.equipe||[]).length>1?jobs[0].equipe.map(tname).join(' + '):tname(jobs[0]?.tech_id);const ds=jobs.map(j=>j.date).sort();
  const groups={};jobs.forEach(j=>{const e=(j.entrepot||'').trim();if(e)(groups[e]=groups[e]||[]).push(j)});
  const entTxt=(e,js)=>`Bonjour,\n\nVoici le programme ${CO.name} pour ${e} :\n\n${js.map(jobLine).join('\n')}\n\nCordialement,\n${CO.name}\n${CO.tel}`;
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>✅ Programme de ${esc(tech)} envoyé</h2>
  <p>${jobs.length} intervention${jobs.length>1?'s':''} du ${fd(ds[0])} au ${fd(ds.at(-1))}. ${esc(tech)} ${/\+/.test(tech)?'les voient':'les voit'} maintenant dans « Mon programme », et vous dans le Programme.</p>
  <h3>Entrepôts</h3>${Object.keys(groups).length?Object.entries(groups).map(([e,js])=>{const em=entMail(e);return `<div class="plres"><div><b>${esc(e)}</b> · ${js.length} intervention${js.length>1?'s':''}<br><span class="note">${em?esc(em):'Adresse à ajouter dans Réglages → Entrepôts'}</span></div><div class="row">${em?`<button type="button" class="btn-k" data-plmail="ent" data-ent="${esc(e)}" data-ids="${js.map(j=>j.id).join(',')}">✉️ Envoyer</button><a class="btnl" href="mailto:${esc(em)}?subject=${encodeURIComponent('Programme '+CO.name+' – '+e)}&body=${encodeURIComponent(entTxt(e,js))}">Ouvrir dans Mail</a>`:''}</div><div class="plst" data-st="ent-${esc(e)}"></div></div>`}).join(''):'<p class="note">Aucun entrepôt indiqué sur ces interventions.</p>'}
  <h3>Clients</h3>${jobs.map(j=>{const c=jcli(j)||{};return `<div class="plres"><div><b>${esc(c.rs||'')}</b> · ${esc(fd(j.date))} ${esc(j.time||'')}<br><span class="note">${esc([c.tel,c.email].filter(Boolean).join(' · ')||'Ni téléphone ni email dans la fiche')}</span></div><div class="row">${c.email?`<button type="button" data-plmail="cli" data-ids="${j.id}">✉️ Email</button>`:''}${c.tel?`<a class="btnl" href="${esc(smsHref(c.tel,cliMsg(j)))}">💬 SMS</a>`:''}</div><div class="plst" data-st="cli-${j.id}"></div></div>`}).join('')}`,true);
  if(notify){const ids=jobs.filter(j=>client(j.client_id)?.email).map(j=>j.id);if(ids.length)plMail('cli',ids)}
  if(ents)Object.entries(groups).forEach(([e,js])=>{if(entMail(e))plMail('ent',js.map(j=>j.id),e)});
}
async function plMail(mode,ids,ent){
  const st=k=>document.querySelector(`[data-st="${CSS.escape(k)}"]`);
  const keys=mode==='ent'?['ent-'+ent]:ids.map(i=>'cli-'+i);
  keys.forEach(k=>{const e=st(k);if(e)e.textContent='Envoi…'});
  try{const r=await mailIt({programme:{mode,job_ids:ids,entrepot:ent||''}});
    (r.results||[]).forEach(x=>{const e=st(x.key);if(e)e.innerHTML=x.ok?`<span class="mailok">✉ Envoyé à ${esc(x.to)}</span>`:`<span class="mailko">${esc(x.error)}</span>`});keys.forEach(k=>{const e=st(k);if(e&&e.textContent==='Envoi…')e.textContent=''})}
  catch(e){keys.forEach(k=>{const el=st(k);if(el)el.innerHTML=`<span class="mailko">${esc(e.message)}</span>`})}
}

function plBtn(){const b=document.querySelector('[data-act=plsend]');if(!b)return;const P=plLoad();const n=plDates().reduce((s,d)=>s+plRows(d).filter(r=>r.client_id||r.cq.trim()).length,0);plTechs();b.disabled=!(P.tech&&n);b.textContent=`Envoyer le programme${P.tech?' de '+plWho():''} (${n} intervention${n>1?'s':''})`}

/* ========= Préfacturation (bureau) ========= */
// Les préfactures sont dans une table lisible UNIQUEMENT par le bureau : les techniciens ne voient jamais les prix.
let PF={};
const PFK=['lucky','lrms','metro','be'];
const PFST={brouillon:'À vérifier',prete:'Prête',exportee:'Transmise'};
const UNITS=[['U','Unité','C62'],['h','Heure','HUR'],['km','Km','KMT'],['forfait','Forfait','C62']];
const SOC=()=>S.societe&&typeof S.societe==='object'?S.societe:{};
async function loadPF(){PF={};if(!isB())return;const {data,error}=await sb.from('prefactures').select('*');if(!error)data.forEach(r=>PF[r.bon_id]=r)}
const r2=x=>Math.round((num(x)+Number.EPSILON)*100)/100;
function pfGen(b){
  const L=[];const tv=num(S.tva)||20;const cat=c=>CAT.find(x=>x.code===c);
  if(b.kind==='lrms'){
    b.liv.produits.filter(p=>p.nom.trim()).forEach(p=>{const st=[p.livre==='oui'?'livré':'',p.racc==='oui'?'raccordé':'',p.serv==='oui'?'mis en service':'',p.expl==='oui'?'explication fonctionnement':''].filter(Boolean).join(', ');
      L.push({ref:p.code||'',des:p.nom+(st?' ('+st+')':''),q:1,unit:'U',pu:p.code&&PRIX[p.code]?num(PRIX[p.code].prix_ht):0,tva:p.code&&cat(p.code)?num(cat(p.code).tva):tv})});
    if(b.liv.fourniture.trim())L.push({ref:'',des:'Fourniture : '+b.liv.fourniture.trim(),q:1,unit:'U',pu:0,tva:tv});
  }else if(b.kind==='be'){
    (b.be.equip||[]).filter(p=>String(p.nom||'').trim()).forEach(p=>{const st=[p.pose==='oui'?'livré et posé':'',p.ess==='oui'?'mis en service':''].filter(Boolean).join(', ');
      L.push({ref:p.code||'',des:p.nom+(st?' ('+st+')':''),q:1,unit:'U',pu:p.code&&PRIX[p.code]?num(PRIX[p.code].prix_ht):0,tva:p.code&&cat(p.code)?num(cat(p.code).tva):tv})});
  }else{
    b.lignes.forEach(l=>L.push({ref:l.code||l.ref||'',des:l.des||'',q:num(l.q),unit:l.code&&cat(l.code)&&/h/i.test(cat(l.code).unite)?'h':'U',pu:r2(lpu(l)),tva:l.code&&cat(l.code)?num(cat(l.code).tva):tv}));
    if(b.diag)L.push({ref:'DIAG-'+b.diag,des:'Forfait diagnostic '+b.diag.replace('Z','zone '),q:1,unit:'forfait',pu:tf(b.kind,b.diag.toLowerCase()),tva:tv});
    if(b.horsZone&&num(b.km))L.push({ref:'KM',des:'Déplacement hors zone',q:num(b.km),unit:'km',pu:tf(b.kind,'km'),tva:tv});
    const FQ=flQ(b);if(FQ)L.push({...FQ,pu:r2(FQ.pu),tva:tv});
    if(num(b.temps))L.push({ref:'MO',des:"Main d'œuvre"+(b.mat.design?' – '+b.mat.design:''),q:num(b.temps),unit:'h',pu:num(b.taux)||tf(b.kind,'taux'),tva:tv});
  }
  return L;
}
function pfNew(b){
  const c=client(b.client_id)||{};const d=iso(today());const dl=num(SOC().delai)||30;
  const ref=b.kind==='metro'?[b.metro.num&&'Bon Métro '+b.metro.num,b.metro.dossier&&'Dossier SAV '+b.metro.dossier].filter(Boolean).join(' – '):b.kind==='lrms'?(b.liv.metroDe?'Métro de '+b.liv.metroDe:''):b.kind==='be'?(b.be.dossier?'Dossier BE '+b.be.dossier:''):'';
  const note=b.kind==='be'?`Bureau d'études : installation du ${fd(b.date)}${b.be.dateFin&&b.be.dateFin!==b.date?' au '+fd(b.be.dateFin):''} – rapport N° ${nb(b.num)}${b.be.reserves?'\nRéserves : '+b.be.reserves:''}`:b.kind==='lrms'?`Livraison / installation du ${fd(b.date)} – rapport LRMS N° ${nb(b.num)}`:`Intervention du ${fd(b.date)} – bon N° ${nb(b.num)}${b.mat.design?' – '+[b.mat.design,b.mat.marque].filter(Boolean).join(' '):''}${b.mat.travaux?'\nTravaux : '+b.mat.travaux:''}`;
  return {numero:'PF-'+nb(b.num),date:d,echeance:iso(addD(parse(d),dl)),livraison:b.date,ref,note,acompte:num(b.acompte),
    buyer:{client_id:b.client_id||'',rs:b.cli.rs||c.rs||'',adresse:b.cli.adresse||c.adresse||'',cp:b.cli.cp||c.cp||'',ville:b.cli.ville||c.ville||'',siret:c.siret||'',tva:'',email:c.email||''},
    lines:pfGen(b)};
}
function pfTot(D){
  const lines=D.lines.map(l=>({...l,tot:r2(num(l.q)*num(l.pu))}));
  const ht=r2(lines.reduce((s,l)=>s+l.tot,0));const by={};
  lines.forEach(l=>{const k=String(num(l.tva));by[k]=(by[k]||0)+l.tot});
  const taxes=Object.entries(by).map(([rate,base])=>({rate:num(rate),base:r2(base),amount:r2(base*num(rate)/100)}));
  const tva=r2(taxes.reduce((s,t)=>s+t.amount,0));const ttc=r2(ht+tva);const ac=r2(D.acompte);
  return {lines,ht,taxes,tva,ttc,acompte:ac,net:r2(ttc-ac)};
}
// dossiers de préfacturation : LRMS (par entrepôt Métro), SAV Métro, SAV Lucky
const PFDIRS=[['lrms','🚚','LRMS'],['metro','🛠️','SAV Métro'],['lucky','🔧','SAV Lucky'],['be','📐',"Bureau d'études"],['tickets','🧾','Tickets'],['bl','📦','BL']];
// tickets des 6 derniers mois pour la préfacturation (triés par technicien et par mois)
let PFT=[],PFB=[];
async function loadPFT(){if(!isB())return;
  {const r=await sb.from('bls').select('*').gte('date',iso(addD(today(),-185))).order('date',{ascending:false});if(!r.error){PFB=r.data;await signUrls('tickets',PFB.flatMap(l=>l.pages||[]))}}
  const r=await sb.from('tickets').select('*').gte('date',iso(addD(today(),-185))).order('date',{ascending:false});if(!r.error){PFT=r.data;await signUrls('tickets',PFT.map(t=>t.path).filter(Boolean))}}
function vPfTickets(){
  const T=techs();const MF=new Intl.DateTimeFormat('fr-FR',{month:'long',year:'numeric'});
  const L=PFT.filter(t=>!PFE||t.tech_id===PFE);
  const chips=`<div class="pfents"><button type="button" data-pfe="" aria-pressed="${!PFE}">Toute l'équipe <small>${PFT.length}</small></button>${T.map(p=>{const x=PFT.filter(t=>t.tech_id===p.id);return `<button type="button" data-pfe="${p.id}" aria-pressed="${PFE===p.id}">${esc(p.name)} <small>${x.length}${x.length?' · '+eur(x.reduce((s,t)=>s+num(t.montant),0)):''}</small></button>`}).join('')}</div>`;
  const by={};L.forEach(t=>{const m=(t.date||'').slice(0,7);(by[m]=by[m]||[]).push(t)});
  return chips+`<div class="scroll"><table class="tbl stack"><thead><tr><th>Date</th><th>Technicien</th><th>Type</th><th>Station / magasin</th><th>Rapport lié</th><th class="num">Montant TTC</th></tr></thead><tbody>
  ${Object.entries(by).map(([m,l])=>`<tr class="pfm"><td colspan="5">${m?cap(MF.format(parse(m+'-01'))):'Sans date'}</td><td class="num">${eur(l.reduce((s,t)=>s+num(t.montant),0))}</td></tr>${l.map(t=>{const b=t.bon_id&&BN.find(x=>x.id===t.bon_id);return `<tr class="click" data-tk="${t.id}"><td data-l="Date">${fd(t.date)}</td><td data-l="Technicien">${esc(tname(t.tech_id)||'—')}</td><td data-l="Type">${esc(t.category||'Carburant')}</td><td data-l="Station">${esc(t.station||'')}</td><td data-l="Rapport">${b?`<button type="button" class="lnk" data-pf="${b.id}">N° ${nb(b.num)} ${esc(b.cli.rs||'')}</button>`:'<span class="note">—</span>'}</td><td data-l="Montant" class="num">${eur(num(t.montant))}</td></tr>`}).join('')}`).join('')||'<tr><td colspan="6" class="free">Aucun ticket sur les 6 derniers mois.</td></tr>'}
  </tbody></table></div><p class="note">Touchez un ticket pour le voir ou le corriger. Un ticket lié à un rapport (pièce achetée pour un client) peut être ajouté à sa préfacture.</p>`;
}
// BL scannés par les techniciens (6 derniers mois), triés par mois
function vPfBL(){
  const T=techs();const MF=new Intl.DateTimeFormat('fr-FR',{month:'long',year:'numeric'});
  const L=PFB.filter(l=>!PFE||l.tech_id===PFE);
  const chips=`<div class="pfents"><button type="button" data-pfe="" aria-pressed="${!PFE}">Toute l'équipe <small>${PFB.length}</small></button>${T.map(p=>{const n=PFB.filter(l=>l.tech_id===p.id).length;return `<button type="button" data-pfe="${p.id}" aria-pressed="${PFE===p.id}">${esc(p.name)} <small>${n}</small></button>`}).join('')}</div>`;
  const by={};L.forEach(l=>{const m=(l.date||'').slice(0,7);(by[m]=by[m]||[]).push(l)});
  return chips+`<div class="scroll"><table class="tbl stack"><thead><tr><th>Date</th><th>Technicien</th><th>Fournisseur</th><th>N° du BL</th><th>Remarque</th><th class="num">Pages</th></tr></thead><tbody>
  ${Object.entries(by).map(([m,l])=>`<tr class="pfm"><td colspan="5">${m?cap(MF.format(parse(m+'-01'))):'Sans date'}</td><td class="num">${l.length} BL</td></tr>${l.map(x=>`<tr class="click" data-bl="${x.id}"><td data-l="Date">${fd(x.date)}</td><td data-l="Technicien">${esc(tname(x.tech_id)||'—')}</td><td data-l="Fournisseur">${esc(x.fournisseur||'—')}</td><td data-l="N° du BL">${esc(x.numero||'—')}</td><td data-l="Remarque">${esc(x.note||'')}</td><td class="num" data-l="Pages">${(x.pages||[]).length}</td></tr>`).join('')}`).join('')||'<tr><td colspan="6" class="note">Aucun BL sur les 6 derniers mois.</td></tr>'}
  </tbody></table></div><p class="note">Touchez un BL pour voir ses pages.</p>`;
}
const PFENTS=['Colmar','Mulhouse','Strasbourg','Belfort','Chalon','Dijon','Bourg-en-Bresse'];
let PFD='lrms',PFE='';
function pfEnt(b){const j=b.job_id&&JB.find(x=>x.id===b.job_id);const c=client(b.client_id);
  if(b.cli&&b.cli.entFix&&PFENTS.includes(b.cli.entFix))return b.cli.entFix;// choisi à la main par le bureau
  const h=fold([b.liv&&b.liv.metroDe,b.cli&&b.cli.entrepot,j&&j.entrepot,c&&c.entrepot].filter(Boolean).join(' | '));
  const e=PFENTS.find(e=>h.includes(fold(e.split('-')[0])));if(e)return e;
  // sinon d'après le secteur (code postal) ; 68 : Mulhouse ou Colmar selon la ville, sinon à choisir
  const cp=String((b.cli&&b.cli.cp)||(c&&c.cp)||'').trim(),v=fold((b.cli&&b.cli.ville)||(c&&c.ville)||'');
  if(cp.startsWith('68'))return /colmar/.test(v)?'Colmar':/mulhouse/.test(v)?'Mulhouse':'';
  return ({'67':'Strasbourg','90':'Belfort','71':'Chalon','21':'Dijon','01':'Bourg-en-Bresse'})[cp.slice(0,2)]||'';}
const pfTodo=b=>{const p=PF[b.id];return !p||p._new||p.status!=='exportee'};
function vPfs(){
  if(!isB())return '<p>Réservé au bureau.</p>';
  const all=BN.filter(b=>PFK.includes(b.kind)&&b.status!=='brouillon');
  const inDir=all.filter(b=>b.kind===PFD);
  const list0=inDir.filter(b=>PFD!=='lrms'||!PFE||(PFE==='?'?!pfEnt(b):pfEnt(b)===PFE));const list=list0.filter(b=>!PFC||(PFC==='ok')===bonOk(b)).sort((a,b)=>(b.date||'').localeCompare(a.date||''));
  const mm=iso(today()).slice(0,7);
  const pfS=b=>{const p=PF[b.id];return p&&!p._new?p.status:''};
  // à chiffrer : pas encore de préfacture validée ; à corriger : contrôle KO ; prêts : préfacture prête ; transmis : exportée
  const st=l=>({ko:l.filter(b=>!bonOk(b)&&pfTodo(b)).length,todo:l.filter(b=>bonOk(b)&&pfTodo(b)&&pfS(b)!=='prete').length,ok:l.filter(b=>pfS(b)==='prete').length,exp:l.filter(b=>pfS(b)==='exportee').length});
  const dsub=k=>{if(k==='tickets'){const n=PFT.filter(t=>(t.date||'').startsWith(mm)).length;return [n,'ce mois-ci']}
    if(k==='bl'){const n=PFB.filter(l=>(l.date||'').startsWith(mm)).length;return [n,'scanné'+(n>1?'s':'')+' ce mois']}
    const x=all.filter(b=>b.kind===k),t=x.filter(pfTodo).length;return [x.length,x.length?(t?t+' à facturer':'tout est transmis'):'aucun rapport']};
  const fold=(k,l)=>{const [n,sub]=dsub(k);return `<button type="button" class="pfsd${PFD===k?' on':''}" data-pfd="${k}" aria-pressed="${PFD===k}"><span><b>${l}</b><small>${sub}</small></span><em>${n}</em></button>`};
  const entL=PFD==='lrms'?`<div class="pfse">${[['','Tous les entrepôts',inDir.length],...PFENTS.map(e=>[e,e,inDir.filter(b=>pfEnt(b)===e).length]).filter(x=>x[2]||PFE===x[0])].map(([k,l,n])=>`<button type="button" class="${PFE===k?'on':''}" data-pfe="${esc(k)}" aria-pressed="${PFE===k}"><span>${esc(l)}</span><em>${n}</em></button>`).join('')}${(()=>{const x=inDir.filter(b=>!pfEnt(b));return x.length?`<button type="button" class="q${PFE==='?'?' on':''}" data-pfe="?" aria-pressed="${PFE==='?'}"><span>Entrepôt à préciser</span><em>${x.length}</em></button>`:''})()}</div>`:'';
  const name=Object.fromEntries(PFDIRS.map(([k,,l])=>[k,l]));
  const side=`<nav class="b6card pfside" aria-label="Dossiers"><span class="b6over">Dossiers · ${monF.format(today())}</span>
   ${fold('lrms','LRMS')}${entL}<hr>${fold('metro','SAV Métro')}${fold('lucky','SAV Lucky')}${fold('be',"Bureau d'études")}<hr>${fold('tickets','Tickets')}${fold('bl','BL')}</nav>`;
  const soc=SOC();
  const right=`<button type="button" class="b6btn" data-act="pfcsvall">${ic('down')} Export CSV</button><button type="button" class="b6btn navy" data-pfexp="1">${ic('down')} Export comptable du mois</button>`;
  let body;
  if(PFD==='bl'||PFD==='tickets')body=`<div class="pfrh"><div><span class="b6over">${name[PFD]}</span><h2>${PFD==='bl'?'BL scannés':'Tickets de dépenses'}</h2></div></div><div class="b6card b6pad pfold">${PFD==='bl'?vPfBL():pfBE()+vPfTickets()}</div>`;
  else{const S=st(list0),tot=list0.length||1;let lastM='';const MF=new Intl.DateTimeFormat('fr-FR',{month:'long',year:'numeric'});
    const pill=b=>{const k=pfS(b);return `<span class="b6pill ${({brouillon:'b6-warn',prete:'b6-ok',exportee:'b6-env'})[k]||'b6-gray'}">${k?PFST[k]||k:'À préparer'}</span>`};
    const col=PFD==='lrms'&&!PFE?'Entrepôt':PFD==='be'?'Dossier BE':PFD==='lrms'?'':'Type';
    const rows=list.map(b=>{const m=(b.date||'').slice(0,7);const mh=m!==lastM?(lastM=m,`<tr class="pfm"><td colspan="${col?9:8}">${m?cap(MF.format(parse(m+'-01'))):'Sans date'}</td></tr>`):'';const p=pfS(b)?PF[b.id]:null;const t=p?pfTot(p.data):null;
      return `${mh}<tr class="click${bonOk(b)?'':' pfbad'}" data-pf="${b.id}"><td data-l="Choisir"><input type="checkbox" data-pfsel="${b.id}" ${PFSEL.has(b.id)?'checked':''} ${bonOk(b)?'':'disabled'} aria-label="Choisir le rapport ${nb(b.num)}"></td><td data-l="Bon"><b>N° ${nb(b.num)}</b></td><td data-l="Date">${b.date?b.date.slice(8,10)+'/'+b.date.slice(5,7):'—'}</td>${col?`<td data-l="${col}">${PFD==='lrms'?(pfEnt(b)?esc(pfEnt(b)):'<span class="pfwarn">à préciser</span>'):PFD==='be'?(String(b.be.dossier||'').trim()?esc(b.be.dossier):'<span class="pfwarn">N° BE à mettre</span>'):esc(b.type||kname(b.kind))}</td>`:''}<td data-l="Client"><b class="pfcl">${esc(b.cli.rs)}</b></td><td data-l="Technicien"><span class="b6r" title="${esc(tname(b.tech_id)||'')}">${b.tech_id?b6av(b.tech_id,'s'):''}<span class="pftn">${esc(tname(b.tech_id)||'—')}</span></span></td><td data-l="Contrôle"><span class="chks">${chkHtml(b)}</span></td><td data-l="Préfacture">${pill(b)}</td><td data-l="Total HT" class="num">${t?eur(t.ht):'—'}</td></tr>`}).join('')||`<tr><td colspan="9" class="b6mut">Aucun rapport dans ce dossier pour l'instant.</td></tr>`;
    const ttl=PFD==='lrms'?(PFE==='?'?'Entrepôt à préciser':PFE?'Métro '+esc(PFE):'Tous les entrepôts'):'';
    body=`<div class="pfrh"><div><span class="b6over">${name[PFD]}${ttl?' · '+ttl:''}</span><h2>${list0.length} rapport${list0.length>1?'s':''}</h2></div>
      <div class="pfst"><span><b data-kv="pftodo">${S.todo}</b> à chiffrer</span><span class="ko"><b data-kv="pfko">${S.ko}</b> à corriger</span><span class="ok"><b data-kv="pfok">${S.ok}</b> prêt${S.ok>1?'s':''}</span><span class="ex"><b>${S.exp}</b> transmis</span></div></div>
     <div class="pfbar" role="img" aria-label="${S.ok+S.exp} sur ${list0.length} prêts ou transmis"><i style="width:${((S.exp)/tot*100).toFixed(1)}%" class="ex"></i><i style="width:${(S.ok/tot*100).toFixed(1)}%" class="ok"></i><i style="width:${(S.ko/tot*100).toFixed(1)}%" class="ko"></i></div>
     <div class="b6card pftab"><div class="b6row b6wrap pftb" role="group" aria-label="Filtrer">${[['','Tous',list0.length],['ok','Contrôle OK',list0.filter(bonOk).length],['ko','À corriger',list0.filter(b=>!bonOk(b)).length]].map(([k,l,n])=>`<button type="button" class="b6chip${PFC===k?' on':''}" data-pfc="${k}" aria-pressed="${PFC===k}">${l} <small>${n}</small></button>`).join('')}<span class="b6sub">Cochez les rapports « Contrôle OK » pour les valider en une fois.</span></div>
     <div class="b6scroll"><table class="b6tbl pftbl"><thead><tr><th><span class="sr-only">Choisir</span></th><th>Bon</th><th data-l="Date">Date</th>${col?`<th data-l="${col}">${col}</th>`:''}<th>Client</th><th data-l="Technicien">Technicien</th><th data-l="Contrôle">Contrôle</th><th>Préfacture</th><th class="num">Total HT</th></tr></thead><tbody>${rows}</tbody></table></div></div>
     ${PFSEL.size?`<div class="pfselb" role="status"><span><b>${PFSEL.size} rapport${PFSEL.size>1?'s':''} coché${PFSEL.size>1?'s':''}</b></span><span class="b6row"><button type="button" class="b6btn ghost" data-pfclr="1">Décocher</button><button type="button" class="b6btn lime" data-pflot="1">Marquer ${PFSEL.size>1?'les '+PFSEL.size+' préfactures prêtes':'la préfacture prête'}</button></span></div>`:''}`}
  return `<div class="b6 pfpage">${b6head('Comptabilité','Préfacturation au bon',right)}
  <p class="b6sub" style="margin:-6px 0 14px">Chaque rapport envoyé se range tout seul dans son dossier. Ouvrez un rapport pour vérifier les prix, puis exportez.</p>
  ${soc.siret?'':'<p class="b6card b6pad pfsoc">Complétez d\'abord les informations de facturation de l\'entreprise (SIRET, n° de TVA, IBAN…) dans <button type="button" data-go="reglages">Réglages → Facturation</button></p>'}
  <div class="pflay">${side}<div class="pfmain">${body}</div></div></div>`;
}
function pfDoc(b){if(!PF[b.id])PF[b.id]={bon_id:b.id,data:pfNew(b),status:'brouillon',_new:true};return PF[b.id].data}
function vPf(){
  const b=bon(cur);if(!b||!isB())return '<p>Introuvable.</p>';
  const D=pfDoc(b);const p=PF[b.id];const T=pfTot(D);const soc=SOC();const B=D.buyer;
  const I=(l,k,o={})=>`<label class="f">${l}<input data-pfh="${k}" value="${esc(k.split('.').reduce((a,x)=>a&&a[x],D)??'')}" ${o.type?`type="${o.type}"`:''} ${o.im?`inputmode="${o.im}"`:''}></label>`;
  const miss=[!soc.siret&&'SIRET de l\'entreprise',!soc.tva&&'n° de TVA de l\'entreprise',!B.rs&&'nom du client facturé',!B.siret&&'SIRET du client (obligatoire en facturation électronique entre entreprises)',!D.lines.length&&'au moins une ligne',D.lines.some(l=>!num(l.pu))&&'un prix sur chaque ligne'].filter(Boolean);
  return `<div class="head"><div><button type="button" data-go="pfs" style="margin-bottom:8px">← Préfacturation</button><h1>Préfacture ${esc(D.numero)}</h1><p>${esc(kname(b.kind))} N° ${nb(b.num)} du ${fd(b.date)} · ${esc(tname(b.tech_id)||'')} · <button type="button" data-bon="${b.id}" class="lnk">ouvrir le rapport</button></p></div>
   <div class="row"><span class="sv" id="sv"></span><select id="pfst" aria-label="État">${Object.entries(PFST).map(([k,l])=>`<option value="${k}" ${p.status===k?'selected':''}>${l}</option>`).join('')}</select></div></div>
  ${!p._new?'':'<p class="note">Préfacture préparée automatiquement à partir du rapport : vérifiez-la, elle est enregistrée dès la première modification.</p>'}
  ${miss.length?`<p class="mailko">À compléter avant l'export : ${esc(miss.join(', '))}.</p>`:''}
  <div class="sheetf"><div class="side">FACTURE</div><div class="sec"><div class="grid">${I('N° de facture','numero')}${I('Date de facture','date',{type:'date'})}${I('Date d\'échéance','echeance',{type:'date'})}${I('Date de la prestation','livraison',{type:'date'})}${I('Référence client / commande (n° de bon Métro, dossier…)','ref')}</div></div></div>
  <div class="sheetf"><div class="side">CLIENT</div><div class="sec">
   <div class="csearch"><label class="f" for="pfq">Facturer à (par défaut le client du rapport ; pour un LRMS, ce peut être Métro)</label><input type="search" id="pfq" autocomplete="off" placeholder="🔎 Chercher une autre fiche client"><div id="pfres" class="cres"></div></div>
   <div class="grid" style="margin-top:8px">${I('Raison sociale','buyer.rs')}${I('Adresse','buyer.adresse')}${I('Code postal','buyer.cp',{im:'numeric'})}${I('Ville','buyer.ville')}${I('SIRET','buyer.siret',{im:'numeric'})}${I('N° de TVA intracommunautaire','buyer.tva')}${I('Email de facturation','buyer.email',{type:'email'})}</div></div></div>
  <div class="sheetf"><div class="side">LIGNES</div><div class="sec"><div class="scroll"><table class="pft"><thead><tr><th>Réf.</th><th>Désignation</th><th>Qté</th><th>Unité</th><th>PU HT</th><th>TVA %</th><th class="num">Total HT</th><th></th></tr></thead><tbody>
   ${T.lines.map((l,i)=>`<tr><td><input data-pfl="${i}.ref" value="${esc(l.ref)}" aria-label="Référence"></td><td><input data-pfl="${i}.des" value="${esc(l.des)}" aria-label="Désignation"></td><td><input data-pfl="${i}.q" value="${esc(l.q)}" inputmode="decimal" class="n" aria-label="Quantité"></td><td><select data-pfl="${i}.unit" aria-label="Unité">${UNITS.map(([k,lb])=>`<option value="${k}" ${l.unit===k?'selected':''}>${lb}</option>`).join('')}</select></td><td><input data-pfl="${i}.pu" value="${esc(l.pu)}" inputmode="decimal" class="n${num(l.pu)?'':' warn'}" aria-label="Prix unitaire HT"></td><td><input data-pfl="${i}.tva" value="${esc(l.tva)}" inputmode="decimal" class="n" aria-label="TVA"></td><td class="num" data-pflt="${i}">${eur(l.tot)}</td><td><button type="button" data-pfdel="${i}" aria-label="Supprimer la ligne">✕</button></td></tr>`).join('')}
   </tbody></table></div>
   <div class="row" style="margin-top:8px"><button type="button" data-act="pfadd">+ Ligne</button><button type="button" data-act="pfcat" class="btn-k">+ Depuis le catalogue</button><button type="button" data-act="pfregen">↺ Recalculer depuis le rapport</button></div>
   ${pfQuick(b,D)}
   ${(()=>{const tl=PFT.filter(t=>t.bon_id===b.id);return tl.length?`<div class="pftk"><b>🧾 Tickets liés à ce rapport</b>${tl.map(t=>{const done=D.lines.some(l=>l.tk===t.id);return `<div class="row" style="justify-content:space-between;gap:8px"><span>${fd(t.date)} · ${esc(t.category||'Carburant')}${t.station?' · '+esc(t.station):''} · <b>${eur(num(t.montant))} TTC</b></span>${done?'<span class="mailok" style="margin:0">✓ ajouté</span>':`<button type="button" data-pftk="${t.id}">+ Ajouter à la facture</button>`}</div>`}).join('')}</div>`:''})()}
   <div class="tot" id="pftot" style="margin-top:12px">${pfTotHtml(T)}</div>
   <label class="f" style="margin-top:10px">Mention / description (apparaît sur la facture)<textarea data-pfh="note" rows="3">${esc(D.note)}</textarea></label>
   <label class="f" style="max-width:220px">Acompte déjà reçu (€ TTC)<input data-pfh="acompte" value="${esc(D.acompte||'')}" inputmode="decimal"></label></div></div>
  <div class="sheetf"><div class="side">EXPORT</div><div class="sec"><p style="margin:0 0 8px">Le fichier <b>XML Factur-X (CII, norme européenne EN 16931)</b> s'importe dans la plupart des plateformes agréées et logiciels de facturation (Chorus Pro, Pennylane, Sage, Cegid…). Le numéro de facture définitif doit suivre la numérotation de votre logiciel.</p>
   <div class="row"><button type="button" class="btn-y" data-act="pfxml">⬇ XML Factur-X (EN 16931)</button><button type="button" data-act="pfcsv">⬇ CSV (Excel)</button><button type="button" data-act="pfprint">🖨 Imprimer / PDF</button></div></div></div>`;
}
/* préfacture : cases à cocher rapides (forfait zone 1/2/3, taux horaire) */
function pfQuick(b,D){
  const zs=['z1','z2','z3'].map(z=>{const on=D.lines.some(l=>l.ref==='DIAG-'+z.toUpperCase());return `<button type="button" class="pfqk" data-pfz="${z}" aria-pressed="${on}"><i></i>Zone ${z[1]} <small>${eur(tf(b.kind,z))}</small></button>`}).join('');
  const mo=b.kind==='lrms'?'':(()=>{const on=D.lines.some(l=>l.ref==='MO');return `<button type="button" class="pfqk" data-pfz="mo" aria-pressed="${on}"><i></i>Taux horaire <small>${eur(tf(b.kind,'taux'))} / h</small></button>`})();
  return `<div class="pfq"><b>Ajout rapide</b><span class="pfqr">${zs}${mo}</span>${mo?'<small class="note">Taux horaire : changez la quantité (nombre d\'heures) sur la ligne ajoutée.</small>':''}</div>`;
}
function pfMentions(){const s=SOC();return {pmd:s.penalites??"En cas de retard de paiement, pénalités au taux de 3 fois le taux d'intérêt légal.",pmt:s.recouvrement??'Indemnité forfaitaire pour frais de recouvrement en cas de retard de paiement : 40 €.',aab:s.escompte??"Pas d'escompte pour paiement anticipé."}}
function pfTotHtml(T){return `<span>Total HT</span><span>${eur(T.ht)}</span>${T.taxes.map(t=>`<span>TVA ${String(t.rate).replace('.',',')} % sur ${eur(t.base)}</span><span>${eur(t.amount)}</span>`).join('')}<span class="big">Total TTC</span><span class="big">${eur(T.ttc)}</span>${T.acompte?`<span>Acompte reçu</span><span>− ${eur(T.acompte)}</span><span><b>Net à payer</b></span><span><b>${eur(T.net)}</b></span>`:''}`}
function pfUpd(){const b=bon(cur);const T=pfTot(pfDoc(b));T.lines.forEach((l,i)=>{const e=document.querySelector(`[data-pflt="${i}"]`);if(e)e.textContent=eur(l.tot)});const t=$('pftot');if(t)t.innerHTML=pfTotHtml(T)}
function pfSave(b,status){
  const D=pfDoc(b);const ex=PF[b.id];const row={bon_id:b.id,data:D,status:status||ex.status||'brouillon',numero:D.numero,updated_at:new Date().toISOString()};
  PF[b.id]=row;
  later('pf'+b.id,async()=>{const {error}=await sb.from('prefactures').upsert(row);if(error)toast(/prefactures/.test(error.message)?'Lancez le fichier SQL « préfacturation » dans Supabase pour enregistrer les préfactures.':errMsg(error))});
}
const dl=(name,txt,type)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
const xe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
const d102=s=>String(s||'').replace(/-/g,'');
const a2=n=>r2(n).toFixed(2);
const siren=s=>String(s||'').replace(/\D/g,'').slice(0,9);
function pfXml(b,D0){
  const D=D0||pfDoc(b),T=pfTot(D),soc=SOC(),B=D.buyer;const uc=u=>(UNITS.find(x=>x[0]===u)||UNITS[0])[2];
  const cat=r=>num(r)?'S':'Z';
  const party=(tag,p)=>`<ram:${tag}><ram:Name>${xe(p.nom)}</ram:Name>${siren(p.siret)?`<ram:SpecifiedLegalOrganization><ram:ID schemeID="0002">${siren(p.siret)}</ram:ID></ram:SpecifiedLegalOrganization>`:''}<ram:PostalTradeAddress>${p.cp?`<ram:PostcodeCode>${xe(p.cp)}</ram:PostcodeCode>`:''}${p.adresse?`<ram:LineOne>${xe(p.adresse)}</ram:LineOne>`:''}${p.ville?`<ram:CityName>${xe(p.ville)}</ram:CityName>`:''}<ram:CountryID>FR</ram:CountryID></ram:PostalTradeAddress>${siren(p.siret)?`<ram:URIUniversalCommunication><ram:URIID schemeID="0225">${siren(p.siret)}</ram:URIID></ram:URIUniversalCommunication>`:p.email?`<ram:URIUniversalCommunication><ram:URIID schemeID="EM">${xe(p.email)}</ram:URIID></ram:URIUniversalCommunication>`:''}${p.tva?`<ram:SpecifiedTaxRegistration><ram:ID schemeID="VA">${xe(p.tva.replace(/\s/g,''))}</ram:ID></ram:SpecifiedTaxRegistration>`:''}</ram:${tag}>`;
  const lines=T.lines.map((l,i)=>`<ram:IncludedSupplyChainTradeLineItem><ram:AssociatedDocumentLineDocument><ram:LineID>${i+1}</ram:LineID></ram:AssociatedDocumentLineDocument><ram:SpecifiedTradeProduct>${l.ref?`<ram:SellerAssignedID>${xe(l.ref)}</ram:SellerAssignedID>`:''}<ram:Name>${xe(l.des||'Prestation')}</ram:Name></ram:SpecifiedTradeProduct><ram:SpecifiedLineTradeAgreement><ram:NetPriceProductTradePrice><ram:ChargeAmount>${num(l.pu).toFixed(4)}</ram:ChargeAmount></ram:NetPriceProductTradePrice></ram:SpecifiedLineTradeAgreement><ram:SpecifiedLineTradeDelivery><ram:BilledQuantity unitCode="${uc(l.unit)}">${num(l.q).toFixed(4)}</ram:BilledQuantity></ram:SpecifiedLineTradeDelivery><ram:SpecifiedLineTradeSettlement><ram:ApplicableTradeTax><ram:TypeCode>VAT</ram:TypeCode><ram:CategoryCode>${cat(l.tva)}</ram:CategoryCode><ram:RateApplicablePercent>${num(l.tva).toFixed(2)}</ram:RateApplicablePercent></ram:ApplicableTradeTax><ram:SpecifiedTradeSettlementLineMonetarySummation><ram:LineTotalAmount>${a2(l.tot)}</ram:LineTotalAmount></ram:SpecifiedTradeSettlementLineMonetarySummation></ram:SpecifiedLineTradeSettlement></ram:IncludedSupplyChainTradeLineItem>`).join('');
  const taxes=T.taxes.map(t=>`<ram:ApplicableTradeTax><ram:CalculatedAmount>${a2(t.amount)}</ram:CalculatedAmount><ram:TypeCode>VAT</ram:TypeCode>${num(t.rate)?'':'<ram:ExemptionReason>Exonération de TVA</ram:ExemptionReason>'}<ram:BasisAmount>${a2(t.base)}</ram:BasisAmount><ram:CategoryCode>${cat(t.rate)}</ram:CategoryCode><ram:RateApplicablePercent>${num(t.rate).toFixed(2)}</ram:RateApplicablePercent></ram:ApplicableTradeTax>`).join('');
  const M=pfMentions();
  const notes=[[D.note,''],[M.pmd,'PMD'],[M.pmt,'PMT'],[M.aab,'AAB']].filter(([n])=>n).map(([n,c])=>`<ram:IncludedNote><ram:Content>${xe(n)}</ram:Content>${c?`<ram:SubjectCode>${c}</ram:SubjectCode>`:''}</ram:IncludedNote>`).join('');
  const proc=T.lines.every(l=>['h','km','forfait'].includes(l.unit))?'S1':T.lines.every(l=>l.unit==='U')?'B1':'M1';
  return `<?xml version="1.0" encoding="UTF-8"?>
<rsm:CrossIndustryInvoice xmlns:rsm="urn:un:unece:uncefact:data:standard:CrossIndustryInvoice:100" xmlns:ram="urn:un:unece:uncefact:data:standard:ReusableAggregateBusinessInformationEntity:100" xmlns:qdt="urn:un:unece:uncefact:data:standard:QualifiedDataType:100" xmlns:udt="urn:un:unece:uncefact:data:standard:UnqualifiedDataType:100"><rsm:ExchangedDocumentContext><ram:BusinessProcessSpecifiedDocumentContextParameter><ram:ID>${proc}</ram:ID></ram:BusinessProcessSpecifiedDocumentContextParameter><ram:GuidelineSpecifiedDocumentContextParameter><ram:ID>urn:cen.eu:en16931:2017</ram:ID></ram:GuidelineSpecifiedDocumentContextParameter></rsm:ExchangedDocumentContext><rsm:ExchangedDocument><ram:ID>${xe(D.numero)}</ram:ID><ram:TypeCode>380</ram:TypeCode><ram:IssueDateTime><udt:DateTimeString format="102">${d102(D.date)}</udt:DateTimeString></ram:IssueDateTime>${notes}</rsm:ExchangedDocument><rsm:SupplyChainTradeTransaction>${lines}<ram:ApplicableHeaderTradeAgreement>${D.ref?`<ram:BuyerReference>${xe(D.ref)}</ram:BuyerReference>`:''}${party('SellerTradeParty',{nom:soc.nom||CO.name,siret:soc.siret,adresse:soc.adresse,cp:soc.cp,ville:soc.ville,email:soc.email,tva:soc.tva})}${party('BuyerTradeParty',{nom:B.rs,siret:B.siret,adresse:B.adresse,cp:B.cp,ville:B.ville,email:B.email,tva:B.tva})}</ram:ApplicableHeaderTradeAgreement><ram:ApplicableHeaderTradeDelivery>${D.livraison?`<ram:ActualDeliverySupplyChainEvent><ram:OccurrenceDateTime><udt:DateTimeString format="102">${d102(D.livraison)}</udt:DateTimeString></ram:OccurrenceDateTime></ram:ActualDeliverySupplyChainEvent>`:''}</ram:ApplicableHeaderTradeDelivery><ram:ApplicableHeaderTradeSettlement><ram:InvoiceCurrencyCode>EUR</ram:InvoiceCurrencyCode>${soc.iban?`<ram:SpecifiedTradeSettlementPaymentMeans><ram:TypeCode>58</ram:TypeCode><ram:PayeePartyCreditorFinancialAccount><ram:IBANID>${xe(soc.iban.replace(/\s/g,''))}</ram:IBANID></ram:PayeePartyCreditorFinancialAccount></ram:SpecifiedTradeSettlementPaymentMeans>`:''}${taxes}<ram:SpecifiedTradePaymentTerms>${soc.delai?`<ram:Description>Paiement à ${xe(soc.delai)} jours</ram:Description>`:''}${D.echeance?`<ram:DueDateDateTime><udt:DateTimeString format="102">${d102(D.echeance)}</udt:DateTimeString></ram:DueDateDateTime>`:''}</ram:SpecifiedTradePaymentTerms><ram:SpecifiedTradeSettlementHeaderMonetarySummation><ram:LineTotalAmount>${a2(T.ht)}</ram:LineTotalAmount><ram:TaxBasisTotalAmount>${a2(T.ht)}</ram:TaxBasisTotalAmount><ram:TaxTotalAmount currencyID="EUR">${a2(T.tva)}</ram:TaxTotalAmount><ram:GrandTotalAmount>${a2(T.ttc)}</ram:GrandTotalAmount><ram:TotalPrepaidAmount>${a2(T.acompte)}</ram:TotalPrepaidAmount><ram:DuePayableAmount>${a2(T.net)}</ram:DuePayableAmount></ram:SpecifiedTradeSettlementHeaderMonetarySummation></ram:ApplicableHeaderTradeSettlement></rsm:SupplyChainTradeTransaction></rsm:CrossIndustryInvoice>`;
}
const csvq=v=>{const s=String(v??'');return /[";\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s};
const fr2=n=>r2(n).toFixed(2).replace('.',',');
function pfCsv(bons){
  const H=['N° facture','Date','Échéance','N° rapport','Type','Client','SIRET client','Adresse','CP','Ville','Référence','Réf. article','Désignation','Quantité','Unité','PU HT','TVA %','Total HT ligne','Total HT facture','TVA facture','TTC facture'];
  const rows=[H];bons.forEach(b=>{const D=pfDoc(b),T=pfTot(D);T.lines.forEach(l=>rows.push([D.numero,fd(D.date),fd(D.echeance),nb(b.num),kname(b.kind),D.buyer.rs,D.buyer.siret,D.buyer.adresse,D.buyer.cp,D.buyer.ville,D.ref,l.ref,l.des,fr2(l.q),l.unit,fr2(l.pu),fr2(l.tva),fr2(l.tot),fr2(T.ht),fr2(T.tva),fr2(T.ttc)]))});
  return '﻿'+rows.map(r=>r.map(csvq).join(';')).join('\r\n');
}
// Impression dans un cadre caché de la page : pas de nouvelle fenêtre, donc rien à bloquer (Safari, iPhone…)
function printDoc(){
  const f=document.createElement('iframe');f.setAttribute('aria-hidden','true');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0;visibility:hidden';document.body.appendChild(f);
  const d=f.contentWindow.document;d.open();
  return {document:{write:h=>d.write(h),close(){d.close();setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print()}catch(e){toast("Impossible d'ouvrir l'impression")}setTimeout(()=>f.remove(),120000)},400)}}};
}
function pfPrint(b){
  const D=pfDoc(b),T=pfTot(D),soc=SOC(),B=D.buyer;const w=printDoc();
  w.document.write(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Préfacture ${xe(D.numero)}</title><style>body{font:13px/1.4 Arial,sans-serif;color:#111;margin:24px}h1{font-size:22px;margin:0}table{width:100%;border-collapse:collapse;margin-top:14px}th,td{border-bottom:1px solid #ccc;padding:6px;text-align:left;vertical-align:top}th{background:#eee}.n{text-align:right;white-space:nowrap}.two{display:flex;justify-content:space-between;gap:20px;margin-top:16px}.box{border:1px solid #999;padding:10px;min-width:240px}.tot{margin-left:auto;width:300px;margin-top:12px}.tot td{border:0}.big{font-weight:bold;font-size:15px}.m{font-size:11px;color:#444;margin-top:18px;white-space:pre-wrap}</style></head><body>
  <div class="two"><div><h1>${xe(soc.nom||CO.name)}</h1><div>${xe([soc.forme].filter(Boolean).join(''))}</div><div>${xe(soc.adresse||'')} ${xe(soc.cp||'')} ${xe(soc.ville||'')}</div><div>SIRET ${xe(soc.siret||'—')} · TVA ${xe(soc.tva||'—')}</div><div>${xe(soc.email||'')} ${xe(soc.tel||'')}</div></div>
  <div style="text-align:right"><h1>PRÉFACTURE</h1><div>N° ${xe(D.numero)}</div><div>Date : ${fd(D.date)}</div><div>Échéance : ${fd(D.echeance)}</div>${D.ref?`<div>Réf. : ${xe(D.ref)}</div>`:''}</div></div>
  <div class="two"><div></div><div class="box"><b>${xe(B.rs)}</b><br>${xe(B.adresse)}<br>${xe(B.cp)} ${xe(B.ville)}${B.siret?'<br>SIRET '+xe(B.siret):''}${B.tva?'<br>TVA '+xe(B.tva):''}</div></div>
  ${D.note?`<p style="white-space:pre-wrap;margin-top:14px">${xe(D.note)}</p>`:''}
  <table><thead><tr><th>Réf.</th><th>Désignation</th><th class="n">Qté</th><th>Unité</th><th class="n">PU HT</th><th class="n">TVA</th><th class="n">Total HT</th></tr></thead><tbody>${T.lines.map(l=>`<tr><td>${xe(l.ref)}</td><td>${xe(l.des)}</td><td class="n">${fr2(l.q)}</td><td>${xe((UNITS.find(x=>x[0]===l.unit)||UNITS[0])[1])}</td><td class="n">${eur(l.pu)}</td><td class="n">${fr2(l.tva)} %</td><td class="n">${eur(l.tot)}</td></tr>`).join('')}</tbody></table>
  <table class="tot"><tr><td>Total HT</td><td class="n">${eur(T.ht)}</td></tr>${T.taxes.map(t=>`<tr><td>TVA ${fr2(t.rate)} %</td><td class="n">${eur(t.amount)}</td></tr>`).join('')}<tr class="big"><td>Total TTC</td><td class="n">${eur(T.ttc)}</td></tr>${T.acompte?`<tr><td>Acompte reçu</td><td class="n">− ${eur(T.acompte)}</td></tr><tr class="big"><td>Net à payer</td><td class="n">${eur(T.net)}</td></tr>`:''}</table>
  <div class="m">${soc.iban?'IBAN : '+xe(soc.iban)+(soc.bic?' · BIC : '+xe(soc.bic):'')+'\n':''}${xe([pfMentions().pmd,pfMentions().pmt,pfMentions().aab].join(' '))}</div>
  </body></html>`);w.document.close();
}
/* ========= Factures du mois (bureau) : préparées automatiquement à partir des rapports ========= */
// Même présentation que les factures faites à la main : une ligne titre par dossier (dates, numéro, client, adresse),
// puis le forfait déplacement de la zone cochée, la main d'œuvre au taux Métro ou Lucky, les pièces.
const FK={metro:{l:'SAV Métro',t:'SAV DEPANNAGE',mo:"FORFAIT MAIN D'OEUVRE -SAV NANTERRE"},lrms:{l:'LRMS (livraisons Métro)',t:'LIVRAISON / INSTALLATION',mo:"FORFAIT MAIN D'OEUVRE"},lucky:{l:'SAV Lucky',t:'SAV DEPANNAGE',mo:"FORFAIT MAIN D'OEUVRE"},be:{l:"Bureau d'études",t:"BUREAU D'ETUDES - INSTALLATION",mo:"FORFAIT MAIN D'OEUVRE"}};
let FAC={},FACERR='',facM=iso(today()).slice(0,7),facT='',facK='',FCH=[],FCHF=false;
/* Tickets et BL du mois affiché dans « Factures du mois » (catégories Tickets / BL) */
let FTK=[],FBL=[],facCat='',FXM='';
async function loadFacX(force){
  if(OFF||(!force&&FXM===facM))return;const [y,m]=facM.split('-').map(Number);const a=facM+'-01',b=iso(new Date(y,m,1));
  const [t,l]=await Promise.all([sb.from('tickets').select('*').gte('date',a).lt('date',b).order('date',{ascending:false}),sb.from('bls').select('*').gte('date',a).lt('date',b).order('date',{ascending:false})]);
  FTK=t.error?[]:t.data;FBL=l.error?[]:l.data;FXM=facM;
  await signUrls('tickets',[...FTK.flatMap(x=>[x.path,cptOf(x)]),...FBL.flatMap(x=>x.pages||[])].filter(Boolean));
}
function facXList(kind,k){
  if(kind==='tk'){const L=FTK.filter(t=>(t.tech_id||'')===k);
    open(`<button class="x" type="button" data-act="close">Fermer</button><h2>Tickets · ${esc(tname(k)||'Bureau')}</h2><p class="note" style="margin-top:0">${cap(monF.format(parse(facM+'-01')))} · ${L.length} ticket${L.length>1?'s':''} · ${eur(tkSum(L))}</p><div class="tks">${L.map(tkCard).join('')||'<p class="note">Aucun ticket.</p>'}</div>`);return}
  const L=FBL.filter(l=>(l.fournisseur||'').trim().toLowerCase()===k);
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>BL · ${esc(L[0]&&L[0].fournisseur||'Sans fournisseur')}</h2><p class="note" style="margin-top:0">${cap(monF.format(parse(facM+'-01')))} · ${L.length} BL</p><div class="tks">${L.map(blCard).join('')||'<p class="note">Aucun BL.</p>'}</div>`);
}
const facKey=(k,p,g)=>k+'|'+p+'|'+g;
let FACPEND={};
// enregistre tout de suite les factures modifiées il y a moins d'une seconde, avant de relire la base
async function facFlush(){const P=Object.entries(FACPEND);FACPEND={};for(const [key,row] of P){clearTimeout(timers['fac'+key]);const {error}=await sb.from('factures').upsert(row,{onConflict:'kind,periode,groupe'});if(error){toast(errMsg(error))}}}
async function loadFac(){await facFlush();FAC={};FACERR='';if(!isB())return;const {data,error}=await sb.from('factures').select('*');if(error){FACERR=/factures/.test(error.message)?'sql':errMsg(error);return}data.forEach(r=>FAC[facKey(r.kind,r.periode,r.groupe)]=r)}
const moisDe=p=>{const m=monF.format(parse(p+'-01')).split(' ')[0];return (/^[aeiouyâéèh]/i.test(m)?"D'":'DE ')+m.toUpperCase()+' '+p.slice(0,4)};
const dosKey=b=>b.kind==='metro'?(String(b.metro.dossier||b.metro.num||'').trim()||'R'+nb(b.num)):b.kind==='be'&&String(b.be.dossier||'').trim()?'BE'+fold(b.be.dossier).replace(/\s/g,''):'R'+b.id;
const dosNum=bs=>{const b=bs[bs.length-1];return b.kind==='metro'?(String(b.metro.dossier||b.metro.num||'').trim()||nb(b.num)):b.kind==='be'?(String((bs.find(x=>String(x.be.dossier||'').trim())||b).be.dossier||'').trim()||nb(b.num)):nb(b.num)};
const cliKey=b=>b.client_id||('rs:'+fold(b.cli.rs||'sans nom'));
// dossiers facturés ce mois-ci : un dossier est facturé le mois de sa dernière intervention
function facAll(kind){const m={};BN.filter(b=>b.kind===kind&&b.status!=='brouillon'&&b.date).forEach(b=>{(m[dosKey(b)]=m[dosKey(b)]||[]).push(b)});return Object.values(m).map(bs=>bs.sort((a,b)=>a.date.localeCompare(b.date)))}
const isClos=bs=>bs.some(b=>b.metro.clos);
// Métro : un dossier n'est facturé qu'une fois clôturé, le mois du dernier passage
function facDossiers(kind,periode){
  return facAll(kind).filter(bs=>(kind!=='metro'||isClos(bs))&&bs[bs.length-1].date.slice(0,7)===periode).sort((a,b)=>a[0].date.localeCompare(b[0].date));
}
const facWait=()=>facAll('metro').filter(bs=>!isClos(bs)).sort((a,b)=>a[0].date.localeCompare(b[0].date));
function facSection(bs){
  const b0=bs[bs.length-1],c=client(b0.client_id)||{},kind=b0.kind,tv=num(S.tva)||20;
  const rs=b0.cli.rs||c.rs||'',adr=[b0.cli.adresse||c.adresse,[b0.cli.cp||c.cp,b0.cli.ville||c.ville].filter(Boolean).join(' ')].filter(Boolean).join(' ');
  const dates=[...new Set(bs.map(b=>fd(b.date)))];
  const L=[];const add=l=>{l.q=num(l.q);if(!l.q&&!num(l.pu))return;const ex=L.find(x=>x.ref===l.ref&&x.des===l.des&&num(x.pu)===num(l.pu)&&x.unit===l.unit);if(ex)ex.q=r2(num(ex.q)+l.q);else L.push(l)};
  bs.forEach(b=>{
    if(kind==='lrms'||kind==='be'){pfGen(b).forEach(l=>add({...l,des:String(l.des).toUpperCase()}));return}
    if(b.diag)add({ref:'DEPL-'+b.diag,des:'FORFAIT DEPLACEMENT ZONE '+b.diag.replace(/\D/g,''),q:1,unit:'U',pu:tf(kind,b.diag.toLowerCase()),tva:tv});
    if(b.horsZone&&num(b.km))add({ref:'KM',des:'DEPLACEMENT HORS ZONE',q:num(b.km),unit:'km',pu:tf(kind,'km'),tva:tv});
    if(num(b.temps))add({ref:'MO',des:FK[kind].mo,q:num(b.temps),unit:'h',pu:num(b.taux)||tf(kind,'taux'),tva:tv});
    b.lignes.forEach(l=>add({ref:l.code||l.ref||'',des:String(l.des||'').toUpperCase(),q:num(l.q),unit:'U',pu:r2(lpu(l)),tva:l.code&&catOf(l.code)?num(catOf(l.code).tva):tv}));
  });
  return {titre:(kind==='lrms'?`${dates.join(' - ')}- ${rs} ${adr}`:kind==='be'?`${dates.join(' - ')} - DOSSIER BE ${dosNum(bs)} / ${rs} / ${adr}`:`${dates.join(' - ')} - NUMERO ${dosNum(bs)} / ${rs} / ${adr}`).toUpperCase(),bons:bs.map(b=>b.id),lines:L};
}
// toutes les factures du mois : une pour Métro SAV, une pour les LRMS, une par client pour le SAV Lucky
function facGroups(periode){
  const out=[];
  // SAV Métro : une facture ; LRMS : une par entrepôt ; SAV Lucky : une par client. Option : une facture par technicien.
  const saved=Object.values(FAC).filter(f=>f.periode===periode&&!f._new);
  ['metro','lrms','lucky','be'].forEach(k=>{
    // un dossier déjà dans une facture enregistrée (autre regroupement) n'est pas refacturé
    const done=new Set(saved.filter(f=>f.kind===k&&!facAutre(f)).flatMap(f=>(f.data.sections||[]).flatMap(x=>x.bons||[])));
    const ds=facDossiers(k,periode);const by={};
    ds.forEach(bs=>{const b=bs[bs.length-1];let g=k==='lucky'?cliKey(b):k==='lrms'?'ent:'+(pfEnt(b)||'autre'):k;if(facSep())g+='~'+(b.tech_id||'');if(bs.some(x=>done.has(x.id))&&!saved.some(f=>f.kind===k&&f.groupe===g))return;(by[g]=by[g]||[]).push(bs)});
    Object.entries(by).forEach(([g,l])=>out.push({kind:k,groupe:g,ds:l}));
  });
  saved.filter(f=>!facAutre(f)&&!out.some(o=>o.kind===f.kind&&o.groupe===f.groupe)).forEach(f=>out.push({kind:f.kind,groupe:f.groupe,ds:[]}));
  return out;
}
const facSep=()=>{try{return localStorage.getItem('lucky-facsep')==='tech'}catch(e){return false}};
const facEnt=g=>{const m=String(g).match(/^ent:([^~]*)/);return m?m[1]:''};
const facTid=g=>{const i=String(g).indexOf('~');return i<0?null:String(g).slice(i+1)};
function facLabel(kind,groupe){const e=facEnt(groupe),t=facTid(groupe);return FK[kind].l+(kind==='lrms'?' · '+(e&&e!=='autre'?'Métro '+e:'entrepôt non trouvé'):'')+(t!==null?' · '+(tname(t)||'sans technicien'):'')}
function facNew(kind,periode,groupe,ds){
  const prev=Object.values(FAC).filter(f=>f.kind===kind&&f.groupe===groupe&&f.periode<periode).sort((a,b)=>b.periode.localeCompare(a.periode))[0];
  const b0=ds.length&&ds[0][ds[0].length-1],c=b0?client(b0.client_id)||{}:{};
  const buyer=prev?{...prev.data.buyer}:kind==='lucky'&&b0?{rs:b0.cli.rs||c.rs||'',adresse:b0.cli.adresse||c.adresse||'',cp:b0.cli.cp||c.cp||'',ville:b0.cli.ville||c.ville||'',siret:c.siret||'',tva:'',email:c.email||''}:{rs:'',adresse:'',cp:'',ville:'',siret:'',tva:'',email:''};
  const d=iso(today()),dl=num(SOC().delai)||30;
  return {numero:`PF-${periode}-${kind.toUpperCase()}${kind==='lucky'?'-'+(c.code||String(groupe).split('~')[0].replace(/\W/g,'').slice(0,6).toUpperCase()):''}${kind==='lrms'?'-'+fold(facEnt(groupe)||'autre').replace(/\W/g,'').toUpperCase():''}${facTid(groupe)!==null?'-'+fold(tname(facTid(groupe))||'X').replace(/\W/g,'').toUpperCase():''}`,date:d,echeance:iso(addD(parse(d),dl)),
    titre:`${(prev&&prev.data.titreBase)||FK[kind].t} - PRESTATION DU MOIS ${moisDe(periode)}`,titreBase:(prev&&prev.data.titreBase)||FK[kind].t,buyer,note:'',acompte:0,manual:false,sections:ds.map(facSection)};
}
// la facture se met à jour toute seule tant qu'elle est « à vérifier » et pas retouchée à la main
function facDoc(key,ds){
  const [kind,periode,groupe]=key.split('|');let f=FAC[key];
  ds=ds||(facGroups(periode).find(g=>g.kind===kind&&g.groupe===groupe)||{ds:[]}).ds;
  if(!f){f=FAC[key]={kind,periode,groupe,status:'brouillon',data:facNew(kind,periode,groupe,ds),_new:true};return f.data}
  const D=f.data;if(f.status==='brouillon'&&!D.manual&&ds.length){const s=ds.map(facSection);if(JSON.stringify(s)!==JSON.stringify(D.sections)){D.sections=s;if(!f._new)facSave(key)}}
  return D;
}
// tous les forfaits du catalogue (camion, véhicule, technicien…), sauf ceux déjà dans la liste des gaz
const FORF=()=>{const f=new Set(FLU().map(c=>c.code));return CAT.filter(c=>c.actif!==false&&!f.has(c.code)&&/forfait/i.test(c.designation)).sort((a,b)=>a.designation.localeCompare(b.designation))};
const FLU=()=>CAT.filter(c=>c.actif!==false&&/azote|recharge|fluide|pipe de charge|forfait (gaz|r\d)|^charge fluide/i.test(c.designation)).sort((a,b)=>a.designation.localeCompare(b.designation));
function facAddCat(i,code){const c=catOf(code),D=FAC[cur]&&FAC[cur].data;if(!c||!D||!D.sections[i])return;const P=PRIX[c.code];D.sections[i].lines.push({ref:c.code,des:String(c.designation).toUpperCase(),q:1,unit:/h/i.test(c.unite)?'h':'U',pu:P&&P.prix_ht!=null?num(P.prix_ht):0,tva:num(c.tva)||num(S.tva)||20});D.manual=true;facSave(cur);render();toast('Ajouté : '+c.designation.slice(0,40))}
const ageJ=s=>Math.round((today()-parse(s))/864e5);
const facLate=f=>f&&!f._new&&f.status!=='brouillon'&&!f.data.paye&&f.data.echeance&&f.data.echeance<iso(today());
const facEtat=f=>f._new?['brouillon','Automatique']:f.data.paye?['paye','Payée le '+fd(f.data.paye)]:facLate(f)?['late','En retard · '+ageJ(f.data.echeance)+' j']:[f.status,PFST[f.status]];
// alertes pour le bureau : factures impayées après échéance, dossiers Métro pas clôturés depuis plus de 15 jours
function facAlerts(){const late=Object.values(FAC).filter(facLate);const old=facWait().filter(bs=>ageJ(bs[bs.length-1].date)>15);return {late,old}}
const facLines=D=>D.sections.flatMap(s=>s.lines);
const facTot=D=>pfTot({lines:facLines(D),acompte:D.acompte});
function facSave(key,status){
  const f=FAC[key];const D=f.data;if(status)f.status=status;delete f._new;
  const row={kind:f.kind,periode:f.periode,groupe:f.groupe,numero:D.numero,status:f.status,data:D,updated_at:new Date().toISOString()};
  FACPEND[key]=row;
  later('fac'+key,async()=>{if(FACPEND[key]!==row)return;delete FACPEND[key];const {error}=await sb.from('factures').upsert(row,{onConflict:'kind,periode,groupe'});if(error)toast(/factures/.test(error.message)?'La table des factures n\'existe pas encore dans Supabase.':errMsg(error))});
}
const facTechs=ds=>{const m={};ds.flat().forEach(b=>{const n=tname(b.tech_id)||'Bureau';m[n]=(m[n]||0)+1});return Object.entries(m).map(([n,c])=>`<span class="fchip">${esc(n)} ${c}</span>`).join('')};
// entrepôt d'une facture LRMS : adresse mail dans Réglages → Entrepôts
const entMailF=e=>{const k=fold(String(e).split('-')[0]);const x=ENTS().find(n=>fold(n.nom).includes(k));return x?x.email:''};
// livraisons LRMS du mois dont on ne trouve pas l'entrepôt : à ranger avant de facturer
// « Entrepôt non trouvé » n'est pas une facture : juste un endroit où ranger les livraisons sans entrepôt (sauf une ancienne déjà transmise)
const facAutre=f=>f.kind==='lrms'&&facEnt(f.groupe)==='autre'&&f.status!=='exportee';
function facRanger(periode){const done=new Set(Object.values(FAC).filter(f=>f.periode===periode&&!f._new&&f.kind==='lrms'&&!facAutre(f)).flatMap(f=>(f.data.sections||[]).flatMap(x=>x.bons||[])));
  return facDossiers('lrms',periode).filter(bs=>!pfEnt(bs[bs.length-1])&&!bs.some(b=>done.has(b.id)))}
// ranger des livraisons dans un entrepôt : le rapport prend l'entrepôt, et elles sortent de la facture « entrepôt non trouvé »
function facMove(ids,e){const k=new Set(ids);const L=ids.map(id=>BN.find(b=>b.id===id)).filter(Boolean);
  L.forEach(b=>{b.cli.entrepot='Métro '+e;b.cli.entFix=e});(async()=>{for(const b of L){try{await saveBon(b)}catch(er){toast(errMsg(er))}}})();
  const c=L[0]&&client(L[0].client_id);if(c&&!String(c.entrepot||'').trim()){c.entrepot='Métro '+e;later('client'+c.id,()=>must(sb.from('clients').update(pickRow(c)).eq('id',c.id)))}
  let gone=false;
  Object.entries(FAC).forEach(([key,f])=>{if(f.kind!=='lrms'||facEnt(f.groupe)===e||f.status==='exportee'||!f.data||!f.data.sections)return;const D=f.data;const n=D.sections.length;
    D.sections=D.sections.filter(x=>!(x.bons||[]).some(id=>k.has(id)));if(D.sections.length===n)return;
    if(D.sections.length||facEnt(f.groupe)!=='autre'){if(!f._new)facSave(key);if(key===cur&&!D.sections.length)gone=true;return}
    delete FAC[key];delete FACPEND[key];if(key===cur)gone=true;
    if(!f._new)sb.from('factures').delete().eq('kind',f.kind).eq('periode',f.periode).eq('groupe',f.groupe).then(({error})=>{if(error)toast(errMsg(error))})});
  toast('Rangé : Métro '+e);if(gone)return go('facs');render()}
const facPill=f=>{const [c,l]=facEtat(f);const k=f._new?'b6-gray':({brouillon:'b6-warn',prete:'b6-ok',exportee:'b6-env',paye:'b6-ok',late:'b6-red'})[c]||'b6-gray';return `<span class="b6pill ${k}">${esc(l)}</span>`};
const facAvs=ds=>{const m={};ds.flat().forEach(b=>{m[b.tech_id||'']=(m[b.tech_id||'']||0)+1});return `<span class="b6r fav">${Object.entries(m).map(([id,n])=>`<span class="b6r" title="${esc(tname(id)||'Bureau')} : ${n}">${b6av(id,'s')}<small>${n}</small></span>`).join('')}</span>`};
function vFacs(){
  if(!isB())return '<p>Réservé au bureau.</p>';
  const G0=facGroups(facM).filter(g=>!(g.kind==='lrms'&&facEnt(g.groupe)==='autre'&&(!FAC[facKey(g.kind,facM,g.groupe)]||facAutre(FAC[facKey(g.kind,facM,g.groupe)]))));
  const T=techs();const has=bs=>!facT||bs.some(b=>b.tech_id===facT);
  const G=G0.filter(g=>!facT||g.ds.some(has));
  const I=G.map(g=>{const key=facKey(g.kind,facM,g.groupe);const D=facDoc(key,g.ds);return {g,key,D,f:FAC[key],ht:facTot(D).ht}});
  const todo=I.filter(x=>x.f._new||x.f.status==='brouillon');
  const R=facRanger(facM).filter(has);
  const sum=l=>eur(r2(l.reduce((s,x)=>s+x.ht,0)));
  const mois=cap(monF.format(parse(facM+'-01')));
  const nav=`<span class="b6row fmon"><button type="button" class="b6btn ic" data-facm="-1" aria-label="Mois précédent">←</button><b>${mois}</b><button type="button" class="b6btn ic" data-facm="1" aria-label="Mois suivant" ${facM>=iso(today()).slice(0,7)?'disabled':''}>→</button></span>`;
  const seg=`<div class="b6segb" role="group" aria-label="Regroupement"><button type="button" data-facsep="" aria-pressed="${!facSep()}">Tous ensemble</button><button type="button" data-facsep="tech" aria-pressed="${facSep()}">Une par technicien</button></div>`;
  const chips=`<div class="b6row b6wrap" role="group" aria-label="Technicien"><button type="button" class="b6chip${!facT?' on':''}" data-fact="">Tous les gars</button>${T.map(p=>`<button type="button" class="b6chip${facT===p.id?' on':''}" data-fact="${p.id}">${b6av(p.id,'s')}${esc(p.name)}</button>`).join('')}</div>`;
  const A=facAlerts();
  const alerts=[A.late.length&&`<b>${A.late.length} facture${A.late.length>1?'s':''} en retard de paiement</b> · ${eur(A.late.reduce((s,f)=>s+facTot(f.data).ttc,0))} TTC : ${A.late.map(f=>`<button type="button" class="lnk" data-fac="${esc(facKey(f.kind,f.periode,f.groupe))}">${esc(f.data.numero)}</button>`).join(', ')}`,
    A.old.length&&`<b>${A.old.length} dossier${A.old.length>1?'s':''} SAV Métro pas clôturé${A.old.length>1?'s':''}</b> depuis plus de 15 jours (voir SAV Métro)`].filter(Boolean);
  const kpi=(v,l,c='')=>`<div class="b6card b6kpi${c?' '+c:''}"><b>${v}</b><span>${l}</span></div>`;
  const kpis=`<div class="b6kpis">${kpi(todo.length,`facture${todo.length>1?'s':''} à préparer`)}${kpi(I.length-todo.length,`prête${I.length-todo.length>1?'s':''} ou transmise${I.length-todo.length>1?'s':''}`)}${kpi(sum(I),'total HT du mois')}${kpi(R.length,R.length?'livraison'+(R.length>1?'s':'')+' sans entrepôt':'livraison sans entrepôt',R.length?'fwarn':'')}</div>`;
  const chainL=(todo.length?todo:I).map(x=>x.key);
  const chain=I.length?`<div class="b6card fch2"><div><b>${todo.length?'Facturer à la chaîne':'Tout est prêt'}</b><span>${todo.length?`Les ${todo.length} facture${todo.length>1?'s':''} à préparer s'ouvrent l'une après l'autre. Mettez les prix (Entrée passe au suivant), puis « Valider et suivante ».`:'Toutes les factures du mois sont validées. Vous pouvez les revoir une par une.'}</span></div><button type="button" class="b6btn lime fgo" data-facchain="${esc(JSON.stringify(chainL))}">${todo.length?`Commencer · ${todo.length}`:'Tout revoir'}</button></div>`:'';
  // LRMS : une facture par entrepôt (envoyée à l'entrepôt)
  const L=I.filter(x=>x.g.kind==='lrms');
  const card=x=>{const e=facEnt(x.g.groupe),t=facTid(x.g.groupe),m=e&&e!=='autre'?entMailF(e):'';
    return `<button type="button" class="b6card fcard" data-fac="${esc(x.key)}"><span class="b6row b6sb"><b class="fcn">${e&&e!=='autre'?'Métro '+esc(e):'Entrepôt non trouvé'}</b>${facPill(x.f)}</span>
     ${t!==null?`<span class="b6sub">${esc(tname(t)||'Sans technicien')}</span>`:''}<span class="fml${m?'':' no'}">${e==='autre'?'👉 Sélectionner l\'entrepôt de chaque livraison':m?esc(m):'Mail à ajouter dans Réglages'}</span>
     <span class="b6row b6sb fcb"><span class="b6sub">${x.D.sections.length} livraison${x.D.sections.length>1?'s':''}</span>${facAvs(x.g.ds)}</span><span class="fct">${eur(x.ht)} <small>HT</small></span></button>`};
  const ranger=R.length?`<div class="b6card b6pad frang">${b6h('Entrepôt non trouvé',`${R.length} livraison${R.length>1?'s':''} à ranger. Ce n'est pas une facture : choisissez l'entrepôt de chaque livraison, elle part toute seule sur la facture de cet entrepôt.`)}
    ${R.map(bs=>{const b=bs[bs.length-1],c=client(b.client_id)||{};const cp=String(b.cli.cp||c.cp||'').trim();const sug=cp.startsWith('68')?['Mulhouse','Colmar']:[];
     return `<div class="frr"><div><b>${esc(b.cli.rs||c.rs||'Sans nom')}</b><span class="b6sub">${bs.map(x=>fd(x.date)).join(' · ')} · ${esc([cp,b.cli.ville||c.ville].filter(Boolean).join(' ')||'adresse inconnue')} · ${esc(tname(b.tech_id)||'—')}</span></div><div class="b6row b6wrap">${bs.map(x=>`<button type="button" class="b6btn" data-fcbon="${x.id}">Voir le rapport${bs.length>1?' du '+fd(x.date):''}</button>`).join('')}<select class="fsent frsel" data-fsent="${esc(bs.map(x=>x.id).join(','))}" aria-label="Entrepôt de cette livraison"><option value="">+ Entrepôt…</option>${[...sug,...PFENTS.filter(e=>!sug.includes(e))].map(e=>`<option value="${esc(e)}">Métro ${esc(e)}${sug.includes(e)?' (secteur)':''}</option>`).join('')}</select></div></div>`}).join('')}</div>`:'';
  const secL=L.length||R.length?`<section class="fsec2">${b6h('LRMS · une facture par entrepôt',L.length?`${L.length} facture${L.length>1?'s':''} · ${sum(L)} HT`:'')}${ranger}${L.length?`<div class="fcards">${L.map(card).join('')}</div>`:''}</section>`:'';
  // SAV Métro : une facture
  const M=I.filter(x=>x.g.kind==='metro');const W=facT?[]:facWait();
  const secM=M.length||W.length?`<section class="fsec2">${b6h('SAV Métro',M.length?`${sum(M)} HT`:'')}${M.length?`<div class="fcards">${M.map(x=>{const t=facTid(x.g.groupe);return `<button type="button" class="b6card fcard" data-fac="${esc(x.key)}"><span class="b6row b6sb"><b class="fcn">SAV Métro${t!==null?' · '+esc(tname(t)||'Sans technicien'):''}</b>${facPill(x.f)}</span><span class="fml">${esc(x.D.buyer.email||x.D.buyer.rs||'Facture du mois')}</span><span class="b6row b6sb fcb"><span class="b6sub">${x.D.sections.length} dossier${x.D.sections.length>1?'s':''}</span>${facAvs(x.g.ds)}</span><span class="fct">${eur(x.ht)} <small>HT</small></span></button>`}).join('')}</div>`:''}
    ${W.length?`<details class="b6card fwait"${A.old.length?' open':''}><summary><b>${W.length} dossier${W.length>1?'s':''} en attente de clôture</b><span class="b6sub">Ils partiront sur la facture du mois où ils seront clôturés.</span></summary><div class="b6scroll"><table class="b6tbl"><tbody>${W.map(bs=>{const l=bs[bs.length-1];const ag=ageJ(l.date);return `<tr${ag>15?' class="old"':''}><td><b>${esc(dosNum(bs))}</b></td><td>${esc(l.cli.rs||'')}</td><td>${bs.map(b=>`<button type="button" class="lnk" data-bon="${b.id}">${fd(b.date)}</button>`).join(' · ')}</td><td>${esc([...new Set(bs.map(b=>tname(b.tech_id)).filter(Boolean))].join(', ')||'—')}</td><td class="${ag>15?'b6wa':'b6mut'}">${ag} j</td><td class="b6act"><span><button type="button" class="b6btn" data-fclos="${l.id}">Clôturer</button></span></td></tr>`}).join('')}</tbody></table></div></details>`:''}</section>`:'';
  // Bureau d'études : une facture, un dossier BE par section
  const BQ=I.filter(x=>x.g.kind==='be');
  const secB=BQ.length?`<section class="fsec2">${b6h("Bureau d'études",`${sum(BQ)} HT`)}<div class="fcards">${BQ.map(x=>{const t=facTid(x.g.groupe);return `<button type="button" class="b6card fcard" data-fac="${esc(x.key)}"><span class="b6row b6sb"><b class="fcn">Bureau d'études${t!==null?' · '+esc(tname(t)||'Sans technicien'):''}</b>${facPill(x.f)}</span><span class="fml${x.D.buyer.rs||x.D.buyer.email?'':' no'}">${esc(x.D.buyer.email||x.D.buyer.rs||'Client facturé à compléter')}</span><span class="b6row b6sb fcb"><span class="b6sub">${x.D.sections.length} dossier${x.D.sections.length>1?'s':''} BE</span>${facAvs(x.g.ds)}</span><span class="fct">${eur(x.ht)} <small>HT</small></span></button>`}).join('')}</div></section>`:'';
  // SAV Lucky : nos clients, une facture chacun
  const K=I.filter(x=>x.g.kind==='lucky');
  const secK=K.length?`<section class="fsec2">${b6h('SAV Lucky · une facture par client',`${K.length} facture${K.length>1?'s':''} · ${sum(K)} HT`)}<div class="fcards">${K.map(x=>{const t=facTid(x.g.groupe);return `<button type="button" class="b6card fcard" data-fac="${esc(x.key)}"><span class="b6row b6sb"><b class="fcn">${esc(x.D.buyer.rs||'Client à compléter')}</b>${facPill(x.f)}</span>${t!==null?`<span class="b6sub">${esc(tname(t)||'Sans technicien')}</span>`:''}<span class="fml${x.D.buyer.email||x.D.buyer.ville||x.D.buyer.cp?'':' no'}">${esc(x.D.buyer.email||[x.D.buyer.cp,x.D.buyer.ville].filter(Boolean).join(' ')||'Mail du client à compléter')}</span><span class="b6row b6sb fcb"><span class="b6sub">${x.D.sections.length} dossier${x.D.sections.length>1?'s':''}</span>${facAvs(x.g.ds)}</span><span class="fct">${eur(x.ht)} <small>HT</small></span></button>`}).join('')}</div></section>`:'';
  const inM=BN.filter(b=>b.status!=='brouillon'&&(b.date||'').slice(0,7)===facM);
  // Tickets : une carte par technicien
  const TKx=FTK.filter(t=>!facT||t.tech_id===facT);const tkG={};TKx.forEach(t=>{(tkG[t.tech_id||'']=tkG[t.tech_id||'']||[]).push(t)});
  const xPill=n=>n?`<span class="b6pill b6-warn">${n} à vérifier</span>`:'<span class="b6pill b6-ok">Complet</span>';
  const secT=`<section class="fsec2">${b6h('Tickets · une carte par technicien',TKx.length?`${TKx.length} ticket${TKx.length>1?'s':''} · ${eur(tkSum(TKx))} TTC`:'')}${TKx.length?`<div class="fcards">${Object.entries(tkG).map(([k,l])=>{const nP=l.filter(t=>t.path).length,bad=l.filter(t=>!t.path||!num(t.montant)).length;
    return `<button type="button" class="b6card fcard" data-factk="${esc(k)}"><span class="b6row b6sb"><b class="fcn">Tickets · ${esc(tname(k)||'Bureau')}</b>${xPill(bad)}</span><span class="fml">${esc([...new Set(l.map(t=>t.category||'Carburant'))].join(' · '))}</span><span class="b6row b6sb fcb"><span class="b6sub">${l.length} ticket${l.length>1?'s':''} · ${nP} photo${nP>1?'s':''}</span>${k?facAvs([l]):''}</span><span class="fct">${eur(tkSum(l))} <small>TTC</small></span></button>`}).join('')}</div>`:'<div class="b6card b6pad"><p class="b6mut">Aucun ticket ce mois-ci.</p></div>'}</section>`;
  // BL : une carte par fournisseur
  const BLx=FBL.filter(l=>!facT||l.tech_id===facT);const blG={};BLx.forEach(l=>{const k=(l.fournisseur||'').trim().toLowerCase();(blG[k]=blG[k]||[]).push(l)});
  const secBL=`<section class="fsec2">${b6h('BL · une carte par fournisseur',BLx.length?`${BLx.length} BL`:'')}${BLx.length?`<div class="fcards">${Object.entries(blG).map(([k,l])=>{const pg=l.reduce((s,x)=>s+(x.pages||[]).length,0),nm=l.filter(x=>!x.mailed_at).length;
    return `<button type="button" class="b6card fcard" data-facbl="${esc(k)}"><span class="b6row b6sb"><b class="fcn">BL · ${esc(l[0].fournisseur||'Sans fournisseur')}</b>${nm?`<span class="b6pill b6-warn">${nm} mail à renvoyer</span>`:'<span class="b6pill b6-env">Envoyés</span>'}</span><span class="fml">${esc(l.map(x=>x.numero).filter(Boolean).slice(0,4).map(n=>'N° '+n).join(' · ')||'Sans numéro')}</span><span class="b6row b6sb fcb"><span class="b6sub">${l.length} BL · ${pg} page${pg>1?'s':''}</span>${facAvs([l])}</span></button>`}).join('')}</div>`:'<div class="b6card b6pad"><p class="b6mut">Aucun BL ce mois-ci.</p></div>'}</section>`;
  // Prévisite : catégorie prête pour les futurs rapports de prévisite
  const PVx=inM.filter(b=>b.kind==='previsite'&&has([b]));
  const secP=`<section class="fsec2">${b6h('Prévisite',PVx.length?`${PVx.length} prévisite${PVx.length>1?'s':''}`:'')}${PVx.length?`<div class="fcards">${PVx.map(b=>`<button type="button" class="b6card fcard" data-bon="${b.id}"><span class="b6row b6sb"><b class="fcn">${esc(b.cli.rs||'Sans nom')}</b><span class="b6pill b6-warn">Devis à faire</span></span><span class="fml">${esc(b.cli.ville||'')}</span><span class="b6row b6sb fcb"><span class="b6sub">${fd(b.date)}</span>${facAvs([[b]])}</span></button>`).join('')}</div>`:'<div class="b6card b6pad fpvide"><p class="b6mut">Aucune prévisite ce mois-ci : dès qu\'un technicien en envoie une, elle se range ici automatiquement.</p></div>'}</section>`;
  const nOf={lrms:L.length+R.length,metro:M.length+W.length,lucky:K.length,be:BQ.length,tk:TKx.length,bl:BLx.length,pv:PVx.length};
  const CATB=[['','Tout'],['lrms','LRMS'],['metro','SAV Métro'],['lucky','SAV Lucky'],['be',"Bureau d'études"],['tk','Tickets'],['bl','BL'],['pv','Prévisite']];
  const catbar=`<div class="b6row b6wrap fcat" role="group" aria-label="Catégorie">${CATB.map(([k,l])=>`<button type="button" class="b6chip${facCat===k?' on':''}" data-faccat="${k}" aria-pressed="${facCat===k}">${l}${k?` <span class="fcatn">${nOf[k]}</span>`:''}</button>`).join('')}</div>`;
  const sh=k=>!facCat||facCat===k;
  const cats=[['metro','SAV Métro'],['lucky','SAV Lucky'],['lrms','LRMS'],['pv','PV'],['be','BE'],['previsite','Prévisite']];
  const grid=facT?'':`<details class="b6card fwait"><summary><b>Rapports du mois par technicien</b><span class="b6sub">${inM.length} rapport${inM.length>1?'s':''}</span></summary><div class="b6scroll"><table class="b6tbl"><thead><tr><th>Technicien</th>${cats.map(([,l])=>`<th class="num">${l}</th>`).join('')}<th class="num">CA estimé HT</th></tr></thead><tbody>${[...T,{id:null,name:'Bureau / non attribué'}].map(p=>{const bs=inM.filter(b=>p.id?b.tech_id===p.id:!T.some(t=>t.id===b.tech_id));if(!bs.length&&!p.id)return '';
    return `<tr${p.id?` data-fact="${p.id}"`:''}><td><span class="b6r">${p.id?b6av(p.id,'s'):''}<b>${esc(p.name)}</b></span></td>${cats.map(([k])=>`<td class="num">${bs.filter(b=>b.kind===k).length||'—'}</td>`).join('')}<td class="num">${eur(bs.reduce((s,b)=>s+bonCA(b),0))}</td></tr>`}).join('')}</tbody></table></div></details>`;
  // détail d'un technicien
  const perso=()=>{if(!facT)return '';let all=0;
    const rowsK=[];G0.forEach(x=>{const key=facKey(x.kind,facM,x.groupe);const D=facDoc(key,x.ds);x.ds.filter(has).forEach(bs=>{const s=D.sections.find(s=>s.bons&&s.bons.join()===bs.map(b=>b.id).join())||facSection(bs);const ht=r2(s.lines.reduce((t,l)=>t+num(l.q)*num(l.pu),0));all+=ht;rowsK.push({bs,ht,key,inv:D.numero,k:FK[x.kind].l})})});
    return `<section class="fsec2">${b6h('Dossiers de '+esc(tname(facT)),`${rowsK.length} · ${eur(r2(all))} HT`)}<div class="b6card"><div class="b6scroll"><table class="b6tbl"><thead><tr><th>Dates</th><th>Catégorie</th><th>Client</th><th>Facture</th><th class="num">HT</th></tr></thead><tbody>${rowsK.map(r=>`<tr data-fac="${esc(r.key)}"><td>${r.bs.map(b=>fd(b.date)).join(' · ')}</td><td>${esc(r.k)}</td><td>${esc(r.bs[r.bs.length-1].cli.rs||'')}</td><td class="b6mut">${esc(r.inv)}</td><td class="num">${eur(r.ht)}</td></tr>`).join('')||'<tr><td colspan="5" class="b6mut">Aucun dossier ce mois-ci.</td></tr>'}</tbody></table></div></div></section>`};
  return `<div class="b6 fpage">${b6head('Comptabilité','Factures du mois',nav+seg+`<button type="button" class="b6btn" data-act="factkpdf" title="Tous les tickets de l'équipe du mois, en un PDF">⬇ Tickets du mois (PDF)</button>`)}
  ${FACERR==='sql'?'<p class="mailko">La table des factures n\'existe pas encore dans Supabase : les factures s\'affichent mais ne peuvent pas être enregistrées.</p>':FACERR?`<p class="mailko">${esc(FACERR)}</p>`:''}
  ${alerts.length?`<div class="b6card b6pad fal">${alerts.map(x=>`<p>${x}</p>`).join('')}</div>`:''}
  ${chips}${kpis}${chain}${catbar}${perso()}${sh('lrms')?secL:''}${sh('metro')?secM:''}${sh('lucky')?secK:''}${sh('be')?secB:''}${sh('tk')?secT:''}${sh('bl')?secBL:''}${sh('pv')?secP:''}
  ${!facCat&&!I.length&&!R.length?'<div class="b6card b6pad"><p class="b6mut">Aucune facture pour ce choix ce mois-ci.</p></div>':''}
  ${grid}
  <p class="b6sub">Les factures se préparent toutes seules à partir des rapports envoyés. Tant qu'une facture n'est pas validée ni retouchée, elle se complète à chaque nouveau rapport. Un dossier SAV Métro est facturé une fois clôturé, le mois du dernier passage.</p></div>`;
}
function vFac(){
  if(!isB())return '<p>Réservé au bureau.</p>';
  const key=cur;const f=FAC[key]||(facDoc(key),FAC[key]);if(!f)return '<p>Introuvable.</p>';const D=facDoc(key);const T=facTot(D);const B=D.buyer;
  const I=(l,k,o={})=>`<label class="f">${l}<input data-fch="${k}" value="${esc(k.split('.').reduce((a,x)=>a&&a[x],D)??'')}" ${o.type?`type="${o.type}"`:''} ${o.im?`inputmode="${o.im}"`:''}></label>`;
  const miss=[!SOC().siret&&"SIRET de l'entreprise",!B.rs&&'nom du client facturé',!B.siret&&'SIRET du client',facLines(D).some(l=>!num(l.pu))&&'un prix sur chaque ligne'].filter(Boolean);
  const np=facLines(D).filter(l=>!num(l.pu)).length;const ci=FCH.indexOf(key);const mois=cap(monF.format(parse(f.periode+'-01')));
  const nav=ci<0?'':`<button type="button" class="b6btn" data-facnav="-1" ${ci?'':'disabled'}>← Précédente</button><button type="button" class="b6btn" data-facnav="0">Arrêter</button><button type="button" class="b6btn pri" data-facnav="1">${ci<FCH.length-1?'✓ Valider et suivante →':'✓ Valider et terminer'}</button>`;
  const stc=f.status==='exportee'?'b6-ok':f.status==='brouillon'?'b6-warn':'b6-env';
  const head=b6head(`<button type="button" class="lnk fxback" data-go="facs">← Factures du mois</button> · ${mois}`,esc(facLabel(f.kind,f.groupe)),`<span class="sv" id="sv"></span><button type="button" class="b6btn" data-act="facpdf">⬇ PDF</button><select id="facst" class="fxst ${stc}" aria-label="État">${Object.entries(PFST).map(([k,l])=>`<option value="${k}" ${f.status===k?'selected':''}>${l}</option>`).join('')}</select>${nav}`);
  const kp=(l,v,c='')=>`<div class="fxk ${c}"><span>${l}</span><b>${v}</b></div>`;
  const kpis=`<div class="fxks">${kp('Facture',ci<0?esc(D.numero||'—'):`${ci+1} sur ${FCH.length}`)}${kp('Interventions',`${D.sections.length} dossier${D.sections.length>1?'s':''}`)}${kp('À chiffrer',np?`${np} ligne${np>1?'s':''} sans prix`:'Tout est chiffré',np?'warn':'ok')}<div class="fxk tot" id="factop">${facTopHtml(T)}</div></div>`;
  const sec=(s,i)=>{const bs=(s.bons||[]).map(bon).filter(Boolean),b0=bs[0];const tid=b0&&b0.tech_id;const col=tid?b6c(tid):'#6b7280';
    const ds=b0&&b0.date||((String(s.titre).match(/(\d{2})\/(\d{2})\/(\d{4})/)||[]).slice(1).reverse().join('-'));const dd=ds&&/^\d{4}-\d{2}-\d{2}$/.test(ds)?parse(ds):null;
    const ko=s.lines.some(l=>!num(l.pu));const sub=r2(s.lines.reduce((a,l)=>a+num(l.q)*num(l.pu),0));
    return `<section class="b6card fxs" style="--fc:${col}"><div class="fxsh">
     <div class="fxd">${dd?`<b>${pad(dd.getDate())}</b><small>${esc(cap(new Intl.DateTimeFormat('fr-FR',{month:'short'}).format(dd)).replace('.',''))}</small>`:'<b>—</b>'}</div>
     <div class="fxt"><span class="fxtw"><input data-fst="${i}" value="${esc(s.titre)}" aria-label="Titre du dossier" placeholder="Titre de l'intervention"><button type="button" class="fxpen" data-fspen="${i}" aria-label="Modifier le titre" title="Modifier le titre">${ic('pen')}</button></span><span class="fxm">${[tid?esc(tname(tid)):'',bs.map(b=>'Rapport N° '+nb(b.num)).join(', ')].filter(Boolean).join(' · ')}<span class="b6pill ${ko?'b6-warn':'b6-ok'}" data-fcsp="${i}">${ko?'À chiffrer':'Chiffré'}</span></span></div>
     <div class="fxsub"><span>Sous-total HT</span><b data-fcst="${i}">${eur(sub)}</b></div>
     <div class="fxsa">${bs.map(b=>`<button type="button" class="b6btn" data-fcbon="${b.id}" title="Ouvrir le rapport du technicien">Voir le rapport${bs.length>1?' du '+fd(b.date):''}</button>`).join('')}<button type="button" class="b6btn ic" data-fsdel="${i}" aria-label="Retirer ce dossier">✕</button></div></div>
     <div class="fxl"><div class="fxr fxhd"><span>Libellé</span><span>Qté</span><span>Unité</span><span>P.U HT</span><span>TVA %</span><span>Total HT</span><span></span></div>
     ${s.lines.map((l,j)=>`<div class="fxr${num(l.pu)?'':' ko'}"><input data-fcl="${i}.${j}.des" value="${esc(l.des)}" aria-label="Libellé"><input data-fcl="${i}.${j}.q" value="${esc(l.q)}" inputmode="decimal" class="n" aria-label="Quantité"><select data-fcl="${i}.${j}.unit" aria-label="Unité">${UNITS.map(([u,lb])=>`<option value="${u}" ${u===l.unit?'selected':''}>${lb}</option>`).join('')}</select><input data-fcl="${i}.${j}.pu" value="${esc(l.pu)}" inputmode="decimal" class="n fxpu" placeholder="Prix ?" aria-label="Prix unitaire HT"><input data-fcl="${i}.${j}.tva" value="${esc(l.tva)}" inputmode="decimal" class="n" aria-label="TVA"><b class="num" data-fclt="${i}.${j}">${num(l.pu)?eur(r2(num(l.q)*num(l.pu))):'Prix ?'}</b><button type="button" class="b6btn ic fxx" data-fcdel="${i}.${j}" aria-label="Supprimer la ligne">✕</button></div>`).join('')||'<p class="note" style="margin:6px 0">Aucune ligne.</p>'}
     <div class="fadd fxadd"><button type="button" class="b6btn" data-fcadd="${i}">+ Ligne libre</button><button type="button" class="b6btn" data-fccat="${i}">+ Catalogue</button>${[[FLU(),'+ Gaz, azote, recharge',"Ajouter un fluide ou de l'azote"],[FORF(),'+ Forfait','Ajouter un forfait']].map(([L,t,al])=>L.length?`<select class="fqs" data-fcq="${i}" aria-label="${al}"><option value="">${t}</option>${L.map(c=>`<option value="${esc(c.code)}">${esc(c.designation)}${PRIX[c.code]&&PRIX[c.code].prix_ht!=null?' – '+eur(PRIX[c.code].prix_ht):''}</option>`).join('')}</select>`:'').join('')}<span class="fxsp"></span>${f.kind==='lrms'&&f.status!=='exportee'&&(s.bons||[]).length?`<select class="fqs fsent" data-fsent="${esc(s.bons.join(','))}" aria-label="Envoyer cette livraison sur la facture d'un entrepôt"><option value="">${facEnt(f.groupe)==='autre'?'⇄ Choisir l\'entrepôt…':'⇄ Changer d\'entrepôt…'}</option>${PFENTS.filter(e=>e!==facEnt(f.groupe)).map(e=>`<option value="${esc(e)}">Métro ${esc(e)}</option>`).join('')}</select>`:''}</div></div></section>`};
  return `<div class="b6 fxpage">${head}
  ${f.kind==='lrms'&&facEnt(f.groupe)==='autre'&&f.status==='brouillon'?'<p class="mailko">Ces livraisons n\'ont pas d\'entrepôt. Sur chacune, choisissez « ⇄ Choisir l\'entrepôt… » : elle part toute seule sur la facture de cet entrepôt.</p>':''}
  ${D.manual?'<p class="note">Vous avez retouché cette facture à la main : elle ne se met plus à jour toute seule. <button type="button" class="lnk" data-act="facregen">↺ Recalculer depuis les rapports</button></p>':f.status==='brouillon'?'<p class="note">Facture automatique : elle se complète à chaque nouveau rapport du mois. Dès que vous modifiez une ligne, elle reste comme vous l\'avez laissée.</p>':''}
  ${miss.length?`<p class="mailko">À compléter avant l'export : ${esc(miss.join(', '))}.</p>`:''}
  ${kpis}
  <div class="fxinfo"><section class="b6card b6pad fxc"><h2 class="b6h">Facture</h2><div class="fxg3">${I('N°','numero')}${I('Date','date',{type:'date'})}${I('Échéance','echeance',{type:'date'})}</div><label class="f">Titre<input data-fch="titre" value="${esc(D.titre)}"></label></section>
   <section class="b6card b6pad fxc"><h2 class="b6h">Client facturé <small>Retenu pour les mois suivants</small></h2><div class="fxg4">${I('Raison sociale','buyer.rs')}${I('Adresse','buyer.adresse')}${I('CP','buyer.cp',{im:'numeric'})}${I('Ville','buyer.ville')}</div><div class="fxg3">${I('SIRET','buyer.siret',{im:'numeric'})}${I('N° de TVA','buyer.tva')}${I('Email','buyer.email',{type:'email'})}</div></section></div>
  <h2 class="fxh2">Interventions <small>· ${D.sections.length} dossier${D.sections.length>1?'s':''}</small></h2>
  ${D.sections.map(sec).join('')||'<p class="note">Aucun dossier ce mois-ci.</p>'}
  <section class="b6card b6pad fxc fxend"><div class="tot" id="factot">${pfTotHtml(T)}</div><label class="f">Mention (facultatif)<textarea data-fch="note" rows="2">${esc(D.note)}</textarea></label></section>
  ${f._new||f.status==='brouillon'?'':`<section class="b6card b6pad fxc"><h2 class="b6h">Paiement</h2>${D.paye?`<p class="mailok" style="margin:0 0 8px">✓ Payée le ${fd(D.paye)}.</p><button type="button" data-act="facunpaid">Annuler : pas encore payée</button>`:`
   <p style="margin:0 0 8px">${facLate(f)?`<b class="late">Échéance dépassée de ${ageJ(D.echeance)} jour${ageJ(D.echeance)>1?'s':''}</b> (échéance le ${fd(D.echeance)}).`:`À régler avant le <b>${fd(D.echeance)}</b>.`}</p>
   <div class="row"><button type="button" class="btn-k" data-act="facpaid">✓ Marquer payée aujourd'hui</button><label class="f" style="max-width:200px">ou payée le<input type="date" data-facpaye="1" max="${iso(today())}"></label>
   ${facLate(f)?`<button type="button" class="btn-y" data-act="facrel">✉️ Envoyer une relance${D.buyer.email?' à '+esc(D.buyer.email):''}</button>`:''}</div>
   ${(D.relances||[]).length?`<p class="note" style="margin:8px 0 0">Relance${D.relances.length>1?'s':''} envoyée${D.relances.length>1?'s':''} le ${D.relances.map(x=>fd(x)).join(', ')}.</p>`:''}`}</section>`}
  <section class="b6card b6pad fxc"><h2 class="b6h">Export</h2><p style="margin:0 0 8px">Le fichier <b>XML Factur-X (EN 16931)</b> s'importe dans votre plateforme de facturation électronique ; « Imprimer / PDF » reprend la présentation de vos factures.</p>
   <div class="plbox">${D.pennylane?`<p class="mailok" style="margin:0 0 8px">✓ Dans Pennylane depuis le ${fd(String(D.pennylane.at).slice(0,10))}${D.pennylane.numero?' (n° '+esc(D.pennylane.numero)+')':''}, en brouillon : vérifiez-la et finalisez-la dans Pennylane.</p>`:''}<button type="button" class="btn-k" data-act="facpl">${D.pennylane?'↻ Recréer dans Pennylane':'📤 Envoyer à Pennylane'}</button></div>
   <div class="row"><button type="button" class="btn-y" data-act="facpdf">⬇ PDF de la facture</button><button type="button" data-act="facxml">⬇ XML Factur-X</button><button type="button" data-act="faccsv">⬇ CSV (Excel)</button><button type="button" data-act="facprint">🖨 Imprimer</button></div></section>
  </div>`;
}
function facTopHtml(T){return `<span>Total de la facture</span><div class="fxtt"><span>HT <b>${eur(T.ht)}</b></span><span>TVA <b>${eur(r2(T.ttc-T.ht))}</b></span><span class="big">TTC <b>${eur(T.ttc)}</b></span></div>`}
function facUpd(){const D=FAC[cur].data;const T=facTot(D);D.sections.forEach((s,i)=>{s.lines.forEach((l,j)=>{const e=document.querySelector(`[data-fclt="${i}.${j}"]`);if(e)e.textContent=num(l.pu)?eur(r2(num(l.q)*num(l.pu))):'Prix ?';const r=e&&e.closest('.fxr');if(r)r.classList.toggle('ko',!num(l.pu))});const st=document.querySelector(`[data-fcst="${i}"]`);if(st)st.textContent=eur(r2(s.lines.reduce((a,l)=>a+num(l.q)*num(l.pu),0)));const sp=document.querySelector(`[data-fcsp="${i}"]`);if(sp){const ko=s.lines.some(l=>!num(l.pu));sp.className='b6pill '+(ko?'b6-warn':'b6-ok');sp.textContent=ko?'À chiffrer':'Chiffré'}});const t=$('factot');if(t)t.innerHTML=pfTotHtml(T);const tp=$('factop');if(tp)tp.innerHTML=facTopHtml(T)}
function facFlat(key){
  const f=FAC[key],D=f.data,[y,m]=f.periode.split('-').map(Number);
  return {...D,ref:D.titre,livraison:iso(new Date(y,m,0)),note:[D.titre,D.note].filter(Boolean).join('\n'),lines:D.sections.flatMap(s=>s.lines.map(l=>({...l,des:`${l.des} – ${s.titre}`})))};
}
function facCsv(key){
  const D=FAC[key].data;const rows=[['N° facture','Date','Échéance','Client','SIRET client','Dossier','Libellé','Quantité','Unité','PU HT','TVA %','Total HT']];
  D.sections.forEach(s=>s.lines.forEach(l=>rows.push([D.numero,fd(D.date),fd(D.echeance),D.buyer.rs,D.buyer.siret,s.titre,l.des,fr2(l.q),l.unit,fr2(l.pu),fr2(l.tva),fr2(r2(num(l.q)*num(l.pu)))])));
  return '﻿'+rows.map(r=>r.map(csvq).join(';')).join('\r\n');
}
function facPrint(key){
  const D=FAC[key].data,T=facTot(D),soc=SOC(),B=D.buyer;const w=printDoc();
  const u=x=>({U:'U',h:'h',km:'km',forfait:'U'})[x]||x;
  w.document.write(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Facture ${xe(D.numero)}</title><style>body{font:12px/1.35 Arial,sans-serif;color:#111;margin:24px}h1{font-size:20px;margin:0}table{width:100%;border-collapse:collapse;margin-top:14px}th{background:#e6e6e6;text-align:left;padding:6px}td{padding:5px 6px;border-bottom:1px solid #ddd}.n{text-align:right;white-space:nowrap}.sec td{font-weight:700;padding-top:10px;border-bottom:0}.ln td:first-child{padding-left:14px}.two{display:flex;justify-content:space-between;gap:24px}.box{min-width:42%}.tot{width:auto;margin-left:auto}.tot td{border:0}.big td{font-weight:700;font-size:14px;border-top:2px solid #111}.m{font-size:10px;color:#444;margin-top:18px;white-space:pre-wrap}small{color:#666}</style></head><body>
  <div class="two"><div><h1>${xe(soc.nom||CO.name)}</h1><div>${xe(soc.adresse||'')} ${xe(soc.cp||'')} ${xe(soc.ville||'')}</div><div>SIRET ${xe(soc.siret||'—')} · TVA ${xe(soc.tva||'—')}</div><div>${xe([soc.email,soc.tel].filter(Boolean).join(' · '))}</div></div>
  <div style="text-align:right"><h1>FACTURE</h1><div>N° ${xe(D.numero)}</div><div>Date : ${fd(D.date)}</div><div>Échéance : ${fd(D.echeance)}</div></div></div>
  <div class="two" style="margin-top:14px"><div></div><div class="box"><small>ADRESSE FACTURATION</small><br><b>${xe(B.rs)}</b><br>${xe(B.adresse)}<br>${xe(B.cp)} ${xe(B.ville)}${B.email?'<br>'+xe(B.email):''}${B.siret?'<br>SIRET '+xe(B.siret):''}</div></div>
  <p style="margin-top:18px"><b>Titre :</b> ${xe(D.titre)}</p>
  <table><thead><tr><th>Libellé</th><th class="n">Quantité</th><th class="n">P.U HT</th><th class="n">TVA</th><th class="n">Total HT</th></tr></thead><tbody>
  ${D.sections.map(s=>`<tr class="sec"><td colspan="5">${xe(s.titre)}</td></tr>${s.lines.map(l=>`<tr class="ln"><td>${xe(l.des)}</td><td class="n">${fr2(l.q)} ${u(l.unit)}</td><td class="n">${fr2(l.pu)}</td><td class="n">${fr2(l.tva)}%</td><td class="n">${fr2(r2(num(l.q)*num(l.pu)))}</td></tr>`).join('')}`).join('')}</tbody></table>
  <table class="tot"><tr><td>Total HT</td><td class="n">${eur(T.ht)}</td></tr>${T.taxes.map(t=>`<tr><td>TVA ${fr2(t.rate)} %</td><td class="n">${eur(t.amount)}</td></tr>`).join('')}<tr class="big"><td>Total TTC</td><td class="n">${eur(T.ttc)}</td></tr></table>
  ${D.note?`<p style="white-space:pre-wrap">${xe(D.note)}</p>`:''}
  <div class="m">${soc.iban?'IBAN : '+xe(soc.iban)+(soc.bic?' · BIC : '+xe(soc.bic):'')+'\n':''}${xe([pfMentions().pmd,pfMentions().pmt,pfMentions().aab].join(' '))}</div>
  </body></html>`);w.document.close();
}

// facture en vrai PDF, propre, prête à envoyer par mail
async function facPdf(key){
  const D=FAC[key].data,T=facTot(D),soc=SOC(),B=D.buyer;
  await loadPdfLib();const {PDFDocument,StandardFonts,rgb}=window.PDFLib;
  const doc=await PDFDocument.create();doc.setTitle('Facture '+(D.numero||''));doc.setAuthor(soc.nom||CO.name);
  const F=await doc.embedFont(StandardFonts.Helvetica),FB=await doc.embedFont(StandardFonts.HelveticaBold);
  const ok=new Map();const san=x=>[...String(x??'').replace(/[\u2019\u2018]/g,"'").replace(/\u202f|\u00a0/g,' ')].map(c=>{if(c==='\n')return c;if(!ok.has(c)){try{F.encodeText(c);ok.set(c,true)}catch(e){ok.set(c,false)}}return ok.get(c)?c:''}).join('');
  const W=595.28,H=841.89,M=42,navy=rgb(.129,.196,.369),ink=rgb(.07,.07,.09),mute=rgb(.38,.4,.44),line=rgb(.87,.88,.89),tint=rgb(.95,.96,.98);
  const tw=(t,sz,b)=>(b?FB:F).widthOfTextAtSize(san(t),sz);
  const txt=(p,x,y,t,o={})=>p.drawText(san(t),{x,y,size:o.s||9.5,font:o.b?FB:F,color:o.c||ink});
  const rtx=(p,x,y,t,o={})=>txt(p,x-tw(t,o.s||9.5,o.b),y,t,o);
  const wrap=(t,w,sz,b)=>{const out=[];for(const para of san(t).split('\n')){let cur='';for(const wd of para.split(/\s+/)){const nx=cur?cur+' '+wd:wd;if(tw(nx,sz,b)<=w)cur=nx;else{if(cur)out.push(cur);let x=wd;while(tw(x,sz,b)>w){let k=x.length;while(k>1&&tw(x.slice(0,k),sz,b)>w)k--;out.push(x.slice(0,k));x=x.slice(k)}cur=x}}out.push(cur)}return out};
  let logo=null;try{const r=await fetch('logo.png');if(r.ok)logo=await doc.embedPng(new Uint8Array(await r.arrayBuffer()))}catch(e){}
  const unit=x=>({U:'U',h:'h',km:'km',forfait:'forfait'})[x]||x||'';
  const pages=[];let p,y;
  const cols={q:M+300,pu:M+382,tva:M+430,tot:W-M-8};
  const thead=()=>{p.drawRectangle({x:M,y:y-6,width:W-2*M,height:20,color:navy});const o={s:8.5,b:1,c:rgb(1,1,1)};txt(p,M+8,y,'Désignation',o);rtx(p,cols.q,y,'Quantité',o);rtx(p,cols.pu,y,'P.U HT',o);rtx(p,cols.tva,y,'TVA',o);rtx(p,cols.tot,y,'Total HT',o);y-=24};
  const newPage=first=>{p=doc.addPage([W,H]);pages.push(p);y=H-M;
    if(first){if(logo){const k=Math.min(110/logo.width,46/logo.height);p.drawImage(logo,{x:M,y:y-logo.height*k+4,width:logo.width*k,height:logo.height*k});}
      let yy=y-58;txt(p,M,yy,soc.nom||CO.name,{s:11,b:1});yy-=13;
      [[soc.adresse,[soc.cp,soc.ville].filter(Boolean).join(' ')].filter(Boolean).join(', '),[soc.tel,soc.email].filter(Boolean).join(' · '),soc.siret?'SIRET '+soc.siret+(soc.tva?' · TVA '+soc.tva:''):''].filter(Boolean).forEach(l=>{txt(p,M,yy,l,{s:8.5,c:mute});yy-=11});
      rtx(p,W-M,y-14,'FACTURE',{s:22,b:1,c:navy});rtx(p,W-M,y-32,'N° '+(D.numero||'—'),{s:10.5,b:1});
      rtx(p,W-M,y-46,'Date : '+fd(D.date),{s:9,c:mute});rtx(p,W-M,y-58,'Échéance : '+fd(D.echeance),{s:9,c:mute});
      const bx=W-M-230,by=y-82;const bl=[B.rs,B.adresse,[B.cp,B.ville].filter(Boolean).join(' '),B.siret?'SIRET '+B.siret:'',B.tva?'TVA '+B.tva:'',B.email].filter(Boolean);
      const bh=22+bl.length*12;p.drawRectangle({x:bx,y:by-bh,width:230,height:bh,color:tint,borderColor:line,borderWidth:.6});
      txt(p,bx+10,by-13,'FACTURÉ À',{s:7.5,b:1,c:mute});bl.forEach((l,i)=>txt(p,bx+10,by-26-i*12,l,{s:i?9:10,b:!i}));
      y=Math.min(yy,by-bh)-22;
      if(D.titre){for(const l of wrap('Objet : '+D.titre,W-2*M,9.5,1)){txt(p,M,y,l,{b:1});y-=13}y-=6}}
    else{txt(p,M,y-4,(soc.nom||CO.name)+' · Facture N° '+(D.numero||''),{s:8.5,c:mute});y-=26}
    thead()};
  const need=h=>{if(y-h<M+40)newPage(false)};
  newPage(true);
  for(const sct of D.sections){
    const tl=wrap(sct.titre,W-2*M-16,9,1);need(tl.length*12+22);
    p.drawRectangle({x:M,y:y-4-(tl.length-1)*12,width:W-2*M,height:12*tl.length+6,color:tint});
    tl.forEach((l,i)=>txt(p,M+8,y-i*12,l,{s:9,b:1,c:navy}));y-=tl.length*12+8;
    for(const l of sct.lines){const dl=wrap(l.des,cols.q-M-70,9.5);need(dl.length*12+6);
      dl.forEach((x,i)=>txt(p,M+14,y-i*12,x));
      rtx(p,cols.q,y,String(r2(num(l.q))).replace('.',',')+' '+unit(l.unit));rtx(p,cols.pu,y,num(l.pu)?eur(num(l.pu)):'—');rtx(p,cols.tva,y,String(r2(num(l.tva))).replace('.',',')+' %');rtx(p,cols.tot,y,eur(r2(num(l.q)*num(l.pu))),{b:1});
      y-=dl.length*12+2;p.drawLine({start:{x:M,y:y+4},end:{x:W-M,y:y+4},thickness:.4,color:line});y-=8}
    y-=4}
  // totaux
  const rows=[['Total HT',eur(T.ht)],...T.taxes.map(t=>['TVA '+fr2(t.rate)+' % sur '+eur(t.base),eur(t.amount)])];if(T.acompte)rows.push(['Acompte reçu','− '+eur(T.acompte)]);
  need(rows.length*15+50);y-=6;const tx=W-M-230;
  rows.forEach(([a,b])=>{txt(p,tx,y,a,{c:mute});rtx(p,W-M-8,y,b);y-=15});
  y-=8;p.drawRectangle({x:tx-8,y:y-10,width:238,height:26,color:navy});txt(p,tx,y-1,T.acompte?'Net à payer':'Total TTC',{s:11,b:1,c:rgb(1,1,1)});rtx(p,W-M-8,y-1,eur(T.acompte?T.net:T.ttc),{s:12,b:1,c:rgb(1,1,1)});y-=36;
  if(D.note){for(const l of wrap(D.note,W-2*M,9)){need(12);txt(p,M,y,l,{s:9});y-=12}y-=6}
  const mt=pfMentions();const foot=[soc.iban?'Règlement par virement · IBAN '+soc.iban+(soc.bic?' · BIC '+soc.bic:''):'','À régler avant le '+fd(D.echeance)+'.',mt.pmd,mt.pmt,mt.aab].filter(Boolean);
  const fl=foot.flatMap(l=>wrap(l,W-2*M,7.8));need(fl.length*10+10);y-=4;p.drawLine({start:{x:M,y:y+8},end:{x:W-M,y:y+8},thickness:.5,color:line});
  fl.forEach(l=>{txt(p,M,y-2,l,{s:7.8,c:mute});y-=10});
  pages.forEach((pg,i)=>rtx(pg,W-M,24,`Page ${i+1} / ${pages.length}`,{s:7.5,c:mute}));
  const nm=String(D.numero||'facture').replace(/[^\w.-]+/g,'-');const who=fold(B.rs||'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,40);
  return savePdf(await doc.save(),`Facture-${nm}${who?'-'+who:''}.pdf`,'Facture '+(D.numero||''));
}
/* ========= Événements ========= */
const m=$('main');
/* ========= Rentabilité (bureau) : ce qui rentre, ce qui sort ========= */
// Recettes = montant HT des rapports envoyés (préfacture si elle existe, sinon calcul automatique) ; dépenses = tickets scannés (TTC)
const RG={semaine:['Semaine','12 dernières semaines'],mois:['Mois','12 derniers mois'],annee:['Année','5 dernières années']};
let RS={g:'mois',ref:iso(today()),end:iso(today()),who:'all',tab:{}},RD=null,rRO=[];
const wkStart=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());return addD(x,-((x.getDay()+6)%7))};
function rPer(g,ref){
  const d=typeof ref==='string'?parse(ref):ref;
  if(g==='semaine'){const f=wkStart(d);return {g,from:f,to:addD(f,7)}}
  if(g==='mois')return {g,from:new Date(d.getFullYear(),d.getMonth(),1),to:new Date(d.getFullYear(),d.getMonth()+1,1)};
  return {g,from:new Date(d.getFullYear(),0,1),to:new Date(d.getFullYear()+1,0,1)};
}
const rShift=(P,n)=>rPer(P.g,P.g==='semaine'?addD(P.from,7*n):P.g==='mois'?new Date(P.from.getFullYear(),P.from.getMonth()+n,1):new Date(P.from.getFullYear()+n,0,1));
const rTrend=()=>{const P=rPer(RS.g,RS.end),n=RS.g==='annee'?5:12;return Array.from({length:n},(_,i)=>rShift(P,i-n+1))};
const shF=new Intl.DateTimeFormat('fr-FR',{day:'numeric',month:'short'}),mF=new Intl.DateTimeFormat('fr-FR',{month:'short'});
const wkNum=d=>{const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()));const n=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-n);const y=new Date(Date.UTC(t.getUTCFullYear(),0,1));return Math.ceil(((t-y)/864e5+1)/7)};
function rLabel(P,short){
  if(P.g==='semaine')return short?'S'+wkNum(P.from):`Semaine ${wkNum(P.from)} · du ${shF.format(P.from)} au ${shF.format(addD(P.to,-1))} ${addD(P.to,-1).getFullYear()}`;
  if(P.g==='mois')return short?cap(mF.format(P.from)).replace('.',''):cap(monF.format(P.from));
  return String(P.from.getFullYear());
}
async function pageAll(mk){let out=[];for(let i=0;;i+=1000){const d=await must(mk().range(i,i+999));out=out.concat(d);if(d.length<1000)return out}}
const RSEL='id,num,tech_id,client_id,status,kind:data->>kind,date:data->>date,lignes:data->lignes,diag:data->>diag,horsZone:data->horsZone,km:data->>km,temps:data->>temps,taux:data->>taux,design:data->mat->>design,produits:data->liv->produits,fourniture:data->liv->>fourniture,rs:data->cli->>rs';
function liteBon(r){
  if(r.data)return fromRow(r);
  return fromRow({...r,data:{kind:r.kind||'lucky',date:r.date||'',lignes:Array.isArray(r.lignes)?r.lignes:[],diag:r.diag||'',horsZone:r.horsZone===true,km:r.km||'',temps:r.temps||'',taux:r.taux||'',mat:{design:r.design||''},liv:{produits:Array.isArray(r.produits)?r.produits:[],fourniture:r.fourniture||''},cli:{rs:r.rs||''}}});
}
function bonCA(b){
  const p=PF[b.id];if(p&&!p._new)return pfTot(p.data).ht;
  if(!PFK.includes(b.kind))return 0;
  return pfTot({lines:pfGen(b),acompte:0}).ht;
}
async function loadR(){
  const T=rTrend(),from=iso(T[0].from),to=iso(T[T.length-1].to);
  const [bn,tk]=await Promise.all([
    pageAll(()=>sb.from('bons').select(RSEL).neq('status','brouillon').gte('data->>date',from).lt('data->>date',to).order('num')),
    pageAll(()=>sb.from('tickets').select('id,tech_id,date,montant,category').gte('date',from).lt('date',to).order('date')),
    loadPF(),loadFac(),loadCH()]);
  const fu=await pageAll(()=>sb.from('tickets').select('*').eq('category','Carburant').gte('date',iso(addD(parse(from),-120))).lt('date',to).order('date'));
  RD={from,to,bons:bn.map(liteBon).map(b=>(b._ca=bonCA(b),b)),tk,fuel:fuelChain(fu),at:new Date()};
  await signUrls('tickets',RD.fuel.flatMap(t=>[t.path,cptOf(t)]).filter(Boolean));
}
// change la période affichée ; la fenêtre d'évolution suit si on sort de ses bornes
async function rGo(ref,g){
  if(g){RS.g=g;RS.end=iso(today())}RS.ref=ref;
  const T=rTrend(),P=rPer(RS.g,ref);if(P.from<T[0].from||P.from>=T[T.length-1].to)RS.end=ref;
  const T2=rTrend();if(!RD||iso(T2[0].from)<RD.from||iso(T2[T2.length-1].to)>RD.to)await loadR();
  render();
}
// qui : un technicien ou toute l'équipe ; les rapports faits par le bureau vont dans « Bureau / non attribué »
const rKey=id=>techs().some(p=>p.id===id)?id:'_';
const rIn=(P,s)=>s>=iso(P.from)&&s<iso(P.to);
function rAgg(P,who){
  const bs=RD.bons.filter(b=>rIn(P,b.date)&&(who==='all'||rKey(b.tech_id)===who));
  const tk=RD.tk.filter(t=>rIn(P,t.date)&&(who==='all'||rKey(t.tech_id)===who));
  const rec=bs.reduce((s,b)=>s+b._ca,0),dep=tkSum(tk),days=new Set(bs.map(b=>b.date)).size;
  return {bs,tk,rec,dep,res:rec-dep,n:bs.length,days,perDay:days?rec/days:0};
}
function rBuckets(P){
  if(P.g==='annee')return Array.from({length:12},(_,i)=>{const f=new Date(P.from.getFullYear(),i,1);return {g:'mois',from:f,to:new Date(f.getFullYear(),i+1,1)}});
  const out=[];for(let d=new Date(P.from);d<P.to;d=addD(d,1))out.push({g:'jour',from:d,to:addD(d,1)});return out;
}
const bLabel=(B,short)=>B.g==='jour'?(short?String(B.from.getDate()):cap(dayLongF.format(B.from))):rLabel(B,short);
const pct=(a,b)=>b?Math.round((a-b)/Math.abs(b)*100):null;
function delta(a,b,good=1){
  const p=pct(a,b);if(p===null)return '<small class="dl">—</small>';
  const up=p>=0,ok=up===(good>0);
  return `<small class="dl ${p===0?'':ok?'ok':'ko'}">${p===0?'=':up?'▲':'▼'} ${Math.abs(p)} %</small>`;
}
/* ========= Charges du mois (bureau) : salaires des techniciens, véhicules, intérim ========= */
// montants mensuels réglés par le bureau (table « charges », invisible des techniciens) ; ramenés à la période affichée
let CH=null,CHE=null,CHX=null,CHM='';
const CHP={tout:"Toute l'activité",lrms:'LRMS seulement'};
const nkey=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim().split(/\s+/)[0];
function chSal(p){const D=CH||{},s=D.salaires||{};if(s[p.id]!=null&&s[p.id]!=='')return num(s[p.id]);const n=(D.sal_noms||{})[nkey(p.name)];return n!=null?num(n):0}
// chiffres réels d'un mois (s'ils ont été saisis), sinon le montant habituel
const ym=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
const chR=m=>((CH||{}).reel||{})[m]||null;
const has=v=>v!=null&&v!=='';
function chSalM(p,m){const v=chR(m)?.salaires?.[p.id];return has(v)?num(v):chSal(p)}
function chLigM(l,m){const v=chR(m)?.lignes?.[l.id];return has(v)?num(v):num(l.montant)}
// mois couverts par la période, avec leur poids (semaine : 12/52 du mois ; année en cours : mois écoulés)
function chMonths(P){
  if(P.g==='semaine')return [{m:ym(P.from),w:12/52}];if(P.g==='mois')return [{m:ym(P.from),w:1}];
  const t=today(),y=P.from.getFullYear(),n=y===t.getFullYear()?t.getMonth()+1:12;
  return Array.from({length:n},(_,i)=>({m:ym(new Date(y,i,1)),w:1}));
}
async function loadCH(){
  const {data,error}=await sb.from('charges').select('data').eq('id',1).maybeSingle();
  if(error){CH=null;CHE=/charges/.test(error.message)?'sql':errMsg(error);return}
  CHE=null;CH=data?.data||{lignes:[],salaires:{}};
  (CH.lignes=CH.lignes||[]).forEach((l,i)=>{if(!l.id)l.id='l'+i});CH.reel=CH.reel||{};
}
const e0=n=>(Math.round(n)||0).toLocaleString('fr-FR')+' €';
function chBilan(P){
  const T=techs(),L=CH.lignes||[],M=chMonths(P);
  const sumL=po=>M.reduce((s,x)=>s+x.w*L.filter(l=>(l.poste==='lrms')===po).reduce((t,l)=>t+chLigM(l,x.m),0),0);
  const veh=sumL(false),lrms=sumL(true);
  const part=T.length?veh/T.length:0;
  const gens=T.map(p=>{const a=rAgg(P,p.id),sal=M.reduce((s,x)=>s+x.w*chSalM(p,x.m),0),cout=sal+a.dep+part;return {p,a,sal,part,cout,res:a.rec-cout}});
  const all=rAgg(P,'all'),sal=gens.reduce((s,g)=>s+g.sal,0);
  const recL=all.bs.filter(b=>b.kind==='lrms').reduce((s,b)=>s+b._ca,0);
  const tot=sal+veh+lrms+all.dep;
  return {T,gens,all,sal,veh,lrms,recL,tot,res:all.rec-tot,M,nR:M.filter(x=>chR(x.m)).length};
}
// anneau : part de chaque poste dans les charges (2 px d'écart entre les parts)
function donut(parts,center,sub){
  const tot=parts.reduce((s,p)=>s+Math.max(0,p.v),0),R=70,r=48,C=90;let a=-Math.PI/2,g='';
  const pt=(rad,an)=>`${(C+rad*Math.cos(an)).toFixed(2)},${(C+rad*Math.sin(an)).toFixed(2)}`;
  parts.filter(p=>p.v>0).forEach(p=>{
    const sw=p.v/tot*Math.PI*2,b=a+sw,big=sw>Math.PI?1:0;
    g+=sw>=Math.PI*2-1e-6?`<circle cx="${C}" cy="${C}" r="${(R+r)/2}" fill="none" stroke-width="${R-r}" class="${p.c}"><title>${esc(p.l)} : ${e0(p.v)}</title></circle>`
     :`<path class="${p.c}" d="M${pt(R,a)}A${R},${R} 0 ${big} 1 ${pt(R,b)}L${pt(r,b)}A${r},${r} 0 ${big} 0 ${pt(r,a)}Z"><title>${esc(p.l)} : ${e0(p.v)} (${Math.round(p.v/tot*100)} %)</title></path>`;
    a=b;
  });
  if(!tot)g=`<circle cx="${C}" cy="${C}" r="${(R+r)/2}" fill="none" stroke="var(--rule)" stroke-width="${R-r}"/>`;
  return `<svg viewBox="0 0 180 180" class="dnut" role="img" aria-label="Répartition des charges">${g}<text x="90" y="88" text-anchor="middle" class="dv">${e0(tot)}</text><text x="90" y="106" text-anchor="middle" class="dl">${sub}</text></svg>`;
}
// jauge : ce que le technicien rapporte face à ce qu'il coûte
function ring(rec,cout){
  const p=cout?rec/cout:0,R=40,c=2*Math.PI*R,ok=p>=1;
  return `<svg viewBox="0 0 100 100" class="ring" aria-hidden="true"><circle cx="50" cy="50" r="${R}" class="rt"/>${p>0?`<circle cx="50" cy="50" r="${R}" class="${ok?'rok':'rko'}" stroke-dasharray="${(Math.min(1,p)*c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 50 50)"/>`:''}<text x="50" y="56" text-anchor="middle">${cout?Math.round(p*100)+' %':'—'}</text></svg>`;
}
function vCharges(P){
  const ed=`<button type="button" data-act="chedit">${CHX?'Fermer':'✎ Modifier les charges'}</button>`;
  if(CHE==='sql')return '<p class="mailko">Les charges ne sont pas encore installées dans la base.</p>';
  if(CHE)return `<p class="mailko">Charges : ${esc(CHE)}</p>`;
  if(!CH)return '';
  const B=chBilan(P),live=rIn(P,iso(today())),f=B.M.length;
  const per=P.g==='semaine'?'la semaine':P.g==='mois'?'le mois':(f===12?"l'année":`${f} mois`);
  const src=P.g==='annee'?(B.nR?`<span class="chsrc ok">Chiffres réels pour ${B.nR} mois sur ${f}, moyenne pour les autres</span>`:'<span class="chsrc">Montants habituels (moyenne) : aucun chiffre réel saisi cette année</span>')
   :(B.nR?`<span class="chsrc ok">✓ Chiffres réels de ${esc(cap(monF.format(parse(B.M[0].m+'-01'))))}</span>`:`<span class="chsrc">Montants habituels (moyenne) · <button type="button" class="lnk" data-act="chedit" data-chm="${B.M[0].m}">saisir les chiffres réels de ${esc(monF.format(parse(B.M[0].m+'-01')))}</button></span>`);
  const parts=[{l:'Salaires des techniciens',v:B.sal,c:'c1'},{l:'Véhicules',v:B.veh,c:'c2'},{l:'Intérim et Rent-a-car (LRMS)',v:B.lrms,c:'c3'},{l:'Tickets (essence, outillage, matériel)',v:B.all.dep,c:'c4'}];
  const one=RS.who!=='all';
  const glob=one?'':`<section class="panel chg"><h2>Toute l'entreprise <small class="note">${esc(rLabel(P))}</small></h2>
   <div class="chsum"><div><span>Ce qui rentre</span><b>${e0(B.all.rec)}</b></div><i>−</i><div><span>Ce que ça coûte</span><b>${e0(B.tot)}</b></div><i>=</i><div class="${B.res<0?'neg':'pos'}"><span>${B.res<0?'Il manque':'Il reste'}</span><b>${e0(Math.abs(B.res))}</b></div></div>
   <div class="chd">${donut(parts,0,'de charges')}<ul class="chleg">${parts.map(p=>`<li><i class="${p.c}"></i><span>${esc(p.l)}</span><b>${e0(p.v)}</b></li>`).join('')}</ul></div>
   <div class="chl"><b>Livraisons LRMS</b><span>rapporte ${e0(B.recL)} · intérim + Rent-a-car ${e0(B.lrms)} · <strong class="${B.recL-B.lrms<0?'neg':'pos'}">${B.recL-B.lrms<0?'manque':'reste'} ${e0(Math.abs(B.recL-B.lrms))}</strong></span></div></section>`;
  const cards=B.gens.filter(g=>!one||g.p.id===RS.who).map(g=>`<div class="chc"><div class="chch">${ring(g.a.rec,g.cout)}<div><h3>${esc(g.p.name)}</h3><p class="${g.res<0?'neg':'pos'}"><b>${g.res<0?'−':'+'} ${e0(Math.abs(g.res))}</b></p><small class="note">${g.cout?(g.a.rec>=g.cout?'Il rapporte plus qu\'il ne coûte':`Il couvre ${Math.round(g.a.rec/g.cout*100)} % de ce qu'il coûte`):'Salaire non renseigné'}</small></div></div>
    <dl><dt>Il rapporte</dt><dd>${e0(g.a.rec)} <small class="note">(${g.a.n} rapport${g.a.n>1?'s':''})</small></dd><dt>Salaire</dt><dd>${e0(g.sal)}</dd><dt>Ses tickets</dt><dd>${e0(g.a.dep)}</dd><dt>Part des véhicules</dt><dd>${e0(g.part)}</dd><dt>Il coûte</dt><dd><b>${e0(g.cout)}</b></dd></dl>${chPas(g)}</div>`).join('');
  return `<div class="rch" style="margin:22px 0 10px"><div><h2 style="margin:0">Avec les charges</h2><p class="note">Salaires, véhicules, intérim et tickets sur ${per}${live&&P.g==='mois'?' (charges du mois entier, même si le mois n\'est pas fini)':''}.</p>${src}</div>${ed}</div>
   ${CHX?chEdit():''}
   ${glob}
   <h2 style="margin-top:18px">Chaque technicien <small class="note">ce qu'il rapporte face à ce qu'il coûte</small></h2>
   <div class="chcs">${cards||'<p class="note">Aucun technicien.</p>'}</div>
   <p class="note" style="margin-top:10px">Ce qu'il coûte = son salaire + ses tickets + une part égale des véhicules (location, assurance…). L'intérim et le Rent-a-car sont comptés sur les livraisons LRMS. Montants tels que saisis (salaires en net, intérim et Rent-a-car en TTC), face aux recettes HT.</p>`;
}
// coût fixe du gars (salaire + part des véhicules) découpé par jour, semaine, mois et année ; 21,67 jours travaillés par mois
const JPM=21.67;
function chPas(g){
  const T=techs(),veh=(CH.lignes||[]).filter(l=>l.poste!=='lrms').reduce((s,l)=>s+num(l.montant),0),m=chSal(g.p)+(T.length?veh/T.length:0);
  if(!m)return '';
  const pd=g.a.perDay,ok=pd>=m/JPM;
  return `<div class="chpas"><b>Ce qu'il coûte</b><div><span>le jour</span><b>${e0(m/JPM)}</b></div><div><span>la semaine</span><b>${e0(m*12/52)}</b></div><div><span>le mois</span><b>${e0(m)}</b></div><div><span>l'année</span><b>${e0(m*12)}</b></div>
   <p>Il doit rapporter au moins <b>${e0(m/JPM)}</b> par jour travaillé.${g.a.days?` En ce moment : <strong class="${ok?'pos':'neg'}">${e0(pd)} par jour</strong> ${ok?'✓':'✗'}`:''}</p></div>`;
}
function chEdit(){
  const D=CH||{},L=D.lignes||[],t=today();
  const ms=Array.from({length:13},(_,i)=>ym(new Date(t.getFullYear(),t.getMonth()+1-i,1)));
  if(CHM&&!ms.includes(CHM))ms.push(CHM);
  const pick=`<label class="chpick"><span>Quels montants ?</span><select id="chm"><option value="">Montants habituels (la moyenne, pour tous les mois)</option>${ms.map(m=>`<option value="${m}" ${CHM===m?'selected':''}>Chiffres réels de ${esc(monF.format(parse(m+'-01')))}${chR(m)?' ✓':''}</option>`).join('')}</select></label>`;
  if(CHM){
    const R=(D.reel||{})[CHM]||{},lab=esc(monF.format(parse(CHM+'-01')));
    return `<section class="panel chedit">${pick}<p class="note">Mettez les vrais montants de ${lab}. Une case vide = on garde le montant habituel (grisé).</p>
     <h3>Salaires des techniciens <small class="note">${lab}</small></h3>
     ${techs().map(p=>`<label class="chrow"><span>${esc(p.name)}</span><input data-chs="${p.id}" inputmode="decimal" value="${has(R.salaires?.[p.id])?R.salaires[p.id]:''}" placeholder="${chSal(p)||0}"> €</label>`).join('')}
     <h3 style="margin-top:14px">Autres charges <small class="note">${lab}</small></h3>
     ${L.map((l,i)=>`<label class="chrow"><span>${esc(l.label||'Sans nom')}${l.poste==='lrms'?' <small class="note">(LRMS)</small>':''}</span><input data-chl="${i}|reel" inputmode="decimal" value="${has(R.lignes?.[l.id])?R.lignes[l.id]:''}" placeholder="${num(l.montant)}"> €</label>`).join('')}
     <div class="row" style="margin-top:10px">${chR(CHM)?`<button type="button" data-act="chclr">Effacer les chiffres de ${lab}</button>`:''}<button type="button" class="btn-k" data-act="chsave">Enregistrer</button></div></section>`;
  }
  return `<section class="panel chedit">${pick}<h3>Salaires des techniciens <small class="note">par mois</small></h3>
   ${techs().map(p=>`<label class="chrow"><span>${esc(p.name)}</span><input data-chs="${p.id}" inputmode="decimal" value="${chSal(p)||''}" placeholder="0"> €</label>`).join('')}
   <h3 style="margin-top:14px">Autres charges <small class="note">par mois</small></h3>
   ${L.map((l,i)=>`<div class="chrow"><input data-chl="${i}|label" value="${esc(l.label||'')}" placeholder="Nom" aria-label="Nom de la charge"><input data-chl="${i}|montant" inputmode="decimal" value="${l.montant??''}" placeholder="0" aria-label="Montant par mois"> €<select data-chl="${i}|poste" aria-label="Concerne">${Object.entries(CHP).map(([k,v])=>`<option value="${k}" ${(l.poste||'tout')===k?'selected':''}>${v}</option>`).join('')}</select><button type="button" data-chdel="${i}" aria-label="Supprimer">✕</button></div>`).join('')}
   <div class="row" style="margin-top:10px"><button type="button" data-act="chadd">+ Ajouter une charge</button><button type="button" class="btn-k" data-act="chsave">Enregistrer</button></div></section>`;
}
/* ===== carburant : kilomètres, pleins, consommation (bureau) ===== */
// les pleins d'un même véhicule (immatriculation, sinon le technicien) sont enchaînés : km = compteur - compteur du plein précédent
const vehKey=t=>String(t.immat||'').toUpperCase().replace(/[^A-Z0-9]/g,'')||'tech:'+t.tech_id;
function fuelChain(list){
  const by={};list.forEach(t=>{t._veh=vehKey(t);(by[t._veh]=by[t._veh]||[]).push(t)});
  Object.values(by).forEach(l=>{l.sort((a,b)=>(a.date+(a.kmc??9e9).toString().padStart(10,'0')+(a.created_at||'')).localeCompare(b.date+(b.kmc??9e9).toString().padStart(10,'0')+(b.created_at||'')));
    let prev=null;l.forEach(t=>{t._dist=null;t._l100=null;if(t.kmc){if(prev){t._dist=t.kmc-prev.kmc;if(t._dist>0&&t._dist<3000&&num(t.litres))t._l100=num(t.litres)/t._dist*100}prev=t}})});
  // consommation habituelle de chaque véhicule (médiane), pour repérer les pleins anormaux
  const med={};Object.entries(by).forEach(([k,l])=>{const v=l.map(t=>t._l100).filter(x=>x).sort((a,b)=>a-b);med[k]=v.length>=3?v[Math.floor(v.length/2)]:null});
  list.forEach(t=>t._med=med[t._veh]);
  return list;
}
function fAgg(F){const ok=F.filter(t=>t._dist>0&&t._dist<3000);const km=ok.reduce((s,t)=>s+t._dist,0),lk=ok.reduce((s,t)=>s+num(t.litres),0),ek=ok.reduce((s,t)=>s+num(t.montant),0);
  const L=F.reduce((s,t)=>s+num(t.litres),0),E=F.reduce((s,t)=>s+num(t.montant),0);
  return {n:F.length,L,E,km,l100:km?lk/km*100:null,e100:km?ek/km*100:null,pl:L?E/L:null}}
function fAlerts(F){const a=[];F.forEach(t=>{const w=tname(t.tech_id)+', '+fd(t.date)+(t.immat?' ('+t.immat+')':'');
  if(!t.kmc)a.push([t,cptOf(t)?`${w} : kilométrage pas noté. Ouvrez le ticket et tapez-le d'après la photo du compteur`:`${w} : ni kilométrage ni photo du compteur`]);
  else if(t._dist!=null&&t._dist<=0)a.push([t,`${w} : compteur à ${t.kmc.toLocaleString('fr-FR')} km, pas plus haut que le plein précédent`]);
  else if(t._dist>=3000)a.push([t,`${w} : ${t._dist.toLocaleString('fr-FR')} km depuis le plein précédent, écart anormal`]);
  if(t._l100&&(t._l100>Math.max(16,(t._med||0)*1.35)))a.push([t,`${w} : ${t._l100.toFixed(1).replace('.',',')} L/100 km${t._med?' (habituellement '+t._med.toFixed(1).replace('.',',')+')':''} : plus de carburant que de kilomètres`]);
  if(num(t.litres)>90)a.push([t,`${w} : ${num(t.litres).toFixed(0)} L en un plein, plus qu'un réservoir`]);
  if(t._dist>0&&t._dist<40)a.push([t,`${w} : seulement ${t._dist} km depuis le plein précédent`]);});
  const seen={};F.forEach(t=>{const k=t.tech_id+'|'+t.date;(seen[k]=seen[k]||[]).push(t)});Object.values(seen).filter(l=>l.length>1).forEach(l=>a.push([l[1],`${tname(l[0].tech_id)}, ${fd(l[0].date)} : ${l.length} pleins le même jour`]));
  return a}
function vFuel(P){
  if(!RD||!RD.fuel)return '';
  const all=RD.fuel.filter(t=>rIn(P,t.date)),F=all.filter(t=>RS.who==='all'||rKey(t.tech_id)===RS.who);
  const A=fAgg(F),n1=x=>x==null?'—':x.toFixed(1).replace('.',',');
  const tile=(l,v)=>`<div class="kpi"><span>${l}</span><b>${v}</b></div>`;
  const rowsT=techs().map(p=>({l:p.name,k:p.id,...fAgg(all.filter(t=>t.tech_id===p.id))})).filter(r=>r.n);
  const vk={};all.forEach(t=>{(vk[t._veh]=vk[t._veh]||[]).push(t)});
  const rowsV=Object.entries(vk).map(([k,l])=>({l:k.startsWith('tech:')?'Véhicule de '+tname(k.slice(5))+' (immat. non notée)':k,who:[...new Set(l.map(t=>tname(t.tech_id)))].join(', '),...fAgg(l)}));
  const al=fAlerts(F);
  return `<section class="panel fuelp"><h2>⛽ Carburant <small class="note">${esc(rLabel(P))} · ${esc(RS.who==='all'?"toute l'équipe":tname(RS.who))}</small></h2>
  ${F.length?`<div class="kpis">${tile('Pleins',A.n)}${tile('Litres',A.L.toFixed(0)+' L')}${tile('Dépense carburant',eur(A.E))}${tile('Kilomètres parcourus',A.km?A.km.toLocaleString('fr-FR')+' km':'—')}${tile('Consommation',A.l100?n1(A.l100)+' L/100 km':'—')}${tile('Coût aux 100 km',A.e100?eur(A.e100):'—')}${tile('Prix moyen du litre',A.pl?A.pl.toFixed(3).replace('.',',')+' €':'—')}</div>
  <div class="scroll"><table class="tbl stack"><thead><tr><th>Technicien</th><th class="num">Pleins</th><th class="num">Litres</th><th class="num">Dépense</th><th class="num">Km</th><th class="num">L/100 km</th><th class="num">€/100 km</th></tr></thead><tbody>
  ${rowsT.map(r=>`<tr class="click" data-rwho="${r.k}"><td data-l="Technicien"><b>${esc(r.l)}</b></td><td data-l="Pleins" class="num">${r.n}</td><td data-l="Litres" class="num">${r.L.toFixed(0)}</td><td data-l="Dépense" class="num">${eur(r.E)}</td><td data-l="Km" class="num">${r.km?r.km.toLocaleString('fr-FR'):'—'}</td><td data-l="L/100 km" class="num"><b>${n1(r.l100)}</b></td><td data-l="€/100 km" class="num">${r.e100?eur(r.e100):'—'}</td></tr>`).join('')}</tbody></table></div>
  <h3 style="margin-top:14px">Par véhicule</h3><div class="scroll"><table class="tbl stack"><thead><tr><th>Véhicule</th><th>Conduit par</th><th class="num">Pleins</th><th class="num">Km</th><th class="num">L/100 km</th></tr></thead><tbody>
  ${rowsV.map(r=>`<tr><td data-l="Véhicule"><b>${esc(r.l)}</b></td><td data-l="Conduit par">${esc(r.who)}</td><td data-l="Pleins" class="num">${r.n}</td><td data-l="Km" class="num">${r.km?r.km.toLocaleString('fr-FR'):'—'}</td><td data-l="L/100 km" class="num">${n1(r.l100)}</td></tr>`).join('')}</tbody></table></div>
  ${al.length?`<div class="alerts"><h3>⚠️ À vérifier (${al.length})</h3><ul>${al.map(([t,m])=>`<li><button type="button" class="lnk" data-tk="${t.id}">${esc(m)}</button></li>`).join('')}</ul></div>`:'<p class="mailok">✓ Rien d\'anormal sur les pleins de la période.</p>'}`:'<p class="note">Aucun ticket de carburant sur cette période.</p>'}
  <p class="note" style="margin-top:10px">Les kilomètres viennent du compteur noté à chaque plein : c'est l'écart avec le plein précédent du même véhicule (même immatriculation). Pour une consommation juste, il faut faire le plein complet à chaque fois.</p></section>`;
}
function vCompta(){
  if(!isB())return '<p>Réservé au bureau.</p>';
  const P=rPer(RS.g,RS.ref),PP=rShift(P,-1),T=techs();
  const chips=[['all',"Toute l'équipe"],...T.map(p=>[p.id,p.name])];
  const head=`<div class="b6 b6v">`+b6head(`Ce qui rentre et ce qui sort${RD?` · mis à jour à ${RD.at.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}`:''}`,'Rentabilité',`<button type="button" class="b6btn" data-act="refresh" title="Recharger les chiffres">↻ Actualiser</button>`)+`
  <div class="rbar"><div class="seg" role="group" aria-label="Période">${Object.entries(RG).map(([k,[l]])=>`<button type="button" data-rg="${k}" aria-pressed="${RS.g===k}">${l}</button>`).join('')}</div>
   <div class="rnav"><button type="button" data-rnav="-1" aria-label="Période précédente">←</button><b>${esc(rLabel(P))}</b><button type="button" data-rnav="1" aria-label="Période suivante" ${P.to>today()?'disabled':''}>→</button>${rIn(P,iso(today()))?'':'<button type="button" data-rnav="0">Aujourd\'hui</button>'}</div></div>
  <div class="rchips" role="group" aria-label="Technicien">${chips.map(([k,l])=>`<button type="button" class="b6chip${RS.who===k?' on':''}" data-rwho="${k}" aria-pressed="${RS.who===k}">${k==='all'?'':b6av(k,'s')}${esc(l)}</button>`).join('')}</div>`;
  if(!RD)return head+'<p class="note">Chargement des chiffres…</p></div>';
  const A=rAgg(P,RS.who),live=rIn(P,iso(today()));
  // période en cours : on compare au même moment de la période précédente (ex. du 1er au 4 du mois dernier)
  const PPc=live?{...PP,to:(()=>{const e=addD(today(),1),o=e-P.from;const x=new Date(PP.from.getTime()+o);return x>PP.to?PP.to:x})()}:PP;
  const B=rAgg(PPc,RS.who);
  const per=live?{semaine:'le même moment de la semaine précédente',mois:'la même période du mois précédent (du 1er au '+today().getDate()+')',annee:"la même période de l'année précédente"}[RS.g]:{semaine:'la semaine précédente',mois:'le mois précédent',annee:"l'année précédente"}[RS.g];
  const tile=(l,v,d,cls='')=>`<div class="kpi ${cls}"><span>${l}</span><b>${v}</b>${d}</div>`;
  const kpis=`<div class="kpis">${tile('Recettes HT',eur(A.rec),delta(A.rec,B.rec))}${tile('Dépenses (tickets TTC)',eur(A.dep),delta(A.dep,B.dep,-1))}${tile('Recettes − tickets',eur(A.res),delta(A.res,B.res),A.res<0?'neg':'pos')}${tile('Interventions',A.n,delta(A.n,B.n))}${tile('Recettes par jour travaillé',eur(A.perDay),`<small class="dl">${A.days} jour${A.days>1?'s':''} travaillé${A.days>1?'s':''}</small>`)}</div>
   <p class="note" style="margin:-4px 0 14px">Flèches : comparaison avec ${per}.</p>`;
  const rows=[...T.map(p=>[p.id,p.name]),['_','Bureau / non attribué']].map(([k,l])=>({k,l,...rAgg(P,k)})).filter(r=>r.k!=='_'||r.n||r.dep);
  const mx=Math.max(1,...rows.map(r=>Math.max(r.rec,r.dep)));
  const tot=rAgg(P,'all');
  const ttab=`<div class="scroll"><table class="tbl stack rtab"><thead><tr><th>Technicien</th><th class="num">Interv.</th><th class="num">Jours</th><th class="num">Recettes HT</th><th class="num">Dépenses</th><th class="num">Résultat</th><th class="num">Recettes / jour</th></tr></thead><tbody>
   ${rows.map(r=>`<tr class="click" data-rwho="${r.k}" aria-current="${RS.who===r.k}"><td data-l="Technicien"><b>${esc(r.l)}</b><span class="rbars" aria-hidden="true"><i class="s1" style="width:${(r.rec/mx*100).toFixed(1)}%"></i><i class="s2" style="width:${(r.dep/mx*100).toFixed(1)}%"></i></span></td><td data-l="Interventions" class="num">${r.n}</td><td data-l="Jours travaillés" class="num">${r.days}</td><td data-l="Recettes HT" class="num">${eur(r.rec)}</td><td data-l="Dépenses" class="num">${eur(r.dep)}</td><td data-l="Résultat" class="num ${r.res<0?'neg':''}"><b>${eur(r.res)}</b></td><td data-l="Recettes / jour" class="num">${eur(r.perDay)}</td></tr>`).join('')}
   </tbody><tfoot><tr><td data-l="Toute l'équipe">Toute l'équipe</td><td data-l="Interventions" class="num">${tot.n}</td><td data-l="Jours" class="num rx"></td><td data-l="Recettes HT" class="num">${eur(tot.rec)}</td><td data-l="Dépenses" class="num">${eur(tot.dep)}</td><td data-l="Résultat" class="num ${tot.res<0?'neg':''}">${eur(tot.res)}</td><td data-l="" class="num rx"></td></tr></tfoot></table></div>`;
  const cats={};A.tk.forEach(t=>cats[t.category||'Autre']=(cats[t.category||'Autre']||0)+num(t.montant));
  const cl=Object.entries(cats).sort((a,b)=>b[1]-a[1]),cm=Math.max(1,...cl.map(c=>c[1]));
  const kinds={};A.bs.forEach(b=>{const k=kname(b.kind);kinds[k]=kinds[k]||{n:0,ca:0};kinds[k].n++;kinds[k].ca+=b._ca});
  const kl=Object.entries(kinds).sort((a,b)=>b[1].ca-a[1].ca),km=Math.max(1,...kl.map(k=>k[1].ca));
  const zero=A.bs.filter(b=>PFK.includes(b.kind)&&!b._ca).length;
  const who=RS.who==='all'?"toute l'équipe":tname(RS.who);
  const chart=(id,title,sub)=>`<section class="panel rchart"><div class="rch"><div><h2>${title}</h2><p class="note">${sub}</p></div><button type="button" class="lnk" data-rtab="${id}">${RS.tab[id]?'Voir le graphique':'Voir en tableau'}</button></div>
   <div class="rleg"><span><i class="s1"></i>Recettes HT</span><span><i class="s2"></i>Dépenses</span><span><i class="s3 ln"></i>Résultat</span></div>
   <div id="${id}" class="rplot${RS.tab[id]?' tab':''}"></div></section>`;
  return head+kpis+vCharges(P)+vFuel(P)+`<h2 style="margin-top:22px">Recettes et tickets</h2><div class="rgrid">
   ${chart('rtrend','Évolution · '+RG[RS.g][1],`${esc(cap(who))} · touchez une barre pour afficher cette période`)}
   ${chart('rdetail',RS.g==='annee'?'Mois par mois':'Jour par jour',esc(rLabel(P))+' · '+esc(who))}</div>
  <h2 style="margin-top:22px">Par technicien <small class="note">${esc(rLabel(P))} · touchez une ligne pour filtrer</small></h2>${ttab}
  <div class="rgrid" style="margin-top:22px">
   <section class="panel"><h2>Où part l'argent <small class="note">${esc(who)}</small></h2>${cl.length?`<div class="hbars">${cl.map(([c,v])=>`<div><span>${esc(c)}</span><span class="hb"><i class="s2" style="width:${(v/cm*100).toFixed(1)}%"></i></span><b>${eur(v)}</b></div>`).join('')}</div>`:'<p class="note">Aucun ticket sur la période.</p>'}</section>
   <section class="panel"><h2>D'où vient l'argent <small class="note">${esc(who)}</small></h2>${kl.length?`<div class="hbars">${kl.map(([k,v])=>`<div><span>${esc(k)} <small class="note">(${v.n})</small></span><span class="hb"><i class="s1" style="width:${(v.ca/km*100).toFixed(1)}%"></i></span><b>${eur(v.ca)}</b></div>`).join('')}</div>`:'<p class="note">Aucun rapport envoyé sur la période.</p>'}
   ${zero?`<p class="mailko" style="margin-top:10px">${zero} rapport${zero>1?'s':''} sans montant (prix manquants) : complétez ${zero>1?'leurs':'sa'} préfacture${zero>1?'s':''} pour des chiffres justes. <button type="button" data-go="pfs">Préfacturation</button></p>`:''}</section></div>
  <p class="note" style="margin-top:14px">Recettes : montant HT de la préfacture quand elle existe, sinon calculé depuis le rapport (tarifs et catalogue). Les PV de réception ne comptent pas. Dépenses : montants TTC des tickets scannés par les techniciens.</p></div>`;
}
function rSeries(id){
  if(id==='rtrend')return rTrend().map(P=>({P,label:rLabel(P),short:rLabel(P,1),sel:rIn(P,iso(parse(RS.ref))),...rAgg(P,RS.who)}));
  return rBuckets(rPer(RS.g,RS.ref)).map(P=>({P,label:bLabel(P),short:bLabel(P,1),fut:P.from>today(),...rAgg(P,RS.who)}));
}
function drawR(){
  rRO.forEach(o=>o.disconnect());rRO=[];
  ['rtrend','rdetail'].forEach(id=>{
    const box=$(id);if(!box)return;const S_=rSeries(id);
    if(RS.tab[id]){box.innerHTML=`<div class="scroll"><table class="tbl"><thead><tr><th>Période</th><th class="num">Recettes HT</th><th class="num">Dépenses</th><th class="num">Résultat</th><th class="num">Interv.</th></tr></thead><tbody>${S_.map(s=>`<tr${s.sel?' aria-current="true"':''}><td>${esc(s.label)}</td><td class="num">${eur(s.rec)}</td><td class="num">${eur(s.dep)}</td><td class="num ${s.res<0?'neg':''}">${eur(s.res)}</td><td class="num">${s.n}</td></tr>`).join('')}</tbody></table></div>`;return}
    const draw=()=>{
      const W=box.clientWidth,H=box.clientHeight;if(!W)return;
      const L=W<500?44:60,Rm=8,T=14,Bm=26,iw=W-L-Rm,ih=H-T-Bm;
      let hi=Math.max(10,...S_.map(s=>Math.max(s.rec,s.dep,s.res))),lo=Math.min(0,...S_.map(s=>s.res));
      const span=(hi-lo)*1.1,step=[10,20,50,100,200,250,500,1000,2000,2500,5000,10000,20000,25000,50000,100000,200000,500000].find(s=>span/s<=5)||1e6;
      hi=Math.ceil(hi*1.05/step)*step;lo=lo<0?Math.floor(lo*1.05/step)*step:0;
      const Y=v=>T+ih-(v-lo)/(hi-lo)*ih,n=S_.length,cw=iw/n,X=i=>L+cw*i+cw/2;
      const bw=Math.max(2,Math.min(18,(cw-6)/2-1));
      const kfmt=v=>Math.abs(v)>=(W<500?1000:10000)?(v/1000).toLocaleString('fr-FR',{maximumFractionDigits:1})+' k€':v.toLocaleString('fr-FR')+' €';
      let g='';
      for(let v=lo;v<=hi+1e-9;v+=step)g+=`<line x1="${L}" x2="${W-Rm}" y1="${Y(v)}" y2="${Y(v)}" class="${v===0?'zl':'gl'}"/><text x="${L-6}" y="${Y(v)+4}" text-anchor="end">${kfmt(v)}</text>`;
      const every=Math.ceil(n/Math.max(1,Math.floor(iw/(W<500?34:44))));
      const si=S_.findIndex(s=>s.sel);
      S_.forEach((s,i)=>{
        if(s.sel)g+=`<rect x="${L+cw*i+1}" y="${T}" width="${cw-2}" height="${ih}" class="selb" rx="4"/>`;
        if(s.sel||(i%every===0&&(si<0||Math.abs(i-si)>=every)))g+=`<text x="${X(i)}" y="${H-7}" text-anchor="middle" class="${s.sel?'sel':''}">${esc(s.short)}</text>`;
      });
      // barres arrondies en haut, posées sur la ligne zéro, 2 px d'écart entre recettes et dépenses
      const bar=(x,v,c)=>{if(!v)return '';const y0=Y(0),y1=Y(v),h=Math.max(1,y0-y1),r=Math.min(4,bw/2,h);
        return `<path class="${c}" d="M${x},${y0}V${y1+r}Q${x},${y1} ${x+r},${y1}H${x+bw-r}Q${x+bw},${y1} ${x+bw},${y1+r}V${y0}Z"/>`};
      S_.forEach((s,i)=>{const c=X(i);g+=bar(c-bw-1,s.rec,'s1')+bar(c+1,s.dep,'s2')});
      const past=S_.filter(s=>!s.fut);
      g+=`<path class="rl" d="${past.map((s,i)=>(i?'L':'M')+X(i).toFixed(1)+','+Y(s.res).toFixed(1)).join('')}"/>`;
      past.forEach((s,i)=>g+=`<circle cx="${X(i)}" cy="${Y(s.res)}" r="${n>20?3:4}" class="rd"/>`);
      g+=`<line class="hov" x1="0" x2="0" y1="${T}" y2="${T+ih}" visibility="hidden"/>`;
      box.innerHTML=`<svg width="${W}" height="${H}" role="img" aria-label="Recettes, dépenses et résultat">${g}</svg><div class="rtip" hidden></div>`;
      const svg=box.querySelector('svg'),tip=box.querySelector('.rtip'),hl=box.querySelector('.hov');
      const at=e=>{const r=svg.getBoundingClientRect();const i=Math.floor((e.clientX-r.left-L)/cw);return i>=0&&i<n?i:-1};
      svg.addEventListener('pointermove',e=>{const i=at(e);if(i<0){tip.hidden=true;hl.setAttribute('visibility','hidden');return}
        const s=S_[i];tip.innerHTML=`<b>${esc(s.label)}</b><span><i class="s1"></i>Recettes HT</span><span>${eur(s.rec)}</span><span><i class="s2"></i>Dépenses</span><span>${eur(s.dep)}</span><span><i class="s3 ln"></i>Résultat</span><span>${eur(s.res)}</span><span>Interventions</span><span>${s.n}</span>${id==='rtrend'&&!s.sel?'<em>Touchez pour afficher</em>':''}`;
        tip.hidden=false;hl.setAttribute('x1',X(i));hl.setAttribute('x2',X(i));hl.setAttribute('visibility','visible');
        const tw=tip.offsetWidth,x=X(i)+12+tw>W?X(i)-12-tw:X(i)+12;tip.style.left=Math.max(0,x)+'px';tip.style.top=T+'px'});
      svg.addEventListener('pointerleave',()=>{tip.hidden=true;hl.setAttribute('visibility','hidden')});
      if(id==='rtrend'){svg.style.cursor='pointer';svg.addEventListener('click',e=>{const i=at(e);if(i<0||S_[i].sel)return;rGo(iso(S_[i].P.from)).catch(e=>toast(errMsg(e)))})}
    };
    draw();const ro=new ResizeObserver(draw);ro.observe(box);rRO.push(ro);
  });
}
// actualisation automatique toutes les minutes tant que l'onglet est ouvert
setInterval(async()=>{if(V!=='compta'||document.visibilityState!=='visible'||!$('ov').hidden)return;try{await loadR();if(V==='compta')render()}catch(e){}},60000);
/* ========= Heures : feuille d'heures du technicien (et de son intérimaire) ========= */
// une ligne par jour et par personne : arrivée le matin, pause du midi (début / fin), départ le soir
let HS={ref:iso(today()),p:'',tech:null,mode:'moi'},HR={},HL=null;
const hKey=(t,d,p)=>t+'|'+d+'|'+(p||'');
const hMin=s=>{if(!s)return null;const [h,m]=String(s).split(':').map(Number);return isFinite(h)?h*60+(m||0):null};
function hTot(r){
  if(!r)return 0;const a=hMin(r.debut),f=hMin(r.fin),pd=hMin(r.pause_debut),pf=hMin(r.pause_fin);
  if(a!=null&&f!=null&&f>a){const p=pd!=null&&pf!=null&&pf>pd?pf-pd:0;return Math.max(0,f-a-p)}
  // journée en cours ou incomplète : on compte les morceaux terminés
  let t=0;if(a!=null&&pd!=null&&pd>a)t+=pd-a;if(pf!=null&&f!=null&&f>pf)t+=f-pf;return t;
}
const fmtH=m=>m?`${Math.floor(m/60)} h ${pad(Math.round(m%60))}`:'0 h';
const hWho=()=>isB()?(HS.tech||(techs()[0]||{}).id):ME.id;
const hPers=()=>HS.mode==='interim'?HS.p.trim():'';
function hRange(){const d=parse(HS.ref),w=wkStart(d),m0=new Date(d.getFullYear(),d.getMonth(),1),m1=new Date(d.getFullYear(),d.getMonth()+1,1),w1=addD(w,7);return {w,from:w<m0?w:m0,to:w1>m1?w1:m1,m0,m1}}
async function loadH(){
  const R=hRange();let qy=sb.from('heures').select('*').gte('date',iso(R.from)).lt('date',iso(R.to)).order('date');
  if(!isB())qy=qy.eq('tech_id',ME.id);
  let {data,error}=OFF?{data:null,error:{message:'Failed to fetch'}}:await qy;
  const hk='h-'+ME.id+'-'+iso(R.from);
  if(error&&isNet(error)){setOff(true);data=(await IDB.get(hk))||[];error=null;OQ.filter(o=>o.t==='heures').forEach(o=>{data=data.filter(x=>hKey(x.tech_id,x.date,x.personne)!==o.key);data.push(o.row)})}
  else if(!error)IDB.set(hk,data);
  HR={};HL=error?(/heures/.test(error.message)?'sql':errMsg(error)):null;
  (data||[]).forEach(r=>HR[hKey(r.tech_id,r.date,r.personne)]=r);
}
function hNames(t){
  const s=new Set(Object.values(HR).filter(r=>r.tech_id===t&&r.personne).map(r=>r.personne));
  try{JSON.parse(localStorage.getItem('lucky-interims')||'[]').forEach(n=>s.add(n))}catch(e){}
  return [...s].sort();
}
function hSave(t,d,p){
  const k=hKey(t,d,p),r=HR[k];if(!r)return;r.updated_at=new Date().toISOString();
  if(p){try{const l=JSON.parse(localStorage.getItem('lucky-interims')||'[]');if(!l.includes(p)){l.push(p);localStorage.setItem('lucky-interims',JSON.stringify(l.slice(-20)))}}catch(e){}}
  const row={tech_id:t,date:d,personne:p||'',interim:!!p,debut:r.debut||null,pause_debut:r.pause_debut||null,pause_fin:r.pause_fin||null,fin:r.fin||null,note:r.note||'',updated_at:r.updated_at};
  if(OFF){qAdd({t:'heures',key:k,row});sv('ok');return}
  later('h'+k,async()=>{const {error}=await sb.from('heures').upsert(row,{onConflict:'tech_id,date,personne'});if(error&&isNet(error)){setOff(true);qAdd({t:'heures',key:k,row});return}if(error)throw /heures/.test(error.message)?new Error("Lancez le fichier SQL « heures » dans Supabase pour enregistrer les horaires."):error});
}
function hRow(t,d,p){const k=hKey(t,d,p);return HR[k]||(HR[k]={tech_id:t,date:d,personne:p||'',debut:'',pause_debut:'',pause_fin:'',fin:'',note:''})}
const hm=s=>s?String(s).slice(0,5):'';
// heure tapée à la main : « 8h30 », « 830 », « 8:30 », « 8.30 » ou « 8 » → 08:30
function hParse(v){
  v=String(v).trim().toLowerCase().replace(/\s/g,'');if(!v)return '';
  let h,m;const a=v.match(/^(\d{1,2})[h:.,](\d{0,2})$/),b=v.match(/^(\d{1,4})h?$/);
  if(a){h=+a[1];m=a[2]?+a[2].padEnd(2,'0'):0}else if(b){const x=b[1];if(x.length<=2){h=+x;m=0}else{h=+x.slice(0,-2);m=+x.slice(-2)}}else return null;
  return h<24&&m<60?pad(h)+':'+pad(m):null;
}
const hShow=s=>{const x=hm(s);if(!x)return '';const [h,m]=x.split(':');return +h+'h'+m};
const HI=(d,k,r,dis,l)=>`<input class="ht" data-h="${d}|${k}" value="${hShow(r[k])}" inputmode="decimal" placeholder="--h--" aria-label="${cap(dayLongF.format(parse(d)))}, ${l}" autocomplete="off" maxlength="5" ${dis?'disabled':''}>`;
function vHeures(){
  if(isB())return b6Heures();
  const R=hRange(),t=hWho(),p=hPers(),T=techs(),td=iso(today());
  const days=Array.from({length:7},(_,i)=>iso(addD(R.w,i)));
  const sum=(from,to,pp)=>Object.values(HR).filter(r=>r.tech_id===t&&(r.personne||'')===pp&&r.date>=from&&r.date<to).reduce((s,r)=>s+hTot(r),0);
  const wk=sum(days[0],iso(addD(R.w,7)),p),mo=sum(iso(R.m0),iso(R.m1),p);
  const me=isB()?(PROF.find(x=>x.id===t)||{}).name||'':ME.name;
  const names=hNames(t);
  const who=HS.mode==='interim'?(p||'intérimaire'):me;
  const opt=`<div class="hopt${isB()?'':' tseg'}" role="group" aria-label="Horaire de qui ?">
    <button type="button" data-hmode="moi" aria-pressed="${HS.mode==='moi'}"><b>Horaire</b><span>${esc(me)}</span></button>
    <button type="button" data-hmode="interim" aria-pressed="${HS.mode==='interim'}"><b>Horaire intérimaire</b><span>${HS.mode==='interim'&&p?esc(p):'La personne qui travaille avec vous'}</span></button></div>
   ${HS.mode==='interim'?`<label class="f hname">Nom et prénom de l'intérimaire<input id="hname" list="hnl" value="${esc(HS.p)}" placeholder="ex. : Martin Dupont" autocomplete="off" maxlength="80"><datalist id="hnl">${names.map(n=>`<option value="${esc(n)}">`).join('')}</datalist></label>
    ${names.length?`<div class="rchips">${names.map(n=>`<button type="button" data-hname="${esc(n)}" aria-pressed="${n===p}">${esc(n)}</button>`).join('')}</div>`:''}`:''}`;
  const rows=days.map(d=>{const r=HR[hKey(t,d,p)]||{};const dis=HS.mode==='interim'&&!p;
    return `<div class="hday${d===td?' tod':''}${!isB()&&!hTot(r)&&d<=td?' hvide':''}"><div class="hd"><b>${cap(dayLongF.format(parse(d)))}</b><span data-htd="${d}">${fmtH(hTot(r))}</span></div>${isB()?'':tFrise(r)}
     <div class="hin"><span class="hp">Matin</span>${HI(d,'debut',r,dis,'arrivée')}<span class="ha">à</span>${HI(d,'pause_debut',r,dis,'pause')}
      <span class="hp">Après-midi</span>${HI(d,'pause_fin',r,dis,'reprise')}<span class="ha">à</span>${HI(d,'fin',r,dis,'départ')}</div></div>`}).join('');
  const bur=isB()?`<h2 style="margin-top:22px">Voir ou corriger les horaires de :</h2><div class="rchips" role="group" aria-label="Technicien">${T.map(x=>`<button type="button" data-htech="${x.id}" aria-pressed="${x.id===t}">${esc(x.name)}</button>`).join('')}</div>`:'';
  const recap=isB()?hRecap(R,days):'';
  return `<div class="head${isB()?'':' thead'}"><div><h1>Heures</h1><p>${isB()?'Horaires saisis par l\'équipe et leurs intérimaires.':'Tapez vos heures, par exemple 8h30 à 12h et 13h30 à 17h.'}</p></div>
   ${isB()?'<div class="row"><button type="button" data-act="hcsv">⬇ Export du mois (CSV)</button></div>':''}</div>
  ${HL==='sql'?'<p class="mailko">Le bureau doit d\'abord lancer le fichier SQL « heures » dans Supabase.</p>':HL?`<p class="mailko">${esc(HL)}</p>`:''}
  ${recap}${bur}${opt}
  <div class="rnav hnav"><button type="button" data-hnav="-7" aria-label="Semaine précédente">←</button><b>Semaine du ${shF.format(R.w)} au ${shF.format(addD(R.w,6))}</b><button type="button" data-hnav="7" aria-label="Semaine suivante">→</button>${days.includes(td)?'':'<button type="button" data-hnav="0">Cette semaine</button>'}<span class="sv" id="sv"></span></div>
  ${isB()?`<div class="hsum"><div class="kpi"><span>Total de la semaine · ${esc(who)}</span><b data-hwk>${fmtH(wk)}</b></div><div class="kpi"><span>Total ${esc(monF.format(R.m0))}</span><b data-hmo>${fmtH(mo)}</b></div></div>`
   :`<div class="thsum" data-hring>${tRing(wk)}<div class="thk"><div><span>Semaine · ${esc(who)}</span><b data-hwk class="num">${fmtH(wk)}</b></div><div><span>Total ${esc(monF.format(R.m0))}</span><b data-hmo class="num">${fmtH(mo)}</b></div></div></div>`}
  ${HS.mode==='interim'&&!p?'<p class="note">Écrivez d\'abord le nom de l\'intérimaire.</p>':''}
  <div class="hdays">${rows}</div>`;
}
function hRecap(R,days){
  const ppl=[];techs().forEach(x=>{ppl.push([x.id,'',x.name]);[...new Set(Object.values(HR).filter(r=>r.tech_id===x.id&&r.personne).map(r=>r.personne))].sort().forEach(n=>ppl.push([x.id,n,n+' (intérim, avec '+x.name+')']))});
  const w1=iso(addD(R.w,7));
  return `<h2>Semaine du ${shF.format(R.w)} <small class="note">touchez une ligne pour voir ou corriger le détail</small></h2><div class="scroll"><table class="tbl stack hrec"><thead><tr><th>Personne</th>${days.map(d=>`<th class="num">${cap(wdF.format(parse(d)))} ${parse(d).getDate()}</th>`).join('')}<th class="num">Semaine</th><th class="num">Mois</th></tr></thead><tbody>
   ${ppl.map(([t,n,l])=>{const rs=Object.values(HR).filter(r=>r.tech_id===t&&(r.personne||'')===n);const m=d=>hTot(rs.find(r=>r.date===d));
     const wk=rs.filter(r=>r.date>=days[0]&&r.date<w1).reduce((s,r)=>s+hTot(r),0),mo=rs.filter(r=>r.date>=iso(R.m0)&&r.date<iso(R.m1)).reduce((s,r)=>s+hTot(r),0);
     return `<tr class="click" data-hsel="${t}|${esc(n)}"><td data-l="Personne"><b>${esc(l)}</b></td>${days.map(d=>`<td data-l="${cap(wdF.format(parse(d)))} ${parse(d).getDate()}" class="num">${m(d)?fmtH(m(d)):'—'}</td>`).join('')}<td data-l="Semaine" class="num"><b>${fmtH(wk)}</b></td><td data-l="Mois" class="num">${fmtH(mo)}</td></tr>`}).join('')}
  </tbody></table></div>`;
}
function hUpd(){
  // met à jour les totaux sans tout redessiner (le clavier reste ouvert)
  const t=hWho(),p=hPers(),R=hRange();
  document.querySelectorAll('[data-htd]').forEach(e=>e.textContent=fmtH(hTot(HR[hKey(t,e.dataset.htd,p)])));
  const sum=(a,b)=>Object.values(HR).filter(r=>r.tech_id===t&&(r.personne||'')===p&&r.date>=a&&r.date<b).reduce((s,r)=>s+hTot(r),0);
  const w=document.querySelector('[data-hwk]');if(w)w.textContent=fmtH(sum(iso(R.w),iso(addD(R.w,7))));
  const m=document.querySelector('[data-hmo]');if(m)m.textContent=fmtH(sum(iso(R.m0),iso(R.m1)));
  const rg=document.querySelector('[data-hring] .tring');if(rg)rg.outerHTML=tRing(sum(iso(R.w),iso(addD(R.w,7))));
  document.querySelectorAll('[data-htd]').forEach(e=>{const fr=e.closest('.hday')?.querySelector('.tfr');if(fr)fr.outerHTML=tFrise(HR[hKey(t,e.dataset.htd,p)]||{})});
}
function hCsv(){
  const R=hRange(),a=iso(R.m0),b=iso(R.m1);
  const rows=Object.values(HR).filter(r=>r.date>=a&&r.date<b).sort((x,y)=>(tname(x.tech_id)+x.personne+x.date).localeCompare(tname(y.tech_id)+y.personne+y.date));
  const c=v=>'"'+String(v??'').replace(/"/g,'""')+'"';
  const L=[['Date','Technicien','Personne','Intérimaire','Arrivée','Début pause','Fin pause','Départ','Total (heures)','Total (h décimales)'].map(c).join(';')];
  rows.forEach(r=>{const m=hTot(r);L.push([fd(r.date),tname(r.tech_id),r.personne||tname(r.tech_id),r.personne?'oui':'non',hm(r.debut),hm(r.pause_debut),hm(r.pause_fin),hm(r.fin),fmtH(m),String((m/60).toFixed(2)).replace('.',',')].map(c).join(';'))});
  dl(`heures-${iso(R.m0).slice(0,7)}.csv`,'﻿'+L.join('\r\n'),'text/csv;charset=utf-8');
}
/* ========= Carte et tournée (bureau) ========= */
// fond OpenStreetMap (Leaflet hébergé dans l'appli), adresses via la Base Adresse Nationale (gratuite, sans clé)
let LFP=null;
function loadLeaflet(){
  if(window.L&&window.L.map)return Promise.resolve();if(LFP)return LFP;
  LFP=new Promise((res,rej)=>{const l=document.createElement('link');l.rel='stylesheet';l.href='lib/leaflet.css?v='+APPV;document.head.appendChild(l);
    const s=document.createElement('script');s.src='lib/leaflet.js?v='+APPV;s.onload=()=>res();s.onerror=()=>{LFP=null;rej(new Error('Carte indisponible : vérifiez la connexion.'))};document.head.appendChild(s)});
  return LFP;
}
let GEO=null;
const geoC=()=>{if(!GEO){try{GEO=JSON.parse(localStorage.getItem('lucky-geo')||'{}')}catch(e){GEO={}}}return GEO};
const addrOf=c=>[c.adresse,c.cp,c.ville].filter(Boolean).join(' ').replace(/\s+/g,' ').trim();
async function geocode(a){
  if(!a)return null;const k=fold(a);const C=geoC();if(k in C)return C[k];
  let p=null,ok=false;
  for(const u of ['https://data.geopf.fr/geocodage/search?limit=1&q=','https://api-adresse.data.gouv.fr/search/?limit=1&q=']){
    try{const r=await fetch(u+encodeURIComponent(a));if(!r.ok)continue;const j=await r.json();ok=true;const f=j.features&&j.features[0];p=f&&f.geometry?[f.geometry.coordinates[1],f.geometry.coordinates[0]]:null;break}catch(e){}
  }
  if(ok){C[k]=p;try{localStorage.setItem('lucky-geo',JSON.stringify(C))}catch(e){}}
  return p;
}
const socAddr=()=>{const s=SOC();return s.adresse&&s.ville?[s.adresse,s.cp,s.ville].filter(Boolean).join(' '):CO.addr.replace(' - ',' ')};
const hav=(a,b)=>{const R=6371,r=x=>x*Math.PI/180,dl=r(b[0]-a[0]),dn=r(b[1]-a[1]),h=Math.sin(dl/2)**2+Math.cos(r(a[0]))*Math.cos(r(b[0]))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
const pathKm=(dep,pts)=>pts.reduce((s,p,i)=>s+hav(i?pts[i-1]:dep,p),0);
// ordre le plus court en partant du point de départ : plus proche voisin, puis amélioration 2-opt
function bestOrder(dep,pts){
  const n=pts.length;const rest=pts.map((_,i)=>i),ord=[];let cur=dep;
  while(rest.length){let bi=0;rest.forEach((i,k)=>{if(hav(cur,pts[i])<hav(cur,pts[rest[bi]]))bi=k});const i=rest.splice(bi,1)[0];ord.push(i);cur=pts[i]}
  const len=o=>pathKm(dep,o.map(i=>pts[i]));let best=len(ord),imp=true,guard=0;
  while(imp&&guard++<50){imp=false;for(let a=0;a<n-1;a++)for(let b=a+1;b<n;b++){const o=ord.slice(0,a).concat(ord.slice(a,b+1).reverse(),ord.slice(b+1));const l=len(o);if(l<best-1e-9){ord.splice(0,n,...o);best=l;imp=true}}}
  return ord;
}
const roadKm=k=>k*1.3; // la route fait environ 30 % de plus que le vol d'oiseau
const toHM=m=>pad(Math.floor(m/60)%24)+':'+pad(m%60);
/* ========= « On arrive » : SMS au client avec le temps de route, puis Waze ========= */
const RK={metro:{l:'SAV Métro',m:t=>`Bonjour, ici le SAV Métro. Notre technicien est en route et arrive chez vous dans environ ${t}. À tout de suite !`},
  lrms:{l:'Livraison Métro',m:t=>`Bonjour, ici votre livreur partenaire Métro. Je suis en route pour votre livraison et j'arrive chez vous dans environ ${t}. À tout de suite !`},
  lucky:{l:'SAV Lucky',m:t=>`Bonjour, ici le SAV Lucky Installations. Notre technicien est en route et arrive chez vous dans environ ${t}. À tout de suite !`}};
let RT=null;
// numéro du client : de préférence un portable (06 / 07)
const rtTel=c=>{const l=String(c.tel||'').split(/[\/;,]/).map(x=>x.replace(/[^\d+]/g,'')).filter(Boolean);return l.find(x=>/^(\+33|0033|0)[67]/.test(x))||l[0]||''};
const rtWaze=c=>`https://waze.com/ul?q=${encodeURIComponent(addrOf(c))}&navigate=yes`;
const rtAt=m=>{const d=new Date(Date.now()+m*60000);return d.getHours()+'h'+pad(d.getMinutes())};
const rtTxt=m=>`${m} minutes (vers ${rtAt(m)})`;
function rtKind(j,c){const k=localStorage.getItem('lucky-rk-'+j.id);if(RK[k])return k;if(isBE(j.entrepot))return 'lucky';const l=lastKind();if(l==='lrms')return 'lrms';if(String(j.entrepot||c.entrepot||'').trim()||l==='metro'||l==='pv')return 'metro';return 'lucky'}
function routeOpen(id){
  const j=JB.find(x=>x.id===id);if(!j)return;const c=jcli(j)||{};
  RT={j,c,kind:rtKind(j,c),min:0,state:'calc',edited:false};routeDraw();routeCalc(RT);
}
function routeDraw(){
  const R=RT;if(!R)return;const tel=rtTel(R.c);const old=$('rtmsg');const msg=R.edited&&old?old.value:(R.min?RK[R.kind].m(rtTxt(R.min)):'');
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>En route vers ${esc(R.c.rs||'le client')}</h2>
  <p class="note" style="margin-top:0">${esc(addrOf(R.c))}</p>
  <div class="rteta">${R.state==='calc'?'⏳ Calcul du temps de route depuis votre position…':R.state==='ok'?`⏱️ Environ <b>${R.min} min</b> de route : arrivée vers <b>${rtAt(R.min)}</b>`:R.state==='man'?`⏱️ <b>${R.min} min</b> : arrivée vers <b>${rtAt(R.min)}</b>`:'📍 Position introuvable : choisissez le temps de route ci-dessous.'}</div>
  <div class="rchips" role="group" aria-label="Temps de route">${[5,10,15,20,30,45,60].map(m=>`<button type="button" data-rmin="${m}" aria-pressed="${R.min===m}">${m} min</button>`).join('')}</div>
  <div class="seg" role="group" aria-label="Qui prévient" style="margin:0 0 10px">${Object.entries(RK).map(([k,v])=>`<button type="button" data-rk="${k}" aria-pressed="${R.kind===k}">${v.l}</button>`).join('')}</div>
  <label class="f">Message au client<textarea id="rtmsg" rows="4" placeholder="Choisissez le temps de route">${esc(msg)}</textarea></label>
  <div class="rtbtn">${tel?`<a class="btnl btn-y" id="rtsms" data-rtsms="1" href="#">💬 1. Prévenir le client par SMS</a>`:'<p class="mailko" style="margin:0">Pas de numéro de téléphone dans la fiche client : le SMS ne peut pas partir.</p>'}
  <a class="btnl btn-k" target="_blank" rel="noopener" href="${rtWaze(R.c)}">🚗 ${tel?'2. ':''}Lancer Waze</a></div>
  <p class="note">Le SMS s'ouvre dans vos messages avec le texte prêt : appuyez sur Envoyer, puis revenez ici pour lancer Waze.${tel?` Numéro : ${esc(tel)}.`:''}</p>`);
  $('rtmsg').oninput=()=>{R.edited=true;rtLink()};rtLink();
  if($('rtsms'))fxSwipe($('rtsms'),()=>{if(!OFF)sb.rpc('jarrive',{p_job:R.j.id,p_min:R.min||15}).then(({error})=>{if(!error){R.j.sms_at=new Date().toISOString();R.j.eta=new Date(Date.now()+(R.min||15)*60000).toISOString()}})});
}
function rtLink(){const a=$('rtsms');if(!a||!RT)return;const v=$('rtmsg').value.trim();a.href=v?`sms:${rtTel(RT.c)}?&body=${encodeURIComponent(v)}`:'#';a.classList.toggle('off',!v)}
async function routeCalc(R){
  let min=0;
  try{
    const dest=await geocode(addrOf(R.c));if(!dest)throw 0;
    const pos=await new Promise((ok,ko)=>{if(!navigator.geolocation)return ko();navigator.geolocation.getCurrentPosition(p=>ok([p.coords.latitude,p.coords.longitude]),ko,{enableHighAccuracy:false,timeout:9000,maximumAge:120000})});
    try{const r=await fetch(`https://data.geopf.fr/navigation/itineraire?resource=bdtopo-osrm&profile=car&optimization=fastest&start=${pos[1]},${pos[0]}&end=${dest[1]},${dest[0]}&getSteps=false&timeUnit=minute`);
      if(r.ok){const x=await r.json();if(num(x.duration)>0)min=num(x.duration)}}catch(e){}
    if(!min)min=roadKm(hav(pos,dest))/50*60; // à défaut : distance × 1,3 à 50 km/h
    min=Math.max(5,Math.ceil(min*1.1/5)*5); // petite marge pour la circulation, arrondi aux 5 minutes
  }catch(e){min=0}
  if(RT!==R||R.state!=='calc')return; // le technicien a déjà choisi un temps à la main
  R.state=min?'ok':'ko';if(min)R.min=min;if($('ov').hidden||!$('rtmsg'))return;routeDraw();
}
// heures de passage : départ, trajet (≈ 50 km/h), durée sur place, pause de midi 12h–13h30
function schedule(dep,pts,h0,dur){
  let t=hMin(h0)??480,prev=dep;const out=[];
  pts.forEach(p=>{if(prev&&p)t+=Math.ceil(roadKm(hav(prev,p))/50*60/5)*5;if(t>=720&&t<810)t=810;out.push(toHM(t));t+=dur;if(p)prev=p});
  return out;
}
const MS={dep:'',h0:'08:00',dur:60};try{Object.assign(MS,JSON.parse(localStorage.getItem('lucky-tour')||'{}'))}catch(e){}
const msSave=()=>{try{localStorage.setItem('lucky-tour',JSON.stringify(MS))}catch(e){}};
let MAP=null;
// cfg : {title, stops:[{label,addr,time}], add(c) → stop (facultatif), apply(ordre, heures)}
async function mapSheet(cfg){
  const stops=cfg.stops.slice();
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>🗺️ ${esc(cfg.title)}</h2>
   <div class="mtop"><label class="f">Point de départ<input id="mdep" value="${esc(MS.dep||socAddr())}" placeholder="Adresse de départ"></label>
    <label class="f">Début de journée<input id="mh0" type="time" value="${esc(MS.h0)}"></label>
    <label class="f">Temps par intervention<select id="mdur">${[30,45,60,90,120,180].map(m=>`<option value="${m}" ${m===MS.dur?'selected':''}>${m<60?m+' min':fmtH(m)}</option>`).join('')}</select></label></div>
   ${cfg.add?`<div class="csearch"><label class="f" for="madd">Ajouter un client à la tournée</label><input type="search" id="madd" autocomplete="off" placeholder="🔎 N° client, nom ou ville"><div id="mres" class="cres"></div></div>`:''}
   <p class="note" id="mst">Recherche des adresses…</p>
   <div id="lmap" class="lmap" role="img" aria-label="Carte de la tournée"></div>
   <div class="row mbar"><button type="button" id="mopt" class="btn-y">⚡ Ordre le plus court</button><button type="button" id="mapp" class="btn-k">✓ ${cfg.applyLabel||'Créer le programme dans cet ordre'}</button><a id="mgm" class="btnl" target="_blank" rel="noopener" hidden>🧭 Ouvrir dans Google Maps</a></div>
   <ol id="mlist" class="mlist"></ol>`,true);
  let dep=null,pts=[];
  try{await loadLeaflet();[dep,...pts]=await Promise.all([geocode($('mdep').value),...stops.map(s=>geocode(s.addr))])}catch(e){$('mst').textContent=e.message;return}
  if(!$('lmap'))return;
  if(MAP){MAP.remove();MAP=null}
  MAP=L.map('lmap',{scrollWheelZoom:false}).setView(dep||[47.75,7.34],10);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(MAP);
  const layer=L.layerGroup().addTo(MAP);
  let ord=stops.map((s,i)=>i);
  const located=()=>ord.filter(i=>pts[i]);
  const draw=(fit)=>{
    layer.clearLayers();const loc=located(),miss=ord.filter(i=>!pts[i]),start=dep||(loc.length?pts[loc[0]]:null);
    if(dep)L.marker(dep,{icon:L.divIcon({className:'mk dep',html:'🏠',iconSize:[30,30]}),title:'Départ'}).addTo(layer).bindPopup('Départ : '+esc($('mdep').value));
    if(start&&loc.length)L.polyline([start,...loc.map(i=>pts[i])],{color:'#1c3faa',weight:3,opacity:.75,dashArray:'6 6'}).addTo(layer);
    loc.forEach((i,n)=>L.marker(pts[i],{icon:L.divIcon({className:'mk',html:String(n+1),iconSize:[28,28]}),title:stops[i].label}).addTo(layer).bindPopup(`<b>${n+1}. ${esc(stops[i].label)}</b><br>${esc(stops[i].addr)}`));
    const seq=[...loc,...miss],times=schedule(dep,seq.map(i=>pts[i]||null),$('mh0').value,+$('mdur').value);
    $('mlist').innerHTML=seq.map((i,n)=>`<li class="${pts[i]?'':'miss'}"><b>${pts[i]?n+1:'?'}</b><span><strong>${esc(stops[i].label)}</strong><small>${pts[i]?esc(stops[i].addr):'Adresse introuvable : '+esc(stops[i].addr||'aucune adresse dans la fiche')}</small></span><em>${times[n]}</em></li>`).join('')||'<li class="miss"><span>Ajoutez des clients pour construire la tournée.</span></li>';
    const km=start?roadKm(pathKm(start,loc.map(i=>pts[i]))):0;
    $('mst').innerHTML=`${dep?'':'⚠️ Point de départ introuvable · '}${loc.length} arrêt${loc.length>1?'s':''} · <b>≈ ${Math.round(km)} km de route</b>${seq.length?` · fin vers ${toHM((hMin(times[times.length-1])||0)+(+$('mdur').value))}`:''}${miss.length?` · ${miss.length} adresse${miss.length>1?'s':''} introuvable${miss.length>1?'s':''}`:''}`;
    const addrs=loc.map(i=>stops[i].addr),w=addrs.slice(0,-1).slice(0,9),gm=$('mgm');
    gm.hidden=!addrs.length;if(addrs.length)gm.href=`https://www.google.com/maps/dir/?api=1&travelmode=driving&origin=${encodeURIComponent($('mdep').value)}&destination=${encodeURIComponent(addrs[addrs.length-1])}${w.length?'&waypoints='+encodeURIComponent(w.join('|')):''}`;
    $('mapp').disabled=!seq.length;
    if(fit){const b=[dep,...loc.map(i=>pts[i])].filter(Boolean);if(b.length)MAP.fitBounds(L.latLngBounds(b).pad(.15),{maxZoom:13})}
  };
  const optimize=()=>{const loc=located(),miss=ord.filter(i=>!pts[i]);const st=dep||(loc.length?pts[loc[0]]:null);if(st&&loc.length>1)ord=[...bestOrder(st,loc.map(i=>pts[i])).map(k=>loc[k]),...miss];draw()};
  if(cfg.auto)optimize();
  draw(true);setTimeout(()=>{if(MAP){MAP.invalidateSize();draw(true)}},200);
  $('mopt').onclick=()=>{const b=ord.join();optimize();toast(ord.join()===b?"C'est déjà l'ordre le plus court.":'Ordre le plus court proposé : vérifiez puis créez le programme.')};
  $('mdep').onchange=async()=>{MS.dep=$('mdep').value.trim()===socAddr()?'':$('mdep').value.trim();msSave();dep=await geocode($('mdep').value);if(!dep)toast('Adresse de départ introuvable');optimize();draw(true)};
  $('mh0').onchange=$('mdur').onchange=()=>{MS.h0=$('mh0').value||'08:00';MS.dur=+$('mdur').value;msSave();draw()};
  if(cfg.add){const q=$('madd'),res=$('mres');
    q.oninput=()=>{const v=q.value.trim();if(!v){res.innerHTML='';return}const byCode=CL.filter(c=>c.code&&c.code===v.replace(/\s/g,''));const l=byCode.length?byCode:cliFind(v,6);
      res.innerHTML=l.map(c=>`<button type="button" data-madd="${c.id}"><b>${esc(c.rs)}</b><span>${esc(addrOf(c))}${c.code?' · n° '+esc(c.code):''}</span></button>`).join('')||'<span class="note" style="padding:8px">Aucun client trouvé</span>'};
    res.onclick=async e=>{const bt=e.target.closest('[data-madd]');if(!bt)return;const c=client(bt.dataset.madd);res.innerHTML='';q.value='';
      const s=cfg.add(c);stops.push(s);pts.push(await geocode(s.addr));ord.push(stops.length-1);optimize();draw(true);q.focus()}}
  $('mapp').onclick=()=>busy($('mapp'),async()=>{const seq=[...located(),...ord.filter(i=>!pts[i])];await cfg.apply(seq.map(i=>stops[i]),schedule(dep,seq.map(i=>pts[i]||null),$('mh0').value,+$('mdur').value));close()});
}
// « Créer un programme » : construire la journée sur la carte
function plMap(dt){
  const rows=plRows(dt);const used=rows.filter(r=>client(r.client_id));
  const stop=(c,r)=>({label:c.rs,addr:addrOf(c),row:r});
  mapSheet({title:`Tournée du ${longF.format(parse(dt))}${PL.tech?' · '+tname(PL.tech):''}`,auto:used.length>1,
    stops:used.map(r=>stop(client(r.client_id),r)),
    add:c=>stop(c,{time:'',cq:'',client_id:c.id,type:'Hors garantie',defaut:'',entrepot:''}),
    apply:async(list,times)=>{
      const R=plRows(dt),mine=list.map(s=>s.row);
      PL.rows[dt]=mine.map((r,n)=>Object.assign(r,{time:times[n]})).concat(R.filter(r=>!mine.includes(r)&&(r.cq.trim()||r.defaut.trim())));
      plSave();render();toast("Programme du jour rempli dans l'ordre de la tournée");
    }});
}
// Programme : remettre dans l'ordre la journée d'un technicien
function progMap(tid,dt){
  const js=JB.filter(j=>onDay(j,dt)&&j.tech_id===tid).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
  if(!js.length)return toast('Aucune intervention ce jour.');
  mapSheet({title:`${tname(tid)} · ${cap(longF.format(parse(dt)))}`,applyLabel:'Mettre les heures dans cet ordre',
    stops:js.map(j=>{const c=jcli(j)||{};return {label:c.rs||'Client ?',addr:addrOf(c),job:j}}),
    apply:async(list,times)=>{
      for(let n=0;n<list.length;n++){const j=list[n].job;if(times[n]!==(j.time||'').slice(0,5)){const u=await must(sb.from('jobs').update({time:times[n]}).eq('id',j.id).select().single());Object.assign(j,u)}}
      render();toast('Heures des interventions mises dans l\'ordre de la tournée');
    }});
}
document.addEventListener('change',e=>{const c=e.target;if(!c.dataset)return;
  if(c.dataset.agst){c.checked?agHidS.delete(c.dataset.agst):agHidS.add(c.dataset.agst);lsPut('lucky-ag-hs',agHidS);render()}
  else if(c.dataset.agtx){c.checked?agHidT.delete(c.dataset.agtx):agHidT.add(c.dataset.agtx);lsPut('lucky-ag-ht',agHidT);render()}});
document.addEventListener('click',e=>{
  {const mc=e.target.closest('[data-mic]');if(mc){e.preventDefault();return micGo(mc)}}
  {const h=e.target.closest('[data-hist]');if(h){e.preventDefault();return histOpen(h.dataset.hist)}}
  {const r=e.target.closest('[data-route],[data-rmin],[data-rk],[data-rtsms]');if(r){const d=r.dataset;
    if(d.route){e.preventDefault();return routeOpen(d.route)}
    if(d.rmin&&RT){RT.min=+d.rmin;if(RT.state!=='ok')RT.state='man';RT.edited=false;return routeDraw()}
    if(d.rk&&RT){RT.kind=d.rk;localStorage.setItem('lucky-rk-'+RT.j.id,d.rk);RT.edited=false;return routeDraw()}
    if(d.rtsms&&r.getAttribute('href')==='#'){e.preventDefault();return toast("Choisissez d'abord le temps de route")}
    return}}
  const t=e.target.closest('button,[data-bon],[data-cli],[data-zoom],[data-pf],[data-fac],[data-fact],[data-rwho],tr[data-tk],tr[data-bl],tr[data-b6pv],tr[data-b6cs],tr[data-hsel]');if(!t||t.disabled)return;const d=t.dataset;if(b6Click(t,d))return;
  if(d.sideent!==undefined){q=d.sideent.toLowerCase();ftech='';B6R.st='tous';return go('bons')}
  if(d.go){q='';if(!isB()||!['prog','agenda','bons','frais','bl'].includes(d.go)||!['prog','agenda','bons','frais','bl','tech'].includes(V))ftech='';return go(d.go)}
  if(d.day){day=d.day;return render()}
  if(d.tbf){TBF=d.tbf;return render()}
  if(d.tcf){TCF=d.tcf;return render()}
  if(d.tgo){const el=document.querySelector(d.tgo);if(el){el.scrollIntoView({block:'center',behavior:RM()?'auto':'smooth'});if(el.matches('input:not([type=file]),textarea')&&!el.disabled)setTimeout(()=>el.focus({preventScroll:true}),RM()?0:400)}return}
  if(d.taz){const g=document.getElementById('tcg-'+d.taz);if(g)g.scrollIntoView({behavior:RM()?'auto':'smooth',block:'start'});return}
  if(d.cmode){if(d.which==='prog')progMode=d.cmode;else{eqMode=d.cmode;if(eqMode==='mois'&&month!==eqDay.slice(0,7)){month=eqDay.slice(0,7);return busy(t,async()=>{await loadTickets();render()})}}return render()}
  if(d.plmap)return plMap(d.plmap);
  if(d.pmap)return progMap(d.pmap,day);
  if(d.pord)return ordSheet(d.pord,day);
  if(d.jplus)return jobAfter(d.jplus);
  if(d.agv){agMode=d.agv;try{localStorage.setItem('lucky-agmode',agMode)}catch(x){}return render()}
  if(d.agnav!==undefined){const n=+d.agnav,c0=parse(day);let x;
    if(!n)x=today();else if(agMode==='mois'||agMode==='liste')x=new Date(c0.getFullYear(),c0.getMonth()+n,1);else x=addD(c0,n*(agMode==='semaine'?7:agMode==='3j'?3:1));
    if(iso(x)<HMIN())x=parse(HMIN());day=iso(x);return render()}
  if(d.agday){day=d.agday;agMode='jour';return render()}
  if(d.agrdv)return rdvSheet();
  if(d.rdvn)return jobForm({client_id:'',tech_id:'',date:'',time:'',type:'Hors garantie',defaut:'',planif:true});
  if(d.rdvp){const r=RDV.find(x=>x.id===d.rdvp);if(!r)return;jobForm({...r,planif:false,date:day>=iso(today())?day:iso(today()),time:'08:00'});const h=$('sheet').querySelector('h2');if(h)h.textContent='Planifier le RDV';return}
  if(d.calday)return calDay(d.calday);
  if(d.agm!==undefined){const n=+d.agm,c0=parse(day);let x=n?new Date(c0.getFullYear(),c0.getMonth()+n,1):today();if(iso(x)<HMIN())x=parse(HMIN());day=iso(x);return render()}
  if(d.calgo){day=d.calgo;progMode='jour';close();return render()}
  if(d.caleq){eqMode='jour';const ch=d.caleq.slice(0,7)!==month;eqDay=d.caleq;if(ch){month=eqDay.slice(0,7);return busy(t,async()=>{await loadTickets();render()})}return render()}
  if(d.calm){const n=+d.calm;const isP=d.which==='prog';const cur0=parse(isP?day:eqDay);let x=n?new Date(cur0.getFullYear(),cur0.getMonth()+n,1):today();
    if(!isP&&x>today())x=today();if(iso(x)<HMIN())x=parse(HMIN());
    if(isP){day=iso(x);return render()}eqDay=iso(x);month=eqDay.slice(0,7);return busy(t,async()=>{await loadTickets();render()})}
  if(d.dshift){const n=+d.dshift;const isP=d.which==='prog';let x=n?addD(parse(isP?day:eqDay),n):today();
    if(iso(x)<HMIN())x=parse(HMIN());if(!isP&&x>today())x=today();
    if(isP){day=iso(x);return render()}const ch=iso(x).slice(0,7)!==month;eqDay=iso(x);if(ch){month=eqDay.slice(0,7);return busy(t,async()=>{await loadTickets();render()})}return render()}
  if(d.fspen!==undefined){const x=document.querySelector(`[data-fst="${d.fspen}"]`);if(x){x.focus();x.select()}return}
  if(d.tkscan!==undefined){const P=pats();return ticketForm(null,{carte:d.tkscan,tech_id:isB()?(P[0]||{}).id:ME.id})}
  if(d.tkpdf!==undefined){const own=!isB();const L=TK.filter(x=>(own?x.tech_id===ME.id:isPat(x.tech_id))&&(!d.tkpdf||x.carte===d.tkpdf));const cl=(CARTES.find(c=>c[0]===d.tkpdf)||[,''])[1];
    return busy(t,()=>ticketsPdf(L,`Tickets patron${cl?' · '+cl:''} · ${cap(monF.format(parse(month+'-01')))}`,`tickets-patron-${month}${d.tkpdf?'-'+d.tkpdf:''}.pdf`))}
  if(d.month){month=d.month;return busy(null,async()=>{if(V==='bl')await loadBL();else await loadTickets();render()})}
  if((d.job||d.jobscan)&&cerfaStop((BN.find(b=>b.job_id===(d.job||d.jobscan))||{}).id))return;
  if(d.cerfago){close();return go('bon',d.cerfago).then(()=>scanSheet('cerfa'))}
  if(d.job){const jj=JB.find(x=>x.id===d.job);return BN.find(b=>b.job_id===d.job)?openJob(d.job,t):jj&&(jj.kind||isBE(jj.entrepot))?openJob(d.job,t,false,jj.kind||'be'):kindPick(d.job,'fill')}
  if(d.jobscan){const ex=BN.find(b=>b.job_id===d.jobscan);return ex?openJob(d.jobscan,t,true):kindPick(d.jobscan)}
  if(d.ft!==undefined){ftech=d.ft;return render()}
  if(d.ejob)return jobForm(JB.find(j=>j.id===d.ejob)||RDV.find(j=>j.id===d.ejob));
  if(d.djob)return busy(t,async()=>{const j=JB.find(x=>x.id===d.djob)||RDV.find(x=>x.id===d.djob);const G=j?grpOf(j):[{id:d.djob}],k=new Set(G.map(x=>x.id));await must(sb.from('jobs').delete().in('id',[...k]));JB=JB.filter(x=>!k.has(x.id));RDV=RDV.filter(x=>!k.has(x.id));close();render();toast('Intervention supprimée'+(G.length>1?' (pour les '+G.length+' techniciens)':''))});
  if(d.pjo)return pjOpen(d.pjo);
  if(d.jmsg)return jobMsgForm(d.jmsg);
  if(d.bon){close();if(cerfaStop(d.bon))return;return go('bon',d.bon)}
  if(d.cli)return go('client',d.cli);
  if(d.blm)return busy(t,async()=>{const r=await mailIt({bl_id:d.blm});toast('BL envoyé par mail à '+r.to);close();await loadBL();render()});
  if(d.bl)return blForm(BLS.find(x=>x.id===d.bl)||FBL.find(x=>x.id===d.bl)||PFB.find(x=>x.id===d.bl));
  if(d.dbl)return busy(t,async()=>{if(!confirm('Supprimer ce BL ?'))return;const l=BLS.find(x=>x.id===d.dbl);await must(sb.from('bls').delete().eq('id',d.dbl));if(l&&l.pages.length)await sb.storage.from('tickets').remove(l.pages);close();await loadBL();if(V==='pfs')await loadPFT();render();toast('BL supprimé')});
  if(d.tk)return ticketForm(TK.find(x=>x.id===d.tk)||FTK.find(x=>x.id===d.tk)||BT.find(x=>x.id===d.tk)||PFT.find(x=>x.id===d.tk)||(RD&&RD.fuel||[]).find(x=>x.id===d.tk));
  if(d.tech)return go('tech',d.tech);
  if(d.tday){tDay=d.tday;return render()}
  if(d.eqday){const ch=d.eqday.slice(0,7)!==eqDay.slice(0,7);eqDay=d.eqday;if(ch){month=eqDay.slice(0,7);return busy(null,async()=>{await loadTickets();render()})}return render()}
  if(d.dtk)return busy(t,async()=>{const tk=TK.find(x=>x.id===d.dtk)||BT.find(x=>x.id===d.dtk);await must(sb.from('tickets').delete().eq('id',d.dtk));if(tk&&(tk.path||cptOf(tk)))await sb.storage.from('tickets').remove([tk.path,cptOf(tk)].filter(Boolean));close();await refreshTickets();render();toast('Ticket supprimé')});
  if(d.zoom)return zoom(purl('photos',d.zoom));
  if(d.dph)return busy(t,async()=>{const p=PH.find(x=>x.id===d.dph);if(p&&p.local){const i=OQ.findIndex(o=>o.t==='photo'&&o.row.path===p.path);if(i>=0){OQ.splice(i,1);qSave()}PH=PH.filter(x=>x!==p);if(p.kind==='cerfa'&&!PH.some(x=>x.bon_id===p.bon_id&&x.kind==='cerfa'))CFX.delete(p.bon_id);return render()}await must(sb.from('photos').delete().eq('id',d.dph));if(p)await sb.storage.from('photos').remove([p.path]);PH=PH.filter(x=>x.id!==d.dph);if(p&&p.kind==='cerfa'&&!PH.some(x=>x.bon_id===p.bon_id&&x.kind==='cerfa'))CFX.delete(p.bon_id);render()});
  if(d.dl!==undefined){const b=bon(cur);if(locked(b))return;b.lignes.splice(+d.dl,1);touchBon();return render()}
  if(d.now){const b=bon(cur);if(locked(b))return;b[d.now]=nowHM();touchBon();return render()}
  if(d.rgjump){const e=document.getElementById(d.rgjump);if(e)e.scrollIntoView({behavior:RM()?'auto':'smooth',block:'start'});document.querySelectorAll('[data-rgjump]').forEach(x=>x.classList.toggle('on',x===t));return}
  if(d.btech){const b=bon(cur);if(!b||locked(b))return;b.tech_id=b.tech_id===d.btech?null:d.btech;touchBon();return render()}
  if(d.kind){const b=bon(cur);if(locked(b)||b.kind===d.kind)return;b.kind=d.kind;if(d.kind==='be'&&!String(b.cli.entrepot||'').trim())b.cli.entrepot="Bureau d'études";localStorage.setItem('lucky-kind',d.kind);touchBon();return render()}
  if(d.dbe!==undefined){const b=bon(cur);if(locked(b))return;b.be.equip.splice(+d.dbe,1);touchBon();return render()}
  if(d.dp!==undefined){const b=bon(cur);if(locked(b))return;b.liv.produits.splice(+d.dp,1);touchBon();return render()}
  if(d.newkind&&cerfaStop())return;
  if(d.newkind){const k=d.newkind,job=d.jobid,scan=d.mode!=='fill';localStorage.setItem('lucky-kind',k);close();
    if(job)return openJob(job,null,scan,k);
    return busy(null,async()=>{const id=await newBon({tech_id:isB()?null:ME.id,data:Object.assign(blankBon(),{kind:k},k==='be'?{cli:Object.assign(blankBon().cli,{entrepot:"Bureau d'études"})}:{})});await go('bon',id);if(scan)scanSheet()})}
  if(d.pftk){const b=bon(cur);const t=PFT.find(x=>x.id===d.pftk);if(!b||!t)return;const tv=num(S.tva)||20;pfDoc(b).lines.push({ref:'FRAIS',des:`${t.category||'Achat'}${t.station?' – '+t.station:''} (ticket du ${fd(t.date)})`,q:1,unit:'U',pu:r2(num(t.montant)/(1+tv/100)),tva:tv,tk:t.id});pfSave(b);toast('Ticket ajouté (montant converti en HT)');return render()}
  if(d.pfd){PFD=d.pfd;PFE='';return render()}
  if(d.pfe!==undefined){PFE=d.pfe;return render()}
  if(d.pf)return go('pf',d.pf);
  if(d.rg)return busy(t,()=>rGo(iso(today()),d.rg));
  if(d.rnav){const n=+d.rnav;return busy(t,()=>rGo(n?iso(rShift(rPer(RS.g,RS.ref),n).from):iso(today())))}
  if(d.hmode){HS.mode=d.hmode;return render()}
  if(d.hname!==undefined){HS.p=d.hname;return render()}
  if(d.htech){HS.tech=d.htech;HS.mode='moi';return render()}
  if(d.hsel){const [tt,...n]=d.hsel.split('|');HS.tech=tt;HS.p=n.join('|');HS.mode=HS.p?'interim':'moi';render();return document.querySelector('.hopt')?.scrollIntoView({block:'start'})}
  if(d.hnav){const n=+d.hnav;HS.ref=n?iso(addD(parse(HS.ref),n)):iso(today());return busy(t,async()=>{await loadH();render()})}
  if(d.pwd){const p=PROF.find(x=>x.id===d.pwd);const pw=prompt(`Nouveau mot de passe pour ${p?p.name:'ce compte'} (8 caractères minimum).\nNotez-le bien et donnez-le à la personne.`);if(pw==null)return;
    if(pw.trim().length<8)return toast('Le mot de passe doit faire au moins 8 caractères.');
    return busy(t,async()=>{const {data,error}=await sb.functions.invoke('compte',{body:{user_id:d.pwd,password:pw.trim()}});let m=data?.error;if(error&&!m){try{m=(await error.context.json()).error}catch(x){m=errMsg(error)}}if(m)throw new Error(m);toast(`Mot de passe de ${data.name} changé ✓`)})}
  if(d.rwho){RS.who=d.rwho;return render()}
  if(d.rtab){RS.tab[d.rtab]=!RS.tab[d.rtab];return render()}
  if(d.flg){const b=bon(cur);if(!b||locked(b))return;b.fluide.gaz=d.flg;touchBon();return render()}
  if(d.chdel){CH.lignes.splice(+d.chdel,1);return render()}
  if(d.pfbuy){const b=bon(cur);const c=client(d.pfbuy);const D=pfDoc(b);D.buyer={client_id:c.id,rs:c.rs||'',adresse:c.adresse||'',cp:c.cp||'',ville:c.ville||'',siret:c.siret||'',tva:'',email:c.email||''};pfSave(b);render();return toast('Facturé à '+c.rs)}
  if(d.fac)return go('fac',d.fac);
  if(d.fcbon){const k=cur,id=d.fcbon;cur=id;try{preview()}finally{cur=k}
    const sh=$('sheet');if(sh&&sh.firstElementChild)sh.firstElementChild.insertAdjacentHTML('afterend',`<p class="note" style="margin:0 0 10px">Aperçu du rapport envoyé par ${esc(tname(bon(id).tech_id)||'le technicien')}. <button type="button" class="lnk" data-bon="${id}">Ouvrir le rapport complet (photos, signatures)</button></p>`);return}
  if(d.facent){const [ids,e]=d.facent.split('|');return facMove(ids.split(','),e)}
  if(d.fact!==undefined){facT=d.fact;return render()}
  if(d.faccat!==undefined){facCat=d.faccat;return render()}
  if(d.factk!==undefined)return facXList('tk',d.factk);
  if(d.facbl!==undefined)return facXList('bl',d.facbl);
  if(d.fack!==undefined){facK=d.fack;return render()}
  if(d.facsep!==undefined){try{localStorage.setItem('lucky-facsep',d.facsep)}catch(e){}return render()}
  if(d.facchain){FCH=JSON.parse(d.facchain);FCHF=true;return go('fac',FCH[0])}
  if(d.facnav!==undefined){const i=FCH.indexOf(cur),n=+d.facnav;if(n===0){FCH=[];return go('facs')}
    if(n===1){const f=FAC[cur];if(f&&f.status==='brouillon')facSave(cur,'prete')}
    const j=i+n;if(j>=FCH.length){const k=FCH.length;FCH=[];go('facs');return toast(k+' facture'+(k>1?'s':'')+' validée'+(k>1?'s':'')+' : elles sont « Prêtes ».')}
    if(j<0)return;FCHF=true;return go('fac',FCH[j])}
  if(d.facm){const [y,mm]=facM.split('-').map(Number);facM=iso(new Date(y,mm-1+(+d.facm),1)).slice(0,7);render();return loadFacX().then(()=>{if(V==='facs')render()}).catch(()=>{})}
  if(d.fsdel!==undefined){const D=FAC[cur].data;if(!confirm('Retirer ce dossier de la facture ?'))return;D.sections.splice(+d.fsdel,1);D.manual=true;facSave(cur);return render()}
  if(d.fcdel!==undefined){const [i,j]=d.fcdel.split('.').map(Number);const D=FAC[cur].data;D.sections[i].lines.splice(j,1);D.manual=true;facSave(cur);return render()}
  if(d.fcadd!==undefined){const D=FAC[cur].data;const L=D.sections[+d.fcadd].lines;L.push({ref:'',des:'',q:1,unit:'U',pu:0,tva:num(S.tva)||20});D.manual=true;facSave(cur);render();const e=document.querySelector(`[data-fcl="${d.fcadd}.${L.length-1}.des"]`);if(e)e.focus();return}
  if(d.fccat!==undefined)return catPick('fac:'+d.fccat);
  if(d.fclos){const b=bon(d.fclos);if(!b)return;b.metro.clos=true;return busy(t,async()=>{await saveBon(b);toast('Dossier clôturé : il passe sur la facture Métro du mois');render()})}
  if(d.pfdel!==undefined){const b=bon(cur);pfDoc(b).lines.splice(+d.pfdel,1);pfSave(b);return render()}
  if(d.ccg!==undefined){CCG=CCG===d.ccg?null:d.ccg;return render()}
  if(d.ccquick){const b=bon(cur);b.ccPlus=[...new Set([...(b.ccPlus||[]),d.ccquick])].slice(0,10);touchBon();return render()}
  if(d.ccdel!==undefined){const b=bon(cur);b.ccPlus.splice(+d.ccdel,1);touchBon();return render()}
  if(d.pltech){const P=plLoad();const L=plTechs();const i=L.indexOf(d.pltech);if(i>=0)L.splice(i,1);else L.push(d.pltech);P.tech=L[0]||'';plSave();return render()}
  if(d.plpick){const [dt,i,cid]=d.plpick.split('|');const r=plRows(dt)[+i];const c=client(cid);r.client_id=cid;r.cq='';if(c&&!r.entrepot)r.entrepot=c.entrepot||'';plSave();render();return}
  if(d.pladd){const rows=plRows(d.pladd);const last=rows.at(-1)?.time||'08:00';const [h,mi]=last.split(':').map(Number);rows.push({time:pad(Math.min(23,(h||8)+2))+':'+pad(mi||0),cq:'',client_id:'',type:'Hors garantie',defaut:'',entrepot:''});plSave();return render()}
  if(d.plfx){const [dt,i,j]=d.plfx.split('|');const r=plRows(dt)[+i];const l=PLF.get(r);if(l)l.splice(+j,1);return render()}
  if(d.pldel){const [dt,i]=d.pldel.split('|');plRows(dt).splice(+i,1);plSave();return render()}
  if(d.plmail)return plMail(d.plmail,d.ids.split(','),d.ent);
  if(d.svdl)return busy(t,async()=>{const {data,error}=await sb.rpc('sauvegarde_get',{sid:+d.svdl});if(error)throw error;if(!data)throw new Error('Sauvegarde introuvable');const dt=String(data._date||'').slice(0,10);dl(`Sauvegarde_Lucky_${dt}.json`,JSON.stringify(data),'application/json');toast('Sauvegarde téléchargée')});
  if(d.entadd!==undefined){S.entrepots=[...ENTS(),{nom:'',email:''}];return render()}
  if(d.entdel!==undefined){S.entrepots=ENTS().filter((_,i)=>i!==+d.entdel);entSave();return render()}
  if(d.pickcli){const b=bon(cur);const c=client(d.pickcli);if(!b||!c||locked(b))return;b.client_id=c.id;b.cli=pick(c);touchBon();render();toast('Fiche de '+c.rs+' remplie');return}
  if(d.pick){addFromCat(d.pick);return render()}
  if(d.cat)return catForm(catOf(d.cat));
  if(d.dcat){if(!confirm('Supprimer cet article du catalogue ?'))return;return busy(t,async()=>{await must(sb.from('catalogue').delete().eq('code',d.dcat));close();await loadCat();render()})}
  if(d.csig){const b=bon(cur);if(locked(b))return;b[d.csig]='';touchBon();return render()}
  if(d.pfz){const b=bon(cur);const D=pfDoc(b);const tv=num(S.tva)||20;
    if(d.pfz==='mo'){const i=D.lines.findIndex(l=>l.ref==='MO');if(i>=0)D.lines.splice(i,1);else D.lines.push({ref:'MO',des:"Main d'œuvre"+(b.mat&&b.mat.design?' – '+b.mat.design:''),q:num(b.temps)||1,unit:'h',pu:tf(b.kind,'taux'),tva:tv})}
    else{const R='DIAG-'+d.pfz.toUpperCase();const had=D.lines.some(l=>l.ref===R);D.lines=D.lines.filter(l=>!/^DIAG-Z[123]$/.test(l.ref));if(!had)D.lines.push({ref:R,des:'Forfait diagnostic zone '+d.pfz[1],q:1,unit:'forfait',pu:tf(b.kind,d.pfz),tva:tv})}
    pfSave(b);return render()}
  const a=d.act;if(!a)return;
  if(a==='close')return close();
  if(a==='svnow')return busy(t,async()=>{const {error}=await sb.rpc('sauvegarde_maintenant');if(error)throw error;await new Promise(r=>{SVG=null;sb.rpc('sauvegardes_liste').then(({data,error})=>{SVG=error?{err:error.message}:(data||[]);r()})});render();toast('Sauvegarde faite')});
  if(a==='plsend')return plSend(t);
  if(a==='pfadd'){const b=bon(cur);pfDoc(b).lines.push({ref:'',des:'',q:1,unit:'U',pu:0,tva:num(S.tva)||20});pfSave(b);return render()}
  if(a==='pfregen'){const b=bon(cur);if(!confirm('Remplacer les lignes par celles calculées depuis le rapport ?'))return;pfDoc(b).lines=pfGen(b);pfSave(b);return render()}
  if(a==='pfcat')return catPick('pf');
  if(a==='pfxml'){const b=bon(cur);const D=pfDoc(b);pfSave(b);dl(`Facture_${String(D.numero).replace(/[^\w.-]+/g,'_')}.xml`,pfXml(b),'application/xml');return toast('Fichier XML téléchargé : importez-le dans votre plateforme de facturation')}
  if(a==='pfcsv'){const b=bon(cur);const D=pfDoc(b);pfSave(b);return dl(`Prefacture_${String(D.numero).replace(/[^\w.-]+/g,'_')}.csv`,pfCsv([b]),'text/csv')}
  if(a==='pfprint'){const b=bon(cur);pfSave(b);return pfPrint(b)}
  if(a==='facregen'){const D=FAC[cur].data;D.manual=false;facDoc(cur);facSave(cur);return render()}
  if(a==='facxml'){facSave(cur);dl(`Facture_${String(FAC[cur].data.numero).replace(/[^\w.-]+/g,'_')}.xml`,pfXml(null,facFlat(cur)),'application/xml');return toast('Fichier XML téléchargé : importez-le dans votre plateforme de facturation')}
  if(a==='faccsv'){facSave(cur);return dl(`Facture_${String(FAC[cur].data.numero).replace(/[^\w.-]+/g,'_')}.csv`,facCsv(cur),'text/csv')}
  if(a==='facprint'){facSave(cur);return facPrint(cur)}
  if(a==='facpdf'){facSave(cur);return busy(t,()=>facPdf(cur))}
  if(a==='facpaid'){FAC[cur].data.paye=iso(today());facSave(cur);toast('Facture marquée payée');return render()}
  if(a==='facunpaid'){delete FAC[cur].data.paye;facSave(cur);return render()}
  if(a==='facpl'){const f=FAC[cur];if(f.data.pennylane&&!confirm('Cette facture est déjà dans Pennylane. La créer une deuxième fois ?'))return;
    return busy(t,async()=>{clearTimeout(timers['fac'+cur]);timers['fac'+cur]=null;const {error}=await sb.from('factures').upsert({kind:f.kind,periode:f.periode,groupe:f.groupe,numero:f.data.numero,status:f.status,data:f.data,updated_at:new Date().toISOString()},{onConflict:'kind,periode,groupe'});if(error)throw error;
      const r=await mailIt({pennylane:{kind:f.kind,periode:f.periode,groupe:f.groupe,force:!!f.data.pennylane}});f.data.pennylane=r.pennylane;if(f.status==='brouillon')f.status='exportee';facSave(cur);toast('Facture créée dans Pennylane (brouillon)');render()})}
  if(a==='pltest')return busy(t,async()=>{const el=$('plst');try{const r=await mailIt({pennylane_test:1});el.innerHTML=`<p class="mailok">✓ Connexion à Pennylane réussie${r.company?' : '+esc(r.company):''}.</p>`}catch(e){el.innerHTML=`<p class="mailko">${esc(e.message)}</p>`}});
  if(a==='facrel'){const f=FAC[cur];if(!f.data.buyer.email){toast("Ajoutez d'abord l'email de facturation du client (bloc CLIENT).");return}
    return busy(t,async()=>{clearTimeout(timers['fac'+cur]);timers['fac'+cur]=null;const {error}=await sb.from('factures').upsert({kind:f.kind,periode:f.periode,groupe:f.groupe,numero:f.data.numero,status:f.status,data:f.data,updated_at:new Date().toISOString()},{onConflict:'kind,periode,groupe'});if(error)throw error;
      const r=await mailIt({relance:{kind:f.kind,periode:f.periode,groupe:f.groupe}});f.data.relances=[...(f.data.relances||[]),iso(today())];facSave(cur);toast('Relance envoyée à '+r.to);render()})}
  if(a==='hcsv')return hCsv();
  if(a==='pfcsvall'){const bs=BN.filter(b=>PF[b.id]&&!PF[b.id]._new&&PF[b.id].status==='prete');if(!bs.length)return toast('Aucune préfacture « Prête » pour l\'instant');return dl(`Prefactures_${iso(today())}.csv`,pfCsv(bs),'text/csv')}
  if(a==='ccadd'){const b=bon(cur);const v=mails($('ccnew').value);if(!v.length){toast('Adresse mail invalide');return $('ccnew').focus()}b.ccPlus=[...new Set([...(b.ccPlus||[]),...v])].slice(0,10);touchBon();return render()}
  if(a==='logout'){try{localStorage.removeItem('lucky-last-uid')}catch(e){}if(ME)IDB.set('snap-'+ME.id,null);if(OQ.length&&!confirm(OQ.length+' envoi(s) attendent encore le réseau sur ce téléphone. Ils partiront quand vous vous reconnecterez. Sortir quand même ?'))return;setOff(false);return sb.auth.signOut()}
  if(a==='qflush')return qFlush().then(()=>{if(OQ.length&&!OFF)toast(OQ.find(o=>o.err)?.err||'Toujours en attente')});
  if(a==='chedit'){if(CHX&&!d.chm){CHX=null;CHM='';return busy(t,async()=>{await loadCH();render()})}if(!CHX){CHX=1;CH=JSON.parse(JSON.stringify(CH||{}));CH.lignes=CH.lignes||[];CH.salaires=CH.salaires||{};CH.reel=CH.reel||{}}CHM=d.chm||'';render();document.querySelector('.chedit')?.scrollIntoView({block:'nearest',behavior:'smooth'});return}
  if(a==='chadd'){CH.lignes.push({id:Math.random().toString(36).slice(2,9),label:'',montant:'',poste:'tout'});return render()}
  if(a==='chclr'){delete CH.reel[CHM];return render()}
  if(a==='chsave')return busy(t,async()=>{const sal={};techs().forEach(p=>sal[p.id]=chSal(p));
    const lig=(CH.lignes||[]).filter(l=>String(l.label||'').trim()||num(l.montant)).map(l=>({id:l.id||Math.random().toString(36).slice(2,9),label:String(l.label||'').trim(),montant:num(l.montant),poste:l.poste==='lrms'?'lrms':'tout'}));
    const ids=new Set(lig.map(l=>l.id)),tids=new Set(techs().map(p=>p.id)),reel={};
    Object.entries(CH.reel||{}).forEach(([m,R])=>{const o={salaires:{},lignes:{}};Object.entries(R.salaires||{}).forEach(([k,v])=>{if(has(v)&&tids.has(k))o.salaires[k]=num(v)});Object.entries(R.lignes||{}).forEach(([k,v])=>{if(has(v)&&ids.has(k))o.lignes[k]=num(v)});if(Object.keys(o.salaires).length||Object.keys(o.lignes).length)reel[m]=o});
    const data={salaires:sal,lignes:lig,reel};
    await must(sb.from('charges').upsert({id:1,data,updated_at:new Date().toISOString()}));CH=data;CHX=null;render();toast('Charges enregistrées')});
  if(a==='pushon')return busy(t,async()=>{PUSHERR='';try{const ok=await pushSub(true);if(ok){render();toast('🔔 Notifications activées');const reg=await navigator.serviceWorker.ready;reg.showNotification('🔔 Notifications activées',{body:'Vous recevrez ici les rappels des heures et des rapports.',icon:'icon2-192.png'}).catch(()=>{})}else render()}catch(e){PUSHERR=errMsg(e);render()}});
  if(a==='pushre')return location.reload();
  if(a==='refresh')return busy(t,async()=>{await loadAll();if(['frais','patron','equipe','tech'].includes(V))await loadTickets();if(V==='bon')await loadBonTickets(cur);if(V==='compta')await loadR();if(V==='heures')await loadH();if(V==='facs'||V==='fac')await loadFac();if(V==='facs')await loadFacX(1);render();toast('À jour')});
  if(a==='newjob')return jobForm();
  if(a==='jobforclient')return jobForm({client_id:cur,tech_id:techs()[0]?.id||'',date:day,time:'08:00',type:'Hors garantie',defaut:''});
  if(a==='addline'){const b=bon(cur);b.lignes.push({ref:'',des:'',q:'1',pu:''});touchBon();render();const ins=m.querySelectorAll('[data-l$=".ref"]');ins[ins.length-1]?.focus();return}
  if(a==='ctelsave'){const v=$('ctel').value.trim();return busy(t,async()=>{const {error}=await sb.rpc('set_mon_tel',{t:v});if(error)return toast(/invalide/i.test(error.message)?'Numéro invalide : chiffres seulement, par exemple 06 12 34 56 78':errMsg(error));ME.tel=v||null;const p=PROF.find(x=>x.id===ME.id);if(p)p.tel=ME.tel;snapSave();toast(v?'Numéro enregistré':'Numéro effacé')})}
  if(a==='cmailsave'){const v=$('cmail').value.trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v))return toast('Adresse mail invalide');if(v===MEMAIL)return toast("C'est déjà votre adresse");return busy(t,async()=>{const {error}=await sb.auth.updateUser({email:v},{emailRedirectTo:location.origin+location.pathname});if(error)return toast(errMsg(error));$('cmst').innerHTML='<span class="mailok">✉ Mail de confirmation envoyé à '+esc(v)+' : ouvrez-le et cliquez sur le lien pour valider le changement.</span>'})}
  if(a==='preview')return preview();
  if(a==='send'){close();return send(t)}
  if(a==='traite')return setStatus(bon(cur),'traite',t);
  if(a==='reopen')return setStatus(bon(cur),'envoye',t);
  if((a==='newbon'||a==='newscan')&&cerfaStop())return;
  if(a==='newbon')return kindPick(null,'fill');
  if(a==='delbon')return open(`<h2>Supprimer le bon N° ${nb(bon(cur).num)} ?</h2><p>Le bon sera supprimé définitivement. Les photos restent dans la fiche du client.</p><div class="row" style="justify-content:flex-end"><button type="button" data-act="close">Annuler</button><button type="button" class="btn-k" data-act="delbon2" style="background:var(--red);border-color:var(--red)">Supprimer</button></div>`);
  if(a==='delbon2')return busy(t,async()=>{await must(sb.from('bons').delete().eq('id',cur));BN=BN.filter(x=>x.id!==cur);close();go('bons');toast('Bon supprimé')});
  if(a==='cpall')return busy(t,()=>cpAll(t));
  if(a==='newclient')return busy(t,async()=>{const c=await must(sb.from('clients').insert({rs:'Nouveau client'}).select().single());CL.push(c);await go('client',c.id);m.querySelector('[data-cf=rs]')?.select()});
  if(a==='delclient')return open(`<h2>Supprimer ce client ?</h2><p>Ses interventions prévues et ses photos seront supprimées. Ses bons sont gardés.</p><div class="row" style="justify-content:flex-end"><button type="button" data-act="close">Annuler</button><button type="button" class="btn-k" data-act="delclient2" style="background:var(--red);border-color:var(--red)">Supprimer</button></div>`);
  if(a==='delclient2')return busy(t,async()=>{await must(sb.from('clients').delete().eq('id',cur));CL=CL.filter(c=>c.id!==cur);JB=JB.filter(j=>j.client_id!==cur);close();go('clients');toast('Client supprimé')});
  if(a==='newticket')return ticketForm();
  if(a==='tkpdf'){const C=fraisCtx();const w=C.who?tname(C.who):"l'équipe";return busy(t,()=>ticketsPdf(C.curL,`Tickets de ${w} · ${cap(monF.format(parse(month+'-01')))}`,`tickets-${C.who?fold(w).replace(/[^a-z0-9]+/g,'-')+'-':''}${month}.pdf`))}
  if(a==='factkpdf')return busy(t,async()=>{month=facM;await loadTickets();const L=TK.filter(x=>!x.carte);await ticketsPdf(L,`Tickets de l'équipe · ${cap(monF.format(parse(facM+'-01')))}`,`tickets-${facM}.pdf`)});
  if(a==='newbl')return blForm();
  if(a==='catpick')return catPick(t.dataset.for);
  if(a==='catnew')return catForm();
  if(a==='catimport')return catImport();
  if(a==='testmail')return busy(t,async()=>{clearTimeout(timers.set);timers.set=null;await must(sb.from('settings').update({email:S.email}).eq('id',1));$('mailst').textContent='Envoi…';try{const r=await mailIt({test:true});$('mailst').innerHTML=`<span class="mailok">✉ Mail d'essai envoyé à ${esc(r.to)}</span>`}catch(e){$('mailst').innerHTML=`<span class="mailko">${esc(e.message)}</span>`}});
  if(a==='mail'){const b=bon(cur);return busy(t,async()=>{clearTimeout(timers.bon);timers.bon=null;if(!locked(b))await saveBon(b);await mailBon(b)})}
  if(a==='bonticket'){const b=bon(cur);return ticketForm(null,{bon_id:b.id,tech_id:isB()?(b.tech_id||techs()[0]?.id):ME.id,date:b.date||iso(today())})}
  if(a==='scan')return scanSheet();
  if(a==='scancerfa'){close();return scanSheet('cerfa')}
  if(a==='scandone'){close();return render()}
  if(a==='newscan')return kindPick();
  if(a==='addbeq'){const b=bon(cur);if(locked(b))return;b.be.equip.push(blankEq());touchBon();return render()}
  if(a==='addprod'){const b=bon(cur);if(locked(b))return;b.liv.produits.push(blankProd());touchBon();return render()}
});
$('ov').addEventListener('click',e=>{if(e.target===$('ov'))close()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('ov').hidden)close()});
// factures du mois : Entrée dans un prix passe au prix suivant (d'abord ceux qui sont vides)
document.addEventListener('keydown',e=>{const t=e.target;if(e.key!=='Enter'||!t.matches||!t.matches('[data-fcl$=".pu"]'))return;e.preventDefault();
  const L=[...document.querySelectorAll('[data-fcl$=".pu"]')],i=L.indexOf(t);const nx=L.slice(i+1).find(x=>!num(x.value))||L.slice(0,i).find(x=>!num(x.value))||L[i+1];
  if(nx){nx.focus();nx.select&&nx.select();nx.scrollIntoView({block:'center',behavior:RM()?'auto':'smooth'})}else document.querySelector('[data-facnav="1"]')?.focus()});
document.addEventListener('input',e=>{const t=e.target;if(t.id!=='sq')return;q=t.value.trim().toLowerCase();const pos=t.selectionStart;if(V!=='bons'){ftech='';V='bons';cur=null}render();const n=$('sq');if(n){n.focus();n.setSelectionRange(pos,pos)}});
m.addEventListener('input',e=>{
  const t=e.target,d=t.dataset;
  if(d.chs){if(CHM){const R=CH.reel[CHM]=CH.reel[CHM]||{};(R.salaires=R.salaires||{})[d.chs]=t.value.trim()}else CH.salaires[d.chs]=t.value;return}
  if(d.chl){const [i,k]=d.chl.split('|'),l=CH.lignes[+i];if(k==='reel'){const R=CH.reel[CHM]=CH.reel[CHM]||{};(R.lignes=R.lignes||{})[l.id]=t.value.trim()}else l[k]=t.value;return}
  if(d.b){const b=bon(cur);setPath(b,d.b,t.type==='checkbox'?t.checked:t.value);if(d.b==='metro.clos')t.closest('.clos').classList.toggle('on',t.checked);touchBon();updTot();return}
  if(d.l){const [i,k]=d.l.split('.');bon(cur).lignes[+i][k]=t.value;touchBon();updTot();return}
  if(t.id==='hname'){HS.p=t.value;return}
  if(d.cf){const c=client(cur);c[d.cf]=t.value;later('client'+c.id,()=>must(sb.from('clients').update(pickRow(c)).eq('id',c.id)));if((d.cf==='adresse'||d.cf==='ville')&&!String(c.cp||'').trim())later('cp'+c.id,async()=>{const r=await cpFind(c.adresse,c.ville);if(r&&!String(c.cp||'').trim()){c.cp=r.cp;const e=m.querySelector('[data-cf=cp]');if(e&&!e.value)e.value=r.cp;await must(sb.from('clients').update({cp:r.cp}).eq('id',c.id));toast('Code postal trouvé : '+r.cp)}});return}
  if(d.set){S[d.set]=d.set==='email'||d.set==='copie_globale'?t.value.trim():t.value;later('set',()=>must(sb.from('settings').update({email:S.email,copie_globale:S.copie_globale??'exploitation@lucky-installations.fr',z1:num(S.z1),z2:num(S.z2),z3:num(S.z3),taux:num(S.taux),km:num(S.km),tva:num(S.tva)}).eq('id',1)));return}
  if(d.pname){const pr=PROF.find(x=>x.id===d.pname);pr.name=t.value.trim()||pr.name;later('pn'+pr.id,()=>must(sb.from('profiles').update({name:pr.name}).eq('id',pr.id)));return}
  if(d.budget){const pr=PROF.find(x=>x.id===d.budget);const v=t.value.trim();pr.budget=v===''?null:num(v);later('bud'+pr.id,()=>must(sb.from('profiles').update({budget:pr.budget}).eq('id',pr.id)));return}
  if(d.bepv!==undefined){const b=bon(cur);if(!b||locked(b))return;b.be.noPv=!t.checked;touchBon();return render()}
  if(d.tog){const b=bon(cur);if(!b||locked(b))return;setPath(b,d.tog,t.checked?d.v:'');if(d.tog==='kind')return;touchBon();return render()}
  if(t.id==='catq2'){catQ=t.value;const pos=t.selectionStart;render();const n=$('catq2');n.focus();n.setSelectionRange(pos,pos);return}
  if(d.fch){const D=FAC[cur].data;const ks=d.fch.split('.');let o=D;for(const k of ks.slice(0,-1))o=o[k];o[ks.at(-1)]=t.value;if(d.fch==='titre')D.titreBase=t.value.split(' - PRESTATION')[0];facSave(cur);return}
  if(d.fst!==undefined){const D=FAC[cur].data;D.sections[+d.fst].titre=t.value;D.manual=true;facSave(cur);return}
  if(d.fcl){const [i,j,k]=d.fcl.split('.');const D=FAC[cur].data;D.sections[+i].lines[+j][k]=t.value;D.manual=true;facSave(cur);facUpd();return}
  if(d.pfh){const b=bon(cur);const D=pfDoc(b);const ks=d.pfh.split('.');let o=D;for(const k of ks.slice(0,-1))o=o[k];o[ks.at(-1)]=t.value;pfSave(b);if(d.pfh==='acompte')pfUpd();return}
  if(d.pfl){const b=bon(cur);const [i,k]=d.pfl.split('.');pfDoc(b).lines[+i][k]=t.value;pfSave(b);pfUpd();if(k==='pu')t.classList.toggle('warn',!num(t.value));return}
  if(t.id==='pfq'){const r=cliFind(t.value);$('pfres').innerHTML=t.value.trim()?r.map(c=>`<button type="button" data-pfbuy="${c.id}"><b>${esc(c.rs)}</b><span>${esc([c.adresse,[c.cp,c.ville].filter(Boolean).join(' '),c.siret&&'SIRET '+c.siret].filter(Boolean).join(' · '))}</span></button>`).join('')||'<p class="note">Aucune fiche trouvée</p>':'';return}
  if(d.pl){const [dt,i,f]=d.pl.split('|');plRows(dt)[+i][f]=t.value;plSave();return}
  if(d.plc){const [dt,i]=d.plc.split('|');const r=plRows(dt)[+i];r.cq=t.value;r.client_id='';t.closest('.plr').classList.remove('ok');plSave();plSug(d.plc);plBtn();return}
  if(d.soc){const o={...SOC()};document.querySelectorAll('[data-soc]').forEach(x=>o[x.dataset.soc]=x.value.trim());S.societe=o;later('soc',async()=>{const {error}=await sb.from('settings').update({societe:o}).eq('id',1);if(error)toast(/societe/.test(error.message)?'Lancez le fichier SQL « préfacturation » dans Supabase pour enregistrer ces informations.':errMsg(error))});return}
  if(d.tarif){const [tk,k]=d.tarif.split('|');const T=JSON.parse(JSON.stringify(S.tarifs&&typeof S.tarifs==='object'?S.tarifs:{}));for(const x of ['metro','lucky']){T[x]=T[x]||{};for(const y of ['z1','z2','z3','taux','km'])if(T[x][y]==null)T[x][y]=num(S[y])}T[tk][k]=t.value.replace(',','.');S.tarifs=T;
    later('tarifs',async()=>{const clean={};for(const x in T){clean[x]={};for(const y in T[x])clean[x][y]=num(T[x][y])}const {error}=await sb.from('settings').update({tarifs:clean}).eq('id',1);if(error)toast(/tarifs/.test(error.message)?'Lancez le fichier SQL « tarifs » dans Supabase pour enregistrer les tarifs Métro / Lucky.':errMsg(error))});return}
  if(d.rappel!==undefined){S.rappel_heures=t.checked;later('rappel',async()=>{const {error}=await sb.from('settings').update({rappel_heures:t.checked}).eq('id',1);if(error)toast(errMsg(error))});return}
  if(d.envc){S.envoi_client={...ENVC(),[d.envc]:t.checked};later('envc',async()=>{const {error}=await sb.from('settings').update({envoi_client:ENVC()}).eq('id',1);if(error)toast(errMsg(error))});return}
  if(d.noclient){const b=bon(cur);b.noClient=!t.checked;touchBon();return}
  if(d.copy){S.copies={...COPIES(),[d.copy]:t.value};later('copies',async()=>{const {error}=await sb.from('settings').update({copies:COPIES()}).eq('id',1);if(error)toast(/copies/.test(error.message)?'Lancez le fichier SQL « copies » dans Supabase pour enregistrer les copies.':errMsg(error))});return}
  if(d.entf){const [i,f]=d.entf.split('|');ENTS()[+i][f]=t.value.trim();entSave();return}
  if(t.id==='cq'){const r=cliFind(t.value);$('cres').innerHTML=t.value.trim()?(r.map(c=>`<button type="button" role="option" data-pickcli="${c.id}"><b>${esc(c.rs)}</b><span>${esc([c.adresse,[c.cp,c.ville].filter(Boolean).join(' ')].filter(Boolean).join(', '))}${c.tel?' · '+esc(c.tel):''}</span></button>`).join('')||'<p class="note" style="margin:6px 0">Aucun client trouvé : remplissez la fiche à la main, elle sera ajoutée à la base à l\'envoi.</p>'):'';return}
  if(t.id==='q'){q=t.value.trim().toLowerCase();const pos=t.selectionStart;render();const n=$('q');n.focus();n.setSelectionRange(pos,pos)}
});
function pickRow(c){const r={rs:c.rs,adresse:c.adresse,ville:c.ville,cp:c.cp,contact:c.contact,tel:c.tel,entrepot:c.entrepot,carte:c.carte};for(const k of ['email','siret','code','note'])if(k in c)r[k]=c[k];return r}
m.addEventListener('change',e=>{
  const t=e.target,d=t.dataset;
  if(t.id==='ft'||t.id==='ftf'){ftech=t.value;return render()}
  if(t.id==='chm'){CHM=t.value;return render()}
  if(d.plf){const [dt,i]=d.plf.split('|');const r=plRows(dt)[+i];if(!PLF.has(r))PLF.set(r,[]);pjAccept(PLF.get(r),t.files);t.value='';return render()}
  if('flr' in d){const b=bon(cur);if(!b)return;b.fluide.recharge=t.checked;touchBon();return render()}
  if(t.id==='hname'){HS.p=t.value.trim();return render()}
  if(t.id==='dgo'&&t.value){day=t.value<HMIN()?HMIN():t.value;return render()}
  if(d.h){const [dd,k]=d.h.split('|');const v=hParse(t.value);
    if(v===null){t.classList.add('bad');return toast('Heure non comprise : tapez par exemple 8h30 ou 1730')}
    t.classList.remove('bad');t.value=hShow(v);hRow(hWho(),dd,hPers())[k]=v;hSave(hWho(),dd,hPers());hUpd();return}
  if(d.ccoff){const b=bon(cur);const e=d.ccoff;b.ccOff=(b.ccOff||[]).filter(x=>x!==e);if(!t.checked)b.ccOff.push(e);touchBon();return render()}
  if(d.fcq!==undefined){if(t.value)facAddCat(+d.fcq,t.value);return}
  if(d.fsent!==undefined){if(t.value)facMove(d.fsent.split(','),t.value);return}
  if(d.facpaye&&t.value){FAC[cur].data.paye=t.value;facSave(cur);toast('Facture marquée payée');return render()}
  if(t.id==='facst'){facSave(cur,t.value);return render()}
  if(t.id==='pfst'){const b=bon(cur);pfSave(b,t.value);return render()}
  if(t.id==='plstart'&&t.value){plLoad().start=t.value;plSave();return render()}
  if(t.id==='pldays'){plLoad().days=+t.value;plSave();return render()}
  if(t.id==='plnotify'||t.id==='plents'){plLoad()[t.id==='plnotify'?'notify':'ents']=t.checked;plSave();return}
  if(d.actChange==='pickclient'){const b=bon(cur);const c=client(t.value);if(c){b.client_id=c.id;b.cli=pick(c);touchBon();render()}return}
  if(d.prole){const pr=PROF.find(x=>x.id===d.prole);if(pr.id===ME.id)return;return busy(null,async()=>{await must(sb.from('profiles').update({role:t.value}).eq('id',pr.id));pr.role=t.value;render();toast(pr.name+' : '+(t.value==='bureau'?'bureau':'technicien'))})}
  if(d.actChange==='tech'){const b=bon(cur);b.tech_id=t.value||null;touchBon();return render()}
  if(d.addph&&t.files.length)return addPhotos([...t.files],d.addph);
  if(d.b==='diag'||d.b==='horsZone'||(t.type==='radio'&&/^prev\./.test(d.b||'')))render();
  if(d.b==='cli.adresse'||d.b==='cli.ville')cpBon(bon(cur));
});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&ME&&ME.name&&$('ov').hidden&&!['bon','client','reglages'].includes(V)){loadAll().then(()=>['frais','equipe','tech'].includes(V)?loadTickets():null).then(render).catch(()=>{})}});

/* ========= Démarrage ========= */
let started;
// le serveur répond-il ? (un téléphone peut se croire connecté sans l'être vraiment)
async function reach(){if(navigator.onLine===false)return false;const c=new AbortController();const t=setTimeout(()=>c.abort(),5000);
  try{await fetch(SUPABASE_URL+'/auth/v1/health',{headers:{apikey:SUPABASE_KEY},signal:c.signal});return true}catch(e){return false}finally{clearTimeout(t)}}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
sb.auth.onAuthStateChange((ev,session)=>{
  const uid=session?.user?.id||null;
  if(uid===started&&ev!=='SIGNED_OUT')return;
  started=uid;setTimeout(async()=>{
    if(!session&&ev!=='SIGNED_OUT'){let lu='';try{lu=localStorage.getItem('lucky-last-uid')||''}catch(e){}if(lu&&!(await reach())&&await offStart(lu))return}
    start(session)},0);
});

/* ========= Cockpit du bureau, planning tech × jour, panneau intervention, messages, animations ========= */
const RM=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
const hmM=t=>{const m=/^(\d{1,2}):?(\d{2})?/.exec(String(t||''));return m?+m[1]*60+(+m[2]||0):null};
const bonOfJ=j=>BN.find(b=>b.job_id===j.id);
let SCX=new Set(),VINAT=0,NOTES=[],NEWIDS=new Set(),KV={},LASTV='',CKPOLL=null,WKDAY=null,PFC='',PFSEL=new Set(),CKSEL=new Set();
async function loadNotes(){const r=await sb.from('job_notes').select('*').gte('created_at',iso(addD(today(),-60))).order('created_at');NOTES=r.error?[]:r.data}
const notesOf=id=>NOTES.filter(n=>n.job_id===id);

// --- « Annuler » pendant 5 secondes : l'action ne part qu'à la fin du délai ---
let UNDO=null;
function undoToast(msg,commit,undo,sec=5){
  if(UNDO){clearTimeout(UNDO.t);const p=UNDO;UNDO=null;p.el.remove();p.commit()}
  const el=document.createElement('div');el.className='utoast';el.setAttribute('role','status');
  el.innerHTML=`<span>${esc(msg)}</span><button type="button">Annuler</button><i style="animation-duration:${sec}s"></i>`;
  document.body.appendChild(el);
  const u={el,commit:async()=>{try{await commit()}catch(e){toast(errMsg(e))}},t:0};UNDO=u;
  u.t=setTimeout(()=>{if(UNDO===u)UNDO=null;el.classList.add('out');setTimeout(()=>el.remove(),300);u.commit()},sec*1000);
  el.querySelector('button').onclick=()=>{clearTimeout(u.t);if(UNDO===u)UNDO=null;el.remove();if(undo)undo();toast('Annulé')};
}

// --- Contrôle d'un rapport avant facture ---
function bonChecks(b){
  const c=[];const scan=SCX.has(b.id)||PH.some(p=>p.bon_id===b.id&&p.kind==='scan');
  c.push([!!(b.sigClient||scan),'Signé']);
  if(b.kind==='metro')c.push([!!String(b.metro?.dossier||b.metro?.num||'').trim(),'N° SAV']);
  if(isFact(b)){
    if(b.arrivee&&b.depart)c.push([hmM(b.arrivee)<hmM(b.depart),'Heures cohérentes']);else c.push([!!b.depart||scan,'Heure de départ']);
    const bad=(b.lignes||[]).filter(l=>(l.ref||l.des)&&!l.code&&!num(l.pu));c.push([!bad.length,bad.length?bad.length+' pièce'+(bad.length>1?'s':'')+' sans prix':'Pièces chiffrées']);
    if(b.fluide?.recharge&&b.fluide.gaz&&!FL_OK(flName(b.fluide)))c.push([CFX.has(b.id),'CERFA fluides']);
  }
  if(b.kind==='lrms')c.push([(b.liv?.produits||[]).some(p=>String(p.nom||'').trim()),'Produits']);
  if(b.kind==='be')c.push([(b.be?.equip||[]).some(p=>String(p.nom||'').trim()),'Équipements']);
  return c;
}
const bonOk=b=>bonChecks(b).every(x=>x[0]);
const chkHtml=b=>bonChecks(b).map(([ok,l])=>`<span class="chk ${ok?'ok':'ko'}">${ic(ok?'ok':'alert')}${esc(l)}</span>`).join('');

// --- Cockpit ---
function ckAlerts(){
  const now=new Date(),nm=now.getHours()*60+now.getMinutes(),td=iso(today()),tm=iso(addD(today(),1));const A=[];
  JB.filter(j=>j.date===td&&j.tech_id&&!bonOfJ(j)).forEach(j=>{const c=jcli(j)||{};
    if(j.eta){const late=Math.round((now-new Date(j.eta))/60000);if(late>20)A.push(['red','alert',`<b>${esc(tname(j.tech_id))}</b> devait arriver à ${tsF.format(new Date(j.eta))} chez ${esc(c.rs||'?')} : pas encore de rapport commencé (${late} min)`,j]);return}
    const t=hmM(j.time);if(t!=null&&nm-t>30&&!(j.date_fin&&j.date_fin!==j.date))A.push(['red','alert',`<b>${esc(tname(j.tech_id))}</b> était prévu à ${esc(j.time.slice(0,5))} chez ${esc(c.rs||'?')} : pas de « J'arrive » ni de rapport`,j])});
  JB.filter(j=>(j.date===td||j.date===tm)&&!j.tech_id).forEach(j=>A.push(['orange','clock',`Intervention ${j.date===td?"aujourd'hui":'demain'}${j.time?' à '+esc(j.time.slice(0,5)):''} chez ${esc((jcli(j)||{}).rs||'?')} <b>sans technicien</b>`,j,'tech']));
  BN.filter(b=>b.status==='envoye'&&!b.mailed_at&&b.sent_at&&now-new Date(b.sent_at)>30*60000&&now-new Date(b.sent_at)<7*864e5).forEach(b=>A.push(['blue','send',`Rapport N° ${nb(b.num)} de ${esc(b.cli.rs||'?')} reçu, <b>mail pas encore parti</b>`,null,'mail',b]));
  const F=facAlerts();if(F.late.length)A.push(['orange','euro',`${F.late.length} facture${F.late.length>1?'s':''} en retard de paiement`,null,'facs']);
  return A;
}
function ckTimeline(){
  const td=iso(today()),T=techs(),H0=7*60,H1=19*60,W=H1-H0;const now=new Date(),nm=now.getHours()*60+now.getMinutes();
  const pc=m=>Math.max(0,Math.min(100,(m-H0)/W*100));
  const ticks=[];for(let h=7;h<19;h++)ticks.push(`<span>${h}h</span>`);
  const rows=T.map(p=>{const js=JB.filter(j=>onDay(j,td)&&j.tech_id===p.id).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
    const bl=js.map((j,i)=>{const c=jcli(j)||{},b=bonOfJ(j);const multi=j.date_fin&&j.date_fin!==j.date;
      let s=multi?8*60:hmM(j.time)??8*60,e=multi?17*60:(js[i+1]&&hmM(js[i+1].time)!=null&&hmM(js[i+1].time)>s?Math.min(hmM(js[i+1].time),s+180):s+90);
      const st=b?(b.status==='brouillon'?'cours':'fini'):j.eta?'route':'prevu';
      let route='';if(st==='route'){const t0=new Date(j.sms_at),t1=new Date(j.eta),m0=t0.getHours()*60+t0.getMinutes(),m1=t1.getHours()*60+t1.getMinutes();const k=Math.max(0,Math.min(1,(now-t0)/Math.max(1,t1-t0)));
        route=`<span class="tlr" style="left:${pc(m0)}%;width:${Math.max(.5,pc(m1)-pc(m0))}%"><i style="left:${(k*100).toFixed(1)}%"></i></span>`;s=Math.max(s,m1)}
      return `${route}<button type="button" class="tlb tl-${st}" data-jpan="${j.id}" style="left:${pc(s)}%;width:${Math.max(4,pc(e)-pc(s))}%;--tc:${tcol(p.id)}" title="${esc((j.time||'').slice(0,5)+' '+(c.rs||''))}">${esc(c.rs||'?')}<small>${st==='fini'?'terminé':st==='cours'?'en cours':st==='route'?'arrivée '+tsF.format(new Date(j.eta)):esc((j.time||'').slice(0,5))}</small></button>`}).join('');
    return `<div class="tlrow"><span class="tln"><i style="background:${tcol(p.id)}"></i>${esc(p.name)}</span><div class="tlt">${bl}</div></div>`}).join('');
  return `<div class="tlh"><span></span><div>${ticks.join('')}</div></div><div class="tlbody">${rows||'<p class="note">Aucun technicien.</p>'}${nm>H0&&nm<H1?`<i class="tlnow" style="left:calc(110px + (100% - 110px) * ${(pc(nm)/100).toFixed(4)})" aria-hidden="true"></i>`:''}</div>`;
}
function ckTodo(){
  const it=[];const ago=d=>{const m=Math.round((Date.now()-new Date(d))/60000);return m<60?m+' min':m<1440?Math.round(m/60)+' h':Math.round(m/1440)+' j'};
  BN.filter(b=>b.status==='envoye').sort((a,b)=>(b.sent_at||'').localeCompare(a.sent_at||'')).forEach(b=>it.push({k:'b'+b.id,id:b.id,sel:1,new:NEWIDS.has(b.id),t:`${kname(b.kind)} N° ${nb(b.num)} · ${esc(b.cli.rs||'Client ?')}`,s:`${esc(tname(b.tech_id))}${b.sent_at?' · reçu il y a '+ago(b.sent_at):''}${b.mailed_at?'':' · mail pas parti'}`,a:`<button type="button" data-bon="${b.id}">Voir</button><button type="button" class="btn-k" data-cktr="${b.id}">Traité</button>`}));
  NOTES.filter(n=>n.piece&&!n.fait).forEach(n=>{const j=JB.find(x=>x.id===n.job_id)||RDV.find(x=>x.id===n.job_id);const c=j&&jcli(j)||{};it.push({k:'n'+n.id,t:`Pièce à commander · ${esc(c.rs||'?')}`,s:`${esc(tname(n.author_id))} : ${esc(n.text)}`,a:`<button type="button" data-nret="${n.id}">Planifier le retour</button><button type="button" data-nfait="${n.id}">Commandée</button>`})});
  const lim=iso(addD(today(),-7));TK.filter(t=>!num(t.montant)&&t.date>=lim).forEach(t=>it.push({k:'t'+t.id,t:`Ticket ${esc(t.category||'Carburant')}${t.be?' · '+esc(t.be):''}`,s:`${esc(tname(t.tech_id))} · ${fd(t.date)} · montant à lire sur la photo`,a:`<button type="button" data-tk="${t.id}">Vérifier</button>`}));
  const bl3=iso(addD(today(),-2));BLS.filter(l=>l.date>=bl3).forEach(l=>it.push({k:'l'+l.id,t:`BL scanné · ${esc(l.fournisseur||'fournisseur')}`,s:`${esc(tname(l.tech_id))} · ${fd(l.date)} · ${(l.pages||[]).length} page${(l.pages||[]).length>1?'s':''}`,a:`<button type="button" data-go="bl">Voir</button>`}));
  return it;
}
function vAccueil(){
  const A=ckAlerts(),I=ckTodo(),td=iso(today()),tm=iso(addD(today(),1));
  const jt=JB.filter(j=>onDay(j,td)),jm=JB.filter(j=>onDay(j,tm));const fin=jt.filter(j=>{const b=bonOfJ(j);return b&&b.status!=='brouillon'}).length;
  const noTel=[...new Set(jm.map(j=>j.client_id))].filter(id=>{const c=client(id);return c&&!c.tel&&!c.email}).length;
  const h=new Date().getHours();
  const kp=(k,v,l)=>`<div class="kpi"><b data-kv="${k}">${v}</b><span>${l}</span></div>`;
  return `<div class="head ck"><div><p class="ckd">${cap(longF.format(today()))} · ${nowHM()}</p><h1>${h<12?'Bonjour':h<18?'Bon après-midi':'Bonsoir'} ${esc(ME.name)}</h1></div>
   <div class="row"><button type="button" class="cksearch" data-ckk="1">${ic('search')}<span>Chercher ou faire…</span><kbd>Ctrl K</kbd></button><button type="button" class="btn-k" data-act="newjob">+ Intervention</button></div></div>
  
  <div class="kpis">${kp('jt',jt.length,"Interventions aujourd'hui")}${kp('fin',fin+' / '+jt.length,'Terminées')}${kp('tr',BN.filter(b=>b.status==='envoye').length,'Rapports à traiter')}${kp('rdv',RDV.length,'RDV à planifier')}</div>
  <div class="ckgrid"><div class="ckmain">
   ${A.length?`<section class="panel"><h3>À surveiller maintenant <small class="note">mis à jour toutes les minutes</small></h3>${A.map(([c,i,t,j,act,b])=>`<div class="ckal ck-${c}">${ic(i)}<span>${t}</span>${act==='tech'?`<button type="button" data-ejob="${j.id}">Attribuer</button>`:act==='mail'?`<button type="button" data-ckmail="${b.id}">Envoyer le mail</button>`:act==='facs'?`<button type="button" data-go="facs">Voir</button>`:j?`${(PROF.find(p=>p.id===j.tech_id)||{}).tel?`<a class="btnl" href="tel:${esc(String(PROF.find(p=>p.id===j.tech_id).tel).replace(/\s/g,''))}">Appeler ${esc(tname(j.tech_id))}</a>`:''}<button type="button" data-jpan="${j.id}">Voir</button>`:''}</div>`).join('')}</section>`:''}
   <section class="panel"><h3>La journée de l'équipe <small class="note">touchez une intervention pour tout voir</small></h3><div class="tl">${ckTimeline()}</div></section>
   <section class="panel"><h3>À traiter <small class="note">${I.length} élément${I.length>1?'s':''}</small></h3>
    <div class="cktodo">${I.map(x=>`<div class="ckit${x.new?' newin':''}">${x.sel?`<input type="checkbox" data-cksel="${x.id}" aria-label="Sélectionner" ${CKSEL.has(x.id)?'checked':''}>`:'<span class="ckph"></span>'}<span class="ckt"><b>${x.t}</b><small>${x.s}</small></span><span class="row">${x.a}</span></div>`).join('')||'<p class="note">Rien à traiter. Tout est à jour.</p>'}</div>
    ${CKSEL.size?`<div class="ckbar"><span>${CKSEL.size} coché${CKSEL.size>1?'s':''}</span><button type="button" class="btn-k" data-cktrall="1">Marquer traités</button><button type="button" data-ckclr="1">Tout décocher</button></div>`:''}</section>
  </div><div class="ckside">
   <section class="panel"><h3>Où est l'équipe <small class="note">interventions du jour</small></h3><div id="ckmap" class="ckmap"><div class="sk" style="height:100%"></div></div><p class="note" style="margin:8px 0 0">Le gros point : là où chacun est en ce moment (dernier « J'arrive » ou rapport en cours).</p></section>
   <section class="panel"><h3>Préparer demain</h3>
    <div class="ckline"><span>Interventions prévues</span><b>${jm.length}</b></div>
    <div class="ckline"><span>Sans heure</span><b class="${jm.filter(j=>!j.time).length?'warn':''}">${jm.filter(j=>!j.time).length}</b></div>
    <div class="ckline"><span>Sans technicien</span><b class="${jm.filter(j=>!j.tech_id).length?'warn':''}">${jm.filter(j=>!j.tech_id).length}</b></div>
    <div class="ckline"><span>Clients sans téléphone ni mail</span><b class="${noTel?'warn':''}">${noTel}</b></div>
    <div class="ckline"><span>RDV à planifier</span><b>${RDV.length}</b></div>
    <p class="note">Les techniciens reçoivent leur programme de demain tout seuls à 19 h.</p>
    <div class="row"><button type="button" class="btn-k" data-ckdem="1">Voir demain</button><button type="button" data-go="semaine">Planning de la semaine</button></div></section>
  </div></div>`;
}
async function ckMap(){
  const el=$('ckmap');if(!el)return;const td=iso(today());const js=JB.filter(j=>onDay(j,td));
  if(!js.length){el.innerHTML='<p class="note" style="padding:12px">Aucune intervention aujourd\'hui.</p>';return}
  try{await loadLeaflet()}catch(e){el.innerHTML=`<p class="note" style="padding:12px">${esc(e.message)}</p>`;return}
  const pts=[];for(const j of js){const c=jcli(j);if(!c)continue;const p=await geocode(addrOf(c));if(p)pts.push([j,c,p])}
  if(!$('ckmap')||$('ckmap')!==el)return;el.innerHTML='';
  if(!pts.length){el.innerHTML='<p class="note" style="padding:12px">Adresses introuvables sur la carte.</p>';return}
  const map=L.map(el,{zoomControl:false,attributionControl:true,scrollWheelZoom:false});L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:18,attribution:'© OpenStreetMap'}).addTo(map);
  const here={};js.forEach(j=>{if(!j.tech_id)return;const b=bonOfJ(j);const t=b&&b.status==='brouillon'?2:j.sms_at&&!b?1:0;if(t&&(!here[j.tech_id]||here[j.tech_id].t<=t))here[j.tech_id]={j,t}});
  pts.forEach(([j,c,p])=>{const big=here[j.tech_id]&&here[j.tech_id].j.id===j.id;const col=j.tech_id?tcol(j.tech_id):'#6b7280';
    L.circleMarker(p,{radius:big?10:6,color:'#fff',weight:2,fillColor:col,fillOpacity:big?1:.75}).addTo(map).bindTooltip(`${esc(tname(j.tech_id)||'Sans tech')} · ${esc(c.rs)}`,{permanent:big,direction:'top',className:'cktip'})});
  map.fitBounds(L.latLngBounds(pts.map(x=>x[2])).pad(.25),{maxZoom:12});
}
async function ckPoll(){
  if(!isB()||V!=='accueil'||document.visibilityState!=='visible'||!$('ov').hidden||OFF)return;
  try{const since=new Date(Date.now()-10*60000).toISOString();
    const [b,j]=await Promise.all([sb.from('bons').select('*').gte('updated_at',since),sb.from('jobs').select('*').gte('date',iso(addD(today(),-1))).lte('date',iso(addD(today(),2)))]);
    if(!b.error)b.data.forEach(r=>{const x=fromRow(r);const i=BN.findIndex(y=>y.id===x.id);const was=i<0?null:BN[i];if(x.status==='envoye'&&(!was||was.status!=='envoye'))NEWIDS.add(x.id);if(i<0)BN.unshift(x);else BN[i]=x});
    if(!j.error)j.data.forEach(r=>{if(r.planif)return;const i=JB.findIndex(y=>y.id===r.id);if(i<0)JB.push(r);else JB[i]=r});
    await loadNotes();if(V==='accueil'&&$('ov').hidden){const y=scrollY;render();scrollTo(0,y)}
    setTimeout(()=>NEWIDS.clear(),3000);
  }catch(e){}
}
setInterval(ckPoll,60000);

// --- Recherche universelle (Ctrl K) ---
const CKACT=[['Nouvelle intervention','newjob'],['Nouveau RDV à planifier','rdvn'],['Créer un programme','go:plan'],['Agenda','go:agenda'],['Planning de la semaine','go:semaine'],['Programme par technicien','go:prog'],['Rapports','go:bons'],['Préfacturation','go:pfs'],['Factures du mois','go:facs'],['Dépenses (tickets)','go:frais'],['BL scannés','go:bl'],['Heures','go:heures'],['Rentabilité','go:compta'],['Clients','go:clients'],['Réglages','go:reglages']];
function ckSearch(){
  open(`<h2 class="sr-only">Chercher ou faire</h2><label class="cksq">${ic('search')}<input id="ckq" type="search" autocomplete="off" placeholder="Client, n° de bon, technicien, ou une action : « nouveau », « préfacturation »…" aria-label="Chercher ou faire"></label><div id="ckres" class="ckres" role="listbox"></div><p class="note">Entrée pour ouvrir · flèches pour choisir · Échap pour fermer</p>`);
  const inp=$('ckq');let sel=0;
  const draw=()=>{const v=fold(inp.value.trim());const R=[];
    CKACT.filter(([l])=>!v||fold(l).includes(v)).slice(0,v?6:8).forEach(([l,a])=>R.push([`<b>${esc(l)}</b><small>Action</small>`,a]));
    if(v){cliFind(inp.value,6).forEach(c=>R.push([`<b>${esc(c.rs)}</b><small>Client · ${esc([c.ville,c.tel].filter(Boolean).join(' · '))}</small>`,'cli:'+c.id]));
      techs().filter(t=>fold(t.name).includes(v)).forEach(t=>R.push([`<b>${esc(t.name)}</b><small>Technicien</small>`,'tech:'+t.id]));
      const n=v.replace(/\D/g,'');BN.filter(b=>(n&&String(b.num).includes(n.replace(/^0+/,'')))||fold(b.cli.rs).includes(v)).slice(0,6).forEach(b=>R.push([`<b>${kname(b.kind)} N° ${nb(b.num)}</b><small>${esc(b.cli.rs||'')} · ${fd(b.date)} · ${STATUS[b.status]}</small>`,'bon:'+b.id]));
      JB.filter(j=>j.date>=iso(addD(today(),-3))&&fold((jcli(j)||{}).rs).includes(v)).slice(0,5).forEach(j=>R.push([`<b>Intervention · ${esc((jcli(j)||{}).rs)}</b><small>${fd(j.date)} ${esc((j.time||'').slice(0,5))} · ${esc(tname(j.tech_id)||'sans technicien')}</small>`,'job:'+j.id]))}
    sel=Math.min(sel,Math.max(0,R.length-1));
    $('ckres').innerHTML=R.map(([h,a],i)=>`<button type="button" role="option" aria-selected="${i===sel}" data-ckgo="${esc(a)}">${h}</button>`).join('')||'<p class="note">Rien trouvé.</p>'};
  inp.oninput=()=>{sel=0;draw()};
  inp.onkeydown=e=>{const n=$('ckres').querySelectorAll('[data-ckgo]').length;if(e.key==='ArrowDown'){sel=Math.min(n-1,sel+1);draw();e.preventDefault()}else if(e.key==='ArrowUp'){sel=Math.max(0,sel-1);draw();e.preventDefault()}else if(e.key==='Enter'){const b=$('ckres').querySelectorAll('[data-ckgo]')[sel];if(b){e.preventDefault();ckDo(b.dataset.ckgo)}}};
  draw();setTimeout(()=>inp.focus(),30);
}
function ckDo(a){close();const [k,id]=a.split(':');
  if(k==='newjob'){const b=document.createElement('button');b.dataset.act='newjob';b.hidden=true;$('main').appendChild(b);b.click();b.remove();return}
  if(k==='rdvn')return jobForm({client_id:'',tech_id:'',date:'',time:'',type:'Hors garantie',defaut:'',planif:true});
  if(k==='go')return go(id);if(k==='bon')return go('bon',id);if(k==='tech')return go('tech',id);if(k==='job')return jobPanel(id);
  if(k==='cli')return go('client',id)
}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&(e.key==='k'||e.key==='K')&&isB()){e.preventDefault();ckSearch()}});

// --- Panneau intervention : tout sur une intervention ---
async function jobPanel(id){
  const j=JB.find(x=>x.id===id)||RDV.find(x=>x.id===id);if(!j)return toast('Intervention introuvable');
  const c=jcli(j)||{},b=bonOfJ(j),P=b&&PF[b.id]&&!PF[b.id]._new?PF[b.id]:null;
  const ts=d=>d?dtF.format(new Date(d)):'';
  const steps=[['Créée',ts(j.created_at),1],["J'arrive",j.sms_at?ts(j.sms_at):'',!!j.sms_at],['Rapport commencé',b?ts(b.created_at):'',!!b],['Signé','',!!(b&&b.sigClient)],['Reçu au bureau',b&&b.sent_at?ts(b.sent_at):'',!!(b&&b.status!=='brouillon')],['Mail parti',b&&b.mailed_at?ts(b.mailed_at):'',!!(b&&b.mailed_at)],['Préfacturé',P?PFST[P.status]||'':'',!!(P&&P.status!=='brouillon')]];
  const ser=b&&String(b.mat?.serie||'').trim();
  const hist=BN.filter(x=>x.id!==(b&&b.id)&&(ser?String(x.mat?.serie||'').trim()===ser:x.client_id===j.client_id)).sort((x,y)=>(y.date||'').localeCompare(x.date||'')).slice(0,6);
  const tel=c.tel?String(c.tel).split('/')[0].replace(/\s/g,''):'';
  open(`<button class="x" type="button" data-act="close">Fermer</button>
  <p class="note" style="margin:0">${fd(j.date)}${j.time?' · '+esc(j.time.slice(0,5)):''} · ${esc(j.type||'')} · ${j.tech_id?`<span class="dot" style="background:${tcol(j.tech_id)}"></span>${esc(tname(j.tech_id))}`:'sans technicien'}</p>
  <h2 style="margin-top:4px">${esc(c.rs||'Client ?')}${c.ville?' · '+esc(c.ville):''}</h2>
  ${j.defaut?`<p class="jdef">${esc(j.defaut)}</p>`:''}
  <h3 class="jph">Où en est-on</h3><ol class="jsteps">${steps.map(([l,t,d])=>`<li class="${d?'done':''}"><i>${d?ic('ok'):''}</i><b>${l}</b><small>${esc(t)}</small></li>`).join('')}</ol>
  <div class="jpgrid"><div><h3 class="jph">${ser?'Cet appareil · n° série '+esc(ser):'Déjà fait chez ce client'}</h3>${b&&b.mat?.design?`<p class="note" style="margin:0 0 6px">${esc([b.mat.design,b.mat.marque].filter(Boolean).join(' · '))}</p>`:''}
   ${hist.map(x=>`<button type="button" class="jhist" data-bon="${x.id}"><span>${fd(x.date)}</span><span>${esc(x.mat?.travaux||x.mat?.defauts||kname(x.kind))}</span><span>${esc(tname(x.tech_id))}</span></button>`).join('')||'<p class="note">Aucun passage avant.</p>'}</div>
   <div><h3 class="jph">Messages bureau ↔ technicien</h3><div id="jnotes">${notesHtml(j.id)}</div>${notesForm(j.id)}</div></div>
  <div class="jpact">${b?`<button type="button" class="btn-k" data-bon="${b.id}">Ouvrir le rapport</button>`:''}${b&&b.status!=='brouillon'?`<button type="button" data-ckmail="${b.id}">${b.mailed_at?'Renvoyer le mail':'Envoyer le mail'}</button>`:''}${tel?`<a class="btnl" href="tel:${esc(tel)}">Appeler le client</a><a class="btnl" href="${esc(smsHref(c.tel,''))}">SMS client</a>`:''}<button type="button" data-jdup="${j.id}">Prévoir un retour</button>${b&&b.status!=='brouillon'&&PFK.includes(b.kind)?`<button type="button" data-pf="${b.id}">Préfacturer</button>`:''}<button type="button" data-ejob="${j.id}">Modifier</button></div>`,true);
}
function notesHtml(id){const L=notesOf(id);return L.length?L.map(n=>`<div class="jn ${n.author_id===ME.id?'me':''}${n.piece?' piece':''}"><b>${esc(tname(n.author_id)||'?')} · ${dtF.format(new Date(n.created_at))}${n.piece?` · pièce à commander${n.fait?' (commandée)':''}`:''}</b>${esc(n.text)}</div>`).join(''):'<p class="note">Pas encore de message.</p>'}
const notesForm=id=>`<form class="jnf" data-jnf="${id}"><textarea rows="2" maxlength="2000" placeholder="${isB()?'Écrire au technicien…':'Écrire au bureau…'}" aria-label="Message"></textarea><label class="cbl"><input type="checkbox"> Pièce à commander</label><button type="submit" class="btn-k">Envoyer</button></form>`;
function notesOpen(id){const j=JB.find(x=>x.id===id);const c=j&&jcli(j)||{};
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>Messages · ${esc(c.rs||'')}</h2><p class="note" style="margin-top:0">Le bureau et le technicien voient ces messages sur l'intervention.</p><div id="jnotes">${notesHtml(id)}</div>${notesForm(id)}`)}
document.addEventListener('submit',async e=>{const f=e.target.closest('[data-jnf]');if(!f)return;e.preventDefault();
  const tx=f.querySelector('textarea').value.trim();if(!tx)return toast('Écrivez le message.');const pc=f.querySelector('input[type=checkbox]').checked;const btn=f.querySelector('button');
  await busy(btn,async()=>{const r=await must(sb.from('job_notes').insert({job_id:f.dataset.jnf,text:tx,piece:pc,author_id:ME.id}).select().single());NOTES.push(r);
    $('jnotes').innerHTML=notesHtml(f.dataset.jnf);f.reset();toast(pc?'Pièce signalée au bureau':'Message envoyé');if($('ov').hidden||V!=='accueil')render()})});

// --- Planning de la semaine : une ligne par technicien, une colonne par jour ---
function wkStart0(d){const x=new Date(d);const k=(x.getDay()+6)%7;x.setDate(x.getDate()-k);x.setHours(0,0,0,0);return x}
function vSemaine(){
  const ref=WKDAY||iso(today());const w0=wkStart0(parse(ref));const D=[];for(let i=0;i<6;i++)D.push(iso(addD(w0,i)));
  const T=techs();const rows=[...T.map(t=>[t.id,t.name]),['','Sans technicien']];
  const G=geoC();const pos=c=>c?G[fold(addrOf(c))]:null;
  const miss=new Set();
  const cell=(tid,s)=>{const js=JB.filter(j=>onDay(j,s)&&(j.tech_id||'')===tid).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
    return js.map((j,i)=>{const c=jcli(j)||{};const p=js[i-1];let tr='';
      if(p){const a=pos(client(p.client_id)),bq=pos(c);if(a&&bq){const m=Math.round(roadKm(hav(a,bq))/50*60);if(m>=5)tr=`<span class="wtr">${ic('nav')} ≈ ${m} min</span>`}else{if(a===undefined)miss.add(client(p.client_id));if(bq===undefined)miss.add(c)}}
      const t0=hmM(j.time),tp=p&&hmM(p.time);const clash=p&&t0!=null&&tp!=null&&t0-tp<60&&!(j.date_fin&&j.date_fin!==j.date);
      const b=bonOfJ(j);const multi=j.date_fin&&j.date_fin!==j.date;
      return `${tr}<button type="button" class="wj${clash?' clash':''}${b?' hasb':''}" draggable="${!b&&!multi}" data-wjob="${j.id}" data-jpan="${j.id}" style="--tc:${tcol(j.tech_id)}"><b>${esc((j.time||'--:--').slice(0,5))} ${esc(c.rs||'?')}</b><small>${esc([c.ville,multi?'chantier jusqu\'au '+fd(j.date_fin).slice(0,5):j.type].filter(Boolean).join(' · '))}</small>${clash?'<em>Chevauchement</em>':''}</button>`}).join('')};
  const head=D.map(s=>`<div class="wh${s===iso(today())?' tod':''}">${cap(wdF.format(parse(s)))} ${parse(s).getDate()}</div>`).join('');
  const body=rows.map(([tid,n])=>{const nj=JB.filter(j=>(j.tech_id||'')===tid&&D.some(s=>onDay(j,s))).length;if(!tid&&!nj)return '';const pct=Math.min(100,Math.round(nj/20*100));
    return `<div class="wn">${tid?`<b>${b6av(tid)}<span>${esc(n)}</span></b><span class="wload"><i class="${pct>=90?'full':pct<50?'low':''}" style="width:${pct}%"></i></span><small>${nj} intervention${nj>1?'s':''}</small>`:`<b>${esc(n)}</b>`}</div>${D.map(s=>`<div class="wc" data-wdrop="${tid}|${s}">${cell(tid,s)}</div>`).join('')}`}).join('');
  // adresses manquantes : cherchées une seule fois par session, et on ne redessine que si on a trouvé quelque chose (sinon boucle sans fin)
  const todo=[...miss].filter(c=>c&&addrOf(c)&&!WGEO.has(fold(addrOf(c)))).slice(0,12);
  if(todo.length){todo.forEach(c=>WGEO.add(fold(addrOf(c))));setTimeout(async()=>{let got=false;for(const c of todo){if(await geocode(addrOf(c)).catch(()=>null))got=true}if(got&&V==='semaine'&&$('ov').hidden)render()},50)}
  return `<div class="b6 b6wk">${b6head(`Programme · semaine du ${fd(D[0])} · glissez une intervention dans une case pour la placer`,`Semaine du ${parse(D[0]).getDate()} ${new Intl.DateTimeFormat('fr-FR',{month:'long'}).format(parse(D[0]))}`,`<button type="button" class="b6btn ic" data-wk="-7" aria-label="Semaine précédente">${ic('back')}</button><button type="button" class="b6chip${!WKDAY||wkStart0(parse(WKDAY)).getTime()===wkStart0(today()).getTime()?' on':''}" data-wk="0">Cette semaine</button><button type="button" class="b6btn ic" data-wk="7" aria-label="Semaine suivante">${ic('chev')}</button><button type="button" class="b6btn pri" data-wsug="1">${ic('zap')}Proposer un planning</button>`)}
  <div class="wsplit"><aside class="wrdv b6card b6pad"><h3 class="b6h">À planifier <span class="b6pill b6-warn">${RDV.length}</span></h3><p class="b6mut" style="margin:0">Demandes sans jour fixé : glissez-les sur un technicien et un jour.</p>
   ${RDV.map(r=>{const c=client(r.client_id)||{};return `<button type="button" class="wr" draggable="true" data-wrdv="${r.id}" data-rdvp="${r.id}"><b>${esc(c.rs||'?')}</b><small>${esc([c.ville,r.defaut].filter(Boolean).join(' · '))}</small></button>`}).join('')||'<p class="b6mut" style="margin:0">Aucun RDV en attente.</p>'}
   <button type="button" class="b6btn" data-rdvn="1" style="width:100%">${ic('plus')}Nouveau RDV</button></aside>
   <div class="scroll b6card b6wkg"><div class="wgrid" style="grid-template-columns:150px repeat(6,minmax(130px,1fr))"><div class="wh wht">Technicien</div>${head}${body}</div></div></div>
   <p class="b6mut" style="margin:0">En rouge : deux interventions à moins d'une heure d'écart pour le même technicien. Le temps de route est estimé à vol d'oiseau. Une intervention avec un rapport commencé ne se déplace pas.</p></div>`;
}
let WDRAG=null;
const WGEO=new Set();
document.addEventListener('dragstart',e=>{const el=e.target.closest&&e.target.closest('[data-wjob],[data-wrdv]');if(!el||V!=='semaine')return;WDRAG={job:el.dataset.wjob,rdv:el.dataset.wrdv};el.classList.add('lift');try{e.dataTransfer.setData('text/plain','x');e.dataTransfer.effectAllowed='move'}catch(x){}});
document.addEventListener('dragend',e=>{document.querySelectorAll('.lift,.wdon').forEach(x=>x.classList.remove('lift','wdon'))});
document.addEventListener('dragover',e=>{if(!WDRAG)return;const c=e.target.closest&&e.target.closest('[data-wdrop]');document.querySelectorAll('.wdon').forEach(x=>x!==c&&x.classList.remove('wdon'));if(c){e.preventDefault();c.classList.add('wdon')}});
document.addEventListener('drop',async e=>{const c=WDRAG&&e.target.closest&&e.target.closest('[data-wdrop]');const D=WDRAG;WDRAG=null;if(!c)return;e.preventDefault();c.classList.remove('wdon');
  const [tid,s]=c.dataset.wdrop.split('|');
  if(D.rdv){const r=RDV.find(x=>x.id===D.rdv);if(!r)return;jobForm({...r,planif:false,date:s,time:r.time||'08:00'});const k=tid&&$('sheet').querySelector(`[data-jtech="${tid}"]`);if(k)k.checked=true;const h=$('sheet').querySelector('h2');if(h)h.textContent='Planifier le RDV';return}
  const j=JB.find(x=>x.id===D.job);if(!j)return;if((j.tech_id||'')===tid&&j.date===s)return;
  if(bonOfJ(j))return toast('Un rapport est déjà commencé : cette intervention ne se déplace plus.');
  if(grpOf(j).length>1)return toast('Intervention en équipe : ouvrez-la (Modifier) pour la déplacer.');
  const old={date:j.date,tech_id:j.tech_id};Object.assign(j,{date:s,tech_id:tid||null});render();
  undoToast(`Déplacée : ${tname(tid)||'sans technicien'}, ${longF.format(parse(s))}`,async()=>{const u=await must(sb.from('jobs').update({date:s,tech_id:tid||null}).eq('id',j.id).select().single());Object.assign(j,u);if(tid&&notifNow(s))notifTech([j.id])},()=>{Object.assign(j,old);render()});
});
function wkSuggest(){
  const ref=WKDAY||iso(today());const w0=wkStart0(parse(ref));const D=[];for(let i=0;i<6;i++){const s=iso(addD(w0,i));if(s>=iso(today()))D.push(s)}
  if(!RDV.length)return toast('Aucun RDV à planifier.');if(!D.length)return toast('Cette semaine est passée : choisissez la semaine suivante.');
  const T=techs();const load={};T.forEach(t=>D.forEach(s=>load[t.id+'|'+s]=JB.filter(j=>j.tech_id===t.id&&onDay(j,s)).length));
  const out=RDV.map(r=>{const c=client(r.client_id)||{};let best=null;
    T.forEach(t=>D.forEach(s=>{const n=load[t.id+'|'+s];if(n>=5)return;const near=JB.some(j=>j.tech_id===t.id&&onDay(j,s)&&c.ville&&fold((jcli(j)||{}).ville)===fold(c.ville));const sc=(near?-10:0)+n*2+D.indexOf(s)*.5;if(!best||sc<best.sc)best={t,s,sc,near}}));
    if(best)load[best.t.id+'|'+best.s]++;return {r,c,best}});
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>Proposition de planning</h2><p class="note" style="margin-top:0">Chaque RDV va chez le technicien le moins chargé, de préférence un jour où il est déjà dans la même ville. Vous validez un par un.</p>
  <div class="wsug">${out.map(({r,c,best})=>`<div class="ckit"><span class="ckt"><b>${esc(c.rs||'?')}${c.ville?' · '+esc(c.ville):''}</b><small>${best?`${esc(best.t.name)} · ${esc(longF.format(parse(best.s)))}${best.near?' · déjà dans cette ville ce jour-là':''}`:'Aucune place cette semaine'}</small></span>${best?`<button type="button" class="btn-k" data-wplace="${r.id}|${best.t.id}|${best.s}">Placer</button>`:''}</div>`).join('')}</div>`);
}

// --- Préfacturation : contrôle, lot, export comptable, achats BE ---
function pfCtrl(list){
  const ok=list.filter(bonOk),ko=list.filter(b=>!bonOk(b));
  return `<div class="pfctrl"><div class="kpis"><div class="kpi"><b data-kv="pfok">${ok.filter(pfTodo).length}</b><span>Prêts à facturer</span></div><div class="kpi"><b data-kv="pfko" class="${ko.length?'warn':''}">${ko.filter(pfTodo).length}</b><span>À corriger</span></div><div class="kpi"><b>${list.length}</b><span>Dans ce dossier</span></div></div>
  <div class="row" style="margin:8px 0"><div class="seg" role="group" aria-label="Filtrer">${[['','Tous'],['ok','Prêts'],['ko','À corriger']].map(([k,l])=>`<button type="button" data-pfc="${k}" aria-pressed="${PFC===k}">${l}</button>`).join('')}</div>
   ${PFSEL.size?`<span class="note">${PFSEL.size} coché${PFSEL.size>1?'s':''}</span><button type="button" class="btn-k" data-pflot="1">Marquer les préfactures prêtes</button><button type="button" data-pfclr="1">Décocher</button>`:'<span class="note">Cochez les rapports « Prêts » pour les valider en une fois.</span>'}
   <button type="button" data-pfexp="1" style="margin-left:auto">${ic('down')} Export comptable du mois</button></div></div>`;
}
function pfExport(){const m=iso(today()).slice(0,7),pm=iso(addD(parse(m+'-01'),-1)).slice(0,7);
  open(`<button class="x" type="button" data-act="close">Fermer</button><h2>Export comptable</h2><p class="note" style="margin-top:0">Un fichier par type, à ouvrir dans Excel ou à envoyer au comptable.</p>
  ${[m,pm].map(x=>`<h3>${cap(monF.format(parse(x+'-01')))}</h3><div class="row"><button type="button" data-pfx="bons|${x}">Rapports préfacturés</button><button type="button" data-pfx="tk|${x}">Tickets de dépenses</button><button type="button" data-pfx="bl|${x}">BL scannés</button></div>`).join('')}`)}
const csvQ=v=>{const s=String(v??'');return /[;"\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s};
function pfExportDo(k,m){
  if(k==='bons'){const L=BN.filter(b=>PFK.includes(b.kind)&&(b.date||'').startsWith(m)&&PF[b.id]&&!PF[b.id]._new&&PF[b.id].status!=='brouillon');if(!L.length)return toast('Aucune préfacture prête ce mois-ci.');return dl(`prefactures-${m}.csv`,pfCsv(L),'text/csv')}
  if(k==='tk'){const L=PFT.filter(t=>(t.date||'').startsWith(m));if(!L.length)return toast('Aucun ticket ce mois-ci.');
    return dl(`tickets-${m}.csv`,'\ufeff'+[['Date','Technicien','Type','BE / chantier','Station / magasin','Montant TTC','Litres','Véhicule'].join(';'),...L.map(t=>[fd(t.date),tname(t.tech_id),t.category||'Carburant',t.be||'',t.station||'',num(t.montant).toFixed(2).replace('.',','),num(t.litres)?num(t.litres).toFixed(2).replace('.',','):'',t.immat||''].map(csvQ).join(';'))].join('\n'),'text/csv')}
  const L=PFB.filter(l=>(l.date||'').startsWith(m));if(!L.length)return toast('Aucun BL ce mois-ci.');
  dl(`bl-${m}.csv`,'\ufeff'+[['Date','Technicien','Fournisseur','N° du BL','Remarque','Pages'].join(';'),...L.map(l=>[fd(l.date),tname(l.tech_id),l.fournisseur||'',l.numero||'',l.note||'',(l.pages||[]).length].map(csvQ).join(';'))].join('\n'),'text/csv');
}
function pfBE(){const L=PFT.filter(t=>t.category==='Achat BE');if(!L.length)return '';const by={};L.forEach(t=>{const k=String(t.be||'').trim()||'BE non précisé';(by[k]=by[k]||[]).push(t)});
  return `<section class="panel" style="margin-bottom:12px"><h3>Achats BE · regroupés par chantier</h3>${Object.entries(by).sort().map(([k,l])=>`<div class="ckline"><span><b>${esc(k)}</b> <small class="note">${l.length} ticket${l.length>1?'s':''} · ${esc([...new Set(l.map(t=>tname(t.tech_id)))].join(', '))}</small></span><b>${eur(l.reduce((s,t)=>s+num(t.montant),0))}</b></div>`).join('')}</section>`}

// --- Animations ---
function vib(ms=8){if(!RM()&&navigator.vibrate)try{navigator.vibrate(ms)}catch(e){}}
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button,.btnl');if(!b||b.disabled||RM())return;
  const r=b.getBoundingClientRect();const s=document.createElement('span');s.className='rip';const d=Math.max(r.width,r.height);s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
  if(getComputedStyle(b).position==='static')b.style.position='relative';b.style.overflow='hidden';b.appendChild(s);setTimeout(()=>s.remove(),600);
  if(!isB()&&(b.classList.contains('btn-k')||b.classList.contains('btn-y')||b.classList.contains('jmain')))vib(10)},{passive:true});
function fxSent(){return `<div class="sentfx" aria-hidden="true"><svg width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="26"/><path d="m21 33 8 8 15-17"/></svg></div>`}
function fxDay(){if(isB())return;const td=iso(today());const js=JB.filter(j=>onDay(j,td)&&j.tech_id===ME.id&&!(j.date_fin&&j.date_fin!==j.date));if(js.length<2)return;
  if(!js.every(j=>{const b=bonOfJ(j);return b&&b.status!=='brouillon'}))return;const k='lucky-boucle-'+td;try{if(localStorage.getItem(k))return;localStorage.setItem(k,'1')}catch(e){}
  const el=document.createElement('div');el.className='dayfx';el.setAttribute('role','status');
  const cols=['#aac800','#2563eb','#d97706','#059669','#7c3aed'];
  el.innerHTML=(RM()?'':Array.from({length:18},(_,i)=>`<i style="left:${(i*5.5+3)%100}%;background:${cols[i%5]};animation-delay:${(i%6)*.08}s"></i>`).join(''))+`<div class="dayc"><svg width="110" height="110" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="48" fill="none" stroke="#e4e4de" stroke-width="10"/><circle class="dayp" cx="60" cy="60" r="48" fill="none" stroke="#1a6a3b" stroke-width="10" stroke-linecap="round"/><text x="60" y="68" text-anchor="middle" font-size="26" font-weight="700" fill="currentColor">${js.length}/${js.length}</text></svg><b>Journée bouclée</b><span>Bonne soirée ${esc(ME.name)}</span><button type="button">OK</button></div>`;
  document.body.appendChild(el);vib([20,40,20]);const off=()=>el.remove();el.querySelector('button').onclick=off;setTimeout(off,6000)}
function fxScan(img){if(!img||RM())return;const w=img.parentElement;if(!w)return;if(getComputedStyle(w).position==='static')w.style.position='relative';const s=document.createElement('i');s.className='scanfx';w.appendChild(s);setTimeout(()=>s.remove(),1500)}
function fxSwipe(a,onDone){ // glisser pour confirmer : le lien garde son adresse, il part en fin de glissement
  const lab=a.dataset.swl||'Glisser pour prévenir le client';const w=document.createElement('div');w.className='swipe';
  w.innerHTML=`<span class="swf"></span><span class="swt">${esc(lab)}</span><button type="button" class="swk" aria-label="${esc(lab)}">${ic('msg')}</button>`;
  a.style.display='none';a.after(w);const k=w.querySelector('.swk'),f=w.querySelector('.swf');let x0=null,max=0,dx=0;
  const done=()=>{w.classList.add('ok');w.querySelector('.swt').textContent='Client prévenu';vib(15);setTimeout(()=>{onDone();location.href=a.href},350)};
  const set=v=>{dx=Math.max(0,Math.min(max,v));k.style.transform=`translateX(${dx}px)`;f.style.width=(dx+52)+'px'};
  k.onpointerdown=e=>{if(a.getAttribute('href')==='#'){toast("Choisissez d'abord le temps de route");return}x0=e.clientX-dx;max=w.clientWidth-k.offsetWidth-8;k.setPointerCapture(e.pointerId);w.classList.add('drag')};
  k.onpointermove=e=>{if(x0!=null)set(e.clientX-x0)};
  k.onpointerup=k.onpointercancel=()=>{if(x0==null)return;x0=null;w.classList.remove('drag');if(dx>max*.85){set(max);done()}else set(0)};
  k.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&a.getAttribute('href')!=='#'){e.preventDefault();max=w.clientWidth-k.offsetWidth-8;set(max);done()}};
}
function fxKV(){document.querySelectorAll('[data-kv]').forEach(el=>{const k=el.dataset.kv,v=el.textContent;if(KV[k]!==undefined&&KV[k]!==v&&!RM()){el.classList.remove('kvflip');void el.offsetWidth;el.classList.add('kvflip')}KV[k]=v})}

// --- Actions des nouveaux écrans ---
document.addEventListener('click',e=>{const t=e.target.closest('button,a,input,tr[data-pf]');if(!t)return;const d=t.dataset;
  if(!isB()&&t.matches('.job a[href^="sms:"]')&&!OFF){const jid=t.closest('[data-jid]')?.dataset.jid;if(jid)sb.rpc('jarrive',{p_job:jid,p_min:15}).then(()=>{})}
  if(t.closest('#sheet')&&(d.pf||d.go||d.tech)&&!d.pfx)close();
  if(d.ckk){e.stopImmediatePropagation();return ckSearch()}
  if(d.ckgo){e.stopImmediatePropagation();return ckDo(d.ckgo)}
  if(d.jpan&&!(V==='semaine'&&WDRAG)){e.stopImmediatePropagation();return jobPanel(d.jpan)}
  if(d.notes){e.stopImmediatePropagation();return notesOpen(d.notes)}
  if(d.ckdem){e.stopImmediatePropagation();day=iso(addD(today(),1));agMode='jour';return go('agenda')}
  if(d.cksel!==undefined&&t.tagName==='INPUT'){t.checked?CKSEL.add(d.cksel):CKSEL.delete(d.cksel);return render()}
  if(d.ckclr){CKSEL.clear();return render()}
  if(d.cktr||d.cktrall){e.stopImmediatePropagation();const ids=d.cktr?[d.cktr]:[...CKSEL];const L=ids.map(bon).filter(Boolean);CKSEL.clear();const was=L.map(b=>b.status);L.forEach(b=>b.status='traite');render();
    return undoToast(L.length>1?`${L.length} rapports marqués traités`:`Rapport N° ${nb(L[0].num)} marqué traité`,async()=>{for(const b of L){const {error}=await sb.from('bons').update({status:'traite'}).eq('id',b.id);if(error)throw error}},()=>{L.forEach((b,i)=>b.status=was[i]);render()})}
  if(d.ckmail){e.stopImmediatePropagation();const b=bon(d.ckmail);if(!b)return;close();return undoToast(`Le mail du rapport N° ${nb(b.num)} part dans 5 s`,async()=>{await mailBon(b);if(V==='accueil')render()})}
  if(d.nfait){e.stopImmediatePropagation();const n=NOTES.find(x=>x.id===d.nfait);if(!n)return;n.fait=true;render();return undoToast('Pièce notée commandée',async()=>{await must(sb.from('job_notes').update({fait:true}).eq('id',n.id))},()=>{n.fait=false;render()})}
  if(d.nret||d.jdup){e.stopImmediatePropagation();const n=d.nret&&NOTES.find(x=>x.id===d.nret);const j=JB.find(x=>x.id===(n?n.job_id:d.jdup))||RDV.find(x=>x.id===(n?n.job_id:d.jdup));if(!j)return;
    return jobForm({client_id:j.client_id,tech_id:j.tech_id||'',date:'',time:'',type:j.type||'Hors garantie',defaut:'Retour'+(n?' : '+n.text:j.defaut?' : '+j.defaut:''),planif:true})}
  if(d.wk!==undefined){e.stopImmediatePropagation();WKDAY=d.wk==='0'?iso(today()):iso(addD(parse(WKDAY||iso(today())),+d.wk));return render()}
  if(d.wsug){e.stopImmediatePropagation();return wkSuggest()}
  if(d.wplace){e.stopImmediatePropagation();const [rid0,tid,s]=d.wplace.split('|');const r=RDV.find(x=>x.id===rid0);if(!r)return;close();jobForm({...r,planif:false,date:s,time:r.time||'08:00'});const k=$('sheet').querySelector(`[data-jtech="${tid}"]`);if(k)k.checked=true;const h=$('sheet').querySelector('h2');if(h)h.textContent='Planifier le RDV';return}
  if(d.pfc!==undefined){e.stopImmediatePropagation();PFC=d.pfc;PFSEL.clear();return render()}
  if(d.pfsel!==undefined&&t.tagName==='INPUT'){e.stopPropagation();t.checked?PFSEL.add(d.pfsel):PFSEL.delete(d.pfsel);return render()}
  if(d.pfclr){PFSEL.clear();return render()}
  if(d.pflot){e.stopImmediatePropagation();const L=[...PFSEL].map(bon).filter(b=>b&&bonOk(b));PFSEL.clear();if(!L.length)return toast('Aucun rapport prêt dans la sélection.');L.forEach(b=>pfSave(b,'prete'));render();return toast(`${L.length} préfacture${L.length>1?'s':''} marquée${L.length>1?'s':''} prête${L.length>1?'s':''}`)}
  if(d.pfexp){e.stopImmediatePropagation();return pfExport()}
  if(d.pfx){e.stopImmediatePropagation();const [k,m]=d.pfx.split('|');return pfExportDo(k,m)}
},true);

/* ========= Écrans technicien épurés (design seulement : mêmes boutons, mêmes actions) ========= */
let TBF='tous',TCF='tous';
const tInit=n=>{const w=String(n||'?').replace(/[^\p{L}\p{N} ]/gu,' ').trim().split(/\s+/);return ((w[0]||'?')[0]+((w[1]||w[0]||'')[w[1]?0:1]||'')).toUpperCase()};
const TAV=['av-g','av-b','av-o','av-v','av-c'];
const tAv=s=>{let h=0;for(const ch of String(s||''))h=(h*31+ch.charCodeAt(0))>>>0;return TAV[h%TAV.length]};
function tJobState(j){const st=jobStatus(j);if(st==='prevue')return j.sms_at?['route','En route',25]:['prevue','Prévue',0];if(st==='brouillon')return ['cours','En cours',55];return [st,st==='traite'?'Traité':'Envoyé',100]}
function tJobCard(j){
  const c=jcli(j)||{rs:'Client supprimé',ville:''};const st=jobStatus(j);const [sk,sl,pc]=tJobState(j);
  const adr=[c.adresse,c.ville].filter(Boolean).join(' · ');const n=BN.filter(b=>b.client_id===j.client_id&&b.job_id!==j.id).length;
  const mates=(j.equipe||[]).filter(id=>id!==j.tech_id);const nn=notesOf(j.id).length;
  const A=(cls,attrs,icn,lab)=>`<${attrs.startsWith('href')?'a':'button type="button"'} class="tja ${cls}" ${attrs}><span class="tjr">${ic(icn)}</span><span class="tjl">${lab}</span></${attrs.startsWith('href')?'a':'button'}>`;
  const has=j.client_id&&client(j.client_id);
  const acts=has?[c.tel?A('ta-tel',`href="tel:${esc(c.tel.split('/')[0].replace(/\s/g,''))}"`,'phone','Appeler'):'',
    c.tel?A('ta-sms',`href="${esc(smsHref(c.tel,`Bonjour, ici ${ME?ME.name:'le technicien'} de Lucky Installations. Je serai chez vous dans environ 15 minutes pour l'intervention prévue.`))}"`,'msg','SMS'):'',
    c.adresse||c.ville?A('ta-waze',`data-route="${j.id}"`,'nav','Waze'):'',
    A('ta-hist',`data-hist="${j.client_id}"`,'hist','Historique'),
    A('ta-fiche',`data-cli="${j.client_id}"`,'fiche','Fiche'),
    A('ta-bur jnb',`data-notes="${j.id}"`,'mail','Bureau'+(nn?` <b class="nbad">${nn}</b>`:''))].filter(Boolean).join(''):'';
  const main=st==='prevue'?`<button type="button" class="btn-k jmain" data-job="${j.id}">${ic('pen')} Faire le rapport</button><button type="button" class="lnk jscan" data-jobscan="${j.id}">ou scanner le papier rempli</button>`
    :st==='brouillon'?`<button type="button" class="btn-k jmain" data-job="${j.id}">${ic('pen')} Continuer le rapport</button>`
    :`<button type="button" class="jmain" data-job="${j.id}">${ic('file')} Ouvrir le rapport</button>`;
  return `<article class="job tj st-${st} tj-${sk}" data-jid="${j.id}"><div class="tjp" aria-hidden="true"><i style="width:${pc}%"></i></div><div class="tjb">
  <div class="tjh"><span class="tm">${esc(j.time||'--:--')}</span><span class="tpill tp-${sk}"><i></i>${sl}</span></div>
  <div class="tjc"><b class="cl">${esc(c.rs)}</b>${adr?`<span>${esc(adr)}</span>`:''}</div>
  <div class="tjm">${j.type?`<span class="tpill tp-type">${esc(j.type)}</span>`:''}${n?`<span class="mut">Déjà venu ${n} fois</span>`:''}</div>
  ${j.date_fin&&j.date_fin!==j.date?`<p class="jchan">Chantier du ${fd(j.date).slice(0,5)} au ${fd(j.date_fin).slice(0,5)}</p>`:''}
  ${j.defaut?`<p class="jdef">${esc(j.defaut)}</p>`:''}
  ${mates.length?`<p class="jteam tjt">${mates.slice(0,3).map(id=>`<span class="tav ${tAv(tname(id))}">${esc(tInit(tname(id)))}</span>`).join('')}<span>En équipe avec <b>${esc(mates.map(tname).join(', '))}</b> · un seul rapport</span></p>`:''}
  ${pjList(j)}
  ${acts?`<div class="tjacts">${acts}</div>`:''}
  ${main}</div></article>`;
}
function tStrip(days,pf,t){
  return days.map(d=>{const s=iso(d);const n=JB.filter(j=>onDay(j,s)&&pf(j)).length;
    return `<button type="button" data-day="${s}" aria-pressed="${s===day}" class="${s===iso(t)?'tod':''}" aria-label="${esc(cap(longF.format(d)))} · ${n} intervention${n>1?'s':''}"><small>${wdF.format(d)}</small><b>${d.getDate()}</b><span class="tdots">${'<i></i>'.repeat(Math.min(n,4))}</span></button>`}).join('')}
function tQuick(){return `<div class="tquick"><button type="button" data-act="newbon">${ic('pen')} Nouveau rapport</button><button type="button" data-act="newscan">${ic('camera')} Scanner</button></div>`}
/* Rapports */
function tBons(list){
  const m0=iso(today()).slice(0,7);
  const F={tous:()=>true,cours:b=>b.status==='brouillon',env:b=>b.status==='envoye'||b.status==='traite',mois:b=>(b.date||'').slice(0,7)===m0};
  const l=list.filter(F[TBF]||F.tous);const nc=list.filter(F.cours).length;
  const card=b=>{const cur=b.status==='brouillon';const sk=cur?'cours':b.status;
    return `<article class="tbc${cur?' cur':''}" data-bon="${b.id}" role="button" tabindex="0"><div class="tbh"><span><b class="num">N° ${nb(b.num)}</b><span class="mut num"> · ${fd(b.date).slice(0,5)}</span></span><span class="tpill tp-${sk}">${cur?'<i></i>':ic('ok')}${cur?'En cours':b.status==='traite'?'Traité':'Envoyé'}</span></div>
     <div class="tbm"><span class="tbi tbi-${b.kind}" aria-hidden="true">${ic('file')}</span><b>${esc(b.cli.rs||'Client')}</b><span class="kd k-${b.kind}">${kname(b.kind)}</span></div>
     ${cerfaMiss(b)?'<span class="tpill tp-warn">CERFA à scanner</span>':''}
     ${cur?`<button type="button" class="btn-k tbgo" data-bon="${b.id}">${ic('pen')} Continuer</button>`:''}</article>`};
  const cur=l.filter(b=>b.status==='brouillon'),rest=l.filter(b=>b.status!=='brouillon');
  const chips=[['tous','Tous'],['cours','En cours'+(nc?' · '+nc:'')],['env','Envoyés'],['mois','Ce mois']].map(([k,v])=>`<button type="button" class="tchip" data-tbf="${k}" aria-pressed="${TBF===k}">${v}</button>`).join('');
  return `<div class="head thead"><div><p class="tsub">${BN.length} rapport${BN.length>1?'s':''}</p><h1>Rapports</h1></div><div class="row"><button type="button" class="tib" data-act="newscan" aria-label="Scanner un rapport papier">${ic('camera')}</button><button type="button" class="tib tplus" data-act="newbon" aria-label="Nouveau rapport sans rendez-vous">${ic('pen')}</button></div></div>
  <label class="tsearch">${ic('search')}<input type="search" id="q" placeholder="Client, N°…" value="${esc(q)}"></label>
  <div class="tchips" role="group" aria-label="Filtre">${chips}</div>
  ${cur.length?`<h3 class="tsec">À terminer</h3>${cur.map(card).join('')}`:''}
  ${rest.length?`<h3 class="tsec">${cur.length?'Déjà envoyés':'Rapports'}</h3>${rest.map(card).join('')}`:''}
  ${l.length?'':'<p class="free tfree">Aucun rapport ici.</p>'}`;
}
/* Clients */
const tBadCli=c=>/\d{5}|\b\d+\s*(rue|avenue|av\.?|place|bd|boulevard|chemin|route|impasse)\b/i.test(c.rs||'');
function tClients(){
  let list=q?cliFind(q,1e9):CL.filter(c=>!c.passage);const nCL=CL.filter(c=>!c.passage).length;
  const mine=new Set(BN.filter(b=>b.tech_id===ME.id).map(b=>b.client_id));
  const nbad=CL.filter(c=>!c.passage&&tBadCli(c)).length;
  if(TCF==='rec')list=list.filter(c=>mine.has(c.id));if(TCF==='bad')list=list.filter(tBadCli);
  list.sort((a,b)=>fold(a.rs||'').localeCompare(fold(b.rs||'')));
  const L=c=>{const x=fold(c.rs||'').trim()[0]||'#';return /[a-z]/.test(x)?x.toUpperCase():'#'};
  const groups=[];for(const c of list){const k=L(c);if(!groups.length||groups.at(-1)[0]!==k)groups.push([k,[]]);groups.at(-1)[1].push(c)}
  const chips=[['tous','Tous'],['rec','Mes clients'],...(nbad?[['bad','À corriger · '+nbad]]:[])].map(([k,v])=>`<button type="button" class="tchip" data-tcf="${k}" aria-pressed="${TCF===k}">${v}</button>`).join('');
  const row=c=>{const tel=(c.tel||'').replace(/[^\d+]/g,''),ad=c.adresse||c.ville;
   return `<div class="tcrw"><button type="button" class="tcr" data-cli="${c.id}"><span class="tav big ${tAv(c.rs)}">${esc(tInit(c.rs))}</span><span class="tcn"><b>${esc(c.rs||'Sans nom')}</b><span class="mut">${esc(c.ville||'Ville non renseignée')}${tBadCli(c)?' <span class="tpill tp-warn">à corriger</span>':''}</span></span>${tel||ad?'':ic('chev')}</button>${tel||ad?`<span class="tcra">${tel?`<a href="tel:${esc(tel)}" class="tca tcp" aria-label="Appeler ${esc(c.rs||'')}" title="Appeler">${ic('phone')}</a>`:''}${ad?`<a href="${esc(rtWaze(c))}" target="_blank" rel="noopener" class="tca tcw" aria-label="Waze vers ${esc(c.rs||'')}" title="Waze">${ic('nav')}</a>`:''}</span>`:''}</div>`};
  return `<div class="head thead"><div><p class="tsub">${nCL} client${nCL>1?'s':''}</p><h1>Clients</h1></div><button type="button" class="tib tplus" data-act="newclient" aria-label="Ajouter un client">${ic('plus')}</button></div>
  <label class="tsearch">${ic('search')}<input type="search" id="q" placeholder="Nom, ville, téléphone…" value="${esc(q)}"></label>
  <div class="tchips" role="group" aria-label="Filtre">${chips}</div>
  <div class="tcl"><div class="tcards">${groups.map(([k,cs])=>`<div class="tcg" id="tcg-${k}"><h3 class="tsec">${k}</h3><div class="tcbox">${cs.map(row).join('')}</div></div>`).join('')||'<p class="free tfree">Aucun client.</p>'}</div>
  ${groups.length>6?`<nav class="taz" aria-label="Aller à la lettre">${groups.map(([k])=>`<button type="button" data-taz="${k}">${k}</button>`).join('')}</nav>`:''}</div>`;
}
/* Heures : anneau et frise */
function tRing(min){const goal=35*60,r=46,C=2*Math.PI*r,p=Math.min(1,min/goal);
  return `<div class="tring"><svg viewBox="0 0 112 112" aria-hidden="true"><circle cx="56" cy="56" r="${r}" class="trb"/><circle cx="56" cy="56" r="${r}" class="trf" stroke-dasharray="${(C*p).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 56 56)"/></svg><div><b class="num">${fmtH(min)}</b><span>sur 35 h</span></div></div>`}
function tFrise(r){const m=v=>{const x=String(v||'').match(/^(\d{1,2}):(\d{2})/);return x?+x[1]*60+ +x[2]:null};const f=v=>Math.max(0,Math.min(100,(v-420)/720*100));
  const seg=(a,b)=>{a=m(a);b=m(b);return a!=null&&b!=null&&b>a?`<i style="left:${f(a).toFixed(1)}%;width:${(f(b)-f(a)).toFixed(1)}%"></i>`:''};
  return `<div class="tfr" aria-hidden="true">${seg(r.debut,r.pause_debut)}${seg(r.pause_fin,r.fin)}${r.debut&&!r.pause_debut&&r.fin?seg(r.debut,r.fin):''}</div>`}

/* ========= Rapport côté technicien : cartes, en-tête compact, vérification avant envoi (design seulement) ========= */
Object.assign(IC,{eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',sig:'<path d="M3 17c3-4 5-9 7-9s-1 8 1 8 3-4 4-4 1 3 3 3 3-2 3-2"/><path d="M3 21h18"/>',back:'<path d="m15 6-6 6 6 6"/>'});
const TSEC={CLIENT:['user','tsi-b','Client'],'MATÉRIEL':['tool','tsi-o','Matériel et travaux'],FACTURATION:['list','tsi-v',"Pièces et main d'œuvre"],PAPIER:['file','tsi-g','Bon papier'],FLUIDE:['drop','tsi-c','Fluide frigorigène'],PHOTOS:['image','tsi-g','Photos'],COPIE:['mail','tsi-b','Copies du mail'],'DÉPENSES':['receipt','tsi-o','Dépenses'],INTER:['clip','tsi-g','Intervention'],SIGN:['sig','tsi-v','Horaires et signatures'],LIV:['truck','tsi-o','Livraison'],PV:['ok','tsi-g','Mise en service'],CHK:['ok','tsi-l',"Avant d'envoyer"],PAY:['euro','tsi-l','Paiement']};
const tSH=k=>{const s=TSEC[k]||['file','tsi-g',k];return `<div class="tsh"><span class="tsi ${s[1]}">${ic(s[0])}</span><b>${s[2]}</b></div>`};
const tLab=x=>x.replace(/\s*:\s*$/,'').replace(/[A-ZÀ-Ý]{3,}/g,w=>w.toLowerCase()).replace(/^\S/,c=>c.toUpperCase());
function tBon(b,H,lk){
  // seulement le bas du rapport (fluide, photos, copies, dépenses) : la feuille reste comme le papier
  const h=H.replace(/<div class="side">([^<]+)<\/div>/g,(m,x)=>tSH(x))
    .replace('📷<br>Prendre une photo',ic('camera')+'<span>Prendre une photo</span>').replace('🖼️<br>Depuis la galerie',ic('image')+'<span>Depuis la galerie</span>')
    .replace('+ Ajouter un ticket',ic('camera')+'<span>Photographier un ticket</span>');
  return `<div class="tbsec">${h}</div>`;
}
const tSub=b=>kname(b.kind)+' · '+((b.cli.rs||'').trim()||'client à choisir');
function tChecks(b){
  const R=[],k=b.kind,fact=k==='metro'||k==='lucky',scans=PH.some(p=>p.bon_id===b.id&&p.kind==='scan');
  const add=(ok,lab,sel,lvl='r')=>R.push({ok:!!ok,lab,sel,lvl});
  add(String(b.cli.rs||'').trim(),fact?'Raison sociale du client':'Nom du client','[data-b="cli.rs"]');
  if(!scans){
    if(k==='lrms')add(b.liv.produits.some(p=>String(p.nom||'').trim()),'Au moins un produit','.ptab.lr');
    if(k==='be')add(b.be.equip.some(p=>String(p.nom||'').trim()),'Au moins un équipement','#beq');
    if(pvBE(b))add(b.sigClientPv,'Signature du client sur le PV Métro','canvas[data-sig="sigClientPv"]');
    if(fact){add(b.mat.travaux,'Travaux effectués','[data-b="mat.travaux"]');add(b.arrivee,"Heure d'arrivée",'[data-b="arrivee"]','o');add(b.depart,'Heure de départ','[data-b="depart"]')}
    if(k!=='previsite')add(b.sigClient,'Signature du client','canvas[data-sig="sigClient"]');
    add(b.sigTech,'Votre signature','canvas[data-sig="sigTech"]',k==='previsite'?'r':'o');
  }
  if(!b.tech_id)add(false,'Technicien : à choisir par le bureau','');
  if(fact){const F=b.fluide||{};
    if(F.recharge){add(F.gaz&&!(F.gaz==='Autre'&&!String(F.autre||'').trim()),'Fluide rechargé','#cerfabox');
      if(F.gaz&&!FL_OK(flName(F)))add(num(F.kg),'Quantité de fluide en kg','[data-b="fluide.kg"]')}
    if(gasInfo(b))add(!cerfaMiss(b),'Fiche CERFA scannée','#cerfabox')}
  add(PH.some(p=>p.bon_id===b.id&&p.kind!=='scan'&&p.kind!=='cerfa'),'Photos (conseillé)','[data-addph]','o');
  return R;
}
function tDest(b){
  const pre=[...new Set([...mails(COPIES()[b.kind]),...(pvBE(b)?mails(COPIES().pv):[])])],off=b.ccOff||[],n=pre.filter(e=>!off.includes(e)).length+(b.ccPlus||[]).length;
  const c=client(b.client_id),ce=c&&mails(c.email)[0],cl=(b.kind==='metro'||b.kind==='lucky')&&ENVC()[b.kind]!==false&&ce&&!b.noClient&&!b.client_mailed_at;
  return 'Part au bureau'+(n?` + ${n} copie${n>1?'s':''}`:'')+(cl?' + au client':'');
}
function tChk(b){
  const R=tChecks(b),bad=R.filter(r=>!r.ok&&r.lvl==='r').length,warn=R.filter(r=>!r.ok&&r.lvl==='o').length,okn=R.filter(r=>r.ok).length;
  const html=`${tSH('CHK')}<p class="tsub">${bad?`${bad} chose${bad>1?'s':''} à compléter avant l'envoi`:warn?'Prêt à envoyer · '+warn+' conseil'+(warn>1?'s':''):'Tout est prêt'}</p>
  <div class="tckl">${R.map(r=>{const cl=r.ok?'c-ok':r.lvl==='o'?'c-wa':'c-ko';return r.ok||!r.sel?`<span class="tcli ${cl}"><i></i><span>${esc(r.lab)}</span></span>`:`<button type="button" class="tcli ${cl}" data-tgo='${r.sel}'><i></i><span>${esc(r.lab)}</span>${ic('chev')}</button>`}).join('')}</div>
  <p class="tdest">${ic('mail')}<span>${esc(tDest(b))}</span></p>`;
  return {R,bad,warn,okn,html};
}
const tSteps=c=>{const s=Math.round(c.okn/Math.max(1,c.R.length)*6);return Array.from({length:6},(_,i)=>`<i class="${i<s?'on':''}"></i>`).join('')};
const tStn=c=>`${c.okn} sur ${c.R.length} vérifié${c.okn>1?'s':''}`;
function tProg(){
  if(V!=='bon'||isB())return;const b=bon(cur);if(!b)return;const c=tChk(b);
  const st=$('tsteps');if(st)st.innerHTML=tSteps(c);
  const n=$('tstn');if(n)n.textContent=tStn(c);
  const sb2=$('tbsub');if(sb2)sb2.textContent=tSub(b);
  const k=$('tchk');if(k)k.innerHTML=c.html;
  const sd=$('tsend');if(sd)sd.classList.toggle('ready',!c.bad);
}

/* ========= Bureau : nouveau design (équipe, heures, programme, rapports, clients) ========= */
Object.assign(IC,{eye:IC.eye||'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',sig:IC.sig||'<path d="M3 17c3-4 5-9 7-9s-1 8 1 8 3-4 4-4 1 3 3 3 3-2 3-2"/><path d="M3 21h18"/>',back:IC.back||'<path d="m15 6-6 6 6 6"/>',dup:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16V5a1 1 0 0 1 1-1h11"/>',dl:'<path d="M12 3v12m-5-5 5 5 5-5M5 21h14"/>'});
const B6COL=['#d4622a','#2f6fd6','#0f8f74','#9a6a00','#7a5bc7','#c2417a','#3d8f2f'];
const b6c=id=>{const i=techs().findIndex(t=>t.id===id);return B6COL[(i<0?0:i)%B6COL.length]};
const b6av=(id,s='')=>{const n=tname(id)||'?';return `<span class="b6av${s?' '+s:''}" style="background:${b6c(id)}">${esc(n[0]||'?')}</span>`};
const b6pin=(n)=>'';
const b6h=(t,sub='')=>`<h3 class="b6h">${t}${sub?` <small>${sub}</small>`:''}</h3>`;
const b6head=(over,title,right='')=>`<div class="b6head"><div><span class="b6over">${over}</span><h1>${title}</h1></div><div class="b6hr">${right}</div></div>`;
const b6photos=b=>PH.filter(p=>p.bon_id===b.id&&p.kind!=='scan'&&p.kind!=='cerfa').length;
const b6cli=b=>(b.cli.rs||'').trim()?`<b>${esc(b.cli.rs)}</b>`:`<span class="b6pill b6-warn">${ic('alert')}Client manquant</span>`;
const b6cont=b=>`<span class="b6ct"><span title="Photos">${ic('image')}${b6photos(b)}</span><span class="${b.sigClient?'b6ok':'b6no'}" title="${b.sigClient?'Signé par le client':'Pas encore signé'}">${ic('sig')}${b.sigClient?'signé':'à signer'}</span>${cerfaMiss(b)?'<span class="b6pill b6-red">CERFA</span>':''}</span>`;
const b6when=b=>{if(!b.sent_at)return fd(b.date);const d=new Date(b.sent_at),s=iso(d),t=iso(today());return (s===t?'aujourd’hui ':s===iso(addD(today(),-1))?'hier ':fd(s)+' ')+tsF.format(d)};
let B6SEL=new Set(),B6R={st:'todo',k:''},B6PV=null,B6C={f:'tous',sel:null};
const b6wide=()=>innerWidth>=1100;

/* ---- 1. Équipe aujourd'hui ---- */
function b6Equipe(){
  const t=today();const days=[];const e0=parse(eqDay)<addD(t,-6)?addD(parse(eqDay),6):t;for(let i=-13;i<=0;i++)days.push(addD(e0,i));
  const cnt=s=>sentBons().filter(b=>sentDay(b)===s).length+TK.filter(x=>x.date===s).length;
  const mx=Math.max(1,...days.map(d=>cnt(iso(d))));
  const strip=days.map(d=>{const s=iso(d),n=cnt(s);return `<button type="button" data-eqday="${s}" aria-pressed="${s===eqDay}" class="${s===iso(t)?'tod':''}"><small>${wdF.format(d)}</small><b>${d.getDate()}</b><span class="b6bar"><i style="height:${n?Math.max(10,n/mx*100):6}%" class="${n?'':'z'}"></i></span><small>${n||'—'}</small></button>`}).join('');
  const T=techs(),isT=eqDay===iso(t);
  const dayBons=sentBons().filter(b=>sentDay(b)===eqDay),dayTk=TK.filter(x=>x.date===eqDay);
  const cards=T.map(p=>{
    const bs=dayBons.filter(b=>b.tech_id===p.id),tk=dayTk.filter(x=>x.tech_id===p.id);
    const js=JB.filter(j=>j.tech_id===p.id&&onDay(j,eqDay)).sort((a,b)=>(a.time||'').localeCompare(b.time||''));
    const stv=js.map(j=>[j,tJobState(j)[0]]);const done=stv.filter(x=>x[1]==='envoye'||x[1]==='traite').length;
    const cur=stv.find(x=>x[1]==='cours'),rt=stv.find(x=>x[1]==='route'),nx=stv.find(x=>x[1]==='prevue');
    const cn=j=>esc(client(j.client_id)?.rs||'client ?');
    const [pl,pc,wh]=!js.length?['Pas d’intervention','b6-gray','—']:cur?['Sur place','b6-cours',cn(cur[0])]:rt&&isT?['En route','b6-env','vers '+cn(rt[0])]:done===js.length?['Terminé','b6-ok',js.length+' sur '+js.length+' faites']:[isT?'Prévu':'Prévu','b6-gray',nx?(nx[0].time?nx[0].time.slice(0,5)+' · ':'')+cn(nx[0]):'—'];
    const hr=HR[hKey(p.id,eqDay,'')],hm_=hTot(hr);
    const mon=tkSum(TK.filter(x=>x.tech_id===p.id)),bud=p.budget!=null?num(p.budget):null,pct=bud?mon/bud*100:0;
    const seg=js.length?js.map((j,i)=>`<i class="${i<done?'on':''}"></i>`).join(''):'<i></i>';
    return `<button type="button" class="b6tc${js.length?'':' off'}" data-tech="${p.id}"><span class="b6r">${b6av(p.id)}<b>${esc(p.name)}</b></span>
     <span><span class="b6pill ${pc}">${pl}</span><small class="b6wh">${wh}</small></span>
     <span class="b6seg5">${seg}</span><small class="b6mut">${js.length?`${done} sur ${js.length} intervention${js.length>1?'s':''}`:'Aucune intervention prévue'}</small>
     <span class="b6ln"><span>Rapports</span><b>${bs.length}</b></span><span class="b6ln"><span>Dépenses</span><b>${tk.length?eur(tkSum(tk)):'—'}</b></span><span class="b6ln"><span>Heures</span><b class="${hm_?'b6ok':js.length&&eqDay<=iso(t)?'b6wa':''}">${hm_?fmtH(hm_):js.length?'à saisir':'—'}</b></span>
     <span class="b6ln"><span>Mois</span><b>${eur(mon)}${bud?' / '+eur(bud):''}</b></span>${bud?`<span class="bm"><i style="width:${Math.min(100,pct).toFixed(1)}%" class="${pct>100?'over':pct>80?'warn':''}"></i></span>`:''}</button>`}).join('');
  const todo=BN.filter(b=>b.status==='envoye').sort((a,b)=>(b.sent_at||'').localeCompare(a.sent_at||''));
  const nH=T.filter(p=>JB.some(j=>j.tech_id===p.id&&onDay(j,eqDay))&&!hTot(HR[hKey(p.id,eqDay,'')])).length;
  B6SEL=new Set([...B6SEL].filter(id=>todo.some(b=>b.id===id)));
  const A=facAlerts();const L=[];if(A.late.length)L.push(`${A.late.length} facture${A.late.length>1?'s':''} en retard de paiement`);if(A.old.length)L.push(`${A.old.length} dossier${A.old.length>1?'s':''} Métro pas clôturé${A.old.length>1?'s':''} depuis plus de 15 jours`);
  return `<div class="b6">${b6head(cap(dayLongF.format(parse(eqDay))),'Équipe',`<span class="b6sub">${dayBons.length} rapport${dayBons.length>1?'s':''} et ${dayTk.length} ticket${dayTk.length>1?'s':''} reçus</span>`)}
  ${L.length?`<button type="button" class="falert fbtn" data-go="facs">${L.join(' · ')} <span>Voir →</span></button>`:''}
  ${eqMode==='mois'?calMonth(eqDay,(s,out)=>{const nb=sentBons().filter(b=>sentDay(b)===s).length,nt=TK.filter(x=>x.date===s).length,nj=JB.filter(j=>onDay(j,s)).length;
    return `<button type="button" class="cd${out?' out':''}${s===iso(t)?' tod':''}${s===eqDay?' sel':''}" data-caleq="${s}" ${s<HMIN()||s>iso(t)?'disabled':''}><b>${parse(s).getDate()}</b>${nb?`<span class="cn">${nb} rapport${nb>1?'s':''}</span>`:''}${nj?`<span class="ct opt"><i>${nj} prévue${nj>1?'s':''}</i></span>`:''}${nt&&!out?`<span class="ct opt"><i>${nt} ticket${nt>1?'s':''}</i></span>`:''}</button>`},'eq')+'<p class="note">Touchez un jour pour voir le détail de l\'équipe ce jour-là.</p>'
  :`<section class="b6card b6pad"><div class="b6row b6sb">${b6h('Les derniers jours','rapports et tickets reçus par jour')}${shiftBtns('eq',iso(addD(parse(eqDay),-7))>=HMIN(),eqDay<iso(t),eqDay!==iso(t))}</div><div class="b6days" role="group" aria-label="Jour">${strip}</div></section>
  ${b6h('Qui fait quoi'+(isT?' maintenant':' ce jour-là'))}<div class="b6tcs">${cards||'<p class="note">Aucun technicien.</p>'}</div>`}
  <section class="b6card"><div class="b6pad b6row b6sb">${b6h('À traiter',`<span class="b6pill b6-env">${todo.length}</span>`)}<span class="b6row b6wrap"><span class="b6chip on">Rapports <small>${todo.length}</small></span><button type="button" class="b6chip" data-go="frais">Tickets <small>${dayTk.length}</small></button><button type="button" class="b6chip" data-go="bl">BL</button><button type="button" class="b6chip" data-go="heures">Heures manquantes <small>${nH}</small></button></span></div>
  ${todo.length?`<div class="b6scroll"><table class="b6tbl"><thead><tr><th></th><th>N°</th><th>Client</th><th>Technicien</th><th>Type</th><th>Contenu</th><th class="num">Total TTC</th><th></th></tr></thead><tbody>
  ${todo.slice(0,40).map(b=>`<tr class="${B6SEL.has(b.id)?'sel':''}" data-bon="${b.id}"><td><button type="button" class="b6cb${B6SEL.has(b.id)?' on':''}" data-b6ck="${b.id}" aria-label="Cocher" aria-pressed="${B6SEL.has(b.id)}"></button></td><td class="num"><b>${nb(b.num)}</b></td><td>${b6cli(b)}<small class="b6mut b6blk">${b6when(b)}</small></td><td><span class="b6r">${b6av(b.tech_id,'s')}${esc(tname(b.tech_id)||'—')}</span></td><td><span class="kd k-${b.kind}">${kname(b.kind)}</span></td><td>${b6cont(b)}</td><td class="num">${money(b)}</td><td class="b6act"><span><button type="button" class="b6btn ic" data-b6prev="${b.id}" aria-label="Aperçu">${ic('eye')}</button><button type="button" class="b6btn pri" data-bon="${b.id}">Traiter</button></span></td></tr>`).join('')}</tbody></table></div>`:'<p class="note b6pad">Rien à traiter pour l\'instant.</p>'}
  ${todo.length?`<div class="b6foot"><span class="b6mut">${B6SEL.size?B6SEL.size+' coché'+(B6SEL.size>1?'s':''):'Cochez des rapports pour les traiter en lot'}</span><span class="b6row"><button type="button" class="b6btn" data-go="bons">Tout voir (${todo.length})</button><button type="button" class="b6btn pri" data-act="b6traite" ${B6SEL.size?'':'disabled'}>${ic('ok')}Marquer traité${B6SEL.size>1?'s':''}</button></span></div>`:''}</section></div>`;
}

/* ---- 2. Heures (bureau) ---- */
function b6Heures(){
  const R=hRange(),t=hWho(),p=hPers(),T=techs(),td=iso(today());
  const days=Array.from({length:7},(_,i)=>iso(addD(R.w,i))),w1=iso(addD(R.w,7));
  const sum=(from,to,pp,tt=t)=>Object.values(HR).filter(r=>r.tech_id===tt&&(r.personne||'')===pp&&r.date>=from&&r.date<to).reduce((s,r)=>s+hTot(r),0);
  const wk=sum(days[0],w1,p),mo=sum(iso(R.m0),iso(R.m1),p);
  const me=(PROF.find(x=>x.id===t)||{}).name||'';const names=hNames(t);const who=HS.mode==='interim'?(p||'intérimaire'):me;
  const ppl=[];T.forEach(x=>{ppl.push([x.id,'',x.name]);[...new Set(Object.values(HR).filter(r=>r.tech_id===x.id&&r.personne&&r.date>=days[0]&&r.date<w1).map(r=>r.personne))].sort().forEach(n=>ppl.push([x.id,n,n]))});
  const wkAll=Object.values(HR).filter(r=>r.date>=days[0]&&r.date<w1).reduce((s,r)=>s+hTot(r),0);
  const miss={};T.forEach(x=>{days.slice(0,5).forEach(d=>{if(d<td&&!hTot(HR[hKey(x.id,d,'')]))miss[x.id]=(miss[x.id]||0)+1})});
  const nMiss=Object.values(miss).reduce((a,b)=>a+b,0);
  let best=null;Object.values(HR).filter(r=>r.date>=days[0]&&r.date<w1).forEach(r=>{const h=hTot(r);if(!best||h>best[0])best=[h,r]});
  const nInt=new Set(Object.values(HR).filter(r=>r.personne&&r.date>=days[0]&&r.date<w1).map(r=>r.tech_id+'|'+r.personne)).size;
  const cell=(m,d,iT)=>{if(!m){return iT&&d<td&&days.indexOf(d)<5?'<span class="b6hc miss">à saisir</span>':'<span class="b6hc nil">—</span>'}const a=Math.min(1,m/720);return `<span class="b6hc${m>600?' long':''}" style="--a:${(0.18+0.5*a).toFixed(2)}">${fmtH(m)}</span>`};
  const heat=`<div class="b6scroll"><table class="b6tbl b6heat"><thead><tr><th>Personne</th>${days.map(d=>`<th class="c">${wdF.format(parse(d))} ${parse(d).getDate()}</th>`).join('')}<th>Semaine</th><th>Mois</th></tr></thead><tbody>
   ${ppl.map(([tt,n,l])=>{const rs=Object.values(HR).filter(r=>r.tech_id===tt&&(r.personne||'')===n);const m=d=>hTot(rs.find(r=>r.date===d));
     const w=rs.filter(r=>r.date>=days[0]&&r.date<w1).reduce((s,r)=>s+hTot(r),0),mo2=rs.filter(r=>r.date>=iso(R.m0)&&r.date<iso(R.m1)).reduce((s,r)=>s+hTot(r),0);
     const sel=tt===t&&n===p;
     return `<tr class="click${sel?' sel':''}" data-hsel="${tt}|${esc(n)}"><td><span class="b6r">${b6av(tt,'s')}<span><b>${esc(l)}</b>${n?`<small class="b6mut b6blk">intérim, avec ${esc(tname(tt))}</small>`:''}</span></span></td>${days.map(d=>`<td class="c">${cell(m(d),d,!n)}</td>`).join('')}<td class="num"><b>${w?fmtH(w):'—'}</b><span class="b6wb"><i style="width:${Math.min(100,w/2700*100).toFixed(0)}%"></i></span></td><td class="num b6mut">${mo2?fmtH(mo2):'—'}</td></tr>`}).join('')}
   </tbody></table></div>`;
  const rel=Object.keys(miss).map(id=>{const pr=PROF.find(x=>x.id===id)||{};const txt=`Bonjour ${pr.name||''}, pense à remplir tes heures de la semaine dans l'appli Lucky. Merci !`;return pr.tel?`<a class="b6btn" href="${esc(smsHref(pr.tel,txt))}">${ic('send')}Relancer ${esc(pr.name)} (${miss[id]})</a>`:`<span class="b6btn dis">${esc(pr.name)} (${miss[id]}) : pas de n°</span>`}).join('');
  const opt=`<div class="b6segb" role="group" aria-label="Horaire de qui ?"><button type="button" data-hmode="moi" aria-pressed="${HS.mode==='moi'}">${esc(me)}</button><button type="button" data-hmode="interim" aria-pressed="${HS.mode==='interim'}">Son intérimaire</button></div>
   ${HS.mode==='interim'?`<label class="f hname">Nom et prénom de l'intérimaire<input id="hname" list="hnl" value="${esc(HS.p)}" placeholder="ex. : Martin Dupont" autocomplete="off" maxlength="80"><datalist id="hnl">${names.map(n=>`<option value="${esc(n)}">`).join('')}</datalist></label>
    ${names.length?`<div class="rchips">${names.map(n=>`<button type="button" data-hname="${esc(n)}" aria-pressed="${n===p}">${esc(n)}</button>`).join('')}</div>`:''}`:''}`;
  const rows=days.map(d=>{const r=HR[hKey(t,d,p)]||{};const dis=HS.mode==='interim'&&!p;const m=hTot(r);
    return `<div class="b6hd${d===td?' tod':''}"><div class="b6row b6sb"><b>${cap(wdF.format(parse(d)))} ${parse(d).getDate()}</b><span class="b6mut num" data-htd="${d}">${fmtH(m)}</span></div>${m||r.debut?tFrise(r):(d<=td&&days.indexOf(d)<5?'<div class="b6miss">pas saisi</div>':'<div class="b6miss nil">—</div>')}
     <div class="b6hin">${HI(d,'debut',r,dis,'arrivée')}${HI(d,'pause_debut',r,dis,'pause')}${HI(d,'pause_fin',r,dis,'reprise')}${HI(d,'fin',r,dis,'départ')}</div></div>`}).join('');
  return `<div class="b6">${b6head('Semaine du '+shF.format(R.w)+' au '+shF.format(addD(R.w,6)),'Heures',`<span class="b6row"><button type="button" class="b6btn ic" data-hnav="-7" aria-label="Semaine précédente">${ic('back')}</button>${days.includes(td)?'':'<button type="button" class="b6btn" data-hnav="0">Cette semaine</button>'}<button type="button" class="b6btn ic" data-hnav="7" aria-label="Semaine suivante">${ic('chev')}</button></span><button type="button" class="b6btn" data-act="hcsv">${ic('dl')}Export du mois (CSV)</button>`)}
  ${HL==='sql'?'<p class="mailko">Le bureau doit d\'abord lancer le fichier SQL « heures » dans Supabase.</p>':HL?`<p class="mailko">${esc(HL)}</p>`:''}
  <div class="b6grid"><div class="b6col">
   <div class="b6kpis"><div class="b6card b6kpi"><b>${fmtH(wkAll)}</b><span>Total équipe cette semaine</span></div><div class="b6card b6kpi"><b class="${nMiss?'b6wa':''}">${nMiss} jour${nMiss>1?'s':''}</b><span>Pas encore saisis</span></div><div class="b6card b6kpi"><b>${best?fmtH(best[0]):'—'}</b><span>${best?'Plus longue journée · '+esc(best[1].personne||tname(best[1].tech_id))+' '+wdF.format(parse(best[1].date)):'Plus longue journée'}</span></div><div class="b6card b6kpi"><b>${nInt}</b><span>Intérimaire${nInt>1?'s':''} cette semaine</span></div></div>
   <section class="b6card"><div class="b6pad">${b6h('La semaine en un coup d’œil','plus la case est foncée, plus la journée est longue · orange = plus de 10 h · touchez une ligne pour le détail')}</div>${heat}
   ${nMiss?`<div class="b6foot"><span class="b6mut">${nMiss} jour${nMiss>1?'s':''} à saisir : ${Object.keys(miss).map(id=>esc(tname(id))+' ('+miss[id]+')').join(', ')}</span><span class="b6row b6wrap">${rel}</span></div>`:''}</section>
  </div><div class="b6col">
   <section class="b6card b6pad b6hdet"><div class="b6row b6sb">${b6h(b6av(t,'s')+' '+esc(who))}<span class="sv" id="sv"></span></div>${opt}
    ${HS.mode==='interim'&&!p?'<p class="note">Écrivez d\'abord le nom de l\'intérimaire.</p>':''}
    <div class="b6fax"><span>7h</span><span>10h</span><span>13h</span><span>16h</span><span>19h</span></div>
    <div class="b6hds">${rows}</div>
    <p class="note" style="margin:0">Cases : arrivée, pause, reprise, départ. Tapez par exemple 8h30.</p>
    <div class="b6tot"><span>Semaine <b data-hwk>${fmtH(wk)}</b></span><span>${esc(cap(monF.format(R.m0)))} <b data-hmo>${fmtH(mo)}</b></span></div></section>
  </div></div></div>`;
}

/* ---- 4. Rapports (bureau) ---- */
function b6Bons(){
  const ST={todo:['À traiter',b=>b.status==='envoye'],cours:['En cours',b=>b.status==='brouillon'],traite:['Traités',b=>b.status==='traite'],tous:['Tous',()=>true],nocli:['Client manquant',b=>!(b.cli.rs||'').trim()]};
  let base=[...BN];if(ftech)base=base.filter(b=>b.tech_id===ftech);
  if(q)base=base.filter(b=>fold((nb(b.num)+' '+b.cli.rs+' '+tname(b.tech_id)+' '+b.mat.design+' '+(b.metro&&b.metro.num||'')+' '+(b.cli.entrepot||'')).replace(/\s+/g,' ')).includes(fold(q).replace(/\s+/g,' ')));
  if(B6R.k)base=base.filter(b=>b.kind===B6R.k);
  const list=base.filter(ST[B6R.st][1]);
  const waiting=BN.filter(b=>b.status==='envoye').length;
  B6SEL=new Set([...B6SEL].filter(id=>list.some(b=>b.id===id)));
  if(!B6PV||!list.some(b=>b.id===B6PV))B6PV=list[0]?.id||null;
  const pv=B6PV&&bon(B6PV);
  const tabs=Object.entries(ST).map(([k,[l,f]])=>`<button type="button" class="b6chip${B6R.st===k?' on':''}${k==='nocli'?' warn':''}" data-b6st="${k}">${k==='nocli'?ic('alert'):''}${l} <small>${base.filter(f).length}</small></button>`).join('');
  const kinds=[['','Tous types'],...KINDS];
  const row=b=>`<tr class="${B6SEL.has(b.id)?'sel ':''}${pv&&pv.id===b.id?'cur':''}" data-b6pv="${b.id}"><td><button type="button" class="b6cb${B6SEL.has(b.id)?' on':''}" data-b6ck="${b.id}" aria-label="Cocher" aria-pressed="${B6SEL.has(b.id)}"></button></td><td class="num"><b>${nb(b.num)}</b><small class="b6mut b6blk">${fd(b.date)}</small></td><td>${b6cli(b)}</td><td><span class="b6r">${b6av(b.tech_id,'s')}${esc(tname(b.tech_id)||'—')}</span></td><td><span class="kd k-${b.kind}">${kname(b.kind)}</span></td><td>${b6cont(b)}</td><td><span class="tag ${b.status}">${STATUS[b.status]}</span></td><td class="num">${money(b)}</td></tr>`;
  const side=pv?(()=>{const pre=mails(COPIES()[pv.kind]),off=pv.ccOff||[],nc=pre.filter(e=>!off.includes(e)).length+(pv.ccPlus||[]).length;
    return `<section class="b6card b6pad b6pv"><div class="b6row b6sb">${b6h('N° '+nb(pv.num))}<span class="tag ${pv.status}">${STATUS[pv.status]}</span></div>
    <div class="b6row b6wrap"><span class="kd k-${pv.kind}">${kname(pv.kind)}</span><small class="b6mut">${esc(tname(pv.tech_id)||'—')} · ${fd(pv.date)}${pv.sent_at?' · reçu '+tsF.format(new Date(pv.sent_at)):''}</small></div>
    <button type="button" class="b6mini" data-act="b6preview" aria-label="Voir l'aperçu"><span class="b6row b6sb"><b class="${pv.kind==='metro'||pv.kind==='pv'?'b6metro':'b6lucky'}">${pv.kind==='metro'||pv.kind==='pv'?'METRO':'Lucky'}</b><small>${esc(KLONG[pv.kind]||'')}</small></span>${[90,70,82,60,88,50].map(w=>`<i style="width:${w}%"></i>`).join('')}<span class="b6mut">${ic('eye')}Voir l’aperçu</span></button>
    ${[['Client',(pv.cli.rs||'').trim()?esc(pv.cli.rs):'<span class="b6wa">manquant</span>'],['Appareil',esc(pv.mat.design||'—')],['Photos',b6photos(pv)],['Signature client',pv.sigClient?'oui':'<span class="b6wa">non</span>'],['Copies',nc?'exploitation + '+nc:'exploitation'],['Total TTC',money(pv)]].map(([a,v])=>`<div class="b6ln"><span>${a}</span><b>${v}</b></div>`).join('')}
    <div class="b6g2"><button type="button" class="b6btn" data-bon="${pv.id}">${ic('eye')}Ouvrir</button>${PFK.includes(pv.kind)&&pv.status!=='brouillon'?`<button type="button" class="b6btn" data-pf="${pv.id}">€ Préfacture</button>`:'<span></span>'}</div>
    ${pv.status==='envoye'?`<button type="button" class="b6btn pri big" data-b6tr="${pv.id}">${ic('ok')}Marquer traité</button>`:pv.status==='traite'?`<button type="button" class="b6btn big" data-b6ro="${pv.id}">Rouvrir</button>`:''}</section>`})():`<section class="b6card b6pad"><p class="note" style="margin:0">Aucun rapport dans cette liste.</p></section>`;
  return `<div class="b6">${b6head(`${BN.length} rapport${BN.length>1?'s':''}${waiting?' · '+waiting+' à traiter':''}`,'Rapports',`<button type="button" class="b6btn" data-go="pfs">€ Préfacturation</button><button type="button" class="b6btn" data-act="newscan">${ic('camera')}Scanner un rapport papier</button><button type="button" class="b6btn pri" data-act="newbon">${ic('plus')}Nouveau rapport (sans rendez-vous)</button>`)}
  <div class="b6grid"><div class="b6col">
   <div class="b6row b6wrap">${tabs}</div>
   <div class="b6row b6wrap"><input type="search" id="q" class="b6q" placeholder="Client, N°, appareil…" value="${esc(q)}"><span class="b6row b6wrap"><button type="button" class="b6chip${ftech?'':' on'}" data-ft="">Tous</button>${techs().map(x=>`<button type="button" class="b6chip${x.id===ftech?' on':''}" data-ft="${x.id}">${b6av(x.id,'s')}${esc(x.name)}</button>`).join('')}</span></div>
   <div class="b6segb">${kinds.map(([k,l])=>`<button type="button" data-b6k="${k}" aria-pressed="${B6R.k===k}">${l}</button>`).join('')}</div>
   <section class="b6card">${list.length?`<div class="b6scroll"><table class="b6tbl"><thead><tr><th><button type="button" class="b6cb${list.length&&list.every(b=>B6SEL.has(b.id))?' on':''}" data-b6all="1" aria-label="Tout cocher"></button></th><th>N°</th><th>Client</th><th>Technicien</th><th>Type</th><th>Contenu</th><th>État</th><th class="num">Total TTC</th></tr></thead><tbody>${list.map(row).join('')}</tbody></table></div>`:'<p class="note b6pad">Aucun rapport ici.</p>'}
   ${B6SEL.size?`<div class="b6bulk"><span>${B6SEL.size} rapport${B6SEL.size>1?'s':''} coché${B6SEL.size>1?'s':''}</span><span class="b6row"><button type="button" class="b6btn ghost" data-b6none="1">Décocher</button><button type="button" class="b6btn ghost" data-go="pfs">€ Préfacturer</button><button type="button" class="b6btn lime" data-act="b6traite">${ic('ok')}Marquer traité${B6SEL.size>1?'s':''}</button></span></div>`:''}</section>
  </div><div class="b6col b6stick">${side}</div></div></div>`;
}

/* ---- 5. Clients (bureau) ---- */
const B6ADR=/^\s*\d+[\s,]*(bis\s+|ter\s+)?(rue|avenue|av\.?|bd|boulevard|place|chemin|route|impasse|all[ée]e|quai|faubourg|zone)\b|\b\d{5}\b/i;
function b6Clients(){
  const all=CL.filter(c=>!c.passage);const nCL=all.length;
  const cnt={};all.forEach(c=>{const k=fold(c.rs||'').replace(/[^a-z0-9]/g,'');if(k)cnt[k]=(cnt[k]||0)+1});
  const dup=c=>{const k=fold(c.rs||'').replace(/[^a-z0-9]/g,'');return k&&cnt[k]>1};
  const adr=c=>B6ADR.test(c.rs||''),notel=c=>!String(c.tel||'').trim(),noville=c=>!String(c.ville||'').trim();
  const mth=iso(today()).slice(0,7);const last={},nb_={};BN.forEach(b=>{if(!b.client_id)return;nb_[b.client_id]=(nb_[b.client_id]||0)+1;if(!last[b.client_id]||b.date>last[b.client_id])last[b.client_id]=b.date});
  const F={tous:['Tous',()=>true],metro:['Métro',c=>/m[eé]tro/i.test(c.entrepot||'')||!!String(c.carte||'').trim()],mois:['Vus ce mois',c=>(last[c.id]||'').slice(0,7)===mth],comp:['À compléter',c=>notel(c)||noville(c)],dbl:['Doublons possibles',dup],adr:['Adresse dans le nom',adr]};
  let list=q?cliFind(q,1e9).filter(c=>!c.passage):all.slice().sort((a,b)=>(a.rs||'').localeCompare(b.rs||'','fr'));
  list=list.filter(F[B6C.f][1]);if(B6C.f==='dbl')list.sort((a,b)=>fold(a.rs).localeCompare(fold(b.rs)));
  const nD=all.filter(dup).length,nA=all.filter(adr).length,nT=all.filter(notel).length;
  if(!B6C.sel||!client(B6C.sel))B6C.sel=list[0]?.id||null;
  const sc=B6C.sel&&client(B6C.sel);
  const seen=new Set();
  const row=c=>{const L=fold((c.rs||'?')[0]).toUpperCase();const first=!q&&B6C.f==='tous'&&!seen.has(L)&&(seen.add(L),true);
    const fl=[dup(c)?'<span class="b6pill b6-warn">Doublon ?</span>':'',adr(c)?'<span class="b6pill b6-red">Adresse dans le nom</span>':'',notel(c)?'<span class="b6pill b6-gray">Sans téléphone</span>':''].join('');
    return `<tr class="${sc&&sc.id===c.id?'cur':''}" data-b6cs="${c.id}" ${first?`id="b6l-${/[A-Z]/.test(L)?L:'0'}"`:''}><td><span class="b6r"><span class="b6av s b6avc">${esc(L)}</span><span><b>${esc(c.rs||'—')}</b> ${fl}${c.contact?`<small class="b6mut b6blk">${esc(c.contact)}</small>`:''}</span></span></td><td>${esc(c.ville||'—')}</td><td class="num" style="white-space:nowrap">${esc(c.tel||'—')}</td><td class="num">${nb_[c.id]||0}</td><td class="num b6mut">${last[c.id]?fd(last[c.id]):'—'}</td></tr>`};
  const shown=list.slice(0,600);
  const letters=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
  const side=sc?(()=>{const bs=BN.filter(b=>b.client_id===sc.id).sort((a,b)=>(b.date||'').localeCompare(a.date||'')).slice(0,4);
    return `<section class="b6card b6pad b6pv"><div class="b6r"><span class="b6av b6avc">${esc(fold((sc.rs||'?')[0]).toUpperCase())}</span><span><b style="font-size:15px">${esc(sc.rs)}</b><small class="b6mut b6blk">${esc([sc.ville,sc.code?'n° '+sc.code:''].filter(Boolean).join(' · '))}</small></span></div>
    ${[['Adresse',[sc.adresse,sc.cp,sc.ville].filter(Boolean).join(' ')],['Téléphone',sc.tel],['Mail',sc.email],['Contact',sc.contact],['Entrepôt',sc.entrepot],['N° carte',sc.carte]].map(([a,v])=>`<div class="b6ln"><span>${a}</span><b>${esc(v||'—')}</b></div>`).join('')}
    <div class="b6sep"><b>Dernières interventions</b>${bs.length?bs.map(b=>`<button type="button" class="b6ln b6lnb" data-bon="${b.id}"><span>${fd(b.date)} · ${esc(b.mat.design||kname(b.kind))}</span><span class="kd k-${b.kind}">${kname(b.kind)}</span></button>`).join(''):'<p class="note" style="margin:0">Aucun rapport pour ce client.</p>'}</div>
    <div class="b6g2"><button type="button" class="b6btn" data-cli="${sc.id}">${ic('pen')}Ouvrir la fiche</button>${sc.tel?`<a class="b6btn" href="tel:${esc(String(sc.tel).split('/')[0].replace(/[^\d+]/g,''))}">${ic('phone')}Appeler</a>`:'<span></span>'}</div>
    <button type="button" class="b6btn pri big" data-b6job="${sc.id}">${ic('plus')}Nouvelle intervention</button></section>`})():'';
  return `<div class="b6">${b6head(`${nCL} client${nCL>1?'s':''} recensé${nCL>1?'s':''}`,'Clients',`${CL.some(c=>!c.passage&&!String(c.cp||'').trim()&&String(c.ville||'').trim())?`<button type="button" class="b6btn" data-act="cpall">${ic('pin')}Compléter les codes postaux</button>`:''}<button type="button" class="b6btn pri" data-act="newclient">${ic('plus')}Client</button>`)}
  <div class="b6grid"><div class="b6col">
   <div class="b6row b6wrap"><input type="search" id="q" class="b6q big" placeholder="Nom, ville, téléphone, N° de carte…" value="${esc(q)}">${Object.entries(F).filter(([k])=>!['dbl','adr'].includes(k)||B6C.f===k).map(([k,[l,f]])=>`<button type="button" class="b6chip${B6C.f===k?' on':''}" data-b6cf="${k}">${l} <small>${all.filter(f).length}</small></button>`).join('')}</div>
   ${nD||nA||nT?`<div class="b6card b6pad b6rang"><span><b>À ranger :</b> ${[nD?nD+' fiche'+(nD>1?'s':'')+' en double possible':'',nA?nA+' avec l’adresse dans le nom':'',nT?nT+' sans téléphone':''].filter(Boolean).join(' · ')}</span><span class="b6row b6wrap">${nD?'<button type="button" class="b6btn" data-b6cf="dbl">Voir les doublons</button>':''}${nA?'<button type="button" class="b6btn" data-b6cf="adr">Voir les noms à corriger</button>':''}</span></div>`:''}
   <section class="b6card b6cl"><div class="b6scroll" style="flex:1"><table class="b6tbl"><thead><tr><th>Client</th><th>Ville</th><th>Téléphone</th><th class="num">Bons</th><th>Dernière visite</th></tr></thead><tbody>${shown.map(row).join('')||'<tr><td colspan="5" class="free">Aucun client ici.</td></tr>'}</tbody></table>${list.length>shown.length?`<p class="note b6pad">${list.length-shown.length} autres : précisez la recherche.</p>`:''}</div>
   ${!q&&B6C.f==='tous'?`<nav class="b6az" aria-label="Aller à la lettre">${letters.map(l=>`<button type="button" data-b6az="${l}">${l}</button>`).join('')}</nav>`:''}</section>
  </div><div class="b6col b6stick">${side}</div></div></div>`;
}

/* ---- 3. Programme (saisie) : aide « avant d'envoyer » ---- */
function b6PlanChk(ds){
  let n=0,nc=0,na=0,dup=0;ds.forEach(dt=>{const rows=plRows(dt);const tm={};rows.forEach(r=>{const has=r.client_id||r.cq.trim();if(has){n++;const c=client(r.client_id);if(c&&!c.adresse)na++;if(r.time){tm[r.time]=(tm[r.time]||0)+1}}else if(r.defaut.trim())nc++});Object.values(tm).forEach(v=>{if(v>1)dup+=v-1})});
  const L=(l,v,bad,warn)=>`<div class="b6ln"><span class="b6r"><i class="b6dot ${v&&bad?'r':v&&warn?'o':'g'}"></i>${l}</span><b class="${v&&bad?'b6ko':v&&warn?'b6wa':''}">${v}</b></div>`;
  return L('Interventions',n)+L('Défaut écrit sans client',nc,1)+L('Client sans adresse',na,0,1)+L('Deux à la même heure',dup,0,1);
}
function b6Click(t,d){
  if(d.b6ck){B6SEL.has(d.b6ck)?B6SEL.delete(d.b6ck):B6SEL.add(d.b6ck);render();return true}
  if(d.b6all){const ids=[...document.querySelectorAll('[data-b6ck]')].map(x=>x.dataset.b6ck);const all=ids.every(i=>B6SEL.has(i));ids.forEach(i=>all?B6SEL.delete(i):B6SEL.add(i));render();return true}
  if(d.b6none){B6SEL.clear();render();return true}
  if(d.b6st){B6R.st=d.b6st;B6SEL.clear();render();return true}
  if(d.b6k!==undefined){B6R.k=d.b6k;render();return true}
  if(d.b6pv){if(!b6wide()){go('bon',d.b6pv);return true}B6PV=d.b6pv;render();return true}
  if(d.b6prev){B6PV=d.b6prev;B6R.st='todo';q='';ftech='';go('bons');return true}
  if(d.b6tr){setStatus(bon(d.b6tr),'traite',t);return true}
  if(d.b6ro){setStatus(bon(d.b6ro),'envoye',t);return true}
  if(d.act==='b6preview'){if(B6PV)go('bon',B6PV);return true}
  if(d.act==='b6traite'){const ids=[...B6SEL];busy(t,async()=>{for(const id of ids){const b=bon(id);if(b&&b.status==='envoye')await setStatus(b,'traite',null)}B6SEL.clear();render();toast(ids.length+' rapport'+(ids.length>1?'s':'')+' traité'+(ids.length>1?'s':''))});return true}
  if(d.b6cf){B6C.f=B6C.f===d.b6cf&&d.b6cf!=='tous'?'tous':d.b6cf;q='';render();return true}
  if(d.b6cs){if(!b6wide()){go('client',d.b6cs);return true}B6C.sel=d.b6cs;render();return true}
  if(d.b6az){const L='ABCDEFGHIJKLMNOPQRSTUVWXYZ';let i=L.indexOf(d.b6az),el=null;while(i<26&&!(el=document.getElementById('b6l-'+L[i])))i++;if(el)el.scrollIntoView({block:'start',behavior:RM()?'auto':'smooth'});return true}
  if(d.b6job){jobForm({client_id:d.b6job,tech_id:techs()[0]?.id||'',date:day,time:'08:00',type:'Hors garantie',defaut:''});return true}
  return false;
}

}
