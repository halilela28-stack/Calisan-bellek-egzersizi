/* Zihin Atölyesi — zihin-14-sosyal.js (15/15): Sosyal Biliş alanı. En son yüklenir; zihin-9…13 yardımcılarını (szCap, SZ_ICONS, phQ, phNumBtn, btSrc …) kullanır. */
/* KURAL (Sosyal Biliş alanı, 2026-11-30; kullanıcı onaylı yeni alanlar planı, 6. alan): yeni üst başlık "Sosyal Biliş" altında tek alan; üç bölüm: Duygu Tanıma · Bakış Açısı · Sosyal Çıkarım.
   Hiçbir sayfası başka alanla ortak değildir; uyarlamalar plandaki kaynak oyundan yalnız bir kez yapılır. Var olan duygu yüzleri (fotoğraf ve çizim), çocuk resimleri ve eşyalar kullanılır;
   hikâyeler ve seçenekler sesle okunur. Yazılı seçenekler numaralıdır ve "Birinci: … İkinci: …" diye okunur (okul öncesi çocuk okumadan seçer). Alan en az 15 sayfaya ulaşana kadar gizlidir (SO_HIDDEN) */
const SO_CAT = "sosyal", SO_HIDDEN = false;   /* 2026-11-30 p sürümü: 18 sayfa — alan açıldı; resim isteyen 6 sayfa (Yüz Değişti mi?, Duygu Şiddeti, Beden Dili, Gözlerden Duygu, Zihni Neye Bakıyor?, O Ne Görüyor?) — hepsi 2026-12-01 h–k sürümlerinde eklendi; alan 24 sayfa */
const SO_PK = { N3:() => typeof NEW_IMAGES_3 !== "undefined" ? NEW_IMAGES_3 : null, N5:() => typeof NEW_IMAGES_5 !== "undefined" ? NEW_IMAGES_5 : null, FACE:() => typeof FACE_IMAGES !== "undefined" ? FACE_IMAGES : null, EF:() => typeof EF_IMAGES !== "undefined" ? EF_IMAGES : null, FV:() => typeof FRUIT_VEG_IMAGES !== "undefined" ? FRUIT_VEG_IMAGES : null };
const soSrc = (k) => { try{ if(k.includes(":")){ const [p, kk] = k.split(":"); const o = SO_PK[p] && SO_PK[p](); return (o && o[kk]) || ""; } return (typeof btSrc === "function" && btSrc(k)) || (typeof ppSrc === "function" && ppSrc(k)) || ""; }catch(e){ return ""; } };
const soPic = (k) => skImg(soSrc(k));
const soImg = (k, sz) => `<img src="${soSrc(k)}" alt="" draggable="false" style="width:${sz};height:${sz};object-fit:contain;display:block;margin:auto">`;
/* duygular: fotoğraf yüzler (N3, N5), adı, okul öncesi temel duygu mu */
const SO_EMO = [ ["N3:happy","mutlu",1], ["N3:sad","üzgün",1], ["N3:angry","kızgın",1], ["N3:scared","korkmuş",1], ["N5:surprised","şaşkın",1], ["N3:tired","yorgun",0], ["N3:worried","endişeli",0], ["N3:excited","heyecanlı",0],
  ["N3:bored","sıkılmış",0], ["N5:proud","gururlu",0], ["N5:shy","utangaç",0], ["N5:disappointed","hayal kırıklığına uğramış",0], ["N5:jealous","kıskanç",0], ["N5:curious","meraklı",0], ["N3:relieved","rahatlamış",0], ["N3:grateful","minnettar",0] ]
  .filter((x, i, A) => A.findIndex(y => y[1] === x[1]) === i).map(([k, n, b]) => ({ k, n, b: !!b }));
const soEmo = (n) => SO_EMO.find(e => e.n === n);
const SO_CLOSE = { "korkmuş":"endişeli", "endişeli":"korkmuş", "üzgün":"hayal kırıklığına uğramış", "hayal kırıklığına uğramış":"üzgün", "mutlu":"heyecanlı", "heyecanlı":"mutlu", "yorgun":"sıkılmış", "sıkılmış":"yorgun", "gururlu":"mutlu", "kızgın":"kıskanç", "kıskanç":"kızgın", "şaşkın":"meraklı", "meraklı":"şaşkın" };
/* KURAL (karışan duygu yüzleri, 2026-11-30): fotoğraflarda "korkmuş" ile "şaşkın" yüzler birbirine çok benzer (eller havada, ağız açık); Zor dışında aynı soruda çeldirici olarak birlikte çıkmaz */
const SO_AMB = [["korkmuş","şaşkın"],["endişeli","korkmuş"]], soAmb = (a, b) => SO_AMB.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
const SO_KIDS = [ { k:"boy_ali", n:"Ali", g:"Ali'nin", d:"Ali'ye" }, { k:"boy_ayse", n:"Ayşe", g:"Ayşe'nin", d:"Ayşe'ye" }, { k:"boy_can", n:"Can", g:"Can'ın", d:"Can'a" }, { k:"boy_elif", n:"Elif", g:"Elif'in", d:"Elif'e" }, { k:"boy_mert", n:"Mert", g:"Mert'in", d:"Mert'e" } ];
const SO_ORD = ["Birinci","İkinci","Üçüncü","Dördüncü"];
/* KURAL (okul öncesi soru sayısı 4/5/6, 2026-12-13 e; sayı denetimi): Sosyal Biliş soru sayısı uygulamanın ortak ölçeğindedir — okul sonrası 6/8/10, okul öncesi 4/5/6 (okul sonrasının yaklaşık 3/5'i, düzeyle artar).
   Önceki "en az 6" tabanı yalnız okul öncesini etkiliyordu: okul öncesinde üç düzey de 6 soruydu (Başlangıç okul sonrası Başlangıç'la aynı, düzeyle artmıyordu). */
const SO_N = () => YZ_N();
/* yazılı seçenekli soru: seçenekler karıştırılır, numaralanır ve gösterildiği sırayla okunur */
/* KURAL (Sosyal cevap yeri torbası, 2026-12-03; alan denetimi): numaralı, sesle okunan yazılı seçeneklerde ve sırası sabit tutulan resimli seçeneklerde (Yüzdeki Duygu, Beden Dili)
   genel düzenleyici çalışmaz; doğru cevabın yeri her soruda ayrı rastgele seçildiği için aynı yerde üç–dört kez art arda geliyordu. Yer artık seçenek sayısına göre karıştırılmış torbadan
   çekilir (soSlot): bir turda aynı yerde en çok iki kez art arda */
const _soBag = {};
function soSlot(n){ if(!(_soBag[n] && _soBag[n].length)) _soBag[n] = shuffleArray(Array.from({length: n}, (_, i) => i)); return _soBag[n].pop(); }
function soQz(stim, opts, extra){ const q = qzMake(stim, opts, 0, extra), p = soSlot(q.opts.length), a = q.ans; [q.opts[a], q.opts[p]] = [q.opts[p], q.opts[a]]; q.ans = p; return q; }   /* cevap opts[0] verilir, yeri torbadan */
/* KURAL (okuma kartında hoparlör, 2026-12-31 b; kullanıcı — "Ne Yaparsın oyununda okul öncesi ve okul sonrasında okuma kartlarının üstünde seslendirme için hoparlör de olsun"): numaralı, yazılı seçenek kartlarının (soTextQ — Planlama ve Sosyal Biliş'in bütün okuma kartları; İki Çözüm ve Ne Ters Gitti kartları) solunda numaranın altında küçük bir hoparlör durur; numara + hoparlör şeridine dokunmak o kartı SEÇMEZ, yalnız o seçeneği yeniden okur (sıra sözü olmadan, yalın hâliyle). Kartın geri kalanına dokunmak seçer. Şerit kartın genişliğini ve yüksekliğini değiştirmez (numara 22 px + hoparlör 18 px, 26 px sütun) — yatay ve dikey düzen aynı kalır. Okunmakta olan sıralı okuma, karta özel dinleme başlayınca kesilir */
function soSerit(i, renk){ return `<span data-mtbtn="qz-os${i}" role="button" aria-label="Seçeneği dinle" class="qz-os" style="flex:0 0 auto;width:26px;display:flex;flex-direction:column;align-items:center;justify-content:center;margin:-3px 0;cursor:pointer"><b style="width:22px;height:22px;border-radius:50%;background:${renk};color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:13px">${i + 1}</b></span>`; }   /* hoparlör simgesi stil dosyasından gelir (.qz-os::after): kartın yazısına karışmaz — karttaki yazıyı okuyan her yer (sıra denetimi, kayıt) yalnız numarayı ve seçeneği görür */
function soSecOku(i){ const st = mtState, tr = st && st.trials && st.trials[st.ti]; if(!tr) return; const t = Array.isArray(tr.okuSec) ? tr.okuSec[i] : (Array.isArray(tr.sayParts) ? tr.sayParts[i + 1] : null); if(!t) return; window._saySeqTok = (window._saySeqTok || 0) + 1; try{ speakText(String(t).replace(/<[^>]+>/g, "").replace(ZA_SAY_SECENEK, "")); }catch(e){} }
[0, 1, 2, 3, 4, 5].forEach(i => { NEW_MT.btn["qz-os" + i] = () => soSecOku(i); });
function soTextQ(stim, story, opts, ans, extra){ const ord = shuffleArray(opts.map((_, i) => i)), j0 = ord.indexOf(ans), p0 = soSlot(opts.length); [ord[j0], ord[p0]] = [ord[p0], ord[j0]]; const shown = ord.map(i => opts[i]), a = ord.indexOf(ans);
  return Object.assign({ stim, raw:true, text:true, opts: shown.map((o, i) => `<div style="display:flex;align-items:center;gap:8px;text-align:left;width:100%">${soSerit(i, "#7E3FA8")}<span style="font-size:${Math.max(...String(o).replace(/<[^>]+>/g, "").split(/\s+/).map(w => w.length)) >= 12 ? 12.5 : 15}px;font-weight:700;line-height:1.25;min-width:0;flex:1 1 auto;overflow-wrap:anywhere">${o}</span></div>`), ans: a,   /* KURAL (uzun kelime kartı taşmaz, 2026-12-14 d; sığma denetimi): 12 harf ve daha uzun kelimesi olan seçenekte yazı biraz küçülür, yine sığmazsa kelime kartın içinde bölünür — küçük telefonda Kolay'da (iki kart yan yana) "oynamıyorsun.", "kazanabilirsin." kartın kenarından taşıyordu */
    sayParts: [story].concat(shown.map((o, i) => `${SO_ORD[i]}: ${o.replace(/<[^>]+>/g, "")}`)), gap: 380, replay:true }, extra || {}); }
const soStory = (txt, pics) => `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;max-width:360px;margin:0 auto">${pics ? `<div style="display:flex;gap:6px;justify-content:center">${pics}</div>` : ""}<div style="font-size:15px;font-weight:700;color:#1C2B39;line-height:1.35;text-align:center;background:#F7F1FB;border-radius:12px;padding:8px 12px">${txt}</div></div>`;

/* ===================== DUYGU TANIMA ===================== */
/* --- Yüzdeki Duygu: okul öncesi — duygunun adı okunur, yüzünü bul (temel duygular). Okul sonrası — yüze bak, duygunun adını seç; Zor'da çeldiricilerden biri yakın duygudur (korkmuş – endişeli) --- */
function soFaceTrials(){ const t = yzT(), pre = isPre(), out = [], P = SO_EMO.filter(e => soSrc(e.k) && (pre ? e.b : true)), ec = mkCycle(P.map((_, i) => i)), N = Math.min(SO_N(), P.length);   /* KURAL (Sosyal turda tekrar, 2026-12-03): okul öncesinde 5 temel duygu var; tur 5 soru — aynı duygu turda iki kez sorulmaz */
  for(let g = 0; g < 200 && out.length < N; g++){ const e = P[ec()]; if(pre){ const K = [2, 3, 3][t], dis = shuffleArray(P.filter(x => x !== e && !soAmb(e.n, x.n))).slice(0, K - 1);
      out.push(soQz("", [e].concat(dis).map(x => soPic(x.k)), { prompt:`<b>${szCap(e.n)}</b> olan hangisi?`, say:`${szCap(e.n)} olan hangisi?`, replay:true, soAns: e.n })); continue; }
    const K = [3, 4, 4][t], close = t === 2 && SO_CLOSE[e.n] ? [soEmo(SO_CLOSE[e.n])].filter(Boolean) : [], dis = close.concat(shuffleArray(P.filter(x => x !== e && !close.includes(x) && (t > 0 || x.b) && (t === 2 || !soAmb(e.n, x.n))))).slice(0, K - 1);
    out.push(soTextQ(`<div style="width:min(40vw, 150px);margin:0 auto">${soPic(e.k)}</div>`, "Bu çocuk nasıl hissediyor?", [e].concat(dis).map(x => x.n), 0, { prompt:"Bu çocuk <b>nasıl hissediyor</b>?", soAns: e.n })); }
  return out; }

/* --- Aynı Duyguyu Bul: çizim yüzle aynı duyguyu taşıyan fotoğraf yüzü bul (Zor'da tersine). Aynı duygu farklı yüzlerde de tanınır --- */
const SO_PAIR = [ ["FACE:happy","N3:happy","mutlu"], ["FACE:sad","N3:sad","üzgün"], ["FACE:angry","N3:angry","kızgın"], ["FACE:surprised","N5:surprised","şaşkın"], ["FACE:sleepy","N3:tired","yorgun"] ];
function soSameTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 3, 3][t] : [3, 4, 4][t], P = SO_PAIR.filter(p => soSrc(p[0]) && soSrc(p[1])), out = [], pc = mkCycle(P.map((_, i) => i)), N = Math.min(SO_N(), t === 2 ? P.length * 2 : P.length);   /* 5 çift: Kolay ve Orta'da tur 5 soru (aynı yüz iki kez gelmez); Zor'da çiftler iki yönlü */
  for(let g = 0; g < 100 && out.length < N; g++){ const p = P[pc()], rev = t === 2 && g % 2, dis = shuffleArray(P.filter(x => x !== p)).slice(0, K - 1); if(dis.length < K - 1) continue;
    out.push(qzMake(`<div style="width:min(34vw, 120px);margin:0 auto">${soPic(rev ? p[1] : p[0])}</div>`, [p].concat(dis).map(x => soPic(rev ? x[0] : x[1])), 0, { raw:true, prompt:"Bu yüzle <b>aynı duyguyu</b> taşıyan hangisi?", say:"Bu yüzle aynı duyguyu taşıyan hangisi?", replay: pre, soAns: p[2] })); }
  return out; }

/* --- Duygu Hikâyesi (Nasıl Hisseder?'den uyarlama: resimdeki duyguyu değil, olayın doğurduğu duyguyu bulmak). Kısa hikâye okunur; kahraman nasıl hisseder? Okul öncesi temel duygular; okul sonrası Zor'da beklentiyle ilgili duygular (hayal kırıklığı, rahatlama, gurur) --- */
const SO_STORIES = [ ["{n} parkta dondurmasını yere düşürdü.","üzgün",1], ["{n} doğum gününde çok istediği bisikleti hediye aldı.","mutlu",1], ["Kardeşi {g} yaptığı kuleyi bile bile yıktı.","kızgın",1], ["Gece fırtına çıktı, {n} gök gürültüsünü duydu.","korkmuş",1],
  ["{n} kapıyı açınca bütün arkadaşlarını sürpriz partide gördü.","şaşkın",1], ["{n} bütün gün parkta koştu, akşam gözleri kapanıyordu.","yorgun",0], ["Yarın {g} ilk sınavı var; ya iyi geçmezse diye düşünüyor.","endişeli",0], ["{n} yarın lunaparka gidecek, yerinde duramıyor.","heyecanlı",0],
  ["Yağmur yağıyor, dışarı çıkılamıyor; {g} yapacak hiçbir şeyi yok.","sıkılmış",0], ["{n} resim yarışmasında birinci oldu.","gururlu",0], ["Öğretmen {g} adını herkesin önünde söyleyince yüzü kızardı.","utangaç",0], ["{n} hayvanat bahçesine gidecekti ama gezi iptal oldu.","hayal kırıklığına uğramış",0],
  ["Kayıp kedisi akşam kapının önünde bekliyordu; {n} derin bir nefes aldı.","rahatlamış",0], ["Arkadaşına yeni bir bisiklet alınmış, {g} bisikleti ise eski.","kıskanç",0], ["{n} bahçede hiç görmediği renkte bir böcek buldu.","meraklı",0], ["{n} topunu ağaçta unuttu, sonra bulamadı.","üzgün",1],
  ["{n} kaybolan oyuncağını yatağın altında buldu.","mutlu",1], ["Biri {g} sırasını hiç sormadan aldı.","kızgın",1], ["Karanlık odada bir ses duyan {n} yerinden kıpırdayamadı.","korkmuş",1],
  ["{n} en sevdiği oyuncağını kırdı.","üzgün",1],
  ["{g} yaptığı resmi biri karaladı.","kızgın",1],
  ["{n} parkta havlayarak üstüne koşan büyük bir köpek gördü.","korkmuş",1],
  ["{n} şapkadan tavşan çıkaran sihirbazı izledi.","şaşkın",1],
  ["Dedesi {n} için bahçeye salıncak kurdu.","mutlu",1],
  ["{g} balonu elinden kaçıp gökyüzüne uçtu.","üzgün",1],
  ["Arkadaşı {g} defterini izinsiz alıp sayfasını yırttı.","kızgın",1],
  ["{n} gece kötü bir rüya görüp uyandı.","korkmuş",1],
  ["{n} çantasını açınca içinden yavru bir kedi çıktı.","şaşkın",1],
  ["Annesi {g} en sevdiği yemeği pişirdi.","mutlu",1],
  ["{g} en yakın arkadaşı başka bir şehre taşındı.","üzgün",1],
  ["{n} asansörde kaldı, ışıklar söndü.","korkmuş",1],
  ["{n} uzun bir yürüyüşten sonra koltuğa oturur oturmaz esnedi.","yorgun",0],
  ["{g} annesi eve hâlâ gelmedi; {n} pencereden yola bakıp duruyor.","endişeli",0],
  ["{n} yarın ilk kez uçağa binecek, gece gözüne uyku girmedi.","heyecanlı",0],
  ["{n} uzun yolculukta saatlerdir arabada oturuyor, yapacak bir şey yok.","sıkılmış",0],
  ["{n} bisiklete ilk kez yardımsız bindi ve hiç düşmedi.","gururlu",0],
  ["{n} sınıfta yanlışlıkla öğretmenine “anne” dedi.","utangaç",0],
  ["{n} en sevdiği çizgi filmi izleyecekti ama elektrikler kesildi.","hayal kırıklığına uğramış",0],
  ["{n} ödevini evde unuttuğunu sandı ama çantasının dibinde buldu.","rahatlamış",0],
  ["Annesi bütün gün yeni doğan kardeşini kucağında taşıdı; {n} de kucağa alınmak istedi.","kıskanç",0],
  ["{n} kapalı kutunun içinden tıkırtılar geldiğini duydu.","meraklı",0],
  ["Komşusu {g} kaybolan topunu bulup getirdi.","minnettar",0] ];
/* KURAL (Duygu Hikâyesi ve Karışık Duygular tek doğru, 2026-12-03; alan denetimi): hikâyeye de uyan duygular çeldirici olmaz (çift doğru olmasın). Önceden "resim yarışmasında birinci oldu"
   (gururlu) sorusunda "mutlu", "gezi iptal oldu" (hayal kırıklığı) sorusunda "üzgün", "lunaparka gidecek" (heyecanlı) sorusunda "mutlu" da seçenekteydi — Zor'daki "yakın duygu" tuzağı
   dahil. SO_FIT: her hikâyede doğru sayılabilecek öteki duygular; çeldiriciler bunların dışından seçilir */
/* KURAL (Duygu Hikâyesi tek doğru duygu, 2026-12-14 b; mantık denetimi): hikâye tek bir duyguyu açıkça anlatır, "bu da olabilir" duyguları çeldirici olmaz — "yeni doğan bebekle ilgilendi; uzaktan izledi" hikâyesinde meraklı / endişeli de seçilebiliyordu (kıskançlık açıkça yazıldı: "kucağa alınmak istedi");
   "ödevini unuttuğunu sandı ama buldu" hikâyesinde bulmadan önceki duygular (endişeli, korkmuş) çeldirici olmaz */
const SO_FIT = {
  "{n} parkta dondurmasını yere düşürdü.":["hayal kırıklığına uğramış","kızgın"], "{n} doğum gününde çok istediği bisikleti hediye aldı.":["heyecanlı","şaşkın","gururlu"], "Kardeşi {g} yaptığı kuleyi bile bile yıktı.":["üzgün","hayal kırıklığına uğramış","kıskanç"],
  "Gece fırtına çıktı, {n} gök gürültüsünü duydu.":["endişeli","şaşkın"], "{n} kapıyı açınca bütün arkadaşlarını sürpriz partide gördü.":["mutlu","heyecanlı","utangaç"], "{n} bütün gün parkta koştu, akşam gözleri kapanıyordu.":["mutlu","sıkılmış"],
  "Yarın {g} ilk sınavı var; ya iyi geçmezse diye düşünüyor.":["korkmuş","heyecanlı"], "{n} yarın lunaparka gidecek, yerinde duramıyor.":["mutlu","meraklı"], "Yağmur yağıyor, dışarı çıkılamıyor; {g} yapacak hiçbir şeyi yok.":["üzgün","hayal kırıklığına uğramış","yorgun"],
  "{n} resim yarışmasında birinci oldu.":["mutlu","heyecanlı","şaşkın"], "Öğretmen {g} adını herkesin önünde söyleyince yüzü kızardı.":["şaşkın","endişeli","gururlu"], "{n} hayvanat bahçesine gidecekti ama gezi iptal oldu.":["üzgün","kızgın","sıkılmış"],
  "Kayıp kedisi akşam kapının önünde bekliyordu; {n} derin bir nefes aldı.":["mutlu","şaşkın","minnettar"], "Arkadaşına yeni bir bisiklet alınmış, {g} bisikleti ise eski.":["üzgün","hayal kırıklığına uğramış","kızgın"], "{n} bahçede hiç görmediği renkte bir böcek buldu.":["şaşkın","heyecanlı","mutlu"],
  "{n} topunu ağaçta unuttu, sonra bulamadı.":["hayal kırıklığına uğramış","endişeli"], "{n} kaybolan oyuncağını yatağın altında buldu.":["rahatlamış","şaşkın","heyecanlı"], "Biri {g} sırasını hiç sormadan aldı.":["üzgün","şaşkın"],
  "Karanlık odada bir ses duyan {n} yerinden kıpırdayamadı.":["endişeli","şaşkın"],
  /* Karışık Duygular */
  "{n} yeni okuluna başlayacak.":["korkmuş","mutlu","utangaç","meraklı"], "{n} sınavı geçti ama en sevdiği arkadaşı geçemedi.":["gururlu","hayal kırıklığına uğramış","rahatlamış","heyecanlı"], "{n} yarışmada ikinci oldu; birinciliği çok istiyordu.":["mutlu","üzgün","kıskanç"],
  "{n} ilk kez sahneye çıkacak, herkes onu izleyecek.":["endişeli","korkmuş","mutlu","gururlu"], "Kaybolan köpeği bulundu ama ayağı yaralanmıştı.":["mutlu","endişeli","hayal kırıklığına uğramış","minnettar"], "{n} lunaparkta ilk kez büyük trene binecek.":["endişeli","mutlu","meraklı"],
  "Ablası kardeşine yeni bir oyuncak aldı; {n} kardeşi için sevindi ama aynısını o da istiyordu.":["heyecanlı","üzgün","hayal kırıklığına uğramış","kızgın"], "{n} taşınıyor: yeni evi büyük ama eski arkadaşları uzakta kalacak.":["endişeli","mutlu","meraklı","hayal kırıklığına uğramış"],
  /* KURAL (soru havuzu dar kalmaz, 2026-12-13 a): Karışık Duygular'a eklenen 12 hikâyenin "bu da olabilir" duyguları — çeldirici bunlardan seçilmez */
  "{n} uzun bir yürüyüşün sonunda dağın tepesine çıktı.":["mutlu","heyecanlı","rahatlamış"], "{n} maçı kazandı ama en yakın arkadaşı karşı takımdaydı ve üzüldü.":["gururlu","heyecanlı","endişeli"], "{n} ilk kez uçağa binecek.":["endişeli","meraklı","mutlu"], "Kedisi bütün gün kayıptı; {n} onu saatlerce aradı ve akşam buldu.":["mutlu","endişeli","minnettar"], "{n} sınıfta şiir okudu, herkes alkışladı; bütün gözler ondaydı.":["mutlu","heyecanlı","şaşkın","endişeli"], "Yaz tatili bitti; {n} okuldaki arkadaşlarına kavuşacak ama tatil yerinden ayrılıyor.":["mutlu","hayal kırıklığına uğramış","meraklı"], "{n} kapıyı açınca sürpriz doğum günü partisiyle karşılaştı.":["heyecanlı","utangaç","minnettar"], "Kardeşine büyük bir hediye kutusu geldi; {n} içinde ne olduğunu bilmek istiyor ama kutu onun değil.":["heyecanlı","üzgün","hayal kırıklığına uğramış"], "{n} sınavdan çıktı: sınav bitti ama bir soruyu yanlış yaptığını fark etti.":["üzgün","endişeli","yorgun","kızgın"], "{n} uzun bir yolculuktan sonra ninesinin evine vardı.":["heyecanlı","rahatlamış"], "{n} arkadaşını oyun için bekledi ama arkadaşı gelmedi; sonra onun hastalandığını öğrendi.":["üzgün","sıkılmış","kızgın","şaşkın"], "{n} yağmurda kalmış bir yavru köpeği eve getirdi; annesinin ne diyeceğini bilmiyor.":["heyecanlı","korkmuş","gururlu","meraklı"],
  /* KURAL (soru havuzu dar kalmaz, 2026-12-13 b): Duygu Hikâyesi'ne eklenen 23 hikâyenin "bu da olabilir" duyguları — çeldirici bunlardan seçilmez */
  "{n} en sevdiği oyuncağını kırdı.":["hayal kırıklığına uğramış","kızgın"], "{g} yaptığı resmi biri karaladı.":["üzgün","hayal kırıklığına uğramış","şaşkın"], "{n} parkta havlayarak üstüne koşan büyük bir köpek gördü.":["şaşkın","endişeli"], "{n} şapkadan tavşan çıkaran sihirbazı izledi.":["mutlu","heyecanlı","meraklı"], "Dedesi {n} için bahçeye salıncak kurdu.":["heyecanlı","şaşkın","minnettar"], "{g} balonu elinden kaçıp gökyüzüne uçtu.":["hayal kırıklığına uğramış","şaşkın","kızgın"], "Arkadaşı {g} defterini izinsiz alıp sayfasını yırttı.":["üzgün","şaşkın","hayal kırıklığına uğramış"], "{n} gece kötü bir rüya görüp uyandı.":["endişeli","şaşkın","yorgun"], "{n} çantasını açınca içinden yavru bir kedi çıktı.":["mutlu","korkmuş","meraklı","heyecanlı"], "Annesi {g} en sevdiği yemeği pişirdi.":["heyecanlı","şaşkın","minnettar"], "{g} en yakın arkadaşı başka bir şehre taşındı.":["hayal kırıklığına uğramış","endişeli","şaşkın"], "{n} asansörde kaldı, ışıklar söndü.":["endişeli","şaşkın"], "{n} uzun bir yürüyüşten sonra koltuğa oturur oturmaz esnedi.":["sıkılmış","rahatlamış","mutlu"], "{g} annesi eve hâlâ gelmedi; {n} pencereden yola bakıp duruyor.":["korkmuş","üzgün","meraklı","sıkılmış"], "{n} yarın ilk kez uçağa binecek, gece gözüne uyku girmedi.":["endişeli","korkmuş","mutlu","meraklı","yorgun"], "{n} uzun yolculukta saatlerdir arabada oturuyor, yapacak bir şey yok.":["yorgun","üzgün"], "{n} bisiklete ilk kez yardımsız bindi ve hiç düşmedi.":["mutlu","heyecanlı","şaşkın"], "{n} sınıfta yanlışlıkla öğretmenine “anne” dedi.":["şaşkın","endişeli"], "{n} en sevdiği çizgi filmi izleyecekti ama elektrikler kesildi.":["üzgün","kızgın","sıkılmış"], "{n} ödevini evde unuttuğunu sandı ama çantasının dibinde buldu.":["mutlu","şaşkın","endişeli","korkmuş"], "Annesi bütün gün yeni doğan kardeşini kucağında taşıdı; {n} de kucağa alınmak istedi.":["üzgün","sıkılmış","kızgın","hayal kırıklığına uğramış","meraklı","endişeli"], "{n} kapalı kutunun içinden tıkırtılar geldiğini duydu.":["şaşkın","korkmuş","heyecanlı","endişeli"], "Komşusu {g} kaybolan topunu bulup getirdi.":["mutlu","rahatlamış","şaşkın"] };
const soFits = (txt, x) => (SO_FIT[txt] || []).includes(x);
/* KURAL (soru havuzu dar kalmaz, 2026-12-13 b): Duygu Hikâyesi 19 → 42 hikâye (temel duygular 9 → 21, öteki duygular 10 → 21; Zor'da havuz oturum kadardı). Havuz her düzeyde oturumun en az iki katı; okul sonrası en az 20, okul öncesi en az 12 kayıt. Yeni kayıt eklenirken var olanlar silinmez; ölçüm: soru_havuzu.py */
function soStoryTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 3, 3][t] : [3, 4, 4][t], out = [], S = shuffleArray(SO_STORIES.filter(s => pre ? s[2] : (t === 0 ? s[2] : t === 1 ? true : !s[2])));
  S.slice(0, SO_N()).forEach(([txt, emo]) => { const kid = randomItem(SO_KIDS), story = txt.replace("{n}", kid.n).replace("{g}", kid.g), e = soEmo(emo); if(!e || !soSrc(e.k)) return;
    const pool = SO_EMO.filter(x => x !== e && soSrc(x.k) && !soFits(txt, x.n) && (pre ? x.b : true) && (!pre && t === 2 || !soAmb(emo, x.n))), close = !pre && t === 2 && SO_CLOSE[emo] && !soFits(txt, SO_CLOSE[emo]) ? [soEmo(SO_CLOSE[emo])].filter(x => x && x !== e) : [];
    const dis = close.concat(shuffleArray(pool.filter(x => !close.includes(x)))).slice(0, K - 1);
    if(pre) out.push(qzMake(soStory(story, `<div style="width:56px">${soImg(kid.k, "56px")}</div>`), [e].concat(dis).map(x => soPic(x.k)), 0, { raw:true, prompt:`${kid.n} <b>nasıl hisseder</b>?`, sayParts:[story, `${kid.n} nasıl hisseder?`], gap: 450, replay:true, soAns: emo }));
    else out.push(qzMake(soStory(story, `<div style="width:56px">${soImg(kid.k, "56px")}</div>`), [e].concat(dis).map(x => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><div style="width:62px">${soImg(x.k, "62px")}</div><b style="font-size:13px;line-height:1.15;text-align:center">${x.n}</b></div>`), 0, { raw:true, text:true, prompt:`${kid.n} <b>nasıl hisseder</b>?`, sayParts:[story, `${kid.n} nasıl hisseder?`], gap: 450, replay:true, soAns: emo })); });
  return out; }

/* --- Karışık Duygular (okul öncesinde yok): bazı olaylar iki duyguyu birden doğurur. Hangi ikili doğru? Çeldirici ikililerde duygulardan biri yanlış --- */
const SO_MIX = [ ["{n} yeni okuluna başlayacak.", "heyecanlı", "endişeli"], ["{n} sınavı geçti ama en sevdiği arkadaşı geçemedi.", "mutlu", "üzgün"], ["{n} yarışmada ikinci oldu; birinciliği çok istiyordu.", "gururlu", "hayal kırıklığına uğramış"],
  ["{n} ilk kez sahneye çıkacak, herkes onu izleyecek.", "heyecanlı", "utangaç"], ["Kaybolan köpeği bulundu ama ayağı yaralanmıştı.", "rahatlamış", "üzgün"], ["{n} lunaparkta ilk kez büyük trene binecek.", "heyecanlı", "korkmuş"],
  ["Ablası kardeşine yeni bir oyuncak aldı; {n} kardeşi için sevindi ama aynısını o da istiyordu.", "mutlu", "kıskanç"]   /* 2026-12-03: önceki cümle ("Ablası Ali'ye yeni bir oyuncak aldı ama Ali de aynısını istiyordu") anlamsızdı */, ["{n} taşınıyor: yeni evi büyük ama eski arkadaşları uzakta kalacak.", "heyecanlı", "üzgün"],
  ["{n} uzun bir yürüyüşün sonunda dağın tepesine çıktı.","gururlu","yorgun"],
  ["{n} maçı kazandı ama en yakın arkadaşı karşı takımdaydı ve üzüldü.","mutlu","üzgün"],
  ["{n} ilk kez uçağa binecek.","heyecanlı","korkmuş"],
  ["Kedisi bütün gün kayıptı; {n} onu saatlerce aradı ve akşam buldu.","rahatlamış","yorgun"],
  ["{n} sınıfta şiir okudu, herkes alkışladı; bütün gözler ondaydı.","gururlu","utangaç"],
  ["Yaz tatili bitti; {n} okuldaki arkadaşlarına kavuşacak ama tatil yerinden ayrılıyor.","heyecanlı","üzgün"],
  ["{n} kapıyı açınca sürpriz doğum günü partisiyle karşılaştı.","şaşkın","mutlu"],
  ["Kardeşine büyük bir hediye kutusu geldi; {n} içinde ne olduğunu bilmek istiyor ama kutu onun değil.","meraklı","kıskanç"],
  ["{n} sınavdan çıktı: sınav bitti ama bir soruyu yanlış yaptığını fark etti.","rahatlamış","hayal kırıklığına uğramış"],
  ["{n} uzun bir yolculuktan sonra ninesinin evine vardı.","yorgun","mutlu"],
  ["{n} arkadaşını oyun için bekledi ama arkadaşı gelmedi; sonra onun hastalandığını öğrendi.","hayal kırıklığına uğramış","endişeli"],
  ["{n} yağmurda kalmış bir yavru köpeği eve getirdi; annesinin ne diyeceğini bilmiyor.","mutlu","endişeli"] ];
function soMixTrials(){ const t = yzT(), K = [3, 3, 4][t], out = [];
  shuffleArray(SO_MIX.slice()).slice(0, SO_N()).forEach(([txt, a, b]) => { const kid = randomItem(SO_KIDS), story = txt.replace("{n}", kid.n).replace("{d}", kid.d), A = soEmo(a), B = soEmo(b); if(!A || !B) return;
    const pool = SO_EMO.filter(x => x !== A && x !== B && soSrc(x.k) && !soFits(txt, x.n)), dis = [];
    shuffleArray(pool).forEach(x => { if(dis.length < K - 1) dis.push(dis.length % 2 ? [A, x] : [x, B]); });
    const pair = ([x, y]) => `<div style="display:flex;align-items:center;justify-content:center;gap:4px">${[x, y].map(e => `<div style="display:flex;flex-direction:column;align-items:center;gap:1px;width:72px"><div style="width:48px">${soImg(e.k, "48px")}</div><b style="font-size:12px;line-height:1.1;text-align:center">${e.n}</b></div>`).join(`<b style="font-size:16px">+</b>`)}</div>`;
    out.push(qzMake(soStory(story), [[A, B]].concat(dis).map(pair), 0, { raw:true, text:true, prompt:`Bu durumda <b>hangi iki duygu</b> birlikte olur?`, sayParts:[story, "Bu durumda hangi iki duygu birlikte olur?"], gap: 450, replay:true, soAns: a + "+" + b })); });
  return out; }

/* ===================== BAKIŞ AÇISI ===================== */
/* --- O Nerede Arar? (yanlış inanç — Sally-Anne tarzı, kendi hikâyelerimizle): üç kare: biri eşyayı bir yere koyar ve çıkar; öbürü eşyayı başka yere taşır; ilki dönünce nerede arar?
   Kolay: gerçek nerede? (denetim sorusu) Orta: ilk çocuk nerede arar? Zor (okul sonrası): üç kap, eşya iki kez taşınır, ilk çocuk ikinci taşımayı görmez --- */
const SO_PLACE = [ { k:"bag", n:"çanta", l:"çantaya", i:"çantada" }, { k:"box", n:"kutu", l:"kutuya", i:"kutuda" }, { k:"bucket", n:"kova", l:"kovaya", i:"kovada" } ];
const SO_THING = [ { k:"ball", n:"top", a:"topu", g:"topunu" }, { k:"teddy", n:"ayıcık", a:"ayıcığı", g:"ayıcığını" }, { k:"car", n:"araba", a:"arabayı", g:"arabasını" }, { k:"apple", n:"elma", a:"elmayı", g:"elmasını" } ];
function soPanel(inner, cap){ return `<div style="display:flex;flex-direction:column;align-items:center;gap:2px;flex:1 1 0;min-width:0;max-width:120px;background:#fff;border:2px solid #D7C6E6;border-radius:10px;padding:4px;box-sizing:border-box"><div style="display:flex;align-items:flex-end;justify-content:center;gap:2px;min-height:44px;width:100%;min-width:0">${inner}</div><div style="font-size:12px;font-weight:700;line-height:1.2;text-align:center;color:#3B2A4D;overflow-wrap:anywhere">${cap}</div></div>`; }
function soSallyTrials(){ const t = yzT(), pre = isPre(), out = [];
  for(let g = 0; g < 100 && out.length < SO_N(); g++){ const [A, B] = shuffleArray(SO_KIDS.slice()).slice(0, 2), th = randomItem(SO_THING), three = !pre && t === 2, P = shuffleArray(SO_PLACE.slice()).slice(0, three ? 3 : 2), [p1, p2, p3] = P;
    const s1 = `${A.n} ${th.a} ${p1.l} koydu ve odadan çıktı.`, s2 = `${B.n} ${th.a} ${p1.i}n alıp ${p2.l} koydu.`, s3 = three ? `${A.n} pencereden bunu gördü ve uzaklaştı. Sonra ${B.n} ${th.a} ${p3.l} taşıdı.` : "";
    const ic = (k, s) => `<span style="flex:0 1 ${s}px;max-width:${s}px;min-width:0;display:inline-block"><img src="${soSrc(k)}" alt="" draggable="false" style="width:100%;height:auto;max-height:${s}px;object-fit:contain;display:block"></span>`;   /* KURAL (O Nerede Arar? kareleri, 2026-12-03): dört karede (üç kap) resimler daralır; kareler küçük telefonda dikeyde ve yatayda taşmıyordu */
    const panels = soPanel(ic(A.k, 40) + ic(th.k, 22) + ic(p1.k, 30), `${A.n} → ${p1.n}`) + soPanel(ic(B.k, 40) + ic(th.k, 22) + ic(p2.k, 30), `${B.n} → ${p2.n}`) + (three ? soPanel(ic(B.k, 40) + ic(th.k, 22) + ic(p3.k, 30), `${B.n} → ${p3.n}`) : "") + soPanel(ic(A.k, 40) + `<b style="font-size:22px">?</b>`, `${A.n} döndü`);
    const real = t === 0, ans = real ? (three ? p3 : p2) : (three ? p2 : p1), q = real ? `${szCap(th.n)} <b>şimdi</b> nerede?` : `${A.n} ${th.g} <b>nerede arar</b>?`;
    const story = [s1, s2, s3, `${A.n} odaya döndü.`].filter(Boolean).join(" ");
    out.push(qzMake(`<div style="display:flex;flex-direction:column;gap:6px;align-items:center;width:100%"><div style="display:flex;gap:4px;justify-content:center;width:100%;max-width:380px">${panels}</div></div>`, [ans].concat(P.filter(x => x !== ans)).map(x => soPic(x.k)), 0, { raw:true, prompt: q, sayParts:[story, q.replace(/<[^>]+>/g, "")], gap: 500, replay:true, soAns: ans.n })); }
  return out; }

/* --- Kutuda Ne Var Sanır? (beklenmedik içerik): kurabiye kutusunun içinden kalem çıkar. Kolay: kutuda gerçekte ne var? Orta: kutuyu hiç açmayan arkadaş ne sanır? Zor: sen açmadan önce ne sanmıştın? --- */
const SO_BOXES = [ { out:"EF:kurabiye", ok:"kurabiye", in:"pencil", inn:"kalem" }, { out:"chocolate", ok:"çikolata", in:"key", inn:"anahtar" }, { out:"egg", ok:"yumurta", in:"ball", inn:"top" }, { out:"apple", ok:"elma", in:"nail", inn:"çivi" },
  /* KURAL (soru havuzu dar kalmaz, 2026-12-13 b): Kutuda Ne Var Sanır? 4 → 15 kutu; yeni kutular uygulamadaki var olan resimlerle. Önce 6 – 10 soruluk oturumda aynı kutu iki üç kez geliyordu. İçinden çıkan nesne Zor'daki ek seçeneklerden (ayıcık, kupa, tarak) biri olmaz */
  { out:"banana", ok:"muz", in:"spoon", inn:"kaşık" }, { out:"orange", ok:"portakal", in:"sock", inn:"çorap" }, { out:"strawberry", ok:"çilek", in:"slipper", inn:"terlik" }, { out:"milk", ok:"süt", in:"paintbrush", inn:"fırça" },
  { out:"cheese", ok:"peynir", in:"sharpener", inn:"kalemtıraş" }, { out:"bread", ok:"ekmek", in:"scissors", inn:"makas" }, { out:"grapes", ok:"üzüm", in:"hammer", inn:"çekiç" }, { out:"tea", ok:"çay", in:"bracelet", inn:"bilezik" },
  { out:"potato", ok:"patates", in:"magnet", inn:"mıknatıs" }, { out:"onion", ok:"soğan", in:"flashlight", inn:"el feneri" }, { out:"flour", ok:"un", in:"rope", inn:"ip" } ];
function soBoxTrials(){ const t = yzT(), out = [], bc = mkCycle(SO_BOXES.map((_, i) => i));
  for(let g = 0; g < 60 && out.length < SO_N(); g++){ const B = SO_BOXES[bc()], kid = randomItem(SO_KIDS), mode = t === 0 ? "real" : t === 1 ? "other" : (g % 2 ? "self" : "other"); if(!soSrc(B.out) || !soSrc(B.in)) continue;
    const box = (lab, open) => `<div style="position:relative;width:70px;height:62px;flex:0 0 auto"><div style="position:absolute;left:4px;right:4px;bottom:0;height:44px;background:#F3D9A6;border:2.5px solid #8D6E63;border-radius:6px"></div>${open ? `<div style="position:absolute;left:0;right:22px;top:2px;height:12px;background:#E8C98A;border:2.5px solid #8D6E63;border-radius:4px;transform:rotate(-18deg)"></div>` : `<div style="position:absolute;left:0;right:0;top:12px;height:12px;background:#E8C98A;border:2.5px solid #8D6E63;border-radius:4px"></div>`}<div style="position:absolute;left:20px;bottom:8px;width:30px;height:30px">${soImg(lab, "30px")}</div></div>`;
    const panels = `<div style="display:flex;gap:10px;align-items:flex-end;justify-content:center">${box(B.out, false)}<b style="font-size:20px">→</b>${box(B.in, true)}</div>`;
    const story = `Bu bir ${B.ok} kutusu. Kutuyu açtık: içinden ${B.inn} çıktı! ${kid.n} kutuyu hiç açmadı.`;
    const q = mode === "real" ? "Kutunun içinde <b>gerçekte</b> ne var?" : mode === "other" ? `${kid.n} kutuda <b>ne var sanır</b>?` : "Kutuyu açmadan önce <b>sen</b> içinde ne var sanmıştın?";
    const ans = mode === "real" ? B.in : B.out, other = mode === "real" ? B.out : B.in, extra = randomItem(["teddy","cup","comb"].filter(x => soSrc(x)));
    out.push(qzMake(soStory(story, panels), [ans, other].concat(t === 2 && extra ? [extra] : []).map(soPic), 0, { raw:true, prompt: q, sayParts:[story, q.replace(/<[^>]+>/g, "")], gap: 450, replay:true, soAns: mode + ans })); }
  return out; }

/* --- Kim Biliyor? (görmek bilmeyi sağlar): iki çocuktan biri kutunun içine bakar ya da konuşmayı duyar, öbürü bakmaz / duymaz. Kim bilir? Zor'da "kim bilmez?" diye sorulur --- */
const SO_KNOW = [ ["{a} kutunun içine baktı. {b} sadece kutuyu tuttu.", "Kutuda ne olduğunu"], ["{a} öğretmeni dinliyordu. {b} kulaklarını kapatmıştı.", "Öğretmenin ne söylediğini"], ["{a} pencereden dışarı baktı. {b} gözlerini kapatmıştı.", "Dışarıda yağmur yağdığını"],
  ["{a} mektubu okudu. {b} zarfı açmadan bıraktı.", "Mektupta ne yazdığını"], ["{a} saklanan arkadaşını gördü. {b} o sırada arkasını dönmüştü.", "Arkadaşın nerede saklandığını"],
  ["{a} dolabın kapağını açıp içine baktı. {b} dolabın önünden geçip gitti.","Dolapta ne olduğunu"],
  ["{a} kitabın son sayfasını okudu. {b} kitabı hiç açmadı.","Hikâyenin nasıl bittiğini"],
  ["{a} annesinin fısıldadığını duydu. {b} o sırada başka odadaydı.","Annenin ne fısıldadığını"],
  ["{a} hediye paketini açtı. {b} paketi yalnızca dışından gördü.","Paketten ne çıktığını"],
  ["{a} çorbanın tadına baktı. {b} çorbaya hiç dokunmadı.","Çorbanın tuzlu olup olmadığını"],
  ["{a} tahtadaki yazıyı okudu. {b} tahtaya arkası dönük oturuyordu.","Tahtada ne yazdığını"],
  ["{a} çantanın fermuarını açıp içine baktı. {b} çantayı yalnızca taşıdı.","Çantada ne olduğunu"],
  ["{a} telefonda dedesiyle konuştu. {b} o sırada bahçede oynuyordu.","Dedenin ne söylediğini"],
  ["{a} haritayı açıp baktı. {b} haritayı açmadan cebine koydu.","Yolun nereden gittiğini"],
  ["{a} perdenin arkasına baktı. {b} perdeye hiç yaklaşmadı.","Perdenin arkasında ne olduğunu"],
  ["{a} kavanozun kapağını açıp içine baktı. {b} kavanoza hiç dokunmadı.","Kavanozda ne olduğunu"],
  ["{a} anahtar deliğinden odaya baktı. {b} koridorda bekledi.","Odada kimin olduğunu"],
  ["{a} öğretmenin duyurusunu dinledi. {b} o sırada tuvaletteydi.","Gezinin hangi gün olduğunu"],
  ["{a} zarfın içindeki davetiyeyi okudu. {b} zarfı masada bıraktı.","Doğum gününün nerede olacağını"],
  ["{a} buzdolabını açıp baktı. {b} mutfağa hiç girmedi.","Buzdolabında süt olup olmadığını"] ];
function soKnowTrials(){ const t = yzT(), out = [];
  /* KURAL (soru havuzu dar kalmaz, 2026-12-13 a): hikâye havuzdan karılarak sırayla çekilir — aynı hikâye bir oturumda iki kez gelmez (önce her soruda rastgele seçiliyordu; 5 hikâyeyle 6–10 soruluk oturumda yineleme kaçınılmazdı) */
  const D = shuffleArray(SO_KNOW.slice());
  for(let g = 0; g < 60 && out.length < SO_N(); g++){ const [A, B] = shuffleArray(SO_KIDS.slice()).slice(0, 2), [tx, what] = D[g % D.length], neg = t === 2 && g % 2, story = tx.replace("{a}", A.n).replace("{b}", B.n);
    const q = neg ? `${what} kim <b>bilmez</b>?` : `${what} kim <b>bilir</b>?`, ans = neg ? B : A;
    out.push(qzMake(soStory(story), [ans].concat([A, B].filter(x => x !== ans)).concat(t >= 1 ? [] : []).map(x => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><div style="width:70px">${soImg(x.k, "70px")}</div><b style="font-size:15px">${x.n}</b></div>`), 0, { raw:true, prompt: q, sayParts:[story, q.replace(/<[^>]+>/g, "")], gap: 450, replay:true, soAns: ans.n })); }
  return out; }

/* --- Ne İster? (istek ve tercih): kahramanın sevdiği ve sevmediği şeyler söylenir; o hangisini ister? Zor'da kendi tercihimizle karışmasın: "sen topu seversin ama …" --- */
const SO_ITEMS = [ { k:"FV:carrot", n:"havuç", a:"havucu" }, { k:"apple", n:"elma", a:"elmayı" }, { k:"banana", n:"muz", a:"muzu" }, { k:"ball", n:"top", a:"topu" }, { k:"kite", n:"uçurtma", a:"uçurtmayı" }, { k:"drum", n:"davul", a:"davulu" }, { k:"teddy", n:"ayıcık", a:"ayıcığı" }, { k:"car", n:"araba", a:"arabayı" }, { k:"strawberry", n:"çilek", a:"çileği" } ];
function soWantTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 3, 3][t] : [3, 3, 4][t], out = [], I = SO_ITEMS.filter(x => soSrc(x.k));
  for(let g = 0; g < 80 && out.length < SO_N(); g++){ const kid = randomItem(SO_KIDS), [like, hate, ...rest] = shuffleArray(I.slice());
    let story = `${kid.n} ${like.a} çok sever, ${hate.a} hiç sevmez.`, dis = [hate].concat(rest); if(t === 2){ const you = rest[0]; story = `Sen ${you.a} seversin. ${kid.n} ise ${like.a} çok sever, ${hate.a} hiç sevmez.`; dis = [you, hate].concat(rest.slice(1)); }   /* Zor: kendi sevdiğimiz şey çeldiricidir */
    dis = dis.slice(0, K - 1); const q = `${kid.n} <b>hangisini ister</b>?`;
    out.push(qzMake(soStory(story, `<div style="width:56px">${soImg(kid.k, "56px")}</div>`), [like].concat(dis).map(x => soPic(x.k)), 0, { raw:true, prompt: q, sayParts:[story, q.replace(/<[^>]+>/g, "")], gap: 450, replay:true, soAns: like.n })); }
  return out; }

/* --- Hediye Seç: kime hediye alıyoruz, o neyi sever? Onun ilgisine uyan hediyeyi seç (kendi sevdiğimizi değil). Zor'da çeldiricilerden biri çocukların sevdiği bir oyuncaktır --- */
const SO_GIFT = [ ["Dede bahçeyle uğraşmayı çok sever.", "wateringcan", "dedeye"], ["Abla resim yapmayı çok sever.", "paint", "ablaya"], ["Arkadaşın top oynamayı çok sever.", "ball", "arkadaşına"], ["Anne kitap okumayı ve not almayı sever.", "notebook", "anneye"],
  ["Amca müzik yapmayı sever.", "drum", "amcaya"], ["Teyze çay içmeyi çok sever.", "tea", "teyzeye"], ["Kardeşin uçurtma uçurmaya bayılır.", "kite", "kardeşine"], ["Nine örgü örerken iyi görmek ister.", "glasses", "nineye"],
  /* KURAL (soru havuzu dar kalmaz, 2026-12-13 b): Hediye Seç 8 → 14 hediye; yeni hediyeler uygulamadaki var olan resimlerle. Bir hikâyeye iki hediye birden uymaz (el feneri "iyi görmek ister" hikâyesine de uyabileceği için alınmadı) */
  ["Dayı kışın boynu üşüyor diye söylenir.", "atki", "dayıya"], ["Kuzenin bisiklete binmeyi çok sever.", "helmet", "kuzenine"], ["Hala süslenmeyi, takı takmayı sever.", "bracelet", "halaya"],
  ["Babaanne sıcak odada elini sallayıp serinlemeye çalışır.", "handfan", "babaanneye"], ["Baba güneşte balık tutar; başı yanar.", "cap", "babaya"], ["Komşu teyze yağmurda yürüyüşe çıkar, ıslanır.", "yagmurluk", "komşu teyzeye"] ];
function soGiftTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 3, 3][t] : [3, 3, 4][t], out = [], G = SO_GIFT.filter(x => soSrc(x[1]));
  shuffleArray(G.slice()).slice(0, SO_N()).forEach(([story, gift, dat]) => { const toy = t === 2 ? ["teddy","car","puzzle"].filter(x => x !== gift && soSrc(x)) : []; const dis = toy.slice(0, 1).concat(shuffleArray(G.map(x => x[1]).filter(x => x !== gift && !toy.includes(x)))).slice(0, K - 1);
    const q = `${szCap(dat)} <b>hangi hediyeyi</b> alırsın?`;
    out.push(qzMake(soStory(story), [gift].concat(dis).map(soPic), 0, { raw:true, prompt: q, sayParts:[story, q.replace(/<[^>]+>/g, "")], gap: 450, replay:true, soAns: gift })); });
  return out; }

/* --- Onun Bildiğini O Bilir mi? (okul öncesinde yok; ikinci düzey yanlış inanç): A eşyayı koyar ve çıkar; B taşır; A gizlice görür ama B bunu bilmez. B'ye göre A nerede arar? Kolay: A nerede? (birinci düzey) --- */
function so2ndTrials(){ const t = yzT(), out = [];
  for(let g = 0; g < 60 && out.length < SO_N(); g++){ const [A, B] = shuffleArray(SO_KIDS.slice()).slice(0, 2), th = randomItem(SO_THING), [p1, p2] = shuffleArray(SO_PLACE.slice()).slice(0, 2);
    const story = `${A.n} ${th.a} ${p1.l} koydu ve dışarı çıktı. ${B.n} ${th.a} ${p2.l} taşıdı. ${A.n} bunu pencereden gizlice gördü ama ${B.n}, ${A.g} gördüğünü bilmiyor.`;
    const kind = t === 0 ? "first" : "second", q = kind === "first" ? `${A.n} ${th.g} nerede arar?` : `${B.d} göre, ${A.n} ${th.g} nerede arar?`, ans = kind === "first" ? p2 : p1;
    out.push(soTextQ(soStory(story), story + " " + q, [ans.i, (ans === p1 ? p2 : p1).i].concat(t === 2 ? ["Hiçbir yerde aramaz"] : []).map(x => szCap(x)), 0, { prompt: q, soAns: ans.n })); }
  return out; }

/* ===================== SOSYAL ÇIKARIM ===================== */
/* --- Uygun Cevap (Dinle ve Cevapla'dan uyarlama: soruyu cevaplamak yerine duruma uygun karşılığı seçmek). Durum ve söylenen söz okunur; en uygun cevap hangisi? --- */
/* KURAL (yazı boyu ipucu vermez, 2026-12-14 d; tahminle geçme denetimi): Uygun Cevap, Yardım Et ve Kırıcı Söz'de doğru seçenek hep en uzun cümle olmaz — Uygun Cevap'ta doğru cevap %82 en uzundu; yanlış cevaplar da cümle oldu, boylar karıştı (doğru en uzun / en kısa olma oranı üçte bire yakın) */
const SO_REPLY = [ ["Arkadaşın düştü ve dizini acıttı.", "İyi misin? Kalkmana yardım edeyim.", "Ha ha, düştün! Hiç dikkat etmiyorsun ki.", "Topu bana at da oyuna devam edelim."], ["Öğretmen “Günaydın çocuklar!” dedi.", "Günaydın öğretmenim!", "Bugün öğle yemeğinde ne yiyeceğiz?", "Ben çok yoruldum, uyumak istiyorum."],
  ["Arkadaşın “Resmimi beğendin mi?” diye sordu.", "Çok güzel olmuş, renkleri sevdim.", "Benimki daha güzel.", "Bilmem, başka şey konuşalım."], ["Annen “Sofraya gel, yemek hazır” dedi.", "Tamam anne, geliyorum.", "Yemek istemiyorum.", "Televizyon çok güzel."],
  ["Bir arkadaşın “Doğum günüme gelir misin?” dedi.", "Çok isterim, teşekkür ederim!", "Pasta var mı yoksa gelmem.", "Ne zaman, umurumda değil."], ["Kardeşin oyuncağını kırdığı için ağlıyor.", "Üzülme, birlikte yapıştırmayı deneyelim.", "Sen kırdın, sen ağla.", "Benim oyuncağım daha güzel."],
  ["Komşu teyze sana kurabiye ikram etti.", "Teşekkür ederim, çok lezzetli.", "Bir tane daha ver, bu az geldi.", "Ben kurabiye sevmem, al bunu."], ["Arkadaşın “Oyunu kaybettim” diyerek üzüldü.", "Bir dahaki sefere kazanabilirsin.", "Çünkü sen hiç iyi oynamıyorsun.", "Ben kazandım, yaşasın!"],
  ["Yeni gelen bir çocuk “Merhaba, adım Deniz” dedi.", "Merhaba Deniz, hoş geldin! Tanıştığımıza sevindim.", "Seni tanımıyorum, benimle konuşma, başka yere otur.", "Git başka yerde otur."], ["Öğretmen “Bu soruyu kim bilir?” diye sordu ve sen biliyorsun.", "Parmak kaldırıp sıramı beklerim.", "Hemen ayağa kalkıp bağırarak söylerim.", "Arkadaşımın kulağına söylerim."],
  ["Arkadaşın “Kalemimi kaybettim” dedi.","İstersen benimkini kullanabilirsin.","Dikkat etseydin kaybetmezdin.","Bugün hava çok güzel."],
  ["Ninen “Nasılsın yavrum?” diye sordu.", "İyiyim nineciğim, sen nasılsın?", "Sana ne, sorma bana böyle şeyler.", "Televizyonda şimdi çizgi film var."],
  ["Arkadaşın yeni ayakkabılarını gösterdi.", "Çok güzelmiş, güle güle giy.", "Benimkiler seninkilerden daha pahalı.", "Karnım acıktı."],
  ["Öğretmen “Ödevini neden yapmadın?” diye sordu.", "Özür dilerim, yarın getireceğim.", "Canım istemedi, bundan sonra da yapmam.", "Teneffüs ne zaman?"],
  ["Kardeşin “Benimle oynar mısın?” dedi.", "Olur, hangi oyunu oynayalım?", "Git başımdan, beni rahat bırak.", "Ayakkabımı gördün mü, nerede?"],
  ["Arkadaşın “Dedem hastanede” dedi.", "Çok geçmiş olsun, çabuk iyileşsin.", "Benim dedem hiç hasta olmaz.", "Bugün okulda öğle yemeğinde ne var?"],
  ["Baban “Bana yardım eder misin?” dedi.", "Tabii baba, ne yapmamı istersin?", "Hep ben mi yapacağım? Başkası yapsın.", "Topumu gördün mü, odada mı kaldı?"],
  ["Bir arkadaşın “Bu oyunu bilmiyorum” dedi.", "İstersen sana öğretebilirim.", "Bunu bilmeyen mi var? Çok kolay.", "Benim kırmızı bir kalemim var."],
  ["Bakkal amca “İyi günler” dedi.", "Size de iyi günler.", "Bana ne, ben selam vermem.", "Benim ayakkabım yeni."],
  ["Arkadaşın “Yarışmayı kazandım!” dedi.", "Tebrik ederim, çok sevindim!", "Şansın varmış, o kadar.", "Benim de kedim var."] ];
function soReplyTrials(){ const t = yzT(), K = [2, 3, 3][t], out = [];
  shuffleArray(SO_REPLY.slice()).slice(0, SO_N()).forEach(([sit, ok, b1, b2]) => out.push(soTextQ(soStory(sit), sit + " En uygun cevap hangisi?", [ok, b1, b2].slice(0, K), 0, { prompt:"En <b>uygun cevap</b> hangisi?", soAns: ok })));
  return out; }

/* --- Doğru Davranış mı? (Saçma mı?'dan uyarlama: anlamsızlık yerine davranışın uygunluğunu yargılamak). Kısa durum okunur; bu doğru bir davranış mı? Doğru – Yanlış düğmeleri sabit sırada --- */
const SO_BEH = [ ["Can sırada beklerken öne geçti.", 0], ["Elif oyuncağını kardeşiyle paylaştı.", 1], ["Mert kütüphanede yüksek sesle şarkı söyledi.", 0], ["Ayşe yere düşen çöpü alıp çöp kutusuna attı.", 1], ["Ali arkadaşının resmini izinsiz aldı.", 0],
  ["Elif hapşırırken ağzını kapattı.", 1], ["Can konuşan öğretmenin sözünü kesti.", 0], ["Mert yemekten sonra tabağını mutfağa götürdü.", 1], ["Ayşe arkadaşına yeni gelen bir çocuğu tanıştırdı.", 1], ["Ali kaybeden arkadaşıyla dalga geçti.", 0],
  ["Can yolda karşıdan karşıya yeşil ışıkta geçti.", 1], ["Elif öfkelenince oyuncağını fırlattı.", 0], ["Mert yardım ettiği için annesine teşekkür etti.", 1], ["Ayşe arkadaşının sırrını herkese anlattı.", 0], ["Ali hasta olan arkadaşını aradı.", 1], ["Can başkasının bisikletine sormadan bindi.", 0],
  ["Zeynep otobüste yaşlı bir teyzeye yerini verdi.",1],
  ["Emre parkta salıncak sırasını bekledi.",1],
  ["Deniz arkadaşına lakap takıp güldü.",0],
  ["Ece ödünç aldığı kitabı temiz geri verdi.",1],
  ["Kaan sinemada film boyunca yüksek sesle konuştu.",0],
  ["Defne kapıyı arkasından gelen için tuttu.",1],
  ["Burak çöpünü yere attı.",0],
  ["Selin oyunu kaybedince oyun tahtasını devirdi.",0] ];
function soBehTrials(){ const out = [], S = shuffleArray(SO_BEH.slice()), yes = S.filter(x => x[1]), no = S.filter(x => !x[1]), N = SO_N();
  for(let i = 0; i < N; i++){ const it = (i % 2 ? no : yes)[Math.floor(i / 2) % (i % 2 ? no : yes).length]; if(!it) continue;
    out.push(phQ(soStory(it[0]), [`<b style="font-size:20px;line-height:1.2;color:#1E8E4B">✓<br>Doğru</b>`, `<b style="font-size:20px;line-height:1.2;color:#C62828">✗<br>Yanlış</b>`], it[1] ? 0 : 1, { raw:true, text:true, fixed:true, prompt:"Bu <b>doğru bir davranış</b> mı?", sayParts:[it[0], "Bu doğru bir davranış mı?"], gap: 400, replay:true, soAns: it[1] }, true)); }
  return shuffleArray(out); }

/* --- Şaka mı Gerçek mi? (okul öncesinde yok): söylenen söz şaka mı, gerçek mi? Bağlam ipucu verir (gülümseyerek söyledi, abartılı söz) --- */
const SO_JOKE = [ ["Babası gülerek “Bu çanta o kadar ağır ki içinde fil var!” dedi.", 1], ["Öğretmen “Yarın okul saat dokuzda başlayacak” dedi.", 0], ["Ali kahkahayla “Kedim bugün bana matematik öğretti!” dedi.", 1], ["Annesi “Dışarıda yağmur yağıyor, şemsiyeni al” dedi.", 0],
  ["Arkadaşı göz kırparak “Bu pastayı bir lokmada yerim!” dedi.", 1], ["Doktor “Bu ilacı günde iki kez iç” dedi.", 0], ["Dedesi gülümseyerek “Ben yüz yaşında bir dinozorum” dedi.", 1], ["Ablası “Saat beşte eve döneceğim” dedi.", 0],
  ["Elif gülerek “Bu sabah aya gidip geldim” dedi.", 1], ["Can “Ayakkabımın bağcığı çözüldü” dedi.", 0],
  ["Abisi gülerek “O kadar acıktım ki bir fili bile yerim!” dedi.",1],
  ["Babası “Arabanın anahtarı masanın üstünde” dedi.",0],
  ["Teyzesi gülümseyerek “Bu çorap o kadar büyük ki içinde uyuyabilirsin!” dedi.",1],
  ["Öğretmen “Yarın resim defterinizi getirin” dedi.",0],
  ["Mert kıkırdayarak “Balığım bugün bana günaydın dedi!” dedi.",1],
  ["Annesi “Fırındaki kek yarım saate pişer” dedi.",0],
  ["Ninesi gülerek “Bu karpuz o kadar büyük ki içine ev kurulur!” dedi.",1],
  ["Zeynep “Bugün sınıfa yeni bir öğrenci geldi” dedi.",0],
  ["Amcası gülerek “O kadar çok yağmur yağdı ki balıklar sokakta yüzüyor!” dedi.",1],
  ["Kaptan “Gemi birazdan limandan ayrılacak” dedi.",0] ];
/* KURAL (soru havuzu dar kalmaz, 2026-12-13 a): yazılı soru havuzu her düzeyde bir oturumun en az iki katıdır ve okul sonrası en az 20, okul öncesi en az 12 kayıt tutar — çocuk çalışmayı arka arkaya açtığında aynı soruları görmez. Şaka mı Gerçek mi? 10 → 20, Ne Demek İstiyor? 8 → 20, Uygun Cevap 10 → 20, Doğru Davranış mı? 16 → 24, Nasıl Yardım Edersin? 8 → 20, Kırıcı Söz 6 → 20, Nezaket Sözleri 10 → 25, Kim Biliyor? 5 → 20, Karışık Duygular 8 → 20. Yeni kayıt eklenirken var olan kayıtlar silinmez; ölçüm: soru_havuzu.py */
function soJokeTrials(){ const out = [];
  shuffleArray(SO_JOKE.slice()).slice(0, SO_N()).forEach(([s, j]) => out.push(phQ(soStory(s), [`<b style="font-size:19px;line-height:1.2;color:#7E3FA8">😄<br>Şaka</b>`, `<b style="font-size:19px;line-height:1.2;color:#1F3A5C">📌<br>Gerçek</b>`], j ? 0 : 1, { raw:true, text:true, fixed:true, prompt:"Bu söz <b>şaka mı</b>, <b>gerçek mi</b>?", sayParts:[s, "Bu söz şaka mı, gerçek mi?"], gap: 400, replay:true, soAns: j }, true)));
  return out; }

/* --- Ne Demek İstiyor? (okul öncesinde yok): dolaylı söz ve deyimler. Söyleyen aslında ne demek istiyor? --- */
const SO_MEAN = [ ["Ayşe pencerenin yanında titreyerek “Burası çok soğuk” dedi.", "Pencerenin kapatılmasını istiyor.", "Soğuğu çok seviyor.", "Hava durumunu anlatıyor."], ["Öğretmen “Sınıf çok gürültülü oldu” dedi.", "Sessiz olmamızı istiyor.", "Gürültüyü seviyor.", "Ders bitti diyor."],
  ["Arkadaşın “Kalemim yok” dedi.", "Ona kalem vermemizi istiyor.", "Kalem almak istemiyor.", "Kalemini evde sevdiğini söylüyor."], ["Annesi “Odan savaş alanına dönmüş” dedi.", "Odanın çok dağınık olduğunu söylüyor.", "Odada savaş olduğunu söylüyor.", "Odanın güzel olduğunu söylüyor."],
  ["Dedesi “Gözüm yollarda kaldı” dedi.", "Bizi çok beklediğini söylüyor.", "Gözünün yolda düştüğünü söylüyor.", "Yola bakmayı sevdiğini söylüyor."], ["Can “Karnım zil çalıyor” dedi.", "Çok acıktığını söylüyor.", "Karnında zil olduğunu söylüyor.", "Zil sesi duyduğunu söylüyor."],
  ["Elif “Ayaklarıma kara sular indi” dedi.", "Çok yürüyüp yorulduğunu söylüyor.", "Ayaklarının ıslandığını söylüyor.", "Denize girdiğini söylüyor."], ["Babası “Kulağın bende olsun” dedi.", "Onu dikkatle dinlememizi istiyor.", "Kulağımızı istiyor.", "Kulağının ağrıdığını söylüyor."],
  ["Annesi dağınık masaya bakıp “Bu masa ne zaman toplanacak acaba?” dedi.","Masayı toplamamızı istiyor.","Saati öğrenmek istiyor.","Masayı çok beğendiğini söylüyor."],
  ["Öğretmen “Arka sıradan ses geliyor” dedi.","Arka sıradakilerin susmasını istiyor.","Arka sırada müzik çaldığını söylüyor.","Arka sıraya oturmak istiyor."],
  ["Ali “Bu çanta taş gibi” dedi.","Çantanın çok ağır olduğunu söylüyor.","Çantanın içinde taş olduğunu söylüyor.","Çantayı çok sevdiğini söylüyor."],
  ["Ablası “Ağzın kulaklarına varmış” dedi.","Çok sevindiğimizi fark ettiğini söylüyor.","Ağzımızın büyüdüğünü söylüyor.","Kulağımızın kirli olduğunu söylüyor."],
  ["Babası “İçeride ışıklar boşuna yanıyor” dedi.","Işıkları kapatmamızı istiyor.","Işıkları çok sevdiğini söylüyor.","Lambanın bozulduğunu söylüyor."],
  ["Zeynep “Bu soruyu çözerken kafam karıştı” dedi.","Soruyu anlamakta zorlandığını söylüyor.","Saçının dağıldığını söylüyor.","Başının ağrıdığını söylüyor."],
  ["Ninesi “Bugün kuş gibi hafifim” dedi.","Kendini çok iyi hissettiğini söylüyor.","Uçabildiğini söylüyor.","Kuş beslediğini söylüyor."],
  ["Arkadaşın boş suluğunu sallayıp “Suyum bitmiş” dedi.","Biraz su istiyor.","Suyu sevmediğini söylüyor.","Suluğunu satmak istiyor."],
  ["Annesi “Televizyonun sesi sokaktan duyuluyor” dedi.","Sesi kısmamızı istiyor.","Sokakta televizyon olduğunu söylüyor.","Sesi açmamızı istiyor."],
  ["Mert “Bu kitabı bir solukta okudum” dedi.","Kitabı çok hızlı okuduğunu söylüyor.","Okurken nefesini tuttuğunu söylüyor.","Kitabı okumadığını söylüyor."],
  ["Dayısı “Bu işte benim de parmağım var” dedi.","O işe kendisinin de katıldığını söylüyor.","Parmağının sıkıştığını söylüyor.","Parmaklarını saydığını söylüyor."],
  ["Elif, kapıda ıslak ayakkabılarıyla duran kardeşine “Yerler yeni silindi” dedi.","Ayakkabılarını çıkarmasını istiyor.","Yerleri onun silmesini istiyor.","Yerlerin eski olduğunu söylüyor."] ];
function soMeanTrials(){ const t = yzT(), K = [2, 3, 3][t], out = [];
  shuffleArray(SO_MEAN.slice()).slice(0, SO_N()).forEach(([s, ok, b1, b2]) => out.push(soTextQ(soStory(s), s + " Aslında ne demek istiyor?", [ok, b1, b2].slice(0, K), 0, { prompt:"Aslında <b>ne demek istiyor</b>?", soAns: ok })));
  return out; }

/* --- Konuşma Sırası: iki–üç çocuk konuşuyor; son söz birine yöneltilmiş bir sorudur. Şimdi kim konuşmalı? Zor'da biri sözü kesmek istiyor: kim beklemeli? --- */
/* KURAL (Kim Biliyor? ve Konuşma Sırası seçenekleri, 2026-12-03; alan denetimi): seçenekler çocuk resmi + adıdır; yazılı seçenek gibi alt alta tam satır dizilmez (küçük telefonda üçüncü seçenek
   ekranın altına taşıyordu), resimli kart olarak yan yana dizilir (text yok) */
function soTurnTrials(){ const t = yzT(), pre = isPre(), out = [];
  const LINES = [ ["Hafta sonu ne yaptın, {b}?", "{b}"], ["{b}, en sevdiğin renk hangisi?", "{b}"], ["Sence bu oyunu kim kazanır, {b}?", "{b}"], ["{b}, bana kalemini verir misin?", "{b}"] ];
  for(let g = 0; g < 60 && out.length < SO_N(); g++){ const three = t >= 1 || !pre, K = three ? 3 : 2, kids = shuffleArray(SO_KIDS.slice()).slice(0, K), [A, B, C] = kids, [l] = randomItem(LINES);
    const bubble = (kid, txt) => `<div style="display:flex;align-items:center;gap:6px"><div style="width:40px;flex:0 0 auto">${soImg(kid.k, "40px")}</div><div style="background:#fff;border:2px solid #D7C6E6;border-radius:12px;padding:5px 9px;font-size:14px;font-weight:700;color:#1C2B39">${txt}</div></div>`;
    let lines = [bubble(A, l.replace("{b}", B.n))], q = "Şimdi <b>kim konuşmalı</b>?", ans = B, story = `${A.n}: ${l.replace("{b}", B.n)}`;
    if(t === 2 && C){ lines.push(`<div style="font-size:13px;font-weight:700;color:#7E3FA8;text-align:center">${C.n} de bir şey söylemek istiyor.</div>`); q = "Kim <b>sırasını beklemeli</b>?"; ans = C; story += ` ${C.n} de bir şey söylemek istiyor.`; }
    out.push(qzMake(`<div style="display:flex;flex-direction:column;gap:6px;align-items:flex-start;max-width:340px;margin:0 auto">${lines.join("")}</div>`, [ans].concat(kids.filter(x => x !== ans)).map(x => `<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><div style="width:64px">${soImg(x.k, "64px")}</div><b style="font-size:15px">${x.n}</b></div>`), 0, { raw:true, prompt: q, sayParts:[story, q.replace(/<[^>]+>/g, "")], gap: 450, replay:true, soAns: ans.n })); }
  return out; }

/* --- Nasıl Yardım Edersin?: birinin sorunu anlatılır; en iyi yardım hangisi? (Sorun resimleri gelince resimli olacak) --- */
const SO_HELP = [ ["Nine ağır poşetleri taşımakta zorlanıyor.", "Poşetlerden birini taşırım.", "Hızlıca yanından geçip giderim.", "Poşetlerin içinde ne var diye bakarım."], ["Arkadaşının kalemi kırıldı, ödev yazacak.", "Kendi kalemimi ödünç veririm.", "Kırık kaleme gülerim.", "Ödevi onun yerine yazarım."],
  ["Kardeşin ayakkabısını bağlayamıyor.", "Nasıl bağlandığını gösteririm.", "Ayakkabısını saklarım.", "Bağlamadan koşmasını söylerim."], ["Arkadaşın yeni geldiği okulda yalnız oturuyor.", "Yanına gidip oyuna çağırırım.", "Onu görmezden gelip oynamaya devam ederim.", "Başkalarına onu fısıldayarak anlatırım."],
  ["Annen sofrayı kuruyor.", "Tabakları dağıtırım.", "Yemeğin ne zaman biteceğini sorarım.", "Odama gidip oyun oynarım."], ["Arkadaşın suyunu masaya döktü.", "Peçeteyle silmesine yardım ederim.", "Herkese döktüğünü söylerim.", "Kalkıp giderim."],
  ["Küçük bir çocuk parkta annesini kaybetmiş, ağlıyor.", "Bir büyüğe haber veririm.", "Onu kendi başına bırakırım.", "Onu evime götürürüm."], ["Arkadaşın matematik sorusunu anlamadı.", "Nasıl çözdüğümü anlatırım.", "Cevabı söylemem, saklarım.", "Ona bilmiyorsun derim."],
  ["Öğretmen kucak dolusu kitapla kapıya geldi.","Kapıyı açarım.","Geçmesini beklerim, bir şey yapmam.","Kitapları sayarım."],
  ["Arkadaşının ayakkabı bağcığı çözülmüş, fark etmedi.","Bağcığının çözüldüğünü söylerim.","Düşmesini beklerim.","Arkasından gülerim."],
  ["Deden gözlüğünü bulamıyor.","Onunla birlikte ararım.","Kendi bulsun diye bakmam.","Gözlüğünü saklarım."],
  ["Kardeşin yüksek raftaki kitaba uzanamıyor.","Kitabı ona uzatırım.","Boyunun kısa olduğunu söylerim.","Kitabı kendime alırım."],
  ["Arkadaşın beslenmesini evde unutmuş.","Beslenmemi onunla paylaşırım.","Hepsini onun önünde tek başıma yerim.","Unuttuğunu bütün sınıfa yüksek sesle söylerim."],
  ["Komşunun kedisi ağaçta kalmış, inemiyor.","Bir büyüğe haber veririm.","Ağaca taş atarım.","Yoluma devam ederim."],
  ["Annen çamaşırları asıyor.","Mandalları uzatırım.","Çamaşırları yere atarım.","Dışarı oyuna çıkarım."],
  ["Arkadaşın boya kalemlerini yere dökmüş.","Toplamasına yardım ederim.","Kalemlerin üstünden atlarım.","Kalemlerden birini alırım."],
  ["Yolda birinin cüzdanı düştü, fark etmedi.","Seslenip cüzdanını veririm.","Cüzdanı cebime koyarım.","Görmemiş gibi yaparım."],
  ["Arkadaşın ödev sayfasını bulamıyor.","Hangi sayfa olduğunu gösteririm.","Bulamadığı için gülerim.","Kendi ödevime bakarım."],
  ["Baban market poşetlerini arabadan indiriyor.","Hafif poşetleri ben taşırım.","Poşetleri karıştırırım.","İçeri girip televizyonu açarım."],
  ["Sınıf arkadaşın koltuk değnekleriyle merdivenden iniyor.","Çantasını taşımayı teklif ederim.","Önüne geçip hızla inerim.","Durup merdivende onu izlerim, karışmam."] ];
function soHelpTrials(){ const t = yzT(), K = [2, 3, 3][t], out = [];
  shuffleArray(SO_HELP.slice()).slice(0, SO_N()).forEach(([s, ok, b1, b2]) => out.push(soTextQ(soStory(s), s + " En iyi nasıl yardım edersin?", [ok, b1, b2].slice(0, K), 0, { prompt:"En iyi <b>nasıl yardım edersin</b>?", soAns: ok })));
  return out; }

/* --- Kırıcı Söz (okul öncesinde yok): durumda söylenebilecek sözlerden hangisi karşıdakini kırar? Zor'da kırıcı söz "şaka" kılığındadır --- */
const SO_HURT = [ ["Arkadaşın yeni gözlük taktı.", "Gözlükle çok komik görünüyorsun!", "Gözlüğün sana yakışmış.", "Artık tahtayı daha iyi görüyor musun?"], ["Arkadaşın resim yarışmasında kazanamadı.", "Zaten resmin hiç güzel değildi.", "Bir dahaki sefere yine dene.", "Resminin renkleri çok güzeldi."],
  ["Kardeşin şarkı söylüyor.", "Sesin kulağımı acıtıyor, sus!", "Bu şarkıyı nereden öğrendin?", "Birlikte söyleyelim mi?"], ["Arkadaşın koşuda geride kaldı.", "Kaplumbağa bile senden hızlı!", "Yorulmuş olmalısın, biraz dinlen istersen.", "Yarın okulda birlikte çalışalım mı?"],
  ["Arkadaşın sana kendi yaptığı kurabiyeyi verdi.", "Bu ne biçim kurabiye, çok kötü!", "Teşekkür ederim, eline sağlık.", "Tarifini bana da öğretir misin?"], ["Yeni gelen çocuk Türkçeyi yeni öğreniyor.", "Doğru konuşamıyorsun bile!", "İstersen sana yardım ederim.", "Hangi dilleri biliyorsun?"],
  ["Arkadaşın saçını kısacık kestirmiş.","Saçın çok kötü olmuş!","Yeni saçın sana yakışmış.","Saçını nerede kestirdin?"],
  ["Arkadaşın okurken bir kelimede takıldı.","Okumayı bile bilmiyorsun!","Acele etme, bekliyoruz.","Bu kelime gerçekten zor."],
  ["Kardeşin sana yaptığı resmi gösterdi.","Bu karalama da ne böyle?","Bunu sen mi yaptın, çok güzel!","Bana da öğretir misin?"],
  ["Arkadaşın topu kaçırdı ve takımınız gol yedi.","Senin yüzünden kaybettik!","Olur böyle şeyler, devam edelim.","Bir dahaki sefere tutarsın."],
  ["Arkadaşın yemeğini yavaş yiyor.","Kaplumbağa gibi yiyorsun, bıktım!","Acele etme, seni bekliyorum.","Yemeğin güzel mi?"],
  ["Yeni gelen çocuk oyunun kurallarını bilmiyor.","Sen bu oyunu bozarsın, çekil!","Gel, sana kuralları anlatayım.","İlk turda bizi izleyebilirsin."],
  ["Arkadaşın eski bir çanta taşıyor.","Çantan çok eski, hiç yakışmıyor!","Çantanın rengi çok güzelmiş, nereden aldın?","Çantanda kaç göz var?"],
  ["Arkadaşın tahtada soruyu yanlış çözdü.","Bunu bilmeyen mi olur?","Bu soru beni de zorladı.","Birlikte yeniden bakalım mı?"],
  ["Kardeşin karanlıktan korktuğunu söyledi.","Bebek gibisin, korkak!","Ben de bazen korkuyorum.","İstersen ışığı açık bırakalım."],
  ["Arkadaşın dişlerine tel taktırmış.","Ağzın demir dolu, çok çirkin!","Tel takmak acıtıyor mu?","Dişlerin çok güzel olacak."],
  ["Arkadaşın ip atlarken ipe takıldı.","Sen bunu hiç beceremiyorsun!","Bir daha dene, olacak.","İstersen ipi ben çevireyim."],
  ["Arkadaşının boyu sınıftakilerden kısa.","Sen çok kısasın, top oynayamazsın!","Gel, bizim takımda oyna.","Sen çok hızlı koşuyorsun, kaleye geç."],
  ["Arkadaşın evden getirdiği yemeği yiyor.","Yemeğin iğrenç kokuyor!","Yemeğin güzel görünüyor.","Afiyet olsun."],
  ["Arkadaşın sunum yaparken heyecanlandı, sesi titredi.","Sesin titriyordu, çok komiktin!","Sunumun güzeldi.","Ben de olsam çok heyecanlanırdım, normal bu."] ];
function soHurtTrials(){ const t = yzT(), K = [2, 3, 3][t], out = [];
  shuffleArray(SO_HURT.slice()).slice(0, SO_N()).forEach(([s, bad, k1, k2]) => out.push(soTextQ(soStory(s), s + " Hangi söz onu kırar?", [bad, k1, k2].slice(0, K), 0, { prompt:"Hangi söz onu <b>kırar</b>?", soAns: bad })));
  return out; }

/* --- Nezaket Sözleri: duruma uygun nezaket sözü hangisi? (lütfen, teşekkür ederim, özür dilerim, günaydın, geçmiş olsun, afiyet olsun, kolay gelsin …) --- */
const SO_POL = [ ["Arkadaşından silgisini istiyorsun.", "Lütfen"], ["Biri sana hediye verdi.", "Teşekkür ederim"], ["Yanlışlıkla birinin ayağına bastın.", "Özür dilerim"], ["Sabah okula geldin, öğretmenini gördün.", "Günaydın"], ["Arkadaşın hasta oldu.", "Geçmiş olsun"],
  ["Ailen yemeğe başlıyor.", "Afiyet olsun"], ["Komşun bahçede çalışıyor.", "Kolay gelsin"], ["Arkadaşın yarışmada kazandı.", "Tebrik ederim"], ["Akşam yatmaya gidiyorsun.", "İyi geceler"], ["Biri hapşırdı.", "Çok yaşa"],
  ["Annenden bir bardak su istiyorsun.","Lütfen"],
  ["Arkadaşın yere düşen kalemini alıp sana verdi.","Teşekkür ederim"],
  ["Koşarken arkadaşına çarptın.","Özür dilerim"],
  ["Arkadaşının kulesini yanlışlıkla devirdin.","Özür dilerim"],
  ["Sabah uyandın, mutfakta anneni gördün.","Günaydın"],
  ["Teyzen ameliyat olmuş, onu ziyarete gittin.","Geçmiş olsun"],
  ["Arkadaşın beslenmesini yemeye başladı.","Afiyet olsun"],
  ["Görevli merdivenleri siliyor.","Kolay gelsin"],
  ["Baban arabayı tamir ediyor.","Kolay gelsin"],
  ["Ablan okulu birincilikle bitirdi.","Tebrik ederim"],
  ["Deden uyumak için odasına gidiyor.","İyi geceler"],
  ["Öğretmenin hapşırdı.","Çok yaşa"],
  ["Evinize misafir geldi.","Hoş geldiniz"],
  ["Dayın uzun bir yolculuğa çıkıyor.","İyi yolculuklar"],
  ["Kardeşin banyodan çıktı.","Sıhhatler olsun"] ];
function soPolTrials(){ const t = yzT(), pre = isPre(), K = pre ? [2, 3, 3][t] : [3, 3, 4][t], out = [], W = [...new Set(SO_POL.map(x => x[1]))];
  shuffleArray(SO_POL.slice()).slice(0, SO_N()).forEach(([s, ok]) => { const dis = shuffleArray(W.filter(w => w !== ok)).slice(0, K - 1); out.push(soTextQ(soStory(s), s + " Ne dersin?", [ok].concat(dis), 0, { prompt:"Bu durumda <b>ne dersin</b>?", soAns: ok })); });
  return out; }

/* ===================== KAYIT ===================== */
const SO_QUIZ = { "so-face": soFaceTrials, "so-same": soSameTrials, "so-story": soStoryTrials, "so-mix": soMixTrials, "so-sally": soSallyTrials, "so-box": soBoxTrials, "so-know": soKnowTrials, "so-want": soWantTrials, "so-gift": soGiftTrials, "so-2nd": so2ndTrials,
  "so-reply": soReplyTrials, "so-beh": soBehTrials, "so-joke": soJokeTrials, "so-mean": soMeanTrials, "so-turn": soTurnTrials, "so-help": soHelpTrials, "so-hurt": soHurtTrials, "so-pol": soPolTrials };
["so-face","so-2nd","so-reply","so-beh","so-joke","so-mean","so-help","so-hurt","so-pol"].forEach(id => QZ_SPREAD_SKIP.add(id));   /* numaralı yazılı seçenekler sesle okunan sırada; Doğru–Yanlış, Şaka–Gerçek sabit */
Object.assign(QZ, Object.fromEntries(Object.entries(SO_QUIZ).map(([id, f]) => [id, () => f()])));
Object.assign(NEW_MT.build, Object.fromEntries(Object.entries(SO_QUIZ).map(([id, f]) => [id, () => { mtState = { kind:"quiz", qid:id, trials: f(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; }])));
const SO_EX = [ ["so-face", "Yüzdeki Duygu", "Duyguyu Bul", 6], ["so-same", "Aynı Duyguyu Bul", "Eşini Bul", 5], ["so-story", "Duygu Hikâyesi", "Dinle ve Hisset", 8], ["so-mix", "Karışık Duygular", "İki Duygu", 8, true],
  ["so-sally", "O Nerede Arar?", "Hikâyeyi İzle", 9], ["so-box", "Kutuda Ne Var Sanır?", "Ne Sanır?", 8], ["so-know", "Kim Biliyor?", "Kim Gördü?", 7], ["so-want", "Ne İster?", "Onun Gözünden", 7], ["so-gift", "Hediye Seç", "Ona Göre Seç", 7], ["so-2nd", "Onun Bildiğini O Bilir mi?", "Düşüneni Düşün", 10, true],
  ["so-reply", "Uygun Cevap", "Cevabı Seç", 8], ["so-beh", "Doğru Davranış mı?", "Karar Ver", 6], ["so-joke", "Şaka mı Gerçek mi?", "Şakayı Anla", 6, true], ["so-mean", "Ne Demek İstiyor?", "Asıl Anlam", 8, true], ["so-turn", "Konuşma Sırası", "Sırayı Bil", 7],
  ["so-help", "Nasıl Yardım Edersin?", "Yardımı Seç", 8], ["so-hurt", "Kırıcı Söz", "Kırıcı Sözü Bul", 8, true], ["so-pol", "Nezaket Sözleri", "Kibar Söz", 6],
  ["so-change", "Yüz Değişti mi?", "Aynı mı?", 5], ["so-int", "Duygu Şiddeti", "Ne Kadar?", 5],   /* 2026-12-01 h */
  ["so-eyes", "Gözlerden Duygu", "Gözlere Bak", 5, true], ["so-body", "Beden Dili", "Duruşa Bak", 6], ["so-look", "Neye Bakıyor?", "Bakışı İzle", 5],
  ["so-see", "O Ne Görüyor?", "Duvarın Ardı", 5] ];   /* 2026-12-01 j */   /* 2026-12-01 i */   /* 2026-12-01 h */
SO_EX.forEach(([id, label, st, sf, postOnly]) => { if(EXERCISES.some(e => e.id === id)) return;
  EXERCISES.push({ id, readingLevel: postOnly ? ["post"] : ["pre","post"], label, isMt: true, attrs: [], speedFactor: sf,   /* yeni çalışma (2026-11-30, Sosyal Biliş) */
    isDone: () => !!mtState && mtState.phase === "done", randomItem: () => ({}), stages: [ { label: st, instruction: () => ``, example: () => `` } ] }); });
if(!CATEGORIES.some(c => c.id === SO_CAT)) CATEGORIES.push({
  id: SO_CAT, readingLevel:["pre","post"], label:"Sosyal Biliş", sub:"Duygu Tanıma · Bakış Açısı · Sosyal Çıkarım", hidden: SO_HIDDEN,
  purpose:"Başkalarını anlama becerisini çalıştırır: yüzlerden ve olaylardan duyguları tanıma, başkasının ne bildiğini, ne sandığını ve ne istediğini düşünme, sözlerin asıl anlamını ve duruma uygun davranışı seçme.",
  color:"#7E3FA8", group:"Sosyal Biliş",
  exerciseIds:["so-story","so-sally","so-pol","so-face","so-know","so-beh","so-same","so-want","so-reply","so-box","so-turn","so-help","so-gift","so-mix","so-joke","so-2nd","so-mean","so-hurt","so-change","so-int","so-eyes","so-body","so-look","so-see"],
  exerciseGroups:[["Duygu Tanıma", ["so-face","so-change","so-body","so-same","so-int","so-story","so-eyes","so-mix"]], ["Bakış Açısı", ["so-look","so-sally","so-box","so-see","so-know","so-want","so-gift","so-2nd"]], ["Sosyal Çıkarım", ["so-reply","so-beh","so-joke","so-mean","so-turn","so-help","so-hurt","so-pol"]]] });
CATEGORY_IMPACT[SO_CAT] = { good:"Başkalarının duygularını ve düşüncelerini anlar; durumlara uygun söz ve davranışı seçer, şakayı ve dolaylı sözleri fark eder.",
  watch:"Duyguları tanımakta, başkasının bildiğinin kendi bildiğinden farklı olabileceğini düşünmekte ya da sözlerin asıl anlamını çıkarmakta zorlanabilir." };
DEV_REASON[SO_CAT] = "Başkalarını anlamayı ve uygun sosyal davranışı destekler";
const _soCatIcon0 = categoryIconSVG;
categoryIconSVG = function(id, color){ if(id === SO_CAT){ const s = `stroke="${color}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"`;   /* KURAL (Sosyal Biliş simgesi, 2026-11-30): iki yüz ve aralarında düşünce balonu — çizgi simge */
  return `<svg viewBox="0 0 100 100"><circle cx="30" cy="62" r="16" ${s} fill="${color}22"/><circle cx="70" cy="62" r="16" ${s}/><path d="M24 66Q30 72 36 66M64 66Q70 72 76 66" ${s} stroke-width="4"/><path d="M40 30Q40 16 54 16Q68 16 68 28Q68 38 56 38H48L42 44V36Q40 34 40 30Z" ${s} stroke-width="5"/></svg>`; } return _soCatIcon0(id, color); };
Object.assign(INSTR_SHORT, {
  "so-face":[() => "Yüze bak ya da duygunun adını dinle. Doğru eşleşmeye dokun."], "so-same":[() => "Üstteki yüzün duygusuna bak. Aynı duyguyu taşıyan öbür yüzü bul."],
  "so-story":[() => "Hikâyeyi dinle. Kahraman nasıl hisseder? Onu gösteren yüze dokun."], "so-mix":[() => "Hikâyeyi dinle. Bazı olaylar iki duyguyu birden doğurur; doğru ikiliyi bul."],
  "so-sally":[() => "Kareleri izle ve hikâyeyi dinle. Çocuk eşyasını nerede arar? Onun bildiğine göre düşün."], "so-box":[() => "Kutunun dışında ne var, içinde ne çıktı? Soruyu dinle ve doğru resme dokun."],
  "so-know":[() => "Kim baktı, kim bakmadı? Bilen ya da bilmeyen çocuğu bul."], "so-want":[() => "Çocuğun neyi sevdiğini dinle. Senin değil, onun isteyeceğini seç."],
  "so-gift":[() => "Hediye alacağın kişi neyi seviyor? Ona en uygun hediyeyi seç."], "so-2nd":[() => "Hikâyeyi dinle. Bir çocuğun, diğer çocuğun düşündüğü hakkında ne bildiğini düşün."],
  "so-reply":[() => "Durumu dinle. En uygun cevabı seç; numaralar okunduğu sıradadır."], "so-beh":[() => "Davranışı dinle. Doğru mu, yanlış mı? Karar ver."], "so-joke":[() => "Söz şaka mı, gerçek mi? Söyleyenin nasıl söylediğine dikkat et."],
  "so-mean":[() => "Söyleyen kişi aslında ne demek istiyor? Doğru anlamı seç."], "so-turn":[() => "Konuşmaya bak. Şimdi kim konuşmalı ya da kim sırasını beklemeli?"], "so-help":[() => "Sorunu dinle. En iyi yardım hangisi? Seç."],
  "so-hurt":[() => "Söylenebilecek sözlerden hangisi karşıdakini kırar? Onu bul."], "so-pol":[() => "Duruma uygun kibar sözü seç."] });
Object.assign(STRATEGIES, {
  "so-face":[0, "Göz ve Ağız", "Önce ağza, sonra kaşlara ve gözlere bak."], "so-same":[0, "Yüzün Parçaları", "Gülümseme, kaş ve göz aynı mı? Tek tek karşılaştır."], "so-story":[0, "Kendini Koy", "Bu senin başına gelse nasıl hissederdin?"],
  "so-mix":[0, "İki Yan", "Olayın iyi yanını ve kötü yanını ayrı ayrı düşün."], "so-sally":[0, "Onun Gördüğü", "Çocuk taşınırken orada mıydı? Görmediyse eski yeri bilir."], "so-box":[0, "Dışı ve İçi", "Kutuyu açmayan yalnız dışındaki resmi bilir."],
  "so-know":[0, "Gören Bilir", "Bir şeyi gören ya da duyan onu bilir."], "so-want":[0, "Onun Gözünden", "Sen ne istersin değil, o ne ister?"], "so-gift":[0, "İlgisine Bak", "Kişinin sevdiği uğraşa uyan hediyeyi seç."],
  "so-2nd":[0, "Kim Neyi Biliyor?", "Her çocuğun neyi gördüğünü ve neyi bilmediğini ayrı ayrı düşün."], "so-reply":[0, "Karşıdakini Düşün", "Söylediğin söz onu nasıl hissettirir?"], "so-beh":[0, "Herkes Yapsa?", "Herkes böyle yapsaydı ne olurdu?"],
  "so-joke":[0, "Olabilir mi?", "Söylenen gerçekte olabilir mi? Gülerek mi söylendi?"], "so-mean":[0, "Neden Söyledi?", "Bunu neden söylemiş olabilir? Ne istiyor?"], "so-turn":[0, "Kime Soruldu?", "Soru kime sorulduysa sıra ondadır."],
  "so-help":[0, "Sorunu Çöz", "Hangi yardım sorunu gerçekten çözer?"], "so-hurt":[0, "Hissettir", "Bu söz sana söylense nasıl hissederdin?"], "so-pol":[0, "Durumu Düşün", "İstiyor musun, teşekkür mü ediyorsun, özür mü diliyorsun?"] });
const SOF = (mouth, brow) => `<circle cx="50" cy="50" r="34" fill="#FFE0B8" ${SZ_IC_S}/><circle cx="38" cy="44" r="4" fill="#2A2340"/><circle cx="62" cy="44" r="4" fill="#2A2340"/>${brow || ""}<path d="${mouth}" fill="none" ${SZ_IC_S} stroke-width="4"/>`;
Object.assign(SZ_ICONS, {
  "so-face": SOF("M36 60Q50 72 64 60"), "so-same": `<circle cx="30" cy="50" r="20" fill="#FFE0B8" ${SZ_IC_S}/><path d="M22 56Q30 63 38 56" fill="none" ${SZ_IC_S}/><circle cx="70" cy="50" r="20" fill="#FFE0B8" ${SZ_IC_S}/><path d="M62 56Q70 63 78 56" fill="none" ${SZ_IC_S}/><path d="M46 50H54" ${SZ_IC_S} stroke-width="5"/>`,
  "so-story": `<rect x="12" y="20" width="46" height="60" rx="6" fill="#fff" ${SZ_IC_S}/><path d="M20 36H50M20 48H50M20 60H40" ${SZ_IC_S} stroke-width="3"/><circle cx="74" cy="50" r="16" fill="#FFE0B8" ${SZ_IC_S}/><path d="M66 56Q74 50 82 56" fill="none" ${SZ_IC_S}/>`,
  "so-mix": `<circle cx="34" cy="50" r="20" fill="#FFE0B8" ${SZ_IC_S}/><path d="M26 54Q34 62 42 54" fill="none" ${SZ_IC_S}/><circle cx="66" cy="50" r="20" fill="#E3D7F2" ${SZ_IC_S}/><path d="M58 60Q66 52 74 60" fill="none" ${SZ_IC_S}/>`,
  "so-sally": `<rect x="10" y="56" width="28" height="22" rx="4" fill="#F3D9A6" ${SZ_IC_S}/><rect x="62" y="56" width="28" height="22" rx="4" fill="#9FD8E6" ${SZ_IC_S}/><circle cx="76" cy="48" r="7" fill="#E5484D"/><path d="M30 40Q50 18 70 40" fill="none" ${SZ_IC_S} stroke-dasharray="5 4"/><text x="24" y="48" text-anchor="middle" font-size="18" font-weight="900" fill="#7E3FA8">?</text>`,
  "so-box": `<rect x="22" y="40" width="56" height="42" rx="5" fill="#F3D9A6" ${SZ_IC_S}/><path d="M18 30H74L70 40H22Z" fill="#E8C98A" ${SZ_IC_S}/><text x="50" y="70" text-anchor="middle" font-size="22" font-weight="900" fill="#7E3FA8">?</text>`,
  "so-know": `<circle cx="32" cy="46" r="16" fill="#FFE0B8" ${SZ_IC_S}/><circle cx="27" cy="44" r="3" fill="#2A2340"/><circle cx="37" cy="44" r="3" fill="#2A2340"/><circle cx="70" cy="46" r="16" fill="#FFE0B8" ${SZ_IC_S}/><path d="M62 44H68M72 44H78" ${SZ_IC_S}/><path d="M24 78H40M62 78H78" ${SZ_IC_S}/><text x="32" y="86" text-anchor="middle" font-size="12" font-weight="900" fill="#1E8E4B">✓</text>`,
  "so-want": `<circle cx="34" cy="56" r="18" fill="#FFE0B8" ${SZ_IC_S}/><path d="M52 34Q52 20 66 20Q80 20 80 32Q80 42 68 42H60L54 48V40Q52 38 52 34Z" fill="#fff" ${SZ_IC_S} stroke-width="2"/><circle cx="66" cy="31" r="6" fill="#E5484D"/>`,
  "so-gift": `<rect x="20" y="40" width="60" height="44" rx="4" fill="#E3D7F2" ${SZ_IC_S}/><rect x="16" y="30" width="68" height="14" rx="3" fill="#7E3FA8" ${SZ_IC_S}/><path d="M50 30V84" stroke="#F5B700" stroke-width="6"/><path d="M50 30Q38 14 32 26Q34 32 50 30Q62 14 68 26Q66 32 50 30Z" fill="#F5B700" ${SZ_IC_S} stroke-width="2"/>`,
  "so-2nd": `<circle cx="26" cy="64" r="14" fill="#FFE0B8" ${SZ_IC_S}/><path d="M34 44Q34 34 46 34Q58 34 58 44Q58 52 48 52H42L38 56V50Q34 48 34 44Z" fill="#fff" ${SZ_IC_S} stroke-width="2"/><path d="M58 26Q58 14 72 14Q86 14 86 26Q86 36 74 36H66L60 42V34Q58 32 58 26Z" fill="#E3D7F2" ${SZ_IC_S} stroke-width="2"/>`,
  "so-reply": `<path d="M12 28Q12 18 24 18H56Q66 18 66 28V40Q66 50 56 50H30L20 58V50Q12 48 12 40Z" fill="#fff" ${SZ_IC_S}/><path d="M88 54Q88 46 78 46H50Q40 46 40 54V66Q40 74 50 74H72L82 82V74Q88 72 88 66Z" fill="#E3D7F2" ${SZ_IC_S}/>`,
  "so-beh": `<circle cx="32" cy="50" r="18" fill="#E3F7EC" ${SZ_IC_S}/><path d="M24 50L30 56L41 44" fill="none" stroke="#1E8E4B" stroke-width="5" stroke-linecap="round"/><circle cx="70" cy="50" r="18" fill="#FFE3E3" ${SZ_IC_S}/><path d="M63 43L77 57M77 43L63 57" stroke="#C62828" stroke-width="5" stroke-linecap="round"/>`,
  "so-joke": SOF("M34 58Q50 76 66 58Z"), "so-mean": `<path d="M14 30Q14 20 26 20H74Q86 20 86 30V54Q86 64 74 64H40L28 74V64Q14 62 14 54Z" fill="#fff" ${SZ_IC_S}/><text x="50" y="50" text-anchor="middle" font-size="24" font-weight="900" fill="#7E3FA8">?!</text>`,
  "so-turn": `<circle cx="28" cy="58" r="14" fill="#FFE0B8" ${SZ_IC_S}/><circle cx="72" cy="58" r="14" fill="#FFE0B8" ${SZ_IC_S}/><path d="M36 30H64M58 24L64 30L58 36" ${SZ_IC_S} stroke-width="4"/>`,
  "so-help": `<path d="M20 60Q30 44 46 50L60 56Q66 60 60 64L44 62" fill="#FFE0B8" ${SZ_IC_S}/><path d="M80 40Q70 56 54 50" fill="none" ${SZ_IC_S}/><path d="M48 24Q48 18 54 18Q60 18 60 24Q60 30 54 34Q48 30 48 24Z" fill="#E5484D"/>`,
  "so-hurt": `<path d="M50 80L22 52Q12 40 22 28Q34 18 50 32Q66 18 78 28Q88 40 78 52Z" fill="#F8BBD0" ${SZ_IC_S}/><path d="M50 32L44 48L56 56L48 72" fill="none" ${SZ_IC_S} stroke-width="4"/>`,
  "so-pol": `<path d="M14 30Q14 20 26 20H74Q86 20 86 30V54Q86 64 74 64H40L28 74V64Q14 62 14 54Z" fill="#E3D7F2" ${SZ_IC_S}/><path d="M50 52L38 40Q34 34 40 30Q46 28 50 34Q54 28 60 30Q66 34 62 40Z" fill="#E5487B"/>` });


/* ===================== DUYGU ŞİDDETİ, YÜZ DEĞİŞTİ Mİ? (2026-12-01 h; kullanıcının gönderdiği üç yüz: hiç gülmüyor, biraz gülümsüyor, çok seviniyor) ===================== */
/* KURAL (Duygu Şiddeti, 2026-12-01 h): aynı çocuğun üç yüzü. "Hangisi en çok seviniyor / hiç gülmüyor / biraz gülümsüyor?" ve kısa hikâyeye uyan yüz ("biraz sevindi", "çok çok sevindi").
   Okul öncesi Kolay'da yalnız hiç gülmeyen ve çok sevinen yüz (2 seçenek), sonra üçü */
/* KURAL (Yüz Değişti mi?, 2026-12-01 h): yüz kısa süre görünür, kaybolur, yeniden görünür: aynı mı, değişti mi? Kolay'da uzak yüzler (hiç gülmüyor ↔ çok seviniyor), Orta'da biraz gülümseyen de, Zor'da yakın yüzler ve kısa süre.
   Yanlışta iki yüz yan yana gösterilir */
const soYuz = (k) => { try{ return (typeof SO_IMAGES !== "undefined" && SO_IMAGES && SO_IMAGES[k]) || ""; }catch(e){ return ""; } };
const soYuzImg = (k) => `<img src="${soYuz(k)}" alt="" draggable="false" style="width:100%;height:100%;object-fit:cover;border-radius:10px;pointer-events:none">`;
/* 2026-12-01 i: kızgın ve üzgün takımları geldi — Duygu Şiddeti üç duyguyla, Yüz Değişti mi? daha çok yüzle */
const SO_INT_SET = { mutlu: { f:["yuz_notr","yuz_az","yuz_cok"], q:["Hangisi <b>hiç gülmüyor</b>?","Hangisi <b>biraz</b> gülümsüyor?","Hangisi <b>en çok</b> seviniyor?"],
    st:[[0, "Ece otobüs durağında bekliyor; ne sevinçli ne üzgün."], [1, "Ali'ye arkadaşı günaydın dedi; biraz sevindi."], [1, "Zeynep'e küçük bir çıkartma verdiler; biraz sevindi."], [2, "Mert'in doğum günü partisi var; çok çok sevindi."], [2, "Elif lunaparka gidiyor; çok sevindi, yerinde duramıyor."]] },
  kizgin: { f:["yuz_notr","yuz_kiz_az","yuz_kiz_cok"], q:["Hangisi <b>hiç kızgın değil</b>?","Hangisi <b>biraz</b> kızgın?","Hangisi <b>en çok</b> kızgın?"],
    st:[[1, "Can'ın kalemini arkadaşı sormadan aldı; biraz kızdı."], [2, "Can'ın yaptığı kuleyi biri bile bile yıktı; çok çok kızdı."], [0, "Can sırada sakin sakin bekliyor."]] },
  uzgun: { f:["yuz_notr","yuz_uz_az","yuz_uz_cok"], q:["Hangisi <b>hiç üzgün değil</b>?","Hangisi <b>biraz</b> üzgün?","Hangisi <b>en çok</b> üzgün?"],
    st:[[1, "Deniz'in dondurması biraz eridi; biraz üzüldü."], [2, "Deniz'in sevdiği oyuncağı kırıldı; çok üzüldü, ağlıyor."], [0, "Deniz pencereden dışarı bakıyor; ne üzgün ne sevinçli."]] } };
function soIntTrials(){ const t = yzT(), pre = isPre(), N = YZ_N(), out = []; const sets = (pre ? [["mutlu"], ["mutlu","kizgin"], ["mutlu","kizgin","uzgun"]][t] : ["mutlu","kizgin","uzgun"]).filter(k => SO_INT_SET[k].f.every(soYuz)); if(!sets.length) return out;
  const two = pre && t === 0, pool = two ? [0, 2] : [0, 1, 2], St = shuffleArray([].concat(...sets.map(k => SO_INT_SET[k].st.filter(([v]) => pool.includes(v)).map(x => [k].concat(x)))));
  for(let i = 0; i < N; i++){ const k = sets[i % sets.length], S = SO_INT_SET[k], opts = shuffleArray(pool.slice());
    if(i % 2 === 0 || !St.length){ const v = pool[(i / 2 | 0) % pool.length], q = S.q[v]; out.push(qzMake("", opts.map(x => soYuzImg(S.f[x])), opts.indexOf(v), { raw:true, prompt: q, say: q.replace(/<[^>]+>/g, ""), replay: pre, soAns: k + v + i })); }
    else { const [kk, v, st] = St.shift(), S2 = SO_INT_SET[kk]; out.push(qzMake(soStory(st), opts.map(x => soYuzImg(S2.f[x])), opts.indexOf(v), { raw:true, prompt:"Bu çocuğun yüzü <b>nasıl</b>?", say: st + " Bu çocuğun yüzü nasıl?", replay:true, soAns: st })); } }
  return out; }
const SO_CHG_PAIRS = [ [["yuz_notr","yuz_cok"], ["yuz_notr","yuz_kiz_cok"], ["yuz_notr","yuz_uz_cok"], ["yuz_cok","yuz_uz_cok"]], [["yuz_az","yuz_cok"], ["yuz_kiz_az","yuz_kiz_cok"], ["yuz_uz_az","yuz_uz_cok"], ["yuz_korku","yuz_sasir"]], [["yuz_notr","yuz_az"], ["yuz_notr","yuz_kiz_az"], ["yuz_notr","yuz_uz_az"]] ];
function soChgTrials(){ const t = yzT(), pre = isPre(), N = YZ_N(), lvl = pre ? t : Math.min(2, t + 1);
  const diff = [].concat(...SO_CHG_PAIRS.slice(0, lvl + 1)).filter(p => p.every(soYuz)); if(!diff.length) return [];
  const seq = shuffleArray(Array.from({length: N}, (_, i) => i % 2 === 0));
  return seq.map(same => { const [a, b] = shuffleArray(randomItem(diff).slice()); return { a, b: same ? a : b, same, ms: [2000, 1600, 1200][t] }; }); }
function soChgRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), Hh = yzFit(isLs, H), ts = tabletScale(), fz = Math.floor(Math.max(120, Math.min(isLs ? Hh - 30 : Hh - 120, isLs ? (W - 60) * .5 : W - 60, 240 * ts)));
  const box = (k, w) => `<div style="width:${w}px;height:${w}px;border:3px solid #7E3FA8;border-radius:16px;overflow:hidden;background:#fff;flex:0 0 auto">${k ? soYuzImg(k) : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:${Math.round(w * .3)}px;color:#C9B6DE;font-weight:900">?</div>`}</div>`;
  let face; if(st.phase === "fb" && !st.okk){ const w = Math.floor(Math.min(fz, (isLs ? (W - 80) * .5 : W - 50) / 2)); face = `<div style="display:flex;gap:10px;justify-content:center">${box(tr.a, w)}${box(tr.b, w)}</div>`; }
  else face = `<div style="display:flex;justify-content:center">${box(st.phase === "look" ? tr.a : st.phase === "gap" ? null : tr.b, fz)}</div>`;
  const can = st.phase === "ask", btns = `<div style="display:flex;${isLs ? "flex-direction:column;" : ""}gap:10px;justify-content:center;margin-top:${isLs ? 0 : 12}px">${[["Aynı", "="], ["Değişti", "≠"]].map(([l, s], i) => `<div data-mt="${i}" class="wm-pic" style="min-width:120px;min-height:54px;display:flex;align-items:center;justify-content:center;gap:6px;font-size:19px;font-weight:900;${can ? "" : "opacity:.45;"}${st.phase === "fb" && i === (tr.same ? 0 : 1) ? "box-shadow:0 0 0 4px #1E9E5A;" : ""}"><span style="color:${i ? "#C2185B" : "#1E8E4B"}">${s}</span>${l}</div>`).join("")}</div>`;
  const info = st.phase === "look" ? "Yüze <b>iyi bak</b>" : st.phase === "gap" ? "…" : st.phase === "ask" ? "Yüz <b>aynı mı</b>, <b>değişti mi</b>?" : st.okk ? "<b>Doğru!</b>" : tr.same ? "Yüz aynıydı" : "Yüz değişmişti: <b>önce</b> ve <b>sonra</b>";
  return { info, body: dots + (isLs ? `<div style="display:flex;gap:18px;align-items:center;justify-content:center">${face}${btns}</div>` : face + btns) }; }
function soChgTap(i){ const st = mtState, tr = st.trials[st.ti]; if(st.phase !== "ask" || (i !== 0 && i !== 1)) return; st.okk = (i === 0) === tr.same; st.phase = "fb"; if(st.okk) gameSfx("correct"); else mtErr(); renderMtBoard(); mtLater(NEW_MT.next, st.okk ? 800 : 1800); }
if(!NEW_MT_KINDS.includes("sochg")) NEW_MT_KINDS.push("sochg"); if(typeof MT_UNIQ_IDS !== "undefined" && !MT_UNIQ_IDS.includes("so-change")) MT_UNIQ_IDS.push("so-change");
NEW_MT.build["so-change"] = () => { mtState = { kind:"sochg", trials: soChgTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; };
NEW_MT.start.sochg = function(){ const st = mtState, tr = st.trials[st.ti], ti = st.ti, ok = () => mtState === st && st.ti === ti; st.phase = "look"; st.okk = false; renderMtBoard();
  mtLater(() => { if(ok() && st.phase === "look"){ st.phase = "gap"; renderMtBoard(); mtLater(() => { if(ok() && st.phase === "gap"){ st.phase = "ask"; renderMtBoard(); } }, 700); } }, tr.ms); };
NEW_MT.tap.sochg = soChgTap; SZ_RENDER.sochg = soChgRender;
QZ["so-int"] = () => soIntTrials(); NEW_MT.build["so-int"] = () => { mtState = { kind:"quiz", qid:"so-int", trials: soIntTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; };
Object.assign(INSTR_SHORT, { "so-int":[() => "Üç yüz de aynı çocuğun. Sorulan yüze ya da hikâyeye uyan yüze dokun."], "so-change":[() => "Yüze iyi bak. Kaybolup yeniden gelince aynı mı, değişti mi? Karar ver."] });
Object.assign(STRATEGIES, { "so-int":[0, "Ağza Bak", "Ağız kapalı mı, biraz mı gülüyor, kocaman mı açık?"], "so-change":[0, "Ağzı Hatırla", "Yüze bakarken ağzın ve gözlerin nasıl olduğunu aklında tut."] });
Object.assign(SZ_ICONS, { "so-int": `${[0, 1, 2].map(i => `<circle cx="${20 + i * 30}" cy="50" r="13" fill="#FFE0B8" ${SZ_IC_S} stroke-width="2"/><path d="M${14 + i * 30} ${54 - i} Q${20 + i * 30} ${54 + i * 4} ${26 + i * 30} ${54 - i}" fill="none" ${SZ_IC_S} stroke-width="2"/>`).join("")}<path d="M10 78H90" ${SZ_IC_S}/><path d="M80 72L90 78L80 84" fill="none" ${SZ_IC_S}/>`,
  "so-change": `<circle cx="28" cy="48" r="18" fill="#FFE0B8" ${SZ_IC_S}/><path d="M20 54H36" ${SZ_IC_S}/><circle cx="72" cy="48" r="18" fill="#FFE0B8" ${SZ_IC_S}/><path d="M64 52Q72 62 80 52" fill="none" ${SZ_IC_S}/><text x="50" y="86" text-anchor="middle" font-size="18" font-weight="900" fill="#7E3FA8">?</text>` });

/* ===================== GÖZLERDEN DUYGU, BEDEN DİLİ, NEYE BAKIYOR? (2026-12-01 i; kullanıcının gönderdiği yüz, beden ve bakış takımları) ===================== */
/* KURAL (Gözlerden Duygu, 2026-12-01 i): yalnız okul sonrası. Yalnız göz ve kaş bölgesi gösterilir (aynı çocuğun yüzlerinden kesildi); duygunun adı seçilir. Kolay 3 seçenek belirgin gözler, Orta 4, Zor'da birbirine yakın duygular (korkmuş, şaşırmış, üzgün) ve tersine "Hangi gözler korkmuş?" */
const SO_EYE = [ ["goz_mutlu","mutlu",0], ["goz_kiz","kızgın",0], ["goz_uz_cok","üzgün",0], ["goz_korku","korkmuş",0], ["goz_sasir","şaşırmış",0], ["goz_notr","sakin",0], ["goz_kiz_az","kızgın",1], ["goz_uz","üzgün",1] ];
const soEyeImg = (k) => `<img src="${soYuz(k)}" alt="" draggable="false" style="width:100%;height:100%;object-fit:cover;border-radius:10px;pointer-events:none">`;
function soEyeTrials(){ const t = yzT(), N = YZ_N(), K = [3, 4, 4][t], E = SO_EYE.filter(e => soYuz(e[0]) && (t > 0 || !e[2])), out = []; if(E.length < 4) return out; const names = [...new Set(E.map(e => e[1]))];
  const close = { "korkmuş":["şaşırmış","üzgün"], "şaşırmış":["korkmuş","sakin"], "üzgün":["korkmuş","sakin"], "kızgın":["üzgün","sakin"], "mutlu":["sakin","şaşırmış"], "sakin":["mutlu","üzgün"] };
  const seq = shuffleArray(E.slice()); for(let i = 0; i < N; i++){ const [k, nm] = seq[i % seq.length], rev = t === 2 && i % 3 === 2;
    let dis = t === 2 ? close[nm].slice() : []; dis = dis.concat(shuffleArray(names.filter(x => x !== nm && !dis.includes(x)))).slice(0, K - 1);
    if(!rev) out.push(qzMake(`<div style="width:min(80vw, calc(var(--zaIH,100vh) * 0.34), 340px);aspect-ratio:2/1;margin:0 auto;border:3px solid #7E3FA8;border-radius:14px;overflow:hidden">${soEyeImg(k)}</div>`, [nm].concat(dis).map(x => `<b style="font-size:20px">${x}</b>`), 0, { raw:true, text:true, prompt:"Bu gözler <b>nasıl hissediyor</b>?", say:"Bu gözler nasıl hissediyor?", soAns: k + i }));
    else { const pics = dis.map(d => (E.find(e => e[1] === d && !e[2]) || E.find(e => e[1] === d))[0]); out.push(qzMake("", [k].concat(pics).map(soEyeImg), 0, { raw:true, prompt:`Hangi gözler <b>${nm}</b>?`, say:`Hangi gözler ${nm}?`, soAns: "r" + k + i })); } }
  return out; }
/* KURAL (Beden Dili, 2026-12-01 i): aynı çocuk boydan; çok mutlu (zıplıyor), üzgün (başı önde), kızgın (kollar bağlı, ayak vuruyor), yorgun (esniyor), utanmış (yüzünü kapatmış), gururlu (eller belde).
   "Hangi çocuk kızgın?" (beden resimleri), "Bu çocuk nasıl hissediyor?" (numaralı, sesle okunan seçenekler) ve kısa hikâyeye uyan beden. Birbirine karışabilen üzgün ve utanmış aynı soruda yer almaz */
const SO_BODY = [ ["bd_mutlu","çok mutlu","Çok mutlu"], ["bd_uzgun","üzgün","Üzgün"], ["bd_kizgin","kızgın","Kızgın"], ["bd_yorgun","yorgun","Yorgun, uykusu var"], ["bd_utanc","utanmış","Utanmış"], ["bd_gurur","gururlu","Gururlu"] ];
const SO_BODY_ST = [ ["bd_mutlu","Ali'nin takımı maçı kazandı."], ["bd_uzgun","Ali'nin balonu uçup gitti."], ["bd_kizgin","Ali'nin kulesini kardeşi bile bile yıktı."], ["bd_yorgun","Ali bütün gün koştu, akşam oldu."], ["bd_gurur","Ali resim yarışmasında birinci oldu."], ["bd_utanc","Ali sınıfın önünde yanlışlıkla düştü, herkes ona baktı."] ];
const soBodyImg = (k) => `<img src="${soYuz(k)}" alt="" draggable="false" style="width:100%;height:100%;object-fit:contain;pointer-events:none">`;
const soBodyOk = (a, b) => !((a === "bd_uzgun" && b === "bd_utanc") || (a === "bd_utanc" && b === "bd_uzgun"));
function soBodyTrials(){ const t = yzT(), pre = isPre(), N = YZ_N(), K = pre ? [2, 3, 3][t] : [3, 3, 4][t], B = SO_BODY.filter(b => soYuz(b[0])), out = []; if(B.length < 4) return out;
  const easy = pre && t === 0 ? B.filter(b => ["bd_mutlu","bd_uzgun","bd_kizgin","bd_yorgun"].includes(b[0])) : B, seq = shuffleArray(easy.slice());
  for(let i = 0; i < N; i++){ const [k, nm, cap] = seq[i % seq.length], dis = [], typ = i % 3; shuffleArray(easy.filter(b => b[0] !== k && soBodyOk(k, b[0]))).forEach(b => { if(dis.length < K - 1 && dis.every(d => soBodyOk(d[0], b[0]))) dis.push(b); });   /* KURAL (Beden Dili, 2026-12-03): üzgün ve utanmış çeldiriciler arasında da birlikte çıkmaz */
    if(typ === 0) out.push(soQz("", [k].concat(dis.map(d => d[0])).map(soBodyImg), { raw:true, prompt:`Hangi çocuk <b>${nm}</b>?`, say:`Hangi çocuk ${nm}?`, replay: pre, soAns: "b" + k + i }));
    else if(typ === 1) out.push(soTextQ(`<div style="width:min(34vw, calc(var(--zaIH,100vh) * 0.22), 140px);aspect-ratio:3/4;margin:0 auto">${soBodyImg(k)}</div>`, "Bu çocuk nasıl hissediyor?", [cap].concat(dis.map(d => d[2])), 0, { prompt:"Bu çocuk <b>nasıl hissediyor</b>?", soAns: "t" + k + i }));
    else { const st = (SO_BODY_ST.find(x => x[0] === k) || [k, ""])[1]; if(!st){ i--; continue; } out.push(soQz(soStory(st), [k].concat(dis.map(d => d[0])).map(soBodyImg), { raw:true, prompt:"Bu durumda çocuk <b>nasıl durur</b>?", say: st + " Bu durumda çocuk nasıl durur?", replay:true, soAns: "s" + k + i })); } }
  return out; }
/* KURAL (Neye Bakıyor?, 2026-12-01 i; plandaki "Zihni Neye Bakıyor?" — Zihni'nin bakışı resim programıyla üretilemedi, yerine başını çeviren çocuk): çocuk ortada, çevresinde eşyalar; başının ve gözlerinin döndüğü yöndeki eşyaya dokunulur.
   Sağa bakan resimler sola bakanların aynalanmışıdır. Okul öncesi Kolay'da 4 yön ve 4 eşya, Orta'da 4 yön ve 8 eşya, Zor'da 8 yön; okul sonrası Kolay 4 yön 8 eşya, sonra 8 yön. Yanlış dokunuş hata sayar, doğruyu bulana kadar devam edilir */
const SO_LOOK_DIR = { "sol":["bak_sol",false,3], "sağ":["bak_sol",true,5], "yukarı":["bak_yukari",false,1], "aşağı":["bak_asagi",false,7], "sol üst":["bak_sol_ust",false,0], "sağ üst":["bak_sol_ust",true,2], "sol alt":["bak_sol_alt",false,6], "sağ alt":["bak_sol_alt",true,8] };
const SO_LOOK_OBJ = ["elma","top","araba","ayıcık","bebek","muz","çilek","tren","uçurtma","davul","portakal","üzüm","havuç","yapboz"];
function soLookTrials(){ const t = yzT(), pre = isPre(), N = YZ_N(), all8 = pre ? t === 2 : t >= 1, objs8 = !(pre && t === 0), out = [];
  if(!Object.values(SO_LOOK_DIR).every(d => soYuz(d[0])) || typeof btObjSrc !== "function") return out; const O = SO_LOOK_OBJ.filter(btObjSrc); if(O.length < 8) return out;
  const dirs = all8 ? Object.keys(SO_LOOK_DIR) : ["sol","sağ","yukarı","aşağı"]; let last = "";
  for(let i = 0; i < N; i++){ let d; for(let g = 0; g < 20; g++){ d = randomItem(dirs); if(d !== last) break; } last = d; const cells = Array(9).fill(null), pick = shuffleArray(O.slice()); let j = 0;
    [0, 1, 2, 3, 5, 6, 7, 8].forEach(c => { if(objs8 || [1, 3, 5, 7].includes(c)) cells[c] = pick[j++]; }); out.push({ dir: d, cells, ans: SO_LOOK_DIR[d][2] }); }
  return out; }
function soLookRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), Hh = yzFit(isLs, H), ts = tabletScale(), cs = Math.floor(Math.max(70, Math.min((W - 40) / 3, (Hh - 30) / 3, 130 * ts))), [hk, fl] = SO_LOOK_DIR[tr.dir];
  const cell = (c) => { if(c === 4) return `<div style="width:${cs}px;height:${cs}px;border:3px solid #7E3FA8;border-radius:50%;overflow:hidden;background:#fff"><img src="${soYuz(hk)}" alt="" draggable="false" style="width:100%;height:100%;object-fit:cover;${fl ? "transform:scaleX(-1);" : ""}pointer-events:none"></div>`;
    const o = tr.cells[c]; if(!o) return `<div style="width:${cs}px;height:${cs}px"></div>`; const mk = st.phase === "fb" && c === tr.ans ? "box-shadow:0 0 0 4px #1E9E5A;" : st.bad === c ? "box-shadow:0 0 0 4px #E5484D;" : "";
    return `<div data-mt="${c}" class="wm-pic" style="width:${cs}px;height:${cs}px;padding:6px;${mk}"><img src="${btObjSrc(o)}" alt="" draggable="false" style="width:100%;height:100%;object-fit:contain;pointer-events:none"></div>`; };
  const info = st.phase === "fb" ? "<b>Doğru!</b> Gözleri oraya bakıyor" : st.bad != null ? "Gözlerine ve başına bir daha bak" : "Çocuk <b>neye bakıyor</b>? Ona dokun";
  return { info, body: dots + `<div style="display:grid;grid-template-columns:repeat(3, ${cs}px);gap:6px;justify-content:center">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(cell).join("")}</div>` }; }
function soLookTap(i){ const st = mtState, tr = st.trials[st.ti]; if(st.phase !== "ask" || !tr.cells[i]) return; if(i === tr.ans){ st.phase = "fb"; st.bad = null; gameSfx("correct"); renderMtBoard(); mtLater(NEW_MT.next, 1000); } else { st.bad = i; mtErr(); renderMtBoard(); } }
if(!NEW_MT_KINDS.includes("solook")) NEW_MT_KINDS.push("solook"); if(typeof MT_UNIQ_IDS !== "undefined" && !MT_UNIQ_IDS.includes("so-look")) MT_UNIQ_IDS.push("so-look");
NEW_MT.build["so-look"] = () => { mtState = { kind:"solook", trials: soLookTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; };
NEW_MT.start.solook = function(){ const st = mtState; st.phase = "ask"; st.bad = null; renderMtBoard(); try{ if(zaSayOnce("Çocuk neye bakıyor? Ona dokun.")) speakText("Çocuk neye bakıyor? Ona dokun."); }catch(e){} };
NEW_MT.tap.solook = soLookTap; SZ_RENDER.solook = soLookRender;
QZ["so-eyes"] = () => soEyeTrials(); NEW_MT.build["so-eyes"] = () => { mtState = { kind:"quiz", qid:"so-eyes", trials: soEyeTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; };
QZ["so-body"] = () => soBodyTrials(); NEW_MT.build["so-body"] = () => { mtState = { kind:"quiz", qid:"so-body", trials: soBodyTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; }; QZ_SPREAD_SKIP.add("so-body");   /* numaralı sözlü seçenekler okunduğu sırada kalır */
Object.assign(INSTR_SHORT, { "so-eyes":[() => "Yalnız gözlere ve kaşlara bak. Bu gözler nasıl hissediyor? Doğru duyguyu seç."], "so-body":[() => "Çocuğun duruşuna bak: kolları, başı, ayakları ne yapıyor? Nasıl hissettiğini bul."], "so-look":[() => "Çocuğun başına ve gözlerine bak. Hangi eşyaya bakıyor? Ona dokun."] });
Object.assign(STRATEGIES, { "so-eyes":[0, "Kaşlara Bak", "Kaşlar çatık mı, kalkık mı, aşağı mı inmiş? Gözler kocaman mı?"], "so-body":[0, "Duruşu Taklit Et", "Çocuk gibi dur: kendini nasıl hissediyorsun?"], "so-look":[0, "Burnunu İzle", "Burnu ve gözleri hangi yöne dönük? O yöndeki eşyayı bul."] });
Object.assign(SZ_ICONS, { "so-eyes": `<rect x="10" y="30" width="80" height="40" rx="12" fill="#FFE0B8" ${SZ_IC_S}/><path d="M22 40L40 44M78 40L60 44" ${SZ_IC_S} stroke-width="4"/><ellipse cx="34" cy="54" rx="9" ry="7" fill="#fff" ${SZ_IC_S} stroke-width="2"/><ellipse cx="66" cy="54" rx="9" ry="7" fill="#fff" ${SZ_IC_S} stroke-width="2"/><circle cx="34" cy="54" r="4" fill="#2A2340"/><circle cx="66" cy="54" r="4" fill="#2A2340"/>`,
  "so-body": `<circle cx="50" cy="20" r="11" fill="#FFE0B8" ${SZ_IC_S} stroke-width="2"/><rect x="38" y="34" width="24" height="28" rx="6" fill="#2E6FD8" ${SZ_IC_S} stroke-width="2"/><path d="M38 40L20 22M62 40L80 22M44 62L36 88M56 62L64 88" ${SZ_IC_S} stroke-width="5"/>`,
  "so-look": `${[0, 1, 2, 3, 5, 6, 7, 8].map(c => `<rect x="${8 + (c % 3) * 30}" y="${8 + Math.floor(c / 3) * 30}" width="24" height="24" rx="5" fill="${c === 2 ? "#F5B700" : "#fff"}" ${SZ_IC_S} stroke-width="2"/>`).join("")}<circle cx="50" cy="50" r="12" fill="#FFE0B8" ${SZ_IC_S} stroke-width="2"/><path d="M56 44L70 30" stroke="#7E3FA8" stroke-width="3" stroke-dasharray="3 2"/>` });

/* ===================== O NE GÖRÜYOR? (2026-12-01 j; var olan resimlerle — yukarıdan bakış) ===================== */
/* KURAL (O Ne Görüyor?, 2026-12-01 j): yukarıdan bakış; üstte aşağı bakan çocuk, ortada tahta bir duvar, altta "Sen". Duvarın çocuk tarafındaki eşyaları yalnız o, senin tarafındakileri yalnız sen görürsün.
   Sorulan tarafta tek eşya vardır (tek doğru cevap). Okul öncesi Kolay "Çocuk hangisini görüyor?" 2 eşya; Orta 3 eşya; Zor "Sen hangisini görüyorsun?" de. Okul sonrası 3 / 4 eşya ve "Çocuk hangisini göremez?" de.
   Yanlış dokunuş hata sayar, doğru bulunana kadar devam edilir; dikey ve yatayda aynı dikey düzen */
function soSeeTrials(){ const t = yzT(), pre = isPre(), N = YZ_N(), K = pre ? [2, 3, 3][t] : [3, 4, 4][t], out = [];
  if(!soYuz("bak_asagi") || typeof btObjSrc !== "function") return out; const O = SO_LOOK_OBJ.filter(btObjSrc); if(O.length < 6) return out;
  const Q = pre ? [["his"], ["his"], ["his","you"]][t] : [["his","you"], ["his","you","not"], ["his","you","not"]][t];
  for(let i = 0; i < N; i++){ const q = Q[i % Q.length], pick = shuffleArray(O.slice()).slice(0, K), tside = q === "you" || q === "not" ? 1 : 0;   /* 0: çocuğun tarafı, 1: senin tarafın */
    const items = pick.map((o, j) => ({ o, side: j === 0 ? tside : 1 - tside })), rows = [[], []]; shuffleArray(items).forEach(it => rows[it.side].push(it));
    out.push({ q, rows, ans: pick[0] }); }
  return shuffleArray(out); }
const SO_SEE_Q = { his:"Çocuk <b>hangisini görüyor</b>?", you:"<b>Sen</b> hangisini görüyorsun?", not:"Çocuk hangisini <b>göremez</b>?" };
function soSeeRender(st, W, H, isLs){ const tr = st.trials[st.ti], dots = yzDots(st), Hh = yzFit(isLs, H), ts = tabletScale(), n = Math.max(tr.rows[0].length, tr.rows[1].length, 1);
  const cs = Math.floor(Math.max(54, Math.min((W - 40) / Math.max(n, 3) - 8, (Hh - (isLs ? 84 : 150)) / 2, 120 * ts))), fz = isLs ? 40 : Math.round(Math.max(48, Math.min(cs * .8, 90)));   /* yatayda çocuk küçük, eşyalar büyük */
  const cell = (it) => { const mk = st.phase === "fb" && it.o === tr.ans ? "box-shadow:0 0 0 4px #1E9E5A;" : st.bad === it.o ? "box-shadow:0 0 0 4px #E5484D;" : "";
    return `<div data-mt="${it.o}" class="wm-pic" style="width:${cs}px;height:${cs}px;padding:6px;${mk}"><img src="${btObjSrc(it.o)}" alt="" draggable="false" style="width:100%;height:100%;object-fit:contain;pointer-events:none"></div>`; };
  const row = (r) => `<div style="display:flex;gap:8px;justify-content:center;min-height:${cs}px">${r.map(cell).join("")}</div>`;
  const kid = `<div style="display:flex;justify-content:center"><div style="width:${fz}px;height:${fz}px;border:3px solid #7E3FA8;border-radius:50%;overflow:hidden;background:#fff"><img src="${soYuz("bak_asagi")}" alt="" draggable="false" style="width:100%;height:100%;object-fit:cover;pointer-events:none"></div></div>`;
  const wall = `<div style="height:14px;border-radius:5px;background:repeating-linear-gradient(90deg,#B5793E 0 18px,#9A6230 18px 20px);border:2px solid #6E4420;margin:${isLs ? 3 : 6}px auto;width:min(100%, ${Math.round(cs * Math.max(n, 3) + 60)}px)"></div>`;
  const you = `<div style="text-align:center;font-size:${isLs ? 13 : 15}px;font-weight:900;color:#7E3FA8;margin-top:${isLs ? 0 : 4}px">▲ Sen buradasın</div>`;
  const info = st.phase === "fb" ? "<b>Doğru!</b>" : st.bad ? "Duvar neyi kapatıyor? Bir daha bak" : SO_SEE_Q[tr.q];
  return { info, body: dots + `<div style="background:#F4EEFA;border-radius:16px;padding:${isLs ? 4 : 8}px 6px">${kid}${row(tr.rows[0])}${wall}${row(tr.rows[1])}${you}</div>` }; }
function soSeeTap(o){ const st = mtState, tr = st.trials[st.ti]; if(st.phase !== "ask" || ![...tr.rows[0], ...tr.rows[1]].some(it => it.o === o)) return;
  if(o === tr.ans){ st.phase = "fb"; st.bad = null; gameSfx("correct"); renderMtBoard(); mtLater(NEW_MT.next, 1000); } else { st.bad = o; mtErr(); renderMtBoard(); } }
if(!NEW_MT_KINDS.includes("sosee")) NEW_MT_KINDS.push("sosee"); if(typeof MT_UNIQ_IDS !== "undefined" && !MT_UNIQ_IDS.includes("so-see")) MT_UNIQ_IDS.push("so-see");
NEW_MT.build["so-see"] = () => { mtState = { kind:"sosee", trials: soSeeTrials(), ti:0, wrong:0, phase:"idle" }; return mtState.trials; };
NEW_MT.start.sosee = function(){ const st = mtState, tr = st.trials[st.ti]; st.phase = "ask"; st.bad = null; renderMtBoard(); try{ const q = SO_SEE_Q[tr.q].replace(/<[^>]+>/g, ""); if(zaSayDeg(st, x => SO_SEE_Q[x.q]) || zaSayOnce(q)) speakText(q); }catch(e){} };   /* değişen soru her soruda okunur (2026-12-29 d) */
NEW_MT.tap.sosee = (i) => soSeeTap(i); SZ_RENDER.sosee = soSeeRender;
Object.assign(INSTR_SHORT, { "so-see":[() => "Odaya yukarıdan bakıyoruz. Üstte bir çocuk var, aşağı bakıyor. Ortada bir duvar var, sen de alttasın. Duvar neyi kapatıyor? Sorulana dokun."] });
Object.assign(STRATEGIES, { "so-see":[0, "Onun Yerine Geç", "Kendini çocuğun yerine koy: duvarın arkasında kalanı görebilir misin?"] });
Object.assign(SZ_ICONS, { "so-see": `<circle cx="50" cy="18" r="10" fill="#FFE0B8" ${SZ_IC_S} stroke-width="2"/><rect x="18" y="32" width="22" height="18" rx="4" fill="#F5B700" ${SZ_IC_S} stroke-width="2"/><rect x="10" y="56" width="80" height="8" rx="3" fill="#B5793E" ${SZ_IC_S} stroke-width="2"/><rect x="60" y="70" width="22" height="18" rx="4" fill="#E5484D" ${SZ_IC_S} stroke-width="2"/><path d="M50 30V52" stroke="#7E3FA8" stroke-width="3" stroke-dasharray="3 2"/>` });
/* KURAL (Duygu Adası görseli, 2026-12-01 i; kullanıcının ürettiği 3B ada): SO_IMAGES.isl_duygu (beyaz arka plan ayıklandı, saydam) gimg("isl_duygu") ile; paket yüklenmemişse ortak ada görseli */
const _soGimg0 = gimg; gimg = function(n){ if(n === "isl_duygu"){ const u = soYuz("isl_duygu"); if(u) return u; } return _soGimg0(n); };
/* --- Bilişsel Oyun: Tüm Oyunlar satırı ve Duygu Adası (plan: adalar Zaman, Bütün, Çözüm, Ses, Sayı, Duygu, El) --- */
/* KURAL (Duygu Adası, 2026-11-30): Sosyal Biliş'in bütün dokunmalı çalışmaları Sayı Adası'ndan sonra; 52 yıldızda açılır; Tüm Oyunlar'da "Duygu Oyunları" satırı. Ada görseli (isl_duygu) gelene kadar ortak ada görseli */
const SO_ISL_IDS = CATEGORIES.find(c => c.id === SO_CAT).exerciseIds.slice();
if(!SO_HIDDEN && !GAME_ISLANDS.some(i => i.id === "duygu")){ const si = GAME_ISLANDS.findIndex(i => i.id === "sayi");
  GAME_ISLANDS.splice(si >= 0 ? si + 1 : GAME_ISLANDS.length, 0, { id:"duygu", name:"Duygu Adası", color:"#D9C2EC", ids: SO_ISL_IDS }); }
PROG_UNLOCK.duygu = 52;
ZA_AG_CATS.duygu = ["Duygu Oyunları","Duygu"]; ZA_AG_TONE.duygu = "#7E3FA8"; ZA_AG_INK.duygu = "#4A1F66";
GAME_ISLAND_ICONS.duygu = '<svg viewBox="0 0 24 24" fill="none" stroke="#4A1F66" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="14" r="5" fill="#D9C2EC"/><circle cx="17" cy="14" r="5"/><path d="M6 15.5Q8 17.5 10 15.5M15 15.5Q17 17.5 19 15.5"/></svg>';

/* --- Testler: Bütüncül Test'e Sosyal becerisi (plan: 4 → 7 beceri; Dil, Sayı, Sosyal) --- */
/* KURAL (Bütüncül Test'te Sosyal, 2026-11-30): Sosyal (Duygu Adası) eklenince Bütüncül Test plandaki yedi beceriye ulaşır: Hafıza, Hız, Görsel, Akıl yürütme, Dil, Sayı, Sosyal */
(() => { const B = ZA_TESTS.find(t => t.id === "butuncul"); if(B && !SO_HIDDEN && !B.areas.some(a => a[0] === "Sosyal")){ B.areas = B.areas.concat([["Sosyal",["duygu"]]]); B.isl = [...new Set(B.areas.flatMap(a => a[1]))]; B.desc = "Yedi beceriden sırayla oyunlar; genel puan ve beceri profili"; } })();

/* ===================== DEĞERLENDİRME TURU: DUYGU TANIMA VE YANLIŞ İNANÇ ===================== */
/* KURAL (Sosyal Biliş değerlendirme oyunu, 2026-11-30; plan: "Duygu Tanıma ve Yanlış İnanç"): sorular sırayla değişir — duygu yüzü tanıma (adı okunur, yüzü bulunur) ve kısa yanlış inanç hikâyesi
   (eşya taşınır; kahraman nerede arar?). Hikâye ve seçenekler sesle okunur; okul öncesi temel duygular ve iki kap, okul sonrası Zor'da üç kap. Alıştırma sayfası değildir */
function soTurTrials(){ const save = readingLevel; let F, S; try{ readingLevel = "pre"; F = soFaceTrials(); }finally{ readingLevel = save; } S = soSallyTrials().filter(tr => /arar/.test(String(tr.prompt))).concat(yzT() === 0 ? (() => { const keep = currentCombo; try{ currentCombo = () => Object.assign({}, keep(), { t: 1 }); return soSallyTrials(); }finally{ currentCombo = keep; } })() : []);
  const out = []; for(let i = 0; i < 12; i++){ const tr = (i % 2 ? S : F)[Math.floor(i / 2) % Math.max(1, (i % 2 ? S : F).length)]; if(!tr) continue; const c = Object.assign({}, tr); if(c.sayParts){ c.say = c.sayParts.join(" "); delete c.sayParts; } c.soTur = i; out.push(c); }
  return out; }
QZ["so-tur"] = () => soTurTrials();
if(!SO_HIDDEN && !PLACE_DOMS.some(d => d.k === "duygu")){ PLACE_DOMS.push({ k:"duygu", nm:"Sosyal biliş", cats:[SO_CAT], kind:"qz", q:"so-tur" }); PLACE_TASK.duygu = "duygu ve yanlış inanç"; }

