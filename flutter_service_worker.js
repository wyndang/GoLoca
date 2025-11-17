'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"flutter_bootstrap.js": "71103b53bb344c55b7abb399d968bbb4",
"version.json": "1d188648d780692ac1de8dff01bb090b",
"index.html": "55e29540a17ff580a9e406bc82b50f7c",
"/": "55e29540a17ff580a9e406bc82b50f7c",
"main.dart.js": "a03bc168e30f26eed66b9b12e64e0d0c",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"favicon.png": "ba21316395d984c4a1b1bebf4b281356",
"manifest.json": "f6b560348b18cc0900e5af4f53f7e896",
"assets/AssetManifest.json": "2820fa4c4f8c9d1d81437f7faf58a6ae",
"assets/NOTICES": "9479cc76dafcfab2bba67a263b80b715",
"assets/FontManifest.json": "ba69e3587bdbc9eafef9a1cf72bc5168",
"assets/AssetManifest.bin.json": "0fe0af49bc9b7a14509f98719897b35c",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/AssetManifest.bin": "94587f53d5a4d9fc032aa87eb2bd46af",
"assets/fonts/TradeWinds-Regular.ttf": "77c9f5da3af2941743a8015033cd5718",
"assets/fonts/Play-Regular.ttf": "a83df317dd89c7dd5388a152a26b2236",
"assets/fonts/MaterialIcons-Regular.otf": "369c31da868e3d3e630973ad410bea4b",
"assets/fonts/Play-Bold.ttf": "6a82d0104d58be230604d30b6159322c",
"assets/assets/images/logo_app.png": "b766490bda96e8257072026232da0d07",
"assets/assets/images/hotels/hotel_pq.jpg": "c0ea1f77fadcba87242e4516c6fa77bb",
"assets/assets/images/hotels/hotel_kh01.jpg": "39b45dd4c9c8c644695ab02f9a5b6642",
"assets/assets/images/hotels/hotel_hcm01.jpg": "bb7914256361182269c793df9921acf3",
"assets/assets/images/hotels/hotel_hcm03.jpg": "bf83c4bb566f028017ecf304063d16a9",
"assets/assets/images/hotels/hotel_hcm02.jpg": "2b676d23fe38cbb861cc9559357b3c6d",
"assets/assets/images/hotels/hotel_hn02.jpg": "e42cc341934984ad4afb19f9cd1dc1d1",
"assets/assets/images/hotels/hotel_dn02.jpg": "ebc73bc90545780059336ed1ee529d61",
"assets/assets/images/hotels/hotel_hn03.jpg": "b558d02a1acd08b3cb0ffc2da8598997",
"assets/assets/images/hotels/hotel_hn01.jpg": "647e8dea47c1f119fda79e63c551d560",
"assets/assets/images/hotels/hotel_dn01.jpg": "921c122c250899914252236a976a9319",
"assets/assets/images/background.jpg": "9f53f10e4c513e29d48acd7c6121fd0b",
"assets/assets/images/logo/shopee.png": "ca5d12864c12916c05640b36e47ac5c9",
"assets/assets/images/logo/instagram.png": "4f7cb5fbb28d0f9ddc97641f8b288735",
"assets/assets/images/logo/momo.png": "f8386092240311da2bbbb089759af010",
"assets/assets/images/logo/lazada.png": "04fb9cc7f689c53d959187626d4a1138",
"assets/assets/images/logo/visa.png": "0e705b9c190b177a11d383626e0e56b3",
"assets/assets/images/logo/tiki.png": "8112f90abfdfbb2bbf4f7d572828db58",
"assets/assets/images/logo/tiktok.png": "f42d793ea242eed056cabb5cda2622da",
"assets/assets/images/logo/twitter.png": "6352d995b0c2a0f882503daa1d99a2e7",
"assets/assets/images/logo/mastercard.png": "53b14757816dcc5a99c14be89fd6fc46",
"assets/assets/images/logo/facebook.png": "4f1051b8d8c05d33fd826c7f3d7c96b4",
"assets/assets/images/placeholder_avatar.png": "b5b13d50e6ba96301ecc40d9084d1baa",
"assets/assets/images/reviews/danhgia_01.jpg": "d41d8cd98f00b204e9800998ecf8427e",
"assets/assets/images/reviews/danhgia_02.jpg": "d41d8cd98f00b204e9800998ecf8427e",
"assets/assets/images/reviews/danhgia_03.jpg": "d41d8cd98f00b204e9800998ecf8427e",
"assets/assets/images/reviews/danhgia_06.jpg": "d41d8cd98f00b204e9800998ecf8427e",
"assets/assets/images/reviews/danhgia_04.jpg": "d41d8cd98f00b204e9800998ecf8427e",
"assets/assets/images/reviews/danhgia_05.jpg": "d41d8cd98f00b204e9800998ecf8427e",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.js": "34beda9f39eb7d992d46125ca868dc61",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/canvaskit.js": "86e461cf471c1640fd2b461ece4589df",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
