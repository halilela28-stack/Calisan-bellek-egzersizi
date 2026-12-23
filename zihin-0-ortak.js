/* Zihin Atölyesi — zihin-0-ortak.js (0/8): yükleme sırasında (çalışma tanımları ve veri listeleri kurulurken) çağrılan yardımcı fonksiyonlar. Tek dosyada fonksiyon kaldırması (hoisting) sayesinde her yerden görünüyorlardı; dosyalar bölününce ilk sıraya alındılar. */

/* KURAL (bozuk kayıt uygulamayı durdurmaz, 2026-12-14 d; güncelleme ve kayıt denetimi): uygulama açılırken, hiçbir kod kayıtları okumadan önce, cihazdaki kayıtlar
   denetlenir. Yarım yazılmış (açılamayan) JSON, "null" / "undefined" yazısı ve beklenen türde olmayan kayıt (nesne yerine sayı, liste yerine nesne) silinir — silinen kayıt
   hiç yokmuş gibi davranılır, öteki kayıtlar korunur; kaç kaydın onarıldığı za_kayit_onarim'a yazılır. Önceden "Bugün" sayfası, Zihin Adaları haritası, Dolabım ve oturum
   kaydı bozuk tek bir kayıt yüzünden hata veriyordu (wm_daily_v1, wm_gamex_v1, wm_pending_writes_v1). Yeni bir kayıt anahtarı eklenince türü ZA_KAYIT_TUR'a yazılır.
   Ölçüm: kayit_dayanim.py (her anahtar dört bozuk değerle) */
const ZA_KAYIT_TUR = { "wm_ages_v1":"o", "wm_cat_cheer_v1":"o", "wm_cat_levels_v1":"o", "wm_cat_pending_v1":"o", "wm_cat_streak_v1":"o", "wm_devhw_v1":"o", "wm_game_v1":"o", "wm_gamex_v1":"o", "wm_game_route_v1":"o",
  "wm_place_v2":"o", "za_place_part_v1":"o", "wm_place_seen_v1":"o", "wm_player_levels_v1":"o", "wm_prefs_v1":"o", "wm_unlock_seen_v1":"o", "wm_voice_v1":"o", "za_ag_recent_v1":"o", "za_ag_tier_v1":"o",
  "za_bilim_v1":"o", "za_extier_v1":"o", "za_test_cmp_v1":"o", "za_tests_v1":"o", "za_test_son_v1":"o", "za-variant-v1":"o", "wm_last_by":"o", "wm_who_last":"o", "za_streak":"o", "wm_daily_v1":"o",
  "wm_family_links_v1":"o", "wm_week_target_v1":"o", "wm_last_v1":"o", "za_sp_kart_v2":"o", "wm_attempts_v1":"a", "wm_pending_writes_v1":"a", "wm_game_limit_v1":"n" };
const ZA_KAYIT_ON = [["wm_devsync_", "o"], ["wm_delay_", "o"]];
function zaKayitOnar(){ let n = 0; try{ const L = window.localStorage; if(!L) return 0; const keys = []; for(let i = 0; i < L.length; i++) keys.push(L.key(i));
  keys.forEach(k => { try{ if(!k || !/^(wm_|za_|za-)/.test(k)) return; const v = L.getItem(k); if(v == null) return; const tur = ZA_KAYIT_TUR[k] || ((ZA_KAYIT_ON.find(([p]) => k.startsWith(p)) || [])[1]);
    let sil = v === "null" || v === "undefined" || v === "NaN";
    if(!sil && tur === "n") sil = v.trim() === "" || !isFinite(Number(v));
    else if(!sil && (tur === "o" || tur === "a" || /^\s*[\[{]/.test(v))){ let j; try{ j = JSON.parse(v); }catch(e){ sil = true; }
      if(!sil && tur === "o") sil = !j || typeof j !== "object" || Array.isArray(j);
      if(!sil && tur === "a") sil = !Array.isArray(j); }
    if(sil){ L.removeItem(k); n++; } }catch(e){} });
  if(n){ try{ const o = JSON.parse(L.getItem("za_kayit_onarim") || "{}"); L.setItem("za_kayit_onarim", JSON.stringify({ son: Date.now(), toplam: ((o && o.toplam) || 0) + n })); }catch(e){} } }catch(e){} return n; }
zaKayitOnar();

function makeRandomSaccade(){
let last = -1, pos = {x:0.5, y:0.5}, prevIdx = -1;
return function(elapsedMs){
const i = Math.floor(elapsedMs / sacDwell());
if(elapsedMs < last - 50) prevIdx = -1;
last = elapsedMs;
if(i !== prevIdx){
let p, g = 0;
do{ p = { x: 0.1 + Math.random() * 0.8, y: 0.14 + Math.random() * 0.72 }; g++; }
while(g < 40 && Math.hypot(p.x - pos.x, p.y - pos.y) < 0.35);
pos = p; prevIdx = i;
}
return pos;
};
}

function makeJunctionWalker(){
const center = {x:0.5, y:0.5};
const corners = [{x:0.08,y:0.14},{x:0.92,y:0.14},{x:0.92,y:0.86},{x:0.08,y:0.86}];
let from = center;
let to = corners[Math.floor(Math.random()*4)];
let legStartMs = 0;
let lastSeen = -1;
return function(elapsedMs, legMs){
if(lastSeen < 0 || elapsedMs < lastSeen - 50){
from = center;
to = corners[Math.floor(Math.random()*4)];
legStartMs = elapsedMs;
}
lastSeen = elapsedMs;
let f = (elapsedMs - legStartMs) / legMs;
while(f >= 1){
legStartMs += legMs;
const arrivedAtCenter = (to === center);
from = to;
to = arrivedAtCenter ? corners[Math.floor(Math.random()*4)] : center;
f = (elapsedMs - legStartMs) / legMs;
}
return { x: from.x + (to.x-from.x)*f, y: from.y + (to.y-from.y)*f };
};
}

function makeCrossBoxWalker(){
const corners = [{x:0.1,y:0.16},{x:0.9,y:0.16},{x:0.9,y:0.84},{x:0.1,y:0.84}];
const center = {x:0.5,y:0.5};
const pinch = 0.07;
function pinchMid(a, b){
const m = {x:(a.x+b.x)/2, y:(a.y+b.y)/2};
const dx = center.x - m.x, dy = center.y - m.y;
const len = Math.hypot(dx,dy) || 1;
return { x: m.x + dx/len*pinch, y: m.y + dy/len*pinch };
}
function pathsFromCorner(i){
const next = (i+1)%4, prev = (i+3)%4, opp = (i+2)%4;
return [
[pinchMid(corners[i],corners[next]), corners[next]],
[pinchMid(corners[prev],corners[i]), corners[prev]],
[center, corners[opp]]
];
}
let cur = corners[0];
let cornerIdx = 0;
let queue = [];
let legStartMs = 0;
let lastSeen = -1;
function pickNewQueue(ms){
const options = pathsFromCorner(cornerIdx);
queue = options[Math.floor(Math.random()*options.length)].slice();
legStartMs = ms;
}
return function(elapsedMs, legMs){
if(lastSeen < 0 || elapsedMs < lastSeen - 50){
cur = corners[0]; cornerIdx = 0; pickNewQueue(elapsedMs);
}
lastSeen = elapsedMs;
let f = (elapsedMs - legStartMs) / legMs;
while(f >= 1 && queue.length){
cur = queue.shift();
legStartMs += legMs;
f = (elapsedMs - legStartMs) / legMs;
if(queue.length === 0){
let idx = -1;
for(let i=0;i<corners.length;i++){ if(corners[i].x===cur.x && corners[i].y===cur.y){ idx=i; break; } }
cornerIdx = idx !== -1 ? idx : 0;
pickNewQueue(legStartMs);
}
}
const target = queue[0];
const ff = Math.min(1, Math.max(0, f));
return { x: cur.x + (target.x-cur.x)*ff, y: cur.y + (target.y-cur.y)*ff };
};
}

/* 7. adım: yanlışlıkla silinen tanımlar geri alındı (başvuruları yorum/dize içinde "//" bulunan satırlarda kaldığı için gözden kaçmıştı) */
const FRUITS = ["apple","banana","grapes","strawberry","orange"];

const VEGETABLES = ["carrot","tomato","cucumber","pepper","broccoli"];





/* KURAL (Tepki hızı tablosu, 2026-11-15): süre/hız isteyen bütün çalışmaların zamanları bu tek tablodan gelir. Her satır milisaniye (ya da saniye) cinsinden SÜREdir: küçük sayı = daha hızlı.
   1) Okul öncesi her düzeyde okul sonrasından daha yavaştır (pre[d] > post[d]).
   2) Her dönemde düzey arttıkça hız artar (pre ve post kesin azalan).
   3) Tempo çocukların eğlenebileceği, yetişebileceği bir hızdadır; yeni bir hızlı çalışma eklenirse süresi buraya yazılır, kodun içine sayı yazılmaz. */
const ZA_PACE = {
  "face-go":              { pre:[1800, 1600, 1400], post:[1300, 1100, 950] },   /* Yüzler Tek Tek: yanıt süresi */
  "anti-touch":           { pre:[2000, 1800, 1650], post:[1600, 1400, 1250] },  /* Ters Yöne Dokun */
  "context-go":           { pre:[2100, 1800, 1600], post:[1600, 1400, 1200] },  /* Bağlamlı Tepki */
  "distract":             { pre:[2200, 1900, 1700], post:[1700, 1400, 1200] },  /* Çeldiriciyi Yoksay */
  "navon":                { pre:[3000, 2600, 2400], post:[2400, 2000, 1800] },  /* Büyük Şekil mi, Küçük Şekil mi? */
  "rev-sort":             { pre:[2600, 2200, 2000], post:[2000, 1700, 1500] },  /* Tersine Sınıfla */
  "tap-reverse":          { pre:[3000, 2600, 2400], post:[2400, 2000, 1700] },  /* Ters Vuruş */
  "periph":               { pre:[1600, 1300, 1100], post:[1500, 1200, 1000] },  /* Kenardan Gelen: görünme süresi */
  "dual-task.hedef":      { pre:[1700, 1500, 1300], post:[1400, 1200, 1000] },  /* İki İş Birden: yıldızın ekranda kalma süresi */
  "dual-task.aralik":     { pre:[2400, 2200, 2000], post:[1900, 1700, 1500] },  /* İki İş Birden: iki yıldız arası */
  "stop-signal":          { pre:[2000, 1800, 1600], post:[1800, 1600, 1400] },  /* Dur İşareti: yanıt süresi */
  "vigilance":            { pre:[1400, 1250, 1100], post:[1100, 950, 850] },    /* Nadir Hedef: şekil başına süre */
  "pos-nback":            { pre:[2000, 1800, 1650], post:[1700, 1500, 1350] },  /* Konum N-Geri: kare başına süre */
  "dot-count":            { pre:[2800, 2200, 1700], post:[2200, 1700, 1300] },  /* Kaç Tane?: görünme süresi */
  "cups":                 { pre:[1200, 1000, 850],  post:[1000, 800, 650] },    /* Bardak Oyunu: yer değiştirme süresi */
  "pk-mole":              { pre:[1600, 1350, 1150], post:[1150, 950, 780] },    /* Köstebek Yakala: yukarıda kalma süresi */
  "pk-catch.dusus":       { pre:[3.4, 3.0, 2.6],    post:[2.8, 2.3, 1.9] },     /* Meyve Sepeti: düşme süresi (sn) */
  "pk-catch.aralik":      { pre:[1200, 1050, 950],  post:[1000, 850, 720] },
  "pk-balloon.yukselis":  { pre:[6.5, 5.5, 4.8],    post:[5.2, 4.4, 3.6] },     /* Balon Patlat: yükselme süresi (sn) */
  "pk-balloon.aralik":    { pre:[1100, 1000, 900],  post:[900, 800, 700] },
  "pk-escape":            { pre:[1300, 1100, 950],  post:[1000, 850, 700] },    /* Bul ve Kaç: bulut adımı */
  "pk-redlight":          { pre:[1000, 850, 700],   post:[800, 650, 500] },     /* Kırmızı Işık – Yeşil Işık: bırakma payı */
  "pk-drum.vurus":        { pre:[900, 820, 750],    post:[700, 620, 560] },     /* Ritim Davulu: vuruş aralığı */
  "pk-drum.pay":          { pre:[320, 280, 240],    post:[260, 220, 180] },     /* Ritim Davulu: zamanında sayılma payı */
  "pk-simon":             { pre:[800, 700, 650, 600], post:[650, 550, 450, 400] }, /* Renk Simon: yanma süresi */
  "nback.goster":         { pre:[2200, 1900, 1600], post:[1700, 1400, 1100] },   /* Hayvan / Taşıt / Sayı N-Geri: öğenin ekranda kalma süresi */
  "creature-count":       { pre:[1600, 1400, 1250], post:[1300, 1100, 950] },   /* Yaratık Sayma: her yaratığın / okun ekranda kalma süresi */
  "pk-light":             { pre:[900, 800, 700, 650], post:[750, 650, 550, 480] }  /* Deniz Feneri Işıkları: yanma süresi */
};
function zaPace(key){ const p = ZA_PACE[key]; if(!p) return 0; const A = (typeof isPre === "function" && isPre()) ? p.pre : p.post; let t = 0; try{ t = currentCombo().t | 0; }catch(e){} return A[Math.max(0, Math.min(A.length - 1, t))]; }
/* KURAL (Ardıl İşlemleme uyarlamaları, 2026-11-26; kullanıcı kararı): Ardıl İşlemleme alanındaki çalışmalar başka alanlardaki çalışmaların aynısı değildir — oyun mantığı aynı olabilir, içerik ve yönerge alana özeldir. Her uyarlama ayrı bir çalışmadır (ayrı ad, ayrı kayıt); motor tabloları (düzey, süre, aşama kilidi) taban çalışmanınkiyle ortaktır: arBase(id) uyarlamanın taban çalışmasını verir */
const AR_OF = { "ar-heard":"pic-seq-touch", "ar-corsi":"corsi", "ar-span":"digit-span", "ar-words":"word-order", "ar-route":"route-mem", "ar-tone":"tone-seq", "ar-porder":"pic-order", "ar-sent":"sent-listen", "ar-wmseq":"wm-seq", "ar-rhythm":"rhythm", "ar-dir":"dir-follow", "ar-rt":"rt-colors", "ar-move":"move-seq", "ar-simon":"pk-simon", "ar-seqw":"seq-words", "ar-story":"story-order", "ar-arrange":"pic-arrange" };
const arBase = (id) => AR_OF[id] || id;

/* KURAL (Bilim ne diyor? metin bankası, 2026-12-07; kullanıcı kararı — "Bilim Ne Diyor?" tanıtım taslağı uygulamaya alındı): 18 alanın her biri için tek yerde durur: çocuk cümlesi (cocuk), oyun etiketi (oyun), aile cümleleri (ne: ne çalışır, gunluk: günlük hayatta), yalnız doğrulanmış kaynağı olan alanlarda bilim cümlesi, kanıt düzeyi ve kaynak, ev önerisi (ev). 2026-12-07 (d): kaynak taraması yapıldı, 18 alanın 17'sinde kaynak var (Sıra ve Zaman için yeterli çalışma bulunamadı); kanıtı zayıf ya da olumsuz olan alanlarda bu açıkça yazılır (Göz Takip, El–Göz: okumaya / el yazısına etkisi gösterilmemiş; İşlemleme Hızı, Ardıl, Eşzamanlı: sınırlı).
   Dil kuralı: etkinliğin neyi çalıştırdığı söylenir; "zekâyı artırır", "okul başarısını yükseltir", "tedavi eder", "kanıtlanmış", yüzde gibi vaatler yazılmaz. Kaynağı doğrulanmamış alanda kanıt satırı gösterilmez. Beş durak (açılış kartı, alan kartı, oyun öncesi etiketi, oyun sonu satırı, Bu hafta kartı) bu bankadan beslenir */
const ZA_BILIM = {
  "calisan-bellek": { ad:"Çalışan Bellek", oyun:"aklında tutma", cocuk:"Aklında tutmayı çalıştırdın.", ne:"Bilgiyi kısa süre aklında tutup üzerinde iş yapmayı çalıştırır.", gunluk:"Çok adımlı bir yönergeyi hatırlamak, sırayı izlemek bu beceriyle ilgilidir.", bilim:"Bellek alıştırması benzer bellek görevlerinde ilerleme sağlar; genel zekâya ya da okumaya taşındığı gösterilmemiştir.", kanit:"Güçlü (benzer görevlerde)", kaynak:"Melby-Lervåg, Redick ve Hulme, 2016", ev:"Markete gitmeden üç şeylik listeyi birlikte ezberleyin, rafta hatırlamaya çalışın." },
  "sozel-bellek": { ad:"Sözel Bellek", oyun:"duyduğunu hatırlama", cocuk:"Duyduklarını hatırlamayı çalıştırdın.", ne:"Duyulan kelime ve cümleleri akılda tutmayı çalıştırır.", gunluk:"Dinlediği bir hikâyeyi anlatmak, sözlü yönergeyi hatırlamak bu beceriyle ilgilidir.", bilim:"Bellek alıştırmaları, çalışılan görevlere benzeyen bellek görevlerinde kısa süreli ilerleme sağlar; sözel beceriye, okumaya ya da aritmetiğe taşındığı gösterilmemiştir.", kanit:"Orta (benzer görevlerde, kısa süreli)", kaynak:"Melby-Lervåg ve Hulme, 2013", ev:"Gün sonunda “Bugün neler duydun?” diye sorun; üç şey anlatsın." },
  "gorsel-bellek": { ad:"Görsel Bellek", oyun:"gördüğünü hatırlama", cocuk:"Gördüklerini hatırlamayı çalıştırdın.", ne:"Görülen resim, şekil ve yerleri akılda tutmayı çalıştırır.", gunluk:"Harf ve şekilleri tanımak, eşyanın yerini hatırlamak bu beceriyle ilgilidir.", bilim:"Bellek alıştırmaları, çalışılan görevlere benzeyen bellek görevlerinde kısa süreli ilerleme sağlar; okuma ya da aritmetik gibi başka becerilere taşındığı gösterilmemiştir.", kanit:"Orta (benzer görevlerde, kısa süreli)", kaynak:"Melby-Lervåg ve Hulme, 2013", ev:"Masaya beş eşya koyun, o bakmazken birini saklayın: hangisi eksik?" },
  "yurutucu-islev": { ad:"Yürütücü İşlev", oyun:"dur, düşün, seç", cocuk:"Durup düşünmeyi çalıştırdın.", ne:"Kendini durdurmayı, kural değişince uyum sağlamayı ve dikkati bir işte tutmayı çalıştırır.", gunluk:"Sırasını beklemek, oyunun kuralı değişince uyum sağlamak bu becerilerle ilgilidir.", bilim:"Yürütücü işlevler, düzenli tekrarlanan ve giderek zorlaşan alıştırmalarla gelişebilir; bu becerilerde zorlanan çocuklar daha çok yararlanır.", kanit:"Orta", kaynak:"Diamond ve Lee, 2011", ev:"“Kırmızı ışık, yeşil ışık” oynayın; arada kuralı tersine çevirin." },
  "islemleme-hizi": { ad:"İşlemleme Hızı", oyun:"hızlı ve doğru bulma", cocuk:"Hızlı ve doğru bulmayı çalıştırdın.", ne:"Basit işleri hem hızlı hem doğru yapmayı çalıştırır.", gunluk:"Okurken satırı akıcı izlemek, tahtadakini deftere geçirmek bu beceriyle ilgilidir.", bilim:"7–9 yaş çocuklarla yapılan bir çalışmada sekiz haftalık hız oyunları, hız testindeki performansı ilerletmiş; akıl yürütme testine yansımamıştır.", kanit:"Sınırlı (tek çalışma)", kaynak:"Mackey, Hill, Stone ve Bunge, 2011", ev:"Markette bir ürünü rafta ilk kimin bulacağını görmek için yarışın." },
  "goz-takip": { ad:"Göz Takip", oyun:"gözle izleme", cocuk:"Gözünle izlemeyi çalıştırdın.", ne:"Gözün bir hedefi kaçırmadan izlemesini ve satır boyunca ilerlemesini çalıştırır.", gunluk:"Okurken satır atlamamak, yuvarlanan topu gözle izlemek bu beceriyle ilgilidir.", bilim:"Göz egzersizlerinin okuma ya da öğrenme güçlüğünü giderdiğini gösteren bilimsel kanıt yoktur; bu oyunlar yalnız gözle izleme pratiği yaptırır.", kanit:"Sınırlı (okumaya etkisi gösterilmemiş)", kaynak:"Amerikan Pediatri Akademisi ve ark., 2009", ev:"Parmağınızı yavaşça gezdirin; çocuk başını oynatmadan gözüyle izlesin." },
  "fonolojik": { ad:"Fonolojik İşlemleme", oyun:"sesleri ayırma", cocuk:"Sesleri ayırmayı çalıştırdın.", ne:"Kelimelerdeki ses ve heceleri ayırt etmeyi ve birleştirmeyi çalıştırır.", gunluk:"Okuma ve yazmayı öğrenmenin temeli bu ses farkındalığıdır.", bilim:"Ses farkındalığı çalışmaları, okuma ve yazmayı öğrenmeyi destekler.", kanit:"Güçlü", kaynak:"Ulusal Okuma Paneli, 2000", ev:"“Ba ile başlayan neler var?” diye sırayla kelime söyleyin." },
  "sozel-kavrama": { ad:"Sözel Kavrama", oyun:"dinleyip anlama", cocuk:"Dinleyip anlamayı çalıştırdın.", ne:"Söyleneni anlamayı, kelime ve kavram bilgisini çalıştırır.", gunluk:"Sınıfta anlatılanı anlamak, soruları kavramak bu beceriyle ilgilidir.", bilim:"Kelime öğretimi çalışmaları, okul öncesi ve anasınıfı çocuklarında kelime öğrenmeyi güçlü biçimde destekler; çocuklar arasındaki farkı tek başına kapatmaz.", kanit:"Güçlü (kelime öğrenmede)", kaynak:"Marulis ve Neuman, 2010", ev:"Kitap okurken “Sence neden böyle yaptı?” diye sorun." },
  "sozel-organizasyon": { ad:"Sözel Organizasyon", oyun:"cümle kurma", cocuk:"Cümle kurmayı çalıştırdın.", ne:"Kelimeleri sıraya koyup anlamlı cümle ve anlatım kurmayı çalıştırır.", gunluk:"Yaşadığını sırasıyla anlatmak, düşünceyi cümleye dökmek bu beceriyle ilgilidir.", bilim:"Hikâye anlatma çalışmaları, okul öncesi ve ilkokul çocuklarında anlatma ve anlatılanı anlama becerilerini destekler.", kanit:"Orta", kaynak:"Pico ve ark., 2021", ev:"Bir resme bakıp birlikte üç cümlelik küçük bir hikâye kurun." },
  "sayi": { ad:"Sayı ve Nicelik", oyun:"sayı ve miktar", cocuk:"Sayılarla çalıştın.", ne:"Sayı ile miktarı eşleştirmeyi ve karşılaştırmayı çalıştırır.", gunluk:"Paylaştırmak, hangisinin daha çok olduğunu görmek bu beceriyle ilgilidir.", bilim:"Erken sayı çalışmaları, okul öncesi ve birinci sınıf çocuklarında matematik becerilerini destekler; birebir eşleyerek sayma içeren çalışmalarda etki daha büyüktür.", kanit:"Güçlü", kaynak:"Nelson ve McMaster, 2019", ev:"Sofrayı kurarken tabak ve çatalları ona saydırın." },
  "sosyal": { ad:"Sosyal Biliş", oyun:"duyguları anlama", cocuk:"Duyguları anlamayı çalıştırdın.", ne:"Yüz ifadesinden ve durumdan duyguyu anlamayı çalıştırır.", gunluk:"Bir arkadaşının üzgün olduğunu fark etmek bu beceriyle ilgilidir.", bilim:"Duyguları anlama çalışmaları, çocukların yüz ifadesinden ve durumdan duyguyu anlama becerisini ilerletir; daha iyi denetimli çalışmalara ihtiyaç vardır.", kanit:"Orta", kaynak:"Sprung ve ark., 2015", ev:"Resimli kitapta karakterin yüzüne bakıp “Ne hissediyor?” diye sorun." },
  "elgoz": { ad:"Görsel-Motor Bütünleme", oyun:"gör ve dokun", cocuk:"Elini gözünle birlikte çalıştırdın.", ne:"Gördüğüne elle doğru tepki vermeyi çalıştırır.", gunluk:"Yazı yazmak, makasla kesmek, top yakalamak bu beceriyle ilgilidir.", bilim:"El yazısını ilerleten, yazının kendisinin öğretilmesi ve pratiğidir; yalnız motor alıştırmaların el yazısını ilerlettiği gösterilmemiştir. Bu oyunlar gör–dokun pratiği yaptırır.", kanit:"Sınırlı (el yazısına etkisi gösterilmemiş)", kaynak:"Santangelo ve Graham, 2016", ev:"Kâğıda bir yol çizin; kalemle çizgiden çıkmadan ilerlesin." },
  "gorsel-organizasyon": { ad:"Görsel Organizasyon", oyun:"parçaları birleştirme", cocuk:"Parçaları birleştirmeyi çalıştırdın.", ne:"Parça ile bütün arasındaki ilişkiyi görmeyi çalıştırır.", gunluk:"Yapboz yapmak, şekil kopyalamak, harfleri doğru yazmak bu beceriyle ilgilidir.", bilim:"Uzamsal beceri çalışmaları bu becerilerde ilerleme sağlar; ilerleme zamanla kaybolmaz ve doğrudan çalışılmayan uzamsal görevlere de yansır.", kanit:"Güçlü", kaynak:"Uttal ve ark., 2013", ev:"Birlikte yapboz yapın; önce kenar parçalarını ayırın." },
  "algisal-akil-yurutme": { ad:"Algısal Akıl Yürütme", oyun:"kuralı bulma", cocuk:"Kuralı bulmayı çalıştırdın.", ne:"Örüntü ve kural bulma pratiği yaptırır.", gunluk:"Bir dizinin devamını tahmin etmek, benzerlikleri görmek bu beceriyle ilgilidir.", bilim:"Karşılaştırarak kural bulmayı öğreten eğitimler, 74 deneyi kapsayan bir derlemede akıl yürütme testlerindeki performansı ilerletmiştir; bu çalışmalar yapılandırılmış eğitim programlarıyla yapılmıştır.", kanit:"Orta", kaynak:"Klauer ve Phye, 2008", ev:"Boncuk dizin (kırmızı, mavi, kırmızı…); sıradakinin hangisi olduğunu sorun." },
  "ardil-islemleme": { ad:"Ardıl İşlemleme", oyun:"sırayı izleme", cocuk:"Sırayı izlemeyi çalıştırdın.", ne:"Bilgiyi sırasıyla işlemeyi çalıştırır.", gunluk:"Heceleri sırayla birleştirmek, yönergeyi adım adım izlemek bu beceriyle ilgilidir.", bilim:"Ardıl ve eşzamanlı işlemleme stratejilerini çalıştıran yapılandırılmış bir programla (PREP) yapılan bir çalışmada, okuma güçlüğü olan 51 dördüncü sınıf öğrencisinin kelime çözümlemesinde ilerleme görülmüştür. Bu oyunlar o programın yerine geçmez.", kanit:"Sınırlı (tek program, küçük çalışma)", kaynak:"Das, Mishra ve Pool, 1995", ev:"Bir el çırpma ritmi yapın; çocuk aynısını tekrarlasın." },
  "sira-zaman": { ad:"Sıra ve Zaman", oyun:"önce ve sonra", cocuk:"Olayların sırasını çalıştırdın.", ne:"Olay sırasını ve zaman kavramlarını çalıştırır.", gunluk:"Günün planını anlamak, dün, bugün ve yarını ayırmak bu beceriyle ilgilidir.", ev:"Yatmadan önce günü sırasıyla anlattırın: önce, sonra, en son." },
  "eszamanli": { ad:"Eşzamanlı İşlemleme", oyun:"hepsine birden bakma", cocuk:"Hepsine birden bakmayı çalıştırdın.", ne:"Birçok ipucunu birlikte değerlendirmeyi çalıştırır.", gunluk:"Bir resmin bütününü anlamak, bir plana bakmak bu beceriyle ilgilidir.", bilim:"Ardıl ve eşzamanlı işlemleme stratejilerini çalıştıran yapılandırılmış bir programla (PREP) yapılan bir çalışmada, okuma güçlüğü olan 51 dördüncü sınıf öğrencisinin kelime çözümlemesinde ilerleme görülmüştür. Bu oyunlar o programın yerine geçmez.", kanit:"Sınırlı (tek program, küçük çalışma)", kaynak:"Das, Mishra ve Pool, 1995", ev:"Bir resme bakıp “Burada neler oluyor?” diye sorun; birkaç şeyi birlikte anlatsın." },
  "problem": { ad:"Planlama ve Problem Çözme", oyun:"önce planlama", cocuk:"Önce planlamayı çalıştırdın.", ne:"Adımları önceden düşünmeyi ve sorun çözmeyi çalıştırır.", gunluk:"Çantayı hazırlamak, bir işi adımlara bölmek bu beceriyle ilgilidir.", bilim:"Planlama yürütücü işlevlerin bir parçasıdır; düzenli ve giderek zorlaşan pratikle gelişebilir.", kanit:"Orta", kaynak:"Diamond ve Lee, 2011", ev:"Okul çantasını birlikte hazırlayın; önce listeyi o çıkarsın." }
};
const ZA_BILIM_SIRA = ["calisan-bellek","fonolojik","yurutucu-islev","sozel-bellek","gorsel-bellek","islemleme-hizi","goz-takip","sozel-kavrama","sozel-organizasyon","sayi","sosyal","elgoz","gorsel-organizasyon","algisal-akil-yurutme","ardil-islemleme","sira-zaman","eszamanli","problem"];
const ZA_BILIM_KAYNAK = {
  "Diamond ve Lee, 2011": "Diamond, A. ve Lee, K. (2011). Interventions shown to aid executive function development in children 4 to 12 years old. Science, 333(6045), 959–964.",
  "Melby-Lervåg, Redick ve Hulme, 2016": "Melby-Lervåg, M., Redick, T. S. ve Hulme, C. (2016). Working memory training does not improve performance on measures of intelligence or other measures of “far transfer”: Evidence from a meta-analytical review. Perspectives on Psychological Science, 11(4), 512–534.",
  "Melby-Lervåg ve Hulme, 2013": "Melby-Lervåg, M. ve Hulme, C. (2013). Is working memory training effective? A meta-analytic review. Developmental Psychology, 49(2), 270–291.",
  "Mackey, Hill, Stone ve Bunge, 2011": "Mackey, A. P., Hill, S. S., Stone, S. I. ve Bunge, S. A. (2011). Differential effects of reasoning and speed training in children. Developmental Science, 14(3), 582–590.",
  "Amerikan Pediatri Akademisi ve ark., 2009": "American Academy of Pediatrics, American Academy of Ophthalmology, American Association for Pediatric Ophthalmology and Strabismus ve American Association of Certified Orthoptists (2009). Joint statement — Learning disabilities, dyslexia, and vision. Pediatrics, 124(2), 837–844.",
  "Marulis ve Neuman, 2010": "Marulis, L. M. ve Neuman, S. B. (2010). The effects of vocabulary intervention on young children’s word learning: A meta-analysis. Review of Educational Research, 80(3), 300–335.",
  "Pico ve ark., 2021": "Pico, D. L., Hessling Prahl, A., Haring Biel, C., Peterson, A. K., Biel, E. J., Woods, C. ve Contesse, V. A. (2021). Interventions designed to improve narrative language in school-age children: A systematic review with meta-analyses. Language, Speech, and Hearing Services in Schools, 52(4).",
  "Nelson ve McMaster, 2019": "Nelson, G. ve McMaster, K. L. (2019). The effects of early numeracy interventions for students in preschool and early elementary: A meta-analysis. Journal of Educational Psychology, 111(6), 1001–1022.",
  "Sprung ve ark., 2015": "Sprung, M., Münch, H. M., Harris, P. L., Ebesutani, C. ve Hofmann, S. G. (2015). Children’s emotion understanding: A meta-analysis of training studies. Developmental Review, 37, 41–65.",
  "Santangelo ve Graham, 2016": "Santangelo, T. ve Graham, S. (2016). A comprehensive meta-analysis of handwriting instruction. Educational Psychology Review, 28(2), 225–265.",
  "Uttal ve ark., 2013": "Uttal, D. H., Meadow, N. G., Tipton, E., Hand, L. L., Alden, A. R., Warren, C. ve ark. (2013). The malleability of spatial skills: A meta-analysis of training studies. Psychological Bulletin, 139(2), 352–402.",
  "Klauer ve Phye, 2008": "Klauer, K. J. ve Phye, G. D. (2008). Inductive reasoning: A training approach. Review of Educational Research, 78, 85–123.",
  "Das, Mishra ve Pool, 1995": "Das, J. P., Mishra, R. K. ve Pool, J. E. (1995). An experiment on cognitive remediation of word-reading difficulty. Journal of Learning Disabilities, 28(2), 66–79.",
  "Ulusal Okuma Paneli, 2000": "National Reading Panel (2000). Teaching children to read: An evidence-based assessment of the scientific research literature on reading and its implications for reading instruction. Washington, DC: NICHD."
};
/* KURAL (Bilim ne diyor? dönemsel tekrar, 2026-12-07): bilgiler cihazda ilk açılıştan bu yana geçen haftaya göre dört evrede değişir: 1–2. hafta "ne çalışır", 3–6. hafta "günlük hayatta", 7–12. hafta "bilim ne diyor" (yalnız kaynaklı alanda; ötekilerde günlük hayat), 13. haftadan sonra "evde deneyin" ve çocuğun kendi ilerlemesi. Sıklık: açılışta her açılışta yeni kart (bilim, uygulama özelliği, ilginç bilgi sırayla; aynı kart 14 gün içinde gelmez; kart dokununca geçer); alan kartı ilk 3 ziyarette kendiliğinden açılır; oyun öncesi etiketi her oyunun ilk 2 açılışında (dokununca ya da oyun başlayınca kalkar); oyun sonu satırı her 5 oyunda bir; Bu hafta kartı haftada bir, 18 hafta içinde aynı alan gelmez. Otomatik denetimlerde (webdriver) kendiliğinden açılmaz */
const ZA_BILIM_KEY = "za_bilim_v1";
function zaBilimGet(){ let d; try{ d = JSON.parse(localStorage.getItem(ZA_BILIM_KEY) || "{}") || {}; }catch(e){ d = {}; } if(!d.ilk){ d.ilk = Date.now(); try{ localStorage.setItem(ZA_BILIM_KEY, JSON.stringify(d)); }catch(e){} } ["alan", "oyun", "odul", "hafta"].forEach(k => { d[k] = d[k] || {}; }); return d; }
function zaBilimSet(d){ try{ localStorage.setItem(ZA_BILIM_KEY, JSON.stringify(d)); }catch(e){} }
function zaBilimOto(){ return !(navigator.webdriver && !window.__zaBilimTest && !/[?&]splash=1/.test(location.search)); }
function zaBilimGun(){ const d = zaBilimGet(), a = new Date(d.ilk), b = new Date(); a.setHours(0, 0, 0, 0); b.setHours(0, 0, 0, 0); return Math.max(0, Math.round((b - a) / 864e5)); }
function zaBilimEvre(){ const w = Math.floor(zaBilimGun() / 7); return w < 2 ? 1 : w < 6 ? 2 : w < 12 ? 3 : 4; }
function zaBilimMetin(id, evre){ const b = ZA_BILIM[id]; if(!b) return null; const e = evre || zaBilimEvre();
  if(e === 4) return { t: b.ev, ev: true }; if(e === 3 && b.bilim) return { t: b.bilim, k: b.kaynak, kanit: b.kanit }; if(e >= 2) return { t: b.gunluk }; return { t: b.ne }; }
function zaBilimAlanOf(exId){ try{ const ids = [exId, typeof arBase === "function" ? arBase(exId) : exId]; for(const x of ids){ const c = CATEGORIES.find(c => !c.hidden && ZA_BILIM[c.id] && c.exerciseIds.includes(x)); if(c) return c.id; }
  const isl = typeof gxIslandOf === "function" ? gxIslandOf(exId) : null; if(isl && !isl.special){ const c2 = CATEGORIES.find(c => !c.hidden && ZA_BILIM[c.id] && (isl.fromCategory === c.id || (isl.ids || []).some(id => c.exerciseIds.includes(id)))); if(c2) return c2.id; } }catch(e){} return null; }
const zaBilimEsc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/* KURAL (açılış kartı üç tür ve dokununca geçer, 2026-12-07; kullanıcı isteği — "uygulamanın neler yaptığını gösteren kartlar da olsun, geçici süreli olsun, diğerleriyle yer değiştirsin; ilginç bilgi kartları da olsun, sunumu eğlenceli olsun; kartlar dokunmayla geçsin, okunmadan geçiyor"):
   açılış kartı üç türden gelir: Bilim ne diyor? (18 alan), Uygulamada neler var? (özellikler — her biri en çok 2 kez gösterilir, sonra yerini ötekilere bırakır) ve İlginç bilgi (bilim ve genel kültür). Türler sırayla değişir; her açılışta yeni kart gelir, aynı kart 14 gün içinde yeniden çıkmaz (hepsi gösterildiyse en eski gösterilen gelir).
   Kart kendiliğinden kalkmaz: uygulama hazır olunca "Devam et" belirir, kart ekrana dokununca geçer. Kart Zihni'nin konuşma balonu gibi, türüne göre renkli şerit ve simgeyle, küçük bir açılış hareketiyle gelir */
/* KURAL (Türkçe dil denetimi, 2026-12-09 a; kullanıcı isteği — "çubukta görünsün ne demek?"): bütün bilgilendirici yazılar, yönergeler ve bildirimler açık ve dil bilgisine uygun yazılır; anlamı belirsiz kısaltmalar (“çubukta” yerine “ilerleme çubuğunda”), yarım cümleler, “&” yerine “ve”, gereksiz yabancı sözcükler kullanılmaz; yetişkine giden yazılar siz diliyle, çocuğa okunan yönergeler sen diliyle yazılır; çocuk yönergelerinde “Öğrenci” değil “Çocuk” denir */
const ZA_KART_OZ = [
  { id:"etkinlik", ad:"Bilişsel Etkinlik", t:"18 alanda, yetişkinle birlikte yapılan çalışma sayfaları. Düzeyi ve aşamayı siz seçersiniz.", yer:"Ana sayfa › Bilişsel Etkinlik" },
  { id:"bugun", ad:"Bugünün etkinlikleri", t:"Her gün dört etkinlikten oluşan, yaklaşık 12 dakikalık kısa bir oturum hazırlanır.", yer:"Ana sayfa › Bugünün etkinlikleri" },
  { id:"odev", ad:"Ödevlerim", t:"Uzmanın gönderdiği ödevler burada toplanır; “Etkinliğe başla” ile hemen açılır.", yer:"Ana sayfa › Ödevlerim" },
  { id:"bag", ad:"Uzmana bağlan", t:"Aile, uzmanın verdiği bağlantı koduyla bağlanır. Sonuçlar uzmana gider, uzmanın programı aileye gelir.", yer:"Bilişsel Etkinlik › Aile › Uzmana bağlan" },
  { id:"danisan", ad:"Uzman için: Danışanlar", t:"Uzman danışanlarını ekler, aileye bağlar, ödev gönderir ve sonuçları izler.", yer:"Uzman › Danışanlar" },
  { id:"hafta", ad:"Bu hafta", t:"Çalışılan günler, dakikalar ve öne çıkanlar. Kıyas yalnız çocuğun kendi önceki sonuçlarıyla yapılır.", yer:"Aile › Bu hafta" },
  { id:"gelisim", ad:"Gelişim haritası", t:"Güçlü yönler ve gelişen alanlar; her alanda şu anki çalışma düzeyi bir bakışta.", yer:"Aile › Gelişim haritası" },
  { id:"ada", ad:"Zihin Adaları", t:"Çocuk adadan adaya bir rota izler. Her durak bir oyundur; her oyunda üç düzey ve üç yıldız vardır.", yer:"Ana sayfa › Zihin Adaları" },
  { id:"tum", ad:"Tüm Oyunlar", t:"Bütün oyunlar gruplara ayrılmış tek bir listede; istediğiniz oyunu doğrudan açabilirsiniz.", yer:"Ana sayfa › Tüm Oyunlar" },
  { id:"test", ad:"Testler", t:"Hafıza, Hız, Görsel, Sıra ve Plan, Dil ve Ses, Sayı ve Bütüncül testler. Sonuçlar tarih sırasıyla Sonuçlarım bölümünde durur.", yer:"Ana sayfa › Testler" },
  { id:"odul", ad:"Ödüller", t:"Her hafta üç kolay görev, ışık kesesi, rozetler ve dolap. Ödüller yalnız kazanılır, hiçbir şey geri alınmaz.", yer:"Zihin Adaları › Ödüller" },
  { id:"hedef", ad:"Ödül hedefi ve başarı belgesi", t:"Çocuğunuzla birlikte gerçek bir ödül belirleyin; çocuğunuz ödüle ne kadar yaklaştığını ilerleme çubuğunda görsün. Başarı belgesini yazdırabilirsiniz.", yer:"Aile › Bu hafta" },
  { id:"sure", ad:"Günlük oyun süresi", t:"Bilişsel Oyun'da süre dolunca Zihni uyur; yetişkin isterse 10 dakika ekleyebilir.", yer:"Ayarlar › Günlük oyun süresi" },
  { id:"dolap", ad:"Zihni'nin dolabı", t:"Kazanılan eşyalarla Zihni'yi giydirin, isterseniz adını değiştirin.", yer:"Zihin Adaları › Dolap" },
  { id:"ses", ad:"Sesli yönerge", t:"Yönergeler sesli okunur; hoparlör düğmesiyle yeniden dinlenebilir.", yer:"Her etkinliğin üstünde" },
  { id:"tur", ad:"Değerlendirme turu", t:"Kısa bir tur, çocuğun her alanda hangi düzeyden başlayacağını bulur.", yer:"Aile › Gelişim haritası" },
  { id:"otomatik", ad:"Zorluk kendiliğinden ayarlanır", t:"Bilişsel Oyun'da uygulama puanlar; çocuk zorlandıkça kolaylaşır, başardıkça zorlaşır.", yer:"Bilişsel Oyun" },
  { id:"karistir", ad:"Karıştır", t:"Aynı çalışmanın yeni bir sayfası için Karıştır düğmesine basın.", yer:"Her etkinliğin altında" },
  { id:"donem", ad:"Okul Öncesi / Okul Sonrası", t:"Çalışmalar çocuğun okul dönemine göre hazırlanır; istediğiniz zaman değiştirebilirsiniz.", yer:"Ayarlar" },
  { id:"altyazi", ad:"Altyazı", t:"Sesli yönergeler ekranda yazıyla da görünür; ses kapalıyken de kullanabilirsiniz.", yer:"Ayarlar › Altyazı" },
  { id:"renkkor", ad:"Renk körlüğüne uygun renkler", t:"Renk kullanan çalışmalar renk körlüğüne uygun bir paletle çizilir.", yer:"Ayarlar" },
  { id:"pin", ad:"Uzman PIN'i", t:"Uzman girişi ve danışan bilgileri bu cihazda PIN'le korunur.", yer:"Ayarlar › Uzman PIN'i" },
  { id:"esitle", ad:"Cihazlar arası eşitleme", t:"E-postayla giriş yapınca yıldızlar, ışıklar ve Zihni'nin dolabı cihazlar arasında eşitlenir.", yer:"Ayarlar" },
  { id:"yedek", ad:"Yedek al", t:"Hesap kullanmıyorsanız telefonunuzu değiştirmeden önce yedek alın.", yer:"Ayarlar › Yedek al" },
  { id:"yatay", ad:"Yatay kullanım", t:"Telefonu yan çevirince sayfalar yatay düzene geçer.", yer:"Bütün ekranlar" },
  { id:"bilimkart", ad:"Bilim ne diyor?", t:"Bu kartlar her alanın neden önemli olduğunu ve araştırmaların ne söylediğini kısaca anlatır.", yer:"Açılışta ve ekran geçişlerinde" }
];
/* KURAL (bilgi kartı yazımı, 2026-12-23 y; kullanıcı — "ilk resimdeki bilgide yazım yanlışı var: 'bir çay kaşığı kadarı' … Diğerlerini de kontrol et"): kart cümleleri kurallı ve akıcı Türkçeyle yazılır — özne ile yüklem uyumlu, tamlamalar tam ("Filin hortumunda", "Nötron yıldızının bir çay kaşığı kadarı"), canlı adları TDK yazımıyla (denizatı, denizyıldızı, denizanası bitişik; su samuru), gök cisimleri büyük harfle (Güneş, Dünya, Ay). 120 kartın hepsi okundu, 16'sı düzeltildi */
const ZA_KART_IL = [
  { id:"ahtapot", g:"SEA_IMAGES.octopus", t:"Ahtapotun üç kalbi vardır, kanı da mavidir." },
  { id:"ahtapot2", g:"SEA_IMAGES.octopus", t:"Ahtapotun sinir hücrelerinin yaklaşık üçte ikisi kollarındadır; kolları birçok hareketi kendi başına yönetebilir." },
  { id:"zurafa", g:"WILD_IMAGES.giraffe", t:"Zürafanın upuzun boynunda da insanınki gibi yalnız yedi omur vardır." },
  { id:"kelebek", g:"OS_IMAGES.butterfly", t:"Kelebekler tadı ayaklarıyla alır." },
  { id:"denizati", g:"SEA_IMAGES.seahorse", t:"Denizatlarında yavruları erkek taşır." },
  { id:"kutup", g:"KART_IMAGES.kutupayisi", s:"ayi", t:"Kutup ayısının tüyleri beyaz görünür ama derisi siyahtır." },
  { id:"yunus", g:"SEA_IMAGES.dolphin", t:"Yunuslar uyurken beyinlerinin yarısı uyanık kalır; böylece nefes almayı unutmazlar." },
  { id:"ari", g:"PAIR_IMAGES.bee", t:"Bal arıları dans ederek arkadaşlarına çiçeklerin yerini anlatır." },
  { id:"deve", g:"EF_IMAGES.deve", t:"Develer hörgüçlerinde su değil, yağ depolar." },
  { id:"karga", g:"KART_IMAGES.karga", s:"kus", t:"Kargalar alet kullanabilir ve insan yüzlerini yıllarca hatırlayabilir." },
  { id:"dinozor", g:"KART_IMAGES.serce", s:"kus", t:"Kuşlar dinozorların soyundan gelir. Bahçedeki serçe bile bir dinozor torunudur!" },
  { id:"denizanasi", g:"KART_IMAGES.denizanasi", s:"denizanasi", t:"Denizanasının ne beyni ne de kalbi vardır." },
  { id:"balina", g:"EF_IMAGES.balina", t:"Dünyada yaşamış en büyük hayvan mavi balinadır; en büyük dinozorlardan bile büyüktür." },
  { id:"fil", g:"FLK_IMAGES.elephant", t:"Filler aynaya bakınca kendilerini tanıyabilir." },
  { id:"karinca", g:"EF_IMAGES.karinca", t:"Karıncalar kendi ağırlıklarının kat kat fazlasını taşıyabilir." },
  { id:"bal", g:"PAIR_IMAGES.honey", t:"Bal neredeyse hiç bozulmaz; arkeologlar Mısır mezarlarında binlerce yıllık bal bulmuştur." },
  { id:"muz", g:"FLK_IMAGES.banana", t:"Bitki bilimine göre muz bir “üzümsü meyve”dir; çilek ise değildir!" },
  { id:"gunes", g:"DN_IMAGES.sun", t:"Güneş'in ışığı Dünya'ya yaklaşık 8 dakikada ulaşır. Yani gördüğümüz Güneş, 8 dakika önceki Güneş'tir." },
  { id:"saturn", g:"KART_IMAGES.saturn", s:"gezegen", t:"Satürn'ün yoğunluğu sudan azdır; dev bir küvete sığsaydı suda yüzerdi." },
  { id:"ay", g:"DN_IMAGES.moon", t:"Ay her yıl Dünya'dan yaklaşık 4 santimetre uzaklaşıyor." },
  { id:"venus", g:"KART_IMAGES.venus", s:"gezegen", t:"Venüs'te bir gün, bir yıldan daha uzun sürer." },
  { id:"yildirim", g:"KART_IMAGES.simsek", s:"simsek", t:"Bir yıldırım, Güneş'in yüzeyinden birkaç kat daha sıcaktır." },
  { id:"isik", s:"isik", t:"Işık bir saniyede Dünya'nın çevresini yedi kereden fazla dolaşabilir." },
  { id:"everest", g:"KART_IMAGES.everest", s:"dag", t:"Everest Dağı her yıl birkaç milimetre daha yükseliyor." },
  { id:"gol", g:"HOTCOLD_IMAGES.ice", t:"Göller yüzeyden donar: su en yoğun hâline 4 °C'de ulaşır, buz da suyun üstünde yüzer." },
  { id:"beyin", g:"KART_IMAGES.beyin", s:"beyin", t:"İnsan beyninde yaklaşık 86 milyar sinir hücresi vardır." },
  { id:"kalp", g:"KART_IMAGES.kalp", s:"kalp", t:"Kalbimiz bir günde yaklaşık 100 bin kez atar." },
  { id:"kemik", g:"OS_IMAGES.baby", t:"Bebekler yaklaşık 300 kemikle doğar; büyüdükçe bazıları birleşir, yetişkinde 206 kemik kalır." },
  { id:"parmak", g:"KART_IMAGES.parmakizi", s:"parmak", t:"Parmak izi herkeste farklıdır; tek yumurta ikizlerinde bile." },
  { id:"uyku", g:"FACE_IMAGES.sleepy", t:"Uyurken beyin gün içinde öğrendiklerini pekiştirir. İyi bir uyku, öğrenmenin yarısıdır!" },
  { id:"tekrar", s:"tekrar", t:"Kısa aralarla tekrar etmek, bir kerede uzun uzun çalışmaktan daha kalıcı öğrenme sağlar." },
  { id:"bellek", g:"TOY_IMAGES.puzzle", t:"Aklımızda aynı anda tutabildiğimiz bilgi sınırlıdır; yetişkinler bile ancak dört kadar şeyi birden tutabilir." },
  { id:"okuma", g:"KART_IMAGES.kitap", s:"kitap", t:"Okumayı öğrenen beyinde, harfleri ve kelimeleri tanımaya özelleşen bir bölge gelişir." },
  { id:"g", s:"harf", t:"Türkçede “ğ” harfiyle başlayan kelime yoktur." },
  { id:"uzun", s:"cetvel", t:"Türkçe eklerle uzayan bir dildir: “Çe­kos­lo­vak­ya­lı­laş­tı­ra­ma­dık­la­rı­mız­dan­mış­sı­nız” tek bir kelimedir!" },
  { id:"baykus", g:"KART_IMAGES.baykus", s:"pati", t:"Baykuşlar başlarını yaklaşık 270 derece çevirebilir." },
  { id:"kaplumbaga", g:"SEA_IMAGES.turtle", s:"pati", t:"Deniz kaplumbağaları, yıllar sonra yumurtlamak için doğdukları kumsala geri döner." },
  { id:"bukalemun", g:"KART_IMAGES.bukalemun", s:"pati", t:"Bukalemunun iki gözü ayrı ayrı hareket eder; aynı anda iki yöne bakabilir." },
  { id:"salyangoz", g:"KART_IMAGES.salyangoz", s:"pati", t:"Salyangozların ağzında binlerce minicik diş vardır." },
  { id:"kurbaga", g:"OS_IMAGES.frog", s:"pati", t:"Kurbağalar suyu ağızlarıyla içmez, derileriyle emer." },
  { id:"flamingo", g:"KART_IMAGES.flamingo", s:"pati", t:"Flamingolar pembe renklerini yedikleri karides ve yosunlardan alır." },
  { id:"cita", g:"KART_IMAGES.cita", s:"pati", t:"Çita karadaki en hızlı hayvandır; kısa bir koşuda otomobil kadar hızlanır." },
  { id:"sinekkusu", g:"KART_IMAGES.sinekkusu", s:"pati", t:"Sinek kuşu kanatlarını saniyede onlarca kez çırpar ve geriye doğru da uçabilir." },
  { id:"denizyildizi", g:"SEA_IMAGES.starfish", s:"pati", t:"Denizyıldızı kopan kolunu yeniden büyütebilir." },
  { id:"tavsan", g:"LIVING_IMAGES.rabbit", s:"pati", t:"Tavşanların dişleri ömür boyu uzar; kemirdikçe aşınır." },
  { id:"inek", g:"OBJECT_IMAGES.cow", s:"pati", t:"İneklerin midesi dört bölmelidir." },
  { id:"kopekbaligi", g:"SEA_IMAGES.shark", s:"pati", t:"Köpekbalıklarının dökülen dişlerinin yerine hep yenisi çıkar." },
  { id:"at", g:"EF_IMAGES.at", s:"pati", t:"Atlar ayakta da uyuyabilir." },
  { id:"sincap", g:"WILD_IMAGES.squirrel", s:"pati", t:"Sincaplar kış için toprağa fındık gömer; unuttukları tohumlar bazen ağaç olur." },
  { id:"aslan", g:"WILD_IMAGES.lion", s:"pati", t:"Aslanın kükremesi kilometrelerce uzaktan duyulabilir." },
  { id:"zebra", g:"WILD_IMAGES.zebra", s:"pati", t:"Her zebranın çizgileri farklıdır; tıpkı parmak izi gibi." },
  { id:"susamuru", g:"KART_IMAGES.susamuru", s:"pati", t:"Su samurları denizde uyurken birbirinden uzaklaşmamak için el ele tutuşur." },
  { id:"kanguru", g:"KART_IMAGES.kanguru", s:"pati", t:"Yeni doğan kanguru yavrusu bir fasulye tanesi kadardır." },
  { id:"yarasa", g:"KART_IMAGES.yarasa", s:"pati", t:"Yarasalar karanlıkta yollarını seslerinin yankısıyla bulur." },
  { id:"gokkusagi", g:"KART_IMAGES.gokkusagi", s:"bilgi", t:"Gökkuşağı aslında tam bir dairedir; uçaktan bakınca yuvarlak görünür." },
  { id:"kartanesi", g:"KART_IMAGES.kartanesi", s:"bilgi", t:"Kar tanelerinin neredeyse hepsi altı köşelidir." },
  { id:"bulut", g:"PAIR_IMAGES.cloud", s:"bilgi", t:"Kocaman bir bulut yüzlerce ton su taşıyabilir." },
  { id:"ayakizi", g:"KART_IMAGES.astronot", s:"gezegen", t:"Ay'da rüzgâr yoktur; astronotların ayak izleri hâlâ orada durur." },
  { id:"jupiter", g:"KART_IMAGES.jupiter", s:"gezegen", t:"Jüpiter o kadar büyüktür ki içine binden fazla Dünya sığar." },
  { id:"buzul", g:"KART_IMAGES.buzul", s:"bilgi", t:"Dünyadaki tatlı suyun büyük kısmı buzullarda donmuş hâlde durur." },
  { id:"uzay", g:"KART_IMAGES.astronot", s:"gezegen", t:"Uzayda hava olmadığı için ses yayılmaz; uzay sessizdir." },
  { id:"kulak", g:"KART_IMAGES.kulak", s:"bilgi", t:"Vücudumuzun en küçük kemiği kulağımızdadır; bir pirinç tanesinden küçüktür." },
  { id:"boy", g:"KART_IMAGES.boyolcer", s:"cetvel", t:"Sabahları akşama göre biraz daha uzun boyluyuzdur." },
  { id:"damar", g:"KART_IMAGES.kalp", s:"kalp", t:"Vücudumuzdaki bütün damarlar uç uca eklense Dünya'nın çevresini iki kereden fazla dolaşır." },
  { id:"dizkapagi", g:"OS_IMAGES.baby", s:"bilgi", t:"Bebeklerin diz kapağı doğduklarında henüz yumuşak kıkırdaktır." },
  { id:"esneme", g:"KART_IMAGES.esneyen", s:"bilgi", t:"Esnemek bulaşıcıdır; birinin esnediğini görmek bile bizi esnetebilir." },
  { id:"baglanti", g:"KART_IMAGES.beyin", s:"beyin", t:"Yeni bir şey öğrendiğimizde beyindeki sinir hücreleri arasında yeni bağlantılar kurulur." },
  { id:"enerji", g:"KART_IMAGES.beyin", s:"beyin", t:"Beynimiz vücudumuzun küçük bir parçasıdır ama enerjimizin yaklaşık beşte birini kullanır." },
  { id:"anlatmak", g:"KART_IMAGES.konusma", s:"kitap", t:"Öğrendiğimiz bir şeyi başkasına anlatmak, onu daha iyi öğrenmemizi sağlar." },
  { id:"resimsoz", g:"KART_IMAGES.kitap", s:"kitap", t:"Bir bilgiyi hem resimle hem sözle öğrenmek, hatırlamayı kolaylaştırır." },
  { id:"susuzluk", g:"KART_IMAGES.subardagi", s:"bilgi", t:"Az su içmek dikkatimizi azaltabilir; beyin susuzluğa duyarlıdır." },
  { id:"palindrom", g:"KART_IMAGES.alfabe", s:"harf", t:"“Ey Edip Adana’da pide ye” cümlesi tersten okununca da aynıdır!" },
  { id:"diller", g:"KART_IMAGES.dunya", s:"dunya", t:"Dünyada 7.000'den fazla dil konuşulur." },
  { id:"satranc", g:"KART_IMAGES.satranc", s:"bilgi", t:"Satrançta ilk birkaç hamlede bile milyarlarca farklı oyun ortaya çıkabilir." },
  { id:"kagit", g:"KART_IMAGES.kagit", s:"bilgi", t:"Bir kâğıdı yedi sekiz kereden fazla ikiye katlamak neredeyse imkânsızdır." },
  { id:"petek", g:"KART_IMAGES.petek", s:"bilgi", t:"Arılar peteklerini altıgen yapar; böylece en az balmumuyla en çok balı depolar." },
  /* KURAL (bilgi kartı içeriği şaşırtıcı, 2026-12-19 a; kullanıcı isteği): basit ve günlük hayatta öğrenilen bilgiler çıkarıldı (26), komik / şaşırtıcı / bilimsel bilgiler eklendi; yeni kart en çok 90 harf. Test: py:bilgi_kart */
  { id:"kurbagagoz", g:"OS_IMAGES.frog", s:"pati", t:"Kurbağalar yutkunurken gözlerini içeri çekip yemeği aşağı iter." },
  { id:"kediseker", g:"FLK_IMAGES.cat", s:"pati", t:"Kediler şekerin tadını alamaz; tatlıyı hiç tanımazlar." },
  { id:"penguentas", g:"HOTCOLD_IMAGES.penguin", s:"pati", t:"Erkek penguenler sevdiklerine en güzel çakıl taşını hediye eder." },
  { id:"penguenbaba", g:"HOTCOLD_IMAGES.penguin", s:"pati", t:"Baba imparator penguen yumurtayı iki ay ayaklarının üstünde taşır; bu sürede hiç yemez." },
  { id:"citamir", g:"KART_IMAGES.cita", s:"pati", t:"Çitalar kükreyemez; kedi gibi mırlar, kuş gibi cıvıldar." },
  { id:"zurafadil", g:"WILD_IMAGES.giraffe", s:"pati", t:"Zürafanın dili mordur ve neredeyse yarım metre uzunluğundadır." },
  { id:"kopekbaligiagac", g:"SEA_IMAGES.shark", s:"pati", t:"Köpekbalıkları ağaçlardan eskidir; ilk ağaçlardan önce denizlerde yüzüyorlardı." },
  { id:"yunusisim", g:"SEA_IMAGES.dolphin", s:"pati", t:"Yunusların ıslıktan isimleri vardır; arkadaşlarını o ıslıkla çağırırlar." },
  { id:"denizyildizimide", g:"SEA_IMAGES.starfish", s:"pati", t:"Denizyıldızının beyni yoktur; midesini ağzından dışarı çıkarıp yemek yer." },
  { id:"baykusgoz", g:"KART_IMAGES.baykus", s:"pati", t:"Baykuşun gözleri boru biçimindedir ve oynamaz; bu yüzden başını çevirir." },
  { id:"kaplumbagakabuk", g:"SEA_IMAGES.turtle", s:"pati", t:"Kaplumbağa kabuğundan çıkamaz; kabuk, kaburgalarından ve omurgasından oluşur." },
  { id:"filhortum", g:"FLK_IMAGES.elephant", s:"pati", t:"Filin hortumunda on binlerce kas vardır; hem kütük kaldırır hem tek bir fıstığı alır." },
  { id:"ariyuz", g:"PAIR_IMAGES.bee", s:"pati", t:"Bal arıları insan yüzlerini tanımayı öğrenebilir." },
  { id:"gidiklama", g:"KART_IMAGES.gulen", s:"bilgi", t:"Kendimizi gıdıklayamayız; beyin hareketi önceden bildiği için şaşırmaz." },
  { id:"kendises", g:"KART_IMAGES.konusma", s:"kitap", t:"Kayıttaki sesimiz bize tuhaf gelir; çünkü konuşurken sesimizi kemiklerimizden de duyarız." },
  { id:"gozters", g:"KART_IMAGES.goz", s:"goz", t:"Görüntü gözümüzde ters oluşur; onu düzelten beynimizdir." },
  { id:"dismine", g:"PAIR_IMAGES.tooth", s:"bilgi", t:"Diş minesi vücudumuzun en sert maddesidir." },
  { id:"astronotuzar", g:"KART_IMAGES.astronot", s:"gezegen", t:"Astronotlar uzayda birkaç santimetre uzar; omurgaları biraz açılır." },
  { id:"bebekdil", g:"OS_IMAGES.baby", s:"bilgi", t:"Bebekler bütün dillerin seslerini ayırt eder; bir yaşına doğru ana dilinde uzmanlaşır." },
  { id:"bebekrenk", g:"OS_IMAGES.baby", s:"bilgi", t:"Yeni doğan bebekler renkleri iyi seçemez; en çok siyah-beyaz desenlere bakar." },
  { id:"gunesmilyon", g:"DN_IMAGES.sun", s:"bilgi", t:"Güneş’in içine bir milyondan fazla Dünya sığar." },
  { id:"issgun", g:"KART_IMAGES.astronot", s:"gezegen", t:"Uzay istasyonundaki astronotlar bir günde 16 kez gün doğumu görür." },
  { id:"marsmavi", g:"KART_IMAGES.mars", s:"gezegen", t:"Mars’ta gün batımı mavidir." },
  { id:"venusbati", g:"KART_IMAGES.venus", s:"gezegen", t:"Venüs’te Güneş batıdan doğar, doğudan batar." },
  { id:"antarktika", g:"KART_IMAGES.buzul", s:"bilgi", t:"Dünyanın en büyük çölü Antarktika’dır; çöl olmak için kum değil, az yağış yeter." },
  { id:"yildirimtekrar", g:"KART_IMAGES.simsek", s:"simsek", t:"Yıldırım aynı yere defalarca düşebilir; bazı gökdelenlere yılda onlarca kez düşer." },
  { id:"yasliagac", g:"LIVING_IMAGES.tree", s:"bilgi", t:"Dünyanın en yaşlı ağaçlarından biri 4.800 yaşından büyüktür." },
  { id:"kmerce", g:"KART_IMAGES.alfabe", s:"harf", t:"Dünyanın en uzun alfabesi Kmer dilinindir; tam 74 harfi vardır." },
  { id:"aynaharf", g:"KART_IMAGES.kitap", s:"kitap", t:"Küçükler b ile d’yi karıştırır; beyin, ayna görüntüsü harfleri ayırmayı okurken öğrenir." },
  { id:"vombatkup", g:"KART_IMAGES.vombat", s:"pati", t:"Vombatların kakası küp şeklindedir!" },
  { id:"karideskalp", g:"KART_IMAGES.karides", s:"pati", t:"Karidesin kalbi başının içindedir." },
  { id:"suaygiriter", g:"KART_IMAGES.suaygiri", s:"pati", t:"Su aygırı kırmızımsı bir ter salgılar; bu ter onu güneşten korur." },
  { id:"koalaiz", g:"KART_IMAGES.koala", s:"pati", t:"Koalaların parmak izi insanınkine o kadar benzer ki karıştırılabilir." },
  { id:"suayisi", g:"KART_IMAGES.suayisi", s:"pati", t:"Minicik su ayıları uzay boşluğunda bile hayatta kalmayı başarmıştır." },
  { id:"atesbocegi", g:"KART_IMAGES.atesbocegi", s:"pati", t:"Ateşböcekleri ışıklarını neredeyse hiç ısı çıkarmadan üretir." },
  { id:"bambu", g:"KART_IMAGES.bambu", s:"bilgi", t:"Bazı bambular bir günde yaklaşık bir metre uzayabilir." },
  { id:"midezar", g:"KART_IMAGES.mide", s:"bilgi", t:"Midemizin iç yüzeyi, kendini sindirmesin diye birkaç günde bir yenilenir." },
  { id:"mikrop", g:"KART_IMAGES.mikrop", s:"bilgi", t:"Vücudumuzda kendi hücrelerimiz kadar bakteri yaşar; çoğu dostumuzdur." },
  { id:"uranus", g:"KART_IMAGES.uranus", s:"gezegen", t:"Uranüs yan yatmış hâlde döner; Güneş’in çevresinde yuvarlanır gibi ilerler." },
  { id:"notron", g:"KART_IMAGES.notron", s:"gezegen", t:"Nötron yıldızının bir çay kaşığı kadarı milyarlarca ton gelir." },
  { id:"elmaskalem", g:"KART_IMAGES.elmas", s:"bilgi", t:"Elmas ile kurşun kalemin ucu aynı maddeden, karbondan yapılmıştır." },
  { id:"oludeniz", g:"KART_IMAGES.oludeniz", s:"bilgi", t:"Ölü Deniz’in suyu o kadar tuzludur ki insan batmadan yüzer." },
  { id:"isliklidil", g:"KART_IMAGES.islik", s:"kitap", t:"Giresun’un Kuşköy’ünde insanlar ıslıkla konuşur; bu dil UNESCO korumasındadır." },
  { id:"isaretdili", g:"KART_IMAGES.isaret", s:"kitap", t:"İşaret dilleri de gerçek dillerdir; her ülkenin kendi işaret dili vardır." },
];
const ZA_KART_IL_BASLIK = ["Bunu biliyor muydun?", "Vay canına!", "Şaşırtıcı ama gerçek!", "İlginç bilgi"];
/* KURAL (kartlar düzensiz sırada, 2026-12-07; kullanıcı isteği — "bilgi kartları düzensiz sırada çıksın"): kart türü sabit döngüyle değil, ağırlıklı rastgele seçilir (ilginç bilgi biraz daha sık, özellik kartları daha seyrek); aynı tür art arda en çok iki kez gelir; tür içinde de taze kartlardan rastgele biri gelir. 14 gün kuralı ve özellik kartlarının en çok 2 kez çıkması aynen geçerlidir */
function zaKartSec(simdi, rnd){ const R = rnd || Math.random, d = zaBilimGet(); d.kart = d.kart || {}; d.ozSay = d.ozSay || {}; const n = d.kartN || 0, now = simdi || Date.now(), G = 14 * 864e5, son = (k) => d.kart[k] || 0;
  const havuz = { bilim: ZA_BILIM_SIRA.map(id => "b:" + id), oz: ZA_KART_OZ.filter(x => (d.ozSay[x.id] || 0) < 2).map(x => "o:" + x.id), il: ZA_KART_IL.map(x => "i:" + x.id) };
  const taze = (t) => havuz[t].filter(x => now - son(x) > G), agirlik = { il: 4, bilim: 3, oz: 2 }, son2 = d.sonTur || [];
  let turler = ["il", "bilim", "oz"].filter(t => taze(t).length); if(son2.length >= 2 && son2[0] === son2[1] && turler.length > 1) turler = turler.filter(t => t !== son2[0]);   /* aynı tür üçüncü kez art arda gelmez */
  let k = null; if(turler.length){ const top = turler.reduce((a, t) => a + agirlik[t], 0); let r = R() * top, tur = turler[turler.length - 1]; for(const t of turler){ r -= agirlik[t]; if(r < 0){ tur = t; break; } } const L = taze(tur); k = L[Math.floor(R() * L.length)]; }
  if(!k) k = havuz.bilim.concat(havuz.il, havuz.oz).sort((a, b) => son(a) - son(b))[0];
  d.kart[k] = now; d.kartN = n + 1; d.sonTur = [k[0] === "b" ? "bilim" : k[0] === "o" ? "oz" : "il"].concat(son2).slice(0, 2); if(k[0] === "o"){ const id = k.slice(2); d.ozSay[id] = (d.ozSay[id] || 0) + 1; } zaBilimSet(d); return k; }
const ZA_KART_IC = { bilim:'<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>', oz:'<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/></svg>' };
/* KURAL (daha çok bilgi kartı, 2026-12-09 c; kullanıcı isteği — "bilgiler sık tekrar etmesin; kısa, ilgi çekici, anlaşılır hap bilgiler olsun, görsellerini iste"): ilginç bilgi kartları en az 100, uygulama özellik kartları en az 25; yeni kartlar tek kısa cümle (en çok 90 harf). Kartların resim anahtarı (g) var olan paketten ya da kullanıcıdan istenen KART_IMAGES paketinden gelir; paket gelene kadar çizgi simge görünür */
/* KURAL (bilgi kartında emoji yok, 2026-12-09 b; kullanıcı onayı — "Evet şimdi bak"): ilginç bilgi kartlarının simgesi emoji değildir (emoji temizleyici onu siliyor, daire boş kalıyordu); hayvan ve nesneler uygulamanın kendi resmiyle (g: paket.anahtar, kesilmiş hâli varsa o), resmi olmayanlar çizgi simgeyle (s) gösterilir; resim paketi henüz inmemişse geçici çizgi simge çıkar, paket inince resim kendiliğinden gelir */
const ZA_KART_SVG = { ayi:'<circle cx="12" cy="13" r="7"/><circle cx="6.3" cy="7" r="2.2"/><circle cx="17.7" cy="7" r="2.2"/><path d="M9.6 12h.01M14.4 12h.01"/><path d="M10.6 15.4h2.8l-1.4 1.4Z"/>', kus:'<path d="M3 18c6 1 11-2 12-8l1-2.5c1-1.5 3-1.5 4.5 0L22 9l-2.6.8C19 16 14 20 8 20"/><path d="M16.8 8.6h.01M3 18l4-4"/>', denizanasi:'<path d="M4.5 12a7.5 7.5 0 0 1 15 0Z"/><path d="M8 12v2.5c0 1.6-1 2.8-1 4.5M12 12v8M16 12v2.5c0 1.6 1 2.8 1 4.5"/>', gezegen:'<circle cx="12" cy="12" r="5.5"/><path d="M7.6 15.4C4.3 17.6 2.6 19.4 3.3 20.4c1 1.5 7-1 12.5-5.4 5.4-4.4 8.6-9 7.6-10.4-.6-.9-2.9-.4-5.9 1"/>', simsek:'<path d="M13 2.5 5.5 13.5H11L10 21.5l8-11.5h-5.5L13 2.5Z"/>', isik:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1.2.9 2V16h5.2v-.1c0-.8.3-1.5.9-2A6 6 0 0 0 12 3Z"/>', dag:'<path d="M2.5 20 9.5 7l3.5 6.2L15.5 9 21.5 20Z"/><path d="M7.3 11.2 9.5 13l2-2.2"/>', dunya:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z"/>', beyin:'<path d="M11.5 4.5A3 3 0 0 0 6.2 6 3 3 0 0 0 4 11a3 3 0 0 0 1.5 5 3 3 0 0 0 4 3.5 2.6 2.6 0 0 0 2-1Z"/><path d="M12.5 4.5A3 3 0 0 1 17.8 6 3 3 0 0 1 20 11a3 3 0 0 1-1.5 5 3 3 0 0 1-4 3.5 2.6 2.6 0 0 1-2-1Z"/><path d="M12 4.5v14"/>', kalp:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/>', parmak:'<path d="M5 9.5a8 8 0 0 1 14 0"/><path d="M7.6 19.5C6.9 17.6 6.5 15.4 6.5 13a5.5 5.5 0 0 1 11 0c0 1.5-.2 3-.6 4.3"/><path d="M11.7 21c-1.2-2.4-1.7-5-1.7-8a2 2 0 0 1 4 0c0 2.4.5 4.6 1.3 6.5"/>', goz:'<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>', tekrar:'<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>', pati:'<circle cx="7" cy="9.5" r="1.8"/><circle cx="10.5" cy="5.8" r="1.8"/><circle cx="14.5" cy="5.8" r="1.8"/><circle cx="18" cy="9.5" r="1.8"/><path d="M12.5 11c-2.6 0-5.5 3.6-5.5 6.2 0 2.2 2 2.8 3.2 2.3 1.6-.6 3-.6 4.6 0 1.2.5 3.2-.1 3.2-2.3 0-2.6-2.9-6.2-5.5-6.2Z"/>', kitap:'<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z"/><path d="M12 6.5v13"/>', cetvel:'<rect x="2.5" y="8" width="19" height="8" rx="1.5"/><path d="M6.5 8v3M10.5 8v4.5M14.5 8v3M18.5 8v4.5"/>', bilgi:'<path d="M12 3l1.7 4.3L18 9l-4.3 1.7L12 15l-1.7-4.3L6 9l4.3-1.7ZM5 15l.8 2.2L8 18l-2.2.8L5 21l-.8-2.2L2 18l2.2-.8Z"/>' };
/* KURAL (bilgi kartı resimleri, 2026-12-09 d; kullanıcının gönderdiği resimler): KART_IMAGES 10. resim paketindedir (ödüllerden sonra, açılışta erken iner); resimler saydam zeminli 224 px; kart, paket inince resmi kendiliğinden gösterir; kalan resimler geldikçe aynı pakete eklenir */
/* KURAL (kart resimleri saydam zeminli, 2026-12-13 c; kullanıcı kararı "evet sil"): ilginç bilgi kartlarında lila dairenin içinde beyaz kutu görünmez. Başka paketlerden gelen 22 beyaz zeminli resmin (23 kart) saydam zeminli kart hâli KART_KESIK'te (görsel paketi 10) durur; kart önce onu kullanır.
   Kart paketi henüz inmediyse beyaz zeminli özgün resim GÖSTERİLMEZ (resim bekler); bütün paketler indiği hâlde KART_KESIK yoksa özgün resme düşülür. Tahtalardaki resimler değişmez. Yeni resimli kart eklenirken resim saydam zeminli olur ya da bu listeye girer. */
const ZA_KART_KESIKLI = ["EF_IMAGES.at", "EF_IMAGES.balina", "EF_IMAGES.deve", "EF_IMAGES.karinca", "EF_IMAGES.ugur_bocegi", "FACE_IMAGES.sleepy", "HOTCOLD_IMAGES.ice", "LIVING_IMAGES.rabbit", "OBJECT_IMAGES.cow", "OS_IMAGES.butterfly", "OS_IMAGES.frog", "PAIR_IMAGES.bee", "PAIR_IMAGES.cloud", "PAIR_IMAGES.honey", "SEA_IMAGES.dolphin", "SEA_IMAGES.octopus", "SEA_IMAGES.seahorse", "SEA_IMAGES.shark", "SEA_IMAGES.starfish", "SEA_IMAGES.turtle", "WILD_IMAGES.hedgehog", "WILD_IMAGES.zebra", "PAIR_IMAGES.tooth"];
function zaKartImg(g){ try{ if(!g) return null; if(ZA_KART_KESIKLI.includes(g)){ if(typeof KART_KESIK !== "undefined"){ if(KART_KESIK[g]) return KART_KESIK[g]; } else if(!(typeof imagesReady === "function" && imagesReady())) return null; }
  const [p, k] = g.split("."), o = eval("typeof " + p) !== "undefined" ? eval(p) : null; let src = o && o[k]; if(!src) return null; try{ if(typeof CUTOUT_BY_SRC !== "undefined" && typeof srcKey === "function"){ const c = CUTOUT_BY_SRC[srcKey(src)]; if(c) src = c; } }catch(e){} return src; }catch(e){ return null; } }
function zaKartIlIc(i){ const src = zaKartImg(i.g); if(src) return `<img src="${src}" alt="" data-cut="1">`; if(i.s === "harf") return `<b class="zsb-harf">Ğ</b>`;
  return `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ZA_KART_SVG[i.s] || ZA_KART_SVG.bilgi}</svg>`; }
/* KURAL (bilgi kartı resmi daireye sığar, 2026-12-22 x; kullanıcı — "Notlarla ilgili farklılıklar var, deniz samuru gibi"): kart resimleri dairenin %84'ü boyunda kare olarak çiziliyordu; içeriği karenin köşelerine uzanan 18 resim (deniz samurları, fil, sincap, aslan, petek…) dairenin kenarında kesiliyor, ötekiler bütün görünüyordu. Her resim yüklenince içeriğinin merkezden en uzak noktası ölçülür; resim, bu nokta dairenin kenarından %6 içeride kalacak boyda çizilir (en çok %88). Ölçülene kadar resim görünmez — önce büyük çizilip sonra küçülmez */
function zaKartSig(im){ try{ const N = 64, c = document.createElement("canvas"); c.width = N; c.height = N; const x = c.getContext("2d"), s = Math.min(N / im.naturalWidth, N / im.naturalHeight), w = im.naturalWidth * s, h = im.naturalHeight * s; x.drawImage(im, (N - w) / 2, (N - h) / 2, w, h); const d = x.getImageData(0, 0, N, N).data; let rm = 0;
    for(let j = 0; j < N; j++) for(let i = 0; i < N; i++){ if(d[(j * N + i) * 4 + 3] > 40){ const r = Math.hypot(i + .5 - N / 2, j + .5 - N / 2) / (N / 2); if(r > rm) rm = r; } }
    if(rm > 0.2){ const k = (Math.min(0.88, 0.94 / rm) * 100).toFixed(1) + "%"; im.style.width = k; im.style.height = k; } }catch(e){} try{ im.setAttribute("data-sig", "1"); }catch(e){} }
try{ document.addEventListener("load", (e) => { const im = e.target; if(im && im.tagName === "IMG" && !im.hasAttribute("data-sig") && im.closest && im.closest(".zsb-emo")) zaKartSig(im); }, true); }catch(e){}
function zaKartImgFill(root, n){ try{ const els = [...(root || document).querySelectorAll(".zsb-emo[data-g]")].filter(e => !e.querySelector("img")); if(!els.length) return; let kalan = 0; els.forEach(e => { const src = zaKartImg(e.dataset.g); if(src) e.innerHTML = `<img src="${src}" alt="" data-cut="1">`; else kalan++; }); if(kalan && (n || 0) < 40) setTimeout(() => zaKartImgFill(root, (n || 0) + 1), 750); }catch(e){} }
function zaKartHTML(k){ const t = k[0], id = k.slice(2), esc = zaBilimEsc;
  if(t === "b"){ const b = ZA_BILIM[id], m = zaBilimMetin(id); return { tur:"bilim", h:`<div class="zsb-tur">${m.ev ? "Evde deneyin" : "Bilim ne diyor?"}</div><div class="zsb-ust"><span class="zsb-ic">${ZA_KART_IC.bilim}</span><div class="zsb-a">${esc(b.ad)}</div></div><div class="zsb-t">${esc(m.t)}</div>${m.k ? `<div class="zsb-s">${esc(m.k)}</div>` : ""}` }; }
  if(t === "o"){ const o = ZA_KART_OZ.find(x => x.id === id); return { tur:"oz", h:`<div class="zsb-tur">Uygulamada neler var?</div><div class="zsb-ust"><span class="zsb-ic">${ZA_KART_IC.oz}</span><div class="zsb-a">${esc(o.ad)}</div></div><div class="zsb-t">${esc(o.t)}</div><div class="zsb-s">Nerede: ${esc(o.yer)}</div>` }; }
  const i = ZA_KART_IL.find(x => x.id === id), bi = ZA_KART_IL.indexOf(i) % ZA_KART_IL_BASLIK.length; return { tur:"il", h:`<div class="zsb-tur">${ZA_KART_IL_BASLIK[bi]}</div><div class="zsb-ust"><span class="zsb-ic zsb-emo"${i.g ? ` data-g="${i.g}"` : ""}>${zaKartIlIc(i)}</span><div class="zsb-t zsb-tb">${esc(i.t)}</div></div>` }; }
/* KURAL (ara geçişlerde bilgi kartı, 2026-12-07; kullanıcı isteği — "ara geçişlerde bilgi kartları belirli aralıklarla düzensiz sırada çıksın, sakin bir akışı olsun"): ekranlar arasında geçerken (ana sayfaya dönüş, adalar haritası, Tüm Oyunlar, alan listesi, oyun sonunda "Sıradaki") arada bir bilgi kartı çıkar.
   Sakin akış: son karttan en az 6 – 12 dakika (her seferinde rastgele) ve 3 – 6 geçiş (rastgele) sonra; günde en çok 6 ara kart; açılış kartından sonraki ilk ara kart en erken 6 dakika sonra. Kart hafif karartılmış zeminde yavaşça belirir, ses çıkarmaz, kendiliğinden kalkmaz: "Devam etmek için dokun".
   Çıkmadığı yerler: oyun sürerken (süre işlerken), Testler ve test oyunları, Değerlendirme turu, açık pencere ya da tanıtım turu varken; otomatik denetimde (webdriver) çıkmaz */
function zaAraKur(acilis){ const d = zaBilimGet(), now = Date.now(); d.ara = d.ara || {}; d.ara.son = now; d.ara.sonraki = now + (6 + Math.random() * 6) * 60000; d.ara.gecis = 0; d.ara.hedef = 3 + Math.floor(Math.random() * 4); zaBilimSet(d); }
function zaAraUygun(){ try{ if(!zaBilimOto() || document.getElementById("zaSplash") || document.getElementById("zaAraKart")) return false;
  if(typeof timerRunning !== "undefined" && timerRunning) return false; if(typeof gameStop !== "undefined" && gameStop && gameStop.test && typeof gameMode !== "undefined" && gameMode) return false;
  const gor = (id) => { const e = document.getElementById(id); return !!e && getComputedStyle(e).display !== "none" && e.getBoundingClientRect().height > 0; };
  if(["testsScreen", "testResultScreen", "testInterScreen", "placeScreen", "placeOffer", "whoSheet", "gameWhoSheet", "zaDlg", "closetSheet", "odulSheet", "gameReward"].some(gor)) return false;
  if(typeof tourState !== "undefined" && tourState) return false; return true; }catch(e){ return false; } }
function zaAraGecis(){ try{ if(!zaBilimOto()) return; const d = zaBilimGet(), now = Date.now(); d.ara = d.ara || {}; if(!d.ara.sonraki){ zaAraKur(); return; } d.ara.gecis = (d.ara.gecis || 0) + 1; const gun = new Date().toDateString(); if(d.ara.gun !== gun){ d.ara.gun = gun; d.ara.say = 0; } zaBilimSet(d);
  if(now < d.ara.sonraki || d.ara.gecis < (d.ara.hedef || 3) || (d.ara.say || 0) >= 6) return;
  setTimeout(() => { if(!zaAraUygun()) return; if(!(typeof imagesReady === "function" && imagesReady())) return;   /* resim paketleri bitmeden ara kart gösterilmez (2026-12-12 a) */ const d2 = zaBilimGet(); d2.ara.say = (d2.ara.say || 0) + 1; zaBilimSet(d2); zaAraGoster(); zaAraKur(); }, 900); }catch(e){} }
function zaAraGoster(k0){ try{ const k = k0 || zaKartSec(), c = zaKartHTML(k); const o = document.createElement("div"); o.id = "zaAraKart"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true");
  o.innerHTML = `<div class="zak-kart zsb-${c.tur}">${c.h}<div class="zsb-g"><span class="zsb-devam">Devam etmek için dokun ›</span></div></div>`; document.body.appendChild(o); zaKartImgFill(o); window.__zaAraKart = k;
  let acik = Date.now(); o.addEventListener("click", () => { if(Date.now() - acik < 700) return; o.classList.add("kalk"); setTimeout(() => { try{ o.remove(); }catch(e){} }, 380); });   /* açılır açılmaz gelen dokunuş (ekran geçişindeki dokunuş) sayılmaz */
  requestAnimationFrame(() => o.classList.add("on")); return o; }catch(e){ return null; } }
/* durak 1: açılış kartı — yüklenirken; dokununca geçer */
/* KURAL (açılış kartı resmiyle birlikte görünür, 2026-12-12 a; kullanıcı bildirimi — "Biliyor muydun görselindeki resimler sonra geliyor, ilk önce daha önceki tasarım görünüyor"): resimli bilgi kartı açılış ekranında önce çizgi simgeyle görünüp sonra resme dönmez.
   1) Bir sonraki açılışın kartı önceden seçilir, resminin küçük bir kopyası cihazda saklanır (za_sp_kart_v2); açılışta kart ilk andan resmiyle çıkar (resim paketleri beklenmez).
   2) Saklı kart yoksa (ilk açılış, saklama alanı dolu) kart, resmi gelene kadar görünmez — yeri ayrılır, ekran oynamaz — ve resmiyle birlikte belirir. Resim paketleri bittiği hâlde resim yoksa ya da uygulama hazır olduktan 2,5 sn sonra hâlâ gelmediyse kart çizgi simgesiyle gösterilir ve sonradan DEĞİŞMEZ.
   3) Ara geçiş kartı resim paketleri bitmeden gösterilmez (o da çizgi simgeyle açılıp sonradan resme dönmez) */
const ZA_SP_KART = "za_sp_kart_v2";   /* 2026-12-13 c: v1 → v2 — eski sürümün sakladığı beyaz zeminli kart kopyası kullanılmasın */ try{ localStorage.removeItem("za_sp_kart_v1"); }catch(e){}
function zaKartGecerli(k){ try{ const t = k[0], id = k.slice(2); return t === "b" ? !!ZA_BILIM[id] : t === "o" ? ZA_KART_OZ.some(x => x.id === id) : t === "i" ? ZA_KART_IL.some(x => x.id === id) : false; }catch(e){ return false; } }
function zaSpKartSakla(){ try{ if(!zaBilimOto() || localStorage.getItem(ZA_SP_KART)) return; const k = zaKartSec(); let g = null; if(k[0] === "i"){ const i = ZA_KART_IL.find(x => x.id === k.slice(2)); g = i && i.g; }
  const yaz = (src) => { try{ localStorage.setItem(ZA_SP_KART, JSON.stringify({ k, src: src || "" })); }catch(e){ try{ localStorage.setItem(ZA_SP_KART, JSON.stringify({ k, src: "" })); }catch(e2){} } };
  const src = g ? zaKartImg(g) : null; if(!src){ yaz(""); return; }
  const im = new Image(); im.onload = () => { try{ const B = 168, c = document.createElement("canvas"), o = Math.min(1, B / Math.max(im.naturalWidth, im.naturalHeight)); c.width = Math.max(1, Math.round(im.naturalWidth * o)); c.height = Math.max(1, Math.round(im.naturalHeight * o)); c.getContext("2d").drawImage(im, 0, 0, c.width, c.height); yaz(c.toDataURL("image/png")); }catch(e){ yaz(src.length < 120000 ? src : ""); } }; im.onerror = () => yaz(""); im.src = src; }catch(e){} }
function zaSpKartSonraki(n){ try{ if(!zaBilimOto()) return; if(typeof imagesReady === "function" && imagesReady()){ zaSpKartSakla(); return; } if((n || 0) < 200) setTimeout(() => zaSpKartSonraki((n || 0) + 1), 3000); }catch(e){} }
function zaSpKartBekle(kt, emo, t0){ try{ const sp = document.getElementById("zaSplash"); if(!sp || !document.body.contains(kt)){ kt.removeAttribute("data-bek"); return; }
  const src = zaKartImg(emo.dataset.g);
  if(src){ let bitti = false; const son = () => { if(bitti) return; bitti = true; emo.innerHTML = `<img src="${src}" alt="" data-cut="1">`; kt.removeAttribute("data-bek"); }; const im = new Image(); im.onload = son; im.onerror = son; im.src = src; setTimeout(son, 1500); return; }
  const now = Date.now(); if(sp.__off && !sp.__hzT) sp.__hzT = now;
  if((typeof imagesReady === "function" && imagesReady()) || (sp.__hzT && now - sp.__hzT > 2500) || now - t0 > 30000){ kt.removeAttribute("data-bek"); return; }   /* resim gelmeyecek: çizgi simgeyle göster, sonradan değiştirme */
  setTimeout(() => zaSpKartBekle(kt, emo, t0), 120); }catch(e){ try{ kt.removeAttribute("data-bek"); }catch(e2){} } }
function zaBilimAcilis(){ try{ const sp = document.getElementById("zaSplash"), kt = document.getElementById("zaSpBilim"); if(!sp || !kt || sp.__off || !zaBilimOto()) return;
  let hazir = null; try{ hazir = JSON.parse(localStorage.getItem(ZA_SP_KART) || "null"); localStorage.removeItem(ZA_SP_KART); }catch(e){}
  const zorla = navigator.webdriver && window.__zaKartZorla; if(zorla || !hazir || !hazir.k || !zaKartGecerli(hazir.k)) hazir = null;
  const k = zorla || (hazir && hazir.k) || zaKartSec(), c = zaKartHTML(k); window.__zaSpKart = k;   /* __zaKartZorla: yalnız otomatik denetimde belirli kartı göstermek için */
  kt.className = "zsb-" + c.tur; kt.innerHTML = c.h + `<div class="zsb-g" id="zaSpDevam"><span class="zsb-bekle">Hazırlanıyor…</span><span class="zsb-devam">Devam etmek için dokun ›</span></div>`;
  const emo = kt.querySelector(".zsb-emo[data-g]"); if(emo && !emo.querySelector("img")){ if(hazir && hazir.src) emo.innerHTML = `<img src="${hazir.src}" alt="" data-cut="1">`; else { kt.setAttribute("data-bek", "1"); zaSpKartBekle(kt, emo, Date.now()); } }
  kt.style.display = ""; window.__zaSpTapOnly = true; sp.classList.add("bilim"); zaAraKur(true); }catch(e){} }
zaBilimAcilis(); setTimeout(zaSpKartSonraki, 4000);
/* durak 2: alan kartı — Bilim ne diyor? */
function zaBilimSheet(catId, oto){ const b = ZA_BILIM[catId]; if(!b || typeof whoSheet !== "function") return null;
  const sec = (k, t, ek) => `<div class="bl-sec"><div class="bl-k">${k}</div><div class="bl-p">${zaBilimEsc(t)}</div>${ek || ""}</div>`;
  const sh = whoSheet(`<div class="mola-h bl-h">Bilim ne diyor?</div><div class="bl-alan">${zaBilimEsc(b.ad)}</div><div class="bl-body">${sec("Ne çalışır?", b.ne)}${sec("Günlük hayatta", b.gunluk)}${b.bilim ? sec("Ne bekleyebiliriz?", b.bilim, `<div class="bl-src">Kanıt: ${zaBilimEsc(b.kanit)} · ${zaBilimEsc(b.kaynak)}</div>`) : ""}${sec("Evde deneyin", b.ev)}</div>${oto ? `<div class="bl-not">Bu karta sayfanın üstünde, alan adının yanındaki <b>i</b> düğmesinden yeniden ulaşabilirsiniz.</div>` : ""}<div class="bl-alt"><button type="button" class="bl-btn ghost" data-bl="kay">Kaynakça</button><button type="button" class="bl-btn" data-bl="ok">Anladım</button></div>`);
  sh.classList.add("bl-sheet"); const kapat = () => { sh.style.display = "none"; sh.classList.remove("bl-sheet"); };
  sh.querySelector('[data-bl="ok"]').onclick = kapat; sh.querySelector('[data-bl="kay"]').onclick = () => { kapat(); zaBilimKaynakca(); }; return sh; }
function zaBilimKaynakca(){ if(typeof whoSheet !== "function") return null; const used = [...new Set(ZA_BILIM_SIRA.map(id => ZA_BILIM[id].kaynak).filter(Boolean))];
  const sh = whoSheet(`<div class="mola-h bl-h">Kaynakça</div><div class="bl-body"><table class="bl-tab"><tr><th>Alan</th><th>Kanıt</th></tr>${ZA_BILIM_SIRA.filter(id => ZA_BILIM[id].kaynak).map(id => { const b = ZA_BILIM[id]; return `<tr><td>${zaBilimEsc(b.ad)}</td><td>${zaBilimEsc(b.kanit)}<br><span class="bl-src">${zaBilimEsc(b.kaynak)}</span></td></tr>`; }).join("")}</table>${(() => { const yok = ZA_BILIM_SIRA.filter(id => !ZA_BILIM[id].kaynak).map(id => ZA_BILIM[id].ad); return yok.length ? `<div class="bl-not" style="margin:0 0 10px">Kaynak taraması süren alan: ${zaBilimEsc(yok.join(", "))}. Bu alanda kanıt satırı gösterilmez.</div>` : ""; })()}${used.map(k => `<div class="bl-ref">${zaBilimEsc(ZA_BILIM_KAYNAK[k] || k)}</div>`).join("")}<div class="bl-not">Etkinlikler, oyunda çalışılan becerinin pratiğini yaptırır; genel zekâ ya da okul başarısı üzerine bir vaat içermez.</div></div><div class="bl-alt"><button type="button" class="bl-btn" data-bl="ok">Kapat</button></div>`);
  sh.classList.add("bl-sheet"); sh.querySelector('[data-bl="ok"]').onclick = () => { sh.style.display = "none"; sh.classList.remove("bl-sheet"); }; return sh; }
/* alana girince en çok 3 kez, günde bir ve alanda 7 gün arayla kendiliğinden açılır; tanıtım turu ya da başka pencere açıksa bitmesi beklenir */
function zaBilimAlanGiris(catId){ try{ if(!ZA_BILIM[catId] || !zaBilimOto() || (typeof appMode !== "undefined" && appMode !== "aile" && appMode !== "uzman")) return; const d = zaBilimGet(); if((d.alan[catId] || 0) >= 3) return;
  /* KURAL (Bilim ne diyor? alan kartı aralıklı, 2026-12-10 g; kullanıcı isteği — "ilk girişte tekrarlı çıkıyor, aralıklı çıksın"): alan kartı kendiliğinden günde en çok bir kez (bütün alanlar için) ve aynı alanda en az 7 gün arayla çıkar (alan başına en çok 3); o gün sayfa geçişinde ara kart çıktıysa alan kartı çıkmaz; i düğmesi her zaman açar */
  const bugun = new Date().toDateString(); d.alanT = d.alanT || {}; if(d.alanGun === bugun || (d.alanT[catId] && Date.now() - d.alanT[catId] < 7 * 864e5)) return;
  try{ if(d.ara && d.ara.gun === bugun && (d.ara.say || 0) > 0) return; }catch(e){}
  let n = 0; const dene = () => { n++; if(n > 80) return; const ma = document.getElementById("mainApp"); const cc = (() => { try{ return currentCategory().id; }catch(e){ return null; } })();
    if(!ma || getComputedStyle(ma).display === "none" || cc !== catId || (typeof gameMode !== "undefined" && gameMode)) return;
    const tur = (typeof tourState !== "undefined" && tourState) || (typeof tourSeen === "function" && !tourSeen("main")) || (typeof tourBlockedByModal === "function" && tourBlockedByModal());
    if(tur){ setTimeout(dene, 900); return; } const d2 = zaBilimGet(); if(d2.alanGun === new Date().toDateString()) return; d2.alan[catId] = (d2.alan[catId] || 0) + 1; d2.alanT = d2.alanT || {}; d2.alanT[catId] = Date.now(); d2.alanGun = new Date().toDateString(); zaBilimSet(d2); zaBilimSheet(catId, true); };
  setTimeout(dene, 700); }catch(e){} }
/* durak 4: oyun sonu satırı — her 5 oyunda bir, emeğe yönelik tek satır */
function zaBilimOdul(exId){ try{ if(!zaBilimOto() || (typeof gameStop !== "undefined" && gameStop && gameStop.test)) return null; const a = zaBilimAlanOf(exId); const d = zaBilimGet(), k = currentPlayerName || ""; d.odul[k] = (d.odul[k] || 0) + 1; zaBilimSet(d); if(!a || d.odul[k] % 5) return null; return "Bugün: " + ZA_BILIM[a].cocuk.charAt(0).toLocaleLowerCase("tr-TR") + ZA_BILIM[a].cocuk.slice(1); }catch(e){ return null; } }
/* durak 5: Bu hafta sayfasında Haftanın bilgisi — haftada bir; geçen haftanın (yoksa bu haftanın) en çok çalışılan alanı, 18 hafta içinde aynı alan gelmez; çocuğun sonucu ile bilimsel bilgi aynı cümlede birleştirilmez */
function zaBilimHaftaKart(thisW, prevW, me){ try{ const d = zaBilimGet(), wk = weekKey(), H = d.hafta[me] || (d.hafta[me] = {}); let id = H[wk];
  const say = (arr, a) => (arr || []).filter(r => zaBilimAlanOf(r.exId) === a).length;
  if(!id || !ZA_BILIM[id]){ const gecmis = Object.keys(H).sort().filter(k => k < wk).slice(-17).map(k => H[k]); const sec = (arr) => { const c = {}; (arr || []).forEach(r => { const a = zaBilimAlanOf(r.exId); if(a && !gecmis.includes(a)) c[a] = (c[a] || 0) + 1; }); return Object.keys(c).sort((x, y) => c[y] - c[x])[0]; };
    id = sec(prevW) || sec(thisW) || ZA_BILIM_SIRA.find(a => !gecmis.includes(a)) || ZA_BILIM_SIRA[Math.floor(zaBilimGun() / 7) % ZA_BILIM_SIRA.length]; H[wk] = id; zaBilimSet(d); }
  const b = ZA_BILIM[id], e = zaBilimEvre(), m = zaBilimMetin(id, e === 4 ? (b.bilim ? 3 : 2) : e), n = say(thisW, id), p = say(prevW, id);
  return `<div class="fam-card bl-hafta"><div class="bl-hb">Haftanın bilgisi</div><div class="bl-ha">${zaBilimEsc(b.ad)}</div><div class="bl-p">${zaBilimEsc(m.t)}</div>${m.k ? `<div class="bl-src">Kanıt: ${zaBilimEsc(m.kanit)} · ${zaBilimEsc(m.k)}</div>` : ""}<div class="bl-p bl-ev"><b>Evde deneyin:</b> ${zaBilimEsc(b.ev)}</div>${e >= 4 || n || p ? `<div class="bl-src">Bu alanda bu hafta ${n} çalışma${p ? `, geçen hafta ${p}` : ""}.</div>` : ""}<button type="button" class="bl-link" id="blKaynakBtn">Kaynakça ›</button></div>`; }catch(e){ return ""; } }

/* KURAL (uygulama ikonu, 2026-12-07 h; kullanıcının ürettiği Nöron Ağı beyin resmi): ana ekran ikonu zihin-atolyesi.html başındaki bağlantılarla gelir — icon-180 (iPhone), icon-192 / icon-512 / icon-maskable-512 (manifest.json, Android), icon-32 (sekme); bağlantılara ?v=sürüm eklenir ki eski ikon önbellekten gelmesin. Denetim: audit/istek07h.js */
