var C='emaus-v135',F=['./','index.html','h.html','m.html','slide1.jpg','slide2.jpg','slide3.jpg','slide4.jpg','slide5.jpg','slide6.jpg','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(F)}));self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C&&x.indexOf('emaus-')===0}).map(function(x){return caches.delete(x)}))}));self.clients.claim()});
self.addEventListener('fetch',function(e){var r=e.request,u=new URL(r.url);
if(r.method==='POST'&&u.origin===location.origin&&u.pathname.slice(-12)==='share-target'){e.respondWith((async function(){try{var fd=await r.formData(),fs=fd.getAll('contacts'),t=[];for(var i=0;i<fs.length;i++){if(fs[i]&&fs[i].text)t.push(await fs[i].text())}var c=await caches.open('eco-share');await c.put('shared-contacts',new Response(JSON.stringify(t)))}catch(x){}return Response.redirect(new URL('index.html?share=1',self.registration.scope).href,303)})());return}
if(r.method!=='GET')return;if(u.origin!==location.origin)return;
if(u.pathname.slice(-18)==='firebase-config.js'){e.respondWith(fetch(r).catch(function(){return caches.match(r)}));return}
e.respondWith(caches.match(r,{ignoreSearch:u.search==='?share=1'||u.search.indexOf('?servidor=')===0}).then(function(x){return x||fetch(r)}))});
self.addEventListener('notificationclick',function(e){e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(l){return l.length?l[0].focus():self.clients.openWindow('./')}))});
self.addEventListener('push',function(e){var j={};try{j=e.data?e.data.json():{}}catch(x){}var d=j.data||j.notification||j;var t=d.title||'ECO Emaús',o={body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||'eco-aviso'};e.waitUntil(self.registration.showNotification(t,o))});
