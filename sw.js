// Lucky Installations : garde l'application sur le téléphone pour qu'elle s'ouvre même sans réseau.
// Toujours la version en ligne d'abord ; la copie gardée ne sert que si le réseau ne répond pas.
const C = 'lucky-app'
const SHELL = ['./', './index.html', './app.js', './config.js', './supabase.js', './manifest.webmanifest', './icon2-192.png', './logo.png', './lib/leaflet.js', './lib/leaflet.css']
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(SHELL)).catch(() => {})) })
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
const keep = async (req, res) => {
  const c = await caches.open(C), u = new URL(req.url)
  // une seule version de chaque fichier : on enlève les anciennes (app.js?v=…)
  for (const k of await c.keys()) { const ku = new URL(k.url); if (ku.pathname === u.pathname && ku.search !== u.search) await c.delete(k) }
  await c.put(req, res)
}
self.addEventListener('fetch', (e) => {
  const r = e.request
  if (r.method !== 'GET') return
  const u = new URL(r.url)
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)
  if (u.origin !== location.origin && !font) return // données Supabase : jamais mises en cache ici
  if (u.pathname.endsWith('/version.json')) return
  e.respondWith((async () => {
    const cached = () => caches.match(r, { ignoreSearch: !font }).then((m) => m || (r.mode === 'navigate' ? caches.match('./index.html', { ignoreSearch: true }) : undefined))
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), r.mode === 'navigate' ? 6000 : 10000)
    try {
      const res = await fetch(r, { signal: ctl.signal })
      if (res.ok || res.type === 'opaque') { const cp = res.clone(); e.waitUntil(keep(r, cp).catch(() => {})) }
      return res
    } catch (x) {
      const m = await cached()
      if (m) return m
      throw x
    } finally { clearTimeout(t) }
  })())
})

// Notifications (rappel des heures à 19h30) : affichées même appli fermée
self.addEventListener('push', (e) => {
  let d = {}
  try { d = e.data ? e.data.json() : {} } catch (x) { d = { body: e.data && e.data.text() } }
  e.waitUntil(self.registration.showNotification(d.title || 'Lucky', { body: d.body || '', tag: d.tag || 'lucky', renotify: true, icon: 'icon2-192.png', badge: 'icon2-192.png', data: { url: d.url || './' } }))
})
self.addEventListener('notificationclick', (e) => {
  e.notification.close()
  const url = (e.notification.data && e.notification.data.url) || './'
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
    for (const c of all) { if ('focus' in c) { c.postMessage({ go: new URL(url, self.location).searchParams.get('go') || '' }); return c.focus() } }
    return self.clients.openWindow(url)
  })())
})
