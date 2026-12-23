/* Zihin Atölyesi · 19: uygulama sesi — Azure Türkçe sinir ağı sesiyle önceden üretilmiş okumalar (zihin-ses-N.js paketleri) */
/* KURAL (uygulama sesi, 2026-12-17 a; kullanıcı kararı — Azure Türkçe sesler, son iş): okunan bir metnin önceden üretilmiş sesi varsa cihaz sesi yerine o çalınır; yoksa cihaz sesi okur — hiçbir okuma sessiz kalmaz. Eşleşme okunuş düzeltmesinden önceki asıl metinle yapılır (boşluklar sadeleşir). Uygulama sesi speechSynthesis'in yerine geçer: speaking / pending, cancel, onstart / onend / onerror aynen sürer — yönerge bitişi, "altyazı yalnız ses gelmezse", sayfa değişince susma kuralları değişmeden çalışır. Hız: çalışmanın kendi okuma hızı ve Ayarlar'daki kişisel hız korunur (perde değişmez); cihaz sesine özgü standart çarpan (iPhone %120) uygulama sesine uygulanmaz. Ayarlar › Ses ve görünüm › "Okuma sesi": Uygulama sesi / Cihaz sesi. Sesi olmayan metinler cihazda günlüğe yazılır (en çok 8000); Ses Üretici bunları okuyup üretir. Anahtar (Azure) hiçbir uygulama dosyasında yoktur */
/* KURAL (cihazlar arası eksikler, 2026-12-17 c; kullanıcı: Samsung tablette bazı yerlerde cihaz sesi): her cihaz sesi olmayan metinleri kendi günlüğünde biriktirir (en çok 8000); Ses Üretici'de "Bu cihazın eksiklerini kopyala" ile alınıp üretimi yapan cihazda "Başka cihazdan ekle" ile eklenir */
/* KURAL (yönerge sesi kapsamı, 2026-12-21 q; kullanıcı: “İşlemleme hızında ilk sayfalarda konuşma bu sayfalarda hala eski ses”): Ses Üretici listesi (zihin-ses-metinler.js) Bilişsel Etkinlik’in bütün sayfalarındaki (her alan, okul dönemi, düzey, aşama) ve oyunlardaki (her okul dönemi ve düzey) yönergeleri ve rastgele öğeyle kurulan yönergelerin bütün çeşitlerini içerir — 17 Aralık taraması aşamayı sıfırlamadığı için çoğu sayfanın Aşama 1 yönergesi listeye girmemişti. Ses dizini GitHub’da tam “zihin-ses-dizin.js” adıyla durur (telefonun eklediği “ 5” gibi ekli adla yüklenen dizini uygulama görmez) */
const ZA_SES_KAYNAK_KEY = "za_ses_kaynak_v1", ZA_SES_EKSIK_KEY = "za_ses_eksik_v1", ZA_SES_EKSIK_EN = 8000;
const ZA_SES_KLIP = {};   /* anahtar → [paket sırası, başlangıç, uzunluk] — dizindeki bütün klipler (2026-12-23 z'den beri; paketi henüz inmemiş klip çalınacağı an paketi istenir) */
/* KURAL (ses paketi gerektiği an iner, 2026-12-23 z; kullanıcı — "oyun içi konuşma eski ses ile oluyor; benzer durumları gözden geçir"): 18 ses paketi (130 MB) açılışta sırayla belleğe alınır; bir klip ancak kendi paketi alınınca "var" sayılıyordu — uygulama açılır açılmaz ya da paketler inerken oynanan oyunda sırası gelmemiş paketlerdeki cümleleri cihaz sesi ("eski ses") okuyordu. Dizin gelir gelmez bütün klipler bilinir; paketi henüz alınmamış bir klip çalınacağı an o paket öne alınıp istenir (en çok 4 sn beklenir), gelince kayıtlı ses çalar; gelmezse (çevrimdışı, paket hiç inmemiş) cihaz sesi okur. Sesi olmayan metin günlüğü de artık yalnız gerçekten kaydı olmayan cümleleri yazar */
const _zaSesSoz = [];   /* paket sırası → indirme sözü */
function zaSesPaketGetir(pi){ try{ if(_zaSesBuf[pi]) return Promise.resolve(true); if(_zaSesSoz[pi]) return _zaSesSoz[pi]; const dz = _zaSesDizin; if(!dz || !dz.paketler[pi]) return Promise.resolve(false); const [f, , hs] = dz.paketler[pi];
  _zaSesSoz[pi] = (async () => { for(let k = 0; k < 4; k++){ try{ const r = await fetch(f + "?v=" + hs); if(r.ok){ _zaSesBuf[pi] = await r.arrayBuffer(); return true; } }catch(e){} await new Promise(r => setTimeout(r, 3000 * (k + 1))); } _zaSesSoz[pi] = null; return false; })(); return _zaSesSoz[pi]; }catch(e){ return Promise.resolve(false); } }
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

/* KURAL (ses düzeni, 2026-12-21 s; 21-t’de varsayılan değişti): iPhone’da ses türü Ayarlar > “Telefon sessizdeyken” seçeneğine göre bir kez ayarlanır, okuma sırasında / sonunda uygulama türü değiştirmez (21-p’deki elle playback ↔ ambient değişimi kaldırıldı).
   • “Yalnız okuma” (varsayılan; tür “auto”, iPhone’un kendi kuralı): okuma (ses dosyası) sessizde de duyulur, tuş ve efekt sesleri telefonun sessiz anahtarına uyar; telefon sesi açıkken hepsi duyulur. Kullanıcının 21-r denemesi: sessizde okuma duyulup tuş sesi kesiliyor — “evet”.
   • “Okuma ve efektler” (tür “playback”): sessizde tuş ve efekt sesleri de duyulur (20-o’daki düzen; kullanıcı 21-s’de “ses kısık olmasına rağmen tuş sesleri yeniden gelmeye başladı” dedi — o yüzden varsayılan değildir).
   21-r’de “bip gelmiyor” bildirimi ses türünden değil, Bilişsel Etkinlik’te tahta seslerinin hiç çalmamasındandı (dokunuş sesi dört alanda aynı kuralı, 2026-12-21 t). Tür Ayarlar’dan değişince efekt bağlamı sonraki dokunuşta yeniden kurulur (zaAudioYenile). Okuma bitince, kesilince ve arka plana geçince ses öğesi boşaltılır (kilit ekranında oynatıcı kalmaz) */
function zaSesDuzen(){ try{ const p = (typeof prefsGet === "function" ? prefsGet() : null) || {}; return p.sessiz === "hepsi" ? "hepsi" : "okuma"; }catch(e){ return "okuma"; } }
function zaSesOto(){ try{ const as = navigator.audioSession; if(!as) return; const t = zaSesDuzen() === "hepsi" ? "playback" : "auto"; if(as.type !== t){ as.type = t; window.__zaKatDegisti = true; } }catch(e){} }
zaSesOto();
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
  const bitir = (u, hata) => { if(cur !== u) return; cur = null; bosalt(); if(hata) olay(u, "error", { error: hata }); else olay(u, "end"); sonraki(); if(!cur && !kuyruk.length) uyandir(); };
  const cal = (u, plan) => { cur = u; let i = 0, basladi = false;
    const parca = () => { if(cur !== u) return; if(gizli()){ bitir(u, "interrupted"); return; } const k = ZA_SES_KLIP[plan[i].k];
      if(k && !_zaSesBuf[k[0]]){ let bitti = false; const son = () => { if(bitti) return; bitti = true; if(cur !== u) return; if(_zaSesBuf[k[0]]) parca(); else dus(); }; zaSesPaketGetir(k[0]).then(son, son); setTimeout(son, 4000); return; }   /* ses paketi gerektiği an iner kuralı */
      try{ if(url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob([_zaSesBuf[k[0]].slice(k[1], k[1] + k[2])], { type: "audio/mpeg" })); }catch(e){ dus(); return; }
      el.src = url; try{ el.playbackRate = hiz(u); el.defaultPlaybackRate = el.playbackRate; }catch(e){}
      el.onplaying = () => { if(basladi || cur !== u) return; basladi = true; olay(u, "start"); };
      el.onended = () => { if(cur !== u) return; i++; if(i < plan.length) setTimeout(parca, plan[i - 1].ara || 140); else bitir(u); };
      el.onerror = () => dus();
      const p = el.play(); if(p && p.catch) p.catch(() => dus()); };
    const dus = () => { if(cur !== u) return; cur = null; bosalt(); if(basladi){ olay(u, "end"); sonraki(); return; } u.__zaOrig = null; asil.speak(u); sonraki(); };   /* çalınamazsa cihaz sesi okur; başladıysa bitmiş sayılır */
    parca(); };
  const uyandir = () => { try{ setTimeout(() => { try{ if(!cur && typeof audioCtx !== "undefined" && audioCtx && typeof zaAudioWake === "function") zaAudioWake(audioCtx); }catch(e){} }, 180); }catch(e){} };   /* okuma bitince efekt seslerinin bağlamı uyandırılır (ses bağlamı kuralı, 2026-11-16) */
  const sonraki = () => { if(cur || !kuyruk.length) return; if(gizli()){ const bek = kuyruk; kuyruk = []; bek.forEach(x => olay(x, "error", { error: "canceled" })); return; } const u = kuyruk.shift(); const plan = u.__zaOrig ? zaSesPlan(u.__zaOrig) : null; if(plan) cal(u, plan); else { asil.speak(u); sonraki(); } };
  /* KURAL (ekran kapalıyken okuma başlamaz, 2026-12-23 y; kullanıcı — "oyunu kapatmadan ekranı kapatırsam yine kilit ekranında oynatıcı çıkıyor" (0:00 / −0:10)): ekran kilitlenince ses öğesi boşaltılıyordu (18 Aralık kuralı), ama oyunun zamanlayıcıları birkaç saniye daha çalışıp yeni bir okuma başlatıyor, ses öğesine yeniden kaynak yükleniyordu — kilit ekranında başlamamış bir okumanın oynatıcısı kalıyordu. Sayfa görünmezken (ekran kilitli, uygulama arkada) hiçbir okuma başlatılmaz: ses öğesine kaynak verilmez, cihaz sesi de çağrılmaz; okuma "kesildi" sayılır (akış beklemeye takılmaz), bekleyen okumalar düşer. Parçalı okumanın sıradaki parçası da başlamaz */
  const gizli = () => { try{ return document.hidden || document.visibilityState === "hidden"; }catch(e){ return false; } };
  SS.speak = function(u){ try{ if(gizli()){ bosalt(); setTimeout(() => olay(u, "error", { error: "interrupted" }), 0); return; } }catch(e){}
    try{ const t = u && u.__zaOrig, plan = t ? zaSesPlan(t) : null; if(plan){ if(cur || kSpeaking() || kPending()){ kuyruk.push(u); if(!cur){ const bekle = () => { if(cur || !kuyruk.length) return; if(kSpeaking() || kPending()){ setTimeout(bekle, 80); return; } sonraki(); }; setTimeout(bekle, 80); } return; } cal(u, plan); return; }
    const tum = t || (u && u.__zaTum); if(tum) zaSesKacan(tum); }catch(e){} return asil.speak(u); };
  SS.cancel = function(){ const eski = cur, bek = kuyruk; cur = null; kuyruk = []; bosalt(); uyandir();
    if(eski) olay(eski, "error", { error: "interrupted" }); bek.forEach(u => olay(u, "error", { error: "canceled" })); return asil.cancel(); };
  SS.pause = function(){ try{ if(cur) el.pause(); }catch(e){} return asil.pause(); };
  SS.resume = function(){ try{ if(cur && el.paused) el.play().catch(() => {}); }catch(e){} return asil.resume(); };
  try{ Object.defineProperty(SS, "speaking", { configurable: true, get: () => !!cur || kSpeaking() }); Object.defineProperty(SS, "pending", { configurable: true, get: () => kuyruk.length > 0 || kPending() }); }catch(e){}
  /* iPhone: ses öğesi ilk dokunuşta bir kez sessizce çalınarak açılır (sonraki okumalar dokunuşsuz çalabilir) */
  const sessiz = () => { const n = 800, b = new ArrayBuffer(44 + n * 2), d = new DataView(b), y = (o, t) => { for(let i = 0; i < t.length; i++) d.setUint8(o + i, t.charCodeAt(i)); };
    y(0, "RIFF"); d.setUint32(4, 36 + n * 2, true); y(8, "WAVE"); y(12, "fmt "); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 8000, true); d.setUint32(28, 16000, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); y(36, "data"); d.setUint32(40, n * 2, true); return URL.createObjectURL(new Blob([b], { type: "audio/wav" })); };
  const arka = () => { try{ if(document.hidden || arka.ph){ const eski = cur, bek = kuyruk; cur = null; kuyruk = []; bosalt(); if(eski) olay(eski, "error", { error: "interrupted" }); bek.forEach(x => olay(x, "error", { error: "canceled" })); [300, 1200, 3000].forEach(ms => setTimeout(() => { try{ if(gizli() && !cur) bosalt(); }catch(e){} }, ms)); } }catch(e){} };   /* arka plana geçince / sayfa kapanırken ses öğesi boşalır: kilit ekranında oynatıcı kalmaz */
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
    Object.keys(dz.klip).forEach(a => { ZA_SES_KLIP[a] = dz.klip[a]; });   /* ses paketi gerektiği an iner kuralı: dizin gelince bütün klipler bilinir */
    try{ window.dispatchEvent(new Event("za-ses-hazir")); }catch(e){}
    for(let pi = 0; pi < dz.paketler.length; pi++){ await zaSesPaketGetir(pi); }
    try{ window.dispatchEvent(new Event("za-ses-hazir")); }catch(e){} try{ if(document.getElementById("voiceGroup") && typeof renderVoiceSettings === "function") renderVoiceSettings(); }catch(e){} })(); }catch(e){} }   /* Ayarlar açılmışsa "Uygulama sesi / Cihaz sesi" seçimi paket gelince görünür */
(function(){ const bas = () => setTimeout(zaSesPaketYukle, 1500); if(window.__imgReady) bas(); else { const eski = window.__onImagesLoaded; window.__onImagesLoaded = function(){ try{ if(eski) eski.apply(this, arguments); }catch(e){} bas(); }; setTimeout(bas, 45000); } })();
/* KURAL (Ses Üretici girişi, 2026-12-17): Ses Üretici uygulamada görünmez; Ayarlar'daki sürüm yazısına 3 sn içinde 5 kez dokununca açılır (ana ekrandaki uygulamanın kendi kaydı — sesi olmayan metinler günlüğü — Üretici'de görünsün diye uygulamanın içinde açılır) */
(function(){ let n = 0, t0 = 0; document.addEventListener("click", (e) => { try{ const el = e.target && e.target.closest ? e.target.closest("#setSurum") : null; if(!el) return; const now = Date.now(); if(now - t0 > 3000){ n = 0; t0 = now; } n++; if(n >= 5){ n = 0; location.href = "zihin-ses-uretici.html"; } }catch(x){} }, true); })();
