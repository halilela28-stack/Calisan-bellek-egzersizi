/* Zihin Atölyesi — zihin-10-butun.js (11/11): Bütüncül Düşünme › Eşzamanlı İşlemleme alanı. En son yüklenir; zihin-9-zaman.js'teki yardımcıları (szLblPic, szCap, SZ_ICONS …) kullanır. */
/* KURAL (Eşzamanlı İşlemleme alanı, 2026-11-30; kullanıcı kararı — yeni alanlar planı, 2. alan): yeni üst başlık "Bütüncül Düşünme" altında tek alan; üç bölüm: Uzamsal İlişkiler · Parça–Bütün · İlişki Kurma.
   Hiçbir sayfası başka alanla ortak değildir. Hedef 24 sayfa. Alan yeterli sayfaya (en az 15, her bölümde en az 3) ulaşana kadar gizlidir (BT_HIDDEN): Bilişsel Etkinlik'te, Tüm Oyunlar'da ve adalarda görünmez.
   Resimler zihin-gorsel-8.js (BT_IMAGES). */
const BT_CAT = "eszamanli", BT_HIDDEN = false;   /* 2026-11-30 i sürümü: 15 sayfa (her bölümde en az 3) — alan açıldı; 2026-12-01 b: 17 sayfa (Parçalardan Ne Olur?, Kroki Eşle); 2026-12-01 e: 22 sayfa */
const btSrc = (k) => { try{ return (typeof BT_IMAGES !== "undefined" && BT_IMAGES && BT_IMAGES[k]) || (typeof ODA_IMG !== "undefined" && ODA_IMG && ODA_IMG[k]) || (typeof KK_IMG !== "undefined" && KK_IMG && KK_IMG[k]) || ""; }catch(e){ return ""; } };   /* 2026-12-13 e: Kroki Eşle'nin yeni odaları 14. pakette (ODA_IMG) */
const btPic = (k) => skImg(btSrc(k));

/* ===================== UZAMSAL İLİŞKİLER ===================== */
/* --- Üstten Görünüş (Hangi Yönden? mantığından uyarlama): nesnenin yandan resmi; üstten bakınca nasıl görünür? Orta'dan itibaren tersine de sorulur; Zor'da çeldiriciler aynı renkte nesnelerden seçilir --- */
const BT_OBJ = [ { k:"araba", n:"araba", c:"kırmızı" }, { k:"huni", n:"huni", c:"kırmızı" }, { k:"saksi", n:"saksı", c:"kırmızı" }, { k:"kupa", n:"kupa", c:"beyaz" },
  { k:"masa", n:"masa", c:"kahverengi" }, { k:"sapka", n:"şapka", c:"siyah" }, { k:"semsiye", n:"şemsiye", c:"mavi" } ];
const BT_TOP = { pre:{ k:[2, 3, 3], rev:[false, true, true] }, post:{ k:[3, 4, 4], rev:[false, true, true] } };
function btTopTrials(){ const t = yzT(), c = BT_TOP[isPre() ? "pre" : "post"], K = c.k[t], N = YZ_N(), out = [], sig = new Set(), oc = mkCycle(BT_OBJ.map((_, i) => i)), dc = mkCycle(c.rev[t] ? ["u","y"] : ["u"]);
  for(let g = 0; g < 300 && out.length < N; g++){ const o = BT_OBJ[oc()], d = dc(), key = d + o.k; if(sig.has(key) && g < 200) continue; sig.add(key);
    let pool = BT_OBJ.filter(x => x !== o); if(t === 2){ const same = shuffleArray(pool.filter(x => x.c === o.c)); pool = same.concat(shuffleArray(pool.filter(x => x.c !== o.c))); } else pool = shuffleArray(pool);
    const dis = pool.slice(0, K - 1), from = d === "u" ? "yan_" : "ust_", to = d === "u" ? "ust_" : "yan_";
    const q = d === "u" ? "Bunu <b>üstten</b> görsek nasıl görünür?" : "Bunu <b>yandan</b> görsek nasıl görünür?";
    /* KURAL (Üstten Görünüş oyun içinde konuşmaz, 2026-12-30 c; kullanıcı: "oyun başladıktan sonra oyun içi sesletimlere gerek yok. Kaldıralım"): soru ("Bunu üstten / yandan görsek nasıl görünür?") tahtanın üstünde yazılıdır, oyun sürerken okunmaz ve "Bir daha dinle" düğmesi yoktur — büyük resim yandan görünüşse seçenekler üstten görünüştür (ve tersi), ne sorulduğu resimden bellidir. Yönerge Başlat'tan önce okunur. Bütün alanlarda (Bilişsel Etkinlik, Zihin Adaları, Tüm Oyunlar, Testler) aynı soru üreticisi kullanılır */
    out.push(qzMake(btPic(from + o.k), [o].concat(dis).map(x => btPic(to + x.k)), 0, { stimBig:true, prompt: q, btAns: o.k })); }
  return out; }

/* --- Ayna Görüntüsü: renkli karelerden desen ve yanında dikey ayna çizgisi; aynadaki görüntüyü seç. Çeldiriciler: desenin aynısı, baş aşağı hâli, ters dönmüşü (180°) --- */
/* KURAL (renk körlüğünde ayırt edilen renkler, 2026-12-14 e; renk körlüğü denetimi): rengiyle ayırt edilmesi gereken görevlerde (kapı, küme, ok, iz, parça renkleri) kırmızı, yeşil ve mor uygulamanın ana paletindeki (ACC) tonlardır — önceki açık kırmızı (#E5484D) ile yeşil (#2E9E4F) yeşil-kırmızı renk körlüğünde (döteranopi, erkek çocukların yaklaşık %5'i) neredeyse aynı görünüyordu (benzetimde ΔE 4,5); mavi ile mor da karışıyordu. Doğru / yanlış geri bildirim renkleri değişmedi (✓ / ✗ işaretiyle birlikte). Ölçüm: renk_paleti.py */ const BT_COLS = ["#AD0003","#2F6FDE","#F5B700","#0C6E4E"];
/* KURAL (Ayna Görüntüsü okul öncesi 6 – 9 – 9 kare, 2026-12-30 c; kullanıcı: "okul öncesi için biraz ağır. Basitleştirelim. Başlangıç düzeyi dikey altı kare olsun, bir veya iki ayna görüntüsü çıksın. Orta düzey ve zor düzeyde dokuz kare olsun; orta düzeyde 2-3, zor düzeyde 3-4 ayna görüntüsü olsun"): okul öncesinde Başlangıç dikey altı kareli tahtadır (2 sütun × 3 satır) ve 1 ya da 2 kare boyalıdır; Orta 3 × 3 tahtada 2 ya da 3, Zor 3 × 3 tahtada 3 ya da 4 kare boyalıdır (önceden üç düzey de 3 × 3, 3 – 4 – 5 boyalı kare). Boyalı kare sayısı bir oyunun soruları arasında dengeli değişir (1, 2, 1, 2 …). Seçenek sayısı değişmedi (2 – 3 – 3; dördüncü seçenek kısa telefonda kareleri 14 px'e düşürüyordu). Okul sonrası değişmedi. n: sütun, r: satır, f: boyalı kare sayıları */
const BT_MIR = { pre:{ n:[2, 3, 3], r:[3, 3, 3], f:[[1, 2], [2, 3], [3, 4]], k:[2, 3, 3] }, post:{ n:[3, 4, 4], r:[3, 4, 4], f:[[4], [6], [8]], k:[3, 4, 4] } };
function btGridSvg(n, cells, sz, rows){ const R = rows || n, s = 100 / Math.max(n, R), w = n * s, h = R * s; let r = `<rect x="0" y="0" width="${w}" height="${h}" fill="#fff" stroke="#1F3A5C" stroke-width="2.5"/>`;   /* rows verilirse dikdörtgen tahta (2 × 3); kare boyu en uzun kenara göre */
  cells.forEach((col, i) => { if(col < 0) return; r += `<rect x="${(i % n) * s + 1.5}" y="${Math.floor(i / n) * s + 1.5}" width="${s - 3}" height="${s - 3}" rx="3" fill="${BT_COLS[col]}"/>`; });
  for(let i = 1; i < n; i++) r += `<path d="M${i * s} 0V${h}" stroke="#C9D3DD" stroke-width="1"/>`; for(let i = 1; i < R; i++) r += `<path d="M0 ${i * s}H${w}" stroke="#C9D3DD" stroke-width="1"/>`;
  return `<svg viewBox="-2 -2 ${w + 4} ${h + 4}" data-gn="${n}" data-gr="${R}" style="width:${sz || "100%"};height:${sz || "100%"};display:block;margin:auto">${r}</svg>`; }
const btFlipH = (n, c) => c.map((_, i) => c[Math.floor(i / n) * n + (n - 1 - i % n)]), btFlipV = (n, c) => c.map((_, i) => c[(c.length / n - 1 - Math.floor(i / n)) * n + i % n]);   /* n: sütun sayısı; satır sayısı dizinin boyundan (dikdörtgen tahtada da doğru) */
function btMirTrials(){ const t = yzT(), c = BT_MIR[isPre() ? "pre" : "post"], n = c.n[t], R = c.r[t], fc = mkCycle(c.f[t]), K = c.k[t], N = YZ_N(), out = [], sig = new Set(), gw = Math.round(110 * n / Math.max(n, R));
  let F = fc();   /* boyalı kare sayısı sıradan gelir; soru kurulunca sıradaki sayıya geçilir (1, 2, 1, 2 …) */
  for(let g = 0; g < 600 && out.length < N; g++){ const cells = Array(n * R).fill(-1), nc = Math.min(F, isPre() && t === 0 ? 1 : t === 2 ? 3 : 2), cols = shuffleArray([0, 1, 2, 3]).slice(0, nc);
    shuffleArray(cells.map((_, i) => i)).slice(0, F).forEach((i, j) => cells[i] = cols[j % nc]);
    const m = btFlipH(n, cells), v = btFlipV(n, cells), r = btFlipV(n, m), keyOf = (a) => a.join(); if(keyOf(m) === keyOf(cells)) continue;   /* aynada değişmeyen (sağ–sol simetrik) desen sorulmaz; aynadaki görüntüyle aynı çıkan çeldirici de elenir (tek doğru cevap) */
    const key = keyOf(cells); if(sig.has(key)) continue;
    const dis = shuffleArray(Array.from(new Map([cells, v, r].filter(a => keyOf(a) !== keyOf(m)).map(a => [keyOf(a), a])).values())).slice(0, K - 1); if(dis.length < K - 1) continue; sig.add(key);   /* çeldiriciler: desenin aynısı, baş aşağı hâli, ters dönmüşü — az seçenekli düzeyde hangisinin geleceği değişir */
    const stim = `<div style="display:flex;align-items:center;justify-content:center;gap:10px"><div style="width:${gw}px;height:110px">${btGridSvg(n, cells, "", R)}</div><div style="width:6px;height:120px;border-radius:3px;background:linear-gradient(180deg,#9FD8E6,#5FA8C8);box-shadow:0 0 0 2px #fff,0 0 0 4px #9FD8E6"></div><div style="width:${gw}px;height:110px;border:3px dashed #9FD8E6;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900;color:#5FA8C8">?</div></div>`;
    out.push(qzMake(stim, [m].concat(dis).map(a => btGridSvg(n, a, "88%", R)), 0, { raw:true, prompt:"Desen aynaya bakıyor. <b>Aynadaki görüntü</b> hangisi?", say:"Desen aynaya bakıyor. Aynadaki görüntü hangisi?", replay: isPre(), btAns: keyOf(m), btF: F })); F = fc(); }
  return out; }

/* ===================== İLİŞKİ KURMA ===================== */
/* --- En Uzun Kim?: beş çocuk (Ali, Ayşe, Can, Elif, Mert) her soruda rastgele boylarla aynı zemine dizilir — boy, giysiden ya da addan tahmin edilemez.
   Okul öncesi: en uzun / en kısa, Zor'da "X'ten uzun ama Y'den kısa". Okul sonrası Zor: boylar gizli, sözel ilişkilerden çıkarım ("Ali Can'dan uzun, Can Elif'ten uzun …") --- */
/* KURAL (En Uzun Kim: çizilen boy sorulan boydur, 2026-12-30 c; kullanıcı: "En uzun kim oyununda mantık hatası var, farklı seçenekler gösteriyor soruya göre" — "En kısa kim?"de Ayşe en kısa görünürken Ali doğru sayıldı): çocuk resimlerinin en / boy oranı farklıdır (Ayşe 0,43; ötekiler 0,34 – 0,37). Sütunlar eşit ve dardı; boyu sütuna sığmayan resim en–boy oranı korunarak KÜÇÜLÜYORDU — geniş resimli Ayşe hep olduğundan kısa, uzun boylu çocukların hepsi aynı boyda görünüyordu (beş çocukta 73'ün üstündeki bütün boylar eşitti). Artık her sütun kendi çocuğunun çizilecek boyuna göre genişler (a: resmin en / boy oranı), tahta boyu bütün sütunlar yan yana sığacak biçimde seçilir ve resim hiçbir zaman küçültülmez: ekrandaki boy sırası her zaman sorunun boy sırasıdır. Yeni çocuk resmi eklenince a değeri resimden yazılır (istek-30c ölçer) */
const BT_KID = [ { k:"boy_ali", n:"Ali", abl:"Ali'den", a:0.339 }, { k:"boy_ayse", n:"Ayşe", abl:"Ayşe'den", a:0.434 }, { k:"boy_can", n:"Can", abl:"Can'dan", a:0.344 }, { k:"boy_elif", n:"Elif", abl:"Elif'ten", a:0.370 }, { k:"boy_mert", n:"Mert", abl:"Mert'ten", a:0.339 } ];
const BT_TALL = { pre:{ n:[3, 4, 4], gap:[16, 9, 9], mode:["ext","ext","mid"] }, post:{ n:[4, 5, 4], gap:[10, 6, 8], mode:["ext","mid","verbal"] } };
function btTallTrials(){ const t = yzT(), c = BT_TALL[isPre() ? "pre" : "post"], n = c.n[t], N = YZ_N(), out = [], sig = new Set(); if(!BT_KID.every(k => btSrc(k.k))) return out;
  for(let g = 0; g < 300 && out.length < N; g++){ const kids = shuffleArray(BT_KID.slice()).slice(0, n), base = 62 + Math.floor(Math.random() * 6);
    const hs = shuffleArray(Array.from({length: n}, (_, i) => base + i * c.gap[t])).map(h => Math.min(100, h)), ord = kids.map((_, i) => i).sort((a, b) => hs[a] - hs[b]);   /* ord: kısadan uzuna */
    let q, ans; const mode = c.mode[t];
    if(mode === "ext" || (mode === "mid" && Math.random() < 0.3)){ const tall = Math.random() < 0.5; q = `<b>En ${tall ? "uzun" : "kısa"}</b> kim?`; ans = tall ? ord[n - 1] : ord[0]; }
    else if(mode === "mid"){ const j = 1 + Math.floor(Math.random() * (n - 2)), lo = kids[ord[j - 1]], hi = kids[ord[j + 1]]; q = `<b>${lo.abl} uzun</b> ama <b>${hi.abl} kısa</b> olan kim?`; ans = ord[j]; }
    else { const sent = shuffleArray(ord.slice(1).map((k, i) => Math.random() < 0.5 ? `${kids[k].n}, ${kids[ord[i]].abl} uzun.` : `${kids[ord[i]].n}, ${kids[k].abl} kısa.`)), tall = Math.random() < 0.5;
      q = `${sent.join(" ")} <b>En ${tall ? "uzun" : "kısa"}</b> kim?`; ans = tall ? ord[n - 1] : ord[0]; }
    const key = kids.map(k => k.n).join() + hs.join() + q; if(sig.has(key)) continue; sig.add(key);
    out.push({ kids, hs: mode === "verbal" ? kids.map(() => 100) : hs, ans, verbal: mode === "verbal", prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: true }); }
  return out; }
function btTallRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), n = tr.kids.length, Hh = yzFit(isLs, H);
  const qh = tr.verbal ? 96 : 52, bosW = W - 8 - (n - 1) * 8, oran = (i) => tr.verbal ? 0.62 : tr.hs[i] / 100, genis = (mh) => tr.kids.map((k, i) => Math.max(48, Math.ceil(mh * oran(i) * (k.a || 0.44)) + 14));   /* sütun = çizilecek resmin eni + kenar payı (En Uzun Kim: çizilen boy sorulan boydur kuralı) */
  let maxH = Math.floor(Math.max(150, Math.min(Hh - qh - 30, 110 * tabletScale() * 3.3))); while(maxH > 110 && genis(maxH).reduce((x, y) => x + y, 0) > bosW) maxH -= 2;
  const cw = genis(maxH);
  const cols = tr.kids.map((k, i) => { const mk = st.phase === "fb" ? (i === tr.ans ? " ok" : i === st.pick ? " bad" : "") : "", h = Math.round(maxH * tr.hs[i] / 100);
    return `<div class="wm-pic${mk}" data-mt="${i}" style="width:${cw[i]}px;height:${maxH + 26}px;padding:2px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;background:linear-gradient(180deg,#fff 0,#fff ${maxH - 6}px,#E9DCC8 ${maxH - 6}px)">${tr.verbal ? `<img src="${btSrc(k.k)}" alt="" style="height:${Math.round(maxH * 0.62)}px;width:auto;object-fit:contain;object-position:top;margin-bottom:auto;margin-top:6px">` : `<img src="${btSrc(k.k)}" alt="" data-boy="${tr.hs[i]}" style="height:${h}px;width:auto;flex:0 0 auto;display:block">`}<b style="font-size:14px;line-height:20px">${k.n}</b></div>`; }).join("");
  const q = `<div style="display:flex;align-items:center;gap:8px;justify-content:center;margin:0 auto 8px;max-width:560px"><div style="font-size:${tr.verbal ? 16 : 17}px;font-weight:700;line-height:1.3;text-align:center">${tr.prompt}</div><button type="button" class="wm-btn diff" data-mtbtn="qz-replay" style="flex:0 0 auto;width:44px;height:44px;padding:0;margin:0">🔊</button></div>`;
  const info = st.phase === "fb" ? (st.pick === tr.ans ? "<b>Buldun!</b>" : "Doğrusu yeşil olan") : "Doğru çocuğa <b>dokun</b>";
  return { info, body: dots + q + `<div style="display:flex;gap:8px;justify-content:center;align-items:flex-end">${cols}</div>` }; }

/* --- Aile Ağacı (okul öncesinde yok): üç kuşaklık aile; ağaçta herkesin yalnız adı yazar. Soruyu oku ve kişiye ağaçta dokun.
   Kolay anne, baba, kardeş; Orta dede, nine, amca, teyze; Zor yeğen, torun, gelin, kardeşinin çocuğu. Dede ve nine babanın anne–babasıdır; teyze annenin kız kardeşidir --- */
const BT_FAM = { dede:{ k:"aile_dede", n:"Hasan", g:"Hasan'ın" }, nine:{ k:"aile_nine", n:"Ayten", g:"Ayten'in" }, amca:{ k:"aile_amca", n:"Burak", g:"Burak'ın" }, baba:{ k:"aile_baba", n:"Kerem", g:"Kerem'in" },
  anne:{ k:"aile_anne", n:"Selin", g:"Selin'in" }, teyze:{ k:"aile_teyze", n:"Deniz", g:"Deniz'in" }, kiz:{ k:"aile_kiz", n:"Zeynep", g:"Zeynep'in" }, ogul:{ k:"aile_ogul", n:"Emre", g:"Emre'nin" } };
const BT_FAM_POS = ["dede","nine","amca","baba","anne","teyze","kiz","ogul"];
const btG = (r) => BT_FAM[r].g;
const BT_FAMQ = [
  [ ["kiz","babası","baba"], ["kiz","annesi","anne"], ["ogul","babası","baba"], ["ogul","annesi","anne"], ["kiz","erkek kardeşi","ogul"], ["ogul","kız kardeşi","kiz"], ["baba","eşi","anne"], ["anne","eşi","baba"] ],
  [ ["kiz","dedesi","dede"], ["ogul","ninesi","nine"], ["kiz","amcası","amca"], ["ogul","teyzesi","teyze"], ["baba","babası","dede"], ["baba","annesi","nine"], ["baba","kardeşi","amca"], ["anne","kız kardeşi","teyze"], ["dede","eşi","nine"] ],
  [ ["amca","yeğeni olan kız","kiz"], ["teyze","yeğeni olan erkek çocuk","ogul"], ["dede","torunu olan kız","kiz"], ["nine","torunu olan erkek çocuk","ogul"], ["nine","gelini","anne"], ["dede","oğlunun eşi","anne"], ["amca","kardeşinin eşi","anne"], ["kiz","babasının babası","dede"], ["ogul","annesinin kız kardeşi","teyze"], ["amca","annesi","nine"] ] ];
function btFamTrials(){ const t = yzT(), N = YZ_N(); if(!BT_FAM_POS.every(r => btSrc(BT_FAM[r].k))) return [];
  return shuffleArray(BT_FAMQ[t].slice()).slice(0, N).map(([who, rel, ans]) => { const q = `<b>${btG(who)} ${rel}</b> kim?`; return { ans: BT_FAM_POS.indexOf(ans), prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: true }; }); }
function btFamRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), Hh = yzFit(isLs, H), lab = 16;
  const mapW = isLs ? W * 0.64 : W, qh = isLs ? 0 : 60, ph = Math.floor(Math.max(44, Math.min((mapW - 3 * 14 - 8) / 4, (Hh - qh - 3 * (lab + 6) - 2 * 22) / 3, 104 * tabletScale())));
  const cw = ph, gx = Math.max(10, Math.floor(Math.min(24, (mapW - 4 * cw) / 4))), rowH = ph + lab + 6, vg = 22, TW = 4 * cw + 3 * gx, TH = 3 * rowH + 2 * vg;
  const X = (c) => c * (cw + gx), Y = (r) => r * (rowH + vg);
  const POS = { dede:[X(1.5) - (cw + gx) / 2, Y(0)], nine:[X(1.5) + (cw + gx) / 2, Y(0)], amca:[X(0), Y(1)], baba:[X(1), Y(1)], anne:[X(2), Y(1)], teyze:[X(3), Y(1)], kiz:[X(1.5) - (cw + gx) / 2, Y(2)], ogul:[X(1.5) + (cw + gx) / 2, Y(2)] };
  const cx = (r) => POS[r][0] + cw / 2, top = (r) => POS[r][1], bot = (r) => POS[r][1] + rowH;
  const L = (d) => `<path d="${d}" fill="none" stroke="#7A8CA0" stroke-width="2.5" stroke-linecap="round"/>`, mid = (a, b) => (cx(a) + cx(b)) / 2;
  const yDN = top("dede") + ph / 2, yBA = top("baba") + ph / 2;
  const lines = L(`M${cx("dede") + cw / 2} ${yDN}H${cx("nine") - cw / 2}`) + L(`M${mid("dede","nine")} ${yDN}V${bot("dede") + vg / 2}H${cx("amca")}V${top("amca")}M${cx("baba")} ${bot("dede") + vg / 2}V${top("baba")}`)
    + L(`M${cx("baba") + cw / 2} ${yBA}H${cx("anne") - cw / 2}`) + L(`M${mid("baba","anne")} ${yBA}V${bot("baba") + vg / 2}H${cx("kiz")}V${top("kiz")}M${mid("baba","anne")} ${bot("baba") + vg / 2}H${cx("ogul")}V${top("ogul")}`)
    + L(`M${cx("anne")} ${top("anne")}V${top("anne") - vg / 2}H${cx("teyze")}V${top("teyze")}`);
  const nodes = BT_FAM_POS.map((r, i) => { const mk = st.phase === "fb" ? (i === tr.ans ? " ok" : i === st.pick ? " bad" : "") : "";
    return `<div class="wm-pic${mk}" data-mt="${i}" style="position:absolute;left:${POS[r][0]}px;top:${POS[r][1]}px;width:${cw}px;height:${rowH}px;padding:2px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center"><img src="${btSrc(BT_FAM[r].k)}" alt="" style="width:${ph - 6}px;height:${ph - 6}px;object-fit:cover;border-radius:8px"><b style="font-size:13px;line-height:${lab}px;white-space:nowrap">${BT_FAM[r].n}</b></div>`; }).join("");
  const tree = `<div style="position:relative;width:${TW}px;height:${TH}px;margin:0 auto;flex:0 0 auto"><svg width="${TW}" height="${TH}" style="position:absolute;left:0;top:0;overflow:visible">${lines}</svg>${nodes}</div>`;
  const q = `<div style="display:flex;align-items:center;gap:8px;justify-content:center;margin:0 auto 8px;max-width:520px"><div style="font-size:17px;font-weight:700;line-height:1.3;text-align:center">${tr.prompt}</div><button type="button" class="wm-btn diff" data-mtbtn="qz-replay" style="flex:0 0 auto;width:44px;height:44px;padding:0;margin:0">🔊</button></div>`;
  const info = st.phase === "fb" ? (st.pick === tr.ans ? "<b>Buldun!</b>" : "Doğrusu yeşil olan") : "Ağaçta doğru kişiye <b>dokun</b>";
  return { info, body: dots + (isLs ? `<div style="display:flex;align-items:center;gap:14px;justify-content:center"><div style="flex:0 1 ${Math.round(W * 0.3)}px">${q}</div>${tree}</div>` : q + tree) }; }

/* --- Kesişen Kümeler: iki halka iki özelliği gösterir (renk ve şekil). Okul öncesinde halkaların üstünde yazı yerine renk lekesi ve şekil çizgisi vardır.
   Kolay: iki halkanın ortasına gelen; Orta: yalnız bir halkaya gelen; Zor: verilen şekil nereye gider (sol, sağ, orta, dışarı) --- */
const BT_SH = { daire:"M50 14a36 36 0 1 0 .1 0Z", kare:"M16 16H84V84H16Z", ucgen:"M50 12L88 84H12Z", yildiz:"M50 8L61 38H93L67 57L77 89L50 70L23 89L33 57L7 38H39Z" };
const BT_SHN = { daire:"yuvarlak", kare:"kare", ucgen:"üçgen", yildiz:"yıldız" }, BT_CN = ["kırmızı","mavi","sarı","yeşil"];
const btShape = (s, c, sz, outline) => `<svg viewBox="0 0 100 100" style="width:${sz};height:${sz};display:block;margin:auto"><path d="${BT_SH[s]}" fill="${outline ? "none" : BT_COLS[c]}" stroke="${outline ? "#1F3A5C" : "rgba(0,0,0,.35)"}" stroke-width="${outline ? 7 : 3}" stroke-linejoin="round"/></svg>`;
/* KURAL (Kesişen Kümeler okul öncesinde yeniden kuruldu, 2026-12-30 d; kullanıcı: "Kesişen kümeler oyunu okul öncesi için zor. Mantığını, oynanış biçimini, zorluk seviyelerini gözden geçir, basitleştirerek yeniden oluştur"):
   okul öncesinde oyun tek halkadan başlar ve kural ÖRNEKLE gösterilir — halkanın içinde kurala uyan iki örnek şekil durur, üstünde renk lekesi ya da şekil çizgisi vardır; yazılı seçenek yoktur (önceden Zor'da dört yazılı seçenek vardı: "Yalnız sol halkaya" …, okuyamayan çocuk seçemiyordu).
   • Başlangıç: tek halka, kural RENK (içinde aynı renkte iki ayrı şekil). "Halkanın içine hangisi girer?" — iki seçenek: o renkte bir şekil ve başka renkte bir şekil.
   • Orta: tek halka, kural bir oyunda sırayla RENK ve ŞEKİL (şekil halkasında aynı şeklin iki ayrı rengi). Üç seçenek; çeldiricilerden biri ilgisiz özelliği doğru cevapla paylaşır (renk halkasında aynı şekil, şekil halkasında aynı renk).
   • Zor: iki halka (sol renk, sağ şekil; her halkada bir örnek, ortada soru işareti). "İki halkanın ortasına hangisi gelir?" — dört seçenek: ikisine de uyan, yalnız renge uyan, yalnız şekle uyan, hiçbirine uymayan.
   Önceden Başlangıç doğrudan iki halkanın ortasıydı, Orta'da "yalnız sol / yalnız sağ halka", Zor'da "nereye gider" (dört bölge, yazılı) soruluyordu. Okul sonrası değişmedi. Bilişsel Etkinlik, Zihin Adaları, Tüm Oyunlar ve Testler aynı üreticiyi kullanır */
function btSetsPre(t, N){ const out = [], sig = new Set(), SH = Object.keys(BT_SH), tc = mkCycle(t === 0 ? ["renk"] : t === 1 ? ["renk","sekil"] : ["orta"]), cc = mkCycle([0, 1, 2, 3]), sc = mkCycle(SH), K = [2, 3, 4][t];
  const leke = (c) => `<span style="display:inline-block;width:24px;height:24px;border-radius:50%;background:${BT_COLS[c]};border:2px solid #fff;box-shadow:0 0 0 2px ${BT_COLS[c]}"></span>`, cizgi = (sh) => `<span style="display:inline-block;width:28px;height:28px">${btShape(sh, 0, "28px", true)}</span>`;
  const ornek = (o, x, y) => `<div style="position:absolute;left:${x - 19}px;top:${y - 19}px;width:38px;height:38px">${btShape(o.s, o.c, "38px")}</div>`;
  let tur = tc();
  for(let g = 0; g < 600 && out.length < N; g++){ const col = cc(), sh = sc(), baska = (L, x) => shuffleArray(L.filter(y => y !== x));
    let stim, opts, q, key;
    if(tur === "orta"){ const oc = baska([0, 1, 2, 3], col), os = baska(SH, sh);
      stim = `<div data-kume="orta" data-kc="${col}" data-ks="${sh}" style="position:relative;width:250px;height:150px;margin:0 auto"><svg viewBox="0 0 250 150" width="250" height="150" style="position:absolute;left:0;top:0"><circle cx="92" cy="85" r="60" fill="${BT_COLS[col]}22" stroke="${BT_COLS[col]}" stroke-width="4"/><circle cx="158" cy="85" r="60" fill="#1F3A5C14" stroke="#1F3A5C" stroke-width="4"/></svg><div style="position:absolute;left:44px;top:0">${leke(col)}</div><div style="position:absolute;right:44px;top:0">${cizgi(sh)}</div>${ornek({ s: os[0], c: col }, 56, 88)}${ornek({ s: sh, c: oc[0] }, 194, 88)}<div style="position:absolute;left:107px;top:68px;width:36px;height:36px;border:3px dashed #F5A524;border-radius:8px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;color:#B35C00;background:#fff">?</div></div>`;
      opts = [{ s: sh, c: col }, { s: os[1], c: col }, { s: sh, c: oc[1] }, { s: os[2] || os[0], c: oc[2] || oc[0] }]; q = "<b>İki halkanın ortasına</b> hangisi gelir?"; key = "o" + col + sh; }
    else if(tur === "renk"){ const ss = shuffleArray(SH.slice()), oc = baska([0, 1, 2, 3], col);   /* halkada: o renkte iki ayrı şekil */
      stim = `<div data-kume="renk" data-kc="${col}" style="position:relative;width:250px;height:150px;margin:0 auto"><svg viewBox="0 0 250 150" width="250" height="150" style="position:absolute;left:0;top:0"><circle cx="125" cy="85" r="60" fill="${BT_COLS[col]}22" stroke="${BT_COLS[col]}" stroke-width="4"/></svg><div style="position:absolute;left:113px;top:0">${leke(col)}</div>${ornek({ s: ss[0], c: col }, 100, 88)}${ornek({ s: ss[1], c: col }, 150, 88)}</div>`;
      opts = [{ s: ss[2], c: col }, { s: ss[2], c: oc[0] }, { s: ss[3], c: oc[1] }].slice(0, K); if(K === 2 && Math.random() < 0.5) opts[1] = { s: ss[3], c: oc[0] };   /* Başlangıç: çeldirici bazen aynı şekil, bazen başka şekil — hep başka renk */
      q = "Halkanın içine <b>hangisi</b> girer?"; key = "r" + col + ss[2]; }
    else { const cs = shuffleArray([0, 1, 2, 3]), os = baska(SH, sh);   /* halkada: o şeklin iki ayrı rengi */
      stim = `<div data-kume="sekil" data-ks="${sh}" style="position:relative;width:250px;height:150px;margin:0 auto"><svg viewBox="0 0 250 150" width="250" height="150" style="position:absolute;left:0;top:0"><circle cx="125" cy="85" r="60" fill="#1F3A5C14" stroke="#1F3A5C" stroke-width="4"/></svg><div style="position:absolute;left:111px;top:0">${cizgi(sh)}</div>${ornek({ s: sh, c: cs[0] }, 100, 88)}${ornek({ s: sh, c: cs[1] }, 150, 88)}</div>`;
      opts = [{ s: sh, c: cs[2] }, { s: os[0], c: cs[2] }, { s: os[1], c: cs[3] }].slice(0, K); q = "Halkanın içine <b>hangisi</b> girer?"; key = "s" + sh + cs[2]; }
    if(sig.has(key)) continue; sig.add(key);
    out.push(qzMake(stim, opts.map(x => btShape(x.s, x.c, "78%")), 0, { raw:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: true, btAns: opts[0].s + opts[0].c, btKume: tur })); tur = tc(); }
  return out; }
function btSetsTrials(){ const t = yzT(), pre = isPre(), N = YZ_N(), K = pre ? [2, 3, 4][t] : [3, 4, 4][t], out = [], sig = new Set(), SH = Object.keys(BT_SH); if(pre) return btSetsPre(t, N);
  const kinds = t === 0 ? ["orta"] : t === 1 ? ["orta","sol","sag"] : ["nere"];
  const kc = mkCycle(kinds), rc = mkCycle([0, 1, 2, 3]);   /* KURAL (her seçenek eşit sıklıkta doğru, 2026-12-14 d; tahminle geçme denetimi): "Bu şekil nereye gider?" sorusunda şekil önce bölgeye göre seçilir — rastgele şekilde "Hiçbir halkaya" %57 doğru oluyordu, çocuk hep onu seçerek geçebiliyordu */
  for(let g = 0; g < 300 && out.length < N; g++){ const col = Math.floor(Math.random() * 4), sh = randomItem(SH), kind = kc(), A = (s, c) => ({ s, c }), all = []; SH.forEach(s => [0, 1, 2, 3].forEach(c => all.push(A(s, c))));
    const region = (o) => (o.c === col ? 1 : 0) + (o.s === sh ? 2 : 0);   /* 1 sol (renk), 2 sağ (şekil), 3 orta, 0 dışarı */
    const lbl = (side) => pre ? (side === "l" ? `<span style="display:inline-block;width:24px;height:24px;border-radius:50%;background:${BT_COLS[col]};border:2px solid #fff;box-shadow:0 0 0 2px ${BT_COLS[col]}"></span>` : `<span style="display:inline-block;width:28px;height:28px">${btShape(sh, 0, "28px", true)}</span>`)
      : `<b style="font-size:15px">${side === "l" ? BT_CN[col] : BT_SHN[sh]}</b>`;
    const venn = `<div style="position:relative;width:250px;height:150px;margin:0 auto"><svg viewBox="0 0 250 150" width="250" height="150" style="position:absolute;left:0;top:0"><circle cx="92" cy="85" r="60" fill="${BT_COLS[col]}22" stroke="${BT_COLS[col]}" stroke-width="4"/><circle cx="158" cy="85" r="60" fill="#1F3A5C14" stroke="#1F3A5C" stroke-width="4"/></svg><div style="position:absolute;left:44px;top:0">${lbl("l")}</div><div style="position:absolute;right:44px;top:0">${lbl("r")}</div></div>`;
    let q, dis, opts, ans = 0;
    if(kind === "nere"){ const istek = rc(), o = randomItem(all.filter(x => region(x) === istek)), reg = region(o), NM = ["Hiçbir halkaya", "Yalnız sol halkaya", "Yalnız sağ halkaya", "İki halkanın ortasına"];
      q = `Bu şekil <b>nereye</b> gider?`; const key = kind + o.s + o.c + col + sh; if(sig.has(key)) continue; sig.add(key);
      opts = NM.map(x => `<b style="font-size:16px">${x}</b>`); ans = reg; textOpts = true;
      out.push(qzMake(`<div style="display:flex;align-items:center;justify-content:center;gap:14px">${venn}<div style="width:70px;height:70px;border:3px solid var(--line);border-radius:12px;background:#fff;padding:6px;box-sizing:border-box">${btShape(o.s, o.c, "100%")}</div></div>`, opts, ans, { raw:true, text:true, fixed:true, prompt: q, say:"Bu şekil nereye gider?", btAns: reg })); continue; }
    const want = kind === "orta" ? 3 : kind === "sol" ? 1 : 2, cand = all.filter(o => region(o) === want), o = randomItem(cand);
    dis = shuffleArray(all.filter(x => region(x) !== want)); const near = dis.filter(x => region(x) > 0); dis = shuffleArray(near).concat(dis.filter(x => region(x) === 0)).slice(0, K - 1);
    q = kind === "orta" ? "<b>İki halkanın ortasına</b> hangisi gelir?" : kind === "sol" ? "<b>Yalnız sol halkaya</b> hangisi gelir?" : "<b>Yalnız sağ halkaya</b> hangisi gelir?";
    const key = kind + o.s + o.c + col + sh; if(sig.has(key)) continue; sig.add(key);
    out.push(qzMake(venn, [o].concat(dis).map(x => btShape(x.s, x.c, "78%")), 0, { raw:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: pre, btAns: o.s + o.c })); }
  return out; }

/* --- Resim Grafiği: oyuncakların sayısı resimli grafikte (her resim bir tane). Okul öncesi: en çok / en az hangisi, kaç tane; okul sonrası: farkı ve toplamı da sorulur --- */
function btGraphTrials(){ const t = yzT(), pre = isPre(), N = YZ_N(), out = [], sig = new Set(), A = (typeof SZ_ACT !== "undefined" ? SZ_ACT : []).filter(a => szToy(a.k)); if(A.length < 4) return out;
  const R = pre ? [2, 3, 4][t] : [3, 4, 4][t], MAX = pre ? [5, 6, 7][t] : [6, 8, 9][t];   /* KURAL (okul öncesinde seçenek sayısı 2 – 3 – 4, 2026-12-26 c; kullanıcı kararı — "3 – 3 – 4 seçenekli oyunları da 2 – 3 – 4 yapalım") */
  const kinds = pre ? [["cok","az"], ["cok","az","kac"], ["kac","cok","az"]][t] : [["cok","kac"], ["kac","fark"], ["fark","top","kac"]][t], kc = mkCycle(kinds);
  for(let g = 0; g < 400 && out.length < N; g++){ const toys = shuffleArray(A.slice()).slice(0, R), nums = shuffleArray(Array.from({length: MAX}, (_, i) => i + 1)).slice(0, R);
    const kind = kc(), nm = (a) => szActName(a), name = toys.map(nm);
    const graph = `<div style="display:flex;flex-direction:column;gap:4px;max-width:470px;margin:0 auto">${toys.map((a, i) => `<div style="display:flex;align-items:center;gap:4px;border-bottom:1px solid var(--line);padding-bottom:3px"><div style="width:30px;height:30px;flex:0 0 auto">${skImg(szToy(a.k))}</div><b style="width:66px;font-size:12px;flex:0 0 auto">${szCap(name[i])}</b><div style="display:flex;gap:2px;flex-wrap:nowrap">${Array.from({length: nums[i]}, () => `<div style="width:26px;height:26px;flex:0 0 auto">${skImg(szToy(a.k))}</div>`).join("")}</div></div>`).join("")}</div>`;
    let q, opts, ans, text = false, key;
    if(kind === "cok" || kind === "az"){ const j = nums.indexOf(kind === "cok" ? Math.max(...nums) : Math.min(...nums)); q = `En <b>${kind === "cok" ? "çok" : "az"}</b> hangisi var?`; opts = toys.map(a => szLblPic(szToy(a.k), szCap(nm(a)))); ans = j; key = kind + nums.join(); }
    else { let v; if(kind === "kac"){ const j = Math.floor(Math.random() * R); v = nums[j]; q = `Kaç tane <b>${nm(toys[j])}</b> var?`; }
      else if(kind === "fark"){ const [a, b] = shuffleArray([0, 1, 2].slice(0, R)).slice(0, 2), hi = nums[a] >= nums[b] ? a : b, lo = hi === a ? b : a; if(nums[hi] === nums[lo]) continue; v = nums[hi] - nums[lo]; q = `<b>${szCap(nm(toys[hi]))}</b>, <b>${nm(toys[lo])}</b> oyuncağından kaç tane fazla?`; }
      else { const [a, b] = shuffleArray(Array.from({length: R}, (_, i) => i)).slice(0, 2); v = nums[a] + nums[b]; q = `<b>${szCap(nm(toys[a]))}</b> ve <b>${nm(toys[b])}</b> birlikte kaç tane?`; }
      const ds = shuffleArray([v - 1, v + 1, v + 2, v - 2].filter(x => x > 0 && x !== v)).slice(0, (pre ? [1, 2, 3][t] : 3)); opts = [v].concat(ds).map(x => `<b style="font-size:22px">${x}</b>`); ans = 0; text = true; key = kind + q + nums.join(); }
    if(sig.has(key)) continue; sig.add(key);
    out.push(qzMake(graph, opts, ans, Object.assign({ raw:true, fixed: kind === "cok" || kind === "az", cell: 90, prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: true, btAns: ans }, text ? { text:true } : {}))); }
  return out; }

/* --- Cümleye Uyan Resim (30 Kasım 2026): aynı kedi, kutu ve top; yerleri farklı. Cümleyi dinle, ona uyan resmi seç. Okul öncesi Kolay yalnız kedinin yeri; Orta'dan itibaren kedi ve top birlikte;
   seçenekler cümleye uymayan resimlerden (tek doğru cevap) --- */
const BT_KK = [ { k:"kk_ust_on", kedi:"üstünde", top:"önünde" }, { k:"kk_ic_yan", kedi:"içinde", top:"yanında" }, { k:"kk_yan_kon", kedi:"yanında", top:"önünde" },
  { k:"kk_on_ic", kedi:"önünde", top:"içinde" }, { k:"kk_arka_ust", kedi:"arkasında", top:"üstünde" }, { k:"kk_ust_yan", kedi:"üstünde", top:"yanında" },
  { k:"kk_on_ust", kedi:"önünde", top:"üstünde" }, { k:"kk_on_yan", kedi:"önünde", top:"yanında" } ];   /* 2026-12-01 b: takımın 7. ve 8. kareleri geldi (8 resim) */
/* KURAL (Cümleye Uyan Resim yeni resim takımı, 2026-12-30 e; kullanıcı 12 kareyi gönderdi — "görsellerdeki ön ve yanda mantık hatası var ve çok da belirgin görseller değil"): 19. görsel paketi (KK_IMG) inince oyun yalnız yeni 12 kareyi kullanır; eski sekiz kare hiçbir soruda görünmez (paket inmeden eski kareler ve 30-d'deki karışan resim ayrımı sürer).
   Yeni karelerde kamera tam karşıdandır: top "önünde" kutunun ön yüzünün ortasında, "yanında" kutunun sağında ve arada boşluk vardır; kedi "üstünde" kapalı kutunun üstünde, "içinde" açık kutunun içindedir — bu ayrımlar artık çeldirici olabilir (soru tam da bunu ölçer).
   Tek çekince: "kedi arkasında, top yanında" karesinde kedi kutunun arkasından yandan bakar (ky); bu kare, kedinin yeri sorulurken "kedi yanında" kareleriyle aynı soruda karşılaşmaz.
   Üç seçenekli düzeyde resimler 2 + 1 dizilebilir (içi kalabalık resimli seçenek kuralı, tr.bosOk): kedi, kutu ve top küçük resimde seçilmez.
   Beş yeni cümle (içinde – önünde, arkasında – önünde, arkasında – yanında, yanında – üstünde, yanında – içinde) Ses Üretici listesindedir; kayıtları üretilene kadar iki kayıtlı parçadan ("Kedi kutunun içinde." + "Top kutunun önünde.") okunur */
const BT_KK2 = [ { k:"kk2_ust_on", kedi:"üstünde", top:"önünde" }, { k:"kk2_ust_yan", kedi:"üstünde", top:"yanında" }, { k:"kk2_ic_on", kedi:"içinde", top:"önünde" }, { k:"kk2_ic_yan", kedi:"içinde", top:"yanında" },
  { k:"kk2_on_ust", kedi:"önünde", top:"üstünde" }, { k:"kk2_on_yan", kedi:"önünde", top:"yanında" }, { k:"kk2_on_ic", kedi:"önünde", top:"içinde" }, { k:"kk2_arka_on", kedi:"arkasında", top:"önünde" },
  { k:"kk2_arka_yan", kedi:"arkasında", top:"yanında", ky:true }, { k:"kk2_yan_ust", kedi:"yanında", top:"üstünde" }, { k:"kk2_yan_on", kedi:"yanında", top:"önünde" }, { k:"kk2_yan_ic", kedi:"yanında", top:"içinde" } ];
const btKKYeni = () => BT_KK2.every(x => btSrc(x.k)), btKK = () => btKKYeni() ? BT_KK2 : BT_KK.filter(x => btSrc(x.k));
function btSentTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 3, 3][t] : [3, 4, 4][t], N = YZ_N(), out = [], sig = new Set(), yeni = btKKYeni(), P = btKK(); if(P.length < 4) return out;
  const pc = mkCycle(P.map((_, i) => i));
  for(let g = 0; g < 300 && out.length < N; g++){ const it = P[pc()], both = !(pre && t === 0), onlyTop = !pre && t === 2 && Math.random() < 0.4;
    const fits = (x) => onlyTop ? x.top === it.top : both ? (x.kedi === it.kedi && x.top === it.top) : x.kedi === it.kedi;
    /* KURAL (Cümleye Uyan Resim: karışan resimler çeldirici olmaz, 2026-12-30 d; kullanıcı: "görsellerdeki ön ve yanda mantık hatası var ve çok da belirgin görseller değil" — yeni resim takımı istendi, gelene kadar): bugünkü resimlerde topun "önünde" ve "yanında" durduğu kareler ile kedinin kutunun "üstünde" ve "içinde" olduğu kareler birbirinden ayırt edilemiyor. Doğru resimle yalnız bu ayrımlarla farklılaşan resim seçeneklere girmez — her seçenek doğru resimden açıkça ayrılan bir yer farkı taşır */
    const ks = (v) => v === "üstünde" || v === "içinde" ? "U" : v, tsn = (v) => v === "önünde" || v === "yanında" ? "X" : v, kyy = (x) => x.ky ? ["arkasında","yanında"] : [x.kedi], kkes = (x) => kyy(x).some(v => kyy(it).indexOf(v) >= 0);
    const karisir = yeni ? ((x) => onlyTop ? false : both ? (kkes(x) && x.top === it.top) : kkes(x))   /* yeni takım (30-e): yalnız yandan bakan "arkasında" karesi "yanında" kareleriyle karşılaşmaz */
      : ((x) => onlyTop ? tsn(x.top) === tsn(it.top) : both ? (ks(x.kedi) === ks(it.kedi) && tsn(x.top) === tsn(it.top)) : ks(x.kedi) === ks(it.kedi));
    const dis = shuffleArray(P.filter(x => !fits(x) && !karisir(x))); let D = dis; if(both && !onlyTop){ const near = dis.filter(x => x.kedi === it.kedi || x.top === it.top); D = shuffleArray(near).concat(dis.filter(x => !near.includes(x))); }
    D = D.slice(0, K - 1); if(D.length < K - 1) continue;
    const tx = onlyTop ? `Top kutunun ${it.top}.` : both ? `Kedi kutunun ${it.kedi}, top kutunun ${it.top}.` : `Kedi kutunun ${it.kedi}.`, key = tx + it.k + D.map(x => x.k).sort().join();   /* 30-c (denetim bulgusu): aynı cümle aynı resimlerle — yalnız sırası değişik — bir oyunda iki kez gelebiliyordu; imza seçeneklerin sırasına bakmaz */ if(sig.has(key) && g < 200) continue; sig.add(key);
    out.push(qzMake(skTxt(`<b>${tx}</b>`, 19), [it].concat(D).map(x => btPic(x.k)), 0, { raw:true, bosOk:true, prompt:"Cümleye uyan resim hangisi?", say: tx + " Bu cümleye uyan resim hangisi?", replay:true, btAns: it.k })); }   /* bosOk (30-e): resimler çok nesneli sahnedir — üç seçenekte 2 + 1 dizilim resmi en az %20 büyütüyorsa kullanılır */
  return out; }

/* --- Parçalardan Ne Olur? (2026-12-01 b; kullanıcının gönderdiği parçalar–bütün takımı): dağınık parçalara bak, birleşince ne olur? Okul sonrası Orta'dan, okul öncesi Zor'da ters soru da gelir:
   bütüne bak, hangi parçalardan yapılır? Altı nesne: bisiklet, araba, kuş evi, masa lambası, sandalye, robot. Aynı soru bir oturumda iki kez gelmez --- */
/* KURAL (Parçalardan Ne Olur?, 2026-12-01): Parça–Bütün bölümünde; parça resmi → bütün (Kolay), Orta / Zor'da bütün → parçalar ters sorusu da; seçenekler aynı takımın öteki nesneleri */
const BT_PARTS = [["bisiklet","bisiklet"], ["araba","araba"], ["kulube","kuş evi"], ["lamba","masa lambası"], ["sandalye","sandalye"], ["robot","robot"]];
function btPartsTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 3, 3][t] : [3, 4, 4][t], P = BT_PARTS.filter(([k]) => btSrc("par_" + k) && btSrc("tam_" + k)); if(P.length < 4) return [];
  const nRev = pre ? [0, 0, 2][t] : [0, 3, 5][t], N = Math.min(YZ_N(), P.length + nRev), nFw = Math.min(P.length, N - nRev), fw = shuffleArray(P.slice()).slice(0, nFw), rv = shuffleArray(P.slice()).slice(0, N - nFw), out = [];
  fw.map(x => [x, false]).concat(rv.map(x => [x, true])).forEach(([[k], rev]) => { const dis = shuffleArray(P.filter(x => x[0] !== k)).slice(0, K - 1).map(x => x[0]);
    const stim = `<div style="width:min(46vw, calc(var(--zaIH,100vh) * 0.24), 180px);aspect-ratio:1/1;margin:0 auto;border:3px solid #1F3A5C;border-radius:14px;overflow:hidden;background:#fff">${btPic((rev ? "tam_" : "par_") + k)}</div>`;
    out.push(qzMake(stim, [k].concat(dis).map(x => btPic((rev ? "par_" : "tam_") + x)), 0, { raw:true, prompt: rev ? "Bu <b>hangi parçalardan</b> yapılır?" : "Bu parçalar birleşince <b>ne olur</b>?", say: rev ? "Bu hangi parçalardan yapılır?" : "Bu parçalar birleşince ne olur?", replay: pre, btAns: (rev ? "r" : "f") + k })); });
  return shuffleArray(out); }

/* --- Kroki Eşle (2026-12-01 b; kullanıcının gönderdiği çocuk odası takımı): odanın resmine bak, üstten çizilmiş krokisini bul; Orta / Zor'da tersine krokiye uyan odayı da bul.
   Kroki çizimdir (resim değil, üstten plan): yatak mavi (yastığı beyaz), dolap, masa ve sandalye, halı, pencere açık mavi çizgi, kapı yay, sepet. Çeldiriciler: ters (aynadaki gibi) kroki, pencere ya da eşya yeri değişmiş kroki, benzer odanın krokisi --- */
/* KURAL (Kroki Eşle, 2026-12-01): Uzamsal İlişkiler bölümünde; üç oda resmi; ön duvar açık (kesik çizgi) — kroki resme bakan yerden çizilir. Kolay: doğru ve ters kroki; Zor: benzer odalar (kapı, sepet) ayırt edilir */
const BT_ROOMS = { oda_1: { win:["L",14,40], desk:[3,18,17,28], chair:[25,32], ward:[27,3,22,11], bed:[70,3,26,44,"t"], rug:[30,46,38,26], bask:[10,68] },
  oda_2: { win:["L",14,40], desk:[3,18,17,28], chair:[25,32], ward:[30,3,24,11], bed:[70,3,26,44,"t"], rug:[30,46,38,26], door:["R",54,74] },
  oda_3: { ward:[3,4,12,34], bed:[30,3,40,20,"r"], win:["R",8,34], desk:[81,26,16,28], chair:[74,40], rug:[30,48,40,26], bask:[10,68] },
  /* 2026-12-13 e: kullanıcının gönderdiği 8 oda (ODA_IMG) — krokiler resimdeki yerleşime göre (sol / sağ resme bakana göre; üst = arka duvar) */
  oda_4: { bed:[3,6,22,46,"t"], win:["T",36,62], desk:[36,3,28,13], chair:[50,22], ward:[84,4,13,30], rug:[32,44,38,24], bask:[90,70] },
  oda_5: { bed:[38,3,24,40,"t"], ward:[66,3,24,11], desk:[3,24,16,30], chair:[25,40], win:["R",14,46], rug:[32,52,38,20], bask:[90,70] },
  oda_6: { door:["L",46,72], desk:[5,3,26,13], chair:[18,22], win:["T",38,62], bed:[40,3,40,20,"r"], ward:[85,22,12,36], rug:[26,40,40,24], bask:[80,70] },
  oda_7: { ward:[4,3,22,11], win:["T",36,62], bed:[30,3,36,20,"l"], desk:[81,14,16,26], chair:[74,26], door:["R",54,76], bask:[10,68], rug:[38,40,38,26] },
  oda_8: { ward:[5,3,22,11], desk:[56,3,26,13], chair:[68,22], win:["R",14,44], bed:[3,36,22,42,"t"], rug:[32,40,36,26], bask:[88,70] },
  oda_9: { bed:[3,3,40,20,"l"], win:["T",44,66], ward:[85,3,12,30], door:["R",48,74], desk:[3,38,16,28], chair:[26,52], rug:[30,36,38,26] },
  oda_10: { ward:[3,10,12,36], win:["T",36,62], desk:[36,3,28,13], chair:[50,22], bed:[74,34,23,44,"t"], bask:[10,70], rug:[28,42,40,26] },
  oda_11: { win:["L",6,34], desk:[3,8,16,26], chair:[26,20], bed:[42,3,40,20,"r"], ward:[85,30,12,40], rug:[34,42,40,26] } };
/* KURAL (Kroki Eşle 11 oda, 2026-12-13 e; kullanıcının gönderdiği 8 oda): odalar 3 → 11; oturumdaki odalar her açılışta 11 odadan rastgele seçilir, oturumda bir oda iki kez çıkmaz.
   Zor'da çeldiricilerden biri en çok benzeyen başka odanın krokisidir (yatak, dolap, masa, pencere, kapı yerlerinden ölçülür). Ters soruda iki resim aynı takımdandır (eski üç oda ya da yeni sekiz oda; renkleri farklı, renkten bulunmasın)
   ve birbirine çok benzeyen odalar (1–2, 6–11) aynı soruda çıkmaz. Kare yakın resimli odalar biraz dar çizilir, tahta boyu değişmez. */
const BT_ROOM_TAKIM = (k) => ["oda_1","oda_2","oda_3"].includes(k) ? "a" : "b", BT_ROOM_IKIZ = [["oda_1","oda_2"], ["oda_6","oda_11"]];
const BT_ROOM_AR = { oda_6:1.12, oda_7:1.12, oda_8:1.12, oda_9:1.13, oda_10:1.12, oda_11:1.12 };
function btRoomFark(a, b){ const c = (r) => r ? [r[0] + (r[2] || 0) / 2, r[1] + (r[3] || 0) / 2] : null, d = (p, q) => p && q ? Math.hypot(p[0] - q[0], p[1] - q[1]) : 60;
  const w = (x) => x ? x[0] + Math.round((x[1] + x[2]) / 20) : "-";
  return d(c(a.bed), c(b.bed)) * 1.5 + d(c(a.ward), c(b.ward)) + d(c(a.desk), c(b.desk)) + (w(a.win) === w(b.win) ? 0 : 25) + ((a.door ? a.door[0] : "-") === (b.door ? b.door[0] : "-") ? 0 : 15); }
const btRoomIkiz = (a, b) => BT_ROOM_IKIZ.some(p => p.includes(a) && p.includes(b));
function btRoomMirror(r){ const o = JSON.parse(JSON.stringify(r)), mx = (a) => { a[0] = 100 - a[0] - a[2]; }; ["desk","ward","bed","rug"].forEach(k => { if(o[k]) mx(o[k]); });
  if(o.bed) o.bed[4] = ({ r:"l", l:"r" })[o.bed[4]] || o.bed[4]; ["chair","bask"].forEach(k => { if(o[k]) o[k][0] = 100 - o[k][0]; }); ["win","door"].forEach(k => { if(o[k]) o[k] = o[k][0] === "T" ? ["T", 100 - o[k][2], 100 - o[k][1]] : [({ L:"R", R:"L" })[o[k][0]], o[k][1], o[k][2]]; }); return o; }   /* 2026-12-13 e: üst duvardaki pencere de aynalanır */
/* KURAL (Kroki çeldiricileri odanın içinde, 2026-12-13 e; mantık denetimi): ayna krokisinde üst duvardaki pencere de aynalanır; pencere çeldiricisinde pencere başka duvara geçer (üst duvardaki pencere yan duvara — yalnız kaydırılan pencere seçilemiyordu);
   takas çeldiricisinde masa ile dolap yer değiştirirken her biri yeni yerinin duvarına yaslanır, odanın dışına taşmaz, öteki eşyalarla üst üste binmez; uygun yer yoksa takas çeldiricisi kullanılmaz */
function btRoomWin(r){ const o = JSON.parse(JSON.stringify(r)), w = o.win; if(w[0] === "T") o.win = [o.door && o.door[0] === "L" ? "R" : "L", 14, 40]; else o.win = w[0] === "L" ? ["T",56,80] : ["T",20,44]; return o; }
function btRoomSwap(r){ const o = JSON.parse(JSON.stringify(r)); if(!o.desk || !o.ward) return null;
  const mer = (x) => [x[0] + x[2] / 2, x[1] + x[3] / 2], ca = mer(o.desk), cb = mer(o.ward), kl = (v, a, b) => Math.max(a, Math.min(b, v));
  const yasla = (x, c) => { const uz = Math.max(x[2], x[3]), ks = Math.min(x[2], x[3]), dv = c[0] < 22 ? "L" : c[0] > 78 ? "R" : "T";
    return dv === "T" ? { dv, r: [kl(c[0] - uz / 2, 3, 97 - uz), 3, uz, ks] } : { dv, r: [dv === "L" ? 3 : 97 - ks, kl(c[1] - uz / 2, 3, 78 - uz), ks, uz] }; };
  const d = yasla(o.desk, cb), w = yasla(o.ward, ca); o.desk = d.r; o.ward = w.r;
  o.chair = d.dv === "T" ? [d.r[0] + d.r[2] / 2, d.r[1] + d.r[3] + 5] : d.dv === "L" ? [d.r[0] + d.r[2] + 5, d.r[1] + d.r[3] / 2] : [d.r[0] - 5, d.r[1] + d.r[3] / 2];
  const kut = (x) => ({ x: x[0], y: x[1], w: x[2], h: x[3] }), ic = (c, n) => ({ x: c[0] - n, y: c[1] - n, w: 2 * n, h: 2 * n }), ust = (p, q) => p.x < q.x + q.w - 0.5 && q.x < p.x + p.w - 0.5 && p.y < q.y + q.h - 0.5 && q.y < p.y + p.h - 0.5;
  const P = [kut(o.desk), kut(o.ward), ic(o.chair, 4)], Q = [o.bed && kut(o.bed), o.rug && kut(o.rug), o.bask && ic(o.bask, 5.5)].filter(Boolean);
  if(ust(P[0], P[1]) || ust(P[1], P[2]) || P.some(p => Q.some(q => ust(p, q)) || p.x < 2 || p.y < 2 || p.x + p.w > 98 || p.y + p.h > 79)) return null; return o; }
function btKroki(r, sz){ const S = 'stroke="#1F3A5C" stroke-width="1.2"', R = (a, f, x) => `<rect x="${a[0]}" y="${a[1]}" width="${a[2]}" height="${a[3]}" rx="1.5" fill="${f}" ${S}${x || ""}/>`; let g = `<rect x="0" y="0" width="100" height="80" fill="#FFFDF7"/>`;
  if(r.rug) g += R(r.rug, "#5B86D8") + `<text x="${r.rug[0] + r.rug[2] / 2}" y="${r.rug[1] + r.rug[3] / 2 + 3}" text-anchor="middle" font-size="9" fill="#fff">★</text>`;
  if(r.ward) g += R(r.ward, "#F2EEE6") + (r.ward[2] >= r.ward[3] ? `<path d="M${r.ward[0] + r.ward[2] / 2} ${r.ward[1]}V${r.ward[1] + r.ward[3]}" ${S}/>` : `<path d="M${r.ward[0]} ${r.ward[1] + r.ward[3] / 2}H${r.ward[0] + r.ward[2]}" ${S}/>`);
  if(r.desk) g += R(r.desk, "#FFFFFF") + `<circle cx="${r.chair[0]}" cy="${r.chair[1]}" r="4" fill="#2E6FD8" ${S}/>`;
  if(r.bed){ const b = r.bed; g += R(b, "#2F5FC4"); const pl = b[4] === "t" ? [b[0] + 3, b[1] + 2, b[2] - 6, 7] : b[4] === "r" ? [b[0] + b[2] - 9, b[1] + 3, 7, b[3] - 6] : b[4] === "l" ? [b[0] + 2, b[1] + 3, 7, b[3] - 6] : [b[0] + 3, b[1] + b[3] - 9, b[2] - 6, 7]; g += R(pl, "#FFFFFF"); }
  if(r.bask) g += `<circle cx="${r.bask[0]}" cy="${r.bask[1]}" r="5.5" fill="#D9E6F5" ${S}/><path d="M${r.bask[0] - 5} ${r.bask[1] - 2}H${r.bask[0] + 5}M${r.bask[0] - 5} ${r.bask[1] + 2}H${r.bask[0] + 5}" stroke="#2E6FD8" stroke-width="1"/>`;
  g += `<path d="M2 79V2H98V79" fill="none" stroke="#1F3A5C" stroke-width="3" stroke-linejoin="round"/><path d="M2 79H98" stroke="#1F3A5C" stroke-width="1" stroke-dasharray="3 3"/>`;
  const wall = (w, col, wd) => w[0] === "L" ? `<path d="M2 ${w[1]}V${w[2]}" stroke="${col}" stroke-width="${wd}"/>` : w[0] === "R" ? `<path d="M98 ${w[1]}V${w[2]}" stroke="${col}" stroke-width="${wd}"/>` : `<path d="M${w[1]} 2H${w[2]}" stroke="${col}" stroke-width="${wd}"/>`;
  if(r.win) g += wall(r.win, "#7FD0F5", 4.5);
  if(r.door){ const d = r.door, x = d[0] === "R" ? 98 : 2, s = d[0] === "R" ? -1 : 1, L = d[2] - d[1]; g += `<path d="M${x} ${d[1]}V${d[2]}" stroke="#FFFDF7" stroke-width="4"/><path d="M${x} ${d[2]}L${x + s * L} ${d[2]}A${L} ${L} 0 0 ${s > 0 ? 0 : 1} ${x} ${d[1]}" fill="none" stroke="#8D6E63" stroke-width="1.4"/>`; }
  return `<svg viewBox="-1 -1 102 82" style="width:${sz || "100%"};height:auto;display:block;margin:auto">${g}</svg>`; }
function btKrokiTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 2, 3][t] : [2, 3, 3][t], rooms = Object.keys(BT_ROOMS).filter(k => btSrc(k)); if(rooms.length < 3) return [];
  const nRev = pre ? [0, 0, 1][t] : [0, 2, 3][t], out = [], photo = (k) => { const f = Math.min(1, (BT_ROOM_AR[k] || 1.5) * 1.15 / 1.5); return `<div style="width:min(${50 * f}vw, calc(var(--zaIH,100vh) * ${(0.36 * f).toFixed(3)}), ${Math.round(200 * f)}px);margin:0 auto;border:3px solid #1F3A5C;border-radius:12px;overflow:hidden;background:#fff"><img src="${btSrc(k)}" alt="" style="width:100%;display:block"></div>`; };
  /* oturumun üç odası 11 odadan rastgele; ters sorular da başka odalardan seçilir (oda yinelenmez, yetmezse yinelenir) */
  const sira = shuffleArray(rooms.slice()), ileri = sira.slice(0, 3), kalan = sira.slice(3).concat(ileri);
  ileri.forEach(k => { const R0 = BT_ROOMS[k], sim = rooms.filter(x => x !== k).map(x => [x, btRoomFark(R0, BT_ROOMS[x])]).sort((p, q) => p[1] - q[1])[0];
    const pool = [btRoomMirror(R0)].concat(t >= 1 ? [btRoomWin(R0)] : [], t === 2 ? [btRoomSwap(R0)].filter(Boolean).concat(sim ? [BT_ROOMS[sim[0]]] : []) : []), dis = [pool[0]].concat(shuffleArray(pool.slice(1))).slice(0, K - 1);
    out.push(qzMake(photo(k), [R0].concat(dis).map(r => btKroki(r, "96%")), 0, { raw:true, prompt:"Odaya yukarıdan bakılmış. <b>Hangi kroki</b> bu odanın?", say:"Odaya yukarıdan bakılmış. Hangi kroki bu odanın?", replay: pre, btAns: "f" + k })); });
  /* ters soruda iki oda resmi aynı takımdan (renk ipucu olmasın); birbirine çok benzeyen odalar aynı soruda çıkmaz (kapı, sepet, pencere küçük resimde seçilemez) */
  kalan.slice(0, nRev).forEach(k => { const es = rooms.filter(x => x !== k && BT_ROOM_TAKIM(x) === BT_ROOM_TAKIM(k) && !btRoomIkiz(x, k)), other = randomItem(es.length ? es : rooms.filter(x => x !== k));
    out.push(qzMake(`<div style="width:min(44vw, 170px);margin:0 auto">${btKroki(BT_ROOMS[k])}</div>`, [k, other].map(x => `<img src="${btSrc(x)}" alt="" style="width:100%;height:100%;object-fit:contain">`), 0, { raw:true, prompt:"Bu kroki <b>hangi odanın</b>?", say:"Bu kroki hangi odanın?", replay: pre, btAns: "r" + k })); });
  return out; }

/* ===================== RESİM BEKLEMEYEN 5 SAYFA (2026-12-01 e; var olan resimler ya da çizimle) ===================== */
/* KURAL (Eşzamanlı İşlemleme, beş yeni sayfa, 2026-12-01 e): Söylenen Yere Koy (raflarda, söylenen yere dokun; okul öncesinde yalnız üst / alt), Oturma Planı (sırada oturan aile; ipucuna uyan boş yere dokun),
   Fotoğraf Yapbozu (iki parçaya dokununca yer değiştirir; hiçbir parçayı yerine getirmeyen değişim hata), Şekillerden Resim (şekillerden yapılmış resim ↔ parçaları), Haritada Kesişim (OÖ yok; iki sokağın kesiştiği köşeye dokun) */
const BT_SHO = { elma:["elma","elmanın","elmayı"], muz:["muz","muzun","muzu"], portakal:["portakal","portakalın","portakalı"], çilek:["çilek","çileğin","çileği"], havuç:["havuç","havucun","havucu"], bebek:["bebek","bebeğin","bebeği"], ayıcık:["ayıcık","ayıcığın","ayıcığı"], top:["top","topun","topu"],
  uçurtma:["uçurtma","uçurtmanın","uçurtmayı"], araba:["araba","arabanın","arabayı"], davul:["davul","davulun","davulu"], saat:["saat","saatin","saati"], fincan:["fincan","fincanın","fincanı"], lamba:["lamba","lambanın","lambayı"] };
let _btShoSrc = null;   /* adlı resim havuzundan (qzCats) ad → resim */
const btObjSrc = (k) => { if(!_btShoSrc){ const m = {}; try{ const C = qzCats(); Object.keys(C).forEach(c => (C[c].items || []).forEach(x => { if(x && x.n && x.src && !m[x.n]) m[x.n] = x.src; })); }catch(e){} if(Object.keys(m).length) _btShoSrc = m; else return ""; } return _btShoSrc[k] || ""; };
const btObjImg = (k) => `<img src="${btObjSrc(k)}" alt="" style="width:100%;height:100%;object-fit:contain;pointer-events:none">`;
const btAskQ = (tr) => `<div style="display:flex;align-items:center;gap:8px;justify-content:center;margin:0 auto 8px;max-width:520px">${tr.qimg ? `<div style="width:54px;height:54px;flex:0 0 54px;border:3px solid #F5A524;border-radius:10px;background:#fff;padding:3px;box-sizing:border-box">${tr.qimg}</div>` : ""}<div style="font-size:17px;font-weight:700;line-height:1.3;text-align:center">${tr.prompt}</div><button type="button" class="wm-btn diff" data-mtbtn="qz-replay" style="flex:0 0 auto;width:44px;height:44px;padding:0;margin:0">🔊</button></div>`;
const btAskBody = (isLs, W, q, main) => isLs ? `<div style="display:flex;align-items:center;gap:14px;justify-content:center"><div style="flex:0 1 ${Math.round(W * 0.32)}px">${q}</div>${main}</div>` : q + main;
const btMk = (st, i, tr) => st.phase === "fb" ? (i === tr.ans ? " ok" : i === st.pick ? " bad" : "") : "";
/* Söylenen Yere Koy */
function btShelfTrials(){ const t = yzT(), pre = isPre(), [Rn, Cn] = pre ? [[2, 2], [2, 3], [3, 3]][t] : [[3, 3], [3, 3], [3, 4]][t], N = YZ_N(), out = [], seen = new Set(), keys = Object.keys(BT_SHO).filter(btObjSrc); if(keys.length < 6) return out;
  const dirs = pre ? [["altına", 1, 0], ["üstüne", -1, 0]] : [["altına", 1, 0], ["üstüne", -1, 0], ["sağına", 0, 1], ["soluna", 0, -1]];
  for(let g = 0; g < 600 && out.length < N; g++){ const n = Rn * Cn, cells = Array(n).fill(null), held = randomItem(keys), objs = shuffleArray(keys.filter(k => k !== held)), fill = Math.ceil(n / 2);
    shuffleArray([...Array(n).keys()]).slice(0, fill).forEach((c, i) => { cells[c] = objs[i]; }); const at = (r, c) => r >= 0 && c >= 0 && r < Rn && c < Cn ? r * Cn + c : -1;
    let ans = -1, say = "";
    if(!pre && t === 2){ const cand = [...Array(n).keys()].filter(i => { const r = Math.floor(i / Cn), c = i % Cn; return !cells[i] && at(r - 1, c) >= 0 && cells[at(r - 1, c)] && at(r, c - 1) >= 0 && cells[at(r, c - 1)]; }); if(!cand.length) continue;
      ans = randomItem(cand); const A = cells[ans - Cn], B = cells[ans - 1]; say = `${szCap(BT_SHO[held][2])} ${BT_SHO[A][1]} altına, ${BT_SHO[B][1]} sağına koy.`; }
    else { const [w, dr, dc] = randomItem(dirs), ref = [...Array(n).keys()].filter(i => cells[i] && at(Math.floor(i / Cn) + dr, i % Cn + dc) >= 0 && !cells[at(Math.floor(i / Cn) + dr, i % Cn + dc)]); if(!ref.length) continue;
      const r0 = randomItem(ref); ans = at(Math.floor(r0 / Cn) + dr, r0 % Cn + dc); say = `${szCap(BT_SHO[held][2])} ${BT_SHO[cells[r0]][1]} ${w} koy.`; }
    if(cells.filter(x => !x).length < 2) continue; const key = cells.join() + ans; if(seen.has(key)) continue; seen.add(key);
    out.push({ cells, R: Rn, C: Cn, ans, held, prompt: say.replace(/\.$/, ""), say, qimg: btObjImg(held) }); }
  return out; }
function btShelfRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), Hh = yzFit(isLs, H), qh = isLs ? 0 : 70;
  const cs = Math.floor(Math.max(48, Math.min(((isLs ? W * 0.62 : W) - 30) / tr.C - 8, (Hh - qh - 20) / tr.R - 14, 110 * tabletScale())));
  const shelf = `<div style="display:grid;grid-template-columns:repeat(${tr.C}, ${cs}px);gap:14px 8px;justify-content:center;padding:10px;background:#E9D3B5;border:4px solid #8D6E63;border-radius:10px;width:max-content;margin:0 auto">${tr.cells.map((k, i) => { const mk = btMk(st, i, tr);
    return `<div class="wm-pic${mk}" data-mt="${i}" style="width:${cs}px;height:${cs}px;padding:4px;box-sizing:border-box;background:${k ? "#fff" : "rgba(255,255,255,.45)"};border-bottom:5px solid #8D6E63;${k ? "" : "border-style:dashed"}">${k ? btObjImg(k) : st.phase === "fb" && i === tr.ans ? btObjImg(tr.held) : ""}</div>`; }).join("")}</div>`;
  const info = st.phase === "fb" ? (st.pick === tr.ans ? "<b>Doğru yere koydun!</b>" : "Doğrusu yeşil olan") : "Söylenen <b>boş rafa</b> dokun";
  return { info, body: dots + btAskBody(isLs, W, btAskQ(tr), shelf) }; }
/* Oturma Planı */
/* KURAL (Oturma Planı: görülen kişi, tek cümle, dengeli ipucu, 2026-12-30 d; kullanıcı: "oturma planı oyunundaki varyasyonları gözden geçir. Aynı zamanda oyunun genel mantığını da gözden geçir"):
   • Okul öncesinde ipucu ADLA değil GÖRÜNEN KİŞİYLE verilir ("Kız, dedenin yanına oturacak"): çocuk resimlerin altındaki adı okuyamadığı için "Deniz'in yanında" ipucunda Deniz'in kim olduğunu bilemiyordu — tahmin ediyordu. Okul öncesinde yalnız bakınca ayırt edilen altı kişi oturur (dede, nine, baba, anne, kız, oğlan; amca ve teyze baba ve anneyle karıştığı için yok), resimlerin altında da bu sözler yazar. Okul sonrasında adlar sürer (ad okumak görevin parçası).
   • İpucu tek cümledir ve yapılacak işi söyler: "… yanına oturacak", "… ile … arasına oturacak", "sıranın ucuna oturacak" (önceden "yanında oturuyor. … nereye oturur?": kişi henüz oturmamışken "oturuyor" deniyordu, soru da her denemede yineleniyordu).
   • İpucu türleri desteden gelir (rastgele değil): okul öncesi Başlangıç yalnız "yanına"; Orta "yanına" + "arasına"; Zor "yanına" + "arasına" + "ucuna". Okul sonrası Başlangıç "yanına" + "arasına"; Orta ve Zor "arasına" + "yanına ama ucuna değil" + "ucuna". Önceden okul öncesi Başlangıç ve Orta yalnız "yanında" idi (düzeyler aynı özellikteydi).
   • Oturacak kişi desteden gelir (her kişi sırayla); doğru yerin sandalyesi de desteden gelir (30-e: uçtaki sandalyeler de ortadakiler kadar sık doğru olur); doğru yer art arda üç kez aynı sandalye olmaz; "arasına" ipucunda iki kişi hep aynı sırayla söylenir (ses kaydı sayısı yarıya iner).
   • Okul öncesi sıra 4 – 5 – 5 sandalyedir (önceden 3 – 4 – 5): üç sandalyeli sırada "yanına" ipucunun cevabı HER ZAMAN ortadaki sandalyeydi — çocuk ipucunu dinlemeden ortaya dokunarak geçebiliyordu. Dört sandalyede doğru yer dört sandalyeden biri olabilir.
   • Her ipucuna tek boş yer uyar ve en az bir boş yer uymaz (eszaman-sahne ipucunu cümleden yeniden çözer) */
const BT_SEAT_ROLES = ["dede","nine","baba","anne","amca","teyze","kiz","ogul"], BT_SEAT_PRE = ["dede","nine","baba","anne","kiz","ogul"];
const BT_ROL = { dede:["Dede","dedenin"], nine:["Nine","ninenin"], baba:["Baba","babanın"], anne:["Anne","annenin"], kiz:["Kız","kızın"], ogul:["Oğlan","oğlanın"] };
const btSeatAd = (r, pre) => pre ? BT_ROL[r][0] : BT_FAM[r].n, btSeatGen = (r, pre) => pre ? BT_ROL[r][1] : BT_FAM[r].g, btSeatIc = (r, pre) => pre ? BT_ROL[r][0].toLocaleLowerCase("tr-TR") : BT_FAM[r].n;   /* cümle içinde: "dede ile ninenin" / "Hasan ile Ayten'in" */
function btSeatTrials(){ const t = yzT(), pre = isPre(), n = pre ? [4, 5, 5][t] : [4, 5, 6][t], N = YZ_N(), out = [], seen = new Set(), R = pre ? BT_SEAT_PRE : BT_SEAT_ROLES; if(!R.every(r => btSrc(BT_FAM[r].k))) return out;
  const kinds = pre ? [["yan"], ["yan","ara"], ["yan","ara","uc"]][t] : [["yan","ara"], ["ara","yan2","uc"], ["ara","yan2","uc"]][t], kc = mkCycle(kinds), xc = mkCycle(R), ac = mkCycle([...Array(n).keys()]); let kind = kc(), X = xc(), kac = 0, hedef = ac(), hk = 0;   /* hedef: doğru yerin geleceği sandalye — desteden (her sandalye sırayla) */
  for(let g = 0; g < 6000 && out.length < N; g++){ if(++kac > 260){ kind = kc(); kac = 0; hk = 0; }   /* bu türle kurulamadıysa sıradaki türe geçilir */
    const people = shuffleArray(R.filter(r => r !== X)), seats = Array(n).fill(null), empt = n <= 4 ? 2 : randomItem([2, 3]);
    shuffleArray([...Array(n).keys()]).slice(0, n - empt).forEach((s, i) => { seats[s] = people[i]; }); const E = [...Array(n).keys()].filter(i => !seats[i]);
    const nb = (i) => [i - 1, i + 1].filter(j => j >= 0 && j < n), emptyNb = (j) => E.filter(f => nb(f).includes(j)), ad = (r) => btSeatAd(r, pre), gen = (r) => btSeatGen(r, pre);
    let ans = -1, say = "";
    if(kind === "yan"){ const Ys = [...Array(n).keys()].filter(j => seats[j] && emptyNb(j).length === 1); if(!Ys.length) continue; const Y = randomItem(Ys); ans = emptyNb(Y)[0]; say = `${ad(X)}, ${gen(seats[Y])} yanına oturacak.`; }
    else if(kind === "ara"){ const c = E.filter(e => e > 0 && e < n - 1 && seats[e - 1] && seats[e + 1]); if(!c.length) continue; ans = randomItem(c); const [A, B] = [seats[ans - 1], seats[ans + 1]].sort((a, b) => R.indexOf(a) - R.indexOf(b)); say = `${ad(X)}, ${btSeatIc(A, pre)} ile ${gen(B)} arasına oturacak.`; }
    else if(kind === "yan2"){ const Ys = [...Array(n).keys()].filter(j => seats[j] && emptyNb(j).length === 2 && emptyNb(j).filter(f => f === 0 || f === n - 1).length === 1); if(!Ys.length) continue;
      const Y = randomItem(Ys); ans = emptyNb(Y).find(f => f !== 0 && f !== n - 1); say = `${ad(X)}, ${gen(seats[Y])} yanına oturacak ama sıranın ucuna değil.`; }
    else { const c = E.filter(e => e === 0 || e === n - 1); if(c.length !== 1) continue; ans = c[0]; say = `${ad(X)}, sıranın ucuna oturacak.`; }
    if(ans < 0) continue; { const uc = hedef === 0 || hedef === n - 1, olur = kind === "uc" ? uc : (kind === "ara" || kind === "yan2") ? !uc : true; if(olur && ans !== hedef && hk++ < 120) continue; }   /* doğru yer sandalyelere dengeli dağılır: dört sandalyede "yanına" ipucunun cevabı rastgele kurulunca altıda beş ortadaki iki sandalyeydi */
    const L = out.length; if(L >= 2 && out[L - 1].ans === ans && out[L - 2].ans === ans && g < 5000) continue;   /* doğru yer art arda üç kez aynı sandalye olmaz */
    const key = seats.join() + ans + kind; if(seen.has(key)) continue; seen.add(key);
    out.push({ seats, ans, X, pre, tur: kind, prompt: say.replace(/^([^,]+),/, "<b>$1</b>,").replace(/\.$/, ""), say, qimg: `<img src="${btSrc(BT_FAM[X].k)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:6px">` }); kind = kc(); X = xc(); kac = 0; hedef = ac(); hk = 0; }
  return out; }
function btSeatRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), n = tr.seats.length, cw = Math.floor(Math.max(46, Math.min(((isLs ? W * 0.62 : W) - 20) / n - 6, 96 * tabletScale())));
  const row = `<div style="display:flex;gap:6px;justify-content:center;padding:10px 8px 0;background:#F4F7FA;border-radius:14px;width:max-content;margin:0 auto">${tr.seats.map((r, i) => { const mk = btMk(st, i, tr), who = r || (st.phase === "fb" && i === tr.ans ? tr.X : null);
    return `<div style="display:flex;flex-direction:column;align-items:center"><div class="wm-pic${mk}" data-mt="${i}" style="width:${cw}px;height:${cw + 16}px;padding:2px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;${r ? "" : "border-style:dashed"}">${who ? `<img src="${btSrc(BT_FAM[who].k)}" alt="" style="width:${cw - 8}px;height:${cw - 8}px;object-fit:cover;border-radius:8px"><b style="font-size:12px;line-height:16px;white-space:nowrap">${btSeatAd(who, tr.pre)}</b>` : `<span style="margin:auto;font-size:13px;font-weight:800;color:#9FB3C8">boş</span>`}</div><div style="width:${cw + 4}px;height:10px;background:#B98B5E;border-radius:0 0 6px 6px;margin-top:2px"></div></div>`; }).join("")}</div>`;
  const info = st.phase === "fb" ? (st.pick === tr.ans ? "<b>Buldun!</b>" : "Doğrusu yeşil olan") : "İpucuna uyan <b>boş yere</b> dokun";
  return { info, body: dots + btAskBody(isLs, W, btAskQ(tr), row) }; }
/* Fotoğraf Yapbozu */
function btPuzTrials(){ const t = yzT(), pre = isPre(), n = pre ? 2 : 3, k = pre ? [1, 2, 2][t] : [2, 3, 4][t], N = Math.min(YZ_N(), pre ? [3, 4, 4][t] : [4, 5, 5][t]), P = shuffleArray(btPhotos()), out = []; if(P.length < N) return out;
  for(let i = 0; i < N; i++){ let ord; do{ ord = [...Array(n * n).keys()]; for(let z = 0; z < k; z++){ const a = Math.floor(Math.random() * n * n); let b; do{ b = Math.floor(Math.random() * n * n); }while(b === a); [ord[a], ord[b]] = [ord[b], ord[a]]; } }while(ord.every((x, j) => x === j));
    out.push({ k: P[i], n, ord, ref: pre || t < 2 }); }
  return out; }
function btPuzRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), n = tr.n, Hh = yzFit(isLs, H), ref = tr.ref ? Math.floor(isLs ? Math.min(140, Hh * .4) : Math.min(110, Hh * .2)) : 0, ord = st.ord || tr.ord;
  const G = Math.floor(Math.max(150, Math.min(isLs ? Hh - 10 : Hh - ref - 30, (isLs ? W * 0.55 : W) - 10, 330 * tabletScale()))), cs = Math.floor((G - (n - 1) * 3) / n), done = ord.every((x, j) => x === j);
  const grid = `<div style="display:grid;grid-template-columns:repeat(${n}, ${cs}px);gap:3px;justify-content:center">${ord.map((x, j) => `<div class="wm-pic${done ? " ok" : ""}" data-mt="${j}" style="width:${cs}px;height:${cs}px;padding:0;box-sizing:border-box;overflow:hidden;${st.sel === j ? "outline:4px solid #F5A524;outline-offset:-2px" : ""}">${btPiece(tr.k, n, x)}</div>`).join("")}</div>`;
  const mini = tr.ref ? `<div style="text-align:center"><div style="font-size:12px;font-weight:800;color:var(--ink-soft)">resim</div><div style="width:${ref}px;height:${ref}px;border:2px solid var(--line);border-radius:10px;padding:3px;box-sizing:border-box;background:#fff;margin:0 auto 8px">${skImg(btPhotoSrc(tr.k))}</div></div>` : "";
  const info = done ? "<b>Harika!</b> Resim tamam" : st.sel != null ? "Şimdi <b>yer değiştireceği</b> parçaya dokun" : "Yeri yanlış bir parçaya, sonra gideceği yere <b>dokun</b>";
  return { info, body: dots + (isLs ? `<div style="display:flex;align-items:center;gap:14px;justify-content:center">${mini}${grid}</div>` : mini + grid) }; }
function btPuzTap(i){ const st = mtState; if(!st || st.phase !== "ask") return; if(st.sel == null){ st.sel = i; renderMtBoard(); return; } if(st.sel === i){ st.sel = null; renderMtBoard(); return; }
  const a = st.sel, b = i; st.sel = null; [st.ord[a], st.ord[b]] = [st.ord[b], st.ord[a]]; if(st.ord[a] !== a && st.ord[b] !== b) mtErr(); else gameSfx("pop");
  if(st.ord.every((x, j) => x === j)){ st.phase = "fb"; gameSfx("correct"); renderMtBoard(); mtLater(NEW_MT.next, 900); return; } renderMtBoard(); }
/* Şekillerden Resim */
const BT_SPIC = {
  ev:[["kare",50,62,22],["üçgen",50,28,26],["dik",50,72,7,12]], ağaç:[["daire",50,36,24],["dik",50,74,8,16]], roket:[["dik",50,52,11,26],["üçgen",50,18,14],["üçgen",33,78,10],["üçgen",67,78,10]],
  araba:[["dik",50,50,32,12],["kare",50,32,12],["daire",30,66,9],["daire",70,66,9]], dondurma:[["daire",50,32,20],["üçgen",50,70,20,"ters"]],
  tren:[["kare",30,48,16],["dik",64,54,22,10],["daire",22,72,8],["daire",44,72,8],["daire",72,72,8]], gemi:[["dik",50,70,32,8],["üçgen",50,38,22],["dik",50,58,3,4]], robot:[["kare",50,26,14],["dik",50,58,18,18],["daire",44,24,3],["daire",56,24,3]],
  /* 2026-12-30 d: düzeylere yetecek kadar resim — iki parçalı dört yeni resim (kulübe, kalem, çamaşır makinesi, bayrak), üç parçalı iki (kardan adam, lamba), dört parçalı bir (trafik lambası), beş parçalı bir (kale) */
  kulübe:[["kare",50,64,24],["üçgen",50,22,26]], kalem:[["dik",50,42,9,30],["üçgen",50,82,10,"ters"]], makine:[["kare",50,50,32],["daire",50,56,17]], bayrak:[["dik",28,50,3,38],["kare",49,30,18]],
  kardanadam:[["daire",50,74,20],["daire",50,43,14],["daire",50,21,9]], lamba:[["üçgen",50,30,24],["dik",50,66,3,17],["dik",50,88,17,4]],
  trafik:[["dik",50,50,17,42],["daire",50,24,10],["daire",50,50,10],["daire",50,76,10]], kale:[["dik",50,66,30,20],["kare",22,36,10],["kare",78,36,10],["üçgen",22,14,12],["üçgen",78,14,12]] };
/* KURAL (Şekillerden Resim kademeli, 2026-12-30 d; kullanıcı: "Şekillerden resim oyunu okul öncesine göre zor. Zorluğu zorluk seviyelerine göre okul öncesinde kademeli olarak düşür. Okul sonrasını da buna göre ayarla"):
   önceden her düzeyde sekiz resmin hepsi (iki – beş parça) geliyor, seçenekler doğru takımdan TEK şekli değişmiş takımlardı — okul öncesi Başlangıç'ta beş parçalı tren ve tek şekil farkı soruluyordu.
   • Okul öncesi Başlangıç: yalnız İKİ parçalı resimler (ağaç, dondurma, kulübe, kalem, çamaşır makinesi, bayrak); iki seçenek; yanlış seçenek başka bir resmin takımıdır ve doğru takımla hiç ortak şekli yoktur (varsa). Tersi sorulmaz.
   • Orta: iki – üç parçalı resimler; üç seçenek; yanlış seçenekler başka resimlerin takımlarıdır (tek şekil farkı yok). Bir soru tersinden ("bu şekillerle hangi resim yapılır?").
   • Zor: üç – dört parçalı resimler; dört seçenek; yanlışlardan yalnız BİRİ tek şekli değişmiş takımdır, ötekiler başka resimlerin takımları. İki soru tersinden.
   • Okul sonrası: Başlangıç üç – dört parça, üç seçenek; Orta üç – beş parça, dört seçenek; Zor üç – beş parça, dört seçenek ve çeldiricilerde yalnız şekil değişir (parça sayısı aynı kalır — saymak yetmez). Çeldiriciler tek şekil farklıdır.
   Bir oyunda aynı resim iki kez sorulmaz. kac: düzeyin parça sayısı aralığı, mut: tek şekli değişmiş çeldirici sayısı */
const BT_SPIC_DUZ = { pre:{ kac:[[2, 2], [2, 3], [3, 4]], mut:[0, 0, 1] }, post:{ kac:[[3, 4], [3, 5], [3, 5]], mut:[2, 3, 3] } };
function btSpicPart(p, col){ const [sh, x, y, a, b] = p, S = 'stroke="#1F3A5C" stroke-width="2" stroke-linejoin="round" vector-effect="non-scaling-stroke"';   /* 30-d: takımda büyütülen küçük parçanın çizgisi kalınlaşmaz */
  if(sh === "dik") return `<rect x="${x - a}" y="${y - b}" width="${2 * a}" height="${2 * b}" fill="${col}" ${S}/>`; if(sh === "kare") return `<rect x="${x - a}" y="${y - a}" width="${2 * a}" height="${2 * a}" fill="${col}" ${S}/>`;
  if(sh === "daire") return `<circle cx="${x}" cy="${y}" r="${a}" fill="${col}" ${S}/>`; return b === "ters" ? `<path d="M${x - a} ${y - a}H${x + a}L${x} ${y + a}Z" fill="${col}" ${S}/>` : `<path d="M${x} ${y - a}L${x + a} ${y + a * .8}H${x - a}Z" fill="${col}" ${S}/>`; }
/* KURAL (renk körlüğünde ayırt edilen renkler, 2026-12-14 e; renk körlüğü denetimi): rengiyle ayırt edilmesi gereken görevlerde (kapı, küme, ok, iz, parça renkleri) kırmızı, yeşil ve mor uygulamanın ana paletindeki (ACC) tonlardır — önceki açık kırmızı (#E5484D) ile yeşil (#2E9E4F) yeşil-kırmızı renk körlüğünde (döteranopi, erkek çocukların yaklaşık %5'i) neredeyse aynı görünüyordu (benzetimde ΔE 4,5); mavi ile mor da karışıyordu. Doğru / yanlış geri bildirim renkleri değişmedi (✓ / ✗ işaretiyle birlikte). Ölçüm: renk_paleti.py */ const BT_SPIC_COL = ["#F5B700","#AD0003","#2E6FD8","#0C6E4E","#4B1F7A","#F2780C"];
const btSpicPic = (parts, w) => `<svg viewBox="0 0 100 100" width="${w}" height="${w}" style="display:block;margin:auto">${parts.map((p, i) => btSpicPart(p, BT_SPIC_COL[i % 6])).join("")}</svg>`;
/* KURAL (şekil takımı okunur boyda, 2026-12-30 d; denetim — dört seçenekli düzeyde takımdaki küçük parçalar 5 – 10 px çiziliyordu, "belirgin değil"): seçeneklerdeki şekil takımında parçalar iki – dört parçada 2 sütun, beş ve üstünde 3 sütun dizilir; en büyük parça karesinin %85'ini, en küçük parça en az %55'ini doldurur (büyük–küçük farkı görülür ama küçük parça kaybolmaz) */
const btSpicBoy = (p) => p[0] === "dik" ? Math.max(p[3], p[4]) : p[3];
const btSpicSet = (parts, w) => { const k = parts.length, cols = k <= 2 ? k : k <= 4 ? 2 : 3, cw = 100 / cols, rows = Math.ceil(k / cols), rh = 100 / rows, em = Math.max(...parts.map(btSpicBoy)), kare = Math.min(cw, rh);
  return `<svg viewBox="0 0 100 100" width="${w}" height="${w}" style="display:block;margin:auto">${parts.map((p, i) => { const c = i % cols, r = Math.floor(i / cols), e = btSpicBoy(p), sc = kare * (0.55 + 0.3 * e / em) / (2 * e); return `<g data-sp="${p[0]}" transform="translate(${elF(c * cw + cw / 2)} ${elF(r * rh + rh / 2)}) scale(${elF(sc)}) translate(${-p[1]} ${-p[2]})">${btSpicPart(p, BT_SPIC_COL[i % 6])}</g>`; }).join("")}</svg>`; };
const btSpicSig = (parts) => parts.map(p => p[0] === "dik" ? "d" : p[0]).sort().join();
function btSpicMut(parts, yalnizDegis){ const P = parts.map(p => p.slice()), sw = { kare:"daire", daire:"üçgen", üçgen:"kare", dik:"daire" }, r = yalnizDegis ? 0 : Math.random();
  if(r < .45){ const i = Math.floor(Math.random() * P.length), q = P[i], nsh = sw[q[0]]; P[i] = [nsh, q[1], q[2], q[0] === "dik" ? Math.max(q[3], q[4]) * .8 : q[3]]; }
  else if(r < .75 && P.length > 2) P.splice(Math.floor(Math.random() * P.length), 1); else P.push(randomItem([["daire",50,50,8],["üçgen",50,50,9],["kare",50,50,8]])); return P; }
function btSpicTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 3, 4][t] : [3, 4, 4][t], nRev = pre ? [0, 1, 2][t] : [1, 2, 3][t], D = BT_SPIC_DUZ[pre ? "pre" : "post"], [lo, hi] = D.kac[t], nMut = D.mut[t];
  const havuz = Object.keys(BT_SPIC).filter(k => BT_SPIC[k].length >= lo && BT_SPIC[k].length <= hi), N = Math.min(YZ_N(), 8, havuz.length), keys = shuffleArray(havuz), out = [];
  keys.slice(0, N).forEach((k, i) => { const parts = BT_SPIC[k], rev = i < nRev, sg0 = btSpicSig(parts), ortak = (a) => { const A = btSpicSig(a).split(","), B = sg0.split(","); let n = 0; A.forEach(x => { const j = B.indexOf(x); if(j >= 0){ n++; B.splice(j, 1); } }); return n; };
    if(!rev){ const opts = [parts], sg = new Set([sg0]), ekle = (m) => { const s0 = btSpicSig(m); if(sg.has(s0)) return; sg.add(s0); opts.push(m); };
      for(let g = 0; g < 60 && opts.length < Math.min(K, 1 + nMut); g++) ekle(btSpicMut(parts, !pre && t === 2));   /* tek şekli değişmiş takımlar */
      const diger = shuffleArray(havuz.filter(x => x !== k)).map(x => BT_SPIC[x]).sort((a, b) => pre && t === 0 ? ortak(a) - ortak(b) : Math.abs(a.length - parts.length) - Math.abs(b.length - parts.length));   /* başka resimlerin takımları: Başlangıç'ta ortak şekli en az olan, öteki düzeylerde parça sayısı en yakın olan önce */
      for(const d of diger){ if(opts.length >= K) break; ekle(d); }
      for(let g = 0; g < 60 && opts.length < K; g++) ekle(btSpicMut(parts));
      out.push(qzMake(`<div style="width:min(44vw, calc(var(--zaIH,100vh) * 0.24), 170px);margin:0 auto">${btSpicPic(parts, "100%")}</div>`, opts.map(o => btSpicSet(o, "92%")), 0, { raw:true, prompt:"Bu resim <b>hangi şekillerden</b> yapılmış?", say:"Bu resim hangi şekillerden yapılmış?", replay: pre, btAns: "s" + k, btOpts: opts.map(btSpicSig) })); }
    else { let others = shuffleArray(havuz.filter(x => x !== k && btSpicSig(BT_SPIC[x]) !== sg0)).slice(0, K - 1); if(others.length < K - 1) others = others.concat(shuffleArray(Object.keys(BT_SPIC).filter(x => x !== k && others.indexOf(x) < 0 && btSpicSig(BT_SPIC[x]) !== sg0))).slice(0, K - 1);
      out.push(qzMake(`<div style="width:min(44vw, calc(var(--zaIH,100vh) * 0.24), 170px);margin:0 auto">${btSpicSet(parts, "100%")}</div>`, [k].concat(others).map(x => btSpicPic(BT_SPIC[x], "92%")), 0, { raw:true, prompt:"Bu şekillerle <b>hangi resim</b> yapılır?", say:"Bu şekillerle hangi resim yapılır?", replay: pre, btAns: "r" + k })); } });
  return shuffleArray(out); }
/* Haritada Kesişim (okul öncesinde yok) */
const BT_STR_H = [["Kırmızı Sokak ile","#AD0003"], ["Mavi Sokak ile","#2E6FD8"], ["Yeşil Sokak ile","#0C6E4E"], ["Sarı Sokak ile","#F5B700"]];   /* 2026-12-14 e: renk körlüğünde ayırt edilen renkler kuralı (sokak renkleri) */
const BT_STR_V = [["Yıldız Caddesi'nin","star"], ["Kalp Caddesi'nin","heart"], ["Ay Caddesi'nin","moon"], ["Ev Caddesi'nin","house"]];
function btMapTrials(){ const t = yzT(), n = [3, 4, 4][t], N = YZ_N(), out = [], seen = new Set(), H = shuffleArray(BT_STR_H.slice()).slice(0, n), V = shuffleArray(BT_STR_V.slice()).slice(0, n);
  for(let g = 0; g < 300 && out.length < N; g++){ const r = Math.floor(Math.random() * n), c = Math.floor(Math.random() * n); let ans = r * n + c, say = `${H[r][0]} ${V[c][0]} kesiştiği köşe`;
    if(t === 2){ const mv = randomItem([[0, 1, "bir sağındaki"], [0, -1, "bir solundaki"], [1, 0, "bir altındaki"], [-1, 0, "bir üstündeki"]]), r2 = r + mv[0], c2 = c + mv[1]; if(r2 < 0 || c2 < 0 || r2 >= n || c2 >= n) continue; ans = r2 * n + c2; say = `${H[r][0]} ${V[c][0]} kesiştiği köşenin ${mv[2]} köşe`; }
    if(seen.has(ans + say)) continue; seen.add(ans + say); out.push({ n, H, V, ans, prompt: `${say}: <b>dokun</b>`, say: `${say}. Oraya dokun.` }); }
  return out; }
/* KURAL (Haritada Kesişim köşe büyüklüğü, 2026-12-03; Eş Zamanlı İşlemleme denetimi): köşe dokunma alanı sokak aralığının %80'i (en çok 46 px) — önceden %70'ti, küçük telefonda yatayda 4 × 4 haritada köşeler 29 px kalıyordu */
function btMapRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), n = tr.n, Hh = yzFit(isLs, H), M = Math.floor(Math.max(200, Math.min((isLs ? W * 0.6 : W) - 16, isLs ? Hh - 10 : Hh - 80, 360 * tabletScale()))), pad = 44, sp = (M - pad - 20) / (n - 1);
  const X = (c) => pad + c * sp, Y = (r) => pad + r * sp; let svg = "";
  tr.V.forEach((v, c) => { svg += `<path d="M${X(c)} ${pad - 10}V${M - 6}" stroke="#C9D2DB" stroke-width="12" stroke-linecap="round"/><path d="${elPathD(elShape(v[1], X(c), 16, 11), true)}" fill="#7D8A96" stroke="#1F3A5C" stroke-width="1.5"/>`; });
  tr.H.forEach((h, r) => { svg += `<path d="M${pad - 10} ${Y(r)}H${M - 6}" stroke="${h[1]}" stroke-width="10" stroke-linecap="round" opacity=".85"/><rect x="2" y="${Y(r) - 9}" width="24" height="18" rx="4" fill="${h[1]}"/>`; });
  const d = Math.min(46, sp * .8), dotsHtml = [...Array(n * n).keys()].map(i => { const r = Math.floor(i / n), c = i % n, mk = btMk(st, i, tr); return `<div class="wm-pic${mk}" data-mt="${i}" style="position:absolute;left:${X(c) - d / 2}px;top:${Y(r) - d / 2}px;width:${d}px;height:${d}px;border-radius:50%;padding:0;${mk ? "" : "background:rgba(255,255,255,.9)"}"></div>`; }).join("");
  const map = `<div style="position:relative;width:${M}px;height:${M}px;margin:0 auto;background:#EAF6E8;border-radius:14px;flex:0 0 auto"><svg width="${M}" height="${M}" style="position:absolute;left:0;top:0">${svg}</svg>${dotsHtml}</div>`;
  const info = st.phase === "fb" ? (st.pick === tr.ans ? "<b>Buldun!</b>" : "Doğrusu yeşil olan") : "Sokaklar renkli, caddelerin başında işaret var";
  return { info, body: dots + btAskBody(isLs, W, btAskQ(tr), map) }; }

/* ===================== PARÇA–BÜTÜN ===================== */
/* Fotoğraf parçaları: aynı resimden kare parçalar (CSS arka plan konumu) — resimler Sıra ve Zaman ve Bütüncül paketlerinden; kişi yüzü ya da tek renk zemin ağırlıklı resimler kullanılmaz */
const BT_PHOTOS = ["kale_bitti","ucurtma_2","balik_3","ayicik_2","dans","sabah","b_market","b_itfaiye","b_hastane","b_okul","kk_ust_on","kk_on_ic","sulama","r8","r6","act_ilkbahar","act_sonbahar","dg_balon","film","yolculuk"];
const btPhotoSrc = (k) => btSrc(k) || szSrc(k);
/* KURAL (parça imzaları resimle birlikte, 2026-12-18 f): BT_PHOTOS'taki bir resim yenilenince (3B çizgi film takımları) imzası da aynı sürümde yeniden hesaplanır; eski imza kalırsa düz parça sorulur, Eksik Parça'da iki doğru çıkabilir. Test: py:resim_turev */
/* KURAL (parça imzaları, 2026-11-30): her fotoğrafın 2 × 2, 3 × 3 ve 4 × 4 parçaları için ortalama renk ve ayrıntı (renk sapması) önceden hesaplandı. Boşluk ve büyüteç parçası ayrıntılı parçalardan seçilir (düz gökyüzü, duvar olmaz);
   Resmin Eksik Parçası'nda çeldirici parçalar doğru parçadan belirgin farklıdır — iki seçenek birbirine çok benzemez (tek doğru cevap) */
const BT_SIG = {"kale_bitti":{"2":[[150,165,168,77],[109,190,227,50],[207,163,126,62],[238,178,103,37]],"3":[[154,146,129,82],[105,185,232,50],[117,193,225,46],[180,163,157,71],[166,181,174,67],[172,182,165,68],[204,161,125,63],[243,175,97,29],[244,179,97,29]],"4":[[158,142,108,83],[137,157,171,75],[111,199,253,18],[128,199,221,46],[140,169,184,68],[165,191,208,60],[106,179,211,63],[92,181,221,49],[219,166,131,58],[191,164,140,66],[233,171,91,42],[232,183,120,42],[176,163,140,68],[241,157,93,37],[242,176,96,31],[247,183,103,23]]},"ucurtma_2":{"2":[[143,173,184,74],[104,190,225,51],[227,185,137,50],[229,201,157,39]],"3":[[146,159,156,78],[117,193,237,46],[127,191,206,58],[164,166,169,74],[155,196,209,57],[128,194,221,50],[244,190,124,30],[250,195,129,22],[250,198,133,19]],"4":[[138,172,176,75],[121,174,206,66],[90,194,253,15],[136,191,201,64],[131,162,173,77],[181,183,180,68],[97,190,233,49],[92,185,211,50],[219,177,142,59],[198,184,169,61],[212,205,183,42],[205,205,188,45],[243,188,120,28],[246,189,119,27],[250,196,127,18],[250,198,131,19]]},"balik_3":{"2":[[146,141,92,75],[96,178,183,56],[148,159,112,75],[108,173,193,58]],"3":[[135,107,47,66],[117,178,164,71],[95,183,213,49],[171,171,115,67],[120,166,161,68],[90,174,181,53],[124,153,103,75],[177,167,118,67],[90,166,200,49]],"4":[[120,101,41,60],[134,156,103,77],[103,187,223,55],[102,190,240,38],[147,142,92,70],[183,166,131,69],[95,172,131,52],[83,161,137,47],[129,164,125,74],[174,152,129,71],[87,184,219,47],[97,183,219,51],[120,161,95,76],[167,159,98,71],[176,164,128,60],[72,161,204,37]]},"ayicik_2":{"2":[[173,122,91,72],[144,146,163,67],[143,132,149,72],[174,148,149,60]],"3":[[195,139,98,67],[139,107,100,71],[164,181,188,59],[116,106,116,72],[169,128,118,71],[105,106,144,60],[170,154,165,66],[184,162,168,57],[183,151,144,55]],"4":[[215,160,115,55],[158,103,76,72],[107,119,154,57],[198,214,193,47],[173,140,112,71],[148,86,59,69],[147,118,120,70],[122,132,186,48],[102,107,143,65],[68,71,103,63],[202,172,163,63],[126,111,125,68],[204,179,176,50],[199,171,173,42],[193,168,173,31],[175,142,135,51]]},"dans":{"2":[[183,174,176,92],[234,238,244,48],[193,196,204,86],[213,195,181,83]],"3":[[212,195,187,88],[192,169,161,87],[254,254,254,0],[216,222,233,64],[117,143,185,89],[247,247,245,34],[228,226,227,62],[180,171,168,93],[207,176,151,86]],"4":[[226,219,216,75],[169,118,89,83],[235,232,233,53],[254,254,254,0],[232,238,246,48],[104,119,155,75],[193,211,234,71],[252,253,254,9],[244,244,245,40],[88,101,130,87],[202,201,209,79],[240,239,235,46],[244,241,240,31],[198,196,200,82],[185,161,139,94],[226,179,141,79]]},"sabah":{"2":[[224,161,123,54],[207,123,111,67],[152,146,73,60],[145,144,71,64]],"3":[[250,174,148,23],[221,143,146,59],[211,119,135,60],[144,136,63,61],[168,148,103,72],[185,131,75,66],[156,150,62,53],[160,148,82,62],[141,142,37,54]],"4":[[249,168,167,17],[245,161,169,25],[225,128,143,59],[218,141,163,50],[196,167,71,55],[207,150,87,66],[185,137,83,69],[199,85,54,55],[120,127,45,50],[164,155,104,70],[129,138,130,72],[177,152,73,61],[154,153,60,51],[169,147,83,56],[149,144,45,50],[126,143,38,50]]},"b_market":{"2":[[222,111,90,69],[218,113,92,69],[192,158,119,63],[208,175,150,62]],"3":[[229,104,88,67],[234,97,76,60],[236,110,89,63],[184,138,96,64],[167,132,117,70],[186,140,97,67],[199,152,112,64],[223,191,171,45],[229,190,168,50]],"4":[[233,116,108,72],[237,99,87,64],[236,88,74,55],[235,103,88,63],[210,111,69,58],[207,119,96,73],[206,121,95,70],[197,140,110,72],[164,141,82,63],[171,143,96,65],[173,155,136,63],[193,136,72,61],[203,161,135,58],[227,185,162,42],[231,201,191,32],[235,209,201,34]]},"b_itfaiye":{"2":[[225,143,122,79],[220,151,123,76],[211,150,120,69],[189,148,132,79]],"3":[[236,158,150,81],[230,157,131,74],[222,142,119,76],[206,134,98,70],[200,125,96,78],[192,132,99,76],[207,152,123,69],[200,153,136,74],[209,179,164,67]],"4":[[247,205,200,66],[237,143,129,76],[228,174,154,75],[220,161,142,77],[204,99,74,63],[213,122,83,67],[218,145,107,71],[215,122,88,69],[217,156,111,65],[204,122,94,72],[149,88,77,76],[179,126,95,74],[201,158,125,69],[219,163,148,62],[203,182,171,65],[225,198,186,53]]},"b_hastane":{"2":[[211,170,169,79],[207,168,168,82],[179,171,153,69],[181,179,167,70]],"3":[[237,173,169,72],[210,160,154,82],[231,190,185,76],[159,176,181,62],[163,131,134,79],[157,156,158,75],[191,172,132,69],[202,200,192,51],[200,191,174,66]],"4":[[240,193,193,70],[231,172,166,77],[228,164,156,80],[248,208,204,62],[187,166,162,75],[186,151,157,77],[171,135,147,81],[182,164,164,78],[156,173,172,66],[162,147,142,68],[114,134,131,64],[157,169,146,74],[184,171,124,71],[214,195,175,55],[234,212,203,32],[218,201,189,57]]},"b_okul":{"2":[[221,148,126,71],[226,164,133,66],[202,177,135,58],[208,186,161,57]],"3":[[238,153,137,68],[233,153,128,67],[236,142,119,66],[198,159,118,61],[187,154,121,62],[202,185,139,57],[196,179,135,62],[221,196,177,41],[219,199,175,53]],"4":[[241,182,171,64],[236,162,149,69],[237,151,133,67],[241,160,144,67],[209,114,83,57],[200,135,100,65],[214,185,139,56],[211,160,114,62],[208,184,129,51],[187,148,99,55],[184,148,128,58],[180,171,116,65],[198,182,143,61],[214,194,172,51],[233,210,197,27],[236,216,205,27]]},"kk_ust_on":{"2":[[190,148,106,52],[211,166,129,38],[151,126,114,53],[173,124,112,64]],"3":[[175,159,124,54],[212,154,110,51],[213,172,142,24],[191,133,91,42],[220,146,80,34],[210,157,112,31],[105,112,134,51],[165,112,101,64],[145,123,146,67]],"4":[[156,149,103,57],[209,168,146,36],[212,162,119,49],[212,174,147,22],[191,152,123,47],[206,122,53,40],[216,161,116,45],[205,165,136,24],[180,134,101,43],[212,139,72,23],[232,145,79,18],[201,153,113,41],[77,106,152,42],[135,126,130,54],[148,66,80,70],[111,131,178,51]]},"kk_on_ic":{"2":[[188,135,101,62],[201,151,101,64],[122,114,125,65],[131,137,157,64]],"3":[[173,134,107,64],[214,136,104,64],[181,154,97,66],[138,116,111,57],[214,144,80,55],[159,145,142,58],[97,114,153,60],[170,132,106,68],[96,134,190,52]],"4":[[152,127,113,68],[195,140,117,65],[202,147,127,69],[166,156,88,68],[198,149,117,43],[209,123,56,50],[224,137,63,52],[211,164,127,44],[63,101,156,44],[193,119,59,43],[199,139,86,52],[76,136,209,36],[97,121,168,57],[135,117,119,69],[133,133,149,68],[114,140,184,57]]},"sulama":{"2":[[214,182,160,81],[252,248,247,29],[137,170,203,80],[226,203,175,76]],"3":[[215,185,166,84],[215,185,162,84],[254,254,254,0],[215,206,202,61],[174,215,235,68],[239,219,200,68],[121,146,185,82],[205,213,221,70],[227,183,140,77]],"4":[[218,200,189,83],[173,116,76,75],[245,239,235,48],[254,254,254,0],[249,227,213,42],[214,184,162,72],[254,252,251,15],[254,249,248,22],[184,190,208,69],[78,164,215,70],[205,211,196,78],[221,208,167,78],[142,160,189,83],[145,165,198,84],[237,197,174,69],[242,194,162,69]]},"r8":{"2":[[131,108,92,78],[135,159,117,68],[162,89,73,66],[196,109,92,68]],"3":[[126,110,73,76],[139,124,92,75],[142,187,141,63],[171,102,70,72],[89,82,120,71],[165,159,104,54],[163,105,82,60],[203,76,66,58],[206,100,92,69]],"4":[[112,115,75,77],[120,81,67,66],[121,146,94,72],[145,198,161,62],[174,129,84,74],[119,109,140,78],[143,130,102,64],[131,160,110,56],[191,123,55,65],[113,55,86,68],[155,106,102,73],[182,164,124,55],[133,107,95,55],[210,71,58,45],[230,68,51,36],[215,97,91,70]]},"r6":{"2":[[167,153,124,73],[168,141,131,77],[134,132,147,79],[169,154,151,74]],"3":[[180,190,150,65],[150,104,82,72],[153,153,159,79],[149,131,116,71],[111,103,140,77],[151,141,149,68],[132,134,158,75],[202,174,138,71],[206,178,151,63]],"4":[[202,212,169,57],[135,126,97,71],[149,98,78,75],[157,168,185,71],[165,149,120,65],[165,124,108,71],[200,142,110,67],[165,158,149,69],[136,125,123,76],[68,84,151,69],[82,97,153,72],[127,128,157,62],[132,140,170,65],[200,181,143,72],[228,201,144,48],[240,191,152,47]]},"act_ilkbahar":{"2":[[173,130,88,76],[202,165,150,75],[161,136,73,68],[166,173,77,59]],"3":[[166,129,79,72],[204,177,140,75],[220,156,149,75],[168,108,85,75],[181,151,121,73],[169,161,128,71],[150,129,63,64],[153,166,51,53],[168,183,56,46]],"4":[[166,130,79,72],[185,155,104,71],[222,184,158,73],[230,162,159,73],[163,112,74,73],[178,123,94,81],[166,159,150,71],[191,156,134,70],[156,108,86,74],[190,143,107,69],[174,173,136,67],[177,170,70,61],[155,141,45,56],[142,153,55,60],[146,169,38,40],[166,178,64,48]]},"act_sonbahar":{"2":[[185,119,65,78],[200,159,136,77],[143,122,90,77],[182,140,58,61]],"3":[[176,107,44,70],[215,144,85,76],[222,160,141,73],[168,141,129,88],[169,133,93,76],[164,158,132,73],[130,111,72,70],[165,115,47,61],[191,143,43,47]],"4":[[174,101,26,59],[201,107,32,60],[221,157,114,77],[228,164,152,74],[190,145,112,84],[177,121,91,88],[165,149,132,73],[187,167,144,69],[143,131,129,83],[134,117,110,79],[169,147,91,70],[196,162,86,64],[138,119,65,67],[158,121,58,66],[179,113,26,45],[183,137,30,39]]},"dg_balon":{"2":[[200,163,113,60],[208,166,152,60],[198,149,110,55],[211,161,130,53]],"3":[[209,174,113,48],[202,139,107,66],[187,149,142,72],[193,158,104,50],[193,174,175,52],[230,198,173,33],[209,145,93,46],[199,155,125,56],[216,142,104,50]],"4":[[208,182,133,48],[180,125,89,61],[226,134,111,60],[192,166,154,65],[198,171,99,53],[213,173,129,62],[225,182,160,35],[190,182,183,47],[189,141,92,52],[177,153,148,58],[198,169,159,41],[233,194,144,46],[211,149,96,46],[217,152,105,53],[212,152,118,53],[202,128,101,52]]},"film":{"2":[[125,95,86,65],[180,121,95,60],[137,103,90,60],[138,99,98,69]],"3":[[137,106,106,65],[160,109,64,56],[188,136,100,58],[92,76,85,62],[165,106,100,71],[158,106,109,62],[133,95,87,49],[170,123,97,56],[104,84,83,69]],"4":[[135,112,128,67],[140,108,48,49],[175,120,92,53],[197,147,109,52],[91,77,102,55],[136,85,67,69],[155,93,69,68],[191,123,110,54],[129,96,65,66],[117,94,117,64],[176,127,134,60],[105,80,95,64],[152,107,99,45],[150,117,78,54],[197,127,100,52],[75,60,63,59]]},"yolculuk":{"2":[[139,103,87,59],[143,107,93,59],[133,85,109,52],[127,92,116,53]],"3":[[139,102,84,46],[122,118,122,55],[138,101,86,54],[167,98,93,65],[133,87,90,70],[136,112,118,66],[133,79,103,46],[119,84,109,43],[132,88,109,44]],"4":[[132,96,84,37],[119,96,96,35],[129,105,106,31],[127,92,80,51],[163,96,64,67],[142,123,106,77],[146,117,102,74],[170,113,85,66],[185,100,116,56],[104,89,116,57],[128,96,118,63],[116,108,130,57],[120,74,101,38],[123,78,103,40],[127,80,106,41],[136,85,111,42]]}};
const btDetail = (k, n, i) => { const s = BT_SIG[k] && BT_SIG[k][n]; return !s || s[i][3] >= 35; };
const btDiff = (k, n, i, k2, j) => { const a = BT_SIG[k] && BT_SIG[k][n] && BT_SIG[k][n][i], b = BT_SIG[k2] && BT_SIG[k2][n] && BT_SIG[k2][n][j]; if(!a || !b) return true; return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]) + Math.abs(a[3] - b[3]) >= 85; };
const btPhotos = () => BT_PHOTOS.filter(k => btPhotoSrc(k));
const btPiece = (k, n, i, extra) => `<div style="width:100%;height:100%;background-image:url('${btPhotoSrc(k)}');background-size:${n * 100}% ${n * 100}%;background-position:${n > 1 ? (i % n) / (n - 1) * 100 : 0}% ${n > 1 ? Math.floor(i / n) / (n - 1) * 100 : 0}%;border-radius:6px;${extra || ""}"></div>`;

/* --- Yakın Çekim: bir resmin çok yakından çekilmiş küçük bir parçası; hangi resmin parçası? Zor'da parça daha küçük ve seçenekler aynı türden (binalar, hikâyeler) --- */
const BT_ZOOM_GRP = [["b_market","b_itfaiye","b_hastane","b_okul"], ["kale_bitti","ucurtma_2","balik_3","ayicik_2","dans","dg_balon"], ["kk_ust_on","kk_on_ic"], ["sabah","sulama","act_ilkbahar","act_sonbahar","r8","r6","film","yolculuk"]];
function btZoomTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 3, 3][t] : [3, 4, 4][t], n = pre ? [2, 3, 3][t] : [3, 3, 4][t], N = YZ_N(), out = [], sig = new Set(), P = btPhotos(); if(P.length < 6) return out;
  for(let g = 0; g < 300 && out.length < N; g++){ const k = randomItem(P), grp = BT_ZOOM_GRP.find(x => x.includes(k)) || [], i = Math.floor(Math.random() * n * n); const key = k + i; if(sig.has(key) || !btDetail(k, n, i)) continue;
    let pool = P.filter(x => x !== k); pool = t === 2 ? shuffleArray(pool.filter(x => grp.includes(x))).concat(shuffleArray(pool.filter(x => !grp.includes(x)))) : shuffleArray(pool); sig.add(key);
    const stim = `<div style="width:min(46vw, 170px);aspect-ratio:1/1;margin:0 auto;border:3px solid #1F3A5C;border-radius:50%;overflow:hidden;box-shadow:0 0 0 6px #9FD8E6">${btPiece(k, n, i, "border-radius:0")}</div>`;
    out.push(qzMake(stim, [k].concat(pool.slice(0, K - 1)).map(x => skImg(btPhotoSrc(x))), 0, { raw:true, prompt:"Büyüteçteki parça <b>hangi resimden</b>?", say:"Büyüteçteki parça hangi resimden?", replay: pre, btAns: k })); }
  return out; }

/* --- Resmin Eksik Parçası (Hangi Parça Uyar? mantığından uyarlama): resimden bir kare çıkarılmış; boşluğa uyan parçayı seç. Çeldiriciler aynı resmin başka yerlerinden; Zor'da komşu parçalar ve parçanın ayna görüntüsü --- */
function btPatchTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 3, 3][t] : [3, 4, 4][t], n = pre ? [2, 3, 3][t] : [3, 3, 4][t], N = YZ_N(), out = [], sig = new Set(), P = btPhotos(); if(P.length < 4) return out;
  for(let g = 0; g < 300 && out.length < N; g++){ const k = randomItem(P), i = Math.floor(Math.random() * n * n), key = k + i; if(sig.has(key) || !btDetail(k, n, i)) continue;
    const r = Math.floor(i / n), c = i % n, cells = Array.from({length: n * n}, (_, j) => j).filter(j => j !== i && btDiff(k, n, i, k, j)), near = cells.filter(j => Math.abs(Math.floor(j / n) - r) + Math.abs(j % n - c) === 1);
    let dis = (t === 2 ? shuffleArray(near).concat(shuffleArray(cells.filter(j => !near.includes(j)))) : shuffleArray(cells)).map(j => btPiece(k, n, j));
    if(t === 2 && !pre) dis = [btPiece(k, n, i, "transform:scaleX(-1)")].concat(dis);
    if(dis.length < K - 1) continue; sig.add(key);
    const grid = `<div style="display:grid;grid-template-columns:repeat(${n}, 1fr);grid-template-rows:repeat(${n}, 1fr);gap:0;width:min(62vw, 230px, max(calc(var(--zaIH,100vh) - 500px), calc(100vw - var(--zaIH,100vh))));aspect-ratio:1/1;margin:0 auto;border:3px solid #1F3A5C;border-radius:8px;overflow:hidden">${Array.from({length: n * n}, (_, j) => j === i ? `<div style="background:#fff;border:3px dashed #F5A524;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;color:#B35C00">?</div>` : btPiece(k, n, j, "border-radius:0")).join("")}</div>`;
    out.push(qzMake(grid, [btPiece(k, n, i)].concat(dis.slice(0, K - 1)), 0, { raw:true, prompt:"Boşluğa <b>hangi parça</b> uyar?", say:"Boşluğa hangi parça uyar?", replay: pre, btAns: k + i })); }
  return out; }

/* --- Parçanın Yeri: üstte resmin küçük hâli; altta boş ızgara. Gösterilen parçanın yerine dokun. Okul öncesi Kolay 2 × 2, okul sonrası Zor 4 × 4 --- */
/* KURAL (Parçanın Yeri okul öncesi Zor: resimli kareler, iki parça, 2026-12-30 d; kullanıcı: "zor seviyede ipucu görselli değil, dokuz karede beyaz. Bunun yerine kareler orta düzeydeki gibi resimli olsun ama zor seviyenin farkı olarak iki tane seçim yapsın her denemede"): okul öncesinde üç düzeyde de karelerde resmin soluk hâli görünür. Zor'da her denemede İKİ parça gösterilir; çocuk iki parçanın karesine de dokunur (sırası serbest). İlk doğru kare yeşil kalır ve üstteki parçası soluklaşır; ikinci doğruyla deneme biter. Yanlış kareye dokunuş hata sayılır, doğru kareler gösterilir. Aynı resim bir oyunda desteden gelir (art arda aynı resim gelmez). Okul sonrası değişmedi (beyaz kareler, tek parça) */
function btPlaceTrials(){ const t = yzT(), pre = isPre(), n = pre ? [2, 3, 3][t] : [3, 3, 4][t], cift = pre && t === 2, N = YZ_N(), out = [], sig = new Set(), P = btPhotos(); if(P.length < 4) return out; const pc = mkCycle(P);
  for(let g = 0; g < 400 && out.length < N; g++){ const k = pc(), i = Math.floor(Math.random() * n * n); if(!btDetail(k, n, i)) continue;
    if(cift){ const j = randomItem([...Array(n * n).keys()].filter(x => x !== i && btDetail(k, n, x))); if(j == null) continue; const key = k + Math.min(i, j) + "-" + Math.max(i, j); if(sig.has(key)) continue; sig.add(key); out.push({ k, n, ans: i, ans2: j, ghost: true }); continue; }
    const key = k + i; if(sig.has(key)) continue; sig.add(key); out.push({ k, n, ans: i, ghost: pre }); }
  return out; }
function btPlaceTap(i){ const st = mtState, tr = st.trials[st.ti]; if(st.phase !== "ask") return; if(tr.ans2 == null) return szPickTap(q => q.ans)(i);
  st.bulunan = (st.bulunanTi === st.ti && st.bulunan) || []; st.bulunanTi = st.ti; if(st.bulunan.indexOf(i) >= 0) return;
  if(i === tr.ans || i === tr.ans2){ st.bulunan.push(i); gameSfx("correct"); if(st.bulunan.length >= 2){ st.pick = i; st.phase = "fb"; renderMtBoard(); mtLater(NEW_MT.next, 700); } else renderMtBoard(); return; }
  st.pick = i; st.phase = "fb"; mtErr(); renderMtBoard(); mtLater(NEW_MT.next, 1600); }
function btPlaceRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), n = tr.n, Hh = yzFit(isLs, H), ref = Math.floor(Math.min(isLs ? Math.min(150, Hh * 0.42) : Math.min(120, Hh * 0.2), tr.ans2 != null ? (isLs ? 110 : (W - 44) / 3) : 999));   /* iki parçada üç kutu yan yana sığar */
  const G = Math.floor(Math.max(150, Math.min(isLs ? Hh - 10 : Hh - ref - 40, (isLs ? W * 0.55 : W) - 10, 320 * tabletScale()))), cs = Math.floor((G - (n - 1) * 3) / n);
  const cift = tr.ans2 != null, bul = (cift && st.bulunanTi === st.ti && st.bulunan) || [], hedef = cift ? [tr.ans, tr.ans2] : [tr.ans], tamam = st.phase === "fb" && (cift ? hedef.every(x => bul.indexOf(x) >= 0) : st.pick === tr.ans);
  const kutu = (x) => `<div data-btpar="${x}" style="width:${ref}px;height:${ref}px;border:3px solid #F5A524;border-radius:10px;padding:3px;box-sizing:border-box;background:#fff;${bul.indexOf(x) >= 0 ? "opacity:.35" : ""}">${btPiece(tr.k, n, x)}</div>`;
  const piece = cift ? `<div style="display:flex;gap:6px;justify-content:center">${hedef.map(kutu).join("")}</div>` : kutu(tr.ans);
  const mini = `<div style="width:${ref}px;height:${ref}px;border:2px solid var(--line);border-radius:10px;padding:3px;box-sizing:border-box;background:#fff">${skImg(btPhotoSrc(tr.k))}</div>`;
  const grid = `<div style="display:grid;grid-template-columns:repeat(${n}, ${cs}px);gap:3px;justify-content:center;position:relative">${Array.from({length: n * n}, (_, j) => { const acik = bul.indexOf(j) >= 0 || (st.phase === "fb" && hedef.indexOf(j) >= 0), mk = acik ? " ok" : st.phase === "fb" && j === st.pick ? " bad" : "";
    return `<div class="wm-pic${mk}" data-mt="${j}" style="width:${cs}px;height:${cs}px;padding:0;box-sizing:border-box;overflow:hidden;position:relative">${acik ? btPiece(tr.k, n, j) : tr.ghost ? btPiece(tr.k, n, j, "opacity:.22") : ""}</div>`; }).join("")}</div>`;
  const top = `<div style="display:flex;gap:12px;justify-content:center;align-items:center;margin:0 auto 8px"><div style="text-align:center"><div style="font-size:12px;font-weight:800;color:var(--ink-soft)">resim</div>${mini}</div><div style="text-align:center"><div style="font-size:12px;font-weight:800;color:#B35C00">${cift ? "bu iki parça" : "bu parça"}</div>${piece}</div></div>`;
  const info = st.phase === "fb" ? (tamam ? "<b>Buldun!</b>" : cift ? "Parçaların yeri yeşil olan kareler" : "Parçanın yeri yeşil olan kare") : cift ? (bul.length ? "Bir parça kaldı: <b>nereye</b> gelir?" : "İki parça <b>nereye</b> gelir? Karelerine dokun") : "Parça <b>nereye</b> gelir? O kareye dokun";
  return { info, body: dots + (isLs ? `<div style="display:flex;gap:16px;align-items:center;justify-content:center"><div style="display:flex;flex-direction:column;gap:6px">${top.replace("display:flex;gap:12px", "display:flex;flex-direction:column;gap:8px")}</div>${grid}</div>` : top + grid) }; }

/* ===================== YENİ SAYFALAR (resimsiz, 2026-11-30) ===================== */
/* KURAL (Eşzamanlı İşlemleme resimsiz sayfalar, 2026-11-30): beş sayfa çizimle kurulur, görsel paketi beklemez.
   Tablo ve bulmaca ızgaraları ekran yüksekliğine göre küçülür (Eksik Parça ile aynı ölçü: 375 × 667'de seçeneklerle birlikte sığar); her sorunun tek doğru cevabı vardır */
const BT_FIT = "min(62vw, 230px, max(calc(var(--zaIH,100vh) - 500px), calc(100vw - var(--zaIH,100vh))))";
const btCell = (inner, st) => `<div style="display:flex;align-items:center;justify-content:center;padding:8%;box-sizing:border-box;min-width:0;min-height:0;${st || ""}">${inner}</div>`;
const btHole = () => btCell(`<b style="font-size:22px;font-weight:900;color:#B35C00">?</b>`, "background:#FFF4E0;box-shadow:inset 0 0 0 3px #F5A524");
const btShp = (s, c) => `<svg viewBox="0 0 100 100" style="width:100%;height:100%;display:block"><path d="${BT_SH[s]}" fill="${BT_COLS[c]}" stroke="rgba(0,0,0,.35)" stroke-width="3" stroke-linejoin="round"/></svg>`;
const btShpOut = (s) => `<svg viewBox="0 0 100 100" style="width:100%;height:100%;display:block"><path d="${BT_SH[s]}" fill="none" stroke="#1F3A5C" stroke-width="8" stroke-linejoin="round"/></svg>`;

/* --- Çift Özellikli Tablo (← Sınıflama Tablosu): satırlar renk, sütunlar şekil. Boş karenin şeklini ve rengini birlikte bul.
   Kolay ve Orta'da satır ve sütun başlıkları görünür; Zor'da başlık yoktur, kural satır ve sütundaki şekillerden çıkarılır. Zor'da çeldiriciler rengi ya da şekli tutan seçeneklerdir --- */
const BT_TAB = { pre:{ r:[2, 2, 3], c:[2, 3, 3], k:[2, 3, 3] }, post:{ r:[3, 3, 4], c:[3, 4, 4], k:[3, 4, 4] } };
function btTabTrials(){ const t = yzT(), c = BT_TAB[isPre() ? "pre" : "post"], R = c.r[t], C = c.c[t], K = c.k[t], hd = t < 2, N = YZ_N(), out = [], sig = new Set(), SH = Object.keys(BT_SH);
  for(let g = 0; g < 300 && out.length < N; g++){ const cols = shuffleArray([0, 1, 2, 3]).slice(0, R), shs = shuffleArray(SH.slice()).slice(0, C), hr = Math.floor(Math.random() * R), hc = Math.floor(Math.random() * C);
    const key = cols.join() + shs.join() + hr + hc; if(sig.has(key)) continue; sig.add(key);
    const rs = shs[hc], rc = cols[hr], near = [], far = [];
    SH.forEach(s => [0, 1, 2, 3].forEach(k => { if(s === rs && k === rc) return; (s === rs || k === rc ? near : far).push([s, k]); }));
    const dis = (t === 0 ? shuffleArray(far).concat(shuffleArray(near)) : t === 1 ? shuffleArray(near.concat(far)) : shuffleArray(near)).slice(0, K - 1);
    const A = hd ? C + 1 : C, B = hd ? R + 1 : R, head = "background:#EEF2F6";
    let h = `<div style="display:grid;grid-template-columns:repeat(${A}, 1fr);grid-template-rows:repeat(${B}, 1fr);width:${BT_FIT};aspect-ratio:${A}/${B};max-height:${BT_FIT};margin:0 auto;gap:2px;background:#C9D3DD;border:3px solid #1F3A5C;border-radius:8px;overflow:hidden">`;
    if(hd){ h += btCell("", head); shs.forEach(s => h += btCell(btShpOut(s), head)); }
    cols.forEach((k, r) => { if(hd) h += btCell(`<span style="display:block;width:72%;aspect-ratio:1/1;border-radius:50%;background:${BT_COLS[k]};border:2px solid rgba(0,0,0,.25)"></span>`, head);
      shs.forEach((s, cc) => h += r === hr && cc === hc ? btHole() : btCell(btShp(s, k), "background:#fff")); });
    h += `</div>`;
    const q = hd ? "Tabloda <b>?</b> yerine hangisi gelir?" : "Satırlara ve sütunlara bak. <b>?</b> yerine hangisi gelir?";
    out.push(qzMake(h, [[rs, rc]].concat(dis).map(([s, k]) => btShape(s, k, "80%")), 0, { raw:true, prompt: q, say: q.replace(/<[^>]+>/g, "").replace("?", "soru işaretinin"), replay: isPre(), btAns: rs + rc })); }
  return out; }

/* --- Satır–Sütun Bulmacası (← Resimli Sudoku): her satırda ve her sütunda her şekil bir kez. Okul öncesi 3 × 3, okul sonrası 4 × 4.
   Kolay: satıra bakmak yeter. Orta: satırda iki boş kare var, sütuna da bakılır. Zor: satır da sütun da tek başına yetmez, ikisi birlikte cevabı verir --- */
/* KURAL (Satır–Sütun Bulmacası kademeli, 2026-12-30 d; kullanıcı: "Satır sütun bulmacası okul öncesine göre zor. Basitleştirelim. Okul sonrasını ona göre planlayalım"): okul öncesinde Başlangıç 2 × 2 tahtadır (iki şekil, bir boş kare: satırdaki öteki şekle bakmak yeter, iki seçenek); Orta 3 × 3 tahtada yalnız soru karesi boştur (satıra bakmak yeter, üç seçenek); Zor 3 × 3 tahtada satırda iki boş kare vardır (sütuna da bakılır). Önceden üç düzey de 3 × 3'tü ve Zor'da satır da sütun da tek başına yetmiyordu. Okul sonrası bir basamak aşağıdan başlar: Başlangıç 3 × 3 (satır + sütun birlikte), Orta 4 × 4 (satırda iki boş kare), Zor 4 × 4 (beş boş kare, satır + sütun birlikte). n: tahta boyu, bl: boş kare sayısı, m: düşünme biçimi (0 satır yeter · 1 satırda iki boş, sütun gerekir · 2 satır da sütun da tek başına yetmez) */
const BT_SUD = { pre:{ n:[2, 3, 3], bl:[1, 1, 2], m:[0, 0, 1] }, post:{ n:[3, 4, 4], bl:[3, 3, 5], m:[2, 1, 2] } }, BT_SUDC = { daire:0, kare:1, ucgen:2, yildiz:3 };
function btSudTrials(){ const t = yzT(), c = BT_SUD[isPre() ? "pre" : "post"], n = c.n[t], M = c.m[t], N = YZ_N(), out = [], sig = new Set(), I = Array.from({length: n * n}, (_, i) => i);
  for(let g = 0; g < 500 && out.length < N; g++){ const sym = shuffleArray(Object.keys(BT_SH)).slice(0, n), rp = shuffleArray(I.slice(0, n)), cp = shuffleArray(I.slice(0, n));
    const L = I.map(i => sym[(rp[Math.floor(i / n)] + cp[i % n]) % n]), h = Math.floor(Math.random() * n * n), hr = Math.floor(h / n), hc = h % n;
    const oth = shuffleArray(I.filter(i => i !== h)), inR = oth.filter(i => Math.floor(i / n) === hr), inC = oth.filter(i => i % n === hc), rest = oth.filter(i => Math.floor(i / n) !== hr && i % n !== hc);
    const bl = new Set([h]); if(M >= 1) bl.add(inR[0]); if(M === 2) bl.add(inC[0]); rest.forEach(i => { if(bl.size < c.bl[t]) bl.add(i); });
    const rowG = new Set(I.filter(i => Math.floor(i / n) === hr && !bl.has(i)).map(i => L[i])), colG = new Set(I.filter(i => i % n === hc && !bl.has(i)).map(i => L[i])), uni = new Set([...rowG, ...colG]);
    if(uni.size !== n - 1) continue; if(M === 0 && rowG.size !== n - 1) continue; if(M >= 1 && rowG.size >= n - 1) continue; if(M === 2 && colG.size >= n - 1) continue;   /* tek doğru cevap ve seviyenin istediği düşünme */
    const key = L.join() + [...bl].join(); if(sig.has(key)) continue; sig.add(key);
    const grid = `<div style="display:grid;grid-template-columns:repeat(${n}, 1fr);grid-template-rows:repeat(${n}, 1fr);width:${BT_FIT};aspect-ratio:1/1;margin:0 auto;gap:2px;background:#9AA9B8;border:3px solid #1F3A5C;border-radius:8px;overflow:hidden">${I.map(i => i === h ? btHole() : bl.has(i) ? btCell("", "background:#fff") : btCell(btShp(L[i], BT_SUDC[L[i]]), "background:#fff")).join("")}</div>`;
    const q = "Her satırda ve her sütunda her şekil <b>bir kez</b> var. <b>?</b> yerine hangisi gelir?";
    out.push(qzMake(grid, [L[h]].concat(sym.filter(s => s !== L[h])).map(s => btShape(s, BT_SUDC[s], "80%")), 0, { raw:true, prompt: q, say: "Her satırda ve her sütunda her şekil bir kez var. Soru işaretinin yerine hangisi gelir?", replay: isPre(), btAns: L[h] })); }
  return out; }

/* --- Şekil Birleştir (← Şekil Toplama): saydam kartlar üst üste konur; birleşince oluşan deseni bul. Okul sonrası Zor'da üç kart.
   Çeldiriciler: bir karesi kaymış, bir karesi eksik, bir kartı aynalanmış ya da renkleri yer değiştirmiş desen --- */
const BT_CMB = { pre:{ n:[3, 3, 3], f:[1, 2, 2], k:[2, 3, 3], nc:[2, 2, 2] }, post:{ n:[3, 4, 4], f:[2, 3, 3], k:[3, 4, 4], nc:[2, 2, 3] } };
function btCmbTrials(){ const t = yzT(), c = BT_CMB[isPre() ? "pre" : "post"], n = c.n[t], f = c.f[t], K = c.k[t], nc = c.nc[t], N = YZ_N(), out = [], sig = new Set(), keyOf = (a) => a.join();
  for(let g = 0; g < 400 && out.length < N; g++){ const cells = shuffleArray(Array.from({length: n * n}, (_, i) => i)), col = shuffleArray([0, 1, 2, 3]).slice(0, nc);
    const cards = Array.from({length: nc}, (_, j) => cells.slice(j * f, j * f + f)), mk = (pairs) => { const a = Array(n * n).fill(-1); pairs.forEach(([i, k]) => a[i] = k); return a; };
    const cardArr = cards.map((cs, j) => mk(cs.map(i => [i, col[j]]))), U = mk(cards.flatMap((cs, j) => cs.map(i => [i, col[j]]))); if(sig.has(keyOf(U))) continue;
    if(cardArr.some(a => keyOf(btFlipH(n, a)) === keyOf(a))) continue;   /* aynalanınca değişmeyen kart çeldirici üretmez */
    const filled = U.map((v, i) => v >= 0 ? i : -1).filter(i => i >= 0), empty = U.map((v, i) => v < 0 ? i : -1).filter(i => i >= 0), cand = [];
    for(let z = 0; z < 24; z++){ const a = U.slice(), r = z % 4;
      if(r === 0){ const i = randomItem(filled), e = randomItem(empty); a[e] = a[i]; a[i] = -1; }
      else if(r === 1){ const j = Math.floor(Math.random() * nc); cards[j].forEach(i => a[i] = -1); btFlipH(n, cardArr[j]).forEach((v, i) => { if(v >= 0) a[i] = v; }); }
      else if(r === 2){ if(isPre() || t === 0) continue; const j = Math.floor(Math.random() * nc), j2 = (j + 1) % nc; cards[j].forEach(i => a[i] = col[j2]); cards[j2].forEach(i => a[i] = col[j]); }
      else { a[randomItem(filled)] = -1; }
      cand.push(a); }
    const dis = shuffleArray(Array.from(new Map(cand.filter(a => keyOf(a) !== keyOf(U)).map(a => [keyOf(a), a])).values())).slice(0, K - 1); if(dis.length < K - 1) continue; sig.add(keyOf(U));
    const sz = nc === 3 ? "max(58px, min(76px, calc((100vw - var(--zaIH,100vh)) / 6)))" : "max(76px, min(96px, calc((100vw - var(--zaIH,100vh)) / 4.5)))", op = `<b style="font-size:24px;font-weight:900;color:#1F3A5C">`;
    const stim = `<div style="display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:nowrap">${cardArr.map(a => `<div style="width:${sz};height:${sz};flex:0 0 auto">${btGridSvg(n, a)}</div>`).join(`${op}+</b>`)}${op}=</b><div style="width:${sz};height:${sz};flex:0 0 auto;border:3px dashed #9FD8E6;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;color:#5FA8C8;box-sizing:border-box">?</div></div>`;
    const q = "Saydam kartlar <b>üst üste</b> konunca hangi desen olur?";
    out.push(qzMake(stim, [U].concat(dis).map(a => btGridSvg(n, a, "88%")), 0, { raw:true, prompt: q, say: "Saydam kartlar üst üste konunca hangi desen olur?", replay: isPre(), btAns: keyOf(U) })); }
  return out; }

/* --- Denge Zinciri (okul öncesinde yok): terazilerde aynı büyüklükte renkli kutular; ağır olan taraf aşağı iner. Teraziler karışık sırada ve yönde.
   Kolay: iki terazi, üç kutu. Orta: üç terazi, dört kutu. Zor: "X'ten hafif ama Y'den ağır" — iki teraziyi birlikte düşünmek gerekir --- */
const BT_BAL = { n:[3, 4, 4], mode:["ext","ext","mid"] }, BT_BOXN = ["kırmızı kutu","mavi kutu","sarı kutu","yeşil kutu"], BT_BOXA = ["kırmızı kutudan","mavi kutudan","sarı kutudan","yeşil kutudan"];
const btBox = (k, sz) => `<svg viewBox="0 0 40 40" style="width:${sz};height:${sz};display:block;margin:auto"><rect x="4" y="6" width="32" height="30" rx="4" fill="${BT_COLS[k]}" stroke="rgba(0,0,0,.4)" stroke-width="2.5"/><path d="M4 14H36" stroke="rgba(0,0,0,.25)" stroke-width="2"/></svg>`;
function btScale(l, r, tilt){ const a = tilt * 11 * Math.PI / 180, dx = 44 * Math.cos(a), dy = 44 * Math.sin(a), lx = 60 - dx, ly = 34 - dy, rx = 60 + dx, ry = 34 + dy;
  const pan = (x, y, k) => `<path d="M${x} ${y}L${x - 17} ${y + 22}M${x} ${y}L${x + 17} ${y + 22}" stroke="#5B6B7A" stroke-width="1.6"/><rect x="${x - 12}" y="${y - 1}" width="24" height="23" rx="3" fill="${BT_COLS[k]}" stroke="rgba(0,0,0,.4)" stroke-width="1.8"/><path d="M${x - 21} ${y + 22}H${x + 21}Q${x + 18} ${y + 30} ${x} ${y + 30}Q${x - 18} ${y + 30} ${x - 21} ${y + 22}Z" fill="#B0BEC5" stroke="#5B6B7A" stroke-width="1.6"/>`;
  return `<svg viewBox="-6 8 132 88" style="width:100%;height:auto;display:block"><path d="M60 34L49 88H71Z" fill="#8D6E63"/><rect x="36" y="86" width="48" height="7" rx="3" fill="#6D4C41"/>${pan(lx, ly, l)}${pan(rx, ry, r)}<line x1="${lx}" y1="${ly}" x2="${rx}" y2="${ry}" stroke="#6D4C41" stroke-width="4.5" stroke-linecap="round"/><circle cx="60" cy="34" r="4.5" fill="#FFC21A" stroke="#6D4C41" stroke-width="1.5"/></svg>`; }
function btBalTrials(){ const t = yzT(), n = BT_BAL.n[t], mode = BT_BAL.mode[t], N = YZ_N(), out = [], sig = new Set();
  for(let g = 0; g < 300 && out.length < N; g++){ const cols = shuffleArray([0, 1, 2, 3]).slice(0, n);   /* cols[0] en ağır … cols[n - 1] en hafif */
    const sc = shuffleArray(Array.from({length: n - 1}, (_, i) => [cols[i], cols[i + 1]])).map(([hv, lt]) => Math.random() < 0.5 ? [hv, lt, -1] : [lt, hv, 1]);
    let q, ans; if(mode === "ext"){ const hv = Math.random() < 0.5; ans = hv ? cols[0] : cols[n - 1]; q = `En <b>${hv ? "ağır" : "hafif"}</b> kutu hangisi?`; }
    else { const j = 1 + Math.floor(Math.random() * (n - 2)); ans = cols[j]; q = `<b>${szCap(BT_BOXA[cols[j - 1]])} hafif</b> ama <b>${BT_BOXA[cols[j + 1]]} ağır</b> olan kutu hangisi?`; }
    const key = cols.join() + q; if(sig.has(key)) continue; sig.add(key);
    const stim = `<div style="display:flex;justify-content:center;align-items:flex-end;gap:6px;max-width:470px;margin:0 auto">${sc.map(([l, r, tl]) => `<div style="flex:1 1 0;min-width:0;max-width:150px">${btScale(l, r, tl)}</div>`).join("")}</div>`;
    out.push(qzMake(stim, [ans].concat(cols.filter(k => k !== ans)).map(k => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px">${btBox(k, "52px")}<b style="font-size:14px">${BT_BOXN[k].split(" ")[0]}</b></div>`), 0, { raw:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: true, btAns: ans })); }
  return out; }

/* --- Kutunun Açınımı (okul öncesinde yok): altı renkli kareden oluşan kâğıt katlanıp kutu yapılır. Kolay: haç biçimli açınım (dört kare yan yana), yıldızlı yüzün karşısındaki renk.
   Orta: her türlü açınım. Zor: dört kâğıttan hangisi katlanınca kutu olur? Açınımlar katlama hesabıyla denetlenir (altı yüz ayrı yöne bakmalı) --- */
const BT_COL6 = BT_COLS.concat(["#8E44AD","#F28C28"]), BT_CN6 = BT_CN.concat(["mor","turuncu"]);
function btFold(cs){ const id = new Map(cs.map((c, i) => [c[0] + "," + c[1], i])), neg = (v) => v.map(a => -a), res = Array(cs.length).fill(null), st = [{ i:0, n:[0, 0, -1], x:[1, 0, 0], y:[0, 1, 0] }]; res[0] = st[0];
  while(st.length){ const s = st.pop(), [cx, cy] = cs[s.i];
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const j = id.get((cx + dx) + "," + (cy + dy)); if(j === undefined || res[j]) return;
      const o = dx === 1 ? { n:s.x, x:neg(s.n), y:s.y } : dx === -1 ? { n:neg(s.x), x:s.n, y:s.y } : dy === 1 ? { n:s.y, x:s.x, y:neg(s.n) } : { n:neg(s.y), x:s.x, y:s.n };
      o.i = j; res[j] = o; st.push(o); }); }
  const ns = res.map(r => r.n.join()); return new Set(ns).size === cs.length ? ns : null; }
function btHexo(){ const cs = [[0, 0]], has = (x, y) => cs.some(c => c[0] === x && c[1] === y);
  while(cs.length < 6){ const [x, y] = randomItem(cs), [dx, dy] = randomItem([[1, 0], [-1, 0], [0, 1], [0, -1]]); if(!has(x + dx, y + dy)) cs.push([x + dx, y + dy]); }
  const mx = Math.min(...cs.map(c => c[0])), my = Math.min(...cs.map(c => c[1])), m = cs.map(c => [c[0] - mx, c[1] - my]); return { cs: m, w: Math.max(...m.map(c => c[0])) + 1, h: Math.max(...m.map(c => c[1])) + 1 }; }
const btBlock = (cs) => cs.some(([x, y]) => [[1, 0], [0, 1], [1, 1]].every(([a, b]) => cs.some(c => c[0] === x + a && c[1] === y + b)));
function btNetSvg(net, fill, star, sz){ const u = 20; return `<svg viewBox="-2 -2 ${net.w * u + 4} ${net.h * u + 4}" style="width:${sz};height:${sz};display:block;margin:auto">${net.cs.map(([x, y], i) => `<rect x="${x * u}" y="${y * u}" width="${u}" height="${u}" fill="${fill ? fill[i] : "#CFE8F3"}" stroke="#1F3A5C" stroke-width="1.6"/>${i === star ? `<text x="${x * u + u / 2}" y="${y * u + u / 2 + 5}" text-anchor="middle" font-size="15" font-weight="900" fill="#fff" stroke="#1F3A5C" stroke-width=".8">★</text>` : ""}`).join("")}</svg>`; }
function btNetTrials(){ const t = yzT(), K = [3, 4, 4][t], N = YZ_N(), out = [], sig = new Set();
  for(let g = 0; g < 600 && out.length < N; g++){
    if(t < 2){ let net; if(t === 0){ const a = Math.floor(Math.random() * 4), b = Math.floor(Math.random() * 4); net = { cs: [[a, 0], [0, 1], [1, 1], [2, 1], [3, 1], [b, 2]], w: 4, h: 3 }; }
      else { net = btHexo(); if(net.w > 4 || net.h > 4) continue; }
      const ns = btFold(net.cs); if(!ns) continue;
      const cl = shuffleArray([0, 1, 2, 3, 4, 5]), s = Math.floor(Math.random() * 6), opp = ns.indexOf(ns[s].split(",").map(v => String(-v)).join(",")); if(opp < 0) continue;
      const key = net.cs.join("|") + s; if(sig.has(key)) continue; sig.add(key);
      const dis = shuffleArray([0, 1, 2, 3, 4, 5].filter(i => i !== s && i !== opp)).slice(0, K - 1), sw = (i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><span style="display:block;width:46px;height:46px;border-radius:8px;background:${BT_COL6[cl[i]]};border:3px solid rgba(0,0,0,.25)"></span><b style="font-size:14px">${BT_CN6[cl[i]]}</b></div>`;
      const q = `Kâğıt katlanıp kutu olunca <b>★ olan ${BT_CN6[cl[s]]}</b> yüzün <b>karşısına</b> hangi renk gelir?`;
      out.push(qzMake(`<div style="width:min(54vw, 170px);margin:0 auto">${btNetSvg(net, net.cs.map((_, i) => BT_COL6[cl[i]]), s, "100%")}</div>`, [opp].concat(dis).map(sw), 0, { raw:true, prompt: q, say: q.replace(/<[^>]+>/g, "").replace("★ olan ", "yıldızlı "), replay: true, btAns: BT_CN6[cl[opp]] })); }
    else { let ok = null; const bad = [];
      for(let z = 0; z < 200 && (!ok || bad.length < K - 1); z++){ const net = btHexo(); if(net.w > 4 || net.h > 4) continue; const v = !!btFold(net.cs);
        if(v && !ok) ok = net; else if(!v && bad.length < K - 1 && (bad.length === 0 || !btBlock(net.cs) || Math.random() < 0.3) && !bad.some(b => b.cs.join("|") === net.cs.join("|"))) bad.push(net); }
      if(!ok || bad.length < K - 1) continue; const key = ok.cs.join("|"); if(sig.has(key)) continue; sig.add(key);
      const q = "Hangi kâğıt katlanınca <b>kapalı bir kutu</b> olur?";
      out.push(qzMake("", [ok].concat(bad).map(nt => btNetSvg(nt, null, -1, "86%")), 0, { prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: true, btAns: key })); } }
  return out; }

/* --- Sağ mı Sol mu? ve Arkasında Ne Var? (2026-12-01 f; kullanıcının gönderdiği takımlar) --- */
/* KURAL (Sağ mı Sol mu?, 2026-12-01 f): yalnız okul sonrası. Aynı çocuk önden ve arkadan, bir elinde elma, ötekinde top. Soru: "Çocuğun sağ / sol elinde ne var?" (resimli seçenek) ya da "Elma çocuğun hangi elinde?" (Sağ elinde / Sol elinde).
   Arkadan görünüşte çocuğun sağı ekranın sağıdır, önden görünüşte ters. Kolay'da yalnız arkadan, Orta'da önden ve arkadan; Kolay ve Orta'da "Çocuk sana dönük / arkasını dönmüş" yazar. Zor'da resimler aynalanarak da gelir (sağ ile sol yer değiştirir), yazı yoktur */
const BT_LR = [ { k:"sr_on_elma", on:true, sag:"elma" }, { k:"sr_ar_elma", on:false, sag:"elma" }, { k:"sr_on_top", on:true, sag:"top" }, { k:"sr_ar_top", on:false, sag:"top" } ];
const btLrImg = (k) => k === "top" && btSrc("sr_top") ? `<img src="${btSrc("sr_top")}" alt="" style="width:100%;height:100%;object-fit:contain;pointer-events:none">` : btObjImg(k);   /* top: çocuğun elindeki mavi topun kendisi */
function btLrTrials(){ const t = yzT(), N = YZ_N(), out = [], P = BT_LR.filter(x => btSrc(x.k)); if(P.length < 4 || !btObjSrc("elma") || !btObjSrc("top")) return out;
  const pool = []; P.forEach(x => { if(t === 0 && x.on) return; pool.push({ x, fl: false }); if(t === 2) pool.push({ x, fl: true }); });
  const kinds = shuffleArray(Array.from({length: N}, (_, i) => i % 2 ? "which" : "what")); let last = "";
  for(let i = 0; i < N; i++){ let it; for(let g = 0; g < 20; g++){ it = randomItem(pool); if(it.x.k + it.fl !== last) break; } last = it.x.k + it.fl;
    const { x, fl } = it, sag = fl ? (x.sag === "elma" ? "top" : "elma") : x.sag, sol = sag === "elma" ? "top" : "elma";
    const hint = t < 2 ? `<div style="font-size:13px;font-weight:700;color:var(--ink-soft);text-align:center;margin-top:3px">${x.on ? "Çocuk sana dönük" : "Çocuk arkasını dönmüş"}</div>` : "";
    const stim = `<div style="width:min(38vw, calc(var(--zaIH,100vh) * 0.21), 160px);margin:0 auto"><img src="${btSrc(x.k)}" alt="" draggable="false" style="width:100%;display:block;${fl ? "transform:scaleX(-1);" : ""}"></div>${hint}`;
    if(kinds[i] === "what"){ const side = Math.random() < .5 ? "sağ" : "sol", obj = side === "sağ" ? sag : sol;
      out.push(qzMake(stim, [obj, obj === "elma" ? "top" : "elma"].map(btLrImg), 0, { raw:true, prompt:`Çocuğun <b>${side}</b> elinde ne var?`, say:`Çocuğun ${side} elinde ne var?`, btAns: x.k + fl + side })); }
    else { const obj = Math.random() < .5 ? "elma" : "top", nm = obj === "elma" ? "Elma" : "Top";
      out.push(qzMake(stim, ["Sağ elinde", "Sol elinde"].map(s => `<b style="font-size:20px;line-height:1.2">${s}</b>`), obj === sag ? 0 : 1, { raw:true, text:true, prompt:`<b>${nm}</b> çocuğun hangi elinde?`, say:`${nm} çocuğun hangi elinde?`, btAns: x.k + fl + obj })); } }
  return out; }
/* KURAL (Arkasında Ne Var?, 2026-12-01 f): kutu–ayıcık–araba–masa–sandalye resimleri. "Kutunun arkasında kim saklanıyor?", "Arabanın arkasında / Kutunun önünde / Masanın önünde ne var?" (resimli seçenek);
   Orta / Zor'da tersine de sorulur: "Hangisinde ayıcık kutunun arkasında?" (sahne seçenekleri). Okul öncesi Kolay 2, sonra 3–4 seçenek */
const BT_BH_OBJ = (k) => k === "kutu" ? btSrc("ark_kutu") : k === "sandalye" ? btSrc("ark_sandalye") : btObjSrc(k);
const BT_BH_Q = [ ["ark_ayi_arka", "Kutunun <b>arkasında</b> kim saklanıyor?", "ayıcık", ["araba","top","bebek","sandalye"]], ["ark_araba_on", "Arabanın <b>arkasında</b> ne var?", "kutu", ["ayıcık","top","sandalye"]],
  ["ark_araba_on", "Kutunun <b>önünde</b> ne var?", "araba", ["ayıcık","top","bebek"]], ["ark_ayi_on", "Ayıcığın <b>arkasında</b> ne var?", "kutu", ["araba","top","sandalye"]],
  ["ark_ayi_on", "Masanın <b>önünde</b> ne var?", "sandalye", ["araba","top","bebek"]], ["ark_ayi_on", "Kutunun <b>önünde</b> ne var?", "ayıcık", ["araba","top","bebek"]] ];
const BT_BH_R = [ ["Hangisinde ayıcık kutunun <b>arkasında</b>?", "ark_ayi_arka", ["ark_ayi_on","ark_araba_on","ark_bos"]], ["Hangisinde ayıcık kutunun <b>önünde</b>?", "ark_ayi_on", ["ark_ayi_arka","ark_araba_on","ark_bos"]],
  ["Hangisinde araba kutunun <b>önünde</b>?", "ark_araba_on", ["ark_ayi_arka","ark_ayi_on","ark_bos"]] ];
function btBehindTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 3, 3][t] : [3, 4, 4][t], N = YZ_N(), out = [];
  if(!["ark_bos","ark_ayi_on","ark_ayi_arka","ark_araba_on","ark_kutu","ark_sandalye"].every(btSrc)) return out;
  const nR = pre ? [0, 1, 2][t] : [1, 2, 3][t], fw = shuffleArray(BT_BH_Q.slice()), rv = shuffleArray(BT_BH_R.slice()).slice(0, nR), sc = (k) => `<div style="width:min(64vw, calc(var(--zaIH,100vh) * 0.26), 250px);margin:0 auto;border:3px solid #1F3A5C;border-radius:14px;overflow:hidden;background:#fff"><img src="${btSrc(k)}" alt="" draggable="false" style="width:100%;display:block"></div>`;
  const img = (src) => `<img src="${src}" alt="" draggable="false" style="width:100%;height:100%;object-fit:contain;pointer-events:none">`;
  rv.forEach(([q, a, dis]) => { const o = [a].concat(shuffleArray(dis.slice()).slice(0, Math.min(K, 3) - 1)); out.push(qzMake("", o.map(k => img(btSrc(k))), 0, { raw:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: pre, btAns: "r" + a })); });
  for(let i = 0; out.length < N && i < fw.length; i++){ const [s, q, a, dis] = fw[i % fw.length], o = [a].concat(shuffleArray(dis.filter(k => BT_BH_OBJ(k))).slice(0, K - 1));
    out.push(qzMake(sc(s), o.map(k => img(BT_BH_OBJ(k))), 0, { raw:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: pre, btAns: s + a })); }
  return shuffleArray(out).slice(0, N); }

/* ===================== KAYIT ===================== */
const BT_QUIZ = { "bt-top": btTopTrials, "bt-mirror": btMirTrials, "bt-sets": btSetsTrials, "bt-graph": btGraphTrials, "bt-sentence": btSentTrials, "bt-zoom": btZoomTrials, "bt-patch": btPatchTrials, "bt-table": btTabTrials, "bt-sudoku": btSudTrials, "bt-combine": btCmbTrials, "bt-balance": btBalTrials, "bt-net": btNetTrials, "bt-parts": btPartsTrials, "bt-kroki": btKrokiTrials, "bt-shapes": btSpicTrials, "bt-lr": btLrTrials, "bt-behind": btBehindTrials };
Object.assign(QZ, Object.fromEntries(Object.entries(BT_QUIZ).map(([id, f]) => [id, () => f()])));
Object.assign(NEW_MT.build, Object.fromEntries(Object.entries(BT_QUIZ).map(([id, f]) => [id, () => { mtState = { kind:"quiz", qid:id, trials: f(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; }])));
Object.assign(NEW_MT.build, {
  "bt-tall": () => { mtState = { kind:"bttall", trials: btTallTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; },
  "bt-place": () => { mtState = { kind:"btplace", trials: btPlaceTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; },
  "bt-family": () => { mtState = { kind:"btfam", trials: btFamTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; },
  "bt-shelf": () => { mtState = { kind:"btshelf", trials: btShelfTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; },
  "bt-seat": () => { mtState = { kind:"btseat", trials: btSeatTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; },
  "bt-puzzle": () => { mtState = { kind:"btpuz", trials: btPuzTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; },
  "bt-map": () => { mtState = { kind:"btmap", trials: btMapTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; } });
["btshelf","btseat","btpuz","btmap"].forEach(k => { if(!NEW_MT_KINDS.includes(k)) NEW_MT_KINDS.push(k); });
{ const ask = () => { const st = mtState; st.phase = "ask"; st.pick = null; renderMtBoard(); qzSay(st.trials[st.ti]); };
  Object.assign(NEW_MT.start, { btshelf: ask, btseat: ask, btmap: ask, btpuz(){ const st = mtState; st.phase = "ask"; st.sel = null; st.ord = st.trials[st.ti].ord.slice(); renderMtBoard(); } });
  Object.assign(NEW_MT.tap, { btshelf: szPickTap(tr => tr.ans), btseat: szPickTap(tr => tr.ans), btmap: szPickTap(tr => tr.ans), btpuz: btPuzTap });
  Object.assign(SZ_RENDER, { btshelf: btShelfRender, btseat: btSeatRender, btpuz: btPuzRender, btmap: btMapRender }); }
["bttall","btfam","btplace"].forEach(k => { if(!NEW_MT_KINDS.includes(k)) NEW_MT_KINDS.push(k); });
["bt-tall","bt-family","bt-place"].forEach(id => { if(!MT_UNIQ_IDS.includes(id)) MT_UNIQ_IDS.push(id); });
Object.assign(NEW_MT.start, { btplace(){ const st = mtState; st.phase = "ask"; st.pick = null; renderMtBoard(); }, bttall(){ const st = mtState; st.phase = "ask"; st.pick = null; renderMtBoard(); qzSay(st.trials[st.ti]); }, btfam(){ const st = mtState; st.phase = "ask"; st.pick = null; renderMtBoard(); qzSay(st.trials[st.ti]); } });
Object.assign(NEW_MT.tap, { btplace: btPlaceTap, bttall: szPickTap(tr => tr.ans), btfam: szPickTap(tr => tr.ans) });
Object.assign(SZ_RENDER, { btplace: btPlaceRender, bttall: btTallRender, btfam: btFamRender });

const BT_EX = [ ["bt-top", "Üstten Görünüş", "Üstten Bak", 7], ["bt-mirror", "Ayna Görüntüsü", "Aynaya Bak", 8], ["bt-tall", "En Uzun Kim?", "Boyları Karşılaştır", 8],
  ["bt-family", "Aile Ağacı", "Ağacı Oku", 9, true], ["bt-sets", "Kesişen Kümeler", "Halkalara Yerleştir", 8], ["bt-graph", "Resim Grafiği", "Grafiği Oku", 9], ["bt-sentence", "Cümleye Uyan Resim", "Cümleyi Resimle", 8], ["bt-zoom", "Yakın Çekim", "Parçayı Tanı", 7], ["bt-patch", "Resmin Eksik Parçası", "Boşluğu Doldur", 8], ["bt-place", "Parçanın Yeri", "Yerini Bul", 8],
  ["bt-table", "Çift Özellikli Tablo", "Tabloyu Tamamla", 8], ["bt-sudoku", "Satır–Sütun Bulmacası", "Boşluğu Bul", 9], ["bt-combine", "Şekil Birleştir", "Kartları Birleştir", 8], ["bt-balance", "Denge Zinciri", "Terazileri Oku", 9, true], ["bt-net", "Kutunun Açınımı", "Kutuyu Katla", 9, true],
  ["bt-parts", "Parçalardan Ne Olur?", "Parçaları Birleştir", 7], ["bt-kroki", "Kroki Eşle", "Krokiyi Bul", 9],
  ["bt-shelf", "Söylenen Yere Koy", "Rafa Koy", 8], ["bt-seat", "Oturma Planı", "Yerini Bul", 9], ["bt-puzzle", "Fotoğraf Yapbozu", "Parçaları Değiştir", 12], ["bt-shapes", "Şekillerden Resim", "Şekilleri Bul", 8], ["bt-map", "Haritada Kesişim", "Köşeyi Bul", 8, true],
  ["bt-lr", "Sağ mı Sol mu?", "Hangi Elinde?", 7, true], ["bt-behind", "Arkasında Ne Var?", "Önü mü Arkası mı?", 7] ];   /* 2026-12-01 e: resim beklemeyen 5 sayfa */   /* 2026-12-01 b: resimler geldi */
BT_EX.forEach(([id, label, st, sf, postOnly]) => { if(EXERCISES.some(e => e.id === id)) return;
  EXERCISES.push({ id, readingLevel: postOnly ? ["post"] : ["pre","post"], label, isMt: true, attrs: [], speedFactor: sf,   /* yeni çalışma (2026-11-30, Eşzamanlı İşlemleme) */
    isDone: () => !!mtState && mtState.phase === "done", randomItem: () => ({}), stages: [ { label: st, instruction: () => ``, example: () => `` } ] }); });
if(!CATEGORIES.some(c => c.id === BT_CAT)) CATEGORIES.push({
  id: BT_CAT, readingLevel:["pre","post"], label:"Eşzamanlı İşlemleme", sub:"Uzamsal İlişkiler · Parça–Bütün · İlişki Kurma", hidden: BT_HIDDEN,
  purpose:"Birçok bilgiyi aynı anda bir bütün olarak kavrama becerisini çalıştırır: nesnelerin yerini ve görünüşünü zihinde döndürme, parçalardan bütünü kurma, kişi, nesne ve sayılar arasındaki ilişkileri tek bakışta görme.",
  color:"#7E57C2", group:"Bütüncül Düşünme",
  exerciseIds:["bt-top","bt-shelf","bt-zoom","bt-behind","bt-table","bt-map","bt-kroki","bt-puzzle","bt-tall","bt-patch","bt-net","bt-mirror","bt-sudoku","bt-sentence","bt-lr","bt-seat","bt-parts","bt-shapes","bt-combine","bt-sets","bt-place","bt-balance","bt-family","bt-graph"],
  exerciseGroups:[["Uzamsal İlişkiler", ["bt-top","bt-net","bt-lr","bt-mirror","bt-sentence","bt-kroki","bt-behind","bt-shelf","bt-seat"]], ["Parça–Bütün", ["bt-zoom","bt-patch","bt-combine","bt-place","bt-parts","bt-puzzle","bt-shapes"]], ["İlişki Kurma", ["bt-map","bt-table","bt-tall","bt-sudoku","bt-sets","bt-balance","bt-family","bt-graph"]]] });
CATEGORY_IMPACT[BT_CAT] = { good:"Bir resmin ya da durumun bütününü tek bakışta kavrar; nesnelerin farklı yönlerden görünüşünü ve kişiler, nesneler arasındaki ilişkileri kolayca kurar.",
  watch:"Parçalardan bütünü kurmakta, bir nesneyi zihninde döndürmekte ya da birden çok ilişkiyi aynı anda akılda tutmakta zorlanabilir." };
DEV_REASON[BT_CAT] = "Bilgileri bir bütün olarak kavramayı destekler";
const _btCatIcon0 = categoryIconSVG;
categoryIconSVG = function(id, color){ if(id === BT_CAT){ const s = `stroke="${color}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"`;   /* KURAL (Eşzamanlı İşlemleme simgesi, 2026-11-30): iç içe geçmiş iki halka ve ortada bütün — çizgi simge */
  return `<svg viewBox="0 0 100 100"><circle cx="38" cy="50" r="26" ${s} fill="${color}22"/><circle cx="62" cy="50" r="26" ${s}/><circle cx="50" cy="50" r="7" fill="${color}"/></svg>`; } return _btCatIcon0(id, color); };

Object.assign(INSTR_SHORT, {
  "bt-top":    [() => Q("Büyük resimde bir nesne var. Soruyu dinle: bu nesneyi üstten ya da yandan görsek nasıl görünür? Doğru resme dokun.")],   /* 30-c: soru yönergenin içinde okunur (kaydı var); oyun sürerken yeniden okunmaz */
  "bt-mirror": [() => Q("Soldaki desen aynaya bakıyor. Aynada nasıl görünür? Aynadaki görüntüyü bul ve ona dokun.")],
  "bt-tall":   [() => Q(isPre() ? "Çocuklar yan yana duruyor. Soruyu dinle; boylarına bak ve doğru çocuğa dokun." : "Çocukların boylarına bak ya da cümleleri oku. Soruyu cevaplayan çocuğa dokun.")],
  "bt-family": [() => Q("Bu bir aile ağacı: en üstte dede ile nine, ortada çocukları ve eşleri, en altta torunlar. Soruyu oku ve ağaçta doğru kişiye dokun.")],
  "bt-sets":   [() => Q(isPre() ? (yzT() < 2 ? "Halkanın bir kuralı var. İçindeki şekillere bak: halkaya girecek şekli bul ve ona dokun." : "İki halka var: biri bir renk, diğeri bir şekil için. Soruyu dinle; halkalara uyan şekli bul ve ona dokun.") : "İki halka var: biri bir renk, diğeri bir şekil için. Ortaları ikisine birden uyanlar içindir. Soruyu oku ve doğru cevaba dokun.")],
  "bt-sentence": [() => Q(isPre() ? "Cümleyi dinle: kedi ve top nerede? Cümleye uyan resme dokun." : "Cümleyi oku: kedi ve top nerede? Cümleye uyan resme dokun.")],
  "bt-zoom":   [() => Q("Büyüteçte bir resmin küçük bir parçası var. Bu parça hangi resimden? Doğru resme dokun.")],
  "bt-patch":  [() => Q("Resimden bir kare çıkarılmış. Boşluğa uyan parçayı bul ve ona dokun.")],
  "bt-place":  [() => Q(isPre() && yzT() === 2 ? "Üstte resim ve iki parçası var. Parçalar resmin neresinden? Alttaki ızgarada iki parçanın karesine de dokun." : "Üstte resim ve bir parçası var. Parça resmin neresinden? Alttaki ızgarada doğru kareye dokun.")],
  "bt-graph":  [() => Q("Grafikte her resim bir oyuncak. Satırlardaki resimleri say, soruyu dinle ve doğru cevaba dokun.")],
  "bt-table":  [() => Q("Tabloda her satırın bir rengi, her sütunun bir şekli var. Boş kareye hangi şekil, hangi renkte gelir? Ona dokun.")],
  "bt-sudoku": [() => Q("Her satırda ve her sütunda her şekil bir kez olur. Soru işaretinin yerine gelen şekli bul ve ona dokun.")],
  "bt-combine":[() => Q("Kartlar saydam. Üst üste konunca renkli kareler birleşir. Oluşan deseni bul ve ona dokun.")],
  "bt-balance":[() => Q("Kutular aynı büyüklükte. Terazide ağır olan taraf aşağı iner. Terazilere bak, soruyu oku ve doğru kutuya dokun.")],
  "bt-net":    [() => Q("Kâğıt kenarlarından katlanıp kutu yapılıyor. Soruyu oku; katlanınca neyin nereye geleceğini düşün ve doğru cevaba dokun.")],
  "bt-parts":  [() => Q("Parçalara bak: birleşince ne olur? Bazen de tersi sorulur: bu, hangi parçalardan yapılır? Doğru resme dokun.")],
  "bt-shelf":  [() => Q(isPre() ? "Elindeki eşyayı söylenen yere koyacaksın. Cümleyi dinle: hangi eşyanın üstü ya da altı? O boş rafa dokun." : "Elindeki eşyayı söylenen yere koyacaksın. Cümleyi dinle: hangi eşyanın üstü, altı, sağı ya da solu? O boş rafa dokun.")],   /* KURAL (Söylenen Yere Koy yönergesi, 2026-12-03; Eş Zamanlı İşlemleme denetimi): okul öncesinde yalnız üst ve alt soruluyor; yönerge "sağı ya da solu" demez */
  "bt-seat":   [() => Q("Aile bir sıraya oturuyor. İpucunu dinle; kişinin oturacağı boş yere dokun.")],
  "bt-puzzle": [() => Q("Resmin parçaları karışmış. Yeri yanlış olan bir parçaya, sonra gideceği yere dokun; ikisi yer değiştirir. Resim tamamlanınca biter.")],
  "bt-shapes": [() => Q("Resim şekillerden yapılmış. Hangi şekillerden yapıldığını bul; bazen de tersi sorulur: bu şekillerle hangi resim yapılır?")],
  "bt-map":    [() => Q("Haritada renkli sokaklar ve işaretli caddeler var. Söylenen sokakla caddenin kesiştiği köşeyi bul ve ona dokun.")],
  "bt-kroki":  [() => Q("Kroki, odanın yukarıdan bakılmış çizimidir. Yatak, dolap, masa, halı ve pencere nerede? Odanın resmine uyan krokiyi bul ve ona dokun.")],
  "bt-lr":     [() => Q("Çocuğa bak: sana mı dönük, arkasını mı dönmüş? Onun sağ elini ve sol elini bul. Sorulan elde ne olduğunu ya da nesnenin hangi elinde olduğunu seç.")],
  "bt-behind": [() => Q("Resme iyi bak: ne önde, ne arkada? Sorulana dokun.")] });
Object.assign(STRATEGIES, {
  "bt-top":[0, "Tepeden Bak", "Kuş olup tepeden baktığını düşün: neyi görürsün?"], "bt-mirror":[0, "Aynaya Yakın", "Aynaya yakın olan kareler aynada da aynaya yakın durur."],
  "bt-tall":[0, "Başlara Bak", "Ayaklar aynı yerde; başların yüksekliğine bak."], "bt-family":[0, "Çizgiyi İzle", "Çizgiler kimin kimin çocuğu olduğunu gösterir; parmağınla izle."],
  "bt-sets":[0, "İki Soru Sor", "Şekle iki soru sor: bu renk mi? Bu şekil mi?"], "bt-sentence":[0, "İki Şeye Bak", "Önce kedinin yerine, sonra topun yerine bak."], "bt-zoom":[0, "Renge ve Şekle Bak", "Parçadaki renkleri ve şekilleri resimlerde ara."], "bt-patch":[0, "Kenarları Eşle", "Boşluğun kenarındaki çizgiler parçada da devam etmeli."], "bt-place":[0, "Köşeden Başla", "Parça resmin üstünden mi, altından mı? Sağdan mı, soldan mı?"], "bt-graph":[0, "Satır Satır Say", "Her satırı parmağınla say, sonra karşılaştır."],
  "bt-table":[0, "Satıra ve Sütuna Bak", "Satır rengini, sütun şeklini söyler; ikisini birleştir."], "bt-sudoku":[0, "Eksik Olanı Ara", "Satırda ve sütunda hangi şekiller var? Olmayanı bul."], "bt-combine":[0, "Kare Kare Bak", "Her kartın renkli karelerini tek tek seçeneğe taşı."], "bt-balance":[0, "Aşağıdaki Ağır", "Her terazide aşağı inen kutu daha ağır; bir sıra kur."], "bt-net":[0, "Bir Kare Atla", "Yan yana dizide, aradaki karenin öbür yanındaki kare karşıya gelir."],
  "bt-shelf":[0, "Önce Eşyayı Bul", "Önce söylenen eşyayı rafta bul, sonra yanına bak."], "bt-seat":[0, "Kimin Yanında?", "Önce ipucundaki kişiyi bul; yanında boş yer var mı?"],
  "bt-puzzle":[0, "Köşelerden Başla", "Önce köşe parçalarını yerine koy, sonra ortayı."], "bt-shapes":[0, "Say ve Bul", "Resimde kaç daire, kaç üçgen var? Say, sonra seçeneklerde ara."], "bt-map":[0, "Parmakla İzle", "Sokağı parmağınla izle, caddeyle buluştuğu yerde dur."],
  "bt-parts":[0, "Belirgin Parça", "Tekerlek, kanat, abajur gibi en belirgin parçayı bul; o hangi nesnede var?"], "bt-kroki":[0, "Yatağı Bul", "Önce yatağın sağda mı solda mı olduğuna bak, sonra pencereye."],
  "bt-lr":[0, "Onun Yerine Geç", "Kendini resimdeki çocuğun yerine koy: senin sağ elin hangi tarafta kalırdı?"], "bt-behind":[0, "Kim Kapatıyor?", "Öndeki şey arkadakinin bir kısmını kapatır; yarısı görünen arkadadır."] });
Object.assign(SZ_ICONS, {
  "bt-top": `<rect x="14" y="56" width="40" height="26" rx="5" fill="#E5484D" ${SZ_IC_S}/><circle cx="72" cy="36" r="18" fill="#9FD8E6" ${SZ_IC_S}/><path d="M72 18V8M66 12L72 6L78 12" fill="none" ${SZ_IC_S}/>`,
  "bt-mirror": `<rect x="12" y="24" width="30" height="52" rx="4" fill="#fff" ${SZ_IC_S}/><rect x="16" y="28" width="10" height="10" fill="#E5484D"/><rect x="47" y="16" width="6" height="68" rx="3" fill="#9FD8E6" ${SZ_IC_S}/><rect x="58" y="24" width="30" height="52" rx="4" fill="#fff" ${SZ_IC_S}/><rect x="74" y="28" width="10" height="10" fill="#E5484D"/>`,
  "bt-tall": `<rect x="14" y="54" width="14" height="30" rx="4" fill="#E5484D" ${SZ_IC_S}/><rect x="36" y="40" width="14" height="44" rx="4" fill="#F5B700" ${SZ_IC_S}/><rect x="58" y="26" width="14" height="58" rx="4" fill="#2E9E4F" ${SZ_IC_S}/><path d="M10 86H90" ${SZ_IC_S}/>`,
  "bt-family": `<circle cx="50" cy="20" r="9" fill="#F5B700" ${SZ_IC_S}/><circle cx="28" cy="52" r="9" fill="#9FD8E6" ${SZ_IC_S}/><circle cx="72" cy="52" r="9" fill="#9FD8E6" ${SZ_IC_S}/><circle cx="72" cy="82" r="8" fill="#FF8A80" ${SZ_IC_S}/><path d="M50 29V38H28V43M50 38H72V43M72 61V74" fill="none" ${SZ_IC_S}/>`,
  "bt-sets": `<circle cx="38" cy="50" r="26" fill="#E5484D33" ${SZ_IC_S}/><circle cx="62" cy="50" r="26" fill="#2F6FDE33" ${SZ_IC_S}/><circle cx="50" cy="50" r="6" fill="#2A2340"/>`,
  "bt-sentence": `<rect x="30" y="46" width="40" height="36" rx="4" fill="#D9A66B" ${SZ_IC_S}/><circle cx="50" cy="32" r="12" fill="#F29B3C" ${SZ_IC_S}/><circle cx="80" cy="74" r="9" fill="#E5484D" ${SZ_IC_S}/><path d="M12 20H44" ${SZ_IC_S} stroke-width="5"/>`,
  "bt-zoom": `<circle cx="42" cy="42" r="24" fill="#9FD8E6" ${SZ_IC_S}/><path d="M60 60L84 84" ${SZ_IC_S} stroke-width="9"/><circle cx="36" cy="38" r="6" fill="#E5484D"/>`,
  "bt-patch": `<rect x="14" y="14" width="72" height="72" rx="6" fill="#9FD8E6" ${SZ_IC_S}/><rect x="50" y="50" width="30" height="30" fill="#fff" ${SZ_IC_S} stroke-dasharray="5 4"/><text x="65" y="72" text-anchor="middle" font-size="20" font-weight="900" fill="#B35C00">?</text>`,
  "bt-place": `${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${16 + c * 23}" y="${16 + r * 23}" width="21" height="21" rx="3" fill="${r === 1 && c === 2 ? "#FFC21A" : "#fff"}" ${SZ_IC_S} stroke-width="2"/>`).join("")).join("")}`,
  "bt-table": `${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${16 + c * 23}" y="${16 + r * 23}" width="21" height="21" fill="${r === 0 || c === 0 ? "#EEF2F6" : r === 2 && c === 2 ? "#FFF4E0" : ["#E5484D","#2F6FDE"][r - 1]}" ${SZ_IC_S} stroke-width="2"/>`).join("")).join("")}<text x="73" y="81" text-anchor="middle" font-size="16" font-weight="900" fill="#B35C00">?</text>`,
  "bt-sudoku": `<rect x="14" y="14" width="72" height="72" rx="4" fill="#fff" ${SZ_IC_S}/><path d="M38 14V86M62 14V86M14 38H86M14 62H86" ${SZ_IC_S} stroke-width="2"/><circle cx="26" cy="26" r="8" fill="#E5484D"/><rect x="43" y="43" width="14" height="14" fill="#2F6FDE"/><path d="M74 66L82 80H66Z" fill="#F5B700"/>`,
  "bt-combine": `<rect x="10" y="22" width="34" height="34" rx="3" fill="#fff" ${SZ_IC_S}/><rect x="14" y="26" width="12" height="12" fill="#E5484D"/><rect x="56" y="44" width="34" height="34" rx="3" fill="#fff" ${SZ_IC_S}/><rect x="74" y="62" width="12" height="12" fill="#2F6FDE"/><path d="M50 40V60M40 50H60" ${SZ_IC_S} stroke-width="5"/>`,
  "bt-balance": `<path d="M50 30L42 84H58Z" fill="#8D6E63"/><path d="M16 38L84 24" ${SZ_IC_S} stroke-width="5"/><rect x="8" y="40" width="20" height="18" rx="2" fill="#E5484D" ${SZ_IC_S} stroke-width="2"/><rect x="72" y="26" width="20" height="18" rx="2" fill="#2F6FDE" ${SZ_IC_S} stroke-width="2"/>`,
  "bt-net": `${[[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]].map(([x, y], i) => `<rect x="${8 + x * 21}" y="${18 + y * 21}" width="21" height="21" fill="${["#E5484D","#2F6FDE","#F5B700","#2E9E4F","#8E44AD","#F28C28"][i]}" ${SZ_IC_S} stroke-width="2"/>`).join("")}`,
  "bt-parts": `<rect x="10" y="20" width="22" height="22" rx="3" fill="#F5B700" ${SZ_IC_S} stroke-width="2"/><circle cx="24" cy="66" r="12" fill="#2F6FDE" ${SZ_IC_S} stroke-width="2"/><path d="M42 50H56M50 44L56 50L50 56" fill="none" ${SZ_IC_S} stroke-width="4"/><rect x="62" y="30" width="28" height="22" rx="3" fill="#F5B700" ${SZ_IC_S} stroke-width="2"/><circle cx="68" cy="62" r="7" fill="#2F6FDE" ${SZ_IC_S} stroke-width="2"/><circle cx="84" cy="62" r="7" fill="#2F6FDE" ${SZ_IC_S} stroke-width="2"/>`,
  "bt-shelf": `<rect x="12" y="14" width="76" height="72" rx="4" fill="#E9D3B5" ${SZ_IC_S} stroke-width="3"/><path d="M12 50H88" ${SZ_IC_S} stroke-width="4"/><circle cx="32" cy="36" r="10" fill="#E5484D"/><rect x="56" y="58" width="20" height="20" rx="3" fill="none" stroke="#1E9E5A" stroke-width="4" stroke-dasharray="5 4"/>`,
  "bt-seat": `<rect x="8" y="58" width="84" height="10" rx="4" fill="#B98B5E"/><circle cx="24" cy="40" r="11" fill="#F5B700" ${SZ_IC_S} stroke-width="2"/><circle cx="76" cy="40" r="11" fill="#2E6FD8" ${SZ_IC_S} stroke-width="2"/><rect x="40" y="28" width="20" height="24" rx="4" fill="none" stroke="#1E9E5A" stroke-width="4" stroke-dasharray="5 4"/>`,
  "bt-puzzle": `<rect x="12" y="12" width="36" height="36" fill="#9FD5F5" ${SZ_IC_S} stroke-width="3"/><rect x="52" y="12" width="36" height="36" fill="#F5B700" ${SZ_IC_S} stroke-width="3"/><rect x="12" y="52" width="36" height="36" fill="#F5B700" ${SZ_IC_S} stroke-width="3"/><rect x="52" y="52" width="36" height="36" fill="#9FD5F5" ${SZ_IC_S} stroke-width="3"/><path d="M40 70Q70 70 70 40" fill="none" stroke="#E5484D" stroke-width="4"/>`,
  "bt-shapes": `<rect x="26" y="46" width="48" height="40" fill="#F5B700" ${SZ_IC_S} stroke-width="3"/><path d="M20 48L50 16L80 48Z" fill="#E5484D" ${SZ_IC_S} stroke-width="3"/><rect x="44" y="64" width="12" height="22" fill="#2E6FD8"/>`,
  "bt-map": `<rect x="8" y="8" width="84" height="84" rx="8" fill="#EAF6E8"/><path d="M8 36H92" stroke="#E5484D" stroke-width="7"/><path d="M8 66H92" stroke="#2E6FD8" stroke-width="7"/><path d="M36 8V92M66 8V92" stroke="#C9D2DB" stroke-width="8"/><circle cx="66" cy="36" r="9" fill="#fff" stroke="#1E9E5A" stroke-width="4"/>`,
  "bt-lr": `<circle cx="50" cy="26" r="12" fill="#F5C9A6" ${SZ_IC_S} stroke-width="2"/><rect x="36" y="40" width="28" height="30" rx="6" fill="#2E6FD8" ${SZ_IC_S} stroke-width="2"/><path d="M36 48L16 52M64 48L84 52" ${SZ_IC_S} stroke-width="5"/><circle cx="12" cy="52" r="8" fill="#E5484D"/><circle cx="88" cy="52" r="8" fill="#2E6FD8" ${SZ_IC_S} stroke-width="2"/><path d="M30 84H10M16 78L10 84L16 90M70 84H90M84 78L90 84L84 90" fill="none" ${SZ_IC_S} stroke-width="4"/>`,
  "bt-behind": `<circle cx="38" cy="30" r="9" fill="#B9793F"/><circle cx="62" cy="30" r="9" fill="#B9793F"/><circle cx="50" cy="38" r="15" fill="#B9793F"/><rect x="20" y="40" width="60" height="38" rx="3" fill="#F2A24A" ${SZ_IC_S} stroke-width="3"/><path d="M10 84H90" ${SZ_IC_S} stroke-width="5"/>`,
  "bt-kroki": `<path d="M12 84V16H88V84" fill="none" ${SZ_IC_S} stroke-width="5"/><rect x="58" y="20" width="24" height="34" rx="3" fill="#2F5FC4" ${SZ_IC_S} stroke-width="2"/><rect x="61" y="23" width="18" height="7" fill="#fff"/><rect x="18" y="20" width="22" height="10" fill="#F2EEE6" ${SZ_IC_S} stroke-width="2"/><rect x="30" y="58" width="30" height="20" rx="3" fill="#5B86D8" ${SZ_IC_S} stroke-width="2"/><path d="M12 36V56" stroke="#7FD0F5" stroke-width="6"/>`,
  "bt-graph": `<path d="M14 18V84H88" fill="none" ${SZ_IC_S}/>${[0, 1, 2].map(r => Array.from({length: [4, 2, 3][r]}, (_, i) => `<circle cx="${26 + i * 14}" cy="${30 + r * 20}" r="5" fill="${["#E5484D","#2F6FDE","#F5B700"][r]}" ${SZ_IC_S} stroke-width="2"/>`).join("")).join("")}`
});

/* --- Bilişsel Oyun: Tüm Oyunlar satırı ve Bütün Adası --- */
/* KURAL (Bütün Adası, 2026-11-30): Eşzamanlı İşlemleme alanının bütün dokunmalı çalışmaları Zaman Adası'ndan sonra; 36 yıldızda açılır; Tüm Oyunlar'da "Bütün Oyunları" satırı. Ada görseli gelene kadar ortak ada görseli (isl_base) */
const BT_ISL_IDS = ["bt-top","bt-shelf","bt-zoom","bt-behind","bt-table","bt-map","bt-kroki","bt-puzzle","bt-tall","bt-patch","bt-net","bt-mirror","bt-sudoku","bt-sentence","bt-lr","bt-seat","bt-parts","bt-shapes","bt-combine","bt-sets","bt-place","bt-balance","bt-family","bt-graph"];
if(!BT_HIDDEN && !GAME_ISLANDS.some(i => i.id === "butun")){ const zi = GAME_ISLANDS.findIndex(i => i.id === "zaman");
  GAME_ISLANDS.splice(zi >= 0 ? zi + 1 : GAME_ISLANDS.length, 0, { id:"butun", name:"Bütün Adası", color:"#C9B8EC", ids: BT_ISL_IDS }); }
PROG_UNLOCK.butun = 36;
ZA_AG_CATS.butun = ["Bütün Oyunları","Bütün"]; ZA_AG_TONE.butun = "#7E57C2"; ZA_AG_INK.butun = "#4A2C8A";
/* KURAL (Bütün Adası görseli, 2026-12-01 b; kullanıcının ürettiği 3B ada): görsel Eşzamanlı paketinde (BT_IMAGES.isl_butun, gökyüzü ayıklanmış, saydam); adalar onu gimg("isl_butun") ile alır, paket yüklenmemişse ortak ada görseli */
const _btGimg0 = gimg; gimg = function(n){ if(n === "isl_butun"){ const u = btSrc("isl_butun"); if(u) return u; } return _btGimg0(n); };
GAME_ISLAND_ICONS.butun = '<svg viewBox="0 0 24 24" fill="none" stroke="#4A2C8A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="12" r="6" fill="#E4DAF6"/><circle cx="15" cy="12" r="6"/></svg>';

/* ===================== DEĞERLENDİRME TURU: ŞEKİL BELLEĞİ ===================== */
/* KURAL (Eşzamanlı İşlemleme değerlendirme oyunu, 2026-11-30; kullanıcı kararı — her alana genel bilinen çalışmalardan, değerlendirme amaçlı sınırlı sorulu ayrı oyun):
   Şekil Belleği (CAS Şekil Belleği tarzında, kendi maddeleriyle). 3 × 3 noktalı zeminde çizgilerden bir şekil birkaç saniye gösterilir ve kapanır; sonra karmaşık çizimler gelir.
   Şekil, doğru çizimin içinde aynı yerde ve aynı yönde saklıdır (üstüne fazladan çizgiler eklenmiş); öteki çizimlerde şeklin bir çizgisi değişmiş ya da aynalanmış hâli saklıdır, asıl şekil hiçbirinde yoktur.
   Basamaklar: şekil 2 → 5 çizgi, fazladan çizgi 1 → 4, seçenek 2 → 4, bakma süresi 4–5 sn. Alıştırma sayfası değildir: Bilişsel Etkinlik'te ve oyunlarda görünmez */
const BT_FM_P = [[15, 15], [50, 15], [85, 15], [15, 50], [50, 50], [85, 50], [15, 85], [50, 85], [85, 85]];
const BT_FM_S = (() => { const out = []; for(let a = 0; a < 9; a++) for(let b = a + 1; b < 9; b++){ const dx = Math.abs(a % 3 - b % 3), dy = Math.abs(Math.floor(a / 3) - Math.floor(b / 3)); if(dx <= 1 && dy <= 1) out.push(a + "-" + b); } return out; })();   /* 20 kısa çizgi: yatay, dikey, çapraz */
const BT_FM = { pre:{ m:[2, 3, 3], x:[1, 2, 2], k:[2, 3, 4], ms:[4000, 4500, 5000] }, post:{ m:[3, 4, 5], x:[2, 3, 4], k:[4, 4, 4], ms:[4500, 5000, 5000] } };
const btFmEnds = (sg) => sg.split("-").map(Number), btFmTouch = (set, sg) => { const [a, b] = btFmEnds(sg); return set.some(x => { const [c, d] = btFmEnds(x); return a === c || a === d || b === c || b === d; }); };
const btFmFlip = (set) => set.map(sg => btFmEnds(sg).map(p => Math.floor(p / 3) * 3 + (2 - p % 3)).sort((u, v) => u - v).join("-"));
const btFmSvg = (set, sz) => `<svg viewBox="0 0 100 100" style="width:${sz};height:${sz};display:block;margin:auto">${BT_FM_P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#B8C4D0"/>`).join("")}${set.map(sg => { const [a, b] = btFmEnds(sg); return `<line x1="${BT_FM_P[a][0]}" y1="${BT_FM_P[a][1]}" x2="${BT_FM_P[b][0]}" y2="${BT_FM_P[b][1]}" stroke="#1F3A5C" stroke-width="6" stroke-linecap="round"/>`; }).join("")}</svg>`;
function btFmGrow(m, base){ const f = base ? base.slice() : [randomItem(BT_FM_S)]; for(let z = 0; z < 60 && f.length < m; z++){ const c = randomItem(BT_FM_S.filter(sg => !f.includes(sg) && btFmTouch(f, sg))); if(c) f.push(c); } return f.length === m ? f : null; }
function btFmTrials(){ const t = yzT(), c = BT_FM[isPre() ? "pre" : "post"], m = c.m[t], X = c.x[t], K = c.k[t], out = [], sig = new Set(), key = (a) => a.slice().sort().join(), has = (big, sm) => sm.every(sg => big.includes(sg));
  for(let g = 0; g < 400 && out.length < 12; g++){ const F = btFmGrow(m); if(!F) continue; const fk = key(F); if(sig.has(fk)) continue;
    const addX = (fig) => { const o = fig.slice(); for(let z = 0; z < 60 && o.length < fig.length + X; z++){ const cnd = BT_FM_S.filter(sg => !o.includes(sg) && (t === 0 || btFmTouch(o, sg))); const pick = randomItem(cnd); if(pick) o.push(pick); } return o; };
    const right = addX(F); if(right.length !== m + X) continue;
    const near = new Map(), fl = btFmFlip(F); if(key(fl) !== fk) near.set(key(fl), fl);
    for(let z = 0; z < 40; z++){ const i = Math.floor(Math.random() * m), rest = F.filter((_, j) => j !== i), alt = randomItem(BT_FM_S.filter(sg => !F.includes(sg) && btFmTouch(rest, sg))); if(!alt) continue; const v = rest.concat([alt]); if(key(v) !== fk) near.set(key(v), v); }
    const dis = []; for(const v of shuffleArray([...near.values()])){ if(dis.length >= K - 1) break; const o = addX(v); if(has(o, F) || o.length !== m + X) continue; if(dis.some(d => key(d) === key(o)) || key(o) === key(right)) continue; dis.push(o); }
    if(dis.length < K - 1) continue; sig.add(fk);
    out.push(qzMake("", [right].concat(dis).map(a => btFmSvg(a, "92%")), 0, { memo: `<div style="width:min(56vw, 190px);margin:0 auto" class="wm-card">${btFmSvg(F, "100%")}</div>`, memoMs: c.ms[t], prompt:"Gördüğün şekil <b>hangi çizimin içinde</b> saklı?", say:"Gördüğün şekil hangi çizimin içinde saklı?", replay:true, btAns: fk })); }
  return out; }
QZ["bt-figmem"] = () => btFmTrials();
if(!BT_HIDDEN && !PLACE_DOMS.some(d => d.k === "butun")){ PLACE_DOMS.push({ k:"butun", nm:"Eşzamanlı işlemleme", cats:[BT_CAT], kind:"qz", q:"bt-figmem" }); PLACE_TASK.butun = "şekil belleği"; }

/* ===================== TESTLER ===================== */
/* KURAL (testlerde Bütün Adası, 2026-11-30): Görsel Test'e Bütün Adası'nın oyunları da girer.
   Bütüncül Test planı (kullanıcı onaylı plan, 2026-11-29): 4 beceriden 7 beceriye — Dil, Sayı ve Sosyal eklenir. Dil (Söz ve Kavram adaları) şimdi eklendi (5 beceri);
   Sayı ve Sosyal, o alanlar açılınca eklenecek. Sıra ve Plan ile Eşzamanlı İşlemleme Bütüncül Test'e girmez (kendi testleri: Sıra ve Plan Testi, Görsel Test) */
(() => { const G = ZA_TESTS.find(t => t.id === "gorsel"); if(G && !BT_HIDDEN && !G.isl.includes("butun")) G.isl.push("butun");
  const B = ZA_TESTS.find(t => t.id === "butuncul"); if(B && !B.areas.some(a => a[0] === "Dil")){
    B.areas = B.areas.concat([["Dil",["soz","kavram"]]]);
    B.isl = [...new Set(B.areas.flatMap(a => a[1]))]; B.desc = "Beş beceriden sırayla oyunlar; genel puan ve beceri profili"; } })();
