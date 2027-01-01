/* Zihin Atölyesi — zihin-11-plan.js (12/12): Planlama › Planlama ve Problem Çözme alanı. En son yüklenir; zihin-9 ve zihin-10'daki yardımcıları (szCap, SZ_ICONS, BT_COLS …) kullanır. */
/* KURAL (Planlama ve Problem Çözme alanı, 2026-11-30; kullanıcı onaylı yeni alanlar planı, 3. alan): yeni üst başlık "Planlama" altında tek alan; üç bölüm: Planlama · Problem Çözme · Kendini Denetleme.
   Hiçbir sayfası başka alanla ortak değildir; uyarlamalar plandaki kaynak oyundan yalnız bir kez yapılır. Hedef 24 sayfa. Alan en az 15 sayfaya (her bölümde okul öncesi dahil en az 3) ulaşana kadar gizlidir (PP_HIDDEN).
   Var olan resimler (binalar, eşyalar, hayvanlar, malzemeler) kullanılır; yeni resimler zihin-gorsel-9.js'e (PP_IMAGES) gelecek. */
const PP_CAT = "problem", PP_HIDDEN = false;   /* 2026-11-30 l sürümü: 15 sayfa (her bölümde okul öncesi dahil en az 3) — alan açıldı */
const PP_PACKS = () => [typeof PP_IMAGES !== "undefined" ? PP_IMAGES : null, typeof PAIR_IMAGES !== "undefined" ? PAIR_IMAGES : null, typeof OS_IMAGES !== "undefined" ? OS_IMAGES : null,
  typeof NEW_IMAGES_1 !== "undefined" ? NEW_IMAGES_1 : null, typeof NEW_IMAGES_2 !== "undefined" ? NEW_IMAGES_2 : null, typeof LIVING_IMAGES !== "undefined" ? LIVING_IMAGES : null,
  typeof FLK_IMAGES !== "undefined" ? FLK_IMAGES : null, typeof HOUSE_IMAGES !== "undefined" ? HOUSE_IMAGES : null, typeof OBJECT_IMAGES !== "undefined" ? OBJECT_IMAGES : null,
  typeof SRH_IMAGES !== "undefined" ? SRH_IMAGES : null, typeof SZ_IMAGES !== "undefined" ? SZ_IMAGES : null, typeof TOY_IMAGES !== "undefined" ? TOY_IMAGES : null, typeof SAHNE_IMG !== "undefined" ? SAHNE_IMG : null, typeof SIRA_IMG !== "undefined" ? SIRA_IMG : null];   /* 2026-12-13 d: SAHNE_IMG (12. paket), SIRA_IMG (13. paket) */
/* KURAL (yedek görsel ve ek paket, 2026-12-31 b): resim fırçası (art_brush) görseli pakete eklenene dek yerine eldeki fırça (paintbrush) çizilir; görsel gelince kod değişmeden yerini alır. ppVarMi yalnız gerçekten pakette bulunan görsel için doğrudur (yeni resimli çiftler, resim fırçası kaydı görsel gelmeden havuza girmez). Arı görseli (bee) Planlama paket listesinde olmayan pakette durur; yalnız o anahtar için ek pakete bakılır */
const PP_YEDEK = { art_brush:"paintbrush" };   /* KURAL (resim fırçası görseli, 2026-12-31 d; kullanıcının gönderdiği görsel): resim fırçası (art_brush) 12. görsel paketindedir — Eksik Malzeme ve Çantayı Hazırla'da resim işinde, Elinde Ne Var?'da "suluboyayla resim" ve "boyayı kâğıda sürme" sorularında bu görsel çıkar; duvar fırçası (paintbrush) yalnız duvar / kapı boyama sorularında kalır. Yedek kaydı, paket yüklenemezse boş kutu çıkmasın diye durur */
const ppVarMi = (k) => { try{ for(const o of PP_PACKS()) if(o && o[k]) return true; }catch(e){} return false; };
const ppSrc = (k) => { try{ for(const o of PP_PACKS()) if(o && o[k]) return o[k]; if(PP_YEDEK[k]) return ppSrc(PP_YEDEK[k]); if(k === "bee" && typeof PAL_EXTRA_IMAGES !== "undefined" && PAL_EXTRA_IMAGES && PAL_EXTRA_IMAGES.bee) return PAL_EXTRA_IMAGES.bee; }catch(e){} return ""; };
const ppPic = (k) => skImg(ppSrc(k));
const ppImgTag = (k, sz, extra) => `<img src="${ppSrc(k)}" alt="" draggable="false" style="width:${sz};height:${sz};object-fit:contain;display:block;margin:auto;${extra || ""}">`;
/* KURAL (renk körlüğünde ayırt edilen renkler, 2026-12-14 e; renk körlüğü denetimi): rengiyle ayırt edilmesi gereken görevlerde (kapı, küme, ok, iz, parça renkleri) kırmızı, yeşil ve mor uygulamanın ana paletindeki (ACC) tonlardır — önceki açık kırmızı (#E5484D) ile yeşil (#2E9E4F) yeşil-kırmızı renk körlüğünde (döteranopi, erkek çocukların yaklaşık %5'i) neredeyse aynı görünüyordu (benzetimde ΔE 4,5); mavi ile mor da karışıyordu. Doğru / yanlış geri bildirim renkleri değişmedi (✓ / ✗ işaretiyle birlikte). Ölçüm: renk_paleti.py */ const PP_COL = ["#AD0003","#2F6FDE","#F5B700","#0C6E4E"], PP_CN = ["kırmızı","mavi","sarı","yeşil"];

/* ===================== PROBLEM ÇÖZME ===================== */
/* --- Hangi Kapının Arkasında? (Yirmi Soru'dan uyarlama: soru sorarak eleme yerine ipuçlarıyla eleme). Renkli kapıların arkasında hayvanlar saklı; ipuçları hem okunur hem resimle gösterilir.
   İpucu türleri: "X, şu kapının arkasında değil" · "X, Y'nin hemen sağında" · "X en sağda / en solda". Sorulan hayvanın yeri ipuçlarıyla tek türlü belirlenir; Orta ve Zor'da tek ipucu yetmez --- */
const PP_AN = [ { k:"cat", n:"kedi", g:"kedinin" }, { k:"dog", n:"köpek", g:"köpeğin" }, { k:"rabbit", n:"tavşan", g:"tavşanın" }, { k:"fish", n:"balık", g:"balığın" } ];
/* KURAL (Hangi Kapının Arkasında? kademeli, 2026-12-31 a; kullanıcı: "okul öncesi seviyesinde zorluk düzeylerini seviyelere göre düşür. Okul sonrası seviyesini bu duruma göre dengele"):
   önceden okul öncesi Başlangıç'ta bile ipucu BAŞKA hayvan için ve olumsuzdu ("Köpek kırmızı kapının arkasında değil" → kedi nerede?: iki adımlı çıkarım), Orta ve Zor'da üç kapıda karışık ipuçları birlikte düşünülüyordu.
   • Okul öncesi Başlangıç (m 0): iki kapı, tek ipucu, ipucu SORULAN hayvan için: "Kedi kırmızı kapının arkasında değil." → öteki kapı (tek adım).
   • Orta (m 1): üç kapı, iki ipucu, ikisi de sorulan hayvan için ve olumsuz: iki kapı elenir, kalan kapı cevaptır (yalnız eleme).
   • Zor (m 2): üç kapı, iki ipucu: biri başka bir hayvanın YERİNİ söyler ("Köpek mavi kapının arkasında." / "Köpek en soldaki kapıda."), öteki sorulan hayvan için bir kapıyı eler — iki ipucu birlikte düşünülür.
   • Okul sonrası (m 3): Başlangıç üç kapı iki ipucu, Orta üç kapı üç ipucu, Zor dört kapı dört ipucu; her düzeyde tek ipucu yetmez (önceden Başlangıç'ta tek ipucu yetebiliyordu). İpucu türleri: "değil" · "arkasında" · "hemen sağında" · "en sağda / en solda".
   Her soruda sorulan hayvanın yeri ipuçlarıyla tek türlü belirlenir; sorulan hayvan ve doğru kapının yeri desteden gelir */
const PP_DOOR = { pre:{ n:[2, 3, 3], c:[1, 2, 2], m:[0, 1, 2] }, post:{ n:[3, 3, 4], c:[2, 3, 4], m:[3, 3, 3] } };
const ppDoorSvg = (col, sz, mark) => `<svg viewBox="0 0 60 90" style="width:${sz};height:auto;display:block;margin:auto"><rect x="6" y="4" width="48" height="82" rx="6" fill="${col}" stroke="#1F3A5C" stroke-width="3"/><rect x="13" y="12" width="34" height="28" rx="3" fill="rgba(255,255,255,.28)"/><rect x="13" y="48" width="34" height="30" rx="3" fill="rgba(255,255,255,.18)"/><circle cx="45" cy="47" r="3.6" fill="#FFD54A" stroke="#1F3A5C" stroke-width="1.5"/>${mark || ""}</svg>`;
function ppPerms(n){ const r = []; const go = (a, rest) => { if(!rest.length) return r.push(a); rest.forEach((x, i) => go(a.concat([x]), rest.filter((_, j) => j !== i))); }; go([], Array.from({length: n}, (_, i) => i)); return r; }
function ppDoorTrials(){ const t = yzT(), c = PP_DOOR[isPre() ? "pre" : "post"], n = c.n[t], C = c.c[t], M = c.m[t], N = YZ_N(), out = [], sig = new Set(), P = ppPerms(n), askC = mkCycle([0, 1, 2, 3]), yerC = mkCycle([...Array(n).keys()]);
  const ok = (p, cl) => { const pos = (a) => p.indexOf(a); return cl.type === "not" ? pos(cl.a) !== cl.d : cl.type === "at" ? pos(cl.a) === cl.d : cl.type === "right" ? pos(cl.a) === pos(cl.b) + 1 : cl.type === "end" ? pos(cl.a) === (cl.side ? n - 1 : 0) : true; };
  let hedef = yerC(), ask = askC();   /* sorulan hayvan ve doğru kapının yeri desteden gelir; soru tutmazsa aynı hayvan ve yerle yeniden denenir */
  for(let g = 0; g < 3000 && out.length < N; g++){ const doors = shuffleArray([0, 1, 2, 3]).slice(0, n), an = [ask].concat(shuffleArray([0, 1, 2, 3].filter(x => x !== ask)).slice(0, n - 1)), yer = hedef, sol = shuffleArray(an.slice(1)); sol.splice(yer, 0, ask);   /* sol[i] = i. kapının arkasındaki hayvan */
    let cl;
    if(M === 0) cl = [{ type:"not", a: ask, d: 1 - yer }];
    else if(M === 1) cl = shuffleArray([...Array(n).keys()].filter(d => d !== yer)).map(d => ({ type:"not", a: ask, d }));
    else if(M === 2){ const b = randomItem(an.filter(x => x !== ask)), pb = sol.indexOf(b), kalan = [...Array(n).keys()].filter(d => d !== yer && d !== pb)[0], uc = pb === 0 || pb === n - 1;
      cl = shuffleArray([uc && Math.random() < 0.5 ? { type:"end", a: b, side: pb === 0 ? 0 : 1 } : { type:"at", a: b, d: pb }, { type:"not", a: ask, d: kalan }]); }
    else { const cand = []; an.forEach(a => { for(let d = 0; d < n; d++) if(sol.indexOf(a) !== d) cand.push({ type:"not", a, d }); });
      an.forEach(a => an.forEach(b => { if(a !== b && sol.indexOf(a) === sol.indexOf(b) + 1) cand.push({ type:"right", a, b }); }));
      an.forEach(a => { const p = sol.indexOf(a); if(a !== ask && p === 0) cand.push({ type:"end", a, side:0 }); if(a !== ask && p === n - 1) cand.push({ type:"end", a, side:1 }); if(a !== ask) cand.push({ type:"at", a, d: p }); });
      cl = shuffleArray(cand).slice(0, C); if(cl.filter(x => x.type === "at" || x.type === "end").length > 1 && n < 4) continue;   /* üç kapıda iki hayvanın yeri söylenirse soru kendiliğinden çözülür */ }
    const hepsi = P.map(p => p.map(i => an[i])), fits = hepsi.filter(p => cl.every(x => ok(p, x)));
    const where = new Set(fits.map(p => p.indexOf(ask))); if(where.size !== 1 || !where.has(yer)) continue;
    if(M >= 2 && cl.some(x => new Set(hepsi.filter(p => ok(p, x)).map(p => p.indexOf(ask))).size === 1)) continue;   /* tek ipucu yetmesin: ipuçları birlikte düşünülür */
    if(M === 3 && cl.length > 1 && cl.some((x, i) => new Set(hepsi.filter(p => cl.every((y, j) => j === i || ok(p, y))).map(p => p.indexOf(ask))).size === 1)) continue;   /* boşa ipucu olmaz: her ipucu gereklidir */
    const key = sol.join() + doors.join() + ask + cl.map(x => x.type + x.a + (x.d != null ? x.d : "") + (x.b != null ? x.b : "")).sort().join(); if(sig.has(key)) continue;
    const A = (i) => PP_AN[i], dr = (d) => PP_CN[doors[d]];
    const txt = cl.map(x => x.type === "not" ? `${szCap(A(x.a).n)} ${dr(x.d)} kapının arkasında değil.` : x.type === "at" ? `${szCap(A(x.a).n)} ${dr(x.d)} kapının arkasında.` : x.type === "right" ? `${szCap(A(x.a).n)}, ${A(x.b).g} hemen sağındaki kapıda.` : `${szCap(A(x.a).n)} en ${x.side ? "sağdaki" : "soldaki"} kapıda.`);
    const soz = txt.slice().sort().join(" ") + A(ask).n; if(sig.has(soz)) continue; sig.add(key); sig.add(soz);   /* okunan ipuçları aynı olan soru turda iki kez gelmez */
    const mini = (i) => `<span style="display:inline-block;width:34px;height:34px;vertical-align:middle">${ppImgTag(A(i).k, "34px")}</span>`, dmini = (d) => `<span style="display:inline-block;width:22px;vertical-align:middle">${ppDoorSvg(PP_COL[doors[d]], "22px")}</span>`;
    const vis = cl.map(x => x.type === "not" ? `${mini(x.a)}<b style="color:#C62828;font-size:20px;margin:0 4px">✗</b>${dmini(x.d)}` : x.type === "at" ? `${mini(x.a)}<b style="color:#1B8A4B;font-size:20px;margin:0 4px">✓</b>${dmini(x.d)}` : x.type === "right" ? `<span style="display:inline-flex;gap:2px;padding:2px 6px;border:2px solid #9FB3C8;border-radius:8px;background:#fff">${mini(x.b)}${mini(x.a)}</span><b style="font-size:13px;margin-left:4px">yan yana</b>` : `${x.side ? "" : `<b style="font-size:18px">⇤</b>`}${mini(x.a)}${x.side ? `<b style="font-size:18px">⇥</b>` : ""}<b style="font-size:13px;margin-left:4px">en ${x.side ? "sağda" : "solda"}</b>`);
    const stim = `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;width:100%">
      <div style="display:flex;justify-content:center;gap:10px">${doors.map(d => `<div style="width:44px">${ppDoorSvg(PP_COL[d], "44px")}</div>`).join("")}</div>
      <div style="display:flex;flex-direction:column;gap:4px;align-items:stretch;max-width:340px">${cl.map((x, i) => `<div style="display:flex;align-items:center;gap:6px;background:#F4F7FB;border-radius:10px;padding:3px 8px"><span style="flex:0 0 auto;display:flex;align-items:center">${vis[i]}</span><span style="font-size:13px;font-weight:700;color:#1C2B39;line-height:1.25">${txt[i]}</span></div>`).join("")}</div></div>`;
    const q = `<b>${szCap(A(ask).n)}</b> hangi kapının arkasında?`;
    out.push(qzMake(stim, [yer].concat(Array.from({length: n}, (_, d) => d).filter(d => d !== yer)).map(d => ppDoorSvg(PP_COL[doors[d]], "62%")), 0, { raw:true, prompt: q, say: txt.join(" ") + " " + szCap(A(ask).n) + " hangi kapının arkasında?", replay:true, ppAns: yer, ppIpucu: cl.map(x => x.type), ppM: M })); hedef = yerC(); ask = askC(); }
  return out; }

/* --- Eksik Malzeme: bir iş için gerekenlerden biri masada yok; eksik olanı bul. Kolay: iki parçalı işler. Orta: üç parçalı. Zor: masada işe yaramayan bir eşya da var, seçeneklerde masadakiler de bulunur --- */
const PP_TASK = [
  { n:"Kapıyı açacağız", s:"Kapıyı açacağız.", need:["door","key"] }, { n:"Kalemi açacağız", s:"Kalemi açacağız.", need:["pencil","sharpener"], yok:["scissors"] }, { n:"Telefonu şarj edeceğiz", s:"Telefonu şarj edeceğiz.", need:["phone","charger"] },
  { n:"Duvara çivi çakacağız", s:"Duvara çivi çakacağız.", need:["nail","hammer"] }, { n:"Vidayı sıkacağız", s:"Vidayı sıkacağız.", need:["screw","screwdriver"] }, { n:"Dişimizi fırçalayacağız", s:"Dişimizi fırçalayacağız.", need:["tooth","toothbrush"], yok:["art_brush"] },
  { n:"Kek yapacağız", s:"Kek yapacağız.", need:["flour","egg","milk"], yok:["cup"] }, { n:"Resim yapacağız", s:"Resim yapacağız.", need:["paper","paint","art_brush"], yok:["notebook","letter","envelope","pencil"] }, { n:"Mektup göndereceğiz", s:"Mektup göndereceğiz.", need:["letter","envelope","pencil"], yok:["paper","notebook","art_brush"] },
  { n:"Çiçek dikeceğiz", s:"Çiçek dikeceğiz.", need:["seed","shovel","wateringcan"], yok:["bucket","cup","flower","milk"] },   /* yağmur ve kamp işleri Çantayı Hazırla'da — iki sayfa aynı içeriği paylaşmaz */
  /* KURAL (Eksik Malzeme işleri, 2026-12-31 b; kullanıcı — "sulu boya fırçası yerine duvar boyası fırçası kullanılmış"; varyasyon denetimi): resim işinde resim fırçası (art_brush) kullanılır; resim fırçası görseli pakete eklenene dek yerine eldeki fırça görünür (PP_YEDEK) — görsel gelince kod değişmeden yerini alır. İş havuzu 10 → 17 (var olan resimlerle); bir oyunda bütün işler dolaşılmadan aynı iş yinelenmez. Bir işin eksiği yerine geçebilecek eşya (süt için başka kap, not yazmak için kâğıt, resim için kurşun kalem) o işin seçeneklerine ve masasına konmaz (yok listesi) — tek doğru cevap kalır */
  { n:"Yeri süpüreceğiz", s:"Yeri süpüreceğiz.", need:["broom","dustpan"], yok:["bucket"] }, { n:"Kâğıdı keseceğiz", s:"Kâğıdı keseceğiz.", need:["paper","scissors"], yok:["letter","envelope","notebook"] }, { n:"Süt içeceğiz", s:"Süt içeceğiz.", need:["milk","cup"], yok:["bucket","flour","egg"] },
  { n:"Ayakkabımızı giyeceğiz", s:"Ayakkabımızı giyeceğiz.", need:["socks","sneakers"] }, { n:"Not yazacağız", s:"Not yazacağız.", need:["notebook","pencil"], yok:["paper","letter","envelope","art_brush","paint"] }, { n:"Çiçeği sulayacağız", s:"Çiçeği sulayacağız.", need:["flower","wateringcan"], yok:["bucket","cup","milk","seed"] },
  { n:"Evi temizleyeceğiz", s:"Evi temizleyeceğiz.", need:["broom","dustpan","bucket"] } ];
const PP_JUNK = ["ball","clock","comb","pillow","lamp","glasses","magnet","box","helmet","fan","straw","teddy","kite"];
const PP_MIS = { pre:{ sz:[2, 3, 3], k:[2, 3, 3], junk:[false, false, true] }, post:{ sz:[2, 3, 3], k:[3, 3, 4], junk:[false, true, true] } };
function ppMisTrials(){ const t = yzT(), c = PP_MIS[isPre() ? "pre" : "post"], sz = c.sz[t], K = c.k[t], jk = c.junk[t], N = YZ_N(), out = [], sig = new Set(), T = PP_TASK.filter(x => x.need.length === sz), all = [...new Set(PP_TASK.flatMap(x => x.need))], tc = mkCycle(T.map((_, i) => i));
  for(let g = 0; g < 300 && out.length < N; g++){ const task = T[tc()], yok = task.yok || [], miss = randomItem(task.need), key = task.n + miss; if(sig.has(key) && g < 200) continue; sig.add(key);
    const onTable = task.need.filter(x => x !== miss), junk = jk ? randomItem(PP_JUNK.filter(x => !task.need.includes(x) && !yok.includes(x))) : null, table = shuffleArray(onTable.concat(junk ? [junk] : []));
    let dis = shuffleArray(all.filter(x => !task.need.includes(x) && !yok.includes(x)).concat(PP_JUNK.filter(x => x !== junk && !yok.includes(x))));
    if(jk) dis = shuffleArray(onTable).slice(0, 1).concat(dis);   /* Zor: masadaki eşya da seçeneklerde — "ne eksik?" sorusuna masada olanı seçmek yanlış */
    dis = [...new Set(dis)].filter(x => ppSrc(x)).slice(0, K - 1); if(!ppSrc(miss) || dis.length < K - 1 || table.some(x => !ppSrc(x))) continue;
    const stim = `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;width:100%"><div style="font-weight:900;font-size:17px;color:#1F3A5C;text-align:center">${task.n}</div>
      <div style="display:flex;justify-content:center;gap:8px;padding:8px 12px;border-radius:14px;background:#F3E3C9;border:3px solid #B98A4E;box-shadow:inset 0 -6px 0 rgba(0,0,0,.06)">${table.map(x => `<div style="width:64px;height:64px;background:#fff;border-radius:10px">${ppImgTag(x, "60px")}</div>`).join("")}<div style="width:64px;height:64px;border:3px dashed #B98A4E;border-radius:10px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:26px;color:#B98A4E;box-sizing:border-box">?</div></div></div>`;
    const q = jk ? "Bu iş için <b>ne eksik</b>? Masada işe yaramayan bir şey de var." : "Bu iş için <b>ne eksik</b>?";
    out.push(qzMake(stim, [miss].concat(dis).map(x => ppPic(x)), 0, { raw:true, prompt: q, say: task.s + " " + q.replace(/<[^>]+>/g, ""), replay:true, ppAns: miss, tekil: T.length >= N ? [task.n] : null })); }
  return out; }

/* --- Yol Kapalı: sokak haritasında evden okula üç renkli yol; bir sokak kapalı (bariyer). Kolay: iki yol, biri kapalı. Orta: üç yol, ikisi kapalı. Zor: bir yol kapalı, açık iki yoldan kısa olanı bulunur --- */
/* KURAL (Yol Kapalı düzey farkı, 2026-12-31 e; kullanıcı — "okul öncesi ve okul sonrası seviyeleri gözden geçir; oyunu okul öncesi için biraz basitleştir, okul sonrasını da ona göre dengele"): okul öncesi Başlangıç küçük harita (2 × 2 sokak), birbirine hiç değmeyen iki yol, bir kapalı sokak; Orta 3 × 2 harita, üç yol, bir kapalı sokak (iki yolu birden keser); Zor üç yol, İKİ kapalı sokak (her biri bir yolu keser). Okul öncesinde bütün yollar dolambaçsızdır ve "en kısa yol" sorusu yoktur. Okul sonrası Başlangıç üç yol / bir kapalı sokak, Orta üç yol / iki kapalı sokak, Zor bir kapalı sokak ve açık iki yoldan en kısası (önce Başlangıç ile Orta aynıydı). Yollar daha geniş çizilir, yan yana giden renkli çizgiler birbirinden ayrılır */
const PP_RD = { pre:{ k:[2, 3, 3], mode:["ayri","one","two"], w:[2, 3, 3], dolambac:false }, post:{ k:[3, 3, 3], mode:["one","two","short"], w:[3, 3, 3], dolambac:true } };
function ppRoadPaths(W, H){ /* (0,0) → (W,H) arası, sokak kavşaklarından geçen basit yollar: önce sağ/sonra aşağı karışımları ve bir dolambaçlı yol */
  const P = []; const mk = (moves) => { let x = 0, y = 0; const pts = [[0, 0]]; for(const m of moves){ if(m === "R") x++; else if(m === "L") x--; else if(m === "D") y++; else y--; if(x < 0 || y < 0 || x > W || y > H) return null; pts.push([x, y]); } return x === W && y === H ? pts : null; };
  for(let z = 0; z < 60; z++){ const mv = shuffleArray(Array(W).fill("R").concat(Array(H).fill("D"))); const p = mk(mv); if(p) P.push(p); }
  for(let z = 0; z < 40; z++){ const extra = randomItem([["U","D"],["L","R"]]), mv = shuffleArray(Array(W).fill("R").concat(Array(H).fill("D"))), i = Math.floor(Math.random() * mv.length); const m2 = mv.slice(0, i).concat([extra[0]], mv.slice(i), [extra[1]]); const p = mk(shuffleArray([0]).length ? m2 : m2); if(p && new Set(p.map(q => q.join())).size === p.length) P.push(p); }
  const seen = new Set(); return P.filter(p => { const k = p.map(q => q.join()).join("|"); if(seen.has(k)) return false; seen.add(k); return true; }); }
const ppEdges = (p) => p.slice(1).map((q, i) => [p[i], q].map(a => a.join()).sort().join("~"));
function ppRoadTrials(){ const t = yzT(), c = PP_RD[isPre() ? "pre" : "post"], K = c.k[t], mode = c.mode[t], N = YZ_N(), out = [], sig = new Set(), W = c.w[t], H = 2, LC = ["#E5484D","#2F6FDE","#F5B700"], LN = ["kırmızı","mavi","sarı"];
  for(let g = 0; g < 600 && out.length < N; g++){ const P = shuffleArray(ppRoadPaths(W, H).filter(p => c.dolambac || p.length === W + H + 1)); if(P.length < 4) continue;
    let pick, block, bloklar = null;
    if(mode === "ayri"){ const good = P[0], ge = new Set(ppEdges(good)), bad = P.slice(1).find(p => ppEdges(p).every(e => !ge.has(e))); if(!bad) continue; pick = [good, bad]; block = randomItem(ppEdges(bad)); }   /* iki yol hiçbir sokağı paylaşmaz */
    else if(mode === "two"){ const good = P[0], ge = new Set(ppEdges(good)), oth = P.slice(1).filter(p => ppEdges(p).some(e => !ge.has(e))); let bul = null;
      for(let i = 0; i < oth.length && !bul; i++) for(let j = i + 1; j < oth.length && !bul; j++){ const ei = new Set(ppEdges(oth[i])), ej = new Set(ppEdges(oth[j])), bi = shuffleArray([...ei].filter(e => !ge.has(e) && !ej.has(e))), bj = shuffleArray([...ej].filter(e => !ge.has(e) && !ei.has(e))); if(bi.length && bj.length) bul = [oth[i], oth[j], bi[0], bj[0]]; }   /* her kapalı sokak yalnız bir yolu keser */
      if(!bul) continue; pick = [good, bul[0], bul[1]]; bloklar = [bul[2], bul[3]]; block = bloklar.join("+"); }
    else
    if(mode === "one"){ const good = P[0], ge = new Set(ppEdges(good)); const others = P.slice(1).filter(p => ppEdges(p).some(e => !ge.has(e))); if(others.length < K - 1) continue;
      /* kapalı sokak: iyi yolda olmayan, öteki yolların hepsinde olan bir sokak; yoksa her biri için ortak bir kapalı sokak aranır */
      const bad = []; let blk = null; for(const o of others){ const cands = ppEdges(o).filter(e => !ge.has(e)); const b = blk && cands.includes(blk) ? blk : (bad.length === 0 ? randomItem(cands) : null); if(b && (!blk || b === blk)){ blk = b; bad.push(o); } if(bad.length === K - 1) break; }
      if(bad.length < K - 1) continue; pick = [good].concat(bad); block = blk; }
    else {  const shortP = P.filter(p => p.length === W + H + 1), longP = P.filter(p => p.length > W + H + 1); if(!shortP.length || !longP.length) continue;
      const good = shortP[0], lng = longP.find(p => ppEdges(p).some(e => !ppEdges(good).includes(e))); if(!lng) continue;
      const ge = new Set(ppEdges(good).concat(ppEdges(lng))), bad = shortP.slice(1).find(p => ppEdges(p).some(e => !ge.has(e))); if(!bad) continue;
      block = randomItem(ppEdges(bad).filter(e => !ge.has(e))); pick = [good, lng, bad]; }
    const key = pick.map(p => p.join("|")).join("/") + block; if(sig.has(key)) continue; sig.add(key);
    const ord = shuffleArray(pick.map((_, i) => i)), S = 70, ox = 34, oy = 30, X = (x) => ox + x * S, Y = (y) => oy + y * S, off = pick.length === 2 ? [-5, 5] : [-7, 0, 7];
    let svg = ""; for(let y = 0; y <= H; y++) svg += `<path d="M${X(0)} ${Y(y)}H${X(W)}" stroke="#C5CFDA" stroke-width="22" stroke-linecap="round"/>`; for(let x = 0; x <= W; x++) svg += `<path d="M${X(x)} ${Y(0)}V${Y(H)}" stroke="#C5CFDA" stroke-width="22" stroke-linecap="round"/>`;
    for(let y = 0; y < H; y++) for(let x = 0; x < W; x++) svg += `<rect x="${X(x) + 14}" y="${Y(y) + 14}" width="${S - 28}" height="${S - 28}" rx="6" fill="#DDEFD9"/>`;
    ord.forEach((pi, li) => { const p = pick[pi]; svg += `<polyline points="${p.map(([x, y]) => `${X(x) + off[li]},${Y(y) + off[li]}`).join(" ")}" fill="none" stroke="${LC[li]}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`; });
    (bloklar || [block]).forEach(bl => { const [a, b] = bl.split("~").map(s => s.split(",").map(Number)), mx = (X(a[0]) + X(b[0])) / 2, my = (Y(a[1]) + Y(b[1])) / 2, hz = a[1] === b[1];
      svg += `<g data-bariyer="1" transform="translate(${mx} ${my}) rotate(${hz ? 90 : 0})"><rect x="-19" y="-7" width="38" height="14" rx="3" fill="#fff" stroke="#C62828" stroke-width="2.5"/><path d="M-13 -7L-4 7M-1 -7L8 7M11 -7L16 1" stroke="#C62828" stroke-width="3"/></g>`; });
    svg += `<image href="${ppSrc("b_ev")}" x="${X(0) - 28}" y="${Y(0) - 30}" width="44" height="44"/><image href="${ppSrc("b_okul")}" x="${X(W) - 16}" y="${Y(H) - 18}" width="46" height="46"/>`;
    const stim = `<div style="width:min(80vw, 300px, max(calc((var(--zaIH,100vh) - 470px) * 1.45), calc((100vw - var(--zaIH,100vh)) * .75)));margin:0 auto"><svg viewBox="0 0 ${X(W) + 34} ${Y(H) + 32}" style="width:100%;height:auto;display:block">${svg}</svg></div>`;
    const right = ord.indexOf(0), q = mode === "short" ? "Bir sokak <b>kapalı</b>. Okula giden <b>en kısa</b> açık yol hangisi?" : mode === "two" ? "İki sokak <b>kapalı</b>. Okula hangi yoldan gidersin?" : "Bir sokak <b>kapalı</b>. Okula hangi yoldan gidersin?";
    const sw = (li) => `<div style="display:flex;flex-direction:column;align-items:center;gap:3px"><svg viewBox="0 0 60 20" style="width:56px;height:20px"><path d="M4 10H56" stroke="${LC[li]}" stroke-width="8" stroke-linecap="round"/></svg><b style="font-size:14px">${LN[li]}</b></div>`;
    out.push(qzMake(stim, [right].concat(ord.map((_, li) => li).filter(li => li !== right)).map(sw), 0, { raw:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: isPre(), ppAns: right, ppMod: mode, ppHarita: W + "x" + H, ppBariyer: (bloklar || [block]).length, ppYol: pick.map(p => p.length - 1), ppGeo: { yol: pick, blok: bloklar || [block] } })); }
  return out; }

/* --- Mantık Kapıları (okul öncesinde yok): çantadaki anahtarlarla hangi kapı açılır? Kapı koşulları: tek anahtar · iki anahtar birlikte (VE) · ikisinden biri (YA DA) · bir anahtar olmadan (OLMADAN). Tam bir kapı açılır --- */
const PP_LG = { k:[3, 3, 4], ops:[["one"], ["one","and","or"], ["and","or","not"]] };
const ppKey = (c, sz) => `<svg viewBox="0 0 40 20" style="width:${sz};height:auto;display:inline-block;vertical-align:middle"><circle cx="9" cy="10" r="7" fill="${PP_COL[c]}" stroke="#1F3A5C" stroke-width="2"/><circle cx="9" cy="10" r="2.6" fill="#fff"/><path d="M16 10H37M30 10V16M35 10V15" stroke="#1F3A5C" stroke-width="3" stroke-linecap="round"/><path d="M16 10H37" stroke="${PP_COL[c]}" stroke-width="1.4"/></svg>`;
/* KURAL (Mantık Kapıları ayrı kapılar, 2026-12-03; Planlama ve Problem Çözme denetimi): kapılar görünüşlerine göre karşılaştırılır — tek anahtarlı kapıda ikinci anahtar yoktur, "VE" ve "YA DA" kapısında anahtarların sırası fark etmez; önceden aynı görünen iki kapı seçeneklerde birlikte çıkabiliyor, turda aynı soru iki kez gelebiliyordu */
const ppLgKey = (d) => d.op === "one" ? "one" + d.a : d.op === "not" ? "not" + d.a + d.b : d.op + [d.a, d.b].sort().join();
function ppLgTrials(){ const t = yzT(), K = PP_LG.k[t], ops = PP_LG.ops[t], N = YZ_N(), out = [], sig = new Set();
  const opens = (d, bag) => d.op === "one" ? bag.includes(d.a) : d.op === "and" ? bag.includes(d.a) && bag.includes(d.b) : d.op === "or" ? bag.includes(d.a) || bag.includes(d.b) : d.op === "not" ? bag.includes(d.a) && !bag.includes(d.b) : false;
  for(let g = 0; g < 500 && out.length < N; g++){ const bag = shuffleArray([0, 1, 2, 3]).slice(0, 2), doors = [];
    for(let z = 0; z < 40 && doors.length < K; z++){ const op = randomItem(ops), [a, b] = shuffleArray([0, 1, 2, 3]).slice(0, 2), d = { op, a, b }; if(doors.some(x => ppLgKey(x) === ppLgKey(d))) continue; doors.push(d); }
    if(doors.length < K || doors.filter(d => opens(d, bag)).length !== 1) continue;
    if(t === 2 && !doors.some(d => d.op === "not")) continue;
    const key = bag.sort().join() + doors.map(ppLgKey).sort().join(); if(sig.has(key)) continue; sig.add(key);
    /* KURAL (✗ anahtarın üstünde, 2026-12-15; görüntü albümü): OLMADAN kapısında ✗ işareti çizildiği anahtarın tam ortasındadır; yukarı kaydırılmış işaret OLMADAN yazısının üstüne biniyordu */
    const lab = (d) => d.op === "one" ? ppKey(d.a, "30px") : `${ppKey(d.a, "26px")}<div style="font-size:11px;font-weight:900;color:#1F3A5C;line-height:1">${d.op === "and" ? "VE" : d.op === "or" ? "YA DA" : "OLMADAN"}</div>${d.op === "not" ? `<span style="position:relative;display:inline-block">${ppKey(d.b, "26px")}<b style="position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);text-align:center;color:#C62828;font-size:20px;line-height:1">✗</b></span>` : ppKey(d.b, "26px")}`;
    const doorOpt = (d) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px;padding:4px 2px;border-radius:10px;background:#FBF3E4;border:2px solid #C9A56B;min-height:64px;justify-content:center">${lab(d)}</div>`;
    const stim = `<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><div style="font-weight:800;font-size:14px;color:#1F3A5C">Çantandaki anahtarlar</div><div style="display:flex;gap:10px;align-items:center;padding:8px 14px;border-radius:16px;background:#E9DBC4;border:3px solid #9C7A4A">${bag.map(c => ppKey(c, "46px")).join("")}</div></div>`;
    const right = doors.findIndex(d => opens(d, bag)), q = "Çantandaki anahtarlarla <b>hangi kapı</b> açılır?";
    out.push(qzMake(stim, [right].concat(doors.map((_, i) => i).filter(i => i !== right)).map(i => doorOpt(doors[i])), 0, { raw:true, prompt: q, say: "Çantandaki anahtarlarla hangi kapı açılır? VE yazan kapı iki anahtarla birlikte, YA DA yazan kapı ikisinden biriyle, OLMADAN yazan kapı çarpı işaretli anahtar yokken açılır.", replay:true, ppAns: right })); }
  return out; }

/* ===================== KENDİNİ DENETLEME ===================== */
/* --- Kaç Hamlede Biter? (Bilişsel Tahmin'den uyarlama: sayıyı tahmin etmek yerine adımları önceden hesaplamak). Kurbağa taşlarda hep aynı sayıda atlar; çiçeğe kaç zıplamada varır?
   Kolay: birer atlar. Orta: ikişer. Zor: üçer, ve okul sonrasında yol daha uzun --- */
/* KURAL (Kaç Hamlede Biter? tekrarsız, 2026-12-03; Planlama ve Problem Çözme denetimi): her düzeyde turdaki soru sayısı kadar ayrı (atlayış, yol uzunluğu) çifti var; turda aynı soru iki kez gelmez.
   KURAL (Kaç Hamlede Biter? kademeli, 2026-12-31 a; kullanıcı: "düzeylere göre zorluğunu okul öncesi ve okul sonrasında yeniden gözden geçir. Okul öncesinde basitleştir biraz. Okul sonrasını ona göre dengele"):
   • Okul öncesi Başlangıç: birer birer atlar, yol 2–6 taş, bütün zıplayışlar çizilidir (zıplayışları saymak yeter), iki seçenek.
   • Orta: birer (5–7 taş) ya da ikişer (4–8 taş) atlar; bütün zıplayışlar çizilidir, üç seçenek.
   • Zor: ikişer (4–10 taş) ya da üçer (6–9 taş) atlar; yalnız İLK zıplayış çizilidir — gerisini çocuk kendi hesaplar (önceden yol 12 taşa çıkıyordu).
   • Okul sonrası: Başlangıç ikişer–üçer 6–12 taş (önceden yalnız ikişer, 16 taşa kadar), Orta ikişer–üçer–dörder 8–16 taş, Zor üçer–dörder–beşer 10–21 taş; hep yalnız ilk zıplayış çizilidir.
   L: [atlayış, en kısa yol, en uzun yol]; hep: bütün zıplayışlar çizilsin mi */
const PP_FROG = { pre:{ L:[[[1, 2, 6]], [[1, 5, 7], [2, 4, 8]], [[2, 4, 10], [3, 6, 9]]], hep:[true, true, false], K:[2, 3, 3] }, post:{ L:[[[2, 6, 12], [3, 6, 12]], [[2, 8, 16], [3, 9, 15], [4, 8, 16]], [[3, 12, 21], [4, 12, 20], [5, 10, 20]]], hep:[false, false, false], K:[3, 4, 4] } };
function ppFrogTrials(){ const t = yzT(), c = PP_FROG[isPre() ? "pre" : "post"], K = c.K[t], hep = c.hep[t], N = YZ_N(), out = [];
  const cift = []; c.L[t].forEach(([J, lo, hi]) => { for(let L = lo; L <= hi; L++) if(L % J === 0) cift.push([J, L]); });
  const jc = mkCycle(c.L[t].map(x => x[0])), kalan = shuffleArray(cift.slice());
  for(let g = 0; g < 200 && out.length < N && kalan.length; g++){ const Jh = jc(); let ix = kalan.findIndex(x => x[0] === Jh); if(ix < 0) ix = 0; const [J, L] = kalan.splice(ix, 1)[0], steps = L / J;   /* atlayış sayıları turda dengeli sırayla gelir */
    const w = Math.min(28, Math.floor(300 / (L + 1))), gap = 3, Wd = (L + 1) * (w + gap) + 20, cy = 54, X = (i) => 10 + i * (w + gap) + w / 2;
    let svg = `<rect x="0" y="${cy - 14}" width="${Wd}" height="40" rx="12" fill="#BFE3F5"/>`;
    for(let i = 0; i <= L; i++){ const x = X(i); svg += `<ellipse cx="${x}" cy="${cy + 6}" rx="${w / 2}" ry="${w / 3.4}" fill="${i === L ? "#FFD7E5" : "#8FBF6A"}" stroke="#4E7A35" stroke-width="1.5"/>`; if(i === L) svg += `<circle cx="${x}" cy="${cy + 2}" r="${w / 4}" fill="#E5487B"/>`; }
    const x0 = X(0); for(let z = 0; z < (hep ? steps : 1); z++){ const a = X(z * J), b = X((z + 1) * J); svg += `<path data-zipla="1" d="M${a} ${cy - 6}Q${(a + b) / 2} ${cy - (J === 1 ? 30 : 40)} ${b} ${cy - 6}" fill="none" stroke="#1F3A5C" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#ppAr)"/>`; }
    svg += `<circle cx="${x0}" cy="${cy - 2}" r="${w / 2.6}" fill="#3FA34D" stroke="#1F3A5C" stroke-width="1.5"/><circle cx="${x0 - w / 7}" cy="${cy - 6}" r="2" fill="#fff"/><circle cx="${x0 + w / 7}" cy="${cy - 6}" r="2" fill="#fff"/>`;
    const stim = `<div data-frog="${J}:${L}" style="width:min(92vw, 380px);margin:0 auto"><svg viewBox="0 0 ${Wd} 80" style="width:100%;height:auto;display:block"><defs><marker id="ppAr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#1F3A5C"/></marker></defs>${svg}</svg></div>`;
    const near = shuffleArray([steps - 2, steps - 1, steps + 1, steps + 2].concat(J > 1 ? [L] : []).filter(v => v > 0 && v !== steps)); const dis = [...new Set(near)].slice(0, K - 1); if(dis.length < K - 1) continue;
    const q = `Kurbağa her zıplayışta <b>${J} taş</b> ilerler. Çiçeğe <b>kaç zıplamada</b> varır?`;
    out.push(qzMake(stim, [steps].concat(dis).map(String), 0, { raw:true, text:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), replay:true, ppAns: steps })); }
  return out; }

/* --- Kuralı Koru (Kuralı Bul'dan uyarlama: kuralı bulmak yerine verilen kurala uyup uymadığını denetlemek). Kural kartı; hangi sıra kurala uyuyor?
   Zor'da kuralı bozan yer sıranın sonlarındadır --- */
/* KURAL (Kuralı Koru'da kural yinelenmez, 2026-12-31 b; kullanıcı — "4 deneme içinden 2. ve 4. sorular aynı geldi"): okul öncesinde yalnız üç kural vardı (aynı renk yan yana gelmez · kırmızıdan sonra mavi · bir büyük bir küçük) — dört – altı soruluk oyunda kural zorunlu olarak yineleniyordu. Kural havuzu türlere ayrıldı: okul öncesinde altı tür / on iki kural, okul sonrasında on tür / yirmi bir kural. Bir oyunda önce her türden birer kural sorulur; aynı kural bir oyunda iki kez gelmez. Çeldirici sıralar kuralı AÇIKÇA bozar (ör. "kırmızıdan sonra hep mavi" kuralında içinde hiç kırmızı olmayan sıra çeldirici olmaz) */
const PP_CND = ["kırmızıdan","maviden","sarıdan","yeşilden"];
const ppRlAfter = (A, B) => ({ id:"after" + A + B, kind:"after", t:`<b>${szCap(PP_CND[A])} sonra</b> hep <b>${PP_CN[B]}</b> gelir.`, s:`${szCap(PP_CND[A])} sonra hep ${PP_CN[B]} gelir.`, pre:true,
  ok:(a) => a.some(x => x.c === A) && a[a.length - 1].c !== A && a.every((x, i) => i === a.length - 1 || x.c !== A || a[i + 1].c === B), bad:(a) => a[a.length - 1].c !== A && a.some((x, i) => i < a.length - 1 && x.c === A && a[i + 1].c !== B) });
const ppRlNone = (X) => ({ id:"none" + X, kind:"none", t:`Sırada hiç <b>${PP_CN[X]}</b> yok.`, s:`Sırada hiç ${PP_CN[X]} yok.`, pre:true, ok:(a) => a.every(x => x.c !== X), bad:(a) => a.some(x => x.c === X) });
const ppRlCycle = (P) => ({ id:"cycle" + P.join(""), kind:"cycle", t:`Renkler hep <b>${P.map(c => PP_CN[c]).join(", ")}</b> sırasıyla döner.`, s:`Renkler hep ${P.map(c => PP_CN[c]).join(", ")} sırasıyla döner.`, pre:false,
  gen:(n) => { const s = Math.floor(Math.random() * 3); return Array.from({length: n}, (_, i) => ({ c: P[(s + i) % 3], b:true })); }, ok:(a) => a.every(x => P.includes(x.c)) && a.every((x, i) => i === 0 || P.indexOf(x.c) === (P.indexOf(a[i - 1].c) + 1) % 3) });
const ppRlCount = (X) => ({ id:"count" + X, kind:"count", t:`Sırada tam <b>iki</b> tane <b>${PP_CN[X]}</b> var.`, s:`Sırada tam iki tane ${PP_CN[X]} var.`, pre:false, ok:(a) => a.filter(x => x.c === X).length === 2 });
const ppRlBigCol = (X) => ({ id:"bigcol" + X, kind:"bigcol", sz:true, t:`<b>Büyük</b> daireler hep <b>${PP_CN[X]}</b>.`, s:`Büyük daireler hep ${PP_CN[X]}.`, pre:false,
  gen:(n) => { for(let z = 0; z < 200; z++){ const a = Array.from({length: n}, () => ({ b: Math.random() < 0.45, c: Math.floor(Math.random() * 4) })).map(x => x.b ? { b:true, c: X } : x); if(a.filter(x => x.b).length >= 2 && a.filter(x => !x.b && x.c !== X).length >= 2) return a; } return null; },
  ok:(a) => a.filter(x => x.b).length >= 2 && a.every(x => !x.b || x.c === X), bad:(a) => a.some(x => x.b && x.c !== X) });
const PP_RULE = [
  { id:"nosame", kind:"nosame", t:"Aynı renk <b>yan yana</b> gelmez.", s:"Aynı renk yan yana gelmez.", ok:(a) => a.every((x, i) => i === 0 || x.c !== a[i - 1].c), pre:true },
  ppRlAfter(0, 1), ppRlAfter(2, 3), ppRlAfter(1, 2), ppRlAfter(3, 0),
  { id:"bigsmall", kind:"bigsmall", sz:true, t:"Bir <b>büyük</b>, bir <b>küçük</b> gelir.", s:"Bir büyük, bir küçük gelir.", gen:(n) => { const s = Math.random() < 0.5; return Array.from({length: n}, (_, i) => ({ c: Math.floor(Math.random() * 4), b: (i % 2 === 0) === s })); }, ok:(a) => a.every((x, i) => i === 0 || x.b !== a[i - 1].b), pre:true },
  { id:"firstlast", kind:"firstlast", t:"<b>İlk</b> ve <b>son</b> daire aynı renktir.", s:"İlk ve son daire aynı renktir.", ok:(a) => a[0].c === a[a.length - 1].c && a.slice(1, -1).some(x => x.c !== a[0].c), bad:(a) => a[0].c !== a[a.length - 1].c, pre:true },
  ppRlNone(0), ppRlNone(1), ppRlNone(2), ppRlNone(3),
  { id:"bigfirst", kind:"bigfirst", sz:true, t:"Önce <b>büyükler</b>, sonra <b>küçükler</b> gelir.", s:"Önce büyükler, sonra küçükler gelir.", gen:(n) => { const k = 2 + Math.floor(Math.random() * Math.max(1, n - 3)); return Array.from({length: n}, (_, i) => ({ c: Math.floor(Math.random() * 4), b: i < k })); }, ok:(a) => a.filter(x => x.b).length >= 2 && a.filter(x => !x.b).length >= 2 && a.every((x, i) => i === 0 || !x.b || a[i - 1].b), pre:true, t0:false },
  ppRlCycle([0, 1, 2]), ppRlCycle([1, 3, 0]), ppRlCycle([2, 3, 1]),
  { id:"nobig2", kind:"nobig2", sz:true, t:"İki <b>büyük</b> daire <b>yan yana</b> gelmez.", s:"İki büyük daire yan yana gelmez.", ok:(a) => a.filter(x => x.b).length >= 2 && a.some(x => !x.b) && a.every((x, i) => i === 0 || !(x.b && a[i - 1].b)), bad:(a) => a.some((x, i) => i > 0 && x.b && a[i - 1].b), pre:false },
  ppRlCount(0), ppRlCount(1), ppRlCount(2), ppRlCount(3),
  ppRlBigCol(1), ppRlBigCol(3) ];
const PP_RL = { pre:{ n:[4, 5, 5], k:[2, 3, 3] }, post:{ n:[5, 6, 7], k:[3, 3, 4] } };
const ppDots = (a) => `<svg viewBox="0 0 ${a.length * 30 + 4} 34" style="width:100%;max-width:${a.length * 30 + 4}px;height:auto;display:block;margin:auto">${a.map((x, i) => `<circle cx="${17 + i * 30}" cy="17" r="${x.b ? 13 : 8}" fill="${PP_COL[x.c]}" stroke="rgba(0,0,0,.35)" stroke-width="1.6"/>`).join("")}</svg>`;
function ppRuleSira(pre, t, N){ const R = PP_RULE.filter(r => (!pre || r.pre) && !(pre && t === 0 && r.t0 === false)), by = {}; R.forEach(r => { (by[r.kind] = by[r.kind] || []).push(r); }); Object.keys(by).forEach(k => { by[k] = shuffleArray(by[k]); });
  const out = []; for(let tur = 0; tur < 6 && out.length < N; tur++){ const ks = shuffleArray(Object.keys(by).filter(k => by[k][tur])); if(!ks.length) break; if(out.length && ks.length > 1 && ks[0] === out[out.length - 1].kind) ks.push(ks.shift()); ks.forEach(k => { if(out.length < N) out.push(by[k][tur]); }); }
  return out; }
function ppRuleTrials(){ const t = yzT(), pre = isPre(), c = PP_RL[pre ? "pre" : "post"], n = c.n[t], K = c.k[t], N = YZ_N(), out = [];
  const rnd = (rule) => Array.from({length: n}, () => ({ c: Math.floor(Math.random() * 4), b: rule.sz ? Math.random() < 0.5 : true }));
  const fix = (rule) => { if(rule.gen){ for(let z = 0; z < 60; z++){ const a = rule.gen(n); if(a && rule.ok(a)) return a; } return null; } for(let z = 0; z < 1500; z++){ const a = rnd(rule); if(rule.ok(a)) return a; } return null; };
  const ayni = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  ppRuleSira(pre, t, N).forEach(rule => { for(let g = 0; g < 40; g++){ const good = fix(rule); if(!good) continue; const bad = rule.bad || ((a) => !rule.ok(a)), dis = [];
      for(let z = 0; z < 600 && dis.length < K - 1; z++){ const a = good.map(x => Object.assign({}, x)), i = t === 2 && z < 300 ? n - 1 - Math.floor(Math.random() * 2) : Math.floor(Math.random() * n);   /* bir yeri boz; Zor'da önce sıranın sonlarında */
        if(rule.sz && Math.random() < 0.5) a[i].b = !a[i].b; else a[i].c = (a[i].c + 1 + Math.floor(Math.random() * 3)) % 4;
        if(!bad(a) || rule.ok(a) || dis.some(d => ayni(d, a))) continue; dis.push(a); }
      if(dis.length < K - 1) continue;
      const stim = `<div style="display:flex;align-items:center;gap:8px;padding:8px 14px;border-radius:14px;background:#FFF4D6;border:3px solid #E0B341;max-width:340px;margin:0 auto"><b style="font-size:22px">📏</b><span style="font-size:15px;font-weight:700;color:#1C2B39;line-height:1.3">Kural: ${rule.t}</span></div>`;
      out.push(qzMake(stim, [good].concat(dis).map(ppDots), 0, { raw:true, text:true, prompt:"Hangi sıra <b>kurala uyuyor</b>?", say:"Kural: " + rule.s + " Hangi sıra kurala uyuyor?", replay:true, ppAns: JSON.stringify(good), ppKural: rule.id, ppTur: rule.kind })); return; } });
  return out; }

/* ===================== PLANLAMA ===================== */
/* --- İki Hedefli Labirent (Labirent'ten uyarlama: yolu çizmek yerine yolları değerlendirmek; iki hedef sırayla). Çocuk önce anahtarı alıp sonra kapıya gitmeli; hangi yol doğru?
   Çeldiriciler: anahtarı almadan kapıya giden · önce kapıya giden · duvardan geçen yol. Zor'da doğru iki yoldan kısa olanı seçilir --- */
/* KURAL (İki Hedefli Labirent kademeli, 2026-12-31 a; kullanıcı: "okul öncesi ve okul sonrası zorluk seviyelerini zorluk düzeylerine göre gözden geçirelim. Okul öncesi düzey oldukça zor. Okul sonrasını da buna göre planlayalım"):
   önceden okul öncesi Başlangıç 4×4 (3 duvar), Orta ve Zor 5×5 (5–6 duvar) idi ve Zor'da "doğru yollardan en kısası" soruluyordu.
   • Okul öncesi Başlangıç: 3×3 kare, tek duvar, iki seçenek; yanlış yol ya anahtarı almadan kapıya gider ya da anahtarda kalır (tek bakışta görülen hata).
   • Orta: 4×4 kare, iki duvar, üç seçenek; yanlışlar: anahtarsız yol, anahtarda kalan yol, duvardan geçen yol.
   • Zor: 4×4 kare, üç duvar, üç seçenek; bunlara "önce kapı, sonra anahtar" yolu da katılır. Okul öncesinde "en kısa yol" sorulmaz.
   • Okul sonrası: Başlangıç 5×5 dört duvar üç seçenek; Orta 5×5 altı duvar, doğru yollardan en kısası; Zor 6×6 sekiz duvar, dört seçenek, en kısası.
   tip: o düzeyde çıkabilecek yanlış yol türleri (a: anahtarsız, y: anahtarda kalır, d: duvardan geçer, k: önce kapı) */
const PP_MZ = { pre:{ n:[3, 4, 4], w:[1, 2, 3], k:[2, 3, 3], short:[false, false, false], tip:["ay", "ayd", "aydk"] }, post:{ n:[5, 5, 6], w:[4, 6, 8], k:[3, 3, 4], short:[false, true, true], tip:["aydk", "aydk", "aydk"] } };
function ppBfs(n, wall, a, b){ const prev = new Map([[a, -1]]), Q = [a]; while(Q.length){ const u = Q.shift(); if(u === b) break; const x = u % n, y = Math.floor(u / n); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const X = x + dx, Y = y + dy, v = Y * n + X; if(X < 0 || Y < 0 || X >= n || Y >= n || wall.has(v) || prev.has(v)) return; prev.set(v, u); Q.push(v); }); }
  if(!prev.has(b)) return null; const p = []; for(let u = b; u !== -1; u = prev.get(u)) p.unshift(u); return p; }
function ppMzSvg(n, wall, s, k, d, path, col, sz){ const u = 20; let r = `<rect x="0" y="0" width="${n * u}" height="${n * u}" rx="4" fill="#FFFDF7" stroke="#1F3A5C" stroke-width="2"/>`;
  wall.forEach(i => r += `<rect x="${(i % n) * u + 1}" y="${Math.floor(i / n) * u + 1}" width="${u - 2}" height="${u - 2}" rx="3" fill="#8D6E63"/>`);
  if(path) r += `<polyline points="${path.map(i => `${(i % n) * u + u / 2},${Math.floor(i / n) * u + u / 2}`).join(" ")}" fill="none" stroke="${col}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" opacity=".9"/>`;
  const ic = (i, inner) => `<g transform="translate(${(i % n) * u} ${Math.floor(i / n) * u})">${inner}</g>`;
  r += ic(s, `<circle cx="10" cy="10" r="7.5" fill="#3FA34D" stroke="#1F3A5C" stroke-width="1.5"/><circle cx="7.5" cy="8.5" r="1.3" fill="#fff"/><circle cx="12.5" cy="8.5" r="1.3" fill="#fff"/><path d="M7 12.5Q10 15 13 12.5" stroke="#fff" stroke-width="1.3" fill="none"/>`);
  r += ic(k, `<circle cx="7" cy="10" r="4.2" fill="#F5B700" stroke="#1F3A5C" stroke-width="1.3"/><path d="M11 10H18M15.5 10V13.5M17.5 10V12.5" stroke="#1F3A5C" stroke-width="1.8" stroke-linecap="round"/>`);
  r += ic(d, `<rect x="4" y="2" width="12" height="16" rx="2" fill="#2F6FDE" stroke="#1F3A5C" stroke-width="1.3"/><circle cx="13" cy="10.5" r="1.2" fill="#FFD54A"/>`);
  return `<svg viewBox="-2 -2 ${n * u + 4} ${n * u + 4}" style="width:${sz};height:${sz};display:block;margin:auto">${r}</svg>`; }
function ppMzTrials(){ const t = yzT(), c = PP_MZ[isPre() ? "pre" : "post"], n = c.n[t], Wn = c.w[t], K = c.k[t], sh = c.short[t], tip = c.tip[t], N = YZ_N(), out = [], sig = new Set(), I = Array.from({length: n * n}, (_, i) => i);
  for(let g = 0; g < 600 && out.length < N; g++){ const [s, k, d] = shuffleArray(I).slice(0, 3); const wall = new Set(shuffleArray(I.filter(i => ![s, k, d].includes(i))).slice(0, Wn));
    /* KURAL (labirentte yol çizimi tek anlamlıdır, 2026-12-04; kullanıcı bildirimi — anahtar ve kapı çocuğun dibindeyken doğru yol çocuktan iki yana çıkan iki kısa çizgiydi, yanlış seçenek ise "önce anahtar, sonra kapı" gibi görünüyordu): çizgi sırayı göstermez; sıra ancak çizgi çocuktan başlayıp hiçbir kareden iki kez geçmeden ilerlerse okunur. Bu yüzden (1) çocuk, anahtar ve kapı birbirine bitişik olmaz (her parça görünür uzunluktadır); (2) doğru yol anahtara giderken kapıdan geçmez ve hiçbir kareden iki kez geçmez; (3) çeldirici yollar da hiçbir kareden iki kez geçmez — "önce kapı" yolu kapıdan anahtara geri dönmeden gider; (4) seçeneklerin çizimleri birbirinden farklıdır */
    const man = (a, b) => Math.abs(a % n - b % n) + Math.abs(Math.floor(a / n) - Math.floor(b / n)); if(man(s, k) < 2 || man(k, d) < 2 || man(s, d) < 2) continue;
    const simple = (p) => !!p && new Set(p).size === p.length;
    const sk = ppBfs(n, new Set([...wall, d]), s, k), kd = sk && ppBfs(n, new Set([...wall, ...sk.slice(0, -1)]), k, d), sd = ppBfs(n, new Set([...wall, k]), s, d), dk = sd && ppBfs(n, new Set([...wall, ...sd.slice(0, -1)]), d, k); if(!sk || !kd || !sd) continue;
    const good = sk.concat(kd.slice(1)); if(!simple(good)) continue;
    const cand = [];
    if(tip.includes("a")) cand.push(Object.assign(sd.slice(), { tip:"a" }));                       /* anahtarı almadan kapıya */
    if(tip.includes("y")) cand.push(Object.assign(sk.slice(), { tip:"y" }));                       /* anahtarı alır ama kapıya varmaz (İki Hedefli Labirent kademeli kuralı) */
    if(dk && tip.includes("k")) cand.push(Object.assign(sd.concat(dk.slice(1)), { tip:"k" }));     /* önce kapı, sonra anahtar (geri dönmeden) */
    if(tip.includes("d")){ const wl = [...wall].filter(w => { const x = w % n, y = Math.floor(w / n); return [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => good.includes((y + dy) * n + x + dx) && x + dx >= 0 && x + dx < n); });   /* duvardan geçen kısa yol */
      const w0 = randomItem(wl); if(w0 !== undefined){ const w2 = new Set(wall); w2.delete(w0); const a = ppBfs(n, w2, s, k), b = ppBfs(n, w2, k, d); if(a && b){ const p = a.concat(b.slice(1)); if(p.includes(w0) && simple(p)) cand.push(Object.assign(p, { tip:"d" })); } } }
    let ans = good, extra = [];
    if(sh){ /* Zor: uzun ama doğru bir yol da var */ const mids = shuffleArray(I.filter(i => !wall.has(i) && ![s, k, d].includes(i) && !good.includes(i))); let longP = null;
      for(const m of mids.slice(0, 12)){ const a = ppBfs(n, wall, s, m), b = a && ppBfs(n, wall, m, k); if(a && b){ const p = a.concat(b.slice(1), kd.slice(1)); if(p.length > good.length + 1 && simple(p) && !p.slice(0, p.indexOf(k)).includes(d)){ longP = p; break; } } }
      if(!longP) continue; extra = [longP]; }
    /* KURAL (İki Hedefli Labirent seçenekleri birbirinden ayırt edilir, 2026-12-07; kullanıcı bildirimi — "seçenekler aynı geliyor"): çizgi yön göstermediği için iki yol aynı karelerden geçiyorsa resimde aynı görünür; seçeneklerin çizgileri (geçtiği kareler) birbirinden en az iki kare farklıdır, aynı görünen yol seçenek olmaz */
    const kume = (p) => new Set(p), fark = (a, b) => { const A = kume(a), B = kume(b); let n = 0; A.forEach(x => { if(!B.has(x)) n++; }); B.forEach(x => { if(!A.has(x)) n++; }); return n; };
    const pool = []; extra.concat(shuffleArray(cand)).forEach(p => { if(p.join() !== ans.join() && fark(p, ans) >= 2 && pool.every(q => fark(p, q) >= 2)) pool.push(p); }); const dis = pool.slice(0, K - 1); if(dis.length < K - 1) continue;
    const key = [s, k, d, ...wall].join(); if(sig.has(key)) continue; sig.add(key);
    const q = sh ? "Önce <b>anahtar</b>, sonra <b>kapı</b>. Doğru yollardan <b>en kısa</b> olanı hangisi?" : "Çocuk önce <b>anahtarı</b> alıp sonra <b>kapıya</b> gitmeli. Hangi yol doğru?";
    out.push(qzMake(ppMzSvg(n, wall, s, k, d, null, "", "min(46vw, 150px)"), [ans].concat(dis).map(p => ppMzSvg(n, wall, s, k, d, p, "#E5487B", "92%")), 0, { raw:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: isPre(), bosOk:true, cell: 170, stimYd: (px) => ppMzSvg(n, wall, s, k, d, null, "", px + "px"),   /* yatay tahta düzeni: labirent yatayda başlığın altındaki yüksekliğe kadar büyür */ ppAns: ans.join(), ppMz: { n, w: wall.size, tip: dis.map(p => p.tip || "u") } })); }
  return out; }

/* --- Alışveriş Rotası: evden çıkıp listedeki dükkânlara uğra; hangi sırayla gidersen en az yürürsün? Kolay: iki dükkân. Orta: üç dükkân. Zor: üç dükkân ve eve dönüş.
   Sokak aralığı kare sayısıyla ölçülür; en kısa sıra en az iki adım farkla tektir --- */
const PP_SHOP = [ { k:"b_firin", n:"fırın", c:"#F28C28" }, { k:"b_eczane", n:"eczane", c:"#2E9E4F" }, { k:"b_market", n:"market", c:"#2F6FDE" }, { k:"b_hastane", n:"hastane", c:"#E5484D" } ];   /* KURAL: binalar küçükken birbirine benzer; her yerin kendi renkli halkası haritada ve seçeneklerde aynıdır */
/* KURAL (Alışveriş Rotası düzey farkı, 2026-12-31 b; kullanıcı — "okul öncesine göre zor bir seviyede"): okul öncesi Başlangıç küçük harita (3 × 2 sokak), iki dükkân ve yollar arasında en az dört adım fark (yanlış sıra göze çarpacak kadar uzun); Orta 4 × 3 harita, iki dükkân, en az üç adım fark; Zor 5 × 4 harita, üç dükkân, üç seçenek, en az üç adım fark. Okul sonrası 5 × 4 harita, 2 – 3 – 3 dükkân, en az iki adım fark, Zor'da eve dönüş */
const PP_RT = { pre:{ m:[2, 2, 3], back:[false, false, false], k:[2, 2, 3], w:[3, 4, 5], h:[2, 3, 4], fark:[4, 3, 3] }, post:{ m:[2, 3, 3], back:[false, false, true], k:[2, 3, 4], w:[5, 5, 5], h:[4, 4, 4], fark:[2, 2, 2] } };
function ppRtTrials(){ const t = yzT(), c = PP_RT[isPre() ? "pre" : "post"], m = c.m[t], back = c.back[t], K = c.k[t], N = YZ_N(), out = [], sig = new Set(), W = c.w[t], H = c.h[t], fark = c.fark[t];
  const dist = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
  for(let g = 0; g < 1500 && out.length < N; g++){ const pts = shuffleArray(Array.from({length: (W + 1) * (H + 1)}, (_, i) => [i % (W + 1), Math.floor(i / (W + 1))])).slice(0, m + 1), home = pts[0], shops = shuffleArray(PP_SHOP.slice()).slice(0, m).map((s, i) => Object.assign({ p: pts[i + 1] }, s));
    const orders = ppPerms(m).map(o => { let d = 0, cur = home; o.forEach(i => { d += dist(cur, shops[i].p); cur = shops[i].p; }); if(back) d += dist(cur, home); return { o, d }; }).sort((a, b) => a.d - b.d);
    const best = orders[0], rev = best.o.slice().reverse().join(), rest = orders.slice(1).filter(x => !(back && x.o.join() === rev));   /* eve dönüşlü turda ters sıra aynı uzunluktadır: o da doğru sayılır, seçeneklere konmaz */
    if(!rest.length || rest[0].d - best.d < (g > 1100 ? Math.max(2, fark - 1) : fark)) continue; const dis = rest.slice(0, K - 1); if(dis.length < K - 1) continue;
    const key = JSON.stringify(pts) + shops.map(s => s.k).join(); if(sig.has(key)) continue; sig.add(key);
    const S = W === 3 ? 62 : W === 4 ? 52 : 46, ox = 26, oy = 26, X = (x) => ox + x * S, Y = (y) => oy + y * S; let svg = "";   /* küçük haritada sokak aralığı büyür: yan yana iki yerin halkaları üst üste binmez */
    for(let y = 0; y <= H; y++) svg += `<path d="M${X(0)} ${Y(y)}H${X(W)}" stroke="#D3DAE3" stroke-width="9" stroke-linecap="round"/>`; for(let x = 0; x <= W; x++) svg += `<path d="M${X(x)} ${Y(0)}V${Y(H)}" stroke="#D3DAE3" stroke-width="9" stroke-linecap="round"/>`;
    for(let y = 0; y < H; y++) for(let x = 0; x < W; x++) svg += `<rect x="${X(x) + 7}" y="${Y(y) + 7}" width="${S - 14}" height="${S - 14}" rx="5" fill="#E3F1DE"/>`;
    const pin = (p, k, col) => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="21" fill="#fff" stroke="${col}" stroke-width="4.5"/><image href="${ppSrc(k)}" x="${X(p[0]) - 17}" y="${Y(p[1]) - 18}" width="34" height="34"/>`;
    svg += pin(home, "b_ev", "#8D6E63") + shops.map(s => pin(s.p, s.k, s.c)).join("");
    const kf = Math.min(1, (X(W) + 26) / 282 * 1.2), stim = `<div style="width:calc(min(78vw, 280px, max(110px, calc((var(--zaIH,100vh) - 515px) * 1.25), calc((100vw - var(--zaIH,100vh)) * .68))) * ${kf.toFixed(3)});margin:0 auto"><svg viewBox="0 0 ${X(W) + 26} ${Y(H) + 26}" style="width:100%;height:auto;display:block">${svg}</svg></div>`;
    const isz = (m + (back ? 2 : 1)) > 4 ? 22 : 28, cell = (k) => { const sh = PP_SHOP.find(x => x.k === k), col = sh ? sh.c : "#8D6E63"; return `<span style="width:${isz}px;height:${isz}px;display:inline-block;flex:0 0 auto;border-radius:50%;background:#fff;box-shadow:0 0 0 3px ${col};overflow:hidden">${ppImgTag(k, (isz - 4) + "px", "margin-top:1px")}</span>`; };   /* KURAL: sıra seçeneği kartın içine sığar (beş resim + ok, 375 px telefonda) */
    const seq = (o) => `<div style="display:flex;align-items:center;justify-content:center;gap:3px;flex-wrap:nowrap;max-width:100%">${[cell("b_ev")].concat(o.map(i => cell(shops[i].k)), back ? [cell("b_ev")] : []).join(`<b style="color:#1F3A5C;font-size:12px;flex:0 0 auto">›</b>`)}</div>`;
    const names = shops.map(s => s.n), q = back ? "Dükkânlara uğrayıp <b>eve döneceksin</b>. Hangi sırayla gidersen <b>en az</b> yürürsün?" : "Evden çıkıp dükkânlara uğrayacaksın. Hangi sırayla gidersen <b>en az</b> yürürsün?";
    out.push(qzMake(stim, [best].concat(dis).map(x => seq(x.o)), 0, { raw:true, text:true, prompt: q, say: "Gideceğin yerler: " + names.join(", ") + ". " + q.replace(/<[^>]+>/g, ""), replay:true, ppAns: best.o.join(), ppFark: rest[0].d - best.d, ppHarita: W + "x" + H, tekSutun: (m + (back ? 2 : 1)) > 4 && !landscapeMQ.matches && window.innerWidth < 360 })); }   /* KURAL (uzun sıra dar ekranda tek sütun, 2026-12-22 w; iPhone SE denetimi): beş resimlik sıra seçeneği 320 px ekranda iki sütunda karta sığmıyor, resimler kartın ve ekranın dışına taşıyordu; 360 px'ten dar dikey ekranda seçenekler alt alta dizilir */
  return out; }


/* --- Kitapları Diz (Planlama: Boncukları Yer Değiştir'den uyarlama — boncuk ve çubuk yerine kitap ve raf; Londra Kulesi mantığı). Üç raf: 3, 2 ve 1 kitaplık. Yalnız en sağdaki kitap alınır.
   Kitaba (rafa) dokun, sonra götüreceğin rafa dokun; üstteki örnek dizilişi en az hamlede kur. En az hamle: okul öncesi 2 → 4, okul sonrası 3 → 5.
   Boş rafa ya da dolu rafa dokunmak hata sayar; en az hamleden fazlasıyla bitirmek de bir hata sayar; en az + 3 hamlede bitmezse doğru diziliş gösterilip geçilir */
const PP_BK_CAP = [3, 2, 1], PP_BK = { pre:[2, 3, 4], post:[3, 4, 5] };
const ppBkKey = (s) => s.map(r => r.join("")).join("|");
function ppBkNext(s){ const out = []; s.forEach((r, i) => { if(!r.length) return; s.forEach((q, j) => { if(i === j || q.length >= PP_BK_CAP[j]) return; const n = s.map(x => x.slice()); n[j].push(n[i].pop()); out.push({ s:n, mv:[i, j] }); }); }); return out; }
function ppBkSolve(a, b){ const goal = ppBkKey(b), first = new Map([[ppBkKey(a), null]]), Q = [a]; if(ppBkKey(a) === goal) return null;   /* en kısa çözümün ilk hamlesi (ipucu ve test için) */
  while(Q.length){ const x = Q.shift(), fx = first.get(ppBkKey(x)); for(const y of ppBkNext(x)){ const k = ppBkKey(y.s); if(first.has(k)) continue; const f = fx || y.mv; if(k === goal) return f; first.set(k, f); Q.push(y.s); } } return null; }
function ppBkDist(a, b){ const goal = ppBkKey(b), seen = new Set([ppBkKey(a)]); let fr = [a], d = 0; while(fr.length){ if(fr.some(x => ppBkKey(x) === goal)) return d; const nx = []; fr.forEach(x => ppBkNext(x).forEach(y => { const k = ppBkKey(y.s); if(!seen.has(k)){ seen.add(k); nx.push(y.s); } })); fr = nx; d++; } return -1; }
function ppBkAll(){ const res = []; ppPerms(3).forEach(p => { for(let a = 0; a <= 3; a++) for(let b = 0; b <= 2 && a + b <= 3; b++){ const c = 3 - a - b; if(c > 1) continue; res.push([p.slice(0, a), p.slice(a, a + b), p.slice(a + b)]); } });
  const seen = new Set(); return res.filter(x => { const k = ppBkKey(x); if(seen.has(k)) return false; seen.add(k); return true; }); }
function ppBkTrials(){ const t = yzT(), want = PP_BK[isPre() ? "pre" : "post"][t], N = Math.min(YZ_N(), 6), S = ppBkAll(), out = [], sig = new Set();
  for(let g = 0; g < 600 && out.length < N; g++){ const a = randomItem(S), b = randomItem(S); if(ppBkDist(a, b) !== want) continue; const key = ppBkKey(a) + ">" + ppBkKey(b); if(sig.has(key)) continue; sig.add(key);
    out.push({ start: a, goal: b, opt: want, lim: want + 3 }); }
  return out; }
function ppBkRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), Hh = yzFit(isLs, H);
  const avail = Math.min((isLs ? W * 0.58 : W) - 20, 380 * tabletScale(), isLs ? (Hh - 60) * 1.6 : (Hh - 150) * 1.35), bw = Math.max(20, Math.floor(avail / 8.4)), bh = Math.round(bw * 2.2);
  const shelf = (r, i, sc, live) => { const w = Math.round(bw * sc), h = Math.round(bh * sc), g = Math.max(2, Math.round(3 * sc));
    const books = r.map((c, j) => { const up = live && st.sel === i && j === r.length - 1; return `<div style="width:${w}px;height:${h}px;border-radius:${Math.max(2, 4 * sc)}px;background:${PP_COL[c]};border:${sc < 1 ? 1.5 : 2.5}px solid rgba(0,0,0,.4);box-sizing:border-box;position:relative;flex:0 0 auto;${up ? "transform:translateY(-14px);box-shadow:0 6px 0 rgba(0,0,0,.25)" : ""}"><span style="position:absolute;left:20%;right:20%;top:15%;height:${Math.max(1, 3 * sc)}px;background:rgba(255,255,255,.7)"></span><span style="position:absolute;left:20%;right:20%;bottom:15%;height:${Math.max(1, 3 * sc)}px;background:rgba(255,255,255,.7)"></span></div>`; }).join("");
    const empt = Array.from({length: PP_BK_CAP[i] - r.length}, () => `<div style="width:${w}px;height:${h}px;border:${sc < 1 ? 1 : 2}px dashed rgba(141,110,99,.45);border-radius:3px;box-sizing:border-box;flex:0 0 auto"></div>`).join("");
    const inner = `<div style="display:flex;gap:${g}px;align-items:flex-end;padding:0 ${g + 1}px">${books}${empt}</div><div style="height:${Math.max(4, Math.round(8 * sc))}px;background:#8D6E63;border-radius:3px;margin-top:2px"></div>`;
    if(!live) return `<div style="padding:1px">${inner}</div>`;
    const mk = st.bad === i ? " bad" : st.sel === i ? " sel" : "";
    return `<button type="button" class="wm-pic${mk}" data-mt="${i}" style="display:block;width:auto;height:auto;padding:18px 6px 6px;background:#FFF8EC;${st.sel === i ? "box-shadow:0 0 0 4px #F5A524;" : ""}">${inner}</button>`; };
  const goal = `<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><div style="font-size:12px;font-weight:800;color:#B35C00">böyle diz</div><div style="display:flex;gap:6px;align-items:flex-end;padding:4px 6px;border:3px solid #F5A524;border-radius:10px;background:#fff">${tr.goal.map((r, i) => shelf(r, i, .45, false)).join("")}</div></div>`;
  const cur = `<div style="display:flex;gap:${isLs ? 8 : 6}px;align-items:flex-end;justify-content:center">${st.cur.map((r, i) => shelf(r, i, 1, true)).join("")}</div>`;
  const info = st.phase === "fb" ? (st.okk ? (st.mv > tr.opt ? `Oldu! <b>${st.mv}</b> hamlede; <b>${tr.opt}</b> hamle de yeterdi` : `<b>Harika!</b> En az hamlede (${st.mv})`) : "Doğru diziliş bu") : st.sel != null ? "Kitabı hangi rafa koyacaksın? O rafa dokun" : `Hamle: <b>${st.mv}</b> · en az <b>${tr.opt}</b> hamle`;
  return { info, body: dots + (isLs ? `<div style="display:flex;gap:16px;align-items:center;justify-content:center">${goal}${cur}</div>` : `<div style="display:flex;flex-direction:column;gap:12px;align-items:center">${goal}${cur}</div>`) }; }
function ppBkTap(i){ const st = mtState, tr = st.trials[st.ti]; if(st.phase !== "input") return; const r = st.cur[i];
  const bad = () => { mtErr(); st.bad = i; renderMtBoard(); const ti = st.ti; mtLater(() => { if(mtState === st && st.ti === ti && st.bad === i){ st.bad = null; renderMtBoard(); } }, 650); };
  if(st.sel == null){ if(!r.length) return bad(); st.sel = i; renderMtBoard(); return; }
  if(st.sel === i){ st.sel = null; renderMtBoard(); return; }
  if(r.length >= PP_BK_CAP[i]) return bad();
  r.push(st.cur[st.sel].pop()); st.sel = null; st.mv++;
  if(ppBkKey(st.cur) === ppBkKey(tr.goal)){ st.phase = "fb"; st.okk = true; if(st.mv > tr.opt) mtErr(); else gameSfx("correct"); renderMtBoard(); mtLater(NEW_MT.next, st.mv > tr.opt ? 1500 : 900); return; }
  if(st.mv >= tr.lim){ mtErr(); st.phase = "fb"; st.okk = false; st.cur = tr.goal.map(x => x.slice()); renderMtBoard(); mtLater(NEW_MT.next, 1800); return; }
  renderMtBoard(); }

/* --- Hepsine Bir Kez (Kutuları Ara'dan uyarlama: kutuları tek tek aramak yerine bütün çiçeklere birer kez uğrayan yolu planlamak). Arı bütün çiçeklere konmalı, hiçbirine iki kez konmamalı.
   Çeldiriciler: bir çiçeği atlayan yol · bir çiçeğe iki kez konan yol. Zor'da (okul sonrası) iki doğru yoldan kısa olanı seçilir --- */
/* KURAL (Hepsine Bir Kez: arı ve çiçekler, düzey farkı, 2026-12-31 b; kullanıcı — "postacı yerine farklı bir kavram kullanalım; çocuklar postacı kavramını neredeyse bilmiyor", "okul öncesine göre zor bir seviyede"): postacı ve evler yerine arı ve çiçekler (uygulamadaki arı ve çiçek resimleri). Okul öncesi Başlangıç 3 × 3 bahçe, iki çiçek, iki yol (doğru yol ve bir çiçeği atlayan yol); Orta 4 × 4 bahçe, üç çiçek, üç yol (çeldiriciler çiçek atlar); Zor 4 × 4 bahçe, üç çiçek, dört yol (bir çiçeğe iki kez konan yol da var). Okul sonrası Başlangıç 4 × 4 / üç çiçek / üç yol, Orta 5 × 5 / dört çiçek / üç yol, Zor 5 × 5 / dört çiçek / dört yol ve en kısa doğru yol. Soru cümlesi yalnız o düzeyde bulunan çeldiriciyi anlatır (okul öncesi Başlangıç ve Orta'da "iki kez" denmez) */
const PP_VS = { pre:{ n:[3, 4, 4], h:[2, 3, 3], k:[2, 3, 4], short:[false, false, false], iki:[false, false, true] }, post:{ n:[4, 5, 5], h:[3, 4, 4], k:[3, 3, 4], short:[false, false, true], iki:[true, true, true] } };
function ppVsSvg(n, s, hs, path, sz){ const u = 20; let r = `<rect x="0" y="0" width="${n * u}" height="${n * u}" rx="4" fill="#FFFFFF" stroke="#1F3A5C" stroke-width="2"/>`;   /* arı ve çiçek resimlerinin zemini beyaz — bahçe de beyaz, çizgiler yeşil */
  for(let i = 1; i < n; i++) r += `<path d="M${i * u} 0V${n * u}M0 ${i * u}H${n * u}" stroke="#BFDDA8" stroke-width="1"/>`;
  const cf = ppSrc("flower"), ar = ppSrc("bee"), pts = path ? path.map(i => `${(i % n) * u + u / 2},${Math.floor(i / n) * u + u / 2}`).join(" ") : "";
  if(path) r += `<polyline points="${pts}" fill="none" stroke="#2F6FDE" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" opacity=".92"/>`;   /* yol mavi (kırmızı çiçek ve sarı arıyla karışmaz), resimlerin altında; resimler hücreden küçük olduğu için yan yana iki çiçek arasındaki geçiş de görünür */
  hs.forEach(h => { const x = (h % n) * u, y = Math.floor(h / n) * u; r += cf ? `<image href="${cf}" x="${x + 3}" y="${y + 3}" width="14" height="14"/>` : `<circle cx="${x + 10}" cy="${y + 10}" r="6" fill="#E5484D" stroke="#1F3A5C" stroke-width="1.3"/><circle cx="${x + 10}" cy="${y + 10}" r="2.4" fill="#F5B700"/>`; });
  const x = (s % n) * u, y = Math.floor(s / n) * u; r += ar ? `<image href="${ar}" x="${x + 3}" y="${y + 3}" width="14" height="14"/>` : `<circle cx="${x + 10}" cy="${y + 10}" r="6" fill="#F5B700" stroke="#1F3A5C" stroke-width="1.5"/>`;
  if(path){ const son = path[path.length - 1]; r += `<circle cx="${(son % n) * u + u / 2}" cy="${Math.floor(son / n) * u + u / 2 + 6.5}" r="2.6" fill="#2F6FDE" stroke="#fff" stroke-width="1"/>`; }   /* yolun bittiği yer küçük noktayla gösterilir */
  return `<svg viewBox="-2 -2 ${n * u + 4} ${n * u + 4}" style="width:${sz};height:${sz};display:block;margin:auto">${r}</svg>`; }
function ppVsTrials(){ const t = yzT(), c = PP_VS[isPre() ? "pre" : "post"], n = c.n[t], H = c.h[t], K = c.k[t], sh = c.short[t], iki = c.iki[t], N = YZ_N(), out = [], sig = new Set(), I = Array.from({length: n * n}, (_, i) => i);
  const route = (s, order, hs) => { let p = [s]; for(const h of order){ const wall = new Set(hs.filter(x => x !== h)); const seg = ppBfs(n, wall, p[p.length - 1], h); if(!seg) return null; p = p.concat(seg.slice(1)); } return p; };
  const visits = (p, hs) => hs.map(h => p.filter(x => x === h).length);
  for(let g = 0; g < 900 && out.length < N; g++){ const [s, ...hs] = shuffleArray(I).slice(0, H + 1);
    const routes = ppPerms(H).map(o => o.map(i => hs[i])).map(o => ({ o, p: route(s, o, hs) })).filter(x => x.p).sort((a, b) => a.p.length - b.p.length); if(!routes.length) continue;
    const best = routes[0]; if(sh && !(routes.length > 1 && routes[routes.length - 1].p.length > best.p.length + 1)) continue;
    const atla = [], atlaYol = (k) => { const o = best.o.filter((_, i) => i !== k), p = route(s, o, o); if(p && p.length > 1 && !p.includes(best.o[k])) atla.push(p); };
    atlaYol(H - 1); if(H > 2) atlaYol(1); atlaYol(0);                                                                                                                 /* son / ortadaki / ilk çiçeği atlar */
    const cift = []; if(iki){ const a = best.o[0], b = best.o[1]; let p = route(s, [a, b], hs); if(p){ const back = ppBfs(n, new Set(hs.filter(x => x !== a)), b, a); if(back){ p = p.concat(back.slice(1)); const rest = best.o.slice(2); let ok = true; for(const h of rest){ const seg = ppBfs(n, new Set(hs.filter(x => x !== h)), p[p.length - 1], h); if(!seg){ ok = false; break; } p = p.concat(seg.slice(1)); } if(ok) cift.push(p); } } }   /* bir çiçeğe iki kez konar */
    let ans = best.p; const pool = (sh ? [routes[routes.length - 1].p] : []).concat(iki ? cift : [], shuffleArray(atla)).filter((p, i, A) => A.findIndex(q => q.join() === p.join()) === i && p.join() !== ans.join());
    const good = (p) => visits(p, hs).every(v => v === 1); if(pool.some(p => !sh && good(p))) continue;
    const dis = pool.slice(0, K - 1); if(dis.length < K - 1) continue; const key = s + ":" + hs.join(); if(sig.has(key)) continue; sig.add(key);
    const q = sh ? "Arı her çiçeğe <b>bir kez</b> konmalı. Doğru yollardan <b>en kısa</b> olanı hangisi?" : iki ? "Arı <b>bütün çiçeklere</b> konmalı ama hiçbirine <b>iki kez</b> konmamalı. Hangi yol doğru?" : "Arı <b>bütün çiçeklere</b> konmalı. Hangi yol doğru?";
    out.push(qzMake(ppVsSvg(n, s, hs, null, "min(46vw, 150px)"), [ans].concat(dis).map(p => ppVsSvg(n, s, hs, p, "92%")), 0, { raw:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: isPre(), ppAns: ans.join(), ppCicek: H, ppIki: dis.some(p => visits(p, hs).some(v => v > 1)) })); }
  return out; }

/* --- Çantayı Hazırla: gidilecek yere göre hazır olan çantayı seç. Çeldirici çantalarda bir eşya eksik ya da başka bir yere ait. Kolay (okul öncesi) iki eşya; Zor'da yanlış eşya aynı türden (ör. başka renk bot yerine güneş gözlüğü) --- */
const PP_BAG = [ { n:"Kampa gidiyoruz", need:["flashlight","thermos","rope"] }, { n:"Yağmurlu havada okula gidiyoruz", need:["umbrella_blue","boots_yellow","notebook"] },
  { n:"Karda oynamaya çıkıyoruz", need:["beanie_red","boots_red","jacket"] }, { n:"Plaja gidiyoruz", need:["ball_beach","cap_beige","glasses"] }, { n:"Resim kursuna gidiyoruz", need:["paper","paint","art_brush"] },
  /* KURAL (soru havuzu dar kalmaz, 2026-12-13 b): Çantayı Hazırla 5 → 11 durum; yeni durumlar uygulamadaki var olan resimlerle. Önce 6 – 10 soruluk oturumda aynı durum iki üç kez geliyordu. Durumların eşyaları birbirinin yerine geçmez (iki yiyecek durumu ya da iki spor durumu aynı havuzda olmaz) */
  { n:"Tamir yapacağız", need:["hammer","nail","screwdriver"] }, { n:"Futbol maçına gidiyoruz", need:["ball_soccer","sneakers","tshirt"] }, { n:"Bahçede çiçek dikeceğiz", need:["seed","shovel","wateringcan"] },
  { n:"Mektup göndereceğiz", need:["letter","envelope","pencil"] }, { n:"Kek malzemelerini alıyoruz", need:["flour","egg","milk"] }, { n:"Temizlik yapacağız", need:["broom","dustpan","bucket"] } ];
const PP_BG = { pre:{ m:[2, 3, 3], k:[2, 3, 3] }, post:{ m:[3, 3, 3], k:[3, 3, 4] } };
function ppBagTrials(){ const t = yzT(), c = PP_BG[isPre() ? "pre" : "post"], m = c.m[t], K = c.k[t], N = YZ_N(), out = [], sig = new Set(), ac = mkCycle(PP_BAG.map((_, i) => i));
  for(let g = 0; g < 300 && out.length < N; g++){ const A = PP_BAG[ac()], need = A.need.slice(0, m), others = PP_BAG.filter(x => x !== A).flatMap(x => x.need), key = A.n + g % 3; if(sig.has(key) && g < 100) continue; sig.add(key);
    if(need.some(x => !ppSrc(x))) continue; const dis = [], seen = new Set([need.slice().sort().join()]);
    for(let z = 0; z < 80 && dis.length < K - 1; z++){ const b = need.slice(), i = Math.floor(Math.random() * m), mode = t === 0 ? "swap" : randomItem(["swap","swap","drop"]);
      if(mode === "drop" && m > 2) b.splice(i, 1); else b[i] = randomItem(others); const k = b.slice().sort().join(); if(seen.has(k) || b.some(x => !ppSrc(x))) continue; seen.add(k); dis.push(shuffleArray(b)); }
    if(dis.length < K - 1) continue;
    /* KURAL (Çantayı Hazırla eşyaları büyük, 2026-12-31 e; kullanıcı bildirimi — "görseller küçük kalıyor"): çantadaki eşya resimleri sabit 36 px değildir; karta ve ekrana göre büyür (dikey telefonda 88 px e kadar, yatayda 50 px dolayında), dar kartta küçülür ama kareliği bozulmaz. Dikeyde çantalar alt alta, tam genişlikte dizilir (yan yana iki dar kart yerine); yatayda yan yana kalır; kısa ekranda (iPhone SE boyu) dört çanta alt alta sığmadığından iki sütun olur ve eşyalar çantanın içinde iki sıraya dizilir (zihin-stil.css, .pp-canta[data-k="4"]) — eşyalar eskisinden küçük olmaz. Eşya boyu seçenek sayısına ve ekran yüksekliğine göre hesaplanır — dört çanta da ekrana sığar */
    const esyaBoy = `clamp(40px, max(calc((var(--zaIH,100vh) - 360px) / ${K} - 44px), calc((100vw - var(--zaIH,100vh)) * .11)), 88px)`;
    const bag = (items) => `<div class="pp-canta" data-k="${K}" style="display:flex;flex-direction:column;align-items:center;width:100%;min-width:0"><div style="width:30%;max-width:96px;height:12px;border:4px solid #6D4C41;border-bottom:0;border-radius:12px 12px 0 0;box-sizing:border-box"></div><div class="pp-canta-ic" style="display:flex;gap:5px;justify-content:center;padding:6px 8px;border:4px solid #6D4C41;border-radius:14px;background:#FCE9C8;box-sizing:border-box;max-width:100%;min-width:0">${items.map(x => `<span data-esya="1" style="flex:0 1 ${esyaBoy};width:${esyaBoy};min-width:0;aspect-ratio:1 / 1;background:#fff;border-radius:10px;display:block;overflow:hidden">${ppImgTag(x, "100%")}</span>`).join("")}</div></div>`;
    const q = `${A.n}. <b>Hangi çanta hazır?</b>`;
    out.push(qzMake("", [shuffleArray(need.slice())].concat(dis).map(bag), 0, { text:true, tekSutunDik:true, prompt: q, say: A.n + ". Hangi çanta hazır?", replay:true, ppAns: A.n })); }
  return out; }

/* --- Günü Planla (okul öncesinde yok): saatlerle küçük plan soruları. Kolay: bir işin ne zaman biteceği. Orta: bir işe en geç ne zaman başlanmalı. Zor: iki iş art arda — ne kadar zaman kalır? Saatler tam ve buçuk --- */
const ppSaat = (h) => { const t = Math.floor(h), y = h - t >= 0.5; return `saat ${t}${y ? " buçuk" : ""}`; };
const ppSure = (d) => d === 0.5 ? "yarım saat" : d % 1 ? `${Math.floor(d)} buçuk saat` : `${d} saat`;
const PP_JOB = [ { n:"ödev", d:"ödeve", g:"ödevin" }, { n:"oda toplama", d:"oda toplamaya", g:"oda toplaman" }, { n:"kitap okuma", d:"kitap okumaya", g:"kitap okuman" }, { n:"resim yapma", d:"resim yapmaya", g:"resim yapman" }, { n:"piyano çalışma", d:"piyano çalışmaya", g:"piyano çalışman" } ];
const ppLoc = (h) => { const t = Math.floor(h); return h - t >= 0.5 ? `saat ${t} buçukta` : `saat ${t}'${({1:"de",2:"de",3:"te",4:"te",5:"te",6:"da",7:"de",8:"de",9:"da",10:"da",11:"de",12:"de"})[t]}`; };
function ppDayTrials(){ const t = yzT(), N = YZ_N(), out = [], sig = new Set(), K = [3, 4, 4][t], kalanC = mkCycle([1, 1.5, 2, 2.5]); let kalanIstek = kalanC();   /* 2026-12-14 d (her seçenek doğru olabilir kuralı): "ne kadar zamanın kalır?" sorusunda kalan süre 1, 1,5, 2 ve 2,5 saat eşit sıklıkta gelir (yarım saat de yanlış seçenek olabilsin diye en az 1 saat) — önce "yarım saat" %62 doğruydu */
  for(let g = 0; g < 300 && out.length < N; g++){ let q, ans, dis = [], key; const j = randomItem(PP_JOB);
    if(t === 0){ const s = 1 + Math.floor(Math.random() * 6) + (Math.random() < 0.3 ? 0.5 : 0), d = randomItem([0.5, 1, 1, 1.5, 2]); key = "a" + s + d + j.n;
      q = `${szCap(j.d)} <b>${ppLoc(s)}</b> başladın. ${szCap(j.g)} <b>${ppSure(d)}</b> sürüyor. <b>Saat kaçta</b> biter?`; ans = s + d; dis = [s + d + 0.5, s + d - 0.5, s + d + 1, s]; }
    else if(t === 1){ const e = 3 + Math.floor(Math.random() * 5), d = randomItem([0.5, 1, 1.5, 2]); key = "b" + e + d + j.n;
      q = `<b>${szCap(ppLoc(e))}</b> parka gideceksin. ${szCap(j.g)} <b>${ppSure(d)}</b> sürüyor. ${szCap(j.d)} <b>en geç</b> saat kaçta başlamalısın?`; ans = e - d; dis = [e, e - d + 0.5, e - d - 0.5, e + d]; }
    else { const s = 2 + Math.floor(Math.random() * 3), e = s + 2 + Math.floor(Math.random() * 3), j2 = randomItem(PP_JOB.filter(x => x !== j)), d1 = randomItem([0.5, 1, 1.5]), d2 = randomItem([0.5, 1]); if(d1 + d2 >= e - s) continue; if(e - s - d1 - d2 !== kalanIstek && g < 250) continue; key = "c" + s + e + d1 + d2 + j.n;
      q = `<b>${szCap(ppLoc(s))}</b> başlıyorsun; <b>${ppLoc(e)}</b> misafir gelecek. ${szCap(j.g)} ${ppSure(d1)}, ${j2.g} ${ppSure(d2)} sürüyor. İkisini bitirince <b>ne kadar zamanın kalır</b>?`; ans = e - s - d1 - d2; dis = [ans + 0.5, ans - 0.5, ans + 1, e - s]; }
    /* KURAL (sayı seçeneklerinde doğru cevap her sırada olabilir, 2026-12-14 d; tahminle geçme denetimi): yarım saat aralıklı seçeneklerde doğru saat bazen en küçük, bazen en büyük, bazen ortada olur — önce seçenekler hep "yarım saat önce, yarım saat sonra, bir saat sonra" idi; doğru cevap hep ikinci en küçüktü. Tuzak seçenek (başlama saati, parka gitme saati, toplam süre) yarı yarıya korunur */
    if(sig.has(key)) continue; sig.add(key); { const tuzak = dis[dis.length - 1], alt = Math.floor(Math.random() * K), w = []; for(let i = 1; w.length < alt && i < 4; i++){ if(ans - 0.5 * i > 0) w.push(ans - 0.5 * i); } for(let i = 1; w.length < K - 1; i++) w.push(ans + 0.5 * i); if(tuzak > 0 && tuzak !== ans && !w.includes(tuzak) && Math.random() < 0.5){ const yan = w.filter(v => (v > ans) === (tuzak > ans)); if(yan.length){ const uz = yan.reduce((a, v) => Math.abs(v - ans) > Math.abs(a - ans) ? v : a, yan[0]); w[w.indexOf(uz)] = tuzak; } }   /* tuzak aynı yandaki en uzak seçeneğin yerine geçer: doğru cevabın sırası değişmez */ dis = w; }
    if(dis.length < K - 1) continue;
    const fmt = t === 2 ? ppSure : ppSaat;
    out.push(qzMake("", [ans].concat(dis).map(fmt), 0, { text:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), replay:true, ppAns: ans })); if(t === 2) kalanIstek = kalanC(); }
  return out; }

/* --- Süre Kontrolü (Üç İş Bir Süre'den uyarlama: süreyi paylaştırmak yerine işlerin süreye sığıp sığmadığını önceden denetlemek). Süre ve işler kare şeritlerle gösterilir (okul öncesi de okuyabilir).
   Kolay: hangi iş süreye sığar? Orta: hangi iki iş birlikte sığar? Zor: iki çift sığar; süreyi tam dolduranı seç --- */
/* KURAL (Süre Kontrolü çeşitliliği, 2026-12-31 a; kullanıcı: "alttaki örnekler tekrarlı geliyor. Bu oyundaki tüm varyasyon tiplerini gözden geçir ve yenile"):
   önceden yalnız 7 iş vardı (her soruda aynı resimler dönüyordu) ve her düzeyde tek soru türü soruluyordu. Şimdi 22 iş var; işler görülme sırasıyla gelir (görülme sırası destesi kuralı: bir iş, ötekiler kullanılmadan yeniden gelmez; art arda iki soruda aynı iş resmi olmaz) ve altı soru türü var:
   A "Hangi iş zamanına sığar?" · B "Hangi iş zamanına sığmaz?" · C "Hangi iş zamanını tam doldurur?" · D "Hangi iki iş birlikte zamanına sığar?" · E "İki çift sığıyor. Zamanını tam dolduran çift hangisi?" · F "Hangi iki iş birlikte zamanına sığmaz?"
   Okul öncesi: Başlangıç A–B (iki seçenek) · Orta C–D · Zor D–F–E. Okul sonrası: Başlangıç A–B–C · Orta D–F · Zor E–F (dört seçenek). Soru türleri turda sırayla (desteden) gelir; her soruda doğru cevap tektir */
const PP_ACT = [ { k:"toothbrush", n:"diş fırçalamak" }, { k:"notebook", n:"ödev yapmak" }, { k:"ball", n:"top oynamak" }, { k:"broom", n:"süpürmek" }, { k:"paint", n:"resim yapmak" }, { k:"teddy", n:"oyuncakla oynamak" }, { k:"cup", n:"süt içmek" },
  { k:"comb", n:"saç taramak" }, { k:"puzzle", n:"yapboz yapmak" }, { k:"drum", n:"davul çalmak" }, { k:"kite", n:"uçurtma uçurmak" }, { k:"wateringcan", n:"çiçek sulamak" }, { k:"pencil", n:"yazı yazmak" }, { k:"tv", n:"çizgi film izlemek" },
  { k:"bread", n:"kahvaltı etmek" }, { k:"shoe", n:"ayakkabı giymek" }, { k:"scissors", n:"kesme yapmak" }, { k:"ball_basket", n:"basket oynamak" }, { k:"train", n:"trenle oynamak" }, { k:"bucket", n:"kumda oynamak" }, { k:"pillow", n:"uyumak" }, { k:"bag", n:"çanta hazırlamak" } ];
const PP_TIME = { pre:{ tur:[["A", "B"], ["C", "D"], ["D", "F", "E"]], K:[2, 3, 3], T:[[3, 5], [4, 6], [5, 7]] }, post:{ tur:[["A", "B", "C"], ["D", "F"], ["E", "F"]], K:[3, 3, 4], T:[[3, 5], [5, 7], [5, 8]] } };
const PP_TIME_Q = { A:"Hangi iş <b>zamanına sığar</b>?", B:"Hangi iş zamanına <b>sığmaz</b>?", C:"Hangi iş zamanını <b>tam doldurur</b>?", D:"Hangi <b>iki iş</b> birlikte zamanına sığar?", E:"İki çift sığıyor. Zamanını <b>tam dolduran</b> çift hangisi?", F:"Hangi <b>iki iş</b> birlikte zamanına <b>sığmaz</b>?" };
const ppBar = (n, col, cell) => `<span style="display:inline-flex;gap:2px">${Array.from({length: n}, () => `<span style="width:${cell}px;height:${cell}px;border-radius:3px;background:${col};display:inline-block;border:1px solid rgba(0,0,0,.25)"></span>`).join("")}</span>`;
/* KURAL (Süre Kontrolü tur uzunluğu, 2026-12-03; Planlama ve Problem Çözme denetimi): uygun soru bulmak için 6000 deneme yapılır — Zor'daki "iki çift sığıyor, biri tam dolduruyor" koşulu seyrek tuttuğu için 500 denemede tur 4 soruda kalıyor, Orta'dan (8) kısa oluyordu */
function ppTimeTrials(){ const t = yzT(), N = YZ_N(), c = PP_TIME[isPre() ? "pre" : "post"], K = c.K[t], [Tlo, Thi] = c.T[t], out = [], sig = new Set(), turC = mkCycle(c.tur[t]), pool = PP_ACT.filter(a => ppSrc(a.k));
  if(pool.length < 8) return out; const sira = ppGorSira("act", pool); let sn = 0;   /* Süre Kontrolü çeşitliliği + görülme sırası destesi kuralları: işler en uzun süredir gösterilmeyenlerden, sırayla alınır — art arda iki soruda aynı iş resmi olmaz */
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), sum = (p) => p[0].d + p[1].d;
  let tur = turC(), isler = null;
  for(let g = 0; g < 8000 && out.length < N; g++){ const tek = "ABC".includes(tur), kac = tek ? K : 4, T = rnd(Tlo, Thi);
    if(!isler || isler.length !== kac){ isler = []; for(let z = 0; z < kac; z++) isler.push(sira[(sn++) % sira.length]); }
    const acts = isler.map(a => Object.assign({}, a, { d: tek ? rnd(1, T + 2) : rnd(1, T - 1) }));
    let opts, ans;
    if(tek){ const uy = tur === "A" ? acts.filter(a => a.d <= T) : tur === "B" ? acts.filter(a => a.d > T) : acts.filter(a => a.d === T); if(uy.length !== 1) continue; ans = uy[0];
      if(tur === "C" && K > 2 && !(acts.some(a => a.d < T) && acts.some(a => a.d > T))) continue;   /* tam dolduran: bir kısa bir uzun iş de vardır (yalnız "en uzunu seç" olmasın) */
      if(new Set(acts.map(a => a.d)).size < acts.length) continue; opts = [ans].concat(acts.filter(a => a !== ans)).map(a => [a]); }
    else { const pairs = []; for(let i = 0; i < 4; i++) for(let j = i + 1; j < 4; j++) pairs.push([acts[i], acts[j]]); const sec = shuffleArray(pairs).slice(0, K), fit = sec.filter(p => sum(p) <= T);
      if(tur === "D"){ if(fit.length !== 1) continue; ans = fit[0]; }
      else if(tur === "F"){ if(fit.length !== K - 1) continue; ans = sec.find(p => sum(p) > T); if(sum(ans) > T + 3) continue; }
      else { if(fit.length !== 2 || fit.filter(p => sum(p) === T).length !== 1) continue; ans = fit.find(p => sum(p) === T); }
      opts = [ans].concat(sec.filter(p => p !== ans)); }
    const key = tur + T + acts.map(a => a.k + a.d).sort().join(); if(sig.has(key)) continue; sig.add(key);   /* Süre Kontrolü tur uzunluğu kuralı: işlerin sırası soruyu yeni yapmaz (turda aynı soru yok) */
    const stim = `<div data-sure="${tur}:${T}" style="display:flex;align-items:center;justify-content:center;gap:8px;padding:6px 12px;border-radius:14px;background:#EAF4FF;border:3px solid #6FA8DC;max-width:340px;margin:0 auto"><span style="font-size:24px">⏳</span><div style="display:flex;flex-direction:column;gap:2px"><b style="font-size:13px;color:#1F3A5C">Zamanın</b>${ppBar(T, "#2F6FDE", 16)}</div></div>`;
    const card = (as) => `<div style="display:flex;flex-direction:column;gap:3px;align-items:flex-start">${as.map(a => `<div data-is="${a.k}" data-d="${a.d}" style="display:flex;align-items:center;gap:4px"><span style="width:30px;height:30px;display:inline-block;flex:0 0 auto">${ppImgTag(a.k, "30px")}</span>${ppBar(a.d, "#F5A524", 11)}</div>`).join("")}</div>`;
    const q = PP_TIME_Q[tur];
    out.push(qzMake(stim, opts.map(card), 0, { raw:true, text:true, prompt: q, say: q.replace(/<[^>]+>/g, "") + " Her kare bir parça zaman.", replay:true, ppAns: key, ppTur: tur, komsu: acts.map(a => a.k), gorul: ((ks) => () => ppGorIsle("act", ks))(acts.map(a => a.k)) })); tur = turC(); isler = null; }
  return out; }

/* --- Strateji Seç (okul öncesinde yok): bir durumda en iyi yol hangisi? Düzenli arama, işi parçalara bölme, liste yapma, denetleme, yanlıştan ders alma gibi stratejiler --- */
const PP_STRAT = [
  ["Odada topunu kaybettin. Nasıl ararsın?", "Odayı köşe köşe, sırayla ararım.", "Rastgele oradan oraya bakar, sonra vazgeçerim.", "Hemen gidip yeni bir oyuncak isterim."],
  ["Çok uzun bir ödevin var.", "Parçalara ayırıp sırayla yaparım.", "Hepsini son dakikaya bırakırım.", "Bir oradan bir buradan atlayarak yaparım."],
  ["Bir yapboz kuracaksın.", "Önce kenar parçalarını bulurum.", "Parçaları rastgele zorlarım.", "Kutudaki resme hiç bakmadan birleştiririm."],
  ["Markete gideceksin, alacağın çok şey var.", "Bir liste yazarım.", "Aklımda tutarım, unutursam da olur.", "Gördüğüm her şeyi alırım."],
  ["Matematik sorusunun cevabını buldun.", "Bir kez daha kontrol ederim.", "Hemen sonraki soruya geçerim.", "Cevabı silip baştan yazarım."],
  ["Odan çok dağınık, toplayacaksın.", "Önce kitapları, sonra oyuncakları toplarım.", "Bir şeyi alıp başka yere bırakırım.", "Her şeyi dolaba tıkarım."],
  ["Oyunda hep aynı yerde kaybediyorsun.", "Neyi yanlış yaptığımı düşünüp başka yol denerim.", "Aynı şeyi aynen tekrar ederim.", "Oyunu hemen bırakırım."],
  ["Yeni bir oyunun kurallarını bilmiyorsun.", "Önce kuralları okur ya da sorarım.", "Kuralları hiç bilmeden hemen oynamaya başlarım.", "Başkası oynarken nasıl oynadığına hiç bakmam."],
  ["Yarın için okul çantanı hazırlayacaksın.", "Ders programına bakarak koyarım.", "Çantama elime ne geçerse onu koyarım.", "Sabah okula giderken aceleyle koyarım."],
  ["Bloklardan yüksek bir kule yapacaksın.", "Büyük blokları alta koyarım.", "Küçük blokları alta koyarım.", "Blokları rastgele üst üste koyarım."],
  ["Bir kelimenin nasıl yazıldığından emin değilsin.", "Sözlüğe bakar ya da sorarım.", "Aklıma geldiği gibi yazarım.", "O kelimeyi hiç yazmam."],
  ["Sınava bir hafta var.", "Her gün biraz çalışırım.", "Son akşam hepsini çalışırım.", "Hiç çalışmam, nasılsa hatırlarım."],
  ["Kalabalık bir parkta ailenle gezeceksin.","Kaybolursam nerede buluşacağımızı önceden konuşurum.","Nasılsa kaybolmam diye hiç konuşmam.","Tek başıma uzaklaşırım."],
  ["Kütüphaneden aldığın kitabı geri vereceğin günü unutmak istemiyorsun.","Takvime not alırım.","Aklıma gelirse veririm.","Kitabı çantamın dibine koyarım."],
  ["Uzun bir şiir ezberleyeceksin.","Her gün birkaç dize ezberlerim.","Hepsini bir kez okuyup bırakırım.","Yalnız son dizeyi ezberlerim."],
  ["Suluboyayla resim yapacaksın, renklerin karışmasını istemiyorsun.","Her renkten sonra fırçamı yıkarım.","Bütün renkleri aynı anda sürerim.","Fırçayı hiç yıkamadan boyarım."],
  ["Yarın sabah erken kalkman gerekiyor.","Akşamdan saati kurar, erken yatarım.","Geç saate kadar oyun oynarım.","Kendiliğinden uyanırım diye beklerim."],
  ["Bir hikâye yazacaksın.","Önce başını, ortasını ve sonunu düşünürüm.","Aklıma ne gelirse yazarım.","Yalnız başlığını yazıp bırakırım."],
  ["Harçlığınla bir oyuncak almak istiyorsun ama paran yetmiyor.","Her hafta biraz biriktiririm.","Bütün paramı şekere harcarım.","Oyuncağı almaktan hemen vazgeçerim."],
  ["Tatile gideceksin, bavulunu hazırlayacaksın.","Gerekenleri yazıp tek tek işaretlerim.","Elime geçeni bavula atarım.","Bavulu yola çıkarken hazırlarım."],
  ["Okuduğun yazıda anlamadığın bir yer var.","O bölümü yavaşça yeniden okurum.","Anlamasam da hiç durmadan devam ederim.","Kitabı kapatıp başka bir şey yaparım."],
  ["Sınıfta grup çalışması yapacaksınız.","İşleri aramızda paylaşırız.","Her işi tek başıma yaparım.","Kimin ne yapacağını hiç konuşmayız."],
  ["Bisikletinle uzun bir yola çıkacaksın.","Önce lastiklere ve frenlere bakarım.","Hiç bakmadan yola çıkarım.","Yolda bozulursa ne yapacağımı o zaman düşünürüm."],
  ["Hem ödevin var hem de odanı toplayacaksın.","Önce birini bitirir, sonra ötekine geçerim.","İkisini de yarım bırakırım.","Bir ondan bir bundan yaparım, hiçbiri bitmez."] ];
function ppStratTrials(){ const t = yzT(), K = [2, 3, 3][t], N = Math.min(YZ_N(), PP_STRAT.length), out = [];
  shuffleArray(PP_STRAT.slice()).slice(0, N).forEach(([s, ok, b1, b2]) => { const q = `${s} <b>En iyi yol hangisi?</b>`;
    out.push(qzMake("", [ok, b1, b2].slice(0, K), 0, { text:true, prompt: q, say: s + " En iyi yol hangisi?", replay:true, ppAns: ok })); });
  return out; }

/* --- Yarım İşi Bitir: plan kartında boncukların sırası yazılı; işin bir kısmı yapılmış. Nerede kaldığını bul: sıradaki boncuk hangisi?
   Plan rastgele sıralıdır (örüntü değildir); Zor'da yapılan kısım ipte kıvrılarak durur, planla tek tek karşılaştırmak gerekir --- */
/* KURAL (Yarım İşi Bitir düzey farkı, 2026-12-31 b; kullanıcı — "okul öncesine göre zor bir seviyede"): okul öncesinde plan 3 – 4 – 5 boncuk (önce 4 – 5 – 6), seçenek 2 – 3 – 4. Okul öncesi Başlangıç'ta yapılan boncuklar planın TAM ALTINDA, aynı boyda ve aynı hizada durur; sıradaki yer kesik çizgili "?" ile gösterilir — çocuk üstteki boncuğa bakarak cevabı bulur. Orta ve Zor'da yapılan kısım planla hizalı değildir (tek tek karşılaştırmak gerekir). Okul sonrası 6 – 7 – 8 boncuk, Zor'da ip kıvrımlı */
const PP_HF = { pre:{ L:[3, 4, 5], k:[2, 3, 4] }, post:{ L:[6, 7, 8], k:[3, 4, 4] } };
const ppBead = (c, sz) => `<svg viewBox="0 0 20 20" style="width:${sz};height:${sz};display:block;margin:auto"><circle cx="10" cy="10" r="8.5" fill="${PP_COL[c]}" stroke="rgba(0,0,0,.4)" stroke-width="1.5"/><circle cx="10" cy="10" r="2.2" fill="#fff" opacity=".85"/></svg>`;
function ppHalfTrials(){ const t = yzT(), pre = isPre(), c = PP_HF[pre ? "pre" : "post"], L = c.L[t], K = c.k[t], N = YZ_N(), out = [], sig = new Set(), hiza = pre && t === 0;
  for(let g = 0; g < 600 && out.length < N; g++){ const plan = Array.from({length: L}, () => Math.floor(Math.random() * 4)); if(plan.every((x, i) => i < 2 || x === plan[i - 2]) || plan.some((x, i) => i > 1 && x === plan[i - 1] && x === plan[i - 2])) continue;
    const done = t === 0 ? 1 + Math.floor(Math.random() * (L - 1)) : 2 + Math.floor(Math.random() * (L - 2)); if(done >= L) continue; const ans = plan[done]; if(t >= 1 && plan[done - 1] === ans) continue;
    const key = plan.join() + done; if(sig.has(key)) continue; sig.add(key);
    const dis = shuffleArray([0, 1, 2, 3].filter(x => x !== ans)); if(t >= 1){ const prev = plan[done - 1]; if(prev !== ans){ dis.splice(dis.indexOf(prev), 1); dis.unshift(prev); } }   /* son takılan boncuk en güçlü çeldiricidir */
    const hz = 36, hRow = (cells, kutu) => `<div style="display:grid;grid-template-columns:repeat(${L}, ${hz}px);gap:6px;padding:5px 8px;border:3px solid ${kutu ? "#F5A524" : "transparent"};border-radius:12px;background:${kutu ? "#fff" : "transparent"}">${cells.join("")}</div>`;
    const planRow = `<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><b style="font-size:12px;color:#B35C00">plan</b>${hiza ? hRow(plan.map(x => ppBead(x, hz + "px")), true) : `<div style="display:flex;gap:4px;padding:5px 8px;border:3px solid #F5A524;border-radius:12px;background:#fff">${plan.map(x => ppBead(x, "22px")).join("")}</div>`}</div>`;
    const bz = 26, work = hiza ? hRow(plan.map((x, i) => i < done ? ppBead(x, hz + "px") : i === done ? `<span data-hf-soru="1" style="width:${hz}px;height:${hz}px;border:2px dashed #B35C00;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;color:#B35C00;box-sizing:border-box">?</span>` : `<span style="width:${hz}px;height:${hz}px"></span>`), false)
      : t === 2 && !pre ? `<svg viewBox="0 0 ${done * 26 + 40} 64" style="width:min(80vw, ${done * 26 + 40}px);height:auto;display:block;margin:auto"><path d="M6 32 ${Array.from({length: done + 1}, (_, i) => `L${18 + i * 26} ${32 + (i % 2 ? -12 : 12)}`).join(" ")}" stroke="#8D6E63" stroke-width="2" fill="none"/>${plan.slice(0, done).map((x, i) => `<g transform="translate(${8 + i * 26} ${22 + (i % 2 ? -12 : 12)})"><circle cx="10" cy="10" r="10" fill="${PP_COL[x]}" stroke="rgba(0,0,0,.4)" stroke-width="1.5"/><circle cx="10" cy="10" r="2.6" fill="#fff" opacity=".85"/></g>`).join("")}<text x="${18 + done * 26}" y="${38 + (done % 2 ? -12 : 12)}" text-anchor="middle" font-size="18" font-weight="900" fill="#B35C00">?</text></svg>`
      : `<div style="display:flex;align-items:center;gap:3px;justify-content:center"><span style="width:16px;height:3px;background:#8D6E63"></span>${plan.slice(0, done).map(x => ppBead(x, bz + "px")).join(`<span style="width:4px;height:3px;background:#8D6E63"></span>`)}<span style="width:6px;height:3px;background:#8D6E63"></span><span style="width:${bz}px;height:${bz}px;border:2px dashed #B35C00;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;color:#B35C00;box-sizing:border-box">?</span></div>`;
    const stim = `<div style="display:flex;flex-direction:column;gap:${hiza ? 4 : 10}px;align-items:center">${planRow}<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><b style="font-size:12px;color:#1F3A5C">yaptığın</b>${work}</div></div>`;
    const q = "Plana bak. <b>Sıradaki boncuk</b> hangisi?";
    out.push(qzMake(stim, [ans].concat(dis.slice(0, K - 1)).map(x => ppBead(x, "62%")), 0, { raw:true, prompt: q, say: "Plana bak. Nerede kaldın? Sıradaki boncuk hangisi?", replay: pre, ppAns: key, ppBoy: L, ppHiza: hiza })); }
  return out; }

/* --- Sürahi Bulmacası (okul öncesinde yok; kullanıcı kararı 2026-11-30: eski Su Kapları silinmişti, planla yeniden ve yeni biçimde yapıldı). İki sürahi (ör. 3 ve 5 litre); musluktan doldur, lavaboya boşalt, birinden ötekine dök.
   Sürahilerden birinde tam hedef kadar su kalınca biter. Kolay 2–3, Orta 4–5, Zor 6–8 en az hamle. Dolu sürahiyi doldurmak, boş sürahiyi boşaltmak ya da boş sürahiden dökmek hata sayar;
   en az hamleden fazlasıyla bitirmek de bir hata sayar; en az + 4 hamlede bitmezse soru geçer --- */
const PP_JUG_CAPS = [[3, 5], [2, 5], [3, 7], [4, 9], [2, 7], [3, 8], [5, 8], [4, 7], [5, 7]], PP_JUG = [[2, 3], [4, 5], [6, 8]];
function ppJugMoves(s, caps){ const out = []; s.forEach((v, i) => { if(v < caps[i]) out.push({ a:["f", i], s: s.map((x, k) => k === i ? caps[i] : x) }); if(v > 0) out.push({ a:["e", i], s: s.map((x, k) => k === i ? 0 : x) });
  s.forEach((w, j) => { if(i === j || v === 0 || w === caps[j]) return; const m = Math.min(v, caps[j] - w); out.push({ a:["p", i, j], s: s.map((x, k) => k === i ? x - m : k === j ? x + m : x) }); }); }); return out; }
function ppJugSolve(s, caps, T){ if(s.includes(T)) return null; const first = new Map([[s.join(), null]]), Q = [s];   /* en kısa çözümün ilk hamlesi (ipucu ve test için) */
  while(Q.length){ const x = Q.shift(), fx = first.get(x.join()); for(const y of ppJugMoves(x, caps)){ const k = y.s.join(); if(first.has(k)) continue; const f = fx || y.a; if(y.s.includes(T)) return f; first.set(k, f); Q.push(y.s); } } return null; }
function ppJugDist(caps, T){ const seen = new Set(["0,0"]); let fr = [[0, 0]], d = 0; while(fr.length){ if(fr.some(x => x.includes(T))) return d; const nx = []; fr.forEach(x => ppJugMoves(x, caps).forEach(y => { const k = y.s.join(); if(!seen.has(k)){ seen.add(k); nx.push(y.s); } })); fr = nx; d++; } return -1; }
function ppJugTrials(){ const t = yzT(), [lo, hi] = PP_JUG[t], N = Math.min(YZ_N(), 5), cand = [];
  PP_JUG_CAPS.forEach(caps => { for(let T = 1; T < caps[1]; T++){ if(caps.includes(T)) continue; const d = ppJugDist(caps, T); if(d >= lo && d <= hi) cand.push({ caps, T, opt: d }); } });
  return shuffleArray(cand).slice(0, N).map(c => Object.assign({ lim: c.opt + 4 }, c)); }
function ppJugSvg(cap, v, maxCap, h, sel){ const W = 92, H = h, top = 8, bot = H - 6, inner = bot - top, lvl = bot - inner * v / maxCap, capY = bot - inner * cap / maxCap, ln = sel ? "#F5A524" : "#1F3A5C", lw = sel ? 4 : 2.5;
  let ticks = ""; for(let i = 1; i < cap; i++){ const y = bot - inner * i / maxCap; ticks += `<path d="M14 ${y}H24" stroke="#5B7A99" stroke-width="1.6"/>`; }
  return `<svg viewBox="0 0 ${W} ${H}" style="width:${W}px;height:${H}px;display:block;margin:auto"><path d="M10 ${capY - 4}V${bot - 5}Q10 ${bot} 16 ${bot}H64Q70 ${bot} 70 ${bot - 5}V${capY - 4}" fill="#F2F8FC" stroke="${ln}" stroke-width="${lw}"/>${v > 0 ? `<path d="M12 ${lvl}H68V${bot - 5}Q68 ${bot - 2} 64 ${bot - 2}H16Q12 ${bot - 2} 12 ${bot - 5}Z" fill="#4FA3E0" opacity=".85"/>` : ""}${ticks}<path d="M70 ${capY + 8}Q88 ${capY + 14} 70 ${capY + 34}" fill="none" stroke="${ln}" stroke-width="${lw + 1}"/></svg>`; }
function ppJugRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), Hh = yzFit(isLs, H), maxCap = Math.max(...tr.caps), h = Math.round(Math.max(110, Math.min(isLs ? Hh - 120 : Hh - 260, 200 * tabletScale())));
  const jug = (i) => { const v = st.cur[i], c = tr.caps[i], done = st.phase === "fb" && st.okk && v === tr.T;
    return `<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><button type="button" class="wm-pic${st.bad === i ? " bad" : done ? " ok" : ""}" data-mt="${i}" style="width:auto;height:auto;padding:6px 10px;background:#fff;${st.sel === i ? "box-shadow:0 0 0 4px #F5A524;" : ""}"><div style="display:flex;flex-direction:column;align-items:center;gap:2px">${ppJugSvg(c, v, maxCap, h, st.sel === i)}<div style="font-weight:900;font-size:16px;color:#1F3A5C">${v} / ${c} L</div></div></button>
      <div style="display:flex;gap:4px"><button type="button" class="wm-btn diff" data-mtbtn="ppj-f-${i}" style="min-width:0;padding:6px 8px;font-size:13px">🚰 Doldur</button><button type="button" class="wm-btn diff" data-mtbtn="ppj-e-${i}" style="min-width:0;padding:6px 8px;font-size:13px">Boşalt</button></div></div>`; };
  const goal = `<div style="display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:14px;background:#FFF4D6;border:3px solid #F5A524;font-weight:900;color:#1F3A5C">🎯 Hedef <span style="font-size:22px;color:#1E6FB8;white-space:nowrap">${tr.T} litre</span></div>`;
  const info = st.phase === "fb" ? (st.okk ? (st.mv > tr.opt ? `Oldu! <b>${st.mv}</b> hamlede; <b>${tr.opt}</b> hamle de yeterdi` : `<b>Harika!</b> En az hamlede (${st.mv})`) : "Bu soru geçti") : st.sel != null ? "Suyu hangi sürahiye dökeceksin? Ona dokun" : `Hamle: <b>${st.mv}</b> · en az <b>${tr.opt}</b> · dökmek için önce sürahiye dokun`;
  return { info, body: dots + `<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div>${goal}</div><div style="display:flex;gap:${isLs ? 24 : 14}px;justify-content:center;align-items:flex-end">${tr.caps.map((_, i) => jug(i)).join("")}</div></div>` }; }
function ppJugAfter(st, tr){ st.mv++; if(st.cur.includes(tr.T)){ st.phase = "fb"; st.okk = true; st.sel = null; if(st.mv > tr.opt) mtErr(); else gameSfx("correct"); renderMtBoard(); mtLater(NEW_MT.next, st.mv > tr.opt ? 1500 : 1000); return; }
  if(st.mv >= tr.lim){ mtErr(); st.phase = "fb"; st.okk = false; renderMtBoard(); mtLater(NEW_MT.next, 1600); return; } renderMtBoard(); }
function ppJugBad(st, i){ mtErr(); st.bad = i; st.sel = null; renderMtBoard(); const ti = st.ti; mtLater(() => { if(mtState === st && st.ti === ti && st.bad === i){ st.bad = null; renderMtBoard(); } }, 650); }
function ppJugTap(i){ const st = mtState, tr = st.trials[st.ti]; if(st.phase !== "input") return;
  if(st.sel == null){ if(st.cur[i] === 0) return ppJugBad(st, i); st.sel = i; renderMtBoard(); return; }
  if(st.sel === i){ st.sel = null; renderMtBoard(); return; }
  const a = st.sel, b = i; if(st.cur[b] >= tr.caps[b]) return ppJugBad(st, b); const m = Math.min(st.cur[a], tr.caps[b] - st.cur[b]); st.cur[a] -= m; st.cur[b] += m; st.sel = null; ppJugAfter(st, tr); }
const ppJugBtn = (kind, i) => () => { const st = mtState; if(!st || st.kind !== "ppjug" || st.phase !== "input") return; const tr = st.trials[st.ti]; st.sel = null;
  if(kind === "f"){ if(st.cur[i] >= tr.caps[i]) return ppJugBad(st, i); st.cur[i] = tr.caps[i]; } else { if(st.cur[i] === 0) return ppJugBad(st, i); st.cur[i] = 0; } ppJugAfter(st, tr); };

/* ===================== KAYIT ===================== */
/* ===================== RESİM BEKLEMEYEN 5 SAYFA (2026-12-01 e; var olan resimlerle ve yazıyla) ===================== */
/* KURAL (Planlama, beş yeni sayfa, 2026-12-01 e): Elinde Ne Var? (okul öncesinde soruna uyan eşya resmi; okul sonrasında eşyanın başka bir kullanımı), İki Çözüm (dört kartın ikisi soruna çözümdür; ikisini bul, her yanlış kart hata),
   Hedef Koy (gerçekçi hedefi seç / hedefe kaç kaldı), Ne Kadar Emindin? (OÖ yok; önce soruyu cevapla, sonra ne kadar emin olduğunu seç — eminken yanılmak ayrıca gösterilir), Adımları İşaretle (bir işin adımları; anlatılanda atlanan adımı bul).
   Yazılı seçenekler numaralı ve sesle okunur (Sosyal Biliş'teki gibi) */
/* KURAL (Elinde Ne Var? geniş havuz, 2026-12-31 a; kullanıcı: "resim ve yönergeler tekrar edebiliyor. Daha fazla görsel ve sözel olasılık oluştur. Ayrıca … maç yaparsın diyor ama görsellerde plaj topu var, futbol topu yok"):
   okul öncesi havuzu 13 eşyadan 52 eşyaya çıktı (uygulamadaki aynı tarzda eşya resimleri — yeni resim gerekmedi) ve her eşyanın İKİ ayrı sorun cümlesi var (104 cümle). "Maç yapacaksın" sorusunun cevabı futbol topudur; plaj topunun ve basket topunun kendi cümleleri var.
   Eşyalar görülme sırasıyla gelir (görülme sırası destesi kuralı): bir eşya, öteki eşyalar sorulmadan yeniden sorulmaz; eşyanın iki cümlesi sırayla kullanılır. Aynı işe yarayabilecek eşyalar (lamba – el feneri, şemsiye – çizme, kova – sulama kabı – kürek, bardak – termos – pipet, toplar, bere – mont – şapka …) aynı soruda seçenek olmaz (g: karışma öbeği) — her soruya tek eşya uyar.
   k: resim anahtarı (ppSrc; "havuç" eşya adıyla), s: iki sorun cümlesi */
const PP_USE_PRE = [
  { k:"broom", g:"süpür", s:["Yerdeki tozu toplaman gerek.", "Yere dökülen kırıntıları süpüreceksin."] }, { k:"dustpan", g:"süpür", s:["Süpürdüğün tozu yerden alıp çöpe atacaksın.", "Topladığın çöpü içine doldurup çöp kutusuna götüreceksin."] },
  { k:"scissors", s:["Kâğıdı ikiye ayırman gerek.", "Bir resmi kâğıttan kesip çıkaracaksın."] }, { k:"bucket", g:"su", s:["Kumdan kale yapmak için kum taşıyacaksın.", "Musluktan su doldurup taşıman gerek."] },
  { k:"shovel", g:"su", s:["Kumu kazıp çukur açmak istiyorsun.", "Saksıya toprak dolduracaksın."] }, { k:"wateringcan", g:"su", s:["Saksıdaki çiçek susamış.", "Bahçedeki çiçeklere su vereceksin."] },
  { k:"comb", s:["Saçın karmakarışık oldu.", "Okula gitmeden önce saçını düzeltmek istiyorsun."] }, { k:"lamp", g:"ışık", s:["Oda karanlık, kitap okuyacaksın.", "Akşam oldu, masanı aydınlatman gerek."] },
  { k:"flashlight", g:"ışık", s:["Elektrik kesildi, karanlıkta yolunu bulman gerek.", "Gece kampta çadırın içini aydınlatacaksın."] }, { k:"clock", s:["Okula geç kalmamak için zamanı bilmen gerek.", "Sabah erken uyanmak istiyorsun, seni uyandıracak bir şey lazım."] },
  { k:"pillow", g:"yumuşak", s:["Uykun geldi, başını koyacak bir şey arıyorsun.", "Yatağında başının altına yumuşak bir şey koymak istiyorsun."] }, { k:"cup", g:"içecek", s:["Sıcak ıhlamur içeceksin.", "Süt içmek için bir şeye ihtiyacın var."] },
  { k:"thermos", g:"içecek", s:["Pikniğe giderken çayın sıcak kalsın istiyorsun.", "Yolda içeceğin su soğuk kalsın istiyorsun."] }, { k:"straw", g:"içecek", s:["Meyve suyunu şişeden çekerek içmek istiyorsun.", "Kutudaki sütü dökmeden içmek istiyorsun."] },
  { k:"kite", s:["Rüzgârlı havada ipinden tutup bir şey uçurmak istiyorsun.", "Parkta gökyüzüne bir şey uçurmak istiyorsun."] }, { k:"ball_soccer", g:"top", s:["Arkadaşlarınla maç yapacaksın.", "Kaleye gol atmak istiyorsun."] },
  { k:"ball_basket", g:"top", s:["Potaya basket atmak istiyorsun.", "Arkadaşınla basketbol oynayacaksın."] }, { k:"ball_beach", g:"top", s:["Denizde arkadaşınla atıp tutmak için hafif bir şey arıyorsun.", "Kumsalda elinle vurarak oynayacağın bir şey lazım."] },
  { k:"drum", s:["Ritim tutup müzik yapmak istiyorsun.", "Çubuklarla vurup ses çıkarmak istiyorsun."] }, { k:"puzzle", s:["Parçaları birleştirip bir resim tamamlamak istiyorsun.", "Parçaları yerine oturtarak oynayacağın bir oyun arıyorsun."] },
  { k:"havuç", g:"yiyecek", s:["Tavşanını beslemek istiyorsun.", "Salataya turuncu bir sebze doğrayacaksın."] }, { k:"key", s:["Kapı kilitli, içeri girmen gerek.", "Evden çıkarken kapıyı kilitleyeceksin."] },
  { k:"toothbrush", s:["Yatmadan önce dişlerini temizleyeceksin.", "Yemekten sonra dişlerin kirlendi."] }, { k:"umbrella", g:"yağmur", s:["Yağmur yağıyor, ıslanmadan yürümek istiyorsun.", "Dışarı çıkacaksın, yağmur başladı."] },
  { k:"boots_yellow", g:"yağmur", g2:"ayak", s:["Su birikintilerine basınca ayakların ıslanmasın istiyorsun.", "Çamurlu yolda yürüyeceksin, ayakların kuru kalmalı."] }, { k:"hammer", s:["Duvara çivi çakacaksın.", "Tahtaya çivi çakman gerek."] },
  { k:"screwdriver", s:["Gevşeyen vidayı sıkacaksın.", "Oyuncağın pil kapağındaki vidayı açacaksın."] }, { k:"pencil", g:"çizim", s:["Defterine adını yazacaksın.", "Kâğıda bir şeyler yazman gerek."] },
  { k:"sharpener", s:["Kalemin ucu kırıldı.", "Kalemin ucu köreldi, sivriltmen gerek."] }, { k:"phone", s:["Uzaktaki anneanneni arayıp konuşmak istiyorsun.", "Babana haber vermek için onu araman gerek."] },
  { k:"glasses", s:["Küçük yazıları net görmek için gözüne takacağın bir şey lazım.", "Deden gazeteyi okurken yazıları bulanık görüyor."] }, { k:"fan", s:["Oda çok sıcak, serinlemek istiyorsun.", "Yazın evde esinti olsun istiyorsun."] },
  { k:"rope", s:["Sandalı iskeleye bağlaman gerek.", "Arkadaşlarınla ip çekme oyunu oynayacaksınız."] }, { k:"magnet", s:["Yere dökülen toplu iğneleri kolayca toplamak istiyorsun.", "Demir çivileri dokunmadan çekip almak istiyorsun."] },
  { k:"box", g:"taşı", s:["Eski oyuncaklarını içine koyup kaldıracaksın.", "Kitapları içine dizip başka odaya taşıyacaksınız."] }, { k:"bag", g:"taşı", s:["Okula kitaplarını ve beslenmeni götüreceksin.", "Defterlerini sırtında taşıman gerek."] },
  { k:"helmet", g:"baş", s:["Bisiklete binerken başını koruman gerek.", "Kaykayla kayarken başın güvende olsun istiyorsun."] }, { k:"paintbrush", g:"çizim", s:["Duvarı boyayacaksın.", "Kapıyı boyamak için bir şey arıyorsun."] }, { k:"art_brush", gercek:true, g:"çizim", s:["Suluboyayla resim yapacaksın.", "Boyayı kâğıda sürmek için bir şey arıyorsun."] },
  { k:"paint", g:"çizim", s:["Resmini renklendirmek istiyorsun.", "Suluboya resim yapacaksın, renkler lazım."] }, { k:"notebook", g:"çizim", s:["Öğretmenin söylediklerini yazacak bir yer lazım.", "Ödevini yazacak sayfalara ihtiyacın var."] },
  { k:"envelope", s:["Yazdığın mektubu postaya vereceksin.", "Mektubunu içine koyup göndermek istiyorsun."] }, { k:"shoe", g:"ayak", s:["Dışarı çıkacaksın, ayakların çıplak.", "Parkta koşacaksın, ayağına giyecek bir şey lazım."] },
  { k:"beanie_red", g:"giysi", g2:"baş", s:["Hava çok soğuk, kulakların üşüyor.", "Kar yağıyor, başın üşümesin istiyorsun."] }, { k:"jacket", g:"giysi", s:["Dışarısı serin, üstüne bir şey giymen gerek.", "Rüzgâr esiyor, kolların üşüyor."] },
  { k:"cap_blue", g:"giysi", g2:"baş", s:["Güneş gözüne giriyor.", "Yazın güneş başını yakmasın istiyorsun."] }, { k:"teddy", g:"yumuşak", s:["Uyurken sarılacak yumuşak bir arkadaş istiyorsun.", "Kucağına alıp sarılacağın bir oyuncak arıyorsun."] },
  { k:"train", g:"taşıt", s:["Rayların üstünde gidecek bir oyuncak arıyorsun.", "Vagonlarını peş peşe takıp oynamak istiyorsun."] }, { k:"car", g:"taşıt", s:["Tekerlekli bir oyuncağı yerde sürmek istiyorsun.", "Oyuncak yolda yarış yaptıracaksın."] },
  { k:"chair", s:["Yoruldun, oturacak bir şey arıyorsun.", "Masada yemek yiyeceksin, oturman gerek."] }, { k:"bread", g:"yiyecek", s:["Karnın acıktı, peynirle yiyecek bir şey arıyorsun.", "Sandviç yapacaksın."] },
  { k:"tv", s:["Çizgi film izlemek istiyorsun.", "Maçı evde seyretmek istiyorsun."] }, { k:"fridge", s:["Süt bozulmasın, soğuk bir yerde durmalı.", "Dondurman erimesin istiyorsun."] } ];
const ppUseSrc = (k) => ppSrc(k) || (typeof btObjSrc === "function" ? btObjSrc(k) : "");
/* KURAL (görülme sırası destesi, 2026-12-31 a; Elinde Ne Var? ve Süre Kontrolü — "resim ve yönergeler tekrar edebiliyor", "örnekler tekrarlı geliyor"): bir oyunun soru listesi tahta açılırken birçok kez üretilir (önizleme, yeniden çizim); üretimde ilerleyen bir deste birkaç açılışta tükenir ve aynı eşyalar yine erken gelir. Bu yüzden her eşyanın / işin EN SON NE ZAMAN GÖSTERİLDİĞİ tutulur (soru çocuğa sorulduğunda işlenir, cihazda saklanır: za_pp_gor_v1 — yalnız eşya adı ve sıra numarası, kişisel veri yok) ve sorular en uzun süredir gösterilmeyenlerden seçilir: bir eşya, ötekiler sorulmadan yeniden sorulmaz; oyun kapatılıp açılsa da sıra sürer */
const PP_GOR_K = "za_pp_gor_v1"; let _ppGor = null;
function ppGor(){ if(!_ppGor){ _ppGor = { n: 0, use: {}, act: {}, soz: {} }; try{ const o = JSON.parse(localStorage.getItem(PP_GOR_K) || "null"); if(o && typeof o.n === "number" && o.use && o.act && o.soz) _ppGor = o; }catch(e){} } return _ppGor; }
function ppGorIsle(alan, keys, soz){ const G = ppGor(), A = G[alan] = G[alan] || {}; keys.forEach(k => { A[k] = ++G.n; }); if(soz) G.soz[soz[0]] = soz[1]; try{ localStorage.setItem(PP_GOR_K, JSON.stringify(G)); }catch(e){} }
function ppGorSira(alan, pool){ const G = ppGor()[alan] || {}; return shuffleArray(pool.slice()).sort((a, b) => (G[a.k] || 0) - (G[b.k] || 0)); }   /* en uzun süredir gösterilmeyen önce; hiç gösterilmeyenler kendi içinde karışık */
const PP_USE_POST = [["Kova","Ters çevirip üstüne basarak yükseğe uzanmak","Saçını taramak, sonra da güzelce örgüsünü yapmak","Saatin kaç olduğunu öğrenmek"],
  ["Yastık","Kaleyi kurarken kale direği yapmak","Kâğıdı makas gibi düzgünce ikiye kesmek","Musluktan bahçeye içinde su taşımak"],
  ["Makas","Paketin bandını kesmek","Karanlık odayı aydınlatmak","Uzanıp dinlenmek"],
  ["Tarak","Plastilin üstüne çizgili desen yapmak","Sıcak çorbayı kaşık gibi kullanıp içmek","Durmuş saati kurup yeniden çalıştırmak"],
  ["Fincan","Hamurdan yuvarlak kurabiye kesmek","Masanın tozunu silip almak","Kâğıdı ortasından düzgünce ikiye ayırmak"],
  ["Süpürge","Yüksekte kalan topu düşürmek","Deftere yazı yazmak","Çaydanlıktaki suyu kaynayana kadar ısıtmak"],
  ["Saat","Yarışta ne kadar sürdüğünü ölçmek","Saksıdaki bütün çiçekleri tek tek sulamak","Uzayan tırnakları kısacık kesmek"],
  ["Lamba","Duvarda gölge oyunu oynamak","Kirlenen masayı bezle silmek","Kitap okurken sayfaları çevirmek"],
  ["Şemsiye","Güneşte gölge yapmak","Tencerede çorba karıştırmak","Kapıyı sıkıca kilitlemek"],
  ["Gazete","Boya yaparken masayı örtmek","Susayınca içine su koyup içmek","Saçı taramak"],
  ["Kaşık","Fidan dikmek için toprağı kazmak","Kâğıttan büyük bir yıldız kesip çıkarmak","Kopan düğmeyi gömleğe geri dikmek"],
  ["Çorap","El kuklası yapmak","Duvara çivi çakmak","Musluktan bahçeye su taşımak"],
  ["Karton kutu","Oyuncaklar için ev yapmak","Misafirlere çay demlemek","Camı silmek"],
  ["Battaniye","Sandalyelerle çadır kurmak","Sıcak çorba içmek","Duvara çivi çakıp resim asmak"],
  ["Cetvel","Koltuğun altına kaçan topu çekmek","Kirli bardakları köpüklü suyla yıkamak","Yemekten sonra dişlerini fırçalamak"],
  ["Kitap","Kâğıdın altına koyup yazı altlığı yapmak","Saksıdaki çiçeklere su vermek","Sabah dağınık saçları güzelce taramak"],
  ["Ataş","Kitapta kaldığın sayfayı işaretlemek","Sıcak çorba içmek","Odanın yerini süpürmek"],
  ["Havlu","Kumsalda üstüne oturmak","Mektup yazmak","Tırnak kesmek"],
  ["Kavanoz","İçine kalemleri koymak","Kâğıt kesmek","Saç kurutmak"],
  ["Sandalye","Arkasına ceket asmak","Susayınca su içmek","Mektup yazmak"] ];
/* KURAL (yazı boyu ipucu vermez, 2026-12-14 d; tahminle geçme denetimi): yazılı seçenekli sorularda doğru seçenek hep en uzun (ya da en kısa) yazı olmaz — çocuk okumadan en uzun seçeneği seçerek geçemez. Elinde Ne Var?'da doğru kullanım cümleydi, yanlışlar iki kelimeydi (doğru seçenek %96 en uzundu); yanlışlar da cümle oldu, boylar karıştı. Ölçüm: tahmin.py (doğru seçeneğin en uzun / en kısa olma oranı beklenenin yakınında) */
/* KURAL (soru havuzu dar kalmaz, 2026-12-13 b): Ne Yaparsın? (yazılı) 11 → 24, Hedef Koy 6 → 20, Elinde Ne Var? okul sonrası 8 → 20 ve okul öncesi 8 → 13 (var olan resimlerle), Adımları İşaretle 8 → 20 (okul öncesi 5 → 13). Havuz her düzeyde oturumun en az iki katı; okul sonrası en az 20, okul öncesi en az 12 kayıt. Yeni kayıt eklenirken var olanlar silinmez; ölçüm: soru_havuzu.py */
function ppUseTrials(){ const t = yzT(), pre = isPre(), N = YZ_N(), out = [];
  if(pre){ const pool = PP_USE_PRE.filter(x => x.gercek ? ppVarMi(x.k) : ppUseSrc(x.k)), K = [2, 3, 4][t]; if(pool.length < 8) return out;
    const karisir = (a, b) => [a.g, a.g2].some(x => x && (x === b.g || x === b.g2)), G = ppGor(), sor = shuffleArray(ppGorSira("use", pool).slice(0, N + 3)).slice(0, N);   /* Elinde Ne Var? geniş havuz + görülme sırası destesi kuralları */
    sor.forEach(it => { if(G.soz[it.k] == null) G.soz[it.k] = Math.floor(Math.random() * it.s.length); const si = G.soz[it.k] % it.s.length, q = it.s[si];
      const dis = shuffleArray(pool.filter(x => x.k !== it.k && !karisir(x, it))), sec = []; dis.forEach(x => { if(sec.length < K - 1 && sec.every(y => !karisir(x, y))) sec.push(x); }); if(sec.length < K - 1) return;
      out.push(qzMake(soStory(q), [it].concat(sec).map(x => `<img src="${ppUseSrc(x.k)}" alt="" data-esya="${x.k}" style="width:100%;height:100%;object-fit:contain">`), 0, { raw:true, prompt:"Hangisi <b>işine yarar</b>?", say: q + " Hangisi işine yarar?", replay:true, ppAns: it.k, gorul: () => ppGorIsle("use", [it.k], [it.k, (si + 1) % it.s.length]) })); });
    return out; }
  shuffleArray(PP_USE_POST.slice()).slice(0, N).forEach(([o, good, ...bad]) => { const opts = [good].concat(bad.slice(0, t === 0 ? 1 : 2)), q = `${o} asıl işinden başka <b>ne için</b> kullanılabilir?`;
    out.push(soTextQ(soStory(`Elinde bir <b>${o.toLocaleLowerCase("tr")}</b> var.`), `Elinde bir ${o.toLocaleLowerCase("tr")} var. ${q.replace(/<[^>]+>/g, "")}`, opts, 0, { prompt: q, ppAns: o })); });
  return out; }
/* İki Çözüm: iki doğru, iki yanlış kart */
const PP_TWO = [["Top ağaçta kaldı.", ["Bir büyükten yardım iste", "Uzun bir sopayla dürt"], ["Ağaca taş at", "Ağlayıp bekle"]], ["Süt masaya döküldü.", ["Bezle sil", "Kâğıt havluyla kurula"], ["Üstüne başka bir şey koy", "Kimseye söyleme"]],
  ["Kalemin ucu kırıldı.", ["Kalemtıraşla aç", "Arkadaşından kalem iste"], ["Kalemi at", "Ödevi bırak"]], ["Yağmur başladı, şemsiyen yok.", ["Bir saçağın altına gir", "Montunun kapüşonunu tak"], ["Yağmurda koş", "Su birikintisine gir"]],
  ["Arkadaşın düştü, ağlıyor.", ["Elinden tutup kaldır", "Öğretmene haber ver"], ["Ona gül", "Görmezden gel"]], ["Ödevini evde unuttun.", ["Öğretmenine söyle", "Yarın getireceğini söyle"], ["Başkasınınkini al", "Yalan söyle"]],
  ["Oyuncağın bozuldu.", ["Bir büyükle tamir et", "Başka bir oyuncakla oyna"], ["Oyuncağı fırlat", "Kardeşini suçla"]], ["Bulmacanın bir parçası kayıp.", ["Masanın altına bak", "Kutuyu yeniden ara"], ["Bulmacayı çöpe at", "Parçayı kes ve yapıştır"]],
  ["Kardeşinle aynı oyuncağı istiyorsunuz.", ["Sırayla oynayın", "Birlikte oynayın"], ["Oyuncağı saklayın", "Kardeşini it"]], ["Su şişen boşaldı, susadın.", ["Musluktan doldur", "Bir büyükten su iste"], ["Susuz bekle", "Başkasının şişesinden habersiz iç"]],
  ["Ayakkabının bağcığı çözüldü.",["Durup bağla","Bir büyükten yardım iste"],["Bağcığa basa basa koş","Ayakkabını çıkarıp at"]],
  ["Okul servisini kaçırdın.",["Annene ya da babana haber ver","Eve dönüp bir büyüğü bekle"],["Tek başına yola çık","Tanımadığın bir arabaya bin"]],
  ["Defterine su döküldü.",["Peçeteyle kurula","Sayfaları açıp kurumaya bırak"],["Defteri çöpe at","Islak sayfaya yazmaya devam et"]],
  ["Sınıfta sorulan soruyu anlamadın.",["Parmak kaldırıp yeniden sor","Dersten sonra öğretmenine sor"],["Rastgele bir cevap söyle","Arkadaşının cevabını kopyala"]],
  ["Montunun düğmesi koptu.",["Düğmeyi cebine koy, evde diktir","Montunun fermuarını kapat"],["Düğmeyi yere at","Montu bir daha giyme"]],
  ["Parkta salıncak dolu.",["Sıranı bekle","O sırada kaydıraktan kay"],["Salıncaktaki çocuğu it","Ağlayıp bağır"]],
  ["Elin kâğıtla hafifçe kesildi.",["Elini suyla yıka","Bir büyükten yara bandı iste"],["Kesiğe toprak sür","Kimseye söylemeden sakla"]],
  ["Evde elektrik kesildi.",["Bir büyükle el feneri yak","Bir büyüğün yanına git"],["Kibritle tek başına oyna","Karanlıkta koş"]],
  ["Kitabının bir sayfası yırtıldı.",["Bantla yapıştır","Bir büyükten yardım iste"],["Sayfayı koparıp at","Kitabı sakla, kimseye söyleme"]],
  ["Arkadaşınla aynı sandalyeye oturmak istiyorsunuz.",["Başka bir sandalye getir","Sırayla oturun"],["Arkadaşını sandalyeden it","Sandalyeyi devir"]] ];
/* KURAL (soru havuzu dar kalmaz, 2026-12-13 a): yazılı soru havuzu her düzeyde bir oturumun en az iki katıdır ve okul sonrası en az 20, okul öncesi en az 12 kayıt tutar — çocuk çalışmayı arka arkaya açtığında aynı soruları görmez. İki Çözüm 10 → 20, Strateji Seç 12 → 24. Yeni kayıt eklenirken var olan kayıtlar silinmez; ölçüm: soru_havuzu.py */
/* KURAL (İki Çözüm düzey farkı, 2026-12-31 b; kullanıcı — "okul öncesine göre zor bir seviyede"): okul öncesi Başlangıç üç kart (iki çözüm + bir yanlış), Orta dört kart (iki çözüm + iki yanlış), Zor dört kart (iki çözüm + bir yanlış + başka bir sorunun çözümü olan, bu soruna yaramayan bir kart — "Kalemtıraşla aç"). Okul sonrası Başlangıç dört kart, Orta beş (bir ilgisiz çözüm), Zor altı kart (iki ilgisiz çözüm). İlgisiz kart, her soruna uyabilecek genel bir söz olmaz ("Bir büyükten yardım iste" ilgisiz kart yapılmaz) ve o soruna gerçekten yaramaz (PP_TWO_ILG'deki uymaz deseni). Bütün kartlarda numara + hoparlör şeridi vardır (okuma kartında hoparlör kuralı). Sorunlar görülme sırası destesiyle gelir */
const PP_TWO_ILG = [["Kalemtıraşla aç", /[Kk]alem|Ödev|Sınıf/], ["Montunun kapüşonunu tak", /Mont|Yağmur/], ["Musluktan doldur", /şişe|döküldü|kesildi/], ["Durup bağla", /bağcığ/], ["O sırada kaydıraktan kay", /salıncak|Park/], ["Montunun fermuarını kapat", /Mont|Yağmur/], ["Bir saçağın altına gir", /Yağmur/], ["Uzun bir sopayla dürt", /Top|Bulmaca/], ["Elinden tutup kaldır", /düştü|sandalye/], ["Sayfaları açıp kurumaya bırak", /Defter|Kitab|döküldü/]];
const PP_TW = { pre:{ b:[1, 2, 1], x:[0, 0, 1] }, post:{ b:[2, 2, 2], x:[0, 1, 2] } };
function ppTwoTrials(){ const t = yzT(), c = PP_TW[isPre() ? "pre" : "post"], N = YZ_N();
  return ppGorSira("iki", PP_TWO.map(x => ({ k: x[0], x }))).slice(0, N).map(({ x:[q, good, bad] }) => { const ilg = shuffleArray(PP_TWO_ILG.filter(([s, re]) => !re.test(q) && !good.includes(s))).slice(0, c.x[t]).map(([s]) => ({ g: s, ok: false, ilg: true }));
    const cards = shuffleArray(good.map(g => ({ g, ok: true })).concat(shuffleArray(bad.slice()).slice(0, c.b[t]).map(b => ({ g: b, ok: false })), ilg)); return { q, cards, okuSec: cards.map(x => x.g), gorul: () => ppGorIsle("iki", [q]) }; }); }
function ppTwoRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), pre = isPre(), n = tr.cards.length, cw = Math.floor(Math.min((isLs ? W * .58 : W) - 20, 420 * tabletScale()));
  const cards = `<div style="display:grid;grid-template-columns:1fr 1fr;gap:${n > 4 ? 8 : 10}px;width:${cw}px;margin:0 auto">${tr.cards.map((c, i) => { const sel = st.got.includes(i), bad = st.bad === i, show = st.phase === "fb" && c.ok, tek = n % 2 === 1 && i === n - 1;
    return `<div class="wm-pic${sel || show ? " ok" : bad ? " bad" : ""}" data-mt="${i}" style="min-height:${n > 4 ? 58 : 68}px;padding:8px;display:flex;align-items:center;justify-content:flex-start;gap:8px;text-align:left;font-size:15px;font-weight:800;line-height:1.25;${tek ? "grid-column:1 / -1;justify-self:center;width:calc(50% - 5px);box-sizing:border-box;" : ""}">${soSerit(i, "#1F3A5C")}<span style="min-width:0;flex:1 1 auto;overflow-wrap:anywhere">${c.g}</span></div>`; }).join("")}</div>`;
  const q = pre ? `<div style="max-width:${cw}px;margin:0 auto 10px;display:flex;align-items:center;gap:8px;justify-content:center"><div style="flex:1 1 auto;min-width:0">${soStory(tr.q)}</div><button type="button" class="wm-btn diff" data-mtbtn="pp2-say" aria-label="Bir daha dinle" style="flex:0 0 auto;width:44px;height:44px;padding:0;margin:0">🔊</button></div>` : `<div style="max-width:${cw}px;margin:0 auto 10px">${soStory(tr.q)}</div>`;
  const info = st.phase === "fb" ? "<b>İki çözüm buldun!</b>" : `Bu sorunu çözmenin <b>iki yolunu</b> bul · ${st.got.length}/2`;
  return { info, body: dots + (isLs ? `<div style="display:flex;gap:14px;align-items:center;justify-content:center"><div style="flex:0 1 ${Math.round(W * .34)}px">${q}</div>${cards}</div>` : q + cards) }; }
function ppTwoTap(i){ const st = mtState, tr = st.trials[st.ti]; if(st.phase !== "ask" || st.got.includes(i)) return; if(tr.cards[i].ok){ st.got.push(i); st.bad = null; gameSfx("pop"); if(st.got.length >= 2){ st.phase = "fb"; gameSfx("correct"); renderMtBoard(); mtLater(NEW_MT.next, 1100); return; } }
  else { st.bad = i; mtErr(); } renderMtBoard(); }
/* Hedef Koy */
const PP_GOAL = [["Ayşe dün 3 sayfa okudu.","bugün için hangisi iyi bir hedef?",["4 sayfa okumak","30 sayfa okumak","Hiç okumamak"]], ["Can bugün 5 top sektirebiliyor.","bu hafta için hangisi iyi bir hedef?",["8 top sektirmek","100 top sektirmek","Top oynamamak"]],
  ["Ece dün odasının yarısını topladı.","bugün için hangisi iyi bir hedef?",["Odanın hepsini toplamak","Bütün evi boyamak","Hiç toplamamak"]], ["Mert 2 dakikada 1 kule yapıyor.","10 dakika için hangisi iyi bir hedef?",["4 kule yapmak","50 kule yapmak","Hiç kule yapmamak"]],
  ["Zeynep yüzmeyi yeni öğreniyor.","bu yaz için hangisi iyi bir hedef?",["Havuzun bir ucundan öbürüne yüzmek","Denizi yüzerek geçmek","Suya hiç girmemek"]], ["Ali her gün 2 yeni kelime öğreniyor.","bir hafta için hangisi iyi bir hedef?",["14 yeni kelime öğrenmek","1000 kelime öğrenmek","Hiç kelime öğrenmemek"]],
  ["Elif dün 10 dakika resim yaptı.","bugün için hangisi iyi bir hedef?",["15 dakika resim yapmak","Bütün gün resim yapmak","Hiç resim yapmamak"]],
  ["Kaan ipte 6 kez atlayabiliyor.","bu hafta için hangisi iyi bir hedef?",["10 kez atlamak","500 kez atlamak","İp atlamayı bırakmak"]],
  ["Burak dün 4 matematik sorusu çözdü.","bugün için hangisi iyi bir hedef?",["6 soru çözmek","200 soru çözmek","Hiç soru çözmemek"]],
  ["Selin 20 parçalı yapboz yapabiliyor.","bu ay için hangisi iyi bir hedef?",["30 parçalı yapboz yapmak","5000 parçalı yapboz yapmak","Yapbozu bırakmak"]],
  ["Emre bisiklete yeni başladı.","bu ay için hangisi iyi bir hedef?",["Destek tekerleği olmadan sürmek","Bisikletle dağa tırmanmak","Bisiklete hiç binmemek"]],
  ["Ece haftada 1 kitap bitiriyor.","bu ay için hangisi iyi bir hedef?",["5 kitap bitirmek","100 kitap bitirmek","Hiç kitap okumamak"]],
  ["Mert her hafta 5 lira biriktiriyor.","bir ay için hangisi iyi bir hedef?",["20 lira biriktirmek","1000 lira biriktirmek","Hiç para biriktirmemek"]],
  ["Zeynep flütle 1 şarkı çalabiliyor.","bu ay için hangisi iyi bir hedef?",["1 şarkı daha öğrenmek","50 şarkı öğrenmek","Flütü hiç çalmamak"]],
  ["Can yatağını bazı sabahlar topluyor.","bu hafta için hangisi iyi bir hedef?",["Her sabah yatağını toplamak","Bütün evi tek başına temizlemek","Yatağını hiç toplamamak"]],
  ["Ayşe 10'a kadar sayabiliyor.","bu hafta için hangisi iyi bir hedef?",["20'ye kadar saymak","Bir milyona kadar saymak","Saymayı bırakmak"]],
  ["Ali koşuda 1 tur atınca yoruluyor.","bu ay için hangisi iyi bir hedef?",["2 tur koşmak","100 tur koşmak","Hiç koşmamak"]],
  ["Deniz çiçeğini sulamayı unutuyor.","bu hafta için hangisi iyi bir hedef?",["Sulama gününü takvime yazmak","Çiçeği günde 20 kez sulamak","Çiçeği hiç sulamamak"]],
  ["Nil her gün 5 dakika kitap okuyor.","bu hafta için hangisi iyi bir hedef?",["Her gün 10 dakika okumak","Her gün 10 saat okumak","Hiç okumamak"]],
  ["Yiğit 10 şuttan 3'ünü gol yapıyor.","bu ay için hangisi iyi bir hedef?",["10 şuttan 5'ini gol yapmak","1000 şutun hepsini gol yapmak","Hiç şut çekmemek"]] ];
/* KURAL (Hedef Koy: okul öncesinde yalnız yıldızlı sorular, 2026-12-31 b; kullanıcı — "hangisi iyi bir hedef sorularını kaldıralım; okul öncesi için zor bir amaç; okul sonrasını da denetleyelim"): okul öncesinde "hangisi iyi bir hedef?" yazılı soruları yoktur; yıldızlarla üç tür soru sorulur — "Hedefe kaç yıldız kaldı?" (sayı seçilir), "Hangisi hedefe ulaştı?" (yıldız sıraları arasından dolu olan), "Hangisi hedefe daha yakın?" (en çok yıldızı dolu sıra; yalnız Orta ve Zor). Hedef Başlangıç'ta 3 – 4, Orta'da 4 – 5, Zor'da 5 – 6 yıldız; seçenek 2 – 3 – 4. Okul sonrasında yıldızlı sorular azdır (1 – 2 – 2), asıl iş "iyi hedef" seçmektir: Başlangıç üç seçenek (iyi hedef · olmayacak kadar zor · hiç yapmamak), Orta üç seçenek (iyi hedef · olmayacak kadar zor · çok kolay — zaten yapabildiğinden azı), Zor dört seçeneğin hepsi */
const PP_GOAL_KOLAY = { "Ayşe dün 3 sayfa okudu.":"1 sayfa okumak", "Can bugün 5 top sektirebiliyor.":"2 top sektirmek", "Ece dün odasının yarısını topladı.":"Yalnız bir oyuncağı kaldırmak", "Mert 2 dakikada 1 kule yapıyor.":"1 kule yapmak", "Nil her gün 5 dakika kitap okuyor.":"Her gün 1 dakika okumak", "Yiğit 10 şuttan 3'ünü gol yapıyor.":"10 şuttan 1'ini gol yapmak",
  "Zeynep yüzmeyi yeni öğreniyor.":"Yalnız ayaklarını suya sokmak", "Ali her gün 2 yeni kelime öğreniyor.":"2 yeni kelime öğrenmek", "Elif dün 10 dakika resim yaptı.":"2 dakika resim yapmak", "Kaan ipte 6 kez atlayabiliyor.":"3 kez atlamak", "Burak dün 4 matematik sorusu çözdü.":"1 soru çözmek", "Selin 20 parçalı yapboz yapabiliyor.":"5 parçalı yapboz yapmak",
  "Emre bisiklete yeni başladı.":"Bisikletin yanında yürümek", "Ece haftada 1 kitap bitiriyor.":"1 kitap bitirmek", "Mert her hafta 5 lira biriktiriyor.":"5 lira biriktirmek", "Zeynep flütle 1 şarkı çalabiliyor.":"Aynı şarkıyı bir kez çalmak", "Can yatağını bazı sabahlar topluyor.":"Ayda bir kez yatağını toplamak", "Ayşe 10'a kadar sayabiliyor.":"5'e kadar saymak",
  "Ali koşuda 1 tur atınca yoruluyor.":"Yarım tur koşmak", "Deniz çiçeğini sulamayı unutuyor.":"Çiçeğe uzaktan bakmak" };
function ppGoalTrials(){ const t = yzT(), pre = isPre(), N = YZ_N(), out = [], sig = new Set(), yildiz = (on, z) => `<svg viewBox="0 0 24 24" width="${z}" height="${z}" style="flex:0 0 auto;${z === "100%" ? "height:auto;display:block" : ""}"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z" fill="${on ? "#F5B700" : "#fff"}" stroke="#B37A00" stroke-width="1.5"/></svg>`;
  const sira = (goal, have, z) => z ? `<div style="display:flex;flex-wrap:wrap;gap:2px;justify-content:center;max-width:300px;margin:0 auto">${Array.from({length: goal}, (_, k) => yildiz(k < have, z)).join("")}</div>`
    : `<div data-yildiz="${have}" style="display:flex;gap:2px;justify-content:center;align-items:center;width:100%;padding:4px 0">${Array.from({length: goal}, (_, k) => `<span style="flex:0 1 30px;min-width:0;display:block;line-height:0">${yildiz(k < have, "100%")}</span>`).join("")}</div>`;   /* seçenek kartındaki yıldız sırası kartın genişliğine göre büyür (en çok 30 px), dar kartta küçülür — taşmaz */
  const hedefKart = (goal) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><b style="font-size:13px;color:#B35C00">hedef</b>${sira(goal, goal, 30)}</div>`;
  const nCount = pre ? N : [1, 2, 2][t], nText = N - nCount, K = pre ? [2, 3, 4][t] : 3, tipler = pre ? (t === 0 ? ["kac","ulasti"] : ["kac","ulasti","yakin"]) : ["kac"], tc = mkCycle(tipler);
  for(let g = 0; g < 400 && out.length < nCount; g++){ const tip = tc(), goal = (pre ? [3, 4, 5][t] : [5, 6, 8][t]) + Math.floor(Math.random() * (pre ? 2 : 3));
    if(tip === "kac"){ const have = 1 + Math.floor(Math.random() * (goal - 1)), left = goal - have, key = tip + goal + "-" + have; if(sig.has(key)) continue; sig.add(key);
      const dis = shuffleArray([left + 1, left - 1, left + 2, left - 2].filter(x => x >= 1 && x <= goal)).slice(0, K - 1); if(dis.length < K - 1) continue;
      out.push(qzMake(sira(goal, have, 30), [left].concat(dis).map(String), 0, { prompt:`Hedef <b>${goal} yıldız</b>. ${have} yıldızın var. Hedefe <b>kaç</b> kaldı?`, say:`Hedef ${goal} yıldız. ${have} yıldızın var. Hedefe kaç yıldız kaldı?`, replay:true, ppAns: goal + "-" + have, ppTip: tip })); continue; }
    const z = 0, ulasti = tip === "ulasti", en = ulasti ? goal : 2 + Math.floor(Math.random() * (goal - 2)), az = shuffleArray(Array.from({length: en - (ulasti ? 1 : 0)}, (_, i) => i + (ulasti ? 1 : 0)).filter(x => x < en)).slice(0, K - 1); if(az.length < K - 1) continue;
    const key = tip + goal + "-" + en + ":" + az.slice().sort().join(); if(sig.has(key)) continue; sig.add(key);
    out.push(qzMake(hedefKart(goal), [en].concat(az).map(h => sira(goal, h, z)), 0, { raw:true, text:true, prompt: ulasti ? `Hedef <b>${goal} yıldız</b>. Hangisi <b>hedefe ulaştı</b>?` : `Hedef <b>${goal} yıldız</b>. Hangisi hedefe <b>daha yakın</b>?`, say: ulasti ? `Hedef ${goal} yıldız. Hangisi hedefe ulaştı?` : `Hedef ${goal} yıldız. Hangisi hedefe daha yakın?`, replay:true, ppAns: key, ppTip: tip })); }
  ppGorSira("hedef", PP_GOAL.map(x => ({ k: x[0], x }))).slice(0, Math.max(0, nText)).forEach(({ x:[a, q, opts] }) => { const kolay = PP_GOAL_KOLAY[a], o = t === 0 || !kolay ? opts : t === 1 ? [opts[0], opts[1], kolay] : opts.concat([kolay]);
    out.push(soTextQ(soStory(a), `${a} ${szCap(q)}`, o, 0, { prompt: szCap(q).replace("iyi bir hedef", "<b>iyi bir hedef</b>"), ppAns: a, ppTip: "iyi", tekil: [a], gorul: () => ppGorIsle("hedef", [a]) })); });
  return shuffleArray(out); }
/* Ne Kadar Emindin? (okul öncesinde yok): önce cevap, sonra güven */
function ppSureTrials(){ const t = yzT(), N = YZ_N(), out = [], gap = [3, 2, 1][t];
  for(let i = 0; i < N; i++){ const a = 6 + Math.floor(Math.random() * 6), b = a + (Math.random() < .5 ? -1 : 1) * (1 + Math.floor(Math.random() * gap)), dots = (n) => { const P = []; for(let g = 0; g < 400 && P.length < n; g++){ const p = [8 + Math.random() * 84, 8 + Math.random() * 84]; if(P.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > 13)) P.push(p); } return `<svg viewBox="0 0 100 100" width="100%" height="100%">${P.map(p => `<circle cx="${elF(p[0])}" cy="${elF(p[1])}" r="5.5" fill="#E07B2A"/>`).join("")}</svg>`; };
    out.push({ boxes: [dots(a), dots(b)], ans: a > b ? 0 : 1, ms: [2200, 1800, 1500][t] }); }
  return out; }
function ppSureRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), Hh = yzFit(isLs, H), bw = Math.floor(Math.max(110, Math.min(((isLs ? W * .6 : W) - 40) / 2, (isLs ? Hh - 40 : Hh - 170), 200 * tabletScale())));
  const show = st.phase === "look", hidden = !show && st.phase !== "fb";
  const boxes = `<div style="display:flex;gap:14px;justify-content:center">${tr.boxes.map((b, i) => { const mk = st.phase === "conf" || st.phase === "fb" ? (i === st.pick ? (i === tr.ans ? " ok" : " bad") : "") : "";
    return `<div class="wm-pic${mk}" data-mt="${i}" style="width:${bw}px;height:${bw}px;padding:4px;${hidden && st.phase !== "pick" ? "" : ""}">${show || st.phase === "fb" ? b : `<span style="margin:auto;font-size:${Math.round(bw * .3)}px;font-weight:900;color:#E07B2A">${i ? "B" : "A"}</span>`}</div>`; }).join("")}</div>`;
  const conf = st.phase === "conf" ? `<div style="display:flex;gap:8px;justify-content:center;margin-top:12px;flex-wrap:wrap">${[["pps-3","😀 Çok eminim"],["pps-2","🙂 Biraz eminim"],["pps-1","🤔 Emin değilim"]].map(([k, t]) => `<button type="button" class="wm-btn same" data-mtbtn="${k}" style="min-width:104px">${t}</button>`).join("")}</div>` : "";
  const info = st.phase === "look" ? "<b>İyi bak:</b> hangisinde daha çok nokta var?" : st.phase === "pick" ? "Hangisinde <b>daha çok</b> nokta vardı? Dokun" : st.phase === "conf" ? "Ne kadar <b>emindin</b>?"
    : st.pick === tr.ans ? (st.cf === 1 ? "Doğru! Emin değildin ama bildin" : "<b>Doğru!</b>") : (st.cf === 3 ? "Çok emindin ama <b>yanıldın</b> — bir dahaki sefere daha dikkatli bak" : "Yanlış; emin olmadığını fark etmen iyi");
  return { info, body: dots + boxes + conf }; }
function ppSureTap(i){ const st = mtState; if(st.phase !== "pick") return; st.pick = i; st.phase = "conf"; renderMtBoard(); }
const ppSureBtn = (v) => () => { const st = mtState; if(!st || st.kind !== "ppsure" || st.phase !== "conf") return; const tr = st.trials[st.ti], ok = st.pick === tr.ans; st.cf = v; st.phase = "fb"; if(ok) gameSfx("correct"); else mtErr(); renderMtBoard(); mtLater(NEW_MT.next, ok ? 1000 : 2000); };
/* Adımları İşaretle: anlatılanda atlanan adım */
const PP_ROUT = [["dişlerini fırçalarken", [["Macunu fırçaya sür","macunu fırçaya sürdü"],["Dişlerini fırçala","dişlerini fırçaladı"],["Ağzını çalkala","ağzını çalkaladı"],["Fırçayı yıka","fırçayı yıkadı"]]],
  ["ellerini yıkarken", [["Suyu aç","suyu açtı"],["Ellerini sabunla","ellerini sabunladı"],["Ellerini durula","ellerini duruladı"],["Ellerini kurula","ellerini kuruladı"]]],
  ["çantasını hazırlarken", [["Ders programına bak","ders programına baktı"],["Kitapları koy","kitapları koydu"],["Kalemliği koy","kalemliği koydu"],["Çantayı kapat","çantayı kapattı"]]],
  ["kahvaltıda", [["Masayı kur","masayı kurdu"],["Kahvaltını yap","kahvaltısını yaptı"],["Tabakları kaldır","tabakları kaldırdı"],["Masayı sil","masayı sildi"]]],
  ["yatmaya hazırlanırken", [["Pijamanı giy","pijamasını giydi"],["Dişlerini fırçala","dişlerini fırçaladı"],["Kitap oku","kitap okudu"],["Işığı kapat","ışığı kapattı"]]],
  ["kek yaparken", [["Malzemeleri hazırla","malzemeleri hazırladı"],["Hepsini karıştır","hepsini karıştırdı"],["Kalıba dök","kalıba döktü"],["Fırına koy","fırına koydu"],["Pişince çıkar","pişince çıkardı"]]],
  ["çiçek dikerken", [["Saksıya toprak koy","saksıya toprak koydu"],["Tohumu göm","tohumu gömdü"],["Üstünü toprakla ört","üstünü toprakla örttü"],["Suyunu ver","suyunu verdi"],["Güneşli yere koy","güneşli yere koydu"]]],
  ["mektup gönderirken", [["Mektubu yaz","mektubu yazdı"],["Zarfa koy","zarfa koydu"],["Zarfı kapat","zarfı kapattı"],["Pul yapıştır","pul yapıştırdı"],["Postaya ver","postaya verdi"]]],
  ["dışarı çıkarken",[["Montunu giy","montunu giydi"],["Ayakkabını giy","ayakkabısını giydi"],["Kapıyı aç","kapıyı açtı"],["Kapıyı arkandan kapat","kapıyı arkasından kapattı"]]],
  ["banyo yaparken",[["Suyu aç","suyu açtı"],["Saçını şampuanla","saçını şampuanladı"],["Köpükleri durula","köpükleri duruladı"],["Havluyla kurulan","havluyla kurulandı"]]],
  ["resim yaparken",[["Kâğıdı masaya koy","kâğıdı masaya koydu"],["Resmi çiz","resmi çizdi"],["Resmi boya","resmi boyadı"],["Boyaları topla","boyaları topladı"]]],
  /* KURAL (adımlar gerçek sırasıyla, 2026-12-14 b; mantık denetimi): karşıdan karşıya geçerken önce yeşil ışık beklenir, sonra sola ve sağa bakılır (önceki sırada bakış ışıktan önceydi); bisiklette "durmak için fren yap" (önce "durunca fren yap" yazıyordu) */
  ["karşıdan karşıya geçerken",[["Kaldırımda dur","kaldırımda durdu"],["Yeşil ışığı bekle","yeşil ışığı bekledi"],["Sola ve sağa bak","sola ve sağa baktı"],["Yaya geçidinden geç","yaya geçidinden geçti"]]],
  ["yatağını toplarken",[["Yorganı ser","yorganı serdi"],["Yorganı düzelt","yorganı düzeltti"],["Yastığı yerine koy","yastığı yerine koydu"],["Pijamanı katla","pijamasını katladı"]]],
  ["sofrayı kurarken",[["Örtüyü ser","örtüyü serdi"],["Tabakları diz","tabakları dizdi"],["Çatal ve kaşıkları koy","çatal ve kaşıkları koydu"],["Bardakları getir","bardakları getirdi"]]],
  ["kitap okurken",[["Kitabı seç","kitabı seçti"],["Koltuğa otur","koltuğa oturdu"],["Kitabı oku","kitabı okudu"],["Rafına geri koy","rafına geri koydu"]]],
  ["markette alışveriş yaparken",[["Sepeti al","sepeti aldı"],["Ürünleri sepete koy","ürünleri sepete koydu"],["Kasada öde","kasada ödedi"],["Poşetleri taşı","poşetleri taşıdı"]]],
  ["çamaşır yıkarken",[["Çamaşırları makineye koy","çamaşırları makineye koydu"],["Deterjanı ekle","deterjanı ekledi"],["Makineyi çalıştır","makineyi çalıştırdı"],["Çamaşırları as","çamaşırları astı"],["Kuruyunca katla","kuruyunca katladı"]]],
  ["limonata yaparken",[["Limonları yıka","limonları yıkadı"],["Limonları sık","limonları sıktı"],["Su ve şeker ekle","su ve şeker ekledi"],["Karıştır","karıştırdı"],["Bardaklara dök","bardaklara döktü"]]],
  ["bisiklete binerken",[["Kaskını tak","kaskını taktı"],["Bisiklete otur","bisiklete oturdu"],["Pedalı çevir","pedalı çevirdi"],["Durmak için fren yap","durmak için fren yaptı"],["Bisikleti park et","bisikleti park etti"]]],
  ["kütüphaneden kitap alırken",[["Rafları gez","rafları gezdi"],["Bir kitap seç","bir kitap seçti"],["Görevliye götür","görevliye götürdü"],["Kartını göster","kartını gösterdi"],["Kitabı çantana koy","kitabı çantasına koydu"]]],
  /* 2026-12-31 b: okul sonrası Zor yalnız beş adımlı işlerle oynanır (10 soru) — beş adımlı iş 7 → 13 */
  ["sandviç hazırlarken",[["Ekmeği kes","ekmeği kesti"],["Peyniri koy","peyniri koydu"],["Domatesi ekle","domatesi ekledi"],["Ekmeği kapat","ekmeği kapattı"],["Tabağa koy","tabağa koydu"]]],
  ["pikniğe giderken",[["Sepeti hazırla","sepeti hazırladı"],["Örtüyü al","örtüyü aldı"],["Parka yürü","parka yürüdü"],["Örtüyü yere ser","örtüyü yere serdi"],["Yiyecekleri çıkar","yiyecekleri çıkardı"]]],
  ["hediye paketlerken",[["Kâğıdı kes","kâğıdı kesti"],["Hediyeyi sar","hediyeyi sardı"],["Bantla yapıştır","bantla yapıştırdı"],["Kurdele bağla","kurdele bağladı"],["Kartı yaz","kartı yazdı"]]],
  ["bulaşık yıkarken",[["Tabakları topla","tabakları topladı"],["Süngeri köpürt","süngeri köpürttü"],["Tabakları ov","tabakları ovdu"],["Suyla durula","suyla duruladı"],["Rafa diz","rafa dizdi"]]],
  ["okula hazırlanırken",[["Yüzünü yıka","yüzünü yıkadı"],["Kahvaltını yap","kahvaltısını yaptı"],["Formanı giy","formasını giydi"],["Çantanı al","çantasını aldı"],["Servise bin","servise bindi"]]],
  ["kardan adam yaparken",[["Büyük bir top yuvarla","büyük bir top yuvarladı"],["Küçük topu üstüne koy","küçük topu üstüne koydu"],["Havuçtan burun tak","havuçtan burun taktı"],["Atkısını sar","atkısını sardı"],["Şapkasını tak","şapkasını taktı"]]] ];
const PP_NAMES = ["Ali","Ece","Can","Zeynep","Mert","Elif"];
/* KURAL (Adımları İşaretle düzey farkı, 2026-12-31 b; kullanıcı — "okul öncesinde ve okul sonrasında oyunun zorluğunu seviyelere göre yeniden gözden geçir; okul öncesine göre zor bir seviyede"): okul öncesi Başlangıç üç adımlı kısa iş (iki adım anlatılır), iki seçenek: atlanan adım ve o işle ilgisi olmayan bir adım ("Kaskını tak"); Orta dört adım, üç seçenek (atlanan + anlatılan bir adım + ilgisiz bir adım); Zor dört adım, dört seçenek (atlanan + anlatılan iki adım + ilgisiz bir adım). Okul öncesinde yazılı adım listesi gösterilmez (okuma bilmeyen çocuk için yük) ve atlanan adım hep ARADAKİ bir adımdır (ilk ya da son adım değil — "önce …, en son …" diye anlatılan işte son adımın atlandığını bulmak işi bilmeyi gerektirir). Okul sonrası Başlangıç dört adım, üç seçenek; Orta dört ya da beş adım, dört seçenek; Zor yalnız beş adımlı işler, dört seçenek. İlgisiz adım başka türden bir işten (hijyen / mutfak / okul / dışarı / ev) seçilir. İşler görülme sırası destesiyle gelir: oturumlar arasında bütün işler dolaşılmadan aynı iş yinelenmez */
const PP_ROUT_GRP = { hijyen:["dişlerini fırçalarken","ellerini yıkarken","banyo yaparken","yatmaya hazırlanırken"], mutfak:["kahvaltıda","kek yaparken","sofrayı kurarken","limonata yaparken","sandviç hazırlarken","bulaşık yıkarken"],
  okul:["çantasını hazırlarken","kitap okurken","kütüphaneden kitap alırken","resim yaparken","mektup gönderirken","hediye paketlerken"], disari:["dışarı çıkarken","karşıdan karşıya geçerken","bisiklete binerken","markette alışveriş yaparken","pikniğe giderken","okula hazırlanırken","kardan adam yaparken"], ev:["yatağını toplarken","çamaşır yıkarken","çiçek dikerken"] };
const ppRoutGrp = (ctx) => Object.keys(PP_ROUT_GRP).find(g => PP_ROUT_GRP[g].includes(ctx)) || "";
const PP_ROUT_ILG = [["Kaskını tak","disari"],["Tohumu göm","ev"],["Pul yapıştır","okul"],["Yorganı düzelt","ev"],["Kasada öde","disari"],["Fırına koy","mutfak"],["Limonları sık","mutfak"],["Çamaşırları as","ev"],["Saçını şampuanla","hijyen"],["Yeşil ışığı bekle","disari"],["Tabakları diz","mutfak"],["Kartını göster","okul"],["Macunu fırçaya sür","hijyen"],["Pedalı çevir","disari"],["Resmi boya","okul"]];
const PP_ROUT_UC = { "karşıdan karşıya geçerken":[0, 1, 3] };   /* üç adımlı kısa hâlde hangi adımlar (yoksa ilk üçü) */
const PP_STP = { pre:{ L:[3, 4, 4], k:[2, 3, 4], ilg:[1, 1, 1] }, post:{ L:[4, 0, 5], k:[3, 4, 4], ilg:[0, 0, 0] } };   /* L 0: işin kendi boyu (4 ya da 5) */
function ppStepsTrials(){ const t = yzT(), pre = isPre(), c = PP_STP[pre ? "pre" : "post"], N = YZ_N(), out = [], L = c.L[t], K = c.k[t];
  const pool = PP_ROUT.filter(r => L === 5 ? r[1].length === 5 : true).map(r => ({ k: r[0], r }));
  ppGorSira("adim", pool).slice(0, N).forEach(({ r:[ctx, all] }) => { const st = L === 3 ? (PP_ROUT_UC[ctx] || [0, 1, 2]).map(i => all[i]) : L === 0 ? all : all.slice(0, L), steps = st.map(x => x[0]), skip = 1 + Math.floor(Math.random() * (st.length - (pre ? 2 : 1))), who = randomItem(PP_NAMES), told = st.filter((_, i) => i !== skip);
    const story = `${who} ${ctx} önce ` + told.map(x => x[1]).join(", sonra ").replace(/, sonra ([^,]*)$/, ", en son $1") + ".";
    const grp = ppRoutGrp(ctx), ilg = shuffleArray(PP_ROUT_ILG.filter(([s, g]) => g !== grp && !all.some(x => x[0] === s))).slice(0, c.ilg[t]).map(x => x[0]);
    const opts = [steps[skip]].concat(shuffleArray(steps.filter((_, i) => i !== skip)).slice(0, K - 1 - ilg.length), ilg);   /* KURAL (okul öncesinde seçenek sayısı 2 – 3 – 4, 2026-12-26 c; kullanıcı kararı — "3 – 3 – 4 seçenekli oyunları da 2 – 3 – 4 yapalım") */
    out.push(soTextQ(soStory(story), story + " Hangi adımı atladı?", opts, 0, { prompt: `${who} <b>hangi adımı atladı</b>?`, ppAns: ctx + skip, ppAdim: st.length, ppIlg: ilg.length, tekil: [ctx], gorul: () => ppGorIsle("adim", [ctx]) })); });
  return out; }

/* ===================== RESİMLİ İKİ SAYFA (2026-12-01 f; kullanıcının gönderdiği resimler) ===================== */
/* KURAL (Karşıya Geçir, 2026-12-01 f): yalnız okul sonrası; kurt–keçi–lahana bilmecesi. Sandala çiftçiyle birlikte yalnız biri sığar; çiftçi yokken kurt keçiye saldırır, keçi lahanayı yer.
   Kıyıdaki birine dokunan onu sandala alır (yeniden dokunan geri indirir), "Karşıya geç" sandalı götürür. Yasak bir durum çıkarsa hata sayılır, uyarı gösterilir ve o geçiş geri alınır.
   Kolay: keçi ve lahana; Orta: kurt, keçi, lahana; Zor: aynısı, en çok 7 geçiş (fazlası hata). İki deneme; ikincisinde karşı kıyıdan başlanır. Kıyılar iki yönde de solda ve sağda, nehir ortada */
const PCX_NM = { kurt:"kurt", keci:"keçi", lahana:"lahana" }, PCX_ACC = { kurt:"kurdu", keci:"keçiyi", lahana:"lahanayı" };
const pcxSrc = (k) => ppSrc("kar_" + k);
function ppCrossTrials(){ const t = yzT(), items = t === 0 ? ["keci","lahana"] : ["kurt","keci","lahana"]; return [0, 1].map(s => ({ items, start: s, lim: t === 2 ? 7 : 0 })); }
const pcxDanger = (st, tr, side) => { const on = tr.items.filter(k => st.pos[k] === side && st.boat !== k); if(st.pos.f === side) return null; if(on.includes("kurt") && on.includes("keci")) return ["kurt","keci"]; if(on.includes("keci") && on.includes("lahana")) return ["keci","lahana"]; return null; };
function ppCrossRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), Hh = yzFit(isLs, H), n = tr.items.length, ts = tabletScale();   /* iki yönde de kıyılar solda ve sağda, nehir ortada: sandal sağa–sola gider */
  const showRule = isLs || Hh >= 440, cs = Math.floor(Math.max(46, Math.min((W - 44 - (isLs ? 200 : 0)) / 4.7, (Hh - (isLs ? 36 : showRule ? 122 : 88)) / 3.25, 100 * ts)));   /* yatayda kural ve düğme sağda; kısa dikey ekranda kural satırı yönergede kalır */
  const bad = st.phase === "bad" ? st.bad || [] : [];
  const cell = (k, i, inBoat) => { const z = inBoat ? Math.round(cs * .8) : cs; return `<div data-mt="${i}" style="width:${z}px;height:${z}px;display:flex;align-items:flex-end;justify-content:center;border-radius:12px;${bad.includes(k) ? "box-shadow:0 0 0 4px #E5484D;background:#FFE3E3;" : ""}cursor:pointer"><img src="${pcxSrc(k)}" alt="" draggable="false" style="max-width:100%;max-height:100%;object-fit:contain;pointer-events:none"></div>`; };
  const bank = (side) => `<div style="background:#9ED987;border:3px solid #4E9A3A;border-radius:16px;padding:5px;display:flex;flex-direction:column;gap:4px;justify-content:center;align-items:center">${tr.items.map((k, i) => st.pos[k] === side && st.boat !== k ? cell(k, i, false) : `<div style="width:${cs}px;height:${cs}px"></div>`).join("")}</div>`;
  const bw = Math.round(cs * 2.3), boat = `<div style="position:relative;width:${bw}px;height:${Math.round(cs * 1.7)}px;flex:0 0 auto">
    <img src="${pcxSrc("sandal")}" alt="" draggable="false" style="position:absolute;left:0;bottom:0;width:100%;pointer-events:none">
    <img src="${pcxSrc("ciftci")}" alt="" draggable="false" style="position:absolute;left:${Math.round(cs * .3)}px;bottom:${Math.round(cs * .34)}px;height:${Math.round(cs * 1.3)}px;pointer-events:none">
    ${st.boat ? `<div style="position:absolute;left:${Math.round(cs * 1.05)}px;bottom:${Math.round(cs * .3)}px">${cell(st.boat, tr.items.indexOf(st.boat), true)}</div>` : ""}</div>`;
  const river = `<div style="flex:0 0 auto;width:${Math.round(cs * 2.45)}px;background:#5BB8F0;border-radius:16px;display:flex;align-items:center;justify-content:${st.pos.f === 1 ? "flex-end" : "flex-start"};padding:2px 0">${boat}</div>`;
  const lim = tr.lim ? ` / en çok ${tr.lim}` : "";
  const ctl = `<div style="display:flex;${isLs ? "flex-direction:column;" : ""}align-items:center;gap:10px;justify-content:center;margin-top:${isLs ? 10 : 8}px"><button type="button" class="wm-btn same" data-mtbtn="pcx-go" ${st.phase === "ask" ? "" : "disabled"} style="min-width:150px">⛵ Karşıya geç</button><span style="font-size:14px;font-weight:800;color:var(--ink-soft)">Geçiş: ${st.cross || 0}${lim}</span></div>`;
  const rule = `<div style="font-size:13px;font-weight:700;color:var(--ink-soft);text-align:center;margin-bottom:6px;line-height:1.3">Sandala çiftçiyle <b>bir tane</b> sığar · Çiftçi yokken ${n === 3 ? "<b>kurt keçiye</b> saldırır, " : ""}<b>keçi lahanayı</b> yer</div>`;
  const info = st.phase === "bad" ? `<b>Dikkat!</b> ${st.bad[0] === "kurt" ? "Kurt keçiye saldırır" : "Keçi lahanayı yer"} — geri dönülüyor` : st.phase === "fb" ? "<b>Harika!</b> Hepsi karşıya geçti" : st.msg || (st.boat ? `Sandalda çiftçi ve <b>${PCX_NM[st.boat]}</b>. Karşıya geç` : "Hepsini <b>karşıya</b> geçir: sandala kimi alacaksın?");
  const scene = `<div style="display:flex;gap:6px;align-items:stretch;justify-content:center">${bank(0)}${river}${bank(1)}</div>`;
  return { info, body: dots + (isLs ? `<div style="display:flex;gap:14px;align-items:center;justify-content:center">${scene}<div style="width:190px">${rule}${ctl}</div></div>` : (showRule ? rule : "") + scene + ctl) }; }
function ppCrossTap(i){ const st = mtState, tr = st.trials[st.ti]; if(st.phase !== "ask") return; const k = tr.items[i]; if(!k) return;
  if(st.boat === k) st.boat = null; else if(st.pos[k] === st.pos.f) st.boat = k; else { st.msg = `${szCap(PCX_NM[k])} öbür kıyıda; çiftçi oraya gitmeli`; renderMtBoard(); return; }
  st.msg = ""; gameSfx("pop"); renderMtBoard(); }
function ppCrossGo(){ const st = mtState; if(!st || st.kind !== "ppcross" || st.phase !== "ask") return; const tr = st.trials[st.ti], from = st.pos.f, to = 1 - from, item = st.boat;
  st.pos.f = to; if(item) st.pos[item] = to; st.boat = null; st.cross++; st.msg = "";
  const d = pcxDanger(st, tr, from); if(d){ st.phase = "bad"; st.bad = d; mtErr(); renderMtBoard(); mtLater(() => { st.pos.f = from; if(item) st.pos[item] = from; st.boat = item; st.cross--; st.bad = null; st.phase = "ask"; renderMtBoard(); }, 1800); return; }
  if(tr.lim && st.cross > tr.lim){ mtErr(); st.msg = `${tr.lim} geçişi aştın; daha kısa bir yol var`; }
  const goal = 1 - tr.start; if(st.pos.f === goal && tr.items.every(k => st.pos[k] === goal)){ st.phase = "fb"; gameSfx("correct"); renderMtBoard(); mtLater(NEW_MT.next, 1500); return; }
  gameSfx("pop"); renderMtBoard(); }
/* KURAL (Ne Yaparsın?, 2026-12-01 f): kullanıcının gönderdiği iki sorun–çözüm resim çifti (top ağaçta kaldı / süt döküldü) ve resimsiz kısa durumlar. Sorun resmine bakıp çözüm resmini seçme,
   çözüm resminden hangi sorunu çözdüğünü bulma (Orta / Zor), sorun resmiyle ya da yalnız durum cümlesiyle numaralı, sesle okunan seçeneklerden en iyi davranışı seçme. Durumlar İki Çözüm'dekilerden farklıdır */
const PP_ND_PIC = [ { s:"ny_top_sorun", c:"ny_top_cozum", g:"yardim", q:"Çocuğun topu ağaçta kaldı.", good:"Bir büyükten yardım istemeli", bad:["Ağaca taş atmalı","Ağlayıp eve gitmeli"] },
  { s:"ny_sut_sorun", c:"ny_sut_cozum", g:"silme", q:"Çocuk sütü masaya döktü.", good:"Bezle silmeli", bad:["Kimseye söylemeden gitmeli","Üstüne oyuncak koymalı"] },
  { s:"ny_yag_sorun", c:"ny_yag_cozum", q:"Yağmur yağıyor, çocuk ıslanıyor.", good:"Şemsiyesini açmalı", bad:["Yağmurda oturup beklemeli","Montunu çıkarmalı"] },
  { s:"ny_bag_sorun", c:"ny_bag_cozum", q:"Çocuğun ayakkabısının bağı çözüldü.", good:"Durup bağcığını bağlamalı", bad:["Koşmaya devam etmeli","Ayakkabısını çıkarıp atmalı"] },
  { s:"ny_kal_sorun", c:"ny_kal_cozum", q:"Çocuğun kaleminin ucu kırıldı.", good:"Kalemtıraşla açmalı", bad:["Kalemi atıp ödevi bırakmalı","Kırık uçla yazmaya çalışmalı"] },
  { s:"ny_ark_sorun", c:"ny_ark_cozum", q:"Arkadaşı düştü, dizi acıyor.", good:"Yanına gidip yardım etmeli", bad:["Ona gülmeli","Görmezden gelip gitmeli"] },   /* 2026-12-01 g: altı sorun–çözüm çifti */
  /* KURAL (resimli havuz dar kalmaz, 2026-12-13 d; kullanıcının gönderdiği resimler): Ne Yaparsın? 6 → 12 sorun–çözüm çifti (SAHNE_IMG). Aynı çözümü gösteren iki çift (g: aynı grup — dökülen süt ve dökülen su, ikisinde de bezle silinir; ağaçtaki top ve yüksek raf, ikisinde de bir büyük yardım eder) bir soruda birbirinin çeldiricisi olmaz */
  { s:"ny_oyun_sorun", c:"ny_oyun_cozum", q:"Odada oyuncaklar her yere dağılmış.", good:"Oyuncakları kutuya toplamalı", bad:["Üstlerine basarak geçmeli","Odadan çıkıp kapıyı kapatmalı"] },
  { s:"ny_su_sorun", c:"ny_su_cozum", g:"silme", q:"Çocuk bardağı devirdi, masaya su döküldü.", good:"Bezle silmeli", bad:["Üstüne peçete koyup gitmeli","Bardağı yeniden doldurmalı"] },
  { s:"ny_boya_sorun", c:"ny_boya_cozum", q:"Çocuğun elleri boya oldu.", good:"Ellerini sabunla yıkamalı", bad:["Ellerini duvara silmeli","Boyalı elle yemek yemeli"] },
  { s:"ny_usu_sorun", c:"ny_usu_cozum", q:"Hava soğuk, çocuk tişörtle titriyor.", good:"Montunu giymeli", bad:["Dondurma yemeli","Tişörtünü de çıkarmalı"] },
  { s:"ny_raf_sorun", c:"ny_raf_cozum", g:"yardim", q:"Çocuk yüksek raftaki kitaba uzanamıyor.", good:"Bir büyükten yardım istemeli", bad:["Rafa tırmanmalı","Kitabı çekip düşürmeli"] },
  { s:"ny_dugme_sorun", c:"ny_dugme_cozum", q:"Çocuğun ceketinin düğmesi koptu.", good:"Düğmeyi saklayıp annesine diktirmeli", bad:["Düğmeyi yere atmalı","Ceketi bir daha giymemeli"] },
  /* 2026-12-31 b: istenen sekiz yeni çift — resimleri pakete eklenince kendiliğinden havuza girer (ppVarMi) */
  /* KURAL (Ne Yaparsın? 12 → 20 çift, 2026-12-31 c; kullanıcının gönderdiği 16 kare): sekiz yeni sorun–çözüm çifti (burun – mendil, karanlık oda – lamba, susuz çiçek – sulama, yerdeki çöp – çöp kutusu, güneş – şapka, aç kedi – mama, boş şişe – musluk, dağınık yatak – toplu yatak) 12. görsel paketindedir (SAHNE_IMG, kare 560 px). Sözler resimdeki sahneye uyar (çöpler parkta: yanlış seçenek "çalıların arasına itmeli"). Yirmi çift, oturum başına en çok altı çift: deste üç oturumdan önce aynı çifti getirmez */
  { s:"ny_burun_sorun", c:"ny_burun_cozum", q:"Çocuğun burnu akıyor.", good:"Mendille silmeli", bad:["Koluna silmeli","Öylece bırakmalı"] },
  { s:"ny_karanlik_sorun", c:"ny_karanlik_cozum", q:"Oda karanlık, çocuk kitabını göremiyor.", good:"Lambayı yakmalı", bad:["Karanlıkta okumaya çalışmalı","Kitabı yere atmalı"] },
  { s:"ny_cicek_sorun", c:"ny_cicek_cozum", q:"Saksıdaki çiçek susuz kalmış, boynunu bükmüş.", good:"Çiçeği sulamalı", bad:["Çiçeği koparmalı","Saksıyı karanlığa koymalı"] },
  { s:"ny_cop_sorun", c:"ny_cop_cozum", q:"Yerde çöpler var.", good:"Çöpleri çöp kutusuna atmalı", bad:["Çöplerin üstünden atlamalı","Çöpleri çalıların arasına itmeli"] },
  { s:"ny_gunes_sorun", c:"ny_gunes_cozum", q:"Güneş çok yakıyor, çocuğun başı açık.", good:"Şapkasını takmalı", bad:["Güneşe bakmalı","Kalın bere takmalı"] },
  { s:"ny_kedi_sorun", c:"ny_kedi_cozum", q:"Kedi acıkmış, boş kabının başında miyavlıyor.", good:"Kabına mama koymalı", bad:["Kediyi kovalamalı","Kabı saklamalı"] },
  { s:"ny_sise_sorun", c:"ny_sise_cozum", q:"Çocuk susamış, su şişesi boş.", good:"Şişesini musluktan doldurmalı", bad:["Şişeyi yere atmalı","Susuz beklemeli"] },
  { s:"ny_yatak_sorun", c:"ny_yatak_cozum", q:"Çocuğun yatağı dağınık kalmış.", good:"Yatağını toplamalı", bad:["Yorganı yere atmalı","Yatağın üstünde zıplamalı"] } ];
const PP_ND_TXT = [ ["Topun yola kaçtı.", "Bir büyüğe söylerim", ["Hemen yola koşarım","Arabaların arasına girerim"]],
  ["Ellerin kirlendi, yemek yiyeceksin.", "Ellerimi yıkarım", ["Elimi tişörtüme silerim","Öyle yerim"]], ["Dışarıda kar yağıyor, çıkacaksın.", "Montumu giyerim", ["Şort giyerim","Terlikle çıkarım"]],
  ["Çorban çok sıcak.", "Biraz bekleyip üflerim", ["Hemen bir kaşık içerim","Tabağı itip dökerim"]], ["Kardeşin ağlıyor.", "Ona ne olduğunu sorarım", ["Ben de ağlarım","Sesimi açıp şarkı söylerim"]],
  ["Bisikletinin lastiği patladı.", "Bir büyükle tamir ederim", ["Patlak lastikle sürerim","Bisikleti atarım"]], ["Dondurman yere düştü.", "Yerdekini çöpe atarım", ["Yerden alıp yerim","Arkadaşımınkini alırım"]],
  ["Parkta anneni göremiyorsun.", "Olduğum yerde durup bir görevliye söylerim", ["Tek başıma eve yürürüm","Tanımadığım birinin arabasına binerim"]], ["Kardeşin kuleni yıktı.", "Kızmadan yeniden kurarım", ["Onun oyuncağını kırarım","Bağırıp ağlarım"]],
  ["Oyuncakların her yere dağıldı, yemek vakti.", "Oyuncakları toplarım", ["Üstlerine basarak geçerim","Kardeşime toplatırım"]], ["Eldivenlerinden biri kayboldu.", "Geldiğim yerlere bakarım", ["Öbür eldiveni de atarım","Elim üşüse de aramam"]],
  ["Ayakkabın çamura battı, eve gireceksin.","Eve girmeden ayakkabımı silerim",["Çamurlu ayakkabıyla halıya basarım","Ayakkabıyı sokağa atarım"]],
  ["Bardağın yere düşüp kırıldı.","Dokunmadan bir büyüğe haber veririm",["Kırıkları elimle toplarım","Üstünden yalınayak geçerim"]],
  ["Sınıfta kalemin bitti.","Arkadaşımdan izin isteyip kalem alırım",["Sormadan birinin kalemini alırım","Yazmayı bırakıp otururum"]],
  ["Çok susadın, şişen boş.","Bir büyükten su isterim",["Yerdeki sudan içerim","Susuz kalıp ağlarım"]],
  ["Oyun oynarken dizin kanadı.","Bir büyüğe gösteririm",["Yarayı toprakla kapatırım","Kimseye söylemem"]],
  ["Yatma vakti geldi ama oyunun bitmedi.","Oyunu yarına bırakırım",["Sabaha kadar oynarım","Bağırıp kapıyı çarparım"]],
  ["Arkadaşın oyuncağını paylaşmak istemiyor.","Başka bir oyuncakla oynarım",["Oyuncağı elinden çekip alırım","Onu iterim"]],
  ["Markette kayboldun.","Kasadaki görevliye söylerim",["Marketten dışarı çıkarım","Tanımadığım biriyle giderim"]],
  ["Kapı çaldı, büyükler başka odada.","Kapıyı açmadan bir büyüğe haber veririm",["Kapıyı hemen açarım","Kim olduğunu sormadan içeri alırım"]],
  ["Suyu masaya döktün.","Bezle silerim",["Öyle bırakıp giderim","Üstüne kitap koyarım"]],
  ["Ödevinde bir soruyu anlamadın.","Öğretmenime ya da bir büyüğe sorarım",["Soruyu karalayıp geçerim","Defteri kapatıp bırakırım"]],
  ["Otobüste oturacak yer yok.","Bir yere sıkıca tutunurum",["Koridorda koşarım","Birini yerinden kaldırırım"]],
  ["Yemek yedin, dişlerin kirlendi.","Dişlerimi fırçalarım",["Üstüne şeker yerim","Ağzımı hiç çalkalamam"]] ];
/* KURAL (Ne Yaparsın? yinelenmez, 2026-12-31 b; kullanıcı — "bu oyunda da görseller ve benzer sorular tekrar ediyor"): (1) resimli çiftler ve yazılı durumlar görülme sırası destesiyle gelir — oturumlar arasında bütün çiftler / durumlar dolaşılmadan aynısı sorulmaz; (2) bir oyunda aynı konudan iki soru olmaz (ağaçtaki top ile yola kaçan top, dökülen süt ile dökülen su, dağılan oyuncaklar … — ppNdTema); (3) çeldirici resimler önce o oyunda soru olmayan ve o oyunda en az kullanılmış çiftlerden seçilir — aynı resim her soruda seçenek olarak dönmez. Yeni çiftler (burun – mendil, karanlık oda – lamba, susuz çiçek – sulama, yerdeki çöp – çöp kutusu, güneş – şapka, aç kedi – mama, boş şişe – musluk, dağınık yatak – toplu yatak) resimleri pakete eklenince kendiliğinden havuza girer */
const PP_ND_TEMA = [[/\btop/i, "top"], [/dök|bardağı devir/, "dokulme"], [/kalem/i, "kalem"], [/[Oo]yuncaklar/, "oyuncak"], [/soğuk|[Kk]ar yağ|titri/, "soguk"], [/[Ee]ller/, "el"], [/düştü, dizi|dizin kan/, "dusme"], [/kayboldun|göremiyorsun/, "kayip"], [/şişe/, "sise"], [/[Kk]ardeşin/, "kardes"], [/çiçe/i, "cicek"], [/yata/i, "yatak"]];
const ppNdTema = (q) => { const m = PP_ND_TEMA.find(([re]) => re.test(q)); return m ? m[1] : q; };
function ppNdTrials(){ const t = yzT(), pre = isPre(), N = YZ_N(), out = [], K = pre ? [2, 3, 3][t] : [3, 3, 4][t], Kt = pre && t === 0 ? 2 : 3, tum = PP_ND_PIC.filter(p => ppVarMi(p.s) && ppVarMi(p.c));
  const kare = (k) => typeof SAHNE_IMG !== "undefined" && !!SAHNE_IMG[k];   /* 2026-12-13 d: yeni çiftler kare (eskiler 3:2) — kare resim aynı yüksekliğe yakın kalsın diye daha dar çizilir */
  const pic = (k, w) => `<div style="width:${kare(k) ? `calc(${w} * .78)` : w};margin:0 auto;border:3px solid #E07B2A;border-radius:14px;overflow:hidden;background:#fff"><img src="${ppSrc(k)}" alt="" draggable="false" style="width:100%;display:block"></div>`;
  const img = (k) => `<img src="${ppSrc(k)}" alt="" draggable="false" style="width:100%;height:100%;object-fit:cover;border-radius:8px;pointer-events:none">`, W1 = K >= 4 ? "min(62vw, calc(var(--zaIH,100vh) * 0.24), 240px, max(96px, calc((var(--zaIH,100vh) - 480px) * 0.67)))" : "min(62vw, calc(var(--zaIH,100vh) * 0.24), 240px)";   /* dört resimli seçenekte kısa ekranda (667 px) uyaran resmi küçülür, açılan yer seçeneklere kalır */
  const nF = Math.min(tum.length, pre ? [3, 2, 2][t] : 2), nR = Math.min(tum.length - nF, pre ? [0, 1, 1][t] : [1, 1, 2][t]), nT = pre ? [1, 1, 2][t] : [1, 2, 2][t];
  const tema = new Set(), sec = (sira, n, f) => { const r = []; for(const x of sira){ if(r.length >= n) break; const th = ppNdTema(f(x)); if(tema.has(th)) continue; tema.add(th); r.push(x); } return r; };
  const P = sec(ppGorSira("nd", tum.map(x => ({ k: x.s, x }))).map(o => o.x), nF + nR + nT, x => x.q), soru = new Set(P), kul = new Map();
  const ayri = (a) => (x) => x !== a && !(a.g && x.g === a.g);   /* aynı çözümlü çift çeldirici olmaz */
  const celd = (a) => { const d = shuffleArray(tum.filter(ayri(a))).sort((x, y) => ((soru.has(x) ? 100 : 0) + (kul.get(x) || 0)) - ((soru.has(y) ? 100 : 0) + (kul.get(y) || 0))).slice(0, K - 1); d.forEach(x => kul.set(x, (kul.get(x) || 0) + 1)); return d; };
  const gor = (k) => () => ppGorIsle("nd", [k]);
  P.slice(0, nF).forEach(a => { const dis = celd(a);
    out.push(qzMake(pic(a.s, W1), [a].concat(dis).map(x => img(x.c)), 0, { raw:true, prompt:"Bu çocuk <b>ne yapmalı</b>?", say: a.q + " Bu çocuk ne yapmalı?", replay:true, ppAns: "p" + a.s, ppTema: ppNdTema(a.q), ppRes: [a.s].concat([a].concat(dis).map(x => x.c)), gorul: gor(a.s) })); });
  P.slice(nF, nF + nR).forEach(b => { const dis = celd(b);
    out.push(qzMake(pic(b.c, W1), [b].concat(dis).map(x => img(x.s)), 0, { raw:true, prompt:"Bu çocuk <b>hangi sorunu</b> çözüyor?", say:"Bu çocuk hangi sorunu çözüyor?", replay:true, ppAns: "r" + b.c, ppTema: ppNdTema(b.q), ppRes: [b.c].concat([b].concat(dis).map(x => x.s)), gorul: gor(b.s) })); });
  P.slice(nF + nR, nF + nR + nT).forEach(c => { const opts = [c.good].concat(shuffleArray(c.bad.slice()).slice(0, Kt - 1));
    out.push(soTextQ(soStory(c.q, `<div style="width:min(46vw, max(calc(var(--zaIH,100vh) * 0.17), calc((100vw - var(--zaIH,100vh)) * .28)), 170px)">${pic(c.s, "100%")}</div>`), `${c.q} Ne yapmalı?`, opts, 0, { prompt:"Ne <b>yapmalı</b>?", ppAns: "t" + c.s, ppTema: ppNdTema(c.q), ppRes: [c.s], gorul: gor(c.s) })); });
  sec(ppGorSira("ndy", PP_ND_TXT.map(x => ({ k: x[0], x }))).map(o => o.x), Math.max(0, N - out.length), x => x[0]).forEach(([q, good, bad]) => { const opts = [good].concat(shuffleArray(bad.slice()).slice(0, Kt - 1));
    out.push(soTextQ(soStory(q), `${q} Ne yaparsın?`, opts, 0, { prompt:"Ne <b>yaparsın</b>?", ppAns: q, ppTema: ppNdTema(q), gorul: () => ppGorIsle("ndy", [q]) })); });
  out.forEach(x => { x.tekil = ["t:" + x.ppTema].concat(x.ppRes ? ["r:" + x.ppRes[0].replace(/_(sorun|cozum)$/, "")] : []); });   /* yerine konan soru aynı konudan / aynı çiftten olmaz (qzTekilCakis) */
  return shuffleArray(out).slice(0, Math.max(N, nF + nR + nT)); }
/* KURAL (Ne Ters Gitti?, 2026-12-01 g; kullanıcının gönderdiği altı saçma resim): resimde ters giden şeye dokunulur (ağaçta balık, kare tekerlekli bisiklet, ters dönmüş şemsiye, karda mayolu çocuk, baş aşağı tablo, tarakla makarna); başka yere dokunmak hata.
   Orta ve Zor'da "Nasıl olmalıydı?" da sorulur (numaralı, sesle okunan seçenekler; 2026-12-31 b'den beri seçenekler baştan görünür — aşağıdaki kural). Dikeyde resim üstte, yatayda resim solda seçenekler sağda */
const PP_NT = [ { k:"nt_balik", r:1.5, hs:[[.43,.15,.34,.34]], what:"Balık ağaçta duruyor.", fix:"Balık suda yüzmeli", bad:["Ağacın yaprakları sararmalı","Bank ağacın altına konmalı"] },
  { k:"nt_bisiklet", r:1.5, hs:[[.12,.45,.28,.43],[.62,.45,.28,.43]], what:"Bisikletin tekerlekleri kare.", fix:"Tekerlekler yuvarlak olmalı", bad:["Bisiklet mavi olmalı","Bisikletin zili olmamalı"] },
  { k:"nt_semsiye", r:1312 / 1199, hs:[[.37,.02,.5,.32]], what:"Şemsiye ters dönmüş, içine yağmur doluyor.", fix:"Şemsiyeyi düz tutmalı", bad:["Çizmelerini çıkarmalı","Su birikintisine oturmalı"] },
  { k:"nt_kar", r:1.5, hs:[[.37,.04,.25,.92]], what:"Kar yağıyor, çocuk mayoyla dondurma yiyor.", fix:"Montunu, botlarını giymeli", bad:["Dondurmayı iki eliyle tutmalı","Bankın üstüne çıkmalı"] },
  { k:"nt_tablo", r:1.5, hs:[[.42,.07,.27,.31]], what:"Tablo baş aşağı asılmış.", fix:"Tablo düz asılmalı", bad:["Koltuk kırmızı olmalı","Çiçekler yere konmalı"] },
  { k:"nt_tarak", r:1.5, hs:[[.17,.38,.31,.19]], what:"Çocuk makarnayı tarakla yiyor.", fix:"Makarnayı çatalla yemeli", bad:["Sütü önce içmeli","Elmayı tabağa koymalı"] },
  /* KURAL (resimli havuz dar kalmaz, 2026-12-13 d; kullanıcının gönderdiği resimler): Ne Ters Gitti? 6 → 14 resim (kare resimler, SAHNE_IMG; Saçmalığı Bul ile ortak). Dokunma alanı ters giden şeyin tamamını kaplar, biraz geniş tutulur; ötekine dokunmak hata. Önce 6 resim 6 – 10 soruluk turun hepsini dolduruyordu */
  { k:"ab_sapka", r:1, hs:[[.45,.76,.32,.22]], what:"Çocuk şapkayı ayağına geçirmiş.", fix:"Şapkayı başına takmalı", bad:["Öbür ayağına da şapka geçirmeli","Ayakkabısını çıkarmalı"] },
  { k:"ab_camasir", r:1, hs:[[.11,.35,.78,.35]], what:"Yağmur yağarken çamaşır asıyor.", fix:"Çamaşırları kuru bir yere asmalı", bad:["Çamaşırları daha sık asmalı","Sepeti yağmurun altına koymalı"] },
  { k:"ab_kopek", r:1, hs:[[.16,.15,.66,.48]], what:"Köpek ağaç dalına tünemiş.", fix:"Köpek yerde durmalı", bad:["Ağacın yaprakları dökülmeli","Köpeğin tasması çıkarılmalı"] },
  { k:"ab_kardan", r:1, hs:[[.52,.19,.46,.74]], what:"Sıcak kumsalda kardan adam duruyor.", fix:"Kardan adam karda, kışın yapılmalı", bad:["Şemsiye kapatılmalı","Top denize atılmalı"] },
  { k:"ab_kitap", r:1, hs:[[.24,.39,.54,.38]], what:"Çocuk kitabı ters tutuyor.", fix:"Kitabı düz tutmalı", bad:["Kitabı kapatmalı","Yere oturmamalı"] },
  { k:"ab_dondurma", r:1, hs:[[.10,.32,.70,.40]], what:"Dondurma tavada pişiriliyor.", fix:"Dondurma soğuk yenmeli", bad:["Ocağın altı kısılmalı","Dondurmaya şeker serpilmeli"] },
  { k:"ab_corap", r:1, hs:[[.04,.33,.26,.42]], what:"Çocuk çorabı eline geçirmiş.", fix:"Çorabı ayağına giymeli", bad:["Öbür eline de çorap geçirmeli","Montunun fermuarını açmalı"] },
  { k:"ab_gemi", r:1, hs:[[.22,.01,.59,.76]], what:"Gemi caddede arabaların arasında gidiyor.", fix:"Gemi denizde yüzmeli", bad:["Arabalar kenara çekilmeli","Ağaçlar budanmalı"] } ];
/* KURAL (Ne Ters Gitti: seçenekler baştan görünür, 2026-12-31 b; kullanıcı — "orta ve zor düzeyde görsele dokunduktan sonra seçenekler ortaya çıkıyor, bunu düzelt; oyunun mantığını denetle"; kararı: "Seçenekler baştan görünsün"): Başlangıç'ta yalnız ters giden şeye dokunulur. Orta'da resim ve "Nasıl olmalıydı?" seçenekleri EN BAŞTAN birlikte durur; dokunma adımı yoktur, doğru seçenek seçilir. Zor'da da seçenekler baştan görünür; çocuk hem ters giden şeye dokunur hem doğru seçeneği seçer — hangi sırayla isterse; ikisi de tamamlanınca soru biter. Tahta bir soru boyunca yeniden boyutlanmaz: resim seçeneklere yer bırakacak boyda başlar ve öyle kalır (önce dokunuştan sonra resim küçülüp seçenekler çıkıyordu). Seçenek sayısı okul öncesi Orta 2, Zor 3; okul sonrası 3. Ters giden şeyin ne olduğu baştan SÖYLENMEZ (çocuk kendisi bulur); kartlar sırayla okunur, her kartta numara + hoparlör şeridi vardır */
function ppWrongTrials(){ const t = yzT(), pre = isPre(), K = t === 0 ? 0 : pre ? [0, 2, 3][t] : 3;
  return ppGorSira("ters", PP_NT.filter(x => ppSrc(x.k))).slice(0, Math.min(YZ_N(), PP_NT.length)).map(x => { const opts = shuffleArray([{ g: x.fix, ok: true }].concat(shuffleArray(x.bad.slice()).slice(0, Math.max(0, K - 1)).map(g => ({ g, ok: false }))));
    return Object.assign({}, x, { fix: K > 0, dokun: t !== 1, gorul: () => ppGorIsle("ters", [x.k]) }, K > 0 ? { opts: opts.map(o => o.g), okuSec: opts.map(o => o.g), ans: opts.findIndex(o => o.ok) } : {}); }); }   /* Başlangıç sorusunda seçenek alanı hiç yoktur (boş seçenek listesi bırakılmaz) */
function ppWrongRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), Hh = yzFit(isLs, H), ts = tabletScale(), showOpts = !!tr.fix, bitti = st.phase === "fb", buldu = !!st.buldu || (bitti && tr.dokun), secti = !!st.secti || bitti;
  const iw = Math.floor(isLs ? Math.min((W - 40) * (showOpts ? .52 : .9), (Hh - 20) * tr.r, 640 * ts) : Math.min(W - 24, (Hh - (showOpts ? (78 + tr.opts.length * 56) * Math.max(1, ts) : 30)) * tr.r, 560 * ts));   /* seçeneklere ayrılan yer tablette ölçekle büyür: tahta ilk çizimde sığar, yeniden çizimde boy değiştirmez */
  const hs = tr.hs.map(([x, y, w, h]) => `<div data-mt="0" style="position:absolute;left:${x * 100}%;top:${y * 100}%;width:${w * 100}%;height:${h * 100}%;border-radius:14px;${buldu || (bitti && !tr.dokun) ? "box-shadow:0 0 0 4px #1E9E5A;background:rgba(30,158,90,.12);" : ""}"></div>`).join("");
  const mark = st.miss ? `<div style="position:absolute;left:${st.miss[0] * 100}%;top:${st.miss[1] * 100}%;transform:translate(-50%,-50%);font-size:34px;font-weight:900;color:#E5484D;pointer-events:none">✗</div>` : "";
  const scene = `<div data-mt="1" style="position:relative;width:${iw}px;margin:0 auto;border:3px solid #E07B2A;border-radius:14px;overflow:hidden;background:#fff;flex:0 0 auto"><img src="${ppSrc(tr.k)}" alt="" draggable="false" style="width:100%;aspect-ratio:${(+tr.r).toFixed(4)};display:block;pointer-events:none">${hs}${mark}</div>`;   /* resmin yeri en-boy oranıyla baştan ayrılır: resim yüklenmeden ölçülen tahta, yüklenince boy değiştirmez (tablette ilk dokunuşta %2 küçülüyordu) */
  const dinle = `<button type="button" class="wm-btn diff" data-mtbtn="ppw-say" aria-label="Bir daha dinle" style="flex:0 0 auto;width:44px;height:40px;padding:0;margin:0 0 0 auto">🔊</button>`;
  const opts = showOpts ? `<div style="display:flex;flex-direction:column;gap:8px;${isLs ? "flex:1 1 auto;max-width:340px" : "margin-top:10px"}"><div style="display:flex;align-items:center;gap:8px"><b style="font-size:15px;color:#1F3A5C">Nasıl olmalıydı?</b>${dinle}</div>${tr.opts.map((o, i) => { const mk = secti ? (i === tr.ans ? "box-shadow:0 0 0 4px #1E9E5A;" : "") : st.bad === i ? "box-shadow:0 0 0 4px #E5484D;" : "";
    return `<div data-mt="${10 + i}" class="wm-pic" style="display:flex;align-items:center;gap:8px;padding:8px 10px;min-height:44px;text-align:left;${mk}">${soSerit(i, "#E07B2A")}<span style="font-size:15px;font-weight:700;line-height:1.25;min-width:0;flex:1 1 auto">${o}</span></div>`; }).join("")}</div>` : "";
  const tik = (on) => `<span style="display:inline-block;width:1.15em;line-height:1;text-align:center;font-weight:900;color:${on ? "#1E9E5A" : "#AEB8C4"}">${on ? "✓" : "○"}</span>`;   /* işaretin yeri baştan ayrılır: başlık satırı adım tamamlanınca boy değiştirmez (tablette tahta %2 küçülüyordu) */
  const info = bitti ? "<b>Harika!</b>" : !tr.fix ? (st.miss ? "Orası değil; resme bir daha bak" : "Resimde <b>ters giden</b> ne? Ona dokun") : !tr.dokun ? (st.ipucu ? "Resme değil, <b>doğru seçeneğe</b> dokun" : "Resimde bir şey ters gitmiş. <b>Nasıl olmalıydı?</b>") : `${tik(buldu)}Ters gidene <b>dokun</b> · ${tik(secti)}nasıl olmalıydı, <b>seç</b>`;
  return { info, body: dots + (isLs && showOpts ? `<div style="display:flex;gap:14px;align-items:center;justify-content:center">${scene}${opts}</div>` : scene + opts) }; }
const PPW_SOZ = { 1:"Resimde bir şey ters gitmiş. Nasıl olmalıydı?", 2:"Ters giden şeye dokun. Nasıl olması gerektiğini de seç." };
function ppWrongSay(st, force){ const tr = st.trials[st.ti], ti = st.ti, soz = PPW_SOZ[tr.dokun ? 2 : 1]; try{ saySeq((force ? [soz] : zaSayNew([soz])).concat(tr.opts.map((o, i) => `${SO_ORD[i]}: ${o}`)), 0.85, () => mtState === st && st.ti === ti && st.phase === "tap", 380); }catch(e){} }
function ppWrongBitir(st){ st.phase = "fb"; st.bad = null; st.miss = null; gameSfx("correct"); renderMtBoard(); mtLater(NEW_MT.next, 1100); }
function ppWrongTap(i, ev){ const st = mtState, tr = st.trials[st.ti]; if(st.phase !== "tap") return;
  if(i === 0 || i === 1){ if(!tr.dokun){ if(!st.ipucu){ st.ipucu = true; renderMtBoard(); } return; }   /* Orta: resme dokunmak hata sayılmaz; başlık çocuğu seçeneklere yöneltir */ if(st.buldu) return;
    if(i === 0){ st.miss = null; st.buldu = true; if(!tr.fix || st.secti){ ppWrongBitir(st); return; } gameSfx("pop"); renderMtBoard(); return; }
    let mx = .5, my = .5; try{ const b = document.querySelector('#board [data-mt="1"]').getBoundingClientRect(), e = ev || window.event, p = e && (e.changedTouches ? e.changedTouches[0] : e); if(p && p.clientX != null){ mx = (p.clientX - b.left) / b.width; my = (p.clientY - b.top) / b.height; } }catch(e){} st.miss = [mx, my]; mtErr(); renderMtBoard(); return; }
  if(tr.fix && i >= 10 && !st.secti){ const k = i - 10; if(k === tr.ans){ st.secti = true; st.bad = null; if(!tr.dokun || st.buldu){ ppWrongBitir(st); return; } gameSfx("pop"); renderMtBoard(); } else { st.bad = k; mtErr(); renderMtBoard(); } } }
const PP_QUIZ = { "pp-whatdo": ppNdTrials, "pp-visit": ppVsTrials, "pp-bag": ppBagTrials, "pp-day": ppDayTrials, "pp-time": ppTimeTrials, "pp-strat": ppStratTrials, "pp-half": ppHalfTrials, "pp-door": ppDoorTrials, "pp-missing": ppMisTrials, "pp-road": ppRoadTrials, "pp-logic": ppLgTrials, "pp-frog": ppFrogTrials, "pp-rule": ppRuleTrials, "pp-maze2": ppMzTrials, "pp-route": ppRtTrials, "pp-uses": ppUseTrials, "pp-goal": ppGoalTrials, "pp-steps": ppStepsTrials };
Object.assign(QZ, Object.fromEntries(Object.entries(PP_QUIZ).map(([id, f]) => [id, () => f()])));
Object.assign(NEW_MT.build, Object.fromEntries(Object.entries(PP_QUIZ).map(([id, f]) => [id, () => { mtState = { kind:"quiz", qid:id, trials: f(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; }])));
if(!NEW_MT_KINDS.includes("ppbook")) NEW_MT_KINDS.push("ppbook"); if(!MT_UNIQ_IDS.includes("pp-books")) MT_UNIQ_IDS.push("pp-books");
NEW_MT.build["pp-books"] = () => { mtState = { kind:"ppbook", trials: ppBkTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; };
NEW_MT.start.ppbook = function(){ const st = mtState, tr = st.trials[st.ti]; st.phase = "input"; st.cur = tr.start.map(r => r.slice()); st.sel = null; st.mv = 0; st.bad = null; st.okk = false; renderMtBoard(); };
NEW_MT.tap.ppbook = ppBkTap; SZ_RENDER.ppbook = ppBkRender;
if(!NEW_MT_KINDS.includes("ppjug")) NEW_MT_KINDS.push("ppjug"); if(!MT_UNIQ_IDS.includes("pp-jugs")) MT_UNIQ_IDS.push("pp-jugs");
NEW_MT.build["pp-jugs"] = () => { mtState = { kind:"ppjug", trials: ppJugTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; };
NEW_MT.start.ppjug = function(){ const st = mtState, tr = st.trials[st.ti]; st.phase = "input"; st.cur = tr.caps.map(() => 0); st.sel = null; st.mv = 0; st.bad = null; st.okk = false; renderMtBoard(); };
["pp-uses","pp-goal","pp-steps","pp-whatdo"].forEach(id => QZ_SPREAD_SKIP.add(id));   /* numaralı yazılı seçenekler sesle okunan sırada kalır (Sosyal Biliş'teki gibi) */
["pptwo","ppsure"].forEach(k => { if(!NEW_MT_KINDS.includes(k)) NEW_MT_KINDS.push(k); });
NEW_MT.build["pp-two"] = () => { mtState = { kind:"pptwo", trials: ppTwoTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; };
NEW_MT.build["pp-sure"] = () => { mtState = { kind:"ppsure", trials: ppSureTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; };
NEW_MT.start.pptwo = function(){ const st = mtState, tr = st.trials[st.ti]; st.phase = "ask"; st.got = []; st.bad = null; renderMtBoard(); if(tr.gorul && !tr._gorulDu && timerRunning){ tr._gorulDu = true; try{ tr.gorul(); }catch(e){} } if(isPre()) ppTwoSay(st); else try{ const s = zaSayNew([tr.q, "Bu sorunu çözmenin iki yolunu bul."]).join(" "); if(s) speakText(s); }catch(e){} };
/* KURAL (İki Çözüm okul öncesi sesli kartlar, 2026-12-03; kullanıcı kararı "Kartlar sesli okunsun"): okul öncesinde soru ve dört kart sırayla sesli okunur ("Birinci: …"), kartlar numaralıdır, sorunun yanında tekrar dinleme düğmesi vardır — okuma bilmeyen çocuk Zihin Adaları'nda da tek başına oynayabilir */
function ppTwoSay(st, force){ const tr = st.trials[st.ti], ti = st.ti; try{ saySeq([[tr.q].concat(force ? ["Bu sorunu çözmenin iki yolunu bul."] : zaSayNew(["Bu sorunu çözmenin iki yolunu bul."])).join(" ")].concat(tr.cards.map((c, i) => `${SO_ORD[i]}: ${c.g}`)), 0.85, () => mtState === st && st.ti === ti && st.phase === "ask", 380); }catch(e){} }
NEW_MT.btn["pp2-say"] = () => { const st = mtState; if(st && st.kind === "pptwo") ppTwoSay(st, true); };
NEW_MT.start.ppsure = function(){ const st = mtState, tr = st.trials[st.ti], ti = st.ti; st.phase = "look"; st.pick = null; st.cf = 0; renderMtBoard(); mtLater(() => { if(mtState === st && st.ti === ti && st.phase === "look"){ st.phase = "pick"; renderMtBoard(); } }, tr.ms); };
NEW_MT.tap.pptwo = ppTwoTap; NEW_MT.tap.ppsure = ppSureTap; SZ_RENDER.pptwo = ppTwoRender; SZ_RENDER.ppsure = ppSureRender; [1, 2, 3].forEach(v => { NEW_MT.btn["pps-" + v] = ppSureBtn(v); });
NEW_MT.tap.ppjug = ppJugTap; SZ_RENDER.ppjug = ppJugRender; [0, 1, 2].forEach(i => { NEW_MT.btn["ppj-f-" + i] = ppJugBtn("f", i); NEW_MT.btn["ppj-e-" + i] = ppJugBtn("e", i); });
if(!NEW_MT_KINDS.includes("ppcross")) NEW_MT_KINDS.push("ppcross"); if(!MT_UNIQ_IDS.includes("pp-cross")) MT_UNIQ_IDS.push("pp-cross");
NEW_MT.build["pp-cross"] = () => { mtState = { kind:"ppcross", trials: ppCrossTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; };
NEW_MT.start.ppcross = function(){ const st = mtState, tr = st.trials[st.ti], s = tr.start; st.pos = { f: s }; tr.items.forEach(k => { st.pos[k] = s; }); st.boat = null; st.cross = 0; st.msg = ""; st.bad = null; st.phase = "ask"; renderMtBoard();
  try{ speakText(st.ti === 0 ? `Çiftçi ${tr.items.map(k => PCX_ACC[k]).join(", ").replace(/, ([^,]*)$/, " ve $1")} karşıya geçirecek. Sandala çiftçiyle birlikte yalnız biri sığar. Çiftçi yokken ${tr.items.length === 3 ? "kurt keçiye saldırır, " : ""}keçi lahanayı yer.` : "Şimdi öbür kıyıdan başla."); }catch(e){} };
NEW_MT.tap.ppcross = ppCrossTap; SZ_RENDER.ppcross = ppCrossRender; NEW_MT.btn["pcx-go"] = ppCrossGo;
if(!NEW_MT_KINDS.includes("ppwrong")) NEW_MT_KINDS.push("ppwrong"); if(!MT_UNIQ_IDS.includes("pp-wrong")) MT_UNIQ_IDS.push("pp-wrong");
NEW_MT.build["pp-wrong"] = () => { mtState = { kind:"ppwrong", trials: ppWrongTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; };
NEW_MT.start.ppwrong = function(){ const st = mtState, tr = st.trials[st.ti]; st.phase = "tap"; st.miss = null; st.bad = null; st.buldu = false; st.secti = false; st.ipucu = false; renderMtBoard(); try{ if(tr.fix) ppWrongSay(st); else if(zaSayOnce("Resimde ters giden ne? Ona dokun.")) speakText("Resimde ters giden ne? Ona dokun."); }catch(e){} if(tr.gorul && !tr._gorulDu && timerRunning){ tr._gorulDu = true; try{ tr.gorul(); }catch(e){} } };
NEW_MT.btn["ppw-say"] = () => { const st = mtState; if(st && st.kind === "ppwrong" && st.phase === "tap") ppWrongSay(st, true); };
NEW_MT.tap.ppwrong = ppWrongTap; SZ_RENDER.ppwrong = ppWrongRender;
const PP_EX = [ ["pp-cross", "Karşıya Geçir", "Hepsini Geçir", 12, true], ["pp-whatdo", "Ne Yaparsın?", "Ne Yapmalı?", 7],   /* 2026-12-01 f */ ["pp-wrong", "Ne Ters Gitti?", "Yanlışı Bul", 7],   /* 2026-12-01 g */
  ["pp-uses", "Elinde Ne Var?", "İşe Yarayanı Bul", 7], ["pp-two", "İki Çözüm", "İki Yol Bul", 8], ["pp-goal", "Hedef Koy", "Hedefi Seç", 7], ["pp-sure", "Ne Kadar Emindin?", "Emin misin?", 7, true], ["pp-steps", "Adımları İşaretle", "Atlanan Adım", 8],   /* 2026-12-01 e */
  ["pp-books", "Kitapları Diz", "Rafları Düzenle", 10], ["pp-jugs", "Sürahi Bulmacası", "Suyu Ölç", 10, true], ["pp-visit", "Hepsine Bir Kez", "Yolu Planla", 9], ["pp-bag", "Çantayı Hazırla", "Hazır Çantayı Bul", 7], ["pp-day", "Günü Planla", "Saati Hesapla", 9, true],
  ["pp-time", "Süre Kontrolü", "Süreye Sığdır", 8], ["pp-strat", "Strateji Seç", "En İyi Yolu Seç", 7, true], ["pp-half", "Yarım İşi Bitir", "Kaldığın Yeri Bul", 7], ["pp-maze2", "İki Hedefli Labirent", "Yolu Seç", 8], ["pp-route", "Alışveriş Rotası", "Sırayı Planla", 9], ["pp-door", "Hangi Kapının Arkasında?", "İpuçlarını Birleştir", 9], ["pp-missing", "Eksik Malzeme", "Eksiği Bul", 7],
  ["pp-road", "Yol Kapalı", "Açık Yolu Bul", 8], ["pp-logic", "Mantık Kapıları", "Kapıyı Aç", 9, true], ["pp-frog", "Kaç Hamlede Biter?", "Önceden Hesapla", 8], ["pp-rule", "Kuralı Koru", "Kuralı Denetle", 8] ];
PP_EX.forEach(([id, label, st, sf, postOnly]) => { if(EXERCISES.some(e => e.id === id)) return;
  EXERCISES.push({ id, readingLevel: postOnly ? ["post"] : ["pre","post"], label, isMt: true, attrs: [], speedFactor: sf,   /* yeni çalışma (2026-11-30, Planlama ve Problem Çözme) */
    isDone: () => !!mtState && mtState.phase === "done", randomItem: () => ({}), stages: [ { label: st, instruction: () => ``, example: () => `` } ] }); });
if(!CATEGORIES.some(c => c.id === PP_CAT)) CATEGORIES.push({
  id: PP_CAT, readingLevel:["pre","post"], label:"Planlama ve Problem Çözme", sub:"Planlama · Problem Çözme · Kendini Denetleme", hidden: PP_HIDDEN,
  purpose:"Bir işe başlamadan önce adımları sıraya koyma, en kısa ve doğru yolu seçme, ipuçlarını birleştirerek sorun çözme ve yaptığı işin kurala uyup uymadığını kendi kendine denetleme becerisini çalıştırır.",
  color:"#E07B2A", group:"Planlama",
  exerciseIds:["pp-door","pp-books","pp-uses","pp-maze2","pp-time","pp-cross","pp-frog","pp-steps","pp-missing","pp-visit","pp-two","pp-route","pp-half","pp-whatdo","pp-rule","pp-wrong","pp-goal","pp-bag","pp-road","pp-strat","pp-sure","pp-day","pp-logic","pp-jugs"],
  exerciseGroups:[["Planlama", ["pp-books","pp-maze2","pp-cross","pp-visit","pp-route","pp-bag","pp-day","pp-jugs"]], ["Problem Çözme", ["pp-door","pp-whatdo","pp-missing","pp-wrong","pp-road","pp-logic","pp-uses","pp-two"]], ["Kendini Denetleme", ["pp-time","pp-frog","pp-half","pp-rule","pp-strat","pp-goal","pp-sure","pp-steps"]]] });
CATEGORY_IMPACT[PP_CAT] = { good:"Bir işe başlamadan önce düşünür, adımları sıraya koyar; sorun çıktığında başka yol arar ve işini kendi kendine denetler.",
  watch:"Düşünmeden başlayıp yarıda kalabilir, sorun çıkınca başka yol bulmakta ya da yaptığı işteki hatayı fark etmekte zorlanabilir." };
DEV_REASON[PP_CAT] = "Planlı ve denetimli çalışmayı destekler";
const _ppCatIcon0 = categoryIconSVG;
categoryIconSVG = function(id, color){ if(id === PP_CAT){ const s = `stroke="${color}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"`;   /* KURAL (Planlama ve Problem Çözme simgesi, 2026-11-30): bayrağa varan kıvrımlı yol — çizgi simge */
  return `<svg viewBox="0 0 100 100"><path d="M18 84C18 60 46 66 46 48S74 34 74 20" ${s}/><circle cx="18" cy="84" r="7" fill="${color}"/><path d="M74 20V6M74 6L90 12L74 18" ${s} fill="${color}33"/></svg>`; } return _ppCatIcon0(id, color); };
const PQ = (s) => s;
Object.assign(INSTR_SHORT, {
  "pp-jugs":   [() => PQ("Musluktan doldur, lavaboya boşalt ya da bir sürahiden diğerine dök (önce dökeceğin sürahiye, sonra öbürüne dokun). Bir sürahide tam hedef kadar su kalsın.")],
  "pp-books":  [() => PQ("Üstteki örneğe bak. Yalnız en sağdaki kitabı alabilirsin: önce kitabın rafına, sonra götüreceğin rafa dokun. Örnekteki dizilişi en az hamlede kur.")],
  "pp-visit":  [() => PQ("Arı bütün çiçeklere konmalı, hiçbirine iki kez konmamalı. Yolları incele, doğru yola dokun.")],
  "pp-bag":    [() => PQ("Nereye gidiyoruz? Gereken her şey içinde olan, fazlası ya da eksiği olmayan çantayı bul.")],
  "pp-day":    [() => PQ("Saatleri ve işlerin ne kadar sürdüğünü düşün. Doğru saate dokun.")],
  "pp-time":   [() => PQ("Mavi kareler zamanın; turuncu kareler işin ne kadar süreceği. Soruyu dinle, doğru olana dokun.")],   /* Süre Kontrolü çeşitliliği kuralı: soru türleri değiştiği için yönerge tek türe ("sığan işi bul") bağlı kalmaz */
  "pp-uses":   [() => PQ(isPre() ? "Bir sorun var. Elindeki eşyalardan hangisi işine yarar? Ona dokun." : "Elinde bir eşya var. Bu eşya asıl işinden başka ne için kullanılabilir? Doğru cevaba dokun.")],   /* KURAL (Planlama yönergeleri döneme uyar, 2026-12-03; Planlama ve Problem Çözme denetimi): okul öncesi yönergesi okul sonrası görevini anlatmaz; okul öncesinde "oku" yerine "dinle" denir (Kuralı Koru, İki Çözüm) */
  "pp-two":    [() => PQ(isPre() ? "Sorunu dinle. Kartlardan ikisi sorunu çözer. İki çözümü de bul ve onlara dokun." : "Sorunu oku. Kartlardan ikisi sorunu çözer. İki çözümü de bul ve onlara dokun.")],
  "pp-goal":   [() => PQ(isPre() ? "Hedef kaç yıldız? Yıldızlara bak, soruyu dinle ve doğru olana dokun." : "Hedefe ne kadar kaldı? Ya da hangisi iyi bir hedef: ne çok kolay ne de olmayacak kadar zor olan.")],
  "pp-sure":   [() => PQ("Kutulara iyi bak, hangisinde daha çok nokta vardı? Seç; sonra ne kadar emin olduğunu söyle.")],
  "pp-steps":  [() => PQ("Bir işin adımları anlatılıyor ama bir adım atlanmış. Hangi adım atlandı? Ona dokun.")],
  "pp-cross":  [() => PQ("Çiftçi hepsini karşı kıyıya geçirecek. Sandala çiftçiyle birlikte yalnız biri sığar. Çiftçi yokken kurt keçiye saldırır, keçi lahanayı yer. Sandala alacağına dokun, sonra Karşıya geç'e bas.")],
  "pp-wrong":  [() => PQ("Resme iyi bak: bir şey ters gitmiş. Ters gideni bul ya da nasıl olması gerektiğini seç.")],
  "pp-whatdo": [() => PQ("Bir sorun var. Resme bak ya da durumu dinle. En iyi ne yapılır? Ona dokun.")],
  "pp-strat":  [() => PQ("Durumu oku. Bu durumda en iyi yol hangisi? Ona dokun.")],
  "pp-half":   [() => PQ("Plan kartında boncukların sırası var. Yaptığın kısmı plana göre denetle ve sıradaki boncuğa dokun.")],
  "pp-maze2":  [() => PQ("Çocuk önce anahtarı almalı, sonra kapıya gitmeli. Yolları incele, doğru yola dokun.")],
  "pp-route":  [() => PQ("Haritada ev ve dükkânlar var. Hangi sırayla gidersen en az yürürsün? O sıraya dokun.")],
  "pp-door":   [() => PQ("İpuçlarını dinle ve hepsini birlikte düşün. Hayvan hangi kapının arkasında? O kapıya dokun.")],
  "pp-missing":[() => PQ("Yapacağımız iş için masada bir şey eksik. Eksik olanı bul ve ona dokun.")],
  "pp-road":   [() => { let iki = false; try{ iki = PP_RD[isPre() ? "pre" : "post"].mode[currentCombo().t] === "two"; }catch(e){} return PQ(iki ? "Bazı sokaklar kapalı. Renkli yollara bak; kapalı sokaktan geçmeyen yolu seç." : "Bir sokak kapalı. Renkli yollara bak; kapalı sokaktan geçmeyen yolu seç."); }],
  "pp-logic":  [() => PQ("Kapıların üstünde hangi anahtarlarla açıldıkları yazıyor. Çantandaki anahtarlarla açılan kapıyı bul.")],
  "pp-frog":   [() => PQ("Kurbağa her seferinde aynı sayıda taş atlar. Çiçeğe kaç zıplamada varır? Önce hesapla, sonra dokun.")],
  "pp-rule":   [() => PQ(isPre() ? "Kuralı dinle. Sıraları tek tek denetle ve kurala uyan sırayı seç." : "Kuralı oku. Sıraları tek tek denetle ve kurala uyan sırayı seç.")] });
Object.assign(STRATEGIES, {
  "pp-jugs":[0, "Küçüğü Kullan", "Büyük sürahiyi doldur, küçüğe dök; büyükte kalan suya bak."],
  "pp-books":[0, "Önce Düşün", "Kitaplara dokunmadan önce hangi kitabın nereye gideceğini kafanda dene."], "pp-visit":[0, "Çiçekleri Say", "Yolun geçtiği çiçekleri say; her çiçek bir kez sayılmalı."],
  "pp-bag":[0, "Tek Tek Bak", "Gereken her eşyayı çantada ara; fazlası ya da eksiği olmasın."], "pp-day":[0, "Saati İlerlet", "Başlama saatinden işin süresi kadar ileri say."],
  "pp-time":[0, "Kareleri Say", "İşlerin karelerini topla; zamanın karelerinden fazla olmamalı."], "pp-uses":[0, "İşini Düşün", "Eşya ne işe yarar? Sorunda ne gerekiyor?"], "pp-two":[0, "Güvenli mi?", "Bir çözüm hem işe yaramalı hem kimseyi üzmemeli."], "pp-goal":[0, "Biraz Fazlası", "İyi hedef, dün yaptığından biraz fazlasıdır."],
  "pp-sure":[0, "Dürüst Ol", "Emin değilsen \"emin değilim\" demek de iyidir."], "pp-cross":[0, "Tehlikeyi Düşün", "Geçmeden önce bak: geride kalanlar yalnız kalınca ne olur?"], "pp-wrong":[0, "Gerçekte Böyle mi?", "Resimdeki her şeye tek tek bak: gerçek hayatta böyle olur mu?"], "pp-whatdo":[0, "Sonra Ne Olur?", "Her seçeneği yaparsan sonra ne olur? Sorunu çözen ve kimseye zarar vermeyeni seç."], "pp-steps":[0, "Sırayla Say", "Adımları parmağınla say: hangisi anlatılmadı?"],
  "pp-strat":[0, "Sonucu Düşün", "Her yolu seçersen ne olur? En az sorun çıkaranı seç."],
  "pp-half":[0, "Yan Yana Koy", "Yaptığın her boncuğu plandakiyle tek tek eşleştir; ilk boşta kalan sıradakidir."],
  "pp-maze2":[0, "Önce Anahtar", "Yolun anahtardan geçip geçmediğine, sonra kapıya varıp varmadığına bak."], "pp-route":[0, "Yakından Başla", "Önce eve en yakın dükkâna git, sonra sıradakine."],
  "pp-door":[0, "Ele, Kalanı Bul", "Her ipucuyla olamayacak kapıları ele; geriye kalan kapı cevaptır."], "pp-missing":[0, "Gerekenleri Say", "Bu iş için neler gerekir? Masadakilerle karşılaştır."],
  "pp-road":[0, "Kapalıyı İzle", "Her renkli yolu parmağınla izle; bariyerden geçiyorsa o yol olmaz."], "pp-logic":[0, "Koşulu Oku", "VE iki anahtar ister, YA DA biri yeter, OLMADAN o anahtar olmamalı."],
  "pp-frog":[0, "Atlayarak Say", "Kurbağanın atladığı taşları gruplar hâlinde say."], "pp-rule":[0, "Yan Yana Denetle", "Her iki komşu daire kurala uyuyor mu? Tek tek bak."] });
Object.assign(SZ_ICONS, {
  "pp-jugs": `<path d="M16 30V80Q16 86 22 86H40Q46 86 46 80V30" fill="#F2F8FC" ${SZ_IC_S}/><path d="M18 60H44V80Q44 84 40 84H22Q18 84 18 80Z" fill="#4FA3E0"/><path d="M56 46V80Q56 86 62 86H80Q86 86 86 80V46" fill="#F2F8FC" ${SZ_IC_S}/><path d="M58 72H84V80Q84 84 80 84H62Q58 84 58 80Z" fill="#4FA3E0"/><path d="M40 20Q52 10 62 30" fill="none" stroke="#4FA3E0" stroke-width="4" stroke-dasharray="4 4"/>`,
  "pp-books": `<path d="M10 80H90" ${SZ_IC_S} stroke-width="6"/><rect x="16" y="34" width="13" height="44" rx="2" fill="#E5484D" ${SZ_IC_S} stroke-width="2"/><rect x="32" y="34" width="13" height="44" rx="2" fill="#2F6FDE" ${SZ_IC_S} stroke-width="2"/><rect x="66" y="20" width="13" height="44" rx="2" fill="#F5B700" ${SZ_IC_S} stroke-width="2"/><path d="M56 42Q62 30 70 20" fill="none" ${SZ_IC_S} stroke-dasharray="4 3"/>`,
  "pp-visit": `<rect x="12" y="12" width="76" height="76" rx="6" fill="#F4FAEF" ${SZ_IC_S}/><path d="M26 74V50H50V26H74" fill="none" stroke="#E5487B" stroke-width="5" stroke-linejoin="round"/><circle cx="26" cy="74" r="7" fill="#F5B700" ${SZ_IC_S} stroke-width="2"/><circle cx="50" cy="52" r="8" fill="#E5484D" ${SZ_IC_S} stroke-width="2"/><circle cx="50" cy="52" r="3" fill="#F5B700"/><circle cx="74" cy="28" r="8" fill="#E5484D" ${SZ_IC_S} stroke-width="2"/><circle cx="74" cy="28" r="3" fill="#F5B700"/>`,
  "pp-bag": `<path d="M38 26Q38 14 50 14Q62 14 62 26" fill="none" ${SZ_IC_S} stroke-width="5"/><rect x="22" y="26" width="56" height="58" rx="12" fill="#FCE9C8" ${SZ_IC_S}/><path d="M40 52L48 60L62 44" fill="none" stroke="#2E9E4F" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
  "pp-day": `<circle cx="50" cy="50" r="34" fill="#fff" ${SZ_IC_S}/><path d="M50 50V28M50 50L66 58" ${SZ_IC_S} stroke-width="5"/><circle cx="50" cy="50" r="4" fill="#2A2340"/><path d="M84 50A34 34 0 0 0 50 16" fill="none" stroke="#F28C28" stroke-width="7" stroke-linecap="round"/>`,
  "pp-time": `<path d="M34 16H66M34 84H66M36 16Q36 40 50 50Q36 60 36 84M64 16Q64 40 50 50Q64 60 64 84" fill="#EAF4FF" ${SZ_IC_S}/><path d="M42 76Q50 64 58 76Z" fill="#F5A524"/>`,
  "pp-uses": `<rect x="18" y="40" width="40" height="40" rx="4" fill="#9FC6F0" ${SZ_IC_S} stroke-width="3"/><path d="M62 40L86 28M62 52H88M62 64L86 76" ${SZ_IC_S} stroke-width="4"/><circle cx="38" cy="26" r="10" fill="#F5B700" ${SZ_IC_S} stroke-width="2"/>`,
  "pp-two": `<rect x="8" y="20" width="38" height="28" rx="5" fill="#BDECCB" ${SZ_IC_S} stroke-width="3"/><rect x="54" y="20" width="38" height="28" rx="5" fill="#fff" ${SZ_IC_S} stroke-width="3"/><rect x="8" y="56" width="38" height="28" rx="5" fill="#fff" ${SZ_IC_S} stroke-width="3"/><rect x="54" y="56" width="38" height="28" rx="5" fill="#BDECCB" ${SZ_IC_S} stroke-width="3"/>`,
  "pp-goal": `<circle cx="50" cy="50" r="36" fill="#fff" ${SZ_IC_S} stroke-width="4"/><circle cx="50" cy="50" r="22" fill="#F6C79B" ${SZ_IC_S} stroke-width="3"/><circle cx="50" cy="50" r="8" fill="#E07B2A"/>`,
  "pp-sure": `<rect x="10" y="22" width="34" height="34" rx="4" fill="#fff" ${SZ_IC_S} stroke-width="3"/><rect x="56" y="22" width="34" height="34" rx="4" fill="#fff" ${SZ_IC_S} stroke-width="3"/><path d="M28 76Q50 92 72 76" fill="none" ${SZ_IC_S} stroke-width="5"/><circle cx="22" cy="34" r="4" fill="#E07B2A"/><circle cx="66" cy="34" r="4" fill="#E07B2A"/><circle cx="78" cy="44" r="4" fill="#E07B2A"/>`,
  "pp-cross": `<rect x="4" y="10" width="92" height="18" rx="5" fill="#9ED987"/><rect x="4" y="30" width="92" height="40" rx="6" fill="#5BB8F0"/><rect x="4" y="72" width="92" height="18" rx="5" fill="#9ED987"/><path d="M28 54H72L64 64H36Z" fill="#E5484D" ${SZ_IC_S} stroke-width="2"/><path d="M50 54V36L62 48H50" fill="#fff" ${SZ_IC_S} stroke-width="2"/>`,
  "pp-wrong": `<rect x="10" y="16" width="80" height="60" rx="8" fill="#fff" ${SZ_IC_S}/><path d="M40 36Q50 26 60 36Q50 46 40 36Z" fill="#F2A24A" ${SZ_IC_S} stroke-width="2"/><path d="M26 64H74" ${SZ_IC_S} stroke-width="4"/><circle cx="72" cy="78" r="12" fill="#E5484D"/><path d="M67 73L77 83M77 73L67 83" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  "pp-whatdo": `<circle cx="30" cy="38" r="16" fill="#FFE3B8" ${SZ_IC_S}/><path d="M24 34h0M36 34h0" ${SZ_IC_S} stroke-width="5"/><path d="M24 46Q30 42 36 46" fill="none" ${SZ_IC_S}/><path d="M54 30H90V58H70L62 66V58H54Z" fill="#fff" ${SZ_IC_S}/><text x="72" y="51" text-anchor="middle" font-size="20" font-weight="900" fill="#E07B2A">?</text><path d="M16 82H44" ${SZ_IC_S} stroke-width="5"/>`,
  "pp-steps": `<path d="M18 22H82M18 42H82M18 62H82M18 82H82" ${SZ_IC_S} stroke-width="4"/><path d="M8 18l4 4 6-8M8 38l4 4 6-8M8 78l4 4 6-8" stroke="#1E9E5A" stroke-width="4" fill="none"/><circle cx="12" cy="62" r="5" fill="#E5484D"/>`,
  "pp-strat": `<path d="M50 84V54M50 54L26 30M50 54L74 30" ${SZ_IC_S} stroke-width="6"/><circle cx="26" cy="26" r="9" fill="#E5484D" ${SZ_IC_S} stroke-width="2"/><circle cx="74" cy="26" r="9" fill="#2E9E4F" ${SZ_IC_S} stroke-width="2"/><path d="M69 26L73 30L80 22" stroke="#fff" stroke-width="3" fill="none"/>`,
  "pp-half": `<rect x="10" y="18" width="80" height="22" rx="6" fill="#fff" stroke="#F5A524" stroke-width="4"/>${[0, 1, 2, 3].map(i => `<circle cx="${22 + i * 19}" cy="29" r="6" fill="${["#E5484D","#2F6FDE","#2E9E4F","#F5B700"][i]}"/>`).join("")}<path d="M10 66H90" stroke="#8D6E63" stroke-width="3"/>${[0, 1].map(i => `<circle cx="${22 + i * 19}" cy="66" r="8" fill="${["#E5484D","#2F6FDE"][i]}" ${SZ_IC_S} stroke-width="2"/>`).join("")}<circle cx="60" cy="66" r="8" fill="#fff" stroke="#B35C00" stroke-width="3" stroke-dasharray="3 3"/>`,
  "pp-maze2": `<rect x="14" y="14" width="72" height="72" rx="6" fill="#FFFDF7" ${SZ_IC_S}/><path d="M38 14V50M62 50V86M14 62H40" ${SZ_IC_S} stroke-width="6"/><circle cx="26" cy="26" r="7" fill="#3FA34D"/><circle cx="74" cy="26" r="6" fill="#F5B700"/><rect x="68" y="66" width="12" height="16" rx="2" fill="#2F6FDE"/>`,
  "pp-route": `<path d="M14 30H86M14 70H86M30 14V86M70 14V86" stroke="#C5CFDA" stroke-width="8"/><path d="M30 70V30H70V70" fill="none" stroke="#E5487B" stroke-width="5" stroke-linejoin="round"/><rect x="22" y="62" width="16" height="16" rx="2" fill="#F28C28" ${SZ_IC_S}/><rect x="62" y="62" width="16" height="16" rx="2" fill="#2F6FDE" ${SZ_IC_S}/>`,
  "pp-door": `${[0, 1, 2].map(i => `<rect x="${12 + i * 27}" y="24" width="22" height="52" rx="3" fill="${["#E5484D","#2F6FDE","#F5B700"][i]}" ${SZ_IC_S}/>`).join("")}<text x="50" y="58" text-anchor="middle" font-size="26" font-weight="900" fill="#fff">?</text>`,
  "pp-missing": `<rect x="10" y="56" width="80" height="12" rx="3" fill="#C9A56B" ${SZ_IC_S}/><circle cx="30" cy="44" r="11" fill="#FFF3D6" ${SZ_IC_S}/><rect x="56" y="30" width="22" height="24" rx="4" fill="none" ${SZ_IC_S} stroke-dasharray="5 4"/><text x="67" y="48" text-anchor="middle" font-size="16" font-weight="900" fill="#2A2340">?</text>`,
  "pp-road": `<path d="M14 40H86M14 72H86M34 14V86M66 14V86" stroke="#C5CFDA" stroke-width="9"/><rect x="40" y="34" width="20" height="12" rx="2" fill="#fff" stroke="#C62828" stroke-width="3"/><path d="M44 34L50 46M52 34L58 46" stroke="#C62828" stroke-width="3"/>`,
  "pp-logic": `<rect x="30" y="18" width="40" height="66" rx="4" fill="#C9A56B" ${SZ_IC_S}/><circle cx="40" cy="40" r="6" fill="#E5484D"/><circle cx="60" cy="40" r="6" fill="#2F6FDE"/><text x="50" y="62" text-anchor="middle" font-size="11" font-weight="900" fill="#2A2340">VE</text>`,
  "pp-frog": `<rect x="8" y="54" width="84" height="20" rx="8" fill="#BFE3F5"/>${[0, 1, 2, 3].map(i => `<ellipse cx="${18 + i * 22}" cy="66" rx="9" ry="5" fill="#8FBF6A"/>`).join("")}<path d="M18 52Q29 28 40 52" fill="none" ${SZ_IC_S} stroke-dasharray="4 3"/><circle cx="18" cy="56" r="7" fill="#3FA34D" ${SZ_IC_S} stroke-width="2"/>`,
  "pp-rule": `<rect x="12" y="20" width="76" height="22" rx="5" fill="#FFF4D6" ${SZ_IC_S}/>${[0, 1, 2, 3].map(i => `<circle cx="${22 + i * 19}" cy="66" r="7" fill="${["#E5484D","#2F6FDE","#E5484D","#2F6FDE"][i]}"/>`).join("")}<path d="M22 31H78" ${SZ_IC_S}/>` });

/* --- Bilişsel Oyun: Tüm Oyunlar satırı ve Çözüm Adası --- */
/* KURAL (Çözüm Adası görseli, 2026-12-01 g; kullanıcının ürettiği 3B ada): PP_IMAGES.isl_cozum (beyaz arka plan ayıklandı, saydam) gimg("isl_cozum") ile; paket yüklenmemişse ortak ada görseli */
const _ppGimg0 = gimg; gimg = function(n){ if(n === "isl_cozum"){ const u = ppSrc("isl_cozum"); if(u) return u; } return _ppGimg0(n); };
/* KURAL (Çözüm Adası, 2026-11-30): Planlama ve Problem Çözme'nin bütün dokunmalı çalışmaları Bütün Adası'ndan sonra; 40 yıldızda açılır; Tüm Oyunlar'da "Çözüm Oyunları" satırı. Ada görseli (isl_cozum) gelene kadar ortak ada görseli */
const PP_ISL_IDS = CATEGORIES.find(c => c.id === PP_CAT).exerciseIds.slice();
if(!PP_HIDDEN && !GAME_ISLANDS.some(i => i.id === "cozum")){ const bi = GAME_ISLANDS.findIndex(i => i.id === "butun");
  GAME_ISLANDS.splice(bi >= 0 ? bi + 1 : GAME_ISLANDS.length, 0, { id:"cozum", name:"Çözüm Adası", color:"#F6C79B", ids: PP_ISL_IDS }); }
PROG_UNLOCK.cozum = 40;
ZA_AG_CATS.cozum = ["Çözüm Oyunları","Çözüm"]; ZA_AG_TONE.cozum = "#E07B2A"; ZA_AG_INK.cozum = "#8A4210";
GAME_ISLAND_ICONS.cozum = '<svg viewBox="0 0 24 24" fill="none" stroke="#8A4210" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 20C5 14 12 15 12 11S19 7 19 4"/><circle cx="5" cy="20" r="1.6" fill="#8A4210"/><path d="M19 4V1M19 1L23 3L19 5" fill="#F6C79B"/></svg>';

/* --- Testler: Sıra ve Plan Testi'ne Çözüm Adası da girer (plan: Sıra ve Plan Testi yeni testlerden) --- */
/* KURAL (Sıra ve Plan Testi'nde Çözüm Adası, 2026-11-30): test Sıra (Zaman, Ardıl), Plan Adası ve Çözüm Adası'nın oyunlarından gelir */
(() => { const T = ZA_TESTS.find(t => t.id === "siraplan"); if(T && !PP_HIDDEN && !T.isl.includes("cozum")) T.isl.push("cozum"); })();

/* ===================== DEĞERLENDİRME TURU: LONDRA KULESİ (KISA) ===================== */
/* KURAL (Planlama değerlendirme oyunu, 2026-11-30; plan: "Planlama: Londra Kulesi kısa formu"): başlangıç ve hedef raf dizilişi gösterilir; kitaplara dokunulmaz,
   "en az kaç hamlede olur?" diye zihinden planlanır (Cambridge'in tek dokunuşlu kule görevi tarzı, kendi maddeleriyle). Basamaklar: 1 → 5 hamle (okul öncesi 1–3, okul sonrası 2–5); seçenekler komşu sayılar.
   Alıştırma sayfası değildir; Kitapları Diz sayfası raflarda gerçekten taşıtır, bu oyun yalnız zihinden planlatır */
const ppShelfSvg = (s, w) => { const bw = 12, bh = 26, g = 2, cap = PP_BK_CAP; let x = 4, r = "";
  s.forEach((row, i) => { const W = cap[i] * (bw + g) + 4; for(let j = 0; j < cap[i]; j++){ const c = row[j]; r += c == null ? `<rect x="${x + 2 + j * (bw + g)}" y="6" width="${bw}" height="${bh}" rx="2" fill="none" stroke="#C9B49A" stroke-width="1" stroke-dasharray="2 2"/>` : `<rect x="${x + 2 + j * (bw + g)}" y="6" width="${bw}" height="${bh}" rx="2" fill="${PP_COL[c]}" stroke="rgba(0,0,0,.4)" stroke-width="1.2"/><path d="M${x + 4 + j * (bw + g)} 11H${x + bw + j * (bw + g)}M${x + 4 + j * (bw + g)} 27H${x + bw + j * (bw + g)}" stroke="rgba(255,255,255,.7)" stroke-width="1.2"/>`; }
    r += `<rect x="${x}" y="${6 + bh + 1}" width="${W}" height="4" rx="1.5" fill="#8D6E63"/>`; x += W + 6; });
  return `<svg viewBox="0 0 ${x} 40" style="width:${w};height:auto;display:block;margin:auto">${r}</svg>`; };

function ppTolTrials(){ const t = yzT(), pre = isPre(), S = ppBkAll(), out = [], sig = new Set(), want = pre ? [[1, 2], [2, 3], [3, 3]][t] : [[2, 3], [3, 4], [4, 5]][t];
  for(let g = 0; g < 800 && out.length < 12; g++){ const a = randomItem(S), b = randomItem(S), d = ppBkDist(a, b); if(d < want[0] || d > want[1]) continue; const key = ppBkKey(a) + ">" + ppBkKey(b); if(sig.has(key)) continue; sig.add(key);
    const opts = [d].concat(shuffleArray([d - 1, d + 1, d + 2].filter(v => v > 0))).slice(0, pre ? 3 : 4);
    const stim = `<div style="display:flex;flex-direction:column;gap:6px;align-items:center;width:100%"><div style="display:flex;align-items:center;gap:6px"><b style="font-size:12px;color:#1F3A5C;width:46px;text-align:right">şimdi</b><div style="width:min(52vw, 190px);padding:3px;border:2px solid #9FB3C8;border-radius:10px;background:#fff">${ppShelfSvg(a, "100%")}</div></div>
      <div style="display:flex;align-items:center;gap:6px"><b style="font-size:12px;color:#B35C00;width:46px;text-align:right">böyle olsun</b><div style="width:min(52vw, 190px);padding:3px;border:3px solid #F5A524;border-radius:10px;background:#fff">${ppShelfSvg(b, "100%")}</div></div></div>`;
    out.push(qzMake(stim, opts.map(String), 0, { raw:true, text:true, prompt:"Yalnız en sağdaki kitap taşınır. <b>En az kaç hamlede</b> olur?", say:"Yalnız en sağdaki kitap taşınır. En az kaç hamlede olur?", replay:true, ppAns: key })); }
  return out; }
QZ["pp-tol"] = () => ppTolTrials();
if(!PP_HIDDEN && !PLACE_DOMS.some(d => d.k === "cozum")){ PLACE_DOMS.push({ k:"cozum", nm:"Planlama", cats:[PP_CAT], kind:"qz", q:"pp-tol" }); PLACE_TASK.cozum = "kule planı"; }

