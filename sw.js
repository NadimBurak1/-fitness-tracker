const C='ft-v12';
const F=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png','intro.jpg',...['rookie','bronze','silber','gold','platin','diamant','champion','legende'].map(n=>'ranks/'+n+'.webp'),'hero/lime.webp','hero/pink.webp','lib/html5-qrcode.min.js','fx/hulk.mp4','fx/kitty.mp4'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='ft-state').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||/\.mp4(\?|$)/.test(r.url)||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r,{cache:'no-store'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{})}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
});
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
self.addEventListener('push',e=>{
  let d={};try{d=e.data?e.data.json():{}}catch(x){}
  e.waitUntil(caches.open('ft-state').then(c=>c.match('state.json')).then(r=>r?r.json():{}).catch(()=>({})).then(st=>{
    const fresh=st&&st.day===today();let title,body;
    if(d.k==='train'){
      if(fresh&&st.trained){title='Stark, heute schon trainiert!';body='Jetzt genug Protein und Schlaf, dann wächst was.'}
      else if(fresh&&st.act){title='Heute schon bewegt, super!';body='Wenn du noch Lust hast: eine kurze Runde spazieren geht immer.'}
      else{title='Heute schon trainiert?';body='Wenn nicht, geh wenigstens eine Runde spazieren oder starte ein kurzes Training.'}
    }else if(d.k==='am'){title='Guten Morgen!';body='Hast du deine Supplemente schon genommen?'}
    else if(d.k==='pm'){title='Guten Abend!';body='Denk an deine Abend-Supplemente.'}
    else if(d.k==='test'){title='Test aus deiner Fitness-App';body='Es klappt! So sehen deine Erinnerungen aus.'}
    else{title=d.title||'Fitness';body=d.body||''}
    return self.registration.showNotification(title,{body,icon:'icon-192.png',badge:'icon-192.png',tag:d.k||'ft',data:{url:'./'}});
  }));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return clients.openWindow('./')}))});
