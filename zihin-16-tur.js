/* Zihin Atölyesi — zihin-16-tur.js (17/18): Değerlendirme turunun alan oyunları (mevcut 11 alan) ve turun iki oturuma bölünmesi. Sondan bir önce yüklenir; zihin-4'teki tur akışını (placeNext, answer, basamak kuralı) kullanır. */
/* KURAL (Değerlendirme turu oyunları, 2026-12-01; onaylı yeni alanlar planı, "Değerlendirme turu (18 alan)"): tur artık alıştırma sayfalarını kullanmaz; her alanın kendi değerlendirme oyunu vardır — kendi soru bankası,
   az maddeli, basamaklı (TT 0…5). Oyunlar bilinen testlerin tarzındadır ama maddeler bizimdir, test maddeleri kopyalanmaz:
   İşlemleme hızı Sembol Kodlama (WISC Kodlama tarzı) · Göz takip Dolanık Yollar (DTVP iz takibi) · Yürütücü işlev Boyut–Renk Kartları (DCCS) · Çalışan bellek Geriye Rakam Dizisi · Sözel bellek Kelime Öğrenme (RAVLT tarzı, kısa)
   · Görsel bellek Desen Tanıma (Benton tarzı) · Sözel organizasyon Anlam İlişkisi (Piramitler ve Palmiyeler tarzı) · Sözel kavrama Dilbilgisi Anlama (TROG tarzı) · Görsel organizasyon Şekil Sabitliği (DTVP)
   · Algısal akıl yürütme Renkli Matrisler (Raven tarzı) · Ardıl işlemleme Kelime Dizisi (CAS tarzı; alan tura ilk kez girdi). Her oyun bir maddeyi gösterir ve sonucu answer(doğru mu) ile bildirir; basamak kuralı zihin-4'teki ortak kuraldır */
/* KURAL (renk körlüğünde ayırt edilen renkler, 2026-12-14 e; renk körlüğü denetimi): rengiyle ayırt edilmesi gereken görevlerde (kapı, küme, ok, iz, parça renkleri) kırmızı, yeşil ve mor uygulamanın ana paletindeki (ACC) tonlardır — önceki açık kırmızı (#E5484D) ile yeşil (#2E9E4F) yeşil-kırmızı renk körlüğünde (döteranopi, erkek çocukların yaklaşık %5'i) neredeyse aynı görünüyordu (benzetimde ΔE 4,5); mavi ile mor da karışıyordu. Doğru / yanlış geri bildirim renkleri değişmedi (✓ / ✗ işaretiyle birlikte). Ölçüm: renk_paleti.py */ const TR_COLS = { kırmızı:"#AD0003", mavi:"#2E6FD8", yeşil:"#0C6E4E", sarı:"#F5B700", mor:"#4B1F7A", turuncu:"#F2780C" };
const TR_SH = { daire:"circle", kare:"square", üçgen:"triangle", yıldız:"star", kalp:"heart", altıgen:"hexagon" };
const trTs = () => { try{ return tabletScale(); }catch(e){ return 1; } };
const trSay = (t) => { try{ speakText(t); }catch(e){} };
/* KURAL (tur oyunlarının yerleşimi, 2026-12-01): dikeyde uyaran üstte, seçenekler altta; yatayda uyaran solda, seçenekler sağda yan yana. Seçenek kutusu genişliğe ve kalan yüksekliğe göre küçülür; hepsi ekranda görünür, kaydırma gerekmez */
const trLs = () => window.innerWidth > window.innerHeight;
const trAvH = () => window.innerHeight - (trLs() ? 128 : 204);   /* 2026-12-07 k: üst ilerleme çubuğu ve beyaz soru kartı için pay */
const trQ = (o, txt, stim, opts) => { const ls = trLs() && stim && opts; o.el.innerHTML = `<div class="adv-wrap">${o.head}<div class="place-q pq-stable"><span>${txt}</span></div>${ls ? `<div style="display:flex;gap:18px;align-items:center;justify-content:center">${`<div style="flex:0 0 auto">${stim}</div>`}<div style="flex:0 0 auto">${opts}</div></div>` : (stim || "") + (opts || "")}</div>`; };
/* seçenek kutusu: n seçenek, cols sütun (yatayda lsCols), mx en büyük, stimH (dikeyde uyaranın yüksekliği) */
const trCell = (n, cols, mx, stimH, lsCols) => { const ls = trLs(), c = ls && lsCols ? lsCols : cols, rows = Math.ceil(n / c), W = ls ? window.innerWidth * (stimH === 0 ? .9 : .5) : window.innerWidth - 48, H = trAvH() - (ls ? 0 : (stimH || 0));
  return Math.max(44, Math.floor(Math.min((mx || 104) * trTs(), W / c - 8, H / rows - 10))); };
const trCols = (cols, lsCols) => trLs() && lsCols ? lsCols : cols;
const trStimW = (mx, ratio) => Math.floor(Math.min(window.innerWidth - 40, mx * trTs(), trLs() ? Math.min(window.innerWidth * .45, (trAvH() - 6) / (ratio || 1)) : 9999));
const trGrid = (items, cols, cell, attr) => `<div class="place-opts" style="grid-template-columns:repeat(${cols}, ${cell}px)">${items.map((h, i) => `<button type="button" class="wm-pic" ${attr}="${i}" style="width:${cell}px;height:${cell}px;padding:5px">${h}</button>`).join("")}</div>`;
const trShape = (sh, cx, cy, r, fill, sw) => `<path d="${elPathD(elShape(TR_SH[sh] || sh, cx, cy, r), true)}" fill="${fill}" stroke="#1F3A5C" stroke-width="${elF(sw || Math.max(.8, r * .08))}" stroke-linejoin="round"/>`;
const trKey = (attr, seq) => { window.__trKey = { attr, seq }; };   /* test kancası (otomatik denetim): doğru dokunuş sırası */
const trOnce = (o) => { let done = false; return (ok, btn) => { if(done || !o.alive()) return; done = true; if(btn) btn.classList.add(ok ? "ok" : "bad"); o.answer(ok); }; };

/* ---------- 1. İşlemleme hızı — Sembol Kodlama: anahtar tabloda her işaretin bir simgesi var; sıradaki işaretin simgesine hızla dokunulur. Bütün sıra doğru ve süre içinde bitmeli ---------- */
const TR_GLYPH = [ `<circle cx="20" cy="20" r="11" fill="none"/><circle cx="20" cy="20" r="2.4"/>`, `<path d="M20 8V32M8 20H32"/>`, `<path d="M9 31L20 9L31 31Z" fill="none"/>`, `<rect x="9" y="9" width="22" height="22" fill="none"/>`,
  `<path d="M10 10L30 30M30 10L10 30"/>`, `<path d="M6 22Q13 10 20 22T34 22"/>`, `<path d="M9 30V18A11 11 0 0 1 31 18V30" fill="none"/>`, `<circle cx="13" cy="20" r="3"/><circle cx="27" cy="20" r="3"/>`, `<path d="M20 8V32M12 24L20 32L28 24"/>` ];
const trGlyph = (i, sz) => `<svg viewBox="0 0 40 40" width="${sz}" height="${sz}" style="display:block;margin:auto" stroke="#1F3A5C" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="#1F3A5C">${TR_GLYPH[i]}</svg>`;
function trCode(o){ const T = o.TT, K = [3, 4, 5, 6, 7, 9][T], M = [3, 4, 5, 5, 6, 6][T], lim = M * [3600, 3000, 2700, 2400, 2100, 1800][T], dots = T < 3, kc = Object.values(TR_COLS);
  const g = shuffleArray([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, K), seq = []; while(seq.length < M){ const k = Math.floor(Math.random() * K); if(seq[seq.length - 1] !== k) seq.push(k); }
  const key = (k, sz) => dots ? `<span style="display:inline-block;width:${sz}px;height:${sz}px;border-radius:50%;background:${kc[k]};border:2px solid #1F3A5C"></span>` : `<b style="font-size:${Math.round(sz * .9)}px;line-height:1">${k + 1}</b>`;
  const kw = Math.floor(Math.min(46 * trTs(), (trLs() ? window.innerWidth * .45 : window.innerWidth - 40) / Math.max(K, M + 1), (trLs() ? trAvH() - 20 : 230) / 4)), cw = trCell(K, Math.min(K, 5), 74, 4 * kw + 40, Math.min(K, 3)), order = shuffleArray([...Array(K).keys()]);
  const table = `<div style="display:flex;justify-content:center;gap:0;margin:8px auto 10px;border:2px solid #1F3A5C;border-radius:10px;overflow:hidden;width:max-content">${[...Array(K).keys()].map(k => `<div style="width:${kw}px;border-left:${k ? "1px solid #9FB3C8" : "0"}"><div style="height:${kw}px;display:flex;align-items:center;justify-content:center;background:#F4F7FA">${key(k, kw * .5)}</div><div style="height:${kw}px;display:flex;align-items:center;justify-content:center">${trGlyph(g[k], kw * .7)}</div></div>`).join("")}</div>`;
  const row = `<div style="display:flex;justify-content:center;gap:6px;margin:0 auto 12px">${seq.map((k, i) => `<div style="width:${kw}px"><div style="height:${kw}px;display:flex;align-items:center;justify-content:center">${key(k, kw * .5)}</div><div id="trSlot${i}" style="height:${kw}px;border:2px dashed ${i ? "#9FB3C8" : "#1E9E5A"};border-radius:8px;display:flex;align-items:center;justify-content:center"></div></div>`).join("")}</div>`;
  trQ(o, `Üstteki tabloya bak: her ${dots ? "rengin" : "sayının"} bir işareti var. Alttaki sıranın işaretlerine <b>hızla</b> dokun`, `<div>${table + row}</div>`, trGrid(order.map(k => trGlyph(g[k], cw * .7)), trCols(Math.min(K, 5), Math.min(K, 3)), cw, "data-tr-c"));
  trSay(`Tabloya bak. Sıradaki ${dots ? "rengin" : "sayının"} işaretine hızla dokun.`);
  trKey("data-tr-c", seq.map(k => order.indexOf(k))); const fin = trOnce(o), t0 = performance.now(); let pos = 0;
  o.el.querySelectorAll("[data-tr-c]").forEach(b => b.onclick = () => { if(pos < 0) return; const k = order[Number(b.dataset.trC)];
    if(k !== seq[pos]){ pos = -1; return fin(false, b); } const s = document.getElementById("trSlot" + pos); if(s){ s.innerHTML = trGlyph(g[k], kw * .7); s.style.borderStyle = "solid"; s.style.borderColor = "#1E9E5A"; } pos++;
    const nx = document.getElementById("trSlot" + pos); if(nx) nx.style.borderColor = "#1E9E5A"; if(pos >= M){ pos = -1; fin(performance.now() - t0 <= lim * (window.__wmSpeed || 1)); } }); }

/* ---------- 2. Göz takip — Dolanık Yollar: soldaki renkli noktalardan çıkan çizgiler birbirine dolanır; istenen noktanın yolu sağda hangi şekle varıyor? ---------- */
function trPaths(o){ const T = o.TT, n = [2, 2, 3, 3, 4, 5][T], wig = T >= 4, H = 80, ys = (k) => Array.from({length: k}, (_, i) => 12 + (H - 24) * (k === 1 ? .5 : i / (k - 1)));
  const cn = shuffleArray(Object.keys(TR_COLS).slice(0, 5)).slice(0, n), ends = shuffleArray(["yıldız","kalp","kare","üçgen","daire"]).slice(0, n); let perm; do{ perm = shuffleArray([...Array(n).keys()]); }while(n > 1 && perm.some((p, i) => p === i) && Math.random() < .85);
  const L = ys(n), R = ys(n), tgt = Math.floor(Math.random() * n), path = (i) => { const a = [8, L[i]], b = [88, R[perm[i]]], r = () => 6 + Math.random() * (H - 12);
    return wig ? `M${a[0]} ${elF(a[1])}C30 ${elF(r())} 30 ${elF(r())} 48 ${elF(r())}S70 ${elF(r())} ${b[0]} ${elF(b[1])}` : `M${a[0]} ${elF(a[1])}C38 ${elF(r())} 58 ${elF(r())} ${b[0]} ${elF(b[1])}`; };
  const W = Math.floor(Math.min(window.innerWidth - 32, 440 * trTs(), (trAvH() - 10) * 100 / H));
  let s = `<svg viewBox="0 0 100 ${H}" style="width:${W}px;height:${Math.round(W * H / 100)}px;display:block;margin:10px auto;touch-action:manipulation">`;
  for(let i = 0; i < n; i++) s += `<path d="${path(i)}" fill="none" stroke="#3A4F66" stroke-width="1.5" stroke-linecap="round"/>`;
  L.forEach((y, i) => { s += `<circle cx="6" cy="${elF(y)}" r="${i === tgt ? 4 : 3.4}" fill="${TR_COLS[cn[i]]}" stroke="#1F3A5C" stroke-width="${i === tgt ? 1.4 : .6}"/>`; });
  R.forEach((y, j) => { const sh = ends[j]; s += `<g data-tr-p="${j}" style="cursor:pointer"><rect x="86" y="${elF(y - 7)}" width="14" height="14" fill="transparent"/>${trShape(sh, 93, y, 5, "#fff")}</g>`; });
  s += `</svg>`;
  trQ(o, `<b style="color:${TR_COLS[cn[tgt]]}">${szCap(cn[tgt])}</b> noktanın yolunu <b>gözünle</b> izle: hangi şekle varıyor?`, s, ""); trSay(`${szCap(cn[tgt])} noktanın yolunu gözünle izle. Hangi şekle varıyor?`);
  trKey("data-tr-p", [perm[tgt]]); const fin = trOnce(o); o.el.querySelectorAll("[data-tr-p]").forEach(g => g.onclick = () => { const ok = Number(g.dataset.trP) === perm[tgt]; const p = g.querySelector("path"); if(p) p.setAttribute("fill", ok ? "#BDECCB" : "#F8C9CB"); fin(ok); }); }

/* ---------- 3. Yürütücü işlev — Boyut–Renk Kartları: kart kurala göre (renk ya da şekil) iki kutudan birine konur; kural değişir. Zor'da çerçeveli kart şekle, çerçevesiz renge göre ---------- */
/* KURAL (turda her soru tek bir sorudur, 2026-12-08 a; kullanıcı bildirimi — "8 resmin hepsi tek bir değerlendirme turundan çekildi"): Boyut–Renk Kartları turda soru başına TEK kart gösterir (önceden 4–6 kartlık dizi). Zorluk basamağa göre artar: 0 renk kuralı, 1 şekil kuralı, 2–3 kural bir önceki sorudakinin tersine döner ("kural değişti"), 4 çerçeveli kart şekle / çerçevesiz renge, 5 aynısı süreli */
function trCards(o){ const T = o.TT, sh = shuffleArray(["yıldız","daire","kalp","üçgen","kare"]).slice(0, 2), co = shuffleArray(["kırmızı","mavi","yeşil","sarı"]).slice(0, 2), limMs = T === 5 ? 3500 : 0, RR = (typeof placeRun !== "undefined" && placeRun) || {}, prev = RR.cardRule || "";
  const tg = [{ s: sh[0], c: co[0] }, { s: sh[1], c: co[1] }], cw = Math.min(124 * trTs(), (window.innerWidth * (trLs() ? .5 : 1) - 60) / 2, trLs() ? trAvH() - 20 : (trAvH() - 30) / 1.85); const fin = trOnce(o);
  const card = (c, sz, fr) => `<svg viewBox="0 0 60 60" width="${sz}" height="${sz}" style="display:block;margin:auto"><rect x="2" y="2" width="56" height="56" rx="8" fill="#fff" stroke="${fr ? "#1F3A5C" : "#D5DEE8"}" stroke-width="${fr ? 5 : 2}"/>${trShape(c.s, 30, 31, 18, TR_COLS[c.c])}</svg>`;
  const mix = T >= 4; let rule = T === 0 ? "r" : T === 1 ? "s" : mix ? "" : (prev === "s" ? "r" : prev === "r" ? "s" : (Math.random() < .5 ? "s" : "r")), fr = false; if(mix){ fr = Math.random() < .5; rule = fr ? "s" : "r"; }
  if(!mix) RR.cardRule = rule; const changed = T >= 2 && !mix && !!prev && prev !== rule;
  const x = Math.random() < .5 ? 0 : 1, test = { s: tg[x].s, c: tg[1 - x].c }, ans = rule === "s" ? x : 1 - x, rw = rule === "s" ? "ŞEKİL" : "RENK";
  const txt = mix ? `<b>Çerçeveli</b> kart: şekle göre · <b>çerçevesiz</b> kart: renge göre` : `${changed ? "<b>Kural değişti!</b> " : ""}<b>${rw} oyunu:</b> kartı aynı ${rule === "s" ? "şekildeki" : "renkteki"} kutuya koy`;
  trQ(o, txt, `<div style="margin:10px auto 14px">${card(test, Math.round(cw * .8), fr)}</div>`, `<div class="place-opts" style="grid-template-columns:repeat(2, ${Math.round(cw)}px)">${tg.map((c, j) => `<button type="button" class="wm-pic" data-tr-d="${j}" style="width:${Math.round(cw)}px;height:${Math.round(cw)}px;padding:6px">${card(c, Math.round(cw * .78))}</button>`).join("")}</div>`);
  trSay(mix ? "Çerçeveli kartı şekle göre, çerçevesiz kartı renge göre koy." : `${changed ? "Kural değişti. " : ""}${rule === "s" ? "Şekil" : "Renk"} oyunu. Kartı aynı ${rule === "s" ? "şekildeki" : "renkteki"} kutuya koy.`); const t0 = performance.now(); trKey("data-tr-d", [ans]);
  o.el.querySelectorAll("[data-tr-d]").forEach(b => b.onclick = () => { if(b.dataset.used) return; o.el.querySelectorAll("[data-tr-d]").forEach(z => z.dataset.used = 1); const ok = Number(b.dataset.trD) === ans && (!limMs || performance.now() - t0 <= limMs * (window.__wmSpeed || 1)); fin(ok, b); }); }

/* ---------- 4. Çalışan bellek — Geriye Rakam Dizisi: rakamlar okunur; çocuk tuş takımında sondan başa dokunur (en kolay basamakta rakamlar ekranda da görünür) ---------- */
function trBack(o){ const T = o.TT, n = [2, 2, 3, 3, 4, 5][T], seq = []; while(seq.length < n){ const d = 1 + Math.floor(Math.random() * 9); if(!seq.includes(d) && Math.abs(d - (seq[seq.length - 1] || -5)) !== 1) seq.push(d); }
  const vis = T === 0, gap = 1000 * (window.__wmSpeed || 1); let k = 0;
  const step = () => { if(!o.alive()) return; if(k < n){ trQ(o, "İyi <b>dinle</b>…", placeListenHTML(k + 1, n, vis ? `<b class="pl-dig">${seq[k]}</b>` : "")); trSay(String(seq[k])); k++; setTimeout(step, gap); return; }
    const want = seq.slice().reverse(), cw = trCell(9, 3, 78, 70); let pos = 0; const fin = trOnce(o);
    trQ(o, "Duyduğun rakamlara <b>sondan başa</b> doğru dokun", `<div style="display:flex;justify-content:center;gap:6px;margin:8px auto 12px">${want.map((_, i) => `<div id="trBk${i}" style="width:40px;height:46px;border:2px solid ${i ? "#D5DEE8" : "#1E9E5A"};border-radius:8px;font-size:26px;font-weight:900;display:flex;align-items:center;justify-content:center;color:#1F3A5C"></div>`).join("")}</div>`, `${trGrid([1, 2, 3, 4, 5, 6, 7, 8, 9].map(d => `<b style="font-size:${Math.round(cw * .42)}px">${d}</b>`), 3, cw, "data-tr-k")}`);
    trSay("Sondan başa doğru dokun."); trKey("data-tr-k", want.map(d => d - 1));
    o.el.querySelectorAll("[data-tr-k]").forEach(b => b.onclick = () => { if(pos < 0) return; const d = Number(b.dataset.trK) + 1, box = document.getElementById("trBk" + pos); if(box) box.textContent = d;
      if(d !== want[pos]){ pos = -1; if(box) box.style.borderColor = "#E5484D"; return fin(false, b); } if(box) box.style.borderColor = "#1E9E5A"; pos++; const nx = document.getElementById("trBk" + pos); if(nx) nx.style.borderColor = "#1E9E5A"; if(pos >= n){ pos = -1; fin(true); } }); };
  step(); }

/* ---------- 5. Sözel bellek — Kelime Öğrenme: liste iki kez okunur; sonra duyulan resimler seçilir (çeldiriciler aynı türden). Kolay basamaklarda hepsi, zor basamaklarda biri eksik olabilir ---------- */
function trNamedByCat(){ const C = qzCats(), out = {}; Object.keys(C).forEach(k => { const a = (C[k].items || []).filter(x => x && x.n && x.src); if(a.length >= 3) out[k] = shuffleArray(a.slice()); }); return out; }
function trLearn(o){ const T = o.TT, K = [3, 4, 5, 6, 7, 8][T], need = T >= 3 ? K - 1 : K, D = T < 3 ? 3 : 4, B = trNamedByCat(), cats = shuffleArray(Object.keys(B)), words = [], dis = [];
  for(let i = 0; words.length < K && i < 40; i++){ const c = cats[i % cats.length], x = B[c].shift(); if(x) words.push(Object.assign({ c }, x)); }
  const wc = [...new Set(words.map(w => w.c))]; for(let i = 0; dis.length < D && i < 40; i++){ const c = wc[i % wc.length], x = (B[c] || []).shift(); if(x) dis.push(x); }
  const opts = shuffleArray(words.concat(dis)), gap = (T < 3 ? 1100 : 900) * (window.__wmSpeed || 1); let k = 0, round = 0;
  const step = () => { if(!o.alive()) return; if(k === 0) trQ(o, round ? "Bir daha <b>dinle</b>…" : "İyi <b>dinle</b>, aklında tut…", placeListenHTML(0, K, round ? "2. dinleme" : "1. dinleme"));
    if(k < K){ placeListenSet(o.el, k + 1); trSay(words[k].n); k++; setTimeout(step, gap); return; } if(round === 0){ round = 1; k = 0; setTimeout(step, 900 * (window.__wmSpeed || 1)); return; }
    const cols = opts.length > 9 ? 4 : 3, lc = Math.ceil(opts.length / 2), cw = trCell(opts.length, cols, 96, 0, lc); let picked = 0, hits = 0; const fin = trOnce(o);
    trQ(o, `Duyduğun <b>${K} resme</b> dokun`, "", trGrid(opts.map(x => qzPic(x.src)), trCols(cols, lc), cw, "data-tr-l")); trSay(`Duyduğun ${K} resme dokun.`); trKey("data-tr-l", words.map(w => opts.indexOf(w)));
    o.el.querySelectorAll("[data-tr-l]").forEach(b => b.onclick = () => { if(b.dataset.used || picked >= K) return; b.dataset.used = 1; const x = opts[Number(b.dataset.trL)], ok = words.includes(x); b.classList.add(ok ? "ok" : "bad"); picked++; if(ok) hits++; if(picked >= K) setTimeout(() => fin(hits >= need), 300); }); };
  step(); }

/* ---------- 6. Görsel bellek — Desen Tanıma: geometrik desen kısa süre gösterilir; sonra aynısı, şekli / yeri / büyüklüğü değişmiş benzerleri arasından seçilir ---------- */
function trDesign(o){ const T = o.TT, n = [1, 2, 2, 3, 3, 4][T], per = T >= 3, NO = [3, 3, 4, 4, 4, 4][T], ms = [4000, 4000, 4500, 5000, 5000, 5500][T] * (window.__wmSpeed || 1), SH = ["daire","kare","üçgen","yıldız","kalp","altıgen"];
  const base = { parts: Array.from({length: n}, (_, i) => ({ s: randomItem(SH), x: n === 1 ? 50 : 20 + 60 * i / (n - 1), y: 40, r: n > 3 ? 10 : 14 })), p: per ? { s: randomItem(SH), x: Math.random() < .5 ? 10 : 90, y: Math.random() < .5 ? 12 : 68, r: 5 } : null };
  const sig = (d) => JSON.stringify(d), muts = [ (d) => { const q = randomItem(d.parts); q.s = randomItem(SH.filter(s => s !== q.s)); }, (d) => { if(d.parts.length < 2){ d.parts[0].r *= .6; return; } const a = d.parts[0].s; d.parts[0].s = d.parts[1].s; d.parts[1].s = a; },
    (d) => { const q = randomItem(d.parts); q.r = q.r * (q.r > 9 ? .55 : 1.6); }, (d) => { if(d.p){ d.p.x = 100 - d.p.x; } else { const q = randomItem(d.parts); q.y += q.y > 40 ? -16 : 16; } }, (d) => { if(d.p) d.p.y = d.p.y < 40 ? 68 : 12; else d.parts.forEach(q => q.y = 52); } ];
  const opts = [base], seen = new Set([sig(base)]); for(let g = 0; g < 60 && opts.length < NO; g++){ const d = JSON.parse(sig(base)); randomItem(muts)(d); if(!seen.has(sig(d))){ seen.add(sig(d)); opts.push(d); } }
  const draw = (d, w) => `<svg viewBox="0 0 100 80" width="${w}" height="${Math.round(w * .8)}" style="display:block;margin:auto">${d.parts.map(q => trShape(q.s, q.x, q.y, q.r, "none", 2.4)).join("")}${d.p ? trShape(d.p.s, d.p.x, d.p.y, d.p.r, "#1F3A5C") : ""}</svg>`;
  const W = trStimW(300, .8);
  trQ(o, "Desene <b>iyi bak</b>…", `<div class="wm-card" style="width:max-content;margin:18px auto;padding:10px">${draw(base, W)}</div>`); trSay("Desene iyi bak.");
  setTimeout(() => { if(!o.alive()) return; const order = shuffleArray(opts.map((_, i) => i)), cols = 2, cw = trCell(NO, cols, 150, 0, NO); const fin = trOnce(o);
    trQ(o, "Gördüğün desen <b>hangisi</b>?", "", trGrid(order.map(i => draw(opts[i], cw - 14)), trCols(cols, NO), cw, "data-tr-v")); trSay("Gördüğün desen hangisi?"); trKey("data-tr-v", [order.indexOf(0)]);
    o.el.querySelectorAll("[data-tr-v]").forEach(b => b.onclick = () => fin(order[Number(b.dataset.trV)] === 0, b)); }, ms); }

/* ---------- 7. Sözel organizasyon — Anlam İlişkisi: üstteki ile hangisi birlikte olur? Okul öncesi basamaklarında resimler (aynı türden olan), okul sonrasında sözcükler (işlev, yer, ilişki) ---------- */
const TR_PPT = [
  [["arı","bal","süt","ekmek"], ["anahtar","kilit","bardak","yastık"], ["kuş","yuva","ahır","garaj"], ["çekiç","çivi","kaşık","tarak"], ["inek","süt","yumurta","yün"], ["diş fırçası","diş macunu","şampuan","sabun"], ["top","kale","masa","dolap"], ["kalem","defter","tabak","çatal"], ["tavuk","yumurta","peynir","bal"], ["yatak","yorgan","halı","perde"]],
  [["kar","kızak","sörf tahtası","bisiklet"], ["çöl","deve","penguen","fok"], ["mektup","pul","bilet","fiş"], ["yağmur","şemsiye","güneş gözlüğü","yelpaze"], ["mum","kibrit","silgi","cetvel"], ["iğne","iplik","zımba","raptiye"], ["tencere","ocak","yatak","koltuk"], ["kitap","kütüphane","otopark","ahır"], ["doktor","hastane","fırın","berber"], ["tohum","saksı","kafes","akvaryum"]],
  [["pusula","harita","takvim","termometre"], ["dalgıç","palet","kask","kayak"], ["astronot","roket","denizaltı","balon"], ["deniz feneri","gemi","tren","uçak"], ["örümcek","ağ","kovan","yuva"], ["terzi","makas","çekiç","kürek"], ["mercan","deniz","orman","dağ"], ["kale","şövalye","astronot","pilot"], ["kumbara","bozuk para","pil","düğme"], ["arı kovanı","petek","kabuk","boynuz"]] ];
function trSem(o){ const T = o.TT, fin = trOnce(o);
  if(T < 3){ const B = trNamedByCat(), cats = shuffleArray(Object.keys(B)), c = cats[0], NO = [2, 3, 3][T], near = { wild:"sea", sea:"wild", meyve:"sebze", sebze:"meyve", toy:"house", house:"toy", vehicle:"toy" };
    const top = B[c][0], right = B[c][1], foilCats = (T === 2 && near[c] && B[near[c]] ? [near[c]] : []).concat(cats.slice(1).filter(x => x !== near[c] || T !== 2)), foils = foilCats.slice(0, NO - 1).map(k => B[k][0]);
    const opts = shuffleArray([right].concat(foils)), cw = trCell(NO, NO, 110, 150);
    trQ(o, "Hangisi <b>bununla birlikte</b> olur?", `<div class="wm-card" style="width:${Math.round(cw * 1.1)}px;height:${Math.round(cw * 1.1)}px;margin:10px auto 14px;padding:6px">${qzPic(top.src)}</div>`, trGrid(opts.map(x => qzPic(x.src)), NO, cw, "data-tr-s"));
    trSay("Hangisi bununla birlikte olur?"); trKey("data-tr-s", [opts.indexOf(right)]); o.el.querySelectorAll("[data-tr-s]").forEach(b => b.onclick = () => fin(opts[Number(b.dataset.trS)] === right, b)); return; }
  const it = randomItem(TR_PPT[T - 3]), NO = T === 5 ? 4 : 3, opts = shuffleArray(it.slice(1, 1 + NO));
  trQ(o, `<b>${szCap(it[0])}</b> — hangisiyle birlikte olur?`, "", `<div class="place-opts" style="grid-template-columns:minmax(0,1fr);max-width:320px;margin:14px auto">${opts.map((w, i) => `<button type="button" class="wm-pic qz-txt" data-tr-s="${i}" style="min-height:56px;font-size:20px;font-weight:800">${szCap(w)}</button>`).join("")}</div>`);
  trSay(`${it[0]}. Hangisiyle birlikte olur? ${opts.join(", ")}`); trKey("data-tr-s", [opts.indexOf(it[1])]); o.el.querySelectorAll("[data-tr-s]").forEach(b => b.onclick = () => fin(opts[Number(b.dataset.trS)] === it[1], b)); }

/* ---------- 8. Sözel kavrama — Dilbilgisi Anlama: cümle okunur; dört resimden cümleye uyan seçilir. Resimler şekillerle çizilir; çeldiriciler cümlenin bir yanını bozar
   (sıfat · sayı · konum · olumsuzluk ve hem/ne · karşılaştırma ve sıra · göreli yapı) ---------- */
/* KURAL (kutu sahnesi yakın çekim, 2026-12-08 c; "resimler uygun büyüklükte değil"): Konum Kavramı (kutunun içinde/üstünde/altında/yanında) sahnesinde kutu ve şekil, kart içinde küçük kalmasın diye görüntü kutunun çevresine yaklaştırılır (boş kenarlar kırpılır; kutu ortada kalır) */
function trScene(objs, w){ const bx = objs.some(q => q.box), vb = bx ? "15 4 70 66" : "0 0 100 70", ar = bx ? 66 / 70 : .7; return `<svg viewBox="${vb}" width="${w}" height="${Math.round(w * ar)}" style="display:block;margin:auto">${objs.map(q => q.box ? `<path d="M${q.x - 16} ${q.y - 12}V${q.y + 12}H${q.x + 16}V${q.y - 12}" fill="#F3E7D3" stroke="#8D6E63" stroke-width="2"/>` : trShape(q.s, q.x, q.y, q.r || 9, TR_COLS[q.c])).join("")}</svg>`; }
function trTrog(o){ const T = o.TT, S = shuffleArray(Object.keys(TR_SH)), C = shuffleArray(["kırmızı","mavi","yeşil","sarı"]); let say, sc;
  const big = 13, small = 7;
  if(T === 0){ const s = S[0], c = C[0], b = Math.random() < .5; say = `${b ? "Büyük" : "Küçük"} ${c} ${s}`; const o1 = (ss, cc, bb) => [{ s: ss, c: cc, x: 50, y: 35, r: bb ? big + 4 : small + 2 }]; sc = [o1(s, c, b), o1(s, c, !b), o1(s, C[1], b), o1(S[1], c, b)]; }
  else if(T === 1){ const s = S[0], c = C[0], n = 2 + Math.floor(Math.random() * 2), row = (k, ss, cc) => Array.from({length: k}, (_, i) => ({ s: ss, c: cc, x: 50 + (i - (k - 1) / 2) * 24, y: 35, r: 9 }));
    say = `${["", "", "İki", "Üç"][n]} ${c} ${s}`; sc = [row(n, s, c), row(n === 2 ? 3 : 2, s, c), row(n, s, C[1]), row(n, S[1], c)]; }
  else if(T === 2){ const s = S.find(x => x !== "kare") || "yıldız", c = C[0], rel = ["içinde","üstünde","altında","yanında"], pick = Math.floor(Math.random() * 4), sw = { içinde:"kutunun içinde", üstünde:"kutunun üstünde", altında:"kutunun altında", yanında:"kutunun yanında" };
    const pos = { içinde:[50, 40], üstünde:[50, 18], altında:[50, 60], yanında:[76, 40] }; say = `${szCap(c)} ${s} ${sw[rel[pick]]}`; sc = [pick].concat([0, 1, 2, 3].filter(i => i !== pick)).map(i => [{ box: 1, x: 50, y: 40 }, { s, c, x: pos[rel[i]][0], y: pos[rel[i]][1], r: 7 }]); }
  else if(T === 3){ const a = S[0], b = S[1], c = C[0], neg = Math.random() < .5, mk = (p, q) => [{ s: a, c: p ? c : C[1], x: 32, y: 35, r: 11 }, { s: b, c: q ? c : C[2], x: 68, y: 35, r: 11 }];
    if(neg){ say = `${szCap(a)} ${c} değil, ${b} ${c}`; sc = [mk(false, true), mk(true, true), mk(true, false), mk(false, false)]; } else { say = `Ne ${a} ne ${b} ${c}`; sc = [mk(false, false), mk(true, false), mk(false, true), mk(true, true)]; } }
  else if(T === 4){ const a = S[0], b = S[1], m = S[2], cs = C.slice(0, 3), xs = [20, 50, 80], at = (ord) => ord.map((k, i) => ({ s: [a, m, b][k], c: cs[k], x: xs[i], y: 35, r: 10 }));
    say = `${szCap(m)}, ${a} ile ${({ daire:"dairenin", kare:"karenin", üçgen:"üçgenin", yıldız:"yıldızın", kalp:"kalbin", altıgen:"altıgenin" })[b]} arasında`; sc = [at([0, 1, 2]), at([1, 0, 2]), at([0, 2, 1]), at([2, 0, 1])]; }
  else { const C5 = shuffleArray(["kırmızı","mavi","mor"]), c = C5[0], d = C5[1], A = (topC, otherC, rev) => rev ? [{ s:"daire", c: topC, x: 30, y: 46, r: 8 }, { s:"kare", c:"sarı", x: 30, y: 26, r: 9 }, { s:"üçgen", c:"yeşil", x: 70, y: 46, r: 9 }, { s:"daire", c: otherC, x: 70, y: 26, r: 8 }]
      : [{ s:"kare", c:"sarı", x: 30, y: 46, r: 9 }, { s:"daire", c: topC, x: 30, y: 26, r: 8 }, { s:"üçgen", c:"yeşil", x: 70, y: 46, r: 9 }, { s:"daire", c: otherC, x: 70, y: 26, r: 8 }];
    say = `Karenin üstündeki daire ${c}`; sc = [A(c, d, false), A(d, c, false), A(c, d, true), A(d, d, false)]; }
  const order = shuffleArray([0, 1, 2, 3]), cw = trCell(4, 2, 150, o.pre ? 50 : 0, 4), fin = trOnce(o);
  trQ(o, `<b>“${say}.”</b> Bu hangi resim?`, o.pre ? `<button type="button" class="qz-replay" id="trRep">🔊 Bir daha dinle</button>` : "", trGrid(order.map(i => trScene(sc[i], cw - 12)), trCols(2, trLs() && o.pre ? 2 : 4), cw, "data-tr-g"));
  trSay(`${say}. Bu hangi resim?`); trKey("data-tr-g", [order.indexOf(0)]); const rp = document.getElementById("trRep"); if(rp) rp.onclick = () => trSay(say);
  o.el.querySelectorAll("[data-tr-g]").forEach(b => b.onclick = () => fin(order[Number(b.dataset.trG)] === 0, b)); }

/* ---------- 9. Görsel organizasyon — Şekil Sabitliği: üstteki biçimin aynısı (büyüklüğü ve yönü değişmiş olabilir) seçilir; çeldiricilerde biçim biraz bozuktur; zor basamaklarda şekiller çizgilerin arasına gizlenir ---------- */
function trForm(o){ const T = o.TT, NO = [3, 3, 4, 4, 5, 6][T], nv = 5 + Math.floor(Math.random() * 3), base = Array.from({length: nv}, (_, i) => [(i / nv) * Math.PI * 2 + (Math.random() - .5) * .5, .5 + Math.random() * .5]);
  const dv = T < 3 ? .42 : .3, poly = (P, cx, cy, R, rot) => P.map(([a, r]) => [cx + R * r * Math.cos(a + rot), cy + R * r * Math.sin(a + rot)]);
  const mut = () => { const P = base.map(x => x.slice()), k = Math.floor(Math.random() * nv); P[k][1] = P[k][1] > .75 ? P[k][1] - dv : P[k][1] + dv; if(T >= 2 && Math.random() < .5){ const j = (k + 2) % nv; P[j][1] = Math.max(.3, Math.min(1.1, P[j][1] + (Math.random() < .5 ? -dv : dv) * .7)); } return P; };
  const opts = [base].concat(Array.from({length: NO - 1}, mut)), draw = (P, w, main) => { const rot = main || T === 0 ? 0 : (Math.random() - .5) * Math.PI * (T >= 3 ? 2 : 1), R = main ? 36 : 36 * (T >= 2 ? .6 + Math.random() * .5 : 1);
    let cl = ""; if(!main && T >= 4){ for(let k = 0; k < (T === 5 ? 5 : 3); k++){ const a = Math.random() * Math.PI, c = 50 + (Math.random() - .5) * 40; cl += `<path d="M${elF(c + 70 * Math.cos(a))} ${elF(50 + 70 * Math.sin(a))}L${elF(c - 70 * Math.cos(a))} ${elF(50 - 70 * Math.sin(a))}" stroke="#7D8A96" stroke-width="2"/>`; } }
    return `<svg viewBox="0 0 100 100" width="${w}" height="${w}" style="display:block;margin:auto">${cl}<path d="${elPathD(poly(P, 50, 50, R, rot), true)}" fill="${T >= 4 && !main ? "none" : "#9FC6F0"}" stroke="#1F3A5C" stroke-width="3" stroke-linejoin="round"/></svg>`; };
  const order = shuffleArray(opts.map((_, i) => i)), cols = NO <= 3 ? NO : NO === 4 ? 2 : 3, lc = NO <= 4 ? 2 : 3, cw = trCell(NO, cols, 110, 130, lc), fin = trOnce(o);
  trQ(o, `${trLs() ? "Soldaki" : "Üstteki"} biçimin <b>aynısını</b> bul (büyüklüğü ya da yönü değişmiş olabilir)`, `<div class="wm-card" style="width:max-content;margin:8px auto 12px;padding:6px">${draw(base, Math.round(Math.min(cw * .95, 110)), true)}</div>`, trGrid(order.map(i => draw(opts[i], cw - 12)), trCols(cols, lc), cw, "data-tr-f"));
  trSay("Üstteki biçimin aynısını bul."); trKey("data-tr-f", [order.indexOf(0)]); o.el.querySelectorAll("[data-tr-f]").forEach(b => b.onclick = () => fin(order[Number(b.dataset.trF)] === 0, b)); }

/* ---------- 10. Algısal akıl yürütme — Renkli Matrisler: satır ve sütun kurallarına göre boş kutuya gelecek parça seçilir (2 × 2'den 3 × 3'e; şekil, renk, sayı, kaydırmalı sıra) ---------- */
function trMatrix(o){ const T = o.TT, N = T < 2 ? 2 : 3, NO = [3, 4, 4, 4, 5, 6][T], SH = shuffleArray(["daire","kare","üçgen","yıldız","kalp","altıgen"]).slice(0, 3), CO = shuffleArray(Object.keys(TR_COLS)).slice(0, 3);
  const cellOf = (r, c) => T <= 2 ? { s: SH[r], c: CO[c], n: 1 } : T === 3 ? { s: SH[r], c: CO[0], n: c + 1 } : T === 4 ? { s: SH[(r + c) % 3], c: CO[c], n: 1 } : { s: SH[(r + c) % 3], c: CO[(r + 2 * c) % 3], n: c + 1 };
  const ans = cellOf(N - 1, N - 1), sig = (x) => x.s + x.c + x.n, cands = [], seen = new Set([sig(ans)]);
  const pool = [cellOf(N - 1, N - 2), cellOf(N - 2, N - 1), { s: ans.s, c: CO.find(x => x !== ans.c), n: ans.n }, { s: SH.find(x => x !== ans.s), c: ans.c, n: ans.n }, { s: ans.s, c: ans.c, n: ans.n === 1 ? 2 : ans.n - 1 }, { s: SH.find(x => x !== ans.s), c: CO.find(x => x !== ans.c), n: ans.n }];
  shuffleArray(pool).forEach(x => { if(cands.length < NO - 1 && !seen.has(sig(x))){ seen.add(sig(x)); cands.push(x); } });
  const piece = (x, w) => `<svg viewBox="0 0 60 60" width="${w}" height="${w}" style="display:block;margin:auto">${Array.from({length: x.n}, (_, k) => trShape(x.s, x.n === 1 ? 30 : 12 + 36 * k / (x.n - 1), 30, x.n === 1 ? 16 : 9, TR_COLS[x.c])).join("")}</svg>`;
  const gw = Math.min(window.innerWidth - 60, (N === 2 ? 220 : 270) * trTs(), trLs() ? trAvH() - 20 : (trAvH() - 100) * .62), cs = Math.floor(gw / N) - 6;
  const grid = `<div style="display:grid;grid-template-columns:repeat(${N}, ${cs}px);gap:4px;justify-content:center;margin:8px auto 12px;padding:6px;background:#F4F7FA;border:2px solid #1F3A5C;border-radius:10px;width:max-content">${[...Array(N * N).keys()].map(i => { const r = Math.floor(i / N), c = i % N, last = r === N - 1 && c === N - 1; return `<div style="width:${cs}px;height:${cs}px;background:#fff;border-radius:6px;${last ? "border:2px dashed #F2780C;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;color:#F2780C" : ""}">${last ? "?" : piece(cellOf(r, c), cs)}</div>`; }).join("")}</div>`;
  const opts = shuffleArray([ans].concat(cands)), cols = opts.length <= 3 ? opts.length : opts.length === 4 ? 4 : 3, cw = trCell(opts.length, cols, 84, gw + 30, 3), fin = trOnce(o);
  trQ(o, "Boş kutuya <b>hangisi</b> gelir?", grid, trGrid(opts.map(x => piece(x, cw - 12)), trCols(cols, 3), cw, "data-tr-m")); trSay("Boş kutuya hangisi gelir?"); trKey("data-tr-m", [opts.indexOf(ans)]);
  o.el.querySelectorAll("[data-tr-m]").forEach(b => b.onclick = () => fin(opts[Number(b.dataset.trM)] === ans, b)); }

/* ---------- 11. Ardıl işlemleme — Kelime Dizisi: sözcükler yalnız okunur (resim yok); sonra resimlere duyulan sırayla dokunulur ---------- */
function trSeries(o){ const T = o.TT, K = [2, 3, 3, 4, 5, 6][T], D = T < 3 ? 2 : 3, B = trNamedByCat(), all = shuffleArray(Object.values(B).flat()), words = all.slice(0, K), opts = shuffleArray(words.concat(all.slice(K, K + D))), gap = (T < 3 ? 1100 : 950) * (window.__wmSpeed || 1); let k = 0;
  const step = () => { if(!o.alive()) return; if(k === 0) trQ(o, "Sözcükleri <b>sırasıyla</b> dinle…", placeListenHTML(0, K));
    if(k < K){ placeListenSet(o.el, k + 1); trSay(words[k].n); k++; setTimeout(step, gap); return; }
    const cols = opts.length > 6 ? 3 : opts.length === 4 ? 2 : 3, lc = Math.ceil(opts.length / 2), cw = trCell(opts.length, cols, 100, 0, lc); let pos = 0; const fin = trOnce(o);
    trQ(o, "Resimlere <b>duyduğun sırayla</b> dokun", "", trGrid(opts.map(x => qzPic(x.src)), trCols(cols, lc), cw, "data-tr-w")); trSay("Duyduğun sırayla dokun."); trKey("data-tr-w", words.map(w => opts.indexOf(w)));
    o.el.querySelectorAll("[data-tr-w]").forEach(b => b.onclick = () => { if(pos < 0 || b.dataset.used) return; b.dataset.used = 1; const x = opts[Number(b.dataset.trW)]; if(x !== words[pos]){ pos = -1; return fin(false, b); } b.classList.add("ok"); pos++; if(pos >= K){ pos = -1; fin(true); } }); };
  step(); }

/* --- kayıt: mevcut 10 alan kendi oyununa geçer, Ardıl işlemleme tura girer (Algısal akıl yürütme'den sonra) --- */
const TR_RUN = { hiz: trCode, goz: trPaths, dikkat: trCards, calisan: trBack, sozelb: trLearn, resim: trDesign, sozelo: trSem, dil: trTrog, gorsel: trForm, mantik: trMatrix };
PLACE_DOMS.forEach(d => { if(TR_RUN[d.k]){ d.kind = "fn"; d.run = TR_RUN[d.k]; } });
if(!PLACE_DOMS.some(d => d.k === "ardil") && CATEGORIES.some(c => c.id === "ardil-islemleme")){ const mi = PLACE_DOMS.findIndex(d => d.k === "mantik"); PLACE_DOMS.splice(mi + 1, 0, { k:"ardil", nm:"Ardıl işlemleme", cats:["ardil-islemleme"], kind:"fn", run: trSeries }); }
Object.assign(PLACE_TASK, { hiz:"sembol kodlama", goz:"dolanık yollar", dikkat:"boyut–renk kartları", calisan:"geriye rakam dizisi", sozelb:"kelime öğrenme", resim:"desen tanıma", sozelo:"anlam ilişkisi", dil:"dilbilgisi anlama", gorsel:"şekil sabitliği", mantik:"renkli matrisler", ardil:"kelime dizisi" });

/* ===================== TURUN İKİ OTURUMA BÖLÜNMESİ ===================== */
/* KURAL (Değerlendirme turu iki oturum, 2026-12-01; plan önerisi, kullanıcı "Tamam"): 18 alan iki bölümdür (ilk 9 alan, sonraki 9 alan). İlk bölüm bitince "Birinci bölüm bitti" ekranı çıkar: Devam et ya da Sonra devam ederim.
   "Sonra"da yarım sonuç kişiye kaydedilir (14 gün geçerli); tur yeniden başlatılınca kaldığı yerden (ikinci bölümden) sürer. Tur bitince yarım kayıt silinir; sonuçlar ancak iki bölüm bitince kaydedilir */
const PLACE_PART_KEY = "za_place_part_v1", PLACE_HALF = () => Math.ceil(PLACE_DOMS.length / 2);
function placePartAll(){ try{ return JSON.parse(localStorage.getItem(PLACE_PART_KEY) || "{}"); }catch(e){ return {}; } }
function placePartGet(name){ const p = placePartAll()[(name || "").trim()]; return p && Date.now() - p.t < 14 * 864e5 ? p : null; }
function placePartSet(name, rec){ const a = placePartAll(), n = (name || "").trim(); if(rec) a[n] = rec; else delete a[n]; try{ localStorage.setItem(PLACE_PART_KEY, JSON.stringify(a)); }catch(e){} }
const _placeNext0 = placeNext, _placeStart0 = placeStart, _placeFinish0 = placeFinish;
placeNext = function(){ const R = placeRun; if(R && !R.half && R.order && R.order.length && Object.keys(R.res).length >= PLACE_HALF()){ R.half = true; return placeHalfBreak(R); } return _placeNext0(); };
function placeHalfBreak(R){ const el = document.getElementById("placeScreen"); placePartSet(R.name, { t: Date.now(), res: R.res, items: R.items, base: R.base, qn: R.qn || {} });
  el.innerHTML = `<div class="adv-wrap pl-card" style="text-align:center"><div class="pl-hero pl-hero-s"><div class="pl-hz">${zihniSVG("cheer")}</div></div><div class="mola-h">Birinci bölüm bitti!</div><div class="mola-s">Çok iyi gidiyorsun. İstersen şimdi devam et, istersen biraz dinlenip sonra kaldığın yerden sürdür.</div>
  <div class="mola-list" style="max-width:300px;margin:0 auto"><button type="button" id="placeGoOn" class="pl-go">İkinci bölüme geç</button><button type="button" id="placeLater" class="pl-alt" style="margin-top:12px;width:100%">Sonra devam ederim</button></div></div>`;
  trSay("Birinci bölüm bitti! Çok iyi gidiyorsun.");
  document.getElementById("placeGoOn").onclick = () => _placeNext0();
  document.getElementById("placeLater").onclick = () => { placeRun = null; el.style.display = "none"; const x = document.getElementById("placeX"); if(x) x.style.display = "none"; try{ speechSynthesis.cancel(); }catch(e){} placeAfterClose(); }; }
placeStart = function(name){ _placeStart0(name); const p = placePartGet(name), R = placeRun; if(!p || !R) return;
  R.res = Object.assign({}, p.res); R.items = p.items || 0; R.base = p.base; R.qn = Object.assign({}, p.qn || {}); R.half = true; R.order = placeOrder().filter(i => R.res[PLACE_DOMS[i].k] == null); if(!R.order.length) return;
  R.di = R.order[0]; R.step = placeNextStart(R); R.dir = 0; R.visits = 0; R.n = 0; R.hits = 0; R.wr = 0; R.h3 = 0; R.best = null;
  const h = document.querySelector("#placeScreen .mola-h"), s = document.querySelector("#placeScreen .mola-s"); if(h) h.textContent = "Kaldığın yerden devam!"; if(s) s.textContent = "Değerlendirme turunun ikinci bölümü seni bekliyor.";
  const g = document.getElementById("placeGo"); if(g) g.lastChild.textContent = "Devam et"; };
placeFinish = function(){ const R = placeRun; if(R) placePartSet(R.name, null); return _placeFinish0(); };
