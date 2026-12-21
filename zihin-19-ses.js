/* Zihin Atölyesi · 19: uygulama sesi — Azure Türkçe sinir ağı sesiyle önceden üretilmiş okumalar (zihin-ses-N.js paketleri) */
/* KURAL (uygulama sesi, 2026-12-17 a; kullanıcı kararı — Azure Türkçe sesler, son iş): okunan bir metnin önceden üretilmiş sesi varsa cihaz sesi yerine o çalınır; yoksa cihaz sesi okur — hiçbir okuma sessiz kalmaz. Eşleşme okunuş düzeltmesinden önceki asıl metinle yapılır (boşluklar sadeleşir). Uygulama sesi speechSynthesis'in yerine geçer: speaking / pending, cancel, onstart / onend / onerror aynen sürer — yönerge bitişi, "altyazı yalnız ses gelmezse", sayfa değişince susma kuralları değişmeden çalışır. Hız: çalışmanın kendi okuma hızı ve Ayarlar'daki kişisel hız korunur (perde değişmez); cihaz sesine özgü standart çarpan (iPhone %120) uygulama sesine uygulanmaz. Ayarlar › Ses ve görünüm › "Okuma sesi": Uygulama sesi / Cihaz sesi. Sesi olmayan metinler cihazda günlüğe yazılır (en çok 8000); Ses Üretici bunları okuyup üretir. Anahtar (Azure) hiçbir uygulama dosyasında yoktur */
/* KURAL (cihazlar arası eksikler, 2026-12-17 c; kullanıcı: Samsung tablette bazı yerlerde cihaz sesi): her cihaz sesi olmayan metinleri kendi günlüğünde biriktirir (en çok 8000); Ses Üretici'de "Bu cihazın eksiklerini kopyala" ile alınıp üretimi yapan cihazda "Başka cihazdan ekle" ile eklenir */
/* KURAL (yönerge sesi kapsamı, 2026-12-21 q; kullanıcı: “İşlemleme hızında ilk sayfalarda konuşma bu sayfalarda hala eski ses”): Ses Üretici listesi (zihin-ses-metinler.js) Bilişsel Etkinlik’in bütün sayfalarındaki (her alan, okul dönemi, düzey, aşama) ve oyunlardaki (her okul dönemi ve düzey) yönergeleri ve rastgele öğeyle kurulan yönergelerin bütün çeşitlerini içerir — 17 Aralık taraması aşamayı sıfırlamadığı için çoğu sayfanın Aşama 1 yönergesi listeye girmemişti. Ses dizini GitHub’da tam “zihin-ses-dizin.js” adıyla durur (telefonun eklediği “ 5” gibi ekli adla yüklenen dizini uygulama görmez) */
const ZA_SES_KAYNAK_KEY = "za_ses_kaynak_v1", ZA_SES_EKSIK_KEY = "za_ses_eksik_v1", ZA_SES_EKSIK_EN = 8000;
const ZA_SES_KLIP = {};   /* anahtar → [paket sırası, başlangıç, uzunluk] — yalnız paketi inmiş klipler */
const _zaSesBuf = [];   /* paket sırası → ArrayBuffer (birleşik mp3) */
let _zaSesDizin = null;
function zaSesNorm(t){ return String(t == null ? "" : t).replace(/\s+/g, " ").trim(); }
function zaSesAnahtar(t){ const s = zaSesNorm(t); let h = 0x811c9dc5; for(let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36) + "." + s.length.toString(36); }
function zaSesAcik(){ try{ return localStorage.getItem(ZA_SES_KAYNAK_KEY) !== "cihaz"; }catch(e){ return true; } }
/* KURAL (uygulama sesi · liste, 2026-12-17): metnin bütünü yoksa virgül / iki nokta ile ayrılmış parçalarının hepsi varsa parçalar art arda çalınır ("Listeyi aklında tut: elma, armut, kedi" → 4 parça); günlüğe 3+ parçalı metinlerde parçalar, ötekilerde metnin bütünü yazılır */
function zaSesParcalar(t){ return zaSesNorm(t).replace(/([,;:])\s+/g, "$1\u0001").split("\u0001").map(x => x.replace(/[,;:]+$/, "").trim()).filter(Boolean); }   /* geriye bakan düzenli ifade yok (iOS 15.4) */
/* KURAL (uygulama sesi · cümle, 2026-12-17 b; kullanıcı: "Süpersin! Yıldızı kaptın!" okunmadı): metnin bütünü yoksa cümlelerine bölünür; art arda cümlelerden pakette olan en uzun öbekler, olmayan cümlede virgül parçaları aranır — hepsi bulunursa art arda çalınır (cümle arası 260 ms, virgül 140 ms). Böylece birleşik cümleler ("Süpersin! Yıldızı kaptın! Üstelik öncekinden daha hızlıydın!") ayrı ayrı üretilmiş cümlelerden okunur. Günlüğe birleşik metinlerde yalnız sesi olmayan cümleler (listede parçaları) yazılır */
function zaSesCumleler(t){ return zaSesNorm(t).replace(/([.!?…])\s+/g, "$1\u0001").split("\u0001").map(x => x.trim()).filter(Boolean); }
/* KURAL (uygulama sesi · kelime öbekleri, 2026-12-17 c; kullanıcı: "eski seslerim çıktı", Samsung'da cihaz sesi): değişkenli cümlenin (renk, hayvan, kelime çifti, ad) bütünü yoksa kelimeleri, pakette olan en uzun öbeklere bölünür (en çok 4 öbek, öbek arası 70 ms; büyük/küçük ilk harf ve sondaki noktalama esnek) — çerçeve ("… ile sonu benzeyen balığı yakala!") ve değer ("kırmızı") ayrı kayıtlardan birleşir; cihaz sesine düşülmez */
function zaSesKlipAnahtar(c){ const d = [c, c.replace(/[.,!?;:…]+$/, "")]; d.slice().forEach(x => { if(x) d.push(x.charAt(0).toLocaleLowerCase("tr-TR") + x.slice(1), x.charAt(0).toLocaleUpperCase("tr-TR") + x.slice(1)); }); for(const x of d){ if(!x) continue; const k = zaSesAnahtar(x); if(ZA_SES_KLIP[k]) return k; } return null; }
function zaSesKelimePlan(s){ const w = zaSesNorm(s).split(" "), n = w.length; if(n < 2 || n > 16) return null; const en = new Array(n + 1).fill(null); en[0] = [];
  for(let i = 0; i < n; i++){ if(!en[i] || en[i].length >= 4) continue; for(let j = n; j > i; j--){ if(i === 0 && j === n) continue; const k = zaSesKlipAnahtar(w.slice(i, j).join(" ")); if(k && (!en[j] || en[j].length > en[i].length + 1)) en[j] = en[i].concat([{ k, ara: 70 }]); } }
  return en[n] ? en[n].map(x => ({ k: x.k, ara: 70 })) : null; }
function zaSesParcaPlan(x){ const k = zaSesKlipAnahtar(zaSesNorm(x)); if(k) return [{ k, ara: 140 }]; const kp = zaSesKelimePlan(x); if(!kp) return null; kp[kp.length - 1].ara = 140; return kp; }
function zaSesVirgulPlan(s){ const p = zaSesParcalar(s); if(p.length < 2) return zaSesParcaPlan(s); const plan = []; for(const x of p){ const pp = zaSesParcaPlan(x); if(!pp) return null; plan.push(...pp); } return plan; }
function zaSesPlan(t){ try{ if(!zaSesAcik()) return null; const k = zaSesAnahtar(t); if(ZA_SES_KLIP[k]) return [{ k, ara: 0 }];
  const c = zaSesCumleler(t);
  if(c.length >= 2){ const plan = []; let i = 0; while(i < c.length){ let j = c.length; for(; j > i; j--){ if(i === 0 && j === c.length) continue; const kk = zaSesAnahtar(c.slice(i, j).join(" ")); if(ZA_SES_KLIP[kk]){ plan.push({ k: kk, ara: 260 }); break; } }
      if(j > i){ i = j; continue; } const vp = zaSesVirgulPlan(c[i]); if(!vp) return null; vp[vp.length - 1].ara = 260; plan.push(...vp); i++; } return plan; }
  return zaSesVirgulPlan(t); }catch(e){ return null; } }
function zaSesVar(t){ return !!zaSesPlan(t); }
function zaSesSayisi(){ return Object.keys(ZA_SES_KLIP).length; }
let _zaSesEksik = null, _zaSesEksikT = 0;
function zaSesKacan(t){ try{ const c = zaSesCumleler(t); if(c.length >= 2){ let i = 0; while(i < c.length){ let j = c.length; for(; j > i; j--){ if(i === 0 && j === c.length) continue; if(ZA_SES_KLIP[zaSesAnahtar(c.slice(i, j).join(" "))]) break; }   /* oynatıcının bulduğu öbekler günlüğe yazılmaz */
      if(j > i){ i = j; continue; } const x = c[i]; i++; if(zaSesVirgulPlan(x)) continue; const p = zaSesParcalar(x); if(p.length >= 3) p.forEach(y => { if(!zaSesParcaPlan(y)) zaSesKacan1(y); }); else zaSesKacan1(x); } return; }
  const p = zaSesParcalar(t); if(p.length >= 3){ p.forEach(x => { if(!zaSesParcaPlan(x)) zaSesKacan1(x); }); return; } zaSesKacan1(t); }catch(e){} }
function zaSesKacan1(t){ try{ const s = zaSesNorm(t); if(!s || s.length < 2 || s.length > 600) return; if(!_zaSesEksik){ try{ _zaSesEksik = JSON.parse(localStorage.getItem(ZA_SES_EKSIK_KEY) || "[]"); }catch(e){ _zaSesEksik = []; } }
  if(_zaSesEksik.includes(s)) return; _zaSesEksik.push(s); if(_zaSesEksik.length > ZA_SES_EKSIK_EN) _zaSesEksik.splice(0, _zaSesEksik.length - ZA_SES_EKSIK_EN);
  clearTimeout(_zaSesEksikT); _zaSesEksikT = setTimeout(() => { try{ localStorage.setItem(ZA_SES_EKSIK_KEY, JSON.stringify(_zaSesEksik)); }catch(e){} }, 1500); }catch(e){} }
/* konuşmayı kuran yerler asıl metni işaretler; tek parça okunacaksa (uygulama sesi varsa) parçalama yapılmaz */
function zaSesIsaret(u, t, hiz){ try{ u.__zaOrig = t; if(hiz) u.__zaHiz = hiz; }catch(e){} return u; }

/* KURAL (sessiz mod, 2026-12-17 b; kullanıcı: "ses kapalıyken okuma gerçekleşmiyor"): sayfanın ses oturumu baştan "playback" yapılır (Safari 17+) — iPhone sessiz modundayken de okumalar (uygulama sesi ve cihaz sesi) ve efektler duyulur; her uygulama sesi çalmadan önce yeniden kurulur */
function zaSesOturum(){ try{ clearTimeout(window.__zaOrtamT); if(navigator.audioSession && navigator.audioSession.type !== "playback") navigator.audioSession.type = "playback"; }catch(e){} }
/* KURAL (sessizde tuş sesi yok, 2026-12-21 p; kullanıcı: "Tuşlardan ses gelmemesi gerekiyor Sessizde" ve "Oyunu kapatmadan ana ekranı kilitlediğinde" kilit ekranında Zihin Atölyesi oynatıcısı çıkıyor): ses oturumu yalnız okuma (uygulama sesi ya da cihaz sesi) sürerken "playback"tir — sessiz modda da okuma duyulur (2026-12-17 b kuralı korunur). Okuma bitince, kesilince ve uygulama arka plana geçince oturum "ambient"e döner: tuş, doğru/yanlış ve öteki efekt sesleri telefonun sessiz anahtarına uyar (2026-11-09 düğme sesi kuralı), kilit ekranında / denetim merkezinde oynatıcı kalmaz */
function zaSesOrtam(hemen){ try{ clearTimeout(window.__zaOrtamT); const yap = () => { try{ const SS = window.speechSynthesis; if(!hemen && SS && (SS.speaking || SS.pending)){ window.__zaOrtamT = setTimeout(yap, 400); return; } if(navigator.audioSession && navigator.audioSession.type !== "ambient") navigator.audioSession.type = "ambient"; }catch(e){} }; if(hemen) yap(); else window.__zaOrtamT = setTimeout(yap, 350); }catch(e){} }
zaSesOrtam(true);
(function zaSesKur(){ try{
  const SS = window.speechSynthesis; if(!SS || SS.__zaSes) return; SS.__zaSes = true;
  const P = Object.getPrototypeOf(SS), al = (ad) => { const d = Object.getOwnPropertyDescriptor(P, ad) || Object.getOwnPropertyDescriptor(SpeechSynthesis.prototype, ad); return d && d.get ? () => d.get.call(SS) : () => false; };
  const kSpeaking = al("speaking"), kPending = al("pending");
  const asil = { speak: SS.speak.bind(SS), cancel: SS.cancel.bind(SS), resume: SS.resume ? SS.resume.bind(SS) : () => {}, pause: SS.pause ? SS.pause.bind(SS) : () => {} };
  const el = new Audio(); el.preload = "auto"; try{ el.preservesPitch = true; el.mozPreservesPitch = true; el.webkitPreservesPitch = true; }catch(e){} el.setAttribute("playsinline", "");
  window.__zaSesEl = el;
  let cur = null, kuyruk = [], url = "";
  const olay = (u, tur, ek) => { try{ const ev = Object.assign({ type: tur, utterance: u, elapsedTime: 0, charIndex: 0 }, ek || {}); const f = u["on" + tur]; if(typeof f === "function") f.call(u, ev); }catch(e){} };
  const hiz = (u) => { try{ const kayit = (typeof voicePrefStored === "function" && voicePrefStored()) || {}, kisi = kayit.rate === "yavas" ? 0.9 : kayit.rate === "hizli" ? 1.1 : 1, calisma = (u.__zaHiz || 0.85) / 0.85;   /* kişisel hız yalnız elle seçildiyse; cihaz sesinin standart çarpanı uygulanmaz */
    return Math.max(0.6, Math.min(1.6, calisma * kisi)); }catch(e){ return 1; } };
  /* KURAL (kilit ekranı, 2026-12-18 a; kullanıcı: iPhone kilit ekranında "Zihin Atölyesi" oynatıcısı çıkıyor): okuma bitince, kesilince ve ilk dokunuştaki sessiz açılıştan sonra ses öğesi boşaltılır (kaynak kaldırılır) ve ortam oturumu temizlenir — kilit ekranında / denetim merkezinde oynatıcı kalmaz */
  const bosalt = () => { try{ el.onended = el.onerror = el.onplaying = null; el.pause(); el.removeAttribute("src"); el.load(); if(url){ URL.revokeObjectURL(url); url = ""; } }catch(e){} try{ const ms = navigator.mediaSession; if(ms){ ms.metadata = null; ms.playbackState = "none"; ["play", "pause", "seekbackward", "seekforward", "previoustrack", "nexttrack", "stop", "seekto"].forEach(a => { try{ ms.setActionHandler(a, null); }catch(e){} }); } }catch(e){} };
  window.__zaSesBosalt = bosalt;
  const bitir = (u, hata) => { if(cur !== u) return; cur = null; bosalt(); if(hata) olay(u, "error", { error: hata }); else olay(u, "end"); sonraki(); if(!cur && !kuyruk.length) zaSesOrtam(); };
  const cal = (u, plan) => { cur = u; let i = 0, basladi = false;
    const parca = () => { if(cur !== u) return; const k = ZA_SES_KLIP[plan[i].k];
      try{ if(url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob([_zaSesBuf[k[0]].slice(k[1], k[1] + k[2])], { type: "audio/mpeg" })); }catch(e){ dus(); return; }
      zaSesOturum(); el.src = url; try{ el.playbackRate = hiz(u); el.defaultPlaybackRate = el.playbackRate; }catch(e){}
      el.onplaying = () => { if(basladi || cur !== u) return; basladi = true; olay(u, "start"); };
      el.onended = () => { if(cur !== u) return; i++; if(i < plan.length) setTimeout(parca, plan[i - 1].ara || 140); else bitir(u); };
      el.onerror = () => dus();
      const p = el.play(); if(p && p.catch) p.catch(() => dus()); };
    const dus = () => { if(cur !== u) return; cur = null; bosalt(); if(basladi){ olay(u, "end"); sonraki(); return; } u.__zaOrig = null; cihaz(u); asil.speak(u); sonraki(); };   /* çalınamazsa cihaz sesi okur; başladıysa bitmiş sayılır */
    parca(); };
  const cihaz = (u) => { try{ zaSesOturum(); if(u && u.addEventListener && !u.__zaOrtam){ u.__zaOrtam = true; const s = () => zaSesOrtam(); u.addEventListener("end", s); u.addEventListener("error", s); } }catch(e){} };   /* cihaz sesi okurken de sessiz modda duyulur; bitince oturum ambient'e döner */
  const sonraki = () => { if(cur || !kuyruk.length) return; const u = kuyruk.shift(); const plan = u.__zaOrig ? zaSesPlan(u.__zaOrig) : null; if(plan) cal(u, plan); else { cihaz(u); asil.speak(u); sonraki(); } };
  SS.speak = function(u){ try{ const t = u && u.__zaOrig, plan = t ? zaSesPlan(t) : null; if(plan){ if(cur || kSpeaking() || kPending()){ kuyruk.push(u); if(!cur){ const bekle = () => { if(cur || !kuyruk.length) return; if(kSpeaking() || kPending()){ setTimeout(bekle, 80); return; } sonraki(); }; setTimeout(bekle, 80); } return; } cal(u, plan); return; }
    const tum = t || (u && u.__zaTum); if(tum) zaSesKacan(tum); }catch(e){} cihaz(u); return asil.speak(u); };
  SS.cancel = function(){ const eski = cur, bek = kuyruk; cur = null; kuyruk = []; bosalt(); zaSesOrtam();
    if(eski) olay(eski, "error", { error: "interrupted" }); bek.forEach(u => olay(u, "error", { error: "canceled" })); return asil.cancel(); };
  SS.pause = function(){ try{ if(cur) el.pause(); }catch(e){} return asil.pause(); };
  SS.resume = function(){ try{ if(cur && el.paused) el.play().catch(() => {}); }catch(e){} return asil.resume(); };
  try{ Object.defineProperty(SS, "speaking", { configurable: true, get: () => !!cur || kSpeaking() }); Object.defineProperty(SS, "pending", { configurable: true, get: () => kuyruk.length > 0 || kPending() }); }catch(e){}
  /* iPhone: ses öğesi ilk dokunuşta bir kez sessizce çalınarak açılır (sonraki okumalar dokunuşsuz çalabilir) */
  const sessiz = () => { const n = 800, b = new ArrayBuffer(44 + n * 2), d = new DataView(b), y = (o, t) => { for(let i = 0; i < t.length; i++) d.setUint8(o + i, t.charCodeAt(i)); };
    y(0, "RIFF"); d.setUint32(4, 36 + n * 2, true); y(8, "WAVE"); y(12, "fmt "); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 16000, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); y(36, "data"); d.setUint32(40, n * 2, true); return URL.createObjectURL(new Blob([b], { type: "audio/wav" })); };
  const arka = () => { try{ if(document.hidden || arka.ph){ bosalt(); zaSesOrtam(true); } }catch(e){} };   /* arka plana geçince / sayfa kapanırken ses öğesi boşalır, oturum ambient: kilit ekranında oynatıcı kalmaz */
  document.addEventListener("visibilitychange", arka); window.addEventListener("pagehide", () => { arka.ph = true; arka(); arka.ph = false; });
  let acildi = false; const ac = () => { if(acildi || cur) return; acildi = true; try{ if(!zaSesSayisi()) { acildi = false; return; } el.muted = true; el.src = sessiz(); const p = el.play(); const son = () => { try{ if(!cur){ bosalt(); } el.muted = false; }catch(e){} }; if(p && p.then) p.then(son, son); else son(); }catch(e){} };   /* paket yokken açılmaz: uygulama eskisi gibi */
}catch(e){} })();

/* Paket yükleme: resimlerden sonra, sırayla. Dizin (zihin-ses-dizin.js, Ses Üretici üretir) her açılışta ağdan sorulur, ağ yoksa cihazdaki son kopya kullanılır; paketler (zihin-ses-N.bin) adresindeki özetle önbellekte kalır, yalnız değişen paket yeniden iner. Paket yoksa uygulama eskisi gibi cihaz sesiyle okur */
const ZA_SES_DIZIN_KEY = "za_ses_dizin_v1";
function zaSesPaketYukle(){ try{ if(window.__zaSesYuk) return; window.__zaSesYuk = true;
  (async () => { let dz = null;
    try{ const r = await fetch("zihin-ses-dizin.js?nosw=1&r=" + Date.now(), { cache: "no-store" }); if(r.ok){ const tx = await r.text(); const m = /ZA_SES_DIZIN\s*=\s*(\{[\s\S]*\})\s*;?\s*$/.exec(tx.trim()); if(m){ dz = JSON.parse(m[1]); try{ localStorage.setItem(ZA_SES_DIZIN_KEY, JSON.stringify(dz)); }catch(e){} } } }catch(e){}
    if(!dz){ try{ dz = JSON.parse(localStorage.getItem(ZA_SES_DIZIN_KEY) || "null"); }catch(e){} }
    if(!dz || !Array.isArray(dz.paketler) || !dz.paketler.length || !dz.klip) return; _zaSesDizin = dz;
    for(let pi = 0; pi < dz.paketler.length; pi++){ const [f, , hs] = dz.paketler[pi];
      for(let k = 0; k < 4; k++){ try{ const r = await fetch(f + "?v=" + hs); if(r.ok){ _zaSesBuf[pi] = await r.arrayBuffer(); break; } }catch(e){} await new Promise(r => setTimeout(r, 3000 * (k + 1))); }
      if(_zaSesBuf[pi]) Object.keys(dz.klip).forEach(a => { const v = dz.klip[a]; if(v[0] === pi) ZA_SES_KLIP[a] = v; }); }
    try{ window.dispatchEvent(new Event("za-ses-hazir")); }catch(e){} try{ if(document.getElementById("voiceGroup") && typeof renderVoiceSettings === "function") renderVoiceSettings(); }catch(e){} })(); }catch(e){} }   /* Ayarlar açılmışsa "Uygulama sesi / Cihaz sesi" seçimi paket gelince görünür */
(function(){ const bas = () => setTimeout(zaSesPaketYukle, 1500); if(window.__imgReady) bas(); else { const eski = window.__onImagesLoaded; window.__onImagesLoaded = function(){ try{ if(eski) eski.apply(this, arguments); }catch(e){} bas(); }; setTimeout(bas, 45000); } })();
/* KURAL (Ses Üretici girişi, 2026-12-17): Ses Üretici uygulamada görünmez; Ayarlar'daki sürüm yazısına 3 sn içinde 5 kez dokununca açılır (ana ekrandaki uygulamanın kendi kaydı — sesi olmayan metinler günlüğü — Üretici'de görünsün diye uygulamanın içinde açılır) */
(function(){ let n = 0, t0 = 0; document.addEventListener("click", (e) => { try{ const el = e.target && e.target.closest ? e.target.closest("#setSurum") : null; if(!el) return; const now = Date.now(); if(now - t0 > 3000){ n = 0; t0 = now; } n++; if(n >= 5){ n = 0; location.href = "zihin-ses-uretici.html"; } }catch(x){} }, true); })();
