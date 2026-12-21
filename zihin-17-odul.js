/* Zihin Atölyesi — zihin-17-odul.js (18/18): Ödül dolabı — değerli taşlar, kupalar ve sertifikalar. En son yüklenir; zihin-7'deki ödül düzenini (yıldız, ışık, haftalık görev, rozet, albüm, arkadaşlar, mağaza) kullanır ve genişletir. */
/* KURAL (ödül dolabı, 2026-12-10 b; kullanıcı kararı — "ödüllendirme sistemi daha aktif ve görünür olsun; kupa ve sertifika vb. ödül koleksiyonu dolabı olsun, eksik olanların nasıl alınacağı belirtilsin"; karar listesi: tema değerli taş, 12 kupa, test sertifikasında puan yok, taşlar ve ada rozetleri birlikte kalır, ana sayfada kupa · taş şeridi, hemen başla):
   Zihin Adaları, Tüm Oyunlar ve Testler'de kazanılan her şey aynı kayda girer (kural 918: tek kod). Üç yeni katman:
   (1) Değerli taş: her adanın kendi taşı vardır (19 ada, 19 taş). Taş emeği ölçer, rozet yıldızı ölçer (ikisi birlikte kalır): adada 5 oyun bitir → ham taş; 15 oyun + 2 kez kendini geç → kesilmiş taş; 30 oyun + 5 kez kendini geç → parlayan taş (Ada Ustası sertifikası gelir).
   (2) Kupa: 12 kupa, her biri bir çaba ya da gelişim davranışına bağlı; hız ya da başkalarıyla kıyas kupası yoktur.
   (3) Sertifika: kazanılır ve dolapta saklanır — Ada Ustası, Test Tamamlama (puansız), Gelişim (kendi önceki sonucunu geçince, puansız), Ayın Emeği (bir ayda 8 gün); var olan Başarı belgesi kalır. Yazdırılır, resim olarak paylaşılır.
   Dolabım: bütün kalıcı ödüller tek ekranda, raf raf; eksik ödülün kartında ne olduğu, nasıl alınacağı ve ne kadar kaldığı yazar, dokununca ilgili yere gider. Girişler: Ödüller, Tüm Oyunlar ve Testler üst çubuğu, oyun sonu, test sonucu, ana sayfa.
   Ödüller yalnız kazanılır, hiçbir şey geri alınmaz; süreli ödül, şans kutusu, sıralama yok. Test oyunları yine yıldız ve ışık vermez; kupa ve sertifika test bitince gelir. İlk açılışta o güne kadar hak edilenler sessizce verilir.
   Görseller 11. resim paketindedir (zihin-gorsel-11.js, DL_IMG): taşlar 2026-12-10 c, kupalar (DL_IMG.kupalar) ve raf tahtası (DL_IMG.raf) 2026-12-10 d ile geldi; resim yoksa sade simge görünür */
const DL_TAS = {
  hiz:["Kehribar","#E8892A"], dikkat:["Safir","#2457B8"], goz:["Ametist","#8A4FD1"], bellek:["Sitrin","#E9BE14"], resim:["Ay taşı","#EBC9B0"],
  soz:["Pembe kuvars","#F29BBE"], kavram:["Akuamarin","#5CC3E8"], bulmaca:["Tanzanit","#5B54C9"], mantik:["Elmas","#B8D9EA"], plan:["Yakut","#D2223E"],
  ardil:["Rodolit","#B8407F"], zaman:["Turkuaz","#22ADAB"], butun:["Opal","#C8C0E6"], cozum:["Kaplan gözü","#B07A2A"], ses:["Mercan","#EE7F63"],
  sayi:["Zümrüt","#1E9A5A"], duygu:["Florit","#A58BDA"], el:["Apatit","#2FAFC4"], park:["Gökkuşağı taşı","#9C6FE0"]
};
const DL_TAS_HAL = ["Ham taş", "Kesilmiş taş", "Parlayan taş"];
const DL_TAS_ESIK = [ { p:5, f:0 }, { p:15, f:2 }, { p:30, f:5 } ];
const DL_KUPA = [
  { id:"ilkadim",    nm:"İlk Adım",           need:"10 oyun bitir",                         n:10,            v:(S) => S.plays },
  { id:"kasif",      nm:"Kâşif",              need:"Her adada en az 1 yıldız kazan",        n:(S) => S.adaN, v:(S) => S.adaYildiz },
  { id:"azim",       nm:"Azim",               need:"4 haftada 4'er gün oyna",               n:4,             v:(S, g) => g.weekGoals || 0 },
  { id:"gecen",      nm:"Kendini Geçen",      need:"10 kez kendi rekorunu geç",             n:10,            v:(S, g) => (g.cnt || {}).faster || 0 },
  { id:"sabir",      nm:"Sabır",              need:"20 oyunu ipucusuz başar",               n:20,            v:(S, g) => (g.cnt || {}).nohint || 0 },
  { id:"rota",       nm:"Rota",               need:"10 günlük rota bitir",                  n:10,            v:(S, g) => g.routes || 0 },
  { id:"usta",       nm:"Usta",               need:"Usta Adası'nda 5 durak bitir",          n:5,             v:(S, g) => (g.cnt || {}).usta || 0 },
  { id:"koleksiyon", nm:"Taş Koleksiyoncusu", need:"5 taşı parlat",                         n:5,             v:(S) => S.tasP },
  { id:"hazine",     nm:"Hazine Sandığı",     need:"Bütün taşları parlat",                  n:(S) => S.tasN, v:(S) => S.tasP },
  { id:"gezgin",     nm:"Oyun Gezgini",       need:"50 farklı oyun dene",                   n:50,            v:(S) => S.farkli },
  { id:"testgezgin", nm:"Test Gezgini",       need:"Testlerin her birini bir kez bitir",    n:(S) => S.testN, v:(S) => S.testBitti },
  { id:"gelisim",    nm:"Gelişim",            need:"Bir testte kendi önceki sonucunu geç",  n:1,             v:(S) => S.gelisim ? 1 : 0 }
];
const DL_AY_GUN = 8;
const DL_AYLAR = ["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
function dlImg(k, id){ try{ const P = (typeof DL_IMG !== "undefined" && DL_IMG[k]) ? DL_IMG : (typeof ODUL_IMG !== "undefined") ? ODUL_IMG : null;   /* DL_IMG: 11. resim paketi (taşlar 2026-12-10 c; kupalar ve raf gelince) */ const a = P && P[k] ? (id == null ? P[k] : P[k][id]) : null; return a ? (a.u || a) : null; }catch(e){ return null; } }
function dlGemSVG(c){ return `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M19 9h26l14 15-27 32L5 24z" fill="${c}" stroke="rgba(0,0,0,.28)" stroke-width="2" stroke-linejoin="round"/><path d="M5 24h54M19 9l6 15 7 32 7-32 6-15M25 24l7-15 7 15" fill="none" stroke="rgba(255,255,255,.62)" stroke-width="1.8" stroke-linejoin="round"/></svg>`; }
const DL_KUPA_SVG = `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M19 7h26v15a13 13 0 0 1-26 0z" fill="#F4C64F" stroke="#B5850F" stroke-width="2.4" stroke-linejoin="round"/><path d="M19 11h-8a8.5 8.5 0 0 0 9.5 11M45 11h8a8.5 8.5 0 0 1-9.5 11" fill="none" stroke="#B5850F" stroke-width="2.8" stroke-linecap="round"/><path d="M28 35h8v9h-8z" fill="#E0A82E"/><path d="M21 51h22l-3-7H24z" fill="#D79A12" stroke="#B5850F" stroke-width="2" stroke-linejoin="round"/><rect x="17" y="51" width="30" height="6" rx="2" fill="#B5850F"/><path d="M26 13v9" stroke="#FFF3C2" stroke-width="3" stroke-linecap="round"/></svg>`;
const DL_BELGE_SVG = `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="8" width="44" height="50" rx="5" fill="#FFFDF6" stroke="#D79A12" stroke-width="2.6"/><rect x="15" y="13" width="34" height="40" rx="3" fill="none" stroke="#F4C64F" stroke-width="2"/><path d="M22 23h20M22 30h20M22 37h13" stroke="#B9A06A" stroke-width="2.4" stroke-linecap="round"/><circle cx="42" cy="45" r="6" fill="#E0573E"/><path d="M39 50l-2 7 5-3 5 3-2-7" fill="#C8432C"/></svg>`;
function dlTasHTML(islId, lvl){ const u = dlImg("taslar", islId), c = (DL_TAS[islId] || ["", "#9AB"])[1]; return `<span class="dl-tas s${lvl}">${u ? `<img src="${u}" alt="">` : dlGemSVG(c)}</span>`; }
function dlKupaHTML(id, ok){ const u = dlImg("kupalar", id); return `<span class="dl-kp${ok ? "" : " yok"}">${u ? `<img src="${u}" alt="">` : DL_KUPA_SVG}</span>`; }
/* oyun kayıtlarından toplamlar: bitirilen oyun, farklı oyun, ada başına bitirilen oyun */
function dlKayit(){ const d = (typeof gameStoreAll === "function" ? gameStoreAll() : {})[gameProfile()] || {}, by = {}; for(const l in d) for(const id in d[l]){ const r = d[l][id]; if(r && r.plays) by[id] = (by[id] || 0) + r.plays; } return by; }
function dlAdaOyunlari(isl){ const s = new Set(); try{ gameIslandStops(isl).forEach(id => s.add(id)); }catch(e){} try{ zaAllGamesList().forEach(x => { if(x.isl === isl.id) s.add(x.id); }); }catch(e){} return [...s]; }
function dlTasSev(p, f){ let v = -1; DL_TAS_ESIK.forEach((e, i) => { if(p >= e.p && f >= e.f) v = i; }); return v; }
function dlDurum(g){ const by = dlKayit(), S = { plays:0, farkli:0, adaN:0, adaYildiz:0, tas:{}, tasP:0, tasN:0, testN:0, testBitti:0, gelisim:false, testSon:{}, gelSon:{} };
  for(const id in by){ S.plays += by[id]; S.farkli++; }
  const adalar = (typeof odRozetAdalar === "function") ? odRozetAdalar() : GAME_ISLANDS.filter(i => !i.legacy && !i.special);
  adalar.forEach(isl => { S.adaN++; try{ if(gameIslandStarInfo(isl).got > 0) S.adaYildiz++; }catch(e){} const p = dlAdaOyunlari(isl).reduce((a, id) => a + (by[id] || 0), 0), f = ((g.islF || {})[isl.id]) || 0; const v = dlTasSev(p, f); S.tas[isl.id] = { v, p, f }; S.tasN++; if(v === 2) S.tasP++; });
  try{ const L = zaTestList(gameProfile()) || []; S.testN = (ZA_TESTS || []).length; const kinds = new Set(); L.forEach(r => { if(!r || !r.kind) return; kinds.add(r.kind); if(!S.testSon[r.kind] || r.t > S.testSon[r.kind].t) S.testSon[r.kind] = r; if(r.prev != null && r.score > r.prev){ S.gelisim = true; if(!S.gelSon[r.kind] || r.t > S.gelSon[r.kind].t) S.gelSon[r.kind] = r; } }); S.testBitti = (ZA_TESTS || []).filter(T => kinds.has(T.id)).length; }catch(e){}
  return S; }
function dlN(k, S){ return typeof k.n === "function" ? k.n(S) : k.n; }
function dlAyGun(g, ay){ return (g.gunler || []).filter(d => d.slice(0, 7) === ay).length; }
function dlTarih(k){ try{ const [y, m, d] = String(k).slice(0, 10).split("-").map(Number); return `${d} ${DL_AYLAR[m - 1]} ${y}`; }catch(e){ return ""; } }
function dlTkey(t){ try{ return todayKey(new Date(t)); }catch(e){ return todayKey(); } }
/* kazanılanları kaydeder; ilk açılışta sessiz. add: oyun sonu satırları; yeni: kazanma kartı için */
function dlKazan(g, add, yeni){ const sessiz = !g.dl; g.dl = g.dl || { kupa:{}, tas:{}, ser:{} }; const D = g.dl; D.kupa = D.kupa || {}; D.tas = D.tas || {}; D.ser = D.ser || {}; const S = dlDurum(g), bugun = todayKey(), Y = [];
  Object.keys(S.tas).forEach(id => { const v = S.tas[id].v, o = D.tas[id] == null ? -1 : D.tas[id].v; if(v > o){ D.tas[id] = { v, t: bugun }; const isl = GAME_ISLANDS.find(i => i.id === id), tn = (DL_TAS[id] || [id])[0]; Y.push({ tur:"tas", id, v, t:`${isl ? isl.name.replace(/ Adası$/, "") : ""} taşı: ${DL_TAS_HAL[v].toLocaleLowerCase("tr")} (${tn})!` });
      if(v === 2 && !D.ser["ada_" + id]){ D.ser["ada_" + id] = { t: bugun }; Y.push({ tur:"ser", id:"ada_" + id, t:`Ada Ustası sertifikası: ${isl ? isl.name : ""}` }); } } });
  DL_KUPA.forEach(k => { if(D.kupa[k.id]) return; const n = dlN(k, S); if(n > 0 && k.v(S, g) >= n){ D.kupa[k.id] = bugun; Y.push({ tur:"kupa", id:k.id, t:`Yeni kupa: ${k.nm}!` }); } });
  Object.keys(S.testSon).forEach(kind => { const r = S.testSon[kind], key = "test_" + kind, o = D.ser[key]; if(!o || r.t > (o.rt || 0)){ D.ser[key] = { t: dlTkey(r.t), rt: r.t }; const T = ZA_TESTS.find(x => x.id === kind); Y.push({ tur:"ser", id:key, t:`Test Tamamlama sertifikası: ${T ? T.short : ""}` }); } });
  Object.keys(S.gelSon).forEach(kind => { const r = S.gelSon[kind], key = "gel_" + kind, o = D.ser[key]; if(!o || r.t > (o.rt || 0)){ D.ser[key] = { t: dlTkey(r.t), rt: r.t }; const T = ZA_TESTS.find(x => x.id === kind); Y.push({ tur:"ser", id:key, t:`Gelişim sertifikası: ${T ? T.short : ""}` }); } });
  const ay = bugun.slice(0, 7), ag = dlAyGun(g, ay); if(ag >= DL_AY_GUN && !D.ser["ay_" + ay]){ D.ser["ay_" + ay] = { t: bugun, n: ag }; Y.push({ tur:"ser", id:"ay_" + ay, t:`Ayın Emeği sertifikası: ${DL_AYLAR[+ay.slice(5) - 1]}` }); }
  if(sessiz) return [];
  const sira = { kupa:0, ser:1, tas:2 }; Y.sort((a, b) => sira[a.tur] - sira[b.tur]);
  if(add) Y.slice().reverse().forEach(y => add.unshift({ k:"dl", t:y.t })); if(yeni) yeni.push(...Y);
  return Y; }
/* yakın hedef: yarısı geçilmiş en yakın kupa ya da taş */
function dlYakin(g, islId){ try{ const S = dlDurum(g), D = g.dl || { kupa:{} }; const c = [];
    DL_KUPA.forEach(k => { if((D.kupa || {})[k.id]) return; const n = dlN(k, S), v = Math.min(n, k.v(S, g)); if(n > 1 && v >= n / 2 && v < n) c.push({ r: v / n + 0.001, t:`${k.nm} kupası: ${v}/${n}` }); });
    Object.keys(S.tas).forEach(id => { const s = S.tas[id], nx = DL_TAS_ESIK[s.v + 1]; if(!nx) return; const rp = Math.min(1, s.p / nx.p), rf = nx.f ? Math.min(1, s.f / nx.f) : 1, r = Math.min(rp, rf); if(r < 0.5 || r >= 1) return; const isl = GAME_ISLANDS.find(i => i.id === id), kal = Math.max(0, nx.p - s.p), kf = Math.max(0, nx.f - s.f);
      c.push({ r: r + (id === islId ? 0.2 : 0), t:`${isl ? isl.name.replace(/ Adası$/, "") : ""} taşı: ${kal ? `${kal} oyun daha` : ""}${kal && kf ? ", " : ""}${kf ? `${kf} kez daha kendini geç` : ""}` }); });
    c.sort((a, b) => b.r - a.r); return c.length ? c[0].t : null; }catch(e){ return null; } }
/* oyun sonu: sayaçlar (ada başına kendini geçme, oynanan günler) ve kazanılanlar */
window.__odEk = (window.__odEk || []).concat([(g, exId, islId, info, add) => {
  try{ if(info && info.faster && islId){ g.islF = g.islF || {}; g.islF[islId] = (g.islF[islId] || 0) + 1; } const k = todayKey(); g.gunler = g.gunler || []; if(!g.gunler.includes(k)){ g.gunler.push(k); if(g.gunler.length > 420) g.gunler = g.gunler.slice(-420); }
    const yeni = []; dlKazan(g, add, yeni); window.__dlYeni = yeni; window.__dlYakin = dlYakin(g, islId); }catch(e){} }]);
/* Dolabım */
function dlSay(){ try{ const g = gxGet(); if(!g.dl){ dlKazan(g, null, null); gxSave(g); } const D = g.dl || {}; return { k: Object.keys(D.kupa || {}).length, t: Object.values(D.tas || {}).filter(x => x && x.v >= 0).length }; }catch(e){ return { k:0, t:0 }; } }
function dlTasBar(s, nx){ const rp = Math.min(1, s.p / nx.p), rf = nx.f ? Math.min(1, s.f / nx.f) : 1, p = Math.round(100 * Math.min(rp, rf)); return `<span class="dl-bar"><i style="width:${p}%"></i></span><small class="dl-n">${Math.min(s.p, nx.p)}/${nx.p} oyun${nx.f ? ` · ${Math.min(s.f, nx.f)}/${nx.f} rekor` : ""}</small>`; }
function dlBar(v, n){ const p = Math.round(100 * Math.min(v, n) / Math.max(1, n)); return `<span class="dl-bar"><i style="width:${p}%"></i></span><small class="dl-n">${Math.min(v, n)}/${n}</small>`; }
function dlSertListe(g, S){ const D = (g.dl || {}).ser || {}, L = [];
  Object.keys(S.tas).forEach(id => { const isl = GAME_ISLANDS.find(i => i.id === id); if(D["ada_" + id]) L.push({ key:"ada_" + id, nm:"Ada Ustası", alt: isl ? isl.name : "", ok:true, t: D["ada_" + id].t }); });
  (ZA_TESTS || []).forEach(T => { const o = D["test_" + T.id]; L.push(o ? { key:"test_" + T.id, nm:"Test Tamamlama", alt: T.short, ok:true, t:o.t } : { key:"test_" + T.id, nm:"Test Tamamlama", alt: T.short, ok:false, need:`${T.short} Testi'ni bitir`, git:"test" }); });
  (ZA_TESTS || []).forEach(T => { const o = D["gel_" + T.id]; if(o) L.push({ key:"gel_" + T.id, nm:"Gelişim", alt: T.short, ok:true, t:o.t }); });
  if(!(ZA_TESTS || []).some(T => D["gel_" + T.id])) L.push({ key:"gel", nm:"Gelişim", alt:"", ok:false, need:"Bir testte kendi önceki sonucunu geç", git:"test" });
  Object.keys(D).filter(k => k.indexOf("ay_") === 0).sort().forEach(k => { const [y, m] = k.slice(3).split("-"); L.push({ key:k, nm:"Ayın Emeği", alt:`${DL_AYLAR[+m - 1]} ${y}`, ok:true, t: D[k].t }); });
  const ay = todayKey().slice(0, 7); if(!D["ay_" + ay]) L.push({ key:"ay", nm:"Ayın Emeği", alt: DL_AYLAR[+ay.slice(5) - 1], ok:false, need:`Bu ay ${DL_AY_GUN} gün oyna`, v: dlAyGun(g, ay), n: DL_AY_GUN });
  if(!Object.keys(D).some(k => k.indexOf("ada_") === 0)) L.unshift({ key:"ada", nm:"Ada Ustası", alt:"", ok:false, need:"Bir adanın taşını parlat", git:"tas" });
  return L; }
function dlCiz(){ const el = document.getElementById("dlSheet"); if(!el) return; const g = gxGet(); try{ dlKazan(g, null, null); gxSave(g); }catch(e){} const S = dlDurum(g), D = g.dl || { kupa:{}, tas:{}, ser:{} };
  const raf = dlImg("raf"); const R = (ad, sayi, ic, id) => `<section class="dl-raf"${id ? ` data-dlraf="${id}"` : ""}><h3>${ad}${sayi ? ` <b>${sayi}</b>` : ""}</h3><div class="dl-grid">${ic}</div>${raf ? `<img class="dl-tahta" src="${raf}" alt="" aria-hidden="true">` : `<span class="dl-tahta"></span>`}</section>`;
  const kupalar = DL_KUPA.map(k => { const ok = !!(D.kupa || {})[k.id], n = dlN(k, S), v = k.v(S, g);
    return `<button type="button" class="dl-it${ok ? " ok" : " kilit"}" data-dl="kupa:${k.id}">${dlKupaHTML(k.id, ok)}<b>${k.nm}</b>${ok ? `<small>${dlTarih(D.kupa[k.id])}</small>` : `<small class="dl-need">${k.need}</small>${n > 1 ? dlBar(v, n) : ""}`}</button>`; }).join("");
  const taslar = Object.keys(S.tas).map(id => { const s = S.tas[id], isl = GAME_ISLANDS.find(i => i.id === id), nx = DL_TAS_ESIK[s.v + 1], tn = (DL_TAS[id] || [id])[0];
    const need = nx ? `${s.v < 0 ? "Ham taş" : DL_TAS_HAL[s.v + 1]}: adada ${nx.p} oyun bitir${nx.f ? `, ${nx.f} kez kendini geç` : ""}` : "En parlak hâlinde";
    return `<button type="button" class="dl-it dl-tasi${s.v >= 0 ? " ok" : " kilit"}${s.v === 2 ? " parla" : ""}" data-dl="tas:${id}">${dlTasHTML(id, s.v)}<b>${isl ? escHTML(isl.name.replace(/ Adası$/, "")) : ""}</b><small class="dl-tn">${tn}${s.v >= 0 ? " · " + DL_TAS_HAL[s.v].replace(" taş", "") : ""}</small>${nx ? `<small class="dl-need">${need}</small>${dlTasBar(s, nx)}` : ""}</button>`; }).join("");
  const SL = dlSertListe(g, S), sertler = SL.map(c => `<button type="button" class="dl-it dl-ser${c.ok ? " ok" : " kilit"}" data-dl="ser:${c.key}"${c.git ? ` data-dlgit="${c.git}"` : ""}><span class="dl-kp${c.ok ? "" : " yok"}">${DL_BELGE_SVG}</span><b>${c.nm}</b><small class="dl-tn">${escHTML(c.alt)}</small>${c.ok ? `<small>${dlTarih(c.t)}</small>` : `<small class="dl-need">${c.need}</small>${c.n ? dlBar(c.v, c.n) : ""}`}</button>`).join("");
  const kSay = Object.keys(D.kupa || {}).length, tSay = Object.values(D.tas || {}).filter(x => x && x.v >= 0).length, sSay = SL.filter(c => c.ok).length;
  let ek = ""; try{ const C = window.__odSekmeCiz || {}; if(typeof odSekmeVar === "function"){ if(odSekmeVar("album") && C.album) ek += `<section class="dl-raf dl-od">${C.album(g)}</section>`; if(odSekmeVar("arkadas") && C.arkadas) ek += `<section class="dl-raf dl-od"><h3>Arkadaşlar</h3>${C.arkadas(g)}</section>`; } }catch(e){}
  el.innerHTML = `<div class="pl-card cl-card dl-card" role="dialog" aria-modal="true" aria-labelledby="dlTitle"><div class="pl-title dl-title" id="dlTitle">${escHTML(gameProfile())} · Dolabım</div>
    <div class="dl-sum">${[["kupa", dlIcKupa(), kSay, "/" + DL_KUPA.length, "kupa", "Kupalar"], ["tas", dlIcTas(), tSay, "/" + S.tasN, "taş", "Değerli taşlar"], ["ser", DL_BELGE_SVG, sSay, "", "belge", "Sertifikalar"]].map(([id, ic, n, top, ad, raf]) => `<button type="button" class="dl-pill dl-pb ${id}" data-dlbolum="${id}" aria-label="${raf} bölümüne git: ${n}${top} ${ad}">${ic}<span class="dl-pt"><span class="dl-n"><b>${n}</b>${top}</span><small>${ad}</small></span><span class="dl-ok" aria-hidden="true">▾</span></button>`).join("")}</div>
    <div class="dl-body">${R("Kupalar", `${kSay}/${DL_KUPA.length}`, kupalar, "kupa")}${R("Değerli taşlar", `${S.tasP} parlayan`, taslar, "tas")}${R("Sertifikalar", "", sertler, "ser")}${ek}
      <section class="dl-raf dl-alt">${window.__dlKaynak === "ag" ? "" : `<button type="button" class="od-belge" data-dl="giydir">${escHTML(typeof mascotName === "function" ? mascotName() : "Zihni")}'yi giydir</button>`}<button type="button" class="od-belge" data-dl="belge">Başarı belgem</button></section></div>
    <button type="button" class="cl-x dl-x" aria-label="Kapat">✕</button></div>`;
  const b = el.querySelector(".dl-body"); if(b) b.scrollTop = 0; }
/* başka bir kişinin dolabı (ana sayfa, Aile sayfası): kişi yalnız çizim ve dokunma süresince geçici seçilir; uygulamanın seçili kişisi değişmez */
function dlIle(fn){ const ad = window.__dlAd; if(!ad || ad === (currentPlayerName || "")) return fn(); const P = currentPlayerName, L = readingLevel; try{ currentPlayerName = ad; try{ readingLevel = getPlayerLevel(ad) || L; }catch(e){} return fn(); } finally{ currentPlayerName = P; readingLevel = L; } }
function dlAc(ad, kaynak){ window.__dlKaynak = kaynak || ((window.gxReturnTo === "all" || window.zaTest) ? "ag" : ""); window.__dlAd = (ad && typeof ad === "string" && ad !== "__guest__") ? ad : null;
  let el = document.getElementById("dlSheet"); if(!el){ el = document.createElement("div"); el.id = "dlSheet"; el.className = "parent-lock"; el.style.display = "none"; document.body.appendChild(el);
    el.addEventListener("click", (e) => { if(e.target === el || e.target.closest(".dl-x")){ el.style.display = "none"; return; } const bl = e.target.closest("[data-dlbolum]"); if(bl){ dlBolumGit(bl.dataset.dlbolum); return; } const it = e.target.closest("[data-dl]"); if(!it) return; try{ sfx("pop"); }catch(x){} dlIle(() => dlTik(it)); }); }
  dlIle(dlCiz); el.style.display = "flex"; }
/* KURAL (Dolabım üst düğmeleri bölüme götürür, 2026-12-10 g): Dolabım'ın üstündeki kupa · taş · belge sayaçları düğmedir; dokununca kart içinde ilgili rafa (Kupalar, Değerli taşlar, Sertifikalar) yumuşakça kayılır ve düğme seçili görünür */
function dlBolumGit(id){ const el = document.getElementById("dlSheet"); if(!el) return; const b = el.querySelector(".dl-body"), r = el.querySelector(`[data-dlraf="${id}"]`); if(!b || !r) return; try{ sfx("pop"); }catch(x){}
  el.querySelectorAll("[data-dlbolum]").forEach(x => x.classList.toggle("on", x.dataset.dlbolum === id));
  const y = r.getBoundingClientRect().top - b.getBoundingClientRect().top + b.scrollTop - 2; try{ b.scrollTo({ top:y, behavior:"smooth" }); }catch(x){ b.scrollTop = y; } }
function dlKapat(){ const el = document.getElementById("dlSheet"); if(el) el.style.display = "none"; ["odulSheet", "gameReward"].forEach(id => { const e = document.getElementById(id); if(e && id === "odulSheet") e.style.display = "none"; }); }
function dlFlash(t){ try{ (typeof showLevelFlashGame === "function" ? showLevelFlashGame : showLevelFlash)(t); }catch(e){} }
function dlTik(it){ const [tur, id] = (it.dataset.dl || "").split(":"), g = gxGet(), D = g.dl || { kupa:{}, tas:{}, ser:{} };
  if(tur === "giydir"){ dlKapat(); try{ gxOpenCloset(); }catch(e){} return; }
  if(tur === "belge"){ try{ odBelge(gameProfile()); }catch(e){} return; }
  if(tur === "kupa"){ const k = DL_KUPA.find(x => x.id === id); if(!k) return; dlFlash(D.kupa[id] ? `${k.nm} kupası · ${dlTarih(D.kupa[id])}` : `${k.nm} kupası: ${k.need}`); return; }
  if(tur === "tas"){ const isl = GAME_ISLANDS.find(i => i.id === id); if(!isl) return; const v = D.tas && D.tas[id] ? D.tas[id].v : -1; if(v === 2 && D.ser["ada_" + id]) { dlSertAc("ada_" + id); return; } dlGit("ada", id); return; }
  if(tur === "ser"){ if(D.ser && D.ser[id]){ dlSertAc(id); return; } const git = it.dataset.dlgit; if(git === "test") dlGit("test"); else if(git === "tas") dlFlash("Bir adada 30 oyun bitirip 5 kez kendini geçince o adanın taşı parlar ve belge gelir."); else dlFlash("Bu ay her gün biraz oyna; 8 gün olunca belge gelir."); } }
function dlGit(ne, id){ dlKapat(); try{ const rw = document.getElementById("gameReward"); if(rw) rw.style.display = "none"; }catch(e){}
  if(ne === "test"){ try{ exitGameMode(); }catch(e){} try{ showTests(); }catch(e){} return; }
  if(ne === "ada"){ try{ exitGameMode(); }catch(e){} try{ const isl = GAME_ISLANDS.find(i => i.id === id); if(isl && !isl.fromCategory && typeof showIslandStops === "function"){ window.gxReturnTo = null; showIslandMap(); showIslandStops(id); } else { window.gxReturnTo = null; showIslandMap(); } }catch(e){ try{ showIslandMap(); }catch(x){} } } }
/* sertifika */
function dlSertBilgi(key, g){ const ad = gameProfile(), o = ((g.dl || {}).ser || {})[key] || {}, tarih = dlTarih(o.t || todayKey());
  if(key.indexOf("ada_") === 0){ const id = key.slice(4), isl = GAME_ISLANDS.find(i => i.id === id), tn = (DL_TAS[id] || [""])[0]; return { ad, tarih, h:"Ada Ustası Sertifikası", m:`${isl ? isl.name : ""}'nda gösterdiği emek ve sabırla ${tn} taşını parlattığı için bu belgeyi almaya hak kazanmıştır.`, tas:id }; }
  if(key.indexOf("test_") === 0){ const T = ZA_TESTS.find(x => x.id === key.slice(5)); return { ad, tarih, h:"Test Tamamlama Sertifikası", m:`${T ? T.short : ""} Testi'ni baştan sona tamamladığı için bu belgeyi almaya hak kazanmıştır.` }; }
  if(key.indexOf("gel_") === 0){ const T = ZA_TESTS.find(x => x.id === key.slice(4)); return { ad, tarih, h:"Gelişim Sertifikası", m:`${T ? T.short : ""} Testi'nde kendi önceki sonucunu geçerek gösterdiği gelişim için bu belgeyi almaya hak kazanmıştır.` }; }
  if(key.indexOf("ay_") === 0){ const [y, m] = key.slice(3).split("-"); return { ad, tarih, h:"Ayın Emeği Sertifikası", m:`${DL_AYLAR[+m - 1]} ${y} ayında ${o.n || DL_AY_GUN} gün oyun oynayarak gösterdiği düzenli çalışma için bu belgeyi almaya hak kazanmıştır.` }; }
  return null; }
function dlSertAc(key){ const g = gxGet(), B = dlSertBilgi(key, g); if(!B) return; let el = document.getElementById("zaBelge"); if(!el){ el = document.createElement("div"); el.id = "zaBelge"; document.body.appendChild(el); }
  const z = (() => { try{ const p = zihniPose("cheer"); return p ? `<img src="${p.u}" alt="">` : ""; }catch(e){ return ""; } })();
  el.innerHTML = `<div class="zb-k"><div class="zb-s dl-zb"><div class="zb-z">${z}${B.tas ? dlTasHTML(B.tas, 2) : ""}</div><div class="zb-u">Zihin Atölyesi</div><h1>${B.h}</h1><div class="zb-ad">${escHTML(B.ad)}</div><div class="zb-m">${escHTML(B.m)}</div><div class="zb-t">${B.tarih}</div></div>
    <div class="zb-btn"><button type="button" class="fam-cta" id="zbPrint">Yazdır</button><button type="button" class="fam-cta" id="zbShare">Paylaş</button><button type="button" class="fam-cta ghost" id="zbClose">Kapat</button></div></div>`;
  el.style.display = "flex"; document.getElementById("zbClose").onclick = () => { el.style.display = "none"; }; document.getElementById("zbPrint").onclick = () => { try{ window.print(); }catch(e){} }; document.getElementById("zbShare").onclick = () => dlSertPaylas(B); }
function dlYukle(src){ return new Promise(r => { if(!src){ r(null); return; } const im = new Image(); im.onload = () => r(im); im.onerror = () => r(null); im.src = src; }); }
async function dlSertPaylas(B){ try{ const W = 1400, H = 1000, c = document.createElement("canvas"); c.width = W; c.height = H; const x = c.getContext("2d");
    x.fillStyle = "#FFFDF6"; x.fillRect(0, 0, W, H); x.strokeStyle = "#F4C64F"; x.lineWidth = 34; x.strokeRect(17, 17, W - 34, H - 34); x.strokeStyle = "#D79A12"; x.lineWidth = 5; x.strokeRect(52, 52, W - 104, H - 104);
    const z = await dlYukle((() => { try{ const p = zihniPose("cheer"); return p ? p.u : null; }catch(e){ return null; } })()); if(z){ const h = 190, w = h * z.width / z.height; x.drawImage(z, (W - w) / 2, 80, w, h); }
    x.textAlign = "center"; x.fillStyle = "#8A6400"; x.font = "800 30px system-ui, sans-serif"; x.fillText("ZİHİN ATÖLYESİ", W / 2, 320);
    x.fillStyle = "#0A3C5F"; x.font = "900 62px system-ui, sans-serif"; x.fillText(B.h, W / 2, 400);
    x.fillStyle = "#B5470F"; x.font = "900 64px system-ui, sans-serif"; x.fillText(B.ad, W / 2, 500);
    x.fillStyle = "#3A2A00"; x.font = "600 34px system-ui, sans-serif"; const words = B.m.split(" "); let line = "", y = 585; words.forEach(w => { const t = line ? line + " " + w : w; if(x.measureText(t).width > W - 300){ x.fillText(line, W / 2, y); y += 48; line = w; } else line = t; }); if(line) x.fillText(line, W / 2, y);
    x.fillStyle = "#8A6400"; x.font = "800 30px system-ui, sans-serif"; x.fillText(B.tarih, W / 2, H - 110);
    const blob = await new Promise(r => c.toBlob(r, "image/png")); if(!blob) return; const ad = `Zihin-Atolyesi-${B.h.replace(/[^A-Za-zÇĞİÖŞÜçğıöşü0-9]+/g, "-")}.png`;
    try{ const f = new File([blob], ad, { type:"image/png" }); if(navigator.canShare && navigator.canShare({ files:[f] })){ await navigator.share({ files:[f], title: B.h }); return; } }catch(e){ if(e && e.name === "AbortError") return; }
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = ad; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); }catch(e){ console.error(e); } }
/* kazanma kartı: en çok 1,6 sn, dokunmayı engellemez; aynı anda birden çok ödül tek kartta */
function dlKart(Y){ try{ if(!Y || !Y.length) return; let c = document.getElementById("dlKart"); if(c) c.remove(); const y = Y[0], ic = y.tur === "kupa" ? dlKupaHTML(y.id, true) : y.tur === "tas" ? dlTasHTML(y.id, y.v) : `<span class="dl-kp">${DL_BELGE_SVG}</span>`;
    c = document.createElement("div"); c.id = "dlKart"; c.setAttribute("role", "status"); c.innerHTML = `<span class="dk-ic">${ic}</span><span class="dk-t"><b>${escHTML(y.t)}</b>${Y.length > 1 ? `<small>+${Y.length - 1} ödül daha · Dolabım'da</small>` : `<small>Dolabım'a kondu</small>`}</span>`;
    document.body.appendChild(c); requestAnimationFrame(() => c.classList.add("on")); setTimeout(() => { c.classList.remove("on"); setTimeout(() => c.remove(), 350); }, 1600); }catch(e){} }
/* oyun sonu: "Dolabıma bak" düğmesi, yakın hedef satırı, kazanma kartı */
(function dlOyunSonu(){ try{ const R0 = showGameReward; showGameReward = function(o){ const r = R0.apply(this, arguments);
  try{ const card = document.getElementById("grCard"), Y = window.__dlYeni || [], yk = window.__dlYakin; window.__dlYeni = []; window.__dlYakin = null;
    if(card && yk && !Y.length){ card.insertAdjacentHTML("beforeend", `<div class="gr-line gx dl-yakin"><svg viewBox="0 0 24 24" fill="none" stroke="#2E546F" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="4"/></svg>Yakın hedef · ${escHTML(yk)}</div>`); document.getElementById("gameReward").classList.toggle("many", card.children.length > 4); }
    let b = document.getElementById("grDolap"); if(b) b.remove();
    if(Y.length){ b = document.createElement("button"); b.type = "button"; b.id = "grDolap"; b.className = "gr-btn ghost gr-dolap"; b.innerHTML = `${DL_KUPA_SVG}<span>Dolabıma bak</span>`; b.onclick = () => { try{ sfx("pop"); }catch(e){} dlAc("", window.gxReturnTo === "all" ? "ag" : "ada"); };
      if(card){ card.appendChild(b); document.getElementById("gameReward").classList.toggle("many", card.children.length > 4); } setTimeout(() => dlKart(Y), 700); } }catch(e){}
  return r; }; }catch(e){} })();
/* girişler: Ödüller, Tüm Oyunlar, Testler, test sonucu, ana sayfa */
/* KURAL (kupa ve taş düğmeleri belirgin, 2026-12-10 f; kullanıcı kararı — "Zihin Adaları, Tüm Oyunlar ve Testler'de kupa ve taş düğmesi görünsün, sayfaya göre belirgin olsun; Tüm Oyunlar ve Testler'de Zihni'yi giydir çıkarılsın"): Zihin Adaları'nın üst sayaçlarında (gün ve dakikanın yerine) kupa ve taş düğmesi; Tüm Oyunlar, Testler ve test sonucunda büyük, altın zeminli tek düğmede kupa ve taş sayısı; hepsi Dolabım'ı açar. Tüm Oyunlar ve Testler'den (ve Tüm Oyunlar'daki oyunun sonundan) açılan Dolabım'da "Zihni'yi giydir" yoktur; Zihni'nin dolabı Zihin Adaları'ndadır */
function dlIcKupa(){ const u = dlImg("kupalar", "ilkadim"); return u ? `<img src="${u}" alt="">` : DL_KUPA_SVG; }
function dlIcTas(){ const u = dlImg("taslar", "kavram"); return u ? `<img src="${u}" alt="">` : dlGemSVG("#5CC3E8"); }
function dlStatBtns(){ let s = { k:0, t:0 }; try{ s = dlSay(); }catch(e){} return `<button type="button" class="it-st dl-st k" data-dlac="" data-dlkaynak="ada" aria-label="Dolabım: ${s.k} kupa">${dlIcKupa()}<b>${s.k}</b><small>kupa</small></button><button type="button" class="it-st dl-st t" data-dlac="" data-dlkaynak="ada" aria-label="Dolabım: ${s.t} taş">${dlIcTas()}<b>${s.t}</b><small>taş</small></button>`; }
function dlTopBtn(){ const s = dlSay(); return `<button type="button" class="dl-top" data-dlac="" data-dlkaynak="ag" aria-label="Dolabım: ${s.k} kupa, ${s.t} taş"><span class="dt-p">${dlIcKupa()}<b>${s.k}</b><small>kupa</small></span><span class="dt-p">${dlIcTas()}<b>${s.t}</b><small>taş</small></span></button>`; }
function dlTopKoy(scrId){ try{ const sc = document.getElementById(scrId); if(!sc || sc.style.display === "none") return; const tb = scrId === "testResultScreen" ? sc.querySelector(".tr-btns") : null; if(tb){ if(!tb.querySelector(".dl-top")) tb.insertAdjacentHTML("beforeend", dlTopBtn()); return; }   /* test sonucunda düğme alttaki (yatayda sağ üstteki) düğme satırındadır; üst çubukta Testlere dön ile çakışırdı */ const top = sc.querySelector(".ag-top"); if(!top || top.querySelector(".dl-top")) return; const tt = top.querySelector(".ag-tt"); if(tt) tt.insertAdjacentHTML("afterend", dlTopBtn()); else top.insertAdjacentHTML("beforeend", dlTopBtn()); }catch(e){} }
(function dlGirisler(){ try{
  const A0 = showAllGames; showAllGames = function(){ const r = A0.apply(this, arguments); dlTopKoy("allGamesScreen"); return r; };
  const T0 = showTests; showTests = function(){ const r = T0.apply(this, arguments); dlTopKoy("testsScreen"); return r; };
  const TR = showTestResult; showTestResult = function(rec){ const r = TR.apply(this, arguments); try{ const g = gxGet(), Y = []; dlKazan(g, null, Y); gxSave(g); dlTopKoy("testResultScreen"); if(Y.length){ const b = document.querySelector("#testResultScreen .dl-top"); if(b) b.classList.add("yeni"); setTimeout(() => dlKart(Y), 600); } }catch(e){} return r; };
  const O0 = odCiz; odCiz = function(){ const r = O0.apply(this, arguments); try{ const p = document.querySelector("#odulSheet .od-pills"); if(p && !p.querySelector(".dl-od-ac")){ const s = dlSay(); p.insertAdjacentHTML("beforeend", `<button type="button" class="od-pill dl-od-ac" data-dlac="" data-dlkaynak="ada">${DL_KUPA_SVG}<b>${s.k}</b> kupa · <b>${s.t}</b> taş · Dolabım</button>`); } }catch(e){} return r; };
}catch(e){} })();
document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-dlac]"); if(!b) return; e.stopPropagation(); e.preventDefault(); try{ sfx("pop"); }catch(x){} dlAc(b.dataset.dlac || "", b.dataset.dlkaynak || ""); }, true);
/* Aile sayfası › Bu hafta › Oyun ödülleri: dolabın özeti ve son kazanılan ödül */
function dlSon(D){ const L = []; Object.keys(D.kupa || {}).forEach(id => { const k = DL_KUPA.find(x => x.id === id); if(k) L.push([D.kupa[id], `${k.nm} kupası`]); }); Object.keys(D.tas || {}).forEach(id => { const o = D.tas[id], isl = GAME_ISLANDS.find(i => i.id === id); if(o && o.v >= 0) L.push([o.t, `${isl ? isl.name.replace(/ Adası$/, "") : ""} taşı (${DL_TAS_HAL[o.v].toLocaleLowerCase("tr")})`]); });
  Object.keys(D.ser || {}).forEach(k => { const o = D.ser[k], nm = k.indexOf("ada_") === 0 ? "Ada Ustası" : k.indexOf("test_") === 0 ? "Test Tamamlama" : k.indexOf("gel_") === 0 ? "Gelişim" : "Ayın Emeği"; L.push([o.t, `${nm} sertifikası`]); });
  L.sort((a, b) => String(b[0]).localeCompare(String(a[0]))); return L.length ? `${L[0][1]} · ${dlTarih(L[0][0])}` : null; }
function dlHaftaSatir(){ const c = document.getElementById("odHafta"); if(!c || c.querySelector(".dl-hf")) return; let ad = ""; try{ ad = famProfile(); }catch(e){ return; } if(!ad) return;
  const P = currentPlayerName; let s = { k:0, t:0 }, son = null; try{ currentPlayerName = ad; s = dlSay(); son = dlSon(gxGet().dl || {}); }catch(e){} finally{ currentPlayerName = P; }
  c.insertAdjacentHTML("beforeend", `<div class="dl-hf"><div class="dl-hf-t">${DL_KUPA_SVG}<span><b>${s.k}</b> kupa · <b>${s.t}</b> taş${son ? `<small>Son: ${escHTML(son)}</small>` : ""}</span></div><button type="button" class="fam-cta ghost" data-dlac="${escHTML(ad)}">Dolabını aç</button></div>`); }
(function dlHafta(){ try{ const W0 = showWeek; showWeek = function(){ const r = W0.apply(this, arguments); try{ dlHaftaSatir(); }catch(e){} return r; }; }catch(e){} })();
