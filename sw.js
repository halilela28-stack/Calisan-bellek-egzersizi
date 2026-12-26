/* Zihin Atölyesi · service worker
   Amaç: ikinci açılışlar tamamen cihazdan gelsin, uygulama çevrimdışı da açılsın; güncellemeler HTML üzerinden gelsin.
   - Çekirdek (HTML, uygulama betiği, manifest) kurulumda önbelleğe alınır.
   - HTML: önce ağ (4 sn), ağ yoksa önbellek.
   - Betikler (zihin-*.js) ve resim dosyaları: önce önbellek; yoksa ağdan alınıp saklanır; aynı dosyanın eski sürümleri silinir.
   - Diğer aynı kaynaklı istekler: önbellekten ver, arkada yenile.
   Sürüm değişince (SW_VERSION) eski önbellekler temizlenir. */
const SW_VERSION = "2026.12.26-a";
const CACHE = "za-" + SW_VERSION;
const CACHE_IMG = "za-img";   /* KURAL: resim paketleri sürüm değişince silinmez; yalnızca içeriği değişen paket (adresindeki özet değişir) yeniden indirilir */
const CORE = ["./zihin-atolyesi.html", "./zihin-0-ortak.js", "./zihin-1-tahtalar.js", "./zihin-2-calismalar.js", "./zihin-3-akis.js", "./zihin-4-bellek.js", "./zihin-5-oyun-ici.js", "./zihin-6-ekran.js", "./zihin-7-adalar.js", "./zihin-8-aile.js", "./zihin-9-zaman.js", "./zihin-10-butun.js", "./zihin-11-plan.js", "./zihin-12-ses.js", "./zihin-13-sayi.js", "./zihin-14-sosyal.js", "./zihin-15-el.js", "./zihin-16-tur.js", "./zihin-17-odul.js", "./zihin-18-efekt.js", "./zihin-19-ses.js", "./zihin-stil.css", "./manifest.json"];
const HTML_TIMEOUT_MS = 4000;
/* KURAL (hızlı açılış, 2026-11-25; kullanıcı isteği): HTML önce ağdan istenir ama cihazda kayıtlı kopya varsa ağ en çok 700 ms beklenir; ağ geç kalırsa kayıtlı kopya hemen açılır, ağdan gelen yeni HTML arkada kaydedilir ve sayfaya "yeni sürüm hazır" haberi gönderilir. Önceden her açılışta ağ 4 sn'ye kadar bekleniyordu — yavaş bağlantıda uygulama 3–4 sn geç açılıyordu */
const HTML_FAST_MS = 700;

self.addEventListener("install", (ev) => {
  ev.waitUntil((async () => {
    const c = await caches.open(CACHE);
    /* KURAL (güncelleme, 2026-11-04): çekirdek dosyalar her seferinde değişen bir ek ile istenir — GitHub Pages'in önbelleği atlanır, eski HTML/betik önbelleğe girmez */
    await Promise.all(CORE.map(async u => { try{ const res = await fetch(u + (u.includes("?") ? "&" : "?") + "_sw=" + Date.now(), { cache: "no-store" }); if(res && res.ok){ if(/\.(js|css)$/.test(u)) await c.put(u + "?v=" + SW_VERSION, res.clone()); await c.put(u, res); } }catch(e){} }));   /* 2026-12-14 d: betikler sayfanın istediği "?v=sürüm" adresiyle de kaydedilir (internetsiz açılış kuralı) */
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (ev) => {
  ev.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE && k !== CACHE_IMG).map(k => caches.delete(k))); /* eski service worker önbellekleri dâhil hepsi temizlenir */
    await self.clients.claim();
  })());
});

const sameOrigin = (url) => url.origin === self.location.origin;
const isHtml = (req, url) => req.mode === "navigate" || url.pathname.endsWith(".html") || url.pathname.endsWith("/");
const isScript = (url) => /\/zihin-[\w-]+\.(js|css)$/.test(url.pathname) || /\/zihin-ses-\d+(?:(?:%20| )\d+)?\.bin$/.test(url.pathname);   /* KURAL (ekli adlı ses paketi de kalıcı önbellekte, 2026-12-25 b; kullanıcı bildirimi — "internet çekmediğinde sesler eski sese dönüyor"): “zihin-ses-20 2.bin” gibi ekli adla yüklenmiş paket de ses paketi sayılır — önce önbellekten verilir ve sürüm değişince silinmeyen resim / ses önbelleğinde durur. Önce ekli adlı paketler sıradan dosya sayılıyor, her açılışta ağdan yeniden indiriliyor (iki paket 16 MB) ve her uygulama güncellemesinde önbellekten siliniyordu; güncellemeden sonra internet zayıfsa o paketlerdeki 2.053 okuma cihaz sesine düşüyordu */   /* KURAL (uygulama sesi, 2026-12-17): ses paketleri de resim paketleri gibi önce önbellekten (adresindeki özetle) */ /* 2026-11-09: zihin-stil.css de sürümlü ve önbellek-öncelikli */

/* Aynı yolun (sorgu dışı) eski kopyalarını sil: zihin-gorsel-1.js?v=eski gibi */
async function pruneOld(cache, url){
  const keys = await cache.keys();
  await Promise.all(keys.filter(r => { const u = new URL(r.url); return u.pathname === url.pathname && u.search !== url.search; }).map(r => cache.delete(r)));
}

async function networkFirstHtml(req){
  const cache = await caches.open(CACHE);
  const kayitli = (await cache.match(req, { ignoreSearch: true })) || (await cache.match("./zihin-atolyesi.html"));
  if(kayitli){
    const ctrl = new AbortController(); const tAb = setTimeout(() => ctrl.abort(), 20000);
    const u = new URL(req.url); u.searchParams.set("_sw", String(Date.now()));
    const ag = fetch(u.href, { signal: ctrl.signal, cache: "no-store", credentials: "same-origin" }).then(async res => { clearTimeout(tAb); if(res && res.ok){ await cache.put("./zihin-atolyesi.html", res.clone()); } return res; }).catch(() => null);
    const sonuc = await Promise.race([ag, new Promise(r => setTimeout(() => r("gec"), HTML_FAST_MS))]);
    if(sonuc && sonuc !== "gec" && sonuc.ok) return sonuc;
    ag.then(async res => { try{ if(!res || !res.ok) return; const tx = await res.clone().text(); const m = /ZA_HTML_VERSION\s*=\s*"([^"]+)"/.exec(tx); const eski = await kayitli.clone().text(); const m0 = /ZA_HTML_VERSION\s*=\s*"([^"]+)"/.exec(eski); if(m && (!m0 || m[1] !== m0[1])){ const cl = await self.clients.matchAll({ type: "window" }); cl.forEach(c => c.postMessage({ type: "za-yeni-surum", v: m[1] })); } }catch(e){} });
    return kayitli;
  }
  try{
    const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), HTML_TIMEOUT_MS);
    const u = new URL(req.url); u.searchParams.set("_sw", String(Date.now())); /* KURAL (güncelleme): HTML her açılışta değişen bir ekle istenir; GitHub Pages'in 10 dakikalık önbelleği eski HTML döndüremez */
    const res = await fetch(u.href, { signal: ctrl.signal, cache: "no-store", credentials: "same-origin" }); clearTimeout(t); /* HTML her açılışta sunucuya sorulur (GitHub Pages'in 10 dakikalık önbelleği atlanır) */
    if(res && res.ok){ cache.put("./zihin-atolyesi.html", res.clone()); }
    return res;
  }catch(e){
    const hit = (await cache.match(req, { ignoreSearch: true })) || (await cache.match("./zihin-atolyesi.html"));
    return hit || new Response("<h1>Çevrimdışı</h1><p>Zihin Atölyesi henüz bu cihaza kaydedilmemiş. İnternete bağlanıp bir kez açın.</p>", { headers: { "Content-Type": "text/html; charset=utf-8" }, status: 503 });
  }
}

/* KURAL (resim paketi hemen verilir, 2026-12-07 i; kullanıcı bildirimi — yeni ana ekran uygulamasında resimler hiç inemedi): ağdan gelen dosya sayfaya HEMEN verilir, cihaza kaydı arkada sürer (ev.waitUntil). Önceden dosyanın tamamı inip kaydedilmeden sayfaya verilmiyordu; 4G'de 10 MB'lık paketlerde bu çok uzun sürüyor ve iPhone isteği yarıda kesiyordu. Kayıt başarısız olsa da (yer yok vb.) sayfa dosyayı alır */
async function cacheFirst(req, url, ev){
  const cache = await caches.open(/zihin-(gorsel|ses)-/.test(url.pathname) ? CACHE_IMG : CACHE);
  const hit = await cache.match(req);
  if(hit) return hit;
  /* KURAL (internetsiz açılış, 2026-12-14 d; güncelleme denetimi): ağ yoksa dosyanın önbellekteki sorgusuz / başka sorgulu kopyası verilir — önceden kurulumda sorgusuz kaydedilen çekirdek dosyalar "?v=sürüm" ile istenince bulunamıyor, güncellemeden hemen sonra internetsiz açılışta "Uygulama açılamadı" çıkıyordu */
  let res; try{ res = await fetch(req); }catch(e){ const yedek = (await cache.match(req, { ignoreSearch: true })) || (await caches.match(req, { ignoreSearch: true })); if(yedek) return yedek; throw e; }
  if(res && res.ok){ const kayit = cache.put(req, res.clone()).then(() => pruneOld(cache, url)).catch(() => {}); try{ if(ev) ev.waitUntil(kayit); }catch(e){} }
  return res;
}

async function staleWhileRevalidate(req){
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  const refresh = fetch(req).then(res => { if(res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => null);
  return hit || (await refresh) || new Response("", { status: 504 });
}

self.addEventListener("fetch", (ev) => {
  const req = ev.request; if(req.method !== "GET") return;
  const url = new URL(req.url); if(!sameOrigin(url)) return;
  if(url.searchParams.has("nosw")) return;   /* yeniden deneme isteği doğrudan ağa gider */
  if(/\/zihin-ses-uretici\.html$/.test(url.pathname)) return;   /* KURAL (Ses Üretici, 2026-12-17): Üretici sayfası doğrudan ağdan gelir; uygulamanın HTML kaydının yerine geçmez */
  if(isHtml(req, url)) ev.respondWith(networkFirstHtml(req));
  else if(isScript(url)) ev.respondWith(cacheFirst(req, url, ev));
  else ev.respondWith(staleWhileRevalidate(req));
});

self.addEventListener("message", (ev) => { if(ev.data === "skipWaiting") self.skipWaiting(); });
