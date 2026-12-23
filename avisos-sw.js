// Recibe los avisos aunque la app esté cerrada. No guarda ni intercepta nada más.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))

self.addEventListener('push', (e) => {
  let aviso = {}
  try {
    aviso = e.data ? e.data.json() : {}
  } catch {
    /* sin contenido legible: sale el texto de siempre */
  }
  // Siempre hay que mostrar algo: si no, el teléfono quita el permiso.
  e.waitUntil(
    self.registration.showNotification(aviso.titulo || 'Soluciones en tu Negocio', {
      body: aviso.cuerpo || 'Tienes un aviso nuevo.',
      icon: './icono.png',
      tag: aviso.etiqueta || undefined
    })
  )
})

self.addEventListener('notificationclick', (e) => {
  e.notification.close()
  e.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then((v) => (v[0] ? v[0].focus() : self.clients.openWindow('./')))
  )
})
