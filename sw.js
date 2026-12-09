// Ancienne adresse de Bǐjì : remplace l'ancien service worker, vide ses caches, se désinstalle
// et renvoie les onglets ouverts vers https://biji.valentin.auclerc.fr/
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) {
    try { await c.navigate('https://biji.valentin.auclerc.fr/'); } catch (err) { /* l'onglet suivra au prochain chargement */ }
  }
})()));
