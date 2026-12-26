/* Zihin Atölyesi — zihin-13-sayi.js (14/14): Sayısal Düşünme › Sayı ve Nicelik alanı. En son yüklenir; zihin-9…12 yardımcılarını (szCap, SZ_ICONS, ppSrc, phBig …) kullanır. */
/* KURAL (Sayı ve Nicelik alanı, 2026-11-30; kullanıcı onaylı yeni alanlar planı, 5. alan): yeni üst başlık "Sayısal Düşünme" altında tek alan; üç bölüm: Sayı Hissi · Sayı İlişkileri · Zihinden İşlem ve Problem.
   Hiçbir sayfası başka alanla ortak değildir; uyarlamalar plandaki kaynak oyundan yalnız bir kez yapılır. Noktalar, onluk çerçeve, sayı doğrusu, bloklar ve paralar çizimle; nesneler var olan resimlerden.
   Okul öncesi 1–10, okul sonrası 1–20 (Zor'da 100'e kadar). Alan en az 15 sayfaya (her bölümde en az 3) ulaşana kadar gizlidir (NM_HIDDEN) */
const NM_CAT = "sayi", NM_HIDDEN = false;   /* 2026-11-30 o sürümü: 23 sayfa — alan açıldı (Parmakla Göster el resimleriyle gelecek) */
const NM_COL = ["#E5484D","#2F6FDE","#F5B700","#2E9E4F","#8E44AD","#F28C28"];
const NM_OBJ = ["apple","ball","fish","car","flower","cat"];
const nmRng = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const nmBig = (v) => `<span style="font-size:24px;font-weight:900;line-height:1.1">${v}</span>`;
/* KURAL (adımlı sayı seçenekleri, 2026-11-30): Sayı Doğrusunda Nerede? ve İkişer, Beşer Say'da çeldiriciler adım kadar uzaktır (85 – 90 – 95); genel sayısal dengeleyici bunları ardışık sayılara (87 – 88 – 89) çevirmesin diye seçenekte görünmeyen bir işaret vardır */
const nmBigS = (v) => `<span style="font-size:24px;font-weight:900;line-height:1.1">${v}<i style="display:none">·</i></span>`;
const nmLvl = () => { const t = yzT(), pre = isPre(); return { t, pre, max: pre ? [5, 7, 10][t] : [10, 20, 20][t] }; };
/* KURAL (okul öncesi soru sayısı 4/5/6, 2026-12-13 e; sayı denetimi): Sayı ve Nicelik soru sayısı uygulamanın ortak ölçeğindedir — okul sonrası 6/8/10, okul öncesi 4/5/6 (okul sonrasının yaklaşık 3/5'i, düzeyle artar).
   Önceki "en az 6" tabanı yalnız okul öncesini etkiliyordu: okul öncesinde üç düzey de 6 soruydu (Başlangıç okul sonrası Başlangıç'la aynı, düzeyle artmıyordu). */
const NM_N = () => YZ_N();
/* KURAL (Sayı cevap yeri torbası, 2026-12-03; alan denetimi): sırası kendiliğinden anlamlı olmayan sayı seçeneklerinde (Hangisi Büyük?) doğru cevabın yeri seçenek sayısına göre
   karıştırılmış torbadan çekilir: bir turda aynı yerde en çok iki kez art arda gelir. Genel sayısal dengeleyici (qzBalanceNum) Hangisi Büyük?'e uygulanmaz: seçenekleri ardışık
   sayılara çevirip cevabı ortaya koyunca işaretli cevap en büyük olmaktan çıkıyordu (9 – 10 – 11'de 9 doğru sayılıyordu) */
const _nmBag = {};
function nmSlot(n){ if(!(_nmBag[n] && _nmBag[n].length)) _nmBag[n] = shuffleArray(Array.from({length: n}, (_, i) => i)); return _nmBag[n].pop(); }
function nmPlace(T){ (T || []).forEach(tr => { if(!tr || !tr._nmPos || !Array.isArray(tr.opts)) return; const p = nmSlot(tr.opts.length), o = tr.opts, a = tr.ans; [o[a], o[p]] = [o[p], o[a]]; tr.ans = p; tr.fixedPos = true; }); return T; }
/* rastgele, birbirine değmeyen noktalar; sz verilirse her noktanın yarıçapı (alan ipucunu bozmak için) */
function nmDotPos(n, r){ const pts = []; for(let g = 0; g < 4000 && pts.length < n; g++){ const x = r + 2 + Math.random() * (100 - 2 * r - 4), y = r + 2 + Math.random() * (100 - 2 * r - 4); if(pts.every(p => (p[0] - x) ** 2 + (p[1] - y) ** 2 > (2 * r + 3) ** 2)) pts.push([x, y]); } return pts; }
function nmDots(n, opt){ const o = opt || {}, r = o.r || Math.max(4, Math.min(9, 30 / Math.sqrt(n + 1))), col = o.col || NM_COL[1], pts = nmDotPos(n, r);
  return `<svg viewBox="0 0 100 100" style="width:${o.sz || "100%"};height:${o.sz || "100%"};display:block;margin:auto">${o.frame === false ? "" : `<rect x="1" y="1" width="98" height="98" rx="10" fill="#fff" stroke="#C9D3DD" stroke-width="2"/>`}${pts.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${col}"/>`).join("")}</svg>`; }
/* düzenli (zar gibi) dizilim: 5'li sıralar */
function nmRows(n, col, sz){ const per = 5, rows = Math.ceil(n / per), r = 7; let s = ""; for(let i = 0; i < n; i++){ const x = 12 + (i % per) * 19, y = 12 + Math.floor(i / per) * 19; s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${col || NM_COL[0]}"/>`; }
  return `<svg viewBox="0 0 100 ${rows * 19 + 5}" style="width:${sz || "100%"};height:auto;display:block;margin:auto">${s}</svg>`; }
function nmObjs(n, k, cell){ const c = cell || 30; return `<div style="display:flex;flex-wrap:wrap;gap:3px;justify-content:center;max-width:${5 * (c + 3)}px;margin:0 auto">${Array.from({length: n}, () => `<span style="width:${c}px;height:${c}px;display:inline-block">${typeof ppImgTag === "function" ? ppImgTag(k, c + "px") : ""}</span>`).join("")}</div>`; }
function nmFrame(n, sz, col){ const k = n > 10 ? 2 : 1; let s = ""; for(let f = 0; f < k; f++){ const oy = f * 46; s += `<rect x="2" y="${2 + oy}" width="96" height="40" rx="4" fill="#fff" stroke="#1F3A5C" stroke-width="2"/>`; for(let i = 1; i < 5; i++) s += `<path d="M${2 + i * 19.2} ${2 + oy}V${42 + oy}" stroke="#1F3A5C" stroke-width="1.4"/>`; s += `<path d="M2 ${22 + oy}H98" stroke="#1F3A5C" stroke-width="1.4"/>`;
    for(let i = 0; i < 10; i++){ const idx = f * 10 + i; if(idx >= n) break; s += `<circle cx="${11.6 + (i % 5) * 19.2}" cy="${12 + Math.floor(i / 5) * 20 + oy}" r="7" fill="${col || NM_COL[0]}"/>`; } }
  return `<svg viewBox="0 0 100 ${k * 46}" style="width:${sz || "100%"};height:auto;display:block;margin:auto">${s}</svg>`; }

/* ===================== SAYI HİSSİ ===================== */
/* --- Bir Bakışta Kaç? (Bir Bakışta'dan uyarlama: bakışta hatırlamak yerine bakışta sayıyı kavramak). Noktalar kısa bir an görünür ve kapanır; kaç taneydi?
   Okul öncesi 1–4 / 2–5 / 3–6; okul sonrası 3–6 / 4–8 / 5–9. Görünme süresi 1,5 → 0,7 sn --- */
/* KURAL (okul öncesinde seçenek sayısı 2 – 3 – 4, 2026-12-26 c; kullanıcı kararı — "3 – 3 – 4 seçenekli oyunları da 2 – 3 – 4 yapalım"): sayı oyunlarında okul öncesi seçenek sayısı Başlangıç 2, Orta 3, Zor 4 (önce 3 – 3 – 4): Bir Bakışta Kaç?, Sayı–Miktar Eşle, Sayı Doğrusunda Nerede?, Sayı Bağları, Eşitle, Onluk Çerçeve, Toplama Kartları, Ekle–Çıkar Hikâyesi, Eşit Paylaştır, Eksik Sayı, Blokla Ölç */
function nmFlashTrials(){ const { t, pre } = nmLvl(), R = pre ? [[1, 4], [2, 5], [3, 6]][t] : [[3, 6], [4, 8], [5, 9]][t], ms = [1500, 1100, 750][t], K = pre ? [2, 3, 4][t] : [4, 4, 4][t], out = []; let last = -1;
  for(let g = 0, _a = 0; out.length < NM_N() && _a < 400; _a++, g = out.length){ let n; do n = nmRng(R[0], R[1]); while(n === last); last = n; const opts = [n].concat(shuffleArray([n - 1, n + 1, n + 2, n - 2].filter(v => v > 0))).slice(0, K);
    out.push(qzMake("", opts.map(nmBig), 0, { text:true, frames:[`<div style="width:min(56vw, 200px);margin:0 auto">${nmDots(n, { col: NM_COL[g % 4] })}</div>`], frameMs: ms, blank:" ", prompt:"Kaç nokta <b>gördün</b>?", say:"Kaç nokta gördün?", nmAns: n })); }
  return out; }

/* --- Kavanozda Kaç? (Kaç Taneydi?'den uyarlama: saymak yerine tahmin etmek). Kavanozdaki boncuklar çok; yaklaşık kaç tane? Seçenekler birbirinden uzak sayılardır (10 – 30 – 60 gibi); Zor'da yakınlaşır --- */
function nmJarTrials(){ const { t, pre } = nmLvl(), sets = pre ? [[5, 15, 40], [8, 20, 40], [10, 20, 30]] : [[10, 30, 60], [15, 30, 50, 80], [20, 30, 45, 70]], out = [], used = new Set();
  for(let g = 0, _a = 0; out.length < NM_N() && _a < 400; _a++, g = out.length){ const S = sets[t].slice(), ai = Math.floor(Math.random() * S.length), n = S[ai]; if(used.has(n + "" + g % 2) && g > S.length) {} used.add(n + "" + g % 2);
    /* KURAL (her seçenek doğru olabilir, 2026-12-14 d; tahminle geçme denetimi): boncuklar kavanoza sığmazsa boncuk küçültülüp yeniden dizilir — önce 40, 70, 80 boncuk kavanoza sığmadığı için bu sorular hiç kurulamıyordu; "≈ 80" seçeneği hiç doğru olmuyor, küçük sayılar çok sık doğru oluyordu */
    let r = n > 40 ? 3.2 : n > 20 ? 4 : 5, pts = []; for(let dn = 0; dn < 8 && pts.length < n; dn++, r *= 0.88){ pts = []; for(let z = 0; z < 6000 && pts.length < n; z++){ const x = 22 + Math.random() * 56, y = 34 + Math.random() * 58; if(pts.every(p => (p[0] - x) ** 2 + (p[1] - y) ** 2 > (2 * r + 0.8) ** 2)) pts.push([x, y]); } } if(pts.length < n) continue;
    const jar = `<svg viewBox="0 0 100 100" style="width:min(50vw, 180px);height:auto;display:block;margin:auto"><rect x="30" y="8" width="40" height="12" rx="3" fill="#B0BEC5" stroke="#1F3A5C" stroke-width="2"/><path d="M26 22H74Q82 26 82 36V90Q82 96 76 96H24Q18 96 18 90V36Q18 26 26 22Z" fill="#EAF6FD" stroke="#1F3A5C" stroke-width="2.5"/>${pts.map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${NM_COL[i % 6]}"/>`).join("")}</svg>`;
    out.push(qzMake(jar, [n].concat(S.filter(v => v !== n)).map(v => nmBig("≈ " + v)), 0, { raw:true, text:true, prompt:"Kavanozda <b>yaklaşık</b> kaç boncuk var? Saymadan tahmin et.", say:"Kavanozda yaklaşık kaç boncuk var? Saymadan tahmin et.", nmAns: n })); }
  return out; }

/* --- Hangisinde Daha Çok?: iki (Zor'da üç) kutuda resimler; hangisinde daha çok? Oran: Kolay 1:2, Orta 2:3, Zor 3:4 --- */
/* KURAL (Hangisinde Daha Çok? aynı boy, karışık resim, 2026-12-07; kullanıcı isteği): kutulardaki resimler farklıdır (elma, top, balık, araba, çiçek, kedi karışık), hepsi aynı boydadır;
   bir sorudaki bütün kutularda resim boyu aynıdır ve resim türleri aynı torbadan rastgele gelir: ne büyüklük ne renk ne resim türü çokluğu ele verir, çocuk kalabalığa bakar.
   (Önceki sürümde noktaların biri büyük biri küçüktü, kutular ayrı renkteydi.) Bütün resimler kutuya sığar, birbirine değmez; üç kutu dar ekranda 2 + 1 dizilir (bosOk); üç kutulu Zor düzeyde en çok 16 resim (küçük telefonda resimler küçülmesin) */
function nmPicBox(n, g){ const cell = 94 / g, sz = cell * 0.88, cells = shuffleArray(Array.from({length: g * g}, (_, i) => i)).slice(0, n); if(n > g * g) return null;   /* g × g ızgaradan rastgele n göz; her resim kendi gözünde biraz kayar: üst üste binmez, dağınık görünür */
  const tur = cells.map(() => NM_OBJ[Math.floor(Math.random() * NM_OBJ.length)]); if(n > 1 && tur.every(x => x === tur[0])) tur[n - 1] = NM_OBJ[(NM_OBJ.indexOf(tur[0]) + 1) % NM_OBJ.length];   /* bir kutuda resimler hep aynı tür olmaz */
  return `<div class="nm-pbox" data-n="${n}" style="position:relative;width:100%;height:100%;background:#fff;border:2px solid #C9D3DD;border-radius:10%;box-sizing:border-box">${cells.map((c, j) => { const x = 3 + (c % g) * cell + Math.random() * (cell - sz), y = 3 + Math.floor(c / g) * cell + Math.random() * (cell - sz); return `<span style="position:absolute;left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;width:${sz.toFixed(1)}%;height:${sz.toFixed(1)}%">${ppImgTag(tur[j], "100%")}</span>`; }).join("")}</div>`; }
function nmMoreTrials(){ const { t, pre } = nmLvl(), ratio = [0.5, 0.67, 0.75][t], k = t === 2 && !pre ? 3 : 2, out = [];
  for(let _a = 0; out.length < NM_N() && _a < 400; _a++){ const big = nmRng(pre ? 6 : 10, pre ? 12 : (k === 3 ? 16 : 20)), small = Math.max(1, Math.round(big * ratio)); if(small === big) continue; const others = k === 3 ? [small, Math.max(1, Math.round(small * 0.85))] : [small];
    if(new Set(others).size < others.length || others.includes(big)) continue; const r = big > 16 ? 5 : big > 9 ? 4 : 3;
    const boxes = [big].concat(others).map(n => nmPicBox(n, r)); if(boxes.some(b => !b)) continue;
    out.push(qzMake("", boxes, 0, { bosOk: true, prompt:"Hangisinde <b>daha çok</b> resim var?", say:"Hangisinde daha çok resim var?", nmAns: big })); }
  return out; }

/* --- Sayı–Miktar Eşle: rakam verilir, o kadar nesneli resmi bul (Orta'da tersine: nesneler verilir, rakamı bul). Zor'da çeldiriciler bir eksik ve bir fazladır --- */
function nmMatchTrials(){ const { t, pre, max } = nmLvl(), K = pre ? [2, 3, 4][t] : [3, 4, 4][t], out = [];
  for(let g = 0, _a = 0; out.length < NM_N() && _a < 400; _a++, g = out.length){ const n = nmRng(1, max), k = NM_OBJ[g % NM_OBJ.length], rev = t === 1 || (t === 2 && g % 2); let dis = t === 2 ? [n - 1, n + 1, n + 2, n - 2] : shuffleArray(Array.from({length: max}, (_, i) => i + 1).filter(v => Math.abs(v - n) >= 2)).concat([n + 1, n - 1]);
    dis = [...new Set(dis.filter(v => v > 0 && v !== n && v <= Math.max(max, n + 2)))].slice(0, K - 1);
    if(rev) out.push(qzMake(nmObjs(n, k, n > 10 ? 22 : 28), [n].concat(dis).map(nmBig), 0, { raw:true, text:true, prompt:"<b>Kaç tane</b> var? Rakamını bul.", say:"Kaç tane var? Rakamını bul.", nmAns: n }));
    else out.push(qzMake(`<div style="font-size:52px;font-weight:900;color:#1F3A5C;text-align:center;line-height:1">${n}</div>`, [n].concat(dis).map(v => nmRows(v, NM_COL[g % 4], "86%")), 0, { raw:true, prompt:`<b>${n}</b> nokta olan hangisi?`, say:`${n} nokta olan hangisi?`, nmAns: n })); }
  return out; }

/* --- Sayı Doğrusunda Nerede?: doğru üzerinde ok bir yeri gösterir; hangi sayı? Kolay 0–10 her çentik yazılı değil (yalnız 0, 5, 10); Orta 0–20; Zor okul sonrası 0–100 (onluklar işaretli) --- */
function nmLineSvg(max, val, step, lab){ const X = (v) => 8 + 84 * v / max; let s = `<path d="M6 30H94" stroke="#1F3A5C" stroke-width="2.5" stroke-linecap="round"/>`;
  for(let v = 0; v <= max; v += step) s += `<path d="M${X(v)} ${v % lab === 0 ? 23 : 26}V${v % lab === 0 ? 37 : 34}" stroke="#1F3A5C" stroke-width="${v % lab === 0 ? 2 : 1.2}"/>${v % lab === 0 ? `<text x="${X(v)}" y="48" text-anchor="middle" font-size="7" font-weight="800" fill="#1F3A5C">${v}</text>` : ""}`;
  if(val != null) s += `<path d="M${X(val)} 21L${X(val) - 4} 12H${X(val) + 4}Z" fill="#E5484D"/>`;
  return `<svg viewBox="0 0 100 52" style="width:min(88vw, 340px);height:auto;display:block;margin:auto">${s}</svg>`; }
function nmLineTrials(){ const { t, pre } = nmLvl(), cfg = pre ? [[10, 1, 5], [10, 1, 5], [20, 1, 10]][t] : [[10, 1, 5], [20, 1, 10], [100, 10, 50]][t], [max, step, lab] = cfg, K = pre ? [2, 3, 4][t] : [3, 4, 4][t], out = [];
  for(let _a = 0; out.length < NM_N() && _a < 400; _a++){ let v; do v = max === 100 ? nmRng(1, 9) * 10 + (Math.random() < 0.4 ? 5 : 0) : nmRng(1, max - 1); while(v % lab === 0);
    const d = max === 100 ? [v - 5, v + 5, v - 10, v + 10] : [v - 1, v + 1, v - 2, v + 2]; const dis = [...new Set(d.filter(x => x > 0 && x < max && x !== v))].slice(0, K - 1);
    const step2 = max === 100 ? 5 : step; out.push(qzMake(nmLineSvg(max, v, step2, lab), [v].concat(dis).sort((a, b) => a - b).map(nmBigS), [v].concat(dis).sort((a, b) => a - b).indexOf(v), { raw:true, text:true, prompt:"Ok <b>hangi sayıyı</b> gösteriyor?", say:"Ok hangi sayıyı gösteriyor?", nmAns: v })); }
  return out; }

/* --- Hangisi Büyük?: rakamlar yan yana; en büyüğü seç. Okul öncesi tek basamak; okul sonrası Orta 10–20, Zor iki basamaklı ve onlukları aynı ya da basamakları yer değiştirmiş (46 – 64) --- */
function nmBigTrials(){ const { t, pre } = nmLvl(), K = pre ? [2, 3, 3][t] : [3, 3, 4][t], out = [], gor = new Set();   /* KURAL (üretici çeşitliliği, 2026-12-13 c): bir oturumda aynı sayı takımı iki kez sorulmaz (okul öncesi Başlangıç'ta 1 – 5 arasından ikili: 10 takım, 6 soru — önce aynı ikili yineleniyordu) */
  for(let _a = 0; out.length < NM_N() && _a < 400; _a++){ let nums;
    if(pre){ const top = [5, 9, 9][t]; nums = shuffleArray(Array.from({length: top}, (_, i) => i + 1)).slice(0, K); }
    else if(t === 0) nums = shuffleArray(Array.from({length: 9}, (_, i) => i + 1)).slice(0, K);
    else if(t === 1) nums = shuffleArray(Array.from({length: 11}, (_, i) => i + 10)).slice(0, K);
    else { const a = nmRng(1, 8), b = nmRng(a + 1, 9); nums = [b * 10 + a, a * 10 + b, b * 10 + nmRng(0, a), a * 10 + nmRng(0, 9)]; nums = [...new Set(nums)].slice(0, K); if(nums.length < K) continue; }
    const nk = nums.slice().sort((a, b) => a - b).join(","); if(gor.has(nk)) continue; gor.add(nk);
    const mx = Math.max(...nums), sq = [mx].concat(shuffleArray(nums.filter(v => v !== mx)));
    out.push(Object.assign(qzMake("", sq.map(nmBig), 0, { text:true, prompt:"<b>En büyük</b> sayı hangisi?", say:"En büyük sayı hangisi?", nmAns: mx }), { opts: sq.map(nmBig), ans: 0, _nmPos: true })); }   /* cevap yeri tekrar ayıklandıktan sonra torbadan (nmUniq) */
  return out; }

/* ===================== SAYI İLİŞKİLERİ ===================== */
/* --- İkişer, Beşer Say (Sayı Örüntüsü'nden uyarlama: herhangi bir örüntü yerine ritmik sayma). Dizide bir sayı eksik. Okul öncesi birer ve ikişer; okul sonrası ikişer, beşer, onar; Zor'da geriye doğru --- */
function nmSkipTrials(){ const { t, pre } = nmLvl(), steps = pre ? [[1], [1, 2], [2]][t] : [[2], [2, 5], [5, 10, -2]][t], K = pre ? [3, 3, 3][t] : [3, 4, 4][t], out = [];
  for(let g = 0, _a = 0; out.length < NM_N() && _a < 400; _a++, g = out.length){ const st = steps[g % steps.length], L = 5, start = st < 0 ? nmRng(10, 20) : st === 1 ? nmRng(1, 5) : st * nmRng(0, pre ? 1 : 4), seq = Array.from({length: L}, (_, i) => start + st * i); if(seq.some(v => v < 0)) continue;
    const hole = nmRng(1, L - 1), ans = seq[hole], dis = nmPencere(ans, K, randomItem([ans + st, ans - st]), 0); if(dis.length < K - 1) continue;   /* dizideki komşu sayılar da çeldirici olabilir: tek seçenekli soru olmaz. 2026-12-14 d (sayı seçeneklerinde doğru cevap her sırada olabilir kuralı): önce seçenekler hep "bir eksiği, kendisi, bir fazlası" idi — doğru cevap hep ortadaydı */
    const row = `<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap">${seq.map((v, i) => `<span style="min-width:44px;height:44px;border-radius:12px;display:inline-flex;align-items:center;justify-content:center;font-size:22px;font-weight:900;${i === hole ? "border:3px dashed #F5A524;color:#B35C00;background:#FFF4E0" : "border:3px solid #9FB3C8;background:#fff;color:#1F3A5C"}">${i === hole ? "?" : v}</span>`).join("")}</div>`;
    out.push(qzMake(row, [ans].concat(dis).sort((a, b) => a - b).map(nmBigS), [ans].concat(dis).sort((a, b) => a - b).indexOf(ans), { raw:true, text:true, prompt:`${st < 0 ? "Geriye doğru " + (-st) + "'şer" : st === 1 ? "Birer" : st === 2 ? "İkişer" : st === 5 ? "Beşer" : "Onar"} sayıyoruz. <b>?</b> yerine hangisi gelir?`, say: `${st < 0 ? "Geriye doğru ikişer" : st === 1 ? "Birer" : st === 2 ? "İkişer" : st === 5 ? "Beşer" : "Onar"} sayıyoruz. Soru işaretinin yerine hangisi gelir?`, nmAns: ans })); }
  return out; }

/* --- Sayı Bağları: bütün (üstte) ve iki parça (altta) dairelerde; biri boş. Hangi sayı gelir? Kolay: bütün 5'e kadar; Orta 10'a kadar; Zor okul sonrası 20'ye kadar ve bütün de boş olabilir --- */
function nmBondTrials(){ const { t, pre } = nmLvl(), top = pre ? [5, 7, 10][t] : [10, 20, 20][t], K = pre ? [2, 3, 4][t] : [3, 4, 4][t], out = [];
  for(let g = 0, _a = 0; out.length < NM_N() && _a < 400; _a++, g = out.length){ const W = nmRng(3, top), a = nmRng(1, W - 1), b = W - a, hole = t === 2 && !pre && g % 3 === 0 ? 0 : nmRng(1, 2), ans = [W, a, b][hole];
    const circ = (cx, cy, v, i) => `<circle cx="${cx}" cy="${cy}" r="15" fill="${i === hole ? "#FFF4E0" : "#fff"}" stroke="${i === hole ? "#F5A524" : "#1F3A5C"}" stroke-width="3" ${i === hole ? 'stroke-dasharray="4 3"' : ""}/><text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="17" font-weight="900" fill="${i === hole ? "#B35C00" : "#1F3A5C"}">${i === hole ? "?" : v}</text>`;
    const svg = `<svg viewBox="0 0 120 92" style="width:min(56vw, 200px);height:auto;display:block;margin:auto"><path d="M60 34L32 62M60 34L88 62" stroke="#1F3A5C" stroke-width="3"/>${circ(60, 20, W, 0)}${circ(30, 72, a, 1)}${circ(90, 72, b, 2)}</svg>`;
    const dis = [...new Set([ans + 1, ans - 1, ans + 2, hole === 0 ? a : W, ans - 2].filter(v => v > 0 && v !== ans))].slice(0, K - 1);
    out.push(qzMake(svg, [ans].concat(dis).map(nmBig), 0, { raw:true, text:true, prompt:"Üstteki sayı alttaki iki sayının <b>toplamı</b>. <b>?</b> yerine hangisi gelir?", say:"Üstteki sayı, alttaki iki sayının toplamı. Soru işaretinin yerine hangisi gelir?", nmAns: ans })); }
  return out; }

/* --- Bir Fazla, Bir Eksik: "7'den bir fazla kaç?" Okul öncesinde noktalar da gösterilir; okul sonrası Zor'da iki fazla / iki eksik ve 20'nin üstü --- */
function nmPm1Trials(){ const { t, pre, max } = nmLvl(), K = pre ? [3, 3, 3][t] : [3, 4, 4][t], out = [];
  for(let g = 0, _a = 0; out.length < NM_N() && _a < 400; _a++, g = out.length){ const d = (!pre && t === 2 ? 2 : 1) * (g % 2 ? -1 : 1), n = nmRng(Math.max(2, -d + 1), (!pre && t === 2 ? 40 : max) - Math.max(0, d)), ans = n + d, dis = [...new Set([n - d, n, ans + 1, ans - 1].filter(v => v >= 0 && v !== ans))].slice(0, K - 1);
    const word = `${Math.abs(d) === 2 ? "iki" : "bir"} ${d > 0 ? "fazla" : "eksik"}`, abl = nmAbl(n);
    out.push(qzMake(pre ? `<div style="display:flex;align-items:center;gap:10px;justify-content:center"><b style="font-size:40px;color:#1F3A5C">${n}</b><div style="width:min(40vw, 150px)">${nmRows(n, NM_COL[1])}</div></div>` : `<div style="font-size:44px;font-weight:900;color:#1F3A5C;text-align:center">${n}</div>`,
      [ans].concat(dis).map(nmBig), 0, { raw:true, text:true, prompt:`${n}'${abl} <b>${word}</b> kaçtır?`, say:`${n}'${abl} ${word} kaçtır?`, nmAns: ans })); }
  return out; }
/* sayıdan ayrılma eki: 1'den, 2'den, 3'ten, 4'ten, 5'ten, 6'dan, 7'den, 8'den, 9'dan, 10'dan, 20'den, 30'dan, 40'tan … */
function nmAbl(n){ if(n === 0) return "dan"; const u = n % 10, tens = Math.floor(n / 10) % 10; if(u){ return ({1:"den",2:"den",3:"ten",4:"ten",5:"ten",6:"dan",7:"den",8:"den",9:"dan"})[u]; } return ({1:"dan",2:"den",3:"dan",4:"tan",5:"den",6:"tan",7:"ten",8:"den",9:"dan"})[tens] || "den"; }

/* --- Eşitle: iki sıra nesne; alttaki üsttekiyle eşit olsun diye kaç tane eklemeli? Zor'da üstten de eksiltilebilir ("kaç tane çıkarmalı?") --- */
/* KURAL (sayı seçeneklerinde doğru cevap her sırada olabilir, 2026-12-14 d; tahminle geçme denetimi): seçenekler doğru sayının çevresinde ardışık bir dizi olur; doğru sayı dizinin başında, ortasında ya da sonunda gelir. Tuzak seçenek (soruda geçen başka bir sayı) yarı yarıya, aynı yandaki en uzak seçeneğin yerine girer — doğru cevabın sırası bozulmaz. Önce Eşitle ve Paylaştır'da "1, 2, 3" seçeneklerinde 3 neredeyse hiç doğru olmuyordu */
function nmPencere(ans, K, tuzak, enAz){ const lo = enAz == null ? 1 : enAz, alt = Math.floor(Math.random() * K), w = []; for(let i = 1; w.length < alt && ans - i >= lo; i++) w.push(ans - i); for(let i = 1; w.length < K - 1; i++) w.push(ans + i);
  if(tuzak != null && tuzak >= lo && tuzak !== ans && !w.includes(tuzak) && Math.random() < 0.5){ const yan = w.filter(v => (v > ans) === (tuzak > ans)); if(yan.length){ const uz = yan.reduce((a, v) => Math.abs(v - ans) > Math.abs(a - ans) ? v : a, yan[0]); w[w.indexOf(uz)] = tuzak; } } return w; }
function nmEqualTrials(){ const { t, pre, max } = nmLvl(), K = pre ? [2, 3, 4][t] : [3, 4, 4][t], out = [];
  for(let g = 0, _a = 0; out.length < NM_N() && _a < 400; _a++, g = out.length){ const a = nmRng(3, max), b = nmRng(1, a - 1), take = !pre && t === 2 && g % 2, ans = a - b, k = NM_OBJ[g % NM_OBJ.length], c = Math.max(12, Math.min(26, Math.floor(300 / a) - 3));   /* KURAL: iki sıra ekrana sığar (20 nesne 375 px telefonda tek sırada) */
    const dis = nmPencere(ans, K, b);
    const stim = `<div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start;margin:0 auto;width:max-content;max-width:100%"><div style="display:flex;gap:3px">${Array.from({length: a}, () => `<span style="width:${c}px;height:${c}px;display:inline-block">${ppImgTag(k, c + "px")}</span>`).join("")}</div><div style="display:flex;gap:3px">${Array.from({length: b}, () => `<span style="width:${c}px;height:${c}px;display:inline-block">${ppImgTag(k, c + "px")}</span>`).join("")}</div></div>`;
    const q = take ? "İki sıra eşit olsun. <b>Üstten kaç tane</b> çıkarmalı?" : "İki sıra eşit olsun. <b>Alta kaç tane</b> eklemeli?";
    out.push(qzMake(stim, [ans].concat(dis).map(nmBig), 0, { raw:true, text:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), nmAns: ans })); }
  return out; }

/* --- Onluk Çerçeve: çerçevede kaç nokta var? Orta: 10 olması için kaç tane daha gerekir? Zor okul sonrası: iki çerçeve (11–20) --- */
function nmTenTrials(){ const { t, pre } = nmLvl(), K = pre ? [2, 3, 4][t] : [3, 4, 4][t], out = [];
  for(let g = 0, _a = 0; out.length < NM_N() && _a < 400; _a++, g = out.length){ const two = !pre && t === 2, n = two ? nmRng(11, 19) : nmRng(pre && t === 0 ? 1 : 3, 9), ask = t === 1 || (t === 2 && pre) ? "more" : "count", ans = ask === "more" ? 10 - n : n;
    const dis = [...new Set([ans + 1, ans - 1, ans + 2, ask === "more" ? n : 10 - n].filter(v => v >= 0 && v !== ans && v <= 20))].slice(0, K - 1);
    const q = ask === "more" ? "<b>10</b> olması için kaç tane <b>daha</b> gerekir?" : "Çerçevede <b>kaç</b> nokta var?";
    out.push(qzMake(`<div style="width:min(70vw, 240px);margin:0 auto">${nmFrame(n, "100%", NM_COL[g % 4])}</div>`, [ans].concat(dis).map(nmBig), 0, { raw:true, text:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), nmAns: ans })); }
  return out; }

/* --- Tek mi Çift mi?: nesneler ikişer eşlenir; eşi olmayan kalırsa tek. Kolay ve Orta'da eşler çizgiyle gösterilir (okul öncesi), Zor'da yalnız sayı (okul sonrası) --- */
function nmOddTrials(){ const { t, pre, max } = nmLvl(), out = [], seq = shuffleArray(Array.from({length: NM_N()}, (_, i) => i % 2));
  seq.forEach((odd, g) => { let n; do n = nmRng(2, !pre && t === 2 ? 30 : max); while(n % 2 !== odd); const showPairs = pre || t < 2, k = NM_OBJ[g % NM_OBJ.length], c = 26;
    const pairs = Math.floor(n / 2), stim = showPairs ? `<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;max-width:300px;margin:0 auto">${Array.from({length: pairs}, () => `<span style="display:inline-flex;gap:1px;padding:2px;border:2px solid #9FB3C8;border-radius:10px">${ppImgTag(k, c + "px")}${ppImgTag(k, c + "px")}</span>`).join("")}${odd ? `<span style="display:inline-flex;padding:2px;border:2px dashed #E5484D;border-radius:10px">${ppImgTag(k, c + "px")}</span>` : ""}</div>` : `<div style="font-size:48px;font-weight:900;color:#1F3A5C;text-align:center">${n}</div>`;
    out.push(qzMake(stim, [`<b style="font-size:20px">Çift</b>`, `<b style="font-size:20px">Tek</b>`], odd ? 1 : 0, { raw:true, text:true, prompt: showPairs ? "İkişer eşledik. Sayı <b>tek mi, çift mi</b>?" : `<b>${n}</b> tek mi, çift mi?`, say: showPairs ? "İkişer eşledik. Sayı tek mi, çift mi?" : `${n} tek mi, çift mi?`, nmAns: odd }));
    const tr = out[out.length - 1]; if(tr.ans !== (odd ? 1 : 0)){ tr.opts = [`<b style="font-size:20px">Çift</b>`, `<b style="font-size:20px">Tek</b>`]; tr.ans = odd ? 1 : 0; } });
  return out; }

/* --- Basamak Değeri (okul öncesinde yok): onluk çubuklar ve birlikler; hangi sayı? Orta: sayının onlukları kaç? Zor: 100'e kadar, çubuklar karışık sırada --- */
function nmBlocks(tens, ones){ let s = "", x = 4; for(let i = 0; i < tens; i++){ s += `<rect x="${x}" y="4" width="9" height="90" rx="2" fill="#2F6FDE" stroke="#1F3A5C" stroke-width="1.4"/>${Array.from({length: 9}, (_, j) => `<path d="M${x} ${4 + (j + 1) * 9}H${x + 9}" stroke="#1F3A5C" stroke-width=".8"/>`).join("")}`; x += 12; }
  x += 6; for(let i = 0; i < ones; i++) s += `<rect x="${x + (i % 3) * 11}" y="${84 - Math.floor(i / 3) * 11}" width="9" height="9" rx="2" fill="#F5B700" stroke="#1F3A5C" stroke-width="1.2"/>`;
  return `<svg viewBox="0 0 ${x + 38} 98" style="width:min(80vw, ${Math.min(300, (x + 38) * 2.2)}px);height:auto;display:block;margin:auto">${s}</svg>`; }
function nmPlaceTrials(){ const t = yzT(), K = [3, 4, 4][t], out = [];
  for(let g = 0, _a = 0; out.length < NM_N() && _a < 400; _a++, g = out.length){ const tens = nmRng(1, t === 2 ? 9 : 4), ones = nmRng(0, 9), n = tens * 10 + ones, ask = t === 1 && g % 2 ? "tens" : "num", ans = ask === "tens" ? tens : n;
    const dis = ask === "tens" ? [...new Set([ones, tens + 1, tens - 1, n].filter(v => v >= 0 && v !== ans))].slice(0, K - 1) : [...new Set([ones * 10 + tens, n + 10, n - 10, n + 1].filter(v => v > 0 && v !== n))].slice(0, K - 1);
    const q = ask === "tens" ? `<b>${n}</b> sayısında kaç <b>onluk</b> var?` : "Mavi çubuk 10, sarı kare 1. <b>Hangi sayı</b>?";
    out.push(qzMake(ask === "tens" ? `<div style="font-size:48px;font-weight:900;color:#1F3A5C;text-align:center">${n}</div>` : nmBlocks(tens, ones), [ans].concat(dis).map(nmBig), 0, { raw:true, text:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), nmAns: ans })); }
  return out; }

/* ===================== ZİHİNDEN İŞLEM VE PROBLEM ===================== */
/* --- Toplama Kartları (Zihinden Hesap'tan uyarlama: sözlü işlem yerine nokta kartlarıyla toplama). Okul öncesi: iki nokta kartı (toplam 5 / 7 / 10); okul sonrası: Kolay kart, Orta rakam (20'ye kadar), Zor üç sayı --- */
function nmAddTrials(){ const { t, pre } = nmLvl(), tot = pre ? [5, 7, 10][t] : [10, 20, 20][t], K = pre ? [2, 3, 4][t] : [3, 4, 4][t], out = [];
  for(let _a = 0; out.length < NM_N() && _a < 400; _a++){ const three = !pre && t === 2, parts = three ? [nmRng(1, 7), nmRng(1, 7), nmRng(1, 6)] : (() => { const a = nmRng(1, tot - 1); return [a, nmRng(1, tot - a)]; })(), s = parts.reduce((x, y) => x + y, 0);
    const dis = [...new Set([s + 1, s - 1, s + 2, s - 2, s + 10].filter(v => v > 0 && v !== s))].slice(0, K - 1), dots = pre || t === 0;
    const card = (n, i) => dots ? `<div style="width:min(26vw, 92px);padding:4px;border:3px solid #9FB3C8;border-radius:12px;background:#fff">${nmDots(n, { col: NM_COL[i], frame:false })}</div>` : `<span style="font-size:40px;font-weight:900;color:#1F3A5C">${n}</span>`;
    const stim = `<div style="display:flex;align-items:center;gap:8px;justify-content:center">${parts.map(card).join(`<b style="font-size:30px;color:#1F3A5C">+</b>`)}</div>`;
    out.push(qzMake(stim, [s].concat(dis).map(nmBig), 0, { raw:true, text:true, prompt:"<b>Toplam</b> kaç?", say: dots ? "Toplam kaç?" : parts.join(" artı ") + " kaç eder?", nmAns: s })); }
  return out; }

/* --- Hangisinde Çok Kaldı? (Azı Seç'ten uyarlama: azı seçmek yerine çıkarmadan sonra kalanı karşılaştırmak). Tabaklarda yiyecekler; üstü çizili olanlar yendi. Hangi tabakta daha çok kaldı? --- */
/* KURAL (Hangisinde Çok Kaldı? cevap yeri, 2026-12-03; alan denetimi): yenen yiyeceklerin çarpısı yazı (✗) değil çizimdir (data-yendi). Seçeneklerde ✗ yazısı görülünce genel düzenleyici
   onları Evet/Hayır gibi sırası anlamlı sanıyor, cevabın yerini dengelemiyordu (aynı tabak yeri üç–dört kez art arda) */
/* KURAL (Hangisinde Çok Kaldı? mantığı ve boyu, 2026-12-06; kullanıcı bildirimi — "mantık hatası; görsel olarak küçük, seçimde güçlük"): tabaklarda yalnız yenebilen şeyler (meyve, pasta, çikolata) durur — top, araba, kedi "yenmez"; doğru cevap her zaman başta çok olan tabak değildir (Başlangıç'ta yarı yarıya, Orta / Zor'da çoğunlukla değil); nesneler tabağın içini dolduran ızgarada büyür (sabit 20 px değil), tabağın her yeri dokunmaya açıktır */
const NM_FOOD = ["apple","strawberry","orange","banana","grapes","cakeslice","chocolate"];
function nmLeftTrials(){ const { t, pre } = nmLvl(), max = Math.min(15, nmLvl().max), k = !pre && t === 2 ? 3 : 2, out = [];   /* tabakta en çok 15 nesne: üç tabak küçük ekranda da okunur boyda kalır */
  for(let g = 0, _a = 0; out.length < NM_N() && _a < 400; _a++, g = out.length){ const plates = []; for(let z = 0; z < 60 && plates.length < k; z++){ const a = nmRng(3, Math.max(4, max)), e = nmRng(1, a - 1), left = a - e; if(plates.some(p => p.left === left)) continue; plates.push({ a, e, left }); } if(plates.length < k) continue;
    { const mostA = plates.reduce((m, p) => p.a > m.a ? p : m), mostL = plates.reduce((m, p) => p.left > m.left ? p : m); if(mostA === mostL && Math.random() < (t >= 1 ? 0.7 : 0.5)) continue; }   /* başta en çok olan çoğu zaman en çok kalan değildir (Başlangıç'ta da: yarı yarıya) */
    const key = NM_FOOD[g % NM_FOOD.length], best = plates.reduce((m, p) => p.left > m.left ? p : m);
    const A = Math.max(...plates.map(q => q.a)), c1 = Math.ceil(Math.sqrt(A)), c2 = (() => { for(let c = 1; c <= A; c++){ const s = (1 - (c - 1) * 0.05) / c, r = Math.ceil(A / c); if(r * s + (r - 1) * 0.05 <= 0.6) return c; } return A; })();
    const plate = (p) => `<div class="nml-plate" style="--c1:${c1};--c2:${c2}"><div class="nml-in">${Array.from({length: p.a}, (_, i) => `<span>${ppImgTag(key, "100%", i >= p.left ? "opacity:.4" : "")}${i >= p.left ? `<svg viewBox="0 0 20 20" data-yendi="1"><path d="M4 4L16 16M16 4L4 16" stroke="#C62828" stroke-width="2.6" stroke-linecap="round"/></svg>` : ""}</span>`).join("")}</div></div>`;
    out.push(qzMake("", [best].concat(plates.filter(p => p !== best)).map(plate), 0, { bosOk: true, arPort: 0.6, prompt:"Çarpılı olanlar yendi. Hangi tabakta <b>daha çok kaldı</b>?", say:"Çarpılı olanlar yendi. Hangi tabakta daha çok kaldı?", nmAns: best.left })); }
  return out; }

/* --- Ekle–Çıkar Hikâyesi: kısa bir hikâye okunur ve resimle desteklenir; sonuç kaç? Okul öncesi 10'a kadar ve resim; okul sonrası Zor iki adımlı --- */
const NM_STORY = [ { k:"apple", n:"elma", p:"elması", add:"Annesi {b} elma daha verdi.", sub:"{b} elmayı arkadaşına verdi." }, { k:"ball", n:"top", p:"topu", add:"Dedesi {b} top daha aldı.", sub:"{b} topu kayboldu." }, { k:"fish", n:"balık", p:"balığı", add:"Akvaryuma {b} balık daha koydular.", sub:"{b} balık başka akvaryuma taşındı." }, { k:"car", n:"araba", p:"arabası", add:"Doğum gününde {b} araba daha hediye geldi.", sub:"{b} arabayı kardeşine verdi." } ];
const NM_KID = ["Ali","Ayşe","Can","Elif","Mert","Zeynep"];
function nmStoryTrials(){ const { t, pre, max } = nmLvl(), K = pre ? [2, 3, 4][t] : [3, 4, 4][t], out = [];
  for(let g = 0, _a = 0; out.length < NM_N() && _a < 400; _a++, g = out.length){ const S = NM_STORY[g % NM_STORY.length], kid = randomItem(NM_KID), add = g % 2 === 0; let a = nmRng(2, max - 1), b = add ? nmRng(1, max - a) : nmRng(1, a - 1); if(b < 1) continue;
    let txt = `${kid}'${nmKidSuf(kid)} ${a} ${S.p} vardı. ${(add ? S.add : S.sub).replace("{b}", b)}`, ans = add ? a + b : a - b;
    if(!pre && t === 2){ const c = nmRng(1, Math.max(1, Math.min(5, ans - 1))); txt += ` Sonra ${c} tane ${add ? "kayboldu" : "daha buldu"}.`; ans = add ? ans - c : ans + c; }
    const dis = [...new Set([ans + 1, ans - 1, add ? a - b : a + b, a, ans + 2].filter(v => v >= 0 && v !== ans))].slice(0, K - 1);
    const stim = `<div style="display:flex;flex-direction:column;gap:6px;align-items:center"><div style="font-size:15px;font-weight:700;color:#1C2B39;line-height:1.35;max-width:340px;text-align:center">${txt}</div>${pre ? nmObjs(a, S.k, 24) : ""}</div>`;
    out.push(qzMake(stim, [ans].concat(dis).map(nmBig), 0, { raw:true, text:true, prompt:`Şimdi kaç ${S.p} var?`, say: txt + ` Şimdi kaç ${S.p} var?`, replay:true, nmAns: ans })); }
  return out; }
const nmKidSuf = (n) => ({ "Ali":"nin", "Ayşe":"nin", "Can":"ın", "Elif":"in", "Mert":"in", "Zeynep":"in" })[n] || "in";

/* --- Eşit Paylaştır: nesneler çocuklara eşit paylaştırılır; her biri kaç tane alır? Okul öncesi 2 çocuk, 10'a kadar; okul sonrası 3–4 çocuk, Zor'da 24'e kadar --- */
function nmShareTrials(){ const { t, pre } = nmLvl(), K = pre ? [2, 3, 4][t] : [3, 4, 4][t], out = [];
  for(let g = 0, _a = 0; out.length < NM_N() && _a < 400; _a++, g = out.length){ const kids = pre ? (t === 2 ? 3 : 2) : [2, 3, 4][t], each = nmRng(1, pre ? [3, 4, 3][t] : [5, 5, 6][t]), n = kids * each, k = NM_OBJ[g % NM_OBJ.length];
    const dis = nmPencere(each, K, randomItem([n, kids]));
    const kidsRow = `<div style="display:flex;gap:6px;justify-content:center">${Array.from({length: kids}, (_, i) => `<svg viewBox="0 0 30 34" style="width:30px;height:34px"><circle cx="15" cy="9" r="7" fill="#FFD7B0" stroke="#1F3A5C" stroke-width="1.5"/><path d="M4 33Q4 18 15 18Q26 18 26 33Z" fill="${NM_COL[i]}" stroke="#1F3A5C" stroke-width="1.5"/></svg>`).join("")}</div>`;
    out.push(qzMake(`<div style="display:flex;flex-direction:column;gap:6px">${nmObjs(n, k, n > 12 ? 20 : 26)}${kidsRow}</div>`, [each].concat(dis).map(nmBig), 0, { raw:true, text:true, prompt:`${n} tane, ${kids} çocuğa <b>eşit</b> paylaştırılıyor. <b>Her biri</b> kaç tane alır?`, say:`${n} tane, ${kids} çocuğa eşit paylaştırılıyor. Her biri kaç tane alır?`, nmAns: each })); }
  return out; }

/* --- Eksik Sayı: işlemde bir sayı eksik (3 + ? = 7). Okul öncesinde noktalar da var; okul sonrası Zor'da çıkarmada eksik sayı --- */
function nmMissTrials(){ const { t, pre, max } = nmLvl(), K = pre ? [2, 3, 4][t] : [3, 4, 4][t], out = [];
  for(let g = 0, _a = 0; out.length < NM_N() && _a < 400; _a++, g = out.length){ const sub = !pre && t === 2 && g % 2, s = nmRng(3, max), a = nmRng(1, s - 1), b = s - a; let eq, ans;
    if(sub){ eq = `${s} − <b style="color:#B35C00">?</b> = ${a}`; ans = b; } else if(g % 2){ eq = `<b style="color:#B35C00">?</b> + ${b} = ${s}`; ans = a; } else { eq = `${a} + <b style="color:#B35C00">?</b> = ${s}`; ans = b; }
    const dis = [...new Set([ans + 1, ans - 1, s, s + (sub ? a : a), ans + 2].filter(v => v > 0 && v !== ans))].slice(0, K - 1);
    out.push(qzMake(`<div style="display:flex;flex-direction:column;align-items:center;gap:6px"><div style="font-size:36px;font-weight:900;color:#1F3A5C;letter-spacing:1px">${eq}</div>${pre ? (() => { const box = `<div style="width:64px;height:40px;border:3px dashed #F5A524;border-radius:8px"></div>`, first = g % 2 ? box : `<div style="width:90px">${nmRows(a, NM_COL[0])}</div>`, second = g % 2 ? `<div style="width:90px">${nmRows(b, NM_COL[0])}</div>` : box;   /* KURAL (Eksik Sayı resmi, 2026-12-03): okul öncesi resmi işlemle aynı sırada: "? + 3 = 7"de boş kutu başta, ikinci sayının noktaları ortada (önceden resim hep "a + ? = s" çiziliyor, cevabı gösteriyordu) */
      return `<div style="display:flex;gap:10px;align-items:center">${first}<b style="font-size:22px">+</b>${second}<b style="font-size:22px">=</b><div style="width:90px">${nmRows(s, NM_COL[1])}</div></div>`; })() : ""}</div>`,
      [ans].concat(dis).map(nmBig), 0, { raw:true, text:true, prompt:"<b>?</b> yerine hangi sayı gelir?", say:"Soru işaretinin yerine hangi sayı gelir?", nmAns: ans })); }
  return out; }

/* --- Blokla Ölç: kalem (çubuk) blok sırasının yanında; kaç blok uzunluğunda? Kolay bloklar çubuğun altında dizili; Orta tek blok örnek verilir; Zor okul sonrası iki çubuğun farkı --- */
function nmMeasureTrials(){ const { t, pre } = nmLvl(), K = pre ? [2, 3, 4][t] : [3, 4, 4][t], out = [];
  for(let _a = 0; out.length < NM_N() && _a < 400; _a++){ const L = nmRng(2, pre ? 7 : 9), u = 22, diff = !pre && t === 2, L2 = diff ? nmRng(1, L - 1) : 0, ans = diff ? L - L2 : L;
    const bar = (len, y, col) => `<rect x="10" y="${y}" width="${len * u}" height="12" rx="6" fill="${col}" stroke="#1F3A5C" stroke-width="1.5"/>`;
    let s = bar(L, 6, "#F28C28"); if(diff) s += bar(L2, 26, "#2E9E4F");
    const by = diff ? 46 : 26; if(t === 0 || pre && t < 2) for(let i = 0; i < L; i++) s += `<rect x="${10 + i * u}" y="${by}" width="${u - 2}" height="${u - 2}" rx="3" fill="#9FD8E6" stroke="#1F3A5C" stroke-width="1.4"/>`;
    else s += `<rect x="10" y="${by}" width="${u - 2}" height="${u - 2}" rx="3" fill="#9FD8E6" stroke="#1F3A5C" stroke-width="1.4"/><text x="${10 + u + 4}" y="${by + 15}" font-size="11" font-weight="800" fill="#1F3A5C">= 1 blok</text>`;
    const W = 20 + Math.max(L * u, 120), stim = `<svg viewBox="0 0 ${W} ${by + u + 4}" style="width:min(86vw, ${W * 1.6}px);height:auto;display:block;margin:auto">${s}</svg>`;
    const dis = [...new Set([ans + 1, ans - 1, ans + 2, diff ? L : L - 2].filter(v => v > 0 && v !== ans))].slice(0, K - 1);
    const q = diff ? "Turuncu çubuk yeşilden <b>kaç blok</b> uzun?" : "Turuncu çubuk <b>kaç blok</b> uzunluğunda?";
    out.push(qzMake(stim, [ans].concat(dis).map(nmBig), 0, { raw:true, text:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), nmAns: ans })); }
  return out; }

/* --- Kaç Lira Eder? (okul öncesinde yok): madeni paralar ve banknotlar (1, 5, 10, 20 TL) çizilir; toplam kaç lira? Zor'da "hangi ürünü alabilirsin?" --- */
const nmCoin = (v) => v >= 10 ? `<svg viewBox="0 0 60 32" style="width:84px;height:45px"><rect x="1" y="1" width="58" height="30" rx="4" fill="${v === 10 ? "#F5B7C5" : "#B5E3C1"}" stroke="#1F3A5C" stroke-width="1.6"/><circle cx="16" cy="16" r="8" fill="none" stroke="#1F3A5C" stroke-width="1"/><text x="40" y="21" text-anchor="middle" font-size="13" font-weight="900" fill="#1F3A5C">${v} ₺</text></svg>`
  : `<svg viewBox="0 0 34 34" style="width:${v === 5 ? 50 : 42}px;height:${v === 5 ? 50 : 42}px"><circle cx="17" cy="17" r="15.5" fill="${v === 5 ? "#E6C35C" : "#D9D2B8"}" stroke="#1F3A5C" stroke-width="1.6"/><circle cx="17" cy="17" r="11" fill="none" stroke="rgba(31,58,92,.4)" stroke-width="1"/><text x="17" y="22" text-anchor="middle" font-size="12" font-weight="900" fill="#1F3A5C">${v}₺</text></svg>`;
function nmMoneyTrials(){ const t = yzT(), K = [3, 4, 4][t], out = [], set = [[1, 5], [1, 5, 10], [1, 5, 10, 20]][t];
  for(let _a = 0; out.length < NM_N() && _a < 400; _a++){ const cnt = nmRng(2, t === 0 ? 4 : 5), coins = Array.from({length: cnt}, () => randomItem(set)).sort((a, b) => b - a), s = coins.reduce((x, y) => x + y, 0);
    const dis = [...new Set([s + 1, s - 1, s + 5, s - 5, cnt].filter(v => v > 0 && v !== s))].slice(0, K - 1);
    out.push(qzMake(`<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;align-items:center;max-width:320px;margin:0 auto">${coins.map(nmCoin).join("")}</div>`, [s].concat(dis).map(v => nmBig(v + " ₺")), 0, { raw:true, text:true, prompt:"<b>Toplam</b> kaç lira?", say:"Toplam kaç lira?", nmAns: s })); }
  return out; }

/* --- Yarım ve Çeyrek (okul öncesinde yok): şekiller parçalara bölünmüş, bir kısmı boyalı. Kolay: hangisi yarısı boyalı? Orta: hangisi çeyreği boyalı? Zor: parçalar eşit değilse yarım sayılmaz (eşit bölünme) --- */
function nmFracSvg(kind, parts, shaded, equal){ const sz = "min(26vw, 90px)"; let s = "";
  if(kind === "circle"){ const R = 40, c = 45; for(let i = 0; i < parts; i++){ const a0 = (i / parts) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / parts) * 2 * Math.PI - Math.PI / 2; s += `<path d="M${c} ${c}L${c + R * Math.cos(a0)} ${c + R * Math.sin(a0)}A${R} ${R} 0 ${parts === 1 ? 1 : 0} 1 ${c + R * Math.cos(a1)} ${c + R * Math.sin(a1)}Z" fill="${i < shaded ? "#F28C28" : "#fff"}" stroke="#1F3A5C" stroke-width="2"/>`; } }
  else { const W = 80, x0 = 5; let x = x0; const ws = equal ? Array(parts).fill(W / parts) : (parts === 2 ? [W * 0.68, W * 0.32] : [W * 0.4, W * 0.2, W * 0.25, W * 0.15]); ws.forEach((w, i) => { s += `<rect x="${x}" y="25" width="${w}" height="40" fill="${i < shaded ? "#F28C28" : "#fff"}" stroke="#1F3A5C" stroke-width="2"/>`; x += w; }); }
  return `<svg viewBox="0 0 90 90" style="width:${sz};height:${sz};display:block;margin:auto">${s}</svg>`; }
function nmFracTrials(){ const t = yzT(), K = [3, 4, 4][t], out = [];
  for(let g = 0, _a = 0; out.length < NM_N() && _a < 400; _a++, g = out.length){ const want = t === 1 ? "çeyrek" : "yarım", kind = g % 2 ? "circle" : "rect", p = randomItem([2, 4]);
    const r = want === "yarım" ? nmFracSvg(kind, p, p / 2, true) : nmFracSvg(kind, 4, 1, true);
    let dis = shuffleArray(want === "yarım" ? [nmFracSvg(kind, 4, 1, true), nmFracSvg(kind, 4, 3, true), nmFracSvg(kind, 3, 1, true), nmFracSvg(kind, 4, 4, true)] : [nmFracSvg(kind, 2, 1, true), nmFracSvg(kind, 4, 3, true), nmFracSvg(kind, 3, 1, true), nmFracSvg(kind, 4, 2, true)]);
    if(t === 2) dis = [nmFracSvg("rect", 2, 1, false)].concat(dis);   /* Zor: iki parçadan biri boyalı ama parçalar eşit değil — yarım değildir */
    const q = want === "yarım" ? "Hangisinin <b>yarısı</b> boyalı?" : "Hangisinin <b>çeyreği</b> boyalı?", ek = t === 2 ? " Parçalar eşit olmalı." : "";
    out.push(qzMake("", [r].concat(dis.slice(0, K - 1)), 0, { prompt: q + ek, say: q.replace(/<[^>]+>/g, "") + ek, nmAns: want })); }
  return out; }

/* --- Büyükten Küçüğe (Sayılara Sırayla Dokun'dan uyarlama: küçükten büyüğe yerine büyükten küçüğe, ve sayılar ardışık değil). Kartlara büyükten küçüğe dokun.
   Okul öncesi 3–5 kart, 10'a kadar; okul sonrası 4–6 kart, Zor'da iki basamaklı --- */
const nmCardSrc = (v) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="16" fill="#FFFFFF" stroke="#1F3A5C" stroke-width="5"/><text x="50" y="${v > 9 ? 66 : 70}" text-anchor="middle" font-family="Arial, sans-serif" font-size="${v > 9 ? 46 : 56}" font-weight="900" fill="#1F3A5C">${v}</text></svg>`);
function nmDescTrials(){ const { t, pre } = nmLvl(), L = pre ? [3, 4, 5][t] : [4, 5, 6][t], top = pre ? 10 : [20, 20, 99][t], out = [];
  const mix = (n) => { let q; do { q = shuffleArray(Array.from({length: n}, (_, i) => i)); } while(q.every((v, i) => v === i)); return q; };
  for(let g = 0; g < 4; g++){ const nums = shuffleArray(Array.from({length: top}, (_, i) => i + 1)).slice(0, L).sort((a, b) => b - a);
    out.push({ seq: nums.map(String), pics: nums.map(nmCardSrc), cards: mix(L), info:"<b>En büyükten</b> başla, büyükten küçüğe dokun" }); }
  return out; }

/* --- Say ve Dur (Kaç Tane?'den uyarlama: kaç tane olduğunu söylemek yerine istenen kadarını sayıp durmak). Nesnelere tek tek dokunarak say; tam istenen sayıya gelince Dur'a bas.
   Fazla dokunmak ya da yanlış yerde durmak hata sayar (sayılanlar sıfırlanır). Okul öncesi 10 nesneden 3–7; okul sonrası 20 nesneden 6–15 --- */
function nmCntTrials(){ const { t, pre } = nmLvl(), R = pre ? [[2, 4], [3, 6], [5, 8]][t] : [[5, 9], [8, 12], [11, 15]][t], out = [];
  for(let g = 0; g < 5; g++){ const target = nmRng(R[0], R[1]), n = Math.min(pre ? 10 : 20, target + nmRng(2, pre ? 3 : 5)); out.push({ k: NM_OBJ[g % NM_OBJ.length], n, target }); }
  return out; }
function nmCntRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), Hh = yzFit(isLs, H), cols = tr.n > 12 ? 5 : 4, rows = Math.ceil(tr.n / cols);
  const cs = Math.floor(Math.max(40, Math.min(((isLs ? W * 0.6 : W) - 24) / cols - 6, (Hh - (isLs ? 60 : 150)) / rows - 6, 84 * tabletScale())));
  const grid = `<div style="display:grid;grid-template-columns:repeat(${cols}, ${cs}px);gap:6px;justify-content:center">${Array.from({length: tr.n}, (_, i) => { const m = st.marks.indexOf(i);
    return `<button type="button" class="wm-pic${st.bad === i ? " bad" : m >= 0 ? " ok" : ""}" data-mt="${i}" style="width:${cs}px;height:${cs}px;padding:3px;position:relative">${ppImgTag(tr.k, "100%", m >= 0 ? "opacity:.45" : "")}${m >= 0 ? `<b style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:${Math.round(cs * 0.45)}px;color:#1E6FB8">${m + 1}</b>` : ""}</button>`; }).join("")}</div>`;
  const side = `<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><div style="display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:14px;background:#FFF4D6;border:3px solid #F5A524;font-weight:900;color:#1F3A5C">Tam <span style="font-size:28px;color:#1E6FB8">${tr.target}</span> tane</div><button type="button" class="wm-btn same" data-mtbtn="nm-stop" style="min-width:120px">✋ Dur</button></div>`;
  const info = st.phase === "fb" ? (st.okk ? "<b>Tam oldu!</b>" : "Saymaya baştan başla") : `Saydığın: <b>${st.marks.length}</b>`;
  return { info, body: dots + (isLs ? `<div style="display:flex;gap:18px;align-items:center;justify-content:center">${side}${grid}</div>` : `<div style="display:flex;flex-direction:column;gap:10px;align-items:center">${side}${grid}</div>`) }; }
function nmCntBad(st, i){ mtErr(); st.bad = i; st.marks = []; renderMtBoard(); const ti = st.ti; mtLater(() => { if(mtState === st && st.ti === ti){ st.bad = null; renderMtBoard(); } }, 700); }
function nmCntTap(i){ const st = mtState, tr = st.trials[st.ti]; if(st.phase !== "input" || st.marks.includes(i)) return; if(st.marks.length >= tr.target) return nmCntBad(st, i); st.marks.push(i); renderMtBoard(); }
function nmCntStop(){ const st = mtState; if(!st || st.kind !== "nmcnt" || st.phase !== "input") return; const tr = st.trials[st.ti]; if(st.marks.length !== tr.target) return nmCntBad(st, -1);
  st.phase = "fb"; st.okk = true; gameSfx("correct"); renderMtBoard(); mtLater(NEW_MT.next, 900); }

/* ===================== KAYIT ===================== */
const NM_QUIZ = { "nm-flash": nmFlashTrials, "nm-jar": nmJarTrials, "nm-more": nmMoreTrials, "nm-match": nmMatchTrials, "nm-line": nmLineTrials, "nm-big": nmBigTrials, "nm-skip": nmSkipTrials, "nm-bond": nmBondTrials, "nm-pm1": nmPm1Trials,
  "nm-equal": nmEqualTrials, "nm-ten": nmTenTrials, "nm-odd": nmOddTrials, "nm-place": nmPlaceTrials, "nm-add": nmAddTrials, "nm-left": nmLeftTrials, "nm-story": nmStoryTrials, "nm-share": nmShareTrials, "nm-miss": nmMissTrials, "nm-measure": nmMeasureTrials, "nm-money": nmMoneyTrials, "nm-frac": nmFracTrials };
["nm-odd","nm-big","nm-finger"].forEach(id => QZ_SPREAD_SKIP.add(id));   /* Çift – Tek düğmeleri sabit sırada; Hangisi Büyük? ve Parmakla Göster'de cevap yeri torbadan (nmPlace) */
/* KURAL (Sayı sorularının kimliği, 2026-11-30): her soruya görünen içeriğinden (uyaran, bakma karesi, soru, seçenekler) bir kimlik (qk) verilir; aynı soru bir oturumda iki kez çıkmaz.
   Böylece tekrar ayıklayıcı, uyaranı boş ya da hep aynı yazılı soruları (Bir Bakışta Kaç?, İkişer Say) "aynı soru" sanıp değiştirmez */
/* KURAL (Sayı sorularında tekrar, 2026-12-03; alan denetimi): kimlik sorunun kendisidir — uyaran (ya da bakma karesi) ve soru; uyaranı olmayan soruda seçenek takımı (sırası sayılmaz).
   Önceden kimlikte seçeneklerin sırası ve soru numarası vardı: aynı soru seçenekleri başka dizilince ayrı sayılıyor, turda iki kez geliyordu (Sayı Doğrusu, Bir Fazla, Blokla Ölç …).
   Ayıklanan soruların yerine aynı düzeyden yeni sorular üretilir; tur kısalmaz */
const nmKey = (tr) => { const s = [tr.stim || "", (tr.frames || []).join("")].join("‖"); return (s.replace(/‖/g, "").trim() ? s : (tr.opts || []).map(String).slice().sort().join("¦")) + "‖" + tr.prompt; };
const nmUniq = (f) => { const seen = new Set(), out = []; let want = 0; for(let b = 0; b < 6; b++){ const T = f() || []; if(!b) want = T.length; for(const tr of T){ if(out.length >= want) break; const k = nmKey(tr); if(seen.has(k)) continue; seen.add(k); tr.qk = "nm:" + k.length + ":" + k.slice(-60); out.push(tr); } if(out.length >= want) break; } return nmPlace(out); };
/* KURAL (Sayı cevap yeri üç kez art arda gelmez, 2026-12-06; denetim — Sayı–Miktar Eşle ve Hangisi Büyük?'te doğru cevap aynı yerde üç kez art arda geliyordu: torbalar arası geçişte ve sayı seçenekli sorularda genel dağıtıcı çalışmıyordu): bir turda doğru cevap aynı yerde üçüncü kez gelecekse başka bir yere alınır (seçenekleri sıralı dizilen sorular ve Tek mi Çift mi? hariç) */
function nmNoRun(T, id){ try{ if(id === "nm-odd" || !Array.isArray(T)) return T; for(let i = 2; i < T.length; i++){ const q = T[i]; if(!q || !Array.isArray(q.opts) || q.opts.length < 2 || q.ans == null || q.ans !== T[i - 1].ans || q.ans !== T[i - 2].ans) continue; const nums = q.opts.map(o => parseFloat(String(o).replace(/<[^>]+>/g, "").trim())); if(nums.every(v => !isNaN(v)) && nums.every((v, k) => !k || v >= nums[k - 1])) continue; const ys = q.opts.map((_, k) => k).filter(k => k !== q.ans), j = ys[Math.floor(Math.random() * ys.length)]; [q.opts[q.ans], q.opts[j]] = [q.opts[j], q.opts[q.ans]]; q.ans = j; } }catch(e){} return T; }
Object.keys(NM_QUIZ).forEach(id => { const f = NM_QUIZ[id]; NM_QUIZ[id] = () => nmNoRun(nmUniq(f), id); });
/* son geçiş (dengeleyicilerden sonra, tahta çizilirken bir kez): sayısal dengeleyici seçenekleri ardışık sayılara çevirip cevabın yerini kendisi seçiyor, atladığı sorular yüzünden yine üç kez art arda aynı yer çıkabiliyordu. Ardışık sayı seçeneklerinde pencere kaydırılır (cevap aynı, yeri değişir; sayılar 1'in altına inmez), ötekilerde yer değiştirilir */
function nmRunFix(T, id){ try{ if(id === "nm-odd" || !Array.isArray(T)) return T; for(let i = 2; i < T.length; i++){ const q = T[i]; if(!q || !Array.isArray(q.opts) || q.opts.length < 2 || q.ans == null || q.ans !== T[i - 1].ans || q.ans !== T[i - 2].ans) continue;
  const raw = q.opts.map(String), plain = raw.map(o => o.replace(/<[^>]+>/g, "").trim()), nums = plain.map(Number), k = raw.length;
  if(plain.every(x => /^\d+$/.test(x)) && nums.every((v, j) => !j || v === nums[j - 1] + 1)){ const a = nums[q.ans], ys = Array.from({length: k}, (_, r) => r).filter(r => r !== q.ans && a - r >= 1); if(!ys.length) continue; const r = ys[Math.floor(Math.random() * ys.length)], tmpl = (v) => raw[q.ans].replace(new RegExp("(^|>)(\\s*)" + a + "(\\s*)(<|$)"), "$1$2" + v + "$3$4"); const no = Array.from({length: k}, (_, j) => tmpl(a - r + j)); if(new Set(no).size < k) continue; q.opts = no; q.ans = r; continue; }
  if(nums.every(v => !isNaN(v)) && nums.every((v, j) => !j || v >= nums[j - 1])){ const j = T.findIndex((x, r) => r > i && x && x.ans != null && x.ans !== q.ans); if(j > i){ [T[i], T[j]] = [T[j], T[i]]; } continue; }   /* sıralı (ardışık olmayan) sayılar: sıra anlamlı, dokunulmaz */ /* KURAL (sıralı seçenekte soru yer değiştirir, 2026-12-06; sayi-sahne denetimi — Eşit Paylaş'ta cevap yine üç kez aynı yerde geliyordu): seçenekler değiştirilemiyorsa bu soru turda cevabı başka yerde olan sonraki bir soruyla yer değiştirir */
  const ys = q.opts.map((_, j) => j).filter(j => j !== q.ans), j = ys[Math.floor(Math.random() * ys.length)]; [q.opts[q.ans], q.opts[j]] = [q.opts[j], q.opts[q.ans]]; q.ans = j; } }catch(e){} return T; }
Object.assign(QZ, Object.fromEntries(Object.entries(NM_QUIZ).map(([id, f]) => [id, () => f()])));
Object.assign(NEW_MT.build, Object.fromEntries(Object.entries(NM_QUIZ).map(([id, f]) => [id, () => { mtState = { kind:"quiz", qid:id, trials: f(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; }])));
if(!NEW_MT_KINDS.includes("nmcnt")) NEW_MT_KINDS.push("nmcnt"); ["nm-count","nm-desc"].forEach(id => { if(!MT_UNIQ_IDS.includes(id)) MT_UNIQ_IDS.push(id); });
NEW_MT.build["nm-count"] = () => { mtState = { kind:"nmcnt", trials: nmCntTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; };
NEW_MT.start.nmcnt = function(){ const st = mtState; st.phase = "input"; st.marks = []; st.bad = null; st.okk = false; renderMtBoard(); };
NEW_MT.tap.nmcnt = nmCntTap; NEW_MT.btn["nm-stop"] = nmCntStop; SZ_RENDER.nmcnt = nmCntRender;
NEW_MT.build["nm-desc"] = () => { mtState = { kind:"seqw", trials: nmDescTrials(), ti:0, wrong:0, phase:"idle", placed:[], bad:{} }; return mtState.trials; };
const NM_EX = [ ["nm-flash", "Bir Bakışta Kaç?", "Bak ve Söyle", 5], ["nm-count", "Say ve Dur", "Say ve Dur", 7], ["nm-jar", "Kavanozda Kaç?", "Tahmin Et", 5], ["nm-more", "Hangisinde Daha Çok?", "Çoğu Bul", 4], ["nm-match", "Sayı–Miktar Eşle", "Eşle", 5],
  ["nm-line", "Sayı Doğrusunda Nerede?", "Oku", 6], ["nm-big", "Hangisi Büyük?", "Büyüğü Seç", 4], ["nm-skip", "İkişer, Beşer Say", "Ritmik Say", 6], ["nm-desc", "Büyükten Küçüğe", "Sırayla Dokun", 7], ["nm-bond", "Sayı Bağları", "Parçayı Bul", 6],
  ["nm-pm1", "Bir Fazla, Bir Eksik", "Bir İleri, Bir Geri", 5], ["nm-equal", "Eşitle", "Eşit Yap", 6], ["nm-ten", "Onluk Çerçeve", "Çerçeveyi Oku", 5], ["nm-odd", "Tek mi Çift mi?", "Eşle ve Karar Ver", 5], ["nm-place", "Basamak Değeri", "Onluk ve Birlik", 6, true],
  ["nm-add", "Toplama Kartları", "Topla", 6], ["nm-left", "Hangisinde Çok Kaldı?", "Kalanı Karşılaştır", 6], ["nm-story", "Ekle–Çıkar Hikâyesi", "Dinle ve Hesapla", 8], ["nm-share", "Eşit Paylaştır", "Paylaştır", 7], ["nm-miss", "Eksik Sayı", "Eksiği Bul", 6],
  ["nm-measure", "Blokla Ölç", "Ölç", 6], ["nm-money", "Kaç Lira Eder?", "Paraları Say", 7, true], ["nm-frac", "Yarım ve Çeyrek", "Parçaya Bak", 6, true],
  ["nm-finger", "Parmakla Göster", "Parmakları Say", 5] ];   /* 2026-12-01 h */
NM_EX.forEach(([id, label, st, sf, postOnly]) => { if(EXERCISES.some(e => e.id === id)) return;
  EXERCISES.push({ id, readingLevel: postOnly ? ["post"] : ["pre","post"], label, isMt: true, attrs: [], speedFactor: sf,   /* yeni çalışma (2026-11-30, Sayı ve Nicelik) */
    isDone: () => !!mtState && mtState.phase === "done", randomItem: () => ({}), stages: [ { label: st, instruction: () => ``, example: () => `` } ] }); });
if(!CATEGORIES.some(c => c.id === NM_CAT)) CATEGORIES.push({
  id: NM_CAT, readingLevel:["pre","post"], label:"Sayı ve Nicelik", sub:"Sayı Hissi · Sayı İlişkileri · Zihinden İşlem ve Problem", hidden: NM_HIDDEN,
  purpose:"Sayıları ve miktarları kavrama becerisini çalıştırır: bir bakışta çokluğu görme, sayıları karşılaştırma ve sıralama, sayıların parçalarını görme, zihinden toplama–çıkarma ve günlük sayı problemleri.",
  color:"#1E9A6A", group:"Sayısal Düşünme",
  exerciseIds:["nm-flash","nm-add","nm-skip","nm-count","nm-left","nm-bond","nm-jar","nm-story","nm-pm1","nm-more","nm-share","nm-equal","nm-match","nm-miss","nm-ten","nm-line","nm-measure","nm-odd","nm-big","nm-desc","nm-money","nm-place","nm-frac","nm-finger"],
  exerciseGroups:[["Sayı Hissi", ["nm-flash","nm-count","nm-jar","nm-finger","nm-more","nm-match","nm-line","nm-big"]], ["Sayı İlişkileri", ["nm-skip","nm-desc","nm-bond","nm-pm1","nm-equal","nm-ten","nm-odd","nm-place"]], ["Zihinden İşlem ve Problem", ["nm-add","nm-left","nm-story","nm-share","nm-miss","nm-measure","nm-money","nm-frac"]]] });
CATEGORY_IMPACT[NM_CAT] = { good:"Miktarları saymadan kavrar, sayıları karşılaştırır ve parçalarına ayırır; basit toplama–çıkarma problemlerini zihinden çözer.",
  watch:"Çokluğu tahmin etmekte, sayıları sıralamakta ya da sayının parçalarını görmekte zorlanabilir; işlemleri parmakla tek tek saymaya devam edebilir." };
DEV_REASON[NM_CAT] = "Sayı kavramını ve zihinden işlemi destekler";
const _nmCatIcon0 = categoryIconSVG;
categoryIconSVG = function(id, color){ if(id === NM_CAT){ const s = `stroke="${color}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"`;   /* KURAL (Sayı ve Nicelik simgesi, 2026-11-30): onluk çerçeve ve artı — çizgi simge */
  return `<svg viewBox="0 0 100 100"><rect x="10" y="24" width="56" height="34" rx="4" ${s}/><path d="M38 24V58M10 41H66" ${s}/><circle cx="24" cy="32" r="4" fill="${color}"/><circle cx="52" cy="32" r="4" fill="${color}"/><path d="M80 62V86M68 74H92" ${s}/></svg>`; } return _nmCatIcon0(id, color); };
Object.assign(INSTR_SHORT, {
  "nm-flash":[() => "Noktalar bir an görünecek. Saymadan kaç tane olduklarını anla ve sayıya dokun."], "nm-count":[() => "Nesnelere tek tek dokunarak say. Tam istenen sayıya gelince Dur'a bas."],
  "nm-jar":[() => "Kavanozdaki boncukları saymadan tahmin et. En yakın sayıya dokun."], "nm-more":[() => "Saymadan bak: hangi kutuda daha çok resim var? Ona dokun."],
  "nm-match":[() => "Sayıyla aynı miktarı ya da miktarla aynı sayıyı bul."], "nm-line":[() => "Sayı doğrusundaki oka bak. Ok hangi sayıyı gösteriyor?"],
  "nm-big":[() => "Sayıları karşılaştır. En büyüğüne dokun."], "nm-skip":[() => "Sayılar hep aynı kadar artıyor ya da azalıyor. Boşluğa gelen sayıyı bul."],
  "nm-desc":[() => "Kartlara en büyük sayıdan başlayarak büyükten küçüğe dokun."], "nm-bond":[() => "Üstteki sayı alttaki iki sayının toplamı. Boş daireye gelen sayıyı bul."],
  "nm-pm1":[() => "Sayının bir fazlasını ya da bir eksiğini bul."], "nm-equal":[() => "İki sıranın eşit olması için kaç tane eklemek ya da çıkarmak gerekir?"],
  "nm-ten":[() => "Onluk çerçeveye bak. Kaç nokta var, ya da 10 olması için kaç tane daha gerekir?"], "nm-odd":[() => "Nesneler ikişer eşlenmiş. Eşi olmayan kalırsa sayı tektir."],
  "nm-place":[() => "Mavi çubuk 10, sarı kare 1 eder. Sayıyı bul."], "nm-add":[() => "Kartlardaki noktaları ya da sayıları topla. Toplama dokun."],
  "nm-left":[() => "Çarpılı olanlar yendi. Kalanları karşılaştır; çok kalan tabağa dokun."], "nm-story":[() => "Hikâyeyi dinle. Sonunda kaç tane olduğunu bul."],
  "nm-share":[() => "Nesneler çocuklara eşit paylaştırılıyor. Her biri kaç tane alır?"], "nm-miss":[() => "İşlemde bir sayı eksik. Soru işaretinin yerine gelen sayıyı bul."],
  "nm-measure":[() => "Çubuğun kaç blok uzunluğunda olduğunu bul."], "nm-money":[() => "Paraları topla. Toplam kaç lira?"], "nm-frac":[() => "Şekillere bak. Yarısı ya da çeyreği boyalı olanı bul."] });
Object.assign(STRATEGIES, {
  "nm-flash":[0, "Gruplara Bak", "Noktaları ikişer, üçer grup olarak gör."], "nm-count":[0, "Dokun ve Söyle", "Her dokunuşta sayıyı yüksek sesle söyle."], "nm-jar":[0, "Bir Avuç", "Bir avuç kadar kısmı tahmin et, kavanozda kaç avuç var düşün."],
  "nm-more":[0, "Kalabalığa Bak", "Tek tek sayma; hangi kutu daha kalabalık, ona bak."], "nm-match":[0, "Say ve Karşılaştır", "Her grubu say, sayıyla karşılaştır."], "nm-line":[0, "Ortadan Başla", "Önce ortadaki sayıyı bul, oktan ileri ya da geri say."],
  "nm-big":[0, "Önce Onluklar", "İki basamaklı sayılarda önce onluklara bak."], "nm-skip":[0, "Farkı Bul", "İki komşu sayı arasındaki farkı bul."], "nm-desc":[0, "En Büyüğü Ara", "Her seferinde kalanların en büyüğünü bul."],
  "nm-bond":[0, "Parça–Bütün", "Bütünden bilinen parçayı çıkarınca öbür parça kalır."], "nm-pm1":[0, "Bir Adım", "Bir fazlası sonraki sayı, bir eksiği önceki sayıdır."], "nm-equal":[0, "Eşle", "Üst ve alttaki nesneleri tek tek eşle; eşsiz kalanları say."],
  "nm-ten":[0, "Boşları Say", "10'a kaç kaldığını boş kareleri sayarak bul."], "nm-odd":[0, "Eşi Var mı?", "Bütün nesnelerin eşi varsa çift, biri yalnız kalırsa tek."], "nm-place":[0, "Onlukla Başla", "Önce çubukları onar onar say, sonra birlikleri ekle."],
  "nm-add":[0, "Büyükten Devam Et", "Büyük sayıyı aklında tut, küçüğü üstüne say."], "nm-left":[0, "Kalanları Say", "Çarpılı olmayanları say ve karşılaştır."], "nm-story":[0, "Arttı mı Azaldı mı?", "Hikâyede sayı arttı mı, azaldı mı? Ona göre topla ya da çıkar."],
  "nm-share":[0, "Birer Birer Dağıt", "Herkese sırayla birer tane ver, bitene kadar."], "nm-miss":[0, "Saymaya Devam Et", "Küçük sayıdan büyüğe kadar say; kaç adım attın?"], "nm-measure":[0, "Uçtan Uca", "Blokları çubuğun başından sonuna kadar say."],
  "nm-money":[0, "Büyük Paradan Başla", "Önce büyük paraları, sonra küçükleri ekle."], "nm-frac":[0, "Eşit Parça", "Önce parçaların eşit olup olmadığına bak, sonra boyalıları say."] });
const NMI = (s) => s, NMD = (n, cx, cy) => Array.from({length: n}, (_, i) => `<circle cx="${cx + (i % 3) * 14}" cy="${cy + Math.floor(i / 3) * 14}" r="5" fill="#1E9A6A"/>`).join("");
Object.assign(SZ_ICONS, {
  "nm-flash": `<rect x="16" y="20" width="68" height="60" rx="8" fill="#fff" ${SZ_IC_S}/>${NMD(5, 36, 40)}<path d="M76 14L84 6M84 22L94 20" ${SZ_IC_S}/>`, "nm-count": `${NMD(6, 18, 30)}<rect x="62" y="34" width="28" height="22" rx="6" fill="#E5484D" ${SZ_IC_S} stroke-width="2"/><text x="76" y="50" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">DUR</text>`,
  "nm-jar": `<path d="M30 22H70Q78 26 78 36V82Q78 88 72 88H28Q22 88 22 82V36Q22 26 30 22Z" fill="#EAF6FD" ${SZ_IC_S}/>${Array.from({length: 12}, (_, i) => `<circle cx="${32 + (i % 4) * 12}" cy="${50 + Math.floor(i / 4) * 12}" r="4.5" fill="${["#E5484D","#2F6FDE","#F5B700","#2E9E4F"][i % 4]}"/>`).join("")}`,
  "nm-more": `<rect x="8" y="26" width="38" height="48" rx="6" fill="#fff" ${SZ_IC_S}/>${NMD(2, 18, 44)}<rect x="54" y="26" width="38" height="48" rx="6" fill="#fff" ${SZ_IC_S}/>${NMD(6, 60, 38)}`,
  "nm-match": `<text x="26" y="64" text-anchor="middle" font-size="36" font-weight="900" fill="#1E9A6A">3</text><path d="M42 50H56" ${SZ_IC_S} stroke-dasharray="4 3"/>${NMD(3, 64, 50)}`,
  "nm-line": `<path d="M8 60H92" ${SZ_IC_S} stroke-width="4"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${12 + i * 19} 54V66" ${SZ_IC_S}/>`).join("")}<path d="M50 50L44 38H56Z" fill="#E5484D"/>`,
  "nm-big": `<text x="28" y="64" text-anchor="middle" font-size="28" font-weight="900" fill="#9FB3C8">4</text><text x="68" y="68" text-anchor="middle" font-size="42" font-weight="900" fill="#1E9A6A">9</text>`,
  "nm-skip": `<text x="50" y="60" text-anchor="middle" font-size="20" font-weight="900" fill="#2A2340">2 4 ? 8</text>`, "nm-desc": `${[9, 5, 2].map((v, i) => `<rect x="${10 + i * 28}" y="${30 + i * 8}" width="24" height="30" rx="5" fill="#fff" ${SZ_IC_S} stroke-width="2"/><text x="${22 + i * 28}" y="${51 + i * 8}" text-anchor="middle" font-size="17" font-weight="900" fill="#1E9A6A">${v}</text>`).join("")}`,
  "nm-bond": `<path d="M50 34L30 62M50 34L70 62" ${SZ_IC_S}/><circle cx="50" cy="26" r="12" fill="#fff" ${SZ_IC_S}/><circle cx="28" cy="70" r="12" fill="#fff" ${SZ_IC_S}/><circle cx="72" cy="70" r="12" fill="#FFF4E0" stroke="#F5A524" stroke-width="3"/>`,
  "nm-pm1": `<text x="50" y="62" text-anchor="middle" font-size="34" font-weight="900" fill="#1E9A6A">±1</text>`, "nm-equal": `${NMD(5, 14, 32).replace(/cy="(\\d+)"/g, 'cy="32"')}<path d="M20 62H80M20 72H80" ${SZ_IC_S} stroke-width="5"/>`,
  "nm-ten": `<rect x="8" y="32" width="84" height="36" rx="4" fill="#fff" ${SZ_IC_S}/><path d="M24.8 32V68M41.6 32V68M58.4 32V68M75.2 32V68M8 50H92" stroke="#2A2340" stroke-width="1.5"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${16.4 + (i % 5) * 16.8}" cy="${41 + Math.floor(i / 5) * 18}" r="6" fill="#1E9A6A"/>`).join("")}`,
  "nm-odd": `${[0, 1].map(i => `<rect x="${10 + i * 30}" y="38" width="26" height="22" rx="6" fill="none" ${SZ_IC_S} stroke-width="2"/><circle cx="${17 + i * 30}" cy="49" r="5" fill="#1E9A6A"/><circle cx="${29 + i * 30}" cy="49" r="5" fill="#1E9A6A"/>`).join("")}<circle cx="80" cy="49" r="5" fill="#E5484D"/>`,
  "nm-place": `${[0, 1, 2].map(i => `<rect x="${12 + i * 14}" y="18" width="10" height="64" rx="2" fill="#2F6FDE" ${SZ_IC_S} stroke-width="1.5"/>`).join("")}${[0, 1, 2, 3].map(i => `<rect x="${60 + (i % 2) * 14}" y="${58 + Math.floor(i / 2) * 14}" width="10" height="10" rx="2" fill="#F5B700" ${SZ_IC_S} stroke-width="1.5"/>`).join("")}`,
  "nm-add": `<rect x="8" y="28" width="32" height="40" rx="6" fill="#fff" ${SZ_IC_S}/>${NMD(2, 16, 44)}<path d="M50 40V56M42 48H58" ${SZ_IC_S} stroke-width="5"/><rect x="62" y="28" width="32" height="40" rx="6" fill="#fff" ${SZ_IC_S}/>${NMD(3, 68, 40)}`,
  "nm-left": `<circle cx="50" cy="52" r="34" fill="#fff" ${SZ_IC_S}/>${NMD(3, 34, 44)}<path d="M36 64L44 72M44 64L36 72M50 64L58 72M58 64L50 72" stroke="#C62828" stroke-width="3"/>`,
  "nm-story": `<rect x="14" y="18" width="52" height="64" rx="6" fill="#fff" ${SZ_IC_S}/><path d="M24 34H56M24 46H56M24 58H44" ${SZ_IC_S} stroke-width="3"/><text x="78" y="70" text-anchor="middle" font-size="24" font-weight="900" fill="#1E9A6A">+−</text>`,
  "nm-share": `${[0, 1].map(i => `<circle cx="${30 + i * 40}" cy="30" r="9" fill="#FFD7B0" ${SZ_IC_S} stroke-width="2"/>`).join("")}${NMD(3, 16, 60)}${NMD(3, 56, 60)}`,
  "nm-miss": `<text x="50" y="60" text-anchor="middle" font-size="22" font-weight="900" fill="#2A2340">3+?=7</text>`, "nm-measure": `<rect x="10" y="30" width="72" height="14" rx="7" fill="#F28C28" ${SZ_IC_S} stroke-width="2"/>${[0, 1, 2, 3].map(i => `<rect x="${10 + i * 18}" y="54" width="16" height="16" rx="3" fill="#9FD8E6" ${SZ_IC_S} stroke-width="2"/>`).join("")}`,
  "nm-money": `<circle cx="36" cy="52" r="22" fill="#E6C35C" ${SZ_IC_S}/><text x="36" y="58" text-anchor="middle" font-size="16" font-weight="900" fill="#2A2340">5₺</text><circle cx="70" cy="58" r="16" fill="#D9D2B8" ${SZ_IC_S}/><text x="70" y="63" text-anchor="middle" font-size="12" font-weight="900" fill="#2A2340">1₺</text>`,
  "nm-frac": `<circle cx="50" cy="50" r="34" fill="#fff" ${SZ_IC_S}/><path d="M50 50V16A34 34 0 0 1 84 50Z" fill="#F28C28" ${SZ_IC_S} stroke-width="2"/><path d="M16 50H84M50 16V84" ${SZ_IC_S} stroke-width="2"/>` });


/* ===================== PARMAKLA GÖSTER (2026-12-01 h; kullanıcının gönderdiği el resimleri: yumruk ve 1–5 parmak) ===================== */
/* KURAL (Parmakla Göster, 2026-12-01 h): "Kaç parmak açık?" (sayıya dokun) ve "3 parmak gösteren eli bul" (ele dokun); iki elle toplam (5 ve 1–5, 6–10); okul sonrası Zor'da "10 olması için kaç parmak daha?".
   Okul öncesi Kolay 1–3 parmak ve 2 seçenek, Orta 0–5, Zor iki el de; okul sonrası Kolay 0–5, Orta iki el, Zor 10'a tamamlama da. Eller kimi zaman aynalanır (sol el) */
const nmElSrc = (k) => { try{ return (typeof NM_IMAGES !== "undefined" && NM_IMAGES && NM_IMAGES[k]) || ""; }catch(e){ return ""; } };
const nmHand = (n, flip) => `<img src="${nmElSrc("el_" + n)}" alt="" draggable="false" style="width:100%;height:100%;object-fit:contain;display:block;${flip ? "transform:scaleX(-1);" : ""}pointer-events:none">`;
function nmFingerTrials(){ const t = yzT(), pre = isPre(), N = NM_N(), out = [];   /* tur uzunluğu alanın öbür sayfalarıyla aynı (NM_N; önceden YZ_N: okul öncesi Kolay'da 4 soru) */ if(![0, 1, 2, 3, 4, 5].every(n => nmElSrc("el_" + n))) return out;
  const lo = pre && t === 0 ? 1 : 0, hi = pre && t === 0 ? 3 : 5, two = pre ? t === 2 : t >= 1, ten = !pre && t === 2, K = pre ? [2, 3, 3][t] : [3, 4, 4][t];
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), near = (v, a, b, k) => { const o = [v]; for(let g = 0; g < 60 && o.length < k; g++){ const d = v + (Math.random() < .5 ? -1 : 1) * rnd(1, 2); if(d >= a && d <= b && !o.includes(d)) o.push(d); } for(let d = a; o.length < k && d <= b; d++) if(!o.includes(d)) o.push(d); return o; };
  const one = (n, fl, w) => `<div style="width:${w};aspect-ratio:1/1;margin:0 auto">${nmHand(n, fl)}</div>`, pair = (b) => `<div style="display:flex;gap:4px;justify-content:center">${one(5, true, "min(30vw, calc(var(--zaIH,100vh) * 0.18), 120px)")}${one(b, false, "min(30vw, calc(var(--zaIH,100vh) * 0.18), 120px)")}</div>`;
  const kinds = Array.from({length: N}, (_, i) => ten && i % 3 === 2 ? "ten" : two && i % 3 === 1 ? "sum" : i % 2 ? "show" : "count"); let last = -1;
  shuffleArray(kinds).forEach(kd => { let n; for(let g = 0; g < 20; g++){ n = rnd(lo, hi); if(n !== last) break; } last = n; const fl = Math.random() < .4;
    if(kd === "count") out.push(qzMake(one(n, fl, "min(40vw, calc(var(--zaIH,100vh) * 0.24), 170px)"), near(n, lo, hi, K).map(nmBig), 0, { raw:true, text:true, prompt:"<b>Kaç parmak</b> açık?", say:"Kaç parmak açık?", replay: pre, nmAns: "c" + n }));
    else if(kd === "show"){ const o = near(n, lo, hi, K); out.push(qzMake("", o.map(v => nmHand(v, Math.random() < .3)), 0, { raw:true, prompt:`<b>${n}</b> parmak gösteren eli bul`, say:`${n} parmak gösteren eli bul.`, replay: true, nmAns: "s" + n })); }
    else if(kd === "sum"){ const b = rnd(1, 5), v = 5 + b; out.push(qzMake(pair(b), near(v, 5, 10, K).map(nmBig), 0, { raw:true, text:true, prompt:"İki elde <b>kaç parmak</b> açık?", say:"İki elde kaç parmak açık?", replay: pre, nmAns: "t" + v })); }
    else { const b = rnd(0, 4), v = 5 - b; out.push(qzMake(pair(b), near(v, 0, 5, K).map(nmBig), 0, { raw:true, text:true, prompt:"<b>10</b> olması için kaç parmak <b>daha</b> gerekir?", say:"On olması için kaç parmak daha gerekir?", nmAns: "x" + v })); } });
  out.forEach(tr => { tr._nmPos = true; }); return nmPlace(out); }
QZ["nm-finger"] = () => nmFingerTrials(); NEW_MT.build["nm-finger"] = () => { mtState = { kind:"quiz", qid:"nm-finger", trials: nmFingerTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; };
Object.assign(INSTR_SHORT, { "nm-finger":[() => "Eldeki açık parmakları say ya da söylenen sayıyı gösteren eli bul. Doğru olana dokun."] });
Object.assign(STRATEGIES, { "nm-finger":[0, "Beşi Tanı", "Bütün parmakları açık el 5'tir; öbür eldekileri 5'in üstüne say."] });
Object.assign(SZ_ICONS, { "nm-finger": `<path d="M34 86V56L26 40Q24 34 30 34L38 46V18Q38 12 44 12Q50 12 50 18V40V14Q50 8 56 8Q62 8 62 14V40V20Q62 14 68 14Q74 14 74 20V58Q74 86 52 86Z" fill="#FFD7B0" ${SZ_IC_S}/><text x="86" y="40" text-anchor="middle" font-size="22" font-weight="900" fill="#1E9A6A">4</text>` });

/* --- Bilişsel Oyun: Tüm Oyunlar satırı ve Sayı Adası --- */
/* KURAL (Sayı Adası görseli, 2026-12-01 h; kullanıcının ürettiği 3B ada): NM_IMAGES.isl_sayi (saydam) gimg("isl_sayi") ile; paket yüklenmemişse ortak ada görseli */
const _nmGimg0 = gimg; gimg = function(n){ if(n === "isl_sayi"){ const u = nmElSrc("isl_sayi"); if(u) return u; } return _nmGimg0(n); };
/* KURAL (Sayı Adası, 2026-11-30): Sayı ve Nicelik'in bütün dokunmalı çalışmaları Ses Adası'ndan sonra; 48 yıldızda açılır; Tüm Oyunlar'da "Sayı Oyunları" satırı. Ada görseli (isl_sayi) gelene kadar ortak ada görseli */
const NM_ISL_IDS = CATEGORIES.find(c => c.id === NM_CAT).exerciseIds.slice();
if(!NM_HIDDEN && !GAME_ISLANDS.some(i => i.id === "sayi")){ const si = GAME_ISLANDS.findIndex(i => i.id === "ses");
  GAME_ISLANDS.splice(si >= 0 ? si + 1 : GAME_ISLANDS.length, 0, { id:"sayi", name:"Sayı Adası", color:"#A8E0C6", ids: NM_ISL_IDS }); }
PROG_UNLOCK.sayi = 48;
ZA_AG_CATS.sayi = ["Sayı Oyunları","Sayı"]; ZA_AG_TONE.sayi = "#1E9A6A"; ZA_AG_INK.sayi = "#0F5C3E";
GAME_ISLAND_ICONS.sayi = '<svg viewBox="0 0 24 24" fill="none" stroke="#0F5C3E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="13" height="8" rx="1.5" fill="#A8E0C6"/><path d="M9.5 6V14M3 10H16M19 14V20M16 17H22"/></svg>';

/* --- Testler: Sayı Testi (plan: yeni testlerden) ve Bütüncül Test'e Sayı becerisi --- */
/* KURAL (Sayı Testi ve Bütüncül Test'te Sayı, 2026-11-30): Sayı Testi Sayı Adası'nın oyunlarından gelir (renk #1E9A6A); Bütüncül Test'e plana göre "Sayı" becerisi eklenir (Sosyal, o alan açılınca) */
if(!NM_HIDDEN && !ZA_TESTS.some(t => t.id === "sayi")) ZA_TESTS.push({ id:"sayi", name:"Sayı Testi", short:"Sayı", desc:"Sayı hissi, sayı ilişkileri ve zihinden işlem", isl:["sayi"], col:"#1E9A6A" });
/* KURAL (Bütüncül test en sonda, 2026-12-06; kullanıcı kararı — "Testlerde bütüncülü en sona al"): bütün testler eklendikten sonra Bütüncül Test listenin sonuna alınır — ana sayfanın Testler kutusunda, Testler sayfasında ve Sonuçlarım'da en sonda durur */
{ const __bi = ZA_TESTS.findIndex(t => t.id === "butuncul"); if(__bi >= 0 && __bi !== ZA_TESTS.length - 1) ZA_TESTS.push(ZA_TESTS.splice(__bi, 1)[0]); }
ZA_ART["t_sayi"] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true"><rect x="10" y="22" width="60" height="36" rx="5" fill="#fff" stroke="#1F3A5C" stroke-width="5"/><path d="M40 22V58M10 40H70" stroke="#1F3A5C" stroke-width="3"/><circle cx="25" cy="31" r="5" fill="#1E9A6A"/><circle cx="55" cy="31" r="5" fill="#1E9A6A"/><circle cx="25" cy="49" r="5" fill="#1E9A6A"/><path d="M82 62V88M69 75H95" stroke="#1E9A6A" stroke-width="7" stroke-linecap="round"/></svg>';
(() => { const B = ZA_TESTS.find(t => t.id === "butuncul"); if(B && !NM_HIDDEN && !B.areas.some(a => a[0] === "Sayı")){ B.areas = B.areas.concat([["Sayı",["sayi"]]]); B.isl = [...new Set(B.areas.flatMap(a => a[1]))]; B.desc = "Altı beceriden sırayla oyunlar; genel puan ve beceri profili"; } })();

/* ===================== DEĞERLENDİRME TURU: SAYI DOĞRUSU TAHMİNİ ===================== */
/* KURAL (Sayı ve Nicelik değerlendirme oyunu, 2026-11-30; plan: "Sayı Doğrusu Tahmini"): bir sayı verilir; dört sayı doğrusundan hangisinde ok o sayının yerini gösteriyor?
   Doğrularda yalnız uçlar yazılıdır (0 ve 10 / 20 / 100); çentik yoktur — tahmin edilir. Okul öncesi 0–10; okul sonrası 0–20 ve 0–100. Çeldirici oklar uzunluğun en az %20 kadar uzaktadır */
function nmEstSvg(max, val){ const X = (v) => 8 + 84 * v / max; return `<svg viewBox="0 0 100 40" style="width:100%;height:auto;display:block"><path d="M6 26H94" stroke="#1F3A5C" stroke-width="2.5" stroke-linecap="round"/><path d="M8 20V32M92 20V32" stroke="#1F3A5C" stroke-width="2"/><text x="8" y="39" text-anchor="middle" font-size="7" font-weight="800" fill="#1F3A5C">0</text><text x="92" y="39" text-anchor="middle" font-size="7" font-weight="800" fill="#1F3A5C">${max}</text><path d="M${X(val)} 18L${X(val) - 4} 8H${X(val) + 4}Z" fill="#E5484D"/></svg>`; }
function nmEstTrials(){ const t = yzT(), pre = isPre(), max = pre ? 10 : [20, 20, 100][t], K = pre ? 3 : 4, out = [], used = new Set();
  for(let g = 0; g < 200 && out.length < 12; g++){ const v = max === 100 ? nmRng(5, 95) : nmRng(1, max - 1); if(used.has(v)) continue; const gap = max * 0.2, wr = [];
    for(let z = 0; z < 60 && wr.length < K - 1; z++){ const w = max === 100 ? nmRng(2, 98) : nmRng(0, max); if(Math.abs(w - v) < gap || wr.some(x => Math.abs(x - w) < gap * 0.7)) continue; wr.push(w); } if(wr.length < K - 1) continue; used.add(v);
    out.push({ stim:`<div style="font-size:46px;font-weight:900;color:#1F3A5C;text-align:center;line-height:1">${v}</div>`, raw:true, text:true, opts: [v].concat(wr).map(x => `<div style="width:100%;min-width:120px">${nmEstSvg(max, x)}</div>`), ans:0, prompt:`<b>${v}</b> sayısı doğrunun neresinde? Oku doğru gösteren hangisi?`, say:`${v} sayısı doğrunun neresinde? Oku doğru gösteren hangisi?`, nmAns: v });
    const tr = out[out.length - 1], ord = shuffleArray(tr.opts.map((_, i) => i)); tr.opts = ord.map(i => tr.opts[i]); tr.ans = ord.indexOf(0); }
  return out; }
QZ["nm-est"] = () => nmEstTrials();
if(!NM_HIDDEN && !PLACE_DOMS.some(d => d.k === "sayi")){ PLACE_DOMS.push({ k:"sayi", nm:"Sayı ve nicelik", cats:[NM_CAT], kind:"qz", q:"nm-est" }); PLACE_TASK.sayi = "sayı doğrusu"; }

