// O TesteTG foi desativado. Este worker deixa os pedidos seguirem para a rede.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
