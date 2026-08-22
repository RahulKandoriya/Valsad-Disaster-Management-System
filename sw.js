/**
 * Service Worker for Valsad Disaster Management System (VDMS)
 * 100% Offline Resilience, Stale-While-Revalidate Caching & Zero-Network Master Storage.
 * Compliant with PWA Web Standards & Google Lighthouse PWA requirements.
 */

const CACHE_NAME = 'vdms-cache-v5-expressive';

const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/material-tokens.css',
  './css/components.css',
  './css/animations.css',
  './js/data-store.js',
  './js/i18n.js',
  './js/app.js',
  './js/vector-map.js',
  './js/village-explorer.js',
  './js/bridge-monitor.js',
  './js/taluka-analytics.js',
  './js/volunteer-roster.js',
  './js/historical-timeline.js',
  './js/health-monitor.js',
  './js/damage-claims.js',
  './js/telemetry-engine.js',
  './js/sop-navigator.js',
  './js/resource-dispatcher.js',
  './js/shelter-manager.js',
  './js/sitrep-generator.js',
  './js/efficiency-calc.js',
  './js/data-vault.js',
  './data/vulnerable_villages_wards_database.csv',
  './data/bridges_causeways_submergence_database.csv',
  './data/health_facilities_medical_preparedness.csv',
  './data/aapda_mitra_volunteers_network.csv',
  './data/contacts_directory.csv',
  './data/taluka_vulnerability_profile.csv',
  './data/river_basins_gauges.csv',
  './data/shelters_and_relief_camps.csv',
  './data/idrn_resources_inventory.csv',
  './data/mah_chemical_units_vapi_sarigam.csv',
  './data/sops_and_guidelines_matrix.csv',
  './data/historical_disasters_valsad.csv'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[VDMS SW] Pre-caching core PWA shell, datasets and vector GIS engine');
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('[VDMS SW] Purging obsolete cache layer:', key);
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Network-first with cache fallback for real-time APIs (Open-Meteo, GloFAS)
  if (url.hostname.includes('open-meteo.com') || url.hostname.includes('rainviewer.com')) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200) {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // Cache-first with stale-while-revalidate for local static assets
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      const fetchPromise = fetch(event.request).then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && event.request.method === 'GET') {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return networkResponse;
      }).catch(() => {
        // Fallback for HTML navigation requests
        if (event.request.headers.get('accept') && event.request.headers.get('accept').includes('text/html')) {
          return caches.match('./index.html');
        }
      });

      return cachedResponse || fetchPromise;
    })
  );
});
