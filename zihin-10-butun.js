/* Zihin Atölyesi — zihin-10-butun.js (11/11): Bütüncül Düşünme › Eşzamanlı İşlemleme alanı. En son yüklenir; zihin-9-zaman.js'teki yardımcıları (szLblPic, szCap, SZ_ICONS …) kullanır. */
/* KURAL (Eşzamanlı İşlemleme alanı, 2026-11-30; kullanıcı kararı — yeni alanlar planı, 2. alan): yeni üst başlık "Bütüncül Düşünme" altında tek alan; üç bölüm: Uzamsal İlişkiler · Parça–Bütün · İlişki Kurma.
   Hiçbir sayfası başka alanla ortak değildir. Hedef 24 sayfa. Alan yeterli sayfaya (en az 15, her bölümde en az 3) ulaşana kadar gizlidir (BT_HIDDEN): Bilişsel Etkinlik'te, Tüm Oyunlar'da ve adalarda görünmez.
   Resimler zihin-gorsel-8.js (BT_IMAGES). */
const BT_CAT = "eszamanli", BT_HIDDEN = false;   /* 2026-11-30 i sürümü: 15 sayfa (her bölümde en az 3) — alan açıldı; 2026-12-01 b: 17 sayfa (Parçalardan Ne Olur?, Kroki Eşle) */
const btSrc = (k) => { try{ return (typeof BT_IMAGES !== "undefined" && BT_IMAGES && BT_IMAGES[k]) || ""; }catch(e){ return ""; } };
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
    out.push(qzMake(btPic(from + o.k), [o].concat(dis).map(x => btPic(to + x.k)), 0, { stimBig:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: isPre(), btAns: o.k })); }
  return out; }

/* --- Ayna Görüntüsü: renkli karelerden desen ve yanında dikey ayna çizgisi; aynadaki görüntüyü seç. Çeldiriciler: desenin aynısı, baş aşağı hâli, ters dönmüşü (180°) --- */
const BT_COLS = ["#E5484D","#2F6FDE","#F5B700","#2E9E4F"];
const BT_MIR = { pre:{ n:[3, 3, 3], f:[3, 4, 5], k:[2, 3, 3] }, post:{ n:[3, 4, 4], f:[4, 6, 8], k:[3, 4, 4] } };
function btGridSvg(n, cells, sz){ const s = 100 / n; let r = `<rect x="0" y="0" width="100" height="100" fill="#fff" stroke="#1F3A5C" stroke-width="2.5"/>`;
  cells.forEach((col, i) => { if(col < 0) return; r += `<rect x="${(i % n) * s + 1.5}" y="${Math.floor(i / n) * s + 1.5}" width="${s - 3}" height="${s - 3}" rx="3" fill="${BT_COLS[col]}"/>`; });
  for(let i = 1; i < n; i++) r += `<path d="M${i * s} 0V100M0 ${i * s}H100" stroke="#C9D3DD" stroke-width="1"/>`;
  return `<svg viewBox="-2 -2 104 104" style="width:${sz || "100%"};height:${sz || "100%"};display:block;margin:auto">${r}</svg>`; }
const btFlipH = (n, c) => c.map((_, i) => c[Math.floor(i / n) * n + (n - 1 - i % n)]), btFlipV = (n, c) => c.map((_, i) => c[(n - 1 - Math.floor(i / n)) * n + i % n]);
function btMirTrials(){ const t = yzT(), c = BT_MIR[isPre() ? "pre" : "post"], n = c.n[t], F = c.f[t], K = c.k[t], N = YZ_N(), out = [], sig = new Set();
  for(let g = 0; g < 400 && out.length < N; g++){ const cells = Array(n * n).fill(-1), nc = isPre() && t === 0 ? 1 : t === 2 ? 3 : 2, cols = shuffleArray([0, 1, 2, 3]).slice(0, nc);
    shuffleArray(cells.map((_, i) => i)).slice(0, F).forEach((i, j) => cells[i] = cols[j % nc]);
    const m = btFlipH(n, cells), v = btFlipV(n, cells), r = btFlipV(n, m), keyOf = (a) => a.join(); if(keyOf(m) === keyOf(cells) || keyOf(v) === keyOf(m) || keyOf(r) === keyOf(m)) continue;   /* simetrik desenler elenir (tek doğru cevap) */
    const key = keyOf(cells); if(sig.has(key)) continue; sig.add(key);
    const dis = Array.from(new Map([cells, v, r].filter(a => keyOf(a) !== keyOf(m)).map(a => [keyOf(a), a])).values()).slice(0, K - 1); if(dis.length < K - 1) continue;
    const stim = `<div style="display:flex;align-items:center;justify-content:center;gap:10px"><div style="width:110px;height:110px">${btGridSvg(n, cells)}</div><div style="width:6px;height:120px;border-radius:3px;background:linear-gradient(180deg,#9FD8E6,#5FA8C8);box-shadow:0 0 0 2px #fff,0 0 0 4px #9FD8E6"></div><div style="width:110px;height:110px;border:3px dashed #9FD8E6;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900;color:#5FA8C8">?</div></div>`;
    out.push(qzMake(stim, [m].concat(dis).map(a => btGridSvg(n, a, "88%")), 0, { raw:true, prompt:"Desen aynaya bakıyor. <b>Aynadaki görüntü</b> hangisi?", say:"Desen aynaya bakıyor. Aynadaki görüntü hangisi?", replay: isPre(), btAns: keyOf(m) })); }
  return out; }

/* ===================== İLİŞKİ KURMA ===================== */
/* --- En Uzun Kim?: beş çocuk (Ali, Ayşe, Can, Elif, Mert) her soruda rastgele boylarla aynı zemine dizilir — boy, giysiden ya da addan tahmin edilemez.
   Okul öncesi: en uzun / en kısa, Zor'da "X'ten uzun ama Y'den kısa". Okul sonrası Zor: boylar gizli, sözel ilişkilerden çıkarım ("Ali Can'dan uzun, Can Elif'ten uzun …") --- */
const BT_KID = [ { k:"boy_ali", n:"Ali", abl:"Ali'den" }, { k:"boy_ayse", n:"Ayşe", abl:"Ayşe'den" }, { k:"boy_can", n:"Can", abl:"Can'dan" }, { k:"boy_elif", n:"Elif", abl:"Elif'ten" }, { k:"boy_mert", n:"Mert", abl:"Mert'ten" } ];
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
  const qh = tr.verbal ? 96 : 52, colW = Math.floor(Math.min(110 * tabletScale(), (W - 8 - (n - 1) * 8) / n)), maxH = Math.floor(Math.max(150, Math.min(Hh - qh - 30, colW * 3.3)));
  const cols = tr.kids.map((k, i) => { const mk = st.phase === "fb" ? (i === tr.ans ? " ok" : i === st.pick ? " bad" : "") : "", h = Math.round(maxH * tr.hs[i] / 100);
    return `<div class="wm-pic${mk}" data-mt="${i}" style="width:${colW}px;height:${maxH + 26}px;padding:2px;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;background:linear-gradient(180deg,#fff 0,#fff ${maxH - 6}px,#E9DCC8 ${maxH - 6}px)">${tr.verbal ? `<img src="${btSrc(k.k)}" alt="" style="height:${Math.round(maxH * 0.62)}px;width:auto;object-fit:contain;object-position:top;margin-bottom:auto;margin-top:6px">` : `<img src="${btSrc(k.k)}" alt="" style="height:${h}px;max-width:100%;object-fit:contain;object-position:bottom;display:block">`}<b style="font-size:14px;line-height:20px">${k.n}</b></div>`; }).join("");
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
function btSetsTrials(){ const t = yzT(), pre = isPre(), N = YZ_N(), K = pre ? [2, 3, 4][t] : [3, 4, 4][t], out = [], sig = new Set(), SH = Object.keys(BT_SH);
  const kinds = t === 0 ? ["orta"] : t === 1 ? ["orta","sol","sag"] : ["nere"];
  const kc = mkCycle(kinds);
  for(let g = 0; g < 300 && out.length < N; g++){ const col = Math.floor(Math.random() * 4), sh = randomItem(SH), kind = kc(), A = (s, c) => ({ s, c }), all = []; SH.forEach(s => [0, 1, 2, 3].forEach(c => all.push(A(s, c))));
    const region = (o) => (o.c === col ? 1 : 0) + (o.s === sh ? 2 : 0);   /* 1 sol (renk), 2 sağ (şekil), 3 orta, 0 dışarı */
    const lbl = (side) => pre ? (side === "l" ? `<span style="display:inline-block;width:24px;height:24px;border-radius:50%;background:${BT_COLS[col]};border:2px solid #fff;box-shadow:0 0 0 2px ${BT_COLS[col]}"></span>` : `<span style="display:inline-block;width:28px;height:28px">${btShape(sh, 0, "28px", true)}</span>`)
      : `<b style="font-size:15px">${side === "l" ? BT_CN[col] : BT_SHN[sh]}</b>`;
    const venn = `<div style="position:relative;width:250px;height:150px;margin:0 auto"><svg viewBox="0 0 250 150" width="250" height="150" style="position:absolute;left:0;top:0"><circle cx="92" cy="85" r="60" fill="${BT_COLS[col]}22" stroke="${BT_COLS[col]}" stroke-width="4"/><circle cx="158" cy="85" r="60" fill="#1F3A5C14" stroke="#1F3A5C" stroke-width="4"/></svg><div style="position:absolute;left:44px;top:0">${lbl("l")}</div><div style="position:absolute;right:44px;top:0">${lbl("r")}</div></div>`;
    let q, right, dis, opts, ans = 0, textOpts = false;
    if(kind === "nere"){ const o = randomItem(all), reg = region(o), NM = ["Hiçbir halkaya", "Yalnız sol halkaya", "Yalnız sağ halkaya", "İki halkanın ortasına"];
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
  const R = pre ? [3, 3, 4][t] : [3, 4, 4][t], MAX = pre ? [5, 6, 7][t] : [6, 8, 9][t];
  const kinds = pre ? [["cok","az"], ["cok","az","kac"], ["kac","cok","az"]][t] : [["cok","kac"], ["kac","fark"], ["fark","top","kac"]][t], kc = mkCycle(kinds);
  for(let g = 0; g < 400 && out.length < N; g++){ const toys = shuffleArray(A.slice()).slice(0, R), nums = shuffleArray(Array.from({length: MAX}, (_, i) => i + 1)).slice(0, R);
    const kind = kc(), nm = (a) => szActName(a), name = toys.map(nm);
    const graph = `<div style="display:flex;flex-direction:column;gap:4px;max-width:470px;margin:0 auto">${toys.map((a, i) => `<div style="display:flex;align-items:center;gap:4px;border-bottom:1px solid var(--line);padding-bottom:3px"><div style="width:30px;height:30px;flex:0 0 auto">${skImg(szToy(a.k))}</div><b style="width:66px;font-size:12px;flex:0 0 auto">${szCap(name[i])}</b><div style="display:flex;gap:2px;flex-wrap:nowrap">${Array.from({length: nums[i]}, () => `<div style="width:26px;height:26px;flex:0 0 auto">${skImg(szToy(a.k))}</div>`).join("")}</div></div>`).join("")}</div>`;
    let q, opts, ans, text = false, key;
    if(kind === "cok" || kind === "az"){ const j = nums.indexOf(kind === "cok" ? Math.max(...nums) : Math.min(...nums)); q = `En <b>${kind === "cok" ? "çok" : "az"}</b> hangisi var?`; opts = toys.map(a => szLblPic(szToy(a.k), szCap(nm(a)))); ans = j; key = kind + nums.join(); }
    else { let v; if(kind === "kac"){ const j = Math.floor(Math.random() * R); v = nums[j]; q = `Kaç tane <b>${nm(toys[j])}</b> var?`; }
      else if(kind === "fark"){ const [a, b] = shuffleArray([0, 1, 2].slice(0, R)).slice(0, 2), hi = nums[a] >= nums[b] ? a : b, lo = hi === a ? b : a; if(nums[hi] === nums[lo]) continue; v = nums[hi] - nums[lo]; q = `<b>${szCap(nm(toys[hi]))}</b>, <b>${nm(toys[lo])}</b> oyuncağından kaç tane fazla?`; }
      else { const [a, b] = shuffleArray(Array.from({length: R}, (_, i) => i)).slice(0, 2); v = nums[a] + nums[b]; q = `<b>${szCap(nm(toys[a]))}</b> ve <b>${nm(toys[b])}</b> birlikte kaç tane?`; }
      const ds = shuffleArray([v - 1, v + 1, v + 2, v - 2].filter(x => x > 0 && x !== v)).slice(0, (pre ? 2 : 3)); opts = [v].concat(ds).map(x => `<b style="font-size:22px">${x}</b>`); ans = 0; text = true; key = kind + q + nums.join(); }
    if(sig.has(key)) continue; sig.add(key);
    out.push(qzMake(graph, opts, ans, Object.assign({ raw:true, fixed: kind === "cok" || kind === "az", cell: 90, prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: true, btAns: ans }, text ? { text:true } : {}))); }
  return out; }

/* --- Cümleye Uyan Resim (30 Kasım 2026): aynı kedi, kutu ve top; yerleri farklı. Cümleyi dinle, ona uyan resmi seç. Okul öncesi Kolay yalnız kedinin yeri; Orta'dan itibaren kedi ve top birlikte;
   seçenekler cümleye uymayan resimlerden (tek doğru cevap) --- */
const BT_KK = [ { k:"kk_ust_on", kedi:"üstünde", top:"önünde" }, { k:"kk_ic_yan", kedi:"içinde", top:"yanında" }, { k:"kk_yan_kon", kedi:"yanında", top:"önünde" },
  { k:"kk_on_ic", kedi:"önünde", top:"içinde" }, { k:"kk_arka_ust", kedi:"arkasında", top:"üstünde" }, { k:"kk_ust_yan", kedi:"üstünde", top:"yanında" },
  { k:"kk_on_ust", kedi:"önünde", top:"üstünde" }, { k:"kk_on_yan", kedi:"önünde", top:"yanında" } ];   /* 2026-12-01 b: takımın 7. ve 8. kareleri geldi (8 resim) */
function btSentTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 3, 3][t] : [3, 4, 4][t], N = YZ_N(), out = [], sig = new Set(), P = BT_KK.filter(x => btSrc(x.k)); if(P.length < 4) return out;
  const pc = mkCycle(P.map((_, i) => i));
  for(let g = 0; g < 300 && out.length < N; g++){ const it = P[pc()], both = !(pre && t === 0), onlyTop = !pre && t === 2 && Math.random() < 0.4;
    const fits = (x) => onlyTop ? x.top === it.top : both ? (x.kedi === it.kedi && x.top === it.top) : x.kedi === it.kedi;
    const dis = shuffleArray(P.filter(x => !fits(x))); let D = dis; if(both && !onlyTop){ const near = dis.filter(x => x.kedi === it.kedi || x.top === it.top); D = shuffleArray(near).concat(dis.filter(x => !near.includes(x))); }
    D = D.slice(0, K - 1); if(D.length < K - 1) continue;
    const tx = onlyTop ? `Top kutunun ${it.top}.` : both ? `Kedi kutunun ${it.kedi}, top kutunun ${it.top}.` : `Kedi kutunun ${it.kedi}.`, key = tx + D.map(x => x.k).join(); if(sig.has(key) && g < 200) continue; sig.add(key);
    out.push(qzMake(skTxt(`<b>${tx}</b>`, 19), [it].concat(D).map(x => btPic(x.k)), 0, { raw:true, prompt:"Cümleye uyan resim hangisi?", say: tx + " Bu cümleye uyan resim hangisi?", replay:true, btAns: it.k })); }
  return out; }

/* --- Parçalardan Ne Olur? (2026-12-01 b; kullanıcının gönderdiği parçalar–bütün takımı): dağınık parçalara bak, birleşince ne olur? Okul sonrası Orta'dan, okul öncesi Zor'da ters soru da gelir:
   bütüne bak, hangi parçalardan yapılır? Altı nesne: bisiklet, araba, kuş evi, masa lambası, sandalye, robot. Aynı soru bir oturumda iki kez gelmez --- */
/* KURAL (Parçalardan Ne Olur?, 2026-12-01): Parça–Bütün bölümünde; parça resmi → bütün (Kolay), Orta / Zor'da bütün → parçalar ters sorusu da; seçenekler aynı takımın öteki nesneleri */
const BT_PARTS = [["bisiklet","bisiklet"], ["araba","araba"], ["kulube","kuş evi"], ["lamba","masa lambası"], ["sandalye","sandalye"], ["robot","robot"]];
function btPartsTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 3, 3][t] : [3, 4, 4][t], P = BT_PARTS.filter(([k]) => btSrc("par_" + k) && btSrc("tam_" + k)); if(P.length < 4) return [];
  const nRev = pre ? [0, 0, 2][t] : [0, 3, 5][t], N = Math.min(YZ_N(), P.length + nRev), nFw = Math.min(P.length, N - nRev), fw = shuffleArray(P.slice()).slice(0, nFw), rv = shuffleArray(P.slice()).slice(0, N - nFw), out = [];
  fw.map(x => [x, false]).concat(rv.map(x => [x, true])).forEach(([[k], rev]) => { const dis = shuffleArray(P.filter(x => x[0] !== k)).slice(0, K - 1).map(x => x[0]);
    const stim = `<div style="width:min(46vw, 24vh, 180px);aspect-ratio:1/1;margin:0 auto;border:3px solid #1F3A5C;border-radius:14px;overflow:hidden;background:#fff">${btPic((rev ? "tam_" : "par_") + k)}</div>`;
    out.push(qzMake(stim, [k].concat(dis).map(x => btPic((rev ? "par_" : "tam_") + x)), 0, { raw:true, prompt: rev ? "Bu <b>hangi parçalardan</b> yapılır?" : "Bu parçalar birleşince <b>ne olur</b>?", say: rev ? "Bu hangi parçalardan yapılır?" : "Bu parçalar birleşince ne olur?", replay: pre, btAns: (rev ? "r" : "f") + k })); });
  return shuffleArray(out); }

/* --- Kroki Eşle (2026-12-01 b; kullanıcının gönderdiği çocuk odası takımı): odanın resmine bak, üstten çizilmiş krokisini bul; Orta / Zor'da tersine krokiye uyan odayı da bul.
   Kroki çizimdir (resim değil, üstten plan): yatak mavi (yastığı beyaz), dolap, masa ve sandalye, halı, pencere açık mavi çizgi, kapı yay, sepet. Çeldiriciler: ters (aynadaki gibi) kroki, pencere ya da eşya yeri değişmiş kroki, benzer odanın krokisi --- */
/* KURAL (Kroki Eşle, 2026-12-01): Uzamsal İlişkiler bölümünde; üç oda resmi; ön duvar açık (kesik çizgi) — kroki resme bakan yerden çizilir. Kolay: doğru ve ters kroki; Zor: benzer odalar (kapı, sepet) ayırt edilir */
const BT_ROOMS = { oda_1: { win:["L",14,40], desk:[3,18,17,28], chair:[25,32], ward:[27,3,22,11], bed:[70,3,26,44,"t"], rug:[30,46,38,26], bask:[10,68] },
  oda_2: { win:["L",14,40], desk:[3,18,17,28], chair:[25,32], ward:[30,3,24,11], bed:[70,3,26,44,"t"], rug:[30,46,38,26], door:["R",54,74] },
  oda_3: { ward:[3,4,12,34], bed:[30,3,40,20,"r"], win:["R",8,34], desk:[81,26,16,28], chair:[74,40], rug:[30,48,40,26], bask:[10,68] } };
function btRoomMirror(r){ const o = JSON.parse(JSON.stringify(r)), mx = (a) => { a[0] = 100 - a[0] - a[2]; }; ["desk","ward","bed","rug"].forEach(k => { if(o[k]) mx(o[k]); });
  if(o.bed) o.bed[4] = ({ r:"l", l:"r" })[o.bed[4]] || o.bed[4]; ["chair","bask"].forEach(k => { if(o[k]) o[k][0] = 100 - o[k][0]; }); ["win","door"].forEach(k => { if(o[k]) o[k][0] = ({ L:"R", R:"L" })[o[k][0]] || o[k][0]; }); return o; }
function btRoomWin(r){ const o = JSON.parse(JSON.stringify(r)); o.win = o.win[0] === "L" ? ["T",56,80] : ["T",20,44]; return o; }
function btRoomSwap(r){ const o = JSON.parse(JSON.stringify(r)), a = o.desk, b = o.ward, ca = [a[0] + a[2] / 2, a[1] + a[3] / 2], cb = [b[0] + b[2] / 2, b[1] + b[3] / 2];
  o.desk = [cb[0] - a[2] / 2, cb[1] - a[3] / 2 + 6, a[2], a[3]]; o.ward = [ca[0] - b[3] / 2, ca[1] - b[2] / 2, b[3], b[2]]; o.chair = [o.desk[0] + o.desk[2] / 2, o.desk[1] + o.desk[3] + 5]; return o; }
function btKroki(r, sz){ const S = 'stroke="#1F3A5C" stroke-width="1.2"', R = (a, f, x) => `<rect x="${a[0]}" y="${a[1]}" width="${a[2]}" height="${a[3]}" rx="1.5" fill="${f}" ${S}${x || ""}/>`; let g = `<rect x="0" y="0" width="100" height="80" fill="#FFFDF7"/>`;
  if(r.rug) g += R(r.rug, "#5B86D8") + `<text x="${r.rug[0] + r.rug[2] / 2}" y="${r.rug[1] + r.rug[3] / 2 + 3}" text-anchor="middle" font-size="9" fill="#fff">★</text>`;
  if(r.ward) g += R(r.ward, "#F2EEE6") + (r.ward[2] >= r.ward[3] ? `<path d="M${r.ward[0] + r.ward[2] / 2} ${r.ward[1]}V${r.ward[1] + r.ward[3]}" ${S}/>` : `<path d="M${r.ward[0]} ${r.ward[1] + r.ward[3] / 2}H${r.ward[0] + r.ward[2]}" ${S}/>`);
  if(r.desk) g += R(r.desk, "#FFFFFF") + `<circle cx="${r.chair[0]}" cy="${r.chair[1]}" r="4" fill="#2E6FD8" ${S}/>`;
  if(r.bed){ const b = r.bed, pw = b[4] === "t" || b[4] === "b"; g += R(b, "#2F5FC4"); const pl = b[4] === "t" ? [b[0] + 3, b[1] + 2, b[2] - 6, 7] : b[4] === "r" ? [b[0] + b[2] - 9, b[1] + 3, 7, b[3] - 6] : b[4] === "l" ? [b[0] + 2, b[1] + 3, 7, b[3] - 6] : [b[0] + 3, b[1] + b[3] - 9, b[2] - 6, 7]; g += R(pl, "#FFFFFF"); }
  if(r.bask) g += `<circle cx="${r.bask[0]}" cy="${r.bask[1]}" r="5.5" fill="#D9E6F5" ${S}/><path d="M${r.bask[0] - 5} ${r.bask[1] - 2}H${r.bask[0] + 5}M${r.bask[0] - 5} ${r.bask[1] + 2}H${r.bask[0] + 5}" stroke="#2E6FD8" stroke-width="1"/>`;
  g += `<path d="M2 79V2H98V79" fill="none" stroke="#1F3A5C" stroke-width="3" stroke-linejoin="round"/><path d="M2 79H98" stroke="#1F3A5C" stroke-width="1" stroke-dasharray="3 3"/>`;
  const wall = (w, col, wd) => w[0] === "L" ? `<path d="M2 ${w[1]}V${w[2]}" stroke="${col}" stroke-width="${wd}"/>` : w[0] === "R" ? `<path d="M98 ${w[1]}V${w[2]}" stroke="${col}" stroke-width="${wd}"/>` : `<path d="M${w[1]} 2H${w[2]}" stroke="${col}" stroke-width="${wd}"/>`;
  if(r.win) g += wall(r.win, "#7FD0F5", 4.5);
  if(r.door){ const d = r.door, x = d[0] === "R" ? 98 : 2, s = d[0] === "R" ? -1 : 1, L = d[2] - d[1]; g += `<path d="M${x} ${d[1]}V${d[2]}" stroke="#FFFDF7" stroke-width="4"/><path d="M${x} ${d[2]}L${x + s * L} ${d[2]}A${L} ${L} 0 0 ${s > 0 ? 0 : 1} ${x} ${d[1]}" fill="none" stroke="#8D6E63" stroke-width="1.4"/>`; }
  return `<svg viewBox="-1 -1 102 82" style="width:${sz || "100%"};height:auto;display:block;margin:auto">${g}</svg>`; }
function btKrokiTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 2, 3][t] : [2, 3, 3][t], rooms = Object.keys(BT_ROOMS).filter(k => btSrc(k)); if(rooms.length < 3) return [];
  const nRev = pre ? [0, 0, 1][t] : [0, 2, 3][t], out = [], photo = (k) => `<div style="width:min(50vw, 36vh, 200px);margin:0 auto;border:3px solid #1F3A5C;border-radius:12px;overflow:hidden;background:#fff"><img src="${btSrc(k)}" alt="" style="width:100%;display:block"></div>`;
  shuffleArray(rooms.slice()).forEach(k => { const R0 = BT_ROOMS[k], sim = k === "oda_1" ? BT_ROOMS.oda_2 : k === "oda_2" ? BT_ROOMS.oda_1 : null;
    const pool = [btRoomMirror(R0)].concat(t >= 1 ? [btRoomWin(R0)] : [], t === 2 ? [btRoomSwap(R0)].concat(sim ? [sim] : []) : []), dis = [pool[0]].concat(shuffleArray(pool.slice(1))).slice(0, K - 1);
    out.push(qzMake(photo(k), [R0].concat(dis).map(r => btKroki(r, "96%")), 0, { raw:true, prompt:"Odaya yukarıdan bakılmış. <b>Hangi kroki</b> bu odanın?", say:"Odaya yukarıdan bakılmış. Hangi kroki bu odanın?", replay: pre, btAns: "f" + k })); });
  /* ters soruda iki oda resmi: birbirine çok benzeyen 1. ve 2. oda aynı soruda çıkmaz (kapı ve sepet küçük resimde seçilemez) */
  shuffleArray(rooms.slice()).slice(0, nRev).forEach(k => { const other = k === "oda_3" ? randomItem(rooms.filter(x => x !== k)) : "oda_3";
    out.push(qzMake(`<div style="width:min(44vw, 170px);margin:0 auto">${btKroki(BT_ROOMS[k])}</div>`, [k, other].map(x => `<img src="${btSrc(x)}" alt="" style="width:100%;height:100%;object-fit:contain">`), 0, { raw:true, prompt:"Bu kroki <b>hangi odanın</b>?", say:"Bu kroki hangi odanın?", replay: pre, btAns: "r" + k })); });
  return out; }

/* ===================== PARÇA–BÜTÜN ===================== */
/* Fotoğraf parçaları: aynı resimden kare parçalar (CSS arka plan konumu) — resimler Sıra ve Zaman ve Bütüncül paketlerinden; kişi yüzü ya da tek renk zemin ağırlıklı resimler kullanılmaz */
const BT_PHOTOS = ["kale_bitti","ucurtma_2","balik_3","ayicik_2","dans","sabah","b_market","b_itfaiye","b_hastane","b_okul","kk_ust_on","kk_on_ic","sulama","r8","r6","act_ilkbahar","act_sonbahar","dg_balon","film","yolculuk"];
const btPhotoSrc = (k) => btSrc(k) || szSrc(k);
/* KURAL (parça imzaları, 2026-11-30): her fotoğrafın 2 × 2, 3 × 3 ve 4 × 4 parçaları için ortalama renk ve ayrıntı (renk sapması) önceden hesaplandı. Boşluk ve büyüteç parçası ayrıntılı parçalardan seçilir (düz gökyüzü, duvar olmaz);
   Resmin Eksik Parçası'nda çeldirici parçalar doğru parçadan belirgin farklıdır — iki seçenek birbirine çok benzemez (tek doğru cevap) */
const BT_SIG = {"kale_bitti":{"2":[[100,96,108,66],[137,170,190,42],[115,85,66,68],[172,138,111,44]],"3":[[94,104,119,63],[126,134,142,55],[108,160,189,39],[57,50,67,60],[128,125,137,67],[188,176,173,39],[138,94,55,65],[172,128,95,50],[169,129,91,43]],"4":[[105,133,156,50],[115,86,72,56],[110,161,193,34],[111,166,198,42],[64,66,96,63],[116,101,108,70],[166,176,183,35],[162,176,185,44],[34,32,45,38],[66,62,79,58],[180,157,142,33],[177,146,128,43],[166,111,42,64],[195,134,96,45],[160,119,82,41],[171,130,92,42]]},"ucurtma_2":{"2":[[155,190,236,33],[147,183,227,39],[125,133,148,52],[156,155,158,39]],"3":[[152,194,248,8],[142,188,245,9],[145,184,234,32],[119,143,175,69],[128,168,210,49],[123,154,184,52],[145,141,144,48],[167,152,144,37],[191,165,145,25]],"4":[[148,192,248,6],[140,186,245,7],[135,181,241,15],[144,180,226,39],[169,196,232,41],[163,185,220,47],[167,204,248,10],[140,166,191,56],[95,131,168,47],[79,108,143,56],[112,147,182,32],[129,151,176,38],[167,152,147,35],[160,142,132,44],[187,157,135,30],[198,165,138,22]]},"balik_3":{"2":[[106,103,64,53],[153,169,162,53],[90,87,78,53],[115,122,120,43]],"3":[[118,107,54,51],[128,140,94,56],[167,183,184,57],[63,69,88,55],[119,123,91,47],[132,152,174,28],[100,90,72,48],[119,111,84,55],[96,105,111,40]],"4":[[111,93,44,48],[107,117,47,38],[158,174,167,62],[178,194,201,54],[72,74,89,56],[132,128,75,52],[140,155,119,39],[134,153,160,35],[68,67,66,52],[79,88,90,48],[122,133,125,35],[130,145,160,36],[117,103,73,47],[96,90,81,59],[133,122,98,47],[75,87,96,22]]},"ayicik_2":{"2":[[108,81,67,56],[135,117,110,64],[101,91,93,60],[146,119,102,54]],"3":[[122,90,64,59],[115,86,70,49],[160,148,139,61],[59,54,66,46],[107,85,77,56],[109,89,82,63],[135,118,113,56],[139,123,115,55],[155,128,110,41]],"4":[[142,106,69,58],[114,80,58,53],[140,102,70,44],[169,163,156,59],[80,70,80,57],[98,67,61,47],[90,84,97,58],[141,120,115,60],[51,57,77,36],[62,60,65,49],[163,129,104,54],[107,87,74,66],[146,122,114,57],[145,126,116,56],[164,142,129,34],[149,119,100,39]]},"dans":{"2":[[223,221,223,62],[231,231,233,56],[225,228,231,59],[222,225,228,62]],"3":[[239,239,240,46],[199,192,192,77],[252,250,249,18],[250,251,251,24],[141,154,169,78],[254,253,253,7],[240,241,242,42],[199,204,208,75],[251,251,252,18]],"4":[[254,254,254,0],[199,185,179,75],[234,228,224,59],[254,254,254,1],[254,254,254,0],[184,192,203,74],[183,188,199,79],[254,254,254,3],[254,254,254,0],[172,181,190,81],[171,181,191,82],[254,254,254,0],[254,254,254,1],[220,223,225,62],[208,211,215,71],[254,254,254,0]]},"sabah":{"2":[[136,115,70,70],[161,133,115,71],[120,106,50,53],[118,107,42,51]],"3":[[110,97,52,69],[132,117,101,76],[156,139,146,70],[171,133,72,62],[163,122,69,58],[178,128,64,53],[89,91,26,42],[132,122,73,51],[73,87,19,16]],"4":[[86,76,30,50],[101,99,56,68],[168,166,175,69],[165,158,172,63],[199,164,107,68],[158,120,87,54],[158,98,48,56],[153,110,63,55],[125,101,42,42],[146,119,48,51],[159,123,72,57],[150,123,54,51],[63,72,14,32],[146,130,96,49],[95,98,26,35],[67,82,15,15]]},"b_market":{"2":[[222,111,90,68],[218,113,92,68],[191,158,119,62],[208,175,150,61]],"3":[[229,104,88,66],[234,97,76,58],[236,110,89,62],[184,138,96,64],[167,132,117,69],[186,140,97,66],[199,152,112,63],[223,191,171,44],[229,190,168,49]],"4":[[233,116,108,71],[237,99,87,63],[236,88,74,54],[235,103,88,62],[210,111,69,57],[207,119,96,72],[206,121,95,69],[196,140,110,71],[164,141,82,62],[171,143,96,63],[173,155,136,61],[193,136,72,59],[203,161,135,57],[227,185,162,40],[231,201,191,31],[235,209,201,33]]},"b_itfaiye":{"2":[[225,143,122,78],[220,151,123,74],[211,150,120,68],[189,148,132,78]],"3":[[236,158,150,81],[230,157,131,73],[222,142,120,76],[206,134,98,68],[199,125,96,75],[191,132,99,74],[207,152,123,67],[200,153,136,73],[209,179,164,66]],"4":[[247,205,200,66],[237,143,129,75],[228,174,154,74],[220,161,142,76],[204,99,74,62],[213,122,83,65],[218,145,107,68],[215,122,88,68],[217,156,111,64],[204,122,94,71],[148,88,78,74],[179,126,95,73],[201,158,125,68],[219,163,148,61],[203,182,171,64],[225,198,186,52]]},"b_hastane":{"2":[[211,170,169,78],[207,168,168,81],[179,171,153,68],[181,179,167,69]],"3":[[237,173,169,72],[210,160,154,80],[231,190,185,75],[159,176,181,61],[163,131,134,77],[157,156,158,74],[191,172,132,67],[202,200,192,50],[200,191,174,66]],"4":[[239,193,193,70],[231,172,166,76],[228,164,156,79],[248,208,204,62],[187,166,162,75],[186,151,157,76],[171,135,147,79],[182,164,164,76],[156,173,172,65],[162,147,142,67],[114,134,131,63],[157,169,146,73],[184,171,124,70],[214,195,175,54],[234,212,203,31],[219,201,189,57]]},"b_okul":{"2":[[221,148,126,70],[226,164,133,65],[202,177,135,57],[208,186,161,56]],"3":[[238,153,137,67],[233,153,128,67],[236,142,119,65],[197,159,118,59],[187,154,121,61],[202,185,140,55],[196,179,135,61],[221,196,177,40],[219,199,175,53]],"4":[[241,182,171,64],[236,162,149,68],[237,151,133,66],[241,160,144,66],[209,114,83,56],[200,135,100,63],[214,185,139,54],[211,160,114,60],[208,184,129,50],[187,148,99,54],[184,148,128,57],[180,171,116,63],[198,182,143,60],[214,194,172,50],[233,210,197,26],[236,216,205,26]]},"kk_ust_on":{"2":[[214,194,184,51],[223,208,201,34],[153,124,125,63],[160,146,154,60]],"3":[[228,223,225,2],[208,174,152,53],[228,223,225,2],[215,194,181,44],[196,140,97,39],[224,212,207,26],[114,126,149,48],[151,75,78,61],[122,146,179,43]],"4":[[227,222,224,2],[218,201,193,46],[218,192,176,46],[227,222,225,2],[226,220,221,8],[185,134,97,56],[219,195,179,40],[227,222,224,1],[196,183,179,48],[194,122,77,21],[198,137,94,26],[203,203,211,33],[95,125,165,41],[125,66,79,62],[133,99,117,62],[105,145,194,34]]},"kk_on_ic":{"2":[[215,185,171,58],[217,194,182,57],[135,115,110,54],[141,135,145,54]],"3":[[222,211,207,40],[209,185,173,64],[227,219,217,34],[169,142,126,63],[191,119,81,53],[185,170,168,57],[112,115,135,52],[170,128,99,50],[110,126,160,47]],"4":[[229,225,228,5],[229,222,221,18],[228,223,221,19],[232,228,230,2],[220,193,174,41],[182,100,61,52],[178,107,65,51],[231,216,210,26],[109,111,125,51],[161,103,56,38],[184,137,101,42],[122,143,183,41],[111,128,163,48],[159,118,94,50],[146,130,128,57],[112,131,168,47]]},"sulama":{"2":[[94,98,84,64],[125,133,121,59],[94,108,102,58],[139,126,94,55]],"3":[[84,97,78,68],[134,123,102,57],[134,146,146,59],[90,108,95,65],[77,96,61,52],[121,128,103,45],[104,112,111,56],[113,102,97,53],[161,138,108,56]],"4":[[95,107,76,73],[123,107,83,59],[132,135,121,57],[153,166,168,57],[66,80,81,60],[92,100,95,58],[79,93,62,32],[135,140,131,52],[82,104,105,55],[92,114,74,59],[103,120,62,49],[125,134,101,43],[124,129,128,51],[80,87,102,54],[149,94,69,49],[180,157,143,48]]},"r8":{"2":[[138,129,107,66],[133,87,83,59],[167,103,100,65],[132,90,88,60]],"3":[[149,141,118,64],[133,104,91,59],[155,95,83,63],[173,133,102,65],[87,80,102,61],[118,80,79,55],[188,92,86,54],[152,90,90,72],[126,106,100,50]],"4":[[156,144,119,60],[156,143,109,55],[178,103,81,52],[152,87,68,65],[177,166,124,58],[63,61,78,50],[81,69,98,44],[122,90,85,58],[170,115,100,61],[149,128,138,68],[148,73,76,64],[76,71,76,51],[200,82,76,40],[149,88,85,72],[175,93,85,58],[129,122,115,41]]},"r6":{"2":[[136,132,122,66],[157,130,102,67],[134,109,102,69],[164,152,150,75]],"3":[[125,139,127,61],[135,104,85,67],[191,172,131,60],[133,115,115,64],[58,67,93,48],[106,96,96,55],[151,111,89,62],[209,173,151,59],[221,200,186,42]],"4":[[117,133,117,63],[141,135,128,71],[128,92,66,67],[208,201,155,47],[180,155,129,48],[105,107,115,67],[127,96,88,52],[166,130,99,51],[90,74,89,49],[65,72,96,55],[79,81,102,63],[116,115,127,66],[185,124,85,51],[198,167,140,65],[231,196,174,31],[231,214,198,25]]},"act_ilkbahar":{"2":[[163,143,130,59],[151,122,95,66],[135,116,75,53],[139,126,69,48]],"3":[[160,133,125,56],[150,133,124,63],[144,125,113,72],[170,150,114,64],[171,133,82,47],[163,109,49,52],[124,104,71,52],[132,133,97,46],[110,120,55,33]],"4":[[158,126,118,54],[162,151,161,54],[146,137,140,68],[147,136,144,72],[173,170,156,63],[157,125,83,47],[154,108,53,48],[158,107,43,48],[147,109,77,55],[152,121,68,52],[165,129,76,53],[158,117,60,50],[125,111,73,54],[116,121,84,45],[134,136,100,43],[101,120,40,21]]},"act_sonbahar":{"2":[[172,128,89,64],[168,127,98,68],[126,103,65,57],[170,134,74,55]],"3":[[165,110,65,63],[172,116,87,61],[160,131,121,75],[169,154,122,66],[186,143,85,52],[179,118,54,54],[118,100,48,48],[132,107,87,66],[151,129,65,47]],"4":[[157,97,44,56],[186,118,68,52],[172,138,133,68],[168,150,161,69],[183,176,166,66],[164,121,78,50],[164,108,50,54],[169,112,48,54],[110,98,65,56],[153,117,73,59],[183,138,83,57],[182,129,70,54],[144,117,50,41],[94,82,70,60],[173,141,94,56],[141,128,50,44]]},"dg_balon":{"2":[[146,133,120,59],[113,98,91,67],[121,116,113,61],[101,92,88,65]],"3":[[131,112,96,60],[152,142,124,63],[137,117,112,64],[136,131,124,45],[91,88,91,72],[79,76,81,67],[104,98,94,59],[117,100,93,67],[134,122,112,56]],"4":[[100,82,69,59],[179,173,163,34],[162,124,96,62],[114,130,137,62],[171,146,121,33],[133,131,127,64],[90,66,58,52],[84,72,72,62],[119,108,101,49],[118,135,149,63],[27,29,39,32],[130,126,125,61],[109,100,93,59],[137,119,107,61],[91,72,61,58],[157,142,127,34]]},"film":{"2":[[95,64,47,43],[154,116,86,56],[66,60,66,51],[126,108,102,72]],"3":[[93,60,42,39],[144,101,67,56],[165,128,90,54],[56,48,57,38],[148,112,94,59],[116,97,92,65],[46,44,51,40],[125,108,98,57],[98,86,85,77]],"4":[[76,48,35,37],[118,80,51,43],[197,149,102,47],[165,130,95,53],[73,52,48,36],[111,75,55,45],[143,100,77,50],[110,83,68,53],[34,36,49,30],[120,101,99,60],[195,162,139,38],[78,73,90,65],[59,56,62,45],[50,48,56,34],[168,144,119,50],[62,54,59,68]]},"yolculuk":{"2":[[187,178,166,63],[144,154,164,50],[133,108,88,53],[61,58,54,47]],"3":[[226,216,205,33],[191,196,202,20],[162,176,192,19],[154,126,96,48],[88,86,83,54],[106,106,98,48],[149,118,96,43],[64,56,48,42],[41,41,40,39]],"4":[[227,220,215,22],[195,201,208,15],[162,182,201,15],[153,172,194,14],[166,141,107,71],[161,148,131,70],[129,128,125,70],[131,135,135,47],[186,149,119,34],[111,96,80,50],[69,71,74,40],[99,94,82,53],[155,125,103,38],[80,63,48,42],[41,36,32,32],[35,32,29,32]]}};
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
    const grid = `<div style="display:grid;grid-template-columns:repeat(${n}, 1fr);grid-template-rows:repeat(${n}, 1fr);gap:0;width:min(62vw, 230px, max(calc(100vh - 500px), calc(100vw - 100vh)));aspect-ratio:1/1;margin:0 auto;border:3px solid #1F3A5C;border-radius:8px;overflow:hidden">${Array.from({length: n * n}, (_, j) => j === i ? `<div style="background:#fff;border:3px dashed #F5A524;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;color:#B35C00">?</div>` : btPiece(k, n, j, "border-radius:0")).join("")}</div>`;
    out.push(qzMake(grid, [btPiece(k, n, i)].concat(dis.slice(0, K - 1)), 0, { raw:true, prompt:"Boşluğa <b>hangi parça</b> uyar?", say:"Boşluğa hangi parça uyar?", replay: pre, btAns: k + i })); }
  return out; }

/* --- Parçanın Yeri: üstte resmin küçük hâli; altta boş ızgara. Gösterilen parçanın yerine dokun. Okul öncesi Kolay 2 × 2, okul sonrası Zor 4 × 4 --- */
function btPlaceTrials(){ const t = yzT(), pre = isPre(), n = pre ? [2, 3, 3][t] : [3, 3, 4][t], N = YZ_N(), out = [], sig = new Set(), P = btPhotos(); if(P.length < 4) return out;
  for(let g = 0; g < 300 && out.length < N; g++){ const k = randomItem(P), i = Math.floor(Math.random() * n * n), key = k + i; if(sig.has(key) || !btDetail(k, n, i)) continue; sig.add(key); out.push({ k, n, ans: i, ghost: pre && t < 2 }); }
  return out; }
function btPlaceRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), n = tr.n, Hh = yzFit(isLs, H), ref = isLs ? Math.min(150, Hh * 0.42) : Math.min(120, Hh * 0.2);
  const G = Math.floor(Math.max(150, Math.min(isLs ? Hh - 10 : Hh - ref - 40, (isLs ? W * 0.55 : W) - 10, 320 * tabletScale()))), cs = Math.floor((G - (n - 1) * 3) / n);
  const piece = `<div style="width:${ref}px;height:${ref}px;border:3px solid #F5A524;border-radius:10px;padding:3px;box-sizing:border-box;background:#fff">${btPiece(tr.k, n, tr.ans)}</div>`;
  const mini = `<div style="width:${ref}px;height:${ref}px;border:2px solid var(--line);border-radius:10px;padding:3px;box-sizing:border-box;background:#fff">${skImg(btPhotoSrc(tr.k))}</div>`;
  const grid = `<div style="display:grid;grid-template-columns:repeat(${n}, ${cs}px);gap:3px;justify-content:center;position:relative">${Array.from({length: n * n}, (_, j) => { const mk = st.phase === "fb" ? (j === tr.ans ? " ok" : j === st.pick ? " bad" : "") : "";
    return `<div class="wm-pic${mk}" data-mt="${j}" style="width:${cs}px;height:${cs}px;padding:0;box-sizing:border-box;overflow:hidden;position:relative">${st.phase === "fb" && j === tr.ans ? btPiece(tr.k, n, j) : tr.ghost ? btPiece(tr.k, n, j, "opacity:.22") : ""}</div>`; }).join("")}</div>`;
  const top = `<div style="display:flex;gap:12px;justify-content:center;align-items:center;margin:0 auto 8px"><div style="text-align:center"><div style="font-size:12px;font-weight:800;color:var(--ink-soft)">resim</div>${mini}</div><div style="text-align:center"><div style="font-size:12px;font-weight:800;color:#B35C00">bu parça</div>${piece}</div></div>`;
  const info = st.phase === "fb" ? (st.pick === tr.ans ? "<b>Buldun!</b>" : "Parçanın yeri yeşil olan kare") : "Parça <b>nereye</b> gelir? O kareye dokun";
  return { info, body: dots + (isLs ? `<div style="display:flex;gap:16px;align-items:center;justify-content:center"><div style="display:flex;flex-direction:column;gap:6px">${top.replace("display:flex;gap:12px", "display:flex;flex-direction:column;gap:8px")}</div>${grid}</div>` : top + grid) }; }

/* ===================== YENİ SAYFALAR (resimsiz, 2026-11-30) ===================== */
/* KURAL (Eşzamanlı İşlemleme resimsiz sayfalar, 2026-11-30): beş sayfa çizimle kurulur, görsel paketi beklemez.
   Tablo ve bulmaca ızgaraları ekran yüksekliğine göre küçülür (Eksik Parça ile aynı ölçü: 375 × 667'de seçeneklerle birlikte sığar); her sorunun tek doğru cevabı vardır */
const BT_FIT = "min(62vw, 230px, max(calc(100vh - 500px), calc(100vw - 100vh)))";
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
const BT_SUD = { pre:{ n:3, bl:[1, 2, 3] }, post:{ n:4, bl:[2, 4, 6] } }, BT_SUDC = { daire:0, kare:1, ucgen:2, yildiz:3 };
function btSudTrials(){ const t = yzT(), c = BT_SUD[isPre() ? "pre" : "post"], n = c.n, N = YZ_N(), out = [], sig = new Set(), I = Array.from({length: n * n}, (_, i) => i);
  for(let g = 0; g < 500 && out.length < N; g++){ const sym = shuffleArray(Object.keys(BT_SH)).slice(0, n), rp = shuffleArray(I.slice(0, n)), cp = shuffleArray(I.slice(0, n));
    const L = I.map(i => sym[(rp[Math.floor(i / n)] + cp[i % n]) % n]), h = Math.floor(Math.random() * n * n), hr = Math.floor(h / n), hc = h % n;
    const oth = shuffleArray(I.filter(i => i !== h)), inR = oth.filter(i => Math.floor(i / n) === hr), inC = oth.filter(i => i % n === hc), rest = oth.filter(i => Math.floor(i / n) !== hr && i % n !== hc);
    const bl = new Set([h]); if(t >= 1) bl.add(inR[0]); if(t === 2) bl.add(inC[0]); rest.forEach(i => { if(bl.size < c.bl[t]) bl.add(i); });
    const rowG = new Set(I.filter(i => Math.floor(i / n) === hr && !bl.has(i)).map(i => L[i])), colG = new Set(I.filter(i => i % n === hc && !bl.has(i)).map(i => L[i])), uni = new Set([...rowG, ...colG]);
    if(uni.size !== n - 1) continue; if(t >= 1 && rowG.size >= n - 1) continue; if(t === 2 && colG.size >= n - 1) continue;   /* tek doğru cevap ve seviyenin istediği düşünme */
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
    const sz = nc === 3 ? "max(58px, min(76px, calc((100vw - 100vh) / 6)))" : "max(76px, min(96px, calc((100vw - 100vh) / 4.5)))", op = `<b style="font-size:24px;font-weight:900;color:#1F3A5C">`;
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

/* ===================== KAYIT ===================== */
const BT_QUIZ = { "bt-top": btTopTrials, "bt-mirror": btMirTrials, "bt-sets": btSetsTrials, "bt-graph": btGraphTrials, "bt-sentence": btSentTrials, "bt-zoom": btZoomTrials, "bt-patch": btPatchTrials, "bt-table": btTabTrials, "bt-sudoku": btSudTrials, "bt-combine": btCmbTrials, "bt-balance": btBalTrials, "bt-net": btNetTrials, "bt-parts": btPartsTrials, "bt-kroki": btKrokiTrials };
Object.assign(QZ, Object.fromEntries(Object.entries(BT_QUIZ).map(([id, f]) => [id, () => f()])));
Object.assign(NEW_MT.build, Object.fromEntries(Object.entries(BT_QUIZ).map(([id, f]) => [id, () => { mtState = { kind:"quiz", qid:id, trials: f(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; }])));
Object.assign(NEW_MT.build, {
  "bt-tall": () => { mtState = { kind:"bttall", trials: btTallTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; },
  "bt-place": () => { mtState = { kind:"btplace", trials: btPlaceTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; },
  "bt-family": () => { mtState = { kind:"btfam", trials: btFamTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; } });
["bttall","btfam","btplace"].forEach(k => { if(!NEW_MT_KINDS.includes(k)) NEW_MT_KINDS.push(k); });
["bt-tall","bt-family","bt-place"].forEach(id => { if(!MT_UNIQ_IDS.includes(id)) MT_UNIQ_IDS.push(id); });
Object.assign(NEW_MT.start, { btplace(){ const st = mtState; st.phase = "ask"; st.pick = null; renderMtBoard(); }, bttall(){ const st = mtState; st.phase = "ask"; st.pick = null; renderMtBoard(); qzSay(st.trials[st.ti]); }, btfam(){ const st = mtState; st.phase = "ask"; st.pick = null; renderMtBoard(); qzSay(st.trials[st.ti]); } });
Object.assign(NEW_MT.tap, { btplace: szPickTap(tr => tr.ans), bttall: szPickTap(tr => tr.ans), btfam: szPickTap(tr => tr.ans) });
Object.assign(SZ_RENDER, { btplace: btPlaceRender, bttall: btTallRender, btfam: btFamRender });

const BT_EX = [ ["bt-top", "Üstten Görünüş", "Üstten Bak", 7], ["bt-mirror", "Ayna Görüntüsü", "Aynaya Bak", 8], ["bt-tall", "En Uzun Kim?", "Boyları Karşılaştır", 8],
  ["bt-family", "Aile Ağacı", "Ağacı Oku", 9, true], ["bt-sets", "Kesişen Kümeler", "Halkalara Yerleştir", 8], ["bt-graph", "Resim Grafiği", "Grafiği Oku", 9], ["bt-sentence", "Cümleye Uyan Resim", "Cümleyi Resimle", 8], ["bt-zoom", "Yakın Çekim", "Parçayı Tanı", 7], ["bt-patch", "Resmin Eksik Parçası", "Boşluğu Doldur", 8], ["bt-place", "Parçanın Yeri", "Yerini Bul", 8],
  ["bt-table", "Çift Özellikli Tablo", "Tabloyu Tamamla", 8], ["bt-sudoku", "Satır–Sütun Bulmacası", "Boşluğu Bul", 9], ["bt-combine", "Şekil Birleştir", "Kartları Birleştir", 8], ["bt-balance", "Denge Zinciri", "Terazileri Oku", 9, true], ["bt-net", "Kutunun Açınımı", "Kutuyu Katla", 9, true],
  ["bt-parts", "Parçalardan Ne Olur?", "Parçaları Birleştir", 7], ["bt-kroki", "Kroki Eşle", "Krokiyi Bul", 9] ];   /* 2026-12-01 b: resimler geldi */
BT_EX.forEach(([id, label, st, sf, postOnly]) => { if(EXERCISES.some(e => e.id === id)) return;
  EXERCISES.push({ id, readingLevel: postOnly ? ["post"] : ["pre","post"], label, isMt: true, attrs: [], speedFactor: sf,   /* yeni çalışma (2026-11-30, Eşzamanlı İşlemleme) */
    isDone: () => !!mtState && mtState.phase === "done", randomItem: () => ({}), stages: [ { label: st, instruction: () => ``, example: () => `` } ] }); });
if(!CATEGORIES.some(c => c.id === BT_CAT)) CATEGORIES.push({
  id: BT_CAT, readingLevel:["pre","post"], label:"Eşzamanlı İşlemleme", sub:"Uzamsal İlişkiler · Parça–Bütün · İlişki Kurma", hidden: BT_HIDDEN,
  purpose:"Birçok bilgiyi aynı anda bir bütün olarak kavrama becerisini çalıştırır: nesnelerin yerini ve görünüşünü zihinde döndürme, parçalardan bütünü kurma, kişi, nesne ve sayılar arasındaki ilişkileri tek bakışta görme.",
  color:"#7E57C2", group:"Bütüncül Düşünme",
  exerciseIds:["bt-top","bt-zoom","bt-table","bt-kroki","bt-tall","bt-patch","bt-net","bt-mirror","bt-sudoku","bt-sentence","bt-parts","bt-combine","bt-sets","bt-place","bt-balance","bt-family","bt-graph"],
  exerciseGroups:[["Uzamsal İlişkiler", ["bt-top","bt-net","bt-mirror","bt-sentence","bt-kroki"]], ["Parça–Bütün", ["bt-zoom","bt-patch","bt-combine","bt-place","bt-parts"]], ["İlişki Kurma", ["bt-table","bt-tall","bt-sudoku","bt-sets","bt-balance","bt-family","bt-graph"]]] });
CATEGORY_IMPACT[BT_CAT] = { good:"Bir resmin ya da durumun bütününü tek bakışta kavrar; nesnelerin farklı yönlerden görünüşünü ve kişiler, nesneler arasındaki ilişkileri kolayca kurar.",
  watch:"Parçalardan bütünü kurmakta, bir nesneyi zihninde döndürmekte ya da birden çok ilişkiyi aynı anda akılda tutmakta zorlanabilir." };
DEV_REASON[BT_CAT] = "Bilgileri bir bütün olarak kavramayı destekler";
const _btCatIcon0 = categoryIconSVG;
categoryIconSVG = function(id, color){ if(id === BT_CAT){ const s = `stroke="${color}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"`;   /* KURAL (Eşzamanlı İşlemleme simgesi, 2026-11-30): iç içe geçmiş iki halka ve ortada bütün — çizgi simge */
  return `<svg viewBox="0 0 100 100"><circle cx="38" cy="50" r="26" ${s} fill="${color}22"/><circle cx="62" cy="50" r="26" ${s}/><circle cx="50" cy="50" r="7" fill="${color}"/></svg>`; } return _btCatIcon0(id, color); };

Object.assign(INSTR_SHORT, {
  "bt-top":    [() => Q("Büyük resimde bir nesne var. Soruyu dinle: bu nesneyi üstten ya da yandan görsek nasıl görünür? Doğru resme dokun.")],
  "bt-mirror": [() => Q("Soldaki desen aynaya bakıyor. Aynada nasıl görünür? Aynadaki görüntüyü bul ve ona dokun.")],
  "bt-tall":   [() => Q(isPre() ? "Çocuklar yan yana duruyor. Soruyu dinle; boylarına bak ve doğru çocuğa dokun." : "Çocukların boylarına bak ya da cümleleri oku. Soruyu cevaplayan çocuğa dokun.")],
  "bt-family": [() => Q("Bu bir aile ağacı: en üstte dede ile nine, ortada çocukları ve eşleri, en altta torunlar. Soruyu oku ve ağaçta doğru kişiye dokun.")],
  "bt-sets":   [() => Q(isPre() ? "İki halka var: biri bir renk, öteki bir şekil için. Soruyu dinle; halkalara uyan şekli bul ve ona dokun." : "İki halka var: biri bir renk, öteki bir şekil için. Ortaları ikisine birden uyanlar içindir. Soruyu oku ve doğru cevaba dokun.")],
  "bt-sentence": [() => Q(isPre() ? "Cümleyi dinle: kedi ve top nerede? Cümleye uyan resme dokun." : "Cümleyi oku: kedi ve top nerede? Cümleye uyan resme dokun.")],
  "bt-zoom":   [() => Q("Büyüteçte bir resmin küçük bir parçası var. Bu parça hangi resimden? Doğru resme dokun.")],
  "bt-patch":  [() => Q("Resimden bir kare çıkarılmış. Boşluğa uyan parçayı bul ve ona dokun.")],
  "bt-place":  [() => Q("Üstte resim ve bir parçası var. Parça resmin neresinden? Alttaki ızgarada doğru kareye dokun.")],
  "bt-graph":  [() => Q("Grafikte her resim bir oyuncak. Satırlardaki resimleri say, soruyu dinle ve doğru cevaba dokun.")],
  "bt-table":  [() => Q("Tabloda her satırın bir rengi, her sütunun bir şekli var. Boş kareye hangi şekil, hangi renkte gelir? Ona dokun.")],
  "bt-sudoku": [() => Q("Her satırda ve her sütunda her şekil bir kez olur. Soru işaretinin yerine gelen şekli bul ve ona dokun.")],
  "bt-combine":[() => Q("Kartlar saydam. Üst üste konunca renkli kareler birleşir. Oluşan deseni bul ve ona dokun.")],
  "bt-balance":[() => Q("Kutular aynı büyüklükte. Terazide ağır olan taraf aşağı iner. Terazilere bak, soruyu oku ve doğru kutuya dokun.")],
  "bt-net":    [() => Q("Kâğıt kenarlarından katlanıp kutu yapılıyor. Soruyu oku; katlanınca neyin nereye geleceğini düşün ve doğru cevaba dokun.")],
  "bt-parts":  [() => Q("Parçalara bak: birleşince ne olur? Bazen de tersi sorulur: bu, hangi parçalardan yapılır? Doğru resme dokun.")],
  "bt-kroki":  [() => Q("Kroki, odanın yukarıdan bakılmış çizimidir. Yatak, dolap, masa, halı ve pencere nerede? Odanın resmine uyan krokiyi bul ve ona dokun.")] });
Object.assign(STRATEGIES, {
  "bt-top":[0, "Tepeden Bak", "Kuş olup tepeden baktığını düşün: neyi görürsün?"], "bt-mirror":[0, "Aynaya Yakın", "Aynaya yakın olan kareler aynada da aynaya yakın durur."],
  "bt-tall":[0, "Başlara Bak", "Ayaklar aynı yerde; başların yüksekliğine bak."], "bt-family":[0, "Çizgiyi İzle", "Çizgiler kimin kimin çocuğu olduğunu gösterir; parmağınla izle."],
  "bt-sets":[0, "İki Soru Sor", "Şekle iki soru sor: bu renk mi? Bu şekil mi?"], "bt-sentence":[0, "İki Şeye Bak", "Önce kedinin yerine, sonra topun yerine bak."], "bt-zoom":[0, "Renge ve Şekle Bak", "Parçadaki renkleri ve şekilleri resimlerde ara."], "bt-patch":[0, "Kenarları Eşle", "Boşluğun kenarındaki çizgiler parçada da devam etmeli."], "bt-place":[0, "Köşeden Başla", "Parça resmin üstünden mi, altından mı? Sağdan mı, soldan mı?"], "bt-graph":[0, "Satır Satır Say", "Her satırı parmağınla say, sonra karşılaştır."],
  "bt-table":[0, "Satıra ve Sütuna Bak", "Satır rengini, sütun şeklini söyler; ikisini birleştir."], "bt-sudoku":[0, "Eksik Olanı Ara", "Satırda ve sütunda hangi şekiller var? Olmayanı bul."], "bt-combine":[0, "Kare Kare Bak", "Her kartın renkli karelerini tek tek seçeneğe taşı."], "bt-balance":[0, "Aşağıdaki Ağır", "Her terazide aşağı inen kutu daha ağır; bir sıra kur."], "bt-net":[0, "Bir Kare Atla", "Yan yana dizide, aradaki karenin öbür yanındaki kare karşıya gelir."],
  "bt-parts":[0, "Belirgin Parça", "Tekerlek, kanat, abajur gibi en belirgin parçayı bul; o hangi nesnede var?"], "bt-kroki":[0, "Yatağı Bul", "Önce yatağın sağda mı solda mı olduğuna bak, sonra pencereye."] });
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
  "bt-kroki": `<path d="M12 84V16H88V84" fill="none" ${SZ_IC_S} stroke-width="5"/><rect x="58" y="20" width="24" height="34" rx="3" fill="#2F5FC4" ${SZ_IC_S} stroke-width="2"/><rect x="61" y="23" width="18" height="7" fill="#fff"/><rect x="18" y="20" width="22" height="10" fill="#F2EEE6" ${SZ_IC_S} stroke-width="2"/><rect x="30" y="58" width="30" height="20" rx="3" fill="#5B86D8" ${SZ_IC_S} stroke-width="2"/><path d="M12 36V56" stroke="#7FD0F5" stroke-width="6"/>`,
  "bt-graph": `<path d="M14 18V84H88" fill="none" ${SZ_IC_S}/>${[0, 1, 2].map(r => Array.from({length: [4, 2, 3][r]}, (_, i) => `<circle cx="${26 + i * 14}" cy="${30 + r * 20}" r="5" fill="${["#E5484D","#2F6FDE","#F5B700"][r]}" ${SZ_IC_S} stroke-width="2"/>`).join("")).join("")}`
});

/* --- Bilişsel Oyun: Tüm Oyunlar satırı ve Bütün Adası --- */
/* KURAL (Bütün Adası, 2026-11-30): Eşzamanlı İşlemleme alanının bütün dokunmalı çalışmaları Zaman Adası'ndan sonra; 36 yıldızda açılır; Tüm Oyunlar'da "Bütün Oyunları" satırı. Ada görseli gelene kadar ortak ada görseli (isl_base) */
const BT_ISL_IDS = ["bt-top","bt-zoom","bt-table","bt-kroki","bt-tall","bt-patch","bt-net","bt-mirror","bt-sudoku","bt-sentence","bt-parts","bt-combine","bt-sets","bt-place","bt-balance","bt-family","bt-graph"];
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
