/* Service Worker: إشعارات الشريط العلوي + Push عند إغلاق التطبيق — ضعه بجانب index.html */
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:"AIzaSyC5J6zIyj0wwfkVxuh5VPdBEx6LdgwWk3I",authDomain:"darna-5d661.firebaseapp.com",projectId:"darna-5d661",messagingSenderId:"934283149570",appId:"1:934283149570:web:6c0a2da18798d674a0421b"});
const messaging=firebase.messaging();

/* رسائل data-only من السيرفر: نعرضها نحن بأنفسنا */
messaging.onBackgroundMessage(p=>{
  const d=p.data||{},keep=d.keep==='1';
  return self.registration.showNotification(d.title||'Darna',{
    body:d.body||'',tag:d.tag||'msg',renotify:true,requireInteraction:keep,
    icon:'icon-192.png',badge:'badge.png',vibrate:keep?[300,150,300]:[120],
    data:{hash:d.hash||''}
  });
});

self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  const h=(e.notification.data&&e.notification.data.hash)||'';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{
    for(const c of l){if('focus' in c){if(h)c.postMessage({hash:h});return c.focus()}}
    return self.clients.openWindow('./'+(h?'#'+h:''));
  }));
});
