self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => e.waitUntil(
  self.registration.showNotification('Test notifications', {
    body: e.data ? e.data.text() : 'Ça marche !', icon: 'icone-192.png'
  })));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.openWindow('./'));
});
