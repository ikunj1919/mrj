// =====================================
// Maharajganj Poetry Club
// Service Worker v1.0
// =====================================

const CACHE_NAME = "mpc-cache-v1";

const FILES = [

"/",

"/index.html",

"/register.html",

"/login.html",

"/admin/dashboard.html",

"/participant/dashboard.html",

"/participant/ticket.html",

"/participant/certificate.html",

"/css/style.css",

"/js/script.js",

"/js/api.js",

"/images/logo.png",

"/images/profile.png"

];

// Install

self.addEventListener("install",(event)=>{

console.log("Service Worker Installed");

event.waitUntil(

caches.open(CACHE_NAME)

.then(cache=>{

return cache.addAll(FILES);

})

);

});

// Activate

self.addEventListener("activate",(event)=>{

console.log("Service Worker Activated");

event.waitUntil(

caches.keys()

.then(keys=>{

return Promise.all(

keys.map(key=>{

if(key!==CACHE_NAME){

return caches.delete(key);

}

})

);

})

);

});

// Fetch

self.addEventListener("fetch",(event)=>{

event.respondWith(

caches.match(event.request)

.then(response=>{

return response ||

fetch(event.request);

})

);

});