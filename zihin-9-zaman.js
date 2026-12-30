/* Zihin Atölyesi — zihin-9-zaman.js (10/10): Sıra ve Zaman alanı. Dosyalar zihin-atolyesi.html'de sırayla yüklenir; bu dosya en sondadır ve önceki dosyalardaki tablolara (EXERCISES, CATEGORIES, NEW_MT, GAME_ISLANDS …) ekleme yapar. */
/* KURAL (Sıra ve Zaman alanı, 2026-11-30; kullanıcı kararı — yeni alanlar planı, 1. alan): Sıralı Düşünme grubunda, Ardıl İşlemleme'den sonra 12. alan. Hiçbir sayfası başka alanla ortak değildir;
   uyarlamalar aynı oyun mantığıyla ama bu alana özel içerik ve yönergeyle kurulur (aynı oyun tarzı en fazla bir kez uyarlanır). Dört bölüm: Olay Sırası · Zaman Kavramı · Yönerge ve Anlatı · Yön ve Kod.
   Hedef 24 sayfa; 30 Kasım 2026 g sürümünden beri 24 sayfanın tamamı var (c: Sonra Ne Olur?, d: Hikâyenin Sonu ve Resimlerle Hikâye Anlat, e: Kim Önce Geldi? ve Yön Tarifi, g: Büyüme Sırasıyla Dokun ve Önce Sonra Aynı Anda alanın sonuna eklendi) görselleri gelince alanın sonuna eklenir. Saat Okuma, Bağlacı Seç ve Kodu Kısalt okul öncesinde yoktur.
   Bütün sayfalar dokunmalıdır, kendiliğinden puanlanır; Tüm Oyunlar'da "Zaman Oyunları" satırı ve Zihin Adaları'nda Zaman Adası olarak da yer alır. Resimler zihin-gorsel-7.js (SZ_IMAGES). */

const SZ_CAT = "sira-zaman";
const szSrc = (k) => { try{ return (typeof SZ_IMAGES !== "undefined" && SZ_IMAGES && SZ_IMAGES[k]) || (typeof SIRA_IMG !== "undefined" && SIRA_IMG && SIRA_IMG[k]) || (typeof GUN_IMG !== "undefined" && GUN_IMG && GUN_IMG[k]) || (typeof NS_IMG !== "undefined" && NS_IMG && NS_IMG[k]) || (typeof IS_IMG !== "undefined" && IS_IMG && IS_IMG[k]) || (typeof NS2_IMG !== "undefined" && NS2_IMG && NS2_IMG[k]) || ""; }catch(e){ return ""; } };   /* sıralı hikâyeler (st_…) 12. paketten gelir */
const szPic = (k) => skImg(szSrc(k));
const szCap = (s) => s ? s.charAt(0).toLocaleUpperCase("tr-TR") + s.slice(1) : s;
const szToy = (k) => { try{ return (typeof TOY_IMAGES !== "undefined" && TOY_IMAGES && TOY_IMAGES[k]) || ""; }catch(e){ return ""; } };
const szLblPic = (src, lbl) => `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;height:100%"><div style="flex:1 1 auto;min-height:0;width:100%">${skImg(src)}</div><b style="font-size:14px;line-height:1.1">${lbl}</b></div>`;

/* Günlük akış resimleri: aynı çocuk, gün boyu. g = kesin sıra grubu — yalnız farklı gruptaki resimler sıralanır (aynı gruptakilerin sırası aileden aileye değişir: diş, giyinme, kahvaltı) */
const SZ_R = [
  { k:"r1", g:0, ad:"uyanıyor", d:0, p:"sabah" }, { k:"r2", g:1, ad:"dişlerini fırçalıyor", d:1, p:null, bel:true }, { k:"r3", g:1, ad:"giyiniyor", d:1, p:null, bel:true }, { k:"r4", g:1, ad:"kahvaltı ediyor", d:2, p:"sabah" },
  { k:"r5", g:2, ad:"servise biniyor", d:null, p:"sabah" }, { k:"r6", g:3, ad:"sınıfta resim yapıyor", d:2, p:null }, { k:"r7", g:3, ad:"okulda öğle yemeği yiyor", d:2, p:"öğle" }, { k:"r8", g:3, ad:"kaydıraktan kayıyor", d:0, p:null },
  { k:"r9", g:4, ad:"akşam yemeği yiyor", d:2, p:"akşam" }, { k:"r10", g:4, ad:"banyo yapıyor", d:2, p:null }, { k:"r11", g:5, ad:"yatmadan kitap okuyor", d:2, p:"gece" }, { k:"r12", g:6, ad:"uyuyor", d:3, p:"gece" } ];
/* KURAL (zamanı belli kareler, 2026-12-29 c; kullanıcı 14 kare gönderdi — "yeni resimler lazımsa isteyebilirsin"): her karede günün bölümü gökyüzünden okunur (doğan güneş / tepedeki güneş / batan güneş / ay). On ikisi günlük akışa da girer (g = sıra grubu);
   çiçek sulama ve parkta sandviç yalnız günün bölümü sorularında yer alır (günün akışındaki yeri belli değildir). Paket (GUN_IMG, 16. paket) inmeden bu kareler hiçbir soruda seçilmez. Süre oyununa ayrı listeyle (SZ_DUR_EK) girerler */
const SZ_R_EK = [ { k:"gz_perde", g:0, ad:"perdeyi açıyor", p:"sabah" }, { k:"gz_dis_sabah", g:1, ad:"sabah dişlerini fırçalıyor", p:"sabah" }, { k:"gz_yuz", g:1, ad:"yüzünü yıkıyor", p:"sabah" }, { k:"gz_giyin", g:1, ad:"okul için giyiniyor", p:"sabah" },
  { k:"gz_okula", g:2, ad:"okula gidiyor", p:"sabah" }, { k:"gz_top", g:3, ad:"okul bahçesinde top oynuyor", p:"öğle" }, { k:"gz_donus", g:4, ad:"okuldan eve dönüyor", p:"akşam" }, { k:"gz_baba", g:4, ad:"babasıyla eve yürüyor", p:"akşam" },
  { k:"gz_gunbatimi", g:4, ad:"gün batımını izliyor", p:"akşam" }, { k:"gz_dis_gece", g:5, ad:"yatmadan dişlerini fırçalıyor", p:"gece" }, { k:"gz_ay", g:5, ad:"pencereden ayı izliyor", p:"gece" }, { k:"gz_opucuk", g:6, ad:"iyi geceler öpücüğü alıyor", p:"gece" } ];
const SZ_PART_EK = [ { k:"gz_cicek", p:"öğle" }, { k:"gz_sandvic", p:"öğle" } ];
let szEkTamam = false;
function szEkInit(){ if(szEkTamam || typeof GUN_IMG === "undefined" || !GUN_IMG) return; szEkTamam = true; SZ_R_EK.forEach(r => { if(GUN_IMG[r.k] && !SZ_R.some(x => x.k === r.k)) SZ_R.push(r); }); }
const szPartRes = (part) => { szEkInit(); return SZ_R.filter(x => x.p === part).concat(SZ_PART_EK.filter(x => x.p === part && szSrc(x.k))); };
/* KURAL (üç kareli günlük iş dizileri, 2026-12-29 c; kullanıcı dört dizinin resmini gönderdi — el yıkama, çorap–ayakkabı, resim yapma, sandviç): iki–üç kare isteyen sıra sorularında (Hangisi Önce, Eksik Kare, Yanlış Yerdeki Kare, Tarif Sırası, Hikâyeyi Sırala) 11 hikâyeyle aynı desteden gelir; Hikâyenin Sonu'nda son kareleri sorulur. Dört–beş kareli şeritlere girmez */
/* KURAL (on günlük iş dizisi, 2026-12-30 b; kullanıcı altı dizinin resmini gönderdi — Yanlış Yerdeki Kare Başlangıç'ta yalnız dört dizi dönüyordu): diş fırçalama, süt içme, yatak toplama, çanta hazırlama, oyuncak toplama, elma yeme
   dizileri (IS_IMG, 17. paket) öteki dört diziyle aynı desteden gelir; paket inmeden seçilmezler */
const SZ_MINI = [["gi_el","El Yıkama"],["gi_ayk","Ayakkabı Giyme"],["gi_resim","Resim Yapma"],["gi_snd","Sandviç"],["gi_dis","Diş Fırçalama"],["gi_sut","Süt İçme"],["gi_yatak","Yatak Toplama"],["gi_canta","Çanta Hazırlama"],["gi_oyuncak","Oyuncak Toplama"],["gi_elma","Elma Yeme"]].map(([k, ad]) => ({ id: k, ad, fr: [1, 2, 3].map(i => k + i), dongu: k === "gi_yatak" || k === "gi_oyuncak" }));
/* dongu: toplama işleri döngüdür (toplu → dağılır → yeniden toplanır): Yanlış Yerdeki Kare'de sorulmaz — "toplu yatak, dağınık yatak, düzeltiyor" da doğru bir sıradır, yanlış kare belli olmaz (günlük akıştaki döngü kuralının aynısı, 2026-12-30 b) */
const szMiniler = () => SZ_MINI.filter(st => st.fr.every(k => szSrc(k)));
/* KURAL (zamanı belirsiz kare sorulmaz, 2026-12-29 b; kullanıcı — "Günün Bölümleri'nde mantık hataları var: diş fırçalama; çorabı giyiyor mu çıkarıyor mu? Buna benzer oyunları gözden geçir"): diş fırçalama (sabah da, gece de yapılır) ve yatakta çorap (giyiyor mu, çıkarıyor mu belli değil) kareleri "bel" işaretlidir — günün bölümü sorulmaz (Günün Bölümleri), sıra sorularında yer almaz (Hangisi Önce, Eksik Kare, Yanlış Yerdeki Kare, Tarif Sırası) ve Ne Zaman Yaparız'da çeldirici olmaz (gece de yapılabilen iş "yatmadan önce" sorusunda yanlış sayılmaz). Yatmadan kitap okuma karesi (pencerede ay) gece sayılır. Zamanı açıkça gösteren yeni kareler gelince havuza eklenir */
const szR = (k) => SZ_R.find(r => r.k === k);
function szRoutinePick(k, minGap){ szEkInit(); for(let g = 0; g < 300; g++){ const gs = shuffleArray([0, 1, 2, 3, 4, 5, 6]).slice(0, k).sort((a, b) => a - b); if(minGap && gs.some((x, i) => i && x - gs[i - 1] < minGap)) continue; const it = gs.map(x => randomItem(SZ_R.filter(r => r.g === x && !r.bel)));
    if(it.some(r => r.k === "gz_okula") && it.some(r => r.k === "gz_donus")) continue;   /* okula gidiş ile okuldan dönüş (ikisi de çantayla yürüyor) aynı soruda yan yana gelmez (2026-12-29 c) */
    if(it.some(r => r.k === "r1") && it.some(r => r.k === "r3")) continue;   /* uyanma ve giyinme resimleri birbirine çok benzer: aynı soruda yan yana gelmez */
    return it; } return [szR("r1"), szR("r5"), szR("r9"), szR("r12")].slice(0, k); }

/* ===================== OLAY SIRASI ===================== */
/* --- Hangisi Önce? (Oluş Sırası mantığından uyarlama): günün iki–dört anı; önce / sonra / en önce / en son olanı seç --- */
const SZ_FIRST = { pre:{ k:[2, 2, 3], ask:[["önce"], ["önce","sonra"], ["ilk","son"]] }, post:{ k:[2, 3, 4], ask:[["önce","sonra"], ["ilk","son"], ["ilk","son"]] } };
const SZ_ASKTX = { "önce":"Hangisi <b>önce</b> olur?", "sonra":"Hangisi <b>sonra</b> olur?", "ilk":"Hangisi <b>en önce</b> olur?", "son":"Hangisi <b>en son</b> olur?" };
/* KURAL (Sıra ve Zaman: kaynaklar döner, resimler oyun içinde yinelenmez, 2026-12-29 b; kullanıcı — "Hangisi Önce oyununun varyasyonları çok sığ, çeşitlendir", "Tarif Sırası'nda aynı resimler geliyor, aynı oyun içinde bile ezberleyebilir", "Eksik Kare ve benzer oyunların varyasyonlarına bak; genel olarak bu ve benzeri oyunlarda varyasyon sorunu var, kural olarak ekle"): sıra soran oyunlar (Hangisi Önce, Eksik Kare, Yanlış Yerdeki Kare, Tarif Sırası) yalnız günlük akışın 12 karesinden beslenmez. Bir oyunun soruları kaynaklar arasında DÖNER: günlük akış · dört kareli hikâyeler (beş Sıra ve Zaman hikâyesi + altı sıralı hikâye: çadır, limonata, gökkuşağı, düşen diş, kuş yuvası, berber) · Hangisi Önce'de ayrıca önce–sonra çiftleri (dondurma → erir, top → cam çatlar, çorap → ayakkabı …) ve balon dizisi. Hikâyeler desteden çekilir (hepsi gelmeden biri yinelenmez); günlük akışta o oyunda daha az görünmüş kareler seçilir; bir oyunda aynı resim iki soruda gelmez (kaynak yettikçe) ve aynı soru iki kez sorulmaz. GENEL KURAL: resimle sorulan her oyunda bir oturumun soruları en az iki ayrı kaynaktan / takımdan beslenir ve aynı resim art arda iki soruda gelmez; havuz buna yetmiyorsa görsel istenir */
const SZ_EKH = [["cadir","Çadır"],["limon","Limonata"],["gokkusagi","Gökkuşağı"],["dis","Düşen Diş"],["yuva","Kuş Yuvası"],["berber","Berber"]].map(([k, ad]) => ({ id: k, ad, fr: [1, 2, 3, 4].map(i => "st_" + k + i) }));
const szHikayeler = () => { try{ return szStoryOk().concat(SZ_EKH.filter(st => st.fr.every(k => szSrc(k)))); }catch(e){ return []; } };
function szKaynak(){ const H = szHikayeler(), hc = H.length ? mkCycle(H) : null, H3 = H.concat(szMiniler()), hc3 = H3.length ? mkCycle(H3) : null, say = {};   /* 2026-12-29 c: üç kareye kadar olan sorularda destede üç kareli günlük iş dizileri de var */
  return { varH: H.length,
    hikaye: (L) => { if(!hc) return null; const st = (L <= 3 ? hc3 : hc)(), n = st.fr.length, tum = Array.from({length: n}, (_, i) => i), ix = L >= n ? tum : shuffleArray(tum).slice(0, L).sort((a, b) => a - b); return { st, items: ix.map(i => ({ k: st.fr[i], g: i })) }; },
    gun: (k, minGap) => { let en = null, enP = 1e9; for(let g = 0; g < 24; g++){ const it = szRoutinePick(k, minGap), pu = it.reduce((a, r) => a + (say[r.k] || 0), 0) + Math.random() * 0.5; if(pu < enP){ en = it; enP = pu; } } en.forEach(r => { say[r.k] = (say[r.k] || 0) + 1; }); return en; } }; }
const SZ_ONCE_CIFT = () => szNedenler().map(c => [c[0], c[1]]).concat([["corap","ayakkabi"], ["balon_sisir","balon_oyna"]]).filter(c => szSrc(c[0]) && szSrc(c[1]));
const SZ_BALON = { id:"balon", ad:"Balon", fr:["balon_sisir","balon_oyna","igne_balon","balon_patlak"] };
function szFirstTrials(){ const t = yzT(), pre = isPre(), c = SZ_FIRST[pre ? "pre" : "post"], k = c.k[t], ac = mkCycle(c.ask[t]), N = YZ_N(), out = [], sig = new Set(), kul = new Set(), KY = szKaynak();
  const cc = mkCycle(SZ_ONCE_CIFT()), tur = mkCycle(k === 2 ? ["gun","hik","cift","hik"] : ["gun","hik"]), balonOk = SZ_BALON.fr.every(x => szSrc(x));
  for(let g = 0; g < 600 && out.length < N; g++){ const ty = tur(); let it;
    if(ty === "gun") it = KY.gun(k, pre && t === 0 ? 2 : 1).map(r => ({ k: r.k }));
    else if(ty === "cift"){ const p = cc(); if(!p) continue; it = p.map(x => ({ k: x })); }
    else { const SP = balonOk && Math.random() < 0.12 ? { items: shuffleArray([0, 1, 2, 3]).slice(0, k).sort((a, b) => a - b).map(i => ({ k: SZ_BALON.fr[i] })) } : KY.hikaye(k); if(!SP) continue; it = SP.items; }
    if(g < 400 && it.some(r => kul.has(r.k))) continue;   /* bir oyunda aynı resim iki soruda gelmez */
    const ask = ac(), key = it.map(r => r.k).sort().join(",") + ask; if(sig.has(key)) continue; sig.add(key); it.forEach(r => kul.add(r.k));
    const ans = ask === "önce" || ask === "ilk" ? 0 : k - 1, q = SZ_ASKTX[ask];
    out.push(qzMake("", it.map(r => szPic(r.k)), ans, { prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: pre, szAns: it[ans].k, szKay: ty })); }
  return out; }

/* Dört kareli hikâyeler (kullanıcının gönderdiği görseller, 30 Kasım 2026, c–d sürümleri): kareler kesin sıralıdır (g = karenin sırası). Eksik Kare ve Yanlış Yerdeki Kare'de günlük akışla dönüşümlü,
   Hikâyenin Sonu ve Resimlerle Hikâye Anlat'ta kullanılır. Doğum Günü hikâyesi 2026-12-01 j'de dört karesiyle eklendi (balon asıyor, mumları üflüyor, pastayı kesiyor — mumlar sönmüş, pasta yiyor; yeme karesi yanan mumlu pasta görünmeyecek biçimde kesildi) */
const SZ_STORY = [ { id:"kale", ad:"Kumdan Kale", fr:["kale_1","kale_2","kale_bitti","kale_dalga"] }, { id:"ucurtma", ad:"Uçurtma Ağaca Takıldı", fr:["ucurtma_1","ucurtma_2","ucurtma_3","ucurtma_4"] },
  { id:"balik", ad:"İlk Balık", fr:["balik_1","balik_2","balik_3","balik_4"] }, { id:"ayicik", ad:"Kayıp Ayıcık", fr:["ayicik_1","ayicik_2","ayicik_3","ayicik_4"] },
  { id:"dogum", ad:"Doğum Günü", fr:["dg_balon","dg_ufle","dg_kes","dg_ye"] } ];
const szStoryOk = () => SZ_STORY.filter(st => st.fr.every(k => szSrc(k)));
function szStoryPick(L, st){ st = st || randomItem(szStoryOk()); if(!st) return null; const ix = L >= 4 ? [0, 1, 2, 3] : shuffleArray([0, 1, 2, 3]).slice(0, L).sort((a, b) => a - b); return { st, items: ix.map(i => ({ k: st.fr[i], g: i })) }; }

/* --- Eksik Kare: günün akışı kare kare; boş karenin yerine gelen resmi seç. Çeldiriciler boşluğun öncesinden ya da sonrasından (tek doğru cevap) --- */
const SZ_MISS = { pre:{ L:[3, 3, 4], k:[2, 3, 3] }, post:{ L:[4, 4, 5], k:[3, 4, 4] } };
function szStripHtml(items, gap){ return `<div class="sz-strip" style="display:flex;gap:6px;justify-content:center;max-width:470px;margin:0 auto">${items.map((r, i) => i === gap
  ? `<div class="wm-card" style="flex:0 1 84px;aspect-ratio:1/1;min-width:0;padding:3px;box-sizing:border-box;border-style:dashed;border-color:#F5A524;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900;color:#B35C00">?</div>`
  : `<div class="wm-card" style="flex:0 1 84px;aspect-ratio:1/1;min-width:0;padding:3px;box-sizing:border-box">${szPic(r.k)}</div>`).join("")}</div>`; }
function szMissTrials(){ const t = yzT(), c = SZ_MISS[isPre() ? "pre" : "post"], L = c.L[t], K = c.k[t], N = YZ_N(), out = [], sig = new Set(), kul = new Set(), mc = mkCycle(Array.from({length: L}, (_, i) => i)), KY = szKaynak();
  const srcC = mkCycle(L <= 4 && KY.varH >= 2 ? ["s","r","s"] : ["r"]);   /* kaynaklar döner kuralı: hikâyeler (11) ve günlük akış dönüşümlü; hikâye desteden */
  for(let g = 0; g < 600 && out.length < N; g++){ const src = srcC(), SP = src === "s" ? KY.hikaye(L) : null, it = SP ? SP.items : KY.gun(L, 1), m = mc(), lo = m ? it[m - 1].g : -1, hi = m < L - 1 ? it[m + 1].g : 7, right = it[m];
    if(g < 400 && it.some(r => kul.has(r.k))) continue;   /* bir oyunda aynı resim iki soruda gelmez */
    const dis = SP ? shuffleArray(szHikayeler().concat(szMiniler()).filter(st => st !== SP.st).flatMap(st => st.fr)).filter(k => g >= 400 || !kul.has(k)).slice(0, K - 1).map(k => ({ k }))
      : shuffleArray(SZ_R.filter(r => (r.g < lo || r.g > hi) && !r.bel && !it.includes(r))).slice(0, K - 1); if(dis.length < K - 1) continue;
    const key = it.map(r => r.k).join(",") + m; if(sig.has(key)) continue; sig.add(key); it.forEach(r => kul.add(r.k));
    out.push(qzMake(szStripHtml(it, m), [right].concat(dis).map(r => szPic(r.k)), 0, { prompt:"Boş kareye <b>hangi resim</b> gelir?", say:"Boş kareye hangi resim gelir?", raw:true, szAns: right.k, szKay: src })); }
  return out; }

/* --- Yanlış Yerdeki Kare: sıralı karelerden biri yanlış yere konmuştur; ona dokun. Tek doğru cevap denetlenir (yalnız o kare çıkarılınca sıra düzelir) --- */
/* KURAL (Yanlış Yerdeki Kare 3 – 4 – 5 resim, kolay resimler, 2026-12-30 a; kullanıcı: "zorluk aşamalarında 3-4-5 resimli olsun, resim seçimleri biraz daha kolay olsun"): okul öncesinde şerit 3 – 4 – 5 karedir (önceden 4 – 4 – 5).
   Başlangıç'ta sırası kendiliğinden belli olan üç kareli günlük iş dizileri sorulur (el yıkama, ayakkabı giyme, resim yapma, sandviç); bilinmeyen bir hikâyenin ya da günün üç karesi Başlangıç'ta sorulmaz.
   Orta'da dört kareli hikâyeler ile günlük akış, Zor'da beş kareli günlük akış gelir. Yanlış yerdeki kare yerinden en az iki sıra uzağa konur (önceden de öyleydi).
   Günlük akışta ilk kare sona ya da son kare başa alınmaz: gün döngüdür — "gece, sabah, öğle" de (önceki gece), "öğle, gece, sabah" da (ertesi sabah) doğru bir sıradır, yanlış kare belli olmaz */
const SZ_WP = { pre:[3, 4, 5], post:[4, 5, 5] };
function szWpTrials(){ const t = yzT(), L = SZ_WP[isPre() ? "pre" : "post"][t], N = YZ_N(), out = [], sig = new Set();
  const sortedWithout = (a, i) => { const b = a.filter((_, j) => j !== i); return b.every((x, j) => !j || b[j - 1].g < x.g); };
  const KY = szKaynak(), kul = new Set(), M = szMiniler().filter(x => !x.dongu), mc = M.length ? mkCycle(M) : null, kolay = L === 3, srcC = mkCycle(kolay ? (mc ? ["m"] : KY.varH ? ["s"] : ["r"]) : L <= 4 && KY.varH ? ["s","r","s"] : ["r"]);   /* kaynaklar döner kuralı */
  for(let g = 0; g < 1800 && out.length < N; g++){ const j0 = Math.floor(Math.random() * L), p0 = Math.floor(Math.random() * L); if(p0 === j0 || Math.abs(p0 - j0) < 2) continue;   /* yer önce seçilir: tutmayan zar desteden kaynak harcamaz (aynı dizi bir oyunda iki kez gelmesin) */
    const src = srcC(), mn = src === "m" ? mc() : null, SP = mn ? { st: mn, items: mn.fr.map((k, i) => ({ k, g: i })) } : src === "s" ? KY.hikaye(L) : null, it = SP ? SP.items : KY.gun(L, kolay ? 2 : 1), j = j0, p = p0; if(g < 1000 && it.some(r => kul.has(r.k))) continue; if(!SP && L > 3 && Math.abs(p - j) === L - 1) continue;   /* günlük akışta döngü kayması sorulmaz */
    const arr = it.slice(); const [x] = arr.splice(j, 1); arr.splice(p, 0, x); const ok = arr.map((_, i) => sortedWithout(arr, i)); if(ok.filter(Boolean).length !== 1 || !ok[p]) continue;
    const key = arr.map(r => r.k).join(","); if(sig.has(key)) continue; sig.add(key); it.forEach(r => kul.add(r.k)); out.push({ items: arr, bad: p, lbl: mn ? "iş sırası" : SP ? "hikâye" : "günün akışı", szKay: mn ? "mini" : SP ? "hik" : "gun" }); }
  return out; }
function szWpRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), L = tr.items.length, Hh = yzFit(isLs, H) - 30, g = 8;
  /* KURAL (Yanlış Yerdeki Kare boyu, 2026-11-30): kareler tek sırada ya da (daha büyük çıkıyorsa) iki sırada dizilir; okuma sırası her karenin köşesindeki numarayla belli olur */
  let best = null; [L, Math.ceil(L / 2)].forEach(cols => { const rows = Math.ceil(L / cols), s = Math.min((W - 4 - (cols - 1) * g) / cols, (Hh - (rows - 1) * g) / rows, 150 * tabletScale()); if(!best || s > best.s + 4) best = { cols, s }; });
  const s = Math.floor(Math.max(54, best.s));
  const row = `<div style="display:grid;grid-template-columns:repeat(${best.cols}, ${s}px);gap:${g}px;justify-content:center">${tr.items.map((r, i) => { const mk = st.phase === "fb" ? (i === tr.bad ? " ok" : i === st.pick ? " bad" : "") : ""; return `<div class="wm-pic${mk}" data-mt="${i}" style="width:${s}px;height:${s}px;padding:4px;box-sizing:border-box;position:relative">${szPic(r.k)}<span style="position:absolute;left:4px;top:4px;min-width:22px;height:22px;border-radius:11px;background:#1F3A5C;color:#fff;font-size:13px;font-weight:900;display:flex;align-items:center;justify-content:center;pointer-events:none">${i + 1}</span></div>`; }).join("")}</div>`;
  const info = st.phase === "fb" ? (st.pick === tr.bad ? "<b>Buldun!</b>" : "Yanlış yerdeki kare yeşil olan") : "<b>Yanlış yerdeki</b> resme dokun";
  return { info, body: dots + `<div style="font-size:13px;font-weight:800;color:var(--ink-soft);text-align:center;margin:0 0 6px">1'den ${L}'e: ${tr.lbl || "günün akışı"}</div>` + row }; }

/* --- Sonra Ne Olur? (Neden–Sonuç Eşleştir mantığından uyarlama, 30 Kasım 2026, c sürümü): bir olayın resmi; sonra ne olur? Orta ve Zor'da tersine de sorulur (bundan önce ne oldu?); okul sonrası Zor'da sonucun nedeni yazılı seçilir.
   Altı olay–sonuç çifti (kullanıcının gönderdiği görseller): dondurma güneşte → erir; top cama → cam çatlar; iğne balona → balon patlar; çamura atlar → çamurlu olur; çiçeği sular → çiçek açar; kedi kuleye → kule yıkılır */
const SZ_CAUSE = [ ["dondurma","dondurma_erimis","Dondurma güneşte kaldı"], ["top_cam","cam_catlak","Top cama çarptı"], ["igne_balon","balon_patlak","İğne balona battı"],
  ["camur_atla","camurlu","Çocuk çamura atladı"], ["sulama","cicek_acmis","Çiçek her gün sulandı"], ["kule_kedi","kule_yikik","Kedi kuleye çarptı"] ];
/* KURAL (neden – sonuç çiftleri yeni çizim, 2026-12-30 b; kullanıcı 12 çiftin resmini gönderdi): altı eski çift (eski çizim dili) yerini yeni çizimlerine bırakır, altı yeni olay eklenir (bardak, yağmur, mum, kardan adam, yumurta, tohum) — NS2_IMG, 18. paket.
   Sonra Ne Olur, Hangisi Önce, Önce – Sonra – Aynı Anda, Neden – Sonuç ve Sebebini Bul aynı 12 çifti kullanır (bir oyundaki değişiklik ötekileri de kapsar). Paket inmeden eski altı çift sürer. Balon artık iğneyle değil kaktüse değerek patlar */
const SZ_CAUSE_YENI = [ ["ns_dondurma1","ns_dondurma2","Dondurma güneşte kaldı"], ["ns_cam1","ns_cam2","Top cama çarptı"], ["ns_balon1","ns_balon2","Balon kaktüse değdi"], ["ns_camur1","ns_camur2","Çocuk çamura atladı"],
  ["ns_cicek1","ns_cicek2","Çiçek her gün sulandı"], ["ns_kule1","ns_kule2","Kedi kuleye çarptı"], ["ns_bardak1","ns_bardak2","Dirseği bardağa çarptı"], ["ns_yagmur1","ns_yagmur2","Yağmurda şemsiyesiz yürüdü"],
  ["ns_mum1","ns_mum2","Mumları üfledi"], ["ns_kardan1","ns_kardan2","Güneş kardan adamı ısıttı"], ["ns_yumurta1","ns_yumurta2","Yumurta elinden düştü"], ["ns_tohum1","ns_tohum2","Toprağa tohum ekti"] ];
const szNedenYeni = () => SZ_CAUSE_YENI.every(c => szSrc(c[0]) && szSrc(c[1]));
const szNedenler = () => szNedenYeni() ? SZ_CAUSE_YENI : SZ_CAUSE;
/* KURAL (karışabilecek olaylar birbirinin çeldiricisi olmaz, 2026-12-30 b): aynı öbekteki resimler aynı soruda soru – doğru cevap – çeldirici olarak karşılaşmaz, yoksa iki doğru cevap çıkar — müzik (radyo – dans, davul – dans),
   güneş (horoz – gün doğumu, gün batımı – sokak lambası: iki gökyüzü de alçak güneşli), yağmur (yağmur – şemsiye, yağmurda ıslanma, çamur, gökkuşağı hikâyesi), kar (kar – kardan adam, eriyen kardan adam, karda üşüme), bitki (çiçek sulama, tohum ekme) */
const SZ_OBEK = { muzik:["radyo","dans","aa_davul1","aa_davul2"], gunes:["horoz","gunes_dogus","aa_gunbatimi1","aa_gunbatimi2"], yagmur:["aa_yagmur1","aa_yagmur2","ns_yagmur1","ns_yagmur2","ns_camur1","ns_camur2","camur_atla","camurlu","st_gokkusagi1","st_gokkusagi2","st_gokkusagi3","st_gokkusagi4"],
  kar:["aa_kar1","aa_kar2","ns_kardan1","ns_kardan2","karda_montsuz","karda_usur"], bitki:["ns_cicek1","ns_cicek2","ns_tohum1","ns_tohum2","sulama","cicek_acmis"] };
const szObek = (k) => Object.keys(SZ_OBEK).find(g => SZ_OBEK[g].includes(k)) || "", szCakisir = (a, b) => { const x = szObek(a); return !!x && x === szObek(b); };
const SZ_AFTER = { pre:{ k:[2, 3, 3], dir:[["f"], ["f"], ["f","b"]] }, post:{ k:[3, 4, 4], dir:[["f"], ["f","b"], ["b","t","f"]] } };
/* KURAL (Sonra Ne Olur geniş kaynak, 2026-12-29 d; kullanıcı: "resimler dar, aynı resimler tekrar tekrar dönüyor"): sorular iki kaynaktan döner — 13 neden–sonuç çifti (altı eski + Neden–Sonuç oyununun yedi çifti) ile hikâyelerin ve günlük iş dizilerinin art arda kareleri (11 hikâye + 4 dizi + balon: 40'tan çok çift).
   Bir oyunda aynı çift ve aynı hikâye iki kez gelmez (kaynak yettikçe). Çeldiriciler sorunun kendi kaynağından gelir (iki resim dili karışmaz). Hikâye sorusunda Orta ve Zor'da çeldiricilerden biri aynı hikâyenin YANLIŞ zamandaki karesidir
   ("sonra ne olur?" → bir önceki kare; "önce ne oldu?" → bir sonraki kare): çocuk yalnız yere bakarak bulamaz. Daha sonraki / daha önceki kareler seçenek olmaz (onlar da "sonra" / "önce"dir, iki doğru cevap çıkar). "Bu neden oldu?" yalnız neden–sonuç çiftlerinde sorulur */
/* Neden–Sonuç oyunu için gönderilen yedi çift (NS_IMG, 15. paket) Sonra Ne Olur'da da sorulur: [önce, sonra, neden cümlesi] */
const SZ_CAUSE_EK = [ ["seker_yer","dis_agrir","Çok şeker yedi"], ["karda_montsuz","karda_usur","Karda montsuz dışarı çıktı"], ["sogan_soyar","goz_yasarir","Soğan soydu"], ["gec_yatar","sabah_uykulu","Gece geç yattı"],
  ["isik_kapatir","oda_kararir","Işığı kapattı"], ["boyali_el","duvarda_iz","Boyalı eliyle duvara dokundu"], ["sapka_ruzgar","sapka_ucar","Rüzgâr sert esti"] ];
function szAfterCift(){ const D = []; szHikayeler().concat(szMiniler(), [SZ_BALON]).forEach(st => { if(!st.fr.every(k => szSrc(k))) return; for(let k = 0; k + 1 < st.fr.length; k++){ if(st.id === "balon" && k > 0) break; D.push({ a: st.fr[k], c: st.fr[k + 1], g: st.id, st, k }); } }); return D; }
function szAfterTrials(){ const t = yzT(), pre = isPre(), c = SZ_AFTER[pre ? "pre" : "post"], K = c.k[t], dc = mkCycle(c.dir[t]), N = YZ_N(), out = [], sig = new Set(), kulG = new Set();
  const NED = szNedenler().map((it, i) => ({ a: it[0], c: it[1], g: "n" + i, ned: it[2], dil: szNedenYeni() ? 1 : 0 })).concat(SZ_CAUSE_EK.filter(it => szSrc(it[0]) && szSrc(it[1])).map((it, i) => ({ a: it[0], c: it[1], g: "e" + i, ned: it[2], dil: 1 }))), DIZ = szAfterCift(), nc = mkCycle(NED), zc = DIZ.length ? mkCycle(DIZ) : null, kc = mkCycle(zc ? ["dizi", "neden", "dizi"] : ["neden"]);
  for(let g = 0; g < 600 && out.length < N; g++){ const d = dc(), kay = d === "t" ? "neden" : kc(), it = kay === "neden" ? nc() : zc(), key = d + it.a; if(sig.has(key)) continue; if(kulG.has(it.g) && g < 400) continue; sig.add(key); kulG.add(it.g);
    const havuz = kay === "neden" ? NED.filter(o => o.g !== it.g && (d === "t" || o.dil === it.dil)) : DIZ.filter(o => o.g !== it.g),   /* resimli seçeneklerde çeldiriciler doğru cevapla aynı çizim dilindendir */ ek = { stimBig:true, replay: pre, szKay: kay };
    if(d === "t"){ out.push(qzMake(szPic(it.c), [it.ned].concat(shuffleArray(havuz.filter(o => !szCakisir(o.c, it.c))).slice(0, K - 1).map(o => o.ned)).map(x => `<b style="font-size:17px">${x}</b>`), 0, { stimBig:true, text:true, prompt:"Bu <b>neden</b> oldu?", say:"Bu neden oldu?", szAns: it.ned, szKay: kay })); continue; }
    const ileri = d === "f", dogru = ileri ? it.c : it.a, stim = ileri ? it.a : it.c, dis = [], gor = new Set([dogru, stim]);
    if(kay === "dizi" && t >= 1){ const yan = ileri ? it.st.fr[it.k - 1] : it.st.fr[it.k + 2]; if(yan && it.g !== "balon"){ dis.push(yan); gor.add(yan); } }
    const gG = new Set([it.g]); shuffleArray(havuz).forEach(o => { const x = ileri ? o.c : o.a; if(dis.length >= K - 1 || gor.has(x) || gG.has(o.g) || szCakisir(x, stim) || szCakisir(x, dogru)) return; dis.push(x); gor.add(x); gG.add(o.g); });
    if(dis.length < K - 1) continue;
    out.push(qzMake(szPic(stim), [dogru].concat(dis).map(szPic), 0, Object.assign(ek, ileri ? { prompt:"<b>Sonra</b> ne olur?", say:"Sonra ne olur?", szAns: dogru } : { prompt:"Bundan <b>önce</b> ne oldu?", say:"Bundan önce ne oldu?", szAns: dogru }))); }
  return out; }

/* --- Büyüme Sırasıyla Dokun (Boyut Sırasıyla Dokun mantığından uyarlama, 30 Kasım 2026 g sürümü): bir canlının büyüme evrelerine sırayla dokun (insan: bebek → yaşlı; köpek: yavru → yaşlı; elma: çekirdek → meyveli ağaç).
   Zor'da (okul sonrası) ters sıra da sorulur. Yetişkin ve yaşlı köpek birbirine benzer: okul öncesinde ikisi aynı soruda gelmez --- */
const SZ_GROW = [ { id:"insan", fr:["bebek","cocuk","genc","yetiskin","yasli"], ad:["bebek","çocuk","genç","yetişkin","yaşlı"], nm:"insan" },
  { id:"kopek", fr:["kopek_yavru","kopek_genc","kopek_yetiskin","kopek_yasli"], ad:["yavru köpek","genç köpek","yetişkin köpek","yaşlı köpek"], nm:"köpek" },
  { id:"elma", fr:["cekirdek","filiz","fidan","agac_meyveli"], ad:["çekirdek","filiz","fidan","meyveli ağaç"], nm:"elma ağacı" },
  /* KURAL (soru havuzu dar kalmaz, 2026-12-13 b): Büyüme Sırasıyla Dokun 3 → 7 dizi; yeni dört dizi uygulamadaki var olan resimlerle (üçer kare). Üç kareli diziler okul öncesinde ve okul sonrası Başlangıç'ta gelir; okul sonrası Orta ve Zor'da (4 – 5 kare) yalnız uzun diziler kalır */
  /* KURAL (büyüme dizileri dört kare, 2026-12-13 d; kullanıcının gönderdiği resimler, SIRA_IMG): dört dizinin eksik ara karesi geldi — yumurtadan çıkan civciv, kelebek yumurtaları, bacaklı iribaş, ayçiçeği tomurcuğu. Diziler dört kare oldu; okul sonrası Orta ve Zor'da da gelirler. Ara kare yoksa (paket inmediyse) dizi seçilmez */
  { id:"tavuk", fr:["egg","gr_civciv","chick","hen"], ad:["yumurta","yumurtadan çıkan civciv","civciv","tavuk"], nm:"tavuk" }, { id:"kelebek", fr:["gr_kelebek_yum","caterpillar","cocoon","butterfly"], ad:["kelebek yumurtası","tırtıl","koza","kelebek"], nm:"kelebek" },
  { id:"kurbaga", fr:["frogspawn","tadpole","gr_iribas","frog"], ad:["kurbağa yumurtası","iribaş","bacaklı iribaş","kurbağa"], nm:"kurbağa" }, { id:"aycicegi", fr:["seed","sprout","gr_tomurcuk","sunflower"], ad:["çekirdek","filiz","tomurcuk","ayçiçeği"], nm:"ayçiçeği" } ];
/* KURAL (Büyüme Sırasıyla Dokun ilk kart yerleşik, 2026-12-30 a; kullanıcı: "okul öncesinde başlangıç düzeyinde ilk kart yerleşmiş olsun, yerleştirilecek 2 kart olsun; okul sonrasını buna göre planla"): Başlangıç'ta ilk kart yerinde durur —
   okul öncesinde üç karttan ikisi, okul sonrasında dört karttan üçü yerleştirilir. Orta ve Zor'da bütün kartlar çocuğundur (okul öncesi 3 – 4, okul sonrası 4 – 5 kart). Yerleşik kart aşağıda soluk ve dokunulmaz durur (seçilen kart yerinde soluk kalır kuralı) */
const SZ_GROWC = { pre:{ L:[3, 3, 4], rev:[false, false, false], hazir:[1, 0, 0] }, post:{ L:[4, 4, 5], rev:[false, false, true], hazir:[1, 0, 0] } };
function szGrowTrials(){ const t = Math.min(2, currentCombo().t), pre = isPre(), c = SZ_GROWC[pre ? "pre" : "post"], out = [], src = (k) => szSrc(k) || (typeof ppSrc === "function" ? ppSrc(k) : ""), G = SZ_GROW.filter(x => x.fr.every(k => src(k)) && (x.fr.length >= 4 || pre || t === 0));
  const mix = (n) => { let q; do { q = shuffleArray(Array.from({length: n}, (_, i) => i)); } while(q.every((v, i) => v === i)); return q; };
  shuffleArray(G.slice()).forEach((st, n) => { if(out.length >= 3) return; let L = Math.min(c.L[t], st.fr.length), ix;
    for(let g = 0; g < 60; g++){ ix = shuffleArray(st.fr.map((_, i) => i)).slice(0, L).sort((a, b) => a - b); if(pre && st.id === "kopek" && ix.includes(2) && ix.includes(3)) continue; if(pre && t === 0 && ix.some((v, i) => i && v - ix[i - 1] < 2) && st.fr.length >= 5) continue; break; }
    if(pre && st.id === "kopek" && ix.includes(2) && ix.includes(3)){ ix = [0, 1, 2]; L = 3; }
    const rev = c.rev[t] && n % 2 === 0, ord = rev ? ix.slice().reverse() : ix;
    out.push({ seq: ord.map(i => st.ad[i]), pics: ord.map(i => src(st.fr[i])), cards: mix(ord.length), given: c.hazir[t] || 0, info: rev ? `${szCap(st.nm)}: <b>en yaşlıdan</b> başla, sırayla dokun` : c.hazir[t] ? `${szCap(st.nm)}: ilk resim yerinde; <b>büyüme sırasıyla</b> ötekilere dokun` : `${szCap(st.nm)}: <b>en küçükten</b> başla, büyüme sırasıyla dokun` }); });
  return out; }

/* --- Önce, Sonra, Aynı Anda (30 Kasım 2026 g sürümü): okul öncesi bir resme bakıp sonra / aynı anda / önce olanı seçer; okul sonrası iki resimdeki olayın zamanını karşılaştırır (önce, sonra, aynı anda).
   Aynı anda çiftleri: radyo çalar – çocuk dans eder; horoz öter – güneş doğar. Önce–sonra çiftleri: çorap – ayakkabı, balon şişirme – balonla oynama ve hikâye kareleri --- */
const SZ_OSA_SEQ = [["corap","ayakkabi"],["balon_sisir","balon_oyna"],["kale_1","kale_bitti"],["ucurtma_1","ucurtma_2"],["balik_1","balik_4"],["dg_balon","dg_ye"]], SZ_OSA_SAME = [["radyo","dans"],["horoz","gunes_dogus"],["aa_yagmur1","aa_yagmur2"],["aa_davul1","aa_davul2"],["aa_gunbatimi1","aa_gunbatimi2"],["aa_kar1","aa_kar2"]];   /* KURAL (altı "aynı anda" çifti, 2026-12-30 b; kullanıcı dört çiftin resmini gönderdi — önceden yalnız iki çift vardı): yağmur – şemsiye, davul – dans, gün batımı – sokak lambası, kar – kardan adam (IS_IMG, 17. paket); çiftler desteden gelir */
const SZ_OSAC = { pre:{ k:[2, 3, 3], ask:[["sonra"], ["sonra","ayni"], ["once","ayni","sonra"]] }, post:{ k:[3, 3, 3] } };
/* KURAL (Önce, Sonra, Aynı Anda geniş kaynak, 2026-12-29 d; "benzer oyunları kontrol et"): önce–sonra çiftleri altı sabit çiftle kalmaz — hikâyelerin ve günlük iş dizilerinin ilk ve son kareleri ile Neden–Sonuç çiftleri de sorulur (6 → 20'den çok çift);
   çiftler desteden gelir, bir oyunda aynı çift iki kez sorulmaz (kaynak yettikçe) */
function szOsaSeq(){ const var_ = new Set(SZ_OSA_SEQ.flat()), ek = []; szHikayeler().concat(szMiniler()).forEach(st => { if(st.fr.some(k => var_.has(k))) return; ek.push([st.fr[0], st.fr[st.fr.length - 1]]); }); SZ_CAUSE_EK.forEach(c => ek.push([c[0], c[1]])); if(szNedenYeni()) SZ_CAUSE_YENI.forEach(c => ek.push([c[0], c[1]])); return SZ_OSA_SEQ.concat(ek).filter(p => p.every(k => szSrc(k))); }
function szOsaTrials(){ const t = yzT(), pre = isPre(), N = YZ_N(), out = [], sig = new Set(), ok = (p) => p.every(k => szSrc(k)), SEQ = szOsaSeq(), SAME = SZ_OSA_SAME.filter(ok); if(SEQ.length < 3 || !SAME.length) return out; const sqc = mkCycle(SEQ), smc = mkCycle(SAME);
  if(pre){ const c = SZ_OSAC.pre, K = c.k[t], ac = mkCycle(c.ask[t]);
    for(let g = 0; g < 300 && out.length < N; g++){ const ask = ac(); let A, B, pool;
      if(ask === "ayni"){ const p = smc(), f = Math.random() < 0.5; A = f ? p[0] : p[1]; B = f ? p[1] : p[0]; pool = SEQ.flat(); }
      else { const p = sqc(); A = ask === "sonra" ? p[0] : p[1]; B = ask === "sonra" ? p[1] : p[0]; pool = SEQ.filter(x => x !== p).map(x => ask === "sonra" ? x[1] : x[0]).concat(SAME.flat()); }
      const key = ask + (ask === "ayni" ? [A, B].sort().join() : A); if(sig.has(key) && g < 200) continue; sig.add(key);   /* KURAL (Sıra ve Zaman turda aynı soru yok, 2026-12-03; Sıra ve Zaman denetimi): "aynı anda" ikilisi yer değiştirince de aynı soru sayılır; Günün Bölümleri, Mevsimler (giysi) ve Hikâyenin Sonu'nda da çeldiricilerin sırası soruyu yeni yapmaz — önceden bir turda aynı soru iki kez gelebiliyordu */
      const q = ask === "sonra" ? "Bundan <b>sonra</b> ne olur?" : ask === "once" ? "Bundan <b>önce</b> ne olur?" : "Bununla <b>aynı anda</b> ne olur?";
      out.push(qzMake(szPic(A), [B].concat(shuffleArray(pool.filter(k => k !== A && k !== B && !szCakisir(k, A) && !szCakisir(k, B))).slice(0, K - 1)).map(szPic), 0, { stimBig:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), replay:true, szAns: B })); }
    return out; }
  const rc = mkCycle(["once","sonra","ayni"]), opts = ["Önce olur", "Sonra olur", "Aynı anda olur"];
  for(let g = 0; g < 300 && out.length < N; g++){ const r = rc(); let a, b;
    if(r === "ayni"){ const p = smc(), f = Math.random() < 0.5; a = f ? p[0] : p[1]; b = f ? p[1] : p[0]; }
    /* KURAL (önce – sonra çifti tek yönlü, 2026-12-14 b; mantık denetimi): "uyanıyor – uyuyor" çifti çıkarıldı — uyku uyanmadan önce de gelir (gece uyur, sabah uyanır); "uyanıyor – kahvaltı ediyor" geldi */
    else { const p = t >= 1 && Math.random() < 0.2 ? randomItem([["r1","r4"], ["r4","r5"], ["r9","r11"]]) : sqc(); a = r === "once" ? p[0] : p[1]; b = r === "once" ? p[1] : p[0]; }
    const key = r + (r === "ayni" ? [a, b].sort().join() : a + b); if(sig.has(key) && g < 200) continue; sig.add(key);   /* Sıra ve Zaman turda aynı soru yok kuralı */
    const card = (k, n) => `<div class="wm-card" style="flex:0 1 130px;aspect-ratio:1/1;min-width:0;padding:3px;box-sizing:border-box;position:relative">${szPic(k)}<span style="position:absolute;left:6px;top:6px;min-width:24px;height:24px;border-radius:12px;background:#1F3A5C;color:#fff;font-weight:900;font-size:14px;display:flex;align-items:center;justify-content:center">${n}</span></div>`;
    const stim = `<div style="display:flex;gap:10px;justify-content:center;max-width:300px;margin:0 auto">${card(a, 1)}${card(b, 2)}</div>`;
    out.push(qzMake(stim, opts.map(x => `<b style="font-size:17px">${x}</b>`), ["once","sonra","ayni"].indexOf(r), { prompt:"<b>1.</b> resimdeki olay, <b>2.</b> resimdekine göre ne zaman olur?", say:"Birinci resimdeki olay, ikinci resimdekine göre ne zaman olur?", raw:true, text:true, fixed:true, szAns: r })); }
  return out; }

/* ===================== ZAMAN KAVRAMI ===================== */
/* --- Hangisi Daha Uzun Sürer? (Hangisi Daha Uzun? mantığından uyarlama): süre karşılaştırma. Okul öncesi resimli; okul sonrası Orta ve Zor yazılı, süreleri belirgin farklı basamaklardan --- */
const SZ_DUR_TX = [ ["göz kırpmak","el çırpmak","bir kez zıplamak","ışığı açmak","kapıyı kapatmak"], ["dişlerini fırçalamak","ayakkabı bağlamak","ellerini yıkamak","yatağını toplamak"],
  ["bir film izlemek","okulda bir gün geçirmek","gece boyunca uyumak","bir doğum günü partisi"], ["yaz tatili","bir mevsimin geçmesi","bir hafta tatil yapmak"], ["bir fidanın ağaç olması","bir bebeğin büyüyüp okula başlaması"] ];
/* süre basamakları (resimli): 0 birkaç saniye, 1 birkaç dakika, 2 yarım saat kadar, 3 saatler — yalnız farklı basamaktakiler karşılaştırılır; servise binmek süreye bağlanmaz */
const SZ_DUR_IMG = SZ_R.filter(r => r.d != null).map(r => ({ k: r.k, d: r.d })).concat([{ k:"el_cirp", d:0 }, { k:"goz_kirp", d:0 }, { k:"film", d:3 }, { k:"yolculuk", d:3 }]);
/* KURAL (Hangisi Daha Uzun Sürer geniş kaynak, 2026-12-29 d; "benzer oyunları kontrol et"): süresi belli yedi yeni kare (16. paket) süre oyununa da girer — perdeyi açmak (an), yüz yıkamak, diş fırçalamak, el yıkamak, ayakkabı giymek (birkaç dakika), top oynamak, resim yapmak (uzunca).
   Resim havuzu 14 → 21. Paket inince eklenir. Aynı süre basamağından iki resim aynı soruda gelmez (oyunun kendi kuralı) */
const SZ_DUR_EK = [ { k:"gz_perde", d:0 }, { k:"gz_yuz", d:1 }, { k:"gz_dis_gece", d:1 }, { k:"gi_el2", d:1 }, { k:"gi_ayk2", d:1 }, { k:"gz_top", d:2 }, { k:"gi_resim2", d:2 } ];
let szDurEkTamam = false;
function szDurEkInit(){ if(szDurEkTamam || typeof GUN_IMG === "undefined" || !GUN_IMG) return; szDurEkTamam = true; SZ_DUR_EK.forEach(r => { if(GUN_IMG[r.k] && !SZ_DUR_IMG.some(x => x.k === r.k)) SZ_DUR_IMG.push(r); }); }
const SZ_DUR = { pre:{ k:[2, 2, 3], ask:[["uzun"], ["uzun","kısa"], ["uzun","kısa"]] }, post:{ k:[2, 3, 4], ask:[["uzun","kısa"], ["uzun","kısa"], ["uzun","kısa"]] } };
function szDurTrials(){ szDurEkInit(); const t = yzT(), pre = isPre(), c = SZ_DUR[pre ? "pre" : "post"], k = c.k[t], ac = mkCycle(c.ask[t]), N = YZ_N(), out = [], sig = new Set(), text = !pre && t >= 1, kul = new Set();
  for(let g = 0; g < 400 && out.length < N; g++){ const ask = ac(); let items;
    if(text){ const tiers = shuffleArray([0, 1, 2, 3, 4]).slice(0, k).sort((a, b) => a - b); items = tiers.map(x => ({ n: randomItem(SZ_DUR_TX[x]), d: x })); }
    else { const ds = shuffleArray([0, 1, 2, 3]).slice(0, k).sort((a, b) => a - b); items = ds.map(d => { const H = SZ_DUR_IMG.filter(x => x.d === d && szSrc(x.k)), taze = H.filter(x => !kul.has(x.k)), r = randomItem(taze.length ? taze : H); return { k: r.k, d }; }); items.forEach(x => kul.add(x.k)); }   /* bir oyunda görülmemiş resim önce gelir (kaynaklar döner kuralı) */
    const key = items.map(x => x.n || x.k).sort().join(",") + ask; if(sig.has(key)) continue; sig.add(key);
    const ans = ask === "uzun" ? k - 1 : 0, w = k > 2 ? "en " + ask : "daha " + ask, q = `Hangisi <b>${w}</b> sürer?`;
    out.push(qzMake("", items.map(x => text ? szCap(x.n) : szPic(x.k)), ans, Object.assign({ prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: pre, szAns: items[ans].n || items[ans].k }, text ? { text:true } : {}))); }
  return out; }

/* --- Günün Bölümleri: resimdeki an günün hangi bölümünde? Okul öncesi seçenekler aynı evin sabah / öğle / akşam / gece resimleri (sabah ve akşam evi birbirine benzer: aynı soruda ikisi birden çıkmaz) --- */
const SZ_PART = ["sabah","öğle","akşam","gece"], SZ_PART_IMG = { "sabah":"sabah", "öğle":"ogle", "akşam":"aksam", "gece":"gece" };
const SZ_PART_KNOW = [["Güneş doğarken günün hangi bölümündeyiz?","sabah"],["Ay ve yıldızlar en çok ne zaman görünür?","gece"],["Güneş tepedeyken günün hangi bölümündeyiz?","öğle"],["Güneş batarken günün hangi bölümündeyiz?","akşam"],["Herkes uyurken günün hangi bölümündeyiz?","gece"],["Güne başlayıp okula hazırlandığımız bölüm hangisidir?","sabah"],["Okulda öğle yemeği yediğimiz bölüm hangisidir?","öğle"],["Hava kararıp ailece akşam yemeği yediğimiz bölüm hangisidir?","akşam"],
  ["Kahvaltı ettiğimiz bölüm hangisidir?","sabah"],
  ["Horozun ötüp herkesi uyandırdığı bölüm hangisidir?","sabah"],
  ["Gökyüzünde ayın parladığı bölüm hangisidir?","gece"],
  ["Gölgemizin en kısa olduğu bölüm hangisidir?","öğle"],
  ["Sokak lambalarının yanmaya başladığı bölüm hangisidir?","akşam"],
  ["“Günaydın” dediğimiz bölüm hangisidir?","sabah"],
  ["“İyi geceler” deyip yattığımız bölüm hangisidir?","gece"],
  ["“İyi akşamlar” dediğimiz bölüm hangisidir?","akşam"],
  ["Pijamalarımızla yatakta uyuduğumuz bölüm hangisidir?","gece"],
  ["Okul servisinin bizi okula götürdüğü bölüm hangisidir?","sabah"],
  ["Günün tam ortasındaki bölüm hangisidir?","öğle"],
  ["Baykuşun uyanıp avlandığı bölüm hangisidir?","gece"] ];
const SZ_PART_ORD = [["Sabahtan sonra hangi bölüm gelir?","öğle"],["Öğleden sonra hangi bölüm gelir?","akşam"],["Akşamdan sonra hangi bölüm gelir?","gece"],["Geceden sonra hangi bölüm gelir?","sabah"],["Öğleden önce hangi bölüm vardır?","sabah"],["Geceden önce hangi bölüm vardır?","akşam"],["Akşamdan önce hangi bölüm vardır?","öğle"],["Sabahtan önce hangi bölüm vardır?","gece"],["Sabahtan iki bölüm sonra hangisi gelir?","akşam"],["Öğleden iki bölüm sonra hangisi gelir?","gece"],["Geceden iki bölüm önce hangisi vardır?","öğle"],
  ["Akşamdan iki bölüm sonra hangisi gelir?","sabah"],
  ["Geceden iki bölüm sonra hangisi gelir?","öğle"],
  ["Akşamdan iki bölüm önce hangisi vardır?","sabah"],
  ["Öğleden iki bölüm önce hangisi vardır?","gece"],
  ["Sabahtan iki bölüm önce hangisi vardır?","akşam"],
  ["Sabahtan sonra, akşamdan önce hangisi gelir?","öğle"],
  ["Öğleden sonra, geceden önce hangisi gelir?","akşam"],
  ["Akşamdan sonra, sabahtan önce hangisi gelir?","gece"],
  ["Geceden sonra, öğleden önce hangisi gelir?","sabah"] ];   /* KURAL (Günün Bölümleri yönü açık, 2026-12-14 b; mantık denetimi): günün bölümleri döngüdür — "akşam ile sabah arasında" öbür yönden öğle de olur; ara soru yönüyle sorulur ("akşamdan sonra, sabahtan önce") */   /* KURAL (Günün Bölümleri Zor soru sayısı, 2026-12-03; Sıra ve Zaman denetimi): okul sonrası Zor'da sıra sorusu 11 çeşit — önceden 7 çeşit olduğundan Zor turu 7 soruda kalıyor, Orta'dan (8) kısa oluyordu; "iki bölüm sonra / önce" soruları eklendi */
function szPartOptsPre(right, k){ const twin = right === "sabah" ? "akşam" : right === "akşam" ? "sabah" : null, pool = SZ_PART.filter(p => p !== right && p !== twin); let o = shuffleArray(pool); if(!twin){ const cik = Math.random() < 0.5 ? "sabah" : "akşam"; o = o.filter(p => p !== cik); }   /* 2026-12-29 c: çıkarılacak bölüm bir kez seçilir — önceden her seçenek için ayrı zar atılıyor, sabah ile akşam bazen birlikte kalıyor (ya da ikisi de çıkıp seçenek eksik kalıyordu) */
  return [right].concat(o.slice(0, k - 1)); }
function szPartTrials(){ const t = yzT(), pre = isPre(), N = YZ_N(), out = [], sig = new Set(), pc = mkCycle(SZ_PART);
  if(pre){ const k = [2, 3, 3][t];
    for(let g = 0; g < 400 && out.length < N; g++){ const part = pc();
      if(t < 2){ const r = randomItem(szPartRes(part)), key = r.k; if(sig.has(key)) continue; sig.add(key); const o = szPartOptsPre(part, k);
        out.push(qzMake(szPic(r.k), o.map(p => szPic(SZ_PART_IMG[p])), 0, { stimBig:true, prompt:"Bu <b>ne zaman</b> olur?", say:"Bu ne zaman olur? Doğru evin resmine dokun.", replay:true, szAns: part })); }
      else { const r = randomItem(szPartRes(part)), dis = szPartOptsPre(part, k).slice(1).map(p => randomItem(szPartRes(p))), key = r.k + dis.map(x => x.k).sort().join(""); if(sig.has(key)) continue; sig.add(key);
        const q = `Hangisi <b>${part === "öğle" ? "öğlen" : part}</b> olur?`; out.push(qzMake("", [r].concat(dis).map(x => szPic(x.k)), 0, { prompt: q, say: q.replace(/<[^>]+>/g, ""), replay:true, szAns: part })); } }
    return out; }
  const K = [3, 4, 4][t];
  for(let g = 0; g < 400 && out.length < N; g++){ let stim = "", q, right, extra = {};
    if(t === 0){ const part = pc(), r = randomItem(szPartRes(part)); if(sig.has(r.k)) continue; sig.add(r.k); stim = szPic(r.k); right = part; q = "Bu <b>günün hangi bölümünde</b> olur?"; extra.stimBig = true; }
    else { const B = t === 1 ? SZ_PART_KNOW : SZ_PART_ORD, it = randomItem(B); if(sig.has(it[0])) continue; sig.add(it[0]); right = it[1]; q = `<b>${it[0]}</b>`; extra.raw = true; stim = ""; }
    const dis = t === 0 ? szPartOptsPre(right, K).slice(1) : shuffleArray(SZ_PART.filter(p => p !== right)).slice(0, K - 1);   /* KURAL (doğan ve batan güneş karışmaz, 2026-12-29 c): resimle sorulan günün bölümü sorusunda sabah ile akşam aynı soruda seçenek olmaz — iki gökyüzü de alçak güneşlidir; okul öncesi Zor'da resimli seçeneklerde de sabah karesinin yanına akşam karesi gelmez */
    out.push(qzMake(stim, [right].concat(dis).map(p => szCap(p)), 0, Object.assign({ prompt: q, say: q.replace(/<[^>]+>/g, ""), text:true, replay: t > 0, szAns: right }, extra))); }
  return out; }

/* --- Dün, Bugün, Yarın: Zihni'nin günlerini dinle; fiilin zamanından (oynadı / oynuyor / oynayacak) hangi gün ne yaptığını bul. Okul sonrası Zor'da evvelsi gün ve öbür gün de var --- */
const SZ_ACT = [ { k:"ball", v:["top oynadı","top oynuyor","top oynayacak"], s:"top oynar", rel:"top oynadığı" }, { k:"kite", v:["uçurtma uçurdu","uçurtma uçuruyor","uçurtma uçuracak"], s:"uçurtma uçurur", rel:"uçurtma uçurduğu" },
  { k:"drum", v:["davul çaldı","davul çalıyor","davul çalacak"], s:"davul çalar", rel:"davul çaldığı" }, { k:"puzzle", v:["yapboz yaptı","yapboz yapıyor","yapboz yapacak"], s:"yapboz yapar", rel:"yapboz yaptığı" },
  { k:"train", v:["trenle oynadı","trenle oynuyor","trenle oynayacak"], s:"trenle oynar", rel:"trenle oynadığı" }, { k:"car", v:["arabasıyla oynadı","arabasıyla oynuyor","arabasıyla oynayacak"], s:"arabasıyla oynar", rel:"arabasıyla oynadığı" },
  { k:"teddy", v:["ayıcığına masal okudu","ayıcığına masal okuyor","ayıcığına masal okuyacak"], s:"ayıcığına masal okur", rel:"ayıcığına masal okuduğu" } ];
const szActName = (a) => { try{ return TOY_NAMES[a.k] || a.k; }catch(e){ return a.k; } };
const SZ_DAYW = [["evvelsi gün", 0], ["dün", 0], ["bugün", 1], ["yarın", 2], ["öbür gün", 2]], SZ_DQ = ["ne yaptı", "ne yapıyor", "ne yapacak"];
const SZ_DBY = { pre:{ days:[null, [1, 2, 3], [1, 2, 3]], mix:[false, false, true], k:[2, 3, 3], extra:[0, 0, 0] }, post:{ days:[[1, 2, 3], [1, 2, 3], null], mix:[false, true, true], k:[3, 4, 4], extra:[0, 1, 0] } };
function szDbyTrials(){ const t = yzT(), pre = isPre(), c = SZ_DBY[pre ? "pre" : "post"], N = YZ_N(), out = [], sig = new Set(), A = SZ_ACT.filter(a => szToy(a.k));
  if(A.length < 5) return out;
  for(let g = 0; g < 400 && out.length < N; g++){ let days = c.days[t] || (pre ? (Math.random() < 0.5 ? [1, 2] : [2, 3]) : shuffleArray([0, 1, 2, 3, 4]).slice(0, 4).sort((a, b) => a - b));
    const acts = shuffleArray(A.slice()).slice(0, days.length + c.extra[t]), told = days.map((d, i) => [d, acts[i]]), order = c.mix[t] ? shuffleArray(told.slice()) : told;
    const tx = order.map(([d, a], i) => i === 0 ? `Zihni ${SZ_DAYW[d][0]} ${a.v[SZ_DAYW[d][1]]}.` : `${szCap(SZ_DAYW[d][0])} ${a.v[SZ_DAYW[d][1]]}.`).join(" ");
    const pick = randomItem(told), q = `Zihni ${SZ_DAYW[pick[0]][0]} ${SZ_DQ[SZ_DAYW[pick[0]][1]]}?`, key = tx + q; if(sig.has(key)) continue; sig.add(key);
    const others = acts.filter(a => a !== pick[1]), dis = shuffleArray(others).slice(0, c.k[t] - 1);
    out.push(qzMake(skTxt(tx), [pick[1]].concat(dis).map(a => szLblPic(szToy(a.k), szActName(a))), 0, { prompt:`<b>${q}</b>`, say:`${tx} ${q}`, replay:true, raw:true, fixed:true, cell:100, szAns: pick[1].k })); }
  return out; }

/* KURAL (takvim boyu, 2026-11-30): takvimin eni dikeyde ekran eni, yatayda ekranın yarısı kadardır (en çok 470 px); yatayda seçeneklere enin %40'ı kalır — takvim resimleri yatay telefonda küçülüp seçilemez hâle gelmez */
/* --- Haftanın Günleri: haftalık takvimi oku. Her günün altında o gün yapılan etkinliğin resmi; hafta sonu renkli. Okul öncesinde sorulan gün takvimde işaretlenir (Kolay, Orta) --- */
const SZ_DAYS = ["pazartesi","salı","çarşamba","perşembe","cuma","cumartesi","pazar"], SZ_DSH = ["Pzt","Sal","Çar","Per","Cum","Cmt","Paz"];
function szCalHtml(cal, hl){ return `<div class="sz-cal" style="display:grid;grid-template-columns:repeat(7, minmax(0, 1fr));gap:4px;width:min(470px, max(53vw, min(calc(100vw - 32px), calc((var(--zaIH,100vh) - 100vw) * 100))));margin:0 auto">${SZ_DAYS.map((d, i) => { const a = cal[i], we = i >= 5, on = hl === i;
  return `<div style="border:${on ? 3 : 2}px solid ${on ? "#F5A524" : "var(--line)"};border-radius:10px;background:${we ? "#FFF1D6" : "#fff"};padding:2px;box-sizing:border-box;min-width:0${on ? ";box-shadow:0 0 0 3px #F5A52455" : ""}"><div style="font-size:12px;font-weight:900;text-align:center;line-height:1.35;color:${we ? "#8A4300" : "var(--ink)"}">${SZ_DSH[i]}</div><div style="aspect-ratio:1/1">${a ? skImg(szToy(a.k)) : ""}</div></div>`; }).join("")}</div>`; }
/* KURAL (Haftanın Günleri bütün günler, 2026-12-06; kullanıcı bildirimi — "sadece pazartesi ve salı günleri ile ilgili soru geliyor"): sorulan gün rastgele değil, oturum boyunca dönen bir torbadan gelir — her gün sırayla sorulur, bir tur ya da art arda turlar aynı günlerde takılmaz (torba takvimde o gün yoksa sıradaki güne geçer) */
/* KURAL (Haftanın Günleri: "neyle oynar", soru her soruda okunur, 2026-12-29 b; kullanıcı — "ne yapar yerine neyle oynar olarak düzeltelim; yapılması gerekenle ilgili konuşma bir kez atlandı"): takvimdeki resimler oyuncaktır — sorular "Zihni salı günü neyle oynar?", "Zihni hafta sonu neyle oynar?", "… günden bir gün sonra neyle oynar?" biçimindedir (önceden "ne yapar?"); yönerge de "o gün oynadığı oyuncağın resmi" der. Yeni sorular ve yönerge Ses Üretici listesindedir. Soru her soruda okunur: iki soru art arda aynı sözle gelse bile (takvim değiştiği için cevap başkadır) okuma atlanmaz — bkz. soruya özgü söz her soruda okunur kuralı (qzSay) */
let _szGunTorba = [];
function szGunSec(adaylar){ if(!adaylar.length) return 0; for(let g = 0; g < 14; g++){ if(!_szGunTorba.length) _szGunTorba = shuffleArray([0, 1, 2, 3, 4, 5, 6]); const i = _szGunTorba.findIndex(d => adaylar.includes(d)); if(i >= 0) return _szGunTorba.splice(i, 1)[0]; _szGunTorba = []; } return randomItem(adaylar); }
function szWeekTrials(){ const t = yzT(), pre = isPre(), N = YZ_N(), out = [], sig = new Set(), A = SZ_ACT.filter(a => szToy(a.k)); if(A.length < 7) return out;
  const K = pre ? [2, 3, 3][t] : [3, 4, 4][t], dayOpt = (i) => `<b style="font-size:18px">${szCap(SZ_DAYS[i])}</b>`;
  for(let g = 0; g < 500 && out.length < N; g++){ const acts = shuffleArray(A.slice()), cal = Array(7).fill(null);
    let filled = pre ? (t === 0 ? shuffleArray([0, 1, 2, 3, 4]).slice(0, 3) : t === 1 ? shuffleArray([0, 1, 2, 3, 4]).slice(0, 4).concat([5 + Math.floor(Math.random() * 2)]) : [0, 1, 2, 3, 4, 5]) : [0, 1, 2, 3, 4, 5, 6];
    filled.forEach((d, i) => cal[d] = acts[i]); const F = filled.slice().sort((a, b) => a - b), onCal = F.map(d => cal[d]);
    let q, opts, ans = 0, hl = -1, key, text = false;
    const picQ = (d) => { q = `Zihni <b>${SZ_DAYS[d]}</b> günü neyle oynar?`; const dis = shuffleArray(onCal.filter(a => a !== cal[d])).slice(0, K - 1); opts = [cal[d]].concat(dis).map(a => szLblPic(szToy(a.k), szActName(a))); key = "p" + d; };   /* her gün turda bir kez sorulur (Sıra ve Zaman turda aynı soru yok kuralı) */
    const dayQ = (d) => { text = true; q = `Zihni <b>hangi gün</b> ${cal[d].s}?`; const near = [d - 1, d + 1, d + 2, d - 2].filter(x => x >= 0 && x < 7); opts = [d].concat(near.slice(0, K - 1)).map(dayOpt); key = "d" + cal[d].k; };   /* her etkinliğin günü turda bir kez sorulur (Sıra ve Zaman turda aynı soru yok kuralı) */
    const mode = pre ? (t === 0 ? "pic" : t === 1 ? randomItem(["pic","pic","we"]) : "rel1") : (t === 0 ? randomItem(["pic","day"]) : t === 1 ? randomItem(["rel1","relday"]) : randomItem(["rel2","rel2","we"]));
    if(mode === "pic"){ const d = szGunSec(F.filter(x => x < 5)); picQ(d); if(pre) hl = d; }
    else if(mode === "day") dayQ(szGunSec(F));
    else if(mode === "we"){ const w = F.filter(x => x >= 5), d = w[0]; if(d == null) continue; q = pre ? "Zihni <b>hafta sonu</b> neyle oynar?" : "<b>Hafta sonu</b> hangisiyle oynar?"; const dis = shuffleArray(onCal.filter((a, i) => F[i] < 5)).slice(0, K - 1); opts = [cal[d]].concat(dis).map(a => szLblPic(szToy(a.k), szActName(a))); key = "w"; }   /* hafta sonu sorusu turda bir kez */
    else if(mode === "rel1" || mode === "relday" || mode === "rel2"){ const step = mode === "rel2" ? 2 : 1, dir = Math.random() < 0.5 ? 1 : -1, cand = F.filter(d => F.includes(d + dir * step)); if(!cand.length) continue; const d = randomItem(cand), e = d + dir * step;
      const tw = step === 2 ? (dir > 0 ? "iki gün sonra" : "iki gün önce") : (dir > 0 ? "bir gün sonra" : "bir gün önce");
      if(mode === "rel1"){ q = `Zihni ${cal[d].rel} günden <b>${tw}</b> neyle oynar?`; const dis = shuffleArray(onCal.filter(a => a !== cal[e])).slice(0, K - 1); opts = [cal[e]].concat(dis).map(a => szLblPic(szToy(a.k), szActName(a))); key = "r" + cal[d].k + tw; }   /* aynı oyuncak aynı yönde turda bir kez sorulur: takvim her soruda yeniden kurulduğundan gün numarası soruyu ayırt etmez, aynı cümle iki kez sorulabiliyordu (2026-12-30 a) */
      else { text = true; q = `Zihni ${cal[d].rel} günden <b>${tw}</b> hangi gündür?`; const near = [e - 1, e + 1, d, e + 2 * dir].filter(x => x >= 0 && x < 7 && x !== e); opts = [e].concat(Array.from(new Set(near)).slice(0, K - 1)).map(dayOpt); key = "x" + cal[d].k + tw; } }
    if(!opts || opts.length < K || sig.has(key)) continue; sig.add(key);
    const tr = qzMake(szCalHtml(cal, hl), opts, ans, { prompt: q, say: q.replace(/<[^>]+>/g, ""), sayHer:true, replay:true, raw:true, fixed:true, cell: text ? 80 : 96, lsW: 0.4 }); if(text) tr.text = true; out.push(tr); }
  return out; }

/* --- Mevsimler ve Aylar: aynı ağacın dört mevsim resmi. Okul öncesi: mevsimin ağacını bul, ipucundan bul, sıradaki mevsim. Okul sonrası: ağacın mevsimi, mevsim sırası, aylar --- */
const SZ_SEA = ["kış","ilkbahar","yaz","sonbahar"], SZ_SEA_IMG = { "kış":"kis", "ilkbahar":"ilkbahar", "yaz":"yaz", "sonbahar":"sonbahar" }, SZ_SEA_ABL = { "kış":"kıştan", "ilkbahar":"ilkbahardan", "yaz":"yazdan", "sonbahar":"sonbahardan" };
const SZ_SEA_CUE = { "kış":"Kar yağdığında ağaç nasıl görünür?", "ilkbahar":"Ağaç çiçek açtığında hangi mevsimdeyiz? O ağaca dokun.", "yaz":"Hava çok sıcakken ve yapraklar yemyeşilken ağaç nasıl görünür?", "sonbahar":"Yapraklar sararıp döküldüğünde ağaç nasıl görünür?" };
const SZ_MONTHS = { "kış":["aralık","ocak","şubat"], "ilkbahar":["mart","nisan","mayıs"], "yaz":["haziran","temmuz","ağustos"], "sonbahar":["eylül","ekim","kasım"] };
/* Giysi ve mevsim etkinliği resimleri (30 Kasım 2026, b sürümü): şort, sandalet yaz; eldiven, atkı kış; yağmurluk yalnız "yağmurlu gün" sorusunda (ilkbahar da sonbahar da olabilir — mevsime bağlanmaz) */
const SZ_CLOTH = [ { k:"sort", n:"şort", acc:"şortu", s:"yaz" }, { k:"sandalet", n:"sandalet", acc:"sandaleti", s:"yaz" }, { k:"eldiven", n:"eldiven", acc:"eldiveni", s:"kış" }, { k:"atki", n:"atkı", acc:"atkıyı", s:"kış" } ];
const SZ_SEA_ACT = [ { k:"act_ilkbahar", s:"ilkbahar" }, { k:"act_sonbahar", s:"sonbahar" } ];
const SZ_SEA_KIND = { pre:[["tree","act","cloth"], ["cue","cloth","act"], ["order","wear","rain"]], post:[["tree","act"], ["order","cloth"], ["month","wear"]] };
function szSeaTrials(){ const t = yzT(), pre = isPre(), N = YZ_N(), out = [], sig = new Set(), kc = mkCycle(SZ_SEA_KIND[pre ? "pre" : "post"][t]), tree = (s) => szPic(SZ_SEA_IMG[s]);
  const K = pre ? [2, 3, 3][t] : [3, 4, 4][t], treeOpts = (right, k) => [right].concat(shuffleArray(SZ_SEA.filter(x => x !== right)).slice(0, k - 1)), sea = () => randomItem(SZ_SEA);
  for(let g = 0; g < 500 && out.length < N; g++){ const kind = kc(); let stim = "", q, say, right, opts, extra = {}, key;
    if(kind === "tree" || kind === "cue" || kind === "order"){ const s = sea(), i = SZ_SEA.indexOf(s), nx = SZ_SEA[(i + 1) % 4];
      if(pre){ right = kind === "order" ? nx : s; q = kind === "tree" ? `<b>${szCap(s)}</b> mevsimindeki ağaç hangisi?` : kind === "cue" ? `<b>${SZ_SEA_CUE[s]}</b>` : `<b>${szCap(SZ_SEA_ABL[s])} sonra</b> hangi mevsim gelir?`;
        say = kind === "tree" ? `${szCap(s)} mevsimindeki ağaca dokun.` : kind === "cue" ? SZ_SEA_CUE[s] : `${szCap(SZ_SEA_ABL[s])} sonra hangi mevsim gelir? O mevsimin ağacına dokun.`; opts = treeOpts(right, K).map(tree); }
      else if(kind === "tree"){ stim = tree(s); right = s; q = "Bu ağaç <b>hangi mevsimde</b>?"; extra.stimBig = true; extra.text = true; opts = treeOpts(right, K).map(szCap); }
      else { const after = Math.random() < 0.5, pv = SZ_SEA[(i + 3) % 4]; right = after ? nx : pv; q = `<b>${szCap(SZ_SEA_ABL[s])} ${after ? "sonra hangi mevsim gelir" : "önce hangi mevsim vardır"}?</b>`; extra.raw = true; extra.text = true; opts = treeOpts(right, K).map(szCap); }
      key = kind + s + right; }
    else if(kind === "act"){ const a = randomItem(SZ_SEA_ACT); stim = szPic(a.k); right = a.s; extra.stimBig = true; q = "Bu <b>hangi mevsimde</b> olur?"; key = kind + a.k;
      if(pre){ say = "Bu hangi mevsimde olur? O mevsimin ağacına dokun."; opts = treeOpts(right, K).map(tree); } else { extra.text = true; opts = treeOpts(right, K).map(szCap); } }
    else if(kind === "cloth"){ const c = randomItem(SZ_CLOTH); stim = szPic(c.k); right = c.s; extra.stimBig = true; key = kind + c.k; q = `<b>${szCap(c.acc)}</b> en çok hangi mevsimde giyeriz?`;
      if(pre){ say = `${szCap(c.acc)} en çok hangi mevsimde giyeriz? O mevsimin ağacına dokun.`; opts = treeOpts(right, K).map(tree); } else { extra.text = true; opts = treeOpts(right, K).map(szCap); } }
    else if(kind === "wear"){ const s = randomItem(["yaz","kış"]), R = SZ_CLOTH.filter(c => c.s === s), D = SZ_CLOTH.filter(c => c.s !== s), c = randomItem(R);
      const dis = shuffleArray(D.map(x => x.k)).concat(s === "yaz" ? ["yagmurluk"] : []).slice(0, K - 1); right = c.k; key = kind + c.k + dis.slice().sort().join();
      q = s === "yaz" ? "<b>Yazın</b> sıcak bir günde hangisini giyeriz?" : "<b>Kışın</b> karlı bir günde hangisini giyeriz?"; opts = [c.k].concat(dis).map(szPic); }
    else if(kind === "rain"){ right = "yagmurluk"; key = kind; q = "<b>Yağmur yağarken</b> dışarı çıkınca hangisini giyeriz?"; opts = ["yagmurluk"].concat(shuffleArray(["sort","sandalet"]).slice(0, K - 1)).map(szPic); }   /* tek yağmur sorusu var: turda bir kez (Sıra ve Zaman turda aynı soru yok kuralı) */
    else { const s = sea(); extra.raw = true; extra.text = true;   /* aylar */
      if(Math.random() < 0.5){ const m = randomItem(SZ_MONTHS[s]); right = s; q = `<b>${szCap(m)} hangi mevsimin ayıdır?</b>`; opts = treeOpts(right, K).map(szCap); key = kind + m; }
      else { right = randomItem(SZ_MONTHS[s]); q = `<b>Hangisi bir ${s} ayıdır?</b>`; opts = [right].concat(shuffleArray(SZ_SEA.filter(x => x !== s)).slice(0, K - 1).map(x => randomItem(SZ_MONTHS[x]))).map(szCap); key = kind + right; } }
    if(sig.has(key) && g < 350) continue; sig.add(key);
    out.push(qzMake(stim, opts, 0, Object.assign({ prompt: q, say: say || q.replace(/<[^>]+>/g, ""), replay: pre || !!extra.raw, szAns: right }, extra))); }
  return out; }

/* --- Saat Okuma (okul öncesinde yok): akrep ve yelkovanlı saat. Kolay tam saat, Orta tam ve buçuk, Zor çeyrek geçe / çeyrek var ve "bir saat sonra" --- */
const SZ_HW = ["", "bir","iki","üç","dört","beş","altı","yedi","sekiz","dokuz","on","on bir","on iki"];
const SZ_HACC = ["", "biri","ikiyi","üçü","dördü","beşi","altıyı","yediyi","sekizi","dokuzu","onu","on biri","on ikiyi"], SZ_HDAT = ["", "bire","ikiye","üçe","dörde","beşe","altıya","yediye","sekize","dokuza","ona","on bire","on ikiye"];
const szH = (h) => ((h - 1) % 12 + 12) % 12 + 1;
function szTime(h, m){ h = szH(h); return m === 0 ? `Saat ${SZ_HW[h]}` : m === 30 ? `Saat ${SZ_HW[h]} buçuk` : m === 15 ? `Saat ${SZ_HACC[h]} çeyrek geçiyor` : `Saat ${SZ_HDAT[szH(h + 1)]} çeyrek var`; }
function szClockSVG(h, m){ const ha = ((h % 12) + m / 60) * 30, ma = m * 6; let nums = "", ticks = "";
  for(let i = 1; i <= 12; i++){ const a = i * 30 * Math.PI / 180; nums += `<text x="${(100 + 68 * Math.sin(a)).toFixed(1)}" y="${(100 - 68 * Math.cos(a) + 7).toFixed(1)}" text-anchor="middle" font-size="${i >= 10 ? 19 : 21}" font-weight="900" fill="#1C2B39" font-family="inherit">${i}</text>`; }
  for(let i = 0; i < 60; i++){ const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 86 : 82; ticks += `<line x1="${(100 + r1 * Math.sin(a)).toFixed(1)}" y1="${(100 - r1 * Math.cos(a)).toFixed(1)}" x2="${(100 + 91 * Math.sin(a)).toFixed(1)}" y2="${(100 - 91 * Math.cos(a)).toFixed(1)}" stroke="#7A8CA0" stroke-width="${i % 5 ? 1.5 : 3}"/>`; }
  return `<svg viewBox="0 0 200 200" style="width:100%;height:100%;display:block" aria-label="saat"><circle cx="100" cy="100" r="95" fill="#fff" stroke="#1F3A5C" stroke-width="6"/>${ticks}${nums}<line x1="100" y1="100" x2="100" y2="50" stroke="#1F3A5C" stroke-width="10" stroke-linecap="round" transform="rotate(${ha.toFixed(1)} 100 100)"/><line x1="100" y1="100" x2="100" y2="24" stroke="#E5484D" stroke-width="6" stroke-linecap="round" transform="rotate(${ma} 100 100)"/><circle cx="100" cy="100" r="7" fill="#1F3A5C"/></svg>`; }
function szClockTrials(){ const t = yzT(), N = YZ_N(), out = [], sig = new Set(), K = [3, 4, 4][t];
  for(let g = 0; g < 400 && out.length < N; g++){ const h = 1 + Math.floor(Math.random() * 12); let m, right, dis, q = "Saat kaç?";
    if(t === 0){ m = 0; right = szTime(h, 0); dis = [szTime(h + 1, 0), szTime(h - 1, 0)]; }
    else if(t === 1){ m = Math.random() < 0.5 ? 0 : 30; right = szTime(h, m); dis = m === 0 ? [szTime(h, 30), szTime(h + 1, 0), szTime(h - 1, 30)] : [szTime(h + 1, 30), szTime(h, 0), szTime(h + 1, 0)]; }
    else if(Math.random() < 0.7){ m = Math.random() < 0.5 ? 15 : 45; right = szTime(h, m); dis = m === 15 ? [szTime(h, 45), szTime(h + 1, 15), szTime(h, 30)] : [szTime(h, 15), szTime(h - 1, 45), szTime(h, 30)]; }
    else { m = Math.random() < 0.5 ? 0 : 30; q = "<b>Bir saat sonra</b> saat kaç olur?"; right = szTime(h + 1, m); dis = [szTime(h, m), szTime(h + 2, m), szTime(h - 1, m)]; }
    dis = Array.from(new Set(dis.filter(x => x !== right))).slice(0, K - 1); const key = h + ":" + m + q; if(dis.length < K - 1 || sig.has(key)) continue; sig.add(key);
    out.push(qzMake(szClockSVG(h, m), [right].concat(dis), 0, { stimBig:true, text:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), szAns: right })); }
  return out; }

/* ===================== YÖNERGE VE ANLATI ===================== */
/* --- Tarif Sırası (Cümleyi Diz mantığından uyarlama): okul sonrası bir tarifin adımlarını sırayla diz; okul öncesi Zihni'nin gününü resimlerle sırayla diz --- */
/* KURAL (tarif adımları tek sırada, 2026-12-14 b; mantık denetimi): tarifte yeri değişebilen iki adım olmaz (su / şeker, peynir / domates, su / tuz) — tam sıralamada çocuk doğru bir sırayı kurup yanlış sayılıyordu; her adım öncekine bağlıdır */
const SZ_RECIPE = [ ["Limonata", ["Limonları yıka","Limonları sık","Su ve şekeri ekle","Karıştır","Bardaklara dök"]], ["Peynirli sandviç", ["Ekmeği al","Ekmeği ortadan aç","Peyniri koy","Ekmeği kapat","Afiyetle ye"]],
  ["Meyve salatası", ["Meyveleri yıka","Kabuklarını soy","Küçük doğra","Kaseye koy","Karıştır"]], ["Kek", ["Yumurtaları kır","Şekerle çırp","Unu karıştır","Kalıba dök","Fırına koy"]],
  ["Ayran", ["Yoğurdu kaba koy","Su ve tuzu ekle","Çırp","Bardağa dök","Afiyetle iç"]], ["Ihlamur", ["Suyu kaynat","Ihlamuru at","Demlenmesini bekle","Süz","Fincana koy"]],
  ["Menemen",["Biberleri doğra","Tavada kavur","Domatesi ekle","Yumurtayı kır","Sofraya getir"]],
  ["Makarna",["Suyu kaynat","Makarnayı at","Haşlanınca süz","Sosu ekle","Tabağa koy"]],
  ["Çay",["Çaydanlığa su koy","Suyu kaynat","Çayı demle","Bardağa doldur","Şekerini karıştır"]],
  ["Haşlanmış yumurta",["Tencereye su koy","Yumurtayı suya koy","Kaynamasını bekle","Soğuk suya al","Kabuğunu soy"]],
  ["Salata",["Sebzeleri yıka","Küçük doğra","Kaseye koy","Limon sık","Karıştır"]],
  ["Tost",["Ekmeği aç","Kaşarı koy","Ekmeği kapat","Makineye koy","Kızarınca çıkar"]],
  ["Portakal suyu",["Portakalı yıka","İkiye kes","Suyunu sık","Bardağa dök","Afiyetle iç"]],
  ["Sütlaç",["Pirinci yıka","Pirinci haşla","Sütü ve şekeri ekle","Kaselere dök","Soğumasını bekle"]],
  ["Patlamış mısır",["Tencereye yağ koy","Mısırı ekle","Kapağı kapat","Patlamasını bekle","Kaseye boşalt"]],
  ["Kurabiye",["Hamuru yoğur","Küçük toplar yap","Tepsiye diz","Fırında pişir","Soğuyunca ye"]],
  ["Mercimek çorbası",["Mercimeği yıka","Tencereye koy","Suyu ekle","Pişince ez","Kaseye doldur"]],
  ["Sıcak süt",["Sütü tencereye koy","Ocağı yak","Isınınca kapat","Bardağa dök","Ilıyınca iç"]],
  ["Yoğurtlu meyve",["Meyveyi yıka","Küçük doğra","Kaseye koy","Yoğurdu ekle","Kaşıkla ye"]],
  ["Pilav",["Pirinci yıka","Tereyağında kavur","Suyu ekle","Kısık ateşte pişir","Demlenince ye"]] ];
/* KURAL (soru havuzu dar kalmaz, 2026-12-13 b): Günün Bölümleri Orta 8 → 20 ve Zor 11 → 20 soru, Tarif Sırası 6 → 20 tarif. Havuz her düzeyde oturumun en az iki katı; okul sonrası en az 20, okul öncesi en az 12 kayıt. Yeni kayıt eklenirken var olanlar silinmez; ölçüm: soru_havuzu.py */
function szRecipeTrials(){ const t = Math.min(2, currentCombo().t), mix = (n) => { let c; do { c = shuffleArray(Array.from({length: n}, (_, i) => i)); } while(c.every((v, i) => v === i)); return c; };
  if(isPre()){ const L = [3, 3, 4][t], out = [], sig = new Set(), kul = new Set(), KY = szKaynak(), tur = mkCycle(KY.varH >= 2 ? ["hik","gun","hik"] : ["gun"]);   /* kaynaklar döner kuralı: üç sorunun en çok biri günlük akıştan, ötekiler ayrı hikâyelerden; aynı resim iki soruda gelmez */
    for(let g = 0; g < 300 && out.length < 3; g++){ const ty = tur(), SP = ty === "hik" ? KY.hikaye(L) : null, it = SP ? SP.items.map(x => ({ k: x.k, ad: SP.st.ad + " " + (x.g + 1) })) : KY.gun(L, t === 0 ? 2 : 1), key = it.map(r => r.k).join(); if(sig.has(key) || (g < 200 && it.some(r => kul.has(r.k)))) continue; sig.add(key); it.forEach(r => kul.add(r.k));
      out.push({ seq: it.map(r => r.ad), pics: it.map(r => szSrc(r.k)), cards: mix(L), szKay: ty, info: SP ? "Resimleri <b>sırayla</b> diz: önce olanı seç" : "Zihni'nin gününü <b>sırayla</b> diz: önce olanı seç" }); } return out; }
  const L = [3, 4, 5][t]; return shuffleArray(SZ_RECIPE.slice()).slice(0, 3).map(([nm, st]) => { const ix = shuffleArray([0, 1, 2, 3, 4]).slice(0, L).sort((a, b) => a - b); return { seq: ix.map(i => st[i]), cards: mix(L), info:`<b>${nm}</b> tarifi: adımları sırayla diz` }; }); }

/* --- Bağlacı Seç (okul öncesinde yok): cümledeki boşluğa uyan zaman / bağlama sözcüğü. Kolay önce–sonra, Orta dün–yarın–ilk önce–en sonunda, Zor çünkü–ama–bu yüzden de karışır --- */
/* KURAL (Bağlacı Seç tek doğru sözcük, 2026-12-03; Sıra ve Zaman denetimi): boşluğa yalnız bir seçenek uyar — "Yemekten ___ ellerimizi yıkarız" (önce de sonra da doğru) "Yemeğe oturmadan ___" oldu; "Karnım acıkmıştı, ___ bir elma yedim" ve "Çok yorulmuştum, ___ erkenden uyudum" cümlelerinde "önce" çeldiricisi ("önce bir elma yedim" de anlamlı) yerine "yarın" geldi */
const SZ_CONJ = [
  [ ["Önce ellerimi yıkadım, ___ yemeğimi yedim.","sonra",["önce"]], ["Yemeğe oturmadan ___ ellerimizi yıkarız.","önce",["sonra"]], ["Ayakkabımı giydim, ___ dışarı çıktım.","sonra",["önce"]], ["Uyumadan ___ dişlerimi fırçalarım.","önce",["sonra"]],
    ["Kahvaltı ettim, ___ okula gittim.","sonra",["önce"]], ["Karşıya geçmeden ___ sağa sola bakarız.","önce",["sonra"]], ["Ödevimi bitirdim, ___ oyun oynadım.","sonra",["önce"]], ["Denize girmeden ___ güneş kremi süreriz.","önce",["sonra"]],
  ["Çorabımı giydim, ___ ayakkabımı giydim.","sonra",["önce"]],
  ["Yemeğe başlamadan ___ sofrayı kurarız.","önce",["sonra"]],
  ["Dişlerimi fırçaladım, ___ yattım.","sonra",["önce"]],
  ["Resim yapmaya başlamadan ___ önlüğümü giyerim.","önce",["sonra"]],
  ["Çantamı hazırladım, ___ okula gittim.","sonra",["önce"]],
  ["Suya girmeden ___ kollukları takarız.","önce",["sonra"]],
  ["Elmayı yıkadım, ___ yedim.","sonra",["önce"]],
  ["Yola çıkmadan ___ kemerimizi takarız.","önce",["sonra"]],
  ["Kitabı okudum, ___ rafa koydum.","sonra",["önce"]],
  ["Pastayı kesmeden ___ mumları üfleriz.","önce",["sonra"]],
  ["Zil çaldı, ___ sınıfa girdik.","sonra",["önce"]],
  ["Eve girmeden ___ ayakkabılarımızı çıkarırız.","önce",["sonra"]] ],
  [ ["Dün parka gittik. ___ sinemaya gideceğiz.","Yarın",["Dün","Geçen hafta"]], ["___ dedemi ziyaret ettim, çok eğlendik.","Dün",["Yarın","Gelecek hafta"]], ["Önce hamuru yoğurduk, sonra fırına koyduk, ___ keki yedik.","en sonunda",["ilk önce","yarın"]],
    ["Ben resim yaparken kardeşim de ___ şarkı söylüyordu.","o sırada",["yarın","gelecek yıl"]], ["___ ayakkabılarımızı giyeriz, sonra dışarı çıkarız.","İlk önce",["En sonunda","Dün"]], ["Film bitti, ___ ışıklar yandı.","sonra",["önce","yarın"]], ["Bu sabah erken kalktım, ___ akşam erken yatacağım.","bu",["dün","geçen"]],
  ["Bugün pazartesi. ___ salı olacak.","Yarın",["Dün","Geçen hafta"]],
  ["___ yağmur yağmıştı; bugün ise güneş var.","Dün",["Yarın","Gelecek hafta"]],
  ["Tohumu ektik, suladık, ___ çiçek açtı.","en sonunda",["ilk önce","yarın"]],
  ["Annem yemek yaparken ben de ___ sofrayı kurdum.","o sırada",["yarın","gelecek yıl"]],
  ["___ ellerimizi ıslatırız, sonra sabunlarız.","İlk önce",["En sonunda","Dün"]],
  ["Şimdi ikinci sınıftayım. ___ yıl üçüncü sınıfa geçeceğim.","Gelecek",["Geçen","Önceki"]],
  ["___ yıl birinci sınıftaydım; şimdi ikinci sınıftayım.","Geçen",["Gelecek","Önümüzdeki"]],
  ["Bugün okula gittim. ___ de gideceğim.","Yarın",["Dün","Geçen gün"]],
  ["Sıraya girdik. En öndeydim, otobüse ___ ben bindim.","ilk önce",["en son","yarın"]],
  ["Ders bitti, ___ teneffüse çıktık.","sonra",["önce","yarın"]],
  ["Şu an kitap okuyorum. Ödevimi ___ bitirmiştim.","az önce",["birazdan","yarın"]],
  ["Şu an hazırlanıyoruz. ___ yola çıkacağız.","Birazdan",["Az önce","Dün"]],
  ["Kahvaltımızı ___ ederiz; akşam yemeğini akşam yeriz.","sabah",["gece","akşam"]] ],
  [ ["Şemsiyemi aldım ___ yağmur yağıyordu.","çünkü",["ama","bu yüzden","sonra"]], ["Çok yorulmuştum, ___ erkenden uyudum.","bu yüzden",["çünkü","ama","yarın"]], ["Parka gitmek istedik ___ hava çok yağmurluydu.","ama",["çünkü","bu yüzden","sonra"]],
    ["Ellerimizi yıkadık, ___ yemeğe oturduk.","sonra",["çünkü","ama","önce"]], ["Ödevimi bitirmeden ___ oyuna başlamam.","önce",["sonra","çünkü","ama"]], ["Karnım acıkmıştı, ___ bir elma yedim.","bu yüzden",["ama","çünkü","yarın"]], ["Montumu giydim ___ hava soğuktu.","çünkü",["ama","bu yüzden","sonra"]],
  ["Su içtim ___ çok susamıştım.","çünkü",["ama","bu yüzden","sonra"]],
  ["Otobüsü kaçırdım, ___ okula geç kaldım.","bu yüzden",["çünkü","ama","önce"]],
  ["Çok çalıştım ___ sınavdan düşük not aldım.","ama",["çünkü","bu yüzden","önce"]],
  ["Kitabı bitirdim, ___ arkadaşıma verdim.","sonra",["çünkü","ama","önce"]],
  ["Yola çıkmadan ___ hava durumuna baktık.","önce",["sonra","çünkü","ama"]],
  ["Ayağım burkuldu, ___ maçta oynayamadım.","bu yüzden",["ama","çünkü","önce"]],
  ["Erken yattım ___ sabah erken kalkacaktım.","çünkü",["ama","bu yüzden","sonra"]],
  ["Pastadan yemek istedim ___ dişim ağrıyordu.","ama",["çünkü","bu yüzden","önce"]],
  ["Bahçeyi suladık ___ çiçekler susamıştı.","çünkü",["ama","bu yüzden","sonra"]],
  ["Yağmur dindi, ___ parka çıktık.","sonra",["çünkü","ama","önce"]],
  ["Kardeşim uyuyordu, ___ sessizce yürüdüm.","bu yüzden",["ama","çünkü","önce"]],
  ["Hava güneşliydi ___ şemsiyemi yanıma aldım.","ama",["çünkü","bu yüzden","önce"]],
  ["Uyumadan ___ kitabımı okurum.","önce",["sonra","çünkü","ama"]] ] ];
function szConjTrials(){ const t = yzT(), N = YZ_N(), K = [2, 3, 4][t], pool = shuffleArray(SZ_CONJ[t].slice()), out = [];
  for(let i = 0; i < pool.length && out.length < N; i++){ const [s, a, d] = pool[i], show = s.replace("___", `<span style="display:inline-block;min-width:64px;border-bottom:3px solid #1F3A5C;margin:0 4px">&nbsp;</span>`);
    out.push(qzMake(skTxt(show, 19), [a].concat(d.slice(0, K - 1)).map(x => `<b style="font-size:18px">${x}</b>`), 0, { prompt:"Boşluğa <b>hangi sözcük</b> gelir?", say: s.replace("___", ", boşluk, "), replay:true, raw:true, text:true, szAns: a })); }
  return out; }

/* zamanı belirsiz kare sorulmaz kuralı (2026-12-29 b): çorap karesi (r3) hiçbir soruda yok; diş fırçalama (r2) yalnız "sabah / okuldan önce" sorularının doğru cevabında kalır, çeldirici olarak hiç gelmez */
/* --- Ne Zaman Yaparız?: okul öncesi "okula gitmeden önce / yatmadan hemen önce …" sorularına günün resimleriyle cevap; okul sonrası bir şeyi ne zaman yaptığımızı bil (yazılı) --- */
/* KURAL (Ne Zaman Yaparız yeni kareler, 2026-12-29 c): zamanı belli kareler doğru cevap ve yanlış seçenek listelerine eklendi; diş fırçalama kareleri (sabah, gece) hiçbir soruda yanlış seçenek olmaz; bir oyunda görülmemiş resim önce gelir; günlük akışta okula gidiş ile okuldan dönüş yan yana gelmez */
const SZ_WHEN_PRE = [ ["Okula gitmeden önce ne yaparız?", ["r2","r4","gz_dis_sabah","gz_yuz","gz_giyin"], ["r6","r7","r8","r9","r10","r11","r12","gz_top","gz_donus","gz_ay","gz_opucuk"]], ["Okuldan eve döndükten sonra ne yaparız?", ["r9","r10","r11","r12","gz_gunbatimi","gz_dis_gece","gz_ay","gz_opucuk"], ["r1","r4","r5","r6","r7","gz_perde","gz_okula","gz_top"]],
  ["Yatmadan hemen önce ne yaparız?", ["r11","gz_dis_gece"], ["r1","r4","r5","r6","r7","r8","gz_perde","gz_okula","gz_top","gz_cicek"]], ["Sabah uyandıktan sonra ne yaparız?", ["r2","r4","gz_perde","gz_dis_sabah","gz_yuz","gz_giyin"], ["r9","r10","r11","r12","gz_ay","gz_opucuk","gz_gunbatimi","gz_baba"]],
  ["Servisle okula varınca ne yaparız?", ["r6","r7","r8","gz_top"], ["r1","r4","r9","r10","r11","r12","gz_perde","gz_ay","gz_opucuk"]], ["Günün en sonunda ne yaparız?", ["r12","gz_opucuk"], ["r1","r4","r5","r6","r7","r8","gz_perde","gz_okula","gz_top","gz_cicek"]],
  ["Kahvaltı ettikten sonra okula neyle gideriz?", ["r5"], ["r9","r10","r11","r12","r6"]],
  ["Kahvaltı etmeden önce ne yaparız?",["r1","r2","gz_perde","gz_yuz","gz_dis_sabah"],["r6","r7","r8","r9","r10","r11","r12","gz_top","gz_donus","gz_ay","gz_opucuk"]],
  ["Akşam yemeğinden sonra ne yaparız?",["r10","r11","r12","gz_dis_gece","gz_ay","gz_opucuk"],["r1","r4","r5","r6","r7","r8","gz_perde","gz_okula","gz_top"]],
  ["Gece olunca ne yaparız?",["r12","gz_opucuk","gz_ay","gz_dis_gece"],["r1","r4","r5","r6","r7","r8","gz_perde","gz_okula","gz_top","gz_cicek","gz_sandvic"]],
  ["Öğle olunca okulda ne yaparız?",["r7","gz_top"],["r1","r4","r9","r10","r11","r12","gz_perde","gz_ay","gz_opucuk"]],
  ["Günün en başında ne yaparız?",["r1","gz_perde"],["r5","r6","r7","r8","r9","r10","r11","r12","gz_top","gz_donus","gz_ay","gz_opucuk","gz_gunbatimi"]],
  ["Banyo yaptıktan sonra ne yaparız?",["r11","r12","gz_opucuk"],["r1","r4","r5","r6","r7","r8","gz_perde","gz_okula","gz_top"]]   /* 2026-12-14 b: "giyiniyor" çıkarıldı — banyodan sonra da giyinilir (mantık denetimi) */,
  ["Giyindikten sonra ne yaparız?",["r4","r5","gz_okula"],["r1","r9","r10","r11","r12","gz_ay","gz_opucuk"]] ];
const SZ_WHEN_POST = [ ["Ne zaman şemsiye açarız?","Yağmur yağınca",["Güneş açınca","Uyurken","Yemek yerken"]], ["Ne zaman ellerimizi yıkarız?","Yemekten önce",["Uyurken","Yüzerken","Koşarken"]],
  ["Ne zaman \"İyi geceler\" deriz?","Yatmadan önce",["Sabah kalkınca","Okula girerken","Öğle yemeğinde"]], ["Ne zaman \"Günaydın\" deriz?","Sabah",["Gece","Akşam","Öğleden sonra"]],
  ["Ne zaman kalın mont giyeriz?","Hava soğukken",["Hava sıcakken","Denize girerken","Uyurken"]], ["Ne zaman emniyet kemerimizi takarız?","Arabaya binince",["Yemek yerken","Uyurken","Parkta koşarken"]],
  ["Ne zaman karşıdan karşıya geçeriz?","Yayalara yeşil ışık yanınca",["Kırmızı ışık yanınca","Araba gelirken","Gözümüz kapalıyken"]], ["Ne zaman denize gireriz?","Yazın",["Kışın","Kar yağarken","Gece yarısı"]],
  ["Ne zaman kardan adam yaparız?","Kışın kar yağınca",["Yazın","Yaprak dökülünce","Güneş yakarken"]], ["Ne zaman pijama giyeriz?","Yatmadan önce",["Okula giderken","Parka çıkarken","Misafirliğe giderken"]],
  ["Ne zaman ödevimizi yaparız?","Okuldan geldikten sonra",["Uyurken","Banyo yaparken","Okula giderken"]], ["Ne zaman pastanın üzerindeki mumları üfleriz?","Doğum gününde",["Diş fırçalarken","Uyurken","Servise binerken"]],
  ["Ne zaman dişlerimizi fırçalarız?","Yemekten sonra",["Yüzerken","Ders dinlerken","Koşarken"]],
  ["Ne zaman güneş gözlüğü takarız?","Güneş parlarken",["Gece","Yağmur yağarken","Uyurken"]],
  ["Ne zaman ışıkları yakarız?","Hava kararınca",["Öğle vakti","Güneş doğunca","Evden çıkarken"]],
  ["Ne zaman \"Afiyet olsun\" deriz?","Yemek yenirken",["Uyurken","Yolda yürürken","Biri hapşırınca"]],
  ["Ne zaman \"Geçmiş olsun\" deriz?","Biri hasta olunca",["Biri yarışma kazanınca","Sabah kalkınca","Yemekten önce"]],
  ["Ne zaman kask takarız?","Bisiklete binerken",["Yemek yerken","Kitap okurken","Uyurken"]],
  ["Ne zaman okula gideriz?","Hafta içi sabahları",["Gece yarısı","Yaz tatilinde","Bayram günü"]],
  ["Ne zaman çiçekler açar?","İlkbaharda",["Kar yağarken","Kışın","Yapraklar dökülürken"]],
  ["Ne zaman yapraklar sararıp dökülür?","Sonbaharda",["Yazın","İlkbaharda","Çiçekler açarken"]],
  ["Ne zaman bot ve eldiven giyeriz?","Kar yağdığında",["Denize girerken","Hava çok sıcakken","Uyurken"]],
  ["Ne zaman kapıyı çalarız?","Bir eve girmeden önce",["Evden çıktıktan sonra","Uyurken","Yemek yerken"]],
  ["Ne zaman \"Teşekkür ederim\" deriz?","Biri bize yardım edince",["Birinin ayağına basınca","Yatmaya giderken","Sabah uyanınca"]] ];
/* KURAL (soru havuzu dar kalmaz, 2026-12-13 a): yazılı soru havuzu her düzeyde bir oturumun en az iki katıdır ve okul sonrası en az 20, okul öncesi en az 12 kayıt tutar — çocuk çalışmayı arka arkaya açtığında aynı soruları görmez. Ne Zaman Yaparız? okul sonrası 12 → 24, okul öncesi 7 → 14; Bağlacı Seç 8/7/7 → 20/20/20. Yeni kayıt eklenirken var olan kayıtlar silinmez; ölçüm: soru_havuzu.py */
function szWhenTrials(){ const t = yzT(), N = YZ_N(), out = [];
  if(isPre()){ const K = [2, 3, 3][t], qc = mkCycle(SZ_WHEN_PRE.map((_, i) => i)), sig = new Set(), kul = new Set();
    for(let g = 0; g < 200 && out.length < N; g++){ const [q, R0, D0] = SZ_WHEN_PRE[qc()], R = R0.filter(k => szSrc(k)), D = D0.filter(k => szSrc(k)), yeni = (a) => { const b = a.filter(k => !kul.has(k)); return b.length ? b : a; };   /* 2026-12-29 c: yeni kareler paket inince seçilir; bir oyunda görülmemiş resim önce gelir (kaynaklar döner kuralı) */
      const r = randomItem(yeni(R)), Dk = D.filter(k => !(r === "r1" && k === "r3") && !(r === "r3" && k === "r1")), Dy = shuffleArray(Dk.filter(k => !kul.has(k))), dis = Dy.concat(shuffleArray(Dk.filter(k => kul.has(k)))).slice(0, K - 1), key = q + r; if(sig.has(key)) continue; sig.add(key); [r].concat(dis).forEach(k => kul.add(k));
      out.push(qzMake("", [r].concat(dis).map(szPic), 0, { prompt:`<b>${q}</b>`, say: q, replay:true, szAns: r })); }
    return out; }
  const K = [3, 4, 4][t]; return shuffleArray(SZ_WHEN_POST.slice()).slice(0, N).map(([q, a, d]) => qzMake(skTxt(q, 19), [a].concat(d.slice(0, K - 1)).map(x => `<b style="font-size:17px">${x}</b>`), 0, { prompt:"Doğru cevaba dokun", say: q, replay:true, raw:true, text:true, szAns: a })); }

/* --- Hikâyenin Sonu (Başlığını Bul mantığından uyarlama, 30 Kasım 2026 d sürümü): dört kareli hikâyenin ilk kareleri; son kareyi bul. Zor'da son kare yerine hikâyenin ilk karesi de çeldiricidir;
   okul sonrası Zor'da hikâyenin bütün kareleri gösterilir ve adı (başlığı) seçilir --- */
/* KURAL (Hikâyenin Sonu açık kare ve seçenek sayısı, 2026-12-30 a; kullanıcı kararı): okul öncesinde Başlangıç'ta üstte iki açık kare ve iki seçenek, Orta'da üç açık kare ve iki seçenek, Zor'da üç açık kare ve üç seçenek vardır
   (önceden hep üç açık kare, 2 – 3 – 3 seçenek). İki açık karede dört kareli hikâyenin sondan önceki iki karesi gösterilir; üç kareli günlük iş dizileri yalnız iki açık kareli düzeyde sorulur. Okul sonrası değişmedi */
const SZ_END = { pre:{ k:[2, 2, 3], gor:[2, 3, 3], same:[false, false, true], title:[false, false, false] }, post:{ k:[3, 4, 4], same:[false, false, true], title:[false, false, true] } };
function szEndTrials(){ const t = yzT(), pre = isPre(), c = SZ_END[pre ? "pre" : "post"], K = c.k[t], S = szStoryOk(), N = YZ_N(), out = [], sig = new Set(); if(S.length < 2) return out;
  const GOR = c.gor ? c.gor[t] : 0, SH = (szHikayeler().length >= S.length ? szHikayeler().concat(szMiniler()) : S).filter(x => !GOR || x.fr.length - 1 >= GOR), scH = mkCycle(SH.map((_, i) => i));   /* kaynaklar döner kuralı (2026-12-29 b): "nasıl biter" sorusu 11 hikâyeden desteyle gelir; başlık sorusu (okul sonrası Zor) adı yazılı beş hikâyede kalır */
  const kc = mkCycle(c.title[t] ? ["son","ad"] : ["son"]), sc = mkCycle(S.map((_, i) => i)), NN = c.title[t] ? N : Math.min(N, SH.length);   /* Sıra ve Zaman turda aynı soru yok kuralı: yalnız "nasıl biter" sorulan turda soru sayısı hikâye sayısını aşmaz (5 hikâye) — önceden 6–8 soruluk turda bir hikâye iki kez soruluyordu */
  for(let g = 0; g < 300 && out.length < NN; g++){ const kind = kc(), st = kind === "ad" ? S[sc()] : SH[scH()], others = (kind === "ad" ? S : SH).filter(x => x !== st);
    if(kind === "ad"){ const key = "ad" + st.id; if(sig.has(key) && g < 200) continue; sig.add(key);
      out.push(qzMake(szStripHtml(st.fr.map(k => ({ k })), -1), [st.ad].concat(shuffleArray(others.map(x => x.ad)).slice(0, K - 1)).map(x => `<b style="font-size:17px">${x}</b>`), 0, { prompt:"Bu hikâyenin <b>adı</b> ne olabilir?", say:"Bu hikâyenin adı ne olabilir?", raw:true, text:true, szAns: st.ad })); continue; }
    const son = st.fr.length - 1; let dis = shuffleArray(others.map(x => x.fr[x.fr.length - 1])); if(c.same[t]) dis = [st.fr[0]].concat(dis); dis = dis.slice(0, K - 1); const key = "son" + st.id; if(sig.has(key) && g < 200) continue; sig.add(key);
    const ser = GOR ? st.fr.slice(son - GOR) : st.fr;   /* açık kareler: sondan önceki GOR kare + boş son kare */
    out.push(qzMake(szStripHtml(ser.map(k => ({ k })), ser.length - 1), [st.fr[son]].concat(dis).map(szPic), 0, { prompt:"Hikâye <b>nasıl biter</b>?", say:"Hikâye nasıl biter? Son kareyi bul.", raw:true, replay: pre, szAns: st.fr[son] })); }
  return out; }

/* --- Resimlerle Hikâye Anlat (sözlü; yalnız Bilişsel Etkinlik): çocuk hikâyenin karelerine bakarak hikâyeyi anlatır; yetişkin anlatamadığı kareleri hata sayar.
   Kolay: üç kare sırayla ve yardımcı sorularla; Orta: dört kare sırayla; Zor: dört kare karışık — çocuk önce sırayı bulur, sonra anlatır (doğru sıra yetişkin notunda) --- */
/* KURAL (Resimlerle Hikâye Anlat 2 – 3 – 4 resim, 2026-12-29 d; kullanıcı: "zorluk aşamalarına göre 2-3-4 resim ile anlatma olsun"): Başlangıç iki, Orta üç, Zor dört resim (Zor'da resimler karışık durur). Önceden 3 – 4 – 4 resimdi.
   Hikâye 11 hikâye + üç kareli dört günlük iş dizisinden gelir (iki–üç resimde), son anlatılan hikâyeler yeniden gelmez (kaynaklar döner kuralı, 1231) — önceden yalnız beş hikâye vardı */
function szTellTrials(){ const t = yzT(), L = [2, 3, 4][t], H = szHikayeler().length ? szHikayeler() : szStoryOk(), S = L <= 3 ? H.concat(szMiniler()) : H; if(!S.length) return [];
  const son = (window.__zaTellSon = window.__zaTellSon || []), taze = S.filter(x => !son.includes(x.fr[0])), st = randomItem(taze.length ? taze : S); son.push(st.fr[0]); while(son.length > Math.max(1, S.length - 3)) son.shift();
  const n = st.fr.length, tum = Array.from({length: n}, (_, i) => i), ix = L >= n ? tum : shuffleArray(tum).slice(0, L).sort((a, b) => a - b), fr = ix.map(i => st.fr[i]);
  const ord = t === 2 ? (() => { let o; do { o = shuffleArray(fr.map((_, i) => i)); } while(o.every((v, i) => v === i)); return o; })() : fr.map((_, i) => i);
  return [{ st, fr, ord, t }]; }
function szTellRender(items){ const it = items && items[0]; if(!it) return `<div class="aud-list"><div class="aud-note">Resimler yükleniyor…</div></div>`; const L = "ABCD";
  const cells = it.ord.map((i, n) => `<div style="position:relative;border:2px solid var(--line);border-radius:14px;background:#fff;padding:4px;aspect-ratio:1/1;box-sizing:border-box"><img src="${szSrc(it.fr[i])}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:10px;display:block"><span style="position:absolute;left:8px;top:8px;min-width:26px;height:26px;border-radius:13px;background:#1F3A5C;color:#fff;font-weight:900;font-size:14px;display:flex;align-items:center;justify-content:center">${it.t === 2 ? L[n] : n + 1}</span></div>`).join("");
  const order = it.t === 2 ? it.fr.map((_, i) => L[it.ord.indexOf(i)]).join(" → ") : "";
  const note = it.t === 0 ? "Çocuk iki resme sırayla bakarak hikâyeyi anlatsın. Takılırsa sorun: <b>“Önce ne oldu? Sonra ne oldu?”</b>"
    : it.t === 1 ? "Çocuk üç resme sırayla bakarak hikâyeyi anlatsın; <b>önce, sonra, en sonunda</b> gibi sözcükler kullanmasını bekleyin, yardımcı soru sormayın."
    : "Resimler karışık. Çocuk önce hangi resmin ilk, hangisinin son olduğunu söylesin, sonra hikâyeyi o sırayla anlatsın.";
  return `<div class="aud-list"><div class="aud-note">${note} Anlatamadığı ya da yanlış yere koyduğu her kareyi hata sayısına ekleyin.</div>
    ${(() => { const n = it.ord.length;   /* KURAL (Resimlerle Hikâye Anlat yatayda bütün resimler görünür, 2026-12-29 d; kullanıcı: "yatayda resimlerin hepsi görünmüyor"): yatayda kareler tek sırada ve ekran boyuna göre, dikeyde iki sütun — düzen ekran yönüne CSS ile bağlıdır (medya sorgusu).
        Önceden yön tahta çizilirken bir kez ölçülüyor, telefon sonradan çevrilince resimler iki sütunda kalıp ekrana sığmıyordu */
      return `<style>.sz-tell-g{display:grid;gap:8px;margin:6px auto;width:100%;box-sizing:border-box;grid-column:1 / -1;grid-template-columns:repeat(2, minmax(0, 1fr));max-width:min(440px, 100%)}@media (orientation: landscape){.sz-tell-g{grid-template-columns:repeat(var(--szn), minmax(0, 1fr));max-width:min(100%, calc((var(--zaIH, 100vh) - 205px) * var(--szn) + (var(--szn) - 1) * 8px))}}</style><div class="sz-tell-g" style="--szn:${n}">${cells}</div>`; })()}
    <div class="aud-note">Hikâye: <b>${it.st.ad}</b>${order ? ` · Doğru sıra: <b>${order}</b>` : ""}</div></div>`; }

/* --- Kim Önce Geldi? (30 Kasım 2026 e sürümü): Ali, Ayşe, Can ve Elif'in geliş sırasını dinle; kim önce, kim en son geldi? Okul öncesi Kolay iki çocuk; Orta sırayla anlatım;
   Zor ve okul sonrası "X, Y'den önce/sonra geldi" ilişkileri karışık sırayla söylenir — yan yana gelenlerin ilişkileri verildiği için sıra her zaman tek türlüdür --- */
const SZ_KID = [ { k:"kid_ali", n:"Ali", abl:"Ali'den" }, { k:"kid_ayse", n:"Ayşe", abl:"Ayşe'den" }, { k:"kid_can", n:"Can", abl:"Can'dan" }, { k:"kid_elif", n:"Elif", abl:"Elif'ten" } ];
const SZ_ORDW = ["ilk","ikinci","üçüncü","dördüncü","beşinci","altıncı"];
const SZ_WHO = { pre:{ n:[2, 3, 3], mode:["rel","seq","rel"] }, post:{ n:[3, 4, 4], mode:["rel","rel","rel2"] } };
function szWhoTrials(){ const t = yzT(), pre = isPre(), c = SZ_WHO[pre ? "pre" : "post"], n = c.n[t], mode = c.mode[t], N = YZ_N(), out = [], sig = new Set(); if(!SZ_KID.every(x => szSrc(x.k))) return out;
  for(let g = 0; g < 300 && out.length < N; g++){ const ord = shuffleArray(SZ_KID.slice()).slice(0, n); let sent;
    if(mode === "seq") sent = ord.map((k, i) => i === 0 ? `Önce ${k.n} geldi.` : i === n - 1 ? `En son ${k.n} geldi.` : `Sonra ${k.n} geldi.`);
    else sent = shuffleArray(ord.slice(1).map((k, i) => Math.random() < 0.5 ? `${ord[i].n}, ${k.abl} önce geldi.` : `${k.n}, ${ord[i].abl} sonra geldi.`));
    let q, ans;
    if(mode === "rel2" && Math.random() < 0.6){ if(Math.random() < 0.5){ const i = 1 + Math.floor(Math.random() * (n - 2)); q = `Kim <b>${SZ_ORDW[i]}</b> geldi?`; ans = i; } else { const i = Math.floor(Math.random() * (n - 1)); q = `<b>${ord[i].abl} hemen sonra</b> kim geldi?`; ans = i + 1; } }
    else if(mode === "seq" && Math.random() < 0.4){ const i = Math.floor(Math.random() * (n - 1)); q = `<b>${ord[i].abl} sonra</b> kim geldi?`; ans = i + 1; }
    else { const first = Math.random() < 0.5; q = n === 2 ? `Kim <b>${first ? "önce" : "sonra"}</b> geldi?` : `Kim <b>${first ? "ilk" : "en son"}</b> geldi?`; ans = first ? 0 : n - 1; }
    const tx = "Çocuklar parka geliyor. " + sent.join(" "), key = tx + q; if(sig.has(key)) continue; sig.add(key);
    const opts = shuffleArray(ord.slice()), a = opts.indexOf(ord[ans]);
    out.push(qzMake(skTxt(tx), opts.map(k => szLblPic(szSrc(k.k), k.n)), a, { prompt: q, say: `${tx} ${q.replace(/<[^>]+>/g, "")}`, replay:true, raw:true, fixed:true, cell:100, szAns: ord[ans].n })); }
  return out; }

/* --- Yön Tarifi (Yön Bulma mantığından uyarlama, 30 Kasım 2026 e sürümü): bir sokakta yan yana binalar; Zihni soldan sağa yürür. Tarifi dinle ve varılan binaya haritada dokun.
   Sorular: kaçıncı bina, X'ten hemen sonra/önce, X'in sağında/solunda, X'e kadar yürü ve bir/iki bina daha ilerle; okul sonrası Zor'da sokağın iki yakası: X'in karşısı, karşıya geçip yürümek --- */
const SZ_BLD = [ { k:"b_ev", n:"ev", abl:"evden", gen:"evin", dat:"eve" }, { k:"b_okul", n:"okul", abl:"okuldan", gen:"okulun", dat:"okula" }, { k:"b_market", n:"market", abl:"marketten", gen:"marketin", dat:"markete" },
  { k:"b_firin", n:"fırın", abl:"fırından", gen:"fırının", dat:"fırına" }, { k:"b_eczane", n:"eczane", abl:"eczaneden", gen:"eczanenin", dat:"eczaneye" }, { k:"b_kutup", n:"kütüphane", abl:"kütüphaneden", gen:"kütüphanenin", dat:"kütüphaneye" },
  { k:"b_hastane", n:"hastane", abl:"hastaneden", gen:"hastanenin", dat:"hastaneye" }, { k:"b_itfaiye", n:"itfaiye", abl:"itfaiyeden", gen:"itfaiyenin", dat:"itfaiyeye" } ];
const SZ_MAPC = { pre:{ L:[3, 4, 4], rows:[1, 1, 1], q:[["ord","next"], ["ord","right","left","prev"], ["multi","right","left"]] }, post:{ L:[4, 5, 4], rows:[1, 1, 2], q:[["ord","next","prev","right","left"], ["multi","multi","right","left","ord"], ["kar","karw","multi"]] } };
function szMapTrials(){ const t = yzT(), pre = isPre(), c = SZ_MAPC[pre ? "pre" : "post"], L = c.L[t], R = c.rows[t], qc = mkCycle(c.q[t]), N = YZ_N(), out = [], sig = new Set(); if(!SZ_BLD.every(b => szSrc(b.k))) return out;
  for(let g = 0; g < 400 && out.length < N; g++){ const bl = shuffleArray(SZ_BLD.slice()).slice(0, L * R), at = (r, i) => bl[r * L + i], kind = qc(); let q, ans;
    const i = Math.floor(Math.random() * L), r = R > 1 ? Math.floor(Math.random() * 2) : 0, B = at(r, i);
    if(kind === "ord"){ q = `Zihni yolda yürüyor. Geçtiği <b>${SZ_ORDW[i] === "ilk" ? "ilk" : SZ_ORDW[i]}</b> bina hangisi?`; ans = i; }   /* KURAL (Yön Tarifi "yolda yürüyor", 2026-12-30 a; kullanıcı): "sağa doğru yürüyor" denmez — Zihni tek yönde yürür, dönüşü yoktur; yön sözü gereksiz kafa karıştırır */
    else if(kind === "next"){ if(i >= L - 1) continue; q = `<b>${szCap(B.abl)} hemen sonra</b> hangi bina var?`; ans = r * L + i + 1; }
    else if(kind === "prev"){ if(i < 1) continue; q = `<b>${szCap(B.abl)} hemen önce</b> hangi bina var?`; ans = r * L + i - 1; }
    else if(kind === "right"){ if(i >= L - 1) continue; q = `<b>${szCap(B.gen)} sağındaki</b> bina hangisi?`; ans = r * L + i + 1; }
    else if(kind === "left"){ if(i < 1) continue; q = `<b>${szCap(B.gen)} solundaki</b> bina hangisi?`; ans = r * L + i - 1; }
    else if(kind === "multi"){ const k = pre ? 1 : 1 + Math.floor(Math.random() * 2); if(i + k > L - 1) continue; q = `<b>${szCap(B.dat)} kadar</b> yürü, sonra <b>${k === 1 ? "bir" : "iki"} bina daha</b> ilerle. Nereye vardın?`; ans = r * L + i + k; }
    else if(kind === "kar"){ q = `<b>${szCap(B.gen)} karşısındaki</b> bina hangisi?`; ans = (1 - r) * L + i; }
    else { const d = Math.random() < 0.5 ? 1 : -1; if(i + d < 0 || i + d > L - 1) continue; q = `<b>${szCap(B.gen)} karşısına</b> geç, sonra bir bina <b>${d > 0 ? "sağa" : "sola"}</b> yürü. Nereye vardın?`; ans = (1 - r) * L + i + d; }
    const key = bl.map(b => b.n).join() + q; if(sig.has(key)) continue; sig.add(key);
    out.push({ L, R, bl, ans, prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: true }); }
  return out; }
function szMapRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), L = tr.L, R = tr.R, Hh = yzFit(isLs, H), g = 6, zw = isLs ? 44 : 34, lab = 16;
  /* KURAL (Yön Tarifi yerleşimi, 2026-11-30): dikeyde tarif haritanın üstünde, yatayda solunda (harita yüksekliği binalara kalır) */
  const top = isLs ? 0 : 70, road = R > 1 ? 30 : 12, mapW = isLs ? W * 0.62 : W, cell = Math.floor(Math.max(54, Math.min((mapW - zw - 8 - (L - 1) * g) / L, (Hh - top - road - R * (lab + 8) - 14) / R, 130 * tabletScale())));
  const bcell = (r, i) => { const j = r * L + i, b = tr.bl[j], mk = st.phase === "fb" ? (j === tr.ans ? " ok" : j === st.pick ? " bad" : "") : "";
    return `<div class="wm-pic${mk}" data-mt="${j}" style="width:${cell}px;height:${cell + lab}px;padding:2px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center"><div style="width:${cell - 6}px;height:${cell - 6}px">${szPic(b.k)}</div><b style="font-size:12px;line-height:${lab}px;white-space:nowrap">${szCap(b.n)}</b></div>`; };
  const row = (r) => `<div style="display:flex;gap:${g}px">${Array.from({length: L}, (_, i) => bcell(r, i)).join("")}</div>`;
  const z = `<div style="width:${zw}px;height:${zw}px;flex:0 0 auto">${szZihni()}</div>`, arrow = `<div style="font-size:18px;font-weight:900;color:#1F3A5C;line-height:1">→</div>`;
  const street = `<div style="height:${road}px;background:#C9CFD6;border-radius:6px;position:relative;margin:4px 0">${R > 1 ? `<div style="position:absolute;left:8px;right:8px;top:50%;border-top:3px dashed #fff"></div>` : ""}</div>`;
  const map = `<div style="display:flex;align-items:${R > 1 ? "center" : "flex-end"};gap:6px;justify-content:center"><div style="display:flex;flex-direction:column;align-items:center">${z}${arrow}</div><div>${R > 1 ? row(0) + street + row(1) : row(0) + street}</div></div>`;
  const q = `<div style="display:flex;align-items:center;gap:8px;justify-content:center;margin:0 auto 8px;max-width:560px"><div style="font-size:17px;font-weight:700;line-height:1.3;text-align:center">${tr.prompt}</div>${tr.replay ? `<button type="button" class="wm-btn diff" data-mtbtn="qz-replay" style="flex:0 0 auto;width:44px;height:44px;padding:0;margin:0">🔊</button>` : ""}</div>`;
  const info = st.phase === "fb" ? (st.pick === tr.ans ? "<b>Buldun!</b>" : "Doğrusu yeşil olan bina") : "Tarifi dinle, varılan binaya <b>dokun</b>";
  return { info, body: dots + (isLs ? `<div style="display:flex;align-items:center;gap:12px;justify-content:center"><div style="flex:0 1 ${Math.round(W * 0.33)}px">${q}</div>${map}</div>` : q + map) }; }

/* ===================== YÖN VE KOD ===================== */
const szIn = (n, x, y) => x >= 0 && y >= 0 && x < n && y < n;
const SZ_STAR = `<svg viewBox="0 0 100 100" style="width:78%;height:78%;display:block;margin:auto"><polygon points="50,6 61,37 94,37 67,57 77,90 50,70 23,90 33,57 6,37 39,37" fill="#FFC21A" stroke="#B37A00" stroke-width="4" stroke-linejoin="round"/></svg>`;
const SZ_ROCK = `<svg viewBox="0 0 100 100" style="width:80%;height:80%;display:block;margin:auto"><path d="M14 74 L26 40 L46 26 L70 30 L86 52 L84 76 Z" fill="#9AA5B1" stroke="#5B6672" stroke-width="5" stroke-linejoin="round"/></svg>`;
function szZihni(){ const p = zihniPose("happy"); return p ? `<img src="${p.u}" alt="" style="width:86%;height:86%;object-fit:contain">` : mascotSVG("happy"); }
function szCellSize(st, W, H, isLs, n, topH){ const Hh = yzFit(isLs, H), gp = isLs ? 4 : 6; return { gp, cell: Math.floor(Math.max(isLs ? 28 : 32, Math.min(isLs ? (Hh - (n - 1) * gp) / n : (Hh - topH - 22 - (n - 1) * gp) / n, ((isLs ? W * 0.58 : W) - (n - 1) * gp) / n, 92 * tabletScale()))) }; }
const szChip = (inner, ac, style) => `<div style="width:${ac}px;height:${ac}px;border:2px solid var(--line);border-radius:10px;background:#fff;padding:3px;box-sizing:border-box;position:relative;${style || ""}">${inner}</div>`;
function szWalk(n, m, opts){ opts = opts || {}; for(let g = 0; g < 200; g++){ const s = Math.floor(Math.random() * n * n); let x = s % n, y = Math.floor(s / n), prev = null; const mv = []; let ok = true;
    for(let k = 0; k < m; k++){ const ds = Object.keys(ZP_D).filter(d => { const [dx, dy] = ZP_D[d]; return szIn(n, x + dx, y + dy) && !(prev && ZP_D[prev][0] === -dx && ZP_D[prev][1] === -dy) && !(opts.dirs && !opts.dirs.includes(d)); }); if(!ds.length){ ok = false; break; } const d = randomItem(ds); mv.push(d); x += ZP_D[d][0]; y += ZP_D[d][1]; prev = d; }
    if(ok && y * n + x !== s) return { start: s, mv, end: y * n + x }; } return null; }

/* --- Tekrar Kodu (Zihni Nereye Varır? mantığından uyarlama): kodda her ok bir sayıyla gelir — o yöne o kadar kare git; Zihni'nin varacağı kareye dokun --- */
/* KURAL (Tekrar Kodu: 1 – 2 – 3 komut, hep 9 kare, 2026-12-29 b; kullanıcı — "oyun içindeki varyasyonları gözden geçir; şu anda hep iki aynı yöne hareket veriyor; zorluk aşamalarına göre 1 – 2 – 3 hareket olsun okul öncesinde, kare sayısı hep 9 olsun, okul sonrasını buna göre düzenle"): okul öncesinde tahta her düzeyde 3 × 3'tür (9 kare) ve komut (ok × sayı) sayısı Başlangıç 1, Orta 2, Zor 3'tür; okul sonrasında tahta hep 4 × 4 (16 kare), komut sayısı 2 – 3 – 4'tür. Sayılar okul öncesinde ×1 – ×2, okul sonrasında ×1 – ×3'tür. Önceden Başlangıç'ta 3 × 3 tahtada tek komut yalnız "×2" olabiliyordu (hep aynı soru kalıbı) ve tahta düzeyle büyüyordu. Bir oyunda ilk komutun yönü dört yön arasında, sayısı da değerler arasında döner (hep aynı yön ya da hep ×2 gelmez); art arda iki komut aynı ya da zıt yöne gitmez; aynı soru iki kez gelmez */
const SZ_REP = { pre:{ n:[3, 3, 3], b:[1, 2, 3], k:[1, 2] }, post:{ n:[4, 4, 4], b:[2, 3, 4], k:[1, 3] } };
function szRepTrials(){ const t = yzT(), c = SZ_REP[isPre() ? "pre" : "post"], n = c.n[t], B = c.b[t], N = YZ_N(), out = [], sig = new Set(), K = Array.from({length: c.k[1] - c.k[0] + 1}, (_, i) => c.k[0] + i), dc = mkCycle(Object.keys(ZP_D)), kc = mkCycle(K); let d0 = dc(), k0 = kc();
  for(let g = 0; g < 900 && out.length < N; g++){ const bas = Array.from({length: n * n}, (_, i) => i).filter(i => szIn(n, i % n + ZP_D[d0][0] * k0, Math.floor(i / n) + ZP_D[d0][1] * k0)); if(!bas.length){ k0 = kc(); continue; }
    const s = randomItem(bas); let x = s % n + ZP_D[d0][0] * k0, y = Math.floor(s / n) + ZP_D[d0][1] * k0, prev = d0, pk = k0; const bl = [[d0, k0]], gez = new Set([s, y * n + x]); let ok = true;
    for(let b = 1; b < B; b++){ let opts = []; Object.keys(ZP_D).forEach(d => { if(d === prev || (ZP_D[prev][0] === -ZP_D[d][0] && ZP_D[prev][1] === -ZP_D[d][1])) return; K.forEach(k => { const nx = x + ZP_D[d][0] * k, ny = y + ZP_D[d][1] * k; if(szIn(n, nx, ny) && !gez.has(ny * n + nx)) opts.push([d, k]); }); });
      if(!opts.length){ ok = false; break; } const baska = opts.filter(o => o[1] !== pk); if(baska.length && Math.random() < 0.6) opts = baska; const [d, k] = randomItem(opts); bl.push([d, k]); x += ZP_D[d][0] * k; y += ZP_D[d][1] * k; gez.add(y * n + x); prev = d; pk = k; }
    const end = y * n + x, key = s + ":" + bl.join(";"); if(!ok || end === s || sig.has(key)) continue; sig.add(key); out.push({ n, start: s, bl, end }); d0 = dc(); k0 = kc(); }
  return out; }
function szRepRender(st, W, H, isLs){ const tr = st.trials[st.ti], n = tr.n, dots = yzDots(st), ac = isLs ? 40 : 46;
  const chips = `<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:0 auto 10px">${tr.bl.map(([d, k]) => `<div style="display:flex;align-items:center;gap:4px;border:2px solid var(--line);border-radius:12px;background:#fff;padding:3px 8px 3px 3px">${szChip(zpArrow(d), ac, "border:0;padding:2px")}<b style="font-size:22px;color:#1F3A5C">×${k}</b></div>`).join("")}</div>`;
  const { gp, cell } = szCellSize(st, W, H, isLs, n, ac + 20), z = szZihni();
  const grid = `<div style="display:grid;grid-template-columns:repeat(${n}, ${cell}px);gap:${gp}px;justify-content:center">${Array.from({length: n * n}, (_, i) => { const mk = st.phase === "fb" ? (i === tr.end ? " ok" : i === st.pick ? " bad" : "") : ""; return `<div class="wm-pic${mk}" data-mt="${i}" style="width:${cell}px;height:${cell}px;padding:0;box-sizing:border-box;${i === tr.start ? "background:#FFF6D6" : ""}">${i === tr.start ? z : ""}</div>`; }).join("")}</div>`;
  const info = st.phase === "fb" ? (st.pick === tr.end ? "<b>Buldun!</b>" : "Doğrusu yeşil olan kare") : "Her oku <b>sayısı kadar</b> git: Zihni nereye varır?";
  return { info, body: dots + (isLs ? `<div style="display:flex;gap:16px;align-items:center;justify-content:center"><div style="max-width:${Math.round(W * 0.36)}px">${chips}</div>${grid}</div>` : chips + grid) }; }

/* --- Kodla Yürüt: kodu adım adım yürüt — sıradaki ok yanıp söner, Zihni'nin o okla gideceği kareye dokun; her doğru dokunuşta Zihni bir kare yürür --- */
/* KURAL (Kodla Yürüt adım sayısı, 2026-12-29 d; kullanıcı: "zor aşama 4 ilerlemeli olsun"): okul öncesinde kod 2 – 3 – 4 adımdır (önceden 2 – 3 – 3: Orta ile Zor aynı uzunluktaydı) */
function szRunTrials(){ const t = yzT(), pre = isPre(), n = (pre ? [3, 3, 4] : [4, 5, 5])[t], m = (pre ? [2, 3, 4] : [4, 5, 6])[t], T = (pre ? [3, 3, 4] : [4, 4, 5])[t], out = [], sig = new Set();
  for(let g = 0; g < 200 && out.length < T; g++){ const w = szWalk(n, m); if(!w) continue; const key = w.start + w.mv.join(""); if(sig.has(key)) continue; sig.add(key); out.push({ n, start: w.start, mv: w.mv }); }
  return out; }
function szRunRender(st, W, H, isLs){ const tr = st.trials[st.ti], n = tr.n, dots = yzDots(st), k = st.k || 0, ac = Math.max(30, Math.min(42, Math.floor(((isLs ? W * 0.36 : W) - 10) / Math.max(4, tr.mv.length)) - 8));
  const arrows = `<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 auto 10px;max-width:${isLs ? Math.round(W * 0.36) : W}px">${tr.mv.map((d, i) => szChip(zpArrow(d), ac, i < k ? "opacity:.35" : i === k && st.phase === "input" ? "border:3px solid #F5A524;box-shadow:0 0 0 3px #F5A52455" : "")).join("")}</div>`;
  const { gp, cell } = szCellSize(st, W, H, isLs, n, ac + 14), z = szZihni(), pos = st.pos, trail = st.trail || [];
  const grid = `<div style="display:grid;grid-template-columns:repeat(${n}, ${cell}px);gap:${gp}px;justify-content:center">${Array.from({length: n * n}, (_, i) => { const mk = st.bad === i ? " bad" : ""; const on = trail.includes(i) && i !== pos;
    return `<div class="wm-pic${mk}" data-mt="${i}" style="width:${cell}px;height:${cell}px;padding:0;box-sizing:border-box;${i === pos ? "background:#FFF6D6" : on ? "background:#E3F6EA" : ""}">${i === pos ? z : on ? `<b style="color:#1B7A3D;font-size:${Math.round(cell * 0.34)}px">${trail.indexOf(i) + 1}</b>` : ""}</div>`; }).join("")}</div>`;
  const info = st.phase === "fb" ? "<b>Kod bitti!</b> Zihni yolunu tamamladı" : "Parlayan oka bak: Zihni <b>hangi kareye</b> gider?";
  return { info, body: dots + (isLs ? `<div style="display:flex;gap:16px;align-items:center;justify-content:center">${arrows}${grid}</div>` : arrows + grid) }; }

/* --- Hatalı Kodu Bul: kod Zihni'yi yıldıza götürmeli ama bir ok yanlış; yanlış oka dokun. Yanlış okun yönü kodda tektir (tek doğru cevap) --- */
/* KURAL (Hatalı Kodu Bul tek yanlış ok, 2026-12-03; Sıra ve Zaman denetimi): kodda yalnız işaretli ok değiştirilince Zihni yıldıza varır; başka bir ok değiştirilince varamaz — önceden kimi kodda iki ayrı ok değiştirilerek de yıldıza varılabiliyordu (iki doğru cevap), çocuğun doğru gördüğü ok yanlış sayılıyordu */
function szBugEk(n, s, code, b, goal, R){ const varis = (c) => { let x = s % n, y = Math.floor(s / n); for(const d of c){ x += ZP_D[d][0]; y += ZP_D[d][1]; if(!szIn(n, x, y) || y >= (R || n)) return -1; } return y * n + x; }; return code.some((cd, j) => j !== b && Object.keys(ZP_D).some(d => { if(d === cd) return false; const c2 = code.slice(); c2[j] = d; return varis(c2) === goal; })); }
/* KURAL (Hatalı Kodu Bul yanlış okun yeri döner, 2026-12-29 d; kullanıcı: "aşırı biçimde ortadaki yön seçiliyor, yine varyasyon sorunu var"): yanlış okun koddaki yeri desteyle döner — bir oyunda her yer eşit sayıda (en çok bir fark) gelir, aynı yer art arda üç kez gelmez.
   Önceden yer zarla seçiliyor, tek doğru cevap süzgecinden en çok ortadaki ok geçiyordu. Okul öncesi Zor'da tahta 16 değil 12 karedir (4 sütun × 3 satır; kullanıcı kararı) */
function szBugTrials(){ const t = yzT(), pre = isPre(), n = (pre ? [3, 3, 4] : [4, 4, 5])[t], R = pre && t === 2 ? 3 : n, m = (pre ? [2, 3, 3] : [3, 4, 5])[t], N = YZ_N(), out = [], sig = new Set();
  const bc = mkCycle(Array.from({length: m}, (_, i) => i)), wc = mkCycle(Object.keys(ZP_D)); let b = bc(), dene = 0;
  for(let g = 0; g < 6000 && out.length < N; g++){ if(++dene > 150){ b = bc(); dene = 0; }   /* bu yer için kod çıkmıyorsa sıradaki yere geçilir */
    const w = szWalk(n, m); if(!w) continue; let x = w.start % n, y = Math.floor(w.start / n), ic = y < R; w.mv.forEach(d => { x += ZP_D[d][0]; y += ZP_D[d][1]; if(y >= R) ic = false; }); if(!ic) continue;
    const used = new Set(w.mv), free = Object.keys(ZP_D).filter(d => !used.has(d)); if(!free.length) continue;
    const wd0 = wc(), wd = free.includes(wd0) ? wd0 : randomItem(free), code = w.mv.slice(); code[b] = wd; x = w.start % n; y = Math.floor(w.start / n); let inG = true; code.forEach(d => { x += ZP_D[d][0]; y += ZP_D[d][1]; if(!szIn(n, x, y) || y >= R) inG = false; });
    if(!inG || y * n + x === w.end) continue; if(szBugEk(n, w.start, code, b, w.end, R)) continue; const key = w.start + code.join(""); if(sig.has(key)) continue; sig.add(key); out.push({ n, rows: R, start: w.start, goal: w.end, code, bad: b, fix: w.mv[b] }); b = bc(); dene = 0; }
  return out; }
function szBugRender(st, W, H, isLs){ const tr = st.trials[st.ti], n = tr.n, dots = yzDots(st), ac = Math.max(36, Math.min(Math.round(52 * tabletScale()), Math.floor(((isLs ? W * 0.36 : W) - 10) / Math.max(4, tr.code.length)) - 8));   /* sıradaki resimler küçülmez kuralı: tablette oklar büyür */
  const chips = `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 auto 10px;max-width:${isLs ? Math.round(W * 0.36) : W}px">${tr.code.map((d, i) => { const fb = st.phase === "fb", mk = fb ? (i === tr.bad ? " ok" : i === st.pick ? " bad" : "") : ""; return `<div class="wm-pic${mk}" data-mt="${i}" style="width:${ac}px;height:${ac}px;padding:3px;box-sizing:border-box">${zpArrow(fb && i === tr.bad ? tr.fix : d)}</div>`; }).join("")}</div>`;
  const { gp, cell } = szCellSize(st, W, H, isLs, n, ac + 14), z = szZihni();
  const grid = `<div style="display:grid;grid-template-columns:repeat(${n}, ${cell}px);gap:${gp}px;justify-content:center;pointer-events:none">${Array.from({length: n * (tr.rows || n)}, (_, i) => `<div class="wm-card" style="width:${cell}px;height:${cell}px;padding:0;box-sizing:border-box;display:flex;align-items:center;justify-content:center;${i === tr.start ? "background:#FFF6D6" : ""}">${i === tr.start ? z : i === tr.goal ? SZ_STAR : ""}</div>`).join("")}</div>`;
  const info = st.phase === "fb" ? (st.pick === tr.bad ? "<b>Buldun!</b> Doğru ok yeşil karede" : "Yanlış ok yeşil olandı; doğrusu yazıldı") : "Kod Zihni'yi yıldıza götürmeli: <b>yanlış ok</b> hangisi?";
  return { info, body: dots + (isLs ? `<div style="display:flex;gap:16px;align-items:center;justify-content:center">${chips}${grid}</div>` : chips + grid) }; }

/* --- Kodu Sen Yaz: oklara dokunarak kodu yaz, Çalıştır'a bas; Zihni kodu yürür. Yıldıza varırsa doğru; varamazsa kod durur, çocuk kodu düzeltir (Sil). Okul sonrası Zor'da yolda kayalar var --- */
function szBfs(n, s, rocks){ const D = Array(n * n).fill(-1); D[s] = 0; const q = [s]; while(q.length){ const c = q.shift(), x = c % n, y = Math.floor(c / n); Object.values(ZP_D).forEach(([dx, dy]) => { const nx = x + dx, ny = y + dy, j = ny * n + nx; if(szIn(n, nx, ny) && D[j] < 0 && !rocks.includes(j)){ D[j] = D[c] + 1; q.push(j); } }); } return D; }
/* KURAL (Kodu Sen Yaz okul öncesi Zor 12 kare, 2026-12-30 a; kullanıcı: "zor seviye 16 yerine 12 küplü olsun"): okul öncesi Zor'da tahta 4 sütun × 3 satırdır (Hatalı Kodu Bul'daki gibi); Zihni, yıldız ve kaya bu 12 karenin içindedir,
   alt sınırın dışına çıkan kod "alanın dışına" sayılır */
function szWriteTrials(){ const t = yzT(), pre = isPre(), n = (pre ? [3, 3, 4] : [4, 5, 5])[t], RW = pre && t === 2 ? 3 : n, dist = (pre ? [2, 3, 4] : [3, 4, 6])[t], R = (pre ? [0, 0, 1] : [0, 1, 3])[t], T = (pre ? [3, 3, 4] : [4, 4, 4])[t], out = [], sig = new Set();
  const dis = Array.from({length: n * n - n * RW}, (_, i) => n * RW + i);   /* tahtanın dışında kalan satırlar (yol aramada kapalı) */
  for(let g = 0; g < 600 && out.length < T; g++){ const s = Math.floor(Math.random() * n * RW), rocks = shuffleArray(Array.from({length: n * RW}, (_, i) => i).filter(i => i !== s)).slice(0, R), D = szBfs(n, s, rocks.concat(dis));
    const goals = D.map((d, i) => d === dist ? i : -1).filter(i => i >= 0 && i < n * RW && !rocks.includes(i)); if(!goals.length) continue; const goal = randomItem(goals);
    if(R){ const D0 = szBfs(n, s, dis); if(D0[goal] === dist && g < 450) continue; }   /* kayalar yolu gerçekten uzatsın */
    const key = s + ":" + goal + ":" + rocks.join(); if(sig.has(key)) continue; sig.add(key); out.push({ n, rows: RW, start: s, goal, rocks, dist, max: Math.min(10, dist + 3) }); }
  return out; }
function szWriteRender(st, W, H, isLs){ const tr = st.trials[st.ti], n = tr.n, dots = yzDots(st), code = st.code || [], ac = isLs ? 32 : 36;
  const strip = `<div style="display:flex;flex-wrap:wrap;gap:5px;justify-content:center;min-height:${ac + 4}px;margin:0 auto 8px;max-width:${isLs ? Math.round(W * 0.4) : W}px">${code.map((d, i) => szChip(zpArrow(d), ac, st.phase === "run" && i === st.k - 1 ? "border:3px solid #F5A524" : "")).join("")}${code.length < tr.max ? szChip("", ac, "border-style:dashed") : ""}</div>`;
  const dis = st.phase !== "input", bs = isLs ? 46 : 54, btn = (id, inner, w) => `<button type="button" class="wm-btn diff" data-mtbtn="${id}" ${dis ? "disabled" : ""} style="width:${w || bs}px;height:${bs}px;padding:6px;margin:0;display:inline-flex;align-items:center;justify-content:center">${inner}</button>`;
  const pad = `<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 auto 10px">${["l","u","d","r"].map(d => btn("szw-" + d, zpArrow(d))).join("")}${btn("szw-del", `<b style="font-size:15px">Sil</b>`, bs + 8)}${btn("szw-go", `<b style="font-size:15px">Çalıştır</b>`, bs + 42)}</div>`;
  const { gp, cell } = szCellSize(st, W, H, isLs, n, ac + 12 + bs + 14), z = szZihni(), pos = st.pos == null ? tr.start : st.pos;
  const grid = `<div style="display:grid;grid-template-columns:repeat(${n}, ${cell}px);gap:${gp}px;justify-content:center;pointer-events:none">${Array.from({length: n * (tr.rows || n)}, (_, i) => { const mk = st.crash === i ? " bad" : (st.phase === "fb" && i === tr.goal ? " ok" : "");
    return `<div class="wm-card${mk}" style="width:${cell}px;height:${cell}px;padding:0;box-sizing:border-box;display:flex;align-items:center;justify-content:center;${i === tr.start ? "background:#FFF6D6" : ""}">${i === pos ? z : i === tr.goal ? SZ_STAR : tr.rocks.includes(i) ? SZ_ROCK : ""}</div>`; }).join("")}</div>`;
  const info = st.phase === "fb" ? "<b>Yıldıza vardın!</b>" : st.msg ? st.msg : st.phase === "run" ? "Zihni kodu yürüyor…" : "Okları seçip kodu yaz, sonra <b>Çalıştır</b>'a bas";
  return { info, body: dots + (isLs ? `<div style="display:flex;gap:16px;align-items:center;justify-content:center"><div style="max-width:${Math.round(W * 0.42)}px">${strip}${pad}</div>${grid}</div>` : strip + pad + grid) }; }
function szWriteRun(){ const st = mtState; if(!st || st.kind !== "szwrite" || st.phase !== "input") return; const tr = st.trials[st.ti]; if(!(st.code || []).length){ st.msg = "Önce <b>okları</b> seçip kodu yaz"; renderMtBoard(); return; }
  st.phase = "run"; st.k = 0; st.pos = tr.start; st.crash = null; st.msg = ""; renderMtBoard(); const n = tr.n, ti = st.ti;
  const fail = (msg) => { mtErr(); st.msg = msg; st.phase = "input-wait"; renderMtBoard(); mtLater(() => { if(mtState !== st || st.ti !== ti) return; st.pos = tr.start; st.crash = null; st.k = 0; st.phase = "input"; renderMtBoard(); }, 1100); };
  const step = () => { if(mtState !== st || st.ti !== ti || st.phase !== "run") return; if(st.k >= st.code.length){ if(st.pos === tr.goal){ st.phase = "fb"; gameSfx("correct"); renderMtBoard(); mtLater(NEW_MT.next, 900); } else fail("Zihni yıldıza <b>varamadı</b>: kodu düzelt"); return; }
    const d = st.code[st.k], x = st.pos % n + ZP_D[d][0], y = Math.floor(st.pos / n) + ZP_D[d][1]; st.k++;
    if(!szIn(n, x, y) || y >= (tr.rows || n)){ fail("Zihni <b>alanın dışına</b> çıkacaktı: kodu düzelt"); return; }
    const j = y * n + x; if(tr.rocks.includes(j)){ st.crash = j; fail("Zihni <b>kayaya</b> çarptı: kodu düzelt"); return; }
    st.pos = j; renderMtBoard(); mtLater(step, 420); };
  mtLater(step, 380); }

/* --- Kodu Kısalt (okul öncesinde yok): uzun kodun tekrarlı kısa yazılışını seç (3 × →). Zor'da tekrarlanan ok ikilisi: 3 × (→ ↓) --- */
const SZ_UA = { r:"→", l:"←", u:"↑", d:"↓" }, SZ_OPP = { r:"l", l:"r", u:"d", d:"u" };
const szBlk = (bl) => bl.map(([d, k]) => `<span style="white-space:nowrap">${k} × <b style="font-size:1.25em">${SZ_UA[d]}</b></span>`).join(", ");
const szUnit = (u, k) => `<span style="white-space:nowrap">${k} × (${u.map(d => `<b style="font-size:1.25em">${SZ_UA[d]}</b>`).join(" ")})</span>`;
function szShortTrials(){ const t = yzT(), N = YZ_N(), K = [3, 4, 4][t], out = [], sig = new Set(), D = Object.keys(SZ_UA);
  for(let g = 0; g < 500 && out.length < N; g++){ let long, right, dis = [], key;
    if(t < 2 || Math.random() < 0.4){ const B = t === 0 ? 2 : 3, bl = []; let prev = null; for(let b = 0; b < B; b++){ const d = randomItem(D.filter(x => x !== prev && x !== (prev && SZ_OPP[prev]))); bl.push([d, 2 + Math.floor(Math.random() * (t === 0 ? 3 : 2))]); prev = d; }
      long = bl.flatMap(([d, k]) => Array(k).fill(d)); right = szBlk(bl); key = bl.join(";");
      const sw = bl.map(([d], i) => [d, bl[(i + 1) % B][1]]); if(sw.some((x, i) => x[1] !== bl[i][1])) dis.push(szBlk(sw));
      const j = Math.floor(Math.random() * B); dis.push(szBlk(bl.map(([d, k], i) => [i === j ? SZ_OPP[d] : d, k])));
      const j2 = Math.floor(Math.random() * B); dis.push(szBlk(bl.map(([d, k], i) => [d, i === j2 ? (k > 2 ? k - 1 : k + 1) : k])));
      dis.push(szBlk(bl.slice().reverse())); }
    else { const a = randomItem(D), b = randomItem(D.filter(x => x !== a && x !== SZ_OPP[a])), k = 2 + Math.floor(Math.random() * 2), u = [a, b]; long = Array.from({length: k}, () => u).flat(); right = szUnit(u, k); key = u.join("") + k;
      dis = [szUnit([b, a], k), szUnit(u, k === 2 ? 3 : 2), szBlk([[a, k], [b, k]])]; }
    dis = Array.from(new Set(dis.filter(x => x !== right))).slice(0, K - 1); if(dis.length < K - 1 || sig.has(key)) continue; sig.add(key);
    const stim = `<div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;max-width:440px;margin:0 auto">${long.map(d => szChip(zpArrow(d), 32)).join("")}</div>`;
    out.push(qzMake(stim, [right].concat(dis).map(x => `<span style="font-size:19px;font-weight:800">${x}</span>`), 0, { prompt:"Bu kodun <b>kısa yazılışı</b> hangisi?", raw:true, text:true, szAns: right })); }
  return out; }

/* ===================== KAYIT ===================== */
const SZ_QUIZ = { "sz-first": szFirstTrials, "sz-osa": szOsaTrials, "sz-after": szAfterTrials, "sz-end": szEndTrials, "sz-who": szWhoTrials, "sz-missing": szMissTrials, "sz-longer": szDurTrials, "sz-dayparts": szPartTrials, "sz-dby": szDbyTrials, "sz-week": szWeekTrials, "sz-season": szSeaTrials, "sz-clock": szClockTrials, "sz-conj": szConjTrials, "sz-when": szWhenTrials, "sz-short": szShortTrials };
["sz-short","sz-clock"].forEach(id => QZ_SPREAD_SKIP.add(id));
Object.assign(QZ, Object.fromEntries(Object.entries(SZ_QUIZ).map(([id, f]) => [id, () => f()])));
Object.assign(NEW_MT.build, Object.fromEntries(Object.entries(SZ_QUIZ).map(([id, f]) => [id, () => { mtState = { kind:"quiz", qid:id, trials: f(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; }])));
Object.assign(NEW_MT.build, {
  "sz-wrongpos": () => { mtState = { kind:"szstrip", trials: szWpTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; },
  "sz-recipe": () => { mtState = { kind:"seqw", trials: szRecipeTrials(), ti:0, wrong:0, phase:"idle", placed:[], bad:{} }; return mtState.trials; },
  "sz-repeat": () => { mtState = { kind:"szrep", trials: szRepTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; },
  "sz-run": () => { mtState = { kind:"szrun", trials: szRunTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; },
  "sz-bug": () => { mtState = { kind:"szbug", trials: szBugTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; },
  "sz-grow": () => { mtState = { kind:"seqw", trials: szGrowTrials(), ti:0, wrong:0, phase:"idle", placed:[], bad:{} }; return mtState.trials; },
  "sz-map": () => { mtState = { kind:"szmap", trials: szMapTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; },
  "sz-write": () => { mtState = { kind:"szwrite", trials: szWriteTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; } });
const SZ_KINDS = ["szstrip","szrep","szrun","szbug","szwrite","szmap"];
SZ_KINDS.forEach(k => { if(!NEW_MT_KINDS.includes(k)) NEW_MT_KINDS.push(k); });
["sz-wrongpos","sz-recipe","sz-repeat","sz-run","sz-bug","sz-write","sz-map","sz-grow"].forEach(id => { if(!MT_UNIQ_IDS.includes(id)) MT_UNIQ_IDS.push(id); });
Object.assign(NEW_MT.start, {
  szstrip(){ const st = mtState; st.phase = "ask"; st.pick = null; renderMtBoard(); },
  szrep(){ const st = mtState; st.phase = "ask"; st.pick = null; renderMtBoard(); },
  szbug(){ const st = mtState; st.phase = "ask"; st.pick = null; renderMtBoard(); },
  szmap(){ const st = mtState; st.phase = "ask"; st.pick = null; renderMtBoard(); qzSay(st.trials[st.ti]); },
  szrun(){ const st = mtState, tr = st.trials[st.ti]; st.phase = "input"; st.k = 0; st.pos = tr.start; st.trail = [tr.start]; st.bad = null; renderMtBoard(); },
  szwrite(){ const st = mtState, tr = st.trials[st.ti]; st.phase = "input"; st.code = []; st.k = 0; st.pos = tr.start; st.crash = null; st.msg = ""; renderMtBoard(); } });
const szPickTap = (ansOf) => function(i){ const st = mtState, tr = st.trials[st.ti]; if(st.phase !== "ask") return; st.pick = i; st.phase = "fb"; const ok = i === ansOf(tr); if(ok) gameSfx("correct"); else mtErr(); renderMtBoard(); mtLater(NEW_MT.next, ok ? 700 : 1600); };
Object.assign(NEW_MT.tap, {
  szstrip: szPickTap(tr => tr.bad), szmap: szPickTap(tr => tr.ans), szrep: szPickTap(tr => tr.end), szbug: szPickTap(tr => tr.bad),
  szrun(i){ const st = mtState, tr = st.trials[st.ti]; if(st.phase !== "input") return; const n = tr.n, d = tr.mv[st.k], want = (Math.floor(st.pos / n) + ZP_D[d][1]) * n + (st.pos % n + ZP_D[d][0]);
    if(i === want){ st.pos = want; st.trail.push(want); st.k++; st.bad = null; gameSfx("correct"); if(st.k >= tr.mv.length){ st.phase = "fb"; renderMtBoard(); mtLater(NEW_MT.next, 900); } else renderMtBoard(); }
    else { mtErr(); st.bad = i; renderMtBoard(); const ti = st.ti; mtLater(() => { if(mtState === st && st.ti === ti && st.bad === i){ st.bad = null; renderMtBoard(); } }, 700); } } });
const szwAdd = (d) => () => { const st = mtState; if(!st || st.kind !== "szwrite" || st.phase !== "input") return; const tr = st.trials[st.ti]; st.msg = ""; if(st.code.length >= tr.max){ st.msg = `Kod en çok <b>${tr.max}</b> ok olabilir`; renderMtBoard(); return; } st.code.push(d); renderMtBoard(); };
Object.assign(NEW_MT.btn, { "szw-l": szwAdd("l"), "szw-u": szwAdd("u"), "szw-r": szwAdd("r"), "szw-d": szwAdd("d"),
  "szw-del": () => { const st = mtState; if(!st || st.kind !== "szwrite" || st.phase !== "input") return; st.code.pop(); st.msg = ""; renderMtBoard(); }, "szw-go": () => szWriteRun() });
const SZ_RENDER = { szmap: szMapRender, szstrip: szWpRender, szrep: szRepRender, szrun: szRunRender, szbug: szBugRender, szwrite: szWriteRender };
const _szRender0 = NEW_MT.render;
NEW_MT.render = function(st, W, H, isLs){ const R = SZ_RENDER[st && st.kind]; if(R){ if(st.phase === "idle" || !st.trials || !st.trials[st.ti]) return { info: st.phase === "done" ? "Bitti!" : "▶ Başlat'a bas", body: yzDots(st) }; if(st.phase === "done") return { info:"Bitti!", body: yzDots(st) }; return R(st, W, H, isLs); } return _szRender0.call(NEW_MT, st, W, H, isLs); };

/* --- çalışmalar --- */
const SZ_EX = [
  ["sz-first", "Hangisi Önce?", "Önce Olanı Bul", 7], ["sz-missing", "Eksik Kare", "Boş Kareyi Doldur", 8], ["sz-wrongpos", "Yanlış Yerdeki Kare", "Yanlışı Bul", 8],
  ["sz-longer", "Hangisi Daha Uzun Sürer?", "Süreleri Karşılaştır", 7], ["sz-dayparts", "Günün Bölümleri", "Ne Zaman Olur?", 7], ["sz-dby", "Dün, Bugün, Yarın", "Günleri Dinle", 10],
  ["sz-week", "Haftanın Günleri", "Takvimi Oku", 10], ["sz-season", "Mevsimler ve Aylar", "Mevsimi Bul", 7], ["sz-clock", "Saat Okuma", "Saati Oku", 8, true],
  ["sz-recipe", "Tarif Sırası", "Adımları Diz", 10], ["sz-conj", "Bağlacı Seç", "Boşluğu Doldur", 9, true], ["sz-when", "Ne Zaman Yaparız?", "Zamanı Bil", 8],
  ["sz-repeat", "Tekrar Kodu", "Sayı Kadar Git", 9], ["sz-run", "Kodla Yürüt", "Adım Adım Yürü", 10], ["sz-bug", "Hatalı Kodu Bul", "Yanlış Oku Bul", 9], ["sz-write", "Kodu Sen Yaz", "Kodu Yaz", 14], ["sz-short", "Kodu Kısalt", "Kısa Yaz", 9, true], ["sz-after", "Sonra Ne Olur?", "Sonrasını Bul", 7], ["sz-end", "Hikâyenin Sonu", "Sonu Bul", 8], ["sz-who", "Kim Önce Geldi?", "Sırayı Dinle", 9], ["sz-map", "Yön Tarifi", "Tarifi İzle", 9], ["sz-grow", "Büyüme Sırasıyla Dokun", "Büyüme Sırası", 9], ["sz-osa", "Önce, Sonra, Aynı Anda", "Zamanı Karşılaştır", 8] ];
SZ_EX.forEach(([id, label, st, sf, postOnly]) => { if(EXERCISES.some(e => e.id === id)) return;
  EXERCISES.push({ id, readingLevel: postOnly ? ["post"] : ["pre","post"], label, isMt: true, attrs: [], speedFactor: sf,   /* yeni çalışma (2026-11-30, Sıra ve Zaman) */
    isDone: () => !!mtState && mtState.phase === "done", randomItem: () => ({}), stages: [ { label: st, instruction: () => ``, example: () => `` } ] }); });

if(!EXERCISES.some(e => e.id === "sz-tell")) EXERCISES.push({ id:"sz-tell", readingLevel:["pre","post"], label:"Resimlerle Hikâye Anlat",   /* sözlü (30 Kasım 2026 d sürümü): yalnız Bilişsel Etkinlik; Tüm Oyunlar'da ve Zaman Adası'nda yok */
  isAuditory: true, attrs: [], errorLabel: "Anlatılamayan kare sayısı", audTrials: () => szTellTrials(), audRender: (tr) => szTellRender(tr), randomItem: () => ({}),
  stages: [ { label: "Bak ve Anlat", instruction: () => ``, example: () => `` } ] });

/* --- alan (sayfalar alan içinde karışık sırada; bölümler exerciseGroups'ta) --- */
if(!CATEGORIES.some(c => c.id === SZ_CAT)) CATEGORIES.push({
  id: SZ_CAT, readingLevel:["pre","post"], label:"Sıra ve Zaman", sub:"Olay Sırası · Zaman Kavramı · Yönerge ve Anlatı · Yön ve Kod",
  purpose:"Olayları zaman içinde sıraya koyma ve zaman kavramlarını kullanma becerisini çalıştırır: günün akışında önce–sonra, eksik ve yanlış yerdeki an, süre karşılaştırma, günün bölümleri, dün–bugün–yarın, haftanın günleri, mevsimler ve aylar, saat okuma; tarif adımları ve zaman sözcükleri; adım adım kod yürütme, kodda hata bulma, kod yazma ve kısaltma.",
  color:"#1E8AA0", group:"Sıralı Düşünme",
  exerciseIds:["sz-week","sz-first","sz-repeat","sz-dayparts","sz-recipe","sz-missing","sz-bug","sz-longer","sz-conj","sz-after","sz-tell","sz-dby","sz-run","sz-wrongpos","sz-season","sz-end","sz-when","sz-map","sz-write","sz-who","sz-grow","sz-clock","sz-osa","sz-short"],
  exerciseGroups:[["Olay Sırası", ["sz-first","sz-missing","sz-wrongpos","sz-after","sz-grow","sz-osa"]], ["Zaman Kavramı", ["sz-longer","sz-dayparts","sz-dby","sz-week","sz-season","sz-clock"]], ["Yönerge ve Anlatı", ["sz-recipe","sz-conj","sz-when","sz-end","sz-tell","sz-who"]], ["Yön ve Kod", ["sz-repeat","sz-run","sz-bug","sz-write","sz-short","sz-map"]]] });
CATEGORY_IMPACT[SZ_CAT] = { good:"Olayları doğru sırayla anlatır; dün–bugün–yarın, günler, mevsimler ve saat gibi zaman kavramlarını yerinde kullanır, adım adım yönergeleri izler.",
  watch:"Olayların sırasını, günleri ya da mevsimleri karıştırabilir; ne kadar süre kaldığını, ne zaman ne yapılacağını kestirmekte ve adım adım yönergeleri izlemekte zorlanabilir." };
DEV_REASON[SZ_CAT] = "Olayları sıraya koymayı ve zamanı anlamayı destekler";
const _szCatIcon0 = categoryIconSVG;
categoryIconSVG = function(id, color){ if(id === SZ_CAT){ const s = `stroke="${color}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"`;   /* KURAL (Sıra ve Zaman simgesi, 2026-11-30): saat ve altında sıralı üç nokta — çizgi simge, alan renginde */
  return `<svg viewBox="0 0 100 100"><circle cx="50" cy="42" r="28" ${s} fill="${color}22"/><path d="M50 26v16l11 8" ${s}/><circle cx="26" cy="86" r="6" fill="${color}"/><circle cx="50" cy="86" r="6" fill="${color}99"/><circle cx="74" cy="86" r="6" fill="${color}44"/></svg>`; } return _szCatIcon0(id, color); };

/* --- kısa yönergeler (çocuğa okunan yeşil cümle) ve oyun ipuçları --- */
Object.assign(INSTR_SHORT, {
  "sz-first":    [() => Q(currentCombo().t >= 2 || (!isPre() && currentCombo().t >= 1) ? "Ekranda Zihni'nin gününden resimler var. Soruyu dinle: en önce ya da en son olan resme dokun." : "Ekranda Zihni'nin gününden resimler var. Soruyu dinle: önce ya da sonra olan resme dokun.")],
  "sz-missing":  [() => Q("Üstte Zihni'nin günü soldan sağa sıralı; bir kare boş. Boş kareye uyan resmi aşağıda bul ve ona dokun.")],
  "sz-after":    [() => Q(isPre() ? "Büyük resimde bir şey oluyor. Soruyu dinle: sonra ne olur, ya da bundan önce ne oldu? Doğru resme dokun." : "Büyük resme bak ve soruyu oku: sonra ne olur, bundan önce ne oldu ya da bu neden oldu? Doğru cevaba dokun.")],
  "sz-tell":     [() => Q(currentCombo().t >= 2 ? "Resimler karışık duruyor. Önce hangisi ilk, hangisi son, bul; sonra hikâyeyi sırasıyla anlat." : currentCombo().t === 0 ? "Resimlere sırayla bak ve hikâyeyi anlat: önce ne oldu, sonra ne oldu?" : "Resimlere sırayla bak ve hikâyeyi anlat: önce ne oldu, sonra ne oldu, en sonunda ne oldu?")],
  "sz-grow":     [() => Q(isPre() ? "Aynı canlının büyürken çekilmiş resimleri karışık duruyor. En küçükten başla; büyüme sırasıyla resimlere dokun." : "Bir canlının büyüme evreleri karışık duruyor. Yukarıdaki yazıya bak: en küçükten ya da en yaşlıdan başla, sırayla dokun.")],
  "sz-osa":      [() => Q(isPre() ? "Büyük resme bak, soruyu dinle: bundan sonra, bundan önce ya da bununla aynı anda ne olur? Doğru resme dokun." : "İki resme bak. Birinci resimdeki olay ikincisinden önce mi, sonra mı, yoksa aynı anda mı olur? Doğru cevaba dokun.")],
  "sz-who":      [() => Q("Çocukların parka geliş sırasını dinle. Soruyu dinle ve doğru çocuğun resmine dokun.")],
  "sz-map":      [() => Q(isPre() ? "Zihni sokağın başında. Tarifi dinle; Zihni'nin varacağı binayı bul ve ona dokun." : "Zihni sokağın başında, soldan sağa yürüyor. Tarifi oku; varılan binayı haritada bul ve ona dokun.")],
  "sz-end":      [() => Q(currentCombo().t >= 2 && !isPre() ? "Üstte bir hikâyenin resimleri var. Hikâye nasıl biter, ya da hikâyenin adı ne olabilir? Doğru cevaba dokun." : "Üstte bir hikâyenin ilk resimleri var, son kare boş. Hikâye nasıl biter? Son resmi bul ve ona dokun.")],
  "sz-wrongpos": [() => Q("Resimler Zihni'nin gününü soldan sağa sırayla anlatıyor ama biri yanlış yerde. Yanlış yerdeki resme dokun.")],
  "sz-longer":   [() => Q(isPre() ? "Resimlere bak ve soruyu dinle. Hangisi daha uzun ya da daha kısa sürer? Ona dokun." : "Soruyu oku. Hangisi daha uzun ya da daha kısa sürer? Ona dokun.")],
  "sz-dayparts": [() => Q(isPre() ? (currentCombo().t >= 2 ? "Soruyu dinle: sabah, öğlen, akşam ya da gece olan resme dokun." : "Büyük resme bak: bu günün hangi zamanında olur? Aynı zamanı gösteren ev resmine dokun.") : "Soruyu oku ve günün hangi bölümü olduğunu bul: sabah, öğle, akşam ya da gece. Doğru cevaba dokun.")],
  "sz-dby":      [() => Q("Zihni'nin günlerini dinle: dün ne yaptı, bugün ne yapıyor, yarın ne yapacak. Soruyu dinle ve doğru resme dokun.")],
  "sz-week":     [() => Q(isPre() ? "Üstte bir haftalık takvim var; her günün altında Zihni'nin o gün oynadığı oyuncağın resmi var. Soruyu dinle ve doğru cevaba dokun." : "Üstte haftalık takvim var; her günün altında Zihni'nin o gün oynadığı oyuncak var. Soruyu oku, takvime bak ve doğru cevaba dokun.")],
  "sz-season":   [() => Q(isPre() ? "Aynı ağacın dört mevsimdeki resimleri, giysiler ve mevsim resimleri var. Soruyu dinle ve doğru resme dokun." : "Soruyu oku: mevsimler, aylar ve mevsimin giysileriyle ilgili. Doğru cevaba dokun.")],
  "sz-clock":    [() => Q("Saate bak: kısa kalın ok saati, uzun kırmızı ok dakikayı gösterir. Saatin kaç olduğunu bul ve doğru cevaba dokun.")],
  "sz-recipe":   [() => Q(isPre() ? "Zihni'nin gününden resimler karışık duruyor. Önce olandan başla, resimleri sırayla seçerek diz." : "Bir tarifin adımları karışık duruyor. İlk adımdan başla, adımları sırayla seçerek diz.")],
  "sz-conj":     [() => Q("Cümlede bir boşluk var. Cümleyi oku; boşluğa uyan sözcüğü bul ve ona dokun.")],
  "sz-when":     [() => Q(isPre() ? "Soruyu dinle: bunu ne zaman yaparız? Doğru resme dokun." : "Soruyu oku: bunu ne zaman yaparız? Doğru cevaba dokun.")],
  "sz-repeat":   [() => Q("Zihni bir karede duruyor. Her okun yanındaki sayı kadar o yöne gider. Zihni'nin varacağı kareyi bul ve ona dokun.")],
  "sz-run":      [() => Q("Üstte Zihni'nin kodu var; parlayan ok sıradaki adım. Zihni'nin o okla gideceği kareye dokun, kod bitene kadar sürdür.")],
  "sz-bug":      [() => Q("Kod Zihni'yi yıldıza götürmeli ama oklardan biri yanlış. Zihni'yi gözünle yürüt; yanlış oku bul ve ona dokun.")],
  "sz-write":    [() => Q(currentCombo().t >= 2 && !isPre() ? "Zihni'yi yıldıza götürecek kodu sen yaz; kayalara çarpma. Oklara dokunarak kodu yaz, sonra Çalıştır'a bas." : "Zihni'yi yıldıza götürecek kodu sen yaz. Oklara dokunarak kodu yaz, sonra Çalıştır'a bas.")],
  "sz-short":    [() => Q("Üstte uzun bir kod var. Aynı kodun sayıyla kısa yazılmış hâlini bul ve ona dokun.")] });
Object.assign(STRATEGIES, {
  "sz-first":[0, "Günü Baştan Düşün", "Sabah uyandığın andan başla; resimdekiler günün neresinde?"], "sz-missing":[0, "Arayı Düşün", "Boşluğun önündeki ve arkasındaki resme bak: arada ne olur?"],
  "sz-after":[0, "Ne Olacak?", "Resimdekini düşün: biraz bekleyince ne değişir?"], "sz-tell":[0, "Önce, Sonra, En Sonunda", "Her resim için bir cümle kur; cümlelere önce, sonra, en sonunda diye başla."], "sz-grow":[0, "Küçükten Başla", "Önce en küçüğü bul, sonra ondan biraz büyüğünü."], "sz-osa":[0, "Birlikte mi?", "İki olay birlikte mi oluyor, yoksa biri bitince diğeri mi başlıyor?"], "sz-who":[0, "Sıraya Diz", "Her cümlede iki çocuğu kafanda yan yana koy; sonra hepsini bir sıraya diz."], "sz-map":[0, "Parmağınla Yürü", "Parmağını Zihni'nin yanına koy ve tarifi adım adım izle."], "sz-end":[0, "Hikâyeyi Anlat", "Resimleri içinden anlat: en sonunda ne olur?"], "sz-wrongpos":[0, "Sırayla Anlat", "Resimleri soldan sağa içinden anlat; takıldığın yer yanlıştır."], "sz-longer":[0, "Kafanda Yap", "İkisini de kafanda yapıyormuş gibi düşün: hangisi daha çok bekletir?"],
  "sz-dayparts":[0, "Gökyüzüne Bak", "Güneşe ve gökyüzüne bak: güneş mi var, ay mı?"], "sz-dby":[0, "Fiile Kulak Ver", "Oynadı geçmiş, oynuyor şimdi, oynayacak gelecek."],
  "sz-week":[0, "Parmağınla Say", "Günleri parmağınla tek tek say: pazartesi, salı, çarşamba…"], "sz-season":[0, "Havayı Düşün", "Kar mı, çiçek mi, sıcak mı, dökülen yaprak mı? O mevsimi düşün."],
  "sz-clock":[0, "Önce Kısa Ok", "Önce kısa oka bak, saati bul; sonra uzun oka bak."], "sz-recipe":[0, "İlk Adımı Bul", "Önce en başta yapılacak adımı bul, sonra sıradakini."],
  "sz-conj":[0, "Yerine Koy", "Her sözcüğü boşluğa koyup cümleyi içinden oku."], "sz-when":[0, "Günü Düşün", "Gününü baştan düşün: bunu ne zaman yapıyorsun?"],
  "sz-repeat":[0, "Sayarak Yürü", "Gözünle yürü: her adımda bir kare say."], "sz-run":[0, "Oka Bak", "Sadece parlayan oka bak: bir kare o yöne."],
  "sz-bug":[0, "Adım Adım Yürü", "Zihni'yi gözünle ok ok yürüt; yoldan saptığı yerde dur."], "sz-write":[0, "Önce Yolu Çiz", "Önce gözünle yolu çiz, sonra okları sırayla seç."],
  "sz-short":[0, "Grupla", "Aynı okları grupla ve say."] });

/* --- Bilişsel Oyun: Tüm Oyunlar satırı ve Zaman Adası --- */
const SZ_ISL_IDS = ["sz-first","sz-dayparts","sz-season","sz-repeat","sz-missing","sz-longer","sz-week","sz-run","sz-wrongpos","sz-dby","sz-when","sz-bug","sz-recipe","sz-clock","sz-write","sz-conj","sz-short","sz-after","sz-end","sz-who","sz-map","sz-grow","sz-osa"];
if(!GAME_ISLANDS.some(i => i.id === "zaman")){ const ai = GAME_ISLANDS.findIndex(i => i.id === "ardil");   /* KURAL (Zaman Adası, 2026-11-30): Sıra ve Zaman alanının 17 dokunmalı çalışması (okul öncesi 14) Sıra Adası'ndan sonra; 32 yıldızda açılır; Tüm Oyunlar'da "Zaman Oyunları" satırı */
  GAME_ISLANDS.splice(ai + 1, 0, { id:"zaman", name:"Zaman Adası", color:"#9FD8E6", ids: SZ_ISL_IDS }); }
PROG_UNLOCK.zaman = 32;
ZA_AG_CATS.zaman = ["Zaman Oyunları","Zaman"]; ZA_AG_TONE.zaman = "#1E9AB0"; ZA_AG_INK.zaman = "#0B5566";
/* KURAL (Zaman Adası görseli, 30 Kasım 2026 h sürümü; kullanıcının ürettiği 3B ada): görsel Sıra ve Zaman paketinde (SZ_IMAGES.isl_zaman, arka planı ayıklanmış, saydam); adalar onu gimg("isl_zaman") ile alır, paket yüklenmemişse ortak ada görseli */
const _szGimg0 = gimg;
gimg = function(n){ if(n === "isl_zaman"){ const u = szSrc("isl_zaman"); if(u) return u; } return _szGimg0(n); };
GAME_ISLAND_ICONS.zaman = '<svg viewBox="0 0 24 24" fill="none" stroke="#0B5566" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" fill="#D2F0F6"/><path d="M12 7v5l3.5 2.5"/></svg>';

/* ===================== DEĞERLENDİRME TURU: RESİM DÜZENLEME ===================== */
/* KURAL (Sıra ve Zaman değerlendirme oyunu, 30 Kasım 2026 f sürümü; kullanıcı kararı — her alana genel bilinen çalışmalardan, değerlendirme amaçlı sınırlı sorulu ayrı oyun):
   Resim Düzenleme (WISC Resim Düzenleme tarzında, kendi maddeleriyle). Karışık duran kareler renkli rozetlerle işaretlidir (kırmızı, mavi, sarı, yeşil — okuma gerektirmez);
   çocuk doğru sırayı gösteren renk dizisini seçer. Basamaklar: okul öncesi 3 kare / 2 seçenek → 3 kare / 4 seçenek → 4 kare / 4 seçenek; okul sonrası 4 kare / 4 seçenek → yakın ve uzak karışık → yalnız yakın seçenekler (yan yana iki karesi yer değiştirmiş diziler).
   Maddeler hikâyelerden ve günlük akıştan; çeldirici diziler doğru sıradan farklıdır, ikisi aynı olmaz. Alıştırma sayfası değildir: Bilişsel Etkinlik'te ve oyunlarda görünmez */
/* KURAL (renk körlüğünde ayırt edilen renkler, 2026-12-14 e; renk körlüğü denetimi): rengiyle ayırt edilmesi gereken görevlerde (kapı, küme, ok, iz, parça renkleri) kırmızı, yeşil ve mor uygulamanın ana paletindeki (ACC) tonlardır — önceki açık kırmızı (#E5484D) ile yeşil (#2E9E4F) yeşil-kırmızı renk körlüğünde (döteranopi, erkek çocukların yaklaşık %5'i) neredeyse aynı görünüyordu (benzetimde ΔE 4,5); mavi ile mor da karışıyordu. Doğru / yanlış geri bildirim renkleri değişmedi (✓ / ✗ işaretiyle birlikte). Ölçüm: renk_paleti.py */ const SZ_ARR_COL = [["#AD0003","kırmızı"], ["#2F6FDE","mavi"], ["#F5B700","sarı"], ["#0C6E4E","yeşil"]];
const SZ_ARR = { pre:{ L:[3, 3, 4], K:[2, 4, 4], near:[false, false, false] }, post:{ L:[4, 4, 4], K:[4, 4, 4], near:[false, "mix", true] } };   /* seçenek sayısı çift: turun yazılı seçenekleri iki sütuna dizilir, yatayda da sığar */
const szDot = (c) => `<span style="display:inline-block;width:20px;height:20px;border-radius:50%;background:${SZ_ARR_COL[c][0]};border:2px solid rgba(0,0,0,.25);vertical-align:middle"></span>`;
/* KURAL (Resim Düzenleme kareleri büyük, 2026-12-07 k; kullanıcı bildirimi — turda kareler çok küçüktü, ilk açılışta resimler görünmüyordu, "Bir daha dinle"den sonra beliriyordu): kareler genişliği önceden belli bir ızgarada durur (resim yüklenmeden kutu çökmez). Dikey ekranda 4 kare 2 × 2, 3 kare yan yana; yatayda tek sıra. Kare boyu ekranın genişliğine ve yüksekliğine göre en büyük seçilir */
/* KURAL (Resim Düzenleme döndürmeye dayanıklı, 2026-12-08 a; kullanıcı bildirimi — "en sondaki resimde yatayda görünmeme durumu var"): kare ızgarası ekran ölçüsünü soru üretilirken DONDURMAZ; dikey (2 × 2 / tek sıra) ve yatay (tek sıra) ölçüler CSS değişkenleriyle ikisi birden yazılır, yön sorgusu (orientation) hangisinin geçerli olduğunu seçer. Soru dikeyde üretilip telefon yan çevrilse de kareler ekrana sığar */
function szArrStim(lay, seq){ const L = lay.length, colsP = L === 4 ? 2 : L, rowsP = Math.ceil(L / colsP), gap = 8;
  const cP = `max(64px, min(calc((min(100vw - 56px, 420px) - ${gap * (colsP - 1)}px) / ${colsP}), calc((calc(var(--zaIH,100vh) * 0.36) - ${gap * (rowsP - 1)}px) / ${rowsP}), 200px))`, cL = `max(64px, min(calc((min(62vw, 640px) - ${gap * (L - 1)}px) / ${L}), calc(var(--zaIH,100vh) * 0.27), 200px))`, colsX = L === 4 ? 2 : L, rowsX = Math.ceil(L / colsX), cX = `max(56px, min(calc((min(44vw, 360px) - ${gap * (colsX - 1)}px) / ${colsX}), calc((min(calc(var(--zaIH,100vh) * 0.58), var(--zaIH,100vh) - 210px) - ${gap * (rowsX - 1)}px) / ${rowsX}), 180px))`;   /* turda yatay ekranda uyaran sol sütunda: 4 kare 2 × 2 daha büyük görünür */
  return `<div class="sz-arr" style="--szn-p:${colsP};--szn-l:${L};--szn-x:${colsX};--szc-p:${cP};--szc-l:${cL};--szc-x:${cX}">${lay.map((p, j) => `<div class="wm-card">${szPic(seq[p])}<span class="sz-dot" style="background:${SZ_ARR_COL[j][0]}"></span></div>`).join("")}</div>`; }
function szArrTrials(){ const t = yzT(), pre = isPre(), c = SZ_ARR[pre ? "pre" : "post"], L = c.L[t], K = c.K[t], out = [], sig = new Set(), KY = szKaynak();
  const srcC = mkCycle(KY.varH ? ["s","r","s"] : ["r"]);   /* kaynaklar döner kuralı (2026-12-29 b): hikâyeler desteden, günlük akışta az görülen kareler */
  for(let g = 0; g < 300 && out.length < 12; g++){ const src = srcC(), SP = src === "s" ? KY.hikaye(L) : null, seq = SP ? SP.items.map(x => x.k) : KY.gun(L, L === 3 ? 2 : 1).map(r => r.k);
    let lay; do { lay = shuffleArray(seq.map((_, i) => i)); } while(lay.every((v, i) => v === i));   /* lay[j] = j. rozetteki karenin doğru sıradaki yeri */
    const right = seq.map((_, i) => lay.indexOf(i)), key = seq.join() + lay.join(); if(sig.has(key)) continue; sig.add(key);   /* right: doğru sırada rozet renkleri */
    const perms = new Map(); const add = (a) => { const k = a.join(); if(k !== right.join() && !perms.has(k)) perms.set(k, a); };
    for(let i = 0; i < L - 1; i++){ const a = right.slice(); [a[i], a[i + 1]] = [a[i + 1], a[i]]; add(a); }
    const nearAll = [...perms.values()]; if(c.near[t] !== true){ add(right.slice().reverse()); for(let k = 0; k < 20; k++) add(shuffleArray(right.slice())); }
    if(c.near[t] === "mix"){ const far = [...perms.values()].filter(a => !nearAll.includes(a)); perms.clear(); shuffleArray(nearAll).slice(0, 2).concat(shuffleArray(far)).forEach(add); }
    const dis = (c.near[t] === "mix" ? [...perms.values()] : shuffleArray([...perms.values()])).slice(0, K - 1); if(dis.length < K - 1) continue;
    const stim = szArrStim(lay, seq);
    const optHtml = (a) => `<span style="display:inline-flex;gap:6px;align-items:center">${a.map(szDot).join(`<b style="color:#7A8CA0">›</b>`)}</span>`;
    out.push(qzMake(stim, [right].concat(dis).map(optHtml), 0, { prompt:"Resimler karışık. <b>Doğru sıra</b> hangisi?", say:"Resimler karışık. Hangi renk sırası hikâyeyi doğru anlatır?", replay:true, raw:true, text:true, lsCol1:true, szAns: right.join() })); }   /* lsCol1: renk dizileri geniş — yatay turda tek sütun (sığar, taşmaz) */
  return out; }
QZ["sz-arrange"] = () => szArrTrials();
if(!PLACE_DOMS.some(d => d.k === "zaman")){ PLACE_DOMS.push({ k:"zaman", nm:"Sıra ve zaman", cats:[SZ_CAT], kind:"qz", q:"sz-arrange" }); PLACE_TASK.zaman = "resim düzenleme"; }

/* ===================== TESTLER: SIRA VE PLAN TESTİ ===================== */
/* KURAL (Sıra ve Plan Testi, 30 Kasım 2026 f sürümü; kullanıcı kararı — yeni testler): Zaman, Sıra ve Plan adalarının oyunlarından süre boyunca oyunlar gelir (Çözüm Adası kurulunca eklenecek).
   Testler sayfasında beşinci kart; ana sayfada Testler şeridinde (yana kaydırılır; kullanıcının seçtiği B, 2026-11-30) */
if(!ZA_TESTS.some(t => t.id === "siraplan")) ZA_TESTS.push({ id:"siraplan", name:"Sıra ve Plan Testi", short:"Sıra ve Plan", desc:"Olayları sıraya koyma, zamanı anlama, adım adım plan yapma", isl:["zaman","ardil","plan"], col:"#1E9AB0" });
ZA_ART["t_siraplan"] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="40" r="26" fill="#fff" stroke="#1F3A5C" stroke-width="5"/><path d="M50 24 V40 L62 48" fill="none" stroke="#1E9AB0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="14" y="74" width="20" height="16" rx="4" fill="#FFC21A" stroke="#1F3A5C" stroke-width="4"/><rect x="40" y="74" width="20" height="16" rx="4" fill="#9FD8E6" stroke="#1F3A5C" stroke-width="4"/><rect x="66" y="74" width="20" height="16" rx="4" fill="#FF8A80" stroke="#1F3A5C" stroke-width="4"/></svg>';

/* --- Tüm Oyunlar oyun görselleri (kalın kontur; ızgara dosyasında olmayan oyunlar için) --- */
const SZ_IC_BG = '<rect x="2" y="2" width="96" height="96" rx="22" fill="#FFF6E5" stroke="#2A2340" stroke-width="3"/>', SZ_IC_S = 'stroke="#2A2340" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const szIcArrow = (x, y, rot, c) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M-11 0 H7" ${SZ_IC_S} fill="none" stroke-width="5" stroke="${c || "#2A2340"}"/><path d="M1 -8 L11 0 L1 8" ${SZ_IC_S} fill="none" stroke-width="5" stroke="${c || "#2A2340"}"/></g>`;
const SZ_ICONS = {
  "sz-first": `<rect x="14" y="30" width="32" height="40" rx="7" fill="#FFC21A" ${SZ_IC_S}/><rect x="54" y="30" width="32" height="40" rx="7" fill="#9FD8E6" ${SZ_IC_S}/><text x="30" y="58" text-anchor="middle" font-size="22" font-weight="900" fill="#2A2340">1</text><text x="70" y="58" text-anchor="middle" font-size="22" font-weight="900" fill="#2A2340">2</text>`,
  "sz-missing": `<rect x="10" y="34" width="24" height="30" rx="5" fill="#9FD8E6" ${SZ_IC_S}/><rect x="38" y="34" width="24" height="30" rx="5" fill="#fff" ${SZ_IC_S} stroke-dasharray="5 4"/><rect x="66" y="34" width="24" height="30" rx="5" fill="#FFC21A" ${SZ_IC_S}/><text x="50" y="57" text-anchor="middle" font-size="20" font-weight="900" fill="#B35C00">?</text>`,
  "sz-wrongpos": `<rect x="10" y="36" width="22" height="28" rx="5" fill="#9FD8E6" ${SZ_IC_S}/><rect x="39" y="30" width="22" height="28" rx="5" fill="#FF8A80" ${SZ_IC_S} transform="rotate(-14 50 44)"/><rect x="68" y="36" width="22" height="28" rx="5" fill="#9FD8E6" ${SZ_IC_S}/><path d="M42 72 L58 86 M58 72 L42 86" ${SZ_IC_S} stroke="#E5484D" stroke-width="5"/>`,
  "sz-after": `<rect x="10" y="30" width="32" height="40" rx="7" fill="#FFC21A" ${SZ_IC_S}/>${szIcArrow(50, 50, 0)}<rect x="58" y="30" width="32" height="40" rx="7" fill="#9FD8E6" ${SZ_IC_S}/><path d="M66 44 L82 56 M82 44 L66 56" ${SZ_IC_S} stroke="#E5484D" stroke-width="4"/>`,
  "sz-end": `<rect x="8" y="34" width="20" height="28" rx="5" fill="#9FD8E6" ${SZ_IC_S}/><rect x="31" y="34" width="20" height="28" rx="5" fill="#9FD8E6" ${SZ_IC_S}/><rect x="54" y="34" width="20" height="28" rx="5" fill="#9FD8E6" ${SZ_IC_S}/><rect x="77" y="30" width="17" height="36" rx="5" fill="#FFC21A" ${SZ_IC_S}/><path d="M80 48 l4 4 l7 -8" fill="none" ${SZ_IC_S}/>`,
  "sz-grow": `<circle cx="22" cy="66" r="7" fill="#8B5A2B" ${SZ_IC_S}/><path d="M46 74 V58 M46 60 q-8 -8 -12 -2 M46 60 q8 -8 12 -2" fill="none" ${SZ_IC_S} stroke="#2E9E4F"/><rect x="72" y="56" width="6" height="20" fill="#8B5A2B" ${SZ_IC_S}/><circle cx="75" cy="44" r="14" fill="#5CB85C" ${SZ_IC_S}/><path d="M10 82 H90" ${SZ_IC_S}/>`,
  "sz-osa": `<circle cx="30" cy="44" r="18" fill="#fff" ${SZ_IC_S}/><path d="M30 32 V44 L38 48" fill="none" ${SZ_IC_S}/><circle cx="70" cy="44" r="18" fill="#fff" ${SZ_IC_S}/><path d="M70 32 V44 L78 48" fill="none" ${SZ_IC_S}/><path d="M38 78 H62" ${SZ_IC_S} stroke="#E5484D" stroke-width="5"/><path d="M38 86 H62" ${SZ_IC_S} stroke="#E5484D" stroke-width="5"/>`,
  "sz-who": `<circle cx="28" cy="40" r="11" fill="#FFC21A" ${SZ_IC_S}/><circle cx="50" cy="40" r="11" fill="#E5484D" ${SZ_IC_S}/><circle cx="72" cy="40" r="11" fill="#5CB85C" ${SZ_IC_S}/><text x="28" y="78" text-anchor="middle" font-size="18" font-weight="900" fill="#2A2340">1</text><text x="50" y="78" text-anchor="middle" font-size="18" font-weight="900" fill="#2A2340">2</text><text x="72" y="78" text-anchor="middle" font-size="18" font-weight="900" fill="#2A2340">3</text>`,
  "sz-map": `<rect x="8" y="58" width="84" height="16" rx="4" fill="#C9CFD6" ${SZ_IC_S}/><path d="M14 52 V34 L24 26 L34 34 V52 Z" fill="#FFC21A" ${SZ_IC_S}/><path d="M40 52 V30 H60 V52 Z" fill="#9FD8E6" ${SZ_IC_S}/><path d="M66 52 V36 L76 28 L86 36 V52 Z" fill="#FF8A80" ${SZ_IC_S}/>${szIcArrow(50, 86, 0)}`,
  "sz-longer": `<path d="M32 16 H68 M32 84 H68 M36 16 C36 38 64 40 64 50 C64 60 36 62 36 84 M64 16 C64 38 36 40 36 50 C36 60 64 62 64 84" fill="none" ${SZ_IC_S}/><path d="M42 78 Q50 66 58 78 Z" fill="#FFC21A" ${SZ_IC_S}/><path d="M44 26 H56 L50 36 Z" fill="#FFC21A" ${SZ_IC_S}/>`,
  "sz-dayparts": `<path d="M50 18 A32 32 0 0 0 50 82 Z" fill="#FFC21A" ${SZ_IC_S}/><path d="M50 18 A32 32 0 0 1 50 82 Z" fill="#3A4A8C" ${SZ_IC_S}/><circle cx="64" cy="42" r="3" fill="#fff"/><circle cx="70" cy="60" r="2.5" fill="#fff"/>`,
  "sz-dby": `<rect x="8" y="34" width="24" height="32" rx="6" fill="#D9D3EC" ${SZ_IC_S}/><rect x="38" y="28" width="24" height="44" rx="6" fill="#FFC21A" ${SZ_IC_S}/><rect x="68" y="34" width="24" height="32" rx="6" fill="#9FD8E6" ${SZ_IC_S}/>`,
  "sz-week": `<rect x="14" y="22" width="72" height="62" rx="8" fill="#fff" ${SZ_IC_S}/><rect x="14" y="22" width="72" height="16" rx="8" fill="#E5484D" ${SZ_IC_S}/>${[0, 1, 2, 3].map(i => `<rect x="${20 + i * 16}" y="46" width="11" height="11" rx="2" fill="${i === 2 ? "#FFC21A" : "#9FD8E6"}" ${SZ_IC_S} stroke-width="2"/>`).join("")}${[0, 1, 2].map(i => `<rect x="${20 + i * 16}" y="64" width="11" height="11" rx="2" fill="#9FD8E6" ${SZ_IC_S} stroke-width="2"/>`).join("")}`,
  "sz-season": `<rect x="45" y="58" width="10" height="26" fill="#8B5A2B" ${SZ_IC_S}/><path d="M50 14 A28 28 0 0 0 22 42 L50 42 Z" fill="#fff" ${SZ_IC_S}/><path d="M50 14 A28 28 0 0 1 78 42 L50 42 Z" fill="#F7A8C8" ${SZ_IC_S}/><path d="M22 42 A28 28 0 0 0 50 70 L50 42 Z" fill="#F29B3C" ${SZ_IC_S}/><path d="M78 42 A28 28 0 0 1 50 70 L50 42 Z" fill="#5CB85C" ${SZ_IC_S}/>`,
  "sz-clock": `<circle cx="50" cy="50" r="34" fill="#fff" ${SZ_IC_S}/><path d="M50 50 V30" ${SZ_IC_S} stroke-width="6"/><path d="M50 50 L64 58" ${SZ_IC_S} stroke="#E5484D" stroke-width="5"/><circle cx="50" cy="50" r="4" fill="#2A2340"/>`,
  "sz-recipe": `<path d="M20 50 H80 A30 30 0 0 1 20 50 Z" fill="#9FD8E6" ${SZ_IC_S}/><circle cx="36" cy="30" r="9" fill="#FFC21A" ${SZ_IC_S}/><circle cx="58" cy="26" r="8" fill="#E5484D" ${SZ_IC_S}/><text x="36" y="35" text-anchor="middle" font-size="12" font-weight="900" fill="#2A2340">1</text><text x="58" y="30.5" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">2</text>`,
  "sz-conj": `<rect x="12" y="30" width="76" height="40" rx="10" fill="#fff" ${SZ_IC_S}/><path d="M22 50 H34 M66 50 H78" ${SZ_IC_S} stroke-width="5"/><path d="M40 58 H60" ${SZ_IC_S} stroke="#E5484D" stroke-width="5"/>`,
  "sz-when": `<circle cx="38" cy="44" r="20" fill="#FFC21A" ${SZ_IC_S}/><path d="M66 60 A16 16 0 1 1 58 32 A12 12 0 1 0 66 60 Z" fill="#3A4A8C" ${SZ_IC_S}/><text x="50" y="88" text-anchor="middle" font-size="20" font-weight="900" fill="#2A2340">?</text>`,
  "sz-repeat": `${szIcArrow(36, 50, 0)}<text x="70" y="58" text-anchor="middle" font-size="24" font-weight="900" fill="#2A2340">×3</text>`,
  "sz-run": `${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${18 + c * 22}" y="${18 + r * 22}" width="20" height="20" rx="4" fill="${(r === 2 && c < 2) || (c === 1 && r === 1) ? "#C8EED6" : "#fff"}" ${SZ_IC_S} stroke-width="2"/>`).join("")).join("")}<circle cx="61" cy="39" r="7" fill="#FFC21A" ${SZ_IC_S}/>`,
  "sz-bug": `${szIcArrow(22, 50, 0)}${szIcArrow(50, 50, 90, "#E5484D")}${szIcArrow(78, 50, 0)}<path d="M42 72 L58 86 M58 72 L42 86" ${SZ_IC_S} stroke="#E5484D" stroke-width="5"/>`,
  "sz-write": `<rect x="38" y="16" width="24" height="22" rx="5" fill="#9FD8E6" ${SZ_IC_S}/><rect x="12" y="42" width="24" height="22" rx="5" fill="#9FD8E6" ${SZ_IC_S}/><rect x="38" y="42" width="24" height="22" rx="5" fill="#9FD8E6" ${SZ_IC_S}/><rect x="64" y="42" width="24" height="22" rx="5" fill="#9FD8E6" ${SZ_IC_S}/><rect x="26" y="70" width="48" height="18" rx="6" fill="#FFC21A" ${SZ_IC_S}/>`,
  "sz-short": `${szIcArrow(20, 36, 0)}${szIcArrow(42, 36, 0)}${szIcArrow(64, 36, 0)}<path d="M50 50 V60" ${SZ_IC_S}/>${szIcArrow(34, 74, 0)}<text x="66" y="81" text-anchor="middle" font-size="20" font-weight="900" fill="#2A2340">×3</text>`
};
const _szGameIcon0 = zaGameIcon;
/* KURAL (oyun simgesi resim olarak geçerli SVG, 2026-11-30): simge resim (data:image/svg+xml) olarak çizildiği için geçerli XML olmalı; bir etikette aynı öznitelik iki kez yazılmışsa (ör. ortak çizgi + stroke-width) sonuncusu kalır — yoksa tarayıcı resmi hiç çizmez (Tekrar Kodu, Haftanın Günleri, Kodla Yürüt, Yakın Çekim …) */
const szIcFix = (svg) => svg.replace(/<([a-zA-Z]+)((?:\s+[a-zA-Z:-]+="[^"]*")+)\s*(\/?)>/g, (m, tag, attrs, sl) => { const L = [...attrs.matchAll(/([a-zA-Z:-]+)="([^"]*)"/g)], seen = new Map(); L.forEach(x => seen.set(x[1], x[2])); return `<${tag}${[...seen].map(([k, v]) => ` ${k}="${v}"`).join("")}${sl ? "/" : ""}>`; });
/* KURAL (oyun simgesi çerçevede, 2026-12-09 j; kullanıcı bildirimi — Tüm Oyunlar'da bazı simgeler eksik/taşkın): çizimi çerçeveye değen ya da taşan simgeler biraz küçültülerek çerçevenin içine alınır (Toplama Kartları'nın sağ noktası kesiliyordu) */
const SZ_IC_FIT = { "bt-lr":0.86, "pp-cross":0.86, "nm-match":0.86, "nm-add":0.84, "el-slide":0.86, "el-two":0.84 };
zaGameIcon = function(id){ const s = SZ_ICONS[id] ? szIcFix(SZ_ICONS[id]) : null; const sf = s && SZ_IC_FIT[id] ? `<g transform="translate(50 50) scale(${SZ_IC_FIT[id]}) translate(-50 -50)">${s}</g>` : s; if(s) return `<span class="ag-ic" aria-hidden="true"><img src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${SZ_IC_BG}${sf}</svg>`)}" alt="" style="left:0;top:0;width:100%;height:100%"></span>`; return _szGameIcon0(id); };
