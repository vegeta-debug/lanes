self.addEventListener('push', e => {
  const d = e.data.json();
  e.waitUntil(registration.showNotification(d.title, {body: d.body, icon: 'icon.png'}));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.openWindow(registration.scope));
});
