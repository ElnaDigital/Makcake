/**
 * MAK CAKE — Progressive Web App (PWA) Service Worker
 * Version: mak-cake-pwa-v3.0
 * 
 * Features:
 * 1. Network-first strategy for HTML pages: Guarantees GitHub updates appear immediately.
 * 2. Stale-while-revalidate for static assets (images, CSS, JS): Superfast instant loading.
 * 3. Separate customer & admin caches: Customer visitors never pre-cache or download admin.js/admin.html.
 * 4. Offline resilience: Core app shell works smoothly without internet.
 * 5. Zero state loss: LocalStorage and Firestore caches are never cleared.
 * 6. Web Push Notifications for live order status & Bole Kitchen updates.
 */

const CACHE_NAME = 'mak-cake-pwa-v3.68';
const ADMIN_CACHE_NAME = 'mak-cake-admin-v3.68';
const VALID_CACHES = [CACHE_NAME, ADMIN_CACHE_NAME];

// Customer-only & shared app shell (admin.html, dual.html, and js/admin.js are intentionally excluded)
const APP_SHELL = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css?v=4',
  './css/app.css?v=7',
  './images/mak-cake-logo.webp',
  './images/elna-digital-logo.jpg?v=2',
  './images/hero-banner.jpg',
  './images/hero-cake-only.jpg',
  './images/cbe-logo.webp',
  './images/telebirr-logo.webp',
  './js/firebase-config.js?v=14.1',
  './js/firebase-service.js?v=19.5',
  './js/shared.js?v=34',
  './js/app.js?v=25'
];

function isAdminAsset(url) {
  return url.pathname.endsWith('/admin.html') ||
         url.pathname.endsWith('/dual.html') ||
         url.pathname.includes('/js/admin.js');
}

// Pre-cache core customer app shell on install
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[MAK CAKE SW] Pre-caching customer app shell (v3.0)...');
      return cache.addAll(APP_SHELL.map(url => new Request(url, { cache: 'reload' }))).catch(err => {
        console.warn('[MAK CAKE SW] Pre-cache partial notice:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

// Activate: clean up old cache versions & take immediate control
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (!VALID_CACHES.includes(name)) {
            console.log('[MAK CAKE SW] Removing outdated cache:', name);
            return caches.delete(name);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch: Strategy depending on request type & customer/admin separation
self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // Bypass non-GET, non-HTTP(S), and Firestore / Firebase auth / API calls
  if (req.method !== 'GET') return;
  if (!url.protocol.startsWith('http')) return;
  if (url.origin.includes('firestore.googleapis.com') ||
      url.origin.includes('identitytoolkit.googleapis.com') ||
      url.origin.includes('securetoken.googleapis.com') ||
      url.pathname.includes('/api/')) {
    return;
  }

  const targetCache = isAdminAsset(url) ? ADMIN_CACHE_NAME : CACHE_NAME;

  // 1. HTML, JS, and CSS Requests: Network-First with Cache Fallback
  // Guarantees new updates pushed to GitHub appear immediately on page reload.
  if (req.mode === 'navigate' || req.headers.get('accept')?.includes('text/html') || url.pathname.endsWith('.js') || url.pathname.endsWith('.css')) {
    event.respondWith(
      fetch(req)
        .then((networkRes) => {
          if (networkRes && networkRes.status === 200) {
            const clone = networkRes.clone();
            caches.open(targetCache).then((cache) => cache.put(req, clone));
          }
          return networkRes;
        })
        .catch(() => {
          return caches.match(req).then((cachedRes) => {
            if (cachedRes) return cachedRes;
            if (req.mode === 'navigate' || req.headers.get('accept')?.includes('text/html')) {
              const fallbackPath = url.pathname.includes('admin') ? './admin.html' : './index.html';
              return caches.match(fallbackPath);
            }
          });
        })
    );
    return;
  }

  // 2. Static Assets (Images, Styles, Fonts, Scripts): Stale-While-Revalidate
  event.respondWith(
    caches.match(req).then((cachedRes) => {
      const fetchPromise = fetch(req).then((networkRes) => {
        if (networkRes && networkRes.status === 200) {
          const clone = networkRes.clone();
          caches.open(targetCache).then((cache) => cache.put(req, clone));
        }
        return networkRes;
      }).catch(() => {
        // Offline asset fetch ignored
      });

      return cachedRes || fetchPromise;
    })
  );
});

// Push Notifications
self.addEventListener('push', (event) => {
  let payload = {
    title: 'MAK CAKE Notification',
    body: 'Your cake order status has been updated.',
    orderId: '',
    url: './index.html'
  };

  if (event.data) {
    try {
      payload = Object.assign(payload, event.data.json());
    } catch (e) {
      payload.body = event.data.text() || payload.body;
    }
  }

  const options = {
    body: payload.body,
    icon: payload.icon || './images/mak-cake-logo.webp',
    badge: payload.badge || './images/mak-cake-logo.webp',
    tag: payload.orderId ? `mak-order-${payload.orderId}` : 'mak-cake-general',
    renotify: true,
    vibrate: [200, 100, 200],
    data: {
      orderId: payload.orderId,
      url: payload.url || (payload.orderId ? `./index.html?track=${payload.orderId}` : './index.html')
    },
    actions: [
      { action: 'track', title: 'Track Order Live' }
    ]
  };

  event.waitUntil(
    self.registration.showNotification(payload.title, options)
  );
});

// Notification Click: Focus existing window or open target URL
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const orderId = event.notification.data && event.notification.data.orderId;
  const targetUrl = (event.notification.data && event.notification.data.url) ? event.notification.data.url : './index.html';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if ('focus' in client) {
          client.focus();
          if (orderId) {
            client.postMessage({ type: 'OPEN_ORDER_TRACKER', orderId: orderId });
          }
          return;
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});

// Direct message listener
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SHOW_NOTIFICATION') {
    const { title, options } = event.data;
    self.registration.showNotification(title, options || {});
  }
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
