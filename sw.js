self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  const texte = e.data ? e.data.text() : 'Ça marche !';
  e.waitUntil(Promise.all([
    self.registration.showNotification('Test notifications', { body: texte, icon: 'icone-192.png' }),
    caches.open('journal').then(c => c.put('dernier', new Response(new Date().toLocaleString('fr') + ' : ' + texte)))
  ]));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.openWindow('./'));
});
