// 예전 주소(/mirror-puzzle/)의 오프라인 캐시를 없애고 새 주소(/decalco/)로 보낸다.
// 예전에 설치한 사람의 브라우저가 이 파일을 새로 받으면 실행된다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('mirror-')).map((k) => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach((c) => c.navigate('/decalco/'));
  })());
});
