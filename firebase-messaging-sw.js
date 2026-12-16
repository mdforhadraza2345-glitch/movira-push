self.addEventListener('push', function(e){
  var d = (e.data && e.data.json().data) || {};
  e.waitUntil(self.registration.showNotification(d.title || 'MOVIRA', { body: d.body || '', image: d.image, data: d.url, tag: d.url }));
});
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  e.waitUntil(clients.openWindow(e.notification.data || 'https://movira4k.blogspot.com/'));
});
