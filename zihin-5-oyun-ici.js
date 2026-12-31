/* Zihin Atölyesi — zihin-5-oyun-ici.js (5/8): etkileşimli çalışma türleri, dokunma işleyicileri, kısa yönergeler, stratejiler. Dosyalar zihin-atolyesi.html'de bu sırayla yüklenir; sıra değiştirilemez (önceki tek dosyanın ardışık parçalarıdır). */
const NEW_MT_KINDS = ["tapr","selfchk","cgt","ktrack","zoo","keys","jars","dfl","twq","bsearch","rev","statue","hold","hear","dir","miss","chg","recog","draw","face","scene","scenet","samenum","size","movesay","storyord","whatdo","flu","spic","fsort","absay","parr","nword","rl","wt","dr","kav","ubal","htrn","slide","kopru","esc","bln","mol","ctc","bag","smn","clue","ctab","cobj","porder","ftrace","ecount","pairm","per","fix","dual","stop","vig","pnb","csp","tone","wseen","route","sbuild","spotd","sdk","blk","clut","sym","maze","ssnd","seqw","dots","chase","time","ferr","cups","mmath","who","rhy","mem","zpath","pbld","kimn","yonb","rafd","gecik","bakis","rdd","ipiz","mot","msg"];

const DELAY_TASKS = { story:"Hikâye Hatırlama → Aşama 3 (Gecikmeli)", recog:"Bunu Gördün mü? → Aşama 2 (Gecikmeli)", list:"Liste Öğrenme → Aşama 2 (Gecikmeli)" };
function delayKey(task){ return "wm_delay_" + task + "_" + (currentPlayerName || "Misafir"); }
function delaySet(task, data){ try{ localStorage.setItem(delayKey(task), JSON.stringify(Object.assign({ ts: Date.now(), notified:false }, data))); }catch(e){} }
function delayGet(task){ try{ return JSON.parse(localStorage.getItem(delayKey(task)) || "null"); }catch(e){ return null; } }
function delayMins(task){ const d = delayGet(task); return d ? Math.floor((Date.now() - d.ts) / 60000) : 0; }
setInterval(() => { try{ for(const task in DELAY_TASKS){ const d = delayGet(task);
if(d && !d.notified && Date.now() - d.ts > 10 * 60 * 1000){ d.notified = true; localStorage.setItem(delayKey(task), JSON.stringify(d)); showLevelFlash("⏰ Gecikmeli hatırlama zamanı: " + DELAY_TASKS[task], "levelup"); break; } } }catch(e){} }, 30000);

let ckMarks = {};   // işaretleme düğmeleri (liste öğrenme / kategorili liste): "blok:sıra" → durum
const LL_WORDS = ["davul","perde","kaşık","güneş","okul","fare","bahçe","ceket","burun","tavuk","nehir","şeker","renk","ev","çiftçi","kahve","şapka","dağ","bulut","kitap","kalem","deniz","saat","ağaç","kapı","bardak","yıldız","çanta","balık","masa","ayna","köprü","lamba","halı","tren","çorap","fener","bal","pencere","gemi"];
/* KURAL (Liste Öğrenme kolay, 2026-11-18): Liste Öğrenme kolaylaştı. Kelime sayısı okul sonrası 5 / 6 / 8 (8 / 10 / 12 yerine), okul öncesi 3 / 4 / 5 (5 / 6 / 7 yerine). Aynı liste en çok 3 kez okunur (okul sonrasında 5 yerine); çocuk bütün kelimeleri söylerse denemeler erken biter. Karışma listesi (B listesi) ve "B'den sonra A" adımı kaldırıldı. Görünüm: liste bir kez, numaralı büyük kartlarla en üstte gösterilir (dikeyde 5 kelimeye kadar alt alta, 6 ve 8 kelime iki sütun; yatayda eşit satırlar); her deneme için kelimeler yeniden sıralanmaz; deneme düğmeleri (1 · 2 · 3) yetişkinin kaçıncı denemede olduğunu işaretlemesine yarar (Başlat'tan önce çalışmaz); nasıl uygulanacağı listenin altında dört adımla yazılır. Hata: son denemede hatırlanmayan her kelime. Aşama 2 (gecikmeli + tanıma) aynı. */
const LL_LEN = { post:[5, 6, 8], pre:[3, 4, 5] }, LL_TRIALS = { post:3, pre:3 };
/* KURAL (Liste Öğrenme dokunmatik, 2026-11-18; kullanıcı kararı — "listeli çalışmalarda işaretleme yok" kuralının Liste Öğrenme için istisnası): Aşama 1'de okunan kelime kartlarına dokunulur; çocuğun söylediği kelime yeşile boyanır (✓), sayaç kendiliğinden "kelime sayısı − boyanan" olur. Deneme düğmesi (1 · 2 · 3) yeni denemeye geçer: boyalar silinir, önceki denemenin sonucu düğmenin altında kalır (ör. 3/6). Aşama 2'de Gecikmeli hatırlama kelimelerine (söylediği) ve Tanıma kelimelerine (çocuğun "vardı" dediği) dokunulur: listede olan kelime yeşil ✓, listede olmayan kırmızı ✗ olur; sayaç = hatırlanmayan + tanınmayan + yanlış "vardı". Tanımada listedeki kelimeler koyu yazı ve kalın çerçeveyle, olmayanlar ince ve soluk yazıyla ayrılır. Sayaç Başlat'ta 0'dan başlar; ilk dokunuştan sonra kendiliğinden hesaplanır (sayaç sıfırdan başlar kuralı). Dokunma Başlat'tan önce çalışmaz */
let llSt = { cur:0, got:[] };
function llN(){ try{ return currentGrid[0].A.length; }catch(e){ return 0; } }
function llGot(){ return ckCount("A", llN()); }
function llScore(){ try{ const L = currentGrid[0], N = L.A.length; if(!L.delayed) return llGot() ? N - llGot() : 0;   /* sayaç sıfırdan başlar kuralı: dokunulmadan 0; ilk dokunuştan sonra kelime sayısı − boyanan */
  const d = ckCount("D", N), rAny = L.R.some((w, i) => ckMarks["R:" + i]), hits = L.R.filter((w, i) => ckMarks["R:" + i] && L.A.includes(w)).length, fa = L.R.filter((w, i) => ckMarks["R:" + i] && !L.A.includes(w)).length; return (d ? N - d : 0) + (rAny ? (N - hits) + fa : 0); }catch(e){ return 0; } }
/* KURAL (Liste Öğrenme kendiliğinden biter, 2026-12-23 za; kullanıcı isteği — “üç aşamada bitince oyun kendisi bitsin, zaten sürmesi için amaç kalmıyor; oyunu daha oynanabilir yap”): son denemede bütün kelimeler işaretlenince çalışma 1,2 sn sonra kendiliğinden biter ve sonuç kaydedilir (kontrol listesi tamamlanınca kuralındaki gibi; yanlış dokunuş geri alınabilsin diye beklenir). Önceki denemelerde hepsi söylenince sıradaki deneme kendiliğinden açılır (18 Kasım'daki “hepsini söylerse durun” yerine — tekrarlı öğrenmede üç deneme tamamlanır). Tahtada iki düğme vardır: “🔊 Listeyi dinlet” (uygulama listeyi kayıtlı sesle, saniyede bir kelime okur; okunan kelime çerçevelenir) ve “Sonraki deneme ▶” (son denemede “Bitir ✓” — hepsi söylenmediyse yetişkin bununla bitirir, Kaydet düğmesi çıkar). Deneme düğmeleri (1 · 2 · 3) eskisi gibi çalışır. Düğmeler Başlat'tan önce çalışmaz */
let _llT = 0;
function llGo(k){ const N = llN(); if(k === llSt.cur) return; if(llSt.got[llSt.cur] == null) llSt.got[llSt.cur] = llGot(); llSt.cur = k; for(let i = 0; i < N; i++) delete ckMarks["A:" + i]; llSt.got[k] = 0; clearTimeout(_llT); try{ window._saySeqTok = (window._saySeqTok || 0) + 1; zaStopSpeech(); }catch(e){} setErrorCount(llScore()); renderBoard(); }
function llFinish(auto){ clearTimeout(_llT); if(!timerRunning) return; try{ window._saySeqTok = (window._saySeqTok || 0) + 1; }catch(e){} stopTimer();
  if(auto && !hwRun && !(typeof gameMode !== "undefined" && gameMode) && (currentPlayerName || "").trim()){ const hint = document.getElementById("saveHint"); document.getElementById("saveResultBtn").style.display = "none"; if(hint){ hint.style.display = "none"; hint.classList.remove("warn"); } setTimeout(() => { try{ confirmSaveResult(); }catch(e){ console.error(e); } }, 450); } }
function llAuto(){ clearTimeout(_llT); try{ if(!timerRunning || currentExercise().id !== "list-learn" || currentGrid[0].delayed || llGot() < llN()) return; const cur = llSt.cur, T = isPre() ? LL_TRIALS.pre : LL_TRIALS.post;
  _llT = setTimeout(() => { try{ if(!timerRunning || currentExercise().id !== "list-learn" || llSt.cur !== cur || llGot() < llN()) return; if(cur >= T - 1) llFinish(true); else { llGo(cur + 1); showLevelFlash(`Hepsini söyledi! ${cur + 2}. deneme`, "up"); } }catch(e){ console.error(e); } }, 1200); }catch(e){} }
function llSay(){ try{ const L = currentGrid[0], cur = llSt.cur; if(!L || L.delayed) return; const isaret = (k) => { document.querySelectorAll("#board [data-llw]").forEach((b, i) => b.classList.toggle("say", i === k)); };
  sayChain(L.A.slice(), { lead: 150, gap: 450, ok: () => timerRunning && currentExercise().id === "list-learn" && llSt.cur === cur, each: (k) => isaret(k), end: () => isaret(-1), done: () => isaret(-1) }); }catch(e){} }
function llBuild(){
llSt = { cur:0, got:[] }; clearTimeout(_llT);
if(currentStageIndex === 1){ const d = delayGet("list"); if(d && d.A){ const rest = shuffleArray(LL_WORDS.filter(w => !d.A.includes(w) && !(d.B || []).includes(w)));
return [{ A: d.A, delayed:true, R: shuffleArray(d.A.concat(rest.slice(0, d.A.length))) }]; } }
const N = (isPre() ? LL_LEN.pre : LL_LEN.post)[currentCombo().t], A = shuffleArray(LL_WORDS).slice(0, N), B = [];
try{ delaySet("list", { A, B }); }catch(e){}   /* gecikmeli aşama için öğrenilen liste (işaretleme kalktığı için burada kaydedilir) */
return [{ A, B, delayed:false }];
}
const ckCount = (blk, n) => Array.from({length:n}, (_, i) => ckMarks[blk + ":" + i] ? 1 : 0).reduce((a, b) => a + b, 0);
/* KURAL: listeli sözel çalışmalarda tek tek işaretleme yok; kelimeler okuma listesi olarak görünür, yetişkin Hata sayısı −/+ ile puanlar */
const ckChip = (blk, i, word, state, labels) => `<span style="border:2px solid var(--line);background:var(--panel);border-radius:999px;padding:5px 11px;font-weight:800;font-size:14px;color:var(--ink)">${word}</span>`;
const ckRow = (inner) => `<div style="display:flex;flex-wrap:wrap;gap:5px;margin:4px 0 10px">${inner}</div>`;
function llRender(items){
const L = items[0], T = isPre() ? LL_TRIALS.pre : LL_TRIALS.post;
if(L.delayed){
const mins = delayMins("list"), N = L.A.length, d = ckCount("D", N);
const rh = L.R.filter((w, i) => ckMarks["R:" + i] && L.A.includes(w)).length, rf = L.R.filter((w, i) => ckMarks["R:" + i] && !L.A.includes(w)).length;
return `<div class="aud-list"><div class="aud-note">⏰ Liste <b>${mins} dakika</b> önce öğrenildi${mins < 10 ? " <b>(10–15 dakika beklemeniz önerilir)</b>" : ""}. <b>1.</b> Listeyi okumadan <b>hatırladığı kelimeleri</b> sorun; söylediği her kelimeye dokunun. <b>2.</b> Tanıma listesini tek tek okuyun: <b>"Bu kelime listede var mıydı?"</b> Çocuğun <b>"vardı"</b> dediği her kelimeye dokunun. Koyu yazılı, kalın çerçeveli kelimeler listedeydi. Sayaç kendiliğinden güncellenir.</div>` +
`<div class="ll-h">1. Gecikmeli hatırlama <span class="ll-cnt">${d} / ${N}</span></div><div class="ll-chips">${L.A.map((w, i) => `<button type="button" class="ll-chip tgt${ckMarks["D:" + i] ? " ok" : ""}" data-lld="${i}">${ckMarks["D:" + i] ? "✓ " : ""}${w}</button>`).join("")}</div>` +
`<div class="ll-h">2. Tanıma <span class="ll-cnt">${rh} / ${N}</span>${rf ? ` <span class="ll-cnt bad">yanlış "vardı": ${rf}</span>` : ""}</div><div class="ll-chips">${L.R.map((w, i) => { const tg = L.A.includes(w), on = !!ckMarks["R:" + i]; return `<button type="button" class="ll-chip${tg ? " tgt" : ""}${on ? (tg ? " ok" : " bad") : ""}" data-llr="${i}">${on ? (tg ? "✓ " : "✗ ") : ""}${w}</button>`; }).join("")}</div>` +
`<div class="aud-note">Gecikmeli hatırlamada düşük, tanımada yüksek puan: bilgi kaydedilmiş ama geri getirmekte güçlük var. İkisi de düşükse kayıt (öğrenme) güçlüğü düşünülebilir.</div></div>`;
}
const n = L.A.length, lsCols = n <= 5 ? n : Math.ceil(n / 2), ptCols = n >= 6 ? 2 : 1, got = llGot();   /* yatayda eşit satırlar (5'e kadar tek satır, 6 → 3 × 2, 8 → 4 × 2); dikeyde 5'e kadar alt alta, 6 ve 8 iki sütun (kaydırmadan görünür) */
return `<div class="aud-list ll-wrap"><div class="ll-grid${ptCols > 1 ? " two" : ""}" style="--llc:${lsCols};--llp:${ptCols}">${L.A.map((w, i) => { const on = !!ckMarks["A:" + i]; return `<button type="button" class="ll-word${on ? " on" : ""}" data-llw="${i}"><span class="ll-n">${on ? "✓" : i + 1}</span><span class="ll-w">${w}</span></button>`; }).join("")}</div>` +
`<div class="ll-tries"><span class="ll-tl">Deneme</span>${Array.from({length:T}, (_, k) => `<button type="button" class="ll-try${k === llSt.cur ? " on" : ""}${llSt.got[k] != null && k !== llSt.cur ? " past" : ""}" data-lltry="${k}">${k + 1}${llSt.got[k] != null ? `<small>${llSt.got[k]}/${n}</small>` : ""}</button>`).join("")}<span class="ll-cnt">Hatırlanan ${got} / ${n}</span></div>` +
`<div class="ll-act"><button type="button" class="ll-btn" data-llsay="1">🔊 Listeyi dinlet</button><button type="button" class="ll-btn ll-next" data-llnext="1">${llSt.cur >= T - 1 ? "Bitir ✓" : "Sonraki deneme ▶"}</button></div>` +
`<div class="aud-note ll-steps"><b>Nasıl uygulanır?</b><ol><li><b>🔊 Listeyi dinlet</b>'e dokunun ya da listeyi <b>numara sırasıyla</b>, saniyede bir kelime okuyun.</li><li>Çocuk <b>hatırladıklarını</b> söylesin; sıra önemli değil. Söylediği her kelimeye <b>dokunun</b>, yeşile boyanır.</li><li><b>Sonraki deneme ▶</b> ile aynı listeyi yeniden dinletin; <b>en çok ${T} deneme</b>. Çocuk hepsini söylerse sıradaki deneme kendiliğinden açılır; son denemeden sonra çalışma <b>kendiliğinden biter</b>.</li><li><b>Hatırlanmayan kelime sayısı</b> son denemeye göre kendiliğinden hesaplanır.</li></ol></div>` +
`<div class="aud-note">⏰ 10–15 dakika sonra <b>Aşama 2</b>'yi açın: liste okunmadan hatırladıkları sorulur.</div></div>`;
}
/* llScore 2026-11-18'de Liste Öğrenme dokunmatik kuralıyla geri geldi (yukarıda) */
const CL_BANK = { "meyve":["elma","armut","muz","kiraz","çilek","üzüm","karpuz"], "hayvan":["kedi","inek","at","tavşan","aslan","kuş","koyun"], "taşıt":["araba","otobüs","tren","uçak","gemi","bisiklet","kamyon"], "giysi":["gömlek","pantolon","çorap","şapka","ceket","etek","eldiven"],
  "sebze":["havuç","patates","soğan","salatalık","domates","biber","ıspanak"], "renk":["kırmızı","mavi","sarı","yeşil","mor","turuncu","pembe"], "mobilya":["masa","sandalye","dolap","koltuk","yatak","kitaplık","sehpa"], "mutfak eşyası":["kaşık","çatal","tabak","bardak","tencere","bıçak","tava"],
  "okul eşyası":["kalem","defter","silgi","cetvel","çanta","kitap","makas"], "meslek":["doktor","öğretmen","aşçı","pilot","itfaiyeci","berber","polis"], "müzik aleti":["davul","gitar","piyano","keman","flüt","bağlama","zil"], "kuş":["serçe","kartal","güvercin","karga","baykuş","papağan","leylek"],
  "deniz canlısı":["balık","yunus","yengeç","ahtapot","denizatı","balina","midye"], "vücut parçası":["el","ayak","burun","kulak","göz","diz","parmak"], "oyuncak":["top","bebek","yapboz","uçurtma","lego","ayıcık","balon"], "hava olayı":["yağmur","kar","rüzgâr","güneş","bulut","fırtına","sis"] };
const CL_PLURAL = { "meyve":"meyveler", "hayvan":"hayvanlar", "taşıt":"taşıtlar", "giysi":"giysiler", "sebze":"sebzeler", "renk":"renkler", "mobilya":"mobilyalar", "mutfak eşyası":"mutfak eşyaları", "okul eşyası":"okul eşyaları", "meslek":"meslekler", "müzik aleti":"müzik aletleri", "kuş":"kuşlar", "deniz canlısı":"deniz canlıları", "vücut parçası":"vücut parçaları", "oyuncak":"oyuncaklar", "hava olayı":"hava olayları" };
let clLastCats = [];
/* KURAL (Kategorili Liste kelime sayısı, 2026-11-18): okul sonrası 4 / 6 / 8 kelime (2 kategori × 2 / 3 / 4; önceden 9 / 12 / 16), okul öncesi 2 / 3 / 4 kelime (1 kategori × 2, 1 × 3, 2 × 2; önceden 4 / 6 / 9). Tek kategoride kelimeler karışık sırayla; iki kategoride aynı kategoriden iki kelime art arda gelmez. Kategori havuzu aynı. */
/* KURAL (Kategorili Liste beş kategori, 2026-11-18; kullanıcı kararı — yukarıdaki kelime sayısı kuralının yerine): okul sonrası her düzeyde BEŞ kategori, kategori başına Başlangıç 3, Orta 4, Zor 5 kelime (toplam 15 / 20 / 25); okul öncesi ÜÇ kategori, kategori başına 2 / 3 / 4 kelime (toplam 6 / 9 / 12). Aynı listede birbirini kapsayan kategoriler birlikte gelmez (hayvanlar, kuşlar, deniz canlıları'ndan en çok biri). Karışık okumada aynı kategoriden iki kelime art arda gelmez. Düzey geçişi orana göredir: kelimelerin en az %80'i kendiliğinden hatırlanırsa başarılı, yarısından azı hatırlanırsa düşük. Kategori havuzu aynı */
const CL_SPEC = { post:[[5, 3], [5, 4], [5, 5]], pre:[[3, 2], [3, 3], [3, 4]] };
const CL_CLASH = [["hayvan", "kuş", "deniz canlısı"]];
function clBuild(){
const spec = isPre() ? CL_SPEC.pre : CL_SPEC.post, [C, K] = spec[currentCombo().t];
const allCats = Object.keys(CL_BANK), order = shuffleArray(allCats.filter(c => !clLastCats.includes(c))).concat(shuffleArray(clLastCats)), cats = [];   /* art arda turlarda aynı kategoriler gelmesin; birbirini kapsayan kategoriler birlikte gelmez */
for(const c of order){ if(cats.length >= C) break; if(CL_CLASH.some(g => g.includes(c) && cats.some(x => g.includes(x)))) continue; cats.push(c); }
clLastCats = cats.slice(); const groups = cats.map(c => ({ c, w: shuffleArray(CL_BANK[c]).slice(0, K) }));
let flat = []; if(C > 1){ const gs = groups.map(g => shuffleArray(g.w).map(w => ({ w, c: g.c }))); for(let i = 0; i < K; i++){ let row = shuffleArray(gs.map(g => g[i])), k = 0; while(k++ < 20 && flat.length && row[0].c === flat[flat.length - 1].c) row = shuffleArray(row); row.forEach(x => flat.push(x)); } } else flat = shuffleArray(groups[0].w.map(w => ({ w, c: groups[0].c })));   /* karışık okuma: her turda her kategoriden bir kelime, sırası karışık; aynı kategoriden ikisi art arda gelmez */
return [{ groups, flat }];
}
/* KURAL (Kategorili Liste grup grup tekrar, 2026-11-18; kullanıcı kararı): Aşama 1 · Gruplu Dinle'de liste bir kerede okunup sonunda sorulmaz — gruplar SIRAYLA çalışılır: yetişkin bir grubun adını ve kelimelerini okur, çocuk o grubun kelimelerini tekrar eder; sonra sıradaki gruba geçilir, bütün gruplar (okul sonrası 5, okul öncesi 3) bitince çalışma biter. Çocuğa okunan yönerge ve tahtadaki açıklama bunu açıkça söyler (önceden "Bitince hatırladığın kelimeleri söyle" deniyordu, ne zaman söyleneceği belirsizdi). Aşama 2 ve 3 aynı kalır: kelimeler karışık okunur, hepsi bitince sorulur */
function clGroupWord(capital){ let n = 0; try{ n = currentGrid[0].groups.length; }catch(e){} if(!n){ try{ n = (isPre() ? CL_SPEC.pre : CL_SPEC.post)[Math.max(0, Math.min(2, currentCombo().t))][0]; }catch(e){ n = 5; } } const w = ["", "bir", "iki", "üç", "dört", "beş", "altı"][n] || String(n); return capital ? w[0].toLocaleUpperCase("tr-TR") + w.slice(1) : w; }
function clRender(items){
const L = items[0], total = L.flat.length, mode = Math.min(stIx(), 2), capc = (c) => CL_PLURAL[c][0].toLocaleUpperCase("tr-TR") + CL_PLURAL[c].slice(1);   /* Kategorili Liste üç aşama kuralı: 0 gruplu dinle, 1 karışık + ipucu, 2 karışık, ipucusuz */
const cue = `<b>"${capc(L.groups[0].c)} hangileriydi?"</b>`, err = `Kendiliğinden hatırlanmayan her kelime için <b>Kendiliğinden hatırlanmayan kelime +</b> düğmesine basın.`;
const note = [
`Grupları <b>sırayla, birer birer</b> çalışın: grubun adını söyleyin, kelimelerini saniyede bir okuyun; çocuk <b>o grubun kelimelerini tekrar etsin</b> (sıra önemli değil). Sonra sıradaki gruba geçin; <b>${clGroupWord(false)} grup</b> bitince çalışma biter. Söyleyemediği her kelime için <b>Kendiliğinden hatırlanmayan kelime +</b>.`,
`Kelimeleri <b>karışık sırayla</b>${total > 8 ? " (satır satır, soldan sağa)" : ""}, saniyede bir okuyun; çocuk <b>hatırladıklarını</b> söylesin. ${err} Sonra eksik kalan gruplar için ipucu verin: ${cue}`,
`Kelimeleri <b>karışık sırayla</b>${total > 8 ? " (satır satır, soldan sağa)" : ""}, saniyede bir okuyun; grup adlarını söylemeyin, <b>ipucu vermeyin</b>. Çocuk <b>hatırladıklarını</b> söylesin. ${err}`][mode];
const read = mode === 0
? L.groups.map((g, gi) => `<div class="aud-row"><div class="aud-num">${gi + 1}</div><div class="aud-body"><div style="font-weight:800;color:var(--teal-dark);font-size:15px">${capc(g.c)}</div><div class="aud-words">${g.w.join(" – ")}</div></div></div>`).join("")
: (() => { const C = L.groups.length, rows = []; if(C > 1 && total > 8){ for(let i = 0; i < total; i += C) rows.push(L.flat.slice(i, i + C)); } else rows.push(L.flat);   /* Kategorili Liste beş kategori kuralı: uzun karışık liste satır satır okunur (her satırda her kategoriden bir kelime) */
  return rows.map((r, ri) => `<div class="aud-row"><div class="aud-num">${rows.length > 1 ? ri + 1 : "↓"}</div><div class="aud-body"><div class="aud-words">${r.map(x => x.w).join(" – ")}</div></div></div>`).join(""); })();
const key = mode === 0 ? "" : L.groups.map((g, gi) => `<div style="font-weight:800">${cap(CL_PLURAL[g.c])}</div>` + ckRow(g.w.map((w, i) => ckChip(gi, i, w, ckMarks[gi + ":" + i], { 1:"✓", 2:"◐" })).join(""))).join("");
const tail = [`Grupları kolay tekrar ediyorsa Aşama 2'ye geçin: orada kelimeler karışık okunur ve hepsi bitince sorulur.`, `İpucuyla çok kelime ekleniyorsa bilgi bellekte var, geri getirme stratejisi desteklenmeli.`, `Aynı gruptan kelimeleri art arda söylüyorsa kendiliğinden grupluyor demektir.`][mode];
return `<div class="aud-list"><div class="aud-note">${note}</div>${read}${key}<div class="aud-note">${tail}</div></div>`;
}
/* clScore: hiçbir yerde kullanılmıyordu, silindi (2026-11-09, 7. adım) */
const NW_BANK = {
2:["tipo","nake","fumi","gobe","lesu","vuka","zemo","dafi","rugo","meti"],
3:["tabuke","linome","gosefa","mipura","dalefo","kuvami","senolu","bilaso","femuri","nokatu"],
4:["talimope","gusinare","mekobali","fiderumo","nopalesi","rimatoke","sulafeni","bonekura"],
5:["tamilokesu","berunafoti","gosimelaku","palinodera","kufamesito","nemitaluso"]
};
function nwBuild(){
const t = currentCombo().t, lens = isPre() ? [[2, 2], [2, 3], [3, 4]][t] : [[2, 3], [3, 4], [4, 5]][t], out = [];
const bank = {}; lens.forEach((L, k) => { bank[L] = bank[L] || shuffleArray(NW_BANK[L]); bank[L].splice(0, isPre() ? [3, 2][k] : 4).forEach(w => out.push({ w, L })); });   /* turlarda aynı içerik gelmez kuralı: aynı hece sayısı iki kez seçilse de aynı kelime iki kez gelmez */
return out;
}
const sentCycles = {};
function sentNext(n){ const key = (isPre() ? "pre" : "post") + currentCombo().t; if(!sentCycles[key]) sentCycles[key] = mkCycle(SENT_BANK[isPre() ? "pre" : "post"][currentCombo().t]); const out = []; while(out.length < n){ const x = sentCycles[key](); if(!out.includes(x)) out.push(x); } return out; }   /* art arda turlarda da tekrar etmez (30 cümlelik döngü) */
/* KURAL (oyun içi söz havuzları ses listesinde, 2026-12-23 za; kullanıcı — “hoparlöre basınca eski sesler ile konuşma yapabiliyor”, “eski sesletimler var; benzer durumları denetle”): Ses Üretici listesi oyun içi sözleri yalnız Zihin Adaları oyunlarında, birkaç rastgele dokunuşla topluyordu — Bilişsel Etkinlik sayfalarındaki sözler (Cümleyi Tekrarla'nın 179 cümlesi, Hikâyeyi Sırala hikâyeleri, Liste Öğrenme / Kategorili Liste kelimeleri, Hareket Sırası komutları, “Bunu kim söyledi?”) listeye hiç girmemişti; cihaz sesi okuyordu. Sonlu söz havuzlarının TAMAMI listede bulunur (SENT_BANK, STORY_SEQ_TEXT, AR_STORY_TEXT, MOVES, LL_WORDS, WORD_POOL, CL_BANK, SPAN_BANK, çocuk adları ve “… ne söyledi?”, “Arkadaşının adı …”, “Hangisi …?”); havuza söz eklenince listeye de eklenir (test: ses-havuz-listede). Alan sayfalarındaki öteki sözler ses-topla-etkinlik taramasıyla toplanır */
const SENT_BANK = { pre:[ ["Kedi süt içiyor.","Ben parka gittim.","Annem kek yaptı.","Top masanın altında.","Kuş ağaçta ötüyor.","Bebek şimdi uyuyor.","Köpek kemik yiyor.","Babam gazete okuyor.","Kardeşim top oynuyor.","Çiçekler bahçede açtı.","Ali okula gitti.","Elma çok tatlı.","Araba hızlı gidiyor.","Ayşe resim yapıyor.","Balık suda yüzüyor.","Güneş sıcak parlıyor.","Dedem çay içiyor.","Kedi koltukta uyuyor.","Yağmur yağmaya başladı.","Mert süt döktü.","Kuş yuvasına uçtu.","Kapı sessizce kapandı.","Kelebek çiçeğe kondu.","Tavşan havuç yedi.","Çocuklar parkta koşuyor.","Annem ekmek aldı.","Top çok yüksek zıpladı.","Elif şarkı söylüyor.","Ördek gölde yüzüyor.","Bugün hava güzel."], ["Kırmızı top yatağın altına kaçtı.","Babam bana yeni bir kitap aldı.","Köpek bahçede kemiğini saklıyor.","Yağmur yağınca şemsiyemi açtım.","Kardeşim mavi kalemle resim yaptı.","Akşam yemekten sonra dişimi fırçaladım.","Annem sabah bize sıcak çorba pişirdi.","Küçük kedi ağacın tepesine tırmandı.","Ali bahçede sarı bir kelebek yakaladı.","Kuşlar sabah erkenden ötmeye başladı.","Dedem bana eski bir fotoğraf gösterdi.","Ayşe kırmızı bisikletiyle parka gitti.","Babam arabayı garajın önüne park etti.","Kardeşim en sevdiği oyuncağını kaybetti.","Mavi balon gökyüzüne doğru uçtu.","Anneannem tatlı kurabiyeler pişirdi.","Mert topunu komşunun bahçesine kaçırdı.","Öğretmen bize yeni bir şarkı öğretti.","Kedi pencereden kuşları seyrediyor.","Elif bahçeden taze çilek topladı.","Köpek kapının önünde sahibini bekliyor.","Çocuklar kumdan büyük bir kale yaptı.","Annem çamaşırları balkona astı.","Büyük kırmızı tren istasyona geldi.","Babam akşam bize masal okudu.","Tavşan havuçları kutunun içine sakladı.","Deniz yazın denizde yüzmeyi öğrendi.","Kuş yuvasına küçük dallar taşıdı.","Dolabın üstünde eski bir saat var.","Çocuklar bahçede saklambaç oynadı."], ["Kedi uyurken fare sessizce kaçtı.","Parka gittik ama hava çok soğuktu.","Annem gelince hep birlikte yemek yedik.","Topu bulamadım çünkü dolabın arkasına düşmüştü.","Ali hem resim yaptı hem şarkı söyledi.","Kuşu gören kedi hızla ağaca tırmandı.","Yağmur dinince çocuklar yeniden bahçeye çıktı.","Kardeşim ağladı çünkü balonu elinden kaçtı.","Dedem bahçeyi sularken ben çiçekleri topladım.","Ayşe ödevini bitirince arkadaşıyla oynamaya gitti.","Köpek kemiğini bulamayınca bütün bahçeyi kazdı.","Annem markete gitti ama ekmek almayı unuttu.","Hava karardığı için parktan erken döndük.","Mert düşünce dizi acıdı ama ağlamadı.","Kedi mamasını yedikten sonra koltukta uyudu.","Babam arabayı yıkadı, sonra bahçede çay içti.","Elif uyandı ve pencereden kar yağdığını gördü.","Tavşan havucu yedi ve yuvasına geri döndü.","Çocuklar top oynarken top komşunun bahçesine kaçtı.","Kuş yuvadan uçtu ama hemen geri geldi.","Öğretmen içeri girince herkes yerine oturdu.","Anneannem kurabiye yaptı ve hepsini bize verdi.","Deniz denize girmek istedi ama su çok soğuktu.","Kapı çalınca köpek havlayarak kapıya koştu.","Balon patlayınca bebek birden ağlamaya başladı.","Eve gelir gelmez ellerimi sabunla yıkadım.","Kardeşim uyuyunca ben sessizce kitap okudum.","Hava güneşli olduğu için şapkamı taktım.","Kedi süt içti ama tabağı devirdi.","Annem seslenince hemen masaya oturduk."] ], post:[ ["Okul çıkışında arkadaşımla dondurma yedik.","Kedi uyurken fare sessizce kaçtı.","Babam arabayı yıkadıktan sonra bahçeyi suladı.","Kitabımı okulda unuttuğum için ödevimi yapamadım.","Kardeşim hem resim yaptı hem şarkı söyledi.","Yağmur dinince çocuklar bahçeye koştu.","Öğretmenimiz bugün bize yeni bir şarkı öğretti.","Annem akşam yemeğinden sonra bize meyve ikram etti.","Kütüphanede sessizce oturup kitabımı okudum.","Kuşlar sabah erkenden bahçedeki ağaçlara kondu.","Dedem her hafta sonu bizi parka götürür.","Kardeşim yeni bisikletiyle sokakta tur attı.","Bahçedeki elma ağacı bu yıl bol meyve verdi.","Sınıfımız gezi için sabah erkenden yola çıktı.","Ayşe kaybettiği anahtarı çantasının dibinde buldu.","Hafta sonu ailece sinemaya gitmeyi planlıyoruz.","Köpeğimiz kapının sesini duyunca hemen havladı.","Annem pazardan taze sebze ve meyve aldı.","Okulun bahçesine renkli çiçekler diktik.","Babam tamir ettiği saati duvara astı.","Mert yarışta ikinci olunca çok sevindi.","Kedi pencerede oturup dışarıyı seyretti.","Teneffüste arkadaşlarımla ip atladık.","Elif resim yarışmasında birincilik ödülü kazandı.","Yolda gördüğümüz yaşlı amcaya yardım ettik.","Deniz yüzme dersinde kulaç atmayı öğrendi.","Sabah kahvaltıda peynir, zeytin ve yumurta yedik.","Kardeşim uyumadan önce dişlerini fırçaladı.","Kuşlara balkonda küçük bir yemlik yaptık.","Müzik dersinde flüt çalmayı öğreniyoruz."], ["Öğretmenimiz yarın müzeye gideceğimizi ve yanımıza su almamızı söyledi.","Kırmızı bisikletli çocuk, yolda düşen yaşlı adama yardım etti.","Annem markete gitmeden önce buzdolabındaki eksikleri bir kâğıda yazdı.","Dün akşam izlediğimiz film o kadar komikti ki herkes kahkahalarla güldü.","Bahçedeki elma ağacının dalları rüzgârda kırılınca babam onları topladı.","Kayıp kediyi bulan çocuk, onu sahibine götürüp ödül almayı reddetti.","Hava kararmadan eve dönmemiz gerektiğini söyleyen annem bizi pencereden izledi.","Kütüphaneden aldığım kitabı okurken kardeşim yanıma gelip bana sorular sordu.","Sabah okula giderken yolda bulduğumuz küçük köpeğe su ve ekmek verdik.","Öğretmen sınıfa girince gürültü kesildi ve herkes defterini açtı.","Dedemin bahçesindeki kirazlar olgunlaşınca hep birlikte toplamaya gittik.","Yağmur çok şiddetli yağdığı için futbol maçı başka bir güne ertelendi.","Ayşe doğum günü için arkadaşlarına renkli davetiyeler hazırladı.","Kardeşim ödevini bitirmeden dışarı çıkmak istedi ama annem izin vermedi.","Parkta kaybolan çocuğu gören görevli, onu hemen annesinin yanına götürdü.","Pazar sabahı babamla balık tutmaya gittik ama hiç balık yakalayamadık.","Okul bahçesindeki fidanları her sabah sırayla sulamaya karar verdik.","Mert yeni aldığı kitabı bir günde bitirip arkadaşına ödünç verdi.","Annem kek yaparken ben de ona yumurtaları kırmakta yardım ettim.","Tren istasyona geç geldiği için dedemi yarım saat beklemek zorunda kaldık.","Elif resim dersinde çizdiği deniz manzarasını duvara astı.","Gece yarısı başlayan fırtına sabaha kadar devam etti ve ağaçları salladı.","Teneffüste oynadığımız oyunu kaybeden takım bir sonraki maçta kazanmaya çalıştı.","Deniz kenarında topladığımız kabukları kavanoza koyup eve getirdik.","Köpeğimiz topu getirmeyi öğrenince bütün gün bahçede onunla oynadık.","Sınıf başkanı seçilen Can, arkadaşlarına teşekkür etti.","Yaz tatilinde köye gidip dedemin ineklerini sağmayı öğrendim.","Hastaneye giden babamı beklerken annemle bulmaca çözdük.","Öğretmenimiz en güzel şiiri yazan öğrenciye bir kitap hediye etti.","Markete giderken yolda komşumuzla karşılaşıp bir süre sohbet ettik."], ["Kütüphaneden aldığım kitabı geri vermeyi unuttuğum için görevli bana nazikçe hatırlattı.","Tren istasyona geç geldiği için toplantıya yetişemeyen mühendis, yöneticisini telefonla aradı.","Okulun bahçesine dikilen fidanlar, öğrencilerin her hafta düzenli olarak sulamasıyla büyüdü.","Hava kararmadan eve dönmemizi isteyen annem, yine de bizi parkta biraz daha bekledi.","Yarışmayı kazanan takım, ödül olarak verilen kupayı okulun girişindeki dolaba koydu.","Arkadaşının doğum gününü unutan Ali, ertesi gün ona özür dileyerek küçük bir hediye verdi.","Sabah erkenden kalkıp otobüsü kaçırmamak için hızla hazırlanan Ayşe, çantasını evde unuttu.","Öğretmenimiz, projesini zamanında teslim edemeyen öğrencilere bir hafta daha süre verdi.","Dedemin anlattığı eski masalı dinlerken kardeşim koltukta uyuyakaldı ve biz onu yatağına taşıdık.","Fırtına yüzünden kapanan yolu açmaya çalışan görevliler, sabaha kadar kar küredi.","Kaybettiği köpeğini üç gün boyunca mahallede arayan Mert, onu sonunda parkın yanında buldu.","Bahçedeki kuş yuvasına dokunmamamızı tembihleyen annem, yavruların yakında uçacağını söyledi.","Yağmur dinince dışarı çıkan çocuklar, su birikintilerinde zıplayarak ayakkabılarını ıslattı.","Resim yarışmasına katılmak için haftalarca çalışan Elif, tablosunu son gün teslim edebildi.","Okul gezisinde müzeyi gezerken rehber bize eski çağlarda insanların nasıl yaşadığını anlattı.","Hastanede yatan komşumuzu ziyaret etmek için annemle birlikte ona çiçek ve meyve götürdük.","Deniz kenarında kumdan büyük bir kale yapan çocuklar, dalgalar gelince kaleyi korumaya çalıştı.","Her sabah erken kalkıp koşuya çıkan babam, bize de hafta sonları ona katılmamızı önerdi.","Kardeşim bisiklet sürmeyi öğrenirken birkaç kez düştü ama pes etmeden tekrar denedi.","Sınıfta okunan hikâyeyi dikkatle dinleyen öğrenciler, öğretmenin sorularını kolayca yanıtladı.","Pazar yerinde taze sebze alan annem, satıcıyla biraz pazarlık yaptıktan sonra hesabı ödedi.","Gece gökyüzündeki yıldızları seyrederken dedem bize takımyıldızların isimlerini öğretti.","Tatil için hazırladığımız bavulları arabaya yerleştirirken babam yol haritasını kontrol etti.","Okuldaki tiyatro gösterisinde başrol oynayan Can, repliklerini günlerce aynanın karşısında çalıştı.","Köyde tanıştığımız çoban, koyunlarını nasıl saydığını ve kurtlardan nasıl koruduğunu anlattı.","Yeni taşınan komşularımızı tanımak için annem bir tepsi börek yapıp onlara götürdü.","Kütüphanede bulduğu eski haritayı inceleyen Deniz, şehrin yıllar önce nasıl göründüğünü hayal etti.","Fırından yeni çıkan ekmeğin kokusu bütün sokağa yayılınca çocuklar birer dilim istedi.","Kar yağınca okulların tatil edildiğini öğrenen kardeşim, sevinçle kızağını almaya koştu.","Bahçedeki çiçeklerin solduğunu fark eden annem, onları her akşam düzenli olarak sulamaya başladı."] ] };
/* KURAL (Dinlet düğmesi dokunulur, 2026-12-02): yetişkinin okuduğu listelerdeki 🔊 dinlet düğmesi en az 50×50 — sığdırmak için küçültülen listede de 30 px üstünde kalır (Uydurma Kelime ve Tekerlemeyi Tamamla okul öncesinde 27–29 px idi) */
const sayBtn = (t) => `<button type="button" data-say="${t.replace(/"/g, "&quot;")}" style="border:2px solid var(--line);background:var(--panel);border-radius:12px;padding:4px 10px;font-size:18px;cursor:pointer;flex:none;min-width:50px;min-height:50px;display:inline-flex;align-items:center;justify-content:center">🔊</button>`;
/* KURAL (dizi hoparlörü: sıralı kelime / isim / harf dizilerini uygulama da okur, 2026-12-28 b; kullanıcı — "İsim Sırası oyununun yanında hoparlör olsun", "Harf Dizisi oyununda harflerin yanına hoparlör koy; dokununca oyun kendisi okusun"): yetişkinin okuduğu sıralı dizilerin her satırında 🔊 bulunur (İsim Sırası, Kelime Sırası, Kelime Tekrarı, Harf–Rakam Sıralama, Son Kelimeler, Karışık Dizi, Market Listesi); dokununca uygulama diziyi SIRAYLA, öğeleri tek tek, yaklaşık saniyede bir öğe hızında okur — sıradaki öğe önceki bitmeden başlamaz (sayChain). Harf Dizisi ve Sayı Dizisi'nde 🔊, dizinin altındaki çubuktadır; dokununca harfler / rakamlar sırayla okunur ve dizi okuma bitene kadar kapanmaz. Düğme en az 50 × 50'dir, Başlat'tan önce çalışmaz. Dizinin bütün öğelerinin kaydı yoksa dizi baştan sona tek (cihaz) sesle okunur — bir isim kayıtlı sesle, sıradaki cihaz sesiyle okunmaz */
const sayBtnSeq = (words) => sayBtn("").replace('data-say=""', `data-sayseq="${(words || []).map(w => String(w).replace(/"/g, "&quot;").replace(/\|/g, " ")).join("|")}" aria-label="Diziyi dinlet"`);
function zaListeOku(words, o){ o = o || {}; const W = (words || []).map(String).filter(Boolean); if(!W.length) return; let hepsi = true; try{ hepsi = W.every(w => zaSesHazir(w)); }catch(e){}
  sayChain(W, { rate: o.rate || 0.8, gap: o.gap == null ? 450 : o.gap, ok: o.ok, done: () => { window.__zaTekSes = null; if(o.done) o.done(); } });
  window.__zaTekSes = hepsi ? null : { tok: window._saySeqTok, son: Date.now() + W.length * 4000 + 2000 }; }
function chunkSeq(words){ const out = []; let i = 0; while(i < words.length){ const rem = words.length - i, sz = rem === 4 ? 2 : rem >= 3 ? 3 : rem; out.push(words.slice(i, i + sz)); i += sz; } return out; }
document.getElementById("board").addEventListener("click", (ev) => {
{ const sq = ev.target.closest("[data-sayseq]"); if(sq){ if(!timerRunning){ showLevelFlash("Önce ▶ Başlat'a basın.", "down"); return; } zaListeOku(String(sq.dataset.sayseq || "").split("|")); return; } }   /* dizi hoparlörü kuralı */
const sp = ev.target.closest("[data-say]"); if(sp && (currentExercise().isAuditory || ORAL_SPK_IDS.has(currentExercise().id))){ if(!timerRunning){ showLevelFlash("Önce ▶ Başlat'a basın.", "down"); return; } sayTask(sp.dataset.say, 0.8); return; }   /* KURAL (sözel tahta düğmeleri Başlat'tan sonra, 2026-11-18) */
const lt = ev.target.closest("[data-lltry]"); if(lt){ if(!timerRunning){ showLevelFlash("Önce ▶ Başlat'a basın.", "down"); return; } llGo(+lt.dataset.lltry); return; }
const la = ev.target.closest("[data-llsay], [data-llnext]"); if(la && currentExercise().id === "list-learn"){ if(!timerRunning){ showLevelFlash("Önce ▶ Başlat'a basın.", "down"); return; } if(la.dataset.llsay != null){ llSay(); return; } const T = isPre() ? LL_TRIALS.pre : LL_TRIALS.post; if(llSt.cur >= T - 1) llFinish(llGot() === llN()); else llGo(llSt.cur + 1); return; }   /* Liste Öğrenme kendiliğinden biter kuralı */   /* Liste Öğrenme dokunmatik kuralı: yeni deneme — boyalar silinir, önceki sonuç düğmede kalır */
const lw = ev.target.closest("[data-llw], [data-lld], [data-llr]"); if(lw && currentExercise().id === "list-learn"){ if(!timerRunning){ showLevelFlash("Önce ▶ Başlat'a basın.", "down"); return; }
  const k = lw.dataset.llw != null ? "A:" + lw.dataset.llw : lw.dataset.lld != null ? "D:" + lw.dataset.lld : "R:" + lw.dataset.llr; if(ckMarks[k]) delete ckMarks[k]; else ckMarks[k] = 1;
  if(lw.dataset.llw != null){ llSt.got[llSt.cur] = llGot(); llAuto(); }
  setErrorCount(llScore()); const sc = document.querySelector("#board .aud-list"), y = sc ? sc.scrollTop : 0, by = document.getElementById("board").scrollTop; renderBoard(); try{ const s2 = document.querySelector("#board .aud-list"); if(s2) s2.scrollTop = y; document.getElementById("board").scrollTop = by; }catch(e){} return; }
const b = ev.target.closest("[data-ck]"); if(!b) return; const ex = currentExercise(); if(!ex.ckScore) return;
const k = b.dataset.ck, cyc = ex.ckCycle || 2; ckMarks[k] = ((ckMarks[k] || 0) + 1) % cyc;
if(ex.id === "list-learn" && currentStageIndex === 0){ const L = currentGrid[0], d = delayGet("list"); if(!d || (d.A || []).join() !== L.A.join()) delaySet("list", { A: L.A, B: L.B }); }
setErrorCount(ex.ckScore()); renderBoard();
});

let mtState = null, mtTimers = [];
function mtClear(){ mtTimers.forEach(t => clearTimeout(t)); mtTimers = []; }
function mtLater(fn, ms){ const st = mtState; mtTimers.push(setTimeout(() => { if(mtState === st && timerRunning) fn(); }, ms * (window.__wmSpeed || 1))); }
/* KURAL (ısınma turu yok, 2026-11-19; kullanıcı kararı): soru-cevap çalışmalarında ısınma turu yoktur — "Isınma" yazısı ve soluk ısınma noktaları gösterilmez, ilk sorular alt düzeyden gelmez (hepsi seçili düzeyin sorusudur), bütün sorular sayılır (hata, soru sayısı ve başarı ölçümü oturumun tamamı üzerinden). Çalışmalardaki soru sayısı aynı kalır. Önceden soruların ilk %30'u ısınmaydı: alt düzeyden geliyor, soluk noktayla ve "Isınma" etiketiyle gösteriliyor, başarı ölçümünde sayılmıyordu. Değerlendirme turunun kendi ısınma sorusu ayrı bir kuraldır */
/* KURAL (otomatik hata, 2026-11-05): dokunmalı oyunlarda her yanlış dokunuş kendiliğinden sayılır ve kayda geçer — oturumun ilk soruları dahil (ısınma turu 2026-11-19'da kaldırıldı; bütün sorular aynı sayılır) */
function mtErr(){ mtState.wrong++; setErrorCount(currentErrorCount + 1); try{ vibrate(60); }catch(e){} gameSfx("wrong"); }
function mtFinish(extra){
const st = mtState; st.phase = "done"; renderMtBoard(); stopTimer();
if(st.manual){ showLevelFlash("Bitti! Hata sayısını kontrol edin.", "levelup"); return; }   /* yetişkin Hata sayısı −/+ ile puanladı */
showLevelFlash((st.wrong ? `Bitti! ${st.wrong} hata.` : "Bitti! Hiç hata yok 🎉") + (extra || ""), st.wrong ? "down" : "levelup");
}
/* KURAL (turlarda aynı içerik gelmez, 2026-11-18): turlu çalışmalarda bir çalışmanın turları birbirinin aynısı olmaz. Rastgele kurulan turlarda (Ritim Tekrarı, Ses Dizisi Belleği, Say ve Hatırla, Bardak Oyunu, Yönerge İzle, İki Yönden Eşle, Bloklarla Desen, Çizgiyi Hatırla, Deseni Kopyala, Sıraya Diz, Boyut Sırasıyla Dokun, Kutuları Ara, Yolu Hatırla, Cümle–Resim Eşleştir, Sayı Örüntüsü, Aynı İkiliyi Bul, Zihinden Hesap, Görsel Tamamlama, Zihinsel Döndürme, Katla ve Del, Kayıp Anahtar, Hareket Sırası; seçmeli sorularda içerik soru + seçenek takımıdır, seçeneklerin sırası sayılmaz; bütün seçmeli sorulu çalışmalarda da aynı soru bir çalışmada iki kez gelmez — Anlam Kararı ve Benzetme dışında) aynısı çıkarsa çalışma yeniden kurulur (en çok 40 deneme); olanaklar yetmezse (3 vuruşlu ritimde yalnız iki desen var) en azından art arda aynısı gelmez; sabit kurulan turlar (Sıraya Diz okul öncesi; Bloklarla Desen okul öncesi Başlangıç ve Zor) her tur başka içerikle kurulur — Sıraya Diz okul öncesi Zor'da yalnız iki uygun dörtlü olduğundan ilk ve son tur aynı dörtlüdür (art arda gelmez); Harf-Sayı Sıralama'da aynı dizi, Uydurma Kelime Tekrarı'nda aynı kelime, Kelime Sıralama (Küçükten Büyüğe) dizilerinde aynı kelime takımı iki kez gelmez; seçmeli sorularda alt düzeyden alınan ısınma soruları kalan soruların aynısı olmaz. Eşini Hatırla ve Kelime Çiftleri için bkz. "turlarda yeni çiftler". Tek uyaranlı hızlı akışlara (Anlam Kararı, Dur Sinyali, Kural Değişimi, Ters Dokunma vb.) uygulanmaz: orada aynı uyaranın yeniden gelmesi görevin kendisidir. */
const MT_UNIQ_IDS = ["hand-seq","ar-rhythm","ar-tone","ar-dir","ar-seqw","ar-route","ar-move","ar-porder","ar-heard","num-seq-touch","syl-order","rhythm","tone-seq","count-span","cups","dir-follow","block-design","vis-draw","copy-design","seq-words","size-touch","box-search","route-mem","sent-pic","num-pattern","pair-match","mental-math","closure","mental-rot","paper-fold","key-search","move-seq","pic-order","symmetry"];   /* 2026-11-18 (17-l): Resim Sırası ve Simetri de (yoğun taramada seyrek de olsa aynı tur çıktı) */
const MT_STREAM_IDS = ["sem-decide"];   /* Anlam Kararı: aynı kelimenin yeniden gelmesi görevin kendisi */   /* KURAL (Eşini Seç tekrarsız, 2026-12-03; Algısal Akıl Yürütme denetimi): Eşini Seç (analoji) artık şekillerle rastgele kuruluyor (kendi havuzu yok); bu listeden çıkarıldı, bir turda aynı soru iki kez gelmez — önceden aynı ikili turda iki kez gelebiliyordu */
function mtTrialKey(x){ const q = x && Array.isArray(x.opts) && ("prompt" in x || "stim" in x || "say" in x) ? qzSig(x) : x;   /* seçmeli soruda içerik: sorunun kendisi (yoksa seçenek takımı); seçenek sırası ve doğru cevabın yeri sayılmaz — qzSig ile aynı */
const s = JSON.stringify(q, (k, v) => v instanceof Set ? [...v].sort() : v) || ""; let h = 7; for(let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; }
function mtDupCount(L){ if(!Array.isArray(L)) return 0; const ks = L.map(mtTrialKey); return ks.length - new Set(ks).size; }
function uniqSeqs(n, make){ const out = [], seen = new Set(); for(let g = 0; out.length < n && g < 300; g++){ const x = make(), k = JSON.stringify(x); if(seen.has(k) && g < 250) continue; seen.add(k); out.push(x); } return out; }   /* aynı dizi bir çalışmada iki kez gelmez (olanak yetmezse en son yine de doldurulur) */
/* KURAL (turda aynı soru üç kez gelmez, 2026-12-06; kullanıcı bildirimi — Haftanın Günleri'nde "sadece pazartesi ve salı soruluyor", Zihni'nin Eşyaları'nda "hep ilk resim soruluyor"; benzer oyun taraması): değişken içerikli sorularda aynı soru cümlesi bir turda en çok iki kez (soru çeşidi azsa eşit paya düşen kadar) gelir — tur kurulurken birkaç kurulum denenir, soruları en çeşitli olan seçilir (Dün Bugün Yarın'da beş kez "yarın", Kim Önce Geldi?'de dört kez aynı çocuk, Hangi Kapının Arkasında?'da altı kez aynı hayvan gibi) */
function mtPromptPen(L){ if(!Array.isArray(L)) return 0; const c = {}; L.forEach(x => { const q = x && typeof x === "object" ? String(x.prompt || x.q || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() : ""; if(q) c[q] = (c[q] || 0) + 1; }); const v = Object.values(c); if(v.length < 2) return 0; const es = Math.max(2, Math.ceil(L.length / v.length)); return v.reduce((a, n) => a + Math.max(0, n - es), 0); }   /* iki çeşit soru cümlesi varsa da dengelenir (ör. "Kim ilk geldi?" / "Kim en son geldi?") */
function mtVarScore(L){ return mtDupScore(L) + mtPromptPen(L); }
function mtDupScore(L){ if(!Array.isArray(L)) return 0; const ks = L.map(mtTrialKey); return mtDupCount(L) + 10 * ks.filter((k, i) => i && k === ks[i - 1]).length; }
function mtBuild(){
const id = currentExercise().id, t = currentCombo().t, pre = isPre();
mtClear();
if(id === "corsi" || id === "corsi-verbal" || id === "ar-corsi"){   /* Ardıl İşlemleme uyarlamaları kuralı */
const cv = corsiLevel(pre, Math.min(t, 2), stIx() === 1, id), N = cv.N;
mtState = { kind: id === "ar-corsi" ? "corsi" : id, win: id === "ar-corsi", N, blocks: null, len: cv.len, len0: cv.len, maxLen: cv.len, tries: 0, okAtLen: 0, okN: 0, best: 0, wrong:0, phase:"idle", back: stIx() === 1, seq:[], pos:0, trials:0, maxTrials: id === "ar-corsi" ? 5 : cv.trials, manual: id === "corsi-verbal" };   /* KURAL (Işıklı Pencereler 5 deneme, 2026-11-28; kullanıcı isteği): Işıklı Pencereler'de her düzeyde ve her aşamada (İleri, Geri) 5 dizi gelir; öteki Corsi çalışmalarının dizi sayısı değişmez */   /* uzmanla: sabit uzunluk, "Sonraki" + Hata sayısı */
return Array.from({length: 12}, () => ({}));
}
if(id === "span-touch"){
const sets = makeSpanSets(pre ? SPAN_COUNT_PRE[Math.min(t, 2)] : 3);
mtState = { kind:id, sets, si:0, ii:0, wrong:0, phase:"idle" };
return sets;
}
if(id === "lns-touch"){
const n = dzSay(4, 4);   /* dizi ve yapım oyunlarında soru sayısı düzeyle artar · benzer oyunlar kuralı */
mtState = { kind:id, trials: uniqSeqs(n, () => makeLnsSeq(lnsLen())), ti:0, pos:0, wrong:0, phase:"idle", sorted: stIx() === 1 };   /* turlarda aynı içerik gelmez kuralı */
return mtState.trials;
}
if(id === "pal-touch"){   /* KURAL (turlarda yeni çiftler) — bkz. palTap */
const K = (isPre() ? PAL_K.pre : PAL_K.post)[currentCombo().t], R = PAL_ROUNDS;
const all = isPre() ? shuffleArray(palPairsPre()).slice(0, K * R) : palPairsPost(K * R), rounds = Array.from({length:R}, (_, r) => all.slice(r * K, r * K + K));
mtState = { kind:id, rounds, pairs: rounds[0], cycle:0, cycles:R, wrong:0, phase:"idle", scores:[] };
return mtState.pairs;
}
if(id === "pic-seq-say" || id === "pic-seq-touch"){
const L = (isPre() ? [2, 3, 4] : [3, 4, 5])[currentCombo().t];
mtState = { kind: id === "pic-seq-say" ? "picsay" : "picseq", audio: id === "pic-seq-touch", trials: (() => { const out = [], gor = new Set(), n = id === "pic-seq-touch" ? dzSay(3, 4) : (isPre() ? 3 : 4); for(let g = 0; out.length < n && g < 200; g++){ const s = shuffleArray(picPool()).slice(0, L), k = s.map(x => x.k || x.src).join("|"); if(gor.has(k) && g < 150) continue; gor.add(k); out.push(s); } return out; })(), ti:0, pos:0, wrong:0, phase:"idle" };   /* turlarda aynı içerik gelmez kuralı (2026-12-05): iki resimlik dizilerde aynı dizi art arda gelebiliyordu */
return mtState.trials;
}
if(NEW_MT.build[id]){ let r0 = NEW_MT.build[id](); if(MT_UNIQ_IDS.includes(id) || (mtState && mtState.kind === "quiz" && !MT_STREAM_IDS.includes(id))){ let best = mtState, bs = mtVarScore(mtState && mtState.trials); for(let g = 0; g < 40 && bs; g++){ const r = NEW_MT.build[id](), sc = mtVarScore(mtState && mtState.trials); if(sc < bs){ best = mtState; bs = sc; r0 = r; } } mtState = best; }   /* turlarda aynı içerik gelmez kuralı: olanaklar yetmezse (ör. 3 vuruşlu ritimde yalnız iki desen) en azından art arda aynısı gelmez */
return (mtState && mtState.trials) || r0; }   /* ısınma turu yok kuralı: sorular kurulduğu gibi kalır */
if(id === "running"){
const R = isPre() ? 3 : 4;
mtState = { kind:id, trials: makeRunStreams(R), ti:0, pos:0, wrong:0, phase:"idle", L: runLast() };
return mtState.trials;
}
if(id === "zihni"){
const R = dzSay(3, 4);   /* dizi ve yapım oyunlarında soru sayısı düzeyle artar · benzer oyunlar kuralı */
mtState = { kind:id, rounds: makeZihniRounds(R), ri:0, wrong:0, phase:"idle", res:[] };   /* Zihni turları farklı kuralı */
return mtState.rounds;
}
if(id === "word-pairs"){   /* Kelime Çiftleri dokunmalı kuralı */
const K = WP_K[Math.min(t, 2)], st0 = stIx(), R = WP_ROUNDS, all = makeWordPairs(st0, K * R).map(p => ({ a: p[0], b: p[1] })), rounds = Array.from({length:R}, (_, r) => all.slice(r * K, r * K + K));   /* turlarda yeni çiftler kuralı */
mtState = { kind:"wp-touch", stage: st0, rounds, pairs: rounds[0], cycle:0, cycles:R, wrong:0, phase:"idle", scores:[], res:[] };
return mtState.pairs;
}
if(id === "zihni-verbal"){   /* KURAL (Zihni Nerede? sözlü dokunmalı, 2026-11-17) */
const R = isPre() ? 3 : 5;
mtState = { kind:id, rounds: makeZihniRounds(R), ri:0, wrong:0, phase:"idle", res:[], taps:[], k:-1 };
return mtState.rounds;
}
if(id === "market"){
mtState = { kind:id, rounds: makeMarketRounds(2), ri:0, wrong:0, phase:"idle", found:{}, res:[] };
return mtState.rounds;
}
const n = 4;
mtState = { kind:"animal-fruit", trials: Array.from({length:n}, () => { const L = [3, 4, 5][t]; const nA = Math.ceil(L / 2);
const a = shuffleArray(NB_ANIMALS).slice(0, nA).map(k => ({ k, g:"a", src: animalImg(k) })), f = shuffleArray(["apple","banana","grapes","strawberry","orange"]).slice(0, L - nA).map(k => ({ k, g:"f", src: FRUIT_VEG_IMAGES[k] }));
return shuffleArray(a.concat(f)); }), ti:0, pos:0, wrong:0, phase:"idle" };
return mtState.trials;
}
function mtStart(){ const st = mtState; if(!st || st.phase !== "idle") return;
if(st.kind === "corsi" || st.kind === "corsi-verbal") corsiTrial();
else if(st.kind === "span-touch") spanShow();
else if(st.kind === "running") runShow();
else if(st.kind === "pal-touch") palStudy();
else if(NEW_MT.start[st.kind]) NEW_MT.start[st.kind]();
else if(st.kind === "zihni") zhShow();
else if(st.kind === "zihni-verbal") zvShow();
else if(st.kind === "wp-touch") wpStudy();
else if(st.kind === "market") mkShow();
else seqShow();
}
/* KURAL (turlarda yeni çiftler, 2026-11-18): Eşini Hatırla ve Kelime Çiftleri'nde her tur yeni çiftlerle oynanır; bir çalışmada aynı çift, resim ya da kelime ikinci kez gelmez (önceden üç turda da aynı çiftler geliyordu). Tur sayısı sabittir: Eşini Hatırla 3 tur, Kelime Çiftleri 2 tur; tur başına çift sayısı ve havuzlar aynı. Seçeneklerde önceki turların resimleri / kelimeleri de olmaz. Turlar arasında "Şimdi yeni çiftler geliyor" denir. Eşini Hatırla'da düzey yalnız hataya göre değişir (süre öğrenme temposuna bağlı). */
const PAL_ROUNDS = 3, WP_ROUNDS = 2;
function palStudy(){
const st = mtState; st.phase = "study"; st.si = -1; renderMtBoard();
/* KURAL (Eşini Hatırla çiftleri söz bitince ilerler, 2026-12-23 za; kullanıcı bildirimi — “Eşini Hatırla'da … bazı sesletimlerde”): çiftler sabit 2,6 / 2,2 sn arayla geliyor, ikinci kelime tahmini süreyle başlıyordu — kayıtlı seste ilk kelime yarıda kesilebiliyor, kısa kelimelerden sonra boş bekleme oluyordu. İki kelime art arda (0,35 sn arayla, kelimeler aralıklı okunur kuralı), her biri bitince okunur; sıradaki çift, ikinci kelime bitince (okul öncesi 1,0 sn, okul sonrası 0,8 sn sonra) gelir */
const soz = []; st.pairs.forEach(p => { soz.push(p.a.n, p.b.n); });
sayChain(soz, { rate: 0.9, lead: 300, gap: (k) => k % 2 === 0 ? 350 : (isPre() ? 1000 : 800), ok: () => mtState === st && st.phase === "study", each: (k) => { if(k % 2 === 0){ st.si = k / 2; renderMtBoard(); } }, done: () => palTest() });
}
function palTest(){
const st = mtState; st.order = shuffleArray(st.pairs.map((p, i) => i)); st.qi = 0; st.cycleOk = 0; palAsk();
}
function palAsk(){
const st = mtState, p = st.pairs[st.order[st.qi]];
const others = shuffleArray(st.pairs.filter(x => x !== p).map(x => x.b));
const fill = shuffleArray(picPool()).filter(x => !(st.rounds || [st.pairs]).flat().some(q => q.b.src === x.src || q.a.src === x.src)).map(x => ({ src:x.src, n:x.n }));
st.opts = shuffleArray([p.b].concat(others.slice(0, 3), fill).slice(0, 4)); st.ans = p.b; st.pick = null; st.phase = "ask"; renderMtBoard();
}
function palTap(i){
const st = mtState; if(st.phase !== "ask") return;
const ok = st.opts[i] === st.ans; st.pick = i; st.phase = "fb"; if(ok){ st.cycleOk++; gameSfx("correct"); } else mtErr(); renderMtBoard();
mtLater(() => {
st.qi++;
if(st.qi < st.order.length){ palAsk(); return; }
st.scores.push(st.cycleOk); st.cycle++;
const perfect = st.cycleOk === st.pairs.length;
if(st.cycle >= st.cycles){ mtFinish(` ${st.scores.map((x, k) => `${k + 1}. tur ${x}/${st.pairs.length}`).join(" · ")}`); return; }
showLevelFlash(`${st.cycle}. tur: ${st.cycleOk}/${st.pairs.length}. Şimdi yeni çiftler geliyor.`, perfect ? "levelup" : "down");
st.pairs = st.rounds[st.cycle]; palStudy();
}, ok ? 500 : 1100);
}
function runShow(){
const st = mtState, items = st.trials[st.ti];
st.phase = "show"; st.showIdx = -1; st.pos = 0; st.marks = {}; renderMtBoard();
const step = isPre() ? 1300 : 1000;
items.forEach((x, k) => mtLater(() => { st.showIdx = k; renderMtBoard(); gameSfx("pop"); }, 400 + k * step));
mtLater(() => {
const last = items.slice(-st.L), earlier = items.slice(0, -st.L);
const extra = shuffleArray(earlier).slice(0, isPre() ? 2 : 3).concat(shuffleArray(picPool().filter(p => !items.some(x => x.k === p.k))).slice(0, 1));
st.options = shuffleArray(last.concat(extra)); st.target = last; st.showIdx = -1; st.phase = "input"; renderMtBoard();
/* KURAL (Sondakileri Hatırla sözü bir kez, 2026-12-04; tam oyun denetimi 4. grup): "Son 2 resme sırayla dokun." her turda yeniden okunuyordu; aynı söz oyunda bir kez okunur, sayı değişince yenisi okunur */ { const sz = st.L === 1 ? "Son resme dokun." : `Son ${st.L} resme sırayla dokun.`; if(gameMode && zaSayOnce(sz)) speakText(sz); }
}, 400 + items.length * step + 200);
}
function runTap(i){
const st = mtState; if(st.phase !== "input") return;
if(st.options[i] === st.target[st.pos] && !st.marks[i]){ st.marks[i] = "ok"; st.pos++; gameSfx("correct"); renderMtBoard(); if(st.pos >= st.target.length){ st.phase = "fb"; mtLater(runNext, 600); } }
else { st.marks[i] = "bad"; mtErr(); st.reveal = true; st.phase = "fb"; renderMtBoard(); mtLater(() => { st.reveal = false; runNext(); }, 1300); }
}
function runNext(){ const st = mtState; st.ti++; if(st.ti >= st.trials.length){ mtFinish(); return; } runShow(); }
function zhShow(){
const st = mtState, r = st.rounds[st.ri];
st.phase = "start"; st.cmdIdx = -1; st.pick = null; renderMtBoard();
const step = isPre() ? 1600 : 1300;
mtLater(() => { st.phase = "cmds"; renderMtBoard(); }, 1400);
r.cmds.forEach((d, k) => mtLater(() => { st.cmdIdx = k; renderMtBoard(); gameSfx("pop"); if(!isPre()) speakText(`${ZH_DIRS[d].w} bir`); }, 1400 + 300 + k * step));
mtLater(() => { st.cmdIdx = -1; st.phase = "input"; renderMtBoard(); if(gameMode && zaSayOnce("Zihni şimdi nerede? Dokun.")) speakText("Zihni şimdi nerede? Dokun."); }, 1400 + 300 + r.cmds.length * step + 200);
}
function zhTap(i){
const st = mtState; if(st.phase !== "input") return;
const r = st.rounds[st.ri], ok = i === r.ey * r.n + r.ex;
st.pick = i; st.res[st.ri] = ok; st.phase = "reveal"; if(ok) gameSfx("correct"); else mtErr(); renderMtBoard();
mtLater(() => { st.ri++; if(st.ri >= st.rounds.length){ mtFinish(); return; } zhShow(); }, ok ? 900 : 1500);
}
/* KURAL (Zihni Nerede? sözlü dokunmalı, 2026-11-17): sözlü sürümde Zihni önce başlangıç kutusunda görünür, sonra gizlenir; komutlar ("sağa bir", "yukarı bir") sırayla okunur ve yazılı görünür — çocuk her komutta Zihni'nin gittiği kutuya dokunur, bir sonraki komut dokunuştan sonra gelir. Komut sayısı kadar dokunulunca, doğru da olsa yanlış da olsa Zihni gerçek yerinde ortaya çıkar; dokunulan kutular sıra numarasıyla kalır, açılışta doğru adımlar yeşil, yanlış adımlar kırmızı olur. Turun bütün adımları doğruysa tur doğrudur; yanlış tur Hata sayısına kendiliğinden eklenir ve sonuç kendiliğinden kaydedilir. Ses kapalıysa yetişkin yazılı komutu okur; "Tekrar dinle" komutu yeniden okur. Tur sayısı okul öncesi 3, okul sonrası 5 (eskisi gibi); düzey yalnız hataya göre değişir */
function zvShow(){ const st = mtState; st.phase = "start"; st.k = -1; st.taps = []; renderMtBoard(); mtLater(() => zvCmd(0), isPre() ? 1800 : 1500); }
function zvSay(){ const st = mtState; if(!st || st.kind !== "zihni-verbal" || st.k < 0 || st.phase !== "step") return; const r = st.rounds[st.ri]; speakText(`${ZH_DIRS[r.cmds[st.k]].w} bir`); }
function zvCmd(k){ const st = mtState; st.k = k; st.phase = "step"; renderMtBoard(); zvSay(); }
function zvTap(i){ const st = mtState; if(st.phase !== "step") return; const r = st.rounds[st.ri];
st.taps.push(i);
if(st.taps.length >= r.cmds.length){ const path = zvPath(r), ok = st.taps.every((t, j) => t === path[j]); st.res[st.ri] = ok; st.phase = "reveal"; st.k = -1; if(ok) gameSfx("correct"); else mtErr(); renderMtBoard();
  mtLater(() => { st.ri++; if(st.ri >= st.rounds.length){ mtFinish(); return; } zvShow(); }, ok ? 1500 : 2400); return; }
st.phase = "wait"; renderMtBoard(); mtLater(() => zvCmd(st.taps.length), 500); }
function zvRender(st, W, H, isLs){
const r = st.rounds[Math.min(st.ri, st.rounds.length - 1)], n = r.n, path = zvPath(r), fin = r.ey * n + r.ex, start = r.sy * n + r.sx, rev = st.phase === "reveal" || st.phase === "done";
const dots = `<div class="wm-dots">${st.rounds.map((x, i) => `<i class="${st.res[i] === true ? "on" : st.res[i] === false ? "off" : ""}"></i>`).join("")}</div>`;
/* yatayda bilgi satırı, turlar ve komut sağ sütunda: ızgara tahtanın bütün yüksekliğini kullanır (kutular dokunmaya yetecek büyüklükte) */
const sideW = isLs ? Math.min(230, Math.max(150, Math.floor(W * 0.3))) : 0;
const area = (isLs ? Math.min(W - sideW - 18, H + 60 - 30) : Math.min(W, 320 * tabletScale())) * (window._fitK || 1), cell = Math.floor((area - (n - 1) * 6) / n);
const showZ = st.phase === "start" ? start : rev ? fin : -1, taps = st.taps || [], ok = st.res[Math.min(st.ri, st.rounds.length - 1)] === true;
const info = st.phase === "idle" ? "▶ Başlat'a bas" : st.phase === "start" ? "<b>Zihni burada.</b> Yerine iyi bak…" : (st.phase === "step" || st.phase === "wait") ? `<b>Dinle ve dokun</b> · ${taps.length}/${r.cmds.length}` : st.phase === "reveal" ? (ok ? "<b>Doğru!</b> Zihni burada." : "<b>Zihni burada.</b> Doğru yol yeşil.") : st.phase === "done" ? "Bitti!" : "";
const grid = `<div class="wm-grid" style="grid-template-columns:repeat(${n}, ${cell}px);gap:6px;">` + Array.from({length:n * n}, (_, i) => {
  const js = taps.map((t, j) => t === i ? j : -1).filter(j => j >= 0), mk = rev && js.length ? (js.every(j => path[j] === i) ? "ok" : "bad") : "";
  const want = rev && !ok && path.indexOf(i) >= 0 && !js.some(j => path[j] === i);   /* yanlış turda doğru yolun dokunulmayan kutuları yeşil çerçeveyle gösterilir */
  const nb = js.length ? `<span class="num" style="left:-8px;right:auto;min-width:24px;width:auto;padding:0 5px;background:${mk === "bad" ? "var(--bad)" : mk === "ok" ? "var(--good)" : "#2E6FD8"}">${js.map(j => j + 1).join("·")}</span>` : "";   /* sıra numarası sol üstte: sağ üstteki ✓ / ✗ işaretiyle çakışmaz */
  const st0 = i === start && showZ !== i ? "outline:3px dashed var(--teal);outline-offset:-7px;" : "", w0 = want ? "box-shadow:inset 0 0 0 4px var(--good);" : "";
  return `<div class="wm-pic${mk ? " " + mk : ""}" data-mt="${i}" style="width:${cell}px;height:${cell}px;border-radius:14px;${st0}${w0}">${showZ === i ? `<div style="width:78%;height:78%">${mascotSVG(st.phase === "reveal" && ok ? "cheer" : "happy")}</div>` : ""}${nb}</div>`; }).join("") + `</div>`;
const cmd = st.phase === "step" && st.k >= 0 ? r.cmds[st.k] : null;
const cmdIn = cmd ? `<span style="font-size:${isLs ? 26 : 30}px;font-weight:900;color:var(--teal-dark);line-height:1.1;white-space:nowrap">${ZH_DIRS[cmd].w} 1</span><button type="button" class="gb-btn" data-zvsay="1" style="padding:6px 12px;min-height:44px;white-space:nowrap">🔊 Tekrar</button>` : "";
if(isLs) return { info: "", body: `<div class="zv-ls" style="display:flex;gap:18px;align-items:center;justify-content:center;width:100%">${grid}<div class="zv-side" style="width:${sideW}px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center"><div class="wm-info" style="min-height:0">${info}</div>${dots}<div class="zv-cmd" style="min-height:96px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px">${cmdIn}</div></div></div>` };
const zTight = (window._rfMax || 999) < 360;   /* KURAL (Zihni kısa dikey ekranda kutu büyük, 2026-12-02): kısa dikey ekranda (iPhone SE) Zihni Nerede? ve Zihni Nerede? (sözlü) sayfalarında tur noktaları komut satırının yanına alınır, ok küçülür — 4×4 ızgarada kutu 27 px yerine en az 34 px */
return { info, body: zTight ? `<div style="display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:nowrap"><div style="flex:none;width:${st.rounds.length * 16}px">${dots}</div><div class="zv-cmd" style="min-height:48px;display:flex;align-items:center;justify-content:center;gap:10px">${cmdIn.replace("font-size:30px", "font-size:24px")}</div></div>` + grid : dots + `<div class="zv-cmd" style="min-height:56px;display:flex;align-items:center;justify-content:center;gap:12px">${cmdIn}</div>` + grid };
}
/* KURAL (Kelime Çiftleri dokunmalı, 2026-11-17): Kelime Çiftleri dokunmalı oldu ve kolaylaştı. Öğrenme: çiftler tek tek, iki kelime yan yana büyük kartta gösterilir ve okunur ("bulut, elma"); çiftler artık tek paragrafta alt alta kırılmaz. Sınama: çiftin ilk kelimesi gösterilir ve okunur, çocuk üç seçenekten eşine dokunur; doğru yeşil, yanlış kırmızı olur ve doğru eş yeşil gösterilir. İki tur oynanır; ikinci turda yeni çiftler gelir (turlarda yeni çiftler kuralı, 2026-11-18; önceden yanlışta aynı çiftler yeniden izleniyordu). Çift sayısı Başlangıç 2, Orta 3, Zor 4 (3 – 4 – 5 yerine). Seçenekler önce öteki çiftlerin eşlerinden, yetmezse aynı türden (kelime / şehir) gelir; ilk kelime seçeneklerde olmaz. Yanlışlar Hata sayısına kendiliğinden yazılır, sonuç kendiliğinden kaydedilir; düzey yalnız hataya göre değişir. Aşamalar ve kelime havuzları aynı: İlişkisiz Kelimeler, Sayı – Kelime, İsim – Yer */
const WP_K = [2, 3, 4];
function wpBank(st){ return st.stage === 2 ? WP_PLACES : WP_WORDS; }
function wpStudy(){ const st = mtState; st.phase = "study"; st.si = -1; renderMtBoard();
/* KURAL (Kelime Çiftleri söz bitince ilerler, 2026-12-23 za; söz bitişine göre akış): çiftler sabit 2,6 sn arayla geliyordu; iki kelimelik söz bu süreyi aşınca sıradaki çift öncekinin sözünü yarıda kesiyordu. Sıradaki çift, sözün okunması bitince (okul öncesi 1,0 sn, okul sonrası 0,8 sn sonra) gelir */
sayChain(st.pairs.map(p => `${p.a}, ${p.b}`), { lead: 300, gap: isPre() ? 1000 : 800, ok: () => mtState === st && st.phase === "study", each: (k) => { st.si = k; renderMtBoard(); }, done: () => wpTest() }); }
function wpTest(){ const st = mtState; st.order = shuffleArray(st.pairs.map((p, i) => i)); if(st.order.length > 1 && st.order[0] === st.pairs.length - 1) st.order.push(st.order.shift()); st.qi = 0; st.cycleOk = 0; st.res = []; wpAsk(); }   /* son izlenen çift ilk sorulmaz */
function wpAsk(){ const st = mtState, p = st.pairs[st.order[st.qi]];
const others = shuffleArray(st.pairs.filter(x => x !== p).map(x => x.b));
const fill = shuffleArray(wpBank(st)).filter(w => w !== p.b && !(st.rounds || [st.pairs]).flat().some(q => q.a === w || q.b === w));
st.opts = shuffleArray([p.b].concat(others.concat(fill).slice(0, 2))); st.ans = p.b; st.cue = p.a; st.pick = null; st.phase = "ask"; renderMtBoard(); mtLater(() => sayTask(p.a), 150); }
function wpTap(i){ const st = mtState; if(st.phase !== "ask") return;
const ok = st.opts[i] === st.ans; st.pick = i; st.phase = "fb"; st.res[st.qi] = ok; if(ok){ st.cycleOk++; gameSfx("correct"); } else mtErr(); renderMtBoard();
mtLater(() => { st.qi++; if(st.qi < st.order.length){ wpAsk(); return; }
  st.scores.push(st.cycleOk); st.cycle++; const perfect = st.cycleOk === st.pairs.length;
  if(st.cycle >= st.cycles){ mtFinish(` ${st.scores.map((x, k) => `${k + 1}. tur ${x}/${st.pairs.length}`).join(" · ")}`); return; }
  showLevelFlash(`${st.cycle}. tur: ${st.cycleOk}/${st.pairs.length}. Şimdi yeni çiftler geliyor.`, perfect ? "levelup" : "down"); st.pairs = st.rounds[st.cycle]; wpStudy(); }, ok ? 700 : 1500); }
function wpRender(st, W, H, isLs){
const n = st.pairs.length, dots = `<div class="wm-dots">${Array.from({length:n}, (_, i) => `<i class="${st.res[i] === true ? "on" : st.res[i] === false ? "off" : ""}"></i>`).join("")}</div>`;
const word = (t, w, h, size, extra, attrs) => `<div class="wm-pic${extra ? " " + extra : ""}" ${attrs || ""} style="width:${w}px;height:${h}px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:${size}px;color:var(--ink);text-align:center;line-height:1.1;padding:4px;cursor:${attrs ? "pointer" : "default"}"><span style="display:block;max-width:100%;max-height:100%;overflow:hidden">${t}</span></div>`;   /* KURAL (doğru/yanlış rozeti kesilmez, 2026-11-22): köşedeki ✓ / ✗ rozeti kutunun dışına taştığı için rozet taşıyan kutuda kırpma (overflow:hidden) olmaz; yazı kırpması içteki öğededir */
const sz = (t, w, max) => Math.max(14, Math.min(max, Math.floor((w - 16) / Math.max(3, String(t).length) * 1.55)));   /* uzun kelime (Antalya, ayakkabı) dar kutuda kesilmez */
if(st.phase === "idle") return { info: "▶ Başlat'a bas", body: dots };
if(st.phase === "done") return { info: "Bitti!", body: dots };
if(st.phase === "study"){ const p = st.pairs[Math.max(0, st.si)], w = Math.floor(Math.min(W - 40, isLs ? W * 0.6 : 360) / 2) - 18, h = Math.min(isLs ? Math.max(70, H - 40) : 120, 120);
  return { info: `<b>İzle ve dinle</b> · ${Math.max(1, st.si + 1)}/${n}` + (st.cycle ? ` · ${st.cycle + 1}. tur` : ""), body: dots + (st.si >= 0 ? `<div style="display:flex;align-items:center;justify-content:center;gap:10px">${word(p.a, w, h, sz(p.a, w, 34))}<span style="font-size:28px;font-weight:900;color:var(--teal-dark)">—</span>${word(p.b, w, h, sz(p.b, w, 34))}</div>` : "") }; }
const lead = st.stage === 1 ? "sayısının kelimesi" : st.stage === 2 ? "nerede yaşıyor" : "kelimesinin eşi";
const tight = !isLs && H < 330, fk = window._fitK || 1, rfm = !isLs && document.documentElement.classList.contains("run-focus") && window._rfMax ? window._rfMax - 104 : 0;   /* KURAL (Kelime Çiftleri kısa ekranda sığar, 2026-11-18): dikey ekranda ilk kelime kutusu ile seçenekler, odak modunda tahtaya kalan gerçek yüksekliğe göre alçaltılır ve sığdırma ölçeği (_fitK) uygulanır; yazı kutuya göre küçülür. Önceden uzun yönergede (iPhone SE) üçüncü seçenek ekranın altına taşıyordu ve sığdırma her seferinde boşa yeniden çiziyordu */
let chP = tight ? 44 : 56, cueP = tight ? 48 : 64, gP = tight ? 6 : 8; if(rfm && cueP + 3 * chP + 2 * gP > rfm){ gP = 4; cueP = 40; chP = Math.max(34, Math.floor((rfm - cueP - 2 * gP) / 3)); } chP = Math.max(34, Math.round(chP * fk)); cueP = Math.max(36, Math.round(cueP * fk));
const cw = isLs ? Math.min(170, Math.floor((W * 0.58 - 24) / 3)) : Math.min(300, W - 30), ch = isLs ? Math.min(76, Math.max(54, H - 120)) : chP;   /* kısa ekranda (iPhone SE) seçenekler alt alta ama alçak: hepsi ekranda kalır, uzun kelime kesilmez */
const ofs = Math.min(Math.floor((ch - 14) / 1.12), ...st.opts.map(o => sz(o, cw, isLs ? 24 : 26)));   /* seçeneklerin yazı boyu eşit */
const opts = st.opts.map((o, i) => { const mk = st.phase === "fb" ? (o === st.ans ? "ok" : st.pick === i ? "bad" : "") : ""; return word(o, cw, ch, ofs, mk, `data-mt="${i}"`); }).join("");
const cueW = isLs ? Math.min(220, Math.floor(W * 0.34)) : Math.min(260, W - 60), cue = `<div class="wm-card" style="width:${cueW}px;min-height:${isLs ? 70 : cueP}px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:${isLs ? sz(st.cue, cueW, 36) : Math.min(sz(st.cue, cueW, 36), Math.floor(cueP / 1.25))}px;color:var(--teal-dark);border-width:3px">${st.cue}</div>`;
const info = st.stage === 2 ? `<b>${st.cue}</b> nerede yaşıyor? Dokun.` : `<b>${st.cue}</b> ${lead} hangisi? Dokun.`;
const optBox = isLs ? `<div style="display:flex;gap:8px;justify-content:center">${opts}</div>` : `<div style="display:flex;flex-direction:column;gap:${gP}px;align-items:center">${opts}</div>`;
return { info, body: dots + (isLs ? `<div style="display:flex;gap:16px;align-items:center;justify-content:center">${cue}${optBox}</div>` : cue + optBox) }; }
function mkShow(){
const st = mtState, r = st.rounds[st.ri];
st.phase = "list"; st.found = {}; st.marks = {}; renderMtBoard();
if(gameMode) speakText("Listeyi aklında tut: " + r.list.map(x => x.n).join(", "));
const ms = (isPre() ? 1800 : 1400) * r.list.length + 800;
mtLater(() => { st.phase = "distract"; st.balloons = Array.from({length:6}, (_, i) => ({ i, popped:false, c: randomItem(["#FF6B6B","#4DABF7","#FFD43B","#69DB7C","#B197FC","#FFA94D"]) })); renderMtBoard(); if(gameMode) speakText("Şimdi balonları patlat!"); }, ms);
}
function mkPop(i){
const st = mtState; if(st.phase !== "distract") return;
if(st.balloons[i].popped) return; st.balloons[i].popped = true; gameSfx("pop"); renderMtBoard();
if(st.balloons.every(b => b.popped)){ st.phase = "shop"; renderMtBoard(); if(gameMode && zaSayOnce("Şimdi listedekileri raftan seç.")) speakText("Şimdi listedekileri raftan seç."); }
}
function mkTap(i){
const st = mtState; if(st.phase !== "shop") return;
const r = st.rounds[st.ri], it = r.shelf[i]; if(st.marks[i]) return;
if(r.list.includes(it)){ st.marks[i] = "ok"; gameSfx("correct"); } else { st.marks[i] = "bad"; mtErr(); st.roundBad = (st.roundBad || 0) + 1; }
renderMtBoard();
if(r.list.every(x => st.marks[r.shelf.indexOf(x)] === "ok")){ st.res[st.ri] = !st.roundBad; st.roundBad = 0; st.phase = "fb"; mtLater(() => { st.ri++; if(st.ri >= st.rounds.length){ mtFinish(); return; } mkShow(); }, 800); }
}
/* KURAL (Corsi kolay düzey, 2026-11-17; yarıya indirildi 2026-11-17): Corsi Blokları (serbest ve uzmanla) kolaylaştırıldı; hiçbir düzey önceki halinden zor değil. [2026-12-23 y: blok, dizi ve deneme sayıları kullanıcı isteğiyle değişti — geçerli sayılar aşağıdaki CORSI_LVL kuralındadır; bu açıklamadaki sayılar geçmiş kaydıdır; yanma süreleri ve 'her yanlış sayılır' kuralı sürer.]
   Blok sayısı: okul öncesi 2 / 3 / 3, okul sonrası 3 / 4 / 4 (yarıya indi; önce 4 / 5 / 6 ve 6 / 7 / 8, ondan önce 5 / 6 / 6 ve 9 / 9 / 9).
   Dizi sayısı (serbest ve uzmanla): okul öncesi 2 / 2 / 3, okul sonrası 2 / 3 / 3 (yarıya indi; önce 3 / 4 / 5 ve 4 / 5 / 6).
   Dizi uzunluğu (ileri): okul öncesi 2 / 2 / 3, okul sonrası 2 / 3 / 4; geri: okul öncesi 2 / 2 / 2, okul sonrası 2 / 2 / 3 — dizi 2'nin altına inemez. Blok sayısı dizi uzunluğuna eşit olabilir (o zaman bütün bloklar yanar, çocuk sırayı hatırlar).
   Bloklar yavaş yanar: okul öncesi 1000 ms, okul sonrası 900 ms, arada 400 ms.
   KURAL (Corsi her yanlış sayılır, 2026-11-17): serbest Corsi'de her dizi düzeyin uzunluğundadır, "ek dizi" yoktur; hangi aşamada ve hangi dizide olursa olsun her yanlış Hata sayısına yazılır. Düzey yalnız hataya göre değişir (süresi görevce sabit çalışmalar kuralı): hatasız → başarılı, 2 ve üzeri hata → bir alt düzey, tek hata düzeyi düşürmez */
/* KURAL (Corsi okul öncesi 3 – 4 – 5 kare · 2 – 3 – 4 yanış · 4 – 5 – 6 deneme, 2026-12-23 y; kullanıcı isteği; 17 Kasım "kolay düzey" sayılarının yerine): okul öncesinde blok sayısı 3 – 4 – 5, ileri dizi 2 – 3 – 4 blok, deneme (dizi) sayısı 4 – 5 – 6'dır. Okul sonrası okul öncesinden kolay kalmaz: blok 4 – 5 – 6, ileri dizi 3 – 4 – 5, deneme 4 – 5 – 6. Tersten dizi ileri diziden bir kısa (en az 2). Serbest Corsi, Corsi (uzmanla) ve Işıklı Pencereler aynı sayıları kullanır */
const CORSI_LVL = { N:{ pre:[3, 4, 5], post:[4, 5, 6] }, fwd:{ pre:[2, 3, 4], post:[3, 4, 5] }, back:{ pre:[2, 2, 3], post:[2, 3, 4] }, trials:{ pre:[4, 5, 6], post:[4, 5, 6] }, on:{ pre:1000, post:900 }, off:400 };
/* KURAL (düzenlemeler bütün oyun alanlarında geçerli, 2026-12-23 z; kullanıcı — "Tüm düzenlemeleri tüm oyun tahtalarına göre düzenle, kural olarak ekle"; 10 Aralık "bir oyundaki düzeltme bütün alanları kapsar" kuralının sayı / düzey karşılığı): bir oyunun deneme, öğe, blok, seçenek sayısı ve düzey tablosu tek yerde tutulur (dönem ve düzeyden hesaplanır); Bilişsel Etkinlik, Zihin Adaları, Tüm Oyunlar ve Testler aynı tabloyu kullanır — bir alanda yapılan sayı değişikliği öteki alanlarda da aynen görünür. Alana özel ayrı sayı tablosu açılmaz; test: aynı oyun, dönem ve düzey dört alanda açılıp sayıları karşılaştırılır */
/* KURAL (Corsi Blokları (uzmanla) okul öncesi 3 – 4 – 4 blok · 2 – 2 – 3 seçim · 3 – 4 – 5 deneme, 2026-12-23 z; kullanıcı isteği): uzmanla oynanan Corsi'de okul öncesinde blok sayısı 3 – 4 – 4, bir dizide seçilen blok sayısı Başlangıç ve Orta'da 2, Zor'da 3, deneme (dizi) sayısı 3 – 4 – 5'tir (tersten dizi her düzeyde 2). Okul sonrası ve dokunmalı Corsi Blokları CORSI_LVL sayılarını kullanır */
const CORSI_UZ_PRE = { N:[3, 4, 4], fwd:[2, 2, 3], back:[2, 2, 2], trials:[3, 4, 5] };
function corsiLevel(pre, t, back, id){ if(pre && id === "corsi-verbal"){ const len = (back ? CORSI_UZ_PRE.back : CORSI_UZ_PRE.fwd)[t]; return { N: Math.max(len, CORSI_UZ_PRE.N[t]), len, trials: CORSI_UZ_PRE.trials[t] }; }
  const k = pre ? "pre" : "post", len = (back ? CORSI_LVL.back : CORSI_LVL.fwd)[k][t]; return { N: Math.max(len, CORSI_LVL.N[k][t]), len, trials: CORSI_LVL.trials[k][t] }; }   /* blok sayısı dizi uzunluğundan az olamaz */
/* KURAL (Corsi blok boyu, 2026-11-17): blok az olunca bloklar büyür (blok alanının 2–3 blokta %26'sı, 4 blokta %22'si, 5–6 blokta %18'i, daha çoğunda %15'i) ve alana yayılır; yatayda da parmakla rahat dokunulur (en az 44 px). Bloklar birbirine değmez */
function corsiFrac(N){ return N <= 3 ? 0.26 : N <= 4 ? 0.22 : N <= 6 ? 0.18 : 0.15; }
function corsiBs(area, N){ return Math.round(Math.max(area * corsiFrac(N), Math.min(44, area * 0.3))); }   /* en az 44 px (dar yatay alanda) */
function corsiPos(v, area, bs, N){ const f = corsiFrac(N), span = 0.92 - f; return Math.round(0.04 * area + (v - 0.04) / span * (0.92 * area - bs)); }   /* blok büyüdüğünde de alanın içinde kalır, birbirine değmez */
/* KURAL (Işıklı Pencereler ve Corsi: her dizi yeni, 2026-12-28 b; kullanıcı — "Işıklı Pencereler oyununda varyasyonlar değişken değil; bu ve benzeri oyunlar için önce tarama, sonra ekleme yap"): taramada okul öncesi Başlangıç'ta 20 oyunun 18'inde aynı dizi oyun içinde yinelendi; pencereler oyun boyunca aynı yerde duruyordu (3 – 4 pencere 2 × 2'lik cephede: en çok 4 ayrı düzen, 3 pencere + 2 yanışta yalnız 6 ayrı dizi). Artık: (1) Işıklı Pencereler'de pencereler 3 × 3'lük cephenin karelerine dizilir (düzgün sıra ve sütun korunur; 3 pencere için 84, 4 – 5 pencere için 126 ayrı düzen) ve HER dizide yeni bir düzen gelir — aynı düzen bir oyunda iki kez, bir önceki oyunun düzeni de hemen ardından gelmez; (2) Işıklı Pencereler, Corsi Blokları ve Corsi (uzmanla) oyunlarında aynı dizi bir oyunda iki kez gelmez (olası dizi sayısı yettikçe) ve art arda iki dizi aynı kareden başlamaz. Pencere / blok sayısı, yanış sayısı ve deneme sayısı değişmez (CORSI_LVL) */
function corsiLayout(){
const st = mtState; if(st.blocks && !st._yeniDuzen) return; st._yeniDuzen = false;
if(st.win){ const f0 = corsiFrac(st.N), sp0 = 0.92 - f0, c0 = st.N <= 9 ? 3 : 4, G = c0 * c0, son = window.__zaCorsiSon = window.__zaCorsiSon || []; st._duz = st._duz || []; let hc = [], key = "";
for(let g = 0; g < 80; g++){ hc = shuffleArray(Array.from({length: G}, (_, i) => i)).slice(0, st.N).sort((a, b) => a - b); key = hc.join(","); if(st._duz.indexOf(key) < 0 && (g >= 40 || son.indexOf(key) < 0)) break; }
st._duz.push(key); son.push(key); if(son.length > 8) son.shift(); st.cells = hc;
st.blocks = hc.map(i => ({ x: 0.04 + sp0 * ((i % c0) / (c0 - 1)), y: 0.04 + sp0 * (Math.floor(i / c0) / (c0 - 1)) })); return; }   /* Işıklı Pencereler: pencereler düzgün sıra ve sütunda (bina cephesi) */
const f = corsiFrac(st.N), span = 0.92 - f, gap = st.N <= 4 ? 0.34 : f + 0.06; let pts = [], g = 0;   /* 4 bloğa kadar geniş aralık: blok 44 px'e büyüse de birbirine değmez */
while(pts.length < st.N && g < 6000){ g++; if(g % 600 === 0) pts = []; const x = 0.04 + Math.random() * span, y = 0.04 + Math.random() * span;
if(pts.every(p => Math.abs(p.x - x) > gap || Math.abs(p.y - y) > gap)) pts.push({ x, y }); }
st.blocks = pts;
}
function corsiTrial(){
const st = mtState; if(st.win && st.blocks && (st._diz || []).length) st._yeniDuzen = true;   /* her dizi yeni kuralı: Işıklı Pencereler'de her dizide yeni düzen */ corsiLayout();
{ const yer = (i) => st.cells ? st.cells[i] : i; st._diz = st._diz || []; let seq = [], key = "";
for(let g = 0; g < 120; g++){ seq = []; while(seq.length < st.len){ const i = Math.floor(Math.random() * st.N); if(!seq.includes(i)) seq.push(i); } key = seq.map(yer).join(">"); if((g >= 80 || st._diz.indexOf(key) < 0) && (g >= 40 || st.N < 3 || st._ilk == null || yer(seq[0]) !== st._ilk)) break; }
st._diz.push(key); st._ilk = yer(seq[0]); st.seq = seq; }
st.pos = 0; st.marks = {}; st.phase = "show"; st.lit = null; renderMtBoard();
const on = CORSI_LVL.on[isPre() ? "pre" : "post"], off = CORSI_LVL.off;
st.seq.forEach((bi, k) => {
mtLater(() => { st.lit = bi; renderMtBoard(); gameSfx("pop"); }, 600 + k * (on + off));
mtLater(() => { st.lit = null; renderMtBoard(); }, 600 + k * (on + off) + on);
});
mtLater(() => { st.phase = st.kind === "corsi" ? "input" : "judge"; renderMtBoard(); }, 600 + st.seq.length * (on + off) + 100);
}
function corsiResult(ok){
const st = mtState; st.trials++; st.tries++;
if(ok){ st.okAtLen++; st.okN++; st.best = Math.max(st.best, st.len); gameSfx("correct"); } else mtErr();   /* Corsi her yanlış sayılır kuralı */
st.phase = "between"; renderMtBoard();
mtLater(() => {
if(st.trials >= st.maxTrials){ mtFinish(` ${st.okN} / ${st.trials} dizi doğru`); return; }
corsiTrial();
}, 700);
}
function corsiVerbalNext(){ const st = mtState; st.trials++; st.phase = "between"; renderMtBoard(); mtLater(() => { if(st.trials >= st.maxTrials){ mtFinish(); return; } corsiTrial(); }, 500); }
function corsiTap(i){
const st = mtState; if(st.phase !== "input") return;
const order = st.back ? st.seq.slice().reverse() : st.seq;
if(order[st.pos] === i){ st.marks = {}; st.marks[i] = "ok"; st.pos++; renderMtBoard(); if(st.pos >= order.length) corsiResult(true); }
else { st.marks = {}; st.marks[i] = "bad"; renderMtBoard(); corsiResult(false); }
}
function spanShow(){
const st = mtState, set = st.sets[st.si], it = set.items[st.ii];
st.phase = "judge"; st.flash = ""; renderMtBoard();
speakText(it.truth ? it.b.bt : it.b.bf);
}
function spanJudge(yes){
const st = mtState; if(st.phase !== "judge") return;
const it = st.sets[st.si].items[st.ii], ok = (yes === 1) === it.truth;
st.flash = ok ? "ok" : "bad"; if(ok) gameSfx("correct"); else mtErr();
st.phase = "fb"; renderMtBoard();
mtLater(() => {
st.ii++;
if(st.ii < st.sets[st.si].items.length){ spanShow(); return; }
const set = st.sets[st.si], tg = set.items.map(x => x.b);
const dis = shuffleArray(SPAN_BANK.filter(b => !tg.includes(b))).slice(0, isPre() ? 2 : 3);
st.options = shuffleArray(tg.concat(dis)); st.pos = 0; st.marks = {}; st.phase = "recall"; renderMtBoard();
if(zaSayOnce("Şimdi gördüğün resimlere sırayla dokun.")) speakText("Şimdi gördüğün resimlere sırayla dokun.");
}, ok ? 450 : 750);
}
function spanTap(i){
const st = mtState; if(st.phase !== "recall") return;
const order = st.sets[st.si].items.map(x => x.b);
if(st.options[i] === order[st.pos]){ st.marks[i] = "ok"; st.pos++; gameSfx("correct"); renderMtBoard(); if(st.pos >= order.length) spanNextSet(); }
else { st.marks[i] = "bad"; mtErr(); st.reveal = true; renderMtBoard(); st.phase = "fb"; mtLater(() => { st.reveal = false; spanNextSet(); }, 1100); }
}
function spanNextSet(){ const st = mtState; st.phase = "fb"; mtLater(() => { st.si++; st.ii = 0; if(st.si >= st.sets.length){ mtFinish(); return; } spanShow(); }, 600); }
function seqShow(){
const st = mtState, items = st.trials[st.ti];
st.phase = "show"; st.showIdx = -1; st.pos = 0; st.marks = {}; renderMtBoard();
const step = isPre() ? 1300 : 1100;
if(st.kind === "lns-touch"){ lnsPlay(st, items, step); return; }   /* KURAL (Harf-Sayı ses uyumu) */
items.forEach((x, k) => { mtLater(() => { st.showIdx = k; renderMtBoard(); if(st.audio) sayTask(x.n); }, 400 + k * (st.audio ? step + 300 : step)); });
mtLater(() => { st.showIdx = -1; st.phase = st.kind === "picsay" ? "judge" : "input"; st.keys = shuffleArray(items.map((x, i) => i)); renderMtBoard(); }, 400 + items.length * (st.audio ? step + 300 : step) + 300);
}
/* KURAL (Harf-Sayı ses uyumu, 2026-11-17): Harf-Sayı Sıralama (dokunmalı)'da her kart ekrana geldiği anda yalnız kendi harfi/sayısı okunur; sıradaki kart, okuma bitince (en az okul öncesi 1,3 sn, okul sonrası 1,1 sn sonra; ses gelmezse en geç 2,6 sn içinde) gelir. Önceden bütün dizi tek seferde okunuyor, kartlar sesten bağımsız akıyordu — ses ile kart birbirini tutmuyordu */
function lnsSayEnd(t, done){ let bitti = false; const son = () => { if(bitti) return; bitti = true; try{ done(); }catch(e){} };
try{ const ma = document.getElementById("mainApp"); if(!ma || getComputedStyle(ma).display === "none" || !("speechSynthesis" in window) || !ttsUsable()){ if(captionOn() || !ttsUsable()) showCaption(t); son(); return; }
if(captionOn()) showCaption(t); try{ zaSpeakMark(); }catch(e){} const u = new SpeechSynthesisUtterance(ttsPrep(t).join(" ")); if(typeof zaSesIsaret === "function") zaSesIsaret(u, t); u.lang = "tr-TR"; u.rate = 0.85 * voiceRateMul(); u.pitch = voicePitch(1.0); _trVoice = _trVoice || pickTurkishVoice(); if(_trVoice) u.voice = _trVoice; u.onend = son; u.onerror = son; _ttsSpeak(u); }catch(e){ son(); } }
function lnsPlay(st, items, step){ let k = 0;
const adim = () => { if(mtState !== st || st.phase !== "show") return; if(k >= items.length){ mtLater(() => { if(st.phase !== "show") return; st.showIdx = -1; st.phase = "input"; st.keys = shuffleArray(items.map((x, i) => i)); renderMtBoard(); }, 450); return; }
  const my = k; st.showIdx = my; renderMtBoard(); let ses = false, sure = false, gecti = false; const ilerle = () => { if(gecti || !ses || !sure || st.showIdx !== my) return; gecti = true; k++; adim(); };
  lnsSayEnd(items[my], () => { ses = true; mtLater(ilerle, 200); }); mtLater(() => { sure = true; ilerle(); }, step); mtLater(() => { ses = true; ilerle(); }, step + 1500); };
mtLater(adim, 400); }
function seqTarget(){
const st = mtState, items = st.trials[st.ti];
if(st.kind === "lns-touch") return lnsAnswer(items, st.sorted);
if(st.kind === "picseq" || st.kind === "picsay") return items.slice();
return items.filter(x => x.g === "a").concat(items.filter(x => x.g === "f"));
}
/* KURAL (yanlıştan sonra doğrular yanmaz, 2026-11-28; kullanıcı isteği — Hayvanları Sırayla Bul): sırayla dokunulan oyunlarda yanlışa basılınca yalnız o ana kadar doğru basılanlar (yeşil) ve yanlış olan (kırmızı) görünür; sıranın kalan resimleri doğru gibi yeşil yanmaz, sıra numarası da gösterilmez */ function seqTap(i){
const st = mtState; if(st.phase !== "input") return;
const items = st.trials[st.ti], want = seqTarget()[st.pos], got = items[i];
const same = st.kind === "lns-touch" ? got === want : got === want;
if(same && !st.marks[i]){ st.marks[i] = "ok"; st.pos++; gameSfx("correct"); renderMtBoard(); if(st.pos >= items.length){ st.phase = "fb"; mtLater(seqNext, 600); } }
else { st.marks[i] = "bad"; mtErr(); st.reveal = true; st.phase = "fb"; renderMtBoard(); mtLater(() => { st.reveal = false; seqNext(); }, 1300); }
}
function seqNext(){ const st = mtState; st.ti++; if(st.ti >= st.trials.length){ mtFinish(); return; } seqShow(); }

/* KURAL (Corsi Blokları (uzmanla) puanlama ekranı, 2026-11-17): çocuğun sırayı söylediği/gösterdiği ekranda bloklar, doğru cevap, "Hata sayısı +" notu ve Sonraki düğmesi Hata sayısı satırıyla birlikte tek ekrana sığar. Dikeyde blok alanı kalan yere göre boyutlanır, not ve düğme altta yan yanadır; yatayda blok alanı solda (izleme evresindeki boyda), not ve düğme sağdadır. Düğme yazının üstüne binmez */
function corsiJudgeArea(area, W, isLs, board){ try{ if(isLs) return Math.max(110, Math.min(area, W * 0.42)); const h = document.documentElement, rf = h.classList.contains("run-focus") && window._rfMax, room = (rf ? window._rfMax : window.innerHeight - board.getBoundingClientRect().top - 10) - (W < 330 ? 172 : 152); return Math.max(120, Math.min(area, room)); }catch(e){ return area; } }
function corsiJudgeBody(areaHtml, answer, count, isLs){ const txt = `<div class="aud-key" style="text-align:${isLs ? "center" : "left"}">Doğru cevap: <b>${answer}</b> · dizi <b>${count}</b></div><div class="aud-key" style="text-align:${isLs ? "center" : "left"};margin-top:3px">Yetişkin: dizi yanlışsa <b>Hata sayısı +</b></div>`, btn = `<div class="wm-btns" style="position:static;display:block;width:auto;max-width:none;padding:0;margin:0;background:none;flex:0 0 auto"><button type="button" class="wm-btn same" data-judge="9" style="height:52px;padding:0 16px;font-size:17px;white-space:nowrap">Sonraki ▶</button></div>`;
return isLs ? `<div style="display:flex;align-items:center;justify-content:center;gap:22px;width:100%">${areaHtml.replace("margin:0 auto;", "margin:0;")}<div style="display:flex;flex-direction:column;align-items:center;gap:10px;max-width:300px">${txt}${btn}</div></div>` : areaHtml + `<div style="display:flex;align-items:center;gap:10px;width:100%;max-width:420px;margin:0 auto"><div style="flex:1 1 auto;min-width:0">${txt}</div>${btn}</div>`; }
const AR_ND_INFO = "Sayı kartlarına <b>duyduğun sırayla</b> dokun";   /* Duyduğun Rakamlar yönerge satırı (iki çizim yolu aynı metni kullanır) */
function renderMtBoard(){ try{ const st = mtState; if(st && (st.kind === "quiz" || st.kind === "wseen" || st.kind === "bag") && !st._balanced && Array.isArray(st.trials)){ const exId = (currentExercise() || {}).id; const __kendi = exId === "sem-decide";   /* KURAL (Anlam Kararı soru düzeni, 2026-12-02): Anlam Kararı sayfasını kendisi dengeli kurar; tekrar ayıklama ve dizi kırma başka sorulardan öğe getirdiği için uygulanmaz */ if(st.kind === "quiz" && !__kendi) qzDedupe(st, exId); qzBalancePos(st.trials, exId); if(st.kind === "quiz" && !["syl-touch","sem-decide","absurd-touch","rhyme-touch","sent-verify","arrow-touch","balance","nm-big"].includes(exId)) qzBalanceNum(st.trials);   /* Hangisi Büyük?: cevap en büyük sayıdır, ardışık pencereye çevrilmez (Sayı cevap yeri torbası kuralı) */ if(st.kind === "quiz" && !__kendi){ qzBreakRuns(st.trials, 0); qzFixRuns(st, exId); } try{ if(st.kind === "quiz" && typeof nmRunFix === "function" && /^nm-/.test(exId || "")) nmRunFix(st.trials, exId); }catch(e){} try{ if(st.kind === "quiz" && !__kendi) qzUcluKir(st.trials); }catch(e){}   /* 2026-12-26 c: son geçiş — üçlü kalmaz */ try{ if(st.kind === "quiz") qzKomsuAyir(st.trials); }catch(e){}   /* art arda iki soruda aynı resim olmaz kuralı (2026-12-31 a) */ try{ if(exId === "balance" && typeof balBlokla === "function") balBlokla(st.trials); }catch(e){}   /* Terazi'de soru her soruda değişmez kuralı */ try{ st.trials.forEach(q => { if(q && typeof q.numOpt === "function" && Array.isArray(q.opts)){ const v = q.opts.map(o => +String(o).replace(/<[^>]+>/g, "").trim()); if(v.every(x => x === x) && v.some((x, i) => i && x <= v[i - 1])){ const ord = v.map((x, i) => i).sort((i, j) => v[i] - v[j]), eski = q.opts.slice(); q.opts = ord.map(i => eski[i]); q.ans = ord.indexOf(q.ans); } } }); }catch(e){}   /* çizimli sayı seçeneği kendi çizimiyle gelir kuralı: son geçiş — çizimli sayı kartları her durumda küçükten büyüğe durur (sonradan yerine konan sorularda da) */ st._balanced = true; } }catch(e){} /* soru düzeni dengeleme (eski sarmalayıcı, 7. adımda içeri alındı) */  zaFitReset(); try{
const board = document.getElementById("board");
board.style.display = "block"; board.style.minHeight = ""; board.style.padding = landscapeMQ.matches ? "6px 8px" : "12px";
board.style.gridTemplateColumns = ""; board.style.gridTemplateRows = ""; board.classList.remove("wide-grid");
if(!mtState) return;
const st = mtState, isLs = landscapeMQ.matches;
zaInsOne();   /* yatayda yönerge tek satır (Simetri) — açıklaması zaInsOne işlevinde */
const W = (board.clientWidth || 360) - 24, H = isLs ? Math.max(160, (document.documentElement.classList.contains("run-focus") && window._rfMax) ? window._rfMax : Math.floor(window.innerHeight - board.getBoundingClientRect().top - 8)) - 60 : Math.min(460 * tabletScale(), window.innerHeight - 330); /* KURAL (yatay ekran, 2026-11-07): yatay ekranda tahta yüksekliği, tahtanın o anki içeriğine göre değil ekranda kalan yere göre hesaplanır — önceden küçük içerik küçük tahta, küçük tahta küçük içerik doğuruyordu (resimler 12–40 px kalıyordu) */
let info = "", body = "", ydCls = "";   /* yatay tahta düzeni (2026-12-31 a) */
if(st.kind === "corsi" || st.kind === "corsi-verbal"){
corsiLayout();
const cvJ = st.kind === "corsi-verbal" && st.phase === "judge"; let area = Math.min(W, isLs ? H : 420 * tabletScale()) * (window._fitK || 1);
if(cvJ) area = corsiJudgeArea(area, W, isLs, board);   /* KURAL (Corsi Blokları (uzmanla) puanlama ekranı, 2026-11-17) */
const bs = corsiBs(area, st.N);
const cAw = (isLs && st.kind === "corsi" && !st.win) ? Math.round(Math.min(W - 260, area * 1.6)) : area;   /* KURAL (Corsi yatayda geniş alanda, 2026-11-28; kullanıcı isteği — yatayda kare tahtalar): yatay telefonda Corsi Blokları'nın alanı kare değil, eni boyunun 1,6 katı olan dikdörtgendir; bloklar aynı düzende ama yatayda birbirinden daha uzak durur (boyları değişmez, üst üste gelmez). Işıklı Pencereler (bina cephesi) ve uzmanla sürüm kare kalır */
info = st.phase === "idle" ? "▶ Başlat'a bas" : st.phase === "show" ? "<b>İzle…</b>" : st.phase === "input" ? `<b>${st.back ? "Tersten" : "Aynı sırayla"}</b> dokun · ${st.pos}/${st.seq.length}` : st.phase === "judge" ? `Çocuk sırayı ${st.back ? "<b>tersten</b>" : ""} söylesin / göstersin:` : st.phase === "done" ? (st.manual ? `Bitti · ${st.len}'lü diziler · yanlışları Hata sayısına ekleyin` : `Bitti · <b>${st.okN || 0} / ${st.trials}</b> dizi doğru`) : `Dizi uzunluğu: <b>${st.len}</b> · dizi ${Math.min(st.trials + 1, st.maxTrials)} / ${st.maxTrials}`;
body = `<div style="position:relative;flex:0 0 auto;width:${cAw}px;height:${area}px;margin:0 auto;background:${st.win ? "#D9C7B0" : "#EEF2F6"};border-radius:18px;">` + st.blocks.map((p, i) => {
const lit = st.lit === i, mk = st.marks && st.marks[i];
const bg = lit ? "#FFC21A" : mk === "ok" ? "#1FA463" : mk === "bad" ? "#E5484D" : st.win ? "#34495E" : "#2E6FD8";
const num = st.kind === "corsi-verbal" ? `<span style="color:#fff;font-weight:900;font-size:${Math.round(bs * 0.42)}px">${i + 1}</span>` : "";
return `<div data-mt="${i}" style="position:absolute;left:${corsiPos(p.x, cAw, bs, st.N)}px;top:${corsiPos(p.y, area, bs, st.N)}px;width:${bs}px;height:${bs}px;${st.win ? "border-radius:4px;border:3px solid #F7F1E5;box-sizing:border-box;" : "border-radius:10px;"}background:${bg};box-shadow:0 4px 0 rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background .1s">${num}</div>`; }).join("") + `</div>`;
if(cvJ){
const order = st.back ? st.seq.slice().reverse() : st.seq;
body = corsiJudgeBody(body, order.map(i => i + 1).join(" – "), `${st.trials + 1}/${st.maxTrials}`, isLs);
}
} else if(st.kind === "span-touch"){
const set = st.sets[st.si] || st.sets[0], it = set.items[Math.min(st.ii, set.items.length - 1)];
const dots = `<div class="wm-dots">${st.sets.map((x, i) => `<i class="${i < st.si ? "on" : ""}"></i>`).join("")}</div>`;
if(st.phase === "idle"){ info = "▶ Başlat'a bas"; body = dots; }
else if(st.phase === "done"){ info = "Bitti!"; body = dots; }
else if(st.phase === "recall" || (st.phase === "fb" && st.options && st.ii >= set.items.length)){
info = `<b>Gördüğün resimlere sırayla dokun</b> · ${st.pos}/${set.items.length}`;
const d = wmGridDims(st.options.length, W, H, 96);
body = dots + `<div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + st.options.map((b, i) => {
const mk = st.marks[i] || "";
const num = "";
return `<div class="wm-pic${mk ? " " + mk : ""}" data-mt="${i}" style="width:${d.cell}px;height:${d.cell}px;">${imgTag(b.img())}${num}</div>`; }).join("") + `</div>`;
} else {
info = `Cümle ${st.ii + 1} / ${set.items.length} · <b>doğru mu?</b>`;
const sz = Math.min(isLs ? H - 10 : 200, W * (isLs ? 0.4 : 0.6));
const cardHtml = `<div class="wm-card ${st.flash || ""}" style="width:${sz}px;height:${sz}px;flex:none">${imgTag(it.b.img())}</div>`;
const ctrl = `<div style="font-size:13px;color:var(--ink-soft);text-align:center;min-height:18px">${document.documentElement.classList.contains("show-span-text") ? (it.truth ? it.b.bt : it.b.bf) : ""}</div>` +
`<div class="wm-btns"><button type="button" class="wm-btn same" data-judge="1" ${st.phase === "judge" ? "" : "disabled"}>✓ Doğru</button><button type="button" class="wm-btn diff" style="background:#E5484D;box-shadow:0 5px 0 #A9262B" data-judge="0" ${st.phase === "judge" ? "" : "disabled"}>✗ Yanlış</button></div>` +
`<div style="display:flex;gap:8px;justify-content:center"><button type="button" class="gb-btn" data-speak="1">🔊 Tekrar dinle</button><button type="button" class="gb-btn" data-showtext="1">Aa Metni göster</button></div>`;
if(isLs){ body = dots + `<div style="display:flex;gap:18px;align-items:center;justify-content:center;width:100%">${cardHtml}<div style="display:flex;flex-direction:column;gap:10px;flex:1;max-width:420px">${ctrl}</div></div>`; }
else body = dots + cardHtml +
`<div style="font-size:13px;color:var(--ink-soft);text-align:center;min-height:18px">${document.documentElement.classList.contains("show-span-text") ? (it.truth ? it.b.bt : it.b.bf) : ""}</div>` +
`<div class="wm-btns"><button type="button" class="wm-btn same" data-judge="1" ${st.phase === "judge" ? "" : "disabled"}>✓ Doğru</button><button type="button" class="wm-btn diff" style="background:#E5484D;box-shadow:0 5px 0 #A9262B" data-judge="0" ${st.phase === "judge" ? "" : "disabled"}>✗ Yanlış</button></div>` +
`<div style="display:flex;gap:8px;justify-content:center"><button type="button" class="gb-btn" data-speak="1">🔊 Tekrar dinle</button><button type="button" class="gb-btn" data-showtext="1">Aa Metni göster</button></div>`;
}
} else if(st.kind === "pal-touch"){
const dots = `<div class="wm-dots">${Array.from({length:st.cycles}, (_, i) => `<i class="${i < st.scores.length ? (st.scores[i] === st.pairs.length ? "on" : "off") : ""}"></i>`).join("")}</div>`;
if(st.phase === "idle"){ info = "▶ Başlat'a bas"; body = dots; }
else if(st.phase === "done"){ info = `Bitti · ${st.scores.map((x, k) => `${k + 1}. tur ${x}/${st.pairs.length}`).join(" → ")}`; body = dots; }
else if(st.phase === "study"){
const p = st.pairs[st.si];
info = `<b>${st.cycle + 1}. tur</b> · çiftleri aklında tut`;
const sz = Math.min(isLs ? H - 75 : 150, (W - 60) / 2);
body = dots + (p ? `<div style="display:flex;align-items:center;gap:10px;justify-content:center"><div class="wm-card" style="width:${sz}px;height:${sz}px">${imgTag(p.a.src)}</div><span style="font-size:30px;font-weight:900;color:var(--teal-dark)">＋</span><div class="wm-card" style="width:${sz}px;height:${sz}px">${imgTag(p.b.src)}</div></div><div style="font-weight:900;font-size:18px">${p.a.n} – ${p.b.n}</div>${currentStageIndex === 1 ? `<div style="font-weight:800;color:#B07D00;margin-top:2px">💡 İkisini birlikte hayal et</div>` : ""}` : "");
} else {
const p = st.pairs[st.order[st.qi]];
info = `<b>Eşi hangisiydi?</b> · ${st.qi + 1}/${st.order.length}`;
const cue = Math.min(isLs ? H * 0.45 : 130, W * 0.4);
const d = wmGridDims(4, isLs ? W * 0.55 : W, isLs ? H - 20 : H - cue - 40, 100);
const grid = `<div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + st.opts.map((o, i) => {
const mk = st.phase === "fb" ? (o === st.ans ? "ok" : (i === st.pick ? "bad" : "")) : "";
return `<div class="wm-pic${mk ? " " + mk : ""}" data-mt="${i}" style="width:${d.cell}px;height:${d.cell}px;">${imgTag(o.src)}</div>`; }).join("") + `</div>`;
const cueHtml = `<div class="wm-card" style="width:${cue}px;height:${cue}px;border-color:var(--teal)">${imgTag(p.a.src)}</div>`;
body = dots + (isLs ? `<div style="display:flex;gap:16px;align-items:center;justify-content:center">${cueHtml}${grid}</div>` : cueHtml + grid);
}
} else if(st.kind === "quiz"){
const r = qzRender(st, W, H, isLs); info = r.info; body = r.body; ydCls = r.yd ? " za-yd" : "";
} else if(NEW_MT_KINDS.includes(st.kind)){
const r = NEW_MT.render(st, W, H, isLs); info = r.info; body = r.body;
} else if(st.kind === "picsay" && st.phase === "judge"){
const items = st.trials[st.ti];
info = "Çocuk resimlerin adlarını <b>sırayla</b> söylesin:";
body = `<div class="wm-dots">${st.trials.map((x, i) => `<i class="${i < st.ti ? "on" : ""}"></i>`).join("")}</div><div class="aud-key" style="text-align:center;font-size:17px">Doğru cevap: <b>${items.map(x => x.n).join(" – ")}</b></div><div class="aud-key" style="text-align:center;margin-top:6px">Yetişkin: sıra yanlışsa <b>Hata sayısı +</b></div><div class="wm-btns" style="margin:6px auto 0"><button type="button" class="wm-btn same" data-judge="9">Sonraki ▶</button></div>`;
} else if(st.kind === "running"){
const items = st.trials[Math.min(st.ti, st.trials.length - 1)];
const dots = `<div class="wm-dots">${st.trials.map((x, i) => `<i class="${i < st.ti ? "on" : ""}"></i>`).join("")}</div>`;
if(st.phase === "idle"){ info = "▶ Başlat'a bas"; body = dots; }
else if(st.phase === "done"){ info = "Bitti!"; body = dots; }
else if(st.phase === "show"){ info = "<b>İzle…</b> (ne zaman biteceği belli değil)"; const sz = Math.min(isLs ? H - 30 : 180, W * 0.55); body = dots + `<div class="wm-card" style="width:${sz}px;height:${sz}px;">${st.showIdx >= 0 ? imgTag(items[st.showIdx].src) : ""}</div>`; }
else {
info = st.L === 1 ? `<b>Son</b> resme dokun · ${st.pos}/1` : `<b>Son ${st.L}</b> resme sırayla dokun · ${st.pos}/${st.L}`;
const d = wmGridDims(st.options.length, W, isLs ? H - 30 : H, 96);
body = dots + `<div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + st.options.map((o, i) => {
const mk = st.marks[i] || "";
return `<div class="wm-pic${mk ? " " + mk : ""}" data-mt="${i}" style="width:${d.cell}px;height:${d.cell}px;">${imgTag(o.src)}</div>`; }).join("") + `</div>`;
}
} else if(st.kind === "wp-touch"){
({ info, body } = wpRender(st, W, H, isLs));   /* Kelime Çiftleri dokunmalı kuralı */
} else if(st.kind === "zihni-verbal"){
({ info, body } = zvRender(st, W, H, isLs));   /* Zihni Nerede? sözlü dokunmalı kuralı (iki çizim kopyası da aynı yardımcıyı kullanır) */
} else if(st.kind === "zihni"){
const r = st.rounds[Math.min(st.ri, st.rounds.length - 1)], n = r.n;
const dots = `<div class="wm-dots">${st.rounds.map((x, i) => `<i class="${st.res[i] === true ? "on" : st.res[i] === false ? "off" : ""}"></i>`).join("")}</div>`;
const sideW = isLs ? Math.min(230, Math.max(150, Math.floor(W * 0.3))) : 0;   /* KURAL (Zihni yatay düzen, 2026-11-17): yatayda bilgi satırı, turlar ve ok/komut sağ sütunda — ızgara tahtanın bütün yüksekliğini kullanır (iPhone 13 yatay 4×4'te kutu 32 px yerine 45 px) */
const area = (isLs ? Math.min(W - sideW - 18, H + 60 - 30) : Math.min(W, 320 * tabletScale())) * (window._fitK || 1), cell = Math.floor((area - (n - 1) * 6) / n);
const showZ = st.phase === "start" ? r.sy * n + r.sx : st.phase === "reveal" ? r.ey * n + r.ex : -1;
const cmd = st.phase === "cmds" && st.cmdIdx >= 0 ? r.cmds[st.cmdIdx] : null;
info = st.phase === "idle" ? "▶ Başlat'a bas" : st.phase === "start" ? "<b>Zihni burada.</b> Aklında tut…" : st.phase === "cmds" ? `Komut ${Math.max(1, st.cmdIdx + 1)} / ${r.cmds.length}` : st.phase === "input" ? "<b>Zihni şimdi nerede?</b> Dokun." : st.phase === "done" ? "Bitti!" : "";
const grid = `<div class="wm-grid" style="grid-template-columns:repeat(${n}, ${cell}px);gap:6px;">` + Array.from({length:n * n}, (_, i) => {
const mk = st.phase === "reveal" && st.pick === i ? (i === r.ey * n + r.ex ? "ok" : "bad") : "";
return `<div class="wm-pic${mk ? " " + mk : ""}" data-mt="${i}" style="width:${cell}px;height:${cell}px;border-radius:14px;">${showZ === i ? `<div style="width:80%;height:80%">${mascotSVG(st.phase === "reveal" ? "cheer" : "happy")}</div>` : ""}</div>`; }).join("") + `</div>`;
const zTight = !isLs && (window._rfMax || 999) < 360;   /* Zihni kısa dikey ekranda kutu büyük kuralı (açıklaması zvRender'da) */
const cmdBox = `<div style="min-height:${zTight ? 46 : 64}px;display:flex;align-items:center;justify-content:center;gap:12px">${cmd ? `<span style="font-size:${zTight ? 40 : 52}px;font-weight:900;color:var(--teal-dark);line-height:1">${ZH_DIRS[cmd].a}</span>${isPre() ? "" : `<span style="font-size:${zTight ? 22 : 26}px;font-weight:900;color:var(--ink);white-space:nowrap">${ZH_DIRS[cmd].w} 1</span>`}` : ""}</div>`;
if(isLs){ body = `<div class="zv-ls" style="display:flex;gap:18px;align-items:center;justify-content:center;width:100%">${grid}<div class="zv-side" style="width:${sideW}px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center"><div class="wm-info" style="min-height:0">${info}</div>${dots}${cmdBox.replace("gap:12px\"", "gap:8px;flex-wrap:wrap\"")}</div></div>`; info = ""; } else body = zTight ? `<div style="display:flex;align-items:center;justify-content:center;gap:14px"><div style="flex:none;width:${st.rounds.length * 16}px">${dots}</div>${cmdBox}</div>` + grid : dots + cmdBox + grid;   /* Zihni yatay düzen kuralı */
} else if(st.kind === "market"){
const r = st.rounds[Math.min(st.ri, st.rounds.length - 1)];
const dots = `<div class="wm-dots">${st.rounds.map((x, i) => `<i class="${st.res[i] === true ? "on" : st.res[i] === false ? "off" : ""}"></i>`).join("")}</div>`;
if(st.phase === "idle"){ info = "▶ Başlat'a bas"; body = dots; }
else if(st.phase === "done"){ info = "Bitti!"; body = dots; }
else if(st.phase === "list"){
info = "<b>Alışveriş listesi</b> · aklında tut";
const d = wmGridDims(r.list.length, W, isLs ? H - 75 : H * 0.7, isLs ? 80 : 96);
body = dots + `<div style="background:#FFFDF2;border:2px dashed #E0C97A;border-radius:18px;padding:10px"><div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + r.list.map(x => `<div style="display:flex;flex-direction:column;align-items:center;width:${d.cell}px"><div class="wm-pic" style="width:${d.cell}px;height:${d.cell}px;cursor:default">${imgTag(x.src)}</div><b style="font-size:14px;margin-top:2px">${x.n}</b></div>`).join("") + `</div></div>`;
} else if(st.phase === "distract"){
info = "<b>Balonların hepsini patlat!</b>";
const d = wmGridDims(6, W, isLs ? H - 20 : 260, 90);
body = dots + `<div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + st.balloons.map(bl => `<div data-mt="${bl.i}" style="width:${d.cell}px;height:${d.cell}px;display:flex;align-items:center;justify-content:center;cursor:pointer">${bl.popped ? `<span style="font-size:${Math.round(d.cell * 0.4)}px">💥</span>` : `<svg viewBox="0 0 60 80" style="width:70%;height:90%"><ellipse cx="30" cy="30" rx="24" ry="28" fill="${bl.c}"/><ellipse cx="22" cy="20" rx="6" ry="9" fill="#fff" opacity=".45"/><path d="M30 58 l-4 6 h8z" fill="${bl.c}"/><path d="M30 64 q-6 8 0 14" stroke="#888" fill="none" stroke-width="1.5"/></svg>`}</div>`).join("") + `</div>`;
} else {
const got = r.list.filter(x => st.marks[r.shelf.indexOf(x)] === "ok").length;
info = `<b>Listedekileri raftan seç</b> · ${got}/${r.list.length}`;
const d = wmGridDims(r.shelf.length, W, isLs ? H - 20 : H, 92);
body = dots + `<div style="background:linear-gradient(#F3E3C3 0 0) bottom/100% 6px no-repeat;padding-bottom:8px"><div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + r.shelf.map((x, i) => `<div class="wm-pic${st.marks[i] ? " " + st.marks[i] : ""}" data-mt="${i}" style="width:${d.cell}px;height:${d.cell}px;">${imgTag(x.src)}</div>`).join("") + `</div></div>`;
}
} else {
const items = st.trials[Math.min(st.ti, st.trials.length - 1)], isL = st.kind === "lns-touch";
const face = (x) => isL ? `<span style="font-size:34px;font-weight:900;color:var(--ink)">${x}</span>` : imgTag(x.src);
const dots = `<div class="wm-dots">${st.trials.map((x, i) => `<i class="${i < st.ti ? "on" : ""}"></i>`).join("")}</div>`;
if(st.phase === "idle"){ info = "▶ Başlat'a bas"; body = dots; }
else if(st.phase === "done"){ info = "Bitti!"; body = dots; }
else if(st.phase === "show" || (st.kind === "picsay" && st.phase !== "judge")){   /* KURAL (Resimleri Sırayla Söyle tur arası, 2026-12-23 za; kullanıcı bildirimi — “aklındakileri söylüyorsun, sonra yeni resimler gelmeden 1 saniye kadar eski resimler görünüyor ve kayboluyor; resimler görünmesin”): “Sonraki”ye basınca yeni tur başlayana dek tahta, dokunmalı oyunların cevap ızgarasını (bütün resimler + “Önce hayvanlara, sonra meyvelere dokun” başlığı) çiziyordu. Söylemeli oyunda cevap ızgarası yoktur; tur arasında boş kart ve “İyi bak…” görünür */
info = isL ? "<b>Dinle ve izle…</b>" : st.audio ? "<b>Dinle…</b>" : "<b>İyi bak…</b>";
const sz = Math.min(isLs ? H - 30 : 180, W * 0.55);
body = dots + (st.audio ? SPEAKER_HTML(true) : `<div class="wm-card" style="width:${sz}px;height:${sz}px;">${st.showIdx >= 0 ? face(items[st.showIdx]) : ""}</div>`);
} else {
info = isL ? (st.sorted ? "Önce sayılar <b>küçükten büyüğe</b>, sonra harfler <b>alfabe sırasıyla</b>" : "Önce <b>sayılara</b>, sonra <b>harflere</b> dokun (duyduğun sırayla)") : st.kind === "picseq" ? (st.nums ? AR_ND_INFO : "Resimlere <b>duyduğun sırayla</b> dokun") : "Önce <b>hayvanlara</b>, sonra <b>meyvelere</b> dokun (gördüğün sırayla)";
const d = wmGridDims(items.length, W, isLs ? H - 45 : H, isL ? 84 : 100);
body = dots + `<div class="wm-info">${st.pos}/${items.length}</div><div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + st.keys.map(i => {
const mk = st.marks[i] || "";
const num = "";
return `<div class="wm-pic${mk ? " " + mk : ""}" data-mt="${i}" style="width:${d.cell}px;height:${d.cell}px;">${face(items[i])}${num}</div>`; }).join("") + `</div>`;
}
}
board.innerHTML = `<div class="wm-wrap${ydCls}">${st.kind === "sym" && isLs && !info ? "" : `<div class="wm-info">${info}</div>`}${body}</div>`;   /* Simetri yatayda büyük kare kuralı: yönerge satırı ızgaranın yanında, üstte boş satır kalmaz */
}finally{ try{ zaYdOlc(renderMtBoardCore, this, arguments); }catch(e){}   /* yatay tahta düzeni: uyaran eni ve başlık boyu ölçülür, tahta bu ölçülerle yeniden çizilir */ try{ zaPicGrow(renderMtBoardCore, this, arguments); }catch(e){} try{ ssGrow(renderMtBoardCore, this, arguments); }catch(e){} try{ qzSceneFit(); }catch(e){}   /* Soruyu Anla tek ekran kuralı */ try{ zaTapRestore(); }catch(e){}  try{ const b = document.getElementById("board"); if(b){ emojiFix(b); emojiStrip(b); } }catch(e){} syncJudgePause(); try{ zaFitBoardContent(); requestAnimationFrame(zaFitBoardContent); }catch(e){} } }
/* zaPicGrow için kancasız yeniden çizim (sarmalayıcıların kaldırılması, 2026-11-09) */
function renderMtBoardCore(){
const board = document.getElementById("board");
board.style.display = "block"; board.style.minHeight = ""; board.style.padding = landscapeMQ.matches ? "6px 8px" : "12px";
board.style.gridTemplateColumns = ""; board.style.gridTemplateRows = ""; board.classList.remove("wide-grid");
if(!mtState) return;
const st = mtState, isLs = landscapeMQ.matches;
zaInsOne();   /* yatayda yönerge tek satır (Simetri) — kancasız çizimde de */
const W = (board.clientWidth || 360) - 24, H = isLs ? Math.max(160, (document.documentElement.classList.contains("run-focus") && window._rfMax) ? window._rfMax : Math.floor(window.innerHeight - board.getBoundingClientRect().top - 8)) - 60 : Math.min(460 * tabletScale(), window.innerHeight - 330); /* KURAL (yatay ekran, 2026-11-07): yatay ekranda tahta yüksekliği, tahtanın o anki içeriğine göre değil ekranda kalan yere göre hesaplanır — önceden küçük içerik küçük tahta, küçük tahta küçük içerik doğuruyordu (resimler 12–40 px kalıyordu) */
let info = "", body = "", ydCls = "";   /* yatay tahta düzeni (2026-12-31 a) */
if(st.kind === "corsi" || st.kind === "corsi-verbal"){
corsiLayout();
const cvJ = st.kind === "corsi-verbal" && st.phase === "judge"; let area = Math.min(W, isLs ? H : 420 * tabletScale()) * (window._fitK || 1);
if(cvJ) area = corsiJudgeArea(area, W, isLs, board);   /* KURAL (Corsi Blokları (uzmanla) puanlama ekranı, 2026-11-17) */
const bs = corsiBs(area, st.N);
const cAw = (isLs && st.kind === "corsi" && !st.win) ? Math.round(Math.min(W - 260, area * 1.6)) : area;   /* Corsi yatayda geniş alanda: kural yukarıdaki kopyada yazılı (iki çizici aynı kodu taşır) */
info = st.phase === "idle" ? "▶ Başlat'a bas" : st.phase === "show" ? "<b>İzle…</b>" : st.phase === "input" ? `<b>${st.back ? "Tersten" : "Aynı sırayla"}</b> dokun · ${st.pos}/${st.seq.length}` : st.phase === "judge" ? `Çocuk sırayı ${st.back ? "<b>tersten</b>" : ""} söylesin / göstersin:` : st.phase === "done" ? (st.manual ? `Bitti · ${st.len}'lü diziler · yanlışları Hata sayısına ekleyin` : `Bitti · <b>${st.okN || 0} / ${st.trials}</b> dizi doğru`) : `Dizi uzunluğu: <b>${st.len}</b> · dizi ${Math.min(st.trials + 1, st.maxTrials)} / ${st.maxTrials}`;
body = `<div style="position:relative;flex:0 0 auto;width:${cAw}px;height:${area}px;margin:0 auto;background:${st.win ? "#D9C7B0" : "#EEF2F6"};border-radius:18px;">` + st.blocks.map((p, i) => {
const lit = st.lit === i, mk = st.marks && st.marks[i];
const bg = lit ? "#FFC21A" : mk === "ok" ? "#1FA463" : mk === "bad" ? "#E5484D" : st.win ? "#34495E" : "#2E6FD8";
const num = st.kind === "corsi-verbal" ? `<span style="color:#fff;font-weight:900;font-size:${Math.round(bs * 0.42)}px">${i + 1}</span>` : "";
return `<div data-mt="${i}" style="position:absolute;left:${corsiPos(p.x, cAw, bs, st.N)}px;top:${corsiPos(p.y, area, bs, st.N)}px;width:${bs}px;height:${bs}px;${st.win ? "border-radius:4px;border:3px solid #F7F1E5;box-sizing:border-box;" : "border-radius:10px;"}background:${bg};box-shadow:0 4px 0 rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:background .1s">${num}</div>`; }).join("") + `</div>`;
if(cvJ){
const order = st.back ? st.seq.slice().reverse() : st.seq;
body = corsiJudgeBody(body, order.map(i => i + 1).join(" – "), `${st.trials + 1}/${st.maxTrials}`, isLs);
}
} else if(st.kind === "span-touch"){
const set = st.sets[st.si] || st.sets[0], it = set.items[Math.min(st.ii, set.items.length - 1)];
const dots = `<div class="wm-dots">${st.sets.map((x, i) => `<i class="${i < st.si ? "on" : ""}"></i>`).join("")}</div>`;
if(st.phase === "idle"){ info = "▶ Başlat'a bas"; body = dots; }
else if(st.phase === "done"){ info = "Bitti!"; body = dots; }
else if(st.phase === "recall" || (st.phase === "fb" && st.options && st.ii >= set.items.length)){
info = `<b>Gördüğün resimlere sırayla dokun</b> · ${st.pos}/${set.items.length}`;
const d = wmGridDims(st.options.length, W, H, 96);
body = dots + `<div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + st.options.map((b, i) => {
const mk = st.marks[i] || "";
const num = "";
return `<div class="wm-pic${mk ? " " + mk : ""}" data-mt="${i}" style="width:${d.cell}px;height:${d.cell}px;">${imgTag(b.img())}${num}</div>`; }).join("") + `</div>`;
} else {
info = `Cümle ${st.ii + 1} / ${set.items.length} · <b>doğru mu?</b>`;
const sz = Math.min(isLs ? H - 10 : 200, W * (isLs ? 0.4 : 0.6));
const cardHtml = `<div class="wm-card ${st.flash || ""}" style="width:${sz}px;height:${sz}px;flex:none">${imgTag(it.b.img())}</div>`;
const ctrl = `<div style="font-size:13px;color:var(--ink-soft);text-align:center;min-height:18px">${document.documentElement.classList.contains("show-span-text") ? (it.truth ? it.b.bt : it.b.bf) : ""}</div>` +
`<div class="wm-btns"><button type="button" class="wm-btn same" data-judge="1" ${st.phase === "judge" ? "" : "disabled"}>✓ Doğru</button><button type="button" class="wm-btn diff" style="background:#E5484D;box-shadow:0 5px 0 #A9262B" data-judge="0" ${st.phase === "judge" ? "" : "disabled"}>✗ Yanlış</button></div>` +
`<div style="display:flex;gap:8px;justify-content:center"><button type="button" class="gb-btn" data-speak="1">🔊 Tekrar dinle</button><button type="button" class="gb-btn" data-showtext="1">Aa Metni göster</button></div>`;
if(isLs){ body = dots + `<div style="display:flex;gap:18px;align-items:center;justify-content:center;width:100%">${cardHtml}<div style="display:flex;flex-direction:column;gap:10px;flex:1;max-width:420px">${ctrl}</div></div>`; }
else body = dots + cardHtml +
`<div style="font-size:13px;color:var(--ink-soft);text-align:center;min-height:18px">${document.documentElement.classList.contains("show-span-text") ? (it.truth ? it.b.bt : it.b.bf) : ""}</div>` +
`<div class="wm-btns"><button type="button" class="wm-btn same" data-judge="1" ${st.phase === "judge" ? "" : "disabled"}>✓ Doğru</button><button type="button" class="wm-btn diff" style="background:#E5484D;box-shadow:0 5px 0 #A9262B" data-judge="0" ${st.phase === "judge" ? "" : "disabled"}>✗ Yanlış</button></div>` +
`<div style="display:flex;gap:8px;justify-content:center"><button type="button" class="gb-btn" data-speak="1">🔊 Tekrar dinle</button><button type="button" class="gb-btn" data-showtext="1">Aa Metni göster</button></div>`;
}
} else if(st.kind === "pal-touch"){
const dots = `<div class="wm-dots">${Array.from({length:st.cycles}, (_, i) => `<i class="${i < st.scores.length ? (st.scores[i] === st.pairs.length ? "on" : "off") : ""}"></i>`).join("")}</div>`;
if(st.phase === "idle"){ info = "▶ Başlat'a bas"; body = dots; }
else if(st.phase === "done"){ info = `Bitti · ${st.scores.map((x, k) => `${k + 1}. tur ${x}/${st.pairs.length}`).join(" → ")}`; body = dots; }
else if(st.phase === "study"){
const p = st.pairs[st.si];
info = `<b>${st.cycle + 1}. tur</b> · çiftleri aklında tut`;
const sz = Math.min(isLs ? H - 75 : 150, (W - 60) / 2);
body = dots + (p ? `<div style="display:flex;align-items:center;gap:10px;justify-content:center"><div class="wm-card" style="width:${sz}px;height:${sz}px">${imgTag(p.a.src)}</div><span style="font-size:30px;font-weight:900;color:var(--teal-dark)">＋</span><div class="wm-card" style="width:${sz}px;height:${sz}px">${imgTag(p.b.src)}</div></div><div style="font-weight:900;font-size:18px">${p.a.n} – ${p.b.n}</div>${currentStageIndex === 1 ? `<div style="font-weight:800;color:#B07D00;margin-top:2px">💡 İkisini birlikte hayal et</div>` : ""}` : "");
} else {
const p = st.pairs[st.order[st.qi]];
info = `<b>Eşi hangisiydi?</b> · ${st.qi + 1}/${st.order.length}`;
const cue = Math.min(isLs ? H * 0.45 : 130, W * 0.4);
const d = wmGridDims(4, isLs ? W * 0.55 : W, isLs ? H - 20 : H - cue - 40, 100);
const grid = `<div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + st.opts.map((o, i) => {
const mk = st.phase === "fb" ? (o === st.ans ? "ok" : (i === st.pick ? "bad" : "")) : "";
return `<div class="wm-pic${mk ? " " + mk : ""}" data-mt="${i}" style="width:${d.cell}px;height:${d.cell}px;">${imgTag(o.src)}</div>`; }).join("") + `</div>`;
const cueHtml = `<div class="wm-card" style="width:${cue}px;height:${cue}px;border-color:var(--teal)">${imgTag(p.a.src)}</div>`;
body = dots + (isLs ? `<div style="display:flex;gap:16px;align-items:center;justify-content:center">${cueHtml}${grid}</div>` : cueHtml + grid);
}
} else if(st.kind === "quiz"){
const r = qzRender(st, W, H, isLs); info = r.info; body = r.body; ydCls = r.yd ? " za-yd" : "";
} else if(NEW_MT_KINDS.includes(st.kind)){
const r = NEW_MT.render(st, W, H, isLs); info = r.info; body = r.body;
} else if(st.kind === "picsay" && st.phase === "judge"){
const items = st.trials[st.ti];
info = "Çocuk resimlerin adlarını <b>sırayla</b> söylesin:";
body = `<div class="wm-dots">${st.trials.map((x, i) => `<i class="${i < st.ti ? "on" : ""}"></i>`).join("")}</div><div class="aud-key" style="text-align:center;font-size:17px">Doğru cevap: <b>${items.map(x => x.n).join(" – ")}</b></div><div class="aud-key" style="text-align:center;margin-top:6px">Yetişkin: sıra yanlışsa <b>Hata sayısı +</b></div><div class="wm-btns" style="margin:6px auto 0"><button type="button" class="wm-btn same" data-judge="9">Sonraki ▶</button></div>`;
} else if(st.kind === "running"){
const items = st.trials[Math.min(st.ti, st.trials.length - 1)];
const dots = `<div class="wm-dots">${st.trials.map((x, i) => `<i class="${i < st.ti ? "on" : ""}"></i>`).join("")}</div>`;
if(st.phase === "idle"){ info = "▶ Başlat'a bas"; body = dots; }
else if(st.phase === "done"){ info = "Bitti!"; body = dots; }
else if(st.phase === "show"){ info = "<b>İzle…</b> (ne zaman biteceği belli değil)"; const sz = Math.min(isLs ? H - 30 : 180, W * 0.55); body = dots + `<div class="wm-card" style="width:${sz}px;height:${sz}px;">${st.showIdx >= 0 ? imgTag(items[st.showIdx].src) : ""}</div>`; }
else {
info = st.L === 1 ? `<b>Son</b> resme dokun · ${st.pos}/1` : `<b>Son ${st.L}</b> resme sırayla dokun · ${st.pos}/${st.L}`;
const d = wmGridDims(st.options.length, W, isLs ? H - 30 : H, 96);
body = dots + `<div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + st.options.map((o, i) => {
const mk = st.marks[i] || "";
return `<div class="wm-pic${mk ? " " + mk : ""}" data-mt="${i}" style="width:${d.cell}px;height:${d.cell}px;">${imgTag(o.src)}</div>`; }).join("") + `</div>`;
}
} else if(st.kind === "wp-touch"){
({ info, body } = wpRender(st, W, H, isLs));   /* Kelime Çiftleri dokunmalı kuralı */
} else if(st.kind === "zihni-verbal"){
({ info, body } = zvRender(st, W, H, isLs));   /* Zihni Nerede? sözlü dokunmalı kuralı (iki çizim kopyası da aynı yardımcıyı kullanır) */
} else if(st.kind === "zihni"){
const r = st.rounds[Math.min(st.ri, st.rounds.length - 1)], n = r.n;
const dots = `<div class="wm-dots">${st.rounds.map((x, i) => `<i class="${st.res[i] === true ? "on" : st.res[i] === false ? "off" : ""}"></i>`).join("")}</div>`;
const sideW = isLs ? Math.min(230, Math.max(150, Math.floor(W * 0.3))) : 0;   /* KURAL (Zihni yatay düzen, 2026-11-17): yatayda bilgi satırı, turlar ve ok/komut sağ sütunda — ızgara tahtanın bütün yüksekliğini kullanır (iPhone 13 yatay 4×4'te kutu 32 px yerine 45 px) */
const area = (isLs ? Math.min(W - sideW - 18, H + 60 - 30) : Math.min(W, 320 * tabletScale())) * (window._fitK || 1), cell = Math.floor((area - (n - 1) * 6) / n);
const showZ = st.phase === "start" ? r.sy * n + r.sx : st.phase === "reveal" ? r.ey * n + r.ex : -1;
const cmd = st.phase === "cmds" && st.cmdIdx >= 0 ? r.cmds[st.cmdIdx] : null;
info = st.phase === "idle" ? "▶ Başlat'a bas" : st.phase === "start" ? "<b>Zihni burada.</b> Aklında tut…" : st.phase === "cmds" ? `Komut ${Math.max(1, st.cmdIdx + 1)} / ${r.cmds.length}` : st.phase === "input" ? "<b>Zihni şimdi nerede?</b> Dokun." : st.phase === "done" ? "Bitti!" : "";
const grid = `<div class="wm-grid" style="grid-template-columns:repeat(${n}, ${cell}px);gap:6px;">` + Array.from({length:n * n}, (_, i) => {
const mk = st.phase === "reveal" && st.pick === i ? (i === r.ey * n + r.ex ? "ok" : "bad") : "";
return `<div class="wm-pic${mk ? " " + mk : ""}" data-mt="${i}" style="width:${cell}px;height:${cell}px;border-radius:14px;">${showZ === i ? `<div style="width:80%;height:80%">${mascotSVG(st.phase === "reveal" ? "cheer" : "happy")}</div>` : ""}</div>`; }).join("") + `</div>`;
const zTight = !isLs && (window._rfMax || 999) < 360;   /* Zihni kısa dikey ekranda kutu büyük kuralı (açıklaması zvRender'da) */
const cmdBox = `<div style="min-height:${zTight ? 46 : 64}px;display:flex;align-items:center;justify-content:center;gap:12px">${cmd ? `<span style="font-size:${zTight ? 40 : 52}px;font-weight:900;color:var(--teal-dark);line-height:1">${ZH_DIRS[cmd].a}</span>${isPre() ? "" : `<span style="font-size:${zTight ? 22 : 26}px;font-weight:900;color:var(--ink);white-space:nowrap">${ZH_DIRS[cmd].w} 1</span>`}` : ""}</div>`;
if(isLs){ body = `<div class="zv-ls" style="display:flex;gap:18px;align-items:center;justify-content:center;width:100%">${grid}<div class="zv-side" style="width:${sideW}px;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center"><div class="wm-info" style="min-height:0">${info}</div>${dots}${cmdBox.replace("gap:12px\"", "gap:8px;flex-wrap:wrap\"")}</div></div>`; info = ""; } else body = zTight ? `<div style="display:flex;align-items:center;justify-content:center;gap:14px"><div style="flex:none;width:${st.rounds.length * 16}px">${dots}</div>${cmdBox}</div>` + grid : dots + cmdBox + grid;   /* Zihni yatay düzen kuralı */
} else if(st.kind === "market"){
const r = st.rounds[Math.min(st.ri, st.rounds.length - 1)];
const dots = `<div class="wm-dots">${st.rounds.map((x, i) => `<i class="${st.res[i] === true ? "on" : st.res[i] === false ? "off" : ""}"></i>`).join("")}</div>`;
if(st.phase === "idle"){ info = "▶ Başlat'a bas"; body = dots; }
else if(st.phase === "done"){ info = "Bitti!"; body = dots; }
else if(st.phase === "list"){
info = "<b>Alışveriş listesi</b> · aklında tut";
const d = wmGridDims(r.list.length, W, isLs ? H - 75 : H * 0.7, isLs ? 80 : 96);
body = dots + `<div style="background:#FFFDF2;border:2px dashed #E0C97A;border-radius:18px;padding:10px"><div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + r.list.map(x => `<div style="display:flex;flex-direction:column;align-items:center;width:${d.cell}px"><div class="wm-pic" style="width:${d.cell}px;height:${d.cell}px;cursor:default">${imgTag(x.src)}</div><b style="font-size:14px;margin-top:2px">${x.n}</b></div>`).join("") + `</div></div>`;
} else if(st.phase === "distract"){
info = "<b>Balonların hepsini patlat!</b>";
const d = wmGridDims(6, W, isLs ? H - 20 : 260, 90);
body = dots + `<div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + st.balloons.map(bl => `<div data-mt="${bl.i}" style="width:${d.cell}px;height:${d.cell}px;display:flex;align-items:center;justify-content:center;cursor:pointer">${bl.popped ? `<span style="font-size:${Math.round(d.cell * 0.4)}px">💥</span>` : `<svg viewBox="0 0 60 80" style="width:70%;height:90%"><ellipse cx="30" cy="30" rx="24" ry="28" fill="${bl.c}"/><ellipse cx="22" cy="20" rx="6" ry="9" fill="#fff" opacity=".45"/><path d="M30 58 l-4 6 h8z" fill="${bl.c}"/><path d="M30 64 q-6 8 0 14" stroke="#888" fill="none" stroke-width="1.5"/></svg>`}</div>`).join("") + `</div>`;
} else {
const got = r.list.filter(x => st.marks[r.shelf.indexOf(x)] === "ok").length;
info = `<b>Listedekileri raftan seç</b> · ${got}/${r.list.length}`;
const d = wmGridDims(r.shelf.length, W, isLs ? H - 20 : H, 92);
body = dots + `<div style="background:linear-gradient(#F3E3C3 0 0) bottom/100% 6px no-repeat;padding-bottom:8px"><div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + r.shelf.map((x, i) => `<div class="wm-pic${st.marks[i] ? " " + st.marks[i] : ""}" data-mt="${i}" style="width:${d.cell}px;height:${d.cell}px;">${imgTag(x.src)}</div>`).join("") + `</div></div>`;
}
} else {
const items = st.trials[Math.min(st.ti, st.trials.length - 1)], isL = st.kind === "lns-touch";
const face = (x) => isL ? `<span style="font-size:34px;font-weight:900;color:var(--ink)">${x}</span>` : imgTag(x.src);
const dots = `<div class="wm-dots">${st.trials.map((x, i) => `<i class="${i < st.ti ? "on" : ""}"></i>`).join("")}</div>`;
if(st.phase === "idle"){ info = "▶ Başlat'a bas"; body = dots; }
else if(st.phase === "done"){ info = "Bitti!"; body = dots; }
else if(st.phase === "show" || (st.kind === "picsay" && st.phase !== "judge")){   /* KURAL (Resimleri Sırayla Söyle tur arası, 2026-12-23 za; kullanıcı bildirimi — “aklındakileri söylüyorsun, sonra yeni resimler gelmeden 1 saniye kadar eski resimler görünüyor ve kayboluyor; resimler görünmesin”): “Sonraki”ye basınca yeni tur başlayana dek tahta, dokunmalı oyunların cevap ızgarasını (bütün resimler + “Önce hayvanlara, sonra meyvelere dokun” başlığı) çiziyordu. Söylemeli oyunda cevap ızgarası yoktur; tur arasında boş kart ve “İyi bak…” görünür */
info = isL ? "<b>Dinle ve izle…</b>" : st.audio ? "<b>Dinle…</b>" : "<b>İyi bak…</b>";
const sz = Math.min(isLs ? H - 30 : 180, W * 0.55);
body = dots + (st.audio ? SPEAKER_HTML(true) : `<div class="wm-card" style="width:${sz}px;height:${sz}px;">${st.showIdx >= 0 ? face(items[st.showIdx]) : ""}</div>`);
} else {
info = isL ? (st.sorted ? "Önce sayılar <b>küçükten büyüğe</b>, sonra harfler <b>alfabe sırasıyla</b>" : "Önce <b>sayılara</b>, sonra <b>harflere</b> dokun (duyduğun sırayla)") : st.kind === "picseq" ? (st.nums ? AR_ND_INFO : "Resimlere <b>duyduğun sırayla</b> dokun") : "Önce <b>hayvanlara</b>, sonra <b>meyvelere</b> dokun (gördüğün sırayla)";
const d = wmGridDims(items.length, W, isLs ? H - 45 : H, isL ? 84 : 100);
body = dots + `<div class="wm-info">${st.pos}/${items.length}</div><div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + st.keys.map(i => {
const mk = st.marks[i] || "";
const num = "";
return `<div class="wm-pic${mk ? " " + mk : ""}" data-mt="${i}" style="width:${d.cell}px;height:${d.cell}px;">${face(items[i])}${num}</div>`; }).join("") + `</div>`;
}
}
board.innerHTML = `<div class="wm-wrap${ydCls}">${st.kind === "sym" && isLs && !info ? "" : `<div class="wm-info">${info}</div>`}${body}</div>`;   /* Simetri yatayda büyük kare kuralı: yönerge satırı ızgaranın yanında, üstte boş satır kalmaz */
}

function handleMtTap(ev){
if(!currentExercise().isMt || !mtState) return;
const sp = ev.target.closest("[data-speak]"); if(sp){ const st = mtState; const it = st.sets && st.sets[st.si] && st.sets[st.si].items[st.ii]; if(it) speakText(it.truth ? it.b.bt : it.b.bf); return; }
const zs = ev.target.closest("[data-zvsay]"); if(zs){ zvSay(); return; }   /* Zihni sözlü: komutu yeniden oku */
const tx = ev.target.closest("[data-showtext]"); if(tx){ document.documentElement.classList.toggle("show-span-text"); renderMtBoard(); return; }
const b = ev.target.closest("[data-mt],[data-judge],[data-mtbtn]"); if(!b) return;
if(!timerRunning){ showLevelFlash("Önce ▶ Başlat'a basın.", "down"); return; }
const st = mtState;
if(b.dataset.mtbtn){ const f = NEW_MT.btn[b.dataset.mtbtn]; if(f) f(); return; }
if(b.dataset.judge !== undefined && NEW_MT.judge[st.kind]){ NEW_MT.judge[st.kind](Number(b.dataset.judge)); return; }
if(b.dataset.mt !== undefined && NEW_MT.tap[st.kind]){ const v = b.dataset.mt; NEW_MT.tap[st.kind](/^-?\d+$/.test(v) ? Number(v) : v); return; }
if(b.dataset.judge !== undefined){ if(st.kind === "picsay" && st.phase === "judge"){ const jv = b.dataset.judge; st.manual = jv === "9"; if(jv === "1") gameSfx("correct"); else if(jv !== "9") mtErr(); st.phase = "fb"; renderMtBoard(); mtLater(seqNext, 400); return; }
if(st.kind === "corsi-verbal" && st.phase === "judge") corsiVerbalNext(); else if(st.kind === "span-touch") spanJudge(Number(b.dataset.judge)); return; }
const i = Number(b.dataset.mt);
if(st.kind === "corsi") corsiTap(i); else if(st.kind === "span-touch") spanTap(i);
else if(st.kind === "running") runTap(i); else if(st.kind === "zihni") zhTap(i); else if(st.kind === "zihni-verbal") zvTap(i); else if(st.kind === "wp-touch") wpTap(i); else if(st.kind === "pal-touch") palTap(i);
else if(st.kind === "market"){ if(st.phase === "distract") mkPop(i); else mkTap(i); }
else if(st.kind !== "corsi-verbal") seqTap(i);
}
document.getElementById("board").addEventListener("click", (ev) => { if(zaFastSeen(ev)) return; handleMtTap(ev); });
window.addEventListener("resize", () => { clearTimeout(window._mtResizeT); window._mtResizeT = setTimeout(() => { try{ if(currentExercise().isMt) renderMtBoard(); }catch(e){} }, zaRotD(150)); });
/* KURAL (akan oyun yeniden çizilince sahnesi silinmez, 2026-12-04; kullanıcı bildirimi — Balon Patlat'ta balonlar hiç gelmiyordu): Balon Patlat, Kelime Avcısı ve Meyve Sepeti'nde balonlar / sözcükler / meyveler sahneye (#pkArea) kodla tek tek eklenir; Hareketli Hedefe Dokun'da top (#chaseBox), Parmakla İzle'de nokta (#ftArea) sahneye bir kez konup kodla yürütülür. Çalışma başlayınca üstteki satırların boyu değiştiği için (ya da ekran dönünce) tahta yeniden çiziliyor, sahne baştan kuruluyor, o ana kadar eklenenler ve sonradan eklenecekler eski, ekranda olmayan sahnede kalıyordu: çocuk boş gökyüzü görüyor, hedefler kaçmış sayılıp hata yazılıyordu. Tahta yeniden çizilirken koşan oyunun sahnesi olduğu gibi korunur (yalnız boyu yeni ekrana uyar); yeni tur / yeniden başlatma yeni sahne kurar */
/* KURAL (basılıyken yeniden çizim sahneyi koparmaz, 2026-12-04; tam oyun denetimi 4. grup — oyun ortasında ekran döndürülerek bulundu): İki İş Birden'de o an ekranda duran yıldız, tahta yeniden çizilince (ekran dönünce) siliniyor, dokunulamadığı için kaçmış sayılıp hata yazılıyordu — yıldız alanı (#dualArea) da canlı sahnedir. El–Göz çizim oyunlarında parmak ekrandayken tahta yeniden çizilirse basılı parmak yeni çizim alanına devredilir (elBind): önceden parmağın hareketi ve kalkışı yeni alanda tanınmıyordu — Çizgide Durdur'da su taşana kadar doluyor, Kayan Yolu İzle'de araba yerinde kalıp yoldan çıkıyor, hata yazılıyordu */
(function(){ const core = renderMtBoard, CANLI = ["pkArea", "chaseBox", "ftArea", "dualArea"]; renderMtBoard = function(){ const st = mtState, live = []; try{ if(st && st.phase === "run") CANLI.forEach(id => { const a = document.getElementById(id); if(a && a.__zaSt === st && a.__zaTi === st.ti) live.push(a); }); }catch(e){} const r = core.apply(this, arguments);
  try{ if(st && mtState === st) CANLI.forEach(id => { const yeni = document.getElementById(id); if(!yeni) return; const eski = live.find(a => a.id === id); if(eski && yeni !== eski){ eski.style.height = yeni.style.height; yeni.replaceWith(eski); } else if(st.phase === "run"){ yeni.__zaSt = st; yeni.__zaTi = st.ti; } }); }catch(e){}
  try{ if(st && mtState === st && st.kind === "mol" && st.phase === "run" && st.cur) molDraw(); }catch(e){}   /* Köstebek: tahta yeniden çizilince (ekran dönünce) o an çıkmış olan köstebek de çizilir — önceden görünmez oluyor, vurulamadığı için hata yazılıyordu */
  return r; }; })();

const Q = (t) => `<b>"${t}"</b>`;
function zaTekOge(){ try{ return isPre() && currentCombo().t === 0; }catch(e){ return false; } }   /* tek öğeli düzeyde yönerge tekil kuralı */
const EYE = (d) => Q(`Ekranda bir top var. Başını hiç oynatma; top nereye giderse sadece gözlerinle onu takip et. ${d}`);
/* KURAL (terimler): arayüzde tek ad — 10 beceri alanı için "alan" (kategori değil), Başlangıç/Orta/Zor için "düzey" (seviye değil), Okul Öncesi/Okul Sonrası için "okul dönemi" (kademe/seviye değil), otomatik ödevler için "önerilen çalışma" (gelişim ödevi değil); içerikteki anlam kategorileri (meyve, hayvan…) bu kuralın dışındadır */
/* KURAL (uyum, düzen ve denge — uygulamanın bütünü için):
   İÇERİK UYUMU: yönerge, ekrandaki içerik ve puanlama birbiriyle çelişmez (yönergede geçen sayı/hedef tahtadakiyle aynı; dönüşümlü izlerde tam çift; hatırlama listelerinde tekrar yok; Aşama 1'de sorulmayan özellik gösterilmez).
   MANTIK UYUMU: düzey geçişleri, kategori kademesi, Değerlendirme turu, ödev ve planlar aynı kademe/düzey ölçeğini kullanır (okul öncesi 0–2, okul sonrası 3–5).
   DÜZEN UYUMU: hiçbir sayfa yatay taşmaz, ızgarada son satır eksik kalmaz, uyaran kutusu çökmez, ana sayfalar aynı iskeleti (başlık, büyük kart, 2×2 kart) kullanır, renkler tek paletten gelir, geri bildirim ✓/✗ taşır.
   DENGE: her kategoride en az 15 çalışma, her bölümde en az 3 çalışma, her kategorinin en az %70'i Okul Öncesi'nde de var, her kategorinin Zihin Adaları'nda en az 8 durağı ve Değerlendirme turunda bir alanı var, her çalışmanın her aşaması için yönerge var, aşama sayısı 1–3.
   Bu kurallar her teslimden önce kural denetimiyle (rules_check) sınanır. */
/* KURAL (yönergeler): Q(...) içindeki yeşil metin çocuğa okunur. Düzgün Türkçe, tam cümleler; önce ne olacağını, sonra çocuğun ne yapacağını anlatır;
   tek kelimelik ya da kopuk komut olmaz ("Tersini yap." gibi); kısalık uğruna anlatım bozulmaz; düzeye özgü kural (eşler, sıra) yetişkin notunda değil çocuğun cümlesinde geçer;
   ekrandaki eylemle birebir örtüşür (dokun/söyle/vur/çiz); çalışmayla çelişen ifade olmaz. Q dışındaki metin yetişkine yöneliktir ve kısa tutulur.
   Yeşil cümleden SONRA açıklama, örnek, puanlama notu ya da "Örneğin" satırı gelmez (yetişkin bunu cümlenin devamı sanıp çocuğa okuyabilir); yetişkine gereken kısa yönlendirme yeşilden ÖNCE yazılır. İstisna: renk–hareket anahtarı gibi görsel anahtar. */
/* art arda üç liste kuralı: yetişkine kaç liste geleceğini ve listenin kaç saniye görüneceğini söyler */
function LRUN(listen){ try{ const nm = dsNoun(); return listen ? `${dsCount()} ${nm} art arda gelir.` : `${dsCount()} ${nm} art arda gelir; her ${nm} ${Math.round(dsShowMs() / 1000)} saniye görünür.`; }catch(e){ return ""; } }
const INSTR_SHORT = {
"shape-color":      [() => Q("Ekranda şekiller var. Soldan sağa, satır satır her şeklin adını hızlıca söyle."), () => Q("Ekranda renkli şekiller var. Soldan sağa, satır satır her şeklin önce rengini, sonra adını hızlıca söyle.")],
"number-color":     [() => Q("Ekranda rakamlar var. Soldan sağa, satır satır her rakamı hızlıca söyle."), () => Q("Her rakamın önce rengini, sonra kendisini söyle.")],
"object-name":      [() => Q("Ekranda resimler var. Soldan sağa, satır satır her resmin adını hızlıca söyle."), () => Q("Her resmin adını ve hangi gruptan olduğunu söyle: hayvan mı, giysi mi, yiyecek mi?")],
"fruit-veg":        [() => Q("Ekranda meyveler ve sebzeler var. Soldan sağa, satır satır her biri için meyve mi sebze mi olduğunu hızlıca söyle."), () => Q("Her biri için önce büyük mü küçük mü olduğunu, sonra meyve mi sebze mi olduğunu söyle.")],
"taste-name":       [() => Q("Ekranda yiyecekler var. Her biri için tadını söyle: " + tasteAskList() + "?"), () => Q("Her biri için önce tadını, sonra adını söyle.")],
"hot-cold":         [() => Q("Ekranda resimler var. Her biri için soğuk mu sıcak mı olduğunu hızlıca söyle."), () => Q("Her biri için önce adını, sonra soğuk mu sıcak mı olduğunu söyle.")],
"living-nonliving": [() => Q("Ekranda resimler var. Her biri için canlı mı cansız mı olduğunu hızlıca söyle."), () => Q("Her biri için önce adını, sonra canlı mı cansız mı olduğunu söyle.")],
"choice-reaction":  [() => `Eşleşmeleri birlikte deneyin, sonra: ${Q("Her rengin bir hareketi var. Ekrandaki renkleri soldan sağa, satır satır git; her rengin hareketini hızlıca yap.")}` + crtLegendHTML(),
() => `${Q("Ekrandaki renkleri soldan sağa, satır satır git; önce rengin adını söyle, sonra hareketini yap.")}` + crtLegendHTML()],
"origin-order":     [() => `${Q("Her satırın başında bir resim var. Ondan sonra ne olur, en sonda ne olur? Satırdaki resimlere oluş sırasına göre sırayla dokun.")}`],
"symbol-image":     [() => `Anahtarı birlikte okuyun, sonra: ${Q("Üstteki anahtarda her şeklin bir resmi var. Aşağıdaki şekillere soldan sağa bak; her şeklin eşi olan resmin adını söyle.")}`],

"search-object":    [() => Q("Her satırın solunda bir resim var. Satırdaki resimler arasından onun tıpatıp aynısını bul ve ona dokun.")],
"search-shape":     [() => Q("Her satırın solunda bir şekil var. Satırdaki şekiller arasından onun tıpatıp aynısını bul ve ona dokun.")],
"search-symbol":    [() => Q("Her satırın solunda bir sembol var. Satırdaki semboller arasından onun tıpatıp aynısını bul ve ona dokun. İçi dolu olanla boş olan aynı sayılmaz.")],
"search-letter":    [() => Q("Her satırın solunda bir harf var. O harf satırda varsa ona dokun; satırda yoksa YOK yazan kutuya dokun.")],
"cat-fruit":        [() => Q(`Ekranda meyveler ve sebzeler var. Yalnızca ${trUpper(catTargetWord("cat-fruit")[1])} hızlıca dokun; diğerlerine dokunma.`), () => Q(`Ekranda meyveler ve sebzeler var. Yalnızca ${trUpper(catTargetWord("cat-fruit")[1])} hızlıca dokun; diğerlerine dokunma.`)],
"cat-living":       [() => Q(`Ekranda karışık resimler var. Yalnızca ${trUpper(catTargetWord("cat-living")[1])} hızlıca dokun; diğerlerine dokunma.`), () => Q(`Ekranda karışık resimler var. Yalnızca ${trUpper(catTargetWord("cat-living")[1])} hızlıca dokun; diğerlerine dokunma.`)],
"cat-cold":         [() => Q(`Ekranda sıcak ve soğuk şeyler var. Yalnızca ${trUpper(catTargetWord("cat-cold")[1])} hızlıca dokun; diğerlerine dokunma.`), () => Q(`Ekranda sıcak ve soğuk şeyler var. Yalnızca ${trUpper(catTargetWord("cat-cold")[1])} hızlıca dokun; diğerlerine dokunma.`)],
"trail-numbers":    [() => Q(`Ekranda karışık duran sayılar var. BAŞLA yazan yerden başla; sayılara küçükten büyüğe sırayla dokun: 1, 2, 3 … ${currentGrid.length || ""}.`), () => Q(`Ekranda karışık duran sayılar var. BAŞLA yazan yerden başla; sayılara büyükten küçüğe sırayla dokun: ${currentGrid.length || ""}, ${(currentGrid.length || 2) - 1} … 1.`)],
"pairs-touch":      [() => Q("Her kutuda iki şey var. Birlikte kullanılan çiftlere hızlıca dokun; birlikte kullanılmayanlara dokunma."), () => Q("Her kutuda iki şey var. Birlikte KULLANILMAYAN çiftlere hızlıca dokun; birlikte kullanılanlara dokunma.")],
"sdmt-touch":       [() => `Anahtarı birlikte inceleyin, sonra: ${Q("Üstteki anahtarda her şeklin bir resmi var. Ekrana bir şekil gelince anahtara bak; o şeklin eşi olan resme hızlıca dokun.")}`],
"quick-sort":       [() => { const R = qsRule(); const tail = qsRuleKey === "canli" ? " Bitkiler de canlıdır; oyuncak hayvanlar cansızdır." : ""; const t = Math.min(currentCombo().t, 2); const extra = t === 2 ? " Dikkat: oyunun ortasında kural değişecek; ekranda uyarı çıkınca yeni kurala göre dokun." : ""; return Q(`Ekrana resimler tek tek gelecek. ${trCap(R.a.l)} gelirse ${trDat(R.a.l)}, ${R.b.l === "DEĞİL" ? "taşıt olmayan bir şey" : trCap(R.b.l).toLocaleLowerCase("tr")} gelirse ${trDat(R.b.l)} hızlıca dokun.${tail}${extra}`); }],
"stroop-touch":     [() => Q("Ekrana renk adı yazan kelimeler gelecek ama her kelime başka renkle yazılmış. Kelimeyi okuma; yazının rengi hangisiyse alttan o renk düğmesine dokun.")],
"day-night-touch":  [() => Q("Ekrana güneş ya da ay gelecek. Tersine dokunacaksın: güneş gelince AY düğmesine, ay gelince GÜNEŞ düğmesine dokun.")],
"fish-flanker":     [() => Q("Ekranda yan yana deniz canlıları var. Yalnızca ORTADAKİ canlıya bak; yandakilere aldırma. Ortadaki canlı hangi yöne bakıyorsa alttan o yönün okuna dokun.")],   /* KURAL (Ortadakinin Yönü: "deniz canlıları", 2026-12-22 x; kullanıcı — "Yönergede balıklar var diyor ama deniz kaplumbağası, denizatı da var. Deniz canlıları yapalım"): yönerge ve ipucu "balık" demez; oyunda balık, kaplumbağa, köpekbalığı ve denizatı gelir */
"face-go":          [() => Q(`Ekrana yüzler tek tek gelecek. Her yüz gelince DOKUN'a bas. Ama ${trUpper(FACE_NAMES[fgStop])} yüz gelince dokunma, bekle.`)],
"switch-touch":     [() => Q("Ekrana ön ya da arka tarafı görünen taşıtlar gelecek. Çerçeve yeşilse gördüğünle aynı tarafa, çerçeve turuncuysa ters tarafa dokun: yeşilde önü gördüysen ön'e, turuncuda önü gördüysen arka'ya.")],

"hear-find":        [() => Q("Ekranda resimler var. Bazılarının adı okunacak; dinle ve aklında tut. Bitince adı okunan resimlere dokun.")],
"dir-follow":       [() => Q("Ekranda resimler var. Sana hangi resimlere, hangi sırayla dokunacağını söyleyeceğim; dinle ve aklında tut. Bitince söylediğim sırayla resimlere dokun.")],
"vis-miss":         [() => Q("Ekranda resimler var; hepsine iyi bak ve aklında tut. Sonra resimlerden biri kaybolacak. Hangi resmin eksik olduğunu bul; alttan ona dokun.")],
"vis-chg":          [() => Q("Ekranda resimler var; hepsine iyi bak ve aklında tut. Sonra resimlerden biri değişecek, yerine başka bir resim gelecek. Değişen resme dokun.")],
"vis-recog":        [() => Q("Ekranda resimler var; hepsine iyi bak ve aklında tut. Sonra resimler tek tek gelecek; bazıları az önce gördüklerin, bazıları yeni. Her resim için Gördüm ya da Görmedim'e dokun. Üç set oynayacağız; her sette yeni resimler gelecek."), () => `10–15 dk sonra açın: ${Q("Az önce gördüğün resimleri hatırlıyor musun? Şimdi resimler tek tek gelecek. Her resim için Gördüm ya da Görmedim'e dokun.")}`],
"pk-redlight":      [() => Q("Işık yeşilken düğmeye basılı tut, Zihni koşsun. Kırmızı olunca hemen bırak!")],
"pk-waiter":        [() => Q("Siparişi dinle ve aklında tut. Tepsiye doğru sayıda meyve koy, sonra Servis Et'e bas.")],
"pk-drum":          [() => Q("Önce ritmi dinle. Sonra her vuruşla aynı anda davula vur.")],
/* KURAL (Oyun Parkı yönergesi düzeye uyar, 2026-12-04; tam oyun denetimi): yönerge, o düzeyde gerçekten olan şeyi söyler — renk / grup değişimi, şapkalı köstebek, fazla vagon ve iki tahta yalnız bunların olduğu düzeylerde anılır (önceden Balon Patlat her düzeyde "Renk değişirse dikkat et!" diyor, Köstebek şapkalı köstebek çıkmayan düzeyde de şapkadan söz ediyor, Köprü Kur iki tahta seçilen düzeyde tek tahta istiyordu) */
"pk-word":          [() => Q((isPre() ? "Akan resimlerden yalnızca söylenen gruptakilere dokun." : "Akan kelimelerden yalnızca söylenen gruba girenlere dokun.") + (kaCfg().sw ? " Grup değişirse dikkat et!" : ""))],
"pk-rhyme":         [() => Q("Söylenen kelimeyle sonu benzeyen kelimeyi taşıyan balığı yakala.")],
"pk-train":         [() => Q("Resmin adını dinle. Hece vagonlarını sırayla takarak treni kur." + (currentCombo().t === 2 ? " Fazla bir vagon var, dikkat et!" : ""))],
"pk-slide":         [() => Q(`Resme bak. Parçaları boşluğa kaydırarak resmi yeniden tamamla. En fazla ${slLimit()} hamle yapabilirsin.`)],   /* Kayan Yapboz: hamle sınırı kuralı — sınır yönergede yazar */
"pk-bridge":        [() => Q(!isPre() && currentCombo().t === 2 ? "Zihni karşıya geçsin. Boşluğu birlikte tam kapatan iki tahtayı seç." : "Zihni karşıya geçsin. Boşluğa tam uyan tahtayı seç.")],
"pk-shadow":        [() => Q("Resme bak ve onun gölgesini bul.")],
"pk-escape":        [() => Q("Zihni'yi yıldıza götür. Gideceğin kareye dokun, bulutlara yakalanma." + (mtState && mtState.rounds > 1 ? " Yıldıza ulaşınca sıradaki labirent gelir." : ""))],
"pk-balloon":       [() => Q("Yalnızca söylenen renkteki balonları patlat." + (blnCfg().sw ? " Renk değişirse dikkat et!" : ""))],
"pk-mole":          [() => Q("Delikten çıkan köstebeğe hızlıca dokun." + (molCfg().hat ? " Şapkalı köstebeğe dokunma!" : ""))],
"pk-catch":         [() => Q("Parmağınla sepeti kaydır. Meyveleri yakala, taşları yakalama.")],
"pk-bag":           [() => Q("Zihni bavuluna ne koyuyor, iyi bak. Bavul kapanınca soruyu cevapla.")],
"pk-simon":         [() => Q("Renklerin sırasını izle ve dinle, sonra aynı sırayla dokun. Dizi her turda uzar.")],
"pk-light":         [() => Q("Fenerlerin yanma sırasını izle, sonra aynı sırayla dokun. Her turda bir fener daha yanar.")],
"clue-find":        [() => Q("Ekranda şekiller var. Sana ipuçları okunacak; dinle. Her ipucu bazı şekilleri eler. Bütün ipuçlarına uyan tek bir şekil kalır; ona dokun.")],
"cause-find":       [() => Q("Ekranda bir olayın sonunu gösteren büyük bir resim var. Bu olay neden oldu, önce ne olmuştu? Diğer resimlerden olayın başını gösterene dokun.")],
"rule-find":        [() => Q("Ekranda iki kutu var. Soldaki kutudaki şekiller bir kurala uyuyor, sağdakiler uymuyor. Kuralı bul; kutuların dışındaki şekillerden kurala uyana dokun." + (!isPre() && currentCombo().t >= 2 ? " Kural iki özellikten oluşuyor; ikisine birden uyan şekli seç." : ""))],
"order-infer":      [() => Q("Ekranda kalemler var; hepsi aynı boyda çizildi ama gerçek boyları farklı. Kalemlerin boyları cümlelerle anlatılacak; dinle. Sonra sorulan kaleme dokun.")],
"path-predict":     [() => Q("Zihni bir karede duruyor. Oklar soldan sağa sırayla Zihni'nin yolunu gösteriyor; her ok bir kare. Zihni'nin varacağı kareyi bul ve ona dokun.")],
"pattern-build":    [() => Q("Ekranda bir örüntü var; sonundaki iki kutu boş. Örüntüyü sürdürmek için ayrı duran parçalardan seç: önce birinci boş kutuya, sonra ikinci boş kutuya gelecek parçaya dokun.")],
"common-feat":      [() => Q("Ekrandaki şekillerin yalnız bir özelliği aynı. " + ({ 2:"Renkleri mi aynı, şekilleri mi?", 3:"Renkleri mi aynı, şekilleri mi, büyüklükleri mi?", 4:"Renkleri mi aynı, şekilleri mi, büyüklükleri mi, yoksa içlerinin dolu ya da boş olması mı?" })[((isPre() ? CMF_OPT.pre : CMF_OPT.post)[Math.min(currentCombo().t, 2)] || []).length] + " Aynı olan özelliğe dokun.")],
"where-logic":      [() => Q("Ekranda boş kutular var; hayvanların yeri ipuçlarında saklı. İpuçları okunacak; dinle. Sonra hayvanları soldan başlayarak sırayla yerleştir: en soldaki kutuya gelecek hayvana dokun, sonra yanındakine.")],
"shape-add":        [() => Q("Ekranda iki çizim var. İki çizim üst üste konunca nasıl görünür? Soru işaretinin yerine gelecek çizimi bul ve ona dokun." + (!isPre() && currentCombo().t >= 2 ? " Arada eksi işareti varsa ikinci çizimin çizgileri birinci çizimden silinir." : ""))],
"code-math":        [() => Q("Her şeklin bir sayı değeri var; şeklin yanında yazıyor. Şekillerle yazılmış işlemi sayılarla çöz. Sonucu gösteren sayıya dokun.")],
"dir-mem":          [() => Q("Ekranda resimler var; her biri bir yöne bakıyor. Hangi yöne baktıklarına iyi bak. Resimler kapanınca her resmin iki hâli gelecek: biri sağa, biri sola bakıyor. Gördüğün hâline dokun.")],
"count-mem":        [() => Q("Tabakta meyveler var; hangisinden kaç tane olduğuna iyi bak. Tabak kapanınca bir meyvenin sayısı sorulacak. Doğru sayıya dokun.")],
"shelf-mem":        [() => Q("Rafta eşyalar var; her eşyanın yerine iyi bak. Raf boşalınca eşyalar karışık gelecek. Eşyaları soldan başlayarak yerine koy: önce en soldaki yere gelecek eşyaya dokun, sonra yanındakine.")],
"delay-mem":        [() => Q("Ekranda resimler var; iyi bak ve aklında tut. Resimler kapanınca kısa bir ara oyun gelecek: renkli dairelerden en büyüğüne dokun. Ara oyundan sonra her soruda gördüğün resmi bul ve ona dokun.")],
"flash-mem":        [() => Q("Resimler bir an görünüp kapanacak; dikkatle bak. Sonra daha çok resim gelecek. Az önce gördüğün resimlerin hepsine dokun.")],
"color-tap":        [() => Q("Ekranda bir top yavaşça gezecek. Başını oynatmadan topu gözünle izle. Top rengini değiştirdiği anda kutunun içine dokun.")],
"rope-trace":       [() => Q("Ekranda dolanmış ipler var; her hayvanın ipi bir resme gidiyor. Işıklı hayvanın ipini parmağını kullanmadan gözünle izle. İpin bittiği resme dokun.")],
"track-fish":       [() => Q("Ekranda balıklar var; biri bir an parlayacak. Parlayan balığa iyi bak. Sonra bütün balıklar yüzecek; parlayanı gözünle izle. Balıklar durunca parlayan balığa dokun.")],
"end-sound":        [() => Q("Ekranda bir resim var; adı okunacak. Adının son sesini dinle. Diğer resimlerden hangisinin adı da aynı sesle bitiyor? Ona dokun.")],
"suffix-complete":  [() => `Her cümleyi çocuğa okuyun; son kelimeyi o tamamlasın. ${Q(isPre() ? ["Ben söyleyeceğim, sen tamamla: Bu bir kedi. Bunlar…", "Ben soracağım, sen tamamla: Kuş nerede? Ağaç…", "Ben söyleyeceğim, sen tamamla: Bu top benim. Bu benim…"][Math.min(currentCombo().t, 2)] : ["Ben söyleyeceğim, sen tamamla: Bu kalem Ali'nin. Bu Ali'nin…", "Ben söyleyeceğim, sen tamamla: Bugün oynuyorum, dün de…", "Ben söyleyeceğim, sen tamamla: Dün oynadım, yarın da…"][Math.min(currentCombo().t, 2)])}`],
"flu-verb":         [() => `Okuyun ve ▶'a basın: ${Q(`${fluPrompt("flu-verb").say} Yapılan işleri, hareketleri söyle; olabildiğince çok söyle ama aynısını iki kez söyleme.`)}`],
"how-to":           [() => `Soruyu çocuğa okuyun. ${Q("Bu iş nasıl yapılır? Önce ne yaparsın, sonra ne yaparsın, en son ne yaparsın? Sırasıyla anlat.")}`],
"cube-count":       [() => Q("Ekranda küplerden bir yapı var. Bazı küpler başka küplerin altında kaldığı için görünmüyor; onları da say. Yapıda kaç küp olduğunu bul ve o sayıya dokun.")],
"piece-fit":        [() => Q("Ekrandaki tahtadan bir parça çıkarılmış; boşluk kesik çizgiyle gösterilmiş. Parçalar çevrilmeden yerleştirilir. Boşluğa tam oturan parçayı bul ve ona dokun.")],
"mirror-find":      [() => Q("Ekrandaki şekillerin hepsi aynı; yalnız biri aynada görünür gibi ters dönmüş: sağı sola geçmiş. Ters dönmüş olanı bul ve ona dokun.")],
"feel-face":        [() => Q("Bir olay okunacak, dinle. Olaydaki çocuk ne hisseder? Onun yüzünü bul ve ona dokun.")],
"before-after":     [() => Q(!isPre() && currentCombo().t >= 2 ? "Zihni'nin yaptıklarını dinle. Soruda ilk önce ne yaptığı ya da en son ne yaptığı sorulacak. Doğru resme dokun." : "Zihni'nin yaptıklarını dinle. Önce ne yaptı, sonra ne yaptı? Sorulan resme dokun.")],
"title-find":       [() => Q(isPre() ? "Kısa bir hikâye okunacak, dinle. Hikâye en çok neyi anlatıyor? Onun resmine dokun." : "Kısa bir yazı okunacak, dinle. Bu yazıya en uygun başlık hangisi? Ona dokun.")],
"msg-relay":        [() => `Mesaj okunur; ekrandaki soruyla sohbet edin. "Mesajı ilet!" gelince doğru söylenen bilgilere dokunup "Bitti"ye basın. ${Q("İyi dinle; biraz sohbet ettikten sonra mesajı bana ileteceksin.")}`],
"class-table":      [() => Q("Ekranda bir tablo var: satırlar renkleri, sütunlar şekilleri gösteriyor. Aşağıdan bir parça seç; rengi hangi satıra, şekli hangi sütuna uyuyorsa o kutuya koy. Bütün parçaları yerleştir.")],
"color-obj":        [() => zaTekOge() ? Q("Ekranda bir resim var; renkli bir kartın üstünde duruyor. Kartın rengine iyi bak ve aklında tut. Sonra resmin hangi renk kartta olduğunu seç.") : Q("Ekranda resimler var ve her resim renkli bir kartın üstünde duruyor. Hangi resmin hangi renkte olduğuna iyi bak ve aklında tut. Sonra her resim için hangi renk kartta olduğunu seç.")],
"pic-order":        [() => Q("Resimler tek tek gelecek; hangi resmin hangi sırada geldiğine iyi bak ve aklında tut. Bitince resimler karışık görünecek; onlara geliş sırasıyla dokun.")],
"finger-trace":     [() => Q("Ekranda bir top var. Parmağını topun üstüne koy. Top nereye giderse parmağınla onunla birlikte git; parmağını kaldırma.")],
"eye-count":        [() => `Çocuğa söyleyin: ${Q(!isPre() && currentCombo().t === 2 ? "Ekranda karışık şekiller var. Parmağını kullanmadan, sadece yıldızları gözünle soldan sağa say. Bitince Devam'a bas ve saydığın sayıya dokun." : "Ekranda şekiller var. Parmağını kullanmadan, sadece gözünle soldan sağa say. Bitince Devam'a bas ve saydığın sayıya dokun.")}`],
"listen-answer":    [() => Q("Sana kısa bir hikâye okunacak; dikkatle dinle. Sonra hikâyedeki bir an sorulacak. Resimlerden o anı gösterene dokun.")],
"new-word":         [() => Q("Ekranda yeni arkadaşlar var; her birinin adını duyacaksın. Adlarını dinle ve aklında tut. Sonra bir ad sorulacak; o arkadaşı bul ve ona dokun.")],
"sent-pic":         [() => isPre() ? Q("Bir cümle okunacak; dinle. Sonra ekrandaki resimlere bak; cümlede anlatılana uyan resme dokun.") : Q("Ekranda bir cümle var; oku ve dinle. Altındaki resimlerden cümlede anlatılana tam uyan resme dokun.")],
"pair-match":       [() => Q("Her satıra dikkatle bak. Satırda birbirinin tıpatıp aynısı olan iki kart var; o ikisine dokun.")],
"sent-verify":      [() => Q(currentCombo().t === 2 ? "Ekrana iki cümle gelecek. İkisini de oku; ikinci cümle ilkine uyuyorsa Doğru'ya, ters düşüyorsa Yanlış'a dokun." : "Ekrana cümleler tek tek gelecek. Cümleyi oku; doğruysa Doğru'ya, yanlışsa Yanlış'a hızlıca dokun.")],
"periph":           [() => Q("Ortada kırmızı bir nokta var; gözünü ondan hiç ayırma. Kenarlardan bir yıldız belirince, gözünü ortadan ayırmadan parmağınla yıldıza dokun." + (!isPre() && currentCombo().t === 2 ? " Mavi daire çıkarsa ona dokunma." : ""))],

"dual-task":        [() => Q("İki işi birden yapacaksın: ekranda çıkan yıldızlara dokun, aynı anda duyduğun bip seslerini içinden say. " + ((typeof gameMode !== "undefined" && gameMode) ? "Sonunda duyduğun bip sayısına dokun." : "Sonunda kaç bip duyduğunu söyle."))],   /* İki İş Birden: oyunda çocuk sayıyı seçer kuralı — yönerge çocuğun yaptığı işi söyler */
"stop-signal":      [() => Q("Ekrana oklar gelecek. Ok hangi yöne bakıyorsa alttan o yönün düğmesine hızlıca bas. Ama ok kırmızıya dönerse hiçbir düğmeye basma, bekle.")],
"look-first":       [() => Q("Tek başına duran bir ev var. Yanındaki evlerden sadece biri onun birebir aynısı, diğerlerinde küçük bir fark var. Dokunmadan önce hepsine dikkatle bak ve karşılaştır; sonra aynı olana dokun.")],
"keep-track":       [() => `${Q("Resimler tek tek gelecek; her biri üstte yazan gruplardan birinden. Her gruptan en son gelen resmi aklında tut. Resimler bitince her grubun en son gelenini söyle.")}`],
"zoo-map":          [() => Q(`Bu bir hayvanat bahçesi haritası. Girişten başla, ${zooReq() === 1 ? "yıldızlı hayvana uğra" : "yıldızlı hayvanların hepsine uğra"} ve çıkışta bitir. Gitmek istediğin yere dokun. Aynı yoldan iki kez geçemezsin; dikkatli plan yap.`)],
"key-search":       [() => Q("Bu tarlada bir anahtar kayboldu ama nerede olduğunu bilmiyoruz. Parmağınla tarlanın içinde bir yol çiz; öyle çiz ki tarlanın her yerine bakmış ol. Bitince ‘Bitti’ye dokun.")],
"design-fluency":   [() => Q("Noktaları çizgilerle birleştirerek desenler yapacaksın. Bir noktaya, sonra başka bir noktaya dokununca aralarına çizgi çizilir. Bir çizgiye dokunursan silinir. Her deseni bitirince ‘Desen bitti’ye bas. Olabildiğince çok ve hep birbirinden farklı desen çiz.")],
"twenty-q":         [() => `Hedef “👁 Hedef” ile görünür; her soruda Soru +1'e basın. ${Q("Tahtadaki resimlerden birini aklımda tuttum. Bana sorular sorarak hangisi olduğunu bul. Sadece ‘evet’ ya da ‘hayır’ diye cevap verebileceğim sorular sor; az soruyla bulmaya çalış.")}`],
"box-search":       [() => Q("Kutuların içinde yıldızlar saklı; her kutuda tam bir yıldız var. Kutulara dokunarak yıldızları bul. Bir kutuda yıldız bulduktan sonra o kutuya bir daha dokunma, çünkü yıldız artık orada olmaz.")],
"cog-est":          [() => `Soruyu okuyun: ${Q("Sana bazı sorular soracağım. Tam cevabı bilmen gerekmiyor; aşağı yukarı ne kadar olabileceğini tahmin et ve söyle.")}`],
"reversal":         [() => Q("Yıldız resimlerden birinin arkasında saklı. Bir resme dokun; bulamazsan yıldızın nerede saklandığını göreceksin. Yıldız birkaç kez aynı yerde kalır, sonra başka resmin arkasına geçer. Yeni yerini fark et, oraya dokun.")],
"navon":            [() => Q("Ekranda küçük şekillerden yapılmış büyük bir şekil var. Üstte ‘BÜYÜK’ yazıyorsa büyük şeklin ne olduğuna bak ve alttan ona dokun. ‘KÜÇÜK’ yazıyorsa küçük şekillerin ne olduğuna bak ve ona dokun.")],
"plus-minus":       [() => Q("Ekranda sayılar var. Her sayıya 3 ekle ve sonucu söyle. Mesela 12 görünce ‘15’ de."), () => Q("Ekranda sayılar var. Her sayıdan 3 çıkar ve sonucu söyle. Mesela 12 görünce ‘9’ de."), () => Q("Ekranda sayılar var. Sırayla değişeceksin: ilk sayıya 3 ekle, ikinci sayıdan 3 çıkar, üçüncüye yine 3 ekle, dördüncüden yine 3 çıkar; böyle devam et.")],
"creature-count":   [() => Q("Yaratıklar tek tek gelecek; sıfırdan başla, sesli say. Kırmızı GERİ SAY çıkınca geriye, yeşil İLERİ SAY çıkınca ileri say. Bitince kaça geldiysen o sayıya dokun.")],
"rev-sort":         [() => Q("Ekranda büyük ya da küçük bir şekil gelecek. Büyük şekli büyük kovaya, küçük şekli küçük kovaya koy; koymak için kovaya dokun."), () => Q("Ekrana büyük ya da küçük bir şekil gelecek. Büyük şekli küçük kovaya, küçük şekli büyük kovaya koy; koymak için kovaya dokun.")],
"statue":           [() => `Çocuk ayakta, gözler kapalı, eller yanda: ${Q("Heykel oyunu oynayacağız. Gözlerini kapat, ellerini yanına indir ve ben ‘bitti’ diyene kadar hiç kıpırdamadan dur. Sesler duysan bile kıpırdama ve konuşma.")}`],
"hold-wait":        [() => Q("Ekranda bir hediye var. Parmağını hediyenin üstüne koy ve hediye açılana kadar hiç çekme. Etrafta resimler çıksa, sesler gelse bile parmağını kaldırma.")],
"less-more":        [() => Q("İki tabakta yiyecekler var. Bu oyunda az olan tabağa dokunursan çok olanı kazanırsın. Çok olanı kazanmak için hangi tabağa dokunmalısın?")],
"context-go":       [() => Q(`Resimler tek tek gelecek. Önce ${ANIMAL_NAMES[axCue]} gelip hemen arkasından ${ANIMAL_NAMES[axTgt]} gelirse DOKUN düğmesine bas. Başka bir resim gelince basma.`)],
"distract":         [() => Q("Ortada bir ok göreceksin. Ok hangi yöne bakıyorsa alttaki aynı yönlü oka dokun."), () => Q("Ortada bir ok göreceksin. Etrafında resimler uçuşacak ve sesler gelecek; onlara bakma. Ortadaki ok hangi yöne bakıyorsa alttaki aynı yönlü oka dokun.")],
"opp-world":        [() => Q("Ekranda 1 ve 2 rakamları var. Tersini söyleyeceksin: 1 görünce ‘iki’ de, 2 görünce ‘bir’ de. Hızlı ol ama şaşırma.")],
"grass-snow":       [() => Q("Ekranda çimen ya da kar resmi gelecek. Çimen gelince beyaz kutuya dokun, kar gelince yeşil kutuya dokun. Yani hep öbür rengi seçeceksin.")],
"rev-arrow":        [() => Q("Ekranda oklar var. Her ok için baktığı yönü söyle: ‘yukarı’ ya da ‘aşağı’."), () => Q("Ekranda oklar var. Her ok için baktığı yönün tersini söyle: ok yukarı bakıyorsa ‘aşağı’ de, aşağı bakıyorsa ‘yukarı’ de.")],
"num-stroop":       [() => Q("Ekranda iki tarafta rakamlar olacak. Rakamın kaç olduğuna bakma; hangi tarafta daha çok rakam varsa o tarafa dokun."), () => Q("Ekranda iki tarafta rakamlar olacak. Kaç tane olduğuna bakma; hangi taraftaki rakam daha büyükse o tarafa dokun.")],
"size-stroop":      [() => Q("İki hayvan göreceksin. Resimde hangisi büyük çizilmiş, ona aldanma. Gerçek hayatta hangisi daha büyükse ona dokun."), () => Q("İki hayvan göreceksin. Resimde hangisi küçük çizilmiş, ona aldanma. Gerçek hayatta hangisi daha küçükse ona dokun.")],
"spatial-stroop":   [() => Q("Ekranda yön bildiren bir kelime yazacak. Yazının nerede durduğuna bakma; ne yazıyorsa o yönün okuna dokun."),   /* KURAL (yönerge seçenek saymaz, 2026-11-15): seçenekleri düzeye göre değişen çalışmalarda yönerge seçenekleri tek tek saymaz ("farklı yönler", "renkler" gibi genel söyler) — 1. düzeyde yalnız SOL/SAĞ varken yönerge YUKARI/AŞAĞI da sayıyordu */ () => Q("Ekranda bir kelime olacak. Ne yazdığını okuma; kelime ekranın neresinde duruyorsa o yönün okuna dokun.")],
"anti-touch":       [() => Q("Ekranda mavi bir top belirecek. Topun olduğu tarafa değil, tam karşı tarafın okuna dokun. Top solda çıkarsa sağ oka, sağda çıkarsa sol oka bas." + (atDirs().length >= 4 ? " Yukarıda çıkarsa aşağı oka, aşağıda çıkarsa yukarı oka bas." : atDirs().length === 3 ? " Aşağıda çıkarsa yukarı oka bas." : ""))],
"hayling":          [() => `Cümleyi okuyun, son kelimeyi söylemeden durun: ${Q("Sana bir cümle okuyacağım ama sonunu söylemeyeceğim. Sen cümleyi uygun bir kelimeyle tamamla.")}`, () => `Cümleyi okuyun, son kelimeyi söylemeden durun: ${Q("Sana bir cümle okuyacağım ama sonunu söylemeyeceğim. Sen cümleye hiç uymayan, alakasız bir kelime söyle. Uyan kelimeyi söylersen olmaz.")}`],
"zihni-says":       [() => `Komutları okuyun: ${Q("Sana komutlar vereceğim. Komut ‘Zihni diyor ki’ diye başlıyorsa yap. ‘Zihni diyor ki’ demeden söylersem yapma, olduğun gibi dur.")}`],
"opp-do":           [() => `Komutları okuyun: ${Q(oppKidText("htks"))}`],
"hand-game":        [() => `Elinizle gösterin: ${Q(oppKidText("hand"))}`],
"tap-reverse":      [() => Q("Ekranda yumruk resmi göreceksin. Bir yumruk görürsen büyük düğmeye iki kez vur. İki yumruk görürsen bir kez vur. Yani hep gördüğünün tersi kadar vur.")],
"vigilance":        [() => Q("Ekrana şekiller tek tek gelecek; çoğu başka şekil olacak. Sadece kırmızı yıldız gelince Gördüm'e bas; diğerlerinde basma. Uzun sürse de dikkatini bırakma.")],
"pos-nback":        [() => Q(mtState && mtState.n === 2 ? "Mavi bir kare tek tek belirip kaybolacak. İlk iki kareyi sadece aklında tut. Sonra her kare kaybolunca, ondan iki önceki karenin olduğu yere dokun." : "Mavi bir kare tek tek belirip kaybolacak. İlk kareyi sadece aklında tut. Sonra her kare kaybolunca, ondan bir önceki karenin olduğu yere dokun.")],
"count-span":       [() => Q("Kartlar tek tek gelecek. Her karttaki noktaları say, sayıyı aklında tut ve Saydım'a bas. Kartlar bitince saydığın sayıları sırayla seç.")],
"tone-seq":         [() => Q("Ekranda tuşlar var. Tuşlar sırayla yanacak ve her biri bir ses çıkaracak; sırayı izle ve dinle. Bitince tuşlara aynı sırayla dokun."), () => Q("Tuşlar yanmayacak, sadece sesler çalacak. Sesleri dikkatle dinle; bitince tuşlara aynı sırayla dokun.")],
"which-seen":       [() => Q("Ekranda bir resim var; ona iyice bak ve ayrıntılarını aklında tut. Sonra birbirine çok benzeyen resimler gelecek. Az önce gördüğün resmin tıpatıp aynısına dokun.")],
"route-mem":        [() => Q("Ekranda kareler var ve turuncu bir yol çizilecek; yolu iyi izle ve aklında tut. Sonra yol kaybolacak. Yeşil kareden başla ve aynı yolu kare kare dokunarak tekrarla.")],
"phon-manip":       [() => `Okuyun: ${Q("Sana bir kelime söyleyeceğim, sonra ne yapacağını söyleyeceğim: bir sesi çıkar, bir ses ekle ya da bir sesi değiştir. Kelimenin yeni hâlini söyle.")}`],
"sent-build":       [() => Q("Ekranda karışık kelimeler var. Kelimelere doğru sırayla dokunarak anlamlı bir cümle kur. Yanlış kelimeye dokunursan geri alınır.")],
"wh-scene":         [() => Q("Ekranda bir resim ve bir soru var. Resme bak, soruyu oku ya da dinle. Sorunun cevabı olan seçeneğe dokun.")],
"spot-diff":        [() => Q("İki resim var; birbirine çok benziyorlar ama aralarında farklar var. İkisini dikkatle karşılaştır. Mavi çerçeveli resimde farklı olan yerleri bul ve her birine dokun.")],   /* Farkı Bul: yön söylenmez kuralı */
"paper-fold":       [() => Q("Ekranda katlanmış ve bir yerinden delinmiş bir kâğıt var; nasıl katlandığına ve deliğin yerine iyi bak. Kâğıt açılınca delikler nerede olur? Doğru görünen seçeneğe dokun.")],
"view-from":        [() => Q("Ekranda küplerden yapılmış bir yapı var. Sana hangi yönden bakacağın sorulacak. O yönden bakınca ne görünür? Doğru seçeneğe dokun.")],
"cause-effect":     [() => Q("Üstte bir olay resmi var; ona iyi bak. Bu olayın sonunda ne olur? Alttaki resimlerden bunun sonucunu gösterene dokun.")],
"sudoku":           [() => { let dik = false; const DT = "Ekranda kutulardan oluşan bir tablo var; bazı kutular boş. Her satırda her meyveden yalnız bir tane olmalı; bir sütunda aynı meyve iki kez olmamalı. Alttan bir meyve seç, sonra boş bir kutuya dokunarak onu yerleştir. Bütün boş kutuları doldur."; try{ dik = currentCombo().t === 1; if(dik && typeof zaSesAcik === "function" && zaSesAcik() && !zaSesPlan(DT)) dik = false; }catch(e){}   /* Resimli Sudoku kutu sayısı düzeyle artar kuralı: Orta düzeyde tablo dikdörtgendir (2 × 3, 3 × 4) — sütunda her meyve bulunmaz, yönerge "aynı meyve iki kez olmasın" der. Bu yönergenin kaydı üretilene kadar (Ocak) kayıtlı genel yönerge okunur, kural tahtanın üstünde yazar — cihaz sesine ("eski ses") düşülmez */
  return dik ? Q("Ekranda kutulardan oluşan bir tablo var; bazı kutular boş. Her satırda her meyveden yalnız bir tane olmalı; bir sütunda aynı meyve iki kez olmamalı. Alttan bir meyve seç, sonra boş bir kutuya dokunarak onu yerleştir. Bütün boş kutuları doldur.") : Q("Ekranda kutulardan oluşan bir tablo var; bazı kutular boş. Her satırda ve her sütunda her meyveden yalnız bir tane olmalı. Alttan bir meyve seç, sonra boş bir kutuya dokunarak onu yerleştir. Bütün boş kutuları doldur."); }],
"num-pattern":      [() => Q("Ekranda bir sayı dizisi var; sayılar bir kurala göre değişiyor. Kuralı bul ve sıradaki sayının ne olacağını düşün; alttan o sayıya dokun.")],
"ran-letter":       [() => `Okuyun: ${Q("Ben ‘başla’ deyince harflerin adını soldan sağa, satır satır, olabildiğince hızlı söyle.")}`],
"pic-arrange":      [() => Q("Ekranda karışık duran resimler var; hepsi aynı olayı anlatıyor. Önce ne oldu, sonra ne oldu, en sonda ne oldu? Resimlere bu sırayla dokunarak sırala."), () => `Sıraladıktan sonra sorun: ${Q("Sıraladığın resimlere bak. Şimdi bu hikâyeyi başından sonuna bana anlat.")}`],
"matrix-fill":      [() => Q("Ekranda kutulardan oluşan bir tablo var; bir kutu boş. Satırlara ve sütunlara bak, nasıl bir düzen olduğunu bul. Boş kutuya hangisi gelmeli? Alttan ona dokun.")],
"balance":          [() => isPre() ? Q("Ekranda bir terazi var. Terazinin aşağı inen tarafı daha ağır demektir. Soruyu dinle ve teraziye bakarak doğru cevaba dokun.") : Q("Üstteki teraziler dengede; onlara bakarak hangi şeklin kaç daire ağırlığında olduğunu bul. Son teraziyi dengelemek için kaç daire gerekir? Alttan o kadar daireyi gösteren kutuya dokun. Dairelerin rengi her soruda değişir.")],   /* KURAL (Terazi yönergesi seçeneklere uyar, 2026-12-03; Algısal Akıl Yürütme denetimi): okul sonrasında seçenekler sayı değil daire kümeleridir; yönerge "o sayıya dokun" yerine "o kadar daireyi gösteren kutuya dokun" der */
"block-design":     [() => Q("Ekranda bir model desen ve boş bloklar var. Boş bloklara dokunarak modelin tıpatıp aynısını yap; bir bloğa her dokunuşta rengi ve şekli değişir: tamamı bir renk, tamamı öbür renk ya da yarısı renkli üçgen olur. Bitince Bitti'ye bas.")   /* yönergede model ile boş blokların yeri söylenmez: kısa dikeyde ve yatayda yan yana, öbür ekranlarda alt alta durur (Bloklarla Desen kısa dikeyde yan yana kuralı, 2026-12-03) */   /* KURAL (Bloklarla Desen yönergesi şekli de söyler, 2026-11-29; kullanıcı isteği): yönerge blokların dokununca yalnız rengi değil şeklinin de (düz / yarım üçgen) değiştiğini söyler */, () => Q("Ekranda bir model desen var ama döndürülmüş duruyor; yanındaki ok modelin gerçek yukarısını gösteriyor. Deseni kafanda düzelt ve boş bloklara dokunarak düz hâlini yap. Bitince Bitti'ye bas.")],
"mental-rot":       [() => Q("Üstte bir şekil var. Alttaki seçeneklerden biri aynı şeklin döndürülmüş hâli, diğerleri farklı. Şekli kafanda çevir ve aynı olana dokun.")],
"clutter-find":     [() => Q(`Ekranda birbirine karışmış pek çok resim var. Bunların arasında saklanan bütün ${clutTarget || "hedef"} resimlerini bul ve her birine dokun.`)],
"overlap-count":    [() => Q(isPre() ? "Ekranda üst üste çizilmiş şekiller var. Bunların arasında kaç tane daire var? Say ve alttan o sayıya dokun." : "Ekranda üst üste çizilmiş şekiller var. Bunların arasında kaç tane beşgen var? Say ve alttan o sayıya dokun.")],
"embedded":         [() => Q("Üstte kırmızı bir şekil var. Alttaki çizimlerden birinin içinde bu şekil aynen saklı. Hangi çizimin içinde olduğunu bul ve ona dokun.")],
"closure":          [() => Q("Üstte bir resim var ama yalnızca bir parçası görünüyor. Bu parça hangi resme ait? Alttan bütün resmi bul ve ona dokun.")],
"copy-design":      [() => Q("Üstte noktalar üzerine çizilmiş bir model var. Alttaki noktalara sırayla dokunarak aynı çizgileri çiz. Bitince Bitti'ye bas.")],
"symmetry":         [() => Q("Ortadaki kırmızı çizgi bir ayna. Bir tarafta boyalı kareler var. Öbür tarafı aynadaki görüntüsü gibi, tam karşılıklı olacak şekilde boya. Bitince Bitti'ye bas.")],
"maze":             [() => Q("Bu bir labirent. Topu yıldıza götüreceksin. Gitmek istediğin kareye dokunarak ilerle; duvarların içinden geçemezsin, yolu bul.")],
"vanalogy-touch":   [() => isPre() ? Q("Üstte bir ikili var; ikisi arasında bir ilişki var. Altta soru işaretli yarım bir ikili var. Üsttekine benzeyecek şekilde soru işaretinin yerine gelecek resme dokun.") : Q("Üstte bir ikili var; ikisi arasında bir ilişki var. Alttaki ikilide bir soru işareti var. İlk ikilideki ilişkiyi düşün; soru işaretinin yerine gelecek kelimeye dokun.")],
"word-pic":         [() => Q("Bir kelime okunacak; dinle. Ekrandaki resimlerden söyleneni gösteren resme dokun.")],
"absurd-say":       [() => isPre() ? `Resmi gösterin, sorun: ${Q("Bu resme iyi bak. Resimde yanlış ya da olmayacak bir şey var. Nedir, bul ve söyle.")}` : `Cümleyi okuyun (uygulama da okur): ${Q("Sana bir cümle okuyacağım. Bu cümlede mantıksız bir şey var. Nedir, bul; neden mantıksız, açıkla.")}`],
"analogy-say":      [() => `Okuyun: ${Q("Sana bir ikili söyleyeceğim; ikisi arasında bir ilişki var. Sonra yarım bir ikili söyleyeceğim. İlk ikilideki ilişkiyi düşün ve ikinciyi aynı şekilde tamamla.")}`],
"proverb-say":      [() => isPre() ? `Okuyun: ${Q("Sana bir söz okuyacağım. Bu gerçekten öyle mi olur? Bu söz ne demek istiyor, anlat.")}` : `Okuyun: ${Q("Sana bir atasözü ya da benzetme okuyacağım. Bu söz aslında ne anlatmak istiyor? Açıkla.")}`],
"infer-say":        [() => `Okuyun: ${Q("Sana kısa bir durum anlatacağım; dinle. Sence ne olmuş olabilir? İpuçlarına bakarak tahmin et ve anlat.")}`],
"homonym-say":      [() => `Okuyun: ${Q("Sana bir kelime söyleyeceğim. Bu kelimenin birbirinden farklı iki anlamı var. İkisini de söyle.")}`],
"proverb-touch":    [() => Q("Ekranda bir atasözü ya da deyim var; oku. Altındaki seçeneklerden bu sözün asıl anlatmak istediği anlama dokun.")],
"absurd-touch":     [() => Q(!isPre() && currentCombo().t === 2 ? "İki cümle okunacak; dinle. Yapılan davranış amaca uyuyorsa Doğru'ya, uymuyorsa Saçma'ya dokun." : "Bir cümle okunacak; dinle. Cümle mantıklıysa Doğru'ya, saçmaysa Saçma'ya dokun.")],
"concept-touch":    [() => Q("Bir soru okunacak; dinle: ‘Hangisi masanın üstünde?’, ‘Hangisi daha büyük?’ gibi. Ekrandaki resimlerden söylenene uyana dokun.")],
"infer-touch":      [() => Q(currentCombo().t === 2 ? "İki cümle var; oku ya da dinle. İkisindeki ipuçlarını birleştir ve ne olmuş olabileceğini düşün. En uygun cevaba dokun." : currentCombo().t === 1 ? "Bir durum anlatılıyor; oku ya da dinle. İçinde iki ipucu var; ikisini birleştir ve ne olmuş olabileceğini düşün. En uygun cevaba dokun." : "Bir durum anlatılıyor; oku ya da dinle. İçindeki ipucuna göre ne olmuş olabileceğini düşün. En uygun cevaba dokun.")],
"dot-count":        [() => Q(Math.min(currentCombo().t, 2) === 0 ? "Ekranda noktalar çok kısa bir süre görünüp kaybolacak. Kaç tane nokta gördüysen alttan o sayıya dokun." : "Ekranda resimler çok kısa bir süre görünüp kaybolacak. Kaç tane resim gördüysen alttan o sayıya dokun.")],
"sem-decide":       [() => { const t = currentCombo().t; return Q(t === 0 ? "Üstte bir soru var; altta resimler tek tek gelecek. Her resim için soruya göre hızlıca Evet ya da Hayır'a dokun." : t === 1 ? "Üstteki soru iki resimde bir değişecek. Her resimde soruyu oku, ona göre hızlıca Evet ya da Hayır'a dokun." : "Üstteki soru her resimde değişecek. Her resimde soruyu oku, ona göre hızlıca Evet ya da Hayır'a dokun."); }],
"eye-touch":        [() => Q("Ekranda kayan bir top var. Topu gözünle izle ve yakalamak için üstüne dokun.")],
"alt-uses":         [() => `Okuyun ve ▶'a basın: ${Q(`${fluPrompt("alt-uses").say} Aklına gelen her kullanımı söyle; gerçek kullanımı dışında olsun yeter.`)}`],
"time-est":         [() => Q("Sana bir süre söylenecek, mesela 10 saniye. Başla'ya bas ve içinden say. Söylenen sürenin dolduğunu düşündüğün anda Dur'a bas. Saate bakmak yok.")],
"find-error": [() => Q("Sana bir kural söylenecek; dinle. Ekrandaki resimlere bak; kurala uymayanları bul ve her birine dokun. Hepsini bulunca sıradaki kendiliğinden gelir.")],
"cups":             [() => Q("Bardaklardan birinin altında top var; hangi bardakta olduğuna iyi bak. Bardaklar karışacak. Durunca topun olduğu bardağa dokun.")],
"mental-math":      [() => isPre() ? Q("Kutuya nesneler girecek, bazıları çıkacak; iyi izle. Sonunda kutuda kaç tane kaldığını alttaki sayılardan seç.") : Q("Sayılar ve işlemler tek tek gelecek; hepsini aklında tut ve hesapla. Sonunda sonucu seç.")],
"who-said":         [() => Q("Ekranda çocuklar var ve her biri bir şey söyleyecek; kimin ne söylediğini dinle ve aklında tut. Sonra bir resim gelecek; onu kimin söylediğini seç."), () => Q("Ekranda çocuklar var ve her biri bir şey söyleyecek. Söylediklerini göremeyeceksin, yalnız duyacaksın; kimin ne söylediğini aklında tut. Sonra bir resim gelecek; onu kimin söylediğini seç."), () => Q("Ekranda çocuklar var ve her biri bir şey söyleyecek; kimin ne söylediğini dinle ve aklında tut. Sonra bir çocuk gelecek; onun söylediği resmi seç.")],
"rhythm":           [() => Q("Bir ritim çalacak; dikkatle dinle. Bitince davula aynı ritimle vur.")],
"memory-cards":     [() => Q("Kartlar kapalı duruyor. Kartları ikişer ikişer aç; aynı resim çıkarsa eşleşir ve açık kalır. Farklı çıkarsa kapanır; yerlerini aklında tut. Bütün eşleri bul.")],
"same-sound":       [() => Q("Bir ses söylenecek. Ekrandaki resimlerden adı bu sesle başlayanların hepsine dokun; bitince Bitti'ye bas.")],
"rhyme-touch":      [() => Q("İki kelime okunacak; dinle. İkisinin sonu aynı biterse ‘Benziyor’a, bitmezse ‘Benzemiyor’a dokun.")],
"syn-touch":        [() => Q("Ekranda bir kelime var. Altındaki kelimelerden onunla aynı anlama gelene dokun.")],
"seq-words":        [() => isPre() ? Q("Ekranda hayvanlar var. Onları gerçek hayattaki boylarına göre en küçükten en büyüğe sırayla dokunarak diz.") : Q("Ekranda kelimeler karışık duruyor. Onları doğru sıraya diz: önce ilk geleni, sonra sıradakini seç.")],
"part-whole":       [() => isPre() ? Q("Bir soru okunacak; dinle: ‘Tekerlek neyin parçası?’ gibi. Resimlerden doğru olana dokun.") : Q("Ekrandaki soruyu oku: bir şeyin parçası ya da bütünü soruluyor. Kelimelerden doğru olana dokun.")],
"flu-cat":          [() => `Okuyun ve ▶'a basın: ${Q(`${fluPrompt("flu-cat").say} Aklına gelen her şeyi söyle; olabildiğince çok söyle ama aynı kelimeyi iki kez söyleme.`)}`],
"flu-letter":       [() => `Okuyun ve ▶'a basın: ${Q(`${fluPrompt("flu-letter").say} İnsan adı ve yer adı söyleme; aynı kelimeyi de tekrar etme.`)}`],
"flu-switch":       [() => `Okuyun ve ▶'a basın: ${Q(`${fluPrompt("flu-switch").say} Hep bu sırayla devam et; olabildiğince çok söyle.`)}`],
"sort-pic":         [() => Q("Ekrana bir resim gelecek; altta grup kutuları var. Resim hangi gruba giriyorsa o grubun kutusuna dokun.")],
"group-say":        [() => `Kelimeleri tek tek okuyun; çocuk her kelimenin grubunu söyler: ${Q("Sana kelimeler okuyacağım. Her kelimenin hangi gruptan olduğunu söyle: ‘papatya’ için ‘çiçek’ gibi.")}`],
"free-sort":        [() => Q("Ekranda karışık resimler var; bazıları aynı gruptan. Önce bir renk seç, sonra aynı gruptan olan resimlere dokun; hepsi o renge boyanır. Başka bir grup için başka bir renk seç. Bitince Bitti'ye bas."), () => `Gruplar bitince sorun: ${Q("Bu gruptakilerin ortak adı ne? Bu gruba bir ad ver.")}`],
"move-seq":         [() => `Çocuk ayakta olsun, yakında bir masa bulunsun. ${Q("Sana birkaç hareket söyleyeceğim; dinle ve aklında tut, hemen yapma. Ben ‘şimdi yap’ deyince hareketleri aynı sırayla yap.")}`],
"story-order":      [() => Q("Sana resimli bir hikâye gösterilecek; izle ve dinle. Sonra resimler karışacak. Resimleri hikâyedeki doğru sıraya koy." + (isPre() ? "" : currentCombo().t >= 2 ? " Arada hikâyede olmayan iki resim var; onlara dokunma." : currentCombo().t === 1 ? " Arada hikâyede olmayan bir resim var; ona dokunma." : ""))],   /* Hikâyeyi Sırala farklı resim kuralı */
"what-do":          [() => `Resmi gösterin, soruyu okuyun (uygulama da okur): ${Q("Resme bak; burada bir sorun var. Bu durumda ne yapmalı? Anlat.")}`, () => `Cevaptan sonra sorun: ${Q("Neden öyle yapmalı? Nedenini de anlat.")}`],
"odd-cat":          [() => Q("Ekranda resimler var. Biri hariç hepsi aynı gruptan. Gruba uymayan resmi bul ve ona dokun.")],
"opp-touch":        [() => isPre() ? Q("Bir kelime okunacak; dinle. Söylenenin zıttını gösteren resme dokun.") : Q("Ekranda bir kelime var. Altındaki kelimelerden onun zıt anlamlısına dokun.")],
"syl-touch":        [() => Q("Bir resmin adı okunacak; dinle. Kelimeyi hecelerine ayırarak el çırp ve heceleri say. Sonra alttan doğru sayıya dokun.")],
"sim-touch":        [() => currentCombo().t === 0 ? Q("Üstte birbirine benzeyen resimler var; onlara bak ve ortak yönlerini düşün. Alttaki resimlerden onlara benzeyene dokun.") : Q("Üstte bir resim var; ona bak ve ne tür bir şey olduğunu düşün. Alttaki resimlerden ona benzeyene dokun.")],   /* Hangisi Benziyor düzeni kuralı: Orta ve Zor'da üstte tek resim vardır */
"def-touch":        [() => Q("Bir şeyin tanımı okunacak ama adı söylenmeyecek; dinle. Anlatılan şeyin resmine dokun.")],
"use-touch":        [() => Q("Bir soru okunacak; dinle: ‘Saçını neyle tararsın?’ gibi. Ekrandaki resimlerden doğru olana dokun.")],
"size-touch":       [() => Q("Ekranda aynı şeyin farklı boylarda resimleri var. Önce en küçüğüne, sonra sırayla daha büyüğüne dokun; en büyükte bitir."), () => Q("Ekranda aynı şeyin farklı boylarda resimleri var. Önce en büyüğüne, sonra sırayla daha küçüğüne dokun; en küçükte bitir.")],
"arrow-touch":      [() => Q(Math.min(currentCombo().t, 2) === 2 ? "Ortada büyük bir ok var, etrafında küçük oklar da var; küçüklere aldırma. Büyük ok hangi yöne bakıyorsa alttan aynı yöne bakan oka dokun." : "Üstte bir ok var. Ok hangi yöne bakıyorsa alttan aynı yöne bakan oka dokun.")],
"edge-touch":       [() => Q("Ekranda bir şekil var. Kenarlarını say; sonra alttan doğru sayıya dokun.")],
"odd-touch":        [() => Q("Ekranda şekiller var; biri hariç hepsi birbirine benziyor. Farklı olanı bul ve ona dokun.")],
"pattern-touch":    [() => Q("Ekranda bir sıra var; sıradakiler bir düzene göre değişiyor: tekrar mı ediyor, büyüyor mu, dönüyor mu? Düzeni bul; soru işaretinin yerine gelecek olana dokun.")],
"analogy-touch":    [() => Q("Üstte bir ikili var; ilkinden ikincisine geçerken bir şey değişmiş. Ne değiştiğini bul. Aynı değişikliği alttaki şekle uygula; soru işaretinin yerine gelecek olana dokun.")],
"same-number":      [() => Q(`Ekranda rakamlar karışık duruyor. Bütün ${SN_PLURAL[snValid()]} bul ve her birine dokun. Rengi, boyu ya da eğikliği farklı olabilir; yine de aynı rakamdır.`) ],
/* KURAL (tek öğeli düzeyde yönerge tekil, 2026-12-24 a): Yüzleri Hatırla ve Gördüğün Şekilleri Bul okul öncesi Başlangıç'ta tek yüz / tek şekil gösterir; yönerge de tekildir ("Ekranda bir yüz var…") */
"vis-face":         [() => zaTekOge() ? Q("Ekranda bir yüz var; ona iyi bak ve aklında tut. Sonra daha çok yüz gelecek. Az önce gördüğün yüze dokun.") : Q("Ekranda yüzler var; her birine iyi bak ve aklında tut. Sonra daha çok yüz gelecek. Az önce gördüğün yüzlere dokun; bitince Bitti'ye bas."), () => Q("Ekranda yüzler var ve her birinin bir adı var; yüzleri ve adlarını aklında tut. Sonra sana bir ad söylenecek; o ada ait yüze dokun.")],
"scene-mem":        [() => `Resme birlikte bakın; kapanınca soruları sorun: ${Q("Ekranda bir resim var; ona iyice bak, resimde neler olduğunu aklında tut. Resim kapanınca sana sorular soracağım; cevapla.")}`],
"scene-touch":      [() => Q("Ekranda bir resim var; ona iyice bak, içinde neler olduğunu aklında tut. Resim kapanınca küçük resimler gelecek; büyük resimde olana dokun.")],
"vis-draw":         [() => Q("Noktaların üstünde bir çizgi var; çizginin hangi noktalardan geçtiğine iyi bak ve aklında tut. Çizgi kaybolunca noktalara sırayla dokunarak aynı çizgiyi çiz.")],
"list-learn":       [() => `Okuyun: ${Q("Sana kelimeler okuyacağım; dinle ve aklında tut. Bitince hatırladığın kelimeleri söyle; sıra önemli değil. Aynı listeyi birkaç kez okuyacağım.")}`, () => `Listeyi okumadan sorun: ${Q("Az önce okuduğum kelimeleri hatırlıyor musun? Aklında kalanları söyle.")}`],
"cat-list":         [() => `Okuyun: ${Q(`Sana kelimeleri grup grup okuyacağım; önce grubun adını söyleyeceğim. Bir grubu dinle; okumam bitince o gruptaki kelimeleri söyle. Sonra sıradaki grubu okuyacağım. ${clGroupWord(true)} grup var.`)}`, () => `Okuyun: ${Q("Sana kelimeler okuyacağım; dinle ve aklında tut. Bitince hatırladığın kelimeleri söyle; sıra önemli değil.")}`, () => `Okuyun: ${Q("Sana kelimeler okuyacağım; dinle ve aklında tut. İpucu vermeyeceğim. Bitince hatırladığın kelimeleri söyle; sıra önemli değil.")}`],
"nonword":          [() => `Okuyun: ${Q("Sana uydurma kelimeler söyleyeceğim; bunların bir anlamı yok. Her kelimeyi dikkatle dinle ve duyduğun gibi tekrar et.")}`],
"sent-listen":      [() => `Göstermeden okuyun: ${Q("Sana bir cümle söyleyeceğim. Dikkatle dinle; bitince cümleyi aynen, hiç değiştirmeden tekrar et.")}`],
"pal-touch":        [() => Q("Ekranda ikişer ikişer resimler gelecek; her ikili birbirinin eşi. Onları izle ve dinle, kimin kiminle eş olduğunu aklında tut. Sonra tek bir resim gelecek; onun eşi olan resme dokun. Üç tur oynayacağız; her turda yeni resimler gelecek.")],
"word-pairs":       [() => Q("Ekranda ikişer ikişer kelimeler gelecek; her ikili birbirinin eşi. İzle ve dinle. Sonra ikilinin ilk kelimesi gelecek; eşine dokun. İkinci turda yeni kelimeler gelecek."), () => Q("Her sayının bir kelimesi var; sayı ve kelimesi birlikte gelecek, aklında tut. Sonra yalnız sayı gelecek; kelimesine dokun. İkinci turda yeni kelimeler gelecek."), () => Q("Her çocuk bir şehirde yaşıyor; adı ve şehri birlikte gelecek, aklında tut. Sonra yalnız adı gelecek; şehrine dokun. İkinci turda yeni adlar gelecek.")],   /* Kelime Çiftleri dokunmalı kuralı */
"mixed-span":       [() => `Göstermeden okuyun: ${Q("Sana bazı şeyler söyleyeceğim; sayılar, kelimeler karışık olabilir. Dikkatle dinle; bitince söylediklerimi aynı sırayla tekrar et.")}`],
"story-recall":     [() => `Okuyun: ${Q("Sana bir hikâye okuyacağım; dikkatle dinle. Bitince hikâyede hatırladığın her şeyi bana anlat. Sonra sana hikâyeyle ilgili sorular soracağım.")}`, () => `Aşama 1'deki hikâyeyi okumadan sorun: ${Q("Az önce okuduğum hikâyeyi hatırlıyor musun? Onu bana baştan sona yeniden anlat.")}`],
"short-story":      [() => `Okuyun: ${Q("Sana kısa bir hikâye okuyacağım. Dikkatle dinle. Bitince sana sorular soracağım, cevapla.")}`],
"pic-seq-say":      [() => `Resimler tek tek görünecek. Kapanınca: ${Q("Resimler tek tek gelecek; her birine iyi bak ve aklında tut. Resimler kapanınca gördüğün resimleri sırayla söyle.")}`],
"pic-seq-touch":    [() => Q("Ekranda resimler var. Bazılarının adı sırayla okunacak; dinle ve sırayı aklında tut. Bitince resimlere duyduğun sırayla dokun.")],
/* KURAL (Ardıl İşlemleme yönergeleri, 2026-11-26): önce ne olacağı, sonra ne yapılacağı; ekrandaki ve yapılacak işle birebir */
"num-seq-touch":    [() => Q(isPre() ? "Sayılar sırayla okunacak; dinle ve sırayı aklında tut. Sonra ekrana noktalı sayı kartları gelecek; kartlara duyduğun sırayla dokun." : "Sayılar sırayla okunacak; dinle ve sırayı aklında tut. Sonra ekrana sayı kartları gelecek; kartlara duyduğun sırayla dokun.")],
"door-seq":         [() => Q("Kapıdan hayvanlar tek tek girecek; hangisinin önce, hangisinin sonra geldiğine iyi bak. Sonra sırayla ilgili bir soru sorulacak; doğru hayvana dokun.")],
"who-did":          [() => Q("Hayvanlarla ilgili bir cümle okunacak; kimin ne yaptığını dikkatle dinle. Sonra bir soru sorulacak; doğru hayvanın resmine dokun.")],
"arrow-seq":        [() => Q("Oklar tek tek görünecek. Her okun hangi yöne baktığını sırayla aklında tut. Sonra gördüğün sırayı gösteren şeride dokun.")],
"syl-order":        [() => Q("Ekranda bir resim ve karışık heceler var. Hecelere sırayla dokunarak diz ve resmin adını kur.")],
"series-pos":       [() => Q(isPre() ? (currentCombo().t === 0 ? "Ekranda bir sayı kartı var. Bu sayıdan sonra hangi sayının geldiği sorulacak; dinle ve doğru karta dokun." : "Ekranda bir sayı kartı var. Bu sayıdan önce ya da sonra hangi sayının geldiği sorulacak; dinle ve doğru karta dokun.") : `${["Günlerle", "Aylarla", "Günler, aylar ya da harflerle"][Math.min(2, currentCombo().t)]} ilgili bir soru okunacak. Sırayı aklından say; önce ya da sonra geleni bul ve ona dokun.`)],
"running":          [() => Q(`Resimler tek tek gelecek ama kaç tane geleceğini bilmiyorsun. Resimler bitince ${runLast() === 1 ? "en son gelen resmi hatırla ve ona dokun" : `en son gelen ${runLast()} resmi hatırla ve onlara geliş sırasıyla dokun`}.`)],
"running-verbal":   [() => `Göstermeden okuyun: ${Q(`Sana kelimeler okuyacağım ama kaç tane olduğunu söylemeyeceğim. Dinle. Bittiğinde ${runLast() === 1 ? "en son söylediğim kelimeyi söyle" : `en son söylediğim ${runLast()} kelimeyi sırasıyla söyle`}.`)}`],
"zihni":            [() => Q(isPre() ? "Zihni bir kutuda duruyor; yerine iyi bak. Sonra oklar gelecek; oklar Zihni'nin nereye gittiğini gösterir. Zihni'nin gittiği kutuya dokun." : "Zihni bir kutuda duruyor; yerine iyi bak. Sonra komutlar gelecek: ‘bir sağa’, ‘bir yukarı’ gibi. Zihni'yi kafanda yürüt ve en son geldiği kutuya dokun.")],
"zihni-verbal":     [() => Q("Zihni'nin yerine iyi bak; sonra saklanacak. Komutları tek tek dinle (‘sağa bir’ gibi), her komutta Zihni'nin gittiği kutuya dokun. Sonunda Zihni ortaya çıkar.")],
"market":           [() => Q("Önce bir alışveriş listesi göreceksin; listedekileri aklında tut. Sonra balonlar gelecek, onları patlat. En sonda raftan listedeki şeyleri seç.")],
"market-verbal":    [() => `Listeyi okuyun: ${Q("Sana bir alışveriş listesi okuyacağım; aklında tut. Arada başka bir iş yapacağız. Sonra listedekileri bana söyle.")}`],
"corsi":            [() => Q("Ekranda mavi bloklar var. Bloklar sırayla yanıp sönecek; iyi bak. Bitince bloklara aynı sırayla dokun."), () => Q("Ekranda mavi bloklar var. Bloklar sırayla yanıp sönecek; iyi bak. Bitince bloklara TERSTEN dokun: en son yanana ilk, ilk yanana en son.")],
"corsi-verbal":     [() => `${Q("Ekranda numaralı bloklar var. Bloklar sırayla yanacak; iyi bak. Bitince yanan blokların numaralarını aynı sırayla söyle ya da parmağınla göster.")}`, () => `${Q("Ekranda numaralı bloklar var. Bloklar sırayla yanacak; iyi bak. Bitince yanan blokların numaralarını TERSTEN söyle ya da göster: en son yanandan ilk yanana.")}`],
"span-listen":      [() => `Göstermeden okuyun: ${Q("Sana cümleler okuyacağım. Her cümle için doğru mu yanlış mı söyle.")}`, () => Q("Cümleleri tek tek oku; her cümle için doğru mu yanlış mı söyle. Her cümledeki nesneyi aklında tut. Bitince nesneleri sırayla söyle.")],
"span-read":        [() => Q("Cümleleri tek tek oku; her cümle için doğru mu yanlış mı söyle. Her cümledeki nesneyi aklında tut. Bitince nesneleri sırayla söyle.")],
"span-touch":       [() => Q("Sana cümleler okunacak. Her cümle doğruysa ✓'ye, yanlışsa ✗'e dokun. Her cümlenin resmini aklında tut. Bitince resimlere sırayla dokun.")],
"lns":              [() => `Göstermeden okuyun: ${Q("Sana sayılar ve harfler karışık okuyacağım. Bitince önce sayıları, sonra harfleri söyle.")}`, () => `Göstermeden okuyun: ${Q("Sana sayılar ve harfler karışık okuyacağım. Bitince önce sayıları küçükten büyüğe, sonra harfleri alfabe sırasıyla söyle.")}`],
"lns-touch":        [() => Q("Sayılar ve harfler karışık okunacak; dinle. Bitince önce sayılara, sonra harflere dokun."), () => Q("Sayılar ve harfler karışık okunacak; dinle. Bitince sayılara küçükten büyüğe, harflere alfabe sırasıyla dokun.")],
"animal-fruit":     [() => Q("Resimler tek tek gelecek; sırasını aklında tut. Sonra önce hayvanlara, ardından meyvelere dokun. Hayvanlara da meyvelere de gördüğün sırayla dokun.")],   /* KURAL (Hayvan-Meyve Sıralama yönergesi sırayı söyler, 2026-12-23 z; kullanıcı — "yönergeye göre seçim yapsam da yanlış diyebiliyor; mantığını kontrol et"): oyun hayvanları ve meyveleri GÖRÜLDÜKLERİ SIRAYLA ister (bütün resimler cevap ekranında açık durduğu için akılda tutulan şey sıradır); yönerge yalnız "önce hayvanlara, sonra meyvelere" diyordu, sırayı söylemiyordu — yönergeye uyan çocuk yanlış alıyordu. Yönerge sırayı açıkça söyler; oyunun mantığı (seqTarget: hayvanlar görülen sırayla, sonra meyveler görülen sırayla) değişmez */
"rt-shapes":        [() => zaTekOge() ? Q("Ekranda bir şekil var; ona iyi bak ve aklında tut. Şekil kapanınca daha çok şekil gelecek. Az önce gördüğün şekle dokun.") : Q("Ekranda şekiller var; hepsine iyi bak ve aklında tut. Şekiller kapanınca daha çok şekil gelecek. Az önce gördüğün şekillere dokun.")],
"rt-position":      [() => Q("Ekranda daireler var; bazıları dolu, bazıları boş. Hangilerinin dolu olduğuna iyi bak ve aklında tut. Daireler kapanınca dolu olanların yerine dokun.")],
"rt-colors":        [() => Q("Ekranda renkler sırayla gösterilecek; sırayı iyi izle ve aklında tut. Renkler kapanınca aynı sırayla renklere dokun.")],
"wm-same":          [() => Q("Kartlar tek tek gelecek. İlk kartı sadece aklında tut. Sonra gelen her kart bir önceki kartla aynıysa AYNI'ya, farklıysa FARKLI'ya dokun."), () => Q("Kartlar tek tek gelecek. İlk iki kartı sadece aklında tut. Sonra gelen her kart iki önceki kartla aynıysa AYNI'ya, farklıysa FARKLI'ya dokun.")],
"wm-seq":           [() => Q("Ekranda resimler var. Resimler sırayla parlayacak; iyi bak. Bitince resimlere aynı sırayla dokun."), () => Q("Ekranda resimler var. Resimler sırayla parlayacak; iyi bak. Bitince resimlere TERSTEN dokun: en son parlayana ilk, ilk parlayana en son.")],
"wm-where":         [() => Q("Hayvanlar kutulara saklanacak; hangisinin hangi kutuya girdiğine iyi bak. Sonra bir hayvan sorulacak; o hayvanın saklandığı kutuya dokun.")],
"number-find":      [() => Q(`Ekranda karışık duran sayılar var. 1'den ${trNumSuffix(scatterCount(),"dat")} kadar sayıları sırayla bul ve parmağınla göster.`),
() => Q(`Ekranda karışık duran sayılar var. ${trNumSuffix(scatterCount(),"abl")} 1'e kadar sayıları geriye doğru bul ve parmağınla göster.`)],
"syllable-count":   [() => Q("Ekranda kelimeler var. Her kelimenin kaç heceli olduğunu söyle."), () => Q("Ekranda kelimeler var. Her kelimeyi hecelerine ayırarak söyle, sonra kaç hece olduğunu söyle.")],
"eye-horizontal":   [() => EYE("Top sağa sola gider.")],
"eye-vertical":     [() => EYE("Top yukarı aşağı gider.")],
"eye-diagonal":     [() => EYE("Top sol üstten sağ alta gider.")],
"eye-diagonal2":    [() => EYE("Top sağ üstten sol alta gider.")],
"eye-wave":         [() => EYE("Top dalgalanarak sağa sola gider.")],
"eye-steep-wave":   [() => EYE("Top dalgalanarak yukarı aşağı gider.")],
"eye-depth":        [() => EYE("Top büyüyüp küçülecek; sana yaklaşıp uzaklaşıyormuş gibi.")],
"eye-square":       [() => EYE("Top kare çizer.")],
"eye-triangle":     [() => EYE("Top üçgen çizer.")],
"eye-star":         [() => EYE("Top yıldız çizer.")],
"eye-junction":     [() => EYE("Top yol ayrımlarına gelince beklenmedik bir yöne dönecek.")],
"eye-crossbox":     [() => EYE("Top kutunun kenarlarında ve çaprazlarında beklenmedik yönlere gidecek.")],
"eye-saccade-two":  [() => Q(`Ekranda bir top var; top bir yerden başka yere atlayacak. Başını hiç oynatma; top atladığı anda gözlerinle hemen ona bak. Top ${currentCombo().t === 2 ? "sağ ile sol, yukarı ile aşağı arasında" : "sağ ile sol arasında"} atlar.`)],
"eye-saccade-random":[() => Q("Ekranda bir top belirip kaybolacak; her seferinde başka bir yerde çıkacak. Başını hiç oynatma; top nerede belirirse gözlerinle hemen oraya bak.")],
"eye-saccade-reading":[() => Q("Top kitap okur gibi satır satır gidecek: soldan sağa gider, satır bitince alt satırın başına atlar. Başını hiç oynatma; topu sadece gözlerinle izle.")],
"stroop":           [() => `${Q("Ekranda renk adları yazıyor ama her kelime başka renkle yazılmış. Kelimeyi okuma; soldan sağa, satır satır her kelimenin yazı rengini söyle.")}`],
"day-night":        [() => Q("Ekranda güneşler ve aylar var. Tersini söyleyeceksin: güneş görünce ‘gece’ de, ay görünce ‘gündüz’ de. Soldan sağa, satır satır git.")],
"task-switch":      [() => switchSide === "back" ? Q("Ekranda taşıtlar var; bazılarının önü, bazılarının arkası görünüyor. Arkasını görüyorsan ‘arka’ de, önünü görüyorsan taşıtın adını söyle.") : Q("Ekranda taşıtlar var; bazılarının önü, bazılarının arkası görünüyor. Önünü görüyorsan ‘ön’ de, arkasını görüyorsan taşıtın adını söyle.")],
"go-no-go":         [() => Q(`Ekranda yüzler var. Soldan sağa, satır satır her yüzün duygusunu söyle. Ama ${stopFaceText()} yüz gelince sus, hiçbir şey söyleme.`), () => Q(`Ekranda yüzler var. Her yüzün duygusunu söyle. Ama ${stopFaceText()} yüz gelince sus, hiçbir şey söyleme.`)],
"flanker":          [() => Q(isPre() ? "Ekranda çerçeveler var; her çerçevede beş resim var. Yandakilere aldırma; her çerçevede yalnızca ORTADAKİ resmin adını söyle." : "Ekranda çerçeveler var; her çerçevede beş rakam var. Yandakilere aldırma; her çerçevede yalnızca ORTADAKİ rakamı söyle.")],
"touch-animal":     [() => `<b>"Ekranda hayvanlar ve DUR kartları var. Bütün hayvanlara hızlıca dokun. ${trUpper(cardName(taStopColor))}</b> ${swatch(taStopColor)} <b>DUR kartına dokunma.${currentCombo().t > 0 ? " Başka renkteki DUR kartlarına dokunabilirsin." : ""}"</b>`, () => `<b>"Ekranda eşyalar ve DUR kartları var. Bütün eşyalara hızlıca dokun. ${trUpper(cardName(taStopColor))}</b> ${swatch(taStopColor)} <b>DUR kartına dokunma.${currentCombo().t > 0 ? " Başka renkteki DUR kartlarına dokunabilirsin." : ""}"</b>`],
"touch-card":       [() => `<b>"Ekranda renkli kartlar var. Yalnızca ${trUpper(cardName(tcTarget))}</b> ${swatch(tcTarget)} <b>kartlara hızlıca dokun; diğer renklere dokunma."</b>`],
"sort-color-shape":       [() => sortShort()],
"sort-animal-size":       [() => sortShort()],
"sort-color-shape-count": [() => sortShort()],
"sort-words":             [() => sortShort()],
"number-letter":    [() => Q(`Ekranda sayılar ve harfler karışık duruyor. BAŞLA yazan yerden başla; bir sayı, bir harf diye sırayla dokun: ${trailExampleText(5)} … En sona kadar git.`), () => Q(`Ekranda karışık harfler ve sayılar var. Harften başlayacaksın; bir harf, bir sayı diye sırayla dokun: ${trailExampleText(5)} … En sona kadar git.`)],
"trail-number-month":[() => Q(`Ekranda sayılar ve ay adları karışık duruyor. BAŞLA yazan yerden başla; bir sayı, bir ay diye sırayla dokun: ${trailExampleText(6)} … En sona kadar git.`)],
"trail-animal-fruit":[() => Q("Üstteki yol kartında bir sıra var: bir hayvan, bir meyve. Ekranda resimler karışık duruyor. BAŞLA yazan yerden başla; yol kartındaki sırayla, bir hayvan bir meyve diye dokun.")],
"trail-color-shape": [() => Q("Üstteki yol kartında bir sıra var: bir renk, bir şekil. Ekranda kartlar karışık duruyor. BAŞLA yazan yerden başla; yol kartındaki sırayla, bir renk bir şekil diye dokun.")],
"plan-swap":        [() => Q("Üstte hedef sıra, altta renkli küpler var. İki küpe dokununca yerleri değişir. Önce düşün; küpleri en az hamleyle hedefteki sıraya diz.")],
"plan-beads":       [() => Q("Üstte hedef dizilim, altta çubuklara dizilmiş boncuklar var. Bir çubuğa dokununca en üstteki boncuk kalkar; başka bir çubuğa dokununca oraya konur. Dokunmadan önce düşün ve boncukları hedefteki gibi diz."), () => Q("Önce birkaç saniye sadece düşüneceksin, sonra dokunabileceksin. Boncukları hedefteki gibi diz.")],
"plan-tol":         [() => `${Q("Üstte hedef, altta üç bardak ve renkli pullar var. Bir bardağa dokununca üstteki pul kalkar; başka bardağa dokununca oraya konur. Bardaklar farklı sayıda pul alır. Dokunmadan önce zihninde planla; pulları en az hamleyle hedefteki gibi diz.")}`, () => `${Q("Önce birkaç saniye sadece bakıp planlayacaksın, sonra dokunabileceksin. Pulları en az hamleyle hedefteki gibi diz.")}`],
"plan-cubes":       [() => Q("Üstte hedef, altta küp kuleleri var. Bir kuleye dokununca en üstteki küp kalkar; başka kuleye dokununca oraya konur. Yalnızca en üstteki küpü taşıyabilirsin. Önce zihninde planla; küpleri en az hamleyle hedefteki gibi diz.")],
"nback-shape":      [() => Q("Hayvanlar tek tek gelip kapanacak. İlk hayvanı sadece aklında tut. Sonra her hayvan kapanınca, ondan bir önce gelen hayvana dokun."), () => Q("Hayvanlar tek tek gelip kapanacak. İlk iki hayvanı sadece aklında tut. Sonra her hayvan kapanınca, ondan iki önce gelen hayvana dokun.")],
"nback-color":      [() => Q("Taşıtlar tek tek gelip kapanacak. İlk taşıtı sadece aklında tut. Sonra her taşıt kapanınca, ondan bir önce gelen taşıta dokun."), () => Q("Taşıtlar tek tek gelip kapanacak. İlk iki taşıtı sadece aklında tut. Sonra her taşıt kapanınca, ondan iki önce gelen taşıta dokun.")],
"nback-number":      [() => Q("Sayılar tek tek gelip kapanacak. İlk sayıyı sadece aklında tut. Sonra her sayı kapanınca, ondan bir önce gelen sayıya dokun."), () => Q("Sayılar tek tek gelip kapanacak. İlk iki sayıyı sadece aklında tut. Sonra her sayı kapanınca, ondan iki önce gelen sayıya dokun.")],
/* KURAL (Ardıl İşlemleme uyarlama yönergeleri, 2026-11-26): her uyarlamanın yönergesi kendi içeriğini anlatır (pencere, harf, isim, tavşan, zil, hayvan, şekil…) */
"ar-heard":         [() => Q("Ekranda hayvanlar var. Bazılarının adı sırayla okunacak; dinle ve sırayı aklında tut. Bitince hayvanlara duyduğun sırayla dokun.")],
"ar-corsi":         [() => Q("Ekranda bir binanın pencereleri var. Pencerelerin ışığı sırayla yanıp sönecek; iyi bak. Bitince pencerelere aynı sırayla dokun."), () => Q("Ekranda bir binanın pencereleri var. Pencerelerin ışığı sırayla yanıp sönecek; iyi bak. Bitince pencerelere TERSTEN dokun: en son yanana ilk, ilk yanana en son.")],
"ar-span":          [() => `${dsCount()} dizi art arda gelir; her dizi 5 saniye görünür. Harfleri birlikte okuyun ya da 🔊 ile dinletin. Kapanınca: ${Q("Ekranda harfler var; onları birlikte okuyacağız ve sen aklında tutacaksın. Harfler kapanınca onları aynı sırayla söyle.")}`, () => `${dsCount()} dizi art arda gelir; her dizi 5 saniye görünür. Harfleri birlikte okuyun ya da 🔊 ile dinletin. Kapanınca: ${Q("Ekranda harfler var; onları birlikte okuyup aklında tutacaksın. Harfler kapanınca onları tersten söyle: en sondakinden başla, ilkte bitir.")}`],
"ar-words":         [() => `Göstermeden okuyun: ${Q(`Sana ${audLen()} isim okuyacağım. Bitince isimleri aynı sırayla tekrar et.`)}`, () => `Göstermeden okuyun: ${Q(`Sana ${audLen()} isim okuyacağım. Bitince tersten söyle: en son söylediğim isimden başla.`)}`],
"ar-route":         [() => Q("Ekranda kareler var. Tavşan kareden kareye zıplayacak; yolunu iyi izle ve aklında tut. Sonra tavşan kaybolacak. Yeşil kareden başla ve tavşanın geçtiği karelere aynı sırayla dokun.")],
"ar-tone":          [() => Q("Ekranda ziller var. Ziller sırayla yanacak ve her biri bir ses çıkaracak; sırayı izle ve dinle. Bitince zillere aynı sırayla dokun."), () => Q("Ziller yanmayacak, sadece sesleri çalacak. Sesleri dikkatle dinle; bitince zillere aynı sırayla dokun.")],
"ar-porder":        [() => Q("Taşıtlar ve deniz canlıları tek tek geçecek; hangisinin hangi sırada geçtiğine iyi bak ve aklında tut. Bitince hepsi karışık görünecek; onlara geçiş sırasıyla dokun.")],
"ar-sent":          [() => `Göstermeden okuyun: ${Q("Sana önce ne, sonra ne olduğunu anlatan bir cümle söyleyeceğim. Dikkatle dinle; bitince cümleyi aynen, sırasını bozmadan tekrar et.")}`],
"ar-wmseq":         [() => Q("Ekranda meyveler ve sebzeler var. Sırayla parlayacaklar; iyi bak. Bitince onlara aynı sırayla dokun."), () => Q("Ekranda meyveler ve sebzeler var. Sırayla parlayacaklar; iyi bak. Bitince onlara TERSTEN dokun: en son parlayana ilk, ilk parlayana en son.")],
"ar-rhythm":        [() => Q("Davul vuruşları küme küme gelecek; dikkatle dinle. Bitince davula aynı ritimle vur.")],
"ar-dir":           [() => Q("Ekranda oyuncaklar ve ev eşyaları var. Sana hangisine önce, hangisine sonra dokunacağını söyleyeceğim; dinle ve aklında tut. Bitince söylediğim sırayla dokun.")],
"ar-rt":            [() => Q("Ekranda şekiller sırayla gösterilecek; sırayı iyi izle ve aklında tut. Şekiller kapanınca aynı sırayla şekillere dokun.")],
"ar-move":          [() => `Çocuk ayakta olsun, yakında bir masa bulunsun. ${Q("Ekranda hareket resimleri tek tek görünecek; iyi bak ve sırayı aklında tut, hemen yapma. Ben ‘şimdi yap’ deyince hareketleri gördüğün sırayla yap.")}`],
"ar-simon":         [() => Q("Şekillerin sırasını izle ve dinle, sonra aynı sırayla dokun. Dizi her turda uzar.")],
"ar-story":         [() => Q("Bir olay üç resimle anlatılacak; izle ve dinle. Sonra resimler karışacak. Önce olana, sonra sıradakine dokun." + (isPre() ? "" : currentCombo().t >= 2 ? " Arada bu olayda olmayan iki resim var; onlara dokunma." : currentCombo().t === 1 ? " Arada bu olayda olmayan bir resim var; ona dokunma." : ""))],
"ar-arrange":       [() => Q("Ekrandaki resimler aynı işin adımlarını gösteriyor ama karışık duruyor. İlk adım hangisi, sonra hangisi geliyor? Resimlere adım sırasıyla dokun."), () => `Sıraladıktan sonra sorun: ${Q("Sıraladığın resimlere bak. Şimdi bu işin nasıl yapıldığını baştan sona sırayla anlat.")}`],
"hand-seq":         [() => `Çocuk masada otursun. ${Q("Ekranda el resimleri tek tek görünecek: yumruk, düz avuç, yan el. İyi bak ve sırayı aklında tut. Ben ‘şimdi yap’ deyince elinle masada aynı sırayla yap.")}`],
"ar-seqw":          [() => isPre() ? Q("Ekranda noktalı kartlar var. Onları azdan çoğa doğru diz: önce en az noktalı karta, sonra sıradakine dokun.") : Q("Karışık kelimeler var. Hangisi önce gelir? Sırasına diz: önce ilk geleni, sonra sıradakini seç.")],
"digit-span":       [() => `${dsCount()} dizi art arda gelir; her dizi 5 saniye görünür. Rakamları birlikte okuyun ya da 🔊 ile dinletin. Kapanınca: ${Q("Ekranda rakamlar var; onları birlikte okuyacağız ve sen aklında tutacaksın. Rakamlar kapanınca onları aynı sırayla söyle.")}`, () => `${dsCount()} dizi art arda gelir; her dizi 5 saniye görünür. Rakamları birlikte okuyun ya da 🔊 ile dinletin. Kapanınca: ${Q("Ekranda rakamlar var; onları birlikte okuyup aklında tutacaksın. Rakamlar kapanınca onları tersten söyle: en sondakinden başla, ilkte bitir.")}`],
"word-order":       [() => `Göstermeden okuyun: ${Q(`Sana ${audLen()} kelime okuyacağım. Bitince aynı sırayla tekrar et.`)}`, () => `Göstermeden okuyun: ${Q(`Sana ${audLen()} kelime okuyacağım. Bitince tersten söyle: en son söylediğimden başla.`)}`, () => `Göstermeden okuyun: ${Q(`Sana ${audLen()} hayvan adı okuyacağım. Bitince onları küçükten büyüğe sırala ve söyle.`)}`],
"prospective-event":[() => `Başlamadan önce: ${Q(`Resimler gelecek; her resmin adını söyle. Ama ${peObjName(peObjTriggers[0])} görünce adını söylemeden önce masaya vur.`)}`,
() => `Başlamadan önce: ${Q(`Resimler gelecek; her resmin adını söyle. ${peObjName(peObjTriggers[0])} görünce masaya vur, ${peObjName(peObjTriggers[1] || peObjTriggers[0])} görünce alkışla.`)}`],
"prospective-time": [() => `Başlamadan önce: ${Q(`Deniz canlılarının adını sırayla söyle. Bir de kronometreye göz at: ${ptTimes[0]}. saniyede ekranda büyük bir resim çıkacak. Onun adını söyle, resme dokun ve kaldığın yerden devam et.`)}`,
() => `Başlamadan önce: ${Q(`Deniz canlılarının adını sırayla söyle. Bir de kronometreye göz at: ${ptTimes[0]}. ve ${ptTimes[1] || ptTimes[0] + 15}. saniyelerde ekranda büyük bir resim çıkacak. Her çıktığında adını söyle, resme dokun ve kaldığın yerden devam et.`)}`],
"prospective-delayed":[() => `Başlamadan önce: ${Q(`Oyuncaklar gelecek; her birinin adını söyle. Oyun bitince ${pdTask}; bunu unutma.`)}`,
() => `Başlamadan önce: ${Q(`Oyuncaklar gelecek; her birinin adını söyle. Oyun bitince ${pdTask}; bunu unutma.`)}`],
"word-list-recall": [() => isPre() ? `${LRUN()} Kelimeleri çocuğa tek tek, yavaşça okuyun. Kapanınca: ${Q("Sana birkaç kelime okuyacağım; aklında tut. Bitince hatırladığın kelimeleri söyle; sıra önemli değil.")}` : `${LRUN()} Kelimeleri birlikte okuyun. Kapanınca: ${Q("Ekranda kelimeler var; onları birlikte okuyacağız ve sen aklında tutacaksın. Kelimeler kapanınca hatırladığın kelimeleri söyle; sıra önemli değil.")}`, () => isPre() ? `${LRUN()} Kelimeleri çocuğa tek tek okuyun. Kapanınca: ${Q("Sana birkaç kelime okuyacağım; aklında tut. Bitince onları aynı sırayla söyle.")}` : `${LRUN()} Kapanınca: ${Q("Ekranda kelimeler var; onları birlikte okuyup aklında tutacaksın. Kelimeler kapanınca onları aynı sırayla söyle.")}`, () => `${LRUN(1)} Kelimeler gizli; Başlat'a basın, uygulama okusun. Bitince: ${Q("Kelimeleri görmeyeceksin, sadece duyacaksın. Dikkatle dinle; bitince duyduğun kelimeleri söyle.")}`],
"sentence-repeat":  [() => isPre() ? `${LRUN()} Öbekleri çocuğa tek tek, yavaşça okuyun. Kapanınca: ${Q("Sana ikişer kelime söyleyeceğim: bir özellik ve bir varlık, kırmızı top gibi. Aklında tut. Bitince hatırladıklarını söyle; sıra önemli değil.")}` : `${LRUN()} Öbekleri birlikte okuyun. Kapanınca: ${Q("Ekranda ikişer kelime var: bir özellik ve bir varlık, kırmızı top gibi. Onları birlikte okuyacağız ve sen aklında tutacaksın. Kapanınca hatırladıklarını söyle.")}`, () => isPre() ? `${LRUN()} Öbekleri çocuğa tek tek okuyun. Kapanınca: ${Q("Sana ikişer kelime söyleyeceğim: bir özellik ve bir varlık, kırmızı top gibi. Aklında tut. Bitince onları aynı sırayla söyle.")}` : `${LRUN()} Kapanınca: ${Q("Ekranda ikişer kelime var: bir özellik ve bir varlık, kırmızı top gibi. Onları birlikte okuyup aklında tutacaksın. Kapanınca onları aynı sırayla söyle.")}`, () => `${LRUN(1)} Öbekler gizli; Başlat'a basın, uygulama okusun. Bitince: ${Q("Bir özellik ve bir varlık duyacaksın, kırmızı top gibi; onları görmeyeceksin. Dikkatle dinle; bitince duyduklarını söyle.")}`],
"word-repeat":      [() => `Göstermeden okuyun: ${Q(`Sana ${audLen()} kelime söyleyeceğim; dikkatle dinle. Bitince kelimeleri aynı sırayla tekrar et.`)}`,
() => `Göstermeden okuyun, ⏱'a basın: ${Q(`Sana ${audLen()} kelime söyleyeceğim; dinle ve aklında tut ama hemen söyleme. Biraz bekleyeceğiz; ben ‘söyle’ deyince kelimeleri aynı sırayla söyle.`)}`],
"shape-recall":     [() => `${LRUN()} Şekilleri birlikte inceleyin. Kapanınca: ${Q("Ekranda şekiller var; onlara iyi bak ve aklında tut. Şekiller kapanınca hangi şekilleri gördüğünü söyle.")}`, () => `${LRUN()} Kapanınca: ${Q("Ekranda renkli şekiller var; şekillere ve renklerine iyi bak. Şekiller kapanınca her şekli rengiyle birlikte söyle: ‘mavi üçgen’ gibi.")}`],
"color-recall":     [() => `${LRUN()} Renkleri birlikte inceleyin. Kapanınca: ${Q("Ekranda renkli kartlar var; renklere iyi bak ve aklında tut. Kartlar kapanınca hangi renkleri gördüğünü söyle.")}`, () => `${LRUN()} Kapanınca: ${Q("Ekranda renkli kartlar var; renklere ve sıralarına iyi bak. Kartlar kapanınca renkleri soldan sağa, aynı sırayla söyle.")}`],
"word-group":       [() => `Seçenek vermeden sorun: ${Q("Ekranda kelimeler var. Her kelime için hangi grubun üyesi olduğunu söyle; örneğin kedi için ‘hayvan’ de.")}`, () => Q("Ekranda kelimeler var. Her kelime için önce grubunun adını söyle, sonra o gruptan bir örnek daha söyle.")],
"opposite-match":   [() => Q("Ekranda kelimeler var. Her kelimenin zıt anlamlısını söyle: ‘sıcak’ için ‘soğuk’ gibi.")],
"similarities":     [() => Q("Ekranda ikişer kelime var. Her ikili için bu iki şeyin ortak yönünü söyle: ikisi de ne? Neden birbirine benziyorlar?"), () => Q("Ekranda ikişer kelime var. Her ikili için önce ortak yönlerini söyle, sonra aynı gruptan bir örnek daha söyle.")],
"vocabulary":       [() => Q("Ekranda kelimeler var. Her kelime için ne demek olduğunu kendi sözlerinle anlat."), () => Q("Ekranda kelimeler var. Her kelime için önce anlamını söyle, sonra o kelimeyi bir cümlenin içinde kullan.")],
"practical-reasoning":[() => `Soruyu okuyun: ${Q("Sana bir durum anlatacağım. Sen böyle bir durumda ne yaparsın? Anlat.")}`, () => `Soruyu okuyun: ${Q("Sana bir durum anlatacağım. Böyle bir durumda ne yaparsın ve neden öyle yaparsın? Anlat.")}`],
"size-sort":        [() => sizeSortTwo() ? Q("Ekranda aynı şeyin küçük ve büyük hâlleri var. Soldan sağa, satır satır her biri için küçük mü, büyük mü olduğunu söyle.") : Q("Ekranda aynı şeyin küçük, orta ve büyük hâlleri var. Soldan sağa, satır satır her biri için küçük mü, orta mı, büyük mü olduğunu söyle.")],   /* yönerge seçenek saymaz kuralı: okul öncesinde ve okul sonrası Başlangıç düzeyde orta boy yok */
"arrow-direction":  [() => Q("Ekranda oklar var. Soldan sağa, satır satır her ok için yukarı mı aşağı mı baktığını söyle."), () => Q("Ekranda oklar var. Her ok için hangi yöne baktığını söyle: yukarı, aşağı ya da sağ."), () => Q("Ekranda oklar var. Her ok için hangi yöne baktığını söyle: yukarı, aşağı, sağ ya da sol.")],
"edge-count":       [() => Q("Ekranda şekiller var. Her şekil için kenarlarını say ve kaç kenarı olduğunu söyle.")],

"odd-one-out":      [() => Q("Ekranda üçer şekilden oluşan sıralar var. Her sırada iki şekil birbirine benziyor, biri farklı. Farklı olanın kaçıncı olduğunu söyle: 1, 2 ya da 3."), () => Q("Ekranda üçer şekilden oluşan sıralar var. Her sırada farklı olanın kaçıncı olduğunu söyle, sonra neden farklı olduğunu açıkla: rengi mi, şekli mi?") /* KURAL: Farklı Olanı Bul yönergesi yalnız var olan farkı sayar (21-a): farklı olan ya rengiyle ya şekliyle ayrılır; boy farkı yoktur, yönerge ve strateji boyu saymaz */],
"sequence-pattern": [() => Q("Ekranda renkli şekillerden oluşan sıralar var; renkler belli bir düzenle tekrar ediyor. Düzeni bul ve soru işaretinin yerine hangi rengin geleceğini söyle."), () => Q("Ekranda renkler üçlü bir düzenle tekrar ediyor. Düzeni bul ve soru işaretinin yerine hangi rengin geleceğini söyle.")],
"visual-analogy":   [() => Q("Ekranda iki ikili var: ilk ikilide bir şey değişiyor. Aynı değişiklik ikinci ikilide de olacak. Soru işaretinin yerine hangi renk gelir? Söyle."), () => Q("Ekranda iki ikili var: ilk ikilide bir şey değişiyor. O değişikliği bul. Soru işaretinin yerine ne gelir? Şeklini ve rengini söyle.")]
};
const STRATEGIES = (() => {
const finger = [0, "Parmakla İzle", "Parmağınla her birinin altını göster, satır satır ilerle."];
const scan = [0, "Sistemli Tara", "Soldan sağa, satır satır bak; hiçbirini atlama."];
const nback = [1, "Sesli Tekrarla", "Her yenisi gelince son ikisini içinden tekrar et."];
const rule = (r) => [0, "Kuralı Söyle", `Her karttan önce kuralı sesli söyle: ‘Şimdi ${r} göre.’ Yanlış olursa yeni kuralı ara.`];
const trail = [0, "Sıradakini Söyle", "Dokunmadan önce sıradakini sesli söyle."];
const plan = [0, "Sesli Düşün", "Başlamadan hedefe bak; ilk hamleni sesli söyle, sonra yap."];
const stop = [0, "Dur–Bak–Yap", "Her resimde önce içinden ‘dur, bak’ de; sonra karar ver."];
const span = [0, "İçinden Tekrarla", "Her cümleden sonra hatırlayacaklarını baştan içinden söyle."];
const pros = [0, "Kendine Söz Ver", "Başlamadan görevi bir cümleyle söyle ve o anı gözünde canlandır."];
const rehearse = [0, "İçinden Tekrarla", "Duydukça kelimeleri baştan içinden tekrar et."];
return {
"shape-color":finger, "object-name":finger, "fruit-veg":finger, "number-color":finger, "taste-name":finger, "hot-cold":finger, "living-nonliving":finger,
"trail-numbers":[0, "Sesli Say", "Dokunurken sayıları sesli söyle: bir, iki, üç…"],
"search-object":scan, "search-symbol":scan, "search-shape":scan, "search-letter":scan, "number-find":scan,
"cat-cold":scan, "cat-living":scan, "cat-fruit":scan, "touch-card":scan, "pairs-touch":scan,
"sdmt-touch":[0, "Adlandır", "Başlamadan anahtardaki eşleri adlarıyla sesli söyle."],
"symbol-image":[0, "Adlandır", "Başlamadan anahtardaki eşleri adlarıyla sesli söyle."],
"origin-order":[0, "Kendine Sor", "Her resimde kendine sor: ‘Bundan önce ne vardı?’"],
"stroop":[0, "Kendine Söyle", "Kelimeyi okuma; içinden ‘rengine bak’ de, sonra söyle."],
"stroop-touch":[0, "Kendine Söyle", "Kelimeyi okuma; içinden ‘rengine bak’ de, sonra dokun."],
"day-night":[0, "Kendine Söyle", "Resmi görünce içinden ‘tersi’ de, sonra söyle."],
"day-night-touch":[0, "Kendine Söyle", "Resmi görünce içinden ‘tersi’ de, sonra dokun."],
"go-no-go":stop, "face-go":stop, "touch-animal":stop,
"fish-flanker":[0, "Ortaya Odaklan", "Önce ortadaki canlıyı parmağınla göster, sonra yönünü seç."],
"flanker":[0, "Ortaya Odaklan", "Önce ortadakini parmağınla göster, sonra söyle."],
"task-switch":[0, "Kuralı Söyle", "Her kartta önce kuralı sesli söyle, sonra cevap ver."],
"switch-touch":[0, "Kuralı Söyle", "Her kartta önce kuralı sesli söyle, sonra dokun."],
"sort-color-shape":rule("renge"), "sort-animal-size":rule("hayvana"), "sort-color-shape-count":rule("renge"), "sort-words":rule("kategoriye"),
"number-letter":trail, "trail-number-month":trail, "trail-animal-fruit":trail, "trail-color-shape":trail,
"plan-beads":plan, "plan-swap":plan, "plan-tol":plan, "plan-cubes":plan,
"nback-shape":nback, "nback-color":nback, "nback-number":nback, "wm-same":nback,
"ar-heard":[0, "İçinden Tekrarla", "Adları duyarken içinden sırayla tekrar et: aslan, fil, kedi…"], "ar-corsi":[0, "Pencereleri Say", "Yanan pencereleri içinden say: bir, iki, üç… Yolu parmağınla havada çiz."], "ar-span":[0, "Kümele", "Harfleri ikişerli söyle: A-K, sonra T-M."], "ar-words":[0, "İçinden Tekrarla", "İsimleri duyarken içinden sırayla tekrar et."], "ar-route":[0, "Zıplamaları Söyle", "Her zıplamayı yönüyle söyle: sağa, aşağı, sağa…"],
"ar-tone":[0, "Renkleri Söyle", "Yanan zilin rengini içinden söyle; sırayı renk adlarıyla tekrarla."], "ar-porder":[0, "Sırayla Adlandır", "Her geçeni adıyla söyle: önce gemi, sonra balık…"], "ar-sent":[0, "Önce–Sonra", "Cümleyi ikiye böl: önce ne oldu, sonra ne oldu?"], "ar-wmseq":[0, "Adlandır", "Her parlayanın adını içinden söyle, diziyi baştan tekrarla."], "ar-rhythm":[0, "Kümeleri Say", "Vuruşları küme küme say: iki vuruş, bekle, bir vuruş."],
"ar-dir":[0, "Kendine Tekrar Et", "Duyduğunu içinden bir kez tekrar et: önce topa, sonra saate."], "ar-rt":[0, "Adlarıyla Söyle", "Şekilleri adlarıyla sırayla söyle: daire, yıldız, üçgen."], "ar-move":[0, "Adını Koy", "Her hareket resmine içinden ad ver: alkış, zıpla… Sırayı adlarla tekrarla."], "ar-simon":[0, "Baştan Söyle", "Her turda diziyi baştan, şekil adlarıyla söyle."], "ar-story":[0, "Önce, Sonra, En Son", "Resimlere bakarken içinden söyle: önce…, sonra…, en son…"], "ar-arrange":[0, "İlk Adımı Bul", "Önce en baştaki adımı bul; sonra kendine sor: bundan sonra ne yapılır?"], "hand-seq":[0, "Adını Söyle", "Her el resmine içinden ad ver: yumruk, avuç, yan… Sırayı adlarla tekrarla."], "ar-seqw":[0, "Önce–Sonra", "Kendine sor: Hangisi en önce gelir? Sonra hangisi?"],
"corsi":[0, "Yolu Hayal Et", "Blokların yolunu bir şekle benzet: çizgi, köşe, zikzak…"],
"corsi-verbal":[0, "Yolu Hayal Et", "Blokların yolunu bir şekle benzet: çizgi, köşe, zikzak…"],
"market":[0, "Grupla", "Ürünleri gruplara ayır ve gruplar hâlinde aklında tut."],
"market-verbal":[0, "Grupla", "Ürünleri gruplara ayır ve gruplar hâlinde aklında tut."],
"span-listen":[1, span[1], span[2]], "span-read":span, "span-touch":span,   /* akılda tutma stratejisi yalnız Oku + Hatırla aşamasında */
"zihni":[0, "Kendine Söyle", "Her oktan sonra Zihni'nin yerini kendine söyle."],
"zihni-verbal":[0, "Kendine Söyle", "Her komuttan sonra Zihni'nin yerini kendine söyle."],
"lns":[0, "Ayır", "Duyarken sayıları bir kutuya, harfleri diğerine koyduğunu hayal et."],
"lns-touch":[0, "Ayır", "Sayıları bir kutuya, harfleri diğerine koyduğunu hayal et."],
"animal-fruit":[0, "Ayır", "Hayvanları bir kutuya, meyveleri diğerine koyduğunu hayal et."],
"digit-span":[0, "Parçala", "Rakamları telefon numarası gibi ikişer üçer grupla."],
"running":[0, "Sonuncuları Tekrarla", "Her yenisi gelince sondakileri içinden yeniden söyle."],
"running-verbal":[0, "Sonuncuları Tekrarla", "Her yenisi gelince sondakileri içinden yeniden söyle."],
"wm-seq":[0, "Adlandır", "Her resmin adını içinden söyle, diziyi baştan tekrarla."],
"word-order":[0, "Hayal Et", "Kelimeleri bir trenin vagonlarına dizdiğini hayal et."],
"wm-where":[0, "Adıyla Söyle", "Her saklananı adı ve yeriyle kendine söyle."],
"prospective-event":pros, "prospective-time":pros, "prospective-delayed":pros,
"pic-seq-say":[0, "İçinden Tekrarla", "Her yeni resimde baştan içinden say."],
"hear-find":rehearse, "pic-seq-touch":rehearse,
"dir-follow":[0, "Tekrarla", "Yönergeyi duyunca bir kez içinden söyle, sonra dokun."],
"sentence-repeat":[0, "Hayal Et", "Her öbeği gözünde canlandır: kırmızı bir top, büyük bir ev…"],
"sent-listen":[0, "Hayal Et", "Cümleyi dinlerken bir resim gibi gözünde canlandır."],
"short-story":[0, "Hayal Et", "Dinlerken hikâyeyi bir film gibi gözünde canlandır."],
"rt-position":[0, "Şekle Benzet", "Dolu daireler neye benziyor? Bir çizgi mi, bir harf mi?"],
"rt-shapes":[0, "Adlandır", "Bakarken her şekli sesli söyle: mavi üçgen, yeşil kalp…"],
"rt-colors":[0, "Sesli Söyle", "Renkleri görünce sırayla sesli söyle."],
"vis-miss":[0, "Adlandır", "Bakarken resimlerin adlarını sırayla söyle."],
"vis-chg":[0, "Sistemli Bak", "Satır satır bak, adlarını içinden söyle."],
"vis-recog":[0, "Adlandır", "Her resmi görünce adını söyle ve bir şeye benzet."],
"vis-face":[1, "İsimle Özellik", "Her yüzün bir özelliğini bul, adıyla birleştir: gözlüklü, kıvırcık saçlı…"],
"scene-mem":[0, "Sesli Say", "Bakarken resimde gördüklerini sesli say."],
"scene-touch":[0, "Sistemli Bak", "Resme soldan sağa bak, gördüklerinin adını içinden söyle."],
"vis-draw":[0, "Şekle Benzet", "Çizgi neye benziyor? Bir harf mi, bir dağ mı? Kendine söyle."],
"word-group":[0, "Kendine Sor", "Kendine sor: Bu nedir? Hangi büyük grubun içinde yer alır?"],
"opposite-match":[0, "Resmini Düşün", "Kelimenin resmini gözünde canlandır, sonra tersini düşün."],
"syllable-count":[0, "El Çırp", "Her hecede bir el çırp, sonra say."],
"similarities":[0, "Kendine Sor", "Kendine sor: İkisi nerede bulunur, ne işe yarar, nasıl görünür? Ortak olanı bul."],
"vocabulary":[0, "Kendine Sor", "Kendine sor: Bu nedir? Nerede bulunur? Ne işe yarar?"],
"practical-reasoning":[0, "Sesli Düşün", "Önce ne olduğunu, sonra ne yapabileceğini sesli söyle."],
"size-sort":[0, "İkişer Karşılaştır", "İkişer ikişer karşılaştır: hangisi daha büyük?"],
"arrow-direction":[0, "Elinle Göster", "Okun yönünü önce elinle göster, sonra söyle."],
"edge-count":[0, "Parmakla Say", "Bir köşeden başla, parmağınla kenarlara dokunarak say."],

"clue-find":[0, "Tek Tek Ele", "Her ipucundan sonra uymayanları içinden ele; geriye kalana bak."],
"cause-find":[0, "Geriye Düşün", "Kendine sor: Bu olmadan hemen önce ne oldu?"],
"rule-find":[0, "Ortak Olanı Ara", "Uyanların hepsinde olan ama uymayanlarda olmayan şeyi bul."],
"order-infer":[0, "Sıraya Diz", "Kalemleri aklında en uzundan en kısaya sırala."],
"path-predict":[0, "Gözünle Yürü", "Ekrana dokunmadan gözünle Zihni'yi her okta bir kare yürüt."],
"pattern-build":[0, "Tekrarı Bul", "Önce tekrar eden parçayı bul; sonra sesli say ve sürdür."],
"common-feat":[0, "Tek Tek Bak", "Önce renklere, sonra şekillere, sonra büyüklüklere bak: hangisi hep aynı?"],
"where-logic":[0, "Kesin Olandan Başla", "Önce yeri kesin olan hayvanı bul; ötekileri ona göre yerleştir."],
"shape-add":[0, "Çizgileri Say", "Birinci çizimin çizgilerine ikincininkileri ekle; hepsi doğru yerde mi?"],
"code-math":[0, "Önce Sayıya Çevir", "Her şeklin yerine sayısını söyle, sonra işlemi yap."],
"dir-mem":[0, "Burnunu Söyle", "Her resim için içinden söyle: Burnu sağa bakıyor."],
"count-mem":[0, "Ayrı Ayrı Say", "Her meyveyi ayrı say; sayıları içinden tekrar et."],
"shelf-mem":[0, "Sırayla Adlandır", "Soldan sağa eşyaların adını içinden söyle."],
"delay-mem":[0, "Adını Tekrarla", "Ara oyun sırasında resimlerin adlarını içinden tekrar et."],
"flash-mem":[0, "Ortaya Bak", "Gözünü ekranın ortasına dik; resimler gelince adlarını hemen içinden söyle."],
"color-tap":[0, "Gözünü Ayırma", "Topu hep izle; renk değişince hemen dokun."],
"rope-trace":[0, "İpten Ayrılma", "İpin başından başla; ip başka iple kesişince yolundan ayrılma."],
"track-fish":[0, "Tek Balığa Bak", "Yalnız parlayan balığı izle; ötekilere bakma."],
"end-sound":[0, "Sonu Uzat", "Kelimeyi söylerken son sesini uzat: kediii."],
"suffix-complete":[0, "Kulağına Uyar mı?", "Cevabını cümlenin içinde bir daha söyle; kulağına doğru geliyor mu?"],
"flu-verb":[0, "Gözünde Canlandır", "O kişiyi ya da hayvanı gözünün önüne getir; ne yaptığını izle."],
"how-to":[0, "Önce – Sonra", "Her adıma 'önce', 'sonra', 'en son' diye başla."],
"cube-count":[0, "Sütun Sütun Say", "Her sütunda kaç küp üst üste duruyor, say; sonra sütunları topla."],
"piece-fit":[0, "Kareleri Say", "Boşlukta kaç kare var, say; aynı sayıda karesi olan parçalara bak, sonra biçimine bak."],
"mirror-find":[0, "Ucuna Bak", "Şeklin bir ucu hangi yana bakıyor? Hepsinde aynı yana mı bakıyor?"],
"feel-face":[0, "Kendini Onun Yerine Koy", "Bu senin başına gelseydi ne hissederdin?"],
"before-after":[0, "Sıraya Diz", "Duyduklarını kafanda sıraya diz: önce bu, sonra şu."],
"title-find":[0, "Hepsini Kapsasın", "Doğru başlık yazının hepsini anlatır; yalnız bir ayrıntıyı değil."],
"msg-relay":[0, "İçinden Tekrarla", "Mesajı dinlerken içinden bir kez daha söyle; kime ve ne söyleyeceğini düşün."],
"class-table":[0, "Satır ve Sütun", "Parmağınla satırın rengini, sütunun şeklini göster; ikisi de uyuyor mu?"],
"color-obj":[0, "Birlikte Söyle", "Her resmi rengiyle birlikte içinden söyle: 'kırmızı top'."],
"pic-order":[0, "Hikâye Kur", "Resimlerden kısa bir hikâye uydur; hikâye sırayı hatırlatır."],
"finger-trace":[0, "Gözün Topta", "Gözünü toptan ayırma; parmağın gözünü izlesin."],
"listen-answer":[0, "Önce–Sonra", "Hikâyeyi dinlerken 'önce, sonra, en son' diye içinden sırala."],
"new-word":[0, "Adı Bir Şeye Bağla", "Adı yaratığın bir özelliğiyle bağla: 'Tomi'nin tek gözü var'."],
"sent-pic":[0, "Kim Kime?", "Kendine sor: Kim yapıyor? Kime yapıyor? Sonra resimlere bak."],
"pair-match":[0, "Sistemli Tara", "Soldan başla; ilk tanenin aynısını ara, yoksa ikinciye geç."],
"periph":[0, "Geniş Bak", "Gözün noktada; ekranın tamamını aynı anda görmeye çalış."],
"dual-task":[0, "Sesli Say", "Bipleri içinden 'bir, iki, üç' diye say; dokunurken saymayı bırakma."],
"stop-signal":[0, "Bekle ve Bak", "Basmadan önce bir an oka bak; kırmızı mı?"],
"look-first":[0, "Parça Parça Karşılaştır", "Çatı, kapı, pencere, baca, bayrak, ağaç: her birini sırayla karşılaştır."],
"keep-track":[0, "Grubu Güncelle", "Her resimde içinden söyle: ‘hayvan: artık kedi.’ Eskisini unut."],
"zoo-map":[0, "Önce Çiz, Sonra Git", "Dokunmadan önce rotayı parmağınla havada göster; sonra sırayla git."],
"key-search":[0, "Sistemli Tara", "Bir köşeden başla; satır satır ya da halka halka ilerle, boş yer bırakma."],
"design-fluency":[0, "Kuralla Üret", "Bir deseni al, tek çizgisini değiştir; sonra bir çizgi ekle."],
"twenty-q":[0, "Grupla Sor", "Tek tek sorma; ‘hayvan mı, yenir mi, büyük mü’ diye yarısını eleyen sorular sor."],
"box-search":[0, "Sırayla Tara", "Her aramaya aynı köşeden başla, sırayla ilerle; bulduğunu atla."],
"cog-est":[0, "Bilinenle Kıyasla", "Bildiğin bir şeyle karşılaştır: ‘Benden uzun mu, araba kadar mı?’"],
"reversal":[0, "Yıldız Nerede?", "Yanlıştan sonra açılan yıldıza birlikte bakın: \"Yıldız şimdi nerede? Bir dahaki sefere nereye dokunacaksın?\" diye sorun."],
"navon":[0, "İpucunu Söyle", "Dokunmadan önce ipucunu sesli oku: ‘büyük’ ya da ‘küçük’."],
"plus-minus":[2, "Kendine Söyle", "Her sayıdan önce içinden ‘artı’ ya da ‘eksi’ de, sonra hesapla."],
"creature-count":[0, "Sesli Say", "Her yaratık gelince sayıyı yüksek sesle söyle; tabela gelince önce yönü söyle (ileri / geri), sonra saymaya devam et."],
"rev-sort":[1, "Kendine Söyle", "Dokunmadan önce içinden ‘tersi’ de: büyük → küçük kova."],
"statue":[0, "İçinden Say", "Kıpırdamadan dururken içinden yavaşça say; ses gelince saymaya devam et."],
"hold-wait":[0, "Hediyeye Odaklan", "Gözünü hediyeden ayırma; içinden ‘tutuyorum, bekliyorum’ de."],
"less-more":[0, "Kuralı Söyle", "Dokunmadan önce söyle: ‘Azı gösteririm, çoğu alırım.’"],
"context-go":[0, "Öncekini Söyle", "Her resimde içinden söyle: ‘Önceki neydi?’ Sonra karar ver."],
"distract":[1, "Ortaya Kilitlen", "Gözünü ortadaki oktan ayırma; kenardakilere bakma."],
"opp-world":[0, "Kendine Söyle", "Rakamı görünce içinden ‘tersi’ de, sonra söyle."],
"grass-snow":[0, "Kendine Söyle", "Resmi görünce içinden ‘tersi’ de, sonra dokun."],
"rev-arrow":[1, "Kendine Söyle", "Oku görünce içinden ‘tersi’ de, sonra söyle."],
"num-stroop":[0, "Sadece Say", "Rakamı okuma; parmağınla tek tek say, sonra dokun."],
"size-stroop":[0, "Hayvanı Düşün", "Resme değil hayvana bak: ‘Fil kocaman, fare minik.’"],
"spatial-stroop":[0, "Kelimeyi Oku", "Önce kelimeyi içinden oku, sonra oku seç."],
"anti-touch":[0, "Karşıya Hazırlan", "Top çıkınca acele etme; önce karşı tarafı düşün, sonra seç."],
"hayling":[1, "Önce Dur", "Aklına ilk gelen kelimeyi söyleme; odadaki bir eşyanın adını söyle."],
"zihni-says":[0, "Önce Dinle", "Harekete geçmeden önce sor: ‘Zihni diyor ki’ dedi mi?"],
"opp-do":[0, "Tersini Söyle", "Yapmadan önce tersini sesli söyle: ‘Baş değil, ayak.’"],
"hand-game":[0, "Tersini Söyle", "Göstermeden önce tersini söyle: ‘Yumruk değil, parmak.’"],
"tap-reverse":[0, "Tersini Söyle", "Vurmadan önce içinden söyle: ‘Bir gördüm, iki vuracağım.’"],
"vigilance":[0, "Hedefi Söyle", "İçinden tekrar et: kırmızı yıldız, kırmızı yıldız."],
"pos-nback":[0, "Yeri Söyle", "Her kareyi içinden adlandır: 'üst sol', 'orta'…"],
"count-span":[0, "Sayıları Tekrarla", "Her yeni sayıyı önceki sayılarla birlikte içinden tekrar et."],
"tone-seq":[0, "Seslere Ad Ver", "Seslere ad ver: kalın, ince… Sırayı adlarla tekrarla."],
"which-seen":[0, "Ayrıntıya Bak", "Resmin yönüne, rengine ve küçük ayrıntılarına dikkat et."],
"route-mem":[0, "Yolu Söyle", "Yolu yönlerle söyle: sağ, aşağı, sağ…"],
"phon-manip":[0, "Parçalara Ayır", "Kelimeyi önce seslerine ya da hecelerine ayırarak söyle."],
"sent-build":[0, "Kim, Ne Yaptı?", "Önce kimin olduğunu, sonra ne yaptığını bul; eylem sona gelir."],
"wh-scene":[0, "Soru Kelimesine Dikkat", "Kim, ne, nerede: soru kelimesine göre resimde ara."],
"spot-diff":[0, "Parça Parça Karşılaştır", "Resimleri satır satır, kutu kutu karşılaştır."],
"paper-fold":[0, "Katı Ayna Say", "Katlama çizgisi ayna gibidir; delik karşı tarafta da olur."],
"view-from":[0, "Kendini Koy", "Kendini o tarafa yerleştir ve ne göreceğini düşün."],
"cause-effect":[0, "Sonra Ne Olur?", "Kendine sor: Bu olursa sonra ne olur?"],
"sudoku":[0, "Eksik Olanı Bul", "Satırda hangi meyve yok? Sütunda da yok mu? Önce ona bak."],
"num-pattern":[0, "Farkı Bul", "Ardışık sayılar arasındaki farkı yaz; fark nasıl değişiyor?"],
"pic-arrange":[0, "Önce–Sonra", "Kendine sor: Hangisi en önce olmuş? Sonra ne olmuş? En son?"],
"matrix-fill":[0, "Satır, Sonra Sütun", "Önce satırda neyin değiştiğini söyle, sonra sütunda; ikisini birleştir."],
"balance":[0, "Yerine Koy", "Dengedeki teraziyi kullan: bir şeklin yerine ona eşit olanları koy, sonra say."],
"block-design":[0, "Parçalara Böl", "Modeli satır satır incele; her bloğu tek tek kontrol ederek yerleştir."],
"mental-rot":[0, "Ayırt Edici Parça", "Şeklin ayırt edici bir ucunu bul; döndürünce o uç nereye gider?"],
"clutter-find":[0, "Sistemli Tara", "Soldan sağa, yukarıdan aşağıya tara; bulduklarını say."],
"overlap-count":[0, "Parmakla İzle", "Her şeklin çizgisini parmağınla izle, hedef şekilleri tek tek say."],
"embedded":[0, "Köşeleri Ara", "Kırmızı şeklin köşelerini çizimlerde ara."],
"closure":[0, "Ne Olabilir?", "Görünen parçayı söyle: kulak mı, tekerlek mi? Sonra bütünü düşün."],
"copy-design":[0, "Noktaları Say", "Çizginin başladığı noktayı bul; kaç nokta gittiğini sayarak çiz."],
"symmetry":[0, "Çizgiden Say", "Her boyalı kare çizgiden kaç kare uzakta? Öbür yanda aynı uzaklığa boya."],
"maze":[0, "Önce Gözle", "Dokunmadan önce yolu gözünle sondan başa izle."],
"vanalogy-touch":[0, "İlişkiyi Söyle", "İlk ikilinin ilişkisini cümleyle söyle, sonra aynısını bul."],
"word-pic":[0, "Hepsine Bak", "Seçmeden önce bütün resimlere tek tek bak, adlarını içinden söyle."],
"absurd-say":[0, "Hayal Et", "Resmi ya da cümleyi gözünde canlandır: gerçek hayatta böyle olur mu?"],
"analogy-say":[0, "İlişkiyi Söyle", "İlk ikilinin ilişkisini cümleyle söyle, sonra aynısını ikinciye uygula."],
"proverb-say":[0, "Gerçek mi Mecaz mı?", "Kendine sor: Bu gerçekten mi oluyor, yoksa bir şeyi mi anlatıyor?"],
"proverb-touch":[0, "Gerçek mi Mecaz mı?", "Kelimesi kelimesine olanı ele; asıl anlatılanı ara."],
"absurd-touch":[0, "Hayal Et", "Cümleyi gözünde canlandır: gerçekten olabilir mi?"],
"concept-touch":[0, "Kelimeyi Tekrarla", "Önemli kelimeyi tekrar et: içinde, altında, en çok…"],
"infer-say":[0, "İpuçlarını Topla", "Hikâyedeki ipuçlarını say, sonra tahmin et."],
"infer-touch":[0, "İpuçlarını Topla", "Hikâyedeki ipuçlarını say, sonra seçeneklere bak."],
"homonym-say":[0, "İki Cümle Kur", "Kelimeyle iki farklı cümle kur."],
"dot-count":[0, "Gruplara Böl", "Noktaları ikişer üçer gruplar hâlinde gör, sonra topla."],
"alt-uses":[0, "Şekline Bak", "Şekline ve malzemesine bak: başka neye benziyor, ne yapılabilir?"],
"time-est":[0, "Bin-Bir Say", "İçinden 'bin bir, bin iki…' diye say."],
"find-error":[0, "Kuralı Söyle", "Kuralı sesli söyle, sonra her birini tek tek kontrol et."],
"cups":[0, "Gözünle Takip", "Gözünü topun bardağından ayırma; içinden 'şurada' de."],
"mental-math":[0, "Ara Sonucu Söyle", "Her adımdan sonra kaç olduğunu içinden söyle."],
"who-said":[0, "Kişiyle Bağla", "Her resmi söyleyen kişiyle birlikte hayal et."],
"rhythm":[0, "Sesli Say", "Ritmi içinden 'ta, ta, taaa' diye söyle."],
"memory-cards":[0, "Yerini Söyle", "Açtığın her kartın adını ve yerini söyle: 'kedi üst köşede'."],
"same-sound":[0, "Sesi Uzat", "Her resmin adını söylerken ilk sesini uzat."],
"rhyme-touch":[0, "Sonları Söyle", "İki kelimenin yalnızca son kısımlarını tekrar et."],
"syn-touch":[0, "Cümlede Dene", "Kelimeyi bir cümlede kullan; yerine seçeneği koy, anlam değişmiyor mu?"],
"seq-words":[0, "Önce–Sonra", "Kendine sor: Hangisi en önce gelir? Sonra hangisi?"],
"num-seq-touch":[0, "İçinden Tekrarla", "Sayıları duyarken içinden sırayla tekrar et; dokunurken de aynı sırayla söyle."], "door-seq":[0, "Sırayla Say", "Hayvanlar girerken içinden say: birinci kedi, ikinci köpek…"], "who-did":[0, "Kim Yaptı?", "Kendine sor: İşi yapan kim? İş kime yapıldı? Eklere dikkat et."],
"arrow-seq":[0, "Yönleri Söyle", "Her ok görünürken yönünü içinden söyle: sağ, sol, yukarı… Sonra söylediğin sırayı şeritte ara."], "syl-order":[0, "Hece Hece Söyle", "Resmin adını yavaşça hece hece söyle; her heceyi söylerken onu bul."], "series-pos":[0, "Baştan Say", "Diziyi baştan sesli say; sorulan yere gelince dur."],
"part-whole":[0, "Hayal Et", "Bütünü gözünde canlandır, parçalarını say."],
"flu-cat":[0, "Küçük Gruplar", "Aklında küçük gruplar kur; bir grup bitince yenisine geç."],
"flu-letter":[0, "Heceyle Dene", "Bu sesle başlayan heceleri sırayla dene; her heceden kelime bul."],
"flu-switch":[0, "Sırayı Söyle", "Her kelimeden önce içinden sıradaki grubu söyle."],
"sort-pic":[0, "Kendine Sor", "Kendine sor: Bu ne? Hangi gruba girer?"],
"group-say":[0, "Nerede Bulunur?", "Kendine sor: Bu ne? Nerede bulunur, ne işe yarar? Grubun adı aklına gelir."],
"free-sort":[0, "Ortak Özellik Ara", "Kendine sor: Bunlar nerede bulunur? Ne işe yarar?"],
"move-seq":[0, "Kafanda Yap", "Dinlerken hareketleri kafanda bir kez yap."],
"story-order":[0, "Önce–Sonra", "Kendine söyle: önce…, sonra…, en son…"],
"what-do":[0, "Sesli Düşün", "Ne oldu? Ne yapabilirim? Sonra ne olur? Sesli düşün."],
"odd-cat":[0, "Kendine Sor", "Kendine sor: Bunlar ne? Hangisi onlardan değil?"],
"opp-touch":[0, "Kelimeyi Söyle", "Önce resimdekini söyle, sonra tersini düşün."],
"syl-touch":[0, "El Çırp", "Adını söylerken her hecede bir el çırp, sonra say."],
"sim-touch":[0, "Kendine Sor", "Kendine sor: Bu ne? Hangi gruba girer?"],
"def-touch":[0, "İpucunu Yakala", "Dinlerken en önemli ipucunu kendine söyle."],
"use-touch":[0, "Hayal Et", "O işi yaparken kendini gözünde canlandır."],
"size-touch":[0, "En Küçüğü Bul", "Her seferinde kalanlar arasından en küçüğünü ara."],
"arrow-touch":[0, "Elinle Göster", "Okun yönünü önce elinle göster, sonra dokun."],
"edge-touch":[0, "Parmakla Say", "Bir köşeden başla, kenarlara dokunarak say."],
"odd-touch":[0, "Tek Tek Karşılaştır", "Renge, şekle, büyüklüğe ve yöne tek tek bak."],
"pattern-touch":[0, "Sesli Söyle", "Sırayı sesli söyle, sonra sıradakini bul."],
"analogy-touch":[0, "Kuralı Söyle", "İlk ikilide ne değişti? Sesli söyle, sonra uygula."],
"same-number":[0, "Şeklini Söyle", "Sayının şeklini kendine anlat; sonra satır satır tara."],
"odd-one-out":[0, "Tek Tek Karşılaştır", "Renge ve şekle tek tek bak: hangisi farklı?"],
"sequence-pattern":[0, "Sesli Söyle", "Örüntüyü sesli söyle, sonra sıradakini bul."],
"visual-analogy":[0, "Kuralı Söyle", "İlk çiftte ne değişti? Sesli söyle, sonra ikinci çifte uygula."]
};
})();
/* "Önce Planla" ayrı çalışma olmaktan çıktı: Üç Bardak – Üç Pul ve Boncukları Yer Değiştir'e 2. aşama olarak eklendi */
[["plan-tol", "Üç Bardak"], ["plan-beads", "Boncuklar"]].forEach(([id, first]) => { const ex = EXERCISES.find(e => e.id === id); if(!ex || ex.stages.some(st => st.think)) return; const base = ex.stages[0]; base.label = "Aşama 1 · " + first; ex.stages.push(Object.assign({}, base, { label: "Aşama 2 · Önce Planla", think: true, instruction: () => `${base.instruction()} <br><b>Bu aşamada</b> her problemin başında ekran birkaç saniye kilitlidir; çocuk önce zihninde planlar. İsterseniz kaç hamlede çözeceğini önce söylesin.` })); });
/* KURAL: strateji aşamaları kaldırıldı — yönlendirmeyi uzman yapar (STRATEGIES yalnızca oyun modundaki ipucu metni olarak kalır) */

function sortShort(){  return `${Q(`Ekranda tek bir kart ve örnek kartlar var. Tek kartı ${sortRuleText(0)} göre uyan örnek karta dokunarak eşleştir. Bir süre sonra kural değişecek; uyarı çıkınca yeni kurala göre eşleştir.`)}`; }

/* KURAL (Simetri yatayda yönerge tek satır, 2026-12-03): Simetriyi Tamamla çalışırken telefonda yatay ekranda üstteki yönerge kutusu tek satıra daralır (sonu "…"); kutuya dokununca tamamı açılır, yeniden dokununca kapanır. Kazanılan yer tahtaya gider — 8 × 8 ızgarada kareler küçük telefonda 27 px yerine en az 30 px (kullanıcı kararı: "Daralt") */
function zaInsOne(){ try{ const h = document.documentElement, on = ((currentExercise() || {}).id === "symmetry"); if(h.classList.contains("ins-one") !== on){ h.classList.toggle("ins-one", on); h.classList.remove("ins-open"); } ["instructionBox", "lsInstructionBox"].forEach(id => { const ib = document.getElementById(id); if(ib && !ib._insOne){ ib._insOne = true; ib.addEventListener("click", (ev) => { if(!h.classList.contains("ins-one") || !landscapeMQ.matches || (ev.target.closest && ev.target.closest("button"))) return; h.classList.toggle("ins-open"); try{ window.__zaRelayout = true; window.dispatchEvent(new Event("resize")); }finally{ window.__zaRelayout = false; } }); } }); }catch(e){} }
function renderInstruction(){
zaInsOne();
const box = document.getElementById("instructionBox");
const lsBox = document.getElementById("lsInstructionBox");
const stage = currentExercise().stages[currentStageIndex];
try{ const bdK = document.getElementById("board"); if(bdK){ const onK = typeof currentExercise().oralKey === "function"; if(bdK.classList.contains("oral-keys") !== onK) bdK.classList.toggle("oral-keys", onK); { const onS = typeof ORAL_SPK_IDS !== "undefined" && ORAL_SPK_IDS.has(currentExercise().id); if(bdK.classList.contains("oral-spkli") !== onS) bdK.classList.toggle("oral-spkli", onS); }   /* sözlü sorularda hoparlör kuralı: hoparlörlü tahtada hücrenin sağında düğmeye yer ayrılır */ try{ oralAnsFit(); }catch(e){} } }catch(e){}   /* örnek cevap kelimenin altında yazar kuralı: sözlü çalışma tahtası işaretlenir */
const shortFn = (INSTR_SHORT[currentExercise().id] || [])[stIx()];
let ins;
const yonergeYaz = () => { try{ return shortFn ? shortFn() : stage.instruction(); }catch(e){ return stage.instruction(); } };
ins = yonergeYaz();
/* KURAL (sırayla değişen yönergede tahta boyu oynamaz, 2026-12-11 f — tam denetim bulgusu): Kural Değişimi'nde yönerge her karıştırmada "ön" / "arka" kuralı arasında değişir; iki metin dar ekranda farklı satır sayısına sığınca (5 ve 4 satır) tahta karıştırmada büyüyüp küçülüyordu. Öteki kuralın metni de ölçülür, yönerge kutusu uzun olanın boyunda tutulur; tahta boyu durumdan bağımsız kalır */
let insOteki = "";
try{ if(currentExercise().id === "task-switch" && typeof switchSide !== "undefined"){ const eski = switchSide; switchSide = eski === "back" ? "front" : "back"; try{ insOteki = yonergeYaz(); }finally{ switchSide = eski; } } }catch(e){ insOteki = ""; }
{ const sm = /Strateji · (.+)$/.exec(stage.label || ""); if(sm && /^💡/.test(ins)) ins = `<span class="strat-tip">💡 <b>Strateji · ${sm[1]}</b></span>` + ins.replace(/^💡\s*/, ""); }
const yazim = (t) => `${t}`.replace(/ (<\/[a-z]+>) +/g, "$1 ").replace(/ +(<[a-z][^>]*>) +/g, " $1").replace(/(\S) {2,}/g, "$1 ").replace(/(<[^>]*>)|([0-9A-Za-zÇĞİÖŞÜçğıöşü])'(?=[A-Za-zÇĞİÖŞÜçğıöşü])/g, (m, etiket, h) => etiket ? etiket : h + "’").replace(/(<\/[a-z]+>|<img[^>]*>|[^\s\x00-\x7F“”‘’«»ÇĞİÖŞÜçğıöşü])'(?=[a-zçğıöşü]{1,5}(?![a-zçğıöşü']))/g, "$1’");   /* KURAL (kesme işareti simgeden sonra da ’, 2026-12-11 f — tam denetim bulgusu): "▶'a basın", "✓'ye, ✗'e dokun" gibi simgeden sonra gelen ekler düz işaretle kalıyordu (11 etkinlik); simgeden ya da simge resminden hemen sonra gelen kısa ek de ’ ile yazılır. Tek tırnakla yazılan sözler ('arka' de) değişmez */
const html = yazim(ins);   /* KURAL (yazım): yönergede çift boşluk olmaz; kesme işareti ’ (Zihni’nin) */ /* KURAL (kesme işareti rakamdan sonra da ’, 2026-12-11 d — tam tarama bulgusu): kural yalnız harf’harf arasını çeviriyordu; rakamdan sonra gelen ekler (1’den, 25’e, 5’leri) düz işaretle kalıyordu. Artık harf ya da rakamdan sonra, harften önce gelen her düz kesme işareti ’ olur; etiketlerin içine (HTML öznitelikleri) dokunulmaz. Sesli okuma metni değişmez */ /* KURAL: yönergede "Örneğin" satırı ve yeşil cümlenin anlamını bozan açıklama yazıları gösterilmez */
box.innerHTML = html;
if(lsBox) lsBox.innerHTML = html;
box._zaYon = html; box._zaYonOteki = insOteki ? yazim(insOteki) : "";
zaInstrReserve(); try{ requestAnimationFrame(zaInstrReserve); }catch(e){}
}
/* sırayla değişen yönergede tahta boyu oynamaz kuralı (yukarıda): kutu, öteki kuralın metni daha uzunsa onun boyunda tutulur; satır sınırı olan yatay kutuda ve ekran dönünce yeniden ölçülür */
function zaInstrReserve(){ try{ const box = document.getElementById("instructionBox"); if(!box) return; if(box.style.minHeight) box.style.minHeight = ""; const cur = box._zaYon, alt = box._zaYonOteki; if(!cur || !alt || cur === alt || !box.offsetParent) return; const cs = getComputedStyle(box); if(cs.webkitLineClamp && cs.webkitLineClamp !== "none") return; const lb = box.querySelector(":scope > .ib-lbl"); const en = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); if(!(en > 40)) return; const olc = (h) => { const d = document.createElement("div"); d.setAttribute("aria-hidden", "true"); d.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;left:${cs.paddingLeft};top:0;width:${en}px;margin:0;padding:0`; d.innerHTML = (lb ? lb.outerHTML : "") + h; box.appendChild(d); const y = d.getBoundingClientRect().height; d.remove(); return y; }; const fark = olc(alt) - olc(cur); if(fark > 1) box.style.minHeight = Math.ceil(box.getBoundingClientRect().height + fark) + "px"; }catch(e){} }
try{ let zaIRt = 0; const zaIRf = () => { clearTimeout(zaIRt); zaIRt = setTimeout(zaInstrReserve, 60); }; window.addEventListener("resize", zaIRf); window.addEventListener("orientationchange", zaIRf); }catch(e){}

let motionAnimFrame = null;
let motionStartTs = 0;
let motionDurationMs = 25000;

function renderMotionBoard(){
const board = document.getElementById("board");
board.style.display = "flex";
board.style.padding = "0";
board.style.minHeight = "280px";
board.style.gridTemplateColumns = "";
board.style.gridTemplateRows = "";
board.innerHTML = `
<div class="motion-board" id="motionBoard">
${currentExercise().sacKind ? sacDecor(currentExercise().sacKind) : ""}
<div class="motion-shape${currentExercise().sacKind ? " sac" : ""}" id="motionShape"></div>
<div class="motion-progress"><div class="motion-progress-fill" id="motionProgressFill"></div></div>
</div>
`;
positionMotionShape(0); zaMotionFitPlan();
}
/* KURAL (göz takip tahtası boyu, 2026-12-18 a; kullanıcı: Samsung tablette dikeyde / yatayda top tahtası çok dar): hareket tahtası (göz takip, sıçrama) bütün kiplerde (Bilişsel Etkinlik, Zihin Adaları, Tüm Oyunlar, Testler) ve her düzende ekranda kalan boşluğu doldurur — tahtanın üstünden ekranın altına (alttaki düğme çubuğu ve güvenli alan payı düşülür); boy, genişliğin 1,25 katını aşmaz, 280 px'ten kısa olmaz; dönünce / boyut değişince yeniden hesaplanır */
function zaMotionFit(){ try{ const mb = document.getElementById("motionBoard"), bd = document.getElementById("board"); if(!mb || !bd || !bd.contains(mb) || !bd.offsetParent) return;
  const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight; let alt = vh;
  document.querySelectorAll(".controls, #gxBar, .gx-bar, #bottomNav").forEach(el => { try{ if(!el.offsetParent) return; const cs = getComputedStyle(el); if(cs.position !== "fixed" && cs.position !== "sticky") return; const r = el.getBoundingClientRect(); if(r.height > 0 && r.top > vh * 0.55 && r.top < alt) alt = r.top; }catch(e){} });
  ["min-height", "height", "flex"].forEach(k => bd.style.removeProperty(k)); bd.style.minHeight = "280px"; const r = bd.getBoundingClientRect(), top = r.top + (window.scrollY || 0) - (window.scrollY || 0);
  const pay = 12 + (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sab")) || 0);
  let h = Math.floor(alt - top - pay); h = Math.min(h, Math.round(r.width * 1.25)); if(h > r.height + 8 && h >= 280){ bd.style.setProperty("min-height", h + "px", "important"); bd.style.setProperty("height", h + "px", "important"); bd.style.setProperty("flex", "0 0 auto", "important"); } }catch(e){} }
let _zaMfT = [];
function zaMotionFitPlan(){ _zaMfT.forEach(clearTimeout); _zaMfT = [0, 120, 450, 1000, 2200].map(ms => setTimeout(zaMotionFit, ms)); }
try{ window.addEventListener("resize", () => { if(document.getElementById("motionBoard")) zaMotionFitPlan(); }); window.addEventListener("orientationchange", () => { if(document.getElementById("motionBoard")) zaMotionFitPlan(); }); }catch(e){}

const EYE_PATTERNS = {
horizontal: (t) => ({ x: 0.5 + 0.42*Math.sin(t*2*Math.PI), y: 0.5 }),
vertical:   (t) => ({ x: 0.5, y: 0.5 + 0.38*Math.sin(t*2*Math.PI) }),
diagonal:   (t) => {
const s = (Math.sin(t*2*Math.PI) + 1) / 2;
return { x: 0.08 + 0.84*s, y: 0.12 + 0.76*s };
},
diagonal2:  (t) => {
const s = (Math.sin(t*2*Math.PI) + 1) / 2;
return { x: 0.92 - 0.84*s, y: 0.12 + 0.76*s };
},
square: (t) => {
const corners = [{x:0.12,y:0.15},{x:0.88,y:0.15},{x:0.88,y:0.85},{x:0.12,y:0.85}];
const p = (((t % 1) + 1) % 1) * 4;
const seg = Math.floor(p) % 4;
const f = p - Math.floor(p);
const a = corners[seg], b = corners[(seg+1) % 4];
return { x: a.x + (b.x-a.x)*f, y: a.y + (b.y-a.y)*f };
},
triangle: (t) => {
const corners = [{x:0.5,y:0.12},{x:0.88,y:0.85},{x:0.12,y:0.85}];
const p = (((t % 1) + 1) % 1) * 3;
const seg = Math.floor(p) % 3;
const f = p - Math.floor(p);
const a = corners[seg], b = corners[(seg+1) % 3];
return { x: a.x + (b.x-a.x)*f, y: a.y + (b.y-a.y)*f };
},
star: (t) => {
const corners = [
{x:0.5,y:0.08},{x:0.6,y:0.362},{x:0.899,y:0.37},{x:0.662,y:0.553},{x:0.747,y:0.84},
{x:0.5,y:0.67},{x:0.253,y:0.84},{x:0.338,y:0.553},{x:0.101,y:0.37},{x:0.4,y:0.362}
];
const n = corners.length;
const p = (((t % 1) + 1) % 1) * n;
const seg = Math.floor(p) % n;
const f = p - Math.floor(p);
const a = corners[seg], b = corners[(seg+1) % n];
return { x: a.x + (b.x-a.x)*f, y: a.y + (b.y-a.y)*f };
},
wave: (t, amp) => ({
x: 0.5 + 0.42*Math.sin(t*2*Math.PI),
y: 0.5 + (amp || 0.06)*Math.sin(t*2*Math.PI*3)
}),
steepWave: (t, amp) => ({
x: 0.5 + (amp || 0.06)*Math.sin(t*2*Math.PI*3),
y: 0.5 + 0.38*Math.sin(t*2*Math.PI)
}),
depth: (t) => ({ x: 0.5, y: 0.5 })
};

const SAC_DWELL_BY_TIER = [1600, 1200, 900];
function sacDwell(){ return Math.round((SAC_DWELL_BY_TIER[currentCombo().t] || 1000) * (isPre() ? 1.3 : 1)); }
const SAC_TWO_POINTS = [{x:0.12, y:0.5}, {x:0.88, y:0.5}];
const SAC_FOUR_POINTS = [{x:0.12, y:0.5}, {x:0.88, y:0.5}, {x:0.5, y:0.13}, {x:0.5, y:0.87}];
function sacTwoPos(elapsedMs){
const i = Math.floor(elapsedMs / sacDwell());
if(currentCombo().t === 2){ const seq = [0, 1, 2, 3]; return SAC_FOUR_POINTS[seq[i % 4]]; }
return SAC_TWO_POINTS[i % 2];
}
/* makeRandomSaccade → zihin-0-ortak.js (yükleme zamanında kullanılıyor) */
const SAC_READ_ROWS = 5;
const SAC_READ_STEPS_BY_TIER = [4, 5, 6];
function sacReadLayout(){
const steps = SAC_READ_STEPS_BY_TIER[currentCombo().t] || 5;
const rows = Array.from({length: SAC_READ_ROWS}, (_, r) => 0.16 + r * (0.68 / (SAC_READ_ROWS - 1)));
const xs = Array.from({length: steps}, (_, k) => 0.1 + k * (0.8 / (steps - 1)));
return { rows, xs, steps };
}
function sacReadPos(elapsedMs){
const L = sacReadLayout();
const step = Math.round(sacDwell() * 0.55);
const rowMs = (L.steps - 1) * step + Math.round(step * 1.6);
const tRow = elapsedMs % (rowMs * SAC_READ_ROWS);
const r = Math.floor(tRow / rowMs), inRow = tRow - r * rowMs;
const k = Math.min(L.steps - 1, Math.floor(inRow / step));
return { x: L.xs[k], y: L.rows[r] };
}
function sacDecor(kind){
if(kind === "two"){
const pts = currentCombo().t === 2 ? SAC_FOUR_POINTS : SAC_TWO_POINTS;
return pts.map(p => `<div class="sac-mark" style="left:${p.x*100}%;top:${p.y*100}%;"></div>`).join("");
}
if(kind === "read"){
const L = sacReadLayout();
return L.rows.map(y => `<div class="sac-line" style="left:7%;width:86%;top:${y*100}%;"></div>`).join("") +
L.rows.map(y => L.xs.map(x => `<div class="sac-mark" style="left:${x*100}%;top:${y*100}%;width:10px;height:10px;border-width:1px;"></div>`).join("")).join("");
}
return "";
}

/* makeJunctionWalker → zihin-0-ortak.js (yükleme zamanında kullanılıyor) */

/* makeCrossBoxWalker → zihin-0-ortak.js (yükleme zamanında kullanılıyor) */


// Göz takibi hızı: okul öncesi her düzeyde daha yavaş; düzeyler arası adımlar dengeli (~%30).
/* KURAL (doğru / yanlış işareti yeniden parlamaz, 2026-11-18): tahta her dokunuşta yeniden çizildiğinde, bir önceki çizimde de doğru (✓) ya da yanlış (✗) işaretli olan öğe parlama / sallanma animasyonunu yeniden oynatmaz — yalnız yeni işaretlenen öğe canlanır. Önceden Kart Eşleştirme'de her dokunuşta ve her yeni eşte, bulunmuş bütün eşlerin ✓ işareti birlikte parlıyor ve dikkati dağıtıyordu; aynı durum birden çok hedefi olan öteki dokunmatik çalışmalarda da vardı. İşaretin kendisi (renk, ✓ / ✗) aynı kalır */
(function(){ const SEL = ".ok, .bad, .pick-ok, .pick-bad";
  const sig = (root, e) => { const p = []; let n = e; while(n && n !== root){ const par = n.parentNode; p.push(par ? Array.prototype.indexOf.call(par.children, n) : 0); n = par; } return p.join(".") + "|" + e.tagName + "|" + (e.classList.contains("ok") || e.classList.contains("pick-ok") ? "ok" : "bad") + "|" + JSON.stringify(e.dataset || {}); };
  const watch = (root) => { if(!root || root.__fbWatch) return; root.__fbWatch = true; let prev = new Map();   /* işaret → ilk göründüğü an */
    const scan = () => { try{ root.querySelectorAll(".fb-still").forEach(e => { if(!e.matches(SEL)) e.classList.remove("fb-still"); });
      const now = new Map(), t = performance.now(); root.querySelectorAll(SEL).forEach(e => { const s = sig(root, e), t0 = prev.has(s) ? prev.get(s) : t; now.set(s, t0);
        if(!e.__fbSeen){ e.__fbSeen = true; if(prev.has(s)){ if(t - t0 > 420) e.classList.add("fb-still"); else e.style.animationDelay = "-" + Math.round(t - t0) + "ms"; } } }); prev = now; }catch(e){} };   /* canlanması süren öğe (ilk 0,4 sn) yeniden çizilirse kaldığı yerden sürer, yarıda kesilmez */
    new MutationObserver(scan).observe(root, { childList:true, subtree:true, attributes:true, attributeFilter:["class"] }); };
  const init = () => { watch(document.getElementById("board")); watch(document.getElementById("placeScreen")); };
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init(); })();

/* KURAL (tahta içeriği boş yeri kullanır, 2026-11-27; kullanıcı isteği — tahtalar yatay ve dikeyde olabilecek en iyi büyüklükte): dokunarak cevaplanan ızgara / tuş tahtalarında (Sondakileri Hatırla, Değişeni Bul, renk ve şekil sıraları, Simon, Sırayla Geçenler, Sıraya Koy, Kim Söyledi?, Market Listesi) oyun alanı çalışırken tahtada kalan boş yere göre orantılı büyür (en çok 1,7 kat); en ve boy birlikte büyür, tahtanın dışına taşmaz, sayfa kaymaz. Dikey ve yatayda aynı kural işler; her çizimde yeniden hesaplanır */
/* KURAL (dokunma hedefleri boş yeri kullanır, 2026-11-28; kullanıcı isteği — görseller ve düğmeler olabilecek en iyi büyüklük ve seçilebilirlikte): aynı büyütme, yalnız dokunarak cevaplanan öteki tahtalara da uygulanır — Köstebek Yakala, Kayan Yapboz, Hatayı Bul, Simetriyi Tamamla, Resimleri Grupla, Zihni'nin Eşyaları, Resimli Sudoku, Ses Dizisi Belleği, Ne Eksik?, Resimli Dinleme Aralığı, duyulan / görülen diziler (Duyduğun Sırayla Dokun, Duyduklarını Bul, Bunu Gördün mü?, Yönerge İzle), soru tahtaları (uyaran + seçenek). Parmakla çizilen / sürüklenen tahtalar (Kayıp Anahtar, Bloklarla Desen, Resimleri Sırala) ve tek düğmeli zamanlama tahtaları (Ritim Tekrarı, Zaman Tahmini) büyütülmez: oralarda konum hesabı ve tepki süresi ölçülür */
const ZA_GROW_KINDS = new Set(["running", "chg", "smn", "face", "porder", "seqw", "who", "market", "mol", "slide", "ferr", "spic", "bag", "sdk", "tone", "miss", "span-touch", "quiz", "picseq", "hear", "recog", "dir", "sym", "corsi"]);
/* KURAL (arama satırları boş yüksekliği kullanır, 2026-11-28; kullanıcı isteği): Harf Arama ve Benzer Semboller'de kutuların eni tahtanın enine göre zaten en büyük boydadır; çalışırken tahtada boş yükseklik kalıyorsa kutular (hedef, seçenekler, YOK) boyuna uzar — en çok 1,4 kat. Satırlar birbirinden uzaklaşır, yanlış satıra dokunma azalır. Dikey ve yatayda aynı kural işler; tahta taşmaz, sayfa kaymaz */
function zaSearchGrow(bd, sl, limit){ const its = sl.querySelectorAll(".srh-item, .srh-no, .srh-target"); if(!its.length) return; const c0 = parseFloat(sl.querySelector(".srh-item").style.width) || 0; if(!(c0 > 0)) return;
  its.forEach(e => { if(e.dataset.zg){ e.style.height = c0 + "px"; delete e.dataset.zg; } }); if(sl.dataset.zk){ sl.style.zoom = ""; delete sl.dataset.zk; }
  if(zaShrinkOk(bd)){ const h = sl.getBoundingClientRect().height; if(h > limit - 2){ const k = Math.floor((limit - 4) / h * 100) / 100; if(k >= 0.55){ sl.style.zoom = String(k); sl.dataset.zk = "1"; bd.dataset.zs = zaExId(); } return; } }
  if(!timerRunning) return; const cols = Math.max(1, getComputedStyle(sl).gridTemplateColumns.split(" ").filter(Boolean).length), pc = Math.ceil(sl.querySelectorAll(".srh-row").length / cols);
  const add = Math.min(Math.floor((limit - sl.getBoundingClientRect().height - 6) / Math.max(1, pc)), Math.round(c0 * 0.4));
  if(add >= 4) its.forEach(e => { e.style.height = (c0 + add) + "px"; e.dataset.zg = "1"; }); }
/* KURAL (yatayda tahta yazısı yana geçer, 2026-11-28; kullanıcı isteği — yatayda kare tahtalar): yatay telefonda oyun alanı boydan sınırlıysa (kare ızgaralar: Corsi, Köstebek Yakala, Simetriyi Tamamla, Renk Simon…) ve yanında en az 120 px boş yer varsa, tahtanın üstündeki açıklama yazısı ve ilerleme noktaları oyun alanının soluna geçer; kazanılan yükseklikle oyun alanı büyür. Yanda yer yoksa ya da kazanç yoksa yazı üstte kalır. Yazı yeniden yazılmaz, yalnız yeri değişir; dikeyde yazı hep üsttedir */
function zaSideInfo(w, on, sw, lf){ const inf = w.querySelector(":scope > .wm-info"), dt = w.querySelector(":scope > .wm-dots"); w.classList.toggle("za-side", !!on); if(!on && w.dataset.zy){ w.style.paddingLeft = ""; delete w.dataset.zy; }   /* yatayda küçültme yerine yan düzen kuralı: sığdırmanın açtığı sol boşluk yan düzenle birlikte kalkar */ [inf, dt].forEach(e => { if(e){ e.style.width = on ? sw + "px" : ""; e.style.left = on ? (lf || 0) + "px" : ""; e.style.top = ""; } }); if(on && inf && dt) dt.style.top = "calc(50% + " + Math.round(inf.offsetHeight / 2 + 8) + "px)"; }
/* KURAL (kısa ekranda tahta küçülerek sığar, 2026-11-28; kullanıcı kararı — tahta tamamı ekranda görünür, içi kaymaz): dikeyde çalışırken tahta ekrana sığmıyor ve öteki sığdırma adımları (yeniden çizim, sıkı düzen) yetmiyorsa — tahta içinde kaydırmaya düşülecekse — tahtanın içeriği taşan kadar küçültülür: az taşmada yalnız oyun alanı (en çok % 28; düğmeler tam boy kalır), çok taşmada bütün içerik birlikte (en çok % 40), tahtanın içi kaymaz. Daha fazlası gerekiyorsa küçültülmez, eskisi gibi tahta içinde kayar. Karar çalışma boyunca kalır (gidip gelme olmaz). Oyunlarda başlamadan önce ve Bitir'den sonra da (tahta ekrana sığdırılmışken) aynı kural işler. Simetriyi Tamamla'da "hücre ~40 px kalsın, gerekirse kayar" notunun yerini alır: kısa telefonda hücre küçülür, tahta kaymaz. Parmağın yeri ölçülen tahtalar (ZA_NOZOOM_KINDS), yazı / liste tahtaları ve yazı kutulu tahtalar kapsam dışıdır */
const ZA_NOZOOM_KINDS = new Set(["keys", "ctc", "ftrace", "fsort"]);
/* KURAL (bütün dokunma tahtaları boş yeri kullanır, 2026-12-08 c; kullanıcı isteği — "resimler yatayda hala uygun büyüklükte değil… Tüm çalışmaları kontrol et"): "tahta içeriği boş yeri kullanır" büyütmesi artık yalnız sayılı türlerde değil, dokunarak cevaplanan BÜTÜN kendi çizen tahtalarda işler (Çiftini Bul, Sayı Aralığı, Ters Vuruş, Raf Belleği, Renkli Kartlar, Nokta Sayma, Yön Belleği, Sahne Belleği…); dikey ve yatayda, çalışırken, en çok 1,7 kat, tahtanın dışına taşmadan. Parmakla çizilen / sürüklenen / izlenen, hareketli hedefli ve tepki süresi ölçülen tek düğmeli tahtalar (ZA_NOGROW_KINDS ve El–Göz'ün bütün türleri) eskisi gibi büyütülmez */
const ZA_NOGROW_KINDS = new Set(["blk", "draw", "dfl", "pbld", "parr", "szwrite", "sbuild", "chase", "per", "mot", "dual", "cups", "statue", "hold", "time", "rhy", "vig", "stop", "rdd", "ipiz", "maze", "flu", "msg", "mmath"]);
function zaGrowKind(k){ return !!k && (ZA_GROW_KINDS.has(k) || (!ZA_NOGROW_KINDS.has(k) && !ZA_NOZOOM_KINDS.has(k) && !/^el/.test(k))); }   /* 2026-12-01: Kendi Kümeni Kur da küçültülmez — kart 40 px'ten küçülmez, çok kısa ekranda (iPhone SE dikey) tahta kayar (kural 21-b) */   /* parmağın yeri ölçülen tahtalar (Kayıp Anahtar çizimi, sepetle yakalama, parmakla izleme): büyütme / küçültme uygulanmaz */
function zaShrinkWhole(bd, c){ try{ if(!c || !zaShrinkOk(bd) || c.classList.contains("cell") || [...bd.children].filter(e => e.offsetHeight > 0).length !== 1 || c.querySelector("input, textarea, .aud-list, .name-cell")) return false;   /* yalnız tek sargılı tahtalar: hücre hücre dizilen yazı tahtaları ve yazı kutulu tahtalar küçültülmez */ const ex = typeof currentExercise === "function" ? currentExercise() : null, st = typeof mtState !== "undefined" ? mtState : null; if(ex && ex.isMt && st && ZA_NOZOOM_KINDS.has(st.kind)) return false;
  const h = c.getBoundingClientRect().height, limit = zaBoardLimit(bd); if(!(h > limit - 2)) return false; const inf = c.querySelector(":scope > .wm-info"), ih = inf && inf.textContent.trim() ? inf.offsetHeight : 0;   let enAz = timerRunning ? 0.6 : 0.4;
  if(timerRunning && c.matches(".aud-list")){ let dk = 1e9; c.querySelectorAll("button, [role='button']").forEach(e => { const r = e.getBoundingClientRect(); if(r.width > 1 && r.height > 1) dk = Math.min(dk, r.width, r.height); }); if(dk < 1e9) enAz = Math.max(enAz, 40 / dk); }   /* KURAL (uzman listesi düğmesi 40 px'in altına inmez, 2026-12-15; görüntü albümü — Uydurma Kelime Tekrarı'nda 🔊 düğmeleri %67 küçültmeyle 35 px'e iniyordu): uzmanın okuduğu satır listesinde (aud-list) çalışırken en küçük düğme küçültmeden sonra 40 px'ten küçük kalacaksa tahta küçültülmez, tahtanın içinde kayar (uzun uzman listeleri gibi) */   /* başlamadan önce tahta yalnız ön izlemedir (dokunulmaz): daha çok küçültülebilir, Başlat'ta büyür */
  let k = Math.floor((limit - 4 - ih) / Math.max(1, h - ih) * 100) / 100, yazi = ih > 0 && k >= enAz; if(!yazi) k = Math.floor((limit - 4) / h * 100) / 100;   /* açıklama yazısı küçültülmez (okunur kalır): yer yetiyorsa yalnız geri kalan içerik küçülür */
  if(k < enAz) return false; c.style.zoom = String(k); c.dataset.zw = "1"; if(!c.style.marginLeft && !c.style.marginRight){ c.style.marginLeft = "auto"; c.style.marginRight = "auto"; c.dataset.zm = "1"; }   /* eni sabit sargı küçülünce sola yaslanmaz, ortada durur */ if(yazi){ inf.style.zoom = (1 / k).toFixed(3); inf.dataset.zi = "1"; }   /* KURAL (küçültme gereğinden fazla olmaz, 2026-12-11 d; tam tarama bulgusu): oran, içeriğin küçültülmemiş boyundan hesaplanır; ama içerik küçülünce satırlar genişler, yazı daha az satıra iner ve içerik hesaplanandan kısa kalır (Önce–Sonra Cümleleri: tahtanın 543 px'lik yerinin 321'ini kullanıyordu). Bu yüzden oran, içerik tahtaya sığdığı sürece %2'lik adımlarla yeniden büyütülür — yazılar ve düğmeler sığabilecek en büyük boyda kalır */ try{ let kk = k; for(let g = 0; g < 30 && kk < 1; g++){ const nk = Math.min(1, +(kk + 0.02).toFixed(2)); c.style.zoom = String(nk); if(yazi) inf.style.zoom = (1 / nk).toFixed(3); if(c.getBoundingClientRect().height > limit - 4){ c.style.zoom = String(kk); if(yazi) inf.style.zoom = (1 / kk).toFixed(3); break; } kk = nk; } }catch(e){} bd.dataset.zs = zaExId(); return true; }catch(e){ return false; } }
function zaFitActive(){ try{ return !!timerRunning || (!landscapeMQ.matches && typeof gameMode !== "undefined" && !!gameMode && document.documentElement.classList.contains("run-focus")); }catch(e){ return false; } }   /* oyunlarda başlamadan önce de (tahta ekrana sığdırılmışken) geçerlidir */
function zaExId(){ try{ const ex = currentExercise(); return "x:" + ((ex && ex.id) || ""); }catch(e){ return "x:"; } }   /* küçültme kararı o oyuna aittir: başka oyuna geçince geçersizdir */
function zaShrinkOk(bd){ return zaFitActive() && !landscapeMQ.matches && (bd.dataset.rfs === "1" || bd.dataset.zs === zaExId()); }
function zaBoardLimit(bd){ const cs = getComputedStyle(bd), pad = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0), brd = (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0); return landscapeMQ.matches ? bd.clientHeight - pad : ((document.documentElement.classList.contains("run-focus") && window._rfMax) ? window._rfMax : Math.floor(window.innerHeight - bd.getBoundingClientRect().top - 12)) - pad - brd; }
/* KURAL (dikeyde dokunma düğmeleri boyuna uzar, 2026-11-28; kullanıcı isteği — tahtalar olabilecek en iyi büyüklük ve seçilebilirlikte): dikeyde çalışırken tahtanın eni dolu, boyu boşsa (yazılı seçenekli sorular, Doğru / Saçma, AYNI / FARKLI, DOKUN, yön okları, sözcük kartları) yazılı seçenekler ve cevap düğmeleri boş yüksekliği kullanarak boyuna uzar: satır başına en çok % 45, en çok 96 px. Resimli / çizimli kartlar uzatılmaz (kare kalır); büyütülmüş ya da küçültülmüş oyun alanının içindekilere dokunulmaz; tahta taşmaz. Bitir'de eski boya döner. Yatayda yükseklik zaten dolu olduğu için işlemez */
function zaTallReset(w){ w.querySelectorAll("[data-zh]").forEach(e => { e.style.minHeight = e.dataset.zhm || ""; e.style.height = e.dataset.zhh || ""; delete e.dataset.zh; delete e.dataset.zhm; delete e.dataset.zhh; }); }
function zaTallTargets(bd, w, frac){ try{ const free = (zaBoardLimit(bd) - w.getBoundingClientRect().height - 8) * (frac || 1); if(free < 24) return;
  const resimli = !!w.querySelector("[data-mt] img, .wm-pic img");   /* KURAL (resimli seçenek varken yardımcı düğme uzamaz, 2026-12-22 w; kullanıcı isteği — "küçük resimler"): Aynı Sesle Başlayanı Bul'da "Adları dinle" ve "Bitti" düğmeleri 64 – 93 px'e uzarken resimler sığdırma ölçeğiyle 47 px'e (iPhone 13 / SE) iniyordu. Dokunulacak resim bulunan tahtada yazılı yardımcı düğmeler (.wm-btn) uzatılmaz; boş yer resimlere kalır */
  const T = [...w.querySelectorAll(".wm-pic, .ch-btn, .wm-btn")].filter(e => { if(e.dataset.zh || e.closest("[data-zg], [data-zk]") || e.querySelector("img, canvas, input")) return false; if(resimli && e.classList.contains("wm-btn")) return false; const h = e.offsetHeight, bw = e.offsetWidth; if([...e.querySelectorAll("svg")].some(v => !v.closest(".emo-ic") && v.getBoundingClientRect().height > h * 0.6)) return false;   /* küçük simge (hoparlör, el) engel değil; çizimli kart uzatılmaz */   /* KURAL (ok düğmeleri de boyuna uzar, 2026-12-22 u; tam denetim bulgusu — istek22g: Ortadakinin Yönü’nde ok düğmeleri dikeyde 62 px kalıyordu, en az 80 olmalı): 16 Aralık’ta oklar yazı karakterinden çizgi simgeye çevrilip büyütülünce (39 px) simge düğmenin %60’ını aşıyor, düğme “çizimli kart” sayılıp uzatılmıyordu; yazı yerine konan simgeler (.emo-ic) çizim sayılmaz */ return h >= 28 && h <= 90 && (!e.classList.contains("wm-pic") || bw >= h * 1.5); });
  if(!T.length) return; const rows = new Map(); T.forEach(e => { const t = Math.round(e.getBoundingClientRect().top / 6); if(!rows.has(t)) rows.set(t, []); rows.get(t).push(e); });
  const per = Math.floor(free / rows.size); if(per < 6) return;
  rows.forEach(L => { const h = Math.max(...L.map(e => e.offsetHeight)), add = Math.min(per, Math.round(h * 0.45), Math.max(0, 96 - h)); if(add < 6) return;
    L.forEach(e => { e.dataset.zhm = e.style.minHeight || ""; e.dataset.zhh = e.style.height || ""; e.dataset.zh = "1"; e.style.minHeight = (h + add) + "px"; if(e.offsetHeight < h + add - 1) e.style.height = (h + add) + "px"; }); }); }catch(e){} }
/* KURAL (gösterim kartı boş yeri kullanır, 2026-11-28; kullanıcı isteği): kendi tahtasını çizen tek uyaranlı çalışmalarda (Yüzler Tek Tek, Aynı mı?, Ortadakinin Yönü…) dokunulmayan uyaran kartı, dikeyde çalışırken tahtada boş yer varsa büyür (en çok 1,7 kat; en ve boy sınırı içinde); cevap düğmeleri önce boyuna uzar, kart kalan yeri kullanır */
const ZA_DOKUNULUR = "[data-mt], [data-o], [data-i], button, .ch-btn, .wm-btn, .wm-pic, input, textarea, .aud-list";
/* KURAL (bütün dokunma tahtaları boş yeri kullanır, 2026-12-08 c): kart eşleştirme tahtaları (Renge / Şekle / Büyüklüğe göre Eşleştir…) da çalışırken tahtadaki boş yere göre bütün içeriğiyle orantılı büyür (en çok 1,7 kat); tahtanın dışına taşmaz */
function zaGrowWhole(bd, c0){ try{ const limit = zaBoardLimit(bd), cs = getComputedStyle(bd), aw = bd.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0) - 4; let L = 1e9, R = -1e9; c0.querySelectorAll("button, img, svg, [data-o], [data-i], [class*=card], [class*=pill]").forEach(e => { if(e.parentElement.closest("svg")) return; const q = e.getBoundingClientRect(); if(q.width > 4){ L = Math.min(L, q.left); R = Math.max(R, q.right); } }); const cw = R - L, h = c0.getBoundingClientRect().height; if(!(cw > 40) || !(h > 40)) return false;
  const k = Math.min(aw / cw, (limit - 6) / h, 1.7); if(k < 1.08) return false; let kz = Math.floor(k * 100) / 100; const put = (z) => { c0.style.zoom = String(z); c0.style.width = (100 / z).toFixed(2) + "%"; }; c0.style.marginLeft = "auto"; c0.style.marginRight = "auto"; c0.dataset.zgw = "1"; const B = bd.getBoundingClientRect(), bad = () => bd.scrollHeight > bd.clientHeight + 2 || [...c0.querySelectorAll("*")].some(e => { const q = e.getBoundingClientRect(); return q.width >= 12 && (q.right > B.right - 1 || q.left < B.left + 1 || q.bottom > B.bottom - 1); }); put(kz); while(bad() && kz > 1.08){ kz = Math.round((kz - 0.05) * 100) / 100; put(kz); } if(bad()){ c0.style.zoom = ""; c0.style.width = ""; c0.style.marginLeft = ""; c0.style.marginRight = ""; delete c0.dataset.zgw; return false; } return true; }catch(e){ return false; } }
function zaBoardGrow(){ try{ zaBoardGrowCore(); }finally{ try{ if(landscapeMQ.matches) zaFitBoardContent(); }catch(e){} } }
function zaBoardGrowCore(){ try{ const bd = document.getElementById("board"); if(!bd) return; if(bd.dataset.zs && (!zaFitActive() || bd.dataset.zs !== zaExId())) delete bd.dataset.zs; const c0 = bd.firstElementChild; if(c0 && c0.dataset.zw){ c0.style.zoom = ""; delete c0.dataset.zw; if(c0.dataset.zm){ c0.style.marginLeft = ""; c0.style.marginRight = ""; delete c0.dataset.zm; } const zi = c0.querySelector(":scope > [data-zi]"); if(zi){ zi.style.zoom = ""; delete zi.dataset.zi; } } if(c0 && c0.dataset.zgw){ c0.style.zoom = ""; c0.style.width = ""; c0.style.marginLeft = ""; c0.style.marginRight = ""; delete c0.dataset.zgw; } const sl = bd.querySelector(":scope > .srh-list"); if(sl){ zaSearchGrow(bd, sl, zaBoardLimit(bd)); return; } const w = bd.querySelector(":scope > .wm-wrap"); if(!w){ if(c0 && c0.classList.contains("srt-wrap") && timerRunning && zaGrowWhole(bd, c0)) return; zaShrinkWhole(bd, c0); return; } const st = typeof mtState !== "undefined" ? mtState : null;
  zaSideInfo(w, false); if(w.classList.contains("za-scaled")){ w.style.transform = ""; w.style.marginBottom = ""; w.classList.remove("za-scaled"); }   /* ölçüm küçültülmemiş tahtada yapılır; yatayda sığdırma en sonda yeniden uygulanır (zaBoardGrow) */
  if(w.classList.contains("za-yd")){ w.querySelectorAll("[data-zyb]").forEach(e => { e.style.zoom = ""; e.style.width = ""; delete e.dataset.zyb; }); w.style.minHeight = ""; }   /* yatay tahta düzeni: ölçüm büyütülmemiş gövdede yapılır; büyütme zaFitBoardContent'te yeniden uygulanır */
  const kids = [...w.children].filter(e => !e.classList.contains("wm-info") && !e.classList.contains("wm-dots"));
  kids.forEach(e => { if(e.dataset.zg || e.dataset.zk){ e.style.zoom = ""; delete e.dataset.zg; delete e.dataset.zk; } });   /* zg: büyütme, zk: küçültme (yalnız oyun alanı), zw: küçültme (bütün içerik) */
  zaTallReset(w); if(w.dataset.zmh){ w.style.minHeight = ""; delete w.dataset.zmh; }
  const ex = typeof currentExercise === "function" ? currentExercise() : null; const mt = !!(ex && ((ex.isMt && st && zaGrowKind(st.kind)) || ex.isSort || ex.isWm)), rt = !!(w.querySelector(":scope > .rt-pal") || (ex && ex.isRt && !ex.isMt)), noz = !!(ex && ex.isMt && st && ZA_NOZOOM_KINDS.has(st.kind)), sh = zaShrinkOk(bd) && !noz, tall = !!timerRunning && !landscapeMQ.matches && !noz;   /* renk / şekil sıraları kendi tahtasını çizer (mtState onlara ait değildir): paletinden tanınır */
  if(!(mt || rt || sh || tall) || !(timerRunning || sh)) return;
  let g = null, ga = 0; kids.forEach(e => { const r = e.getBoundingClientRect(); if(r.height > 40 && r.width * r.height > ga){ ga = r.width * r.height; g = e; } }); if(!g || g.querySelector("input, textarea, .aud-list")){ if(sh) zaShrinkWhole(bd, w); else if(tall && !w.querySelector("input, textarea, .aud-list")) zaTallTargets(bd, w, 1); return; }
  const dsp = tall && !mt && !rt && !(ex && ex.isMt) && !g.matches(ZA_DOKUNULUR) && !g.querySelector(ZA_DOKUNULUR), limit = zaBoardLimit(bd);
  if(dsp && !sh) zaTallTargets(bd, w, 0.4);   /* gösterim kartlı tahtada önce düğmeler uzar, kart kalan yeri alır */
  const gr = g.getBoundingClientRect(), wr = w.getBoundingClientRect();
  const rest = wr.height - gr.height, kOf = (r) => Math.min(w.clientWidth / gr.width, (limit - r - 6) / gr.height, 1.7); let k = kOf(rest);
  if(landscapeMQ.matches && timerRunning){ const inf = w.querySelector(":scope > .wm-info"), dt = w.querySelector(":scope > .wm-dots"), gap = parseFloat(getComputedStyle(w).rowGap) || 12; const cost = (inf && inf.offsetHeight > 0 ? inf.offsetHeight + gap : 0) + (dt && dt.offsetHeight > 0 ? dt.offsetHeight + gap : 0);
    if(inf && inf.textContent.trim() && cost > 0 && !w.classList.contains("za-yd")){   /* yatay tahta düzeninde soru yazısı üst başlıkta kalır, yana alınmaz */ const k1 = Math.min(kOf(rest - cost), (w.clientWidth - 2 * 136) / gr.width), room = (w.clientWidth - gr.width * Math.max(1, k1)) / 2 - 16, sw = Math.floor(Math.min(240, room));   /* yazı kutusu oyun alanının hemen solunda durur (en çok 240 px); dar ekranda oyun alanı, iki yanında 120 px'lik yazı yeri kalacak kadar büyür */
      if(k1 - k >= 0.06 && sw >= 120){ zaSideInfo(w, true, sw, Math.max(0, Math.floor(room - sw))); if(inf.offsetHeight + (dt ? dt.offsetHeight + 8 : 0) <= limit - 12) k = k1; else zaSideInfo(w, false); } } }
  try{ const im = [...w.querySelectorAll(".ch-btn img")].filter(e => !g.contains(e)).map(e => e.getBoundingClientRect().height).filter(x => x > 0); if(im.length){ const kMax = Math.max(...im) * 3.2 / gr.height; if(kMax < k) k = Math.max(1, kMax); } }catch(e){}   /* seçenek resimleri orantılı kuralı: gösterim kartı, seçenek resminin 3,2 katından fazla büyümez */
  /* KURAL (büyütme eşiğinde gidip gelmez, 2026-12-22 v; tam denetim bulgusu — Kelime–Resim, Parçaları Birleştir, Aynı mı? yatayda tahta ara ara bir-iki kare 13 – 50 px büyüyüp küçülüyordu): büyütme katsayısı tam eşikte (1,08) kalan tahtalarda ölçüm yarım piksel oynadıkça her çağrıda bir büyütülüp bir büyütülmüyordu. Aynı oyunda (aynı yön, aynı en) son karar hatırlanır: büyütülmüş tahta katsayı 1,05'in altına inmedikçe ve ölçü 0,03'ten fazla değişmedikçe aynı ölçüde kalır; büyütülmemiş tahta katsayı 1,11'i geçmedikçe büyütülmez */
  const zOk = (mt || rt || dsp) && timerRunning, zKey = zaExId() + (landscapeMQ.matches ? "L" : "P") + window.innerWidth + "|" + (st && ex && ex.isMt ? st.kind : ""), zs = zOk && window.__zaZg && window.__zaZg.key === zKey ? window.__zaZg : null; let zY = Math.floor(k * 100) / 100, zB = k >= 1.08;
  if(zs){ if(zs.z && k >= 1.05 && Math.abs(zY - zs.z) <= 0.03){ zY = zs.z; zB = true; } else if(!zs.z && k < 1.11) zB = false; }
  /* KURAL (aynı soruda büyütme artmaz, 2026-12-22 w; kullanıcı isteği — "tahtalar boy değiştirmesin"; 18 Kasım "resim tur boyunca aynı boy" kuralı): Hikâyeyi Sırala'da bir resim yerine konunca kalan resimler 168 → 250 px büyüyor, sonuncu kalınca yine 168'e iniyordu (yer açıldıkça büyütme artıyordu). Aynı sorunun aynı aşamasında dokunulacak öğeler AZALDIKÇA büyütme, öğelerin hepsi dururkenki ölçüsünü aşmaz ve dikeyde tahta kutusu kısalmaz; öğe sayısı değişmeyen sorularda ölçüm eskisi gibidir; yeni soru ya da yeni aşama yeniden ölçülür */
  const zTur = st && ex && ex.isMt ? (st.ti + "|" + st.phase) : null, zSay = zTur != null ? w.querySelectorAll("[data-mt]").length : 0, zTam = zs && zTur != null && zs.tur === zTur && zs.nMax != null && zSay < zs.nMax ? zs : null;
  if(zTam && zB && zY > zTam.zAt){ if(zTam.zAt >= 1.08) zY = zTam.zAt; else zB = false; }
  if(zOk) window.__zaZg = { key: zKey, z: zB ? zY : 0, tur: zTur, nMax: zTam ? zTam.nMax : zSay, zAt: zTam ? zTam.zAt : (zB ? zY : 0), hAt: zTam ? zTam.hAt : null };
  if(zB && zOk){ g.style.zoom = String(zY); g.dataset.zg = "1"; if(tall && !dsp) zaTallTargets(bd, w, 1); }
  else if(tall && k >= 0.985 && !bd.dataset.zs){ if(!dsp) zaTallTargets(bd, w, 1); }
  else if(sh && k < 0.985){ if(k >= 0.72){ g.style.zoom = String(Math.floor(k * 100) / 100); g.dataset.zk = "1"; bd.dataset.zs = zaExId(); } else zaShrinkWhole(bd, w); }   /* az taşmada yalnız oyun alanı küçülür (düğmeler tam boy kalır); çok taşmada tahtanın bütün içeriği birlikte küçülür */
  try{ const zg = window.__zaZg; if(zOk && zTur != null && !landscapeMQ.matches && zg && zg.key === zKey && zg.tur === zTur){ const hh = Math.round(w.getBoundingClientRect().height); if(!zTam) zg.hAt = hh; else if(zg.hAt && hh < zg.hAt - 1){ w.style.minHeight = zg.hAt + "px"; w.dataset.zmh = "1"; } } }catch(e){}   /* aynı soruda büyütme artmaz kuralı: öğe azaldıkça tahta kutusu da kısalmaz (dikeyde ilk boyunda kalır) */ }catch(e){} }
/* KURAL (alanlı tahta kaymaz, 2026-11-29; kullanıcı bildirimi — Kenardan Gelen'de yıldıza basacakken tahta oynuyordu): ortada noktalı alan çizen tahtalarda (Kenardan Gelen, Noktaya Bak) alanın üstündeki yazı iki satıra inince içerik tahtadan taşıyor, tahta parmakla kayıyordu. Çizimden sonra tahta taşıyorsa alan taşma kadar kısalır (en az 160 px); tahta kaymaz, yazı kesilmez. Yıldızın yeri alanın yüzdesiyle verildiği için yerleşim bozulmaz */
function zaAreaFit(){ try{ const bd = document.getElementById("board"); if(!bd) return; const a = bd.querySelector("[data-zarea]"); if(!a) return; for(let i = 0; i < 2; i++){ const over = bd.scrollHeight - bd.clientHeight; if(over <= 0) break; a.style.height = Math.max(160, a.offsetHeight - over - 2) + "px"; } if(bd.scrollTop) bd.scrollTop = 0; }catch(e){} }
(function(){ const f = renderMtBoard; renderMtBoard = function(){ const r = f.apply(this, arguments); try{ zaBoardGrow(); }catch(e){} try{ zaAreaFit(); }catch(e){} return r; }; window.addEventListener("resize", () => { try{ requestAnimationFrame(zaBoardGrow); }catch(e){} });
  /* kendi çizim işlevi olan türlerde (renk / şekil sıraları) tahta yeniden kurulunca bir sonraki karede uygulanır; yalnız öğe ekleme / çıkarma izlenir (stil değişikliği izlenmez: döngü olmaz) */
/* KURAL (tahta her soruda oynamaz, 2026-12-21 r; kullanıcı: “Hızlı seç oyununda sayfa ileri geri yapıyor oynuyor”): tahtadaki emoji işaretleri (düğmelerdeki simgeler) çizimin hemen ardından, boyamadan önce resme çevrilir — önceden bir kare sonra çevriliyordu; o bir karede düğmeler kısa, gösterim kartı 1,5 kat büyük ölçülüp çiziliyor, sonraki karede geri küçülüyordu (her soruda tahta bir büyüyüp bir küçülüyordu) */
/* KURAL (tahta her soruda oynamaz · resimler, 2026-12-21 r): yeni sorunun resimleri henüz açılmamışken (ilk karede) tahta olduğundan dar ölçülür ve oyun alanı bir kare fazla büyütülüp geri küçülürdü (ör. Hikâyenin Sonu yatayda 1,46 kat). Resimler eksikken büyütme, aynı oyunda son kararlı ölçüyü aşamaz; resimler açılınca ölçüm yenilenir */
/* KURAL (tahta her soruda oynamaz · sığdırma boyamadan önce, 2026-12-21 u; tam denetim bulgusu — Aynı mı? dikeyde her soruda tahta bir kare 105 px uzun çiziliyor, Çift Özellikli Tablo, Parçadan Bütüne ve Kelime–Resim’de de aynı): çalışma sürerken ekrana sığdırma (runFocusFit: sınır + küçültme adımları) yeni soru çizildiği anda, boyamadan önce uygulanır — önceden bir sonraki karede uygulanıyor, soru bir kare küçültülmemiş (uzun) hâliyle görünüp sonra küçülüyordu. “Küçültme yalnız o soru için geçerlidir” kuralı (tahta ölçeği, 2026-11-06) değişmez */
function zaFitHemen(bd){ if(window.__TANI_NOFIT || !document.documentElement.classList.contains("run-focus") || typeof runFocusFit !== "function") return; for(let i = 0; i < 8; i++){ const c0 = bd.firstElementChild; runFocusFit(); if(bd.firstElementChild === c0) break; try{ zaBoardEmoji(bd); }catch(e){} try{ zaBoardGrow(); }catch(e){} } }
function zaBoardSakin(bd, sonKare){ try{ zaFitHemen(bd); }catch(e){}   /* 2026-12-22 v: sonraki kare geçişinde de (zaBoardGrow yeniden büyütünce) sığdırma aynı karede — Parçaları Birleştir yatayda ara ara iki kare büyük görünüp küçülüyordu */ try{ if(document.documentElement.classList.contains("run-focus") && bd.dataset.rf !== "1" && window._rfMax && bd.getBoundingClientRect().height > window._rfMax + 2) bd.dataset.rf = "1"; }catch(e){}   /* ekrana sığdırma sınırı (data-rf) yeni soruda bir kare geç konuyordu: tahta bir kare 9 px uzayıp geri geliyordu (Hangi Parça Uyar?, Kaç Küp Var?) — sınır boyamadan önce konur */
  try{ const g = bd.querySelector(":scope > .wm-wrap > [data-zg]"), z = g ? (parseFloat(g.style.zoom) || 1) : 1, key = zaExId() + (landscapeMQ.matches ? "L" : "P") + window.innerWidth + "|" + ((typeof mtState !== "undefined" && mtState && mtState.phase) || "");   /* 2026-12-22 w: son kararlı ölçü aşamaya göre tutulur — izleme aşamasının ölçüsü (büyütmesiz) sıralama aşamasının ilk çizimini küçük bırakıyor, ilk dokunuşta resimler büyüyordu (Hikâyeyi Sırala, tablet: 330 → 360) */ const eksik = [...bd.querySelectorAll("img")].some(i => !i.complete || !i.naturalWidth);
  if(!eksik){ if(sonKare) window.__zaZk = { key, z }; return; } const s = window.__zaZk; if(g && s && s.key === key && z > s.z + 0.04){ if(s.z > 1.001) g.style.zoom = String(s.z); else { g.style.zoom = ""; delete g.dataset.zg; } } }catch(e){} }
function zaBoardEmoji(bd){ if(typeof emojiFix === "function"){ emojiFix(bd); if(typeof emojiStrip === "function") emojiStrip(bd); } }
  const kur = () => { const bd = document.getElementById("board"); if(!bd || !window.MutationObserver) return; let bek = false; let bek2 = false; new MutationObserver((rs, ob) => { if(bek) return; bek = true; try{ zaBoardEmoji(bd); }catch(e){} try{ zaBoardGrow(); zaBoardSakin(bd, false); }catch(e){} try{ ob.takeRecords(); }catch(e){} bek = false; if(!bek2){ bek2 = true; requestAnimationFrame(() => { bek2 = false; zaBoardGrow(); zaBoardSakin(bd, true); }); } }).observe(bd, { childList:true, subtree:true }); let yuk = false; bd.addEventListener("load", (e) => { try{ if(e.target && e.target.tagName === "IMG" && !yuk){ yuk = true; requestAnimationFrame(() => { yuk = false; try{ zaBoardGrow(); zaBoardSakin(bd, true); }catch(x){} }); } }catch(x){} }, true);   /* KURAL (tahta bir kare küçülmez, 2026-12-06; kullanıcı bildirimi — "ekran küçülüp büyüyor"): kendi çizen türlerde büyütme bir sonraki karede değil, çizimin hemen ardından (boyamadan önce) uygulanır — her denemede tahta bir kare küçülüp geri gelmez (Yüzler Tek Tek, Bağlamlı Tepki, Aynı mı?) */ new MutationObserver(() => requestAnimationFrame(zaBoardGrow)).observe(bd, { attributes:true, attributeFilter:["data-rfs"] });   /* tahta "içi kayar" durumuna düşünce küçültme denenir */ };
  /* çalışma başlayınca / bitince (html sınıfı değişir: board-run, run-focus) tahta yeniden çizilmese de boy yeniden hesaplanır — arama tahtası başlarken yeniden çizilmez */
  try{ if(window.MutationObserver) new MutationObserver(() => { try{ zaBoardGrow(); }catch(e){} setTimeout(zaBoardGrow, 60); setTimeout(zaBoardGrow, 320); }).observe(document.documentElement, { attributes:true, attributeFilter:["class"] }); }catch(e){}
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", kur); else kur(); })();


/* KURAL (Başlat'tan önce örnek tahta, 2026-12-06; kullanıcı kararı — "okunanın anlamlanması için çalışma görseli etkinlik tahtasında hazır olsun"; seçim: örnek tahta): sayfa açılınca yönerge okunurken tahtada yalnız "Başlat'a bas" yazısı değil, oyunun kendisi görünür — oyunun ayrı kurulmuş bir örneği ilk görünüşüyle çizilir, soluk ve dokunulamaz durur, ortasında "▶ Başlat'a bas" yazar. Başlat'a basınca oyun YENİ sorularla başlar (hafıza oyunlarında önceden ezber olmaz). Örnek kurulurken oyunun sesi ve konuşması çıkmaz; zamanlayıcıları çalışmaz. Sayfa yeniden çizilince (yatay / dikey, boyut) aynı örnek çizilir; ↺ ile yeni örnek kurulur. Örneği anlamlı olmayan (ilk görünüşü boş kalan) oyunlarda "Başlat'a bas" yazısı kalır */
/* KURAL (örnek kart Başlat'ta iki kez gelmez, 2026-12-23 z; kullanıcı — "Say ve Hatırla'da ilk kart geldiğinde titriyor; bir daha geliyor"): Başlat'a basınca oyun 0,25 sn sonra yeni sorularla başlar; bu arada tahtada örnek duruyor, çalışma düzenine geçişle büyüyor, ardından gerçek ilk kart ayrıca kayarak geliyordu — tek kart gösteren oyunlarda (Say ve Hatırla, Nadir Hedef, Resimli Dinleme Aralığı …) kart iki kez geliyormuş gibi görünüyordu. Başlat'a basılınca "Başlat'a bas" yazısı hemen kalkar; örneği tek karttan oluşan tahtalarda örnek kartın içi de hemen boşalır (çerçeve kalır, tahta oynamaz); gerçek ilk kart bir kez gelir. Say ve Hatırla'nın ilk kartı kaymadan yerinde belirir (sonraki kartlar kayar) */
function zaOzTek(){ try{ const bd = document.getElementById("board"); if(!bd || !bd.classList.contains("za-onizle")) return; bd.classList.add("za-oz-basla"); if(bd.querySelectorAll(".wm-card").length === 1 && !bd.querySelector(".wm-grid, .qz-txt-grid")) bd.classList.add("za-oz-tek"); }catch(e){} }
/* KURAL (dokunuşun sesi örnek tahta yüzünden susmaz, 2026-12-26 b; kullanıcı — "oyun sesleri kararlı değil, çok değişken; ses açıkken bile bazen sesler çıkmıyor; hıza göre de bazen çıkmıyor"): örnek tahta kurulduktan sonraki 1,5 sn boyunca (örneğin gecikmeli sesleri çıkmasın diye) BÜTÜN sesler susturuluyordu — bu arada basılan her düğme de sessiz kalıyordu: sayfa açılır açılmaz basılan Sonraki / Önceki / Karıştır / düzey düğmeleri ve art arda hızlı basışların hepsi (her basış yeni örnek kurup süreyi uzatıyordu); yavaş basınca ses geliyor, hızlı basınca gelmiyordu.
   Artık yalnız örneğin kendi sesleri susar: (1) örnek kurulurken çıkan sesler, (2) sonraki 1,5 sn içinde DOKUNUŞ OLMADAN (zamanlayıcıdan) gelen oyun sesleri ve okumalar. Parmağın o anki dokunuşundan doğan her ses çalar; düğme tıkı, başla, kaydedildi, yıldız, kutlama ve düzey sesleri örnek tahtadan gelemeyeceği için hiç susturulmaz */
let __zaElde = 0; try{ ["pointerdown", "pointerup", "click", "touchstart", "touchend", "keydown"].forEach(ev => document.addEventListener(ev, () => { __zaElde++; setTimeout(() => { __zaElde = Math.max(0, __zaElde - 1); }, 0); }, { capture: true, passive: true })); }catch(e){}
const ZA_OZ_ACIK = new Set(["tap", "go", "save", "up", "down", "star", "fanfare", "solved", "soft"]);
function zaOzSus(kind){ if(window.__zaPvBusy) return true; if(__zaElde > 0 || (kind && ZA_OZ_ACIK.has(kind))) return false; return typeof timerRunning !== "undefined" && !timerRunning && Date.now() < (window.__zaPvTill || 0); }
function zaOnizle(){ try{
  if(timerRunning || !mtState || mtState.phase !== "idle" || window.__zaPvBusy) return; const ex = currentExercise(); if(!ex || !ex.isMt) return;
  const real = mtState; let pvSt = null; window.__zaPvBusy = true; window.__zaPvTill = Date.now() + 1500;
  try{ mtBuild(); pvSt = mtState; mtStart(); ["bi", "si", "ci", "pi", "ii"].forEach(f => { if(pvSt && pvSt[f] === -1) pvSt[f] = 0; });   /* gösterim "-1"den başlıyorsa (ilk resim zamanlayıcıyla gelir) örnekte ilk resim görünsün */ }catch(e){} finally{ window.__zaPvBusy = false; }
  mtState = real;
  if(!pvSt || pvSt === real || pvSt.phase === "idle" || pvSt.phase === "done"){ window.__zaPv = { real, st: null }; return; }
  window.__zaPv = { real, st: pvSt }; renderMtBoard(); }catch(e){ window.__zaPvBusy = false; } }
function zaOnizleIsaret(){ try{ const bd = document.getElementById("board"); if(!bd) return; bd.classList.add("za-onizle"); if(!bd.querySelector(":scope > .za-oz")){ const c = document.createElement("div"); c.className = "za-oz"; c.setAttribute("aria-hidden", "true"); c.innerHTML = `<span>▶</span> Başlat'a bas`; bd.appendChild(c); } zaOnizleSigdir(bd); }catch(e){} }
/* KURAL (örnek tahta sığar, 2026-12-09 k; kullanıcı kararı — küçük telefonda Dolu Daireleri Göster'in tahtası Başlat'tan önce 163 px kayıyordu): Başlat'tan önceki soluk örnek tahtaya sığmazsa küçültülerek tahtanın içine alınır; tahta kaymaz. Oyun başlayınca gerçek tahta kendi boyunda çizilir */
function zaOnizleSigdir(bd){ try{ const kids = () => [...bd.children].filter(x => !x.classList.contains("za-oz")); kids().forEach(x => { x.style.zoom = ""; });
  const olc = () => { if(!bd.classList.contains("za-onizle")) return; const cs = getComputedStyle(bd), pad = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0), ch = bd.clientHeight - pad, sh = bd.scrollHeight - pad; if(sh > ch + 4 && ch > 60){ const z = Math.max(0.45, Math.floor(ch / sh * 100) / 100); kids().forEach(x => { x.style.zoom = String(z); }); } };
  requestAnimationFrame(() => requestAnimationFrame(olc)); setTimeout(olc, 350); }catch(e){} }
(function zaOnizleKur(){ try{ const R0 = renderMtBoard;
  renderMtBoard = function(){ const bd = document.getElementById("board"), pv = window.__zaPv;
    if(!timerRunning && mtState && mtState.phase === "idle" && pv && pv.st && pv.real === mtState && !window.__zaPvBusy){ const real = mtState, nf = window.__zaNoFitReset; window.__zaPvBusy = true; window.__zaNoFitReset = true; try{ R0(); }catch(e){} finally{ window.__zaPvBusy = false; window.__zaNoFitReset = nf; }   /* gerçek tur da eskisi gibi çizilir (soru düzeni, cevap yeri dengesi ilk çizimde kurulur); hemen ardından üstüne örnek çizilir, arada ekran boyanmaz; gerçek turun çizimi sığdırma ölçeğini sıfırlamaz — ↺ sonrası örnek tahta 3 px büyüyüp küçülmez */ mtState = pv.st; window.__zaPvBusy = true; try{ R0(); }catch(e){} finally{ window.__zaPvBusy = false; mtState = real; } zaOnizleIsaret(); return; }
    const pvGel = !timerRunning && !window.__zaPvBusy && mtState && mtState.phase === "idle" && !(pv && pv.real === mtState) && (currentExercise() || {}).isMt, nf = window.__zaNoFitReset;
    if(pvGel) window.__zaNoFitReset = true; try{ R0(); }finally{ if(pvGel) window.__zaNoFitReset = nf; }   /* KURAL (örnek tahta ekranı oynatmaz, 2026-12-06; istek06d yeniden denetimi): örnek gelecekse boş tahta çizimi sığdırma ölçeğini sıfırlamaz (↺ ekranı oynatmaz) */
    try{ if(bd){ bd.classList.remove("za-onizle", "za-oz-basla", "za-oz-tek"); const oz = bd.querySelector(":scope > .za-oz"); if(oz) oz.remove(); } }catch(e){}
    if(pvGel){ clearTimeout(window.__zaPvT); zaOnizle(); } };   /* örnek aynı anda çizilir: araya boş tahta karesi girip tahta 3 px oynamaz (↺ ekranı oynatmaz kuralı) */
}catch(e){} })();
/* KURAL (Başlat'tan önce örnek tahta — Bak ve Hatırla oyunları, 2026-12-06; benzer oyun taraması): Şekilleri Hatırla, Renkleri Sırayla Seç, Yerleri Hatırla ve ardıl uyarlamaları da Başlat'tan önce boş "Başlat'a bas" kutusu değil, oyunun ayrı kurulmuş bir örneğini (gösterilecek şekiller / renkler / yerler) soluk ve dokunulamaz gösterir; Başlat'a basınca YENİ sorularla başlar; örnek ses çıkarmaz */
function zaRtOnizle(){ try{
  if(timerRunning || !rtState || rtState.phase !== "idle" || window.__zaPvBusy) return; const ex = currentExercise(); if(!ex || !ex.isRt) return;
  const real = rtState; let pv = null; window.__zaPvBusy = true; window.__zaPvTill = Date.now() + 1500;
  try{ rtState = Object.assign({}, real, { res: [], found: {}, marks: {} }); rtNewRound(); pv = rtState; }catch(e){} finally{ window.__zaPvBusy = false; rtState = real; }
  window.__zaRtPv = { real, st: pv && pv.phase === "study" ? pv : null }; if(window.__zaRtPv.st) renderRtBoard(); }catch(e){ window.__zaPvBusy = false; } }
(function zaRtOnizleKur(){ try{ const R0 = renderRtBoard;
  renderRtBoard = function(){ if(window.__zaPvBusy) return; const bd = document.getElementById("board"), pv = window.__zaRtPv;
    if(!timerRunning && rtState && rtState.phase === "idle" && pv && pv.st && pv.real === rtState){ const real = rtState; rtState = pv.st; try{ R0(); }catch(e){} finally{ rtState = real; } zaOnizleIsaret(); return; }
    R0(); try{ if(bd){ bd.classList.remove("za-onizle"); const oz = bd.querySelector(":scope > .za-oz"); if(oz) oz.remove(); } }catch(e){}
    if(!timerRunning && rtState && rtState.phase === "idle" && !(pv && pv.real === rtState)){ clearTimeout(window.__zaRtPvT); zaRtOnizle(); } };
}catch(e){} })();
/* KURAL (örnek tahta başka oyuna taşınmaz, 2026-12-06; istek06e denetimi): tahtanın içeriği değişip "Başlat'a bas" yazısı gidince soluk / dokunulamaz görünüş de hemen kalkar — örnek tahtalı bir oyundan kendi tahtası olan bir oyuna (Meyveleri Ayır, Sembol Ara…) geçince tahta soluk ve dokunulamaz kalmaz */
(function zaOnizleGozcu(){ try{ const bd = document.getElementById("board"); if(!bd || !window.MutationObserver) return;
  new MutationObserver(() => { if(bd.classList.contains("za-onizle") && !bd.querySelector(":scope > .za-oz")) bd.classList.remove("za-onizle"); }).observe(bd, { childList: true }); }catch(e){} })();
