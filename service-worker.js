const CACHE_NAME = 'efmds-v1';
const ASSETS = [
  './', 'index.html', 'category.html', 'product.html', 'services.html', 'order.html',
  'cart.html', 'checkout.html', 'login.html', 'contact.html', 'admin.html', 'reset-admin.html',
  'css/styles.css', 'css/admin.css', 'js/config.js', 'js/data.js', 'js/db.js', 'js/app.js',
  'js/cart.js', 'js/mail.js', 'js/admin.js', 'manifest.json', 'images/logo.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
