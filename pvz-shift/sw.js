const files=["Kaushan-LICENSE.txt", "LICENSE", "Rubik-LICENSE.txt", "acting.js", "art.js", "career.js", "catalog.js", "check.js", "control.js", "debug.js", "decor.js", "finish.js", "game.js", "icon-192.png", "icon-512.png", "index.html", "inspect.js", "interior.js", "kaushan-script-latin-400-normal.woff2", "manifest.webmanifest", "motion.js", "offline.js", "people.js", "ranges.js", "receipts.js", "rubik-cyrillic-wght-normal.woff2", "rubik-latin-wght-normal.woff2", "start.js", "stock.js", "street.js", "three.min.js", "world.js"];const version="b247473891ca";
const prefix='pvz:'+self.registration.scope+':',name=prefix+version
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})))))
self.onactivate=e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==name)await caches.delete(k)
 await clients.claim()
})())
self.onfetch=e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 const url=new URL(e.request.url)
 url.search=''
 if(url.href===self.registration.scope)url.pathname+='index.html'
 e.respondWith(caches.open(name).then(c=>c.match(url.href)).then(r=>r||fetch(e.request)))
}
