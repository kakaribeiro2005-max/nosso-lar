// sempre tenta a rede primeiro; usa a cópia salva se estiver sem internet
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open("tarefas-v1").then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
});
