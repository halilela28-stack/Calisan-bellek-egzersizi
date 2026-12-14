/* Zihin Atölyesi — zihin-15-el.js (16/16): El–Göz alanı (Görsel-Motor Bütünleme). En son yüklenir; zihin-9…14 yardımcılarını (szCap, SZ_ICONS, SZ_RENDER, yzT, yzDots, yzFit …) kullanır. */
/* KURAL (El–Göz alanı, 2026-12-01; kullanıcı onaylı yeni alanlar planı, 7. alan): yeni üst başlık "El–Göz" altında tek alan "Görsel-Motor Bütünleme"; üç bölüm: Kopyalama · İz Sürme · Hedefe Dokunma.
   Sayfalar parmakla çizilir, sürüklenir ya da dokunulur; hiçbir sayfası başka alanla ortak değildir, uyarlamalar plandaki kaynak oyundan yalnız bir kez yapılır. Çizim alanı tahtaya sığar, kaymaz
   (ZA_NOZOOM_KINDS: parmağın yeri ölçülür, tahta büyütülüp küçültülmez). Her yanlış (çizgi dışına çıkmak, yanlış noktaya / deliğe dokunmak, yanlış yere bırakmak, erken / geç dokunmak) bir hata sayar.
   Resim isteyen iki sayfa (Kelebekleri Yakala, Doğru Deliğe Dokun) 2026-12-01 c sürümünde eklendi (24 sayfa). Alan en az 15 sayfaya ulaşana kadar gizlidir (EL_HIDDEN) */
const EL_CAT = "elgoz", EL_HIDDEN = false;   /* 2026-12-01 q sürümü: 22 sayfa — alan açıldı */
const EL_GREEN = "#1E9E5A", EL_RED = "#E5484D", EL_INK = "#2E6FD8", EL_LINE = "#1F3A5C", EL_ORANGE = "#F5A524";
const EL_N = (long) => { const t = yzT(), p = isPre(); return long ? (p ? [2, 3, 3] : [3, 3, 4])[t] : (p ? [3, 4, 5] : [4, 5, 6])[t]; };
const elTier = (pre, post) => (isPre() ? pre : post)[yzT()];
const elD = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const elF = (v) => (Math.round(v * 10) / 10).toString();
const elPts = (pts) => pts.map(p => elF(p[0]) + "," + elF(p[1])).join(" ");
const elPathD = (pts, close) => "M" + pts.map(p => elF(p[0]) + " " + elF(p[1])).join("L") + (close ? "Z" : "");
function elResample(pts, step){ const out = [pts[0]]; for(let i = 1; i < pts.length; i++){ const a = pts[i - 1], b = pts[i], n = Math.max(1, Math.ceil(elD(a, b) / step)); for(let k = 1; k <= n; k++) out.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); } return out; }
function elSpline(cp, per){ const out = []; for(let i = 0; i < cp.length - 1; i++){ const p0 = cp[Math.max(0, i - 1)], p1 = cp[i], p2 = cp[i + 1], p3 = cp[Math.min(cp.length - 1, i + 2)];
  for(let k = 0; k < per; k++){ const t = k / per, t2 = t * t, t3 = t2 * t; out.push([0, 1].map(j => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3))); } }
  out.push(cp[cp.length - 1]); return out; }
const elArc = (cx, cy, rx, ry, a0, a1, n) => Array.from({length: n + 1}, (_, k) => { const a = (a0 + (a1 - a0) * k / n) * Math.PI / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
function elNear(G, p){ let m = 1e9; for(let i = 0; i < G.length; i++){ const dx = G[i][0] - p[0], dy = G[i][1] - p[1], d = dx * dx + dy * dy; if(d < m) m = d; } return Math.sqrt(m); }
function elSegDist(p, a, b){ const dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy; let u = L ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L : 0; u = Math.max(0, Math.min(1, u)); return Math.hypot(p[0] - a[0] - u * dx, p[1] - a[1] - u * dy); }
function elPolyDist(P, p){ let m = 1e9; for(let i = 0; i < P.length; i++){ const d = elSegDist(p, P[i], P[(i + 1) % P.length]); if(d < m) m = d; } return m; }
function elInside(P, p){ let c = false; for(let i = 0, j = P.length - 1; i < P.length; j = i++){ const a = P[i], b = P[j]; if((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
/* şekiller (nokta listesi, kapalı): boyama, sürükleme ve etrafından geçme sayfalarında ortak */
function elShape(sh, cx, cy, r){ const P = (n, rr, a0) => Array.from({length: n}, (_, k) => { const a = (a0 + 360 * k / n) * Math.PI / 180; return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; });
  if(sh === "circle") return P(64, r, 0);
  if(sh === "square") return [[cx - r * .86, cy - r * .86], [cx + r * .86, cy - r * .86], [cx + r * .86, cy + r * .86], [cx - r * .86, cy + r * .86]];
  if(sh === "triangle") return [[cx, cy - r], [cx + r * .97, cy + r * .72], [cx - r * .97, cy + r * .72]];
  if(sh === "star") return Array.from({length: 10}, (_, k) => { const a = (-90 + 36 * k) * Math.PI / 180, rr = k % 2 ? r * .46 : r; return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; });
  if(sh === "diamond") return [[cx, cy - r], [cx + r * .72, cy], [cx, cy + r], [cx - r * .72, cy]];
  if(sh === "hexagon") return P(6, r, -90);
  if(sh === "heart") return Array.from({length: 60}, (_, k) => { const t = 2 * Math.PI * k / 60; return [cx + r * Math.pow(Math.sin(t), 3), cy - r / 16 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) - r * .08]; });
  if(sh === "house") return [[cx - r * .8, cy + r * .85], [cx - r * .8, cy - r * .1], [cx, cy - r * .92], [cx + r * .8, cy - r * .1], [cx + r * .8, cy + r * .85]];
  if(sh === "fish") return elArc(cx - r * .15, cy, r * .75, r * .52, 200, 340, 18).concat([[cx + r, cy - r * .55], [cx + r, cy + r * .55]], elArc(cx - r * .15, cy, r * .75, r * .52, 20, 160, 18));
  if(sh === "moon") return elArc(cx, cy, r, r, 50, 310, 30).concat(elArc(cx + r * .5, cy, r * .78, r * .78, 280.6, 79.4, 24));
  if(sh === "cloud") return elArc(cx - r * .45, cy + r * .1, r * .45, r * .45, 90, 260, 10).concat(elArc(cx, cy - r * .2, r * .52, r * .52, 200, 340, 12), elArc(cx + r * .48, cy + r * .1, r * .45, r * .45, 280, 450, 10));
  return P(64, r, 0); }
const EL_SH_TR = { circle:"daire", square:"kare", triangle:"üçgen", star:"yıldız", diamond:"baklava", hexagon:"altıgen", heart:"kalp", house:"ev", fish:"balık", moon:"ay", cloud:"bulut" };
/* KURAL (renk körlüğünde ayırt edilen renkler, 2026-12-14 e; renk körlüğü denetimi): rengiyle ayırt edilmesi gereken görevlerde (kapı, küme, ok, iz, parça renkleri) kırmızı, yeşil ve mor uygulamanın ana paletindeki (ACC) tonlardır — önceki açık kırmızı (#E5484D) ile yeşil (#2E9E4F) yeşil-kırmızı renk körlüğünde (döteranopi, erkek çocukların yaklaşık %5'i) neredeyse aynı görünüyordu (benzetimde ΔE 4,5); mavi ile mor da karışıyordu. Doğru / yanlış geri bildirim renkleri değişmedi (✓ / ✗ işaretiyle birlikte). Ölçüm: renk_paleti.py */ const EL_COLS = ["#AD0003", "#2E6FD8", "#F5B700", "#0C6E4E", "#4B1F7A", "#F2780C", "#E5487B", "#12A4A9"];

/* --- parmak olayları: SVG koordinatına çevrilir; tahta yeniden çizilince yeniden bağlanır --- */
function elPt(svg, e){ const m = svg.getScreenCTM && svg.getScreenCTM(); if(!m) return null; const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(m.inverse()); return [q.x, q.y]; }
/* KURAL (çizerken ekran dönmez / çizim bozulmaz, 2026-12-05; kullanıcı kararı): El–Göz oyunu sürerken ekran yönü kilitlenmeye çalışılır (tarayıcı izin veriyorsa: ana ekrana eklenmiş Android uygulaması; iPhone / iPad web uygulamalarına bu izni vermez). Kilit oyun bitince ya da oyundan çıkılınca kalkar. Kilit yoksa da çizim bozulmaz: çizgiler ekran boyundan bağımsız saklanır, parmak ekrandayken ekran dönerse çizim yeni alanda kaldığı yerden sürer (basılıyken yeniden çizim kuralı) */
function elYonKilit(){ try{ const so = screen.orientation; if(!so || !so.lock || window._elKilit) return; window._elKilit = setInterval(() => { try{ if(!(typeof timerRunning !== "undefined" && timerRunning && mtState && /^el/.test(mtState.kind || ""))){ clearInterval(window._elKilit); window._elKilit = 0; so.unlock && so.unlock(); } }catch(e){} }, 800); const pr = so.lock(String(so.type || "").startsWith("landscape") ? "landscape" : "portrait"); if(pr && pr.catch) pr.catch(() => {}); }catch(e){} }
function elBind(id, h){ elYonKilit(); setTimeout(() => { const svg = document.getElementById(id); if(!svg || svg._elB) return; svg._elB = 1; const act = new Set(); svg._elAct = act; try{ const es = window._elSonAlan; if(es && es !== svg && !es.isConnected && es._elAct) es._elAct.forEach(q => act.add(q)); window._elSonAlan = svg; }catch(x){}   /* basılıyken yeniden çizim kuralı: parmak ekrandayken tahta yeniden çizildiyse (ekran döndü) basılı parmak yeni alana devredilir — hareketi ve kalkışı tanınır */
  svg.addEventListener("pointerdown", e => { e.preventDefault(); try{ svg.setPointerCapture(e.pointerId); }catch(x){} const p = elPt(svg, e); if(!p) return; if(e.isPrimary) act.clear(); act.add(e.pointerId); h.down && h.down(p, e); });
  svg.addEventListener("pointermove", e => { if(!act.has(e.pointerId)) return; e.preventDefault(); const p = elPt(svg, e); if(p && h.move) h.move(p, e); });
  const up = e => { if(!act.has(e.pointerId)) return; act.delete(e.pointerId); const p = elPt(svg, e); h.up && h.up(p, e); };
  svg.addEventListener("pointerup", up); svg.addEventListener("pointercancel", up); }, 0); }
const elOk = (st) => mtState === st && st.phase === "input";
const elSvg = (id, side, inner, vb) => `<svg id="${id}" viewBox="${vb || "0 0 100 100"}" style="width:${side}px;height:${side}px;display:block;margin:0 auto;touch-action:none;user-select:none;-webkit-user-select:none;background:#fff;border:2px solid var(--line, #D5DEE8);border-radius:16px;box-sizing:border-box">${inner}</svg>`;
const elBtns = (isLs, list) => `<div style="display:flex;${isLs ? "flex-direction:column;" : ""}gap:10px;justify-content:center;align-items:center;margin-top:${isLs ? 0 : 8}px">${list.map(([k, t, c]) => `<button type="button" class="wm-btn ${c || "same"}" data-mtbtn="${k}" style="min-width:${isLs ? 112 : 120}px">${t}</button>`).join("")}</div>`;
/* çizim alanının kenarı: dikeyde genişlik ve kalan yükseklik, yatayda yükseklik belirler; tablette büyür */
function elSide(W, H, isLs, o){ o = o || {}; const Hh = yzFit(isLs, H), k = o.k || 1, bw = o.btn ? (isLs ? 132 : 0) : 0, bh = o.btn ? (isLs ? 0 : 58) : 0;
  const s = isLs ? Math.min(Hh - 26 - (o.lsx || 0), (W - bw - 24) / (o.wide || 1)) : Math.min((W - 8) / (o.wide || 1), (Hh - bh - 30 - (o.extra || 0)) / k);
  return Math.max(140, Math.floor(Math.min(s, 520 * tabletScale()))); }
/* model + çizim alanı + düğmeler: yatayda yan yana; dikeyde model ile düğmeler üstte yan yana, alan altta (boş genişlik kullanılır) */
const elPlace = (isLs, top, model, area, btns) => isLs ? `<div style="display:flex;gap:14px;align-items:center;justify-content:center">${model}${area}${btns}</div>`
  : top ? `<div style="display:flex;flex-direction:column;gap:8px;align-items:center"><div style="display:flex;gap:16px;align-items:center;justify-content:center">${model}${btns}</div>${area}</div>`
  : `<div style="display:flex;flex-direction:column;gap:8px;align-items:center">${model}${area}${btns}</div>`;
const elLay = (isLs, parts) => isLs ? `<div style="display:flex;gap:14px;align-items:center;justify-content:center">${parts.join("")}</div>` : `<div style="display:flex;flex-direction:column;gap:8px;align-items:center">${parts.join("")}</div>`;
const elDone = (st, ok, ms) => { st.phase = "fb"; st.okk = ok; if(ok) gameSfx("correct"); renderMtBoard(); mtLater(NEW_MT.next, ms || (ok ? 1000 : 1700)); };

/* ===================== İZ SÜRME MOTORU: kılavuz çizgi (G), yarı genişlik (tol). Parmak kılavuzdan tol'dan fazla uzaklaşınca bir hata; kılavuzun noktalarının çoğu örtülünce biter ===================== */
function elTC(G, tol, need){ return { G, tol, need: need || .93, cov: new Uint8Array(G.length), nc: 0, exits: 0, out: false, ink: [], cur: null, lp: null }; }
function elTCSeg(tc, ok, gid){ const seg = { ok, pts: [], i: tc.ink.length }; tc.ink.push(seg); const g = document.getElementById(gid || "elInkG");
  if(g){ const el = document.createElementNS("http://www.w3.org/2000/svg", "polyline"); el.setAttribute("id", (gid || "elInkG") + "s" + seg.i); el.setAttribute("fill", "none"); el.setAttribute("stroke", ok ? EL_INK : EL_RED); el.setAttribute("stroke-width", tc.iw || 2.4); el.setAttribute("stroke-linecap", "round"); el.setAttribute("stroke-linejoin", "round"); if(tc.op) el.setAttribute("opacity", tc.op); g.appendChild(el); seg.el = el; seg.gid = gid || "elInkG"; } return seg; }
function elTCAdd(seg, p){ seg.pts.push(p); if(!seg.el || !seg.el.isConnected) seg.el = document.getElementById((seg.gid || "elInkG") + "s" + seg.i); if(seg.el) seg.el.setAttribute("points", elPts(seg.pts)); }
const elInkSvg = (tc, gid) => `<g id="${gid || "elInkG"}">${tc.ink.map(s => `<polyline id="${gid || "elInkG"}s${s.i}" points="${elPts(s.pts)}" fill="none" stroke="${s.ok ? EL_INK : EL_RED}" stroke-width="${tc.iw || 2.4}" stroke-linecap="round" stroke-linejoin="round"${tc.op ? ` opacity="${tc.op}"` : ""}/>`).join("")}</g>`;
function elTCCover(tc, p){ const t2 = tc.tol * tc.tol, G = tc.G; for(let i = 0; i < G.length; i++){ if(tc.cov[i]) continue; const dx = G[i][0] - p[0], dy = G[i][1] - p[1]; if(dx * dx + dy * dy <= t2){ tc.cov[i] = 1; tc.nc++; } } }
/* bir noktayı işler; dönen değer: "exit" (çizgiden çıktı), "done" (bitti) ya da null */
function elTCStep(tc, q, gid){ const d = elNear(tc.G, q); let ev = null;
  if(!tc.out && d > tc.tol + 1){ tc.out = true; tc.exits++; ev = "exit"; const last = tc.cur && tc.cur.pts[tc.cur.pts.length - 1]; tc.cur = elTCSeg(tc, false, gid); if(last) elTCAdd(tc.cur, last); }
  else if(tc.out && d < tc.tol - .5){ tc.out = false; const last = tc.cur && tc.cur.pts[tc.cur.pts.length - 1]; tc.cur = elTCSeg(tc, true, gid); if(last) elTCAdd(tc.cur, last); }
  elTCAdd(tc.cur, q); if(!tc.out) elTCCover(tc, q); if(tc.nc >= tc.G.length * tc.need) ev = ev || "done"; return ev; }
function elTCDown(tc, p, gid){ tc.out = elNear(tc.G, p) > tc.tol + 1; tc.cur = elTCSeg(tc, !tc.out, gid); tc.lp = p; elTCAdd(tc.cur, p); if(!tc.out) elTCCover(tc, p); }
function elTCMove(tc, p, gid, onExit){ if(!tc.cur || !tc.lp) return null; const seg = elResample([tc.lp, p], 1.2).slice(1); let res = null; for(const q of seg){ const ev = elTCStep(tc, q, gid); if(ev === "exit" && onExit) onExit(); if(ev === "done"){ res = "done"; break; } } tc.lp = p; return res; }
/* kılavuz görünüşleri: yol (iki kenarlı şerit), kesik çizgi, harf (soluk kalın iz + kesik orta çizgi) */
const elRoad = (pts, tol, close) => { const d = elPathD(pts, close); return `<path d="${d}" fill="none" stroke="#8FA6BD" stroke-width="${elF(tol * 2 + 1.6)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#EEF5FC" stroke-width="${elF(tol * 2 - .4)}" stroke-linecap="round" stroke-linejoin="round"/>`; };
const elStartDot = (p, n) => `<circle cx="${elF(p[0])}" cy="${elF(p[1])}" r="3.6" fill="${EL_GREEN}" stroke="#fff" stroke-width="1"/>${n ? `<text x="${elF(p[0])}" y="${elF(p[1] + 1.5)}" text-anchor="middle" font-size="4.2" font-weight="900" fill="#fff">${n}</text>` : ""}`;
const elFlag = (p) => `<g transform="translate(${elF(p[0])} ${elF(p[1])})"><path d="M-1 3V-9" stroke="${EL_LINE}" stroke-width="1.2"/><path d="M-1 -9H7L5 -6L7 -3H-1Z" fill="${EL_RED}" stroke="${EL_LINE}" stroke-width=".6"/><circle r="1.6" fill="${EL_LINE}"/></g>`;

/* --- İz sürme sayfalarının kılavuz yolları --- */
function elRoadPts(n, orient){ for(let g = 0; g < 60; g++){ const cp = Array.from({length: n}, (_, i) => [12 + 76 * i / (n - 1), 0]); let prev = 50;
    cp.forEach((c, i) => { let y; do{ y = 18 + Math.random() * 64; }while(i > 0 && i < n - 1 && Math.abs(y - prev) < 18); c[1] = i === 0 || i === n - 1 ? 25 + Math.random() * 50 : y; prev = c[1]; });
    let pts = elSpline(cp, 14); if(pts.some(p => p[1] < 12 || p[1] > 88)) continue; if(orient) pts = pts.map(p => [p[1], p[0]]); if(Math.random() < .5) pts = pts.reverse(); return pts; }
  return [[12, 50], [88, 50]]; }
const EL_DASH = {
  line: () => randomItem([[[12, 50], [88, 50]], [[15, 80], [85, 20]], [[50, 14], [50, 86]], [[14, 36], [86, 64]]]),   /* 2026-12-13 c: düz çizgi dört yönde (yatay, yükselen, dikey, hafif inen) */
  diag: () => [[15, 20], [85, 80]],
  zig: (k) => Array.from({length: 2 * k + 1}, (_, i) => [12 + 76 * i / (2 * k), i % 2 ? 32 : 68]),
  wave: (k) => Array.from({length: 81}, (_, i) => [12 + 76 * i / 80, 50 - 20 * Math.sin(Math.PI * 2 * k * i / 80)]),
  arch: () => elArc(50, 70, 36, 44, 180, 360, 40),
  steps: (k) => { const o = []; for(let i = 0; i < k; i++){ const x0 = 12 + 76 * i / k, x1 = 12 + 76 * (i + 1) / k, y = i % 2 ? 34 : 66, y2 = i % 2 ? 66 : 34; o.push([x0, y], [x1, y]); if(i < k - 1) o.push([x1, y2]); } return o; },
  mount: (k) => Array.from({length: 2 * k + 1}, (_, i) => [12 + 76 * i / (2 * k), i % 2 ? 22 : 75]),
  loops: (k) => Array.from({length: 161}, (_, i) => { const t = Math.PI * 2 * k * i / 160, a = 76 / (2 * Math.PI * k + 2.2); return [12 + a * (t + 1.1) - 13 * Math.sin(t), 55 - 16 * Math.cos(t)]; }) };
/* KURAL (tek tip tahta olmaz, 2026-12-13 c): Kesik Çizgiyi Geç'te her düzeyin çizgi listesi turdan uzundur (5 – 6 çizgi), tur her oturumda başka bir alt kümeyle açılır; önce düzeyin 3 – 4 çizgisi her oturumda aynen geliyordu */
const EL_DASH_PLAN = { pre:[[["line"],["diag"]], [["zig",2],["wave",1],["arch"],["mount",1],["steps",2]], [["zig",3],["wave",2],["steps",3],["mount",2],["arch"],["wave",1.5]]],
  post:[[["zig",3],["wave",2],["steps",3],["arch"],["mount",2],["zig",2]], [["zig",4],["wave",3],["steps",4],["mount",3],["loops",2],["wave",2.5]], [["loops",3],["wave",4],["zig",5],["loops",4],["mount",4],["steps",5]]] };
const EL_DASH_TR = { line:"düz çizgi", diag:"eğik çizgi", zig:"zikzak", wave:"dalga", arch:"kemer", steps:"basamak", mount:"dağlar", loops:"ilmek" };
/* harf ve şekiller (kalem darbeleri): okul öncesi şekiller ve yazı öncesi çizgiler, okul sonrası harf ve rakamlar */
const EL_LT = {
  "dikey çizgi": [[[50, 15], [50, 85]]], "yatay çizgi": [[[15, 50], [85, 50]]], "daire": [elArc(50, 50, 32, 32, -90, 270, 48)], "artı": [[[50, 15], [50, 85]], [[15, 50], [85, 50]]],
  "kare": [[[22, 22], [78, 22], [78, 78], [22, 78], [22, 22]]], "üçgen": [[[50, 15], [84, 80], [16, 80], [50, 15]]], "çarpı": [[[22, 22], [78, 78]], [[78, 22], [22, 78]]], "baklava": [[[50, 12], [78, 50], [50, 88], [22, 50], [50, 12]]],
  "zikzak": [EL_DASH.zig(3)], "dalga": [EL_DASH.wave(2)], "ilmek": [EL_DASH.loops(3)],
  L: [[[30, 15], [30, 85], [70, 85]]], T: [[[25, 15], [75, 15]], [[50, 15], [50, 85]]], E: [[[70, 15], [30, 15], [30, 85], [70, 85]], [[30, 50], [62, 50]]], F: [[[70, 15], [30, 15], [30, 85]], [[30, 50], [62, 50]]],
  H: [[[30, 15], [30, 85]], [[70, 15], [70, 85]], [[30, 50], [70, 50]]], A: [[[25, 85], [50, 15], [75, 85]], [[35, 60], [65, 60]]], K: [[[32, 15], [32, 85]], [[70, 15], [32, 56]], [[45, 43], [72, 85]]],
  M: [[[24, 85], [24, 15], [50, 58], [76, 15], [76, 85]]], N: [[[30, 85], [30, 15], [70, 85], [70, 15]]], V: [[[25, 15], [50, 85], [75, 15]]], Y: [[[25, 15], [50, 50], [75, 15]], [[50, 50], [50, 85]]], Z: [[[28, 15], [72, 15], [28, 85], [72, 85]]],
  "1": [[[36, 30], [54, 15], [54, 85]]], "4": [[[60, 85], [60, 15], [26, 62], [76, 62]]], "7": [[[28, 15], [72, 15], [44, 85]]],
  C: [elArc(56, 50, 32, 35, -40, -320, 40)], O: [elArc(50, 50, 26, 35, -90, 270, 48)], U: [[[28, 15], [28, 62]].concat(elArc(50, 62, 22, 23, 180, 0, 20), [[72, 15]])],
  S: [elArc(50, 32, 18, 17, -25, -270, 24).concat(elArc(50, 67, 19, 18, -90, 150, 26))], D: [[[30, 15], [30, 85]], [[30, 15], [44, 15]].concat(elArc(44, 50, 30, 35, -90, 90, 30), [[30, 85]])],
  P: [[[30, 85], [30, 15], [50, 15]].concat(elArc(50, 33, 19, 18, -90, 90, 20), [[30, 51]])], B: [[[30, 85], [30, 15], [50, 15]].concat(elArc(50, 32, 17, 17, -90, 90, 18), [[30, 49]]), [[30, 49], [52, 49]].concat(elArc(52, 67, 19, 18, -90, 90, 18), [[30, 85]])],
  "2": [elArc(50, 34, 19, 19, 200, 380, 24).concat([[28, 85], [74, 85]])], "3": [elArc(48, 32, 18, 17, 200, 450, 26).concat(elArc(48, 67, 20, 18, -90, 160, 26))], "5": [[[68, 15], [34, 15], [32, 47]].concat(elArc(48, 64, 22, 21, 225, 495, 30))] };
const EL_LT_PLAN = { pre:[["dikey çizgi","yatay çizgi","daire","artı"], ["kare","üçgen","çarpı","baklava"], ["zikzak","dalga","ilmek","baklava","üçgen"]],
  post:[["L","T","E","F","H","1"], ["A","K","M","N","V","Y","Z","4","7"], ["C","O","U","S","D","P","B","2","3","5"]] };
const elLtName = (k) => k.length === 1 ? (/\d/.test(k) ? `${k} rakamı` : `${k} harfi`) : k;
/* KURAL (tek tip tahta olmaz, 2026-12-13 c; gözle bakışta bulundu): Taşırmadan Boya ve Şeklin Etrafından Geç'te tur, düzeyin kendi şekillerinin yarısından çoğu + bütün şekillerden (11 şekil) karışık kalanla kurulur;
   önce her oturum düzeyin aynı 3 – 4 şekliyle açılıyordu. Zorluk fırça / şerit genişliğinden gelir, o düzeye göre değişmez. Turda aynı şekil iki kez gelmez */
const EL_SH_HEPSI = ["circle","square","triangle","diamond","hexagon","heart","house","fish","star","moon","cloud"];
function elKaris(cekirdek, N){ const k = Math.min(cekirdek.length, Math.floor(N / 2) + 1), a = shuffleArray(cekirdek.slice()).slice(0, Math.min(k, N)), b = shuffleArray(EL_SH_HEPSI.filter(x => !a.includes(x))); return shuffleArray(a.concat(b).slice(0, N)); }
function elPickN(list, lower, N){ const a = shuffleArray(list.slice()), b = shuffleArray([...new Set((lower || []).filter(x => !list.includes(x)))]); return a.concat(b).slice(0, N); }   /* alt düzey listesi birden çok düzeyden gelince aynı öğe iki kez alınmaz (2026-12-03) */

/* KURAL (Şeklin Etrafından Geç şeridi, 2026-12-03; alan denetimi): şerit, şeklin dışbükey zarfının her yönden aynı uzaklıktaki çizgisidir (yuvarlak köşeli). Önceden şekil büyütülerek
   çiziliyordu; kalp, balık, ay, yıldız ve bulutta şerit şeklin girintilerinden ve kuyruğundan geçiyor, şekle değiyordu (balıkta şerit kuyruğun tam üstündeydi). Turda aynı şekil iki kez gelmez */
function elRing(S, gap){ const out = []; for(let a = 0; a < 360; a += 3){ const u = [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)]; let best = S[0], bv = -1e9; S.forEach(p => { const v = p[0] * u[0] + p[1] * u[1]; if(v > bv){ bv = v; best = p; } }); out.push([best[0] + gap * u[0], best[1] + gap * u[1]]); }
  return out.filter((p, i, A) => !i || elD(p, A[i - 1]) > .05); }
/* eltrace trial: { G, tol, style, show (çizim), start(s), end, nm } */
function elTraceTrials(id){ const t = yzT(), pre = isPre(), N = EL_N(), out = [];
  if(id === "el-path"){ const tol = elTier([9, 8, 7], [7.5, 6.2, 5.2]), n = elTier([3, 4, 5], [4, 5, 6]);
    for(let i = 0; i < N; i++){ const P = elRoadPts(n, i % 2 === 1); out.push({ G: elResample(P, 1.5), tol, style:"road", P, need:.94 }); } }
  if(id === "el-dashed"){ const tol = elTier([7.5, 6.5, 6], [6, 5, 4.5]), plan = EL_DASH_PLAN[pre ? "pre" : "post"];
    const order = shuffleArray(plan[t].slice()).concat(shuffleArray((t ? plan[t - 1] : plan[1]).slice()));   /* Kolay'da da tur aynı çizgiyi iki kez göstermez (2026-12-03) */
    for(let i = 0; i < N; i++){ const [k, a] = order[i % order.length]; let P = EL_DASH[k](a); if(Math.random() < .5 && k !== "arch") P = P.slice().reverse(); out.push({ G: elResample(P, 1.5), tol, style:"dash", P, nm: EL_DASH_TR[k] }); } }
  if(id === "el-spiral"){ const turns = elTier([1.25, 1.6, 2], [2, 2.5, 3]);
    for(let i = 0; i < N; i++){ const r0 = 43, r1 = 5, a0 = Math.random() * 360, dir = Math.random() < .5 ? 1 : -1, spacing = (r0 - r1) / turns, tol = Math.min(8, spacing * .4), n = Math.round(turns * 60);
      const P = Array.from({length: n + 1}, (_, k) => { const u = k / n, a = (a0 + dir * 360 * turns * u) * Math.PI / 180, r = r0 - (r0 - r1) * u; return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]; });
      out.push({ G: elResample(P, 1.5), tol, style:"road", P, need:.94 }); } }
  if(id === "el-around"){ const tol = elTier([8, 7, 6], [6.5, 5.5, 4.6]), list = pre ? [["circle","square","triangle"], ["heart","house","diamond"], ["star","fish","heart","hexagon"]][t] : [["circle","square","triangle","hexagon"], ["heart","house","fish","diamond"], ["star","moon","cloud","fish"]][t];
    const lower = pre ? [["heart","house","diamond"], ["circle","square","triangle"], ["heart","house","diamond"]][t] : [["heart","house","fish","diamond"], ["circle","square","triangle","hexagon"], ["heart","house","fish","diamond"]][t];
    elKaris(list, N).forEach(sh => { const r = 21 - t * 1.5, S = elShape(sh, 50, 50, r), gap = tol + 4, ring = elRing(S, gap), col = randomItem(EL_COLS), G = elResample(ring.concat([ring[0]]), 1.5);
      out.push({ G, tol, style:"ring", P: ring, S, col, nm: EL_SH_TR[sh], need:.95 }); }); }
  if(id === "el-letter"){ const tol = elTier([9, 8, 7], [7, 6, 5.2]), plan = EL_LT_PLAN[pre ? "pre" : "post"];
    elPickN(plan[t], t ? plan[t - 1] : plan[1], N).forEach(k => { const strokes = EL_LT[k].map(s => elResample(s, 1.5)); out.push({ G: strokes.flat(), tol, style:"letter", strokes, nm: elLtName(k), need:.9 }); }); }
  return out; }
function elTraceRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), side = elSide(W, H, isLs), tc = st.tc;
  let g = "";
  if(tr.style === "road"){ g += elRoad(tr.P, tr.tol) + elStartDot(tr.P[0]) + elFlag(tr.P[tr.P.length - 1]); }
  else if(tr.style === "dash"){ g += `<path d="${elPathD(tr.P)}" fill="none" stroke="#5B7A99" stroke-width="1.6" stroke-dasharray="3 3" stroke-linecap="round" stroke-linejoin="round"/>` + elStartDot(tr.P[0]) + elFlag(tr.P[tr.P.length - 1]); }
  else if(tr.style === "ring"){ g += elRoad(tr.P, tr.tol, true) + `<path d="${elPathD(tr.S, true)}" fill="${tr.col}" stroke="${EL_LINE}" stroke-width="1.2" stroke-linejoin="round"/>` + elStartDot(tr.P[0]); }
  else if(tr.style === "letter"){ g += tr.strokes.map(s => `<path d="${elPathD(s)}" fill="none" stroke="#E6ECF3" stroke-width="${elF(tr.tol * 1.6)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${elPathD(s)}" fill="none" stroke="#9FB3C8" stroke-width="1.2" stroke-dasharray="2.4 2.4" stroke-linecap="round"/>`).join("") + tr.strokes.map((s, i) => elStartDot(s[0], tr.strokes.length > 1 ? i + 1 : 0)).join(""); }
  if(st.phase === "fb" && st.okk) g += `<path d="${tr.style === "letter" ? tr.strokes.map(s => elPathD(s)).join("") : elPathD(tr.P, tr.style === "ring")}" fill="none" stroke="${EL_GREEN}" stroke-width="1.4" stroke-dasharray="1 2.6" stroke-linecap="round"/>`;
  const nm = tr.nm ? ` <b>${tr.nm}</b>` : "";
  const info = st.phase === "fb" ? (tc && tc.exits ? `Bitti · çizginin dışına <b>${tc.exits}</b> kez çıktın` : "<b>Harika!</b> Hiç dışarı çıkmadın")
    : tr.style === "road" ? `Yeşil noktadan bayrağa kadar <b>yolun içinden</b> çiz · ${st.ti + 1}/${st.trials.length}`
    : tr.style === "dash" ? `Kesik çizginin${nm} <b>üstünden</b> geç · ${st.ti + 1}/${st.trials.length}`
    : tr.style === "ring" ? `${szCap(tr.nm)} şeklinin etrafındaki <b>şeridin içinden</b> dolaş · ${st.ti + 1}/${st.trials.length}`   /* KURAL (Şeklin Etrafından Geç yönergesi, 2026-12-03): önceki "şeride değme" yazısı yönergeyle (şeridin içinden dolaş) çelişiyordu */
    : `${szCap(tr.nm)}: ${tr.strokes.length > 1 ? "numaralı yeşil noktalardan başlayarak" : "yeşil noktadan başlayarak"} <b>üstünden</b> çiz · ${st.ti + 1}/${st.trials.length}`;
  if(st.phase === "input") elBind("elArea", elTraceH);
  return { info, body: dots + elSvg("elArea", side, g + (tc ? elInkSvg(tc) : "")) }; }
const elTraceH = { down(p){ const st = mtState; if(!st || st.kind !== "eltrace" || !elOk(st)) return; elTCDown(st.tc, p); },
  move(p){ const st = mtState; if(!st || st.kind !== "eltrace" || !elOk(st)) return; if(elTCMove(st.tc, p, null, () => mtErr()) === "done") elDone(st, !st.tc.exits); },
  up(){ const st = mtState; if(!st || st.kind !== "eltrace" || !st.tc) return; st.tc.cur = null; st.tc.lp = null; } };
function elTraceStart(){ const st = mtState, tr = st.trials[st.ti]; st.tc = elTC(tr.G, tr.tol, tr.need); st.tc.iw = tr.style === "letter" ? 3 : 2.4; st.phase = "input"; renderMtBoard(); }

/* ===================== NOKTALI KÂĞIT (eldot): noktadan noktaya parmak kaydırarak çizgi çizme; çubuk kipi (stick) iki nokta arasına dokunarak çubuk koyma ===================== */
const elK = (a, b) => a < b ? a + "-" + b : b + "-" + a;
const elGcd = (a, b) => b ? elGcd(b, a % b) : a;
function elGrid(C, R){ const cell = 80 / Math.max(C - 1, R - 1), x0 = 50 - cell * (C - 1) / 2, y0 = 50 - cell * (R - 1) / 2; return { C, R, cell, pos: (i) => [x0 + (i % C) * cell, y0 + Math.floor(i / C) * cell] }; }
function elWalk(C, R, k, diag, cmax, orthOnly){ const D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]], D8 = D4.concat([[1, 1], [1, -1], [-1, 1], [-1, -1]]), cm = cmax == null ? C - 1 : cmax;
  for(let g = 0; g < 300; g++){ let c = Math.floor(Math.random() * (cm + 1)), r = Math.floor(Math.random() * R); const S = new Set(), used = [[c, r]];
    for(let z = 0; z < 80 && S.size < k; z++){ const dirs = shuffleArray((diag && !orthOnly ? D8 : D4).slice()); let mv = false;
      for(const [dx, dy] of dirs){ const nc = c + dx, nr = r + dy; if(nc < 0 || nr < 0 || nc > cm || nr >= R) continue; const key = elK(r * C + c, nr * C + nc); if(S.has(key)) continue;
        if(dx && dy && S.has(elK(r * C + nc, nr * C + c)) && Math.random() < .7) continue; S.add(key); c = nc; r = nr; used.push([c, r]); mv = true; break; }
      if(!mv){ const [pc, pr] = randomItem(used); c = pc; r = pr; } }
    const cs = used.map(u => u[0]), rs = used.map(u => u[1]); if(S.size === k && Math.max(...cs) - Math.min(...cs) >= 1 && Math.max(...rs) - Math.min(...rs) >= 1) return S; }
  return new Set(); }
const elSig = (S) => [...S].sort().join("|");
function elMirror(S, C){ const o = new Set(); S.forEach(k => { const [a, b] = k.split("-").map(Number), m = (i) => Math.floor(i / C) * C + (C - 1 - i % C); o.add(elK(m(a), m(b))); }); return o; }
function elNorm(S, C){ const P = [...S].map(k => k.split("-").map(Number).map(i => [i % C, Math.floor(i / C)])); if(!P.length) return ""; const mc = Math.min(...P.flat().map(p => p[0])), mr = Math.min(...P.flat().map(p => p[1]));
  return P.map(s => s.map(p => (p[0] - mc) + ":" + (p[1] - mr)).sort().join("-")).sort().join("|"); }
/* Eksik Çizgiyi Çiz: 5 × 5 ızgarada simetrik şekiller (köşe listeleri); eksik çizgi simetriden bulunur */
const EL_MISS_FIG = { kare:[[[1,1],[3,1],[3,3],[1,3],[1,1]]], dikdörtgen:[[[0,1],[4,1],[4,3],[0,3],[0,1]]], ev:[[[1,2],[2,1],[3,2]], [[1,2],[1,4],[3,4],[3,2],[1,2]]], üçgen:[[[2,1],[0,3],[4,3],[2,1]]],
  baklava:[[[2,0],[4,2],[2,4],[0,2],[2,0]]], pencere:[[[0,0],[4,0],[4,4],[0,4],[0,0]], [[2,0],[2,4]], [[0,2],[4,2]]], ok:[[[0,2],[4,2]], [[2,0],[4,2],[2,4]]], merdiven:[[[1,0],[1,4]], [[3,0],[3,4]], [[1,1],[3,1]], [[1,3],[3,3]]] };
Object.assign(EL_MISS_FIG, { kupa:[[[0,0],[4,0],[4,1],[3,2],[1,2],[0,1],[0,0]], [[2,2],[2,4]], [[1,4],[3,4]]], çatı:[[[0,2],[2,0],[4,2]], [[0,2],[4,2]], [[1,2],[1,4],[3,4],[3,2]]], kum_saati:[[[0,0],[4,0],[0,4],[4,4],[0,0]]] });
function elFigSegs(fig, C){ const S = new Set(); fig.forEach(pl => { for(let i = 1; i < pl.length; i++){ const [c0, r0] = pl[i - 1], [c1, r1] = pl[i], dx = c1 - c0, dy = r1 - r0, g = elGcd(Math.abs(dx), Math.abs(dy)), sx = dx / g, sy = dy / g;
  for(let k = 0; k < g; k++) S.add(elK((r0 + sy * k) * C + c0 + sx * k, (r0 + sy * (k + 1)) * C + c0 + sx * (k + 1))); } }); return S; }
function elDotTrials(id){ const t = yzT(), pre = isPre(), N = EL_N(), out = [], seen = new Set();
  for(let g = 0; g < 400 && out.length < N; g++){ let tr = null;
    if(id === "el-dotcopy"){ const n = elTier([3, 3, 3], [4, 4, 5]), k = elTier([2, 3, 4], [4, 6, 8]), diag = pre ? t === 2 : t >= 1; tr = { mode:"copy", C:n, R:n, tgt: elWalk(n, n, k, diag), diag }; }
    if(id === "el-memdraw"){ const n = elTier([3, 3, 3], [4, 4, 4]), k = elTier([2, 3, 3], [3, 4, 6]), diag = !pre && t >= 1; tr = { mode:"mem", C:n, R:n, tgt: elWalk(n, n, k, diag), diag, memMs: elTier([4000, 4000, 5000], [4000, 5000, 5500]) }; }
    if(id === "el-symdraw"){ const h = elTier([2, 2, 2], [2, 3, 3]), R = elTier([3, 3, 4], [4, 4, 5]), C = 2 * h + 1, k = elTier([2, 3, 4], [4, 5, 7]), diag = pre ? t === 2 : t >= 1, L = elWalk(C, R, k, diag, h);
      if(![...L].some(s => s.split("-").map(Number).some(i => i % C < h))) continue; const M = new Set([...elMirror(L, C)].filter(s => !L.has(s))); if(!M.size) continue; tr = { mode:"sym", C, R, given: L, tgt: M, diag, axis: h }; }
    if(id === "el-missline"){ const C = 5, names = Object.keys(EL_MISS_FIG), nm = randomItem(pre ? names.filter(n => !["merdiven","kum_saati","pencere"].includes(n) || t === 2) : names), full = elFigSegs(EL_MISS_FIG[nm], C), mir = elMirror(full, C);
      if([...mir].some(s => !full.has(s))) continue; const cand = shuffleArray([...full].filter(s => !mir.has(s) || elMirror(new Set([s]), C).values().next().value !== s)), miss = new Set(), want = elTier([1, 1, 2], [1, 2, 3]);
      for(const s of cand){ if(miss.size >= want) break; const m = elMirror(new Set([s]), C).values().next().value; if(m === s || miss.has(m)) continue; miss.add(s); } if(miss.size < want) continue;
      tr = { mode:"miss", C, R:5, given: new Set([...full].filter(s => !miss.has(s))), tgt: miss, diag: true, nm: nm.replace("_", " ") }; }
    if(id === "el-sticks"){ const n = elTier([4, 4, 5], [5, 5, 6]), k = elTier([3, 4, 5], [5, 7, 9]), m = Math.min(n, k + 1), M = elWalk(m, m, k, false); if(!M.size) continue; tr = { mode:"stick", C:n, R:n, mC:m, model: M, tgt: M, diag:false }; }
    if(!tr || !tr.tgt.size) continue; const key = elSig(tr.tgt) + (tr.given ? "/" + elSig(tr.given) : ""); if(seen.has(key)) continue; seen.add(key); out.push(tr); }
  return out; }
function elDotSegSvg(Gd, S, col, w, dash){ return [...S].map(k => { const [a, b] = k.split("-").map(Number), p = Gd.pos(a), q = Gd.pos(b); return `<line x1="${elF(p[0])}" y1="${elF(p[1])}" x2="${elF(q[0])}" y2="${elF(q[1])}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`; }).join(""); }
function elDotGridSvg(Gd, live){ let s = ""; for(let i = 0; i < Gd.C * Gd.R; i++){ const p = Gd.pos(i); s += `<circle cx="${elF(p[0])}" cy="${elF(p[1])}" r="${live ? 2.2 : 1.8}" fill="#5B7A99"/>`; } return s; }
function elDotRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), Gd = elGrid(tr.C, tr.R), hasModel = tr.mode === "copy" || tr.mode === "stick";
  const side = elSide(W, H, isLs, hasModel && !isLs ? { k: 1.48, extra: 40 } : { btn: true, wide: hasModel && isLs ? 1.55 : 1 }), msz = Math.round(side * (isLs ? .55 : .48));
  const study = st.phase === "study", fb = st.phase === "fb", mine = st.segs || new Set(), w = tr.C >= 5 ? 2.6 : 3.2;
  let g = "";
  if(tr.mode === "sym") g += `<line x1="50" y1="4" x2="50" y2="96" stroke="${EL_RED}" stroke-width="1.2" stroke-dasharray="3 2"/>`;
  if(tr.mode === "stick" && !fb){ for(let i = 0; i < tr.C * tr.R; i++){ const c = i % tr.C, r = Math.floor(i / tr.C); [[1, 0], [0, 1]].forEach(([dx, dy]) => { if(c + dx >= tr.C || r + dy >= tr.R) return; const a = Gd.pos(i), b = Gd.pos(i + dx + dy * tr.C); g += `<line x1="${elF(a[0])}" y1="${elF(a[1])}" x2="${elF(b[0])}" y2="${elF(b[1])}" stroke="#EDF2F7" stroke-width="2.4" stroke-linecap="round"/>`; }); } }
  if(tr.given) g += elDotSegSvg(Gd, tr.given, EL_LINE, w);
  if(study) g += elDotSegSvg(Gd, tr.tgt, EL_LINE, w);
  if(fb){ let T = tr.tgt, M = mine; if(tr.mode === "stick" && st.okk){ T = mine; } else if(tr.mode === "stick"){ T = new Set(); }
    if(tr.mode === "stick" && !st.okk){ g += elDotSegSvg(Gd, mine, EL_RED, w); }
    else { g += elDotSegSvg(Gd, new Set([...T].filter(s => M.has(s))), EL_GREEN, w) + elDotSegSvg(Gd, new Set([...T].filter(s => !M.has(s))), EL_ORANGE, w, "2 2.2") + elDotSegSvg(Gd, new Set([...M].filter(s => !T.has(s))), EL_RED, w); } }
  else if(!study) g += `<g id="elSegs">${elDotSegSvg(Gd, mine, tr.mode === "stick" ? "#C77800" : EL_INK, tr.mode === "stick" ? w + .6 : w)}</g><line id="elRub" x1="0" y1="0" x2="0" y2="0" stroke="${EL_INK}" stroke-width="1.6" stroke-dasharray="2 2" stroke-linecap="round" opacity="0"/>`;
  g += elDotGridSvg(Gd, true);
  let model = "";
  if(hasModel){ const MG = tr.mode === "stick" ? elGrid(tr.mC, tr.mC) : Gd, MS = tr.mode === "stick" ? tr.model : tr.tgt;
    model = `<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><b style="font-size:12px;color:#B35C00">model</b>${elSvg("elModel", msz, (tr.mode === "stick" ? "" : elDotGridSvg(MG, false)) + elDotSegSvg(MG, MS, tr.mode === "stick" ? "#C77800" : EL_LINE, tr.mode === "stick" ? 4.2 : w))}</div>`; }
  const area = elSvg("elArea", side, g), cnt = tr.mode === "stick" ? ` · çubuk <b>${mine.size}/${tr.tgt.size}</b>` : "";
  const info = fb ? (st.okk ? "<b>Harika!</b> Tıpatıp aynı" : "Yeşil: doğru · turuncu: eksik · kırmızı: fazla") : study ? "<b>İyi bak, aklında tut…</b>"
    : tr.mode === "copy" ? `Modelin <b>aynısını</b> çiz: noktadan noktaya parmağını kaydır` : tr.mode === "mem" ? "Gördüğün çizgiyi <b>aynı yerine</b> çiz"
    : tr.mode === "sym" ? "Kırmızı çizginin öbür yanına şeklin <b>aynasını</b> çiz" : tr.mode === "miss" ? `Şekilde <b>eksik ${tr.tgt.size > 1 ? "çizgileri" : "çizgiyi"}</b> bul ve çiz` : `Çubuklarla modelin <b>aynısını</b> kur: iki noktanın arasına dokun${cnt}`;
  const top = hasModel && !isLs, bl = [["el-undo", "↶ Geri al", "diff"], ["el-done", "Bitti ✓", "same"]], btns = fb || study ? (top ? `<div style="width:120px"></div>` : "") : elBtns(isLs || top, bl);
  if(st.phase === "input") elBind("elArea", elDotH);
  return { info, body: dots + elPlace(isLs, top, model, area, btns) }; }
function elDotRedraw(st){ const tr = st.trials[st.ti], Gd = elGrid(tr.C, tr.R), g = document.getElementById("elSegs"), w = tr.C >= 5 ? 2.6 : 3.2; if(g) g.innerHTML = elDotSegSvg(Gd, st.segs, tr.mode === "stick" ? "#C77800" : EL_INK, tr.mode === "stick" ? w + .6 : w);
  if(tr.mode === "stick"){ const inf = document.querySelector("#board .wm-info b:last-child, #board .info b:last-child"); if(inf && /\d+\/\d+/.test(inf.textContent)) inf.textContent = `${st.segs.size}/${tr.tgt.size}`; } }
function elDotNear(st, p){ const tr = st.trials[st.ti], Gd = elGrid(tr.C, tr.R), r = Math.max(5, Gd.cell * .34); let best = -1, bd = 1e9; for(let i = 0; i < tr.C * tr.R; i++){ const d = elD(Gd.pos(i), p); if(d < bd){ bd = d; best = i; } } return bd <= r ? best : -1; }
const elDotH = { down(p){ const st = mtState; if(!st || st.kind !== "eldot" || !elOk(st)) return; const tr = st.trials[st.ti];
    if(tr.mode === "stick"){ const Gd = elGrid(tr.C, tr.R); let best = null, bd = 1e9; for(let i = 0; i < tr.C * tr.R; i++){ const c = i % tr.C, r = Math.floor(i / tr.C); [[1, 0], [0, 1]].forEach(([dx, dy]) => { if(c + dx >= tr.C || r + dy >= tr.R) return; const j = i + dx + dy * tr.C, a = Gd.pos(i), b = Gd.pos(j), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = elD(m, p); if(d < bd){ bd = d; best = elK(i, j); } }); }
      if(best && bd <= Gd.cell * .4){ const had = st.segs.has(best); if(had) st.segs.delete(best); else st.segs.add(best); st.hist.push([had ? "-" : "+", best]); elDotRedraw(st); } return; }
    st.curD = elDotNear(st, p); },
  move(p){ const st = mtState; if(!st || st.kind !== "eldot" || !elOk(st)) return; const tr = st.trials[st.ti]; if(tr.mode === "stick" || st.curD == null || st.curD < 0) return; const Gd = elGrid(tr.C, tr.R), a = Gd.pos(st.curD), rub = document.getElementById("elRub");
    if(rub){ rub.setAttribute("x1", elF(a[0])); rub.setAttribute("y1", elF(a[1])); rub.setAttribute("x2", elF(p[0])); rub.setAttribute("y2", elF(p[1])); rub.setAttribute("opacity", "1"); }
    const d = elDotNear(st, p); if(d < 0 || d === st.curD) return; const C = tr.C, dx = d % C - st.curD % C, dy = Math.floor(d / C) - Math.floor(st.curD / C), g = elGcd(Math.abs(dx), Math.abs(dy)), sx = dx / g, sy = dy / g;
    if(Math.abs(sx) > 1 || Math.abs(sy) > 1 || (!tr.diag && sx && sy)) return; const add = []; let c = st.curD;
    for(let k = 0; k < g; k++){ const n = c + sx + sy * C, key = elK(c, n); if(!st.segs.has(key) && !(tr.given && tr.given.has(key))){ st.segs.add(key); add.push(key); } c = n; }
    if(add.length){ st.hist.push(["+"].concat(add)); elDotRedraw(st); } st.curD = d; },
  up(){ const st = mtState; if(!st || st.kind !== "eldot") return; st.curD = null; const rub = document.getElementById("elRub"); if(rub) rub.setAttribute("opacity", "0"); } };
function elDotStart(){ const st = mtState, tr = st.trials[st.ti]; st.segs = new Set(); st.hist = []; st.okk = false;
  if(tr.mode === "mem"){ st.phase = "study"; renderMtBoard(); const ti = st.ti; mtLater(() => { if(mtState === st && st.ti === ti){ st.phase = "input"; renderMtBoard(); } }, tr.memMs); return; }
  st.phase = "input"; renderMtBoard(); }
function elDotUndo(){ const st = mtState; if(!st || st.kind !== "eldot" || st.phase !== "input") return; const h = st.hist.pop(); if(!h) return; const [op, ...ks] = h; ks.forEach(k => { if(op === "+") st.segs.delete(k); else st.segs.add(k); }); elDotRedraw(st); }
function elDotDone(){ const st = mtState; if(!st || st.kind !== "eldot" || st.phase !== "input") return; const tr = st.trials[st.ti]; if(!st.segs.size) return;
  const ok = tr.mode === "stick" ? elNorm(st.segs, tr.C) === elNorm(tr.model, tr.mC) : elSig(st.segs) === elSig(tr.tgt); if(!ok) mtErr(); elDone(st, ok, ok ? 1000 : 2200); }

/* ===================== ŞEKLİ ÇİZEREK KOPYALA (elfree): model şekil; boş kutuya serbest çizim; ölçek ve yer bağımsız karşılaştırma ===================== */
const EL_FREE = { "dikey çizgi": [[[50, 18], [50, 82]]], "yatay çizgi": [[[18, 50], [82, 50]]], "daire": [elArc(50, 50, 30, 30, 0, 360, 48)], "artı": [[[50, 18], [50, 82]], [[18, 50], [82, 50]]],
  "eğik çizgi": [[[25, 78], [75, 22]]], "ters eğik çizgi": [[[25, 22], [75, 78]]], "kare": [[[22, 22], [78, 22], [78, 78], [22, 78], [22, 22]]], "çarpı": [[[24, 24], [76, 76]], [[76, 24], [24, 76]]],
  "üçgen": [[[50, 18], [82, 78], [18, 78], [50, 18]]], "baklava": [[[50, 14], [76, 50], [50, 86], [24, 50], [50, 14]]], "ev": [[[25, 45], [50, 18], [75, 45], [75, 82], [25, 82], [25, 45], [75, 45]]],
  "çarpılı kare": [[[22, 22], [78, 22], [78, 78], [22, 78], [22, 22]], [[22, 22], [78, 78]], [[78, 22], [22, 78]]], "artılı daire": [elArc(50, 50, 30, 30, 0, 360, 48), [[50, 20], [50, 80]], [[20, 50], [80, 50]]],
  "yıldız": [Array.from({length: 6}, (_, k) => { const a = (-90 + 144 * k) * Math.PI / 180; return [50 + 33 * Math.cos(a), 52 + 33 * Math.sin(a)]; })] };
const EL_FREE_PLAN = { pre:[["dikey çizgi","yatay çizgi","daire"], ["artı","kare","eğik çizgi","ters eğik çizgi"], ["çarpı","üçgen","kare","artı"]], post:[["artı","kare","eğik çizgi","ters eğik çizgi","çarpı"], ["üçgen","baklava","ev","çarpı"], ["yıldız","çarpılı kare","artılı daire","baklava","ev"]] };
function elFreeTrials(){ const t = yzT(), plan = EL_FREE_PLAN[isPre() ? "pre" : "post"]; return elPickN(plan[t], t ? plan[t - 1] : plan[1], EL_N()).map(nm => ({ nm, M: EL_FREE[nm].map(s => elResample(s, 1.5)) })); }
function elFreeScore(M, ink, tol){ const I = [].concat(...ink.map(sg => sg.pts.length > 1 ? elResample(sg.pts, 1.5) : sg.pts)); if(I.length < 4) return { cov:0, pre:0 };
  const all = M.flat(), bb = (P) => { const xs = P.map(p => p[0]), ys = P.map(p => p[1]); return { x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) }; }, a = bb(all), b = bb(I);
  const sa = Math.max(a.x1 - a.x0, a.y1 - a.y0), sb = Math.max(b.x1 - b.x0, b.y1 - b.y0); if(sb < 12) return { cov:0, pre:0 };
  /* KURAL (Şekli Çizerek Kopyala puanlaması, 2026-12-05; kullanıcı kararı — "sıkılaştır"): çizim modele önce en ve boy ayrı ayrı oturtulur (biraz basık / uzun çizilmiş kare yine karedir; oran farkı %28'i geçerse tek ölçek kullanılır), sonra dar bir payla karşılaştırılır (okul sonrası 7, okul öncesi 7,5 birim; önceden 11 / 13). Önceden modelle ilgisiz bir zikzak altı modelde doğru sayılıyor, başka bir modelin çizimi %17 kabul ediliyordu; şimdi zikzak hiçbir modelde geçmiyor, başka model %3, doğru çizim %98 */
  let kx = sa / sb, ky = kx; { const aw = a.x1 - a.x0, ah = a.y1 - a.y0, bw = b.x1 - b.x0, bh = b.y1 - b.y0; if(aw > 20 && ah > 20 && bw > 10 && bh > 10){ const ex = aw / bw, ey = ah / bh, or = ex / ey; if(or > .72 && or < 1.39){ kx = ex; ky = ey; } } }
  const cxa = (a.x0 + a.x1) / 2, cya = (a.y0 + a.y1) / 2, cxb = (b.x0 + b.x1) / 2, cyb = (b.y0 + b.y1) / 2, J = I.map(p => [cxa + (p[0] - cxb) * kx, cya + (p[1] - cyb) * ky]);
  const cov = all.filter(p => elNear(J, p) <= tol).length / all.length, pre = J.filter(p => elNear(all, p) <= tol).length / J.length; return { cov, pre, J }; }
function elFreeRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), side = elSide(W, H, isLs, isLs ? { btn: true, wide: 1.55 } : { k: 1.48, extra: 40 }), msz = Math.round(side * (isLs ? .55 : .48));
  const mdl = tr.M.map(s => `<path d="${elPathD(s)}" fill="none" stroke="${EL_LINE}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`).join("");
  const area = elSvg("elArea", side, (st.phase === "fb" ? `<g opacity=".35">${tr.M.map(s => `<path d="${elPathD(s)}" fill="none" stroke="${EL_GREEN}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`).join("")}</g>` : "") + elInkSvg(st.tc));
  const model = `<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><b style="font-size:12px;color:#B35C00">model</b>${elSvg("elModel", msz, mdl)}</div>`;
  const info = st.phase === "fb" ? (st.okk ? `<b>Harika!</b> ${szCap(tr.nm)} oldu` : `Biraz farklı oldu · yeşil, olması gereken ${tr.nm}`) : `Modeldeki <b>${tr.nm}</b> şeklini kutuya kendin çiz, bitince Bitti'ye bas`;
  const btns = st.phase === "fb" ? (isLs ? "" : `<div style="width:120px"></div>`) : elBtns(true, [["el-clear", "✕ Sil", "diff"], ["el-done", "Bitti ✓", "same"]]);
  if(st.phase === "input") elBind("elArea", elFreeH);
  return { info, body: dots + elPlace(isLs, !isLs, model, area, btns) }; }
const elFreeH = { down(p){ const st = mtState; if(!st || st.kind !== "elfree" || !elOk(st)) return; st.tc.cur = elTCSeg(st.tc, true); elTCAdd(st.tc.cur, p); st.tc.lp = p; },
  move(p){ const st = mtState; if(!st || st.kind !== "elfree" || !elOk(st) || !st.tc.cur) return; if(elD(st.tc.lp, p) < .8) return; elTCAdd(st.tc.cur, p); st.tc.lp = p; },
  up(){ const st = mtState; if(st && st.kind === "elfree" && st.tc) st.tc.cur = null; } };
function elFreeOk(M, ink){ const pre = isPre(), sc = elFreeScore(M, ink, pre ? 7.5 : 7); return { sc, ok: sc.cov >= .8 && sc.pre >= .75 }; }   /* Şekli Çizerek Kopyala puanlaması kuralı: kabul eşiği tek yerde */
function elFreeStart(){ const st = mtState; st.tc = elTC([[0, 0]], 1); st.tc.iw = 3; st.phase = "input"; st.sc = null; renderMtBoard(); }
function elFreeDone(){ const st = mtState; if(!st || st.kind !== "elfree" || st.phase !== "input") return; const tr = st.trials[st.ti]; if(!st.tc.ink.some(s => s.pts.length > 2)) return;
  const { sc, ok } = elFreeOk(tr.M, st.tc.ink); st.sc = sc; if(!ok) mtErr(); elDone(st, ok, ok ? 1100 : 2000); }
function elClear(){ const st = mtState; if(!st || st.phase !== "input") return; if(st.kind === "elfree"){ st.tc = elTC([[0, 0]], 1); st.tc.iw = 3; renderMtBoard(); } }

/* ===================== NOKTALARI BİRLEŞTİR (elnum): sıradaki numaralı noktaya çizgi; yanlış numaraya varmak hata ===================== */
const EL_NUM_FIG = { uçurtma:[[50,10],[78,40],[50,90],[22,40]], ev:[[25,85],[25,45],[50,18],[75,45],[75,85]], baklava:[[50,12],[80,50],[50,88],[20,50]], taç:[[15,75],[15,30],[32,52],[50,22],[68,52],[85,30],[85,75]],
  balık:[[12,50],[32,30],[58,28],[76,44],[90,28],[90,72],[76,56],[58,72],[32,70]], gemi:[[12,60],[40,60],[40,12],[80,48],[52,48],[52,60],[88,60],[74,86],[26,86]],
  yıldız: Array.from({length: 10}, (_, k) => { const a = (-90 + 36 * k) * Math.PI / 180, r = k % 2 ? 16 : 38; return [50 + r * Math.cos(a), 54 + r * Math.sin(a)]; }),
  çam:[[50,8],[72,32],[58,32],[78,55],[62,55],[82,80],[56,80],[56,92],[44,92],[44,80],[18,80],[38,55],[22,55],[42,32],[28,32]], roket:[[50,8],[62,28],[62,62],[75,78],[60,74],[56,88],[44,88],[40,74],[25,78],[38,62],[38,28]],
  kalp: Array.from({length: 12}, (_, k) => { const t = 2 * Math.PI * k / 12; return [50 + 36 * Math.pow(Math.sin(t), 3), 48 - 36 / 16 * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))]; }),
  /* KURAL (tek tip tahta olmaz, 2026-12-13 c; gözle bakışta bulundu): Noktaları Birleştir 10 → 19 şekil; önce her düzeyde 3 – 4 şekil vardı, her oturum aynı şekillerle açılıyordu. Yeni şekiller düzeyin nokta sayısına uygun (Başlangıç 4 – 5, Orta 7 – 9, Zor 10 – 15 nokta) */
  "kare": [[26,26],[74,26],[74,74],[26,74]], "tekne": [[14,42],[86,42],[70,74],[30,74]], "beşgen": [[50,16],[84,42],[71,82],[29,82],[16,42]],
  "ok": [[14,42],[54,42],[54,22],[88,50],[54,78],[54,58],[14,58]], "araba": [[10,72],[10,52],[28,50],[36,30],[66,30],[76,50],[90,54],[90,72]], "mantar": [[38,88],[38,58],[14,58],[26,30],[50,16],[74,30],[86,58],[62,58],[62,88]],
  "kedi": [[22,16],[36,34],[64,34],[78,16],[82,58],[66,82],[50,88],[34,82],[18,58]], "kale": [[16,86],[16,24],[30,24],[30,38],[43,38],[43,24],[57,24],[57,38],[70,38],[70,24],[84,24],[84,86]],
  "tişört": [[30,18],[42,26],[58,26],[70,18],[88,34],[78,48],[68,42],[68,86],[32,86],[32,42],[22,48],[12,34]] };
const EL_NUM_PLAN = { pre:[["uçurtma","ev","baklava","kare","tekne","beşgen"], ["taç","balık","gemi","ok","araba","mantar","kedi"], ["yıldız","balık","gemi","çam","mantar","kedi","kale"]], post:[["balık","gemi","taç","yıldız","ok","araba","mantar","kedi"], ["yıldız","çam","roket","kalp","kale","tişört"], ["çam","roket","yıldız","kalp","kale","tişört"]] };
/* KURAL (Noktaları Birleştir noktaları, 2026-12-03; alan denetimi): ardışık iki nokta birbirine yakalama yarıçapından yakın olmaz (gemide 5 → 6 dokunmadan kendiliğinden birleşiyordu: noktalar yeniden çizildi);
   numaralar alanın içinde kalır (çam ve roketin tepe numarası kenardan taşıyordu: şekil kenara çok yakınsa ortaya doğru küçültülür). Okul sonrası Zor'da tur Orta'dan kısa olmaz (alt düzeylerin şekilleri de kullanılır) */
function elNumTrials(){ const t = yzT(), pre = isPre(), plan = EL_NUM_PLAN[pre ? "pre" : "post"], sub = elTier([0, 0, 0], [0, 1, 1]), hr = elTier([7, 6.5, 6], [6, 5.2, 4.6]);
  return elPickN(plan[t], t ? plan.slice(0, t).flat() : plan[1], EL_N()).map(nm => { let P = EL_NUM_FIG[nm].map(p => p.slice()); if(P.some(p => p[0] < 12 || p[0] > 88 || p[1] < 12 || p[1] > 88)) P = P.map(p => [50 + (p[0] - 50) * .84, 52 + (p[1] - 50) * .84]); if(sub){ const Q = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; Q.push(p); if(elD(p, q) > 22) Q.push([(p[0] + q[0]) / 2 + (Math.random() - .5) * 2, (p[1] + q[1]) / 2 + (Math.random() - .5) * 2]); }); P = Q; }
    if(t === 2 && !pre && Math.random() < .5) P = P.map(p => [100 - p[0], p[1]]); return { nm, P, hr, col: randomItem(EL_COLS) }; }); }
function elNumRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), side = elSide(W, H, isLs), n = tr.P.length, k = st.k || 0, cx = tr.P.reduce((a, p) => a + p[0], 0) / n, cy = tr.P.reduce((a, p) => a + p[1], 0) / n;
  const done = st.phase === "fb", path = tr.P.slice(0, k + 1).concat(done ? [tr.P[0]] : []);
  let g = done ? `<path d="${elPathD(tr.P, true)}" fill="${tr.col}" opacity=".35"/>` : "";
  g += `<g id="elNumLines"><polyline points="${elPts(path)}" fill="none" stroke="${done ? EL_GREEN : EL_INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g><line id="elRub" x1="0" y1="0" x2="0" y2="0" stroke="${EL_INK}" stroke-width="1.6" stroke-dasharray="2 2" opacity="0"/>`;
  tr.P.forEach((p, i) => { const nx = i === (k + 1) % n && !done, dx = p[0] - cx, dy = p[1] - cy, L = Math.hypot(dx, dy) || 1, lx = p[0] + dx / L * 6.2, ly = p[1] + dy / L * 6.2 + 1.6;
    g += `<circle id="elN${i}" cx="${elF(p[0])}" cy="${elF(p[1])}" r="${nx ? 2.8 : 2.1}" fill="${i <= k || done ? EL_INK : nx ? EL_GREEN : "#5B7A99"}"/><text x="${elF(lx)}" y="${elF(ly)}" text-anchor="middle" font-size="${n > 14 ? 4.2 : 4.8}" font-weight="900" fill="${nx ? EL_GREEN : EL_LINE}">${i + 1}</text>`; });
  const info = done ? `<b>Harika!</b> Bir ${tr.nm} çıktı` : k === 0 && !st.started ? `<b>1</b>'den başla, sırayla bütün noktaları birleştir · ${st.ti + 1}/${st.trials.length}` : k + 1 >= n ? "Son olarak <b>1</b>'e dön ve şekli kapat" : `Sıradaki nokta: <b>${k + 2}</b>`;
  if(st.phase === "input") elBind("elArea", elNumH);
  return { info, body: dots + elSvg("elArea", side, g) }; }
function elNumRedraw(st){ const tr = st.trials[st.ti], g = document.getElementById("elNumLines"); if(g) g.innerHTML = `<polyline points="${elPts(tr.P.slice(0, st.k + 1))}" fill="none" stroke="${EL_INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  tr.P.forEach((p, i) => { const c = document.getElementById("elN" + i); if(c){ const nx = i === (st.k + 1) % tr.P.length; c.setAttribute("fill", i <= st.k ? EL_INK : nx ? EL_GREEN : "#5B7A99"); c.setAttribute("r", nx ? 2.8 : 2.1); } }); }
const elNumH = { down(p){ const st = mtState; if(!st || st.kind !== "elnum" || !elOk(st)) return; const tr = st.trials[st.ti]; st.drag = elD(p, tr.P[st.k]) <= tr.hr * 1.3; st.bad = -1; if(st.drag && !st.started){ st.started = true; } },
  move(p){ const st = mtState; if(!st || st.kind !== "elnum" || !elOk(st) || !st.drag) return; const tr = st.trials[st.ti], n = tr.P.length, a = tr.P[st.k], rub = document.getElementById("elRub");
    if(rub){ rub.setAttribute("x1", elF(a[0])); rub.setAttribute("y1", elF(a[1])); rub.setAttribute("x2", elF(p[0])); rub.setAttribute("y2", elF(p[1])); rub.setAttribute("opacity", "1"); }
    const nx = (st.k + 1) % n; if(elD(p, tr.P[nx]) <= tr.hr){ if(nx === 0){ st.drag = false; elDone(st, true); return; } st.k = nx; st.bad = -1; elNumRedraw(st); return; }
    for(let i = 0; i < n; i++){ if(i <= st.k || i === nx) continue; if(elD(p, tr.P[i]) <= tr.hr * .8){ if(st.bad !== i){ st.bad = i; mtErr(); const c = document.getElementById("elN" + i); if(c){ c.setAttribute("fill", EL_RED); setTimeout(() => { if(c.isConnected) c.setAttribute("fill", "#5B7A99"); }, 500); } } return; } }
    if(st.bad >= 0 && elD(p, tr.P[st.bad]) > tr.hr * 1.4) st.bad = -1; },
  up(){ const st = mtState; if(!st || st.kind !== "elnum") return; st.drag = false; const rub = document.getElementById("elRub"); if(rub) rub.setAttribute("opacity", "0"); } };
function elNumStart(){ const st = mtState; st.k = 0; st.started = false; st.drag = false; st.phase = "input"; renderMtBoard(); }

/* ===================== ENGELLERE DEĞME (elobst): başlangıçtan hedefe, taşlara değmeden çiz ===================== */
function elObstTrials(){ const t = yzT(), N = EL_N(), m = elTier([3, 5, 6], [5, 7, 9]), clr = elTier([7, 6, 5.5], [6, 5, 4.5]), out = [];
  for(let g = 0; g < 400 && out.length < N; g++){ const vert = Math.random() < .4, S = vert ? [20 + Math.random() * 60, 9] : [9, 20 + Math.random() * 60], E = vert ? [20 + Math.random() * 60, 91] : [91, 20 + Math.random() * 60], O = [];
    for(let z = 0; z < 200 && O.length < m; z++){ const r = 5 + Math.random() * elTier([4, 4, 3.5], [4, 3.5, 3]), c = [14 + Math.random() * 72, 14 + Math.random() * 72]; if(elD(c, S) < r + 12 || elD(c, E) < r + 12 || O.some(o => elD(o.c, c) < o.r + r + 3)) continue; O.push({ c, r }); }
    if(O.length < m) continue; const n = 50, free = (x, y) => O.every(o => elD(o.c, [x, y]) >= o.r + clr), id = (p) => Math.max(0, Math.min(n - 1, Math.round(p[1] / 2))) * n + Math.max(0, Math.min(n - 1, Math.round(p[0] / 2))), seen = new Uint8Array(n * n), Q = [id(S)]; seen[id(S)] = 1; let ok = false;
    while(Q.length){ const c = Q.shift(); if(c === id(E)){ ok = true; break; } const x = c % n, y = Math.floor(c / n); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const nx = x + dx, ny = y + dy; if(nx < 1 || ny < 1 || nx >= n - 1 || ny >= n - 1) return; const j = ny * n + nx; if(seen[j] || !free(nx * 2, ny * 2)) return; seen[j] = 1; Q.push(j); }); }
    if(!ok) continue;
    /* engellerin arasından geçmek gerekir: düz çizgi en az bir taşa değer (Kolay'da şart değil) */
    if(t > 0 && !O.some(o => elSegDist(o.c, S, E) < o.r + 2)) continue; out.push({ S, E, O, rH: 7 }); }
  return out; }
const elRock = (o) => `<circle cx="${elF(o.c[0])}" cy="${elF(o.c[1])}" r="${elF(o.r)}" fill="#A7B2BE" stroke="#6B7B8C" stroke-width="1"/><circle cx="${elF(o.c[0] - o.r * .3)}" cy="${elF(o.c[1] - o.r * .3)}" r="${elF(o.r * .28)}" fill="#C9D2DB"/>`;
function elObstRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), side = elSide(W, H, isLs);
  const g = tr.O.map(elRock).join("") + `<circle cx="${elF(tr.S[0])}" cy="${elF(tr.S[1])}" r="5" fill="${EL_GREEN}" stroke="#fff" stroke-width="1"/>` + `<polygon points="${elPts(elShape("star", tr.E[0], tr.E[1], 6))}" fill="#F5B700" stroke="#B37A00" stroke-width=".8"/>`;
  const info = st.phase === "fb" ? (st.hits ? `Yıldıza vardın · taşlara <b>${st.hits}</b> kez değdin` : "<b>Harika!</b> Hiçbir taşa değmedin") : `Yeşil noktadan <b>yıldıza</b> çiz, <b>taşlara değme</b> · ${st.ti + 1}/${st.trials.length}`;
  if(st.phase === "input") elBind("elArea", elObstH);
  return { info, body: dots + elSvg("elArea", side, g + elInkSvg(st.tc)) }; }
const elObstH = { down(p){ const st = mtState; if(!st || st.kind !== "elobst" || !elOk(st)) return; const tr = st.trials[st.ti], last = st.tc.ink.length ? st.tc.ink[st.tc.ink.length - 1].pts.slice(-1)[0] : null;
    if(elD(p, tr.S) > tr.rH * 1.4 && !(last && elD(p, last) < 9)) { st.tc.lp = null; return; } st.inR = -1; st.tc.cur = elTCSeg(st.tc, true); elTCAdd(st.tc.cur, p); st.tc.lp = p; },
  move(p){ const st = mtState; if(!st || st.kind !== "elobst" || !elOk(st) || !st.tc.lp) return; const tr = st.trials[st.ti];
    for(const q of elResample([st.tc.lp, p], 1.2).slice(1)){ const hit = tr.O.findIndex(o => elD(o.c, q) < o.r + .6);
      if(hit >= 0 && st.inR < 0){ st.inR = hit; st.hits++; mtErr(); st.tc.cur = elTCSeg(st.tc, false); elTCAdd(st.tc.cur, st.tc.lp); }
      else if(hit < 0 && st.inR >= 0 && elD(tr.O[st.inR].c, q) > tr.O[st.inR].r + 1.6){ st.inR = -1; st.tc.cur = elTCSeg(st.tc, true); elTCAdd(st.tc.cur, st.tc.lp); }
      elTCAdd(st.tc.cur, q); st.tc.lp = q; if(elD(q, tr.E) <= 6.5){ st.tc.lp = null; elDone(st, !st.hits); return; } } },
  up(){ const st = mtState; if(st && st.kind === "elobst" && st.tc){ st.tc.lp = null; st.tc.cur = null; } } };
function elObstStart(){ const st = mtState; st.tc = elTC([[0, 0]], 1); st.hits = 0; st.inR = -1; st.phase = "input"; renderMtBoard(); }

/* ===================== TAŞIRMADAN BOYA (elpaint): şeklin içini parmakla boya; boyanın merkezi şeklin dışına çıkarsa hata; içi yeterince dolunca biter ===================== */
function elPaintTrials(){ const t = yzT(), pre = isPre(), list = pre ? [["circle","square","heart"], ["star","house","fish","heart"], ["star","moon","cloud","fish"]][t] : [["heart","house","fish","star"], ["star","moon","cloud","fish"], ["star","moon","cloud","heart"]][t];
  const br = elTier([8, 7, 6], [6.5, 5.5, 4.6]), sc = elTier([1, .95, .9], [.95, .88, .8]);
  const L3 = pre ? [["circle","square","heart"], ["star","house","fish","heart"], ["star","moon","cloud","fish"]] : [["heart","house","fish","star"], ["star","moon","cloud","fish"], ["star","moon","cloud","heart"]];   /* KURAL (Taşırmadan Boya tur uzunluğu, 2026-12-03): tur EL_N kadar; şekil yetmezse alt düzeylerin şekilleri (önceden Zor'da 4 şekil, tur Orta'dan kısa kalıyordu) */
  return elKaris(list, EL_N()).map(sh => { const P = elShape(sh, 50, 51, 36 * sc), cells = []; for(let y = 1.5; y < 100; y += 3) for(let x = 1.5; x < 100; x += 3) if(elInside(P, [x, y]) && elPolyDist(P, [x, y]) > 1.2) cells.push([x, y]); return { sh, nm: EL_SH_TR[sh], P, cells, br, col: randomItem(EL_COLS.slice(0, 7)) }; }); }
function elPaintRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), side = elSide(W, H, isLs), pct = Math.round(100 * (st.nc || 0) / tr.cells.length);
  const g = `<path d="${elPathD(tr.P, true)}" fill="#FAFCFE"/>` + elInkSvg(st.tc) + `<path d="${elPathD(tr.P, true)}" fill="none" stroke="${EL_LINE}" stroke-width="1.8" stroke-linejoin="round"/>` + `<rect x="10" y="95" width="80" height="2.2" rx="1.1" fill="#E6ECF3"/><rect id="elProg" x="10" y="95" width="${elF(.8 * Math.min(100, pct / (tr.need || .88)))}" height="2.2" rx="1.1" fill="${EL_GREEN}"/>`;
  const info = st.phase === "fb" ? (st.outs ? `Boyandı · <b>${st.outs}</b> kez çizginin dışına taştın` : "<b>Harika!</b> Hiç taşırmadın") : `${szCap(tr.nm)} şeklinin içini <b>taşırmadan</b> boya · ${st.ti + 1}/${st.trials.length}`;
  if(st.phase === "input") elBind("elArea", elPaintH);
  return { info, body: dots + elSvg("elArea", side, g) }; }
function elPaintPt(st, tr, q){ const out = !elInside(tr.P, q) && elPolyDist(tr.P, q) > tr.br * .45;
  if(out && !st.outNow){ st.outNow = true; st.outs++; mtErr(); } else if(!out && st.outNow && (elInside(tr.P, q))) st.outNow = false;
  const r2 = tr.br * tr.br; for(let i = 0; i < tr.cells.length; i++){ if(st.cv[i]) continue; const c = tr.cells[i], dx = c[0] - q[0], dy = c[1] - q[1]; if(dx * dx + dy * dy <= r2){ st.cv[i] = 1; st.nc++; } } }
const elPaintH = { down(p){ const st = mtState; if(!st || st.kind !== "elpaint" || !elOk(st)) return; const tr = st.trials[st.ti]; st.tc.cur = elTCSeg(st.tc, true); elTCAdd(st.tc.cur, p); st.tc.lp = p; elPaintPt(st, tr, p); },
  move(p){ const st = mtState; if(!st || st.kind !== "elpaint" || !elOk(st) || !st.tc.lp) return; const tr = st.trials[st.ti]; for(const q of elResample([st.tc.lp, p], 1.5).slice(1)) elPaintPt(st, tr, q); elTCAdd(st.tc.cur, p); st.tc.lp = p;
    const pr = document.getElementById("elProg"); if(pr) pr.setAttribute("width", elF(.8 * Math.min(100, 100 * st.nc / tr.cells.length / tr.need)));
    if(st.nc >= tr.cells.length * tr.need){ st.tc.lp = null; elDone(st, !st.outs); } },
  up(){ const st = mtState; if(st && st.kind === "elpaint" && st.tc){ st.tc.lp = null; st.tc.cur = null; } } };
function elPaintStart(){ const st = mtState, tr = st.trials[st.ti]; tr.need = isPre() ? .85 : .9; st.tc = elTC([[0, 0]], 1); st.tc.iw = elF(tr.br * 2); st.tc.op = ".8"; st.cv = new Uint8Array(tr.cells.length); st.nc = 0; st.outs = 0; st.outNow = false; st.phase = "input"; renderMtBoard();
  setTimeout(() => { document.querySelectorAll("#elInkG polyline").forEach(e => e.setAttribute("stroke", tr.col)); }, 0); }

/* ===================== ÇİFTLERİ BAĞLA (elpair): soldaki şekli sağdaki eşine çizgiyle bağla ===================== */
function elPairTrials(){ const k = elTier([2, 3, 3], [3, 4, 5]), r = elTier([9, 8, 8], [8, 7, 6]), out = [];
  for(let i = 0; i < EL_N(true) + 1; i++){ const items = shuffleArray(["circle","square","triangle","star","heart","diamond","hexagon","moon"].flatMap(s => EL_COLS.slice(0, 6).map(c => ({ s, c })))).filter((x, j, A) => A.findIndex(y => y.s === x.s) === j).slice(0, k);
    out.push({ L: items, R: shuffleArray(items.map((_, j) => j)), r }); }
  return out; }
const elPairPos = (tr, side, j) => { const n = tr.L.length, y = 50 + (j - (n - 1) / 2) * Math.min(22, 80 / n); return [side ? 82 : 18, y]; };
function elPairRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), side = elSide(W, H, isLs);
  let g = `<g id="elPairLines">${st.done.map(j => { const a = elPairPos(tr, 0, j), b = elPairPos(tr, 1, tr.R.indexOf(j)); return `<line x1="${elF(a[0])}" y1="${elF(a[1])}" x2="${elF(b[0])}" y2="${elF(b[1])}" stroke="${EL_GREEN}" stroke-width="2.6" stroke-linecap="round"/>`; }).join("")}</g><line id="elRub" x1="0" y1="0" x2="0" y2="0" stroke="${EL_INK}" stroke-width="2" stroke-linecap="round" opacity="0"/>`;
  tr.L.forEach((it, j) => { const a = elPairPos(tr, 0, j), b = elPairPos(tr, 1, tr.R.indexOf(j)); [a, b].forEach(p => { g += `<path d="${elPathD(elShape(it.s, p[0], p[1], tr.r), true)}" fill="${it.c}" stroke="${EL_LINE}" stroke-width="1" stroke-linejoin="round"/>`; }); });
  const info = st.phase === "fb" ? "<b>Harika!</b> Hepsini bağladın" : `Her şekli <b>sağdaki eşine</b> çizgiyle bağla · ${st.done.length}/${tr.L.length}`;
  if(st.phase === "input") elBind("elArea", elPairH);
  return { info, body: dots + elSvg("elArea", side, g) }; }
const elPairHit = (tr, p, sd) => { let bj = -1, bd = 1e9; for(let j = 0; j < tr.L.length; j++){ const q = sd ? elPairPos(tr, 1, j) : elPairPos(tr, 0, j), d = elD(p, q); if(d <= tr.r + 3.5 && d < bd){ bd = d; bj = j; } } return bj; };   /* KURAL (Çiftleri Bağla dokunuşu, 2026-12-03): dokunma alanları sık dizilimde (5 çift) üst üste biniyordu, ilk şekil seçiliyordu; en yakın şekil seçilir */
const elPairH = { down(p){ const st = mtState; if(!st || st.kind !== "elpair" || !elOk(st)) return; const tr = st.trials[st.ti]; st.from = null; const l = elPairHit(tr, p, 0), r = elPairHit(tr, p, 1);
    if(l >= 0 && !st.done.includes(l)) st.from = [0, l]; else if(r >= 0 && !st.done.includes(tr.R[r])) st.from = [1, r]; },
  move(p){ const st = mtState; if(!st || st.kind !== "elpair" || !elOk(st) || !st.from) return; const tr = st.trials[st.ti], a = elPairPos(tr, st.from[0], st.from[1]), rub = document.getElementById("elRub");
    if(rub){ rub.setAttribute("x1", elF(a[0])); rub.setAttribute("y1", elF(a[1])); rub.setAttribute("x2", elF(p[0])); rub.setAttribute("y2", elF(p[1])); rub.setAttribute("opacity", "1"); rub.setAttribute("stroke", EL_INK); } },
  up(p){ const st = mtState; if(!st || st.kind !== "elpair" || !elOk(st) || !st.from) return; const tr = st.trials[st.ti], rub = document.getElementById("elRub"), f = st.from; st.from = null; if(!p){ if(rub) rub.setAttribute("opacity", "0"); return; }
    const o = elPairHit(tr, p, 1 - f[0]); if(o < 0){ if(rub) rub.setAttribute("opacity", "0"); return; }
    const li = f[0] === 0 ? f[1] : o, ri = f[0] === 0 ? o : f[1]; if(st.done.includes(li) || st.done.includes(tr.R[ri])){ if(rub) rub.setAttribute("opacity", "0"); return; }
    if(tr.R[ri] === li){ st.done.push(li); if(st.done.length === tr.L.length) return elDone(st, true); renderMtBoard(); }
    else { mtErr(); if(rub){ rub.setAttribute("stroke", EL_RED); setTimeout(() => { if(rub.isConnected) rub.setAttribute("opacity", "0"); }, 500); } } } };
function elPairStart(){ const st = mtState; st.done = []; st.from = null; st.phase = "input"; renderMtBoard(); }

/* ===================== KAYAN YOLU İZLE (elscroll): yol aşağı kayar; araba parmağın yanında; arabayı yolda tut ===================== */
function elScrollTrials(){ const t = yzT(); return Array.from({length: EL_N(true)}, () => ({ hw: elTier([15, 13, 11], [12.5, 10.5, 9]), v: elTier([12, 15, 18], [16, 20, 25]), secs: elTier([8, 9, 10], [10, 11, 12]),
  A: elTier([10, 14, 18], [16, 20, 24]), B: elTier([0, 4, 6], [5, 7, 9]), f1: (Math.PI * 2) / (70 + Math.random() * 30), f2: (Math.PI * 2) / (30 + Math.random() * 15), p1: Math.random() * 6, p2: Math.random() * 6 })); }
const elRoadX = (tr, s) => Math.max(tr.hw + 3, Math.min(97 - tr.hw, 50 + tr.A * Math.sin(s * tr.f1 + tr.p1) + tr.B * Math.sin(s * tr.f2 + tr.p2)));
const EL_CAR_Y = 80;
function elScrollPath(tr, o){ const P = []; for(let y = -4; y <= 104; y += 3) P.push([elRoadX(tr, o + (EL_CAR_Y - y)), y]); return elPathD(P); }
const elCar = (x, ok) => `<g id="elCar" transform="translate(${elF(x)} ${EL_CAR_Y})"><rect x="-4.6" y="-7.5" width="9.2" height="15" rx="3" fill="${ok === false ? EL_RED : "#E5484D"}" stroke="${EL_LINE}" stroke-width=".8"/><rect x="-3.4" y="-4.6" width="6.8" height="4" rx="1" fill="#CFE6FF"/><rect x="-5.6" y="-6" width="1.6" height="3.4" rx=".6" fill="#222"/><rect x="4" y="-6" width="1.6" height="3.4" rx=".6" fill="#222"/><rect x="-5.6" y="2.6" width="1.6" height="3.4" rx=".6" fill="#222"/><rect x="4" y="2.6" width="1.6" height="3.4" rx=".6" fill="#222"/></g>`;
function elScrollRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), side = elSide(W, H, isLs), o = st.o || 0, d = elScrollPath(tr, o);
  const g = `<rect x="0" y="0" width="100" height="100" fill="#DFF0D8"/><path id="elRd1" d="${d}" fill="none" stroke="#7D8A96" stroke-width="${elF(tr.hw * 2 + 1.6)}" stroke-linejoin="round"/><path id="elRd2" d="${d}" fill="none" stroke="#B9C3CC" stroke-width="${elF(tr.hw * 2 - .6)}" stroke-linejoin="round"/><path id="elRd3" d="${d}" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="5 5"/>`
    + elCar(st.cx == null ? elRoadX(tr, o) : st.cx) + `<rect x="4" y="3" width="92" height="2" rx="1" fill="rgba(255,255,255,.7)"/><rect id="elTime" x="4" y="3" width="${elF(Math.max(0, 92 * (1 - (st.el || 0) / tr.secs)))}" height="2" rx="1" fill="${EL_INK}"/>`;
  const info = st.phase === "fb" ? `Yolda kaldın: <b>%${Math.round((st.onT || 0) / Math.max(.01, st.allT || 1) * 100)}</b>${st.exits ? ` · ${st.exits} kez yoldan çıktın` : " · hiç çıkmadın!"}` : st.run ? "Arabayı <b>yolda tut</b>" : `Parmağını <b>arabaya</b> koy; yol kaymaya başlayınca arabayı yolda tut · ${st.ti + 1}/${st.trials.length}`;
  if(st.phase === "input") elBind("elArea", elScrollH);
  return { info, body: dots + elSvg("elArea", side, g) }; }
const elScrollH = { down(p){ const st = mtState; if(!st || st.kind !== "elscroll" || !elOk(st)) return; st.fing = true; st.cx = Math.max(4, Math.min(96, p[0])); if(!st.run) elScrollGo(st); },
  move(p){ const st = mtState; if(!st || st.kind !== "elscroll" || !elOk(st)) return; st.cx = Math.max(4, Math.min(96, p[0])); },
  up(){ const st = mtState; if(st && st.kind === "elscroll") st.fing = false; } };
function elScrollGo(st){ const tr = st.trials[st.ti], my = st.ti; st.run = true; let last = performance.now(); const info = document.querySelector("#board .wm-info, #board .mt-info");
  const frame = (now) => { if(mtState !== st || st.ti !== my || st.phase !== "input" || !timerRunning) return; const dt = Math.max(0, Math.min(.05, (now - last) / 1000)) / (window.__wmSpeed || 1); last = now; st.o += tr.v * dt; st.el += dt;
    const rx = elRoadX(tr, st.o), on = Math.abs(st.cx - rx) <= tr.hw - 1.5; st.allT += dt; if(on) st.onT += dt;
    if(!on && st.onRoad && Math.abs(st.cx - rx) > tr.hw){ st.onRoad = false; st.exits++; mtErr(); } else if(on && !st.onRoad && Math.abs(st.cx - rx) < tr.hw - 3) st.onRoad = true;
    const d = elScrollPath(tr, st.o); ["elRd1", "elRd2", "elRd3"].forEach(id => { const e = document.getElementById(id); if(e) e.setAttribute("d", d); }); const r3 = document.getElementById("elRd3"); if(r3) r3.setAttribute("stroke-dashoffset", elF(-(st.o % 10)));
    const car = document.getElementById("elCar"); if(car){ car.setAttribute("transform", `translate(${elF(st.cx)} ${EL_CAR_Y})`); const b = car.querySelector("rect"); if(b) b.setAttribute("fill", st.onRoad ? "#E5484D" : "#8B1E22"); }
    const tm = document.getElementById("elTime"); if(tm) tm.setAttribute("width", elF(Math.max(0, 92 * (1 - st.el / tr.secs))));
    if(st.el >= tr.secs){ const ok = st.onT / Math.max(.01, st.allT) >= .8; st.run = false; elDone(st, ok && !st.exits, 1500); return; } requestAnimationFrame(frame); };
  requestAnimationFrame(frame); }
function elScrollStart(){ const st = mtState, tr = st.trials[st.ti]; st.o = 0; st.el = 0; st.onT = 0; st.allT = 0; st.exits = 0; st.onRoad = true; st.run = false; st.fing = false; st.cx = elRoadX(tr, 0); st.phase = "input"; renderMtBoard(); }

/* ===================== HEDEFE DOKUNMA ===================== */
/* Küçülen Hedefler (eltap): her turda hedefler birer birer çıkar, her biri öncekinden küçük; hedefin dışına dokunmak hata */
function elTapTrials(){ const m = elTier([5, 5, 6], [6, 7, 8]), r0 = elTier([13, 11, 10], [11, 9, 8]), r1 = elTier([8.5, 7, 6], [6.5, 5, 4]); return Array.from({length: EL_N(true) + 1}, () => {
  const T = []; let prev = [50, 50]; for(let i = 0; i < m; i++){ const r = r0 + (r1 - r0) * i / (m - 1); let c; for(let z = 0; z < 50; z++){ c = [r + 5 + Math.random() * (90 - 2 * r), r + 5 + Math.random() * (90 - 2 * r)]; if(elD(c, prev) > 28) break; } T.push({ c, r }); prev = c; } return { T }; }); }
const elTarget = (o, id) => `<g ${id ? `id="${id}"` : ""}><circle cx="${elF(o.c[0])}" cy="${elF(o.c[1])}" r="${elF(o.r)}" fill="#E5484D" stroke="${EL_LINE}" stroke-width=".8"/><circle cx="${elF(o.c[0])}" cy="${elF(o.c[1])}" r="${elF(o.r * .66)}" fill="#fff"/><circle cx="${elF(o.c[0])}" cy="${elF(o.c[1])}" r="${elF(o.r * .33)}" fill="#E5484D"/></g>`;
function elTapRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), side = elSide(W, H, isLs), o = tr.T[Math.min(st.k, tr.T.length - 1)];
  const g = (st.phase === "input" ? elTarget(o, "elTg") : "") + `<g id="elMarks"></g>`;
  const info = st.phase === "fb" ? `<b>Harika!</b> ${tr.T.length} hedefin hepsi` : `Hedefin <b>tam ortasına</b> dokun · ${st.k + 1}/${tr.T.length}`;
  if(st.phase === "input") elBind("elArea", elTapH);
  return { info, body: dots + elSvg("elArea", side, g) }; }
const elMark = (p, ok) => { const g = document.getElementById("elMarks"); if(!g) return; const c = document.createElementNS("http://www.w3.org/2000/svg", "circle"); c.setAttribute("cx", elF(p[0])); c.setAttribute("cy", elF(p[1])); c.setAttribute("r", "2"); c.setAttribute("fill", ok ? EL_GREEN : EL_RED); g.appendChild(c); setTimeout(() => { if(c.isConnected) c.remove(); }, 600); };
const elTapH = { down(p){ const st = mtState; if(!st || st.kind !== "eltap" || !elOk(st)) return; const tr = st.trials[st.ti], o = tr.T[st.k];
  if(elD(p, o.c) <= o.r + 1.2){ st.k++; if(st.k >= tr.T.length) return elDone(st, true, 700); gameSfx("pop"); renderMtBoard(); } else { mtErr(); elMark(p, false); } } };
function elTapStart(){ const st = mtState; st.k = 0; st.phase = "input"; renderMtBoard(); }

/* Sürükle ve Bırak (eldrag): renkli şekilleri aynı biçimli deliklerine sürükle; yanlış deliğe bırakmak hata */
function elDragTrials(){ const k = elTier([2, 3, 4], [3, 4, 5]), r = elTier([10, 9, 8.5], [8.5, 7.5, 6.5]), tol = elTier([10, 8.5, 7.5], [7.5, 6, 5]), cue = elTier([true, true, false], [true, false, false]);
  return Array.from({length: EL_N(true) + 1}, () => { const sh = shuffleArray(["circle","square","triangle","star","heart","diamond","hexagon","moon"]).slice(0, k), cols = shuffleArray(EL_COLS.slice(0, 7)).slice(0, k);
    const hx = shuffleArray(sh.map((_, i) => 50 + (i - (k - 1) / 2) * Math.min(22, 84 / k))), px = shuffleArray(hx.slice()), hy = Array.from({length: k}, () => 20 + Math.random() * 18);
    return { items: sh.map((s, i) => ({ s, c: cols[i], h: [hx[i], hy[i]], p: [px[i], 80 + (i % 2) * 4] })), r, tol, cue }; }); }
function elDragRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), side = elSide(W, H, isLs);
  let g = `<rect x="2" y="62" width="96" height="36" rx="6" fill="#F4F7FA"/>`;
  tr.items.forEach((it, i) => { g += `<path d="${elPathD(elShape(it.s, it.h[0], it.h[1], tr.r), true)}" fill="${st.put[i] ? it.c : "#EEF2F6"}" stroke="${tr.cue ? it.c : "#7D8A96"}" stroke-width="1.4" stroke-dasharray="${st.put[i] ? "0" : "2.2 1.6"}" stroke-linejoin="round"/>`; });
  tr.items.forEach((it, i) => { if(st.put[i]) return; const p = st.pos[i]; g += `<g id="elPc${i}" transform="translate(${elF(p[0])} ${elF(p[1])})"><path d="${elPathD(elShape(it.s, 0, 0, tr.r), true)}" fill="${it.c}" stroke="${EL_LINE}" stroke-width="1" stroke-linejoin="round"/></g>`; });
  const n = st.put.filter(Boolean).length, info = st.phase === "fb" ? "<b>Harika!</b> Hepsi yerinde" : `Her şekli <b>kendi deliğine</b> sürükle · ${n}/${tr.items.length}`;
  if(st.phase === "input") elBind("elArea", elDragH);
  return { info, body: dots + elSvg("elArea", side, g) }; }
const elDragH = { down(p){ const st = mtState; if(!st || st.kind !== "eldrag" || !elOk(st)) return; const tr = st.trials[st.ti]; st.dg = null; let bd = 1e9;
    tr.items.forEach((it, i) => { if(st.put[i]) return; const d = elD(p, st.pos[i]); if(d <= tr.r + 4 && d < bd){ bd = d; st.dg = { i, off: [st.pos[i][0] - p[0], st.pos[i][1] - p[1]] }; } }); },
  move(p){ const st = mtState; if(!st || st.kind !== "eldrag" || !elOk(st) || !st.dg) return; const i = st.dg.i, q = [Math.max(4, Math.min(96, p[0] + st.dg.off[0])), Math.max(4, Math.min(96, p[1] + st.dg.off[1]))]; st.pos[i] = q;
    const e = document.getElementById("elPc" + i); if(e){ e.setAttribute("transform", `translate(${elF(q[0])} ${elF(q[1])})`); e.parentNode.appendChild(e); } },
  up(){ const st = mtState; if(!st || st.kind !== "eldrag" || !elOk(st) || !st.dg) return; const tr = st.trials[st.ti], i = st.dg.i, q = st.pos[i]; st.dg = null;
    const near = tr.items.map((it, j) => [j, elD(q, it.h)]).filter(([j, d]) => !st.put[j] && d <= Math.max(tr.tol, tr.r)).sort((a, b) => a[1] - b[1])[0];
    if(near && near[0] === i && near[1] <= tr.tol){ st.put[i] = true; if(st.put.every(Boolean)) return elDone(st, true, 900); gameSfx("pop"); renderMtBoard(); return; }
    if(near && near[0] !== i){ mtErr(); } st.pos[i] = tr.items[i].p.slice(); renderMtBoard(); } };
function elDragStart(){ const st = mtState, tr = st.trials[st.ti]; st.put = tr.items.map(() => false); st.pos = tr.items.map(it => it.p.slice()); st.dg = null; st.phase = "input"; renderMtBoard(); }

/* İki Hedefe Birlikte (eltwo): iki hedefe iki parmakla aynı anda dokun ve halka dolana kadar tut */
function elTwoTrials(){ const r = elTier([13, 11.5, 10], [11, 9.5, 8]), hold = elTier([.6, .9, 1.2], [1, 1.4, 1.8]); return Array.from({length: EL_N()}, () => { let a, b; for(let g = 0; g < 50; g++){ a = [12 + r + Math.random() * (30 - r), 15 + r + Math.random() * (70 - 2 * r)]; b = [58 + Math.random() * (30 - r), 15 + r + Math.random() * (70 - 2 * r)]; if(elD(a, b) >= 2 * r + 12) break; } return { T: Math.random() < .5 ? [a, b] : [b, a], r, hold }; }); }   /* KURAL (İki Hedefe Birlikte, 2026-12-03): iki hedefin halkaları birbirine değmez (en az 2r + 12) */
function elTwoRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), side = elSide(W, H, isLs), C = 2 * Math.PI * (tr.r + 3);
  let g = ""; tr.T.forEach((c, i) => { g += `<circle cx="${elF(c[0])}" cy="${elF(c[1])}" r="${elF(tr.r + 3)}" fill="none" stroke="#E6ECF3" stroke-width="2.4"/><circle id="elRing${i}" cx="${elF(c[0])}" cy="${elF(c[1])}" r="${elF(tr.r + 3)}" fill="none" stroke="${EL_GREEN}" stroke-width="2.4" stroke-dasharray="${elF(C)}" stroke-dashoffset="${elF(C * (1 - (st.prog || 0)))}" transform="rotate(-90 ${elF(c[0])} ${elF(c[1])})"/><circle id="elTw${i}" cx="${elF(c[0])}" cy="${elF(c[1])}" r="${elF(tr.r)}" fill="${i ? "#2E6FD8" : "#F2780C"}" stroke="${EL_LINE}" stroke-width=".8"/>`; });
  const info = st.phase === "fb" ? "<b>Harika!</b> İkisini birlikte tuttun" : `<b>İki parmağınla</b> iki hedefe aynı anda dokun ve halka dolana kadar tut · ${st.ti + 1}/${st.trials.length}`;
  if(st.phase === "input") elBind("elArea", elTwoH);
  return { info, body: dots + elSvg("elArea", side, g) }; }
const elTwoH = { down(p, e){ const st = mtState; if(!st || st.kind !== "eltwo" || !elOk(st)) return; const tr = st.trials[st.ti]; if(!tr.T.some(c => elD(p, c) <= tr.r + 3)){ mtErr(); return; } st.ptr.set(e.pointerId, p); elTwoLoop(st); },
  move(p, e){ const st = mtState; if(!st || st.kind !== "eltwo" || !st.ptr || !st.ptr.has(e.pointerId)) return; st.ptr.set(e.pointerId, p); },
  up(p, e){ const st = mtState; if(!st || st.kind !== "eltwo" || !st.ptr) return; st.ptr.delete(e.pointerId); } };   /* KURAL (Başlat'tan önce dokunma hata vermez, 2026-12-14 d; rastgele dokunma denetimi): parmak listesi (ptr) oyun başlayınca kurulur; Başlat'a basmadan tahtaya dokunup kaldırınca "ptr tanımsız" hatası çıkıyordu */
function elTwoLoop(st){ if(st.loop) return; st.loop = true; const tr = st.trials[st.ti], my = st.ti, C = 2 * Math.PI * (tr.r + 3); let last = performance.now();
  const frame = (now) => { if(mtState !== st || st.ti !== my || st.phase !== "input" || !timerRunning){ st.loop = false; return; } const dt = Math.max(0, Math.min(.1, (now - last) / 1000)) / (window.__wmSpeed || 1); last = now; const P = [...st.ptr.values()];
    const held = tr.T.map(c => P.some(p => elD(p, c) <= tr.r + 4)); held.forEach((h, i) => { const e = document.getElementById("elTw" + i); if(e) e.setAttribute("stroke-width", h ? "2.4" : ".8"); });
    if(held.every(Boolean)) st.prog = Math.min(1, (st.prog || 0) + dt / tr.hold); else st.prog = 0;
    [0, 1].forEach(i => { const r = document.getElementById("elRing" + i); if(r) r.setAttribute("stroke-dashoffset", elF(C * (1 - st.prog))); });
    if(st.prog >= 1){ st.loop = false; st.ptr.clear(); return elDone(st, true, 800); } if(!P.length){ st.loop = false; return; } requestAnimationFrame(frame); };
  requestAnimationFrame(frame); }
function elTwoStart(){ const st = mtState; st.ptr = new Map(); st.prog = 0; st.loop = false; st.phase = "input"; renderMtBoard(); }

/* Döndür ve Yerleştir (elrot, okul öncesinde yok): parçayı Döndür düğmesiyle çevir, aynı biçimli deliğe sürükle. Zor'da biri ayna görüntüsü iki delik vardır */
const EL_PIECES = { L:[[0,0],[0,1],[0,2],[1,2]], T:[[0,0],[1,0],[2,0],[1,1]], S:[[1,0],[2,0],[0,1],[1,1]], J:[[1,0],[1,1],[1,2],[0,2]], P:[[0,0],[1,0],[0,1],[1,1],[0,2]], F:[[1,0],[2,0],[0,1],[1,1],[1,2]], Y:[[1,0],[0,1],[1,1],[1,2],[1,3]], N:[[1,0],[1,1],[0,2],[1,2],[0,3]] };
const elRotC = (cells, k) => { let c = cells.map(x => x.slice()); for(let i = 0; i < ((k % 4) + 4) % 4; i++) c = c.map(([x, y]) => [-y, x]); const mx = Math.min(...c.map(p => p[0])), my = Math.min(...c.map(p => p[1])); return c.map(([x, y]) => [x - mx, y - my]); };
const elCellSig = (c) => c.map(p => p.join(":")).sort().join("|");
const elMirC = (cells) => { const c = cells.map(([x, y]) => [-x, y]), mx = Math.min(...c.map(p => p[0])); return c.map(([x, y]) => [x - mx, y]); };
function elRotTrials(){ const t = yzT(), names = t === 0 ? ["L","T","P","J"] : t === 1 ? ["L","J","S","T","P","F"] : ["F","Y","N","L","J","P","S"], tol = [7, 6, 5][t], u = [8, 7.5, 7][t];
  const seen = new Set(); return Array.from({length: EL_N()}, () => { let nm, base, hk, pk; for(let g = 0; g < 40; g++){ nm = randomItem(names); base = EL_PIECES[nm]; hk = Math.floor(Math.random() * 4); do{ pk = Math.floor(Math.random() * 4); }while(elCellSig(elRotC(base, pk)) === elCellSig(elRotC(base, hk))); if(!seen.has(nm + elCellSig(elRotC(base, hk)))) break; } seen.add(nm + elCellSig(elRotC(base, hk)));   /* KURAL (Döndür ve Yerleştir tekrar, 2026-12-03): turda aynı parça aynı delikle iki kez gelmez */
    const holes = [{ c: elRotC(base, hk), good: true }]; if(t === 2){ const m = elMirC(base); if([0, 1, 2, 3].every(k => elCellSig(elRotC(m, k)) !== elCellSig(elRotC(base, 0)))) holes.push({ c: elRotC(m, Math.floor(Math.random() * 4)), good: false }); }
    const H = shuffleArray(holes), xs = H.length === 1 ? [50] : [28, 72]; H.forEach((h, i) => { const w = Math.max(...h.c.map(p => p[0])) + 1, hh = Math.max(...h.c.map(p => p[1])) + 1; h.o = [xs[i] - w * u / 2, 26 - hh * u / 2 + 4]; });
    return { base, pk, holes: H, tol, u, start: [50, 78] }; }); }
const elCellsSvg = (cells, o, u, fill, stroke, dash) => cells.map(([x, y]) => `<rect x="${elF(o[0] + x * u)}" y="${elF(o[1] + y * u)}" width="${elF(u)}" height="${elF(u)}" fill="${fill}" stroke="${stroke}" stroke-width="${dash ? 1.2 : .9}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`).join("");
const elPcCenter = (cells, u) => [(Math.max(...cells.map(p => p[0])) + 1) * u / 2, (Math.max(...cells.map(p => p[1])) + 1) * u / 2];
function elRotRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), side = elSide(W, H, isLs, { btn: true }), cells = elRotC(tr.base, st.rk), cc = elPcCenter(cells, tr.u);
  let g = `<rect x="2" y="56" width="96" height="42" rx="6" fill="#F4F7FA"/>` + tr.holes.map(h => elCellsSvg(h.c, h.o, tr.u, st.phase === "fb" && h.good ? "#8E4EC6" : "#E9EEF3", "#7D8A96", "2 1.4")).join("");
  if(st.phase !== "fb") g += `<g id="elPiece" transform="translate(${elF(st.pp[0] - cc[0])} ${elF(st.pp[1] - cc[1])})">${elCellsSvg(cells, [0, 0], tr.u, "#8E4EC6", EL_LINE)}</g>`;
  const info = st.phase === "fb" ? "<b>Harika!</b> Tam yerine oturdu" : `Parçayı <b>Döndür</b> ile çevir, sonra <b>deliğine</b> sürükle · ${st.ti + 1}/${st.trials.length}`;
  if(st.phase === "input") elBind("elArea", elRotH);
  const area = elSvg("elArea", side, g), btn = st.phase === "fb" ? "" : elBtns(isLs, [["el-rot", "↻ Döndür", "diff"]]);
  return { info, body: dots + (isLs ? `<div style="display:flex;gap:14px;align-items:center;justify-content:center">${area}${btn}</div>` : `<div style="display:flex;flex-direction:column;gap:8px;align-items:center">${area}${btn}</div>`) }; }
const elRotH = { down(p){ const st = mtState; if(!st || st.kind !== "elrot" || !elOk(st)) return; const tr = st.trials[st.ti]; st.dg = elD(p, st.pp) <= tr.u * 2.4 ? [st.pp[0] - p[0], st.pp[1] - p[1]] : null; },
  move(p){ const st = mtState; if(!st || st.kind !== "elrot" || !elOk(st) || !st.dg) return; const tr = st.trials[st.ti], cc = elPcCenter(elRotC(tr.base, st.rk), tr.u); st.pp = [Math.max(6, Math.min(94, p[0] + st.dg[0])), Math.max(6, Math.min(94, p[1] + st.dg[1]))];
    const e = document.getElementById("elPiece"); if(e) e.setAttribute("transform", `translate(${elF(st.pp[0] - cc[0])} ${elF(st.pp[1] - cc[1])})`); },
  up(){ const st = mtState; if(!st || st.kind !== "elrot" || !elOk(st) || !st.dg) return; st.dg = null; const tr = st.trials[st.ti], cells = elRotC(tr.base, st.rk), cc = elPcCenter(cells, tr.u), o = [st.pp[0] - cc[0], st.pp[1] - cc[1]];
    const h = tr.holes.map(h => [h, elD(o, h.o)]).sort((a, b) => a[1] - b[1])[0]; if(!h || h[1] > tr.u * 2){ return; }
    if(h[0].good && h[1] <= tr.tol && elCellSig(cells) === elCellSig(h[0].c)) return elDone(st, true, 900);
    mtErr(); st.pp = tr.start.slice(); renderMtBoard(); } };
function elRotBtn(){ const st = mtState; if(!st || st.kind !== "elrot" || st.phase !== "input") return; st.rk = (st.rk + 1) % 4; renderMtBoard(); }
function elRotStart(){ const st = mtState, tr = st.trials[st.ti]; st.rk = tr.pk; st.pp = tr.start.slice(); st.dg = null; st.phase = "input"; renderMtBoard(); }

/* Tam Zamanında Dokun (eltime): top şeritte gidip gelir; top kutunun içindeyken dokun. Erken ya da geç dokunmak hata */
function elTimeTrials(){ const w = elTier([20, 16, 13], [15, 12, 9]), v = elTier([32, 40, 50], [45, 60, 75]); return Array.from({length: EL_N()}, () => ({ w, v, gx: 22 + Math.random() * 56, x0: Math.random() < .5 ? 8 : 92 })); }
function elTimeRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), side = elSide(W, H, isLs), bx = st.bx == null ? tr.x0 : st.bx;
  const g = `<rect x="4" y="42" width="92" height="16" rx="8" fill="#EEF2F6"/><rect id="elGate" x="${elF(tr.gx - tr.w / 2)}" y="36" width="${elF(tr.w)}" height="28" rx="3" fill="${st.phase === "fb" ? "#D4F2DF" : "#FFF4D6"}" stroke="${st.phase === "fb" ? EL_GREEN : "#C77800"}" stroke-width="1.6"/><circle id="elBall" cx="${elF(bx)}" cy="50" r="5" fill="#2E6FD8" stroke="${EL_LINE}" stroke-width=".8"/>`
    + `<text x="50" y="84" text-anchor="middle" font-size="6" font-weight="800" fill="#5B7A99">${st.phase === "fb" ? "" : "Top kutuya girince dokun!"}</text>`;
  const info = st.phase === "fb" ? "<b>Tam zamanında!</b>" : `Top <b>kutunun içindeyken</b> ekrana dokun · ${st.ti + 1}/${st.trials.length}`;
  if(st.phase === "input") elBind("elArea", elTimeH);
  return { info, body: dots + elSvg("elArea", side, g, "0 15 100 75").replace(`height:${side}px`, `height:${Math.round(side * .75)}px`) }; }
const elTimeH = { down(){ const st = mtState; if(!st || st.kind !== "eltime" || !elOk(st)) return; const tr = st.trials[st.ti]; if(Math.abs(st.bx - tr.gx) <= tr.w / 2) return elDone(st, true, 800);
  mtErr(); const gt = document.getElementById("elGate"); if(gt){ gt.setAttribute("stroke", EL_RED); setTimeout(() => { if(gt.isConnected) gt.setAttribute("stroke", "#C77800"); }, 350); } } };
function elTimeStart(){ const st = mtState, tr = st.trials[st.ti], my = st.ti; st.bx = tr.x0; st.dir = tr.x0 < 50 ? 1 : -1; st.phase = "input"; renderMtBoard(); let last = performance.now();
  const frame = (now) => { if(mtState !== st || st.ti !== my || st.phase !== "input" || !timerRunning) return; const dt = Math.max(0, Math.min(.05, (now - last) / 1000)) / (window.__wmSpeed || 1); last = now; st.bx += st.dir * tr.v * dt;
    if(st.bx > 92){ st.bx = 92; st.dir = -1; } if(st.bx < 8){ st.bx = 8; st.dir = 1; } const b = document.getElementById("elBall"); if(b) b.setAttribute("cx", elF(st.bx)); requestAnimationFrame(frame); };
  mtLater(() => requestAnimationFrame((n) => { last = n; frame(n); }), 400); }

/* Çizgide Durdur (elhold): bas ve tut — bardak dolar; su çizgiye gelince parmağını kaldır. Çizgiden uzak durmak ya da taşırmak hata */
function elHoldTrials(){ const tol = elTier([7, 6, 5], [5, 4, 3]), v = elTier([24, 30, 36], [32, 40, 50]); return Array.from({length: EL_N()}, () => ({ tol, v, line: 35 + Math.random() * 45 })); }
function elHoldRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), side = elSide(W, H, isLs), lv = st.lv || 0, y = (l) => 88 - l * .72;
  const g = `<path d="M30 14L34 88H66L70 14" fill="#F2F8FC" stroke="${EL_LINE}" stroke-width="1.6" stroke-linejoin="round"/><clipPath id="elCup"><path d="M30 14L34 88H66L70 14Z"/></clipPath><rect id="elWater" x="20" y="${elF(y(lv))}" width="60" height="${elF(88 - y(lv))}" fill="#4FA3E0" opacity=".85" clip-path="url(#elCup)"/>`
    + `<line x1="24" y1="${elF(y(tr.line))}" x2="76" y2="${elF(y(tr.line))}" stroke="${EL_RED}" stroke-width="1.4" stroke-dasharray="3 2"/><text x="78" y="${elF(y(tr.line) + 1.8)}" font-size="5" font-weight="900" fill="${EL_RED}">◀</text>`
    + (st.phase === "fb" ? "" : `<text x="50" y="97" text-anchor="middle" font-size="5.2" font-weight="800" fill="#5B7A99">${st.hold ? "Çizgide bırak!" : "Bardağa bas ve tut"}</text>`);
  const info = st.phase === "fb" ? (st.okk ? "<b>Tam çizgide!</b>" : st.lv >= 100 ? "Taştı!" : `Çizgiden ${st.lv > tr.line ? "yukarıda" : "aşağıda"} kaldı`) : `Bas ve tut, su <b>kırmızı çizgiye</b> gelince parmağını kaldır · ${st.ti + 1}/${st.trials.length}`;
  if(st.phase === "input") elBind("elArea", elHoldH);
  return { info, body: dots + elSvg("elArea", side, g) }; }
const elHoldH = { down(){ const st = mtState; if(!st || st.kind !== "elhold" || !elOk(st) || st.hold || st.used) return; st.hold = true; st.used = true; const tr = st.trials[st.ti], my = st.ti; let last = performance.now();
    const frame = (now) => { if(mtState !== st || st.ti !== my || st.phase !== "input" || !st.hold || !timerRunning) return; const dt = Math.max(0, Math.min(.05, (now - last) / 1000)) / (window.__wmSpeed || 1); last = now; st.lv = Math.min(100, st.lv + tr.v * dt);
      const w = document.getElementById("elWater"); if(w){ const y = 88 - st.lv * .72; w.setAttribute("y", elF(y)); w.setAttribute("height", elF(88 - y)); }
      if(st.lv >= 100){ st.hold = false; mtErr(); return elDone(st, false, 1400); } requestAnimationFrame(frame); }; requestAnimationFrame(frame); },
  up(){ const st = mtState; if(!st || st.kind !== "elhold" || !elOk(st) || !st.hold) return; st.hold = false; const tr = st.trials[st.ti], ok = Math.abs(st.lv - tr.line) <= tr.tol; if(!ok) mtErr(); elDone(st, ok, ok ? 900 : 1500); } };
function elHoldStart(){ const st = mtState; st.lv = 0; st.hold = false; st.used = false; st.phase = "input"; renderMtBoard(); }

/* ===================== RESİMLİ HEDEF OYUNLARI (2026-12-01 c; kullanıcının gönderdiği kelebek ve köstebek takımları, görsel paketi 8'de EL_IMAGES) ===================== */
/* KURAL (Kelebekleri Yakala ve Doğru Deliğe Dokun, 2026-12-01 c): Kelebekleri Yakala — kelebekler kanat çırparak uçar, dokunan yakalar; Orta / Zor'da (okul sonrasında her düzeyde) yalnız söylenen renktekiler yakalanır,
   başka renge ya da boşluğa dokunmak hata. Doğru Deliğe Dokun — deliklerden köstebek çıkar, kısa süre kalır; köstebeğe dokunulur, tavşana ve boş deliğe dokunmak hata (tavşan Orta'dan, okul sonrasında her düzeyde). Resimler yüklenmeden sayfa kurulmaz */
const elImg = (k) => (typeof EL_IMAGES !== "undefined" && EL_IMAGES[k]) || "";
const EL_IMG_AR = { kel_sari:206/300, kel_kirmizi:200/300, kel_mavi:193/300, kel_yesil:197/300, kel_mor:197/300, kos_bos:182/360, kos_kostebek:223/360, kos_tavsan:313/360 };
const EL_KEL = [["kel_sari","sarı"], ["kel_kirmizi","kırmızı"], ["kel_mavi","mavi"], ["kel_yesil","yeşil"], ["kel_mor","mor"]];
const elDefs = (keys) => `<defs>${keys.map(k => `<image id="elI_${k}" href="${elImg(k)}" width="100" height="${elF(100 * EL_IMG_AR[k])}" preserveAspectRatio="none"/>`).join("")}</defs>`;
/* Kelebekleri Yakala (elfly) */
function elFlyTrials(){ if(!EL_KEL.every(([k]) => elImg(k))) return []; const t = yzT(), pre = isPre(), col = pre ? t === 2 : true;
  return Array.from({length: EL_N(true)}, () => ({ col: col ? randomItem(EL_KEL) : null, m: elTier([4, 5, 5], [5, 6, 7]), n: elTier([3, 4, 5], [4, 5, 6]), v: elTier([9, 13, 16], [13, 17, 22]), r: elTier([12, 10.5, 9.5], [10.5, 9, 7.5]) })); }
function elFlyNew(tr, st, i){ const need = tr.col && !st.B.some((b, j) => j !== i && b && b.c === tr.col[0]), c = need || (tr.col && Math.random() < .45) ? tr.col[0] : randomItem(EL_KEL)[0], a = Math.random() * Math.PI * 2;
  return { c, x: tr.r + Math.random() * (100 - 2 * tr.r), y: tr.r + Math.random() * (100 - 2 * tr.r), a, ph: Math.random() * 6 }; }
function elFlyRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), side = elSide(W, H, isLs);
  let g = `<rect x="0" y="0" width="100" height="100" fill="#EAF7E4"/>` + elDefs(EL_KEL.map(k => k[0]));
  (st.B || []).forEach((b, i) => { if(!b) return; const w = tr.r * 2, h = w * EL_IMG_AR[b.c]; g += `<g id="elBf${i}" transform="translate(${elF(b.x)} ${elF(b.y)})"><use href="#elI_${b.c}" transform="scale(${elF(w / 100)}) translate(-50 ${elF(-50 * EL_IMG_AR[b.c])})"/></g>`; });
  g += `<g id="elMarks"></g>`;
  const left = tr.m - (st.k || 0), info = st.phase === "fb" ? "<b>Harika!</b> Hepsini yakaladın" : tr.col ? `Yalnız <b>${tr.col[1]}</b> kelebekleri yakala · kalan ${left}` : `Uçan kelebeklere dokunarak <b>yakala</b> · kalan ${left}`;
  if(st.phase === "input") elBind("elArea", elFlyH);
  return { info, body: dots + elSvg("elArea", side, g) }; }
const elFlyH = { down(p){ const st = mtState; if(!st || st.kind !== "elfly" || !elOk(st)) return; const tr = st.trials[st.ti]; let bi = -1, bd = 1e9;
  st.B.forEach((b, i) => { if(!b) return; const d = elD(p, [b.x, b.y]); if(d < bd){ bd = d; bi = i; } });
  if(bi < 0 || bd > tr.r * 1.05){ mtErr(); elMark(p, false); return; }
  const b = st.B[bi]; if(tr.col && b.c !== tr.col[0]){ mtErr(); elMark(p, false); return; }
  st.k++; st.B[bi] = null; gameSfx("pop"); elMark([b.x, b.y], true); if(st.k >= tr.m){ st.run = false; return elDone(st, true, 900); }
  const e = document.getElementById("elBf" + bi); if(e) e.remove(); const ti = st.ti; setTimeout(() => { if(mtState === st && st.ti === ti && st.phase === "input"){ st.B[bi] = elFlyNew(tr, st, bi); renderMtBoard(); } }, 500 * (window.__wmSpeed || 1));
  const inf = document.querySelector("#board .wm-info, #board .mt-info"); if(inf) inf.innerHTML = tr.col ? `Yalnız <b>${tr.col[1]}</b> kelebekleri yakala · kalan ${tr.m - st.k}` : `Uçan kelebeklere dokunarak <b>yakala</b> · kalan ${tr.m - st.k}`; } };
function elFlyStart(){ const st = mtState, tr = st.trials[st.ti], my = st.ti; st.k = 0; st.B = []; for(let i = 0; i < tr.n; i++) st.B.push(elFlyNew(tr, st, i)); st.phase = "input"; renderMtBoard(); let last = performance.now();
  const frame = (now) => { if(mtState !== st || st.ti !== my || st.phase !== "input") return; const dt = Math.max(0, Math.min(.05, (now - last) / 1000)) / (window.__wmSpeed || 1); last = now;
    if(timerRunning) st.B.forEach((b, i) => { if(!b) return; b.a += (Math.random() - .5) * 2.4 * dt; b.x += Math.cos(b.a) * tr.v * dt; b.y += Math.sin(b.a) * tr.v * dt; b.ph += dt * 14;
      if(b.x < tr.r){ b.x = tr.r; b.a = Math.PI - b.a; } if(b.x > 100 - tr.r){ b.x = 100 - tr.r; b.a = Math.PI - b.a; } if(b.y < tr.r){ b.y = tr.r; b.a = -b.a; } if(b.y > 100 - tr.r){ b.y = 100 - tr.r; b.a = -b.a; }
      const e = document.getElementById("elBf" + i); if(e) e.setAttribute("transform", `translate(${elF(b.x)} ${elF(b.y)}) scale(${elF(.72 + .28 * Math.abs(Math.cos(b.ph)))} 1)`); });
    requestAnimationFrame(frame); };
  requestAnimationFrame(frame); }
/* Doğru Deliğe Dokun (elmole) */
function elMoleTrials(){ if(!["kos_bos","kos_kostebek","kos_tavsan"].every(elImg)) return []; const t = yzT(), pre = isPre();
  return Array.from({length: EL_N(true)}, () => ({ n: elTier([4, 6, 6], [6, 9, 9]), m: elTier([5, 6, 6], [6, 7, 8]), up: elTier([1700, 1400, 1200], [1300, 1050, 850]), rab: elTier([0, .25, .3], [.25, .3, .35]) })); }
const elMoleGrid = (n) => n === 4 ? [2, 2] : n === 6 ? [3, 2] : [3, 3];
const elMolePos = (n, i) => { const [c, r] = elMoleGrid(n), cw = 100 / c, rh = 92 / r; return { x: cw * (i % c) + cw / 2, y: 6 + rh * (Math.floor(i / c) + 1) - 4, w: cw * .86 }; };
function elMoleRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), side = elSide(W, H, isLs);
  let g = `<rect x="0" y="0" width="100" height="100" fill="#DDF0CF"/>` + elDefs(["kos_bos","kos_kostebek","kos_tavsan"]);
  for(let i = 0; i < tr.n; i++){ const q = elMolePos(tr.n, i), k = st.cur && st.cur.h === i ? (st.cur.rab ? "kos_tavsan" : "kos_kostebek") : "kos_bos", h = q.w * EL_IMG_AR[k];
    g += `<g id="elHole${i}"><use href="#elI_${k}" transform="translate(${elF(q.x - q.w / 2)} ${elF(q.y - h)}) scale(${elF(q.w / 100)})"/></g>`; }
  g += `<g id="elMarks"></g>`;
  const info = st.phase === "fb" ? "<b>Harika!</b> Köstebekleri yakaladın" : `Delikten çıkan <b>köstebeğe</b> dokun${tr.rab ? ", <b>tavşana dokunma</b>" : ""} · kalan ${tr.m - (st.k || 0)}`;
  if(st.phase === "input") elBind("elArea", elMoleH);
  return { info, body: dots + elSvg("elArea", side, g) }; }
const elMoleHit = (tr, p) => { for(let i = 0; i < tr.n; i++){ const q = elMolePos(tr.n, i); if(Math.abs(p[0] - q.x) <= q.w / 2 && p[1] <= q.y + 2 && p[1] >= q.y - q.w * .9) return i; } return -1; };
function elMoleNext(st){ const tr = st.trials[st.ti], my = st.ti, sp = window.__wmSpeed || 1; if(mtState !== st || st.ti !== my || st.phase !== "input") return;
  let h; do{ h = Math.floor(Math.random() * tr.n); }while(st.cur && h === st.last && tr.n > 1);
  const id = (st.pid || 0) + 1; st.pid = id; st.cur = { h, rab: Math.random() < tr.rab, id }; st.last = h; renderMtBoard();
  setTimeout(() => { if(mtState !== st || st.ti !== my || st.phase !== "input" || !st.cur || st.cur.id !== id) return; st.cur = null; renderMtBoard(); setTimeout(() => elMoleNext(st), 380 * sp); }, tr.up * sp); }
const elMoleH = { down(p){ const st = mtState; if(!st || st.kind !== "elmole" || !elOk(st)) return; const tr = st.trials[st.ti], i = elMoleHit(tr, p); if(i < 0) return;
  if(!st.cur || st.cur.h !== i || st.cur.rab){ mtErr(); elMark(p, false); return; }
  st.k++; st.cur = null; gameSfx("pop"); if(st.k >= tr.m) return elDone(st, true, 900); renderMtBoard(); setTimeout(() => elMoleNext(st), 380 * (window.__wmSpeed || 1)); } };
function elMoleStart(){ const st = mtState; st.k = 0; st.cur = null; st.last = -1; st.phase = "input"; renderMtBoard(); const my = st.ti; mtLater(() => { if(mtState === st && st.ti === my) elMoleNext(st); }, 500); }

/* ===================== KAYIT: sayfalar, türler, çiziciler ===================== */
const EL_KINDS = { eltrace:[elTraceRender, elTraceStart], eldot:[elDotRender, elDotStart], elfree:[elFreeRender, elFreeStart], elnum:[elNumRender, elNumStart], elobst:[elObstRender, elObstStart], elpaint:[elPaintRender, elPaintStart],
  elpair:[elPairRender, elPairStart], elscroll:[elScrollRender, elScrollStart], eltap:[elTapRender, elTapStart], eldrag:[elDragRender, elDragStart], eltwo:[elTwoRender, elTwoStart], elrot:[elRotRender, elRotStart], eltime:[elTimeRender, elTimeStart], elhold:[elHoldRender, elHoldStart], elfly:[elFlyRender, elFlyStart], elmole:[elMoleRender, elMoleStart] };
Object.entries(EL_KINDS).forEach(([k, [R, S]]) => { if(!NEW_MT_KINDS.includes(k)) NEW_MT_KINDS.push(k); SZ_RENDER[k] = R; NEW_MT.start[k] = S; NEW_MT.tap[k] = () => {}; ZA_NOZOOM_KINDS.add(k); });
Object.assign(NEW_MT.btn, { "el-undo": elDotUndo, "el-done": () => { const st = mtState; if(st && st.kind === "elfree") elFreeDone(); else elDotDone(); }, "el-clear": elClear, "el-rot": elRotBtn });
const EL_BUILD = { "el-dotcopy":["eldot", () => elDotTrials("el-dotcopy")], "el-symdraw":["eldot", () => elDotTrials("el-symdraw")], "el-memdraw":["eldot", () => elDotTrials("el-memdraw")], "el-sticks":["eldot", () => elDotTrials("el-sticks")],
  "el-connect":["elnum", elNumTrials], "el-shapecopy":["elfree", elFreeTrials], "el-letter":["eltrace", () => elTraceTrials("el-letter")], "el-missline":["eldot", () => elDotTrials("el-missline")],
  "el-slide":["elscroll", elScrollTrials], "el-path":["eltrace", () => elTraceTrials("el-path")], "el-dashed":["eltrace", () => elTraceTrials("el-dashed")], "el-obst":["elobst", elObstTrials], "el-spiral":["eltrace", () => elTraceTrials("el-spiral")],
  "el-paint":["elpaint", elPaintTrials], "el-pairs":["elpair", elPairTrials], "el-around":["eltrace", () => elTraceTrials("el-around")],
  "el-shrink":["eltap", elTapTrials], "el-drag":["eldrag", elDragTrials], "el-two":["eltwo", elTwoTrials], "el-rotate":["elrot", elRotTrials], "el-timing":["eltime", elTimeTrials], "el-stopline":["elhold", elHoldTrials], "el-butterfly":["elfly", elFlyTrials], "el-mole":["elmole", elMoleTrials] };
Object.entries(EL_BUILD).forEach(([id, [kind, f]]) => { NEW_MT.build[id] = () => { mtState = { kind, trials: f(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; }; });
const EL_EX = [ ["el-dotcopy", "Noktalı Kâğıtta Kopyala", "Noktadan Noktaya", 16], ["el-symdraw", "Çizerek Simetri", "Aynasını Çiz", 16], ["el-memdraw", "Hafızadan Çiz", "Bak ve Çiz", 16], ["el-sticks", "Çubuklarla Kur", "Çubuk Koy", 16],
  ["el-connect", "Noktaları Birleştir", "Sırayla Birleştir", 18], ["el-shapecopy", "Şekli Çizerek Kopyala", "Kendin Çiz", 14], ["el-letter", "Harf ve Şekil Çiz", "Üstünden Çiz", 12], ["el-missline", "Eksik Çizgiyi Çiz", "Eksiği Bul", 14],
  ["el-slide", "Kayan Yolu İzle", "Yolda Kal", 12], ["el-path", "Yoldan Çıkma", "Yolun İçinden", 10], ["el-dashed", "Kesik Çizgiyi Geç", "Çizginin Üstünden", 10], ["el-obst", "Engellere Değme", "Taşlara Değme", 12],
  ["el-spiral", "Spiral", "Dönerek İçeri", 14], ["el-paint", "Taşırmadan Boya", "İçini Boya", 16], ["el-pairs", "Çiftleri Bağla", "Eşine Bağla", 10], ["el-around", "Şeklin Etrafından Geç", "Etrafında Dolaş", 12],
  ["el-shrink", "Küçülen Hedefler", "Ortasına Dokun", 8], ["el-drag", "Sürükle ve Bırak", "Deliğine Koy", 10], ["el-two", "İki Hedefe Birlikte", "İki Parmak", 6], ["el-rotate", "Döndür ve Yerleştir", "Çevir ve Koy", 12, true],
  ["el-timing", "Tam Zamanında Dokun", "Zamanında Dokun", 6], ["el-stopline", "Çizgide Durdur", "Çizgide Bırak", 6],
  ["el-butterfly", "Kelebekleri Yakala", "Kelebek Yakala", 8], ["el-mole", "Doğru Deliğe Dokun", "Köstebeğe Dokun", 8] ];   /* 2026-12-01 c: kelebek ve köstebek resimleri geldi (24 sayfa) */
EL_EX.forEach(([id, label, stg, sf, postOnly]) => { if(EXERCISES.some(e => e.id === id)) return;
  EXERCISES.push({ id, readingLevel: postOnly ? ["post"] : ["pre","post"], label, isMt: true, attrs: [], speedFactor: sf,   /* yeni çalışma (2026-12-01, El–Göz) */
    isDone: () => !!mtState && mtState.phase === "done", randomItem: () => ({}), stages: [ { label: stg, instruction: () => ``, example: () => `` } ] }); });
const EL_GROUPS = [["Kopyalama", ["el-dotcopy","el-symdraw","el-memdraw","el-sticks","el-connect","el-shapecopy","el-letter","el-missline"]], ["İz Sürme", ["el-slide","el-path","el-dashed","el-obst","el-spiral","el-paint","el-pairs","el-around"]],
  ["Hedefe Dokunma", ["el-shrink","el-drag","el-two","el-rotate","el-timing","el-stopline","el-butterfly","el-mole"]]];
if(!CATEGORIES.some(c => c.id === EL_CAT)) CATEGORIES.push({
  id: EL_CAT, readingLevel:["pre","post"], label:"Görsel-Motor Bütünleme", sub:"Kopyalama · İz Sürme · Hedefe Dokunma", hidden: EL_HIDDEN,
  purpose:"Gözün gördüğünü elin yapmasını çalıştırır: şekil ve çizgi kopyalama, çizgi ve yol izleme, taşırmadan boyama, hedefe tam ve zamanında dokunma, sürükleyip yerleştirme. Yazıya hazırlığı destekler.",
  color:"#12A4A9", group:"El–Göz",
  exerciseIds:["el-path","el-dotcopy","el-shrink","el-paint","el-connect","el-two","el-letter","el-slide","el-symdraw","el-drag","el-spiral","el-shapecopy","el-timing","el-pairs","el-memdraw","el-obst","el-sticks","el-stopline","el-dashed","el-butterfly","el-missline","el-rotate","el-mole","el-around"],
  exerciseGroups: EL_GROUPS });
CATEGORY_IMPACT[EL_CAT] = { good:"Gördüğünü kâğıda aktarır; çizgileri taşırmadan izler, şekil ve harfleri düzgün kopyalar, hedefe tam ve zamanında dokunur.",
  watch:"Şekil ve harf kopyalamakta, çizginin içinde kalmakta, kalemi ya da parmağı denetlemekte ve zamanlamada zorlanabilir; yazısı okunaksız ya da yavaş olabilir." };
DEV_REASON[EL_CAT] = "El–göz koordinasyonunu ve yazıya hazırlığı destekler";
const _elCatIcon0 = categoryIconSVG;
categoryIconSVG = function(id, color){ if(id === EL_CAT){ const s = `stroke="${color}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"`;   /* KURAL (El–Göz simgesi, 2026-12-01): kalem ve kıvrımlı iz — çizgi simge */
  return `<svg viewBox="0 0 100 100"><path d="M14 78Q30 50 46 70T80 56" ${s} stroke-dasharray="7 7"/><path d="M58 18L80 40L46 74L28 78L32 60Z" ${s} fill="${color}22"/><path d="M52 24L74 46" ${s}/></svg>`; } return _elCatIcon0(id, color); };
Object.assign(INSTR_SHORT, {
  "el-dotcopy":[() => "Modeldeki çizgiyi noktadan noktaya parmağını kaydırarak çiz. Bitince Bitti'ye bas."], "el-symdraw":[() => "Kırmızı çizgi ayna. Soldaki şeklin aynasını sağ yana çiz."],
  "el-memdraw":[() => "Çizgiye iyi bak. Kaybolunca aynısını aynı yere çiz."], "el-sticks":[() => "İki noktanın arasına dokununca çubuk konur. Modelin aynısını kur."],
  "el-connect":[() => "1'den başla, parmağını kaldırmadan sırayla noktaları birleştir."], "el-shapecopy":[() => "Modeldeki şekli boş kutuya kendin çiz. Bitince Bitti'ye bas."],
  "el-letter":[() => "Yeşil noktadan başla, soluk çizginin üstünden giderek çiz."], "el-missline":[() => "Şeklin bir yanı eksik. Öbür yanına bak, eksik çizgiyi çiz."],
  "el-slide":[() => "Parmağını arabaya koy. Yol kayarken arabayı yolun içinde tut."], "el-path":[() => "Yeşil noktadan bayrağa kadar yolun içinden çiz; kenarlara değme."],
  "el-dashed":[() => "Kesik çizginin tam üstünden, yeşil noktadan bayrağa kadar çiz."], "el-obst":[() => "Yeşil noktadan yıldıza çiz; taşlara değmeden aralarından geç."],
  "el-spiral":[() => "Dıştaki yeşil noktadan başla, dönerek ortaya kadar şeridin içinden çiz."], "el-paint":[() => "Şeklin içini parmağınla boya; çizginin dışına taşırma."],
  "el-pairs":[() => "Soldaki şekilden sağdaki eşine parmağınla çizgi çek."], "el-around":[() => "Şeklin etrafındaki şeridin içinden bir tur dolaş."],
  "el-shrink":[() => "Çıkan hedefin tam ortasına dokun. Hedefler gittikçe küçülür."], "el-drag":[() => "Her şekli parmağınla tutup aynı biçimli deliğe sürükle."],
  "el-two":[() => "İki parmağınla iki hedefe aynı anda dokun, halka dolana kadar bırakma."], "el-rotate":[() => "Döndür düğmesiyle parçayı deliğe uyacak hâle getir, sonra deliğe sürükle."],
  "el-timing":[() => "Top gidip geliyor. Top kutunun içindeyken ekrana dokun."], "el-butterfly":[() => "Uçan kelebeklere dokunarak yakala. Renk söylenirse yalnız o renktekileri yakala."],
  "el-mole":[() => "Delikten köstebek çıkınca hemen ona dokun. Tavşana ve boş deliğe dokunma."], "el-stopline":[() => "Bardağa basılı tut, su dolar. Su kırmızı çizgiye gelince parmağını kaldır."] });
Object.assign(STRATEGIES, {
  "el-dotcopy":[0, "Noktaları Say", "Çizgi kaçıncı noktadan başlıyor? Sayarak bul."], "el-symdraw":[0, "Aynaya Uzaklık", "Her nokta aynaya ne kadar uzaksa öbür yanda da o kadar uzak."],
  "el-memdraw":[0, "Bir Cümleyle Söyle", "Çizgiyi aklında söyle: yukarı, sağa, aşağı…"], "el-sticks":[0, "Köşeden Başla", "Modelin bir köşesini seç, oradan çubuk çubuk ilerle."],
  "el-connect":[0, "Sıradakini Bul", "Çizmeden önce sıradaki sayıyı gözünle bul."], "el-shapecopy":[0, "Köşelere Bak", "Önce şeklin kaç köşesi ve çizgisi var, ona bak."],
  "el-letter":[0, "Yavaş ve Sürekli", "Acele etme; parmağını çizginin üstünde yavaşça kaydır."], "el-missline":[0, "İki Yanı Karşılaştır", "Sağ ve sol yan aynı olmalı. Hangisinde eksik var?"],
  "el-slide":[0, "Önüne Bak", "Arabaya değil, yolun yukarısına bak; dönemeci önceden gör."], "el-path":[0, "Ortadan Git", "Parmağını yolun tam ortasında tut."],
  "el-dashed":[0, "Gözün Önde", "Gözün parmağının biraz önünde, çizgiyi izlesin."], "el-obst":[0, "Önce Planla", "Çizmeden önce taşların arasındaki yolu gözünle bul."],
  "el-spiral":[0, "Yavaş Dön", "Döndükçe yavaşla; şerit ortaya doğru daralıyor gibi gelir."], "el-paint":[0, "Önce Kenarlar", "Önce kenarları dikkatle boya, sonra ortayı doldur."],
  "el-pairs":[0, "Önce Bul", "Önce eşini gözünle bul, sonra çizgiyi çek."], "el-around":[0, "Şeride Bak", "Şekle değil, şeridin ortasına bak."],
  "el-shrink":[0, "Ortaya Nişan", "Dokunmadan önce parmağını hedefin ortasına getir."], "el-drag":[0, "Biçime Bak", "Rengi değil, biçimi eşle."],
  "el-two":[0, "İki El", "İki elinin birer parmağını kullan."], "el-rotate":[0, "Kafanda Çevir", "Parçayı kafanda çevir, kaç kez döndürmen gerektiğini tahmin et."],
  "el-timing":[0, "Ritmi Yakala", "Topun gidip gelişini bir kez izle, sonra dokun."], "el-butterfly":[0, "Önüne Dokun", "Kelebeğin gittiği yere, biraz önüne dokun."],
  "el-mole":[0, "Bütün Deliklere Bak", "Gözünü ortada tut; bütün delikleri birlikte gör."], "el-stopline":[0, "Çizgiye Yaklaşınca", "Su çizgiye yaklaşırken parmağını kaldırmaya hazırlan."] });
Object.assign(SZ_ICONS, {
  "el-dotcopy": `<g fill="#5B7A99"><circle cx="25" cy="25" r="5"/><circle cx="50" cy="25" r="5"/><circle cx="75" cy="25" r="5"/><circle cx="25" cy="50" r="5"/><circle cx="50" cy="50" r="5"/><circle cx="75" cy="50" r="5"/><circle cx="25" cy="75" r="5"/><circle cx="50" cy="75" r="5"/><circle cx="75" cy="75" r="5"/></g><path d="M25 25H50V75H75" fill="none" ${SZ_IC_S} stroke-width="6"/>`,
  "el-symdraw": `<path d="M50 10V90" stroke="#E5484D" stroke-width="4" stroke-dasharray="6 5"/><path d="M42 24L20 50L42 76" fill="none" ${SZ_IC_S} stroke-width="6"/><path d="M58 24L80 50L58 76" fill="none" stroke="#12A4A9" stroke-width="6" stroke-dasharray="6 5" stroke-linecap="round"/>`,
  "el-memdraw": `<path d="M14 50Q50 16 86 50Q50 84 14 50Z" fill="#fff" ${SZ_IC_S}/><circle cx="50" cy="50" r="12" fill="#12A4A9" ${SZ_IC_S}/><path d="M20 88L44 70L62 82L82 64" fill="none" ${SZ_IC_S} stroke-width="4"/>`,
  "el-sticks": `<path d="M22 30H52M52 30V60M52 60H82M22 30V70" stroke="#C77800" stroke-width="7" stroke-linecap="round"/>`,
  "el-connect": `<path d="M20 70L40 24L62 62L82 28" fill="none" ${SZ_IC_S} stroke-width="4"/><g fill="#12A4A9"><circle cx="20" cy="70" r="6"/><circle cx="40" cy="24" r="6"/><circle cx="62" cy="62" r="6"/><circle cx="82" cy="28" r="6"/></g>`,
  "el-shapecopy": `<rect x="8" y="30" width="34" height="34" rx="3" fill="#fff" ${SZ_IC_S}/><path d="M58 32Q56 50 60 64H90Q92 48 88 32Z" fill="none" stroke="#12A4A9" stroke-width="5" stroke-linejoin="round"/>`,
  "el-letter": `<path d="M24 82L50 18L76 82M34 60H66" fill="none" stroke="#DCE6EF" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 82L50 18L60 44" fill="none" stroke="#12A4A9" stroke-width="5" stroke-linecap="round"/><circle cx="24" cy="82" r="6" fill="#1E9E5A"/>`,
  "el-missline": `<path d="M20 50L50 20L80 50M20 50V84H80" fill="none" ${SZ_IC_S} stroke-width="5"/><path d="M80 50V84" stroke="#F5A524" stroke-width="5" stroke-dasharray="5 5"/>`,
  "el-slide": `<path d="M40 4Q20 30 44 52T50 96" fill="none" stroke="#B9C3CC" stroke-width="22"/><rect x="40" y="62" width="14" height="22" rx="4" fill="#E5484D" ${SZ_IC_S} stroke-width="2"/>`,
  "el-path": `<path d="M10 70Q30 20 50 50T90 30" fill="none" stroke="#8FA6BD" stroke-width="20" stroke-linecap="round"/><path d="M10 70Q30 20 50 50T90 30" fill="none" stroke="#EEF5FC" stroke-width="15" stroke-linecap="round"/><path d="M10 70Q30 20 50 50" fill="none" stroke="#12A4A9" stroke-width="4" stroke-linecap="round"/>`,
  "el-dashed": `<path d="M10 60L28 34L46 60L64 34L82 60" fill="none" stroke="#5B7A99" stroke-width="4" stroke-dasharray="6 5"/><path d="M10 60L28 34L40 52" fill="none" stroke="#12A4A9" stroke-width="5" stroke-linecap="round"/>`,
  "el-obst": `<circle cx="40" cy="40" r="12" fill="#A7B2BE" ${SZ_IC_S}/><circle cx="64" cy="66" r="11" fill="#A7B2BE" ${SZ_IC_S}/><path d="M12 80Q30 60 52 54T88 18" fill="none" stroke="#12A4A9" stroke-width="4" stroke-linecap="round"/><circle cx="12" cy="80" r="6" fill="#1E9E5A"/>`,
  "el-spiral": `<path d="${elPathD(Array.from({length: 80}, (_, k) => { const a = k / 79 * Math.PI * 2 * 2.3, r = 40 - k / 79 * 34; return [50 + r * Math.cos(a), 50 + r * Math.sin(a)]; }))}" fill="none" ${SZ_IC_S} stroke-width="5"/>`,
  "el-paint": `<path d="M50 84L20 54Q10 40 22 28Q36 18 50 32Q64 18 78 28Q90 40 80 54Z" fill="#fff" ${SZ_IC_S}/><path d="M28 44Q40 36 50 50T72 44" fill="none" stroke="#F2780C" stroke-width="12" stroke-linecap="round" opacity=".8"/>`,
  "el-pairs": `<circle cx="20" cy="30" r="9" fill="#E5484D" ${SZ_IC_S} stroke-width="2"/><rect x="11" y="61" width="18" height="18" fill="#2E6FD8" ${SZ_IC_S} stroke-width="2"/><rect x="71" y="21" width="18" height="18" fill="#2E6FD8" ${SZ_IC_S} stroke-width="2"/><circle cx="80" cy="70" r="9" fill="#E5484D" ${SZ_IC_S} stroke-width="2"/><path d="M30 32L70 68M30 68L70 32" stroke="#12A4A9" stroke-width="4" stroke-linecap="round"/>`,
  "el-around": `<circle cx="50" cy="50" r="18" fill="#F5B700" ${SZ_IC_S}/><circle cx="50" cy="50" r="34" fill="none" stroke="#8FA6BD" stroke-width="14"/><circle cx="50" cy="50" r="34" fill="none" stroke="#EEF5FC" stroke-width="10"/><path d="M84 50A34 34 0 0 1 50 84" fill="none" stroke="#12A4A9" stroke-width="4"/>`,
  "el-shrink": `<circle cx="30" cy="34" r="18" fill="#E5484D" ${SZ_IC_S} stroke-width="2"/><circle cx="30" cy="34" r="8" fill="#fff"/><circle cx="66" cy="62" r="11" fill="#E5484D" ${SZ_IC_S} stroke-width="2"/><circle cx="66" cy="62" r="4.5" fill="#fff"/><circle cx="86" cy="86" r="6" fill="#E5484D"/>`,
  "el-drag": `<path d="M30 22L44 46H16Z" fill="#EEF2F6" stroke="#7D8A96" stroke-width="3" stroke-dasharray="5 4"/><path d="M60 58L76 84H44Z" fill="#F2780C" ${SZ_IC_S}/><path d="M56 50Q46 38 40 50" fill="none" stroke="#12A4A9" stroke-width="4" stroke-linecap="round"/>`,
  "el-two": `<circle cx="26" cy="50" r="16" fill="#F2780C" ${SZ_IC_S}/><circle cx="74" cy="50" r="16" fill="#2E6FD8" ${SZ_IC_S}/><circle cx="26" cy="50" r="24" fill="none" stroke="#1E9E5A" stroke-width="4" stroke-dasharray="60 100"/><circle cx="74" cy="50" r="24" fill="none" stroke="#1E9E5A" stroke-width="4" stroke-dasharray="60 100"/>`,
  "el-rotate": `<path d="M20 20H40V60H60V80H20Z" fill="#8E4EC6" ${SZ_IC_S}/><path d="M74 30A20 20 0 1 1 56 18" fill="none" stroke="#12A4A9" stroke-width="5" stroke-linecap="round"/><path d="M52 10L58 18L50 24" fill="none" stroke="#12A4A9" stroke-width="5" stroke-linecap="round"/>`,
  "el-timing": `<rect x="8" y="40" width="84" height="20" rx="10" fill="#EEF2F6" ${SZ_IC_S} stroke-width="2"/><rect x="44" y="32" width="18" height="36" rx="3" fill="#FFF4D6" stroke="#C77800" stroke-width="3"/><circle cx="28" cy="50" r="8" fill="#2E6FD8"/>`,
  "el-butterfly": `<path d="M50 50C30 20 8 24 12 44C14 56 30 58 50 52C30 60 18 74 28 84C40 92 48 70 50 54C52 70 60 92 72 84C82 74 70 60 50 52C70 58 86 56 88 44C92 24 70 20 50 50Z" fill="#F5B700" ${SZ_IC_S} stroke-width="3"/><path d="M50 40V70" ${SZ_IC_S} stroke-width="5"/>`,
  "el-mole": `<ellipse cx="50" cy="76" rx="40" ry="14" fill="#B5652B" ${SZ_IC_S} stroke-width="3"/><path d="M30 74Q30 30 50 30T70 74" fill="#5A4A45" ${SZ_IC_S} stroke-width="3"/><circle cx="50" cy="50" r="5" fill="#F08A8A"/><circle cx="42" cy="42" r="3" fill="#fff"/><circle cx="58" cy="42" r="3" fill="#fff"/>`,
  "el-stopline": `<path d="M28 14L32 88H68L72 14" fill="#F2F8FC" ${SZ_IC_S}/><path d="M31 50H69L68 88H32Z" fill="#4FA3E0"/><path d="M20 44H80" stroke="#E5484D" stroke-width="4" stroke-dasharray="6 4"/>` });

/* --- Bilişsel Oyun: Tüm Oyunlar satırı ve El Adası (plan: adalar Zaman, Bütün, Çözüm, Ses, Sayı, Duygu, El) --- */
/* KURAL (El Adası, 2026-12-01): El–Göz'ün bütün çalışmaları Duygu Adası'ndan sonra; 56 yıldızda açılır; Tüm Oyunlar'da "El–Göz Oyunları" satırı. Ada görseli (isl_el) gelene kadar ortak ada görseli */
const EL_ISL_IDS = CATEGORIES.find(c => c.id === EL_CAT).exerciseIds.slice();
if(!EL_HIDDEN && !GAME_ISLANDS.some(i => i.id === "el")){ const di = GAME_ISLANDS.findIndex(i => i.id === "duygu");
  GAME_ISLANDS.splice(di >= 0 ? di + 1 : GAME_ISLANDS.length, 0, { id:"el", name:"El Adası", color:"#BDEDEF", ids: EL_ISL_IDS }); }
PROG_UNLOCK.el = 56;
ZA_AG_CATS.el = ["El–Göz Oyunları","El–Göz"]; ZA_AG_TONE.el = "#12A4A9"; ZA_AG_INK.el = "#0B5E61";
/* KURAL (El Adası görseli, 2026-12-01 c; kullanıcının ürettiği 3B ada): EL_IMAGES.isl_el (beyaz arka plan ayıklandı, saydam) gimg("isl_el") ile; paket yüklenmemişse ortak ada görseli */
const _elGimg0 = gimg; gimg = function(n){ if(n === "isl_el"){ const u = elImg("isl_el"); if(u) return u; } return _elGimg0(n); };
GAME_ISLAND_ICONS.el = '<svg viewBox="0 0 24 24" fill="none" stroke="#0B5E61" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4l6 6-9 9-5 1 1-5z" fill="#BDEDEF"/><path d="M3 21q3-4 6-2"/></svg>';

/* --- Testler: Hız Testi'ne El Adası'nın hedef oyunları (plan) --- */
/* KURAL (Hız Testi'nde El–Göz, 2026-12-01; plan: "Hız Testi'ne El adasının hedef oyunları eklenir"): Hız Testi havuzuna El Adası'ndan yalnız Hedefe Dokunma bölümünün oyunları girer (çizim ve iz sürme oyunları girmez) */
const EL_TARGET_IDS = new Set(EL_GROUPS[2][1]);
(() => { const T = ZA_TESTS.find(t => t.id === "hiz"); if(T && !EL_HIDDEN && !T.isl.includes("el")) T.isl = T.isl.concat(["el"]); })();
const _elTestPool0 = zaTestPool;
zaTestPool = function(T){ return _elTestPool0(T).filter(o => o.isl !== "el" || (T.id === "hiz" && EL_TARGET_IDS.has(o.id))); };

/* ===================== DEĞERLENDİRME TURU: ÇİZGİLER ARASINDA ÇİZ ===================== */
/* KURAL (El–Göz değerlendirme oyunu, 2026-12-01; plan: "Çizgiler Arasında Çiz", DTVP göz–el tarzı, maddeler bizim): iki çizginin arasındaki şeritte yeşil noktadan bayrağa çizilir.
   Basamak yükseldikçe şerit daralır ve yol kıvrılır (düz → eğri → köşeli → dalgalı → zikzak → daire). Şeritten en çok bir kez çıkıp sona varan geçer; 30 sn içinde bitmezse geçmez. Alıştırma sayfası değildir */
const EL_TUR = [ { w:9, P: () => [[10, 50], [90, 50]] }, { w:8, P: () => elSpline([[10, 62], [50, 36], [90, 62]], 20) }, { w:7, P: () => [[10, 30], [50, 72], [90, 30]] },
  { w:6, P: () => EL_DASH.wave(1.5).map(p => [p[0], 50 + (p[1] - 50) * 1.1]) }, { w:5.2, P: () => EL_DASH.zig(3) }, { w:4.6, P: () => elArc(50, 50, 32, 32, 180, 520, 60) } ];
function elTurRun(o){ const { el, head, answer, TT, alive } = o, it = EL_TUR[Math.max(0, Math.min(5, TT))], P = it.P(), G = elResample(P, 1.5), tc = elTC(G, it.w, .94), ls = window.innerWidth > window.innerHeight, side = Math.max(150, ls ? Math.min(window.innerHeight - 165, 360) : Math.min(window.innerWidth - 40, window.innerHeight - 260, 380 * tabletScale()));
  const g = `<path d="${elPathD(P)}" fill="none" stroke="${EL_LINE}" stroke-width="${elF(it.w * 2 + 1.4)}" stroke-linecap="butt" stroke-linejoin="round"/><path d="${elPathD(P)}" fill="none" stroke="#fff" stroke-width="${elF(it.w * 2 - .2)}" stroke-linecap="butt" stroke-linejoin="round"/>` + elStartDot(P[0]) + elFlag(P[P.length - 1]);
  el.innerHTML = `<div class="adv-wrap">${head}<div class="place-q pq-stable"><span>Yeşil noktadan bayrağa, <b>iki çizginin arasından</b> çiz</span></div><div style="margin:${ls ? 6 : 14}px auto 0;width:${side}px">${elSvg("elTurArea", side, g + elInkSvg(tc, "elTurInk"))}</div></div>`;
  try{ speakText("Yeşil noktadan bayrağa, iki çizginin arasından çiz."); }catch(e){}
  /* KURAL (çizme oyununda geri bildirim, 2026-12-07 k; kullanıcı bildirimi — "bitmedi, bitmeme veya yanlışla ilgili bir uyarı vermedi"): çocuk her durumda ne olduğunu görür —
     şeritten çıkınca "Çizginin dışına çıktın", parmağını kaldırınca "Kaldığın yerden devam et", bayrağa vardığı hâlde yolun bir kısmı eksikse "Bir kısmı eksik kaldı" yazar (soru kartında, renkli).
     Bayrağa varıp yolun en az %80'ini çizen bitirmiş sayılır (geçme ölçütü değişmedi: şeritten en çok bir kez çıkmak ve yolun %94'ü); 30 sn dolarsa "Süre doldu" yazar ve sonraki oyuna geçilir */
  let fin = false, hT = 0; const q = el.querySelector(".place-q span"), q0 = q ? q.innerHTML : "";
  const hint = (t, c) => { if(!q || fin) return; q.innerHTML = `<b style="color:${c || "#C2410C"}">${t}</b>`; clearTimeout(hT); hT = setTimeout(() => { if(!fin && q) q.innerHTML = q0; }, 2600); };
  const end = (ok, msg) => { if(fin || !alive()) return; if(msg && q){ q.innerHTML = `<b style="color:${ok ? "#1E7A0A" : "#C2410C"}">${msg}</b>`; } fin = true; clearTimeout(hT); setTimeout(() => answer(ok), msg ? 900 : 500); };
  setTimeout(() => end(false, "Süre doldu"), 30000);
  const atEnd = (p) => { const L = tc.G[tc.G.length - 1], dx = L[0] - p[0], dy = L[1] - p[1]; return dx * dx + dy * dy <= Math.pow(tc.tol * 1.6, 2); };
  elBind("elTurArea", { down(p){ if(fin) return; elTCDown(tc, p, "elTurInk"); },
    move(p){ if(fin) return; const ex0 = tc.exits, r = elTCMove(tc, p, "elTurInk"); if(tc.exits > ex0) hint("Çizginin dışına çıktın, şeridin içinden devam et", "#C2410C");
      if(r === "done") return end(tc.exits <= 1, tc.exits <= 1 ? "Bravo, bayrağa vardın!" : "Bitti!");
      if(atEnd(p)){ const cov = tc.nc / tc.G.length; if(cov >= 0.8) return end(tc.exits <= 1 && cov >= tc.need, "Bitti!"); hint("Bayrağa vardın ama yolun bir kısmı eksik kaldı. Eksik yeri de çiz", "#C2410C"); } },
    up(){ tc.cur = null; tc.lp = null; if(!fin && tc.nc > 0) hint("Parmağını kaldırdın. Kaldığın yerden devam et", "#2B3A8C"); } }); }
if(!EL_HIDDEN && !PLACE_DOMS.some(d => d.k === "el")){ PLACE_DOMS.push({ k:"el", nm:"El–göz", cats:[EL_CAT], kind:"fn", run: elTurRun }); PLACE_TASK.el = "çizgiler arasında çizme"; }
