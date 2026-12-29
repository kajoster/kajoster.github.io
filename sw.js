// Pelihalli oli hetken suoraan osoitteessa pierupojat.fi ja jätti selaimiin oman service workerinsa, joka koskisi nyt kaikkia pelejä.
// Tämä tiedosto poistaa sen ja sen tallentamat tiedostot. Pelien omiin tallennuksiin se ei koske.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.delete('pelihalli-1').then(() => self.registration.unregister())));
