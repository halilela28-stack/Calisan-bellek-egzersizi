/* Zihin Atölyesi — zihin-12-ses.js (13/13): Ses ve Okuma › Fonolojik İşlemleme alanı. En son yüklenir; zihin-9/10/11 yardımcılarını (szCap, SZ_ICONS, ppPerms …) kullanır. */
/* KURAL (Fonolojik İşlemleme alanı, 2026-11-30; kullanıcı onaylı yeni alanlar planı, 4. alan): yeni üst başlık "Ses ve Okuma" altında tek alan; üç bölüm: Ses Farkındalığı · Hızlı İsimlendirme · İşitsel Ayırt Etme.
   Hiçbir sayfası başka alanla ortak değildir; uyarlamalar plandaki kaynak oyundan yalnız bir kez yapılır. Kelimeler sesle (cihazın Türkçe sesi) okunur; tonlar uyaran sesi yolundan çalar.
   Resimli kelimeler var olan resimlerden (PH_W bankası, 99 kelime). Alan en az 15 sayfaya (her bölümde en az 3) ulaşana kadar gizlidir (PH_HIDDEN) */
const PH_CAT = "fonolojik", PH_HIDDEN = false;   /* 2026-11-30 m sürümü: 16 sayfa (her bölümde en az 3; Hızlı İsimlendirme planda çoğunlukla okul sonrasıdır) — alan açıldı */
const PH_PACK = { FLK:() => typeof FLK_IMAGES !== "undefined" ? FLK_IMAGES : null, LIVING:() => typeof LIVING_IMAGES !== "undefined" ? LIVING_IMAGES : null, PAIR:() => typeof PAIR_IMAGES !== "undefined" ? PAIR_IMAGES : null,
  OS:() => typeof OS_IMAGES !== "undefined" ? OS_IMAGES : null, OBJECT:() => typeof OBJECT_IMAGES !== "undefined" ? OBJECT_IMAGES : null, HOTCOLD:() => typeof HOTCOLD_IMAGES !== "undefined" ? HOTCOLD_IMAGES : null,
  TASTE:() => typeof TASTE_IMAGES !== "undefined" ? TASTE_IMAGES : null, FRUIT_VEG:() => typeof FRUIT_VEG_IMAGES !== "undefined" ? FRUIT_VEG_IMAGES : null, TOY:() => typeof TOY_IMAGES !== "undefined" ? TOY_IMAGES : null,
  HOUSE:() => typeof HOUSE_IMAGES !== "undefined" ? HOUSE_IMAGES : null, WILD:() => typeof WILD_IMAGES !== "undefined" ? WILD_IMAGES : null, SEA:() => typeof SEA_IMAGES !== "undefined" ? SEA_IMAGES : null,
  VEHICLE:() => typeof VEHICLE_IMAGES !== "undefined" ? VEHICLE_IMAGES : null, NEW1:() => typeof NEW_IMAGES_1 !== "undefined" ? NEW_IMAGES_1 : null, NEW2:() => typeof NEW_IMAGES_2 !== "undefined" ? NEW_IMAGES_2 : null,
  EF:() => typeof EF_IMAGES !== "undefined" ? EF_IMAGES : null, PH:() => typeof PH_IMAGES !== "undefined" ? PH_IMAGES : null };
const PH_W = `FLK cat kedi|LIVING dog köpek|LIVING rabbit tavşan|FLK cow inek|FLK elephant fil|LIVING fish balık|LIVING parrot papağan|LIVING tree ağaç|LIVING ball top|LIVING car araba|LIVING apple elma|LIVING chair sandalye|LIVING bag çanta|PAIR key anahtar|PAIR door kapı|PAIR shoe ayakkabı|PAIR foot ayak|PAIR tooth diş|PAIR cloud bulut|PAIR umbrella şemsiye|PAIR flower çiçek|PAIR nail çivi|PAIR hammer çekiç|PAIR letter mektup|PAIR envelope zarf|PAIR pencil kalem|PAIR phone telefon|OS egg yumurta|OS milk süt|OS cheese peynir|OBJECT bread ekmek|HOTCOLD sun güneş|HOTCOLD ice buz|HOTCOLD soup çorba|HOTCOLD iron ütü|TASTE watermelon karpuz|TASTE lemon limon|TASTE pasta makarna|TASTE simit simit|FRUIT_VEG banana muz|FRUIT_VEG grapes üzüm|FRUIT_VEG strawberry çilek|FRUIT_VEG orange portakal|FRUIT_VEG carrot havuç|FRUIT_VEG pepper biber|FRUIT_VEG tomato domates|TOY train tren|TOY kite uçurtma|TOY drum davul|HOUSE scissors makas|HOUSE comb tarak|HOUSE pillow yastık|HOUSE bucket kova|HOUSE broom süpürge|HOUSE clock saat|HOUSE lamp lamba|WILD lion aslan|WILD giraffe zürafa|WILD zebra zebra|WILD monkey maymun|WILD bear ayı|WILD fox tilki|WILD squirrel sincap|WILD hedgehog kirpi|SEA dolphin yunus|SEA crab yengeç|SEA turtle kaplumbağa|SEA octopus ahtapot|VEHICLE plane_f uçak|VEHICLE ship_f gemi|VEHICLE bus_f otobüs|OS chick civciv|OS hen tavuk|OS frog kurbağa|OS butterfly kelebek|OS caterpillar tırtıl|OS seed tohum|NEW2 glasses gözlük|NEW2 flashlight fener|NEW2 rope ip|NEW2 magnet mıknatıs|NEW2 box kutu|NEW2 helmet kask|NEW2 belt kemer|NEW1 paper kâğıt|NEW1 shovel kürek|NEW1 paintbrush fırça|NEW1 paint boya|NEW1 straw pipet|NEW1 notebook defter|NEW1 potato patates|NEW1 onion soğan|NEW1 tea çay|EF balina balina|EF at at|EF deve deve|EF fare fare|EF karinca karınca|EF kurabiye kurabiye`
  .split("|").map(x => { const [p, k, w] = x.split(" "); return { p, k, w }; });
const phSrc = (x) => { try{ const o = PH_PACK[x.p] && PH_PACK[x.p](); return (o && o[x.k]) || ""; }catch(e){ return ""; } };
const phPic = (x) => skImg(phSrc(x));
const PH_V = "aeıioöuüâî";
/* Türkçe heceleme: iki ünlü arasında tek ünsüz sonraki heceye geçer, birden çok ünsüzün yalnız sonuncusu geçer; yan yana ünlüler ayrı hecedir */
function phSyl(w){ const vs = [...w].map((c, i) => PH_V.includes(c) ? i : -1).filter(i => i >= 0), cuts = []; for(let j = 1; j < vs.length; j++){ const a = vs[j - 1], b = vs[j]; cuts.push(b - a - 1 === 0 ? b : b - 1); }
  const out = []; let pr = 0; cuts.forEach(c => { out.push(w.slice(pr, c)); pr = c; }); out.push(w.slice(pr)); return out; }
const phBank = () => PH_W.filter(x => phSrc(x));
/* seçenek sırası: bazı sayfalarda düğmeler sabit sıradadır (Başta–Ortada–Sonda, Gerçek–Uydurma, 1.–2.–3.); bazılarında karışık, ama seslendirme gösterilen sıraya göre yapılır */
function phQ(stim, opts, ans, extra, fixed){ if(fixed) return Object.assign({ stim, opts, ans }, extra || {}); const ord = shuffleArray(opts.map((_, i) => i)); return Object.assign({ stim, opts: ord.map(i => opts[i]), ans: ord.indexOf(ans), _ord: ord }, extra || {}); }
const phEar = () => `<svg viewBox="0 0 100 100" style="width:min(30vw, 110px);height:auto;display:block;margin:auto"><circle cx="50" cy="50" r="46" fill="#FFF1F7"/><path d="M38 70C30 62 30 50 33 42C37 30 52 24 62 32C72 40 68 52 60 58C55 62 56 70 50 76C46 80 40 78 38 70Z" fill="none" stroke="#C2185B" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M48 46C50 40 58 42 56 48" fill="none" stroke="#C2185B" stroke-width="5" stroke-linecap="round"/><path d="M76 34Q84 50 76 66M84 26Q96 50 84 74" fill="none" stroke="#F06292" stroke-width="4" stroke-linecap="round"/></svg>`;
const phBig = (t) => `<span style="font-size:22px;font-weight:900;line-height:1.15">${t}</span>`;
const PH_N = () => Math.max(6, YZ_N());

/* ===== ses (ton, gürültü) ===== */
/* KURAL (Fonolojik İşlemleme sesleri, 2026-11-30): tonlar (Uzun mu Kısa mı?, İnce mi Kalın mı?) uyaran sesi yolundan (stimTone) çalar, ses efektleri kapalı olsa da çalar; Gürültüde Dinle'de kelime okunurken arkada süzülmüş hışırtı çalar.
   Soru açılınca ve "Bir daha dinle"ye basınca aynı sesler baştan çalar; önceki soru sesleri yarıda kesilir */
function phTones(list){ const tok = window._saySeqTok = (window._saySeqTok || 0) + 1; zaAudioPlay((ctx) => { let t = ctx.currentTime + 0.05; list.forEach(x => { stimTone(ctx, x.f, t, x.d, 0.62); t += x.d + (x.gap || 0.55); }); }, 400); return tok; }
let _phNoise = null;
function phNoiseStop(){ try{ if(_phNoise){ _phNoise.stop(); _phNoise = null; } }catch(e){ _phNoise = null; } }
function phNoise(sec, vol){ phNoiseStop(); zaAudioPlay((ctx) => { try{ const len = Math.floor(ctx.sampleRate * sec), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0); let b = 0; for(let i = 0; i < len; i++){ b = 0.97 * b + 0.03 * (Math.random() * 2 - 1); d[i] = (Math.random() * 2 - 1) * 0.55 + b * 4; }
  const src = ctx.createBufferSource(), lp = ctx.createBiquadFilter(), g = ctx.createGain(), t0 = ctx.currentTime + 0.02; src.buffer = buf; lp.type = "lowpass"; lp.frequency.value = 2600; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.25); g.gain.setValueAtTime(vol, t0 + sec - 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t0 + sec);
  src.connect(lp); lp.connect(g); g.connect(stimBus(ctx)); src.start(t0); src.stop(t0 + sec + 0.05); _phNoise = src; }catch(e){} }, 400); }
const _phQzSay0 = qzSay;
qzSay = function(tr){ const st = mtState; if(tr && (tr.phTones || tr.phNoise)){ const ti = st && st.ti, ok = () => mtState === st && st.ti === ti;
    window._saySeqTok = (window._saySeqTok || 0) + 1; if(tr.say) sayTask(tr.say, 0.9); const wait = tr.say ? sayDur(tr.say, 0.9) + 350 : 150;
    mtLater(() => { if(!ok()) return; if(tr.phTones) phTones(tr.phTones); else { phNoise(tr.phNoise.sec, tr.phNoise.vol); mtLater(() => { if(ok()) sayTask(tr.phNoise.word, 0.85); }, 700); } }, wait); return; }
  return _phQzSay0(tr); };

/* ===================== SES FARKINDALIĞI ===================== */
/* --- Heceye Göre Grupla (Hece Sayısına Dokun'dan uyarlama: hece saymak yerine hece sayısına göre gruplamak). Üç resmin hece sayısı aynı, biri farklı; farklı olanı bul.
   Kolay: hece farkı büyük (1 ile 3). Orta ve Zor: fark bir hece; okul sonrası Zor'da 3 ve 4 heceli kelimeler de var. Resimlerin adları gösterilen sırayla okunur --- */
const PH_SO = { pre:{ k:[3, 3, 4], pairs:[[[1, 3], [3, 1]], [[1, 2], [2, 1], [2, 3], [3, 2]], [[2, 3], [3, 2], [1, 2]]] }, post:{ k:[3, 4, 4], pairs:[[[1, 3], [3, 1], [2, 4]], [[1, 2], [2, 3], [3, 2]], [[2, 3], [3, 2], [3, 4], [4, 3]]] } };
function phSylOddTrials(){ const t = yzT(), c = PH_SO[isPre() ? "pre" : "post"], K = c.k[t], B = phBank(), by = {}, out = [], sig = new Set(); B.forEach(x => { const n = phSyl(x.w).length; (by[n] = by[n] || []).push(x); });
  for(let g = 0; g < 300 && out.length < PH_N(); g++){ const [a, b] = randomItem(c.pairs[t]); if(!by[a] || !by[b] || by[a].length < K - 1) continue; const same = shuffleArray(by[a]).slice(0, K - 1), odd = randomItem(by[b]), key = odd.w; if(sig.has(key) && g < 200) continue; sig.add(key);
    const items = [odd].concat(same), q = phQ("", items.map(phPic), 0, { prompt:"Hangisinin <b>hece sayısı</b> ötekilerden farklı? El çırparak say.", replay:true, phAns: odd.w });
    q.sayParts = ["Hangisinin hece sayısı ötekilerden farklı?"].concat(q._ord.map(i => items[i].w)); q.gap = 420; out.push(q); }
  return out; }

/* --- Ortadaki Ses (Aynı Sesle Başlayanı Bul'dan uyarlama: baştaki ses yerine ortadaki ses). Okul öncesi: üç heceli kelimelerin ortadaki hecesi. Okul sonrası Kolay: üç harfli kelimelerin ortadaki sesi (ünlü);
   Orta ve Zor: ortadaki hece; Zor'da çeldiricilerden birinde aynı hece başta ya da sonda geçer --- */
function phMidTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 3, 3][t] : [3, 3, 4][t], B = phBank(), out = [], sig = new Set(), mode = !pre && t === 0 ? "ses" : "hece";
  for(let g = 0; g < 400 && out.length < PH_N(); g++){ let tgt, key, dis, label;
    if(mode === "ses"){ const P = B.filter(x => [...x.w].length === 3 && PH_V.includes(x.w[1])); tgt = randomItem(P); key = tgt.w[1]; dis = shuffleArray(P.filter(x => x.w[1] !== key)); label = key; }
    else { const P = B.filter(x => phSyl(x.w).length === 3); tgt = randomItem(P); key = phSyl(tgt.w)[1]; label = key;
      const other = P.filter(x => phSyl(x.w)[1] !== key); const trap = t === 2 ? B.filter(x => x !== tgt && phSyl(x.w).length >= 2 && phSyl(x.w)[1] !== key && phSyl(x.w).includes(key)) : []; dis = shuffleArray(trap).slice(0, 1).concat(shuffleArray(other)); }
    dis = dis.filter((x, i, A) => A.findIndex(y => y.w === x.w) === i).slice(0, K - 1); if(dis.length < K - 1 || sig.has(tgt.w + key)) continue; sig.add(tgt.w + key);
    const q = mode === "ses" ? `Ortasında <b>“${label}”</b> sesi olan hangisi?` : `Ortadaki hecesi <b>“${label}”</b> olan hangisi?`, items = [tgt].concat(dis), tr = phQ(phEar(), items.map(phPic), 0, { raw:true, prompt: q, replay:true, phAns: tgt.w });
    tr.sayParts = [q.replace(/<[^>]+>/g, "").replace(/[“”]/g, "")].concat(tr._ord.map(i => items[i].w)); tr.gap = 420; out.push(tr); }
  return out; }

/* --- Kafiyeli Çifti Bul (Sonu Benziyor mu?'dan uyarlama: evet–hayır yerine resimler arasından kafiyeli eşi bulmak). Sonu aynı biten kelime (uçak–tarak, buz–muz, kemer–fener).
   Zor'da çeldiricilerden biri aynı hece ile başlar (uçak–uçurtma) — baş benzerliği kafiye değildir --- */
const phRk = (w) => w.slice(-2);
function phRhymeTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 3, 3][t] : [3, 3, 4][t], B = phBank(), by = {}, out = [], sig = new Set(); B.forEach(x => { (by[phRk(x.w)] = by[phRk(x.w)] || []).push(x); });
  const keys = Object.keys(by).filter(k => by[k].length >= 2);
  for(let g = 0; g < 400 && out.length < PH_N(); g++){ const k = randomItem(keys), [a, b] = shuffleArray(by[k]).slice(0, 2), pk = [a.w, b.w].sort().join(); if(sig.has(pk) && g < 250) continue; sig.add(pk);
    let pool = B.filter(x => phRk(x.w) !== k && x.w.slice(-1) !== a.w.slice(-1)); if(t === 2){ const trap = pool.filter(x => phSyl(x.w)[0] === phSyl(a.w)[0]); pool = shuffleArray(trap).slice(0, 1).concat(shuffleArray(pool)); } else pool = shuffleArray(pool);
    const dis = pool.filter((x, i, A) => A.findIndex(y => y.w === x.w) === i).slice(0, K - 1); if(dis.length < K - 1) continue;
    const items = [b].concat(dis), tr = phQ(`<div style="width:min(34vw, 120px);margin:0 auto">${phPic(a)}</div>`, items.map(phPic), 0, { raw:true, prompt:`<b>${a.w}</b> ile <b>kafiyeli</b> olan hangisi?`, replay:true, phAns: b.w });
    tr.sayParts = [`${a.w} ile kafiyeli olan hangisi?`].concat(tr._ord.map(i => items[i].w)); tr.gap = 420; out.push(tr); }
  return out; }

/* --- Heceleri Birleştir: kelime hece hece, aralıklı okunur (“a … ra … ba”); birleşince hangi kelime olur? Zor'da aralık uzar ve çeldiriciler aynı hece ile başlar --- */
function phBlendTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 3, 3][t] : [3, 4, 4][t], B = phBank(), out = [], sig = new Set(), want = t === 0 ? [2] : t === 1 ? [2, 3] : pre ? [3] : [3, 4];
  for(let g = 0; g < 400 && out.length < PH_N(); g++){ const P = B.filter(x => want.includes(phSyl(x.w).length)), tgt = randomItem(P); if(sig.has(tgt.w)) continue; sig.add(tgt.w);
    let pool = B.filter(x => x !== tgt); if(t >= 1){ const same = pool.filter(x => phSyl(x.w)[0] === phSyl(tgt.w)[0]); pool = shuffleArray(same).slice(0, t === 2 ? 2 : 1).concat(shuffleArray(pool)); } else pool = shuffleArray(pool);
    const dis = pool.filter((x, i, A) => A.findIndex(y => y.w === x.w) === i).slice(0, K - 1); if(dis.length < K - 1) continue;
    const S = phSyl(tgt.w), stim = `<div style="display:flex;gap:6px;justify-content:center;align-items:center">${S.map(() => `<span style="width:30px;height:30px;border-radius:50%;background:#F8BBD0;border:3px solid #C2185B;display:inline-block"></span>`).join("")}</div>`;
    const tr = phQ(stim, [tgt].concat(dis).map(phPic), 0, { raw:true, prompt:"Heceleri birleştir. <b>Hangi kelime</b> oldu?", replay:true, phAns: tgt.w });
    tr.sayParts = ["Heceleri birleştir."].concat(S); tr.gap = t === 2 ? 650 : 420; out.push(tr); }
  return out; }

/* --- Sesin Yeri: kelimede söylenen hece başta mı, ortada mı, sonda mı? Düğmeler sabit sırada (Başta – Ortada – Sonda); iki heceli kelimelerde yalnız Başta ve Sonda --- */
const phPosBtn = (i, n) => `<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><span style="display:flex;gap:3px">${Array.from({length: n}, (_, j) => `<span style="width:16px;height:16px;border-radius:4px;background:${j === (n === 2 ? (i ? 1 : 0) : i) ? "#C2185B" : "#F3D3E0"}"></span>`).join("")}</span><b style="font-size:15px">${n === 2 ? ["Başta","Sonda"][i] : ["Başta","Ortada","Sonda"][i]}</b></div>`;
function phPosTrials(){ const t = yzT(), pre = isPre(), B = phBank(), out = [], sig = new Set(), n = t === 0 ? 2 : 3;
  const P = B.filter(x => t === 0 ? phSyl(x.w).length === 2 : phSyl(x.w).length === 3 || (!pre && t === 2 && phSyl(x.w).length === 4));
  for(let g = 0; g < 400 && out.length < PH_N(); g++){ const x = randomItem(P), S = phSyl(x.w), pos = t === 0 ? Math.floor(Math.random() * 2) : Math.floor(Math.random() * 3), idx = t === 0 ? (pos ? S.length - 1 : 0) : pos === 0 ? 0 : pos === 2 ? S.length - 1 : 1 + Math.floor(Math.random() * (S.length - 2));
    const syl = S[idx]; if(S.filter(s => s === syl).length > 1) continue; const key = x.w + syl; if(sig.has(key)) continue; sig.add(key);
    const tr = phQ(`<div style="width:min(34vw, 120px);margin:0 auto">${phPic(x)}</div>`, Array.from({length: n}, (_, i) => phPosBtn(i, n)), pos, { raw:true, text:true, fixed:true, prompt:`<b>${x.w}</b> · “<b>${syl}</b>” hecesi nerede?`, replay:true, phAns: pos }, true);
    tr.sayParts = [x.w, `${syl} hecesi nerede?`]; tr.gap = 350; out.push(tr); }
  return out; }

/* --- Ses Say (okul öncesinde yok): kelimede kaç ses var? Türkçede her harf bir ses (ğ içeren kelimeler sorulmaz). Kolay 2–3, Orta 4, Zor 5–6 sesli kelimeler --- */
function phSndTrials(){ const t = yzT(), B = phBank().filter(x => !/[ğâî]/.test(x.w)), out = [], sig = new Set(), want = [[2, 3], [4, 4], [5, 6]][t], K = [3, 4, 4][t];
  for(let g = 0; g < 300 && out.length < PH_N(); g++){ const P = B.filter(x => [...x.w].length >= want[0] && [...x.w].length <= want[1]); if(!P.length) break; const x = randomItem(P); if(sig.has(x.w)) continue; sig.add(x.w); const n = [...x.w].length;
    const opts = [n].concat(shuffleArray([n - 1, n + 1, n + 2, n - 2].filter(v => v > 0))).slice(0, K);
    out.push(Object.assign(phQ(`<div style="width:min(34vw, 120px);margin:0 auto">${phPic(x)}</div>`, opts.map(v => phBig(v)), 0, { raw:true, text:true, prompt:`<b>${x.w}</b> · kelimede <b>kaç ses</b> var?`, replay:true, phAns: n }), { sayParts:[x.w, "Kelimede kaç ses var?"] })); }
  return out; }

/* ===================== HIZLI İSİMLENDİRME ===================== */
/* --- Gerçek mi Uydurma mı? (Anlam Kararı'ndan uyarlama: anlam yerine kelimenin gerçek olup olmadığına hızlı karar). Uydurma kelimeler gerçek kelimeden türetilir:
   Kolay: heceler yer değiştirir (kedi → dike). Orta: bir ünlü değişir. Zor: bir ünsüz değişir (en yakın benzerlik). Yarısı gerçek, yarısı uydurma --- */
const PH_VSWAP = { a:"e", e:"a", ı:"i", i:"ı", o:"ö", ö:"o", u:"ü", ü:"u" }, PH_CSWAP = { b:"p", p:"b", d:"t", t:"d", k:"g", g:"k", c:"ç", ç:"c", v:"f", f:"v", z:"s", s:"z", m:"n", n:"m", l:"r", r:"l" };
function phFake(w, t){ const real = new Set(PH_W.map(x => x.w)); for(let z = 0; z < 20; z++){ let f;
    if(t === 0){ const S = phSyl(w); if(S.length < 2) return null; f = S.slice(1).concat(S[0]).join(""); }
    else { const ch = [...w], idx = ch.map((c, i) => (t === 1 ? PH_V.includes(c) && PH_VSWAP[c] : !PH_V.includes(c) && PH_CSWAP[c]) ? i : -1).filter(i => i >= 0); if(!idx.length) return null; const i = randomItem(idx); ch[i] = t === 1 ? PH_VSWAP[ch[i]] : PH_CSWAP[ch[i]]; f = ch.join(""); }
    if(f !== w && !real.has(f)) return f; } return null; }
function phRealTrials(){ const t = yzT(), B = phBank().filter(x => !/\s/.test(x.w)), out = [], seq = shuffleArray(Array.from({length: PH_N()}, (_, i) => i % 2 === 0)), used = new Set();
  for(const real of seq){ let w = null; for(let z = 0; z < 40 && !w; z++){ const x = randomItem(B); if(used.has(x.w)) continue; const f = real ? x.w : phFake(x.w, t); if(f){ used.add(x.w); w = f; } } if(!w) continue;
    out.push(phQ(phEar(), [`<b style="font-size:20px;line-height:1.2;color:#1E8E4B">✓<br>Gerçek</b>`, `<b style="font-size:20px;line-height:1.2;color:#C2185B">✗<br>Uydurma</b>`], real ? 0 : 1, { raw:true, text:true, fixed:true, prompt:"Bu <b>gerçek bir kelime</b> mi, <b>uydurma</b> mı?", say: w, replay:true, phAns: real ? "g" : "u" }, true)); }
  return out; }

/* --- Kelimeyi Resimle Eşle (okul öncesinde yok): yazılı kelimeyi oku, resmini hızla bul. Zor'da çeldiriciler aynı iki harfle başlar (ke-di, ke-mer, ke-lebek) --- */
function phWordPicTrials(){ const t = yzT(), K = [3, 4, 4][t], B = phBank(), out = [], sig = new Set();
  for(let g = 0; g < 400 && out.length < PH_N(); g++){ const x = randomItem(B.filter(y => t === 0 ? [...y.w].length <= 4 : true)); if(sig.has(x.w)) continue;
    let pool = B.filter(y => y !== x); if(t >= 1){ const same = pool.filter(y => y.w.slice(0, t === 2 ? 2 : 1) === x.w.slice(0, t === 2 ? 2 : 1)); pool = shuffleArray(same).concat(shuffleArray(pool)); } else pool = shuffleArray(pool);
    const dis = pool.filter((y, i, A) => A.findIndex(z => z.w === y.w) === i).slice(0, K - 1); if(dis.length < K - 1 || (t === 2 && !B.some(y => y !== x && y.w.slice(0, 2) === x.w.slice(0, 2)))) continue; sig.add(x.w);
    out.push(phQ(`<div style="font-size:34px;font-weight:900;letter-spacing:1px;color:#1F3A5C;text-align:center;padding:6px 14px;border:3px solid #F8BBD0;border-radius:14px;background:#fff;display:inline-block">${x.w}</div>`, [x].concat(dis).map(phPic), 0, { raw:true, prompt:"Kelimeyi oku. <b>Resmine</b> dokun.", replay:false, phAns: x.w })); }
  return out; }

/* --- Duyduğun Sesin Harfi (okul öncesinde yok; Simge Arama: Harf Arama'dan uyarlama — görerek aramak yerine duyduğunu harfle eşlemek). Bir hece okunur; yazılışını bul.
   Kolay: tek ünlü. Orta: açık hece (ma, ku). Zor: birbirine benzeyen heceler (ba–pa, de–te) --- */
function phHearTrials(){ const t = yzT(), K = [3, 4, 4][t], out = [], sig = new Set(), CON = ["b","c","ç","d","f","g","k","l","m","n","p","r","s","ş","t","v","y","z"], VOW = ["a","e","ı","i","o","ö","u","ü"];
  for(let g = 0; g < 400 && out.length < PH_N(); g++){ let tgt, dis;
    if(t === 0){ tgt = randomItem(VOW); dis = shuffleArray(VOW.filter(v => v !== tgt)); }
    else { const c = randomItem(CON), v = randomItem(VOW); tgt = c + v; dis = t === 1 ? shuffleArray(CON.filter(x => x !== c)).map(x => x + v).concat(shuffleArray(VOW.filter(x => x !== v)).map(x => c + x)) : [PH_CSWAP[c] ? PH_CSWAP[c] + v : null, c + (PH_VSWAP[v] || v), (PH_CSWAP[c] || c) + (PH_VSWAP[v] || v)].filter(x => x && x !== tgt).concat(shuffleArray(CON.filter(x => x !== c)).map(x => x + v)); }
    dis = [...new Set(dis)].slice(0, K - 1); if(dis.length < K - 1 || sig.has(tgt)) continue; sig.add(tgt);
    out.push(phQ(phEar(), [tgt].concat(dis).map(phBig), 0, { raw:true, text:true, prompt:"Duyduğun sesin <b>yazılışı</b> hangisi?", say: tgt, replay:true, phAns: tgt })); }
  return out; }

/* ===================== İŞİTSEL AYIRT ETME ===================== */
/* --- Aynı mı Duydun? (Aynı mı?'dan uyarlama: görerek değil işiterek karşılaştırma). İki kelime arka arkaya okunur; aynı mı, farklı mı?
   Kolay: farklıysa tamamen farklı kelimeler. Orta: ilk ses farklı (bal–pal). Zor: ortadaki ya da sondaki tek ses farklı --- */
function phMinPair(w, t){ const ch = [...w], idx = ch.map((c, i) => !PH_V.includes(c) && PH_CSWAP[c] ? i : -1).filter(i => i >= 0).filter(i => t === 1 ? i === 0 || i === 1 : i > 1); if(!idx.length) return null; const i = t === 1 ? idx[0] : randomItem(idx); ch[i] = PH_CSWAP[ch[i]]; const f = ch.join(""); return f !== w ? f : null; }
function phSameTrials(){ const t = yzT(), B = phBank(), out = [], seq = shuffleArray(Array.from({length: PH_N()}, (_, i) => i % 2 === 0)), used = new Set();
  for(const same of seq){ let a = null, b = null; for(let z = 0; z < 40 && !a; z++){ const x = randomItem(B); if(used.has(x.w)) continue; if(same){ a = b = x.w; } else if(t === 0){ const y = randomItem(B.filter(y => y.w !== x.w && phSyl(y.w).length === phSyl(x.w).length)); if(y){ a = x.w; b = y.w; } } else { const f = phMinPair(x.w, t); if(f){ a = x.w; b = f; } } if(a) used.add(x.w); } if(!a) continue;
    out.push(phQ(phEar(), [`<b style="font-size:19px;line-height:1.2;color:#1E8E4B">= <br>Aynı</b>`, `<b style="font-size:19px;line-height:1.2;color:#C2185B">≠<br>Farklı</b>`], same ? 0 : 1, { raw:true, text:true, fixed:true, prompt:"İki kelime <b>aynı mı</b>, <b>farklı mı</b>?", sayParts:[a, b], gap: 600, replay:true, phAns: a + "/" + b }, true)); }
  return out; }

/* --- Farklı Sesleneni Bul: üç (Zor'da dört) kelime okunur; biri ötekilerden farklı. Hangisi? Farklı olan, aynı kelimenin bir sesi değişmiş hâlidir --- */
const phNumBtn = (i) => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><svg viewBox="0 0 40 30" style="width:40px;height:30px"><path d="M6 11H13L22 4V26L13 19H6Z" fill="#F06292" stroke="#C2185B" stroke-width="2" stroke-linejoin="round"/><path d="M27 10Q31 15 27 20M31 6Q38 15 31 24" fill="none" stroke="#C2185B" stroke-width="2.4" stroke-linecap="round"/></svg><b style="font-size:17px">${i + 1}.</b></div>`;
function phOddTrials(){ const t = yzT(), pre = isPre(), n = !pre && t === 2 ? 4 : 3, B = phBank(), out = [], sig = new Set();
  for(let g = 0; g < 400 && out.length < PH_N(); g++){ const x = randomItem(B); if(sig.has(x.w)) continue; const f = t === 0 ? (randomItem(B.filter(y => y.w !== x.w && phSyl(y.w).length === phSyl(x.w).length)) || {}).w : phMinPair(x.w, t === 1 ? 1 : 2); if(!f) continue; sig.add(x.w);
    const pos = Math.floor(Math.random() * n), parts = Array.from({length: n}, (_, i) => i === pos ? f : x.w);
    out.push(phQ(phEar(), Array.from({length: n}, (_, i) => phNumBtn(i)), pos, { raw:true, text:true, fixed:true, prompt:"Kelimelerden <b>biri farklı</b>. Kaçıncısı?", sayParts: parts, gap: 650, replay:true, phAns: pos }, true)); }
  return out; }

/* --- Kaç Kez Duydun?: kelimeler arka arkaya okunur; resimdeki kelimeyi kaç kez duydun? Kolay 4 kelime, Orta 6, Zor 8 ve araya kafiyeli bir kelime (top – kop gibi değil, gerçek: buz – muz) karışır --- */
function phCountTrials(){ const t = yzT(), pre = isPre(), L = [4, 6, 8][t], K = pre ? [3, 3, 4][t] : [3, 4, 4][t], B = phBank(), out = [], sig = new Set();
  for(let g = 0; g < 300 && out.length < PH_N(); g++){ const x = randomItem(B.filter(y => phSyl(y.w).length <= 2)); if(sig.has(x.w) && g < 150) continue; sig.add(x.w);
    const n = 1 + Math.floor(Math.random() * (t === 0 ? 2 : 3)), rhy = B.filter(y => y.w !== x.w && phRk(y.w) === phRk(x.w)), fill = shuffleArray(B.filter(y => y.w !== x.w && phRk(y.w) !== phRk(x.w))).slice(0, L - n).map(y => y.w);
    if(t === 2 && rhy.length) fill[0] = randomItem(rhy).w; let seq = shuffleArray(Array(n).fill(x.w).concat(fill)); for(let z = 0; z < 20 && seq.some((w, i) => i && w === x.w && seq[i - 1] === x.w); z++) seq = shuffleArray(seq);
    const opts = [n].concat(shuffleArray([n - 1, n + 1, n + 2].filter(v => v >= 0))).slice(0, K);
    out.push(phQ(`<div style="width:min(30vw, 104px);margin:0 auto">${phPic(x)}</div>`, opts.map(v => phBig(v)), 0, { raw:true, text:true, prompt:`<b>${x.w}</b> kelimesini <b>kaç kez</b> duydun?`, sayParts:[`${x.w} kelimesini say.`].concat(seq), gap: 380, replay:true, phAns: n })); }
  return out; }

/* --- Uzun mu Kısa mı? ve İnce mi Kalın mı?: iki (okul sonrası Zor'da üç) ton çalar. Kolay farklar büyük, Zor'da küçük (süre oranı 3 → 1,4; perde 12 → 2 yarım ton) --- */
function phToneTrials(kind){ const t = yzT(), pre = isPre(), n = !pre && t === 2 ? 3 : 2, out = [];
  for(let g = 0; g < PH_N(); g++){ const pos = Math.floor(Math.random() * n), ratio = kind === "len" ? [3, 2, 1.45][t] : Math.pow(2, [12, 5, 2.5][t] / 12), base = kind === "len" ? 0.32 : 330 + Math.floor(Math.random() * 150);
    const tones = Array.from({length: n}, (_, i) => kind === "len" ? { f: 520, d: i === pos ? base * ratio : base, gap: 0.6 } : { f: i === pos ? base * ratio : base, d: 0.55, gap: 0.6 });
    if(n === 3 && kind === "len") tones.forEach((x, i) => { if(i !== pos) x.d = base * (i % 2 ? 1 : 1.15); });   /* üç tonda öteki ikisi de biraz farklı: en uzunu bul */
    if(n === 3 && kind === "pitch") tones.forEach((x, i) => { if(i !== pos) x.f = base * (i % 2 ? 1 : Math.pow(2, 1 / 12)); });
    const q = kind === "len" ? (n === 3 ? "En <b>uzun</b> ses kaçıncıydı?" : "Hangi ses daha <b>uzun</b>du?") : (n === 3 ? "En <b>ince</b> ses kaçıncıydı?" : "Hangi ses daha <b>ince</b>ydi?");
    out.push(phQ(phEar(), Array.from({length: n}, (_, i) => phNumBtn(i)), pos, { raw:true, text:true, fixed:true, prompt: q, say: q.replace(/<[^>]+>/g, "").replace("kaçıncıydı", "hangisi").replace("Hangi ses daha uzundu?", "Dinle. Hangisi daha uzun?").replace("Hangi ses daha inceydi?", "Dinle. Hangisi daha ince?"), phTones: tones, replay:true, phAns: pos }, true)); }
  return out; }

/* --- Gürültüde Dinle: arkada hışırtı varken bir kelime okunur; resmini bul. Gürültü düzeyle artar; Zor'da çeldiricilerden biri kafiyelidir (buz – muz) --- */
function phNoiseTrials(){ const t = yzT(), pre = isPre(), K = pre ? [3, 3, 4][t] : [4, 4, 4][t], B = phBank(), out = [], sig = new Set();
  for(let g = 0; g < 400 && out.length < PH_N(); g++){ const x = randomItem(B); if(sig.has(x.w)) continue; let pool = B.filter(y => y !== x); if(t === 2){ const r = pool.filter(y => phRk(y.w) === phRk(x.w)); if(!r.length) continue; pool = shuffleArray(r).slice(0, 1).concat(shuffleArray(pool)); } else pool = shuffleArray(pool);
    const dis = pool.filter((y, i, A) => A.findIndex(z => z.w === y.w) === i).slice(0, K - 1); if(dis.length < K - 1) continue; sig.add(x.w);
    out.push(phQ(phEar(), [x].concat(dis).map(phPic), 0, { raw:true, prompt:"Gürültünün içinde <b>hangi kelimeyi</b> duydun?", say:"Dinle.", phNoise:{ sec: 2.6, vol: [0.10, 0.17, 0.25][t], word: x.w }, replay:true, phAns: x.w })); }
  return out; }

/* --- Eksik Ses (okul öncesinde yok): resmin adı yazılı ama bir harfi eksik; kelime okunur, eksik sesi bul. Kolay: ilk harf. Orta: son harf. Zor: ortadan bir harf, çeldiriciler benzer sesler (b–p, d–t) --- */
function phGapTrials(){ const t = yzT(), K = [3, 4, 4][t], B = phBank().filter(x => !/[âî]/.test(x.w) && [...x.w].length >= 3), out = [], sig = new Set(), ALL = [..."abcçdefgğhıijklmnoöprsştuüvyz"];
  for(let g = 0; g < 400 && out.length < PH_N(); g++){ const x = randomItem(B), ch = [...x.w], i = t === 0 ? 0 : t === 1 ? ch.length - 1 : 1 + Math.floor(Math.random() * (ch.length - 2)), c = ch[i], key = x.w + i; if(sig.has(key)) continue;
    let dis = t === 2 ? [PH_CSWAP[c], PH_VSWAP[c]].filter(Boolean).concat(shuffleArray(ALL)) : shuffleArray(ALL); dis = [...new Set(dis)].filter(y => y !== c && y !== "ğ").slice(0, K - 1); if(dis.length < K - 1) continue; sig.add(key);
    const shown = ch.map((y, j) => j === i ? `<span style="display:inline-block;min-width:22px;border-bottom:4px solid #C2185B;color:transparent">_</span>` : y).join("");
    out.push(phQ(`<div style="display:flex;align-items:center;gap:12px;justify-content:center"><div style="width:min(26vw, 96px)">${phPic(x)}</div><div style="font-size:30px;font-weight:900;letter-spacing:3px;color:#1F3A5C">${shown}</div></div>`, [c].concat(dis).map(phBig), 0, { raw:true, text:true, prompt:"Hangi ses <b>eksik</b>?", say: x.w, replay:true, phAns: c })); }
  return out; }

/* ===================== KAYIT ===================== */
const PH_QUIZ = { "ph-sylodd": phSylOddTrials, "ph-mid": phMidTrials, "ph-rhyme": phRhymeTrials, "ph-blend": phBlendTrials, "ph-pos": phPosTrials, "ph-snd": phSndTrials, "ph-real": phRealTrials, "ph-wordpic": phWordPicTrials, "ph-hear": phHearTrials,
  "ph-same": phSameTrials, "ph-odd": phOddTrials, "ph-count": phCountTrials, "ph-long": () => phToneTrials("len"), "ph-pitch": () => phToneTrials("pitch"), "ph-noise": phNoiseTrials, "ph-gap": phGapTrials };
Object.keys(PH_QUIZ).forEach(id => QZ_SPREAD_SKIP.add(id));   /* seçenek sırası anlamlı ya da adlar gösterilen sırayla okunur: karıştırma yalnız soru üretilirken */
Object.assign(QZ, Object.fromEntries(Object.entries(PH_QUIZ).map(([id, f]) => [id, () => f()])));
Object.assign(NEW_MT.build, Object.fromEntries(Object.entries(PH_QUIZ).map(([id, f]) => [id, () => { mtState = { kind:"quiz", qid:id, trials: f(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; }])));
const PH_EX = [ ["ph-sylodd", "Heceye Göre Grupla", "Farklı Olanı Bul", 7], ["ph-mid", "Ortadaki Ses", "Ortaya Kulak Ver", 8], ["ph-rhyme", "Kafiyeli Çifti Bul", "Kafiyeyi Bul", 7], ["ph-blend", "Heceleri Birleştir", "Dinle ve Birleştir", 7],
  ["ph-pos", "Sesin Yeri", "Yerini Bul", 7], ["ph-snd", "Ses Say", "Sesleri Say", 8, true], ["ph-real", "Gerçek mi Uydurma mı?", "Hızlı Karar Ver", 4], ["ph-wordpic", "Kelimeyi Resimle Eşle", "Oku ve Bul", 4, true], ["ph-hear", "Duyduğun Sesin Harfi", "Dinle ve Bul", 5, true],
  ["ph-same", "Aynı mı Duydun?", "Dinle ve Karşılaştır", 5], ["ph-odd", "Farklı Sesleneni Bul", "Farklıyı Bul", 6], ["ph-count", "Kaç Kez Duydun?", "Dinle ve Say", 8], ["ph-long", "Uzun mu Kısa mı?", "Süreyi Dinle", 6], ["ph-pitch", "İnce mi Kalın mı?", "Perdeyi Dinle", 6],
  ["ph-noise", "Gürültüde Dinle", "Kelimeyi Seç", 6], ["ph-gap", "Eksik Ses", "Eksiği Tamamla", 6, true] ];
PH_EX.forEach(([id, label, st, sf, postOnly]) => { if(EXERCISES.some(e => e.id === id)) return;
  EXERCISES.push({ id, readingLevel: postOnly ? ["post"] : ["pre","post"], label, isMt: true, attrs: [], speedFactor: sf,   /* yeni çalışma (2026-11-30, Fonolojik İşlemleme) */
    isDone: () => !!mtState && mtState.phase === "done", randomItem: () => ({}), stages: [ { label: st, instruction: () => ``, example: () => `` } ] }); });
if(!CATEGORIES.some(c => c.id === PH_CAT)) CATEGORIES.push({
  id: PH_CAT, readingLevel:["pre","post"], label:"Fonolojik İşlemleme", sub:"Ses Farkındalığı · Hızlı İsimlendirme · İşitsel Ayırt Etme", hidden: PH_HIDDEN,
  purpose:"Okumanın temelindeki ses becerilerini çalıştırır: kelimeleri hecelerine ve seslerine ayırma, sesleri birleştirme, benzer sesleri ayırt etme ve duyduğunu hızla tanıyıp harfle eşleme.",
  color:"#D9468F", group:"Ses ve Okuma",
  exerciseIds:["ph-blend","ph-same","ph-sylodd","ph-real","ph-long","ph-rhyme","ph-count","ph-pos","ph-wordpic","ph-noise","ph-mid","ph-pitch","ph-snd","ph-odd","ph-hear","ph-gap"],
  exerciseGroups:[["Ses Farkındalığı", ["ph-sylodd","ph-mid","ph-rhyme","ph-blend","ph-pos","ph-snd"]], ["Hızlı İsimlendirme", ["ph-real","ph-wordpic","ph-hear"]], ["İşitsel Ayırt Etme", ["ph-same","ph-odd","ph-count","ph-long","ph-pitch","ph-noise","ph-gap"]]] });
CATEGORY_IMPACT[PH_CAT] = { good:"Kelimelerin hecelerini ve seslerini fark eder, sesleri birleştirir ve benzer sesleri ayırt eder; okumayı öğrenmeye hazırdır.",
  watch:"Heceleri ve sesleri ayırmakta, benzer sesleri (b–p, d–t) ayırt etmekte ya da duyduğunu harfle eşlemekte zorlanabilir; okuma ve yazmada bu zorluk görülebilir." };
DEV_REASON[PH_CAT] = "Okumanın ses temellerini destekler";
const _phCatIcon0 = categoryIconSVG;
categoryIconSVG = function(id, color){ if(id === PH_CAT){ const s = `stroke="${color}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"`;   /* KURAL (Fonolojik İşlemleme simgesi, 2026-11-30): kulak ve ses dalgaları — çizgi simge */
  return `<svg viewBox="0 0 100 100"><path d="M34 72C26 64 26 50 30 42C34 30 50 24 60 32C70 40 66 52 58 58C53 62 54 70 48 76C44 80 37 78 34 72Z" ${s} fill="${color}22"/><path d="M74 32Q82 50 74 68M84 24Q96 50 84 76" ${s}/></svg>`; } return _phCatIcon0(id, color); };
Object.assign(INSTR_SHORT, {
  "ph-sylodd":[() => "Resimlerin adlarını dinle, heceleri el çırparak say. Hece sayısı ötekilerden farklı olana dokun."],
  "ph-mid":   [() => "Söylenen sese ya da heceye kulak ver. Ortasında o ses olan kelimenin resmine dokun."],
  "ph-rhyme": [() => "Üstteki kelimeyi dinle. Sonu onunla aynı biten kelimenin resmine dokun."],
  "ph-blend": [() => "Heceler ayrı ayrı okunacak. Kafanda birleştir ve oluşan kelimenin resmine dokun."],
  "ph-pos":   [() => "Kelimeyi ve heceyi dinle. Hece kelimenin başında mı, ortasında mı, sonunda mı? Doğru yere dokun."],
  "ph-snd":   [() => "Kelimeyi dinle ve seslerini tek tek say. Kaç ses var? Sayıya dokun."],
  "ph-real":  [() => "Bir kelime okunacak. Gerçek bir kelime mi, uydurma mı? Hızlı karar ver."],
  "ph-wordpic":[() => "Kelimeyi oku ve resmine hızla dokun."],
  "ph-hear":  [() => "Bir ses okunacak. Yazılışına dokun."],
  "ph-same":  [() => "İki kelime arka arkaya okunacak. Aynı mı, farklı mı? Dikkatle dinle."],
  "ph-odd":   [() => "Kelimeler sırayla okunacak; biri ötekilerden farklı. Kaçıncı olduğunu bul."],
  "ph-count": [() => "Resimdeki kelimeyi aklında tut. Kelimeler okunurken onu her duyduğunda say."],
  "ph-long":  [() => "Sesleri dinle. Hangisi daha uzun sürdü? Onun sırasına dokun."],
  "ph-pitch": [() => "Sesleri dinle. Hangisi daha ince? Onun sırasına dokun."],
  "ph-noise": [() => "Arkada gürültü olacak. Okunan kelimeyi dikkatle dinle ve resmine dokun."],
  "ph-gap":   [() => "Kelimeyi dinle ve yazılışına bak. Boşluğa gelen sesi bul."] });
Object.assign(STRATEGIES, {
  "ph-sylodd":[0, "El Çırp", "Her resmin adını söylerken her hecede bir el çırp."], "ph-mid":[0, "Yavaşça Söyle", "Kelimeyi yavaşça söyle; ortadaki parçaya kulak ver."], "ph-rhyme":[0, "Sona Kulak Ver", "Kelimelerin başını değil, sonunu karşılaştır."],
  "ph-blend":[0, "Hızlıca Söyle", "Heceleri arka arkaya, gittikçe hızlı söyle."], "ph-pos":[0, "Parmağınla Göster", "Her hecede bir parmak aç; hece kaçıncı parmakta?"], "ph-snd":[0, "Harf Harf", "Kelimeyi çok yavaş söyle; her seste bir parmak aç."],
  "ph-real":[0, "Anlamı Var mı?", "Bu kelimeyi daha önce duydun mu? Bir şeyin adı mı?"], "ph-wordpic":[0, "İlk Harflere Bak", "Önce ilk harfleri oku, sonra sonuna bak."], "ph-hear":[0, "Sesi Tekrarla", "Duyduğun sesi içinden tekrar söyle, sonra harfe bak."],
  "ph-same":[0, "Her Sese Dikkat", "Kelimelerin başına, ortasına ve sonuna ayrı ayrı kulak ver."], "ph-odd":[0, "Say ve Hatırla", "Her kelimeyi duyduğunda içinden kaçıncı olduğunu söyle."], "ph-count":[0, "Parmakla Say", "Kelimeyi her duyduğunda bir parmak aç."],
  "ph-long":[0, "İçinden Say", "Ses sürerken içinden say: bir, iki… Uzun ses daha çok sayılır."], "ph-pitch":[0, "Kuş mu Ayı mı?", "İnce ses kuş gibi, kalın ses ayı gibidir."], "ph-noise":[0, "Sese Odaklan", "Hışırtıya değil, konuşan sese kulak ver."],
  "ph-gap":[0, "Yavaş Söyle", "Kelimeyi yavaşça söyle; boşluğa gelen sesi bul."] });
const PI = (inner) => inner;
Object.assign(SZ_ICONS, {
  "ph-sylodd": `${[0, 1, 2].map(i => `<circle cx="${24 + i * 26}" cy="44" r="10" fill="#F8BBD0" ${SZ_IC_S} stroke-width="2"/>`).join("")}<circle cx="76" cy="44" r="10" fill="#C2185B" ${SZ_IC_S} stroke-width="2"/><path d="M24 70H52" ${SZ_IC_S} stroke-width="5"/>`,
  "ph-mid": `${[0, 1, 2].map(i => `<rect x="${14 + i * 25}" y="36" width="22" height="26" rx="5" fill="${i === 1 ? "#C2185B" : "#F8BBD0"}" ${SZ_IC_S} stroke-width="2"/>`).join("")}<path d="M50 20V30M50 70V80" ${SZ_IC_S}/>`,
  "ph-rhyme": `<rect x="10" y="30" width="34" height="40" rx="6" fill="#FFF" ${SZ_IC_S}/><rect x="56" y="30" width="34" height="40" rx="6" fill="#FFF" ${SZ_IC_S}/><rect x="28" y="40" width="12" height="20" rx="3" fill="#C2185B"/><rect x="74" y="40" width="12" height="20" rx="3" fill="#C2185B"/>`,
  "ph-blend": `<circle cx="20" cy="50" r="9" fill="#F8BBD0" ${SZ_IC_S} stroke-width="2"/><circle cx="44" cy="50" r="9" fill="#F8BBD0" ${SZ_IC_S} stroke-width="2"/><path d="M58 50H70M66 44L72 50L66 56" ${SZ_IC_S} stroke-width="4"/><rect x="74" y="38" width="18" height="24" rx="5" fill="#C2185B"/>`,
  "ph-pos": `<rect x="12" y="38" width="76" height="24" rx="6" fill="#F8BBD0" ${SZ_IC_S}/><rect x="64" y="38" width="24" height="24" rx="6" fill="#C2185B"/><path d="M76 20V32M70 26L76 32L82 26" ${SZ_IC_S} stroke-width="4"/>`,
  "ph-snd": `${[0, 1, 2, 3].map(i => `<rect x="${12 + i * 20}" y="40" width="16" height="22" rx="4" fill="#F8BBD0" ${SZ_IC_S} stroke-width="2"/>`).join("")}<text x="50" y="86" text-anchor="middle" font-size="18" font-weight="900" fill="#C2185B">4</text>`,
  "ph-real": `<circle cx="32" cy="50" r="17" fill="#E3F7EC" ${SZ_IC_S}/><path d="M24 50L30 56L41 44" fill="none" stroke="#1E8E4B" stroke-width="5" stroke-linecap="round"/><circle cx="70" cy="50" r="17" fill="#FFE3EC" ${SZ_IC_S}/><path d="M63 43L77 57M77 43L63 57" stroke="#C2185B" stroke-width="5" stroke-linecap="round"/>`,
  "ph-wordpic": `<rect x="10" y="20" width="44" height="22" rx="5" fill="#fff" ${SZ_IC_S}/><path d="M18 31H46" ${SZ_IC_S} stroke-width="4"/><rect x="46" y="50" width="40" height="36" rx="6" fill="#F8BBD0" ${SZ_IC_S}/><circle cx="66" cy="66" r="8" fill="#C2185B"/>`,
  "ph-hear": `<path d="M18 40H28L40 30V70L28 60H18Z" fill="#F06292" ${SZ_IC_S} stroke-width="2"/><text x="70" y="62" text-anchor="middle" font-size="30" font-weight="900" fill="#C2185B">a</text>`,
  "ph-same": `<path d="M14 40H22L32 32V62L22 54H14Z" fill="#F06292" ${SZ_IC_S} stroke-width="2"/><path d="M58 40H66L76 32V62L66 54H58Z" fill="#F06292" ${SZ_IC_S} stroke-width="2"/><text x="45" y="56" text-anchor="middle" font-size="22" font-weight="900" fill="#2A2340">=</text>`,
  "ph-odd": `${[0, 1, 2].map(i => `<path d="M${10 + i * 28} 42H${16 + i * 28}L${24 + i * 28} 35V61L${16 + i * 28} 54H${10 + i * 28}Z" fill="${i === 2 ? "#C2185B" : "#F8BBD0"}" ${SZ_IC_S} stroke-width="2"/>`).join("")}`,
  "ph-count": `<path d="M14 40H22L32 32V62L22 54H14Z" fill="#F06292" ${SZ_IC_S} stroke-width="2"/><text x="66" y="62" text-anchor="middle" font-size="30" font-weight="900" fill="#C2185B">3</text>`,
  "ph-long": `<rect x="12" y="30" width="20" height="14" rx="7" fill="#F8BBD0" ${SZ_IC_S} stroke-width="2"/><rect x="12" y="56" width="70" height="14" rx="7" fill="#C2185B" ${SZ_IC_S} stroke-width="2"/>`,
  "ph-pitch": `<path d="M10 70Q30 70 30 50T50 30T70 50T90 70" fill="none" stroke="#F8BBD0" stroke-width="5"/><path d="M10 50Q20 30 30 50T50 50T70 50T90 50" fill="none" stroke="#C2185B" stroke-width="4"/>`,
  "ph-noise": `${Array.from({length: 14}, (_, i) => `<path d="M${10 + i * 6} ${50 - (i % 3) * 8 - 6}V${50 + (i % 4) * 6 + 6}" stroke="#C9B6C0" stroke-width="3"/>`).join("")}<path d="M38 40H46L56 32V68L46 60H38Z" fill="#C2185B" ${SZ_IC_S} stroke-width="2"/>`,
  "ph-gap": `<text x="22" y="62" font-size="30" font-weight="900" fill="#2A2340">k</text><rect x="42" y="64" width="18" height="5" fill="#C2185B"/><text x="64" y="62" font-size="30" font-weight="900" fill="#2A2340">p</text>` });

/* --- Bilişsel Oyun: Tüm Oyunlar satırı ve Ses Adası --- */
/* KURAL (Ses Adası, 2026-11-30): Fonolojik İşlemleme'nin bütün dokunmalı çalışmaları Çözüm Adası'ndan sonra; 44 yıldızda açılır; Tüm Oyunlar'da "Ses Oyunları" satırı. Ada görseli (isl_ses) gelene kadar ortak ada görseli */
const PH_ISL_IDS = CATEGORIES.find(c => c.id === PH_CAT).exerciseIds.slice();
if(!PH_HIDDEN && !GAME_ISLANDS.some(i => i.id === "ses")){ const ci = GAME_ISLANDS.findIndex(i => i.id === "cozum");
  GAME_ISLANDS.splice(ci >= 0 ? ci + 1 : GAME_ISLANDS.length, 0, { id:"ses", name:"Ses Adası", color:"#F4B6D2", ids: PH_ISL_IDS }); }
PROG_UNLOCK.ses = 44;
ZA_AG_CATS.ses = ["Ses Oyunları","Ses"]; ZA_AG_TONE.ses = "#D9468F"; ZA_AG_INK.ses = "#8E1F55";
GAME_ISLAND_ICONS.ses = '<svg viewBox="0 0 24 24" fill="none" stroke="#8E1F55" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 17C6 15 6 11 7 9C8 6 12 5 14 7C16 9 15 12 13 13C12 14 12 16 11 17C10 18 9 18 8 17Z" fill="#F4B6D2"/><path d="M18 8Q20 12 18 16M21 6Q24 12 21 18"/></svg>';

/* --- Testler: Dil ve Ses Testi (plan: yeni testlerden) --- */
/* KURAL (Dil ve Ses Testi, 2026-11-30): Söz, Kavram ve Ses adalarının oyunlarından gelir; renk #D9468F. Ana sayfadaki test şeridinde ve Testler sayfasında görünür */
if(!PH_HIDDEN && !ZA_TESTS.some(t => t.id === "dilses")) ZA_TESTS.push({ id:"dilses", name:"Dil ve Ses Testi", short:"Dil ve Ses", desc:"Kelime bilgisi, kavramlar ve okumanın ses temelleri", isl:["soz","kavram","ses"], col:"#D9468F" });
ZA_ART["t_dilses"] = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true"><rect x="12" y="16" width="56" height="40" rx="12" fill="#fff" stroke="#1F3A5C" stroke-width="5"/><path d="M26 56L22 70L38 56" fill="#fff" stroke="#1F3A5C" stroke-width="5" stroke-linejoin="round"/><text x="40" y="44" text-anchor="middle" font-family="Arial" font-size="22" font-weight="900" fill="#D9468F">Aa</text><path d="M74 46Q82 58 74 70M82 40Q94 58 82 76" fill="none" stroke="#D9468F" stroke-width="5" stroke-linecap="round"/></svg>';

/* ===================== DEĞERLENDİRME TURU: SES ÇIKARMA ===================== */
/* KURAL (Fonolojik İşlemleme değerlendirme oyunu, 2026-11-30; plan: "Ses Çıkarma (CTOPP tarzı)", kendi maddeleriyle): "kalem kelimesinden ka hecesini çıkar, ne kalır?"
   Seçenekler sesle okunur (Birinci … Dördüncü) ve numaralı düğmelerdir; çocuk okumadan cevaplar. Okul öncesi: iki heceli kelimede baş ya da son hece, Zor'da üç heceli kelimede baş hece.
   Okul sonrası: üç heceli kelimede baş/son hece, Orta ve Zor'da ortadaki hece (a-ra-ba → aba). Çeldiriciler: çıkarılan hece, yanlış hecenin çıkarıldığı hâl, kelimenin kendisi */
const PH_ORD = ["Birinci","İkinci","Üçüncü","Dördüncü"];
function phElTrials(){ const t = yzT(), pre = isPre(), K = pre ? 3 : 4, B = phBank(), out = [], sig = new Set();
  for(let g = 0; g < 500 && out.length < 12; g++){ const n = pre ? (t === 2 ? 3 : 2) : (t === 2 && Math.random() < 0.5 ? 4 : 3), P = B.filter(x => phSyl(x.w).length === n && !/\s/.test(x.w)), x = randomItem(P); if(!x) continue;
    const S = phSyl(x.w), i = pre ? (t === 1 ? n - 1 : 0) : (t === 0 ? (Math.random() < 0.5 ? 0 : n - 1) : 1 + Math.floor(Math.random() * (n - 2)));
    if(S.filter(y => y === S[i]).length > 1) continue; const rest = S.filter((_, j) => j !== i).join(""), wrongI = i === 0 ? n - 1 : 0, wrong = S.filter((_, j) => j !== wrongI).join("");
    const opts = [...new Set([rest, S[i], wrong, x.w])].slice(0, K); if(opts.length < K || sig.has(x.w + i)) continue; sig.add(x.w + i);
    const ord = shuffleArray(opts.map((_, j) => j)), shown = ord.map(j => opts[j]), ans = shown.indexOf(rest);
    out.push({ stim: phEar(), raw:true, text:true, opts: shown.map((_, j) => phNumBtn(j)), ans, prompt:`<b>${x.w}</b> kelimesinden <b>“${S[i]}”</b> hecesini çıkar. <b>Ne kalır?</b>`,
      say: `${x.w}. ${x.w} kelimesinden ${S[i]} hecesini çıkar. Ne kalır? ` + shown.map((o, j) => `${PH_ORD[j]}: ${o}.`).join(" "), phAns: rest }); }
  return out; }
QZ["ph-elision"] = () => phElTrials(); QZ_SPREAD_SKIP.add("ph-elision");   /* numaralı düğmeler sesle okunan sırayla eşleşir: turda yerleri değişmez */
if(!PH_HIDDEN && !PLACE_DOMS.some(d => d.k === "ses")){ PLACE_DOMS.push({ k:"ses", nm:"Fonolojik işlemleme", cats:[PH_CAT], kind:"qz", q:"ph-elision" }); PLACE_TASK.ses = "ses çıkarma"; }

