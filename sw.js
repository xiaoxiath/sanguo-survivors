const CACHE_PREFIX = 'sanguo-survivors-';
const CACHE_VERSION = 'c5da0ea9df92';
const CACHE_NAME = `${CACHE_PREFIX}${CACHE_VERSION}`;
const PREV_ASSETS_CACHE = `${CACHE_PREFIX}prev-assets`;
const MAX_PREV_ASSETS = 48;
const SHELL_URLS = ["./","./index.html","./manifest.webmanifest","./icon.svg","./data/generals.json","./data/soldiers.json","./data/campaigns.json","./data/sprites.json","./assets/armory-B_VXKd89.js","./assets/battleHud-DKMfDjip.js","./assets/battleRun-ByPpyygS.js","./assets/campaignSelect-BpRew7zZ.js","./assets/enemyPool-CCYtTKzu.js","./assets/expedition-CBACFblK.js","./assets/expedition-r0kRrTUh.js","./assets/index-DPEtHiQh.js","./assets/index-DkiuXcjm.css","./assets/modals-DBVh8Mxg.js","./assets/roster-BwJXoPeK.js","./assets/signaturePassives-VYL8XADt.js","./assets/three-CHZCeRrb.js","./assets/touchControls-BlqDPosU.js"];

function isCacheableResponse(res) {
  // 绝不缓存 206 Partial Content（音频 Range 请求会导致 Cache.put 抛 TypeError）或非 200 错误响应
  return Boolean(res && res.ok && res.status === 200 && res.type === 'basic');
}

function isHashedBundleUrl(urlStr) {
  try {
    const u = new URL(urlStr, self.location.origin);
    return u.pathname.includes('/assets/') && /\.(?:js|css)$/i.test(u.pathname);
  } catch {
    return false;
  }
}

/** 从完整 200 缓存切片生成标准 206 Partial Content / 416 Range Not Satisfiable 响应 */
async function buildRangeResponseFromCached(cached, rangeHeader) {
  if (!cached) return Response.error();
  const buf = await cached.arrayBuffer();
  const total = buf.byteLength;
  const m = /^bytes=(\d*)-(\d*)$/i.exec((rangeHeader || '').trim());
  if (!m || (!m[1] && !m[2])) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': `bytes */${total}` },
    });
  }
  let start;
  let end;
  if (!m[1]) {
    const suffix = Number(m[2]);
    if (!Number.isFinite(suffix) || suffix <= 0) {
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${total}` } });
    }
    start = Math.max(0, total - suffix);
    end = total - 1;
  } else {
    start = Number(m[1]);
    end = m[2] ? Math.min(total - 1, Number(m[2])) : total - 1;
  }
  if (!Number.isFinite(start) || !Number.isFinite(end) || start < 0 || start >= total || start > end) {
    return new Response(null, {
      status: 416,
      headers: { 'Content-Range': `bytes */${total}` },
    });
  }
  const sliced = buf.slice(start, end + 1);
  const headers = new Headers(cached.headers);
  headers.set('Accept-Ranges', 'bytes');
  headers.set('Content-Range', `bytes ${start}-${end}/${total}`);
  headers.set('Content-Length', String(sliced.byteLength));
  return new Response(sliced, {
    status: 206,
    statusText: 'Partial Content',
    headers,
  });
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(cache => cache.addAll(SHELL_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const oldKeys = keys.filter(
        k => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME && k !== PREV_ASSETS_CACHE,
      );
      // 换版激活前，将上一版带哈希的动态 JS/CSS 分包迁移至受限缓冲池，防止仍在旧版大厅停留的标签页点出征时动态 import 404 卡死！
      if (oldKeys.length > 0) {
        const prevCache = await caches.open(PREV_ASSETS_CACHE);
        for (const oldKey of oldKeys) {
          const oldCache = await caches.open(oldKey);
          const reqs = await oldCache.keys();
          for (const req of reqs) {
            if (isHashedBundleUrl(req.url)) {
              const resp = await oldCache.match(req);
              if (resp && resp.status === 200) {
                await prevCache.put(req, resp.clone()).catch(() => {});
              }
            }
          }
        }
        // 严格限制上一代分包缓存上限，避免长期累积膨胀
        const prevReqs = await prevCache.keys();
        if (prevReqs.length > MAX_PREV_ASSETS) {
          await Promise.all(prevReqs.slice(0, prevReqs.length - MAX_PREV_ASSETS).map(r => prevCache.delete(r)));
        }
      }
      await Promise.all(oldKeys.map(k => caches.delete(k)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // 带 Range 头（音频断点流）：透传网络，遇网络断开或 5xx 失败时从完整 200 缓存切片合成标准 206/416 响应！
  if (req.headers && req.headers.has('range')) {
    const rangeHeader = req.headers.get('range') || '';
    event.respondWith(
      fetch(req)
        .then(res => {
          if (res && (res.ok || res.status === 206 || res.status === 416)) return res;
          return caches
            .match(req.url)
            .then(c => (c ? buildRangeResponseFromCached(c, rangeHeader) : res));
        })
        .catch(() =>
          caches.match(req.url).then(c => buildRangeResponseFromCached(c, rangeHeader)),
        ),
    );
    return;
  }

  const isMutableData = url.pathname.endsWith('.json') || url.pathname.endsWith('.webmanifest');

  // HTML 导航与非哈希 JSON：网络优先；遇 5xx / 非 ok 或网络断连时均优雅回退至已缓存副本！
  if (req.mode === 'navigate' || isMutableData) {
    event.respondWith(
      fetch(req)
        .then(res => {
          if (isCacheableResponse(res)) {
            const copy = res.clone();
            event.waitUntil(
              caches
                .open(CACHE_NAME)
                .then(c => c.put(req, copy))
                .catch(() => {}),
            );
            return res;
          }
          // 服务端 503/502/500 等失败响应：优先回退可用缓存而非把错误页交给玩家
          return caches.match(req).then(cached => {
            if (cached) return cached;
            if (req.mode === 'navigate') {
              return caches.match('./index.html').then(idx => idx || res);
            }
            return res;
          });
        })
        .catch(() =>
          caches.match(req).then(cached => {
            if (cached) return cached;
            if (req.mode === 'navigate') {
              return caches.match('./index.html').then(idx => idx || Response.error());
            }
            return Response.error();
          }),
        ),
    );
    return;
  }

  // 带内容哈希的 JS/CSS 与静态美术/音频走缓存优先，写盘通过 event.waitUntil 保障完整性
  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).then(res => {
        if (isCacheableResponse(res)) {
          const copy = res.clone();
          event.waitUntil(
            caches
              .open(CACHE_NAME)
              .then(c => c.put(req, copy))
              .catch(() => {}),
          );
        }
        return res;
      });
    }),
  );
});
