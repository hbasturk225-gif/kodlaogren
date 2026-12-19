const cacheName = "academy-shell-1";
const files = ["/","/css/site.css","/js/app.js","/js/language.js","/js/paths.js","/js/community.js","/js/studio.js","/js/curriculum.js","/js/curriculum-plan.js","/icon.svg","/manifest.webmanifest"];
self.addEventListener("install", event => event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files))));
self.addEventListener("fetch", event=>{
    const url = new URL(event.request.url);
    if(event.request.method!=="GET" || url.origin!==location.origin || !files.includes(url.pathname)) return;
    event.respondWith(fetch(event.request).then(async response=>{
        if(response.ok) {
            const cache = await caches.open(cacheName);
            await cache.put(url.pathname,response.clone());
        }
        return response;
    }).catch(()=>caches.match(url.pathname)));
});
