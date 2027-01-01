/* Zihin Atölyesi — zihin-3-akis.js (3/8): alanlar (CATEGORIES), sıra, kişi düzeyleri, yaşam döngüsü (ZA_LIFE), Başlat/Bitir/Sıfırla, kayıt, alan düzeyi geçişi. Dosyalar zihin-atolyesi.html'de bu sırayla yüklenir; sıra değiştirilemez (önceki tek dosyanın ardışık parçalarıdır). */
const CATEGORIES = [
{
id:"oyun-parki",
hidden:true,
readingLevel:["pre","post"],
label:"Oyun Parkı",
sub:"Kısa, tekrar oynanabilir oyunlar: dikkat, tepki, göz–el, bellek, dil, mantık, görsel-uzamsal ve yürütücü işlev · 👥 birlikte oyna",
purpose:"Bilişsel becerileri oyun mekaniğinin içinde, kısa ve tekrar oynanabilir oyunlarla çalıştırır.",
color:"#62C1FA",
group:"Oyun",
exerciseIds:["pk-balloon","pk-bag","pk-word","pk-slide","pk-redlight","pk-mole","pk-simon","pk-shadow","pk-waiter","pk-rhyme","pk-catch","pk-light","pk-bridge","pk-drum","pk-train","pk-escape"]
},
{
id:"islemleme-hizi",
readingLevel:["post"],
label:"İşlemleme Hızı",
sub:"Hızlı Adlandırma · Hızlı Dokunma · Simge Arama · Hızlı Karar",
purpose:"Görsel bilgiyi hızlı ve doğru biçimde tarama, eşleme, isimlendirme ve karar verme becerisini çalıştırır; bu beceriler okuma akıcılığıyla ilişkilendirilir.",
color:"#5DB02E",   /* tahta zemini iç açıcı kuralı (2026-12-29 b): İşlemleme Hızı koyu gri-mavi (#2E546F) değil, canlı yeşil */
group:"Hız ve Dikkat",
exerciseIds:["shape-color","cat-cold","trail-numbers","object-name","cat-living","fruit-veg","touch-card","pairs-touch","number-color","cat-fruit","ran-letter","pair-match","taste-name","dot-count","search-symbol","hot-cold","sdmt-touch","symbol-image","sem-decide","choice-reaction","quick-sort","origin-order","living-nonliving","sent-verify","number-find","search-letter","search-object","search-shape"] /* KURAL (karışık sıra, 2026-11-09): İşlemleme Hızı'nda dokunmalı ve söylemeli çalışmalar dönüşümlü dizilir; aynı biçim art arda 3'ten fazla gelmez (Doğru-Yanlış Eşleşme silinince dokunmalılar sona yığılmıştı) */,
exerciseGroups:[["Hızlı Adlandırma", ["shape-color", "object-name", "fruit-veg", "number-color", "ran-letter", "taste-name", "hot-cold", "symbol-image", "choice-reaction", "living-nonliving"]], ["Hızlı Dokunma", ["cat-cold", "trail-numbers", "cat-living", "sdmt-touch", "quick-sort", "touch-card", "pairs-touch", "cat-fruit"]], ["Simge Arama", ["search-object", "pair-match", "search-symbol", "search-shape", "search-letter"]], ["Hızlı Karar", ["dot-count", "number-find", "origin-order", "sem-decide", "sent-verify"]]]
},
{
id:"goz-takip",
readingLevel:["pre","post"],
label:"Göz Takip",
sub:"Yumuşak İzleme · Sıçrama · Hedef ve Bakış",
purpose:"Gözlerin hareketli bir hedefi baş hareketi olmadan izlemesini, birden çok hedefi birlikte izlemesini, okumadaki gibi satır satır ve iki kenar arasında sıçramasını, karışık çizgiyi gözle izlemesini ve göz–el koordinasyonunu çalıştırır.",
color:"#C97F32",
group:"Hız ve Dikkat",
exerciseIds:["eye-horizontal","eye-vertical","periph","eye-diagonal","eye-diagonal2","eye-wave","eye-touch","eye-steep-wave","eye-depth","eye-square","eye-triangle","eye-star","eye-junction","finger-trace","eye-crossbox","eye-saccade-two","eye-saccade-random","eye-count","color-tap","eye-saccade-reading","rope-trace","track-fish"],   /* yeni çalışmalar (2026-11-22) alanın sonunda */ /* KURAL (Göz Takip karışık sıra, 2026-12-02; Göz Takip denetimi): dokunmalı çalışmalar art arda en çok 2 gelir — Renk Değişince Dokun, Satır Dönüşü'nün önüne alındı (sonda üç dokunmalı art arda geliyordu) */
exerciseGroups:[["Yumuşak İzleme", ["eye-horizontal", "eye-vertical", "eye-diagonal", "eye-diagonal2", "eye-wave", "eye-steep-wave", "eye-depth", "eye-square", "eye-triangle", "eye-star", "eye-junction", "eye-crossbox", "color-tap"]], ["Sıçrama", ["eye-saccade-two", "eye-saccade-random", "eye-saccade-reading"]], ["Hedef ve Bakış", ["periph", "eye-touch", "finger-trace", "eye-count", "rope-trace", "track-fish"]]]
},
{
id:"yurutucu-islev",
readingLevel:["post"],
label:"Yürütücü İşlev",
sub:"Ketleme · Esneklik · Planlama · Öz Denetim · Dikkat Kontrolü",
purpose:"Dikkati yönetme, kural değiştirme, dürtüsel tepkiyi durdurma, planlama, zamanı tahmin etme ve kendi işini denetleme becerilerini çalıştırır.",
color:"#3A6EA5",
group:"Hız ve Dikkat",
exerciseIds:["tap-reverse","fish-flanker","stroop","touch-animal","statue","stroop-touch","hold-wait","day-night","plan-beads","day-night-touch","alt-uses","sort-color-shape","opp-do","face-go","num-stroop","trail-number-month","go-no-go","size-stroop","reversal","zoo-map","spatial-stroop","flanker","plan-swap","box-search","sort-animal-size","zihni-says","anti-touch","less-more","hand-game","trail-animal-fruit","key-search","context-go","hayling","grass-snow","sort-color-shape-count","design-fluency","plan-tol","opp-world","distract","time-est","find-error","switch-touch","rev-arrow","number-letter","navon","sort-words","keep-track","creature-count","plan-cubes","plus-minus","dual-task","task-switch","rev-sort","stop-signal","trail-color-shape","cog-est","look-first","vigilance"],
exerciseGroups:[["Ketleme", ["stroop", "day-night", "opp-do", "go-no-go", "fish-flanker", "stroop-touch", "day-night-touch", "touch-animal", "flanker", "face-go", "num-stroop", "zihni-says", "size-stroop", "spatial-stroop", "hand-game", "hayling", "anti-touch", "tap-reverse", "statue", "opp-world", "less-more", "hold-wait", "context-go", "grass-snow", "distract", "rev-arrow"]], ["Esneklik", ["sort-color-shape", "trail-number-month", "sort-animal-size", "trail-animal-fruit", "sort-color-shape-count", "number-letter", "task-switch", "sort-words", "trail-color-shape", "switch-touch", "alt-uses",  "navon",  "plus-minus", "reversal", "creature-count", "rev-sort"]], ["Planlama", ["plan-beads", "zoo-map", "plan-swap", "box-search", "plan-tol", "plan-cubes", "key-search",  "design-fluency", "cog-est"]], ["Öz Denetim", ["time-est", "find-error", "look-first", "keep-track"]], ["Dikkat Kontrolü", ["dual-task", "stop-signal", "vigilance"]]]
},
{
id:"calisan-bellek",
readingLevel:["pre","post"],
label:"Çalışan Bellek",
sub:"N-Geri · Diziler · Dinleme ve Okuma Aralığı · Takip ve Güncelleme · İleriye Dönük Bellek",
purpose:"Bilgiyi kısa süre zihinde tutup üzerinde işlem yapma becerisini çalıştırır: sayı ve kelime dizileri, ters ve sıralı tekrar, n-geri güncelleme, ileriye dönük bellek, zihinden hesap ve görsel-uzamsal takip.",
color:"#4F829D",
group:"Bellek",
exerciseIds:["pos-nback","nback-shape","corsi","digit-span","nback-color","wm-same","nback-number","running","lns","corsi-verbal","running-verbal","count-span",   /* etkinlik şeridinde karışık sıra kuralı (2026-11-20): dört N-Geri tek sayfada birleşince (16 Kasım) baştaki dokunmalı çalışmalar art arda kalmıştı; Rakam Dizisi ve Sondakileri Hatırla (sözlü) araya alındı — aynı biçim en çok üç kez art arda gelir */ "lns-touch","word-order","wm-seq","span-listen","animal-fruit","mental-math","market-verbal","span-touch","zihni-verbal","market","prospective-event","wm-where","prospective-time","zihni","prospective-delayed","cups"],
exerciseGroups:[["N-Geri", ["nback-shape", "wm-same", "nback-color", "pos-nback", "nback-number"]], ["Diziler", ["corsi", "lns", "running", "digit-span", "wm-seq", "corsi-verbal", "running-verbal", "count-span", "word-order", "lns-touch", "animal-fruit"]], ["Dinleme ve Okuma Aralığı", ["span-listen", "mental-math", "span-touch"]], ["Takip ve Güncelleme", ["market", "zihni", "cups", "market-verbal", "zihni-verbal", "wm-where"]], ["İleriye Dönük Bellek", ["prospective-event", "prospective-time", "prospective-delayed"]]]
},
{
id:"sozel-bellek",
readingLevel:["pre","post"],
label:"Sözel Bellek",
sub:"Kelime Listeleri · Cümle ve Hikâye · Resimli ve Sesli Bellek",
purpose:"Duyduğu bilgiyi kaydedip sonra geri getirme becerisini çalıştırır: kelime listeleri ve öğrenme denemeleri, kelime çiftleri, hikâye ve cümle hatırlama, gecikmeli hatırlama, mesaj iletme, sözel yönerge ve kaynak belleği.",
color:"#2E5F8A",
group:"Bellek",
exerciseIds:["word-list-recall","new-word","mixed-span","story-order","word-pairs","pic-seq-say","list-learn","pal-touch","cat-list","move-seq","word-repeat","who-said","story-recall","tone-seq","sent-listen","hear-find","short-story","rhythm","nonword","dir-follow","pic-seq-touch","sentence-repeat","msg-relay"],   /* yeni çalışma (2026-11-22) alanın sonunda */
exerciseGroups:[["Kelime Listeleri", ["word-list-recall", "mixed-span", "word-pairs", "list-learn", "cat-list", "word-repeat", "new-word"]], ["Cümle ve Hikâye", ["story-recall", "sent-listen", "short-story", "nonword", "story-order", "sentence-repeat", "msg-relay"]], ["Resimli ve Sesli Bellek", ["pic-seq-say", "pal-touch", "move-seq", "who-said", "tone-seq", "hear-find", "rhythm", "dir-follow", "pic-seq-touch"]]]
},
{
id:"gorsel-bellek",
readingLevel:["pre","post"],
label:"Görsel Bellek",
sub:"Ne Gördün? · Yer ve Sıra · Sahne ve Değişim",
purpose:"Gördüğü nesne, konum, yön, miktar, yüz, sahne ve desenleri kısa bir bakıştan sonra ya da araya başka bir iş girdikten sonra hatırlama becerisini çalıştırır.",
color:"#D64545",
group:"Bellek",
exerciseIds:["vis-face","which-seen","rt-shapes","vis-recog","shape-recall","memory-cards","pic-order","rt-colors","route-mem","color-recall","rt-position","vis-draw","color-obj","scene-mem","vis-miss","scene-touch","vis-chg","dir-mem","count-mem","shelf-mem","delay-mem","flash-mem","pk-bag"],   /* yeni çalışmalar (2026-11-22) alanın sonunda, hazır oyun en sonda; sayfalar sonra alan içinde karıştırılacak */
exerciseGroups:[["Ne Gördün?", ["vis-face", "rt-shapes", "shape-recall", "color-recall", "which-seen", "vis-recog", "memory-cards", "rt-colors", "count-mem", "flash-mem", "pk-bag"]], ["Yer ve Sıra", ["pic-order", "rt-position", "route-mem", "color-obj", "vis-draw", "dir-mem"]], ["Sahne ve Değişim", ["scene-mem", "vis-miss", "scene-touch", "vis-chg", "shelf-mem", "delay-mem"]]]
},
{
id:"sozel-organizasyon",
readingLevel:["post"],
label:"Sözel Organizasyon",
sub:"Gruplama · Ses ve Hece · Anlam İlişkileri · Akıcılık",
purpose:"Sözcükleri anlamına ve sesine göre düzenleme becerisini çalıştırır: sözel akıcılık (kategori, harf ve eylem), anlamsal kümeleme ve üst kavram, uyak, hece, ilk ve son ses farkındalığı, ek farkındalığı, zıt ve eş anlam, parça–bütün, sıralama ve bir işin adımlarını sırasıyla anlatma.",
color:"#8A5A8C",
group:"Dil ve Görsel Analiz",
exerciseIds:["sort-pic","odd-cat","part-whole","word-group","seq-words","free-sort","group-say","same-sound","syl-touch","rhyme-touch","syllable-count","opp-touch","sent-build","syn-touch","phon-manip","flu-cat","flu-letter","opposite-match","flu-switch","end-sound","suffix-complete","flu-verb","how-to","pk-train"],   /* yeni çalışmalar (2026-11-22) alanın sonunda, hazır oyun en sonda */
exerciseGroups:[["Gruplama", ["word-group", "sort-pic", "group-say", "odd-cat", "part-whole", "seq-words", "free-sort"]], ["Ses ve Hece", ["syllable-count", "phon-manip", "rhyme-touch", "syl-touch", "same-sound", "end-sound", "pk-train"]], ["Anlam İlişkileri", ["opposite-match", "opp-touch", "sent-build", "syn-touch", "suffix-complete", "how-to"]], ["Akıcılık", ["flu-cat", "flu-letter", "flu-switch", "flu-verb"]]]
},
{
id:"sozel-kavrama",
readingLevel:["post"],
label:"Sözel Kavrama",
sub:"Anlama · Akıl Yürütme · Kelime ve Deyim",
purpose:"Kelimeleri ve sözel ifadeleri anlama, aralarında ilişki kurma becerisini çalıştırır: alıcı sözcük dağarcığı, tanımlama, benzerlik ve analoji, mecaz ve atasözü, çıkarım, duygu çıkarımı, zaman sözcükleri (önce – sonra), ana fikir, mantıksızlık bulma ve temel kavramlar.",
color:"#6B4C9A",
group:"Dil ve Görsel Analiz",
exerciseIds:["sent-pic","infer-say","word-pic","listen-answer","similarities","wh-scene","concept-touch","analogy-say","def-touch","use-touch","practical-reasoning","absurd-touch","sim-touch","proverb-say","vanalogy-touch","what-do","vocabulary","infer-touch","absurd-say","homonym-say","proverb-touch","feel-face","before-after","title-find"],   /* yeni çalışmalar (2026-11-22) alanın sonunda */
exerciseGroups:[["Anlama", ["sent-pic", "word-pic", "listen-answer", "wh-scene", "concept-touch", "def-touch", "use-touch", "before-after", "title-find"]], ["Akıl Yürütme", ["infer-say", "absurd-touch", "similarities", "analogy-say", "practical-reasoning", "sim-touch", "vanalogy-touch", "what-do", "infer-touch", "absurd-say", "feel-face"]], ["Kelime ve Deyim", ["proverb-say", "vocabulary", "homonym-say", "proverb-touch"]]]
},
{
id:"gorsel-organizasyon",
readingLevel:["pre","post"],
label:"Görsel Organizasyon",
sub:"Boyut ve Yön · Şekil Algısı · Zihinsel Döndürme ve Yapı",
purpose:"Görsel bilgiyi çözümleyip düzenleme becerisini çalıştırır: boyut, yön ve biçim değişmezliği, zihinsel döndürme, şekil–zemin ayırt etme, görsel tamamlama, parça–boşluk eşleme, ayna görüntüsü, bloklarla desen ve küp yapıları, kopyalama, simetri ve labirent.",
color:"#E8823A",
group:"Dil ve Görsel Analiz",
exerciseIds:["size-touch","arrow-touch","size-sort","clutter-find","spot-diff","closure","overlap-count","arrow-direction","same-number","edge-touch","embedded","block-design","mental-rot","paper-fold","copy-design","symmetry","edge-count","view-from","maze","cube-count","piece-fit","mirror-find","pk-shadow","pk-slide"],   /* yeni çalışmalar (2026-11-22) alanın sonunda, hazır oyunlar en sonda */
exerciseGroups:[["Boyut ve Yön", ["size-sort", "arrow-direction", "size-touch", "arrow-touch", "mirror-find"]], ["Şekil Algısı", ["edge-count", "clutter-find", "spot-diff", "closure", "overlap-count", "same-number", "edge-touch", "embedded", "piece-fit", "pk-shadow"]], ["Zihinsel Döndürme ve Yapı", ["block-design", "mental-rot", "paper-fold", "copy-design", "symmetry", "view-from", "maze", "cube-count", "pk-slide"]]]
},
{
id:"algisal-akil-yurutme",
readingLevel:["pre","post"],
label:"Algısal Akıl Yürütme",
sub:"Örüntü ve Analoji · Sınıflama ve Kural · Neden–Sonuç ve Mantık",
purpose:"Görsel örüntü ve ilişkileri çözümleyerek sözel olmayan akıl yürütme becerisini çalıştırır: örüntü ve matris tamamlama, analoji, kural keşfi ve örnekten kural çıkarma, sıralı ilişkiden çıkarım, adım adım düşünme, terazi, neden–sonuç ve sonuçtan nedene çıkarım.",
color:"#B08900",
group:"Dil ve Görsel Analiz",
exerciseIds:["matrix-fill","pattern-touch","num-pattern","sequence-pattern","analogy-touch","class-table","twenty-q","visual-analogy","sudoku","odd-touch","clue-find","odd-one-out","cause-effect","pic-arrange","balance","cause-find","rule-find","order-infer","path-predict","pattern-build","common-feat","where-logic","shape-add","code-math"],   /* yeni çalışmalar (2026-11-22) alanın sonunda; sayfalar sonra alan içinde karıştırılacak */
exerciseGroups:[["Örüntü ve Analoji", ["matrix-fill", "sequence-pattern", "visual-analogy", "pattern-touch", "num-pattern", "analogy-touch", "pattern-build", "shape-add", "code-math"]], ["Sınıflama ve Kural", ["odd-one-out", "class-table", "sudoku", "odd-touch", "clue-find", "twenty-q", "rule-find", "common-feat"]], ["Neden–Sonuç ve Mantık", ["cause-effect", "pic-arrange", "balance", "cause-find", "order-infer", "path-predict", "where-logic"]]]
},{
id:"ardil-islemleme",
readingLevel:["pre","post"],
label:"Ardıl İşlemleme",
sub:"İşitsel Sıra · Görsel Sıra · Ses, Ritim ve Hareket · Dil ve Olay Sırası",
purpose:"Bilgiyi geliş sırasıyla alma, sırayı akılda tutma ve aynı sırayla geri verme becerisini (ardıl işlemleme) çalıştırır: duyulan sayı, kelime ve cümle dizileri; görülen yer, resim ve renk dizileri; ses, ritim ve hareket sıraları; olayların, hecelerin ve cümledeki sözcük sırasının anlamı. Okumada ve hecelemede seslerin sırasını izlemeyle ilişkilidir.",
color:"#B83280",
group:"Sıralı Düşünme",
composite:true,   /* KURAL (Ardıl İşlemleme alanı, 2026-11-26; kullanıcı isteği): 11. alan; 24 çalışmadan oluşur — mevcut çalışmalar kendi alanlarında aynen kalır ve burada da yer alır (aynı sayfa, aynı kayıtlar), yeni çalışmalar yalnız bu alandadır; alanın okul dönemi ve düzeyi bu alandan açılan bütün çalışmalara uygulanır; raporda alanın ilerlemesi 24 çalışmanın hepsinden hesaplanır */
exerciseIds:["ar-heard","ar-corsi","ar-span","door-seq","ar-story","num-seq-touch","ar-words","ar-route","who-did","ar-tone","ar-porder","arrow-seq","ar-sent","ar-wmseq","series-pos","ar-rhythm","ar-dir","ar-rt","syl-order","ar-move","ar-arrange","ar-simon","ar-seqw","hand-seq"],
exerciseGroups:[["İşitsel Sıra", ["ar-span", "ar-words", "ar-heard", "ar-sent", "ar-dir", "num-seq-touch"]], ["Görsel Sıra", ["ar-corsi", "ar-wmseq", "ar-porder", "ar-rt", "ar-route", "ar-simon", "door-seq", "arrow-seq"]], ["Ses, Ritim ve Hareket", ["ar-tone", "ar-rhythm", "ar-move", "hand-seq"]], ["Dil ve Olay Sırası", ["ar-story", "ar-arrange", "ar-seqw", "who-did", "syl-order", "series-pos"]]]
},

];

/* KURAL (kayıt çokken sayfa ağırlaşmaz, 2026-12-31 e; kullanıcı bildirimi — "Uzman sayfasından Aile sayfasına geçerken kasıyor ve ağırlaşıyor"): çalışma kimliğinden çalışmayı bulmak her çağrıda bütün listeyi taramaz; kimlik → sıra dizini tutulur (liste değişince kendiliğinden yenilenir, bulunan kayıt her seferinde doğrulanır). Aile sayfası her kayıt için bu aramayı yapıyordu: 8.000 kayıtta sayfanın bir kez çizilmesi 85 ms'den 15 ms'nin altına indi (telefonda bunun birkaç katı) */
let _exIdx = null, _exIdxN = -1;
function exerciseById(id){ if(!_exIdx || _exIdxN !== EXERCISES.length){ _exIdx = new Map(); EXERCISES.forEach((e, i) => { if(e && !_exIdx.has(e.id)) _exIdx.set(e.id, i); }); _exIdxN = EXERCISES.length; }
  const i = _exIdx.get(id); if(i !== undefined){ const e = EXERCISES[i]; if(e && e.id === id) return e; _exIdx = null; }
  return EXERCISES.find(e => e.id === id); }
function currentCategory(){ return CATEGORIES[currentCategoryIndex]; }
/* KURAL (N-Geri tek sayfa, 2026-11-16): Çalışan Bellek'teki üç N-Geri (Hayvan, Taşıt, Sayı; Konum N-Geri 2026-12-23'te ayrı oyun oldu) listede TEK sayfadır — o an hangisi etkinse o görünür; Karıştır'a basınca aynı düzeyde sıradaki N-Geri gelir (Hayvan → Taşıt → Sayı → Hayvan). Her birinin sonuçları ve düzeyi ayrı tutulur; Bugün planı, ödev ya da menü bir N-Geri'yi açarsa önce o etkin yapılır */
const EX_VARIANT_GROUPS = [["nback-shape", "nback-color", "nback-number"]];   /* Konum N-Geri ayrı oyun kuralı (2026-12-23 y): grup Hayvan → Taşıt → Sayı */
const ZA_VAR_KEY = "za-variant-v1";
function zaVariantGroup(id){ return EX_VARIANT_GROUPS.find(g => g.includes(id)) || null; }
/* KURAL (N-Geri Oyunları adı, 2026-11-16): tek sayfanın menüdeki, başlıktaki ve alan listesindeki adı "N-Geri Oyunları"dır (etkin olanın adı — ör. Konum — yazılmaz); sonuç kayıtları her N-Geri'nin kendi adıyla tutulur */
const EX_VARIANT_LABELS = { "nback-shape": "N-Geri Oyunları" };
/* birleşen sayfalar: eski kimlik yeni sayfanın aşamasına açılır (ödev, plan, öneri) */
const EX_MERGED = { "span-read": { to: "span-listen", stage: 1 }, "row-name": { to: "eye-saccade-reading", stage: 0 }, "two-col-name": { to: "eye-saccade-two", stage: 0 }, "fist": { to: "switch-touch", stage: 0 }, "rule-shift": { to: "task-switch", stage: 0 }, "three-tasks": { to: "zoo-map", stage: 0 }, "rhyme-done": { to: "sent-listen", stage: 0 }, "position-recall": { to: "rt-position", stage: 0 } };   /* KURAL (Konum Hatırlama kaldırıldı, 2026-12-24 b; kullanıcı isteği — “Konumu hatırla oyununu uygulamadan sil”): çalışma tanımı, yönergesi ve alan listelerindeki yeri silindi; eski ödev ya da kayıt bu çalışmaya giderse aynı becerinin dokunmalı oyunu Dolu Daireleri Göster açılır. Set düzeni Şekil Hatırlama ve Renk Hatırlama'da sürer */   /* KURAL (Tekerlemeyi Tamamla kaldırıldı, 2026-12-23 zb; kullanıcı isteği — “Tekerlemeyi tamamla oyununu uygulamadan sil”): çalışma, yönergesi, stratejisi ve tekerleme bankası silindi; eski ödev ya da kayıt bu çalışmaya giderse Cümleyi Tekrarla açılır */   /* kaldırılan çalışmalar (2026-11-25): eski ödev ya da bağlantı bu çalışmalara giderse en yakın çalışma açılır */
/* KURAL (Üç İş Bir Süre kaldırıldı, 2026-12-23 y; kullanıcı isteği — "Üç iş birden oyununu sil"): Yürütücü İşlev çalışması uygulamadan silindi — tanım, alan ve grup listesi, Plan Adası kaydı, yönerge, strateji ipucu, ses metni, iş havuzu ve parça kurucusu, dokunma, düğme ve çizim kodu. Eski ödev, bağlantı ya da plan bu kimliğe giderse Hayvanat Bahçesi Planı açılır; eski kayıtlar silinmez, yeni kayıt oluşmaz */
/* KURAL (İki Yönden Eşle ve Kuralı Söylemeden Değiştir kaldırıldı, 2026-12-22 x; kullanıcı isteği — "İki yönden eşle oyununu sil / Kuralını söylemeden değiştir oyununu sil"): iki Yürütücü İşlev (Esneklik) çalışması uygulamadan silindi — tanım, alan ve grup listesi, Dikkat Adası kaydı, yönerge, strateji ipucu, deneme kurucusu, dokunma ve çizim kodu. Eski ödev, bağlantı ya da günün planı bu kimliklere giderse en yakın çalışma açılır (Ön mü, Arka mı? · Kural Değişimi); eski kayıtlar silinmez, yeni kayıt oluşmaz */
function zaMerged(id){ const m = EX_MERGED[id]; return m ? { id: m.to, stage: m.stage } : { id, stage: 0 }; }
function zaNavLabel(ex){ try{ if(ex && ex.preLabel && isPre()) return ex.preLabel; const g = ex && zaVariantGroup(ex.id); return g ? (EX_VARIANT_LABELS[g[0]] || ex.label) : (ex ? ex.label : ""); }catch(e){ return ex ? ex.label : ""; } }
function zaVariantActive(g){ try{ const m = window.__zaVar || (window.__zaVar = JSON.parse(localStorage.getItem(ZA_VAR_KEY) || "{}")); if(g.includes(m[g[0]])) return m[g[0]]; }catch(e){} return g[0]; }
function zaVariantSetActive(g, id){ try{ window.__zaVar = window.__zaVar || {}; window.__zaVar[g[0]] = id; localStorage.setItem(ZA_VAR_KEY, JSON.stringify(window.__zaVar)); }catch(e){} }
function currentCategoryExercises(){
const lv = readingLevel === "pre" ? "pre" : "post", ids = currentCategory().exerciseIds, out = [], used = new Set();
ids.forEach(id => { const g = zaVariantGroup(id); if(!g){ const ex = exerciseById(id); if(ex && ex.readingLevel.includes(lv)) out.push(ex); return; }
  if(used.has(g)) return; used.add(g); const avail = g.filter(v => ids.includes(v) && exerciseById(v) && exerciseById(v).readingLevel.includes(lv)); if(!avail.length) return; let a = zaVariantActive(g); if(!avail.includes(a)) a = avail[0]; out.push(exerciseById(a)); });
return out;
}
function zaVariantFocus(id){ try{ const g = zaVariantGroup(id); if(!g || !currentCategory().exerciseIds.includes(id) || zaVariantActive(g) === id) return; zaVariantSetActive(g, id); SEQUENCE = buildSequenceForCategory(); }catch(e){} }
function zaVariantNext(){ try{ const ex = currentExercise(), g = ex && zaVariantGroup(ex.id); if(!g) return false; const lv = readingLevel === "pre" ? "pre" : "post", ids = currentCategory().exerciseIds, avail = g.filter(v => ids.includes(v) && exerciseById(v) && exerciseById(v).readingLevel.includes(lv)); if(avail.length < 2) return false;
  const nx = avail[(avail.indexOf(ex.id) + 1) % avail.length], t = (SEQUENCE[currentIndex] || {}).t || 0; zaVariantSetActive(g, nx); SEQUENCE = buildSequenceForCategory(); const exs = currentCategoryExercises(), e = exs.findIndex(x => x.id === nx); let k = -1; for(let tt = t; tt >= 0 && k < 0; tt--) k = SEQUENCE.findIndex(x => x.e === e && x.t === tt); if(k < 0) k = SEQUENCE.findIndex(x => x.e === e);
  currentStageIndex = 0; goToIndex(Math.max(0, k)); try{ showLevelFlash(`Karıştır: ${exerciseById(nx).label}`, "up"); }catch(e){} return true; }catch(e){ console.error(e); return false; } }

function buildSequenceForCategory(){
const seq = [];
const exs = currentCategoryExercises();
TIERS.forEach((_, t)=>{
exs.forEach((ex, e)=>{
if((ex.minTier || 0) <= t && t <= tierMax(ex)){
seq.push({t, e});
}
});
});
return seq;
}

function findSeqIndex(t, e){
let idx = SEQUENCE.findIndex(p => p.t === t && p.e === e);
if(idx !== -1) return idx;
for(let ee = e - 1; ee >= 0; ee--){
idx = SEQUENCE.findIndex(p => p.t === t && p.e === ee);
if(idx !== -1) return idx;
}
idx = SEQUENCE.findIndex(p => p.t === t);
return idx !== -1 ? idx : 0;
}

let currentCategoryIndex = 0;
let appMode = null;
let readingLevel = null;

const PLAYER_LEVELS_KEY = "wm_player_levels_v1";
let playerReadingLevels = {};
try{
playerReadingLevels = JSON.parse(localStorage.getItem(PLAYER_LEVELS_KEY) || "{}");
}catch(e){ playerReadingLevels = {}; }

function getPlayerLevel(name){
return playerReadingLevels[name] || null;
}
function rememberPlayerLevel(name, level){
playerReadingLevels[name] = level;
try{ localStorage.setItem(PLAYER_LEVELS_KEY, JSON.stringify(playerReadingLevels)); }catch(e){}
}

function applyLevelDefaultThresholds(level){
if(level === "pre"){
SUCCESS_SEC_PER_ITEM = 1.6;
FAIL_SEC_PER_ITEM = 3.0;
} else {
SUCCESS_SEC_PER_ITEM = 1.0;
FAIL_SEC_PER_ITEM = 2.0;
}
const si = document.getElementById("successThresholdInput");
const fi = document.getElementById("failThresholdInput");
if(si){
si.value = SUCCESS_SEC_PER_ITEM;
document.getElementById("successThresholdValue").textContent = SUCCESS_SEC_PER_ITEM.toFixed(1) + " sn";
}
if(fi){
fi.value = FAIL_SEC_PER_ITEM;
document.getElementById("failThresholdValue").textContent = FAIL_SEC_PER_ITEM.toFixed(1) + " sn";
}
}

let pendingLevelPlayerName = null;
let pendingLevelPlayerIsNew = false;

function renderLevelPlayerOptions(){
const sel = document.getElementById("levelPlayerSelect");
if(!sel) return;
const prevValue = sel.value;
sel.innerHTML = `<option value="">Seç…</option>` +
playersList.map(name => `<option value="${escHTML(name)}">${escHTML(name)}</option>`).join("") +
`<option value="__new__">+ Yeni kişi ekle</option>`;
if(playersList.includes(prevValue)) sel.value = prevValue;
}

function updateLevelPlayerStatus(){
document.querySelectorAll('#readingLevelScreen .mode-card[data-level]').forEach(c=> c.classList.remove("suggested"));
const status = document.getElementById("levelPlayerStatus");
if(!status) return;
if(!pendingLevelPlayerName){ status.textContent = ""; return; }
const known = getPlayerLevel(pendingLevelPlayerName);
if(known){
const label = known === "pre" ? "Okul Öncesi" : "Okul Sonrası";
status.textContent = `${pendingLevelPlayerName} için önerilen: ${label}`;
const card = document.querySelector(`#readingLevelScreen .mode-card[data-level="${known}"]`);
if(card) card.classList.add("suggested");
} else {
status.textContent = `${pendingLevelPlayerName} için düzey seç:`;
}
}
let SEQUENCE = buildSequenceForCategory();

let currentIndex = 0;
let currentStageIndex = 0;

/* KURAL (N-Geri): "tek tek gelecek" diyen N-Geri çalışmalarında öğeler gerçekten tek tek gösterilir — yalnız sıradaki öğe görünür, öncekiler kapanır (önceki öğe ekranda kalırsa bellek çalışmaz). Hayvan, Taşıt ve Sayı N-Geri'de öğe kendiliğinden gelip kapanır (N-Geri sunuş ve tepki kuralı, 2026-11-17). Tabloda sırayla açma düzeni (NB_SEQ) o günden beri hiçbir çalışmada kullanılmıyordu; 2026-12-15'te silindi */
/* KURAL: resimli tahtaya özgü düzen kuralları (en küçük hücre, dar satır aralığı) yalnız resimli tahtalara uygulanır; harf, sayı, kelime tahtaları eski dizilimini korur (sütun kaybetmez) */
function boardIsPic(){ try{ const ex = currentExercise(); const h = String(ex.renderItem((currentGrid || [])[0] || ex.randomItem())); return /<img|<svg/.test(h) && !/name-cell|word-cell|stroop/.test(h); }catch(e){ return false; } }
function stIx(){ try{ const st = currentExercise().stages[currentStageIndex]; return st && st.strategyOf != null ? st.strategyOf : currentStageIndex; }catch(e){ return currentStageIndex; } }
function baseStageCount(ex){ return ex.stages.filter(st => st.strategyOf == null).length; }
/* KURAL (ikinci aşama kilidi, 2026-11-16): yükü artıran ikinci aşamalar (2-geri, ters sıra, çift tetikleyici, iki zaman noktası) okul öncesinde Başlangıç düzeyinde kapalıdır, Orta ile açılır. N-geri tahtalarında ve Aynı mı?'da 2-geri okul öncesinde hiç açılmaz (yalnız 1-geri), okul sonrasında Orta ile açılır. Tablo: aşama → açıldığı en düşük düzey (9 = bu dönemde yok). */
const STAGE_MIN_TIER = {
pre:  { "nback-shape":[0, 9], "nback-color":[0, 9], "nback-number":[0, 9], "wm-same":[0, 9], "corsi":[0, 1], "corsi-verbal":[0, 1], "digit-span":[0, 1], "word-order":[0, 1, 1], "wm-seq":[0, 1], "span-listen":[0, 9], "prospective-event":[0, 1], "prospective-time":[0, 1], "prospective-delayed":[0, 1] },
post: { "nback-shape":[0, 1], "nback-color":[0, 1], "nback-number":[0, 1], "wm-same":[0, 1] }
};
Object.keys(AR_OF).forEach(v => ["pre","post"].forEach(l => { const T = STAGE_MIN_TIER[l]; if(T && T[AR_OF[v]] && !T[v]) T[v] = T[AR_OF[v]]; }));   /* Ardıl İşlemleme uyarlamaları kuralı */
function stageMinTier(ex, s){ try{ const st = ex.stages[s], base = st && st.strategyOf != null ? st.strategyOf : s, tb = (isPre() ? STAGE_MIN_TIER.pre : STAGE_MIN_TIER.post)[ex.id]; return tb && tb[base] != null ? tb[base] : 0; }catch(e){ return 0; } }
function stageOpen(ex, s, t){ try{ return (t == null ? currentCombo().t : t) >= stageMinTier(ex, s); }catch(e){ return true; } }
let currentGrid = [];
let currentPlayerName = "";
let playersList = [];
let currentHistoryTab = "recent";
let currentErrorCount = 0;
let successStreak = 0;
let currentReportPlayer = "Herkes";
let currentSummaryPlayer = "Herkes";

let SUCCESS_SEC_PER_ITEM = 1.0;
let FAIL_SEC_PER_ITEM = 2.0;
let soundEnabled = true;
let confettiEnabled = true;
let hapticEnabled = true;
let expertAdaptiveEnabled = false;

function currentCombo(){ return SEQUENCE[currentIndex]; }
/* KURAL (düzen): satır biçimli grup gösteren çalışmalar (Örüntü Tamamlama, Görsel Analoji, Farklı Olanı Bul) telefonda okunur olsun diye iki sütun ve tam satırla gelir;
   satır sayısı aşağıdaki 5 – 6 – 7 kuralındadır (eski 12/16/20 · 8/10/12 tanımı ROW_GROUP_DIMS hiçbir yerde kullanılmıyordu, 2026-12-15'te silindi) */
/* KURAL: Örüntü Tamamlama ve Görsel Analoji satır sayısı 5 – 6 – 7 (kullanıcı kararı, 21-c): okul sonrası düzeye göre 5, 6, 7 satır (iki sütun: 10 – 12 – 14 madde; önce 6 – 8 – 10 satır). Okul öncesi 4 – 5 – 6 satır */
const ROW_GROUP_DIMS_567 = () => isPre() ? [{rows:4, cols:2}, {rows:5, cols:2}, {rows:6, cols:2}] : [{rows:5, cols:2}, {rows:6, cols:2}, {rows:7, cols:2}];
function currentTier(){
const base = TIERS[currentCombo().t];
const exForDims = currentCategoryExercises()[currentCombo().e];
if(exForDims && exForDims.dims){
const tb = exForDims.dims();
const d = tb[currentCombo().t] || tb[tb.length-1];
return Object.assign({}, base, {rows:d.rows, cols:d.cols});
}
if(isPre()){
const d = PRE_GRID_DIMS[currentCombo().t] || PRE_GRID_DIMS[PRE_GRID_DIMS.length-1];
return Object.assign({}, base, {rows:d.rows, cols:d.cols});
}
return base;
}
function currentExercise(){ return currentCategoryExercises()[currentCombo().e]; }

let timerInterval = null;
let timerRunning = false; try{ document.documentElement.classList.remove("za-running"); zaSessionRelayout(); }catch(e){};
let elapsedMs = 0;
let timerStartedAt = 0;

function itemsFullyEqual(a, b, attrs){
return attrs.every(k => a[k] === b[k]);
}

function generateGrid(exercise, rows, cols){
if(exercise.uniqueFrom){ const pool = shuffleArray(exercise.uniqueFrom()); const nU = pool.length >= rows * cols ? rows * cols : (Math.floor(pool.length / cols) * cols || pool.length); return Array.from({length: nU}, (_, i) => exercise.itemFrom(pool[i])); } /* KURAL (çalışma mantığı): tekrarsız liste — havuz ızgaradan küçükse aynı soru/öbek ikinci kez yazılmaz, sayfa havuz kadar öğe gösterir */ if(exercise.id === "syllable-count"){ const pool = shuffleArray(SYLLABLE_WORDS); return Array.from({length: rows * cols}, (_, i) => Object.assign({}, pool[i % pool.length])); } /* Hece Sayma: ızgara karıştırılmış listeden kurulur, tekrar olmaz */
if(exercise.recallGrid) return exercise.recallGrid(rows * cols);   /* Şekil ve Renk Hatırlama öğe sayısı kuralı: az öğede hepsi farklı, çok öğede dengeli */
if(exercise.isMt) return mtBuild();
if(exercise.isRt) return rtBuild();
if(exercise.isChoice) return chBuild();
if(exercise.isWm) return exercise.wm();
if(exercise.isSearch) return exercise.search();
if(exercise.isPlan) return exercise.plan();
if(exercise.isTrail) return exercise.trail();
if(exercise.isSort) return exercise.sortDeck();
if(exercise.isFlanker) return exercise.flankerGroups();             // Flanker: 5'li çerçeveli gruplar
if(exercise.makeGrid) return touchSpread(exercise.makeGrid(rows * cols), cols, exercise);
if(exercise.isSeqRows) return exercise.osRows();
if(exercise.isAuditory) return exercise.audTrials();
if(exercise.isScatter) return exercise.scatterItems();
if(typeof exercise.beginGrid === "function") exercise.beginGrid();
const probe = [];
for(let k=0;k<60;k++) probe.push(exercise.randomItem());
const rich = exercise.attrs.filter(a => new Set(probe.map(p => p[a])).size >= 3);
const poor = exercise.attrs.filter(a => !rich.includes(a));
const distinctItems = new Set(probe.map(p => exercise.attrs.map(a => p[a]).join("|"))).size;
const fullKey = (x) => { try{ return JSON.stringify(x); }catch(e){ return String(Math.random()); } }, fullCes = new Set(probe.map(fullKey)).size, fullWin = fullCes >= rows * cols ? rows * cols - 1 : (fullCes <= 3 ? 0 : Math.floor(fullCes / 2));   /* KURAL (sayfada aynı satır yinelenmez, 2026-12-03; Algısal Akıl Yürütme denetimi): yetişkinin okuttuğu sayfalarda (Örüntü Tamamlama, Görsel Analoji, Farklı Olanı Bul …) bir öğe, olanak yettiği sürece sayfada ikinci kez yazılmaz; olanak sayfadan azsa aynı öğe en az çeşit sayısının yarısı kadar satır arayla yinelenir (art arda hiç gelmez) — önceden Örüntü Tamamlama'da 12 satırın yarısı birbirinin aynısı olabiliyordu */
const dsNoRep = arBase(exercise.id) === "digit-span" && new Set(probe.map(p => p.number)).size > cols;
/* KURAL (adlandırma tahtası): tahta tahmin edilebilir olmaz — bütün satırlar aynı sırada ya da iki ve daha fazla sütun tek tip (hep aynı şekil/resim) olan tahta yeniden üretilir */
const predictable = (g) => { try{ const a0 = exercise.attrs[0]; /* KURAL (adlandırma tahtası, 2026-11-04): öngörülemezlik, telefonda tahtanın gerçekte dizildiği sütun sayısında da denetlenir — tahta dar ekranda 4 yerine 3 sütuna dizilince tek tip sütun çıkıyordu (Tat Adlandırma); bu yüzden öğe sayısını tam bölen bütün sütun sayıları (2…cols) denenir */ const colsSet = []; for(let cc = 2; cc <= Math.max(2, cols); cc++){ if(cc === cols || g.length % cc === 0) colsSet.push(cc); } return colsSet.some(C => { const R = Math.floor(g.length / C); if(R < 3 || C < 2) return false; const rs = []; for(let r = 0; r < R; r++) rs.push(g.slice(r * C, r * C + C).map(x => x[a0]).join(",")); if(new Set(rs).size === 1) return true; let mono = 0; for(let c = 0; c < C; c++){ const st = new Set(); for(let r = 0; r < R; r++) st.add(g[r * C + c][a0]); if(st.size === 1) mono++; } return mono >= 2; }) || smallPred(g); }catch(e){ return false; } };
/* KURAL (az çeşitli adlandırma tahtası karışık dizilir, 2026-12-08 c; kullanıcı bildirimi — "Tatlar oyununda yiyecekler başlangıç seviyesinde aynı sıra ile geliyorlar… Soğuk sıcak oyununda da aynı durum var"): tahtada iki-üç çeşit öğe varken (Tatlar, Soğuk-Sıcak, Canlı-Cansız, Sembol-Resim, Seçimli Tepki Başlangıç'ı) öğeler dama tahtası gibi sırayla (ABAB / satır satır kayarak) dizilmez; art arda en çok iki aynı öğe gelir, hiçbir sütun tek tip olmaz ve çeşitlerin sayısı dengelidir (en çok ile en az arasındaki fark, eşit payın yarısını geçmez). Önceden "aynı öğe art arda gelmez" kuralı iki çeşitte tahtayı zorunlu olarak dama düzenine sokuyordu */
const smallPred = (g) => { if(distinctItems > 3 || fullCes > 3 || g.length < 6) return false; const v = g.map(x => exercise.attrs.map(a => x[a]).join("|")); if(v.every((x, i) => i < 2 || x === v[i - 2])) return true; if(v.every((x, i) => i < cols || x !== v[i - cols]) && v.every((x, i) => i % cols === 0 || x !== v[i - 1])) return true; const cnt = {}; v.forEach(x => cnt[x] = (cnt[x] || 0) + 1); const vs = Object.values(cnt); return Math.max(...vs) - Math.min(...vs) > Math.ceil(v.length / vs.length / 2); };
let grid = [], best = null;
for(let attempt = 0; attempt < 30; attempt++){
grid = [];
for(let i=0;i<rows*cols;i++){
let item;
let tries = 0;
do{
item = exercise.randomItem();
tries++;
} while(
tries < 30 &&
(
(grid.length > 0 && rich.some(a => item[a] === grid[grid.length-1][a]) && !(attempt >= 20 && grid.length % cols === 0)) ||
(grid.length > 0 && distinctItems >= 3 && itemsFullyEqual(item, grid[grid.length-1], exercise.attrs)) ||
(grid.length > 1 && poor.some(a => item[a] === grid[grid.length-1][a] && item[a] === grid[grid.length-2][a] && !(attempt >= 10 && grid.length % cols !== 0))) ||
(grid.length > 1 && distinctItems >= 6 && itemsFullyEqual(item, grid[grid.length-2], exercise.attrs)) ||
(fullWin > 0 && attempt < 25 && grid.slice(-fullWin).some(q => fullKey(q) === fullKey(item))) ||
(i >= cols && distinctItems >= 6 && itemsFullyEqual(item, grid[i-cols], exercise.attrs)) ||
(dsNoRep && grid.slice(i - i % cols).some(q => q.number === item.number))   /* KURAL (Rakam Dizisi tekrarsız, 2026-12-02): bir dizide aynı rakam/harf iki kez geçmez (63263 gibi diziler çıkıyordu) */
)
);
grid.push(item);
}
const adj = grid.reduce((a, x, i) => a + (i % cols && distinctItems >= 3 && itemsFullyEqual(x, grid[i - 1], exercise.attrs) ? 1 : 0), 0), sc = (predictable(grid) ? 1000 : 0) + adj;   /* KURAL (az çeşitli adlandırma tahtası karışık dizilir, 2026-12-08 c): denemeler arasından en iyisi seçilir — tahmin edilemez ve satırda yan yana aynı öğesi olmayan tahta; son deneme kötüyse önceki iyi deneme kullanılır */
if(!best || sc < best.sc) best = { g: grid, sc }; if(sc === 0) break;
}
grid = best ? best.g : grid;
return verbalUnique(grid, exercise, cols);
}
/* KURAL (çalışma mantığı): sözcük/öbek/soru gösteren sözel sayfalarda aynı metin sayfada ikinci kez yazılmaz; havuz yetmezse sayfa daha az öğe gösterir (Stroop gibi az sayıda sözcükle çalışan görevler hariç) */
const VERBAL_REPEAT_OK = new Set(["stroop","num-stroop","color-recall","position-recall","digit-span","ar-span","shape-recall"]);
function verbalUnique(grid, ex, cols){ try{ if(!ex || VERBAL_REPEAT_OK.has(ex.id) || !Array.isArray(grid)) return grid; const txt = (it) => it && (it.word || it.phrase || it.q || it.text || (it.a && it.b ? it.a + "|" + it.b : null)); if(grid.filter(txt).length < grid.length * 0.8) return grid; const seen = new Set(), out = []; grid.forEach(it => { let x = it, k = 0; while(seen.has(txt(x)) && k < 40){ x = ex.randomItem(); k++; } if(!seen.has(txt(x))){ seen.add(txt(x)); out.push(x); } }); if(out.length < grid.length && cols > 1){ const tr = Math.floor(out.length / cols) * cols; if(tr >= cols) return out.slice(0, tr); } return out; }catch(e){ return grid; } }   /* eksik kalırsa son satır tamamlanmış olarak kesilir */

/* Sonraki/Önceki: sekme sırasını izler. navTier = gezilen düzey (bu düzeyi olmayan çalışma kendi en yüksek düzeyinde açılır);
   satırın sonunda bir sonraki düzeyin ilk sekmesine, son düzeyin sonunda Başlangıç'ın ilk sekmesine geçilir. */
let navTier = null;
/* KURAL (kişiye göre düzey hafızası, 2026-12-08 c; kullanıcı bildirimi — "geri yapınca düzey yükselttiğim oyun yeniden başlangıç düzeyine dönmüş oluyor… Kişiye göre kaydetme olduğunu sanıyordum"): her kişinin her çalışmada ulaştığı düzey ve aşama (okul öncesi / okul sonrası ayrı) kaydedilir — kendiliğinden düzey yükselince/düşünce, Düzey ya da Aşama düğmesiyle elle seçilince. Sonraki/Önceki, çalışma sekmesi ya da alana yeniden giriş o çalışmayı kişinin kayıtlı düzeyinden açar; kaydı olmayan çalışma Değerlendirme turu sonucundaki düzeyden, tur da yoksa gezilen düzeyden (Başlangıç) açılır. Misafir için kayıt tutulmaz */
const ZA_EXTIER_KEY = "za_extier_v1";
function zaTierWho(){ try{ return String((appMode === "aile" && typeof famProfile === "function") ? famProfile() : (currentPlayerName || "")).trim(); }catch(e){ return ""; } }
function zaTierAll(){ try{ return JSON.parse(localStorage.getItem(ZA_EXTIER_KEY) || "{}"); }catch(e){ return {}; } }
function zaTierKey(w, exId){ return w + "|" + (readingLevel || "") + "|" + exId; }
function zaTierRemember(ex, t, st){ try{ const w = zaTierWho(); if(!w || w === "Misafir" || !ex || appMode === "cocuk") return; const d = zaTierAll(); d[zaTierKey(w, ex.id)] = { t, st: st || 0, at: Date.now() }; localStorage.setItem(ZA_EXTIER_KEY, JSON.stringify(d)); }catch(e){} }
function zaTierRecall(ex){ try{ const w = zaTierWho(); if(!w || w === "Misafir" || !ex) return null; const lo = ex.minTier || 0, hi = tierMax(ex), r = zaTierAll()[zaTierKey(w, ex.id)];
  if(r && typeof r.t === "number") return { t: Math.max(lo, Math.min(r.t, hi)), st: Math.max(0, Math.min(r.st || 0, ex.stages.length - 1)), by: "kayit" };
  const pt = typeof placedTierFor === "function" ? placedTierFor(ex.id, w) : null; if(pt != null) return { t: Math.max(lo, Math.min(pt, hi)), st: null, by: "tur" }; }catch(e){} return null; }
/* çalışmaya git: kişinin kayıtlı düzeyi (yoksa tur düzeyi, o da yoksa verilen düzey) */
function zaGoEx(e, tFallback){ const exs = currentCategoryExercises(), ex = exs[e]; if(!ex) return; const m = zaTierRecall(ex); const t = m ? m.t : Math.max(ex.minTier || 0, Math.min(tFallback || 0, tierMax(ex))); if(m && m.st != null) currentStageIndex = m.st; else if(m && ex.id !== currentExercise().id) currentStageIndex = 0; goToIndex(findSeqIndex(t, e)); }
function navStep(dir){ if(hwRun){ hwRunStep(dir); return; } const exs = currentCategoryExercises(), n = exs.length; if(!n) return; let e = currentCombo().e, t = (navTier == null ? currentCombo().t : navTier);
  for(let i = 0; i < n * TIERS.length + 2; i++){ e += dir;
    if(e >= n){ e = 0; t = (t + 1) % TIERS.length; } else if(e < 0){ e = n - 1; t = (t - 1 + TIERS.length) % TIERS.length; }
    const ex = exs[e]; if((ex.minTier || 0) > t) continue; if(!exs.some(x => (x.minTier || 0) <= t && t <= tierMax(x))) continue;
    navTier = t; zaGoEx(e, t); return; } }
function goToIndex(newIndex){ try{
window.__navSerial = (window.__navSerial || 0) + 1;   /* sayfaya her giriş */
const prevExId = currentExercise().id;
currentIndex = ((newIndex % SEQUENCE.length) + SEQUENCE.length) % SEQUENCE.length;
if(currentExercise().id !== prevExId){
currentStageIndex = Math.min(currentStageIndex, currentExercise().stages.length - 1);
}
renderTierRow();
renderExerciseRow();
renderStageRow();
newPage();
}finally{ try{ zaHideLevelFlash(400); }catch(e){} } }

function renderTierRow(){
const row = document.getElementById("tierRow");
row.innerHTML = "";
TIERS.forEach((tier, t)=>{
if(t > tierMax(currentExercise())) return;
const btn = document.createElement("button");
btn.className = "tier-btn" + (t===currentCombo().t ? " active" : "") + (t === 3 ? " usta" : "");
btn.textContent = tier.label;
btn.addEventListener("click", ()=>{ navTier = t; goToIndex(findSeqIndex(t, currentCombo().e)); zaTierRemember(currentExercise(), currentCombo().t, currentStageIndex); }); row.appendChild(btn);
});
}

/* Etkin çalışma sekmesini görünür (ortada) tut: Sonraki/Önceki ile sayfa değişince sekme satırı da birlikte kayar; sayfanın dikey konumu değişmez */
function centerActiveChip(row, instant){ try{ const go = () => { const b = row.querySelector(".exercise-btn.active"); if(!b || row.scrollWidth <= row.clientWidth + 2) return; const rr = row.getBoundingClientRect(), br = b.getBoundingClientRect(); const rel = br.left - rr.left - row.clientLeft; /* satırın görünen kısmına göre konum */ const target = Math.max(0, Math.min(row.scrollWidth - row.clientWidth, row.scrollLeft + rel - (row.clientWidth - br.width) / 2)); if(Math.abs(row.scrollLeft - target) < 2) return; const vis = rel >= 4 && rel + br.width <= row.clientWidth - 4; if(vis && !instant && Math.abs(row.scrollLeft - target) < row.clientWidth * 0.25) return; try{ row.scrollTo({ left: target, behavior: instant ? "auto" : "smooth" }); }catch(e){ row.scrollLeft = target; } }; requestAnimationFrame(go); }catch(e){} }
function renderExerciseRow(){ try{ hwRunCheck(); }catch(e){} const row = document.getElementById("exerciseRow"); const prevScroll = row.scrollLeft; row.innerHTML = "";
const exs = currentCategoryExercises();
const t = currentCombo().t;
const groups = [];   /* KURAL: etkinlik şeridinde çalışma biçimleri (söyleme/dokunma/göz) karışık sıralıdır; bölüm etiketleri şeritte gösterilmez */
const shownGroups = new Set();
exs.forEach((ex, e)=>{ if((ex.minTier || 0) > t) return; /* bu düzeyi olmayan çalışma da listelenir; dokununca kendi en yüksek düzeyine gider */
const grp = groups.find(g => g[1].includes(ex.id));
if(grp && !shownGroups.has(grp[0])){
shownGroups.add(grp[0]);
const lbl = document.createElement("button"); lbl.type = "button"; lbl.className = "exercise-group-label"; lbl.innerHTML = `${escHTML(grp[0])}<span class="egl-arrow" aria-hidden="true">›</span>`; lbl.setAttribute("aria-label", grp[0] + " bölümüne git"); const firstE = e; lbl.addEventListener("click", () => { const ex0 = exs[firstE]; const tt = Math.min(currentCombo().t, tierMax(ex0)); goToIndex(findSeqIndex(tt, firstE)); });   /* bölüm başlığı: dokununca o bölümün ilk çalışması */
row.appendChild(lbl);
}
const btn = document.createElement("button");
btn.className = "exercise-btn" + (e===currentCombo().e ? " active" : "");
btn.textContent = zaNavLabel(ex);
btn.addEventListener("click", ()=>{ zaGoEx(e, currentCombo().t); }); if(t > tierMax(ex)) btn.classList.add("dim"); row.appendChild(btn); }); row.scrollLeft = prevScroll; centerActiveChip(row); }
function formatTime(ms){
const totalMs = Math.max(0, ms);
const totalSec = Math.floor(totalMs/1000);
const m = String(Math.floor(totalSec/60)).padStart(2,"0");
const s = String(totalSec%60).padStart(2,"0");
const tenths = Math.floor((totalMs%1000)/100);
return `${m}:${s}.${tenths}`;
}

function tickTimer(){
if(timerPausedAt) return;
elapsedMs = Date.now() - timerStartedAt;
document.getElementById("timerDisplay").textContent = formatTime(elapsedMs);
try{ ptTick(); }catch(e){}   /* İleriye Dönük Bellek (Zaman) büyük resim kuralı */
}

/* KURAL (süre): yalnızca yetişkinin değerlendirdiği ara ekranlarda (ör. Gözünü Ayırma'da "Gözünü noktadan ayırdı mı?") kronometre durur; çocuk yeniden çalışmaya başlayınca kaldığı yerden devam eder */
let timerPausedAt = 0;
function setTimerPaused(on){ if(!timerRunning){ timerPausedAt = 0; return; } const disp = document.getElementById("timerDisplay"); if(on && !timerPausedAt){ elapsedMs = Date.now() - timerStartedAt; timerPausedAt = Date.now(); clearInterval(timerInterval); disp.textContent = formatTime(elapsedMs); disp.classList.add("paused"); clearInterval(window.__pausePoll); window.__pausePoll = setInterval(() => { if(!timerPausedAt){ clearInterval(window.__pausePoll); return; } syncJudgePause(); }, 150); } else if(!on && timerPausedAt){ timerStartedAt += Date.now() - timerPausedAt; timerPausedAt = 0; clearInterval(timerInterval); timerInterval = setInterval(tickTimer, 100); disp.classList.remove("paused"); } }
function syncJudgePause(){ try{ const st = mtState; setTimerPaused(!!(timerRunning && ((st && st.kind === "fix" && st.phase === "judge") || document.hidden))); }catch(e){} }
/* KURAL (arka plan): uygulama arka plana geçince (ekran kilidi, başka uygulama, gelen arama) çalışan kronometre durur ve konuşma kesilir; geri dönülünce süre kaldığı yerden devam eder — arka planda geçen süre sonuca eklenmez */
document.addEventListener("visibilitychange", () => { try{ if(document.hidden){ try{ window.__zaCancelN = (window.__zaCancelN || 0) + 1; speechSynthesis.cancel(); }catch(e){} } syncJudgePause(); }catch(e){} });
let recallHideTimeout = null;
/* KURAL (Rakam Dizisi art arda dizi, 2026-11-17): Rakam Dizisi tek gösterimde bitmez — Başlangıç'ta 4, Orta'da 6, Zor'da 8 dizi art arda gelir (okul öncesi ve okul sonrası; dizinin rakam sayısı düzeyin eskisi gibi). Her dizi 5 sn görünür, sonra kapanır; çocuk söyler, yetişkin Kontrol listesinde doğruları işaretler ve "Sonraki dizi"ye basar — dizinin bütün rakamları işaretlenince sonraki dizi kendiliğinden gelir. Doğru hatırlanan sayısı bütün dizilerin toplamıdır; başarı eşiği de bütün dizilerdeki rakam toplamına göredir (%80 başarılı, yarıdan az düşük). Son dizi kapanmadan durdurulan çalışma kaydedilmez. Ardışık iki dizi aynı olmaz. Önceden tek dizi gösterilip çalışma bitiyor, her dizi için yeniden Kaydet/Karıştır gerekiyordu */
const DS_SEQS = [4, 6, 8];
let DS_SHOW_MS = 5000, dsRun = null;
/* KURAL (art arda üç liste, 2026-11-18): Kelime Listesi Hatırlama ve Özellik ve Varlık Tekrarları tek listede bitmez — her zorluk düzeyinde ve her aşamada ÜÇ liste art arda gelir (okul öncesi ve okul sonrası; listenin kelime sayısı düzeyin eskisi gibi). Liste Başlangıç'ta 7, Orta'da 9, Zor'da 11 saniye görünür (önceden 8 / 12 / 16), sonra kapanır; çocuk söyler, yetişkin Kontrol listesinde doğruları işaretler ve "Sonraki liste"ye basar — listenin hepsi işaretlenince sonraki liste kendiliğinden gelir. Dinleyerek aşamasında her listeyi uygulama okur. Üç listede aynı kelime / öbek iki kez gelmez. Doğru hatırlanan sayısı üç listenin toplamıdır; başarı eşiği de toplam üzerinden (%80 başarılı, yarıdan az düşük). Son liste kapanmadan durdurulan çalışma kaydedilmez. Düzen Rakam Dizisi'ndeki art arda dizi düzeninin aynısıdır */
const LIST_RUN_IDS = ["word-list-recall", "sentence-repeat"], LIST_RUNS = 3, LIST_SHOW_MS = [7000, 9000, 11000];
/* KURAL (Şekil Hatırlama üç set, 2026-11-18; kullanıcı kararı): Şekil Hatırlama tek tahtada bitmez — her zorluk düzeyinde ve her aşamada ÜÇ set art arda gelir (okul öncesi ve okul sonrası). Set düzeyin süresi kadar görünür (8 / 12 / 16 sn), kapanır; çocuk söyler, yetişkin Kontrol listesinde doğruları işaretler ve "Sonraki set"e basar — setin hepsi işaretlenince sonraki set kendiliğinden gelir. Üç set birbirinden farklıdır. Doğru hatırlanan sayısı üç setin toplamıdır; başarı eşiği de toplam üzerinden. Son set kapanmadan durdurulan çalışma kaydedilmez. Düzen art arda üç liste düzeninin aynısıdır */
/* KURAL (Renk Hatırlama üç set, 2026-11-18; kullanıcı kararı): Renk Hatırlama da her zorluk düzeyinde ve her aşamada ÜÇ set hâlinde oynanır (okul öncesi ve okul sonrası); düzen Şekil Hatırlama üç set kuralının aynısıdır ("Set k / 3 · Renklere bakın…", "Sonraki set", son sette "Bitir ✓"; toplam puan; yarım durdurma kaydedilmez). Üç sette renk takımı birbirinden farklıdır (yalnız sırası değişmiş aynı renkler ayrı set sayılmaz). Konum Hatırlama da 2026-11-19'da üç sete geçti (Konum Hatırlama üç set kuralı) */
/* KURAL (Konum Hatırlama üç set, 2026-11-19; kullanıcı kararı): Konum Hatırlama da her zorluk düzeyinde ve her aşamada ÜÇ set hâlinde oynanır (okul öncesi ve okul sonrası); düzen Şekil ve Renk Hatırlama'nınkiyle aynıdır ("Set k / 3 · Dairelere bakın…", "Sonraki set", son sette "Bitir ✓"; toplam puan; yarım durdurma kaydedilmez). Her set kapanınca daireler boş hâliyle yerinde kalır, çocuk gösterir (Konum Hatırlama göstererek kuralı); üç setin dolu daire düzeni birbirinden farklıdır. Puan ve başarı eşiği üç setin dolu dairelerinin toplamına göredir. Daire satırları dikeyde 44 px'in altına inmez; küçük dikey ekranda set çubuğu ya da Kontrol listesi başlığı ekranın altında kalıyorsa sayfa kendiliğinden kayar (çalışırken elle kaydırma kapalıdır), kayınca tahta boy değiştirmez; sıfırlamada sayfa başa döner */
const SET_RUN_IDS = ["shape-recall", "color-recall"], SET_RUNS = 3;
/* KURAL (set 5 – 6 – 7 saniye görünür, 2026-12-24 a; kullanıcı — "Renk Hatırlama'da Zor aşamada 16 saniye yalnız dört renk karta bakmakla geçiyor"): Renk Hatırlama ve Şekil Hatırlama'da (2026-12-24 b'de kaldırılana dek Konum Hatırlama'da da) her set Başlangıç'ta 5, Orta'da 6, Zor'da 7 saniye görünür (önce 8 / 12 / 16), okul öncesi ve okul sonrasında aynı; yönergedeki süre de buradan yazılır */
const SET_SHOW_MS = [5000, 6000, 7000];
function dsDigit(){ try{ return arBase(currentExercise().id) === "digit-span"; }catch(e){ return false; } }
function dsList(){ try{ return LIST_RUN_IDS.includes(currentExercise().id); }catch(e){ return false; } }
function dsSet(){ try{ return SET_RUN_IDS.includes(currentExercise().id); }catch(e){ return false; } }
function dsIs(){ return dsDigit() || dsList() || dsSet(); }
function dsCount(){ return dsList() ? LIST_RUNS : dsSet() ? SET_RUNS : DS_SEQS[Math.max(0, Math.min(2, currentCombo().t))]; }
function dsShowMs(){ return dsList() ? LIST_SHOW_MS[Math.max(0, Math.min(2, currentCombo().t))] : dsSet() ? SET_SHOW_MS[Math.max(0, Math.min(2, currentCombo().t))] : DS_SHOW_MS; }
function dsNoun(){ return dsList() ? "liste" : dsSet() ? "set" : "dizi"; }
function dsStart(){ const ex = currentExercise(), { rows, cols } = currentTier(), N = dsCount(), seqs = [currentGrid], key = (g) => { const a = g.map(x => x.number != null ? x.number : ex.attrs.map(q => x[q]).join("/")); return (ex.id === "color-recall" ? a.slice().sort() : a).join(dsSet() ? "," : ""); };   /* Renk Hatırlama üç set kuralı: renk takımı karşılaştırılır (sıra önemsiz) */
  if(dsList()){ const val = (x) => x.word || x.phrase, used = new Set(currentGrid.map(val)), n = currentGrid.length; let pool = shuffleArray(ex.uniqueFrom().filter(w => !used.has(w)));   /* üç listede aynı kelime / öbek iki kez gelmez */
    while(seqs.length < N){ if(pool.length < n) pool = pool.concat(shuffleArray(ex.uniqueFrom().filter(w => !pool.includes(w)))); seqs.push(pool.splice(0, n).map(w => ex.itemFrom(w))); } }
  else while(seqs.length < N){ let g = generateGrid(ex, rows, cols), k = 0; while(k++ < 30 && (dsSet() ? seqs.some(q => key(q) === key(g)) : key(g) === key(seqs[seqs.length - 1]))) g = generateGrid(ex, rows, cols); seqs.push(g); }   /* setler birbirinden farklı; dizilerde ardışık iki dizi aynı olmaz */
  dsRun = { seqs, k:0, base:0, hidden:false }; }
/* listeyi / diziyi sunar: görünür aşamada süre dolunca kapanır; Dinleyerek aşamasında uygulama okur, okuma bitince kapanır */
function recallPresent(){ clearTimeout(recallHideTimeout); (window._rlTs || []).forEach(clearTimeout); window._rlTs = []; const sp = (window.__wmSpeed || 1);
  if(recallListen()){ const words = recallWords(); words.forEach((w, k) => window._rlTs.push(setTimeout(() => { if(timerRunning) sayTask(w); }, 300 + k * 1400 * sp))); recallHideTimeout = setTimeout(hideRecallItems, (300 + words.length * 1400) * sp); }
  else recallHideTimeout = setTimeout(hideRecallItems, dsIs() ? dsShowMs() * sp : currentTier().studyDurationMs); }
function dsBar(){ const board = document.getElementById("board"); let el = document.getElementById("dsBar");
  if(board){ board.classList.toggle("ds-res", dsIs()); board.classList.toggle("ds-live", !!(dsIs() && dsRun && timerRunning)); }   /* yatayda çubuğun yeri ayrılır kuralı */
  if(!board || !dsIs() || !dsRun || !timerRunning){ if(el) el.remove(); return; }
  if(!el){ el = document.createElement("div"); el.id = "dsBar"; el.className = "ds-bar"; board.insertAdjacentElement("afterend", el); }
  const N = dsRun.seqs.length, last = dsRun.k >= N - 1;
  const nm = dsNoun(), Nm = nm[0].toLocaleUpperCase("tr-TR") + nm.slice(1), look = dsDigit() ? (currentExercise().id === "ar-span" ? "Harflere bakın…" : "Rakamlara bakın…") : dsSet() ? (currentExercise().id === "color-recall" ? "Renklere bakın…" : currentExercise().id === "position-recall" ? "Dairelere bakın…" : "Şekillere bakın…") : recallListen() ? "Dinleyin…" : currentExercise().id === "sentence-repeat" ? "Öbeklere bakın…" : "Kelimelere bakın…";
  const spk = (dsDigit() && !recallListen()) ? `<button type="button" class="ds-spk" data-dssay="1" aria-label="Diziyi dinlet">🔊</button>` : "";   /* dizi hoparlörü kuralı: Harf Dizisi ve Sayı Dizisi'nde dizi görünürken çubukta 🔊 */
  el.innerHTML = `<span class="ds-n">${Nm} <b>${dsRun.k + 1}</b> / ${N}</span>` + (!dsRun.hidden ? spk + `<span class="ds-look">${look}</span>` : last ? `<button type="button" class="ds-btn" data-dsend="1">Bitir ✓</button>` : `<button type="button" class="ds-btn" data-dsnext="1">Sonraki ${nm} ▶</button>`); }
/* dizi hoparlörü kuralı: çubuktaki 🔊 görünen harfleri / rakamları sırayla okur; dizi okuma bitene kadar (bitince 1,5 sn daha) açık kalır, okuma yarıda kalsa da kapanır */
function dsOku(){ if(!timerRunning || !dsIs() || !dsRun || dsRun.hidden) return; const k0 = dsRun.k, W = [].concat(...(currentGrid || [])).map(x => x && x.number != null ? String(x.number) : "").filter(Boolean); if(!W.length) return;
  const kapat = (ms) => { clearTimeout(recallHideTimeout); recallHideTimeout = setTimeout(() => { if(dsRun && dsRun.k === k0 && !dsRun.hidden) hideRecallItems(); }, ms); };
  kapat(W.length * 2600 + 3000); zaListeOku(W, { ok: () => timerRunning && dsRun && dsRun.k === k0 && !dsRun.hidden, done: () => kapat(1500) }); }
function dsNext(){ if(!timerRunning || !dsIs() || !dsRun || !dsRun.hidden || dsRun.k >= dsRun.seqs.length - 1) return; clearTimeout(_rcDoneT);
  dsRun.k++; dsRun.hidden = false; currentGrid = dsRun.seqs[dsRun.k]; removeRecallChecklist(); renderBoard(); dsBar();
  recallPresent(); if(posShow()) [0, 120, 420].forEach(ms => setTimeout(posBarSee, ms)); }
document.addEventListener("click", (ev) => { try{ if(ev.target.closest("#dsBar [data-dssay]")) dsOku(); else if(ev.target.closest("#dsBar [data-dsnext]")) dsNext(); else if(ev.target.closest("#dsBar [data-dsend]") && timerRunning){ window._manualStop = true; stopTimer(); } }catch(e){ console.error(e); } });

function recallListen(){ try{ const st = currentExercise().stages[currentStageIndex]; return !!(currentExercise().isRecall && st && st.listen); }catch(e){ return false; } }
function recallWords(){ return [].concat(...currentGrid).map(x => x && (x.word || x.phrase)).filter(Boolean); }
function applyRecallListen(){
const board = document.getElementById("board");
if(!recallListen()) return;
board.querySelectorAll(".cell").forEach(c => { c.innerHTML = `<div class="recall-hidden">🔊</div>`; });
}
const RC_TXT_IDS = ["word-list-recall", "sentence-repeat"];
function rcTxtIs(){ try{ return RC_TXT_IDS.includes(currentExercise().id); }catch(e){ return false; } }
function rcBoardOff(){ const b = document.getElementById("board"); if(!b) return; b.innerHTML = ""; b.classList.add("rc-board-off"); }
/* KURAL (hatırlama sayfası, 2026-11-18): açılan Kontrol listesi ekranın altına taşarsa resimli/şekilli kutular küçülür (en çok 72 px'ten 36 px'e kadar; yatay alçak ekranda en çok 64 px); kutular kare, yazılı liste kendi düzeniyle sığar */
function rcFit(box){ try{ if(!box || !box.open) return; const g = box.querySelector(".rc-grid"); if(!g) return; const over = () => box.getBoundingClientRect().bottom > window.innerHeight - 4; box.classList.remove("rc-tight");
  if(posShow() && over()){ const bd = document.getElementById("board"); if(bd && bd.classList.contains("pos-blank") && !bd.classList.contains("rc-board-off")){ g.style.removeProperty("--rc-max"); const r = box.getBoundingClientRect(), y = Math.max(0, Math.min(r.top - 8, r.bottom - (window.innerHeight - 8))); if(y > 0){ try{ pageScroller().scrollBy({ top: y, behavior: "instant" }); }catch(e){ pageScroller().scrollBy(0, y); } } } }   /* Konum Hatırlama göstererek kuralı: liste boş tahtanın altındadır — kutular küçültülmeden önce sayfa kayar */
  const pic = !g.classList.contains("rc-txt"), shrink = (a, b) => { for(let s = a; s >= b; s -= 4){ g.style.setProperty("--rc-max", s + "px"); if(!over()) break; } };
  if(pic){ g.style.removeProperty("--rc-max"); if(over()) shrink(72, 48); }   /* resimli kutular önce 48 px'e kadar küçülür (rahat dokunma alanı) */
  /* KURAL (açılan liste görünür, 2026-11-18): Kontrol listesi açıldığında ya da işaretlenince alt kenarı ekranın altında kalıyorsa sayfa kendiliğinden kayar, liste bütünüyle görünür (küçük ekranda uzun yönerge + liste çubuğu listeyi aşağı itiyordu) */
  if(over()) box.classList.add("rc-tight");   /* yine sığmıyorsa: açıklama satırı gizlenir, yazılı kutular alçalır */
  if(pic && over()) shrink(44, 36);   /* resimli kutular ancak bundan sonra 36 px'e kadar küçülür */
  if(over()){ const d = box.getBoundingClientRect().bottom - (window.innerHeight - 8), bar = document.getElementById("dsBar"), top = (bar && timerRunning ? bar : box).getBoundingClientRect().top; pageScroller().scrollBy(0, Math.max(0, Math.min(d, top - 8))); } }catch(e){} }   /* liste çubuğu (Sonraki liste) da görünür kalır */
window.addEventListener("resize", () => setTimeout(() => { try{ rcFit(document.getElementById("recallCheck")); }catch(e){} }, zaRotD(120)));
function hideRecallItems(){
const board = document.getElementById("board");
if(!board) return;
/* KURAL (Rakam Dizisi kapanınca, 2026-11-16): rakamlar kapanınca ortada "kapalı göz" kutuları gösterilmez — tahta gizlenir, yalnız dokununca açılan Kontrol listesi kalır (yeni sayfada ya da yeniden Başlat'ta tahta geri gelir) */
if(dsIs()){ const pos = posShow(); if(pos) posBlankBoard(); else { board.innerHTML = ""; board.classList.add("rc-board-off"); }   /* Konum Hatırlama üç set kuralı: set kapanınca daireler boş hâliyle kalır */ if(dsRun){ dsRun.hidden = true; dsRun.base = currentErrorCount; } showLevelFlash(pos ? "Şimdi göster!" : "Şimdi hatırlamaya çalışın!", "up"); try{ renderRecallChecklist(); }catch(e){ console.error(e); } try{ dsBar(); }catch(e){} if(pos){ try{ runFocusFit(); }catch(e){} posBarSee(); [120, 420].forEach(ms => setTimeout(posBarSee, ms)); } return; }   /* art arda dizi / liste: sayaç önceki listelerin üstüne eklenir */
/* KURAL (hatırlama sayfası, 2026-11-18): bütün hatırlama çalışmalarında (Kelime Listesi Hatırlama, Cümle/Öbek Tekrarı, Şekil, Renk ve Konum Hatırlama) öğeler kapanınca ortada "kapalı göz" kutuları gösterilmez — Rakam Dizisi gibi tahta gizlenir, Kontrol listesi hemen süre çubuğunun altına gelir (Dinleyerek aşamasında da, okuma bitince) ve açılınca ekrana sığar. Önceden dikeyde boş kutular listeyi ekranın altına itiyor, yatayda tahta ince bir şeride dönüyordu */
if(posShow()){ posBlankBoard(); showLevelFlash("Şimdi göster!", "up"); } else { rcBoardOff(); showLevelFlash("Şimdi hatırlamaya çalışın!", "up"); }
try{ renderRecallChecklist(); }catch(e){ console.error(e); }
if(posShow()){ try{ runFocusFit(); }catch(e){} posBarSee(); }   /* boş tahta, altındaki liste başlığına yer bırakır */
}
/* KURAL (Konum Hatırlama göstererek, 2026-11-19; kullanıcı kararı): dairelerin adı olmadığı için çocuk hangilerinin dolu olduğunu SÖYLEYEMEZ — gösterir. Daireler kapanınca tahta gizlenmez, bütün daireler BOŞ hâliyle yerinde kalır; çocuk dolu olanların yerini parmağıyla gösterir, yetişkin Kontrol listesinde doğru gösterilenleri işaretler. Yönerge "söyle" demez, "parmağınla göster" der (Sırayla aşamasında "soldan sağa sırayla göster"). Kontrol listesi boş tahtayla aynı dizilimde çizilir (yatayda tahta kaç sütunsa liste de o kadar). Yatay alçak ekranda Kontrol listesi açılınca boş tahta listeye yer açmak için gizlenir, liste kapanınca geri gelir. Hatırlama sayfası kuralının (kapanınca tahta gizlenir) tek istisnasıdır */
function posShow(){ try{ return currentExercise().id === "position-recall"; }catch(e){ return false; } }
let posCols = 0;   /* boş tahtanın ekrandaki sütun sayısı: Kontrol listesi aynı dizilimle çizilir (yatayda tahta 2 × 6 dizilirken liste 3 × 4 kalmasın) */
function posBlankBoard(){ const b = document.getElementById("board"); if(!b) return; b.classList.remove("rc-board-off"); b.classList.add("pos-blank"); const cs = [...b.querySelectorAll(":scope > .cell")]; cs.forEach(c => { c.innerHTML = litCircleHTML(false, ""); });
  try{ const t0 = cs.length ? Math.round(cs[0].getBoundingClientRect().top) : 0; posCols = cs.filter(c => Math.abs(Math.round(c.getBoundingClientRect().top) - t0) <= 2).length; }catch(e){ posCols = 0; } }
/* Konum Hatırlama üç set kuralı: küçük dikey ekranda set çubuğu ("Set 1 / 3", "Sonraki set") ya da kapalı Kontrol listesi başlığı ekranın altında kalıyorsa sayfa kendiliğinden kayar — çalışırken elle kaydırma kapalıdır, bu yüzden çubuğa başka yoldan ulaşılamaz. Kayma en çok tahtanın üst kenarı ekranın üstüne gelene kadardır (daireler hep görünür) */
function posBarSee(){ try{ if(!posShow() || !timerRunning || !document.documentElement.classList.contains("run-focus")) return; const bd = document.getElementById("board"), bar = document.getElementById("dsBar"), rc = document.getElementById("recallCheck"); if(!bd || bd.classList.contains("rc-board-off") || !(bar || rc)) return;
  const low = Math.max(bar ? bar.getBoundingClientRect().bottom : 0, rc && !rc.open ? rc.getBoundingClientRect().bottom : 0), y = Math.max(0, Math.min(low - (window.innerHeight - 8), bd.getBoundingClientRect().top - 8)); if(y > 0.5) pageScroller().scrollBy(0, Math.ceil(y)); }catch(e){} }
function posBoardSync(box){ try{ if(!posShow()) return; const b = document.getElementById("board"); if(!b || !b.classList.contains("pos-blank")) return; b.classList.toggle("rc-board-off", !!(box && box.open && landscapeMQ.matches && window.innerHeight <= 520)); }catch(e){} }
let recallChecked = {};
function recallTargets(){ const ex = currentExercise(); return currentGrid.map((it, i) => ({ it, i })).filter(x => ex.id === "position-recall" ? x.it.lit : true); }
function removeRecallChecklist(){ const el = document.getElementById("recallCheck"); if(el) el.remove(); recallChecked = {}; }
function renderRecallChecklist(){
const ex = currentExercise(); if(!ex.isRecall) return;
const board = document.getElementById("board"); let box = document.getElementById("recallCheck");
if(!box){ box = document.createElement("details"); box.id = "recallCheck"; box.className = "rc-box"; (document.getElementById("dsBar") || board).insertAdjacentElement("afterend", box); } box.classList.add("rc-fitbox"); if(!box.dataset.fitOn){ box.dataset.fitOn = "1"; box.addEventListener("toggle", () => { posBoardSync(box); if(posShow()) try{ runFocusFit(); }catch(e){} rcFit(box); try{ const hn = document.getElementById("saveHint"); if(hn && hn.style.display !== "none"){ zaHintYer(hn); requestAnimationFrame(() => zaHintYer(hn)); } }catch(e){} });   /* bitiş bildirimi Kaydet düğmesini örtmez kuralı: liste açılınca bildirim listenin üstünden çekilir */ }
const ordered = /sırayla|Sırayla|soldan sağa/.test(ex.stages[stIx()].label + " " + ((INSTR_SHORT[ex.id] || [])[stIx()] ? INSTR_SHORT[ex.id][stIx()]() : ""));
const cols = currentTier().cols, isPos = ex.id === "position-recall";
const targets = recallTargets(), orderOf = {}; targets.forEach((x, k) => { orderOf[x.i] = arBase(ex.id) === "digit-span" ? (x.i % cols) + 1 : k + 1; });
const n = Object.keys(recallChecked).filter(k => recallChecked[k]).length;
const cell = (it, i) => { const tgt = orderOf[i] != null, on = !!recallChecked[i];
return `<button type="button" class="rc-cell${tgt ? "" : " off"}${on ? " on" : ""}" ${tgt ? `data-rc="${i}"` : "disabled"}>${ex.renderItem(it)}${ordered && tgt ? `<span class="rc-num">${orderOf[i]}</span>` : ""}${on ? `<span class="rc-ok">✓</span>` : ""}</button>`; };
const grid = isPos ? currentGrid.map(cell).join("") : targets.map(x => cell(x.it, x.i)).join("");
/* KURAL (hatırlama sayfası, 2026-11-18): yazılı listede Kontrol listesi kare kutulu tek sütun olmaz — kelimeler dikeyde 3, yatayda 5 sütuna; öbekler dikeyde 2, yatayda 4 sütuna dengeli satırlarla dizilir; kutular alçak, yazı büyük (dikeyde 5 – 9 kelime ekrana sığar). Önceden tek sütunda 334 px'lik kare kutular listeyi ekranın çok altına taşıyordu */
const txtL = rcTxtIs(), phr = ex.id === "sentence-repeat", maxC = landscapeMQ.matches ? (phr ? 4 : 5) : (phr ? 2 : 3), nT = targets.length, rcCols = txtL ? Math.max(1, Math.ceil(nT / Math.ceil(nT / maxC))) : (isPos ? (posCols || cols) : (landscapeMQ.matches && nT <= 8) ? nT : Math.min(cols, 6));   /* yatayda en çok 8 şekil / renk tek satıra dizilir (alçak ekranda liste sığar, kutular küçülmez) */
box.innerHTML = `<summary>Kontrol listesi <span class="rc-cnt">${n}/${targets.length}</span><span class="rc-hint">yetişkin için · çocuk cevap verdikten sonra açın</span></summary>
<div class="rc-note">${ordered ? "Sırası doğru olarak söylediklerine dokunun (numara doğru sırayı gösterir)." : isPos ? "Çocuğun parmağıyla doğru gösterdiği dolu dairelere dokunun." : "Çocuğun hatırladıklarına dokunun."} Sayaç kendiliğinden güncellenir.</div>
<div class="rc-grid${txtL ? " rc-txt" + (phr ? " rc-phr" : "") : ""}" style="--rc-cols:${rcCols};grid-template-columns:repeat(${rcCols}, minmax(0, var(--rc-max, 1fr)))">${grid}</div>`;
rcFit(box);
}
document.addEventListener("click", (ev) => {
const b = ev.target.closest("#recallCheck [data-rc]"); if(!b) return;
const i = b.dataset.rc; recallChecked[i] = !recallChecked[i];
setErrorCount((dsIs() && dsRun ? dsRun.base : 0) + Object.keys(recallChecked).filter(k => recallChecked[k]).length);   /* art arda dizi kuralı: sayaç önceki dizilerin üstüne eklenir */
const open = document.getElementById("recallCheck").open; renderRecallChecklist(); document.getElementById("recallCheck").open = open;
recallAutoFinish();
});
/* KURAL (kontrol listesi tamamlanınca, 2026-11-17): hatırlama çalışmalarında Kontrol listesindeki öğelerin hepsi işaretlenince çalışma takılı kalmaz — 1,2 sn sonra (yanlış dokunuş geri alınabilsin diye) süre kendiliğinden durur, sonuç kaydedilir ve düzey geçişi işler. Hepsi işaretli değilse yetişkin Bitir'e basar (eskisi gibi). Ödev oturumunda ve oyunda kendiliğinden kayıt yapılmaz */
let _rcDoneT = 0;
function recallCheckedN(){ return Object.keys(recallChecked).filter(k => recallChecked[k]).length; }
function recallAutoFinish(){ clearTimeout(_rcDoneT); try{ const n = recallTargets().length; if(!timerRunning || !n || recallCheckedN() < n || gameMode) return;
if(dsIs() && dsRun && dsRun.k < dsRun.seqs.length - 1){ _rcDoneT = setTimeout(() => { try{ if(timerRunning && dsRun && recallCheckedN() >= recallTargets().length) dsNext(); }catch(e){ console.error(e); } }, 1200); return; }   /* art arda dizi kuralı: dizi tamamlanınca sonraki dizi gelir; yalnız son dizide çalışma biter */
_rcDoneT = setTimeout(() => { try{ if(!timerRunning || !currentExercise().isRecall || recallCheckedN() < recallTargets().length) return; stopTimer();
if(!hwRun && (currentPlayerName || "").trim()){ const hint = document.getElementById("saveHint"); document.getElementById("saveResultBtn").style.display = "none"; if(hint){ hint.style.display = "none"; hint.classList.remove("warn"); } /* KURAL (kendiliğinden kaydedende Kaydet kartı yok, 2026-12-09 i): kontrol listesi tamamlanınca da ara kart çıkmaz; sonuç doğrudan kaydedilir */ setTimeout(() => { try{ confirmSaveResult(); }catch(e){ console.error(e); } }, 450); } }catch(e){ console.error(e); } }, 1200); }catch(e){} }

setInterval(() => { try{ ensureInteractiveStop(); }catch(e){} }, 400);
/* KURAL (yaşam döngüsü, 2026-11-09): sayfa olayları tek yerden geçer — ZA_LIFE.freshAttempt (yeni deneme), ZA_LIFE.rebuild/clear/resetBoard (sıfırlama ve yarım kalan deneme), ZA_LIFE.leave (sayfadan/oyundan çıkış), ZA_LIFE.afterRender (sayfa çizildi). Çalışma türüne özel sıfırlama kuralları yalnız bu tabloda yazılır; startTimer, stopTimer, resetTimer ve gezinti fonksiyonları buraya çağrı yapar. Yeni bir çalışma türü eklenirken sıfırlaması buraya eklenir (mühendislik borcu 2. adım) */
/* KURAL (yatay çubuk sığdırma, 2026-11-09): telefon yatayında üst çubuk ekrana sığmazsa önce hata etiketi ("Hata sayısı") gizlenir, yine sığmazsa Önceki/Sonraki yalnız okla gösterilir; hiçbir düğme kesilmez. Ölçüm gerçek yazı tipiyle yapılır (yazı tipi yüklenince, ekran dönünce, sayfa çizilince, Başlat/Bitir'de yinelenir). Önceden iPhone'da gerçek yazı tipi daha geniş olduğu için Sonraki düğmesinin ucu kesiliyordu */
function zaFitLsBar(){ try{ const bar = document.querySelector(".ls-bar"); if(!bar) return; bar.classList.remove("t1", "t2", "t3"); if(typeof zaL5 === "function" && zaL5()) return; if(!(window.matchMedia && matchMedia("(orientation: landscape) and (max-height: 520px)").matches)) return; const host = bar.parentElement; if(!host) return; const over = () => { const hr = host.getBoundingClientRect(); const lim = Math.min(hr.right - (parseFloat(getComputedStyle(host).paddingRight) || 0), document.documentElement.clientWidth) + 0.5; let mx = 0; bar.querySelectorAll(":scope > *, button, .timer-display, .error-count").forEach(e => { if(getComputedStyle(e).display === "none") return; const r = e.getBoundingClientRect(); if(r.width) mx = Math.max(mx, r.right); }); return mx > lim; }; /* düğmeler kapsayıcısından taşabilir: her düğmenin sağ kenarı ölçülür */ if(over()){ bar.classList.add("t1"); if(over()){ bar.classList.add("t2"); if(over()) bar.classList.add("t3"); } } }catch(e){} } /* kademeler: t1 hata etiketi küçülür, t2 Önceki/Sonraki yalnız ok, t3 hata etiketi gizlenir — etiket, kendini anlatan oklardan önce korunur */
try{ window.addEventListener("resize", () => setTimeout(zaFitLsBar, zaRotD(60))); window.addEventListener("orientationchange", () => setTimeout(zaFitLsBar, zaRotD(250))); if(document.fonts && document.fonts.ready) document.fonts.ready.then(() => setTimeout(zaFitLsBar, 30)); const __lb = document.querySelector(".ls-bar"); if(__lb && window.MutationObserver){ let __lt = null; new MutationObserver((ms) => { if(ms.every(m => m.target && m.target.closest ? m.target.closest(".timer-display") : (m.target.parentElement && m.target.parentElement.closest(".timer-display")))) return; clearTimeout(__lt); __lt = setTimeout(zaFitLsBar, 40); }).observe(__lb, { childList:true, subtree:true, characterData:true }); /* süre yazısı her 0,1 sn değişir: yeniden ölçüm tetiklemez */ } }catch(e){}
/* KURAL (yazı tipi sonrası yerleşim, 2026-11-09): yazı tipi geç yüklenince ya da yönerge/üst çubuk yüksekliği değişince (yönerge iki satıra inince) tahtalar ekran dönmüş gibi yeniden ölçülür; tahta ekranın altına taşmaz. Önceden yerleşim yazı tipi yüklenmeden hesaplanıyor, iPhone'da yönerge iki satır olunca tahtanın altı ekran dışında kalıyordu */
(function(){ try{ let t = null; const kick = () => { clearTimeout(t); t = setTimeout(() => { try{ window.__zaRelayout = true; window.dispatchEvent(new Event("resize")); }finally{ window.__zaRelayout = false; } }, 120); }; if(document.fonts && document.fonts.ready) document.fonts.ready.then(kick); if(window.ResizeObserver){ const hs = new WeakMap(); const ro = new ResizeObserver((es) => { let ch = false; es.forEach(e => { const h = Math.round(e.contentRect.height); const p = hs.get(e.target); hs.set(e.target, h); if(p !== undefined && Math.abs(p - h) > 2) ch = true; }); if(ch) kick(); }); const go = () => { ["instructionBox", "exHead", "lsInstructionBox", "gameBar"].forEach(id => { const e = document.getElementById(id); if(e) ro.observe(e); }); const lb = document.querySelector(".ls-bar"); if(lb) ro.observe(lb); };   /* KURAL (tahta büyüyünce yeniden çizilmez, 2026-11-28; kullanıcı bildirimi — Zihni'nin Eşyaları'nda ilk resim iki kez geliyordu): yalnız tahtanın ÜSTÜNDEKİ satırların (başlık, yönerge, süre satırı, oyun şeridi) yüksekliği izlenir. Önceden bu satırların kabı (sayfanın tamamı) izleniyordu; tahtanın kendi boyu değişince (resim eklenince, büyütme uygulanınca) sayfa da uzadığı için tahta 0,3 sn sonra baştan çiziliyor, düşme / belirme canlandırması ikinci kez oynuyordu */ if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go(); } }catch(e){} })();
const ZA_LIFE = {
  /* etkileşimli, kendi deneme üreten tahtalar: yeni deneme kurulur (sıfırlama ve yarım kalan deneme) */
  rebuild(ex){ try{ if(ex.isMt){ mtClear(); currentGrid = mtBuild(); renderMtBoard(); return true; } if(ex.isRt){ rtClear(); currentGrid = rtBuild(); renderRtBoard(); return true; } if(ex.isChoice){ chClear(); currentGrid = chBuild(); renderChoiceBoard(); return true; } if(ex.isWm){ wmClearTimers(); currentGrid = wmBuild(); renderWmBoard(); return true; } }catch(e){ console.error(e); } return false; },
  /* aynı sayfada ilerleme işaretlerini temizleyen tahtalar */
  clear(ex){ try{
    if(ex.isSearch && searchState){ searchState = { answered:0, wrong:0, ans: currentGrid.map(() => null) }; renderSearchBoard(); }
    if(ex.isPlan && planState && currentGrid.length){ Object.assign(planState, { p:0, cur: currentGrid[0].start.map(x => Array.isArray(x) ? x.slice() : x), moves:0, extra:0, sel:null, done:false, firstMoveMs:[], probStart:null, solved:0, locked:false }); renderPlanBoard(); }
    if(ex.isTrail && trailState){ Object.assign(trailState, { next:0, wrong:0 }); renderTrailBoard(); }
    if(ex.isSort && sortState){ Object.assign(sortState, { idx:0, wrong:0, persev:0, locked:false, justChanged:false }); renderSortBoard(); }
    if(ex.isTouch){ document.querySelectorAll("#board .tap-mark").forEach(m => m.remove()); resetTouchState(); }
    /* KURAL (temiz başlangıç, 2026-11-08): Oluş Sırası'nda sıfırlama ve yeni deneme işaretleri (yeşil ✓, sıra numaraları) temizler; önceden aynı sayfada işaretler kalıyor, bütün satırlar dokunulmuş görünüyordu */
    if(ex.isSeqRows){ osProg = currentGrid.map(() => []); osProgGrid = currentGrid; renderOsBoard(); }
    if(ex.id === "group-say"){ gsReset(); renderBoard(); }   /* Hangileri Birlikte üç aşama kuralı: sıfırlama ilk aşamaya döner, yeşil kutular temizlenir */
  }catch(e){ console.error(e); } },
  resetBoard(ex){ this.rebuild(ex); this.clear(ex); },
  /* yeni deneme (süre 0'dan): hata sayısı 0'dan başlar; Oluş Sırası'nda eski işaret kaldıysa temizlenir */
  freshAttempt(ex){ currentErrorCount = 0; const ce0 = document.getElementById("errorCount"); if(ce0){ ce0.textContent = "0"; ce0.classList.remove("err-held"); } window.__zaHeldErr = null; try{ if(ex.isSeqRows && osProg.some(r => r && r.length)){ osProg = currentGrid.map(() => []); osProgGrid = currentGrid; renderOsBoard(); } }catch(e){} try{ if(ex.id === "group-say" && (gsSt.k || gsSt.done || Object.keys(gsSt.ok).length)){ gsReset(); renderBoard(); } }catch(e){} },
  /* etkinlikten/oyundan çıkış: konuşma susar, altyazı kapanır */
  leave(){ try{ zaStopSpeech(); }catch(e){} try{ zaAraGecis(); }catch(e){} },   /* ara geçişte arada bir bilgi kartı (kural: ara geçişlerde bilgi kartı) */
  /* sayfa çizildi: yönerge hoparlörü kurulur, yönerge (gerekiyorsa) okunur */
  afterRender(){ try{ zaSpeakGuard(); }catch(e){} try{ zaInstrSpk(); }catch(e){} try{ zaFitLsBar(); }catch(e){} } /* yönerge kendiliğinden okunmaz (KURAL yönerge elle, 2026-11-09) */
};
function startTimer(){ try{  if(window.__zaInstrActive && !timerRunning){ zaStopSpeech(); } /* Başlat yönerge okumasını durdurur (oyunda da) */ }catch(e){}  window.__zaStartAt = Date.now(); if(!(typeof gameMode !== "undefined" && gameMode) && !(currentPlayerName || "").trim() && document.getElementById("mainApp").style.display !== "none" && !window.__qaNoPlayerGuard){ try{ const row = document.getElementById("playerRow"); row.scrollIntoView({ behavior:"smooth", block:"center" }); row.classList.remove("attn"); void row.offsetWidth; row.classList.add("attn"); }catch(e){} showToast("Başlamadan önce kimin çalıştığını seçin", "err"); return; }
window._incomplete = false; setLsOpen(false);
if(elapsedMs < 50) ZA_LIFE.freshAttempt(currentExercise());
/* KURAL (sayaç sıfırdan başlar, 2026-11-18; kullanıcı kararı — "kendiliğinden sayaç Başlat'ta" kuralının yerine): dokunarak puanlanan sözel çalışmalarda da (Liste Öğrenme, Hikâye Hatırlama) sayaç Başlat'ta 0'dan başlar; "hepsi hatırlanmadı" sayısıyla BAŞLAMAZ. İlk dokunuştan sonra sayaç kendiliğinden "toplam − hatırlanan" olur (Liste Öğrenme'de yeni denemede yine 0'dan; Aşama 2'de bir bölüm ancak dokunulmaya başlanınca sayılır) */
/* KURAL: yeni başlayan çalışmada hata sayısı 0'dan başlar (başlamadan önce artırılmış sayı taşınmaz); arka plandan dönüşte sayı korunur */
timerStartedAt = Date.now() - elapsedMs;
timerInterval = setInterval(tickTimer, 100);
timerRunning = true; try{ document.documentElement.classList.add("za-running"); zaSessionRelayout(); }catch(e){};
try{ if(elapsedMs < 50 && typeof oralAutoRead === "function") oralAutoRead(); }catch(e){}   /* sözlü sorularda hoparlör ve kendiliğinden okuma kuralı: Başlat'ta ilk soru okunur (arka plandan dönüşte yeniden okunmaz) */
try{ if(ptActive() && (!ptRun || elapsedMs < 50)) ptBegin(); }catch(e){}   /* İleriye Dönük Bellek (Zaman) büyük resim kuralı: yeni denemede zaman noktaları baştan */
const btn = document.getElementById("timerBtn");
btn.textContent = "⏹ Bitir";
btn.classList.add("running");
document.getElementById("saveResultBtn").style.display = "none";
document.getElementById("saveHint").style.display = "none";
if(currentExercise().isMotion){
startEyeMotion();
}
if(currentExercise().isWm){ setTimeout(() => { try{ wmStart(); }catch(e){ console.error(e); } }, 250); }
if(currentExercise().isChoice){ setTimeout(() => { try{ chStart(); }catch(e){ console.error(e); } }, 250); }
if(currentExercise().isRt){ setTimeout(() => { try{ rtStart(); }catch(e){ console.error(e); } }, 250); }
if(currentExercise().isMt){ try{ zaOzTek(); }catch(e){} setTimeout(() => { try{ mtStart(); }catch(e){ console.error(e); } }, 250); }
if(planThinkOn()){ try{ plnStartLock(); }catch(e){} }
if(typeof gameMode !== "undefined" && gameMode){ sfx("go");   /* KURAL (oyun başında söz yok, 2026-11-28; kullanıcı isteği): Başlat'a basınca "Başla!", "Hadi!", "Şimdi!" gibi sözler söylenmez; yalnız başlama sesi çalar */ try{ renderGameWho(); }catch(e){} }
{ if(!landscapeMQ.matches){
const bd = document.getElementById("board");
bd.style.scrollMarginTop = "8px";
try{ document.documentElement.style.setProperty("--runpad", Math.round(window.innerHeight) + "px"); }catch(e){}
document.documentElement.classList.add("board-run"); document.documentElement.style.setProperty("--runpad", "0px"); runFocusOn();
 
} }
if(currentExercise().isRecall){
clearTimeout(recallHideTimeout);
if(dsIs()){ if(!dsRun || elapsedMs < 50) dsStart(); dsBar(); if(!dsRun.hidden) recallPresent(); if(posShow()) [150, 450, 800].forEach(ms => setTimeout(posBarSee, ms)); }   /* art arda dizi kuralı: her dizi 5 sn; art arda üç liste kuralı: liste 7 / 9 / 11 sn görünür, Dinleyerek aşamasında uygulama okur */
else recallPresent();
}
}

/* KURAL (yenilemede ekran oynamaz, 2026-12-06; kullanıcı bildirimi — "Yenileme basınca ekran küçülüp büyüyor; tüm oyunlarda bu duruma bak"): oyunlarda (dikey) tahta başlamadan önce sığdırma düzenindeyken ↺ ya da Bitir'e basılınca bu düzen kapatılıp yeniden açılmaz (yönerge, süre ve hata satırları büyüyüp küçülmez, tahta yerinden oynamaz); düzen yerinde kalır, ölçü yeniden hesaplanır */
/* yenilemede tahta yeniden çizilirken boyu bir an düşüp geri gelmesin: ↺ düğmesine basılınca (dikeyde) tahta 0,7 sn eski boyunda tutulur (yeni çizim daha büyükse hemen büyür); yatayda ve başka sıfırlamalarda (sayfa değişimi, kayıt) tutulmaz — sığdırma ölçüsünü bozmasın */
function zaBoardHold(){ try{ if(landscapeMQ.matches || (typeof zaL5 === "function" && zaL5())) return; const bd = document.getElementById("board"); if(!bd || !bd.offsetHeight) return; const cs = getComputedStyle(bd), ek = cs.boxSizing === "border-box" ? 0 : ["paddingTop", "paddingBottom", "borderTopWidth", "borderBottomWidth"].reduce((a, k) => a + (parseFloat(cs[k]) || 0), 0); bd.style.setProperty("--zaHold", (bd.getBoundingClientRect().height / (parseFloat(cs.zoom) || 1) - ek).toFixed(1) + "px"); bd.setAttribute("data-hold", "1"); clearTimeout(window.__zaHoldT); window.__zaHoldT = setTimeout(() => { bd.removeAttribute("data-hold"); }, 700); }catch(e){} }
function zaPreFitKeep(){ try{ return typeof gameMode !== "undefined" && gameMode && !landscapeMQ.matches && document.documentElement.classList.contains("run-focus"); }catch(e){ return false; } }
function stopTimer(){ window._lastStopAt = Date.now(); document.documentElement.classList.remove("board-run"); if(!zaPreFitKeep()) runFocusOff(); try{ if(typeof gameMode !== "undefined" && gameMode) setTimeout(() => { try{ zaGamePreFit(); }catch(e){} }, 60); }catch(e){}   /* oyunlarda tahta başlamadan önce de ekrana sığar kuralı: Bitir / sıfırlamadan sonra da aynı düzen */   // süre bitimi zamanlayıcısı, son durağın ödül ekranını atlamasın
clearInterval(timerInterval);
if(timerPausedAt){ timerPausedAt = 0; } try{ document.getElementById("timerDisplay").classList.remove("paused"); }catch(e){}
timerRunning = false; try{ document.documentElement.classList.remove("za-running"); zaSessionRelayout(); }catch(e){}; try{ if(landscapeMQ.matches) setTimeout(() => { try{ if(!timerRunning) window.dispatchEvent(new Event("resize")); }catch(e){} }, 180); }catch(e){}   /* yatay tahta boyu kuralı: bitince tahta odak dışı ölçüyle yeniden çizilir */
addTouchMissesOnStop();
try{ if(currentExercise().id === "group-say") gsFinalize(); }catch(e){}   /* Hangileri Birlikte üç aşama kuralı: son aşamada durdurulunca o aşama da kapanır, sayaç tamamlanır */
stopEyeMotion();
clearTimeout(recallHideTimeout); (window._rlTs || []).forEach(clearTimeout); window._rlTs = []; try{ dsBar(); }catch(e){} try{ ptHide(); }catch(e){}
const btn = document.getElementById("timerBtn");
btn.textContent = "▶ Başlat";
btn.classList.remove("running");
{ const manual = window._manualStop; window._manualStop = false; const hint = document.getElementById("saveHint"); window._incomplete = !!(manual && !gameMode && !pageComplete());
/* KURAL (oyunlarda Bitir, 2026-11-25): Zihin Adaları, Tüm Oyunlar ve Testler'de de Başlat'tan sonra Bitir (ve ↻) görünür — Aile/Uzman sayfasındaki gibi; oyun tamamlanmadan Bitir'e basılırsa yıldız/ödül verilmez, kayıt yapılmaz, tahta başa döner (▶ Başlat ile yeniden); testte yarım bırakılan oyun puana girmez, test sıradaki oyunla sürer */
const gmHalf = !!(manual && gameMode && !pageComplete()); window.__gmHalf = gmHalf;
if(gmHalf){ try{ ZA_LIFE.rebuild(currentExercise()); }catch(e){} elapsedMs = 0; try{ document.getElementById("timerDisplay").textContent = "00:00.0"; }catch(e){} currentErrorCount = 0; { const ce = document.getElementById("errorCount"); if(ce) ce.textContent = "0"; }
  if(typeof gameStop !== "undefined" && gameStop && gameStop.test){ setTimeout(() => { try{ zaTestSkip(); }catch(e){ console.error(e); } }, 250); } /* KURAL (durdurunca yazı çıkmaz, 2026-11-28; kullanıcı isteği): oyunda Bitir'e basınca "Oyun durduruldu — Başlat ile yeniden başlayabilirsin" yazısı çıkmaz (bütün oyunlarda); tahta başa döner, Başlat düğmesi zaten görünür */ }
/* KURAL (durdurunca okuma susar, 2026-11-23): çalışma elle durdurulunca (Bitir) ya da tamamlanmadan bittiğinde (süre dolması vb.) okunan hikâye/soru/yönerge hemen susar, sıradaki okumalar iptal edilir; yalnız son soru yanıtlanıp çalışma kendiliğinden tamamlanınca son geri bildirim sözü kesilmez */
try{ if(manual || !pageComplete()){ window._saySeqTok = (window._saySeqTok || 0) + 1; zaStopSpeech(); } }catch(e){}
if(window._incomplete){ document.getElementById("saveResultBtn").style.display = "none"; hint.style.display = "block"; zaHintSet(hint, "Çalışma tamamlanmadan durduruldu; bu sonuç kaydedilemez. ↻ ile yeniden başlatabilirsin."); hint.classList.add("warn");
  try{ const ex = currentExercise(); let rebuilt = false;   /* yarım kalan deneme tahtada asılı kalmasın: etkileşimli tahta başa döner */
    rebuilt = ZA_LIFE.rebuild(ex);
    if(rebuilt){ elapsedMs = 0; document.getElementById("timerDisplay").textContent = "00:00.0"; currentErrorCount = 0; const ce = document.getElementById("errorCount"); if(ce) ce.textContent = "0"; zaHintSet(hint, "Çalışma tamamlanmadan durduruldu; bu sonuç kaydedilmedi. ▶ Başlat ile baştan başlayabilirsin."); } }catch(e){} }
else if(elapsedMs > 300){ document.getElementById("saveResultBtn").style.display = "block"; hint.style.display = "block"; zaHintSet(hint, "Çalışmayı bitirdin — hata sayısını kontrol et ve kaydet."); hint.classList.remove("warn");
/* KURAL: hatayı uygulamanın kendisinin saydığı dokunmalı çalışmalar (seçmeli, arama, iz sürme, sıralama, plan, dokunma, tepki, bellek oyunları) tamamlanınca sonuç kendiliğinden kaydedilir; yetişkinin hata saydığı söylemeli çalışmalarda Kaydet düğmesi kalır */
const __exA = currentExercise(); if(!hwRun && !gameMode && autoSaveable(__exA) && pageComplete() && !window._autoSavePending){ if((currentPlayerName || "").trim()){ window._autoSavePending = true; document.getElementById("saveResultBtn").style.display = "none"; hint.style.display = "none"; /* KURAL (kendiliğinden kaydedende Kaydet kartı yok, 2026-12-09 i; kullanıcı bildirimi — dokunmalı oyunlarda "kaydet" kartı yarım saniye görünüp kayboluyordu): sonucu kendisi kaydeden çalışmalarda ve ödevlerde bitişte "Kaydet" kartı ve düğmesi hiç görünmez; sonuç doğrudan kaydedilir, ardından kayıt bildirimi çıkar */ setTimeout(() => { window._autoSavePending = false; try{ confirmSaveResult(); }catch(e){ console.error(e); } }, 450); } else { zaHintSet(hint, "Çalışma bitti — kaydetmek için yukarıdan kimin çalıştığını seçip Kaydet’e basın."); } }
if(hwRun && !gameMode){ if(perfIsAuto(currentExercise())){ document.getElementById("saveResultBtn").style.display = "none"; hint.style.display = "none"; } if(perfIsAuto(currentExercise())) setTimeout(() => { try{ confirmSaveResult(); }catch(e){ console.error(e); } }, 80); else zaHintSet(hint, "Ödevi bitirdin — hata sayısını kontrol et ve Kaydet'e bas."); } } }
/* KURAL (tüm çalışmalar, yeni eklenecekler dahil): çalışma tamamlanınca konfeti. Tek noktadan: süre durunca, yarım bırakılmadıysa. Oyun modunda ödül kartı kendi konfetisini atar. */
/* (kutlama artık kayıttan sonra: confirmSaveResult) */
if(!gameMode) requestAnimationFrame(() => { try{ const hn = document.getElementById("saveHint"), sv = document.getElementById("saveResultBtn"); const tg = (hn && getComputedStyle(hn).display !== "none") ? hn : sv; if(!tg || getComputedStyle(tg).display === "none") return; const bar = document.querySelector(".controls"); const barH = bar && getComputedStyle(bar).display !== "none" ? bar.getBoundingClientRect().height : 0; const r = tg.getBoundingClientRect(); if(r.bottom > window.innerHeight - barH - 8 || r.top < 0) pageScroller().scrollBy(0, r.bottom - (window.innerHeight - barH - 16)); }catch(e){} });
if(gameMode && !window.__gmHalf){ setTimeout(gameAfterStop, 400); } window.__gmHalf = false; if(gameMode){ try{ renderGameWho(); }catch(e){} try{ gmLevelRender(); }catch(e){} }
}

function resetTimer(){
try{ if(timerRunning){ window._saySeqTok = (window._saySeqTok || 0) + 1; zaStopSpeech(); } }catch(e){}   /* durdurunca okuma susar kuralı: çalışırken ↻ ile sıfırlanınca da okuma susar */
window._autoSavePending = false; timerPausedAt = 0; try{ document.getElementById("timerDisplay").classList.remove("paused"); }catch(e){}
document.documentElement.classList.remove("board-run"); if(!zaPreFitKeep()) runFocusOff(); try{ if(typeof gameMode !== "undefined" && gameMode) setTimeout(() => { try{ zaGamePreFit(); }catch(e){} }, 60); }catch(e){}   /* oyunlarda tahta başlamadan önce de ekrana sığar kuralı: Bitir / sıfırlamadan sonra da aynı düzen */
clearInterval(timerInterval);
timerRunning = false; try{ document.documentElement.classList.remove("za-running"); zaSessionRelayout(); }catch(e){}; try{ if(landscapeMQ.matches) setTimeout(() => { try{ if(!timerRunning) window.dispatchEvent(new Event("resize")); }catch(e){} }, 180); }catch(e){}   /* yatay tahta boyu kuralı: bitince tahta odak dışı ölçüyle yeniden çizilir */
stopEyeMotion();
clearTimeout(recallHideTimeout); (window._rlTs || []).forEach(clearTimeout); window._rlTs = []; try{ ptHide(); ptRun = null; }catch(e){}
if(currentExercise().isMotion){
positionMotionShape(0); try{ zaMotionFitPlan(); }catch(e){}
const fill = document.getElementById("motionProgressFill");
if(fill) fill.style.width = "0%";
}
if(currentExercise().isRecall){
dsRun = null; renderBoard(); try{ dsBar(); }catch(e){}   /* art arda dizi kuralı: sıfırlamada ilk diziden başlanır */
try{ if(posShow()){ const sc = pageScroller(); if(sc && sc.scrollTop > 0) sc.scrollTop = 0; } }catch(e){}   /* Konum Hatırlama üç set kuralı: çalışırken kendiliğinden kayan sayfa sıfırlamada başa döner */
}
elapsedMs = 0;
document.getElementById("timerDisplay").textContent = "00:00.0";
const btn = document.getElementById("timerBtn");
btn.textContent = "▶ Başlat";
btn.classList.remove("running");
currentErrorCount = 0;
const countEl = document.getElementById("errorCount");
if(countEl){ countEl.textContent = "0"; countEl.classList.remove("err-held"); } window.__zaHeldErr = null;
try{ if(gameMode) renderGameWho(); }catch(e){}
ZA_LIFE.resetBoard(currentExercise()); /* tür bazlı sıfırlama kuralları ZA_LIFE tablosunda */
document.getElementById("saveResultBtn").style.display = "none";
document.getElementById("saveHint").style.display = "none";
}

function confirmSaveResult(){ if(elapsedMs <= 300 || window._incomplete) return; { const __k = currentExercise().id + "|" + Math.round(timerStartedAt || 0) + "|" + Math.round(elapsedMs); if(window._lastSavedKey === __k) return; window._lastSavedKey = __k; }   /* KURAL: aynı çalışma iki kez kaydedilmez (kendiliğinden kayıt ile Kaydet düğmesi çakışsa da) */ if(!gameMode && !(currentPlayerName || "").trim()){ zaAlert("Kaydetmek için önce kimin çalıştığını seçin."); try{ const row = document.getElementById("playerRow"); row.scrollIntoView({ behavior:"smooth", block:"center" }); row.classList.remove("attn"); void row.offsetWidth; row.classList.add("attn"); }catch(e){} return; }
recordSession(elapsedMs, currentErrorCount); playSound("save"); if(!gameMode){ try{ finishCard(); }catch(e){} }   /* konfeti recordSession içinde bir kez */   /* KURAL: Zihni (bitiş kartı) ve konfeti kaydettikten sonra çıkar */
const __heldErr = currentErrorCount;   /* hata sayısı görünür kalır kuralı */
if(hwRun){ resetTimer(); zaHoldErr(__heldErr); setTimeout(() => { try{ showHwDone(); }catch(e){ console.error(e); } }, 120); return; }   /* ödev oturumu: otomatik düzey değişmez, sonuç paneli */
const __j = (!currentExercise().isMotion && !currentExercise().noAdaptive) ? sessionJudge(elapsedMs, currentErrorCount) : null;
if(__j && (appMode === "aile" || (appMode === "uzman" && expertAdaptiveEnabled))){
applyAdaptiveDifficulty(elapsedMs, currentErrorCount);
}
resetTimer();
if(__j && !gameMode && !currentExercise().isRecall) try{ catLevelSuggest(__j); }catch(e){}   /* hatırlama çalışmaları okul dönemi önerisini tetiklemez (uzun listelerde yarının altı olağandır) */
zaHoldErr(__heldErr);
}
/* KURAL (hata sayısı görünür kalır, 2026-11-16): dokunmatik çalışmalarda hata sayısı otomatik işlenmeye devam eder; çalışma bitip sonuç kendiliğinden kaydedildikten sonra (düzey kendiliğinden değişse de) hata sayacında son oyunun hata sayısı görünmeye devam eder — yeniden Başlat'a basılınca (0'dan başlar) ya da başka sayfaya geçilince (Önceki/Sonraki, Karıştır, alan, menü) silinir. Yeni denemenin sayımı her zaman 0'dan başlar (gösterilen sayı yalnız bilgi) */
function zaHoldErr(n){ try{ if(timerRunning) return; const ce = document.getElementById("errorCount"); if(!ce) return; ce.textContent = String(n || 0); ce.classList.add("err-held"); window.__zaHeldErr = { n: n || 0, key: (currentExercise() || {}).id + "|" + currentIndex }; }catch(e){} }
/* ===== Kategori düzeyi geçiş önerisi =====
   KURAL: okul sonrası Başlangıç'ta aynı kategoride art arda 2 kötü kayıt → "okul öncesine geçilsin mi?"; okul öncesi Zor'da art arda 2 başarılı kayıt → "okul sonrasına geçilsin mi?".
   Karar yetişkinde; "Hayır" denirse o kategoride 14 gün tekrar sorulmaz. Yalnız Bilişsel Etkinlik'te (çocuk tek başına oynarken sorulmaz). */
const CAT_STREAK_KEY = "wm_cat_streak_v1", CAT_SNOOZE_DAYS = 14;
function catStreakAll(){ try{ return JSON.parse(localStorage.getItem(CAT_STREAK_KEY) || "{}"); }catch(e){ return {}; } }
function catStreakSave(d){ try{ localStorage.setItem(CAT_STREAK_KEY, JSON.stringify(d)); }catch(e){} }
function catPlayerName(){ return (appMode === "aile" && typeof famProfile === "function") ? famProfile() : currentPlayerName; }
/* KURAL (kademe geçişi): okul öncesi ↔ okul sonrası geçişlerinde motive edici ifade kullanılır. İniş bir başarısızlık gibi anlatılmaz ("geri", "düştün", "başaramadın" yok);
   temeli sağlamlaştırma olarak anlatılır. Çıkışta kutlama (konfeti). Yetişkine geçiş anında, çocuğa o alanı bir sonraki açışında gösterilir. */
const CAT_CHEER = {
  up:   ["Süpersin! {alan} alanında bir üst basamağa geçtin 🌟", "Emeğinin karşılığını aldın! {alan} alanında yeni ve daha heyecanlı çalışmalar seni bekliyor 🚀", "Harika gidiyorsun! {alan} alanında artık okul çağı çalışmalarındasın 🎉", "Çok çalıştın, çok da başardın! {alan} alanında yeni bir maceraya hazırsın ⭐"],
  down: ["{alan} alanında temelleri sağlamlaştırıyoruz; her adım seni daha da güçlendirecek 💪", "En yüksek kuleler sağlam temellerle yükselir. {alan} alanında adım adım ilerliyoruz 🧱", "Biraz daha pratikle çok daha hızlı olacaksın. {alan} alanında yeni çalışmalar seni bekliyor 🌱", "Her usta işe temelden başlar. {alan} alanında birlikte güçleniyoruz ✨"]
};
const CAT_CHEER_ADULT = {
  up: "Tebrikler! {ad}, {alan} alanında Okul Sonrası çalışmalarına geçti. Yeni çalışmalar biraz daha zorlayıcı olabilir; ilk günlerde küçük hatalar olağandır.",
  down: "{ad}, {alan} alanında bir süre Okul Öncesi çalışmalarıyla ilerleyecek. Bu ara basamak, temeli sağlamlaştırıp daha emin adımlarla ilerlemesi içindir; diğer alanlar değişmez. Başarı geldikçe uygulama Okul Sonrası'nı yeniden önerecek."
};
function catCheerText(kind, catLabel, name){ const pool = CAT_CHEER[kind] || []; return (pool[Math.floor(Math.random() * pool.length)] || "").replace("{alan}", catLabel).replace("{ad}", name || ""); }
function catCheerAdult(kind, catLabel, name){ return (CAT_CHEER_ADULT[kind] || "").replace("{alan}", catLabel).replace("{ad}", name || "Çocuk"); }
const CAT_CHEER_KEY = "wm_cat_cheer_v1";
function catCheerQueue(name, catId, target){ try{ const d = JSON.parse(localStorage.getItem(CAT_CHEER_KEY) || "{}"), n = (name || "").trim(); if(!n) return; d[n] = d[n] || {}; d[n][catId] = { target, at: Date.now() }; localStorage.setItem(CAT_CHEER_KEY, JSON.stringify(d)); }catch(e){} }
function catCheerShow(name, catId){ try{ const d = JSON.parse(localStorage.getItem(CAT_CHEER_KEY) || "{}"), n = (name || "").trim(); const q = d[n] && d[n][catId]; if(!q) return false; delete d[n][catId]; localStorage.setItem(CAT_CHEER_KEY, JSON.stringify(d));
  const c = CATEGORIES.find(x => x.id === catId); if(!c) return false; const kind = q.target === "post" ? "up" : "down"; setTimeout(() => { try{ showLevelFlash(catCheerText(kind, c.label, n), "levelup"); /* KURAL (konfeti zamanı, 2026-11-09): konfeti yalnız çalışma bitip sonuç kaydedilince yağar; alan düzeyi (Okul Öncesi/Sonrası) değişiminde yağmaz */ }catch(e){} }, 450); return true; }catch(e){ return false; } }
/* Yetişkin onayıyla geçiş: yetişkine açıklama + çocuğa bir sonraki açılışta motive edici ifade */
function catLevelTransition(catId, name, target, by, opts){ opts = opts || {}; const c = CATEGORIES.find(x => x.id === catId); if(!c) return; const prev = catLevelFor(catId, name); setCatLevel(catId, name, target, by); if(prev === target) return;
  const kind = target === "post" ? "up" : "down"; catCheerQueue(name, catId, target);
  if(opts.now){ try{ catCheerShow(name, catId); }catch(e){} } else { try{ showLevelFlash(kind === "up" ? `🌟 ${c.label}: Okul Sonrası çalışmalarına geçildi` : `🌱 ${c.label}: Okul Öncesi çalışmalarıyla temeli sağlamlaştırıyoruz`, "levelup"); /* KURAL (konfeti zamanı, 2026-11-09): konfeti yalnız çalışma bitip sonuç kaydedilince yağar; düzey yükselme bildiriminde yağmaz */ }catch(e){} }
  if(opts.explain !== false){ setTimeout(() => { try{ zaAlert(catCheerAdult(kind, c.label, name)); }catch(e){} }, 700); } }
const CAT_PENDING_KEY = "wm_cat_pending_v1";
function catPendingAll(){ try{ return JSON.parse(localStorage.getItem(CAT_PENDING_KEY) || "{}"); }catch(e){ return {}; } }
function catPendingSave(d){ try{ localStorage.setItem(CAT_PENDING_KEY, JSON.stringify(d)); }catch(e){} }
function catPendingList(name){ const n = (name || "").trim(); const d = catPendingAll()[n] || {}; return Object.keys(d).map(cid => Object.assign({ catId: cid }, d[cid])); }
function catPendingClear(name, catId){ const d = catPendingAll(), n = (name || "").trim(); if(d[n]){ delete d[n][catId]; catPendingSave(d); } }
/* Zihin Adaları: art arda sonuçlar izlenir; eşik dolunca çocuğa soru sorulmaz, yetişkin sayfasına bildirim düşer */
function catGameStreak(ex, t, good){
const c = CATEGORIES.find(c => c.exerciseIds.includes(ex.id)); if(!c || ex.isMotion) return; const n = (gameProfile() || "").trim(); if(!n || n === "Misafir" || n === "Oyuncu") return;
const lvl = gameLevelFor(ex.id); const d = catStreakAll(); d[n] = d[n] || {}; const st = d[n][c.id] = d[n][c.id] || { good: 0, bad: 0, lvl };
if(st.lvl !== lvl){ st.lvl = lvl; st.good = 0; st.bad = 0; }
if(!good){ st.bad = (lvl === "post" && t === 0) ? st.bad + 1 : 0; st.good = 0; } else { st.good = (lvl === "pre" && t === tierMax(ex)) ? st.good + 1 : 0; st.bad = 0; }
let target = null; if(lvl === "post" && st.bad >= 2) target = "pre"; if(lvl === "pre" && st.good >= 2) target = "post";
if(target && !(st.snoozeUntil && st.snoozeUntil > Date.now())){ st.good = 0; st.bad = 0; const pd = catPendingAll(); pd[n] = pd[n] || {}; pd[n][c.id] = { target, at: Date.now(), from: "oyun" }; catPendingSave(pd); }
catStreakSave(d);
}
/* Yetişkin sayfası (Aile / Uzman): bekleyen kademe önerileri */
function catPendingCardHtml(name){
const n = (name || "").trim(); if(!n || n === "Misafir" || n === "Oyuncu") return "";
const list = catPendingList(n); if(!list.length) return "";
return list.map(p => { const c = CATEGORIES.find(x => x.id === p.catId); if(!c) return ""; const info = catLevelInfo(c.id, n); const locked = appMode === "aile" && info.by === "uzman" && !catLevelEntry(c.id, n);
  const txt = p.target === "pre" ? `Zihin Adaları'nda ${escHTML(c.label)} durakları ${escHTML(n)} için şimdilik biraz zorlayıcı görünüyor. Okul Öncesi çalışmalarıyla temeli sağlamlaştırıp daha emin ilerleyebilir. Bu alanda Okul Öncesi'ne geçilsin mi?` : `Harika! ${escHTML(n)}, Zihin Adaları'nda ${escHTML(c.label)} duraklarında Okul Öncesi Zor düzeyini art arda başardı. Okul Sonrası çalışmalarına geçmeye hazır görünüyor. Geçilsin mi?`;
  return `<div class="fh-rec cat-pending" data-cat="${c.id}" data-target="${p.target}"><div class="fh-rec-h">Okul dönemi önerisi</div><div style="font-size:14px;line-height:1.4;margin:4px 0 8px">${txt}</div>${locked ? `<small style="color:#5B6B78;font-weight:700">Bu alanın okul dönemini uzman belirledi; uzmanınıza iletin.</small>` : `<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="cat-level-btn on" data-pend="go">Geç</button><button type="button" class="cat-level-btn auto" data-pend="later">Şimdi değil</button></div>`}</div>`; }).join("");
}
function catPendingBind(box, name, rerender){
box.querySelectorAll(".cat-pending").forEach(card => { const cid = card.dataset.cat, target = card.dataset.target;
  card.querySelectorAll("[data-pend]").forEach(b => b.addEventListener("click", (ev) => { ev.stopPropagation(); const n = (name || "").trim();
    if(b.dataset.pend === "go"){ catPendingClear(n, cid); catLevelTransition(cid, n, target, appMode === "uzman" ? "uzman" : "aile"); }
    else { const d = catStreakAll(); d[n] = d[n] || {}; d[n][cid] = d[n][cid] || { good: 0, bad: 0 }; d[n][cid].snoozeUntil = Date.now() + CAT_SNOOZE_DAYS * 864e5; catStreakSave(d); catPendingClear(n, cid); }
    try{ rerender(); }catch(e){} })); });
}
async function catLevelSuggest(j){
const cat = currentCategory(); if(!cat || cat.hidden) return; const n = (catPlayerName() || "").trim(); if(!n || n === "Misafir" || n === "Oyuncu") return;
const t = currentCombo().t, lvl = readingLevel === "pre" ? "pre" : "post", ex = currentExercise();
const d = catStreakAll(); d[n] = d[n] || {}; const st = d[n][cat.id] = d[n][cat.id] || { good: 0, bad: 0, lvl };
if(st.lvl !== lvl){ st.lvl = lvl; st.good = 0; st.bad = 0; }
if(j.isBad){ st.bad = (lvl === "post" && t === 0) ? st.bad + 1 : 0; st.good = 0; } else if(j.isGood){ st.good = (lvl === "pre" && t === tierMax(ex)) ? st.good + 1 : 0; st.bad = 0; } else { st.good = 0; st.bad = 0; }
catStreakSave(d);
if(st.snoozeUntil && st.snoozeUntil > Date.now()) return;
let target = null, msg = "";
if(lvl === "post" && st.bad >= 2){ target = "pre"; msg = `${cat.label} alanında Okul Sonrası Başlangıç, ${n} için şimdilik biraz zorlayıcı görünüyor. Okul Öncesi çalışmalarıyla temeli sağlamlaştırıp daha emin adımlarla ilerleyebilir. Bu alanda Okul Öncesi'ne geçilsin mi? Diğer alanlar değişmez.`; }
if(lvl === "pre" && st.good >= 2){ target = "post"; msg = `Harika! ${n}, ${cat.label} alanında Okul Öncesi Zor düzeyini art arda iki kez başardı. Bu alanda Okul Sonrası çalışmalarına geçmeye hazır görünüyor. Geçilsin mi? Diğer alanlar değişmez.`; }
if(!target) return;
if(appMode === "aile" && catLevelInfo(cat.id, n).by === "uzman" && !catLevelEntry(cat.id, n)) return;   /* uzman belirlemişse aileye sorulmaz */
const ok = await zaConfirm(msg);
const d2 = catStreakAll(); d2[n] = d2[n] || {}; d2[n][cat.id] = d2[n][cat.id] || {}; d2[n][cat.id].good = 0; d2[n][cat.id].bad = 0;
if(!ok){ d2[n][cat.id].snoozeUntil = Date.now() + CAT_SNOOZE_DAYS * 864e5; catStreakSave(d2); return; }
catStreakSave(d2);
catLevelTransition(cat.id, n, target, appMode === "uzman" ? "uzman" : "aile", { now: true });
const exId = ex.id, ci = currentCategoryIndex; applyPlacedLevel(cat.id, n);
selectCategory(ci);
try{ zaVariantFocus(exId); const exs = currentCategoryExercises(); const e = exs.findIndex(x => x.id === exId); if(e >= 0){ const tt = target === "pre" ? tierMax(exs[e]) : 0; const idx = findSeqIndex(tt, e); if(idx >= 0) goToIndex(idx); } }catch(e){}
}

let audioCtx = null;
let audioUnlocked = false;

let _sfxBus = null;
function sfxBus(ctx){ if(_sfxBus && _sfxBus.context === ctx) return _sfxBus; try{ const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.knee.value = 12; comp.ratio.value = 6; comp.attack.value = 0.003; comp.release.value = 0.2; const master = ctx.createGain(); master.gain.value = 0.75; master.connect(comp); comp.connect(ctx.destination); _sfxBus = master; return master; }catch(e){ return ctx.destination; } }
/* KURAL (ses bağlamı, 2026-11-16): ses bağlamı "suspended" ya da "interrupted" (iPhone'da okuma sesi, arama, kilit ekranı sonrası) kaldığında her dokunuşta yeniden açılır; kapanmışsa yeniden kurulur — düğme, doğru/yanlış ve bip sesleri kaybolmaz */
function zaAudioWake(ctx){ try{ if(ctx && ctx.state !== "running" && ctx.state !== "closed"){ const p = ctx.resume(); if(p && p.then) p.then(zaAudioFlush).catch(() => {}); } }catch(e){} }
/* KURAL (ses zamanında çalar, 2026-11-17): hiçbir ses, çalışmayan (askıda ya da kesilmiş) ses bağlamına sıraya konmaz. Bağlam çalışıyorsa ses hemen çalar; çalışmıyorsa bağlam uyandırılır ve ses yalnız kısa bir süre içinde bağlam açılırsa çalar (düğme tıkı 0,16 sn; doğru/yanlış ve öteki efektler 0,3 sn; ritim 0,1 sn; ton 0,15 sn; "Söyle!" işareti 0,25 sn; İki İş Birden bipi 1,5 sn), açılmazsa atlanır. Böylece ses gecikmeli gelmez; sonraki bir dokunuşta ya da sayfa kaydırılırken birikmiş sesler topluca çalmaz. Bağlam, parmak ekrana değdiği anda, konuşma bitince, sayfa yeniden görününce ve durumu değişince kendiliğinden uyandırılır; sayfa gizlenince bekleyen sesler atılır */
const _zaAudioQ = []; let _zaAudioEver = false;
function zaAudioFlush(){ try{ const ctx = audioCtx; if(!ctx || ctx.state !== "running" || !_zaAudioQ.length) return; const now = performance.now(), q = _zaAudioQ.splice(0, _zaAudioQ.length); q.forEach(it => { try{ if(now <= it.until) it.fn(ctx); else if(it.drop) it.drop(); }catch(e){} }); }catch(e){} }
function zaAudioExpire(hepsi){ try{ const now = performance.now(); for(let i = _zaAudioQ.length - 1; i >= 0; i--){ if(hepsi || now > _zaAudioQ[i].until){ const it = _zaAudioQ.splice(i, 1)[0]; try{ if(it.drop) it.drop(); }catch(e){} } } }catch(e){} }
/* KURAL (ses tanılama, 2026-12-27 a; kullanıcı — "seslerle ilgili farklı bir analiz yapıp sorunu farklı yerde arayabilir misin"): sesin gelmediği durumlar yalnız gerçek cihazda görülür (iPhone'un ses oturumu, sessiz anahtarı, okuma sesinin araya girmesi); uygulama bunları bu cihazda sayar: çalan / geç çalan / atılan efekt sesi ve atılma nedeni (ses bağlamı askıda, kesilmiş, donuk, yok; önizleme susturması), kayıtlı sesle okunan / kaydı olduğu hâlde cihaz sesine düşen okuma ve nedeni (izin verilmedi, paket gelmedi, dosya hatası), kaydı olmayan okuma, ses öğesinin ilk dokunuşta açılıp açılmadığı. Ayarlar > "Ses tanılama" özeti gösterir. Yalnız sayı ve neden tutulur (okunan metin, kişi bilgisi tutulmaz; en çok son 12 olay); kayıt bu cihazda kalır */
const ZA_TANI_KEY = "za_ses_tani_v1"; let _zaTani = null, _zaTaniT = 0;
function zaTaniAl(){ if(_zaTani) return _zaTani; try{ _zaTani = JSON.parse(localStorage.getItem(ZA_TANI_KEY) || "null"); }catch(e){ _zaTani = null; } if(!_zaTani || typeof _zaTani !== "object" || !_zaTani.s || !Array.isArray(_zaTani.son)) _zaTani = { bas: Date.now(), s: {}, son: [] }; return _zaTani; }
function zaTani(ad, ayrinti){ try{ const d = zaTaniAl(); d.s[ad] = (d.s[ad] || 0) + 1; if(ayrinti != null){ d.son.push([Date.now(), ad, String(ayrinti).slice(0, 48)]); if(d.son.length > 12) d.son.splice(0, d.son.length - 12); } if(!_zaTaniT) _zaTaniT = setTimeout(() => { _zaTaniT = 0; try{ localStorage.setItem(ZA_TANI_KEY, JSON.stringify(_zaTani)); }catch(e){} }, 1500); }catch(e){} }
function zaTaniSil(){ try{ _zaTani = { bas: Date.now(), s: {}, son: [] }; localStorage.removeItem(ZA_TANI_KEY); }catch(e){} }
function zaTaniOkuma(){ try{ const b = window.__zaSesBitti || 0; return (window.speechSynthesis && speechSynthesis.speaking) ? "okuma sürerken" : b ? "okumadan " + Math.min(99999, Math.round(performance.now() - b)) + " ms sonra" : "okuma yok"; }catch(e){ return ""; } }
function zaTaniOzet(){ const d = zaTaniAl(), s = d.s, n = (k) => s[k] || 0, grup = (on, adlar) => Object.keys(s).filter(k => k.indexOf(on) === 0).map(k => (adlar[k.slice(on.length)] || k.slice(on.length)) + " " + s[k]).join(" · ") || "yok";
  const saat = (ms) => { const x = new Date(ms), i = (v) => String(v).padStart(2, "0"); return i(x.getDate()) + "." + i(x.getMonth() + 1) + " " + i(x.getHours()) + ":" + i(x.getMinutes()); };
  const AT = { suspended:"bağlam askıda", interrupted:"bağlam kesilmiş", donuk:"ses saati donuk", yok:"bağlam yok", closed:"bağlam kapalı" }, DU = { "ret:NotAllowedError":"izin verilmedi", "ret:AbortError":"yarıda kesildi", "ret:NotSupportedError":"dosya çalınamadı", paket:"paket gelmedi", dilim:"dosya okunamadı", hata:"dosya hatası" };
  const atilan = Object.keys(s).filter(k => k.indexOf("ef_at:") === 0).reduce((a, k) => a + s[k], 0), dusen = Object.keys(s).filter(k => k.indexOf("ok_cihaz:") === 0).reduce((a, k) => a + s[k], 0);
  let tur = "—", otur = "—", bag = "—"; try{ if(navigator.audioSession){ tur = navigator.audioSession.type; otur = navigator.audioSession.state || "—"; } }catch(e){} try{ bag = audioCtx ? audioCtx.state : "kurulmadı"; }catch(e){}
  const AD = { ef_gec:"efekt geç çaldı", ef_sus:"efekt susturuldu", ac_ret:"ses açılışı reddedildi" };
  const son = d.son.slice(-6).map(x => saat(x[0]).slice(6) + " " + (x[1].indexOf("ef_at:") === 0 ? "efekt atıldı (" + (AT[x[1].slice(6)] || x[1].slice(6)) + ")" : x[1].indexOf("ok_cihaz:") === 0 ? "cihaz sesi (" + (DU[x[1].slice(9)] || x[1].slice(9)) + ")" : (AD[x[1]] || x[1])) + (x[2] ? " — " + x[2] : "")).join("\n");
  return "Ses tanılama\n" + [
    "Efekt sesi: çalan " + n("ef_cal") + " · geç çalan " + n("ef_gec") + " · atılan " + atilan + " · susturulan " + n("ef_sus"),
    "Atılma nedeni: " + grup("ef_at:", AT),
    "Okuma: kayıtlı ses " + n("ok_kayit") + " · kaydı varken cihaz sesi " + dusen + " · kaydı yok " + n("ok_yok"),
    "Cihaz sesine düşme nedeni: " + grup("ok_cihaz:", DU),
    "Ses açılışı: tamam " + n("ac_tamam") + " · reddedilen " + n("ac_ret"),
    "Durum: tür " + tur + " · oturum " + otur + " · bağlam " + bag,
    "Yönerge kipi (sessizde duyulur): " + n("yon_ac") + " kez açıldı",
    "Sayım başlangıcı: " + saat(d.bas),
    son ? "Son olaylar:\n" + son : "Son olay yok" ].join("\n"); }
function zaAudioPlay(fn, lateMs, onDrop){ try{ if(typeof window.__zaYonSus === "function" && window.__zaYonSus()){ zaTani("ef_sus"); if(onDrop) onDrop(); return; } }catch(e){}   /* telefon sessizdeyken yalnız yönerge duyulur kuralı (2026-12-31 a): yönerge okunurken efekt çalınmaz */
  const ctx = getAudioCtx(); if(!ctx){ zaTani("ef_at:yok", ""); try{ if(onDrop) onDrop(); }catch(e){} return; }
const donuk = zaAudioStalled(ctx);
if(ctx.state === "running" && !donuk){ zaTani("ef_cal"); try{ fn(ctx); }catch(e){} return; }
const ms = lateMs || 160, durum = donuk ? "donuk" : ctx.state, an = zaTaniOkuma(); _zaAudioQ.push({ fn: (c) => { zaTani("ef_gec"); fn(c); }, until: performance.now() + ms, drop: () => { zaTani("ef_at:" + durum, an); if(onDrop) onDrop(); } }); if(donuk) zaAudioKick(ctx); else zaAudioWake(ctx); setTimeout(() => zaAudioExpire(false), ms + 40); }
/* KURAL (donmuş ses saati, 2026-11-17): iPhone'da ses bağlamı "çalışıyor" görünüp ses saati ilerlemeyebilir (kilit ekranı, arama, Siri sonrası) — o zaman sesler hiç duyulmaz. Parmak değdiğinde ses saati yoklanır; 80 ms sonra hâlâ aynı yerdeyse bağlam kapatılıp yeniden açılır (sıfırlanır), ses ancak saat yeniden yürüyünce çalar */
let _zaClk = null;
function zaAudioProbe(ctx){ try{ _zaClk = (ctx && ctx.state === "running") ? { t: ctx.currentTime, at: performance.now() } : null; }catch(e){ _zaClk = null; } }
function zaAudioStalled(ctx){ try{ return !!_zaClk && ctx.state === "running" && performance.now() - _zaClk.at >= 80 && ctx.currentTime === _zaClk.t; }catch(e){ return false; } }
function zaAudioKick(ctx){ try{ _zaClk = null; const p = ctx.suspend(); if(p && p.then) p.then(() => ctx.resume()).then(zaAudioFlush).catch(() => {}); }catch(e){} }
function zaAudioState(){ try{ const ctx = audioCtx; if(!ctx) return; if(ctx.state === "running") zaAudioFlush(); else if(ctx.state !== "closed" && _zaAudioEver && !document.hidden && !(window.speechSynthesis && speechSynthesis.speaking)) zaAudioWake(ctx);   /* konuşma sürerken zorlanmaz; konuşma bitince zaAudioAfterSpeech uyandırır */ }catch(e){} }
/* konuşma (okuma sesi) iPhone'da ses bağlamını kesebilir: konuşma bitince bağlam beklemeden uyandırılır, sonraki düğme sesi hazır olur */
let _zaSpWatch = 0;
function zaAudioAfterSpeech(){ try{ if(_zaSpWatch || !window.speechSynthesis) return; let n = 0; _zaSpWatch = setInterval(() => { try{ n++; if((speechSynthesis.speaking || speechSynthesis.pending) && n < 300) return; clearInterval(_zaSpWatch); _zaSpWatch = 0; if(audioCtx && _zaAudioEver && !document.hidden) zaAudioWake(audioCtx); }catch(e){ clearInterval(_zaSpWatch); _zaSpWatch = 0; } }, 200); }catch(e){} }
function getAudioCtx(){
if(audioCtx && audioCtx.state === "closed"){ audioCtx = null; _sfxBus = null; try{ _stimBus = null; }catch(e){} }
if(!audioCtx){
try{
audioCtx = new (window.AudioContext || window.webkitAudioContext)();
try{ audioCtx.onstatechange = zaAudioState; }catch(e){}
}catch(e){
return null;
}
}
return audioCtx;
}

function unlockAudio(){
const ctx = getAudioCtx();
if(!ctx) return;
if(audioUnlocked && ctx.state === "running") return;
zaAudioWake(ctx);
try{
const osc = ctx.createOscillator();
const gain = ctx.createGain();
gain.gain.setValueAtTime(0.0001, ctx.currentTime);
osc.connect(gain);
gain.connect(sfxBus(ctx));
osc.start();
osc.stop(ctx.currentTime + 0.05);
}catch(e){}
audioUnlocked = true; _zaAudioEver = true;
try{ if(typeof zaEfektYukle === "function") zaEfektYukle(ctx); }catch(e){}   /* ilk dokunuşta efekt sesleri bir kez çözülür */
}

document.addEventListener("touchend", unlockAudio, {capture:true, passive:true});
document.addEventListener("click", unlockAudio, {capture:true, passive:true});
document.addEventListener("visibilitychange", () => { try{ if(document.hidden){ zaAudioExpire(true); } else { audioUnlocked = false; if(audioCtx && _zaAudioEver) zaAudioWake(audioCtx); } }catch(e){} });
/* KURAL (ses düzeni, 2026-12-21 s): Ayarlar > “Telefon sessizdeyken” seçeneği değişince (ses türü değişir) efekt bağlamı “çalışıyor” görünüp susabilir; sonraki dokunuşta bağlam kapatılıp yeniden kurulur, parmak kalkınca (touchend) açılır */
function zaAudioYenile(){ try{ if(!window.__zaKatDegisti) return; window.__zaKatDegisti = false; if(!audioCtx || !_zaAudioEver) return; const eski = audioCtx; audioCtx = null; _sfxBus = null; try{ _stimBus = null; }catch(e){} _zaClk = null; try{ eski.onstatechange = null; const p = eski.close(); if(p && p.catch) p.catch(() => {}); }catch(e){} audioUnlocked = false; const c = getAudioCtx(); if(c) zaAudioWake(c); }catch(e){} }
["pointerdown", "touchstart"].forEach(ev => document.addEventListener(ev, zaAudioYenile, {capture:true, passive:true}));   /* uyandırmadan önce kayıtlıdır: önce bağlam yenilenir, sonra uyandırılır */
["pointerdown", "touchstart"].forEach(ev => document.addEventListener(ev, () => { try{ if(audioCtx && _zaAudioEver){ zaAudioWake(audioCtx); zaAudioProbe(audioCtx); } }catch(e){} }, {capture:true, passive:true}));   /* parmak değdiği anda bağlam uyandırılır: parmak kalkınca çalacak ses hazır olur */
["pageshow", "focus"].forEach(ev => window.addEventListener(ev, () => { try{ if(audioCtx && _zaAudioEver && !document.hidden) zaAudioWake(audioCtx); }catch(e){} }));

function beep(freqStart, freqEnd, durationMs, volume){
if(!soundEnabled) return;
zaAudioPlay((ctx) => {
try{
const osc = ctx.createOscillator();
const gain = ctx.createGain();
osc.type = "sine";
osc.frequency.setValueAtTime(freqStart, ctx.currentTime);
osc.frequency.linearRampToValueAtTime(freqEnd, ctx.currentTime + durationMs/1000);
gain.gain.setValueAtTime(0.0001, ctx.currentTime); gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume * 0.8), ctx.currentTime + 0.015);
gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs/1000);
osc.connect(gain);
gain.connect(sfxBus(ctx));
osc.start();
osc.stop(ctx.currentTime + durationMs/1000);
}catch(e){}
}, 300);
}

function playSound(kind){
if(soundEnabled && typeof zaEfektHazir === "function" && zaEfektHazir(kind)){ zaAudioPlay((ctx) => { zaEfektCal(ctx, kind, ctx.currentTime + 0.005); }, 300); return; }   /* KURAL (ses efektleri lisanslı hazır set, 2026-12-16): kaydedildi / düzey yükseldi / düzey indi seçilen Kenney (CC0) sesleriyle; çözülmemişse bip yedeği */
if(kind === "save"){ beep(650, 780, 130, 0.15); }
else if(kind === "up"){ beep(520, 940, 320, 0.18); }
else if(kind === "down"){ beep(420, 260, 380, 0.18); }
}

function vibrate(pattern){
if(!hapticEnabled) return;
try{
if(navigator.vibrate) navigator.vibrate(pattern);
}catch(e){}
}

/* KURAL (düzey geçişleri, yeni eklenecek her çalışma için):
   1) İki başarılı kayıt → bir üst düzey; bir kötü kayıt → bir alt düzey (başarılı / kötü: oransal düzey geçişi kuralı, 2026-12-15); son düzeyde iki başarı → (çok aşamalı sözel/etkileşimli çalışmada) sonraki aşamanın ilk düzeyi.
   2) Her yeni çalışma teslimden önce bu geçişler Başlangıç→Orta→Zor ve geri yönde test edilir (tier_audit) ve "iyi oynayan çocuk" temposunda (0,8 sn/tepki; Okul Öncesi 1,1 sn) başarı eşiğine ulaşılabildiği doğrulanır (adapt_test).
   3) Süresi görevce sabit olan çalışmalar (tutma, oynatma, geri sayım, arama uzunluğu) adaptErrorsOnly ile yalnızca hataya göre; sessiz kural değişimi gibi kaçınılmaz hatası olan çalışmalar adaptInevitable ile; "dokunma" denemelerinde pencere süresince bekleyen çalışmalar daha yüksek speedFactor ile tanımlanır.
   4) noAdaptive yalnızca ölçüsü hata sayısı olmayan çalışmalarda (ör. Yirmi Soru, Desen Akıcılığı) kullanılır.
   Kaçınılmaz hatalar (sessiz kural değişimi, yıldızın yer değiştirmesi, ilk tahmin) başarıyı engellemez: */
function adaptInevitable(ex){ try{ if(!ex || !mtState) return 0; if(ex.id === "reversal" && mtState.kind === "rev") return (mtState.revs || 0) + 1; }catch(e){} return 0; }
/* KURAL (hatırlama çalışmalarında düzey geçişi, 2026-11-17): Rakam Dizisi, Kelime Listesi Hatırlama, Cümle/Öbek Tekrarı, Şekil, Renk ve Konum Hatırlama da öteki çalışmalar gibi kendiliğinden ilerler. Ölçü hata değil "doğru hatırlanan sayısı"dır: öğelerin en az %80'i hatırlanırsa başarılı, yarısından azı hatırlanırsa düşük sayılır. İki başarılı kayıt → bir üst düzey; son düzeyde iki başarı → sonraki aşama (açıldığı düzeyden); düşük kayıt → bir alt düzey. Önceden bu çalışmalar hiç ilerlemiyor, aynı düzeyde kalıyordu */
function recallTotal(){ try{ if(dsIs() && posShow() && dsRun && Array.isArray(dsRun.seqs)) return Math.max(1, dsRun.seqs.reduce((a, g) => a + g.filter(x => x.lit).length, 0)); }catch(e){} return Math.max(1, recallTargets().length) * (dsIs() ? dsCount() : 1); }   /* Konum Hatırlama üç set kuralı: setlerin dolu daire sayısı farklı olabilir — başarı eşiği üç setin gerçek toplamına göre */
function recallJudge(correct){ const n = recallTotal(), ok = Math.max(0, Math.min(n, correct || 0)); return { isGood: ok >= Math.ceil(n * 0.8), isBad: ok < n / 2 }; }
function sessionJudge(ms, errors){
const ex = currentExercise(); if(ex.isRecall) return recallJudge(errors);   /* hatırlama çalışmalarında sayaç doğru sayısıdır */
if(ex.judgeTotal){ try{ const n = Math.max(1, ex.judgeTotal()), ok = Math.max(0, n - (errors || 0)); return { isGood: ok >= Math.ceil(n * 0.8), isBad: ok < n / 2 }; }catch(e){} }   /* Hikâye Hatırlama düzeyleri kuralı: ayrıntıların en az %80'i → başarılı, yarısından azı → düşük */
errors = Math.max(0, errors - adaptInevitable(ex));
const itemCount = ex.isSeqRows ? Math.max(1, currentGrid.length * 2)
: (ex.isFlanker || ex.isSort || ex.isTrail || ex.isPlan || ex.isSearch || ex.isWm || ex.isChoice || ex.isRt || ex.isMt) ? Math.max(1, currentGrid.length)
: currentTier().rows * currentTier().cols;
const secPerItem = (ms/1000) / itemCount;
const k = ex.speedFactor || (ex.isSeqRows ? 3 : (ex.isScatter ? 2 : 1));
/* KURAL: süresi görevce sabit olan çalışmalarda (tutma, oynatma, geri sayım, arama uzunluğu) düzey yalnızca hataya göre değişir (adaptErrorsOnly) */
/* süresiz seçim kuralı (2026-11-16): bu çalışmalarda düzey doğruluk oranı ve hedef süreye göre değişir — %90+ doğru ve ortalama hedef sürenin altındaysa yükselir, %70'in altında doğruysa düşer, arada (yavaş ama doğru dahil) aynı kalır; tek hata düzeyi düşürmez */
{ const sp = ex.isChoice && typeof CHOICE !== "undefined" && CHOICE[ex.id]; if(sp && sp.selfPaced){ const n = (chState && chState.trials && chState.trials.length) || Math.max(1, currentGrid.length), acc = Math.max(0, n - errors) / n, avg = (ms / 1000) / n, tg = sp.target ? sp.target() / 1000 : 0; return { isGood: acc >= 0.9 && (!tg || avg <= tg), isBad: acc < 0.7 }; } }
const errOnly = ex.isAuditory || ex.adaptErrorsOnly;
/* KURAL (oransal düzey geçişi — C, 2026-12-15; kullanıcı kararı, zorluk eğrisi denetimi): hataların öğe sayısına oranı ölçülür — en çok %5 hata (ve hız yeterli) başarılı sayılır (iki başarılı kayıt → üst düzey), %20'den çok hata (ya da çok yavaş) düşük sayılır (bir alt düzey), arası düzeyi değiştirmez. Önceden tek hata düzeyi düşürüyordu: 20–25 öğeli tahtada dokunuşlarının %95'i doğru olan çocuk zamanının %81'ini Kolay'da geçiriyor, Zor'a ulaşamıyordu (sanal çocuk hesabı). Az öğeli tahtada (6 öğe) yine hatasız oyun yükseltir, iki hata düşürür. Yalnız hataya bakan çalışmalar (errOnly: 0 hata başarılı, 2 hata düşük) ve hatırlama / toplam / seçim kuralları değişmedi; Zihin Adaları ve Tüm Oyunlar zaten %10 hata payıyla yıldız veriyor */
const izinHata = Math.floor(itemCount * 0.05), dususHata = itemCount * 0.20;
const isGood = errOnly ? errors === 0 : (errors <= izinHata && secPerItem <= SUCCESS_SEC_PER_ITEM * k);
const isBad = errOnly ? errors >= 2 : (errors > dususHata || secPerItem >= FAIL_SEC_PER_ITEM * k);
return { isGood, isBad };
}
function applyAdaptiveDifficulty(ms, errors){
const ex = currentExercise();
const { isGood, isBad } = sessionJudge(ms, errors);
const combo = currentCombo();
const player = currentPlayerName.trim() || "Oyuncu";
const useStages = (ex.isScatter || ex.isAuditory || ex.isSeqRows || ex.isFlanker || ex.isTrail || ex.isWm || ex.isMt || ex.isRecall) && ex.stages.length > 1;
const stageName = (i) => ex.stages[i].label.split("·")[0].trim();
const labelFor = (t, st) => useStages ? `${TIERS[t].label} · ${stageName(st)}` : TIERS[t].label;

function moveTo(t, st, dir){
const label = labelFor(t, st), fromLabel = labelFor(combo.t, currentStageIndex);
currentStageIndex = st;
goToIndex(findSeqIndex(t, combo.e)); zaTierRemember(currentExercise(), currentCombo().t, currentStageIndex);
if(dir === "up"){
showLevelFlash(`Harika gidiyorsun! Zorluk artırıldı: ${label}`, "levelup", fromLabel);
playSound("up"); vibrate([40, 60, 40]);
} else {
showLevelFlash(`Biraz daha pratik edelim, zorluk azaltıldı: ${label}`, "down", fromLabel);
playSound("down"); vibrate(80);
}
logLevelEvent({t: Date.now(), dir, toLabel: label, player});
}

const skey = player + "|" + ex.id + "|" + currentStageIndex; window.__zaStreak = window.__zaStreak || {}; try{ window.__zaStreak = Object.assign(JSON.parse(localStorage.getItem("za_streak") || "{}"), window.__zaStreak); }catch(e){} successStreak = window.__zaStreak[skey] || 0; const saveStreak = () => { window.__zaStreak[skey] = successStreak; try{ localStorage.setItem("za_streak", JSON.stringify(window.__zaStreak)); }catch(e){} };   /* KURAL: "iki başarılı kayıt → üst düzey" aynı çocuk + aynı çalışma + aynı aşama için sayılır; sayaç kalıcı */
if(isGood){
successStreak++; saveStreak();
if(successStreak >= 2){
successStreak = 0; saveStreak();
if(combo.t < tierMax(ex)){
moveTo(combo.t + 1, currentStageIndex, "up");
} else if(useStages && currentStageIndex < baseStageCount(ex) - 1 && stageMinTier(ex, currentStageIndex + 1) < 9){
moveTo(Math.min(stageMinTier(ex, currentStageIndex + 1), tierMax(ex)), currentStageIndex + 1, "up");   /* ikinci aşama kilidi: sonraki aşama açıldığı en düşük düzeyden başlar */
}
}
} else if(isBad){
successStreak = 0; saveStreak();
if(combo.t > stageMinTier(ex, currentStageIndex)){
moveTo(combo.t - 1, currentStageIndex, "down");
} else if(useStages && currentStageIndex > 0 && currentStageIndex < baseStageCount(ex)){
moveTo(tierMax(ex), currentStageIndex - 1, "down");
}
} else { successStreak = 0; saveStreak(); }
}

/* spawnConfetti: hiçbir yerde kullanılmıyordu, silindi (2026-11-09, 7. adım) */

/* KURAL (bilgilendirici yazılar yeni görünüş, 2026-12-08 c; kullanıcı seçimi — taslaklardan Düzey B, Uyarı B, Onay B, Bilgi A, Kaydet A; "bilgilendirici yazılar çok soluk ve cansız"): oyun dışındaki bildirimler beyaz kart + renkli kare simge + kalın başlık + ince açıklama satırıdır. Düzey bildirimi kalın renkli çerçevelidir (yükselme yeşil + yıldız, azalma turuncu + kalp) ve "Başlangıç → Orta" geçişini yazar; kısa uyarıda tamam yeşil tik, uyarı turuncu ünlem, kilitli aşama turuncu kilit simgelidir; yazı tek parçaysa yalnız başlık yazar. Oyun içinde (Zihin Adaları, Tüm Oyunlar, Testler) eski oyun görünüşü kalır */
const ZA_NI = { star:'<path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8 6.8 19.5l1-5.8-4.2-4.1 5.8-.8z"></path>', heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"></path>', ok:'<path d="M5 12.5l4.5 4.5L19 7"></path>', lock:'<rect x="5" y="11" width="14" height="9" rx="2"></rect><path d="M8 11V8a4 4 0 0 1 8 0v3"></path>', warn:'<path d="M12 6.5v7.5M12 17.6v.2"></path>', info:'<circle cx="12" cy="12" r="9"></circle><path d="M12 11v6M12 7.6v.2"></path>' };
function zaNoteSplit(text){ const t = String(text == null ? "" : text).replace(/\s+/g, " ").trim(); const m = /^(.{3,70}?)\s+—\s+(.+)$/.exec(t) || /^(.{3,70}?[!?])\s+(.+)$/.exec(t) || /^([^:]{3,60}):\s+(.+)$/.exec(t) || /^(.{8,70}?\.)\s+(.+)$/.exec(t); if(!m) return [t, ""]; const sub = m[2].charAt(0).toLocaleUpperCase("tr") + m[2].slice(1); return [m[1], sub]; }
function zaNoteFill(el, ic, title, sub, cls){ el.innerHTML = `<span class="zn zn-i-${ic} ${cls || ""}"><span class="zn-ic" aria-hidden="true"><svg viewBox="0 0 24 24">${ZA_NI[ic] || ZA_NI.info}</svg></span><span class="zn-tx"><b class="zn-t"></b>${sub ? ' <span class="zn-s"></span>' : ""}</span></span>`; el.querySelector(".zn-t").textContent = title; if(sub) el.querySelector(".zn-s").textContent = sub; }
function zaNoteText(el, text, type, from){ const up = /Zorluk artırıldı: (.+)$/.exec(text), dn = /zorluk azaltıldı: (.+)$/.exec(text);
  if(up || dn){ const to = (up || dn)[1]; zaNoteFill(el, up ? "star" : "heart", up ? "Harika gidiyorsun! Zorluk artırıldı" : "Biraz daha pratik edelim, zorluk azaltıldı", from ? `${from} → ${to}` : to, "zn-lv"); return; }
  const [a, b] = zaNoteSplit(text); zaNoteFill(el, type === "down" ? (/açılır|kilit|kapalı/i.test(text) ? "lock" : "warn") : (type === "up" ? "info" : "ok"), a, b); }
function zaNoteOn(){ try{ return !document.documentElement.classList.contains("game-mode") && !(typeof gameMode !== "undefined" && gameMode); }catch(e){ return true; } }
function zaHintSet(hint, text){ if(!hint) return; if(!zaNoteOn()){ hint.textContent = text; return; } const [a, b] = zaNoteSplit(text); zaNoteFill(hint, /durduruldu|seçip/.test(text) ? "warn" : "ok", a, b); zaHintYer(hint); try{ requestAnimationFrame(() => zaHintYer(hint)); }catch(e){} }
/* KURAL (bitiş bildirimi Kaydet düğmesini örtmez, 2026-12-23 za; kullanıcı bildirimi — “Kelime Listesi Hatırlama oyununda kaydet butonu çıkmıyor ve bekletiyor”): bitişteki “Çalışmayı bitirdin” bildirimi tahtanın üst kenarına yerleşir; tahtası kapanan çalışmalarda (hatırlama listeleri: kelimeler kapanınca tahta gizlenir) yer ölçülemiyor, bildirim önceki sayfadan kalan yere — Sonucu Kaydet düğmesinin üstüne — geliyordu. Yer her bildirimde yeniden ölçülür: Sonucu Kaydet düğmesinin, liste çubuğunun ve Kontrol listesinin altı; tahta görünüyorsa tahtanın üst kenarı (hangisi aşağıdaysa). Alt çubuğa sığmıyorsa yönergenin üstüne çıkar. Hiçbir durumda Kaydet düğmesinin üstüne gelmez */
function zaHintYer(hint){ try{ if(!hint || getComputedStyle(hint).position !== "fixed") return; const gor = (e) => e && e.offsetParent && getComputedStyle(e).display !== "none" && getComputedStyle(e).visibility !== "hidden";
  const bd = document.getElementById("board"), sv = document.getElementById("saveResultBtn"), ds = document.getElementById("dsBar"), rc = document.getElementById("recallCheck"); let top = 0;
  if(gor(bd) && bd.getBoundingClientRect().height > 4) top = bd.getBoundingClientRect().top; [sv, ds, rc].forEach(e => { if(gor(e)) top = Math.max(top, e.getBoundingClientRect().bottom); });
  const hh = hint.getBoundingClientRect().height || 64, bar = document.querySelector(".controls"), barT = bar && gor(bar) ? bar.getBoundingClientRect().top : innerHeight;
  if(!top || top + 8 + hh > barT - 6){ const ib = document.getElementById("instructionBox") || document.querySelector(".instruction-box"); const it = gor(ib) ? ib.getBoundingClientRect().top : 8; const svT = gor(sv) ? sv.getBoundingClientRect().top : 1e9; top = Math.max(0, Math.min(it, svT - hh - 16)); }
  document.documentElement.style.setProperty("--zaHintTop", Math.max(8, Math.round(top + 8)) + "px"); }catch(e){} }
/* KURAL (bildirim içeriği örtmez, 2026-12-10 h; kullanıcı bildirimi — Küpleri Diz ve Boncuk Kulesi'nde "Çözüldü (2 fazla hamle)" / "Harika!" yazısı hedef sıranın üstüne geliyordu; "bu hata sık oluyor olmalı, yazıyı olabilecek makul yerlere yerleştir"): etkinlik sayfasında bildirim (zaToast ve sabit konumlu düzey bildirimi) ekrandaki içeriğin üstüne binmez. Yer şöyle seçilir: 1) tahtanın üst kenarı boşsa orada çıkar (eski yer); 2) doluysa tahtanın hemen altı, 3) o da olmazsa tahtanın üstündeki boş yer, 4) o da olmazsa tahtanın içindeki boş bant; 5) hiç boş yer yoksa içeriğe en az binen yer seçilir — hedef / anahtar / yol kartı gibi bakılması gereken öğeler dört kat ağır sayılır, düğmelerin üstüne gelinmez. Bildirim görünürken tahta değişirse (sıradaki problem gelirse) yer yeniden denetlenir. Dokunmayı hiçbir yerde engellemez */
function zaSafeInset(side){ try{ let p = document.getElementById("zaSafeProbe"); if(!p){ p = document.createElement("div"); p.id = "zaSafeProbe"; p.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;pointer-events:none;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)"; document.body.appendChild(p); } const cs = getComputedStyle(p); return parseFloat(side === "bottom" ? cs.paddingBottom : cs.paddingTop) || 0; }catch(e){ return 0; } }
function zaToastObstacles(skip){ const out = [], ma = document.getElementById("mainApp"), bd = document.getElementById("board"); if(!ma) return out; const vw = innerWidth, vh = innerHeight, bdA = bd ? bd.clientWidth * bd.clientHeight : 0;
  const KEY = ".pln-goal, .ch-key, .trl-strip, .aud-key, [class*='goal'], [class*='target'], [class*='hedef'], [class*='-key']";
  const push = (r, w) => { if(r.width > 1 && r.height > 1 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw) out.push({ l: r.left, t: r.top, r: r.right, b: r.bottom, w: w }); };
  const walk = (el, w) => { if(el === skip || el.id === "zaToast" || el.id === "levelFlash" || el.id === "gameToast" || el.id === "saveHint") return; const cs = getComputedStyle(el); if(cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) return;
    const tag = (el.tagName || "").toUpperCase(); try{ if(w < 4 && el !== bd && el.matches(KEY)){ w = 4; const kr = el.getBoundingClientRect(); if(!bdA || kr.width * kr.height < 0.5 * bdA){ push(kr, 4); return; } } }catch(e){}   /* hedef / anahtar / yol kartı kutusu bütün olarak korunur (çerçevesine de binilmez) */
    if(tag === "BUTTON" || tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA"){ push(el.getBoundingClientRect(), Math.max(w, 6)); return; }
    if(tag === "IMG" || tag === "CANVAS" || tag === "VIDEO"){ push(el.getBoundingClientRect(), w); return; }
    if(tag === "SVG"){ const r = el.getBoundingClientRect(); if(bdA && r.width * r.height > 0.4 * bdA){ el.querySelectorAll("*").forEach(c => { if(!c.children.length && c.getBoundingClientRect) push(c.getBoundingClientRect(), w); }); } else push(r, w); return; }
    let hasEl = false; for(const c of el.childNodes){ if(c.nodeType === 1){ hasEl = true; walk(c, w); } else if(c.nodeType === 3 && c.nodeValue.trim()){ const rg = document.createRange(); rg.selectNodeContents(c); for(const r of rg.getClientRects()) push(r, w); } }
    if(!hasEl && el !== bd){ const bg = cs.backgroundColor, painted = (bg && bg !== "transparent" && !/,\s*0\)$/.test(bg)) || cs.backgroundImage !== "none" || parseFloat(cs.borderTopWidth) > 0; if(painted) push(el.getBoundingClientRect(), w); } };
  try{ walk(ma, 1); }catch(e){} return out; }
function zaToastPlace(t, keep){ try{ const ma = document.getElementById("mainApp"), bd = document.getElementById("board"); if(!t || !ma || !bd || getComputedStyle(ma).display === "none" || bd.offsetParent === null || getComputedStyle(t).display === "none") return false;
  const br = bd.getBoundingClientRect(), vw = innerWidth, vh = innerHeight; if(br.top >= vh - 80) return false;
  if(!keep || !t.classList.contains("zn-sm")) zaToastKucuk(t, false);   /* küçük boy başka yerde kaldırıldıysa (oyun yazısı her gösterimde sıfırlanır) öğenin kendi boşluğu geri konur */
  const obs = zaToastObstacles(t), top0 = 8 + zaSafeInset("top"), bot0 = vh - 6 - Math.round(zaSafeInset("bottom") * 0.4);
  const put = (x, y) => { t.style.left = Math.round(x) + "px"; t.style.top = Math.round(y) + "px"; t.style.bottom = "auto"; return true; };
  const scan = (first) => { const tr = t.getBoundingClientRect(), w = tr.width, h = tr.height; if(!(w > 0 && h > 0)) return null;
    const xMin = w / 2 + 8, xMax = vw - w / 2 - 8, cl = (x) => Math.max(xMin, Math.min(xMax, x)), bx = cl((br.left + br.right) / 2);
    const ovl = (x, y) => { let a = 0; const l = x - w / 2 - 4, r = x + w / 2 + 4, tp = y - 4, b = y + h + 4; for(const o of obs){ const ix = Math.min(r, o.r) - Math.max(l, o.l), iy = Math.min(b, o.b) - Math.max(tp, o.t); if(ix > 0 && iy > 0) a += ix * iy * o.w; } return a; };
    if(keep && first){ const cx = tr.left + w / 2, cy = tr.top; if(ovl(cx, cy) === 0) return { x: cx, y: cy, a: 0, same: true }; }
    const y0 = Math.max(top0, Math.round(br.top + 10)); if(first && !keep && y0 + h <= bot0 && ovl(bx, y0) === 0) return { x: bx, y: y0, a: 0 };   /* 1) tahtanın üst kenarı boş: eski yer */
    const xs = [bx]; if(xMax > xMin){ for(let x = xMin; x <= xMax; x += 16) xs.push(x); xs.push(xMax); }
    let best = null; const tryAt = (x, y, zone, dist) => { if(y < top0 || y + h > bot0) return; const a = ovl(x, y), c = a * 1000 + zone + dist + Math.abs(x - bx) * 0.25; if(!best || c < best.c) best = { x, y, c, a, out: zone < 600 }; };
    for(let y = top0; y + h <= bot0; y += 4){ const below = y >= br.bottom + 4, above = y + h <= br.top - 2, zone = below ? 0 : above ? 300 : 600, dist = below ? (y - br.bottom) : above ? (br.top - y - h) : Math.min(y - br.top, br.bottom - y - h) * 0.5; for(const x of xs) tryAt(x, y, zone, dist); }
    tryAt(bx, br.bottom + 8, 0, 0);
    return best || { x: bx, y: y0, a: 1 }; };
  let R = scan(true); if(!R) return false; if(R.same) return true;
  if(!(R.a === 0 && (R.out || R.c == null)) && !t.classList.contains("zn-sm")){ zaToastKucuk(t, true); const R2 = scan(false); if(R2) R = R2; }   /* tahtanın dışında boş yer yoksa bildirim küçük boyuna geçer ve yeniden aranır (tahtanın içindeki boşluk son seçenektir: orada içerik değişebilir) */
  return put(R.x, R.y); }catch(e){ return false; } }
/* KURAL (küçük bildirim oyun yazısında da küçülür, 2026-12-11 f — gerileme taraması bulgusu): oyun içi bilgi yazısının (gameToast) iç boşluğu ve yazı boyu öğenin kendi stiline yazılı; e sürümünde stil kurallarından !important kaldırılınca küçük boy (zn-sm) bu yazıda işlemedi, yazı Küpleri Diz ve Azı / Çoğu Seç'te tahtanın üstüne bindi. Küçük boya geçerken öğedeki iç boşluk ve yazı boyu kaldırılır (stil dosyasındaki küçük boy geçerli olur), normale dönerken geri konur; !important gerekmez */
function zaToastKucuk(t, on){ try{ if(on){ if(!t.classList.contains("zn-sm")){ if(t.style.padding || t.style.fontSize){ t.dataset.znp = t.style.padding || ""; t.dataset.znf = t.style.fontSize || ""; t.style.padding = ""; t.style.fontSize = ""; } t.classList.add("zn-sm"); } } else { if(t.classList.contains("zn-sm")) t.classList.remove("zn-sm"); if(t.dataset.znp != null || t.dataset.znf != null){ if(t.dataset.znp) t.style.padding = t.dataset.znp; if(t.dataset.znf) t.style.fontSize = t.dataset.znf; delete t.dataset.znp; delete t.dataset.znf; } } }catch(e){} }
function zaToastWatch(t){ try{ const bd = document.getElementById("board"); if(!bd || !window.MutationObserver) return; if(t._zaObs){ t._zaObs.disconnect(); t._zaObs = null; } let q = false; const ob = new MutationObserver(() => { if(q) return; q = true; setTimeout(() => { q = false; try{ if(t.style.display === "none" || getComputedStyle(t).display === "none"){ ob.disconnect(); if(t._zaObs === ob) t._zaObs = null; return; } if(t._zaFixed) zaToastPlace(t, true); }catch(e){} }, 220); }); ob.observe(bd, { childList: true, subtree: true });   /* en çok 0,22 sn'de bir yeniden bakılır (her karede değil) */ t._zaObs = ob; setTimeout(() => { try{ ob.disconnect(); if(t._zaObs === ob) t._zaObs = null; }catch(e){} }, 6000); }catch(e){} }
try{ window.addEventListener("resize", () => { setTimeout(() => { try{ ["zaToast", "levelFlash"].forEach(id => { const e = document.getElementById(id); if(!e || !e._zaFixed) return; if(id === "levelFlash"){ e.style.top = e.style.left = e.style.bottom = ""; e._zaFixed = getComputedStyle(e).position === "fixed"; if(!e._zaFixed) return; } if(e.style.display !== "none") zaToastPlace(e); }); }catch(e){} }, 250); }); }catch(e){}
function showToast(text, type, from){ let t = document.getElementById("zaToast"); if(!t){ t = document.createElement("div"); t.id = "zaToast"; document.body.appendChild(t); } try{ t.style.top = ""; t.style.bottom = ""; t.style.left = ""; t._zaFixed = false; t.classList.remove("zn-sm"); const ma = document.getElementById("mainApp"), bd = document.getElementById("board"); if(ma && bd && getComputedStyle(ma).display !== "none" && bd.offsetParent !== null){ const r = bd.getBoundingClientRect(); if(r.top < innerHeight - 80){ t.style.top = Math.max(8, Math.round(r.top + 10)) + "px"; t.style.bottom = "auto"; } } }catch(e){} /* KURAL (bildirim yeri, 2026-11-09): etkinlik sayfasında bildirimler (düzey değişikliği vb.) tahtanın üst kenarında çıkar; alttaki Önceki/Karıştır/Sonraki düğmelerinin üstüne binmez */
if(zaNoteOn()) zaNoteText(t, text, type, from); else t.textContent = text; t.className = type === "down" ? "warn" : "ok"; t.style.display = "block"; try{ if(t.style.top){ t._zaFixed = true; zaToastPlace(t); zaToastWatch(t); } }catch(e){} clearTimeout(t._h); t._h = setTimeout(() => { t.style.display = "none"; }, 3200); }
function showLevelFlash(text, type, from){ try{
const flash = document.getElementById("levelFlash");
if(!flash || flash.offsetParent === null || ["settingsScreen","whoScreen","expertScreen","linkScreen"].some(id => { const e = document.getElementById(id); return e && getComputedStyle(e).display !== "none"; })) return showToast(text, type, from);
if(zaNoteOn()) zaNoteText(flash, text, type, from); else flash.textContent = text;
flash.className = "level-flash " + type;
flash.style.top = flash.style.left = flash.style.bottom = ""; flash._zaFixed = false;
flash.style.display = "block";
try{ if(getComputedStyle(flash).position === "fixed"){ flash._zaFixed = true; zaToastPlace(flash); zaToastWatch(flash); } }catch(e){}   /* bildirim içeriği örtmez kuralı: yatayda sabit konumlu düzey bildirimi de boş yere yerleşir */
clearTimeout(flash._hideTimer);
/* KURAL (konfeti zamanı, 2026-11-09): düzey bildiriminde konfeti yok */
flash._hideTimer = setTimeout(()=>{ flash.style.display = "none"; }, 4000);
}finally{ try{ if(type === "levelup" || type === "down"){ const fl = document.getElementById("levelFlash"); if(fl && fl.style.display === "block"){ clearTimeout(fl._hideTimer); fl._zaSticky = Date.now(); } const tt = document.getElementById("zaToast"); if(tt && tt.style.display === "block" && /Zorluk|zorluk/.test(tt.textContent)){ clearTimeout(tt._h); tt._zaSticky = Date.now(); } } }catch(e){} } }

function renderStageRow(){
try{ const __ex = currentExercise(); if(__ex && __ex.stages && currentStageIndex >= __ex.stages.length) currentStageIndex = 0; }catch(e){}   /* kaldırılmış aşama (strateji) kayıtlı kalmışsa ilk aşamaya dön */
try{ if(!stageOpen(currentExercise(), currentStageIndex)) currentStageIndex = 0; }catch(e){}   /* ikinci aşama kilidi: bu düzeyde kapalı aşama seçili kalmaz */
const row = document.getElementById("stageRow");
row.innerHTML = "";
if(currentExercise().stages.length <= 1 || currentExercise().stages.filter((st, i) => stageMinTier(currentExercise(), i) < 9).length <= 1){
row.style.display = "none";
return;
}
row.style.display = "";
currentExercise().stages.forEach((stage, i)=>{
const __min = stageMinTier(currentExercise(), i); if(__min >= 9) return;   /* bu dönemde olmayan aşamanın düğmesi çizilmez */
const __locked = currentCombo().t < __min;
const btn = document.createElement("button");
btn.className = "stage-btn" + (i===currentStageIndex ? " active" : "") + (stage.strategyOf != null || /Strateji/.test(stage.label) ? " strat" : "");
btn.textContent = `Aşama ${i + 1}`; btn.title = stage.label;   /* KURAL: aşama düğmelerinde yalnız "Aşama 1", "Aşama 2"… yazar; aşama adı düğmede gösterilmez */
if(recCfgNow && recCfgNow.s === i && recCfgNow.id === currentExercise().id){ btn.textContent = `Aşama ${i + 1} · ⭐ Uzman`; btn.classList.add("rec-stage"); }
if(__locked){ btn.classList.add("stage-locked"); btn.setAttribute("aria-disabled", "true"); btn.title = `${TIERS[__min].label} ile açılır`; }
btn.addEventListener("click", ()=>{
if(__locked){ try{ showToast(`Aşama ${i + 1}, ${TIERS[__min].label} ile açılır`, "down"); }catch(e){} return; }
currentStageIndex = i; zaTierRemember(currentExercise(), currentCombo().t, i);
renderStageRow();
newPage();
});
row.appendChild(btn);
});
}





const TOY_NAMES = { car:"araba", doll:"bebek", ball:"top", teddy:"ayıcık", puzzle:"yapboz", train:"tren", kite:"uçurtma", drum:"davul" };
const SEA_NAMES = { fish:"balık", dolphin:"yunus", octopus:"ahtapot", starfish:"deniz yıldızı", turtle:"kaplumbağa", crab:"yengeç", seahorse:"denizatı", shark:"köpekbalığı" };
const ANIMAL_NAMES = { dog:"köpek", cat:"kedi", cow:"inek", rabbit:"tavşan", elephant:"fil", parrot:"papağan", fish:"balık", penguin:"penguen" };
const OBJ_NAMES = {
umbrella_red:"kırmızı şemsiye", umbrella_blue:"mavi şemsiye", umbrella_green:"yeşil şemsiye",
pencil_yellow:"sarı kalem", pencil_green:"yeşil kalem", pencil_blue:"mavi kalem",
ball_soccer:"futbol topu", ball_basket:"basketbol topu", ball_beach:"deniz topu",
cap_blue:"mavi şapka", cap_green:"yeşil şapka", cap_beige:"bej şapka",
beanie_red:"kırmızı bere", beanie_gray:"gri bere", beanie_navy:"lacivert bere",
boots_yellow:"sarı çizme", boots_red:"kırmızı çizme", boots_green:"yeşil çizme"
};
const imgTag = (src) => `<img src="${src}" alt="" style="width:88%;height:88%;object-fit:contain;display:block;">`;
const animalImg = (k) => TA_ANIMALS[k] ? TA_ANIMALS[k]() : "";
const nbPool = (all) => isPre() ? all.slice(0, Math.max(3, Math.round(all.length * 0.6))) : all;
const NB_ANIMALS = ["dog","cat","cow","rabbit","elephant","parrot","fish","penguin"];
const NB_VEHICLES = ["bus","plane","ship","heli","fire","train"];
let nbAnimalPool = null, nbVehiclePool = null;

function objFamily(k){ return k.split("_")[0]; }
let peObjTriggers = ["umbrella_red"];
function pickPeObjTriggers(){
const fams = shuffleArray(Object.keys(SRH_OBJ_FAMILIES));
const pickIn = (f) => randomItem(SRH_OBJ_FAMILIES[f]);
let tr, g = 0;
do{ tr = stIx() === 1 ? [pickIn(fams[0]), pickIn(fams[1])] : [pickIn(fams[0])]; g++; } while(g < 20 && tr.join() === peObjTriggers.join());
peObjTriggers = tr; return tr;
}
function makePeObjGrid(n){
pickPeObjTriggers();
const famsAll = Object.keys(SRH_OBJ_FAMILIES);
const trigFams = peObjTriggers.map(objFamily);
const others = shuffleArray(famsAll.filter(f => !trigFams.includes(f))).slice(0, isPre() ? 2 : 3);
const fillPool = others.flatMap(f => SRH_OBJ_FAMILIES[f]);
const lurePool = trigFams.flatMap(f => SRH_OBJ_FAMILIES[f]).filter(k => !peObjTriggers.includes(k));
const tCount = Math.max(2 * peObjTriggers.length, Math.round(n * 0.2)), lCount = Math.min(n - tCount, Math.round(n * 0.15));
let flags, g = 0;
do{ flags = shuffleArray(Array.from({length:n}, (_, i) => i < tCount ? "T" : (i < tCount + lCount ? "L" : "N")));
let ok = flags[0] !== "T"; for(let i = 1; i < n; i++) if(flags[i] === "T" && flags[i-1] === "T") ok = false; if(ok) break; g++; } while(g < 500);   /* KURAL (Olay tetikleyicisi yeterli, 2026-12-02): her tetikleyici sayfada en az iki kez çıkar, ilk resim tetikleyici olmaz (Çift Tetikleyici okul öncesinde biri bir kez çıkıyordu) */
let ti = Math.floor(Math.random() * peObjTriggers.length);
const items = [];
flags.forEach((f, i) => {
let k, gg = 0;
do{ k = f === "T" ? peObjTriggers[(ti++) % peObjTriggers.length] : f === "L" ? randomItem(lurePool) : randomItem(fillPool); gg++; }
while(gg < 20 && items[i-1] && items[i-1].k === k);
items.push({ k });
});
return items;
}
const peObjMatch = (item) => peObjTriggers.indexOf(item.k);
const peObjName = (k) => trUpper(OBJ_NAMES[k] || k);
const SEA_KEYS = ["fish","dolphin","octopus","starfish","turtle","crab","seahorse","shark"];
const TOY_KEYS = ["car","doll","ball","teddy","puzzle","train","kite","drum"];
let seaPool = null, toyPool = null;
function pickSeaPool(){ seaPool = nbPool(shuffleArray(SEA_KEYS)); }
function pickToyPool(){ toyPool = nbPool(shuffleArray(TOY_KEYS)); }
/* KURAL (İleriye Dönük Bellek (Zaman) büyük resim, 2026-11-17): yönergede söylenen saniyede (Aşama 1'de bir, Aşama 2'de iki zaman noktası) tahtanın ortasında dört kart büyüklüğünde (2×2) bir deniz canlısı resmi çıkar, kısa bir ses duyulur. Çocuk adını söyler, resme dokunur; resim kapanır ve çocuk kaldığı yerden adlandırmaya devam eder. Resim önce tahtada olmayan canlılardan seçilir; iki zaman noktasında iki farklı canlı gelir. Süre durunca ya da sıfırlanınca resim kalkar; tahta yeniden çizilirse açık resim yeniden yerleşir. Dikey ve yatayda resim tam iki satır × iki sütun kaplar. Önceden belirtilen saniyede ekranda hiçbir şey değişmiyordu */
let ptRun = null;
function ptActive(){ try{ return currentExercise().id === "prospective-time"; }catch(e){ return false; } }
function ptPoints(){ return ptTimes.slice(0, stIx() === 1 ? 2 : 1); }
function ptPickKeys(n){ const onBoard = new Set((currentGrid || []).map(x => x && x.k)); const out = shuffleArray(SEA_KEYS.filter(k => !onBoard.has(k))).concat(shuffleArray(SEA_KEYS.filter(k => onBoard.has(k)))); return out.slice(0, n); }
function ptBegin(){ ptHide(); ptRun = ptActive() ? { shown:0, open:false, keys: ptPickKeys(2) } : null; }
function ptHide(){ const el = document.getElementById("ptBig"); if(el) el.remove(); if(ptRun) ptRun.open = false; }
function ptShow(i){ const board = document.getElementById("board"); if(!board || !ptRun) return; { const o = document.getElementById("ptBig"); if(o) o.remove(); }
  const key = ptRun.keys[i] || ptRun.keys[0], el = document.createElement("button"); el.type = "button"; el.id = "ptBig"; el.className = "pt-big"; el.dataset.k = key;
  el.innerHTML = `<span class="pt-img">${imgTag(SEA_IMAGES[key])}</span><span class="pt-say">Söyle, dokun</span>`;
  if(getComputedStyle(board).position === "static") board.style.position = "relative";
  board.appendChild(el); ptRun.open = true; ptRun.cur = i; ptPlace(); }
function ptPlace(){ try{ const el = document.getElementById("ptBig"), board = document.getElementById("board"); if(!el || !board) return;
  const cells = [...board.querySelectorAll(":scope > .cell")].map(c => ({ c, r: c.getBoundingClientRect() })).filter(x => x.r.width > 0); if(!cells.length) return;
  const xs = [...new Set(cells.map(x => Math.round(x.r.left)))].sort((a, b) => a - b), ys = [...new Set(cells.map(x => Math.round(x.r.top)))].sort((a, b) => a - b);
  const c0 = Math.max(0, Math.floor((xs.length - 2) / 2)), r0 = Math.max(0, Math.floor((ys.length - 2) / 2));
  const at = (cx, ry) => cells.find(x => Math.round(x.r.left) === xs[Math.min(cx, xs.length - 1)] && Math.round(x.r.top) === ys[Math.min(ry, ys.length - 1)]);
  const a = at(c0, r0) || cells[0], b = at(c0 + 1, r0 + 1) || a, br = board.getBoundingClientRect();
  const L = a.r.left - br.left - board.clientLeft + board.scrollLeft, T = a.r.top - br.top - board.clientTop + board.scrollTop;
  const W = Math.max(a.r.width * 2, b.r.right - a.r.left), H = Math.max(a.r.height * 2, b.r.bottom - a.r.top);
  Object.assign(el.style, { left: Math.round(L) + "px", top: Math.round(T) + "px", width: Math.round(W) + "px", height: Math.round(H) + "px" }); el.classList.toggle("pt-narrow", W < 120); }catch(e){} }   /* dar resimde (iPhone SE) yazı gizlenir, resim büyük kalır */
function ptTick(){ try{ if(!ptRun || !timerRunning || !ptActive()) return;
  if(ptRun.open){ if(!document.getElementById("ptBig")) ptShow(ptRun.cur); else ptPlace(); return; }   /* tahta yeniden çizildiyse açık resim geri gelir; yerleşim değişirse resim 2×2 kartın üstünde kalır */
  const pts = ptPoints(); if(ptRun.shown >= pts.length || elapsedMs < pts[ptRun.shown] * 1000) return;
  ptShow(ptRun.shown); ptRun.shown++; try{ beep(660, 990, 180, 0.14); }catch(e){} try{ vibrate(40); }catch(e){} }catch(e){} }
document.addEventListener("click", (ev) => { try{ if(ev.target.closest("#ptBig")){ ev.stopPropagation(); ptHide(); } }catch(e){} }, true);
window.addEventListener("resize", () => { setTimeout(() => { try{ ptPlace(); }catch(e){} }, zaRotD(220)); });


let wmState = null, wmTimers = [];
function wmClearTimers(){ wmTimers.forEach(t => clearTimeout(t)); wmTimers = []; }
function wmLater(fn, ms){ const st = wmState; wmTimers.push(setTimeout(() => { if(wmState === st && timerRunning) fn(); }, ms * (window.__wmSpeed || 1))); }
const WM_SPECS = {
"wm-same":  { trials:[14, 18, 22], preTrials:[9, 11, 13] },
"wm-seq":   { pics:[6, 6, 6], prePics:[4, 4, 4], startLen:[3, 4, 5], preStartLen:[1, 2, 3], rounds:5, preRounds:4 },   /* KURAL (Sırayı Hatırla düzeyleri, 2026-11-17): okul öncesi 4 resim, Başlangıç / Orta / Zor 1 / 2 / 3 dokunma; okul sonrası 6 resim, 3 / 4 / 5 dokunma. Dizi tur içinde uzamaz (önce doğru yapınca bir uzuyordu; resim 4/5/6 ve 6/8/8 idi). Tersten aşamasında uzunluk ters sıra tablosundan (BACK_LEN) */
"wm-where": { boxes:[6, 6, 6], preBoxes:[4, 4, 4], animals:[2, 4, 6], preAnimals:[2, 3, 4], rounds:2 }
};
function wmTier(){ return currentCombo().t; }
function wmBuild(){
const rid = currentExercise().id, id = arBase(rid), t = wmTier(), pre = isPre(), sp = WM_SPECS[id];   /* Ardıl İşlemleme uyarlamaları kuralı */
wmClearTimers();
if(id === "wm-same"){
const n = stIx() === 1 ? 2 : 1;
const T = (pre ? sp.preTrials : sp.trials)[t];
const pool = nbPool(shuffleArray(SEA_KEYS));
const seq = [];
const total = T + n;
const judged = Array.from({length:T}, (_, i) => i < Math.round(T * 0.35));
let flags, g = 0;
do{ flags = shuffleArray(judged.slice()); let run = 0, ok = true; for(const f of flags){ run = f ? run + 1 : 0; if(run > 2){ ok = false; break; } } if(ok) break; g++; } while(g < 300);
for(let i = 0; i < total; i++){
if(i < n){ let k; do{ k = randomItem(pool); } while(seq.length && seq[seq.length-1] === k && pool.length > 1); seq.push(k); continue; }
const isT = flags[i - n];
if(isT) seq.push(seq[i - n]);
else { let k, gg = 0; do{ k = randomItem(pool); gg++; } while(gg < 30 && (k === seq[i - n] || (n === 1 && k === seq[i-1] && false))); seq.push(k); }
}
wmState = { kind:"same", n, seq, idx:0, wrong:0, answered:0, total:T, phase:"idle", res:[] };
return seq.map((k, i) => ({ k, judged: i >= n, target: i >= n && seq[i] === seq[i - n] }));
}
if(id === "wm-seq"){
const K = (pre ? sp.prePics : sp.pics)[t], L0 = stIx() === 1 ? backLen() : (pre ? sp.preStartLen : sp.startLen)[t], R = (pre ? sp.preRounds : sp.rounds) + Math.min(3, t);   /* dizi ve yapım oyunlarında soru sayısı düzeyle artar · benzer oyunlar kuralı (dzSay ile aynı; bu dosya daha önce yüklenir) */
/* KURAL (Sırayı Hatırla çeşitliliği, 2026-12-23 z; kullanıcı — "Sırayı Hatırla oyununun varyasyonlarını kontrol et"): oyun hep aynı 8 oyuncaktan 4'ünü seçiyor, bir oyun boyunca aynı dört resim aynı yerde duruyordu; art arda iki turda aynı dizi de gelebiliyordu. Her oyunda bir tema seçilir (oyuncaklar · hayvanlar · taşıtlar; bir önceki oyunun teması yinelenmez), her turda resimler temanın havuzundan yeniden seçilir ve yerleri değişir, art arda iki tur aynı diziyi (tek dokunuşta aynı resmi) vermez. Parlayan Meyveler'de de her tur yeni meyve / sebzeler gelir. Yönerge temaya bağlı değildir ("Ekranda resimler var…") */
const fr = rid !== id, tema = fr ? "meyve" : wmSeqTema(), havuz = fr ? Object.keys(FRUIT_VEG_IMAGES) : tema === "hayvan" ? NB_ANIMALS.filter(k => animalImg(k)) : tema === "tasit" ? NB_VEHICLES.slice() : TOY_KEYS.slice(), pics = shuffleArray(havuz).slice(0, K);   /* Parlayan Meyveler: oyuncak yerine meyve ve sebze */
wmState = { kind:"seq", fr, tema, havuz, K, pics, maxLen:Math.min(K, L0), len:Math.min(L0, K), round:0, rounds:R, wrong:0, phase:"idle", seq:[], pos:0, back: stIx() === 1, res:[] };
return Array.from({length:R}, (_, i) => ({ round:i }));
}
const B = (pre ? sp.preBoxes : sp.boxes)[t], A = (pre ? sp.preAnimals : sp.animals)[t], R = sp.rounds;
wmState = { kind:"where", B, A, round:0, rounds:R, wrong:0, phase:"idle", boxes:[], ask:[], askIdx:0, res:[] };
return Array.from({length:R}, (_, i) => ({ round:i }));
}
function wmSizes(board){
const isLs = landscapeMQ.matches, W = (board.clientWidth || 360) - 24;
const H = isLs ? zaLsAvailH(board, 280) - 20 : Math.min(560 * tabletScale(), window.innerHeight - 280);
return { W, H, isLs };
}
/* Tablet katsayısı: ekranın kısa kenarı 700 noktayı geçiyorsa (iPad) resimler ve alanlar %50 büyür; telefonda 1 */
function tabletScale(){ const m = Math.min(window.innerWidth, window.innerHeight); return m >= 700 ? 1.5 : m >= 600 ? 1.25 : 1; }
function wmGridDims(count, W, H, maxCell, cap){ maxCell = Math.min(cap || 170, Math.max(maxCell, 110) * tabletScale()) * (window._fitK || 1);   /* yer varsa hücreler en az 110 noktaya kadar büyüyebilir; genişlik/yükseklik yine sınırlar */
const cands = [], dar = (window._fitK || 1) <= 0.61;   /* KURAL (en küçük ekranda seçenekler tek sıraya geçer, 2026-12-06; iPhone SE'de Kaç Küp Var?, Hangi Parça Uyar? Zor): tahta küçültme adımlarının sonuna gelindiyse (ölçek 0,6) uzun tek sıra da uygun sayılır — beş seçenek 3 + 2 yerine tek sıraya dizilir, tahta daha az küçülür, seçenekler 34 – 37 noktadan 44 noktaya yaklaşır. Öteki ekranlarda dizilim değişmez */
for(let cols = 1; cols <= count; cols++){
const rows = Math.ceil(count / cols);
const cell = Math.min(maxCell, Math.floor(Math.min((W - (cols - 1) * 10) / cols, (H - (rows - 1) * 10) / rows)));
cands.push({ cols, cell, empty: cols * rows - count });
}
/* KURAL: ızgarada son satır eksik kalmaz — hücre boyu en iyinin %60'ından (en az 56 nokta) küçük olmayan ve en/boy oranı 3'ü aşmayan dizilimler arasında boş hücresi en az olan seçilir (yalnız asal sayılarda kaçınılmaz) */
const best = Math.max(...cands.map(c => c.cell)); const ok = cands.filter(c => { const rows = Math.ceil(count / c.cols); return c.cell >= Math.max(best * 0.6, Math.min(dar ? 44 : 56, best)) && Math.max(rows / c.cols, c.cols / rows) <= (dar ? 6 : 3); });
const pool = ok.length ? ok : cands;
return pool.sort((a, b) => a.empty - b.empty || b.cell - a.cell || Math.abs(Math.ceil(count / a.cols) - a.cols) - Math.abs(Math.ceil(count / b.cols) - b.cols) || b.cols - a.cols)[0];
}

function renderWmBoard(){ try{
const board = document.getElementById("board");
board.style.display = "block"; board.style.minHeight = ""; board.style.padding = landscapeMQ.matches ? "6px 8px" : "12px";
board.style.gridTemplateColumns = ""; board.style.gridTemplateRows = ""; board.classList.remove("wide-grid");
if(!wmState) return;
const S = wmSizes(board), st = wmState;
if(st.kind === "same"){
const card = Math.min(S.isLs ? S.H - 30 : 230, S.W * (S.isLs ? 0.4 : 0.7));
const cur = st.phase === "idle" ? null : st.seq[st.idx];
const holding = st.phase === "hold";
const face = st.phase === "idle" ? `<span class="hold">▶ Başlat'a bas</span>` : st.phase === "gap" ? "" : imgTag(SEA_IMAGES[cur]).replace("88%", "82%").replace("88%", "82%");
const info = st.phase === "idle" ? `${st.n === 1 ? "Bir önceki" : "İki önceki"} kartla karşılaştır` : holding ? `<b>Aklında tut…</b>` : st.phase === "done" ? `Bitti!` : `Kart <b>${Math.max(1, st.idx - st.n + 1)}</b> / ${st.total}`;
const btns = `<div class="wm-btns"><button type="button" class="wm-btn same" data-ans="1" ${st.phase === "ask" ? "" : "disabled"}>AYNI</button><button type="button" class="wm-btn diff" data-ans="0" ${st.phase === "ask" ? "" : "disabled"}>FARKLI</button></div>`;
board.innerHTML = S.isLs
? `<div class="wm-wrap" style="flex-direction:row;justify-content:center;gap:22px;"><div class="wm-card ${st.flash || ""}" id="wmCard" style="width:${card}px;height:${card}px;">${face}</div><div style="display:flex;flex-direction:column;gap:12px;align-items:center;width:44%"><div class="wm-info">${info}</div>${btns}</div></div>`
: `<div class="wm-wrap"><div class="wm-info">${info}</div><div class="wm-card ${st.flash || ""}" id="wmCard" style="width:${card}px;height:${card}px;">${face}</div>${btns}</div>`;
return;
}
if(st.kind === "seq"){
const d = wmGridDims(st.pics.length, S.isLs ? S.W * 0.7 : S.W, S.H - 60, S.isLs ? 110 : 96);
const info = st.phase === "idle" ? `Resimler sırayla parlayacak` : st.phase === "show" ? `<b>İzle…</b>` : st.phase === "input" ? `<b>${st.back ? "Tersten" : "Aynı sırayla"}</b> dokun · ${st.pos}/${st.seq.length}` : st.phase === "done" ? "Bitti!" : "";
const dots = `<div class="wm-dots">${Array.from({length:st.rounds}, (_, i) => `<i class="${st.res[i] === true ? "on" : st.res[i] === false ? "off" : ""}"></i>`).join("")}</div>`;
const tapped = st.tapped || {};
const grid = `<div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + st.pics.map((k, i) => {
const cls = (st.lit === i ? " lit" : "") + (tapped[i] === "ok" ? " ok" : tapped[i] === "bad" ? " bad" : "");
const num = st.nums && st.nums[i] ? `<span class="num">${st.nums[i]}</span>` : "";
return `<div class="wm-pic${cls}" data-pic="${i}" style="width:${d.cell}px;height:${d.cell}px;">${imgTag(wmSeqSrc(k))}${num}</div>`; }).join("") + `</div>`;
board.innerHTML = `<div class="wm-wrap"><div class="wm-info">${info}</div>${dots}${grid}</div>`;
return;
}
const d = wmGridDims(st.B, S.isLs ? S.W * 0.68 : S.W, S.H - (S.isLs ? 108 : 90), 120);
const askK = st.phase === "ask" ? st.ask[st.askIdx] : null;
const info = st.phase === "idle" ? `Hayvanlar kutulara saklanacak` : st.phase === "show" ? `<b>Hangi hayvan nerede? Aklında tut…</b>` : st.phase === "done" ? "Bitti!" : "";
const askHtml = askK ? `<div class="wm-ask">${imgTag(animalImg(askK)).replace(/style="[^"]*"/, "")}<span>${trUpper(ANIMAL_NAMES[askK])} nerede?</span></div>` : `<div class="wm-info">${info}</div>`;
const dots = `<div class="wm-dots">${Array.from({length:st.rounds}, (_, i) => `<i class="${st.res[i] === true ? "on" : st.res[i] === false ? "off" : ""}"></i>`).join("")}</div>`;
const grid = `<div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + Array.from({length:st.B}, (_, i) => {
const a = st.boxes[i]; const open = st.phase === "show" || (st.opened && st.opened[i]);
const mark = st.mark && st.mark[i] ? " " + st.mark[i] : "";
return `<div class="wm-box${open ? " open" : ""}${mark}" data-box="${i}" style="width:${d.cell}px;height:${d.cell}px;">${a ? imgTag(animalImg(a)) : ""}<div class="lid">?</div></div>`; }).join("") + `</div>`;
board.innerHTML = `<div class="wm-wrap">${askHtml}${dots}${grid}</div>`;
}finally{ try{ zaTapRestore(); }catch(e){} } }
function wmStart(){
const st = wmState; if(!st || st.phase !== "idle") return;
if(st.kind === "same"){ wmSameShow(); return; }
if(st.kind === "seq"){ wmSeqRound(); return; }
wmWhereRound();
}
function wmFinish(){
const st = wmState; st.phase = "done"; renderWmBoard();
const wrong = st.wrong;
stopTimer();
showLevelFlash(wrong ? `Bitti! ${wrong} hata.` : "Bitti! Hiç hata yok 🎉", wrong ? "down" : "levelup");
}
function wmErr(){ wmState.wrong++; setErrorCount(currentErrorCount + 1); try{ vibrate(60); }catch(e){} gameSfx("wrong"); }
function wmSameShow(){
const st = wmState;
st.phase = "gap"; st.flash = ""; renderWmBoard();
wmLater(() => {
st.phase = st.idx < st.n ? "hold" : "ask"; renderWmBoard();
if(st.phase === "hold") wmLater(() => { st.idx++; wmSameShow(); }, 1300);
}, 180);
}
function wmSameAnswer(same){
const st = wmState; if(!st || st.phase !== "ask") return;
const target = st.seq[st.idx] === st.seq[st.idx - st.n];
const ok = (same === 1) === target;
st.answered++; st.flash = ok ? "ok" : "bad";
if(ok) gameSfx("correct"); else wmErr();
st.phase = "feedback"; renderWmBoard();
wmLater(() => { st.idx++; if(st.idx >= st.seq.length) wmFinish(); else wmSameShow(); }, 380);
}
/* Sırayı Hatırla çeşitliliği kuralı: sıradaki oyunun teması oyun başlayana dek sabittir (sayfa yeniden kurulsa da aynı tema görünür); oyun başlayınca sıradaki tema desteden çekilir — üç tema sırayla dolaşılır, bir önceki oyunun teması yinelenmez */
function wmSeqTema(){ if(!window.__zaSeqSira) wmSeqTemaIlerle(); return window.__zaSeqSira; }
function wmSeqTemaIlerle(){ const son = window.__zaSeqSira || null; let d = window.__zaSeqDeste || []; if(!d.length){ d = shuffleArray(["oyuncak", "hayvan", "tasit"]); if(son && d[0] === son) d.push(d.shift()); } window.__zaSeqSira = d.shift(); window.__zaSeqDeste = d; }
function wmSeqSrc(k){ const st = wmState || {}; return st.fr ? FRUIT_VEG_IMAGES[k] : st.tema === "hayvan" ? animalImg(k) : st.tema === "tasit" ? VEHICLE_IMAGES[k + "_f"] : TOY_IMAGES[k]; }
function wmSeqRound(){
const st = wmState;
const onceki = st.seqAd || null; if(st.round === 0 && !st.fr && !st._temaIlerledi){ st._temaIlerledi = true; try{ wmSeqTemaIlerle(); }catch(e){} } /* KURAL (Parlayan Meyveler / Sırayı Hatırla: resimler sırayla döner, dizi yinelenmez, 2026-12-28 b; kullanıcı — "Parlayan Meyveler oyununun varyasyonlarını kontrol et"; her dizi yeni kuralının bu oyundaki karşılığı): her turun resimleri havuzdan rastgele çekiliyordu — aynı meyve art arda turlarda yeniden geliyor, havuzdaki bazı resimler bir oyunda hiç görünmüyordu; yalnız bir önceki turun dizisi yasaktı, parlayan yer art arda aynı köşeden başlayabiliyordu. Artık resimler karılmış desteden sırayla çekilir (havuzdaki bütün resimler görünmeden hiçbiri yeniden gelmez), bir oyunda aynı dizi (aynı resimler aynı sırada) ikinci kez gelmez ve art arda iki tur aynı yerden başlamaz. Resim sayısı ve dizi uzunluğu değişmez */
if(st.havuz && st.round > 0){ const Kc = st.K || st.pics.length; if(!st._deste) st._deste = shuffleArray(st.havuz.filter(x => st.pics.indexOf(x) < 0)); const yeni = []; while(yeni.length < Kc){ if(!st._deste.length){ st._deste = shuffleArray(st.havuz.filter(x => yeni.indexOf(x) < 0)); if(!st._deste.length) break; } const x = st._deste.shift(); if(yeni.indexOf(x) < 0) yeni.push(x); } st.pics = yeni.length === Kc ? shuffleArray(yeni) : shuffleArray(st.havuz).slice(0, Kc); }   /* Sırayı Hatırla çeşitliliği kuralı: her tur yeni resimler */
st.seq = []; const K = st.pics.length; st._dizler = st._dizler || [];
for(let g = 0; g < 60; g++){ st.seq = []; if(g && g % 6 === 0 && st.havuz && st.round > 0) st.pics = shuffleArray(st.pics);   /* yeni dizi ancak aynı yerden başlayabiliyorsa resimlerin yeri değişir */
if(st.len <= K){ st.seq = shuffleArray(Array.from({length: K}, (_, i) => i)).slice(0, st.len); } else { while(st.seq.length < st.len){ const i = Math.floor(Math.random() * K); if(st.seq[st.seq.length-1] !== i) st.seq.push(i); } }
const ad = st.seq.map(i => st.pics[i]).join("|"); if((g >= 45 || st._dizler.indexOf(ad) < 0) && ad !== onceki && (g >= 30 || K < 3 || st._ilkYer == null || st.seq[0] !== st._ilkYer)) break; }
st.seqAd = st.seq.map(i => st.pics[i]).join("|"); st._dizler.push(st.seqAd); st._ilkYer = st.seq[0];   /* KURAL: resim sayısı yettikçe dizide her resim bir kez geçer (aynı resim iki kez yanmaz) */
st.pos = 0; st.tapped = {}; st.nums = {}; st.phase = "show"; st.lit = null; renderWmBoard();
const on = isPre() ? 850 : 700, off = 300;
st.seq.forEach((pi, k) => {
wmLater(() => { st.lit = pi; renderWmBoard(); gameSfx("pop"); }, 500 + k * (on + off));
wmLater(() => { st.lit = null; renderWmBoard(); }, 500 + k * (on + off) + on);
});
wmLater(() => { st.phase = "input"; renderWmBoard(); }, 500 + st.seq.length * (on + off) + 150);
}
function wmSeqTap(i){
const st = wmState; if(!st || st.phase !== "input") return;
const order = st.back ? st.seq.slice().reverse() : st.seq;
if(order[st.pos] === i){
st.tapped = {}; st.tapped[i] = "ok"; st.pos++; st.nums[i] = (st.nums[i] ? st.nums[i] + "," : "") + st.pos; gameSfx("correct"); renderWmBoard();
if(st.pos >= order.length){ st.res[st.round] = true; st.phase = "between"; wmLater(() => wmSeqNext(true), 700); }
} else {
st.tapped = {}; st.tapped[i] = "bad"; wmErr(); st.res[st.round] = false; st.phase = "between"; renderWmBoard();
st.nums = {}; order.forEach((pi, k) => { st.nums[pi] = (st.nums[pi] ? st.nums[pi] + "," : "") + (k + 1); });
wmLater(() => { renderWmBoard(); }, 250);
wmLater(() => wmSeqNext(false), 1500);
}
}
function wmSeqNext(success){
const st = wmState;
st.round++;
if(st.round >= st.rounds){ wmFinish(); return; }
/* Sırayı Hatırla düzeyleri kuralı: dizi uzunluğu düzeyle sabittir, doğru cevapta uzamaz */
wmSeqRound();
}
function wmWhereRound(){
const st = wmState;
const animals = shuffleArray(NB_ANIMALS).slice(0, st.A);
const slots = shuffleArray(Array.from({length:st.B}, (_, i) => i)).slice(0, st.A);
st.boxes = Array.from({length:st.B}, () => null); animals.forEach((a, k) => { st.boxes[slots[k]] = a; });
st.ask = shuffleArray(animals.slice()); st.askIdx = 0; st.opened = {}; st.mark = {}; st.roundWrong = 0;
st.phase = "show"; renderWmBoard();
const showMs = (isPre() ? 1600 : 1200) + st.A * (isPre() ? 800 : 600);
wmLater(() => { st.phase = "ask"; renderWmBoard(); if(gameMode) speakText(`${ANIMAL_NAMES[st.ask[0]]} nerede?`); }, showMs);
}
function wmWhereTap(i){
const st = wmState; if(!st || st.phase !== "ask") return;
const want = st.ask[st.askIdx];
const right = st.boxes.indexOf(want);
st.phase = "reveal";
if(i === right){ st.opened = {}; st.opened[i] = true; st.mark = {}; st.mark[i] = "ok"; gameSfx("correct"); }
else { st.opened = {}; st.opened[right] = true; st.mark = {}; st.mark[i] = "bad"; st.roundWrong++; wmErr(); }
renderWmBoard();
wmLater(() => {
st.opened = {}; st.mark = {}; st.askIdx++;
if(st.askIdx >= st.ask.length){
st.res[st.round] = st.roundWrong === 0; st.round++;
if(st.round >= st.rounds){ wmFinish(); return; }
wmWhereRound(); return;
}
st.phase = "ask"; renderWmBoard(); if(gameMode) speakText(`${ANIMAL_NAMES[st.ask[st.askIdx]]} nerede?`);
}, 900);
}
function handleWmTap(ev){
const ex = currentExercise(); if(!ex.isWm || !wmState) return;
const b = ev.target.closest("[data-ans],[data-pic],[data-box]"); if(!b) return;
if(!timerRunning){ showLevelFlash("Önce ▶ Başlat'a basın.", "down"); return; }
if(b.dataset.ans !== undefined) wmSameAnswer(Number(b.dataset.ans));
else if(b.dataset.pic !== undefined) wmSeqTap(Number(b.dataset.pic));
else wmWhereTap(Number(b.dataset.box));
}
document.getElementById("board").addEventListener("click", (ev) => { if(zaFastSeen(ev)) return; handleWmTap(ev); });
window.addEventListener("resize", () => { clearTimeout(window._wmResizeT); window._wmResizeT = setTimeout(() => { try{ if(currentExercise().isWm) renderWmBoard(); }catch(e){} }, zaRotD(150)); });




const HOUSE_NAMES = { cup:"fincan", scissors:"makas", clock:"saat", lamp:"lamba", comb:"tarak", pillow:"yastık", bucket:"kova", broom:"süpürge" };
const WILD_NAMES = { lion:"aslan", giraffe:"zürafa", zebra:"zebra", monkey:"maymun", bear:"ayı", fox:"tilki", squirrel:"sincap", hedgehog:"kirpi" };
const WILD_KEYS = Object.keys(WILD_NAMES), HOUSE_KEYS = Object.keys(HOUSE_NAMES);

const CAT_TOUCH = {
"cat-fruit": { stageOrder:[0, 1], groups:[["meyve","meyvelere"],["sebze","sebzelere"]], items:() => Object.keys(FRUIT_VEG_CATEGORY).map(k => ({ k, g: FRUIT_VEG_CATEGORY[k], src: FRUIT_VEG_IMAGES[k] })) },
"cat-living": { dyn: true, stageOrder:[0, 1], groups:[["canlı","canlılara"],["cansız","cansızlara"]], items:() => [] },   /* dinamik: kural tur başına değişir (catDynSpec) */
"cat-cold": { stageOrder:[1, 0], groups:[["soğuk","soğuklara"],["sıcak","sıcaklara"]], items:() => HOTCOLD_COLD.map(k => ({ k, g:"soğuk", src: HOTCOLD_IMAGES[k] })).concat(HOTCOLD_HOT.map(k => ({ k, g:"sıcak", src: HOTCOLD_IMAGES[k] }))) }
};
const catTarget = {};
/* Canlılara Dokun: hedef kuralı tur başına değişir (Hızlı Seç'in kural tablosu); düzey havuzu genişletir */
const CAT_PHRASE = { HAYVAN:"hayvanlara", EŞYA:"eşyalara", CANLI:"canlılara", CANSIZ:"cansızlara", YENİR:"yenilebilenlere", YENMEZ:"yenmeyenlere", UÇAR:"uçabilenlere", UÇMAZ:"uçamayanlara", SUDA:"suda yaşayanlara", KARADA:"karada yaşayanlara", TAŞIT:"taşıtlara", DEĞİL:"taşıt olmayanlara", SICAK:"sıcaklara", SOĞUK:"soğuklara", MEYVE:"meyvelere", SEBZE:"sebzelere", GİYİLİR:"giyilenlere", GİYİLMEZ:"giyilmeyenlere" };
const catDyn = {};   // id → { key, groups }
function catDynSpec(id){ let pool = (isPre() ? QS_TIER.pre : QS_TIER.post)[Math.min(currentCombo().t, 2)]; /* KURAL (yönerge dili, 2026-11-08): yönergeler ve oyun içi metinler günlük dille yazılır — "ötekiler" değil "diğerleri", "uyaklı" değil "sonu benzeyen" */ /* KURAL (Kurala Göre Dokun kural havuzu, 2026-11-08): İşlemleme Hızı'nda Sıcak–Soğuk: Dokun ve Meyve–Sebze: Dokun ayrı çalışmalar olduğu için Kurala Göre Dokun bu iki kuralı kullanmaz (aynı resimlerle iki aynı çalışma oluşuyordu) */ { const f = pool.filter(k => !["sicak", "meyve"].includes(k)); if(f.length) pool = f; } const prev = catDyn[id] ? catDyn[id].key : null; const s1 = catS1[id]; const key = (stIx() === 1 && s1 && s1.key && pool.includes(s1.key)) ? s1.key : (pool.length > 1 ? pickDifferent(pool, prev) : pool[0]);   /* Aşama 2 ("tersi") Aşama 1'deki kuralı korur */ const R = qsRules()[key];
  const groups = [[R.a.id + "_a", CAT_PHRASE[R.a.l] || R.a.l.toLocaleLowerCase("tr")], [R.b.id + "_b", CAT_PHRASE[R.b.l] || R.b.l.toLocaleLowerCase("tr")]]; catDyn[id] = { key, groups };
  const mk = (arr, g) => (arr || []).filter(Boolean).map((src, i) => ({ k: g + i, g, src }));   /* resmi olmayan öğe (eski resim dosyası) atlanır */
  return { groups, items: () => mk(R.a.pool, groups[0][0]).concat(mk(R.b.pool, groups[1][0]), isPre() ? [] : mk(R.a.trick, groups[0][0]).map(x => Object.assign(x, { k: "tA" + x.k })), isPre() ? [] : mk(R.b.trick, groups[1][0]).map(x => Object.assign(x, { k: "tB" + x.k }))) }; }
const catS1 = {};
function makeCatTouchGrid(n){ const id = currentExercise().id, spec = CAT_TOUCH[id].dyn ? catDynSpec(id) : CAT_TOUCH[id];
const gi = CAT_TOUCH[id].stageOrder ? CAT_TOUCH[id].stageOrder[Math.min(stIx(), 1)] : ((stIx() === 1 && catS1[id]) ? 1 - catS1[id].gi : (catTarget[id] === undefined ? Math.floor(Math.random() * 2) : 1 - catTarget[id]));
if(stIx() === 0) catS1[id] = { gi, key: catDyn[id] ? catDyn[id].key : null };   /* KURAL (içerik uyumu): ters kuralla çalışan ikinci aşama, önceki aşamanın kuralının gerçekten tersidir */   /* aşamalı çalışmada hedef aşamadan gelir (Aşama 1 / Aşama 2) */   // her sayfada / Karıştır'da hedef değişir
catTarget[id] = gi;
const tg = spec.groups[gi][0];
let all = spec.items();
if(isPre()){ const a = shuffleArray(all.filter(x => x.g === tg)).slice(0, 3), b = shuffleArray(all.filter(x => x.g !== tg)).slice(0, 3); all = a.concat(b); }
const T = all.filter(x => x.g === tg), O = all.filter(x => x.g !== tg);
const tCount = Math.round(n * 0.4);
let flags, g = 0;
do{ flags = shuffleArray(Array.from({length:n}, (_, i) => i < tCount)); let run = 0, ok = true; for(const f of flags){ run = f ? run + 1 : 0; if(run > 2){ ok = false; break; } } if(ok) break; g++; } while(g < 400);
const items = [];
flags.forEach((f, i) => { let it, gg = 0; do{ it = randomItem(f ? T : O); gg++; } while(gg < 20 && items[i-1] && items[i-1].k === it.k); items.push({ k: it.k, src: it.src, go: f }); });
return items;
}
const catTargetWord = (id) => { const sp = (CAT_TOUCH[id].dyn && catDyn[id]) ? catDyn[id] : CAT_TOUCH[id]; const gi = CAT_TOUCH[id].stageOrder ? CAT_TOUCH[id].stageOrder[Math.min(stIx(), 1)] : (catTarget[id] || 0); return sp.groups[gi]; };

let chState = null, chTimers = [];
function chClear(){ chTimers.forEach(t => clearTimeout(t)); chTimers = []; }
function chLater(fn, ms){ const st = chState; chTimers.push(setTimeout(() => { if(chState === st && timerRunning) fn(); }, ms * (window.__wmSpeed || 1))); }
const SEL_N = { post:[16, 20, 24], pre:[10, 12, 14] };   /* KURAL: seçim yapılan kart/deneme sayısı (Okul Öncesi = 3/5 oranı) */
const selCount = () => (isPre() ? SEL_N.pre : SEL_N.post)[Math.min(currentCombo().t, 2)];
const CH_TRIALS = SEL_N;
function chTrialCount(spec){ const tb = spec.trials || CH_TRIALS; return (isPre() ? tb.pre : tb.post)[Math.min(currentCombo().t, 2)]; }
const CHOICE = {};
/* Aynı doğru cevap art arda en çok maxRun kez: sorular değişmez, yalnızca tur içindeki sırası düzenlenir */
function limitRuns(arr, keyFn, maxRun){ if(!Array.isArray(arr) || arr.length < 3) return arr; const left = arr.map((x, i) => ({ x, i, k: String(keyFn(x)) })), out = [];
  while(left.length){ let run = 0; const last = out.length ? out[out.length - 1].k : null; for(let q = out.length - 1; q >= 0 && out[q].k === last; q--) run++;
    const cnt = {}; left.forEach(o => { cnt[o.k] = (cnt[o.k] || 0) + 1; }); const ok = left.filter(o => !(o.k === last && run >= maxRun)); const pool = ok.length ? ok : left;
    const mx = Math.max(...pool.map(o => cnt[o.k])); const pick = pool.find(o => cnt[o.k] === mx); out.push(pick); left.splice(left.indexOf(pick), 1); }
  return out.map(o => o.x); }
const qzAnsKey = (q) => { if(q && q.res !== undefined) return String(q.res); if(!q || !q.opts || q.ans == null) return JSON.stringify(q && q.ans); const h = String(q.opts[q.ans]); return h.replace(/<[^>]+>/g, "").trim() || h; };
const CH_NORUN = new Set(["switch-touch"]), QZ_NORUN = ["sem-decide","sent-verify","syl-touch","absurd-touch","rhyme-touch","overlap-count","mental-math"];
function chBuild(){
const id = currentExercise().id, spec = CHOICE[id];
chClear();
const ctx = spec.setup ? spec.setup() : {};
const trials = spec.trials_make(chTrialCount(spec), ctx); if(CH_NORUN.has(id)){ const R = limitRuns(trials, x => String(spec.correct(x)), 2); trials.splice(0, trials.length, ...R); }   /* aynı doğru tepki art arda en çok 2 */
chState = { id, spec, ctx, trials, idx:0, wrong:0, phase:"idle", flash:"", rts:[], picked:null };
try{ renderInstruction(); }catch(e){}   /* yönerge, yeni kurulan dizinin rastgele seçimine (ör. dur yüzü) göre yeniden yazılır */
return trials;
}
function chStart(){ try{ if(chState && chState.phase === "idle") chFirstGo(); }catch(e){} try{ if(!chState || chState.phase !== "idle") return; chNext(); }finally{ chBreakRuns(); } }
function chNext(){
const st = chState;
if(st.idx >= st.trials.length){ st.phase = "done"; st.t1 = performance.now(); renderChoiceBoard(); stopTimer(); showLevelFlash(st.spec.selfPaced ? `Bitti! ${st.trials.length - st.wrong} doğru, ${st.wrong} yanlış · toplam ${(((st.t1 - (st.t0 || st.t1)) / 1000)).toFixed(1).replace(".", ",")} sn · ortalama ${(((st.t1 - (st.t0 || st.t1)) / 1000) / Math.max(1, st.trials.length)).toFixed(1).replace(".", ",")} sn` : (st.wrong ? `Bitti! ${st.wrong} hata.` : "Bitti! Hiç hata yok 🎉"), st.wrong && !(st.spec.selfPaced && st.wrong <= st.trials.length * 0.1) ? "down" : "levelup"); return; }
if(st.idx === 0 && !st.t0) st.t0 = performance.now();
st.phase = "gap"; st.flash = ""; st.picked = null; renderChoiceBoard();
chLater(() => {
const myIdx = st.idx;
const ask = () => {
st.phase = "ask"; st.shownAt = performance.now(); renderChoiceBoard();
const w = st.spec.window ? st.spec.window() : 0;
if(w) chLater(() => { if(st.phase === "ask" && st.idx === myIdx) chAnswer(null); }, w);
};
/* showMs: uyaran önce bir süre oynatılır (düğmeler kapalı), sonra soru gelir — ör. Yaratık Sayma'da yaratıklar tek tek gelir */
const sm = st.spec.showMs ? st.spec.showMs(st.trials[myIdx], st) : 0;
if(sm){ st.phase = "show"; st.showAt = performance.now(); renderChoiceBoard(); try{ if(st.spec.onShow) st.spec.onShow(st.trials[myIdx], st); }catch(e){} chLater(() => { if(st.phase === "show" && st.idx === myIdx){ if(st.spec.noAsk && st.spec.noAsk(st.trials[myIdx], st)){ st.idx++; chNext(); } else ask(); } }, sm); }   /* noAsk: yalnız akılda tutulan öğe (N-Geri'nin ilk öğeleri) gösterilir, soru sorulmaz */
else ask();
}, st.spec.gap || 220);
}
/* KURAL (süresiz seçim, 2026-11-16): Büyük Şekil mi Küçük Şekil mi?, Ters Yöne Dokun, Çeldiriciyi Yoksay ve Tersine Sınıfla'da süre dolunca cevap otomatik yanlış sayılmaz — her deneme çocuk cevap verene kadar bekler. Değerlendirme toplam süre ve doğru/yanlış sayısına göredir; tepki hızı tablosundaki süre burada zaman sınırı değil HEDEF SÜREDİR (sonuç yorumunda kullanılır: ortalama hedefin altındaysa "akıcı", üstündeyse "doğru, biraz daha hızlanabilir"). Gelişimi farklı çocuklarda 3–4 sn sonra otomatik yanlış, performansı doğru ölçmüyor ve başarısızlık hissi yaratıyordu */
function chPacedSummary(st){ try{ const n = st.trials.length, w = st.wrong, ok = n - w, tot = Math.max(0, ((st.t1 || performance.now()) - (st.t0 || st.t1 || performance.now())) / 1000), avg = n ? tot / n : 0, tg = (st.spec.target ? st.spec.target() : 0) / 1000, f = (x) => x.toFixed(1).replace(".", ",");
  const note = w > Math.max(2, Math.round(n * 0.2)) ? "Acele etme; önce bak, sonra dokun." : (tg && avg <= tg) ? "Akıcı ve doğru! 🎉" : "Doğru! Biraz daha hızlanabilirsin.";
  return `<span class="ch-sum"><b>${n}</b> denemede <b style="color:var(--good)">${ok} doğru</b> · <b style="color:var(--bad)">${w} yanlış</b> · toplam <b>${f(tot)} sn</b> · ortalama <b>${f(avg)} sn</b><br><b>${note}</b></span>`; }catch(e){ return ""; } }
function chAnswer(btnId){
const st = chState; if(!st || st.phase !== "ask") return;
const tr = st.trials[st.idx];
const correct = st.spec.correct(tr, st.ctx);
const ok = btnId === correct;
if(btnId !== null && !tr.demo) st.rts.push(performance.now() - st.shownAt);
st.picked = btnId; st.flash = ok ? "ok" : "bad";
if(ok) gameSfx("correct"); else if(tr.demo){ gameSfx("soft"); } else {   /* örnek tur hata yazmaz */ st.wrong++; setErrorCount(currentErrorCount + 1); try{ vibrate(60); }catch(e){} gameSfx("wrong"); }
st.phase = "feedback"; renderChoiceBoard();
chLater(() => { st.idx++; chNext(); }, st.spec.fbMs ? st.spec.fbMs(ok, tr) : (ok ? 260 : (st.spec.tapStim ? 1400 : 520)));   /* resme dokunmalı çalışmalarda yanlışta düzeltme notu okunabilsin */
}
function chYan(wrap, kk, card){ wrap.style.display = "grid"; wrap.style.gridTemplateColumns = "auto auto"; wrap.style.justifyContent = "center"; wrap.style.alignItems = "center"; wrap.style.columnGap = "12px"; [...wrap.children].forEach(x => { if(x !== kk && x !== card) x.style.gridColumn = "1 / -1"; }); kk.style.gridRow = card.style.gridRow = "2"; }
/* KURAL (seçenek resimleri orantılı, 2026-12-18 a; kullanıcı: Şekil-Resim Eşleme'de görseller çok orantısız — uyaran kocaman, seçenek resimleri ve anahtar minicik): resimli seçenek düğmelerinde resim, düğme hücresinin %70'i kadar büyür (56 – 120 px; uyaranın %48'ini aşmaz); dikeyde uyaran kartı seçenek resminin 3,2 katını aşmaz (en az 150 px); anahtar tablette büyür. Uyaran kartı ayrıca sığdırma kuralıyla kalan yere göre küçülür */
function zaChImgPx(sp, buttons, W, isLs, stimSize){ if(sp.tapStim || !(buttons || []).some(b => /<img|<svg/i.test(b.html || ""))) return 0; const nC = Math.max(1, Math.min(buttons.length, (typeof sp.cols === "function" ? sp.cols(buttons.length) : sp.cols) || buttons.length)), tab = Math.min(window.innerWidth, window.innerHeight) >= 600;
  const alanW = isLs ? W * 0.46 : Math.min(W, tab ? 680 : 440), gap = tab ? 14 : 10, hucre = (alanW - gap * (nC - 1)) / nC; return Math.max(56, Math.min(120, Math.floor(Math.min(hucre * 0.7, stimSize * 0.48)))); }
function renderChoiceBoard(){ try{
const board = document.getElementById("board");
board.style.display = "block"; board.style.minHeight = ""; board.style.padding = landscapeMQ.matches ? "6px 8px" : "12px";
board.style.gridTemplateColumns = ""; board.style.gridTemplateRows = ""; board.classList.remove("wide-grid");
if(!chState) return;
const st = chState, sp = st.spec, isLs = landscapeMQ.matches;
const W = (board.clientWidth || 360) - 24, H = isLs ? zaLsAvailH(board, 280) - 16 : Math.min(560 * tabletScale(), window.innerHeight - 280);
let stimSize = Math.floor(Math.min(isLs ? H - 20 : 220 * tabletScale(), W * (isLs ? 0.42 : 0.75)));   /* tablette uyaran büyür */
if(!isLs && sp.fitRoom){ try{ const oda = (document.documentElement.classList.contains("run-focus") && window._rfMax ? window._rfMax : window.innerHeight - board.getBoundingClientRect().top - 10) - sp.fitRoom(W); if(oda < stimSize) stimSize = Math.max(110, Math.floor(oda)); }catch(e){} }   /* fitRoom: küçük telefonda uyaran kartı, altındaki seçeneklerle birlikte tek ekrana sığacak kadar küçülür (N-Geri) */
const __fk = (currentExercise() || {}).id + "|" + W + "|" + window.innerHeight + "|" + ((typeof currentCombo === "function" && currentCombo()) || {}).t, __fc = (window.__chFit = window.__chFit || {}); /* KURAL (seçmeli oyunda gösterim kartı çalışırken küçük kalmaz, 2026-12-11 f — tam denetim bulgusu): kısa ekranda kart, Başlat'tan önce alttaki düğme çubuğuna sığsın diye 76 – 118 px'e iner (seçenekler ekranda kuralı, 2026-12-09 k) ve bu ölçü çalışırken de kullanılıyordu. Oysa çalışırken başlık ve alt çubuk gizlenir: tahtanın 170 – 210 px'i boş kalıyor, kart küçük kalıyordu (N-Geri'de 90 px; kural en az 120 — 12 seçmeli oyun). Çalışırkenki ölçü ayrı tutulur: oyun başlarken çalışırkenki boş yere göre bir kez bulunur, oyun sürerken değişmez; kart kendi boyunda çizilir (büyütme ile şişirilmez), tahta ekrandan taşmaz. Başlat'tan önceki ve Bitir'den sonraki ölçü eskisi gibidir */
try{ const b0 = sp.buttons(st.ctx, st.trials[st.idx]), px0 = zaChImgPx(sp, b0, W, isLs, stimSize); if(px0 && !sp.wideStim && !isLs) stimSize = Math.min(stimSize, Math.max(150, Math.round(px0 * 3.2))); }catch(e){}   /* seçenek resimleri orantılı kuralı: uyaran, seçenek resminin 3,2 katını aşmaz */
const __rk = __fk + "|run", __cal = st.phase !== "idle" && st.phase !== "done", __taban = stimSize, __fz = sp.tapStim ? null : (__cal ? __fc[__rk] : __fc[__fk]);
if(!isLs && st.phase !== "idle" && __fz) stimSize = Math.min(stimSize, __fz.s);   /* sığdırma ölçüsü oyun sürerken değişmez (tahta oynamaz) */
const tr = st.trials[st.idx];
const stim = st.phase === "idle" ? `<span class="hold">▶ Başlat'a bas</span>` : st.phase === "done" ? `<span class="hold">Bitti!</span>` : st.phase === "gap" ? "" : sp.stim(tr, stimSize, st.ctx, st);   /* Tahmin Et – Yap – Karşılaştır katmanı: işaretli çalışmalarda */
const buttons = sp.buttons(st.ctx, tr);
try{ const px = zaChImgPx(sp, buttons, W, isLs, stimSize); if(px) board.style.setProperty("--chImg", px + "px"); else board.style.removeProperty("--chImg"); board.style.setProperty("--chKey", (Math.min(window.innerWidth, window.innerHeight) >= 600 ? Math.round(34 * Math.min(1.6, tabletScale())) : 34) + "px"); }catch(e){}   /* deneme bazlı düğmeler (Hızlı Seç: yer ve kural değişimi); tapStim: seçim resmin kendisine dokunarak */
const corr = st.phase === "feedback" ? sp.correct(tr, st.ctx) : undefined;
const btnHtml = sp.tapStim ? (st.phase === "ask" ? `<div class="aud-key" style="text-align:center">Resme dokun</div>` : "") : `<div class="ch-btns" style="grid-template-columns:repeat(${Math.min(buttons.length, (typeof sp.cols === "function" ? sp.cols(buttons.length) : sp.cols) || buttons.length)}, minmax(0, 1fr));">` + buttons.map(b => {
let cls = "";
if(st.phase === "feedback"){ if(b.id === st.picked) cls = st.flash === "ok" ? " ok" : " bad"; else if(b.id === corr && st.flash === "bad") cls = " show"; }
else if(st.phase === "ask" && tr && tr.demo && b.id === sp.correct(tr, st.ctx)) cls = " ch-hint";   /* örnek turda doğru düğme işaretli */
return `<button type="button" class="ch-btn${cls}" data-ch="${b.id}" ${st.phase === "ask" ? "" : "disabled"} style="${b.style || ""}">${b.html}</button>`; }).join("") + `</div>`;
const key = sp.key ? sp.key(st.ctx) : "";
const prog = st.phase === "idle" ? (sp.hint ? sp.hint(st.ctx) : "") : st.phase === "done" ? (sp.selfPaced ? chPacedSummary(st) : "") : (tr && tr.demo ? `<b>Örnek tur</b> · sayılmaz` : (() => { const dn = st.trials.filter(x => x.demo).length, dk = st.trials.slice(0, st.idx).filter(x => x.demo).length; return `Deneme <b>${Math.min(st.idx + 1 - dk, st.trials.length - dn)}</b> / ${st.trials.length - dn}`; })());
const banner = (st.phase !== "idle" && st.phase !== "done" && sp.banner) ? sp.banner(tr, st) : "";
/* KURAL (iki taraflı dokunmalı tahta büyük, 2026-12-10 h; kullanıcı isteği — "görselleri tahtayı bozmadan ve abartmadan büyütebildiğin kadar büyüt"): resmin kendisine dokunulan iki taraflı oyunlarda (Az Olanı Seç, Sayı Stroop, Boyut Stroop) yatayda sağ sütunda düğme yoktur; sütun yalnız anahtar ve deneme sayısı kadar yer tutar (160 – 230 px), kalan genişlik uyaran kutusuna verilir (boyunun en çok 2,1 katı). Önceden sağ sütun ekranın %46'sını boş tutuyor, tabaklar ve resimler küçük kalıyordu */
const tapW = isLs && sp.tapStim && sp.wideStim, sideW = tapW ? Math.round(Math.max(160, Math.min(230, W * 0.27))) : 0;
const boxW = sp.wideStim ? (tapW ? Math.min(W - 20 - sideW, Math.round(stimSize * 2.1)) : Math.min(W, stimSize * 1.8)) : stimSize;
const stimBox = `<div class="wm-card ${sp.tapStim ? "" : (st.flash || "")}" style="width:${boxW}px;height:${stimSize}px;${tapW ? "flex:0 0 auto;" : ""}${sp.tapStim ? "padding:0;" : ""}">${stim}</div>`;
board.innerHTML = isLs
? `<div class="wm-wrap" style="flex-direction:row;justify-content:center;gap:20px;">${stimBox}<div style="display:flex;flex-direction:column;gap:10px;align-items:center;${tapW ? `width:${sideW}px;flex:0 0 auto` : "width:46%"}">${key}${banner || `<div class="wm-info">${prog}</div>`}${btnHtml}</div></div>`
: `<div class="wm-wrap">${key}${banner || `<div class="wm-info">${prog}</div>`}${stimBox}${btnHtml}</div>`;
/* KURAL (seçenekler ekranda, 2026-12-09 k; kullanıcı kararı — dikeyde Şekil-Resim Eşleme (dokunmalı) açılınca resim düğmeleri ekranın altında kalıyordu): dikeyde seçmeli oyunlarda uyaran kartı, anahtar ve seçenek düğmeleri sayfa kaydırılmadan görünecek kadar küçülür (en az 90 px); ölçü Başlat'tan önce bir kez bulunur, oyun sürerken değişmez */
if(!isLs && !sp.tapStim && st.phase === "idle"){ const fit = () => { try{ if(!document.body.contains(board) || chState !== st || st.phase !== "idle") return; const card = board.querySelector(".wm-card"), wrap = board.querySelector(".wm-wrap"), ctl = document.querySelector(".controls"), sc = (typeof pageScroller === "function" ? pageScroller() : document.scrollingElement) || document.scrollingElement; if(!card || !wrap) return;
  const kk = board.querySelector(".ch-key"); card.style.height = card.style.width = stimSize + "px"; if(sp.wideStim) card.style.width = Math.min(W, stimSize * 1.8) + "px"; wrap.style.display = wrap.style.gridTemplateColumns = wrap.style.justifyContent = wrap.style.alignItems = wrap.style.columnGap = ""; [...wrap.children].forEach(x => { x.style.gridColumn = x.style.gridRow = ""; });
  const lim = (ctl && getComputedStyle(ctl).display !== "none" && getComputedStyle(ctl).position === "fixed" ? ctl.getBoundingClientRect().top : window.innerHeight) - 8, ov = () => wrap.getBoundingClientRect().bottom + (sc.scrollTop || 0) - lim;
  let ns = stimSize, yan = false; const o1 = ov();
  if(o1 > 2){ ns = Math.max(90, Math.floor(stimSize - o1)); card.style.height = ns + "px"; card.style.width = (sp.wideStim ? Math.min(W, ns * 1.8) : ns) + "px";
    if(kk && !sp.wideStim && ov() > 2){ yan = true; chYan(wrap, kk, card); const o2 = ov(); if(o2 > 2){ ns = Math.max(76, Math.floor(ns - o2)); card.style.height = card.style.width = ns + "px"; } } }   /* çok kısa ekranda anahtar uyaranın yanına geçer */
  if(ns < stimSize) __fc[__fk] = { s: ns, yan }; else delete __fc[__fk]; }catch(e){} };
  fit(); requestAnimationFrame(fit); setTimeout(fit, 160); setTimeout(fit, 600); }   /* başlık / anahtar resimleri yerleşince yeniden ölçülür */
if(!isLs && st.phase !== "idle" && __fz && __fz.yan){ try{ const wrap = board.querySelector(".wm-wrap"), kk = board.querySelector(".ch-key"), card = board.querySelector(".wm-card"); if(wrap && kk && card) chYan(wrap, kk, card); }catch(e){} }
/* seçmeli oyunda gösterim kartı çalışırken küçük kalmaz kuralı (yukarıda): çalışırkenki ölçü ilk çizimde bulunur; taşma ya da düzen değişikliği olursa 240 ms sonra bir kez düzeltilir */
if(!isLs && !sp.tapStim && __cal && !__fc[__rk]){ try{ const r = chRunFit(board, sp, __taban, W); r.rf = document.documentElement.classList.contains("run-focus"); __fc[__rk] = r; if(!st._rfT){ st._rfT = 1; const my = st; setTimeout(() => { try{ if(chState !== my || my.phase === "idle" || my.phase === "done" || landscapeMQ.matches) return; const b2 = document.getElementById("board"), w2 = b2 && b2.querySelector(".wm-wrap"), kay = __fc[__rk]; if(!w2 || !kay) return; const rfS = document.documentElement.classList.contains("run-focus"), tas = w2.getBoundingClientRect().height - (zaBoardLimit(b2) - 6); if(rfS !== kay.rf){ delete __fc[__rk]; renderChoiceBoard(); } else if(tas > 2 && kay.s > 76){ kay.s = Math.max(76, Math.floor(kay.s - tas)); renderChoiceBoard(); } }catch(e){} }, 240); } if(r.s < stimSize || r.yan){ renderChoiceBoard(); return; } }catch(e){} }
}finally{ try{ zaTapRestore(); }catch(e){} } }
/* seçmeli oyunda gösterim kartı çalışırken küçük kalmaz kuralı: kart, anahtar ve seçenekler çalışırkenki tahta sınırına sığacak en büyük boyu bulur (en az 90 px; anahtar yana geçince en az 76 px) */
function chRunFit(board, sp, taban, W){ const card = board.querySelector(".wm-card"), wrap = board.querySelector(".wm-wrap"); if(!card || !wrap || typeof zaBoardLimit !== "function") return { s: taban, yan: false }; const kk = board.querySelector(".ch-key"), lim = zaBoardLimit(board) - 6, ov = () => wrap.getBoundingClientRect().height - lim; const boy = (n) => { card.style.height = n + "px"; card.style.width = (sp.wideStim ? Math.min(W, n * 1.8) : n) + "px"; }; boy(taban); wrap.style.display = wrap.style.gridTemplateColumns = wrap.style.justifyContent = wrap.style.alignItems = wrap.style.columnGap = ""; [...wrap.children].forEach(x => { x.style.gridColumn = x.style.gridRow = ""; }); let ns = taban, yan = false; const o1 = ov(); if(o1 > 2){ ns = Math.max(90, Math.floor(taban - o1)); boy(ns); if(kk && !sp.wideStim && ov() > 2){ yan = true; chYan(wrap, kk, card); const o2 = ov(); if(o2 > 2){ ns = Math.max(76, Math.floor(ns - o2)); boy(ns); } else if(o2 < -6){ const enSinir = Math.floor(W - kk.getBoundingClientRect().width - 14), n2 = Math.min(taban, enSinir, Math.floor(ns - o2 - 4)); if(n2 > ns){ boy(n2); if(ov() > 2 || wrap.scrollWidth > wrap.clientWidth + 1) boy(ns); else ns = n2; } }   /* anahtar yana geçince açılan yer karta verilir */ } } return { s: ns, yan }; }
function handleChoiceTap(ev){
if(!currentExercise().isChoice || !chState) return;
const b = ev.target.closest("[data-ch]"); if(!b) return;
if(!timerRunning){ showLevelFlash("Önce ▶ Başlat'a basın.", "down"); return; }
chAnswer(b.dataset.ch);
}
document.getElementById("board").addEventListener("click", (ev) => { if(zaFastSeen(ev)) return; handleChoiceTap(ev); });
window.addEventListener("resize", () => { clearTimeout(window._chResizeT); window._chResizeT = setTimeout(() => { try{ if(currentExercise().isChoice) renderChoiceBoard(); }catch(e){} }, zaRotD(150)); });
const imgFill = (src, flip) => `<img src="${src}" alt="" style="width:82%;height:82%;object-fit:contain;display:block;${flip ? "transform:scaleX(-1);" : ""}">`;

CHOICE["sdmt-touch"] = {
setup: () => { const shapes = shuffleArray(["circle","triangle","square","star","heart"]); const pics = shuffleArray(HOUSE_KEYS).slice(0, SDMT_COUNT_BY_TIER[Math.min(currentCombo().t, 2)]);   /* anahtar düzeyle büyür: 2-3-4 (Şekil-Resim Eşleme 2-3-4, 2026-12-09 j) */
const pairs = pics.map((p, i) => ({ shape: shapes[i], img: p })); return { pairs, order: shuffleArray(pairs.map(p => p.img)) }; },
trials_make: (n, c) => { const a = [], iki = c.pairs.length <= 2; while(a.length < n){ const p = randomItem(c.pairs), L = a.length; if(!L || (iki ? !(L >= 2 && a[L-1].shape === p.shape && a[L-2].shape === p.shape) : a[L-1].shape !== p.shape)) a.push(p); } return a; },   /* iki eşte şekiller sırayla değişip ezberlenmesin diye en çok iki kez art arda gelebilir; daha çok eşte art arda gelmez */
stim: (t, sz) => `<svg viewBox="0 0 100 100" style="width:70%;height:70%">${sortShapeSVG(t.shape, "#1F2A33")}</svg>`,
buttons: (c) => c.order.map(k => ({ id: k, html: imgFill(HOUSE_IMAGES[k]) })),
correct: (t) => t.img,
key: (c) => `<div class="ch-key">${c.pairs.map(p => `<div class="ch-kp"><svg viewBox="0 0 100 100">${sortShapeSVG(p.shape, "#1F2A33")}</svg>${imgFill(HOUSE_IMAGES[p.img])}</div>`).join("")}</div>`,
cols: 5   /* deneme sayısı ortak kuraldan (SEL_N) */
};
const STROOP_T = [{ c:ACC.kirmizi, n:"KIRMIZI" }, { c:ACC.mavi, n:"MAVİ" }, { c:ACC.yesil, n:"YEŞİL" }, { c:ACC.turuncu, n:"TURUNCU" }, { c:ACC.mor, n:"MOR" }];
CHOICE["stroop-touch"] = {
setup: () => { const k = (isPre() ? [2, 3, 4] : [3, 4, 5])[Math.min(currentCombo().t, 2)];   /* KURAL (okul öncesinde seçenek sayısı 2 – 3 – 4, 2026-12-26 c; kullanıcı kararı — "3 – 3 – 4 seçenekli oyunları da 2 – 3 – 4 yapalım") */ const set = shuffleArray(STROOP_T.slice(0, 4)).slice(0, Math.min(k, 4)).concat(k >= 5 ? [STROOP_T[4]] : []); return { order: shuffleArray(set), set }; },   /* renk sayısı düzeyle büyür */
trials_make: (n, c) => { const set = (c && c.set) || STROOP_T.slice(0, 4); const inks = balancedSeq(n, set.map((x, i) => i), 1);   /* aynı mürekkep rengi art arda gelmez */
  const nCong = Math.round(n * 0.25), cong = balancedSeq(n, [true, false], 1, [nCong, n - nCong]); const a = []; let pw = -1;
  for(let i = 0; i < n; i++){ const ik = inks[i]; let wk = ik; if(!cong[i] || pw === ik){ const cand = set.map((x, j) => j).filter(j => j !== ik && j !== pw && (i === 0 || j !== inks[i - 1])); wk = cand.length ? randomItem(cand) : set.map((x, j) => j).find(j => j !== ik && j !== pw); if(wk === undefined) wk = set.map((x, j) => j).find(j => j !== ik); } pw = wk; a.push({ ink: set[ik].c, word: set[wk].n, cong: wk === ik }); }
  return a; },
stim: (t, sz) => `<span style="font-size:${Math.round(sz * 0.2)}px;font-weight:900;color:${t.ink};letter-spacing:1px">${t.word}</span>`,
buttons: (c) => c.order.map(x => ({ id: x.c, html: "", style: `background:${x.c};min-height:64px;` })),
correct: (t) => t.ink, cols: 0, wideStim: true   /* sütun = renk sayısı */
};
CHOICE["day-night-touch"] = {
setup: () => ({ order: shuffleArray(["sun","moon"]) }),
trials_make: (n) => { const f = makeDayNightGrid(n); return f.map(x => ({ k: x.k })); },
stim: (t) => imgFill(DN_IMAGES[t.k]),
buttons: (c) => c.order.map(k => ({ id: k, html: imgFill(DN_IMAGES[k]) })),
correct: (t) => t.k === "sun" ? "moon" : "sun", cols: 2
};
/* Dengeli dizi: değerler mümkün olduğunca eşit sayıda; aynı değer en çok maxRun kez art arda */
function balancedSeq(n, values, maxRun, counts){ const want = counts || values.map((v, i) => Math.floor(n / values.length) + (i < n % values.length ? 1 : 0)); let best = null;
  for(let tries = 0; tries < 60; tries++){ const bag = []; shuffleArray(values.map((v, i) => [v, want[i]])).forEach(([v, c]) => { for(let k = 0; k < c; k++) bag.push(v); }); const a = shuffleArray(bag); let ok = true, run = 1; for(let k = 1; k < a.length; k++){ run = a[k] === a[k - 1] ? run + 1 : 1; if(run > maxRun){ ok = false; break; } } if(ok) return a; best = a; }
  /* rastgele denemeler tutmadıysa: kalan sayısı en çok olan ve sıra kuralını bozmayan değeri seçerek kesin kur */
  const left = want.slice(), out = [];
  for(let k = 0; k < n; k++){ let run = 1; for(let q = out.length - 1; q > 0 && out[q] === out[q - 1]; q--) run++; const last = out.length ? out[out.length - 1] : undefined;
    const ok = values.map((v, i) => i).filter(i => left[i] > 0 && !(values[i] === last && run >= maxRun)); const pool = ok.length ? ok : values.map((v, i) => i).filter(i => left[i] > 0); if(!pool.length) break;
    const mx = Math.max(...pool.map(i => left[i])); const pick = randomItem(pool.filter(i => left[i] === mx)); out.push(values[pick]); left[pick]--; }
  return out.length === n ? out : (best || []); }
/* Ortadakinin Yönü (deniz canlıları): canlıların hepsi resimde SAĞA bakar; L = aynalanmış. N = yönsüz çeldirici. */
const FISH_KINDS_BY_TIER = [["fish","turtle"], ["fish","shark","turtle","seahorse"], ["fish","shark","turtle","seahorse"]], FISH_NEUTRAL = ["octopus","starfish","crab"];   /* ortadaki canlı her denemede değişir */
/* fishKindPrev: hiçbir yerde kullanılmıyordu, silindi (2026-11-09, 7. adım) */
function fishSpec(){ const t = Math.min(currentCombo().t, 2); return isPre()
  ? [{ side:1, cong:0.6, neu:0,   jitter:false }, { side:2, cong:0.5, neu:0,   jitter:false }, { side:2, cong:0.4, neu:0.2, jitter:true }][t]
  : [{ side:2, cong:0.5, neu:0,   jitter:false }, { side:2, cong:0.4, neu:0.2, jitter:true }, { side:3, cong:0.35, neu:0.2, jitter:true }][t]; }
CHOICE["fish-flanker"] = {
setup: () => { const t = Math.min(currentCombo().t, 2), kinds = FISH_KINDS_BY_TIER[t].filter(k => SEA_IMAGES[k]); return { kinds: kinds.length ? kinds : ["fish"], mix: t === 2, spec: fishSpec() }; },   /* Zor: yanlardaki canlı ortadakinden farklı tür */
trials_make: (n, c) => { const sp = (c && c.spec) || fishSpec(), kinds = (c && c.kinds) || ["fish"]; let prevK = null;
  const nNeu = Math.round(n * sp.neu), nCong = Math.round((n - nNeu) * sp.cong), nInc = n - nNeu - nCong;
  const conds = balancedSeq(n, ["C","I","N"], 2, [nCong, nInc, nNeu]), dirs = balancedSeq(n, ["L","R"], 2);
  return conds.map((cd, k) => { const dir = dirs[k]; const kind = kinds.length > 1 ? pickDifferent(kinds, prevK) : kinds[0]; prevK = kind; const fkind = c && c.mix && kinds.length > 1 ? pickDifferent(kinds, kind) : kind; return { dir, flank: cd === "C" ? dir : cd === "I" ? (dir === "L" ? "R" : "L") : "N", kind, fkind, side: sp.side, dy: sp.jitter ? randomItem([-22, 0, 22]) : 0, neu: randomItem(FISH_NEUTRAL) }; }); },
stim: (t, sz) => { const items = (t.side || 2) * 2 + 1, w = Math.min(19, Math.floor(92 / items)); const src = (k) => SEA_IMAGES[k] || SEA_IMAGES.fish;
  const one = (d, k) => d === "N" ? `<img src="${src(t.neu)}" alt="" style="width:${w}%;object-fit:contain">` : `<img src="${src(k || t.kind)}" alt="" style="width:${w}%;object-fit:contain;${d === "L" ? "transform:scaleX(-1);" : ""}">`;
  const side = Array.from({ length: t.side || 2 }, () => one(t.flank, t.fkind)).join("");
  return `<div style="display:flex;align-items:center;justify-content:center;gap:1%;width:100%;transform:translateY(${t.dy || 0}%)">${side}${one(t.dir, t.kind)}${side}</div>`; },
buttons: () => [{ id:"L", html:'<span style="font-size:34px;font-weight:900">◀</span>' }, { id:"R", html:'<span style="font-size:34px;font-weight:900">▶</span>' }],
correct: (t) => t.dir, cols: 2, wideStim: true
};


/* Hızlı Seç: ayrım kuralları. Her tur bir kural seçilir (bir önceki turdan farklı); düzey, kural havuzunu genişletir.
   Her kuralın iki yanı var: a (sol) ve b (sağ); a/b havuzları + yanıltıcı öğeler (trick). */
function qsRules(){ const W = WILD_IMAGES, H = HOUSE_IMAGES, V = VEHICLE_IMAGES, T = TOY_IMAGES, F = FRUIT_VEG_IMAGES, O = OS_IMAGES, OB = OBJECT_IMAGES, X = PAL_EXTRA_IMAGES, HC = HOTCOLD_IMAGES, TS = TASTE_IMAGES, S = SRH_IMAGES, P = PAIR_IMAGES, SC = SCENE_OBJ_IMAGES;
  const wild = WILD_KEYS.map(k => W[k]), house = HOUSE_KEYS.map(k => H[k]);
  const food = [F.apple, F.banana, F.orange, F.grapes, F.strawberry, F.carrot, F.cucumber, F.tomato, OB.bread, OB.chocolate, TS.candy, TS.simit, O.cheese, O.egg, HC.soup];
  return {
    animal:  { a:{ id:"animal", l:"HAYVAN", e:"🐾", pool: wild }, b:{ id:"thing", l:"EŞYA", e:"🏠", pool: house } },
    canli:   { a:{ id:"animal", l:"CANLI", e:"🌱", pool: wild, trick:[LIVING_IMAGES.tree, O.sunflower, O.sprout, PART_IMAGES[4]] }, b:{ id:"thing", l:"CANSIZ", e:"🪨", pool: house.concat([V.bus_f, V.train_f]), trick:[T.teddy, T.doll, T.train, T.car] } },
    yenir:   { a:{ id:"yes", l:"YENİR", e:"🍎", pool: food }, b:{ id:"no", l:"YENMEZ", e:"🚫", pool: house.concat([T.ball, T.kite, T.drum, P.hammer, P.key, X.sock, V.bus_f]) } },
    ucar:    { a:{ id:"yes", l:"UÇAR", e:"🐦", pool: [O.butterfly, X.bee, V.plane_f, V.heli_f, SC.bird, SC.balloon] }, b:{ id:"no", l:"UÇMAZ", e:"🐾", pool: [W.lion, W.zebra, W.bear, W.fox, W.giraffe, V.bus_f, V.train_f, V.ship_f, T.ball, HC.penguin] } },
    suda:    { a:{ id:"yes", l:"SUDA", e:"🌊", pool: qzCats().sea.items.map(x => x.src) }, b:{ id:"no", l:"KARADA", e:"🌳", pool: wild.concat([LIVING_IMAGES.tree]) } },   /* KURAL (suda/karada yaşayanlar, 2026-12-02; İşlemleme Hızı denetimi): kural "suda yaşayanlar / karada yaşayanlar"dır — yalnız canlılar gelir; gemi, otobüs, tren (canlı değil) ve kurbağa (hem suda hem karada yaşar, iki doğru cevap) bu kuralda kullanılmaz */
    tasit:   { a:{ id:"yes", l:"TAŞIT", e:"🚌", pool: [V.bus_f, V.plane_f, V.ship_f, V.heli_f, V.fire_f, V.train_f, LIVING_IMAGES.car] }, b:{ id:"no", l:"DEĞİL", e:"❌", pool: wild.concat(house, [F.apple, T.teddy, T.ball, T.kite]) } },
    sicak:   { a:{ id:"yes", l:"SICAK", e:"🔥", pool: [HC.fire, HC.soup, HC.sun, HC.iron, NI(1).tea] }, b:{ id:"no", l:"SOĞUK", e:"❄️", pool: [HC.snowman, HC.ice, HC.icecream, O.snowpile, O.snowman2] } },
    meyve:   { a:{ id:"yes", l:"MEYVE", e:"🍎", pool: [F.apple, F.banana, F.orange, F.grapes, F.strawberry, TS.watermelon, TS.lemon] }, b:{ id:"no", l:"SEBZE", e:"🥕", pool: [F.carrot, F.cucumber, F.pepper, F.broccoli, F.tomato, TS.chili] } },
    giyilir: { a:{ id:"yes", l:"GİYİLİR", e:"👕", pool: [P.shoe, X.sock, X.slipper, OB.jacket, OB.tshirt, OB.jeans, S.boots_yellow, S.beanie_red, S.cap_blue] }, b:{ id:"no", l:"GİYİLMEZ", e:"🚫", pool: house.concat([T.ball, P.hammer, F.apple, P.phone, T.drum]) } } }; }
const QS_TIER = { pre:[["animal","tasit"], ["yenir","giyilir","meyve"], ["ucar","suda","sicak"]], post:[["animal","canli"], ["yenir","tasit","giyilir"], ["ucar","suda","sicak","meyve"]] }   /* düzeyler örtüşmez: somut görsel ayrım → işlev/özellik → bilgi ve çıkarım */;
let qsRuleKey = null, qsRulePrev = null;
/* qsPools: hiçbir yerde kullanılmıyordu, silindi (2026-11-09, 7. adım) */   /* eski arayüz (testler ve olası dış kullanım) */
function qsPickRule(){ const pool = (isPre() ? QS_TIER.pre : QS_TIER.post)[Math.min(currentCombo().t, 2)]; qsRuleKey = pool.length > 1 ? pickDifferent(pool, qsRulePrev) : pool[0]; return qsRuleKey; }
function qsRule(){ const R = qsRules()[qsRuleKey || qsPickRule()]; ["a","b"].forEach(sd => { R[sd].pool = (R[sd].pool || []).filter(Boolean); if(R[sd].trick) R[sd].trick = R[sd].trick.filter(Boolean); }); return R; }
/* yönelme eki: büyük ünlü uyumu + ünlüyle bitiyorsa kaynaştırma y */
function trDat(w){ const last = w[w.length - 1].toLocaleLowerCase("tr"), vowels = "aeıioöuü"; const back = [...w.toLocaleLowerCase("tr")].reverse().find(c => vowels.includes(c)); const front = "eiöü".includes(back || "a"); return w + "'" + (vowels.includes(last) ? "y" : "") + (front ? "e" : "a"); }
const trCap = (w) => w.charAt(0) + w.slice(1).toLocaleLowerCase("tr");
/* Hızlı Seç düşündürücü öğeleri: anahtar adıyla resim sözlüklerinden bulunur; normal havuzdan çıkarılır, yalnızca düzeyin oranında gelir */
const QS_TRICKS = { yenir:{ a:["chili","lemon"], b:["ball"] }, tasit:{ a:["fire_f","heli_f"], b:["car","train"] }, giyilir:{ a:["beanie_red","cap_blue","boots_yellow"], b:[] }, ucar:{ a:["kite"], b:["penguin"] }, suda:{ a:["dolphin","starfish"], b:[] }, sicak:{ a:["iron"], b:[] }, meyve:{ a:["lemon","watermelon"], b:["pepper","chili"] } };
function qsImg(key){ const D = [() => FRUIT_VEG_IMAGES, () => TASTE_IMAGES, () => TOY_IMAGES, () => VEHICLE_IMAGES, () => HOTCOLD_IMAGES, () => SEA_IMAGES, () => OS_IMAGES, () => OBJECT_IMAGES, () => PAL_EXTRA_IMAGES, () => HOUSE_IMAGES, () => WILD_IMAGES, () => SRH_IMAGES, () => PAIR_IMAGES, () => SCENE_OBJ_IMAGES, () => NI(1), () => NI(2), () => NI(3), () => NI(4), () => NI(5)]; for(const f of D){ try{ const o = f(); if(o && o[key]) return o[key]; }catch(e){} } return null; }
function qsSide(rk, sd){ const R = qsRules()[rk], side = R[sd], T = QS_TRICKS[rk]; const base = (side.pool || []).filter(Boolean); if(!T) return { pool: base, trick: (side.trick || []).filter(Boolean) }; const tr = (T[sd] || []).map(qsImg).filter(Boolean); const set = new Set(tr); const pool = base.filter(x => !set.has(x)); return { pool: pool.length >= 4 ? pool : base, trick: tr.concat((side.trick || []).filter(Boolean)) }; }
/* Hızlı Seç düzey ayarları: düşündürücü öğe oranı · düğme yeri (0 sabit, 1 her sayfada, 2 her resimde) · Zor'da tur ortasında kural değişimi */
function qsTierCfg(){ const t = Math.min(currentCombo().t, 2); return { t, trickP: (isPre() ? [0, 0.15, 0.3] : [0, 0.2, 0.4])[t], swap: t, sw: t === 2 }; }
CHOICE["quick-sort"] = {
setup: () => { qsRule(); const cfg = qsTierCfg(), pool = (isPre() ? QS_TIER.pre : QS_TIER.post)[cfg.t]; const others = pool.filter(k => k !== qsRuleKey); const rule2 = cfg.sw && others.length ? randomItem(others) : null; return { rule: qsRuleKey, rule2, flip: cfg.swap === 1 ? Math.random() < 0.5 : false, cfg }; },
trials_make: (n, c) => { const cfg = c.cfg || qsTierCfg(), half = c.rule2 ? Math.floor(n / 2) : n; const cyc = {}; const next = (rk, sd) => { const key = rk + sd; if(!cyc[key]) cyc[key] = mkCycle(qsSide(rk, sd).pool); return cyc[key](); };
  const flips = cfg.swap === 2 ? balancedSeq(n, [false, true], 3) : []; const sides = balancedSeq(n, ["a", "b"], 3); const a = [];
  for(let k = 0; k < n; k++){ const rk = k < half ? c.rule : c.rule2, R = qsRules()[rk], sd = sides[k], side = R[sd]; const tricks = qsSide(rk, sd).trick; const trick = tricks.length && Math.random() < cfg.trickP;
    let src = trick ? randomItem(tricks) : next(rk, sd), g = 0; while(a.length && a[a.length - 1].src === src && g++ < 5) src = next(rk, sd);
    a.push({ src, g: side.id, rk, flip: cfg.swap === 2 ? flips[k] : false, sw: !!(c.rule2 && k === half), trick: !!trick }); }
  return a; },
stim: (t) => imgFill(t.src),
/* KURAL (Kural değişti uyarısı, 2026-11-16): uyarı resmin üstüne binmez — "Deneme" satırının yerinde, resmin üstünde ayrı bir şerit olarak çıkar (yatayda sağ sütunda, düğmelerin üstünde) */
banner: (t) => { if(!t || !t.sw) return ""; const R = qsRules()[t.rk]; return `<div class="ch-banner">${icI("refresh", 17, "#9A3412")} Kural değişti! <b>${R.a.l} – ${R.b.l}</b></div>`; },
buttons: (c, t) => { const R = qsRules()[(t && t.rk) || c.rule]; const sides = [R.a, R.b]; const f = c.cfg && c.cfg.swap === 2 ? !!(t && t.flip) : !!c.flip; if(f) sides.reverse(); return sides.map(sd => ({ id: sd.id, html: `<span style="font-size:30px">${sd.e}</span><b style="margin-left:6px">${sd.l}</b>` })); },
correct: (t) => t.g, cols: 2 };
let fgStop = "angry";
CHOICE["face-go"] = {
setup: () => { fgStop = pickDifferent(FACE_KEYS, fgStop); return { stop: fgStop }; },
trials_make: (n, c) => { const go = FACE_KEYS.filter(f => f !== c.stop); const a = []; const sN = Math.round(n * 0.28);
let S = sN; while(n - S > 3 * (S + 1)) S++;   /* dur yüzleri aralıklara kesin yerleşir: art arda gelmez, aralarda 1–3 "dokun" */
  const gaps = Array(S + 1).fill(0); for(let q = 0; q < S; q++) gaps[q] = 1; let rem = n - S - S; while(rem > 0){ const cand = gaps.map((x, q) => q).filter(q => gaps[q] < 3); if(!cand.length) break; gaps[randomItem(cand)]++; rem--; }
  const flags = []; gaps.forEach((x, q) => { for(let z = 0; z < x; z++) flags.push(false); if(q < S) flags.push(true); });
flags.forEach(f => a.push({ face: f ? c.stop : randomItem(go), stop: f })); return a; },
stim: (t) => imgFill(FACE_IMAGES[t.face]),
buttons: () => [{ id:"go", html:'<span style="font-size:30px">👆</span><b style="margin-left:8px;font-size:20px">DOKUN</b>' }],
correct: (t) => t.stop ? null : "go",
window: () => zaPace("face-go"), gap: 300, cols: 1
};
CHOICE["switch-touch"] = {
trials_make: (n) => { const a = []; let rule = Math.random() < 0.5 ? "same" : "flip"; const want = balancedSeq(n, ["front","back"], 2);   /* doğru tepki dengeli, en çok 2 kez art arda */
  for(let i = 0; i < n; i++){ if(i && Math.random() < 0.4) rule = rule === "same" ? "flip" : "same"; const v = randomItem(["bus","plane","ship","heli","fire","train"]); const back = rule === "same" ? want[i] === "back" : want[i] === "front"; a.push({ v, back, rule }); } return a; },
stim: (t, sz) => `<div style="width:100%;height:100%;border-radius:20px;box-shadow:inset 0 0 0 ${Math.round(sz * 0.05)}px ${t.rule === "same" ? "#1FA463" : "#FF9500"};display:flex;align-items:center;justify-content:center">${imgFill(VEHICLE_IMAGES[t.v + (t.back ? "_b" : "_f")])}</div>`,
buttons: () => [{ id:"front", html: imgFill(VEHICLE_IMAGES.bus_f) + '<b style="margin-left:4px">ÖN</b>' }, { id:"back", html: imgFill(VEHICLE_IMAGES.bus_b) + '<b style="margin-left:4px">ARKA</b>' }],
correct: (t) => { const seen = t.back ? "back" : "front"; return t.rule === "same" ? seen : (seen === "front" ? "back" : "front"); },
key: () => `<div class="ch-key" style="font-weight:800;font-size:13px;color:var(--ink);gap:12px;padding:6px 12px"><span><span class="target-swatch" style="background:#1FA463"></span>aynı yöndekine dokun</span><span><span class="target-swatch" style="background:#FF9500"></span>ters yöndekine dokun</span></div>`,
cols: 2
};
/* ===== Yürütücü İşlev · Paket 1 · dokunmalı çalışmalar ===== */
CHOICE["num-stroop"] = {
trials_make: (n) => { const t = Math.min(currentCombo().t, 2), nI = Math.round(n * [0.5, 0.6, 0.7][t]); const conds = balancedSeq(n, ["I","C"], 2, [nI, n - nI]), sides = balancedSeq(n, ["L","R"], 2);
  const CS = t === 0 ? [[2, 4], [2, 5], [3, 5]] : [[2, 3], [2, 4], [3, 4], [3, 5], [4, 5], [2, 5]];
  return conds.map((cd, k) => { let a, b; do{ a = 1 + Math.floor(Math.random() * 9); b = 1 + Math.floor(Math.random() * 9); } while(a === b || (t === 0 && Math.abs(a - b) < 3)); if(a < b){ const x = a; a = b; b = x; }   /* a: büyük rakam */
    const [lo, hi] = randomItem(CS), cong = cd === "C"; const big = { d: a, c: cong ? hi : lo }, small = { d: b, c: cong ? lo : hi };   /* uyumlu: büyük rakam daha çok */
    const left = sides[k] === "L"; return { L: left ? big : small, R: left ? small : big, valSide: left ? "L" : "R", moreSide: (big.c > small.c) === left ? "L" : "R", cong }; }); },
stim: (t, sz) => { const grp = (g, id) => `<div ${chSideAttr(id)}><div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;align-content:center;gap:2px 8px;font-weight:900;font-size:${Math.round(sz * (landscapeMQ.matches ? 0.27 : 0.235))}px;line-height:1;color:#1F2A33;pointer-events:none">${Array.from({length:g.c}, (_, i) => `<span>${g.d}</span>` + (g.c >= 4 && i === Math.ceil(g.c / 2) - 1 ? `<span style="flex-basis:100%;height:0"></span>` : "")).join("")}</div></div>`;   /* KURAL (iki taraflı dokunmalı tahta büyük, 2026-12-10 h): rakamlar kartı dolduracak boyda (dikeyde boyun %23,5'i, yatayda %27'si); 4 ve 5 rakam iki dengeli satıra bölünür (2 + 2, 3 + 2), "4 + 1" gibi yetim satır olmaz */
  const cs = stIx() === 1 ? t.valSide : t.moreSide, cg = t[cs]; const note = chSideNote(stIx() === 1 ? `Doğrusu: ${cg.d} — daha büyük rakam` : `Doğrusu: ${cg.c} tane olan — daha çok`);
  return `<div style="display:flex;width:100%;height:100%;align-items:center;position:relative">${grp(t.L, "L")}<div style="width:3px;height:70%;background:#C9D3DE;border-radius:2px"></div>${grp(t.R, "R")}${note}</div>`; },
buttons: () => [], tapStim: true,
correct: (t) => stIx() === 1 ? t.valSide : t.moreSide, cols: 2, wideStim: true
};
CHOICE["size-stroop"] = {
setup: () => ({ big: shuffleArray(SZ_BIG()), small: shuffleArray(SZ_SMALL()) }),
trials_make: (n, c) => { const t = Math.min(currentCombo().t, 2), nI = Math.round(n * [0.5, 0.6, 0.7][t]); const conds = balancedSeq(n, ["I","C"], 2, [nI, n - nI]), sides = balancedSeq(n, ["L","R"], 2); let pb = null, ps = null;
  return conds.map((cd, k) => { const b = pickDifferent(c.big, pb), s = pickDifferent(c.small, ps); pb = b; ps = s; return { b, s, cong: cd === "C", bigSide: sides[k] }; }); },
stim: (t) => { const one = (x, large, id) => `<div ${chSideAttr(id)}><img src="${x[1]}" alt="" style="width:${large ? 92 : 38}%;height:${large ? 92 : 38}%;object-fit:contain;pointer-events:none"></div>`;
  const L = t.bigSide === "L" ? one(t.b, t.cong, "L") : one(t.s, !t.cong, "L"), R = t.bigSide === "L" ? one(t.s, !t.cong, "R") : one(t.b, t.cong, "R");   /* uyumsuz: büyük hayvan küçük çizilir */
  const note = chSideNote(stIx() === 1 ? `Doğrusu: ${t.s[0]} — gerçekte daha küçük` : `Doğrusu: ${t.b[0]} — gerçekte daha büyük`);
  return `<div style="display:flex;width:100%;height:100%;align-items:center;position:relative">${L}<div style="width:3px;height:70%;background:#C9D3DE;border-radius:2px"></div>${R}${note}</div>`; },
buttons: () => [], tapStim: true,
correct: (t) => stIx() === 1 ? DIR_OPP[t.bigSide.toLowerCase()].toUpperCase() : t.bigSide, cols: 2, wideStim: true
};
CHOICE["spatial-stroop"] = {
setup: () => ({ D: spDirs() }),
trials_make: (n, c) => { const t = Math.min(currentCombo().t, 2), nI = Math.round(n * [0.5, 0.6, 0.7][t]); const conds = balancedSeq(n, ["I","C"], 2, [nI, n - nI]), words = balancedSeq(n, c.D, 2);
  return conds.map((cd, k) => { const w = words[k], pos = cd === "C" ? w : pickDifferent(c.D, w); return { w, pos, cong: cd === "C" }; }); },
stim: (t, sz) => `<div style="position:relative;width:100%;height:100%"><div style="position:absolute;left:50%;top:50%;width:8px;height:8px;margin:-4px;border-radius:50%;background:#C9D3DE"></div><b style="position:absolute;${SP_WORD_POS[t.pos]};font-size:${Math.round(sz * 0.12)}px;font-weight:900;letter-spacing:.02em;color:#1F2A33;white-space:nowrap">${SP_WORD[t.w]}</b></div>`,
buttons: (c) => dirButtons(c.D),
correct: (t) => stIx() === 1 ? t.pos : t.w, cols: 4, wideStim: true
};
CHOICE["anti-touch"] = {
setup: () => ({ D: atDirs() }),
trials_make: (n, c) => balancedSeq(n, c.D.map(d => DIR_OPP[d]), 2).map(p => ({ pos: p })), /* top, karşısında tuş olan yerde çıkar */
stim: (t, sz) => { const r = Math.round(sz * 0.2); return `<div style="position:relative;width:100%;height:100%"><div style="position:absolute;left:50%;top:50%;width:10px;height:10px;margin:-5px;border-radius:50%;background:#C9D3DE"></div><div style="position:absolute;${DIR_POS[t.pos]};transform:translate(-50%,-50%);width:${r}px;height:${r}px;border-radius:50%;background:#2E6FD8;box-shadow:0 0 0 6px rgba(46,111,216,.25)"></div></div>`; },
buttons: (c) => dirButtons(c.D),
correct: (t) => DIR_OPP[t.pos],
target: () => zaPace("anti-touch"), selfPaced: true, gap: 320, cols: 4, wideStim: true
};
/* ===== Yürütücü İşlev · Paket 2 · dokunmalı çalışmalar ===== */
CHOICE["less-more"] = {
setup: () => ({ treats: LM_TREATS(), won: 0 }),
trials_make: (n, c) => { const t = Math.min(currentCombo().t, 2), P = (isPre() ? LM_PAIRS.pre : LM_PAIRS.post)[t], sides = balancedSeq(n, ["L","R"], 2), seq = lmTreatSeq(n, c.treats); return sides.map((s, i) => { const [lo, hi] = randomItem(P); return { lo, hi, loSide: s, tr: seq[i] }; }); },
stim: (t, sz, c) => { let mk = null; if(chState && chState.phase === "feedback"){ if(!t.counted){ t.counted = true; t.good = chState.picked === t.loSide; t.got = t.good ? t.hi : t.lo; c.won += t.got; } mk = { n: t.got, good: t.good }; }   /* ödül: az olanı gösterince çok olanı alır */
  const L = t.loSide === "L", hiSide = L ? "R" : "L", lo = lmPlate(t.lo, t.tr[1], sz, mk && !mk.good ? mk : null, t.loSide, t.hi), hi = lmPlate(t.hi, t.tr[1], sz, mk && mk.good ? mk : null, hiSide, t.hi);
  const note = chSideNote("Az olanı göster, çoğu sana gelir");
  return `<div style="display:flex;width:100%;height:100%;align-items:center;gap:2%;position:relative">${L ? lo : hi}<div style="width:3px;height:70%;background:#C9D3DE;border-radius:2px"></div>${L ? hi : lo}${note}</div>`; },
buttons: () => [], tapStim: true,
correct: (t) => t.loSide, cols: 2, wideStim: true, gap: 420,
key: (c) => `<div class="ch-key" style="font-weight:800;font-size:14px;color:var(--ink);padding:6px 12px">🧺 Kazandığın: <b style="margin-left:4px">${c.won}</b></div>`
};
CHOICE["context-go"] = {
setup: () => { const pool = NB_ANIMALS.filter(k => animalImg(k)); const cue = pickDifferent(pool, axCue), tgt = pickDifferent(pool.filter(k => k !== cue), axTgt); axCue = cue; axTgt = tgt; return { cue, tgt, others: pool.filter(k => k !== cue && k !== tgt), support: Math.min(currentCombo().t, 2) === 0 }; },
trials_make: (n, c) => axSeq(n, c),
stim: (t, sz, c) => `<div style="position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center">${imgFill(animalImg(t.k))}${c.support && t.prev ? `<div style="position:absolute;left:4%;top:4%;width:26%;height:26%;border-radius:12px;background:#F2F5F8;border:2px solid #C9D3DE;display:flex;align-items:center;justify-content:center"><img src="${animalImg(t.prev)}" alt="" style="width:80%;height:80%;object-fit:contain;opacity:.75"></div>` : ""}</div>`,
buttons: () => [{ id:"go", html:'<span style="font-size:30px">👆</span><b style="margin-left:8px;font-size:20px">DOKUN</b>' }],
correct: (t) => t.go ? "go" : null,
window: () => zaPace("context-go"), gap: 300, cols: 1,
key: (c) => `<div class="ch-key" style="font-weight:800;font-size:13px;color:var(--ink);gap:8px;padding:6px 12px;align-items:center"><img src="${animalImg(c.cue)}" alt="" style="width:34px;height:34px;object-fit:contain"><span>sonra</span><img src="${animalImg(c.tgt)}" alt="" style="width:34px;height:34px;object-fit:contain"><span>gelirse → DOKUN</span></div>`
};
CHOICE["distract"] = {
setup: () => { const t = Math.min(currentCombo().t, 2); return { D: ["l","r","u","d"].slice(0, [2, 3, 4][t]), dist: stIx() === 1, nD: (isPre() ? [2, 3, 4] : [3, 5, 7])[t], pool: shuffleArray(picPool()) }; },
trials_make: (n, c) => balancedSeq(n, c.D, 2).map((d, i) => ({ dir: d, snd: c.dist && i % 3 === 1, ds: c.dist ? Array.from({length: c.nD}, (_, k) => ({ x: 4 + Math.random() * 78, y: 4 + Math.random() * 78, dx: (Math.random() - 0.5) * 90, dy: (Math.random() - 0.5) * 70, dur: 0.9 + Math.random() * 0.9, src: c.pool[(i * c.nD + k) % c.pool.length].src })) : [] })),
stim: (t, sz) => { if(t.snd && chState && chState.phase === "ask" && !t.played){ t.played = true; sfx("pop"); }
  const arrow = `<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:${Math.round(sz * 0.42)}px;height:${Math.round(sz * 0.42)}px">${stopArrowSVG(t.dir, "#1F2A33", "100%")}</div>`;
  const ds = t.ds.map(d => `<img src="${d.src}" alt="" class="ef-dist" style="left:${d.x}%;top:${d.y}%;width:18%;height:18%;object-fit:contain;--dx:${d.dx}px;--dy:${d.dy}px;animation:efFly ${d.dur}s ease-in-out infinite">`).join("");
  return `<div style="position:relative;width:100%;height:100%;overflow:hidden;border-radius:16px">${ds}${arrow}</div>`; },
buttons: (c) => dirButtons(c.D),
correct: (t) => t.dir,
target: () => zaPace("distract"), selfPaced: true, gap: 300, cols: 4, wideStim: true
};
CHOICE["grass-snow"] = {
setup: () => ({ order: shuffleArray(["green","white"]) }),
trials_make: (n) => makeDayNightGrid(n).map(x => ({ k: x.k === "sun" ? "grass" : "snow" })),
/* KURAL (Çimen–Kar gerçek resimle, 2026-12-12 b; kullanıcı isteği — "görsel oluşturalım ve ekleyelim"; resimleri kullanıcı gönderdi): çimen ve kar çizim değil, fotoğraf gerçekliğinde resimdir (EF_IMAGES.cimen, EF_IMAGES.kar; kareyi dolduran doku, köşeleri yuvarlak). Çizim yalnız soyut uyaranlarda kalır */
stim: (t) => `<img src="${EF_IMAGES[t.k === "grass" ? "cimen" : "kar"]}" alt="" data-cut="1" draggable="false" style="width:86%;height:86%;display:block;object-fit:cover;border-radius:14%">`,
buttons: (c) => c.order.map(col => ({ id: col, html: `<div style="width:54px;height:54px;border-radius:12px;background:${col === "green" ? ACC.yesil : "#FFFFFF"};border:3px solid #9AA8B5"></div>` })),
correct: (t) => t.k === "grass" ? "white" : "green", cols: 2
};
/* ===== Yürütücü İşlev · Paket 3 · dokunmalı çalışmalar ===== */
CHOICE["navon"] = {
setup: () => ({ col: randomItem([ACC.mavi, ACC.yesil, ACC.mor, ACC.kirmizi]), shapes: nvShapes() }),
trials_make: (n, c) => { const t = Math.min(currentCombo().t, 2), SH = (c && c.shapes) || nvShapes(); let cues; if(t === 0){ const first = Math.random() < 0.5 ? "big" : "small"; cues = Array.from({length:n}, (_, i) => i < n / 2 ? first : (first === "big" ? "small" : "big")); } else if(t === 1){ cues = []; let c = "big"; for(let i = 0; i < n; i++){ if(i && Math.random() < 0.3) c = c === "big" ? "small" : "big"; cues.push(c); } } else cues = balancedSeq(n, ["big", "small"], 2);
  const bigs = balancedSeq(n, SH, 2); return cues.map((cue, i) => { const big = bigs[i], small = pickDifferent(SH, big); return { cue, big, small, sw: i > 0 && cues[i - 1] !== cue }; }); },
stim: (t, sz, c) => { const lab = t.cue === "big" ? "BÜYÜK" : "KÜÇÜK"; const ic = t.cue === "big" ? `<svg viewBox="0 0 100 100" style="width:22px;height:22px"><rect x="8" y="8" width="84" height="84" rx="10" fill="none" stroke="#1F2A33" stroke-width="10"/></svg>` : `<svg viewBox="0 0 100 100" style="width:22px;height:22px"><rect x="32" y="32" width="36" height="36" rx="6" fill="none" stroke="#1F2A33" stroke-width="10"/></svg>`;
  return `<div style="position:relative;width:100%;height:100%"><div style="position:absolute;left:50%;top:3%;transform:translateX(-50%);display:flex;align-items:center;gap:6px;background:${t.sw ? "#FFF4E5" : "#F2F5F8"};border:2px solid ${t.sw ? "#F59E0B" : "#C9D3DE"};border-radius:999px;padding:2px 12px;font-weight:900;font-size:${Math.round(sz * 0.08)}px;color:#1F2A33;white-space:nowrap">${ic}${lab}${t.sw ? " · değişti!" : ""}</div><div style="position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);width:${Math.round(sz * 0.72)}px;height:${Math.round(sz * 0.72)}px">${navonSVG(t.big, t.small, c.col)}</div></div>`; },
buttons: (c) => ((c && c.shapes) || nvShapes()).map(s => ({ id: s, html: `<svg viewBox="0 0 100 100" style="width:40px;height:40px">${sortShapeSVG(s, "#1F2A33")}</svg>` })),
correct: (t) => t.cue === "big" ? t.big : t.small,
target: () => zaPace("navon"), selfPaced: true, gap: 300, cols: 4,
key: () => `<div class="ch-key" style="font-weight:800;font-size:13px;color:var(--ink);gap:12px;padding:6px 12px"><span>BÜYÜK → büyük şekil</span><span>KÜÇÜK → küçük şekiller</span></div>`
};
/* KURAL (Yaratık Sayma akışı, 2026-11-15): yaratıklar ve oklar ekranda yığın hâlinde değil, TEK TEK ve ritimle gelir (hız tablosundan, düzeyle hızlanır): önce "0'dan başla" işareti, sonra her yaratık zıplayarak ortaya çıkar (pıt sesi), ok gelince büyük "İLERİ SAY ▲" (yeşil, yükselen ses) ya da "GERİ SAY ▼" (kırmızı, alçalan ses) tabelası çıkar. Gösterim bitene kadar düğmeler kapalıdır, sonra "Kaça geldin?" sorulur. Her turun ilk denemesi ÖRNEK'tir: sayılar yaratıkların altında görünür. Yanlış cevapta çözüm yolu (her yaratığın altında o anki sayı) 3 sn gösterilir. Ekran döndürmede gösterim baştan başlamaz, kaldığı yerden sürer */
const ccStep = (t) => Math.round(zaPace("creature-count") * (t && t.demo ? 1.3 : 1));
function ccPath(t){ let v = 0, d = 1; return t.items.map(it => { if(it.arrow){ d = it.arrow; return { arrow: d, v }; } v += d; return { img: it.img, v }; }); }
const ccSign = (dir, sz) => `<div class="cc-sign ${dir > 0 ? "up" : "down"}" style="font-size:${Math.round(sz * 0.11)}px"><span style="font-size:${Math.round(sz * 0.3)}px;line-height:1">${dir > 0 ? "▲" : "▼"}</span><b>${dir > 0 ? "İLERİ SAY" : "GERİ SAY"}</b></div>`;
/* KURAL (N-Geri sunuş ve tepki, 2026-11-17): Hayvan, Taşıt ve Sayı N-Geri aynı düzende çalışır.
   Sunuş: öğe ekranın ortasında tek başına, büyük görünür; kendiliğinden gelir ve kapanır (hız tablosundan: okul öncesi 2,2 / 1,9 / 1,6 sn, okul sonrası 1,7 / 1,4 / 1,1 sn). Tahtaya dokunmak gerekmez.
   Tepki: öğe kapanınca altta üç seçenek çıkar; çocuk "bir önceki" (2-Geri'de "iki önceki") öğeye dokunur, uygulama sayar; cevap süresizdir. İlk öğe (2-Geri'de ilk iki öğe) yalnız akılda tutulur, soru sorulmaz. İlk soru örnektir: doğru seçenek işaretlidir, hata yazmaz.
   Seçenekler: doğru öğe, az önce görülen öğe ve başka bir öğe (2-Geri'de: iki önceki, bir önceki, az önceki). Art arda aynı öğe gelmez; 2-Geri'de son iki öğeden biri yinelenmez.
   Küçük telefonda (dikey) öğe kartı ve seçenekler küçülür; soru ekranı tek ekrana sığar, tahta kaymaz. Yatayda öğe solda, soru ve seçenekler sağdadır.
   Gösterilen öğe sayısı: okul öncesi 6 / 8 / 10, okul sonrası 10 / 12 / 14 (önce tabloda 9 / 12 / 15 ve 16 / 20 / 25 öğe vardı) — kolaylaştırma kuralı. Düzey yalnız hataya göre değişir */
const NB_T = { pre:[6, 8, 10], post:[10, 12, 14] };
function nbBack(){ return stIx() === 1 ? 2 : 1; }
function nbBtnH(){ return (!landscapeMQ.matches && window.innerHeight < 620) ? 76 : 96; }   /* küçük telefonda (dikey) seçenekler biraz kısalır: kart ve seçenekler tek ekrana sığar */
function nbTrials(n, pool, back){ const seq = []; while(seq.length < n){ const son = seq.slice(-back), c = pool.filter(k => !son.includes(k)); seq.push(randomItem(c.length ? c : pool)); }
let ornek = false; return seq.map((k, i) => { if(i < back) return { k, pass: true }; const ans = seq[i - back]; let opts = back === 2 ? [ans, seq[i - 1], k] : [ans, k]; const diger = shuffleArray(pool.filter(x => !opts.includes(x))); while(opts.length < 3 && diger.length) opts.push(diger.pop()); const t = { k, ans, opts: shuffleArray(opts) }; if(!ornek){ ornek = true; t.demo = true; } return t; }); }
function nbSpec(kind){ const face = (k, sz, btn) => kind === "num" ? `<b style="font-size:${btn ? 38 : Math.round(sz * 0.5)}px;line-height:1;color:var(--ink)">${k}</b>` : `<img ${btn ? 'class="nb-opt" ' : ""}src="${kind === "veh" ? VEHICLE_IMAGES[k + "_f"] : animalImg(k)}" alt="" style="width:88%;height:88%;object-fit:contain;display:block">`;
return {
setup: () => ({ back: nbBack(), pool: kind === "num" ? Array.from({length: isPre() ? 5 : 9}, (_, i) => i + 1) : nbPool(shuffleArray(kind === "veh" ? NB_VEHICLES.slice() : NB_ANIMALS.filter(k => animalImg(k)))) }),
trials_make: (n, c) => nbTrials(n, c.pool, c.back),
trials: NB_T, gap: 320, cols: 3,
showMs: () => zaPace("nback.goster"),
onShow: () => { try{ sfx("pop"); }catch(e){} },
noAsk: (t) => !!t.pass,
stim: (t, sz, c, st) => (st && st.phase === "show") ? face(t.k, sz, false) : `<span class="nb-q" style="font-size:${Math.round(sz * 0.42)}px">?</span>`,
buttons: (c, t) => { const st = chState, acik = !!(st && t && !t.pass && (st.phase === "ask" || st.phase === "feedback")); return ((t && t.opts) || c.pool.slice(0, 3)).map(k => ({ id: String(k), html: face(k, 0, true), style: "min-height:" + nbBtnH() + "px;" + (acik ? "" : "visibility:hidden;") })); },
fitRoom: (W) => 24 + 12 + (W < 330 ? 34 : 22) + 24 + nbBtnH() + 8,
correct: (t) => String(t.ans),
fbMs: (ok) => ok ? 520 : 1400,
hint: (c) => c.back === 2 ? "İlk iki öğeyi aklında tut; sonra <b>iki önceki</b> öğeye dokun" : "İlk öğeyi aklında tut; sonra <b>bir önceki</b> öğeye dokun",
banner: (t, st) => { const c = st.ctx, soru = st.trials.filter(x => !x.pass && !x.demo), kac = soru.indexOf(t) + 1; let tx;
  if(st.phase === "gap") tx = "&nbsp;"; else if(st.phase === "show") tx = t.pass ? "<b>Aklında tut</b>" : "İyi bak…"; else tx = `<b>${c.back === 2 ? "İki önceki" : "Bir önceki"}</b> hangisiydi?` + (t.demo ? " · <b>örnek</b>, sayılmaz" : ` · ${kac} / ${soru.length}`);
  return `<div class="wm-info nb-line">${tx}</div>`; }
}; }
CHOICE["nback-shape"] = nbSpec("ani"); CHOICE["nback-color"] = nbSpec("veh"); CHOICE["nback-number"] = nbSpec("num");
CHOICE["creature-count"] = {
trials_make: () => { const a = ccTrials(); if(a.length) a[0] = Object.assign({}, a[0], { demo: true }); return a; },   /* KURAL (Yaratık Sayma örnek turu, 2026-11-16): sayıların göründüğü ilk tur "Örnek tur"dur — toplam tur sayısı artmaz (kolaylaştırma kuralı), örnek deneme sayısına girmez, hata yazmaz; sorulduğunda doğru sayı işaretli gösterilir. Ardından gelen denemelerde sayı görünmez */
showMs: (t) => (t.items.length + 1) * ccStep(t) + 150,
onShow: (t, st) => { const step = ccStep(t), my = st.idx; t.items.forEach((it, k) => chLater(() => { if(st.phase !== "show" || st.idx !== my) return; try{ if(it.arrow) playSound(it.arrow > 0 ? "up" : "down"); else sfx("pop"); }catch(e){} }, (k + 1) * step)); },
stim: (t, sz, c, st) => {
  const ph = st ? st.phase : "ask", img = (t.items.find(x => x.img) || {}).img;
  if(ph === "show"){
    const step = ccStep(t), el = Math.max(0, performance.now() - (st.showAt || performance.now())), path = ccPath(t), big = Math.round(sz * 0.6);
    const slot = (html, k) => `<div class="cc-slot" style="animation-duration:${step}ms;animation-delay:${Math.round(k * step - el)}ms">${html}</div>`;
    const start = slot(`<div class="cc-start" style="font-size:${Math.round(sz * 0.1)}px"><span class="cc-zero" style="font-size:${Math.round(sz * 0.32)}px">0</span><b>${t.demo ? "Örnek tur · " : ""}0'dan başla</b><span style="color:${ACC.yesil}">▲ ileri say</span></div>`, 0);
    const rest = path.map((p, k) => slot(p.arrow ? ccSign(p.arrow, sz) : `<div class="cc-cr"><img src="${p.img}" alt="" style="width:${big}px;height:${big}px;object-fit:contain">${t.demo ? `<span class="cc-num" style="font-size:${Math.round(sz * 0.16)}px">${p.v}</span>` : ""}</div>`, k + 1)).join("");
    return `<div class="cc-stage">${start}${rest}</div>`; }
  if(ph === "feedback" && st.flash === "bad"){
    const w = Math.max(30, Math.round(sz * 0.15)), path = ccPath(t);
    return `<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;width:100%;height:100%;gap:4px"><div class="cc-path"><div class="cc-pt" style="width:${w}px"><span class="cc-zero" style="font-size:${Math.round(w * 0.55)}px">0</span></div>${path.map(p => p.arrow ? `<div class="cc-pt ${p.arrow > 0 ? "up" : "down"}" style="width:${Math.round(w * 0.7)}px;font-size:${Math.round(w * 0.6)}px">${p.arrow > 0 ? "▲" : "▼"}</div>` : `<div class="cc-pt" style="width:${w}px"><img src="${p.img}" alt="" style="width:${w}px;height:${w}px;object-fit:contain"><b style="font-size:${Math.round(w * 0.42)}px">${p.v}</b></div>`).join("")}</div><div class="cc-ans">Doğrusu: <b>${t.ans}</b></div></div>`; }
  if(t.demo) return `<div class="cc-ask">${img ? `<img src="${img}" alt="" style="width:${Math.round(sz * 0.3)}px;height:${Math.round(sz * 0.3)}px;object-fit:contain">` : ""}<b style="font-size:${Math.round(sz * 0.11)}px">Kaça geldin? <span style="color:${ACC.yesil}">${t.ans}</span></b><span style="font-size:${Math.round(sz * 0.075)}px;font-weight:800;color:var(--ink-soft)">Örnek: ${t.ans} sayısına dokun</span></div>`;
  return `<div class="cc-ask">${img ? `<img src="${img}" alt="" style="width:${Math.round(sz * 0.34)}px;height:${Math.round(sz * 0.34)}px;object-fit:contain">` : ""}<b style="font-size:${Math.round(sz * 0.13)}px">Kaça geldin?</b></div>`; },
buttons: (c, t) => (t ? t.opts : [0, 1, 2, 3]).map(v => ({ id: String(v), html: `<b style="font-size:26px">${v}</b>` })),
correct: (t) => String(t.ans), cols: 4, wideStim: true, gap: 350, trials: { post:[6, 8, 10], pre:[4, 5, 6] },
fbMs: (ok, t) => ok ? 700 : 3000,
key: () => `<div class="ch-key" style="font-weight:800;font-size:13px;color:var(--ink);gap:12px;padding:6px 12px"><span style="color:${ACC.yesil}">▲ ileri say</span><span style="color:${ACC.kirmizi}">▼ geri say</span></div>`
};
CHOICE["rev-sort"] = {
setup: () => ({ order: shuffleArray(["big", "small"]), col: randomItem([ACC.kirmizi, ACC.mavi, ACC.yesil, ACC.sari, ACC.mor]) }),
trials_make: (n, c) => balancedSeq(n, ["big", "small"], 2).map((z, i) => ({ z, s: randomItem(["square", "circle", "triangle"]), col: i % 2 ? c.col : pickDifferent([ACC.kirmizi, ACC.mavi, ACC.yesil, ACC.sari, ACC.mor], c.col) })),
stim: (t, sz) => { const px = Math.round(sz * (t.z === "big" ? 0.78 : 0.34)); return `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 100 100" style="width:${px}px;height:${px}px">${sortShapeSVG(t.s, t.col)}</svg></div>`; },
buttons: (c) => c.order.map(z => ({ id: z, html: `<div style="display:flex;flex-direction:column;align-items:center;gap:2px"><img src="${HOUSE_IMAGES.bucket}" alt="" style="width:${z === "big" ? 52 : 30}px !important;max-height:${z === "big" ? 52 : 30}px"><b style="font-size:13px">${z === "big" ? "BÜYÜK KOVA" : "KÜÇÜK KOVA"}</b></div>` })),
correct: (t) => stIx() === 1 ? (t.z === "big" ? "small" : "big") : t.z,
target: () => zaPace("rev-sort"), selfPaced: true, gap: 300, cols: 2
};
/* ===== Yürütücü İşlev · Paket 5 · dokunmalı ===== */
CHOICE["look-first"] = {
trials_make: () => lfTrials(),
/* KURAL (Önce Bak, Sonra Dokun · örnek ev kartına sığar, 2026-12-22 v; tam denetimde çıktı — okul öncesi telefonda örnek kartı 90 px'e inince "Bunun birebir aynısı hangisi?" yazısı kartın üstünden, ev de altından taşıyordu; örnek ev seçeneklerdeki evlerin üçte ikisi kadardı): soru yazısı kartın içinde değil, deneme satırının altındadır; örnek ev kartı doldurur (kartın %92'si), seçenekteki evin 1,5 katını aşmaz (yatayda kart büyüyünce örnek dev, seçenekler küçük kalmasın) — birebir karşılaştırma görevi */
stim: (t, sz) => lfHouse(t.base, Math.min(Math.round(sz * 0.92), Math.round((t && t.opts && t.opts.length > 4 ? 84 : 104) * 1.5))),
banner: (t, st) => { const dn = st.trials.filter(x => x.demo).length, dk = st.trials.slice(0, st.idx).filter(x => x.demo).length; return `<div class="wm-info">Deneme <b>${Math.min(st.idx + 1 - dk, st.trials.length - dn)}</b> / ${st.trials.length - dn}</div><div class="aud-key lf-soru" style="font-size:13px;text-align:center;margin:0">Bunun <b>birebir aynısı</b> hangisi?</div>`; },
buttons: (c, t) => (t ? t.opts : []).map((o, i) => ({ id: String(i), html: lfHouse(o, (t.opts.length > 4 ? 84 : 104)) })), correct: (t) => String(t.ans), cols: (n) => n > 4 ? 3 : 2,   /* KURAL: dört seçenek 2×2, altı seçenek 3×2 dizilir; hepsi tek ekranda */ gap: 400, trials: { post:[6, 8, 10], pre:[4, 5, 6] },
key: () => { const st = chState; if(!st || st.phase !== "done" || !st.rts.length) return ""; const mean = Math.round(st.rts.reduce((a, b) => a + b, 0) / st.rts.length / 100) / 10; return `<div class="ch-key" style="font-weight:800;font-size:13px;color:var(--ink);gap:10px;padding:6px 12px;flex-wrap:wrap;justify-content:center"><span>Ortalama ilk tepki: <b>${mean} sn</b></span><span>Hata: <b>${st.wrong}</b></span><span style="color:#5B6B78">${st.wrong >= 2 && mean < 2.5 ? "hızlı ve hatalı → bakmadan dokunuyor olabilir" : st.wrong === 0 ? "dikkatli karşılaştırdı" : "düşünerek ilerliyor"}</span></div>`; }
};

const PLAN_THINK_MS = () => isPre() ? 4000 : 5000;
let plnLockTimer = null;
function plnStartLock(){
if(!planThinkOn() || !planState) return;
planState.lockUntil = Date.now() + PLAN_THINK_MS() * (window.__wmSpeed || 1);
clearInterval(plnLockTimer);
plnLockTimer = setInterval(() => { if(!planState || Date.now() >= planState.lockUntil){ clearInterval(plnLockTimer); plnLockTimer = null; } try{ renderPlanBoard(); }catch(e){} }, 250);
renderPlanBoard();
}
const plnLocked = () => planThinkOn() && planState && planState.lockUntil && Date.now() < planState.lockUntil;


let rtState = null, rtTimers = [];
function rtClear(){ rtTimers.forEach(t => clearTimeout(t)); rtTimers = []; }
function rtLater(fn, ms){ const st = rtState; rtTimers.push(setTimeout(() => { if(rtState === st && timerRunning) fn(); }, ms * (window.__wmSpeed || 1))); }
/* KURAL (Gördüğün Şekilleri Bul 1 – 2 – 3 şekil; Renkleri Sırayla Seç ve Dolu Daireleri Göster 3 / 4 deneme, 2026-12-24 a; kullanıcı kararı): Gördüğün Şekilleri Bul'da okul öncesinde hatırlanacak şekil sayısı Başlangıç 1, Orta 2, Zor 3'tür (önce 2 – 3 – 4); okul sonrası 3 – 4 – 5 kalır. Renkleri Sırayla Seç (ve Şekilleri Sırayla Seç) ile Dolu Daireleri Göster her düzeyde okul öncesinde 3, okul sonrasında 4 denemedir (önce 2 / 3). Gördüğün Şekilleri Bul'un deneme sayısı aynı kalır (2 / 3) */
const RT_SPECS = {
"rt-shapes":   { k:[3, 4, 5], preK:[1, 2, 3], rounds:3, preRounds:2 },
"rt-position": { cells:[8, 10, 12], preCells:[4, 6, 8], k:[3, 4, 5], preK:[2, 2, 3], rounds:4, preRounds:3 },
"rt-colors":   { k:[3, 4, 5], preK:[2, 3, 4], rounds:4, preRounds:3 }
};
function rtBuild(){
const rid = currentExercise().id, id = arBase(rid), sp = RT_SPECS[id], t = currentCombo().t, pre = isPre();   /* Ardıl İşlemleme uyarlamaları kuralı */
rtClear();
const R = pre ? sp.preRounds : sp.rounds, K = (pre ? sp.preK : sp.k)[t];
rtState = { id, shp: rid !== id, K, R, round:0, wrong:0, phase:"idle", res:[], cells: sp.cells ? (pre ? sp.preCells : sp.cells)[t] : 0 };
return Array.from({length:R}, (_, i) => ({ round:i }));
}
function rtNewRound(){
const st = rtState, pre = isPre();
st.found = {}; st.marks = {}; st.pos = 0; st.roundWrong = 0;
if(st.id === "rt-shapes"){
const pool = []; SHAPES.forEach(sh => COLORS.forEach(c => pool.push({ shape: sh, color: c })));
const tg = shuffleArray(pool).slice(0, st.K);
const key = (x) => x.shape + x.color;
const near = shuffleArray(pool.filter(x => !tg.some(y => key(y) === key(x)) && tg.some(y => y.shape === x.shape || y.color === x.color)));
const far = shuffleArray(pool.filter(x => !tg.some(y => key(y) === key(x)) && !near.includes(x)));
const dis = near.concat(far).slice(0, st.K + (pre ? 1 : 2));
st.targets = tg; st.options = shuffleArray(tg.concat(dis));
} else if(st.id === "rt-position"){
st.lit = shuffleArray(Array.from({length:st.cells}, (_, i) => i)).slice(0, st.K);
st.colors = st.lit.reduce((a, i) => { a[i] = randomItem(COLORS); return a; }, {});
} else {
const pal = st.shp ? (pre ? ["circle","triangle","star","heart"] : ["circle","triangle","star","heart","rect"]) : pre ? COLORS.slice(0, 4) : COLORS.concat(["#7B4FD6"]);   /* Şekilleri Sırayla Seç: renk yerine şekil */
st.pal = shuffleArray(pal);
st.seq = []; while(st.seq.length < st.K){ const c = randomItem(pal); if(st.seq[st.seq.length-1] !== c) st.seq.push(c); }
}
st.phase = "study"; renderRtBoard();
const ms = (pre ? 1700 : 1200) * st.K + 800;
rtLater(() => { st.phase = "answer"; renderRtBoard(); if(gameMode && !st._cueSaid){ st._cueSaid = true;   /* tekrarlı yönerge yok kuralı (2026-12-04, tam oyun denetimi): "Şimdi gördüklerini bul." her turda yeniden okunuyordu; değişmeyen söz oyunda bir kez okunur, sonraki turlarda ekran değişimi yeter */ speakText(st.id === "rt-colors" ? (st.shp ? "Şimdi şekilleri aynı sırayla seç." : "Şimdi renkleri aynı sırayla seç.") : st.id === "rt-shapes" && st.K === 1 ? "Şimdi gördüğünü bul." : "Şimdi gördüklerini bul."); } }, ms);
}
function rtStart(){ if(rtState && rtState.phase === "idle") rtNewRound(); }
function rtEndRound(){
const st = rtState;
st.res[st.round] = st.roundWrong === 0; st.round++; st.phase = "between"; renderRtBoard();
rtLater(() => {
if(st.round >= st.R){ st.phase = "done"; renderRtBoard(); stopTimer(); showLevelFlash(st.wrong ? `Bitti! ${st.wrong} hata.` : "Bitti! Hiç hata yok 🎉", st.wrong ? "down" : "levelup"); return; }
rtNewRound();
}, 800);
}
function rtErr(){ rtState.wrong++; rtState.roundWrong++; setErrorCount(currentErrorCount + 1); try{ vibrate(60); }catch(e){} gameSfx("wrong"); }
function rtTap(i){
const st = rtState; if(!st || st.phase !== "answer") return;
if(st.id === "rt-shapes"){
if(st.found[i]) return;
const o = st.options[i], hit = st.targets.some(t => t.shape === o.shape && t.color === o.color);
st.found[i] = true; st.marks[i] = hit ? "ok" : "bad";
if(hit) gameSfx("correct"); else rtErr();
renderRtBoard();
const got = Object.keys(st.marks).filter(k => st.marks[k] === "ok").length;
if(got >= st.K) rtEndRound();
} else if(st.id === "rt-position"){
if(st.found[i]) return;
const hit = st.lit.includes(i);
st.found[i] = true; st.marks[i] = hit ? "ok" : "bad";
if(hit) gameSfx("correct"); else rtErr();
renderRtBoard();
if(st.lit.every(x => st.found[x])) rtEndRound();
} else {
const c = st.pal[i];
if(c === st.seq[st.pos]){ st.pos++; st.marks = {}; st.marks[i] = "ok"; gameSfx("correct"); renderRtBoard(); if(st.pos >= st.seq.length) rtEndRound(); }
else { st.marks = {}; st.marks[i] = "bad"; rtErr(); st.reveal = true; renderRtBoard(); rtLater(() => { st.reveal = false; rtEndRound(); }, 900); st.phase = "between"; }
}
}
function renderRtBoard(){ try{
const board = document.getElementById("board");
board.style.display = "block"; board.style.minHeight = ""; board.style.padding = landscapeMQ.matches ? "6px 8px" : "12px";
board.style.gridTemplateColumns = ""; board.style.gridTemplateRows = ""; board.classList.remove("wide-grid");
if(!rtState) return;
const st = rtState, isLs = landscapeMQ.matches;
const W = (board.clientWidth || 360) - 24, H = isLs ? zaLsAvailH(board, 280) - 70 : Math.min(520 * tabletScale(), window.innerHeight - 320);
const dots = `<div class="wm-dots">${Array.from({length:st.R}, (_, i) => `<i class="${st.res[i] === true ? "on" : st.res[i] === false ? "off" : ""}"></i>`).join("")}</div>`;
const info = st.phase === "idle" ? "▶ Başlat'a bas" : st.phase === "study" ? "<b>İyi bak, aklında tut…</b>" : st.phase === "answer" ? (st.id === "rt-colors" ? `<b>Aynı sırayla</b> seç · ${st.pos}/${st.seq.length}` : st.id === "rt-shapes" && st.K === 1 ? "<b>Gördüğünü bul</b>" : "<b>Gördüklerini bul</b>")   /* tek öğeli düzeyde yönerge tekil kuralı (2026-12-24 a) */ : st.phase === "done" ? "Bitti!" : "";
let body = "";
if(st.id === "rt-shapes"){
const list = st.phase === "study" ? st.targets : (st.phase === "idle" ? [] : st.options);
const d = wmGridDims(Math.max(1, list.length), W, H, 100);
body = `<div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + list.map((o, i) => `<div class="wm-pic${st.phase === "study" ? "" : ""}${st.marks && st.marks[i] && st.phase !== "study" ? " " + st.marks[i] : ""}" data-rt="${i}" style="width:${d.cell}px;height:${d.cell}px;"><div style="width:72%;height:72%">${shapeSVG(o.shape, o.color)}</div></div>`).join("") + `</div>`;
} else if(st.id === "rt-position"){
const n = st.cells, d = wmGridDims(n, W, H, 96);
body = `<div class="wm-grid" style="grid-template-columns:repeat(${d.cols}, ${d.cell}px);">` + Array.from({length:n}, (_, i) => {
const show = st.phase === "study" && st.lit.includes(i);
const mark = st.phase !== "study" && st.marks && st.marks[i];
const fill = show ? st.colors[i] : (mark === "ok" ? st.colors[i] : null);
return `<div data-rt="${i}" style="width:${d.cell}px;height:${d.cell}px;cursor:pointer;${mark === "bad" ? "animation:trlShake .3s;" : ""}">${fill ? litCircleHTML(true, fill) : `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="${mark === "bad" ? "#E5484D" : "#D9DEE2"}" stroke-width="5"/></svg>`}</div>`; }).join("") + `</div>`;
} else {
const sz = Math.min(100 * tabletScale(), Math.floor((W - 8 * 6) / Math.max(st.K, 5)), isLs ? Math.floor((H + 50) / 3.4) : 100 * tabletScale());
const slots = st.phase === "study" || st.reveal
? st.seq.map(c => `<span class="rt-sw" style="width:${sz}px;height:${sz}px;${rtSwBg(st, c)};cursor:default"></span>`).join("")
: st.phase === "idle" ? "" : (st.seq || []).map((c, i) => i < st.pos ? `<span class="rt-sw" style="width:${sz}px;height:${sz}px;${rtSwBg(st, c)};cursor:default"></span>` : `<span class="rt-slot" style="width:${sz}px;height:${sz}px"></span>`).join("");
const pc = isLs ? (st.pal || []).length || 5 : 3, psz = isLs ? Math.min(70, Math.floor((W - 12 * pc) / pc), Math.floor(H * 0.45)) : Math.min(76, sz + 12);
const pal = st.phase === "answer" || st.phase === "between" ? `<div class="rt-pal" style="grid-template-columns:repeat(${pc}, ${psz}px);">` + st.pal.map((c, i) => `<span class="rt-sw${st.marks && st.marks[i] ? " " + st.marks[i] : ""}" data-rt="${i}" style="width:${psz}px;height:${psz}px;${rtSwBg(st, c)}"></span>`).join("") + `</div>` : "";
body = `<div class="rt-slots">${slots}</div>${pal}`;
}
board.innerHTML = `<div class="wm-wrap"><div class="wm-info">${info}</div>${dots}${body}</div>`;
}finally{ try{ zaTapRestore(); }catch(e){} } }
function handleRtTap(ev){
if(!currentExercise().isRt || !rtState) return;
const b = ev.target.closest("[data-rt]"); if(!b) return;
if(!timerRunning){ showLevelFlash("Önce ▶ Başlat'a basın.", "down"); return; }
rtTap(Number(b.dataset.rt));
}
document.getElementById("board").addEventListener("click", (ev) => { if(zaFastSeen(ev)) return; handleRtTap(ev); });
window.addEventListener("resize", () => { clearTimeout(window._rtResizeT); window._rtResizeT = setTimeout(() => { try{ if(currentExercise().isRt) renderRtBoard(); }catch(e){} }, zaRotD(150)); });


/* KURAL (Dinleme Aralığı cümleleri ses listesinde, 2026-12-23 z; kullanıcı — “oyun içi konuşma eski ses ile oluyor; benzer durumları gözden geçir”): bu havuzdaki bütün cümleler (t, f, bt, bf) Ses Üretici metin listesinde (zihin-ses-metinler.js) bulunur — yalnız denetimde rastlananlar değil. Havuza cümle eklenince listeye de eklenir; yoksa o cümleyi cihaz sesi okur. */
const SPAN_BANK = [
{ k:"dog",      n:"köpek",       img:() => TA_ANIMALS.dog(),      t:"Köpekler havlar.",               f:"Köpekler uçar.",                bt:"Bu hayvan havlar.",          bf:"Bu hayvan uçar." },
{ k:"cat",      n:"kedi",        img:() => TA_ANIMALS.cat(),      t:"Kediler miyavlar.",              f:"Kediler havlar.",               bt:"Bu hayvan miyavlar.",        bf:"Bu hayvan havlar." },
{ k:"cow",      n:"inek",        img:() => TA_ANIMALS.cow(),      t:"İnekten süt elde edilir.",       f:"İnekler ağaçta yaşar.",         bt:"Bu hayvandan süt elde edilir.", bf:"Bu hayvan ağaçta yaşar." },
{ k:"fish",     n:"balık",       img:() => SEA_IMAGES.fish,       t:"Balıklar suda yaşar.",           f:"Balıklar ağaca tırmanır.",      bt:"Bu hayvan suda yaşar.",      bf:"Bu hayvan ağaca tırmanır." },
{ k:"elephant", n:"fil",         img:() => TA_ANIMALS.elephant(), t:"Fillerin hortumu vardır.",       f:"Filler çok küçüktür.",          bt:"Bu hayvanın hortumu vardır.", bf:"Bu hayvan çok küçüktür." },
{ k:"parrot",   n:"papağan",     img:() => TA_ANIMALS.parrot(),   t:"Papağanlar uçabilir.",           f:"Papağanların dört bacağı vardır.", bt:"Bu hayvan uçabilir.",      bf:"Bu hayvanın dört bacağı vardır." },
{ k:"penguin",  n:"penguen",     img:() => TA_ANIMALS.penguin(),  t:"Penguenler soğukta yaşar.",      f:"Penguenler çölde yaşar.",       bt:"Bu hayvan soğukta yaşar.",   bf:"Bu hayvan çölde yaşar." },
{ k:"lion",     n:"aslan",       img:() => WILD_IMAGES.lion,      t:"Aslanlar et yer.",               f:"Aslanlar ot yer.", bt:"Bu hayvan et yer.", bf:"Bu hayvan ot yer." },
{ k:"giraffe",  n:"zürafa",      img:() => WILD_IMAGES.giraffe,   t:"Zürafaların boynu uzundur.",     f:"Zürafaların boynu kısadır.",    bt:"Bu hayvanın boynu uzundur.", bf:"Bu hayvanın boynu kısadır." },
{ k:"zebra",    n:"zebra",       img:() => WILD_IMAGES.zebra,     t:"Zebraların çizgileri vardır.",   f:"Zebralar mor renklidir.",       bt:"Bu hayvanın çizgileri vardır.", bf:"Bu hayvan mor renklidir." },
{ k:"monkey",   n:"maymun",      img:() => WILD_IMAGES.monkey,    t:"Maymunlar ağaca tırmanır.",      f:"Maymunlar denizde yüzer.",      bt:"Bu hayvan ağaca tırmanır.",  bf:"Bu hayvan denizde yüzer." },
{ k:"bear",     n:"ayı",         img:() => WILD_IMAGES.bear,      t:"Ayılar kışın uyur.",             f:"Ayılar yumurtadan çıkar.",      bt:"Bu hayvan kışın uyur.",      bf:"Bu hayvan yumurtadan çıkar." },
{ k:"squirrel", n:"sincap",      img:() => WILD_IMAGES.squirrel,  t:"Sincaplar fındık yer.",          f:"Sincaplar filden büyüktür.",    bt:"Bu hayvan fındık yer.",      bf:"Bu hayvan filden büyüktür." },
{ k:"hedgehog", n:"kirpi",       img:() => WILD_IMAGES.hedgehog,  t:"Kirpilerin dikenleri vardır.",   f:"Kirpiler uçar.",                bt:"Bu hayvanın dikenleri vardır.", bf:"Bu hayvan uçar." },
{ k:"dolphin",  n:"yunus",       img:() => SEA_IMAGES.dolphin,    t:"Yunuslar denizde yüzer.",        f:"Yunuslar ormanda yaşar.",       bt:"Bu hayvan denizde yüzer.",   bf:"Bu hayvan ormanda yaşar." },
{ k:"turtle",   n:"kaplumbağa",  img:() => SEA_IMAGES.turtle,     t:"Kaplumbağaların kabuğu vardır.", f:"Kaplumbağalar çok hızlı koşar.", bt:"Bu hayvanın kabuğu vardır.", bf:"Bu hayvan çok hızlı koşar." },
{ k:"crab",     n:"yengeç",      img:() => SEA_IMAGES.crab,       t:"Yengeçler yan yan yürür.",       f:"Yengeçler ağaçta yaşar.",       bt:"Bu hayvan yan yan yürür.",   bf:"Bu hayvan ağaçta yaşar." },
{ k:"ball",     n:"top",         img:() => TOY_IMAGES.ball,       t:"Top yuvarlaktır.",               f:"Top kare şeklindedir.",         bt:"Bu oyuncak yuvarlaktır.",    bf:"Bu oyuncak kare şeklindedir." },
{ k:"teddy",    n:"ayıcık",      img:() => TOY_IMAGES.teddy,      t:"Ayıcık yumuşaktır.",             f:"Ayıcık yenir.",                 bt:"Bu oyuncak yumuşaktır.",     bf:"Bu oyuncak yenir." },
{ k:"kite",     n:"uçurtma",     img:() => TOY_IMAGES.kite,       t:"Uçurtma rüzgârda uçar.",         f:"Uçurtma suda yüzer.",           bt:"Bu oyuncak rüzgârda uçar.",  bf:"Bu oyuncak suda yüzer." },
{ k:"drum",     n:"davul",       img:() => TOY_IMAGES.drum,       t:"Davul çalınır.",                 f:"Davul giyilir.",                bt:"Bu çalınır.",                bf:"Bu giyilir." },
{ k:"train",    n:"tren",        img:() => TOY_IMAGES.train,      t:"Tren raylarda gider.",           f:"Tren gökyüzünde uçar.",         bt:"Bu raylarda gider.",         bf:"Bu gökyüzünde uçar." },
{ k:"cup",      n:"fincan",      img:() => HOUSE_IMAGES.cup,      t:"Fincanla çay içilir.",           f:"Fincanla saç taranır.",         bt:"Bununla çay içilir.",        bf:"Bununla saç taranır." },
{ k:"scissors", n:"makas",       img:() => HOUSE_IMAGES.scissors, t:"Makasla kâğıt kesilir.",         f:"Makasla çorba içilir.",         bt:"Bununla kâğıt kesilir.",     bf:"Bununla çorba içilir." },
{ k:"clock",    n:"saat",        img:() => HOUSE_IMAGES.clock,    t:"Saat zamanı gösterir.",          f:"Saat havlar.",                  bt:"Bu zamanı gösterir.",        bf:"Bu havlar." },
{ k:"lamp",     n:"lamba",       img:() => HOUSE_IMAGES.lamp,     t:"Lamba ışık verir.",              f:"Lamba yemek pişirir.",          bt:"Bu ışık verir.",             bf:"Bu yemek pişirir." },
{ k:"comb",     n:"tarak",       img:() => HOUSE_IMAGES.comb,     t:"Tarakla saç taranır.",           f:"Tarakla su taşınır.",           bt:"Bununla saç taranır.",       bf:"Bununla su taşınır." },
{ k:"pillow",   n:"yastık",      img:() => HOUSE_IMAGES.pillow,   t:"Yastık yumuşaktır.",             f:"Yastık çok sert ve keskindir.", bt:"Bu yumuşaktır.",             bf:"Bu çok keskindir." },
{ k:"bucket",   n:"kova",        img:() => HOUSE_IMAGES.bucket,   t:"Kovayla su taşınır.",            f:"Kovayla resim çizilir.",        bt:"Bununla su taşınır.",        bf:"Bununla resim çizilir." },
{ k:"broom",    n:"süpürge",     img:() => HOUSE_IMAGES.broom,    t:"Süpürgeyle yer temizlenir.",     f:"Süpürge meyve verir.",          bt:"Bununla yer temizlenir.",    bf:"Bu meyve verir." },
{ k:"apple",    n:"elma",        img:() => FRUIT_VEG_IMAGES.apple,  t:"Elma bir meyvedir.",           f:"Elma bir hayvandır.",           bt:"Bu bir meyvedir.",           bf:"Bu bir hayvandır." },
{ k:"banana",   n:"muz",         img:() => FRUIT_VEG_IMAGES.banana, t:"Muzun kabuğu soyulur.",        f:"Muz havlar.",                   bt:"Bunun kabuğu soyulur.",      bf:"Bu havlar." },
{ k:"carrot",   n:"havuç",       img:() => FRUIT_VEG_IMAGES.carrot, t:"Havuç bir sebzedir.",          f:"Havuç uçabilir.",               bt:"Bu bir sebzedir.",           bf:"Bu uçabilir." },
{ k:"strawberry", n:"çilek",     img:() => FRUIT_VEG_IMAGES.strawberry, t:"Çilek kırmızıdır.",        f:"Çilek mavidir.",                bt:"Bu kırmızıdır.",             bf:"Bu mavidir." }
];
const SPAN_SETS = { post:[2, 3, 4], pre:[2, 3, 3] }, SPAN_COUNT_PRE = [2, 2, 3];   // öncesi: 2 öğe×2 set → 3 öğe×2 set → 3 öğe×3 set
const spanSetSize = () => (isPre() ? SPAN_SETS.pre : SPAN_SETS.post)[currentCombo().t];
/* Okuma Aralığı (span-read) düzey cümleleri: t2/f2 = Orta (çıkarım isteyen tek cümle, nesne cümlenin içinde), t3/f3 = Zor (iki cümle: olay + çıkarım) */
const SPAN_LEVELS = {
dog:{ t2:"Hırsız gelince bahçedeki köpek havlayarak haber verir.", f2:"Evdeki köpek her sabah yumurtlayarak kahvaltıyı hazırlar.", t3:"Köpek kapıya koşup kuyruğunu salladı. Sahibi eve gelmiş olmalı.", f3:"Köpek kuyruğunu sallayıp havladı. Demek ki köpek derin uykudaydı." },
cat:{ t2:"Fare görünce kedi sessizce ona yaklaşır.", f2:"Soğuk kış günlerinde kedi gölde yüzmeye gider.", t3:"Kedi mama kabının başında miyavlıyor. Acıkmış olmalı.", f3:"Kedi tabağındaki mamanın hepsini yedi. Demek ki hiç aç değildi." },
cow:{ t2:"Çiftçi her sabah ineği sağar ve sütü kovaya doldurur.", f2:"Çiftçi ineğin sırtına binip ağaçlara tırmanır.", t3:"İneğin sütü kovaya dolduruldu. Çiftçi ineği sağmış.", f3:"İnek bütün gün ahırda uyudu. Demek ki tarlayı sürmüş." },
fish:{ t2:"Akvaryumdaki balık suyun içinde yüzerek yaşar.", f2:"Balık susayınca sudan çıkıp çeşmeden su içer.", t3:"Balık suyun üstüne çıkıp ağzını açtı. Yem bekliyor olabilir.", f3:"Balık akvaryumda yüzüyor. Demek ki susuz kalmış." },
elephant:{ t2:"Fil, hortumuyla su çekip üstüne püskürtür.", f2:"Fil küçücük olduğu için cebimize sığar.", t3:"Fil hortumunu göle daldırıp su çekti. Su içecek ya da serinleyecek.", f3:"Fil çalıları ezerek geçti. Demek ki çok küçük bir hayvan." },
parrot:{ t2:"Papağan duyduğu kelimeleri tekrar edebilir.", f2:"Papağan tüyleri olmadığı için dört ayak üstünde koşar.", t3:"Papağan sabah 'günaydın' dedi. Birinden duyup öğrenmiş olmalı.", f3:"Papağan kafesinde sessizce uyuyor. Demek ki şarkı söylüyor." },
penguin:{ t2:"Buzların üstünde yürüyen penguen soğuktan üşümez.", f2:"Çölde yaşayan penguen sıcak kumda yuva yapar.", t3:"Penguen buzun kenarından denize atladı. Balık avlayacak.", f3:"Penguen sıcak kumda ter içinde kaldı. Demek ki kutuplarda yaşıyor." },
lion:{ t2:"Ormanda avlanan aslan et yer.", f2:"Aslan otla beslendiği için koyunlarla birlikte otlar.", t3:"Aslan uzun otların arasında usulca ilerledi. Avını gözetliyor.", f3:"Aslanın karnı tok, gölgede uyuyor. Demek ki şu anda avlanıyor." },
giraffe:{ t2:"Zürafa, uzun boynu sayesinde ağaçların tepesindeki yapraklara ulaşır.", f2:"Zürafa, boynu kısa olduğu için yerdeki otları zor yer.", t3:"Zürafa boynunu uzatıp en yüksek dalı yedi. Boyu bu işe yetiyor.", f3:"Zürafa yerdeki otu zor yiyor. Demek ki boynu kısa." },
zebra:{ t2:"Zebranın siyah beyaz çizgileri onu diğer hayvanlardan ayırır.", f2:"Zebra tek renk mor olduğu için kolayca tanınır.", t3:"Zebralar birden sürü hâlinde koşmaya başladı. Bir tehlike görmüş olabilirler.", f3:"Zebra tek başına uyuyor. Demek ki arkadaşlarıyla koşuyor." },
monkey:{ t2:"Maymun daldan dala atlayarak ağaçta dolaşır.", f2:"Maymun denizin dibinde yüzgeçleriyle yüzer.", t3:"Maymun muzu kaptı ve ağaca tırmandı. Muzu yukarıda yiyecek.", f3:"Maymun yerde uyuyor. Demek ki daldan dala atlıyor." },
bear:{ t2:"Ayı kış gelince mağarasında uzun bir uykuya yatar.", f2:"Ayı yumurtadan çıktığı için tavuğa benzer.", t3:"Ayı sonbaharda bol bol yedi ve mağarasına girdi. Kış uykusuna hazırlanıyor.", f3:"Ayı karda oynuyor. Demek ki yaz tatilindeyiz." },
squirrel:{ t2:"Sincap kış için fındıkları toplayıp saklar.", f2:"Sincap filden büyük olduğu için ağaca sığmaz.", t3:"Sincap fındıkları toprağa gömdü. Kışın bulup yiyecek.", f3:"Sincap yazın hiç fındık saklamadı. Demek ki kışın bol yiyeceği olacak." },
hedgehog:{ t2:"Kirpi tehlike görünce dikenlerini kabartıp top olur.", f2:"Kirpi kanatlarını açıp gökyüzünde uçar.", t3:"Kirpi dikenlerini kabartıp top oldu. Bir tehlike hissetmiş.", f3:"Kirpi rahatça geziniyor. Demek ki çok korkmuş." },
dolphin:{ t2:"Yunus denizde sudan zıplayarak oynar.", f2:"Yunus ormanda ağaçların arasında koşar.", t3:"Yunus sudan zıpladı ve yeniden daldı. Nefes almış olabilir.", f3:"Yunus denizde yüzüyor. Demek ki ormanda yaşıyor." },
turtle:{ t2:"Kaplumbağa korkunca başını kabuğunun içine çeker.", f2:"Kaplumbağa tavşandan hızlı koştuğu için yarışı hep kazanır.", t3:"Kaplumbağa başını kabuğuna çekti. Korkmuş olmalı.", f3:"Kaplumbağa yavaşça yürüyor. Demek ki koşu yarışını kazandı." },
ball:{ t2:"Çocuklar bahçede topu birbirlerine atarak oynar.", f2:"Top kare olduğu için yerde yuvarlanmaz.", t3:"Top çite çarpıp geri geldi. Biri topa sert vurmuş.", f3:"Top suya düşüp batmadı. Demek ki taştan yapılmış." },
kite:{ t2:"Rüzgârlı günde uçurtma gökyüzünde yükselir.", f2:"Uçurtma rüzgâr olmayınca daha yükseğe uçar.", t3:"Uçurtma birden yere düştü. Rüzgâr kesilmiş olabilir.", f3:"Uçurtma gökyüzünde yükseldi. Demek ki hiç rüzgâr yok." },
apple:{ t2:"Ağaçtan koparılan elma yıkanıp yenir.", f2:"Elma denizin dibinde yetişen bir balıktır.", t3:"Elma ağaçtan yere düştü. Olgunlaşmış olabilir.", f3:"Elma yemyeşil ve çok sert. Demek ki çürümüş." },
carrot:{ t2:"Toprağın altında büyüyen havuç turuncu renklidir.", f2:"Havuç gökyüzünde bulutların üstünde yetişir.", t3:"Havuç topraktan çekilince üstü çamurluydu. Toprağın altında büyümüş.", f3:"Havuç ağacın tepesinden koparıldı. Demek ki toprakta yetişmiş." } };
