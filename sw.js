// Scope /maps/ only. No caching: the page always comes from the network.
// Registering this makes it control /maps/ instead of any root-scope worker on the same host.
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});
self.addEventListener('fetch',function(e){e.respondWith(fetch(e.request))});
