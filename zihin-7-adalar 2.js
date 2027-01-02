/* Zihin Atölyesi — zihin-7-adalar.js (7/8): Zihin Adaları oyunları. Dosyalar zihin-atolyesi.html'de bu sırayla yüklenir; sıra değiştirilemez (önceki tek dosyanın ardışık parçalarıdır). */
const GAME_TIER_NAMES = ["Başlangıç","Orta","Zor"];
let gameMode = false;
let gameStop = null;
let gameIsland = null;

function gameStoreAll(){ try{ return JSON.parse(localStorage.getItem(GAME_KEY) || "{}"); }catch(e){ return {}; } }
function gameStoreSave(d){ try{ localStorage.setItem(GAME_KEY, JSON.stringify(d)); }catch(e){} }
function gameProfile(){ return (currentPlayerName || "").trim() || "Misafir"; }
/* KURAL (Zihin Adaları kayıtları çocuğun genel düzeyiyle anılır, 2026-12-11 c; kullanıcı bildirimi — "günün rotasını bitirdiğimde rotaya devam etmemişim, çalışmamışım gibi görünüyor; bunu daha önce ödevler için düzeltmiştik"): günün rotası, "yeni ada görüldü" kaydı ve haftalık Usta / Gezgin durakları çocuğun GENEL okul dönemiyle anahtarlanır (Bugünün etkinliklerindeki famLvl ile aynı ilke). KÖK NEDEN: anahtar o anki okul dönemini kullanıyordu; durak açılınca okul dönemi o alanın dönemine geçtiği için (alan başına okul dönemi), alanı farklı dönemde olan bir durak bitince rota başka bir anahtar altında aranıyor, orada yeni bir rota kuruluyor ve asıl rotadaki adım işaretlenmiyordu. Çocuk ikinci rotayı bitirip "Bugünün rotası tamam!" görüyor, haritaya dönünce asıl rota 0/3 duruyordu. Geçici okul dönemi (readingLevel) hiçbir kalıcı kaydın anahtarında kullanılmaz */
function gxLvl(){ let g = null; try{ const n = gameProfile(); g = n && n !== "Misafir" ? getPlayerLevel(n) : null; }catch(e){} return (g || readingLevel) === "pre" ? "pre" : "post"; }
/* KURAL (Zihin Adaları): her durak kendi kategorisinin kademesiyle gelir ve yıldızları o kademede tutulur; çocuk kademe etiketi görmez */
function gameLevelFor(exId){ try{ const c = CATEGORIES.find(c => c.exerciseIds.includes(exId)); if(c) return catLevelFor(c.id, gameProfile()); }catch(e){} return readingLevel || "post"; }
function gameRecord(exId){
const d = gameStoreAll(), p = gameProfile(), l = gameLevelFor(exId);
const r = ((d[p] || {})[l] || {})[exId];
return r || { stars:[false,false,false], best:[null,null,null], plays:0 };
}
function gameRecordSave(exId, r){
const d = gameStoreAll(), p = gameProfile(), l = gameLevelFor(exId);
d[p] = d[p] || {}; d[p][l] = d[p][l] || {}; d[p][l][exId] = r;
gameStoreSave(d);
}
function gameStars(exId){ return gameRecord(exId).stars.filter(Boolean).length; }
function gameNextTier(exId){
const r = gameRecord(exId);
{ const exU = exerciseById(exId); if(exU && exU.maxTier === 3 && gameLevelFor(exId) !== "pre" && r.stars.every(Boolean) && !r.crown) return 3; }   /* okul öncesinde Usta düzeyi yok kuralı */
if(!r.plays && !r.stars.some(Boolean)){ const pt = placedTierFor(exId, gameProfile()); if(pt != null){ const ex0 = exerciseById(exId); return Math.max(pt, (ex0 && ex0.minTier) || 0); } }
const i = r.stars.findIndex(x => !x);
let t = i < 0 ? 2 : i;
const ex = exerciseById(exId);
if(r.jump === 2 && !r.stars[2]) return Math.max(2, (ex && ex.minTier) || 0);
if(t > 0 && r.fails && (r.fails[t] || 0) >= 2) t -= 1;
return Math.max(t, (ex && ex.minTier) || 0);
}
function gameIslandStops(isl){
let ids = isl.dyn ? isl.dyn() : (isl.ids || []);
if(isl.fromCategory){ const c = CATEGORIES.find(c => c.id === isl.fromCategory); ids = c ? c.exerciseIds.slice() : []; }
return ids.filter(id => { const ex = exerciseById(id); return ex && !ex.adultOnly && ex.readingLevel.includes(gameLevelFor(id)) && CATEGORIES.some(c => c.exerciseIds.includes(id)); });   /* durak kendi kategorisinin kademesine göre */
}
function gameIslandStarInfo(isl){
if(isl.legacy || isl.special) return { got:0, total:0 };
const st = gameIslandStops(isl);
return { got: st.reduce((a, id) => a + gameStars(id), 0), total: st.length * 3 };
}
function gameTotalStars(){ return GAME_ISLANDS.reduce((a, isl) => a + gameIslandStarInfo(isl).got, 0); }
const PROG_UNLOCK = { resim:4, soz:8, kavram:12, bulmaca:16, mantik:20, plan:24, ardil:28 };   // kademeli açılış (toplam yıldız)
function gameIslandNeed(isl){ return PROG_UNLOCK[isl.id] != null ? PROG_UNLOCK[isl.id] : (isl.unlockStars || 0); }
function gameIslandTouched(isl){ try{ return gameIslandStops(isl).some(id => { const r = gameRecord(id); return r.plays > 0 || r.stars.some(Boolean); }); }catch(e){ return false; } }
function gameIslandLocked(isl){ const need = gameIslandNeed(isl); if(!need) return false; if(!isl.special && gameIslandTouched(isl)) return false; return gameTotalStars() < need; }   // oynanmış ada bir daha kilitlenmez
const UNLOCK_SEEN_KEY = "wm_unlock_seen_v1";
function gxUnlockCheck(){ const k = gameProfile() + "|" + gxLvl(); let d = {}; try{ d = JSON.parse(localStorage.getItem(UNLOCK_SEEN_KEY) || "{}"); }catch(e){}
const open = GAME_ISLANDS.filter(i => gameIslandNeed(i) && !gameIslandLocked(i)).map(i => i.id);
const first = !d[k]; const fresh = first ? [] : open.filter(id => !d[k].includes(id)); d[k] = Array.from(new Set((d[k] || []).concat(open)));
try{ localStorage.setItem(UNLOCK_SEEN_KEY, JSON.stringify(d)); }catch(e){}
if(fresh.length){ const isl = GAME_ISLANDS.find(i => i.id === fresh[0]); setTimeout(() => { try{ gameSfx("solved"); }catch(e){} showLevelFlashGame(`🎉 Yeni ada keşfedildi: ${isl.name}!`); try{ speakText(`Yeni ada keşfedildi: ${isl.name}!`); }catch(e){} }, 600); } }
function gameChildLabel(ex){ const l = ex.label; const i = l.indexOf(": "); return i >= 0 ? l.slice(i + 2) : l; }

function hideGameScreens(){ ZA_LIFE.leave(); 
["islandScreen","islandStopsScreen","gameReward","allGamesScreen","testsScreen","testResultScreen","testInterScreen"].forEach(id => { const el = document.getElementById(id); if(el) el.style.display = "none"; });
}
/* KURAL (oyunlarda tahta başlamadan önce de ekrana sığar, 2026-11-27; kullanıcı isteği): Zihin Adaları, Tüm Oyunlar ve Testler'den açılan oyunda dikey ekranda tahta, Başlat'tan önce de çalışırkenki sığdırma düzeniyle kurulur — tahtanın tamamı ekranda görünür, sayfa aşağı yukarı kaymaz; Başlat'a basınca tahta yer ve boy değiştirmez. Yatayda sayfa zaten ekran boyuna göre kurulur */
function zaGamePreFit(){ try{ if(typeof gameMode === "undefined" || !gameMode || timerRunning) return; const h = document.documentElement, ma = document.getElementById("mainApp"); if(!ma || getComputedStyle(ma).display === "none") return; if(landscapeMQ.matches){ if(h.classList.contains("run-focus")) runFocusOff(); return; } if(!h.classList.contains("run-focus")) runFocusOn(); else { runFocusSize(); runFocusFit(); } }catch(e){} }
window.addEventListener("resize", () => { try{ if(typeof gameMode !== "undefined" && gameMode && !timerRunning) setTimeout(zaGamePreFit, zaRotD(80)); }catch(e){} });
function exitGameMode(){ ZA_LIFE.leave(); try{ if(!timerRunning) runFocusOff(); }catch(e){} 
gameMode = false;
document.documentElement.classList.remove("game-mode");
try{ window.__zaCancelN = (window.__zaCancelN || 0) + 1; if(window.speechSynthesis) speechSynthesis.cancel(); }catch(e){}
}
function renderGamePlayerSelect(){
const sel = document.getElementById("gamePlayerSelect");
if(!sel) return;
const names = (typeof playersList !== "undefined" ? playersList : []).filter(n => n !== "Misafir");
const cur = (currentPlayerName || "").trim();
if(cur && cur !== "Misafir" && !names.includes(cur)) names.push(cur);
const esc = (n) => String(n).replace(/"/g, "&quot;"), html = (n) => String(n).replace(/</g, "&lt;");
sel.innerHTML = `<option value="" disabled>Kişi seç…</option>` + names.map(n => `<option value="${esc(n)}">${html(n)}</option>`).join("") +
`<option value="Misafir">Misafir</option><option value="__new__">+ Yeni kişi ekle</option>`;
sel.value = cur || "";
sel.classList.toggle("unset", !cur);
}
function showIslandMap(){ ZA_LIFE.leave(); /* KURAL (dönüş hedefi, 2026-11-25): adalara normal girişte Tüm Oyunlar/Test dönüş işareti temizlenir */ if(window.gxReturnTo === "all" || window.gxReturnTo === "test") window.gxReturnTo = null; if(window.zaTest){ try{ zaTestStopAll(); }catch(e){} }  try{ const __n = gameProfile(); const __L = __n && __n !== "Misafir" ? getPlayerLevel(__n) : null; if(__L) readingLevel = __L; }catch(e){}   /* harita profilin seviyesiyle çizilir */
try{ lastSave("cocuk", gameProfile()); }catch(e){}
setTimeout(() => { try{ gxUnlockCheck(); }catch(e){} }, 300);
if(!window.__islSoft){ exitGameMode(); hideAllKidScreens(); hideGameScreens(); }
document.getElementById("mainApp").style.display = "none";
renderGamePlayerSelect();
const lvl = readingLevel === "pre" ? "Okul Öncesi" : "Okul Sonrası";
document.getElementById("islandSub").textContent = `${(currentPlayerName || "").trim() || "Kişi seçilmedi"} · ${lvl}`;
document.getElementById("islandTotal").textContent = gameTotalStars();
document.getElementById("islandScreen").style.display = "flex";
const map = document.getElementById("islandMap");
const H = 172;
/* KURAL (Zihin Adaları yatay · A1, 2026-11-27; kullanıcının seçtiği taslak): yatay telefonda harita yana akar — adalar soldan sağa noktalı yolda iki sıra hâlinde dizilir ve harita parmakla yana kayar; solda dikey sekme rayı (Harita, Rota, Dolap, Çıkış), üstte kişi düğmesi ile yıldız · ışık · gün · dk hapları, altta ortada Bugünün Rotası düğmesi durur. Açılan adanın etkinlik adacıkları adanın sağına dizilir, sonraki adalar sağa kayar; açıkken altta rota düğmesi ile "Sıradaki" düğmesi yan yanadır. Dikey düzen değişmez; ekran dönünce harita yeniden çizilir */
const LSM = islYatay(); const scY = document.getElementById("islandScreen"); scY.classList.toggle("isl-yatay", LSM); const wrapY = scY.querySelector(".isl-wrap");
const YH = LSM ? Math.max(196, (wrapY && wrapY.clientHeight) || 230) : 0, YSX = 176, YA = 12, YB = Math.max(40, Math.min(58, YH - 150));
const yPlace = LSM && (() => { try{ const nm = gameProfile(); return !!(currentPlayerName || "").trim() && nm !== "Misafir" && !!placeDue(nm); }catch(e){ return false; } })();
const ySp = GAME_ISLANDS.findIndex(x => x.special);
const yX = (i) => 14 + (yPlace ? 246 : 0) + i * YSX + (ySp > 0 && i >= ySp ? 44 : 0) + (islLagY && i > islLagY.idx ? islLagY.w : 0), yY = (i) => i % 2 === 0 ? YA : YB;
let islLagY = null;
let herePos = null;
const hereIsl = GAME_ISLANDS.find(isl => !isl.legacy && !isl.special && !gameIslandLocked(isl) && gameIslandStops(isl).some(x => gameStars(x) < 3)); const islLag = islLagPlan();
if(LSM && islLag){ const t1 = 28, t2 = Math.max(96, YH - 126), R = islLagRnd(islLag.isl.id + "|y"); let x = 150, yOn = t2; islLag.yatay = true; islLag.YH = YH; islLagY = islLag;   /* küçük adalar düzensiz yol kuralı (yatay): adımlar 104 – 140 px, yükseklik serbest; yakın düşen iki ada arasında en az 128 px */
  islLagY.px = islLag.stops.map((sid, k) => { let y = Math.round(t1 + R() * (t2 - t1)); if(k && Math.abs(y - yOn) < (t2 - t1) * 0.3) y = yOn > (t1 + t2) / 2 ? Math.round(t1 + R() * (t2 - t1) * 0.35) : Math.round(t2 - R() * (t2 - t1) * 0.35); const dx = k ? (Math.abs(y - yOn) < 70 ? 128 + Math.round(R() * 12) : 104 + Math.round(R() * 32)) : 0; x += dx; yOn = y; return { id: sid, x, y }; });
  islLag.w = islLagY.px[islLagY.px.length - 1].x - 150 + 158; }
const pts = [];
const html = GAME_ISLANDS.map((isl, i) => {
const left = LSM ? yX(i) : (i % 2 === 0 ? 2 : 50), top = LSM ? yY(i) : 34 + i * H + (islLag && i > islLag.idx ? islLag.h : 0) + (ySp > 0 && i >= ySp ? 56 : 0);   /* KURAL (Özel Adalar arası, 2026-11-30): dikeyde özel adalardan önce 56 px boşluk; "Özel Adalar" yazısı bu boşlukta durur, üstteki adanın kartına binmez */
if(LSM){ pts.push([left + 66, top + 54]); if(islLag && i === islLag.idx){ islLag.x0 = left; islLag.px.forEach(q => pts.push([left + q.x + 62, q.y + 40])); } }
else { pts.push([left + 24, top + 66]); if(islLag && i === islLag.idx){ islLag.top = top + 250; pts.push([left + 24, top + 214]); islLag.pos.forEach(q => pts.push([q.cx, islLag.top + q.y + 46])); } }
const posCss = LSM ? `left:${left}px;top:${top}px;` : `left:${left}%;top:${top}px;`;
const info = gameIslandStarInfo(isl), locked = gameIslandLocked(isl);
const shown = Math.min(3, Math.round(info.total ? info.got / info.total * 3 : 0));
const stars = isl.legacy ? "" : isl.adv ? `<span class="ct">${(() => { const A = advState().adv; return A.lit ? "Macera tamam! 🎉" : `Bölüm ${A.ch + 1}/8`; })()}</span>` : isl.mola ? `<span class="ct">Dinlen, nefeslen</span>` : isl.special ? `<span class="ct">${(() => { const st = gameIslandStops(isl), d = gxWeekDone(isl.id); return `Bu hafta ${st.filter(x => d[x]).length}/${st.length}`; })()}</span>` : `<span class="st">${[0,1,2].map(k => GAME_STAR_SVG(k < shown)).join("")}</span><span class="ct">${info.got}/${info.total} yıldız</span>`;
const extra = isl.legacy ? `<span class="ct">3 oyun</span>` : "";
const lock = locked ? `<span class="lk">${GAME_LOCK_SVG}</span>` : "";
const here = hereIsl && hereIsl.id === isl.id ? `<span class="here">Buradasın</span>` : "";
const palms = isl.legacy ? PALM_SVG : (i % 2 ? PALM_SVG.replace('class="palm"', 'class="palm l"') : PALM_SVG);
if(here) herePos = { left, top, right: i % 2 === 0 };
const grow = isl.legacy || isl.special ? "" : (() => { const n = gxIslGrowth(isl.id); return n ? `<span class="isl-grow">${GROW_SVG.slice(0, n).join("")}</span>` : ""; })();
const art = gimg("isl_" + isl.id) || (isl.legacy ? null : gimg("isl_base"));   /* KURAL (görsellik): adalar kullanıcının ürettiği 3B ada görselleriyle; görsel yoksa eski renkli ada */
if(art) return `<button type="button" class="isl-island has-art${locked ? " locked" : ""}" data-isl="${isl.id}" style="${posCss}">${lock}<img class="isl-art" src="${art}" alt=""><span class="isl-lbl" style="--ic:${isl.color}"><span class="nm">${isl.name}</span>${stars}${extra}</span>${here}${grow}</button>`;
return `<button type="button" class="isl-island${locked ? " locked" : ""}" data-isl="${isl.id}" style="${posCss}background:${isl.color};">${palms}<span class="ico">${GAME_ISLAND_ICONS[isl.id] || ""}</span>${lock}<span class="nm">${isl.name}</span>${stars}${extra}${here}${grow}</button>`;
}).join("");
if(LSM){ map.style.width = (yX(GAME_ISLANDS.length - 1) + 132 + 24) + "px"; } else { map.style.width = ""; }
const mapW = LSM ? (yX(GAME_ISLANDS.length - 1) + 132 + 24) : (map.clientWidth || 360), mapH = LSM ? YH : GAME_ISLANDS.length * H + 40 + (islLag ? islLag.h : 0) + (ySp > 0 ? 56 : 0);
const P = LSM ? pts.map(p => [p[0], p[1]]) : pts.map(p => [p[0] / 100 * mapW, p[1]]);
let pathD = "";
for(let i = 1; i < P.length; i++){
const [ax, ay] = P[i-1], [bx, by] = P[i];
const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
const steps = 28, amp = [9, 6, 11, 8, 12, 7][i % 6] * (i % 4 === 1 ? -1 : 1), waves = [1.5, 1, 0.5, 2, 1, 1.5, 0.5][i % 7];   /* küçük adalar düzensiz yol kuralı: her yol parçası kendi kıvrımında */
for(let k = (i === 1 ? 0 : 1); k <= steps; k++){
const t = k / steps, w = Math.sin(t * Math.PI * 2 * waves) * amp * Math.sin(t * Math.PI);
const x = ax + dx * t + nx * w, y = ay + dy * t + ny * w;
pathD += (pathD ? " L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
}
}
map.style.height = mapH + "px";
const spIdx = GAME_ISLANDS.findIndex(x => x.special), spLabel = spIdx > 0 ? (LSM ? `<div class="isl-section" style="left:${yX(spIdx) - 24}px;top:${Math.round(YH / 2)}px">Özel Adalar</div>` : `<div class="isl-section" style="top:${spIdx * H + 40 + (islLag && spIdx > islLag.idx ? islLag.h : 0)}px">Özel Adalar</div>`) : "";   /* KURAL: harita üstündeki her konumlu öğe (bölüm başlıkları dahil) açık lagün kadar aşağı kayar */
map.innerHTML = `<svg class="isl-path" viewBox="0 0 ${mapW} ${mapH}" preserveAspectRatio="none" aria-hidden="true">` +
`<path d="${pathD}" fill="none" stroke="rgba(8,70,120,.25)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" transform="translate(0,3)"/>` +
`<path d="${pathD}" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-dasharray="1 13" stroke-linecap="round" stroke-linejoin="round"/></svg>` + spLabel + html + (islLag ? islLagHTML(islLag) : "") +
(herePos ? (LSM ? `<div class="isl-mascot" style="left:${herePos.left + 112}px;top:${Math.min(herePos.top + 64, YH - 78)}px;">${zihniSVG("happy")}</div>` : `<div class="isl-mascot" style="${herePos.right ? `left:min(calc(${herePos.left + 48}% + 4px), calc(100% - 74px))` : `left:max(calc(${herePos.left}% - 70px), 0px)`};top:${herePos.top + 30}px;">${zihniSVG("happy")}</div>`) : "");
let next = null;
for(const isl of GAME_ISLANDS){
if(isl.legacy || isl.special || gameIslandLocked(isl)) continue;
const id = gameIslandStops(isl).find(x => gameStars(x) < 3);
if(id){ next = { isl, id }; break; }
}
const nx = document.getElementById("islandNext");
nx.innerHTML = next
? `<div class="tx"><div class="t1">Sıradaki durak</div><div class="t2">${next.isl.name} · ${gameChildLabel(exerciseById(next.id))}</div></div><button type="button" class="isl-play" data-play="${next.id}" data-isl="${next.isl.id}">Oyna</button>`
: `<div class="tx"><div class="t1">Tüm yıldızları topladın!</div><div class="t2">İstediğin durağı yeniden oynayabilirsin.</div></div>`;
try{ gxRenderMapExtras(); if(gxRouteNext() && (currentPlayerName || "").trim()) nx.style.display = "none"; else nx.style.display = ""; }catch(e){ console.error(e); } try{ islRenderV2(); }catch(e){ console.error(e); }
document.getElementById("islandScreen").style.display = "flex";
if(!window.__islSoft) document.getElementById("islandScreen").scrollTop = 0;
if(wrapY){ if(!LSM){ if(wrapY.scrollLeft) wrapY.scrollLeft = 0; } else if(!window.__islSoft){ const hb = !yPlace && !window.islOpenId && herePos ? Math.max(0, herePos.left - 14) : (window.islOpenId && islLag ? Math.max(0, islLag.x0 - 8) : 0); wrapY.scrollLeft = hb; requestAnimationFrame(() => { try{ wrapY.scrollLeft = hb; }catch(e){} }); } }
window.__islDraw = { ls: LSM, h: window.innerHeight, w: window.innerWidth, yh: LSM && wrapY ? wrapY.clientHeight : 0 }; try{ islBoyIzle(); }catch(e){}
try{ scheduleTour("islands", "islandScreen"); }catch(e){}
}

/* KURAL (Zihin Adaları ana ekranı, 2026-11-02 tasarımı): harita ve ada içi tek ekranda. Üstte tek çubuk — kişi (gün halkalı avatar), yıldız · ışık · gün · kalan dk kutuları ve Bugünün Rotası şeridi; altta sekmeler (Harita, Rota, Dolap, Çıkış). Normal bir adaya dokununca ada yerinde açılır: altında lagün ve adanın etkinlikleri küçük adacıklar olarak aynı noktalı yolda sıralanır (yıldız halkası, ✓, sıradaki oynat); sonraki adalar aşağı kayar; aynı anda tek ada açık; açıkken altta derin mavi "Sıradaki" düğmesi. Kilitli ve özel adalar eski davranışla açılır. */
window.islOpenId = window.islOpenId || null;
function islYatay(){ try{ return window.matchMedia("(orientation: landscape) and (max-height: 520px) and (min-width: 600px)").matches; }catch(e){ return false; } }
(function(){ const redo = () => { try{ const sc = document.getElementById("islandScreen"); if(!sc || getComputedStyle(sc).display === "none") return; const d = window.__islDraw || {}, ls = islYatay(), wr0 = sc.querySelector(".isl-wrap"); if(d.ls === ls && (!ls || (Math.abs((d.h || 0) - window.innerHeight) < 5 && Math.abs((d.w || 0) - window.innerWidth) < 5 && !(wr0 && d.yh && Math.abs(wr0.clientHeight - d.yh) > 4)))) return; clearTimeout(window.__islRz); window.__islRz = setTimeout(() => { try{ const s2 = document.getElementById("islandScreen"); if(!s2 || getComputedStyle(s2).display === "none") return; window.__islSoft = true; try{ showIslandMap(); } finally { window.__islSoft = false; } }catch(e){} }, zaRotD(140)); }catch(e){} }; window.addEventListener("resize", redo); window.addEventListener("orientationchange", () => setTimeout(redo, zaRotD(200))); window.__islRedo = redo; })();
/* KURAL (yatay haritada yollar ve adacıklar görünür, 2027-01-02 a; kullanıcı — "yatay ekranda yolların tamamı görünmüyor; aşağıya doğru sorun var"): telefon yatayken açık adanın adacıkları iki sıra hâlinde harita alanının İÇİNE dizilir; alt sıra alanın o anki yüksekliğine göre yerleşir. Harita, alanın yüksekliği henüz oturmadan çizilirse (telefon döndürülürken alan kısa bir süre eski, uzun boyunda ölçülebiliyor) alt sıra ekranın altında kalıyor, yollar aşağı doğru kesiliyordu ve sonradan boyut olayı gelmediği için öyle kalıyordu. Artık çizimde kullanılan alan yüksekliği saklanır; alanın yüksekliği çizimdekinden 4 px'ten çok farklılaşırsa (boyut gözlemcisi + çizimden 0,4 ve 1,2 sn sonra denetim) harita sessizce yeniden çizilir */
function islBoyIzle(){ const wr = document.querySelector("#islandScreen .isl-wrap"); if(!wr) return; const bak = () => { try{ if(window.__islRedo) window.__islRedo(); }catch(e){} };
  if(!wr.__islRO && typeof ResizeObserver === "function"){ wr.__islRO = new ResizeObserver(() => bak()); wr.__islRO.observe(wr); }
  clearTimeout(window.__islBoyT1); clearTimeout(window.__islBoyT2); window.__islBoyT1 = setTimeout(bak, 400); window.__islBoyT2 = setTimeout(bak, 1200); }
function islLagPlan(){ const id = window.islOpenId; if(!id) return null; const idx = GAME_ISLANDS.findIndex(x => x.id === id); const isl = GAME_ISLANDS[idx]; if(!isl || isl.legacy || isl.special || isl.mola || isl.adv || gameIslandLocked(isl)) { window.islOpenId = null; return null; } const stops = gameIslandStops(isl); if(!stops.length) return null; const R = islLagRnd(isl.id), faz = R() * 6.283, fr = 0.65 + R() * 0.6, gen = 27 + R() * 4; let y = 14, cx = 50; const pos = stops.map((sid, k) => { let nx = Math.round(50 + gen * Math.sin(faz + k * fr) + (R() - 0.5) * 18); nx = Math.max(22, Math.min(78, nx)); if(k && Math.abs(nx - cx) < 8) nx = Math.max(22, Math.min(78, nx + (nx < 50 ? 10 : -10))); if(k){ const dx = Math.abs(nx - cx); y += dx < 20 ? 108 + Math.round(R() * 10) : 90 + Math.round(R() * 22); } cx = nx; return { id: sid, cx, y }; });   /* yol kıvrılarak ilerler: art arda duraklar aynı yöne de gidebilir */ return { idx, isl, stops, pos, h: y + 70 + 30, top: 0 }; }
/* KURAL (küçük adalar düzensiz yol, 2026-12-18 a; kullanıcı: "küçük adaları ve yolları simetrik olarak konumlandırma, farklı yol ve düzlemlerde olsun"): bir adanın durakları sol-sağ zikzak yerine her adada farklı, kıvrımlı bir yol üzerinde durur — yatay konum %22 – %78 arasında, her adada başka kıvrımlı bir yol (art arda duraklar aynı yöne de gidebilir; yakın düşerse aralık büyür), aralıklar 90 – 118 px; yatayda yükseklikler ve adımlar serbest. Yerleşim adanın adından üretilir: aynı ada her açılışta aynı görünür (duraklar yer değiştirmez); yakın düşen iki durak üst üste binmez */
function islLagRnd(tohum){ let h = 2166136261; for(const c of String(tohum)){ h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } let a = h >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function islLagHTML(L){ const cur = L.stops.find(x => gameStars(x) < 3) || null; const segs = (n) => ["M30 6 A24 24 0 0 1 50.8 42", "M48 47 A24 24 0 0 1 12 47", "M9.2 42 A24 24 0 0 1 30 6"].map((d, k) => `<path d="${d}" fill="none" stroke="${k < n ? "#FFC23A" : "rgba(255,255,255,.65)"}" stroke-width="6" stroke-linecap="round"/>`).join(""); const base = gimg("isl_base");
  const items = L.pos.map((q, k) => { const ex = exerciseById(q.id), st = gameStars(q.id), isCur = q.id === cur, done = st >= 3; const coinCls = isCur ? "cur" : done ? (gameRecord(q.id).shine ? "done parlak" : "done") : st > 0 ? "part" : "new"; const inner = isCur ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>' : done ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : `<b>${k + 1}</b>`;
    return `<button type="button" class="isl-islet${isCur ? " cur" : ""}" data-play="${q.id}" data-isl="${L.isl.id}" style="left:calc(${q.cx}% - 62px);top:${L.top + q.y}px" aria-label="${escHTML(islName(ex))}, ${st} yıldız">${isCur ? '<span class="il-tag">Sıradaki</span>' : ""}<span class="il-pic">${base ? `<img src="${base}" alt="">` : '<span class="il-sand"></span>'}<span class="il-ring"><svg viewBox="0 0 60 60" aria-hidden="true">${segs(st)}</svg><span class="il-coin ${coinCls}">${inner}</span></span></span><span class="il-nm">${escHTML(islName(ex))}</span></button>`; }).join("");
  const info = gameIslandStarInfo(L.isl);
  if(L.yatay){ const itemsY = L.px.map((q, k) => { const ex = exerciseById(q.id), st = gameStars(q.id), isCur = q.id === cur, done = st >= 3; const coinCls = isCur ? "cur" : done ? (gameRecord(q.id).shine ? "done parlak" : "done") : st > 0 ? "part" : "new"; const inner = isCur ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="#fff" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>' : done ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : `<b>${k + 1}</b>`;
      return `<button type="button" class="isl-islet${isCur ? " cur" : ""}" data-play="${q.id}" data-isl="${L.isl.id}" style="left:${L.x0 + q.x}px;top:${q.y}px" aria-label="${escHTML(islName(ex))}, ${st} yıldız">${isCur ? '<span class="il-tag">Sıradaki</span>' : ""}<span class="il-pic">${base ? `<img src="${base}" alt="">` : '<span class="il-sand"></span>'}<span class="il-ring"><svg viewBox="0 0 60 60" aria-hidden="true">${segs(st)}</svg><span class="il-coin ${coinCls}">${inner}</span></span></span><span class="il-nm">${escHTML(islName(ex))}</span></button>`; }).join("");
    const cy = L.px.find(q => q.id === cur), up = cy && cy.y > 60; const zy = cy ? `<div class="isl-lag-zihni" style="left:${L.x0 + cy.x + 30}px;top:${up ? 34 : Math.max(96, L.YH - 126) + 34}px">${zihniSVG("wave")}</div>` : "";
    return zy + `<div class="isl-lagoon" style="left:${L.x0 + 138}px;top:2px;width:${L.w - 6}px;height:${L.YH - 6}px"></div><div class="isl-lag-tag" style="left:${L.x0 + 152}px;top:0">${escHTML(L.isl.name)} · ${L.stops.length} etkinlik · ${info.got}/${info.total} ★</div>${itemsY}`; }
  const ci = L.pos.find(q => q.id === cur); const zh = ci ? `<div class="isl-lag-zihni" style="left:calc(${ci.cx < 50 ? ci.cx + 22 : ci.cx - 44}% - 30px);top:${L.top + ci.y + 6}px">${zihniSVG("wave")}</div>` : ""; return zh + `<div class="isl-lagoon" style="top:${L.top - 26}px;height:${L.h - 20}px"></div><div class="isl-lag-tag" style="top:${L.top - 18}px">${escHTML(L.isl.name)} · ${L.stops.length} etkinlik · ${info.got}/${info.total} ★</div>${items}`; }
function islScroller(){ const sc = document.getElementById("islandScreen"); const oy = getComputedStyle(sc).overflowY; return (oy === "auto" || oy === "scroll") && sc.scrollHeight > sc.clientHeight + 2 ? sc : (document.scrollingElement || document.documentElement); }
/* KURAL (Zihin Adaları geçişi): ada açılıp kapanırken ekran gizlenip yeniden açılmaz, sayfa başa sıçramaz; dokunulan ada ekranda yerinde kalır, ardından üst çubuğun hemen altına yumuşakça kayar; adacıklar yavaşça belirir */
function islScrollFix(scr, fn){ /* iOS: süren kaydırma programla verilen konumu yok sayar; kaydırmayı bir an kapatıp konumu öyle verir */ const prev = scr.style.overflowY; scr.style.overflowY = "hidden"; try{ fn(); }catch(e){} void scr.offsetHeight; scr.style.overflowY = prev; }
function islToggle(id){ const isl = GAME_ISLANDS.find(x => x.id === id); if(!isl) return; if(isl.legacy || isl.special || isl.mola || isl.adv || gameIslandLocked(isl)) return showIslandStops(id); const opening = window.islOpenId !== id; window.islOpenId = opening ? id : null; if(opening){ try{ lastSave("cocuk", gameProfile(), { isl: id }); }catch(e){} }   /* kaldığın yerden devam: haritada açılan ada kaydedilir (2026-12-12 a) */ const q = () => document.querySelector(`#islandMap .isl-island[data-isl="${id}"]`); const b0 = q(), y0 = b0 ? b0.getBoundingClientRect().top : 0, x0 = b0 ? b0.getBoundingClientRect().left : 0, scr = islScroller();
  window.__islSoft = true; try{ showIslandMap(); } finally { window.__islSoft = false; }
  if(islYatay()){ const wr = document.querySelector("#islandScreen .isl-wrap"), b1 = q(); if(wr && b1){ const d = opening ? b1.getBoundingClientRect().left - (wr.getBoundingClientRect().left + 8) : b1.getBoundingClientRect().left - x0; const go = () => { try{ wr.scrollLeft += d; }catch(e){} }; if(Math.abs(d) > 2){ if(opening && wr.scrollTo) wr.scrollTo({ left: wr.scrollLeft + d, behavior: "smooth" }); else go(); } } return; }
  const th = () => ((document.getElementById("islTop") || {}).offsetHeight || 0) + 8;
  if(opening){ /* KURAL: açılan adanın kendisi ve ilk adacığı her zaman üst çubuğun hemen altına gelir (önceki ada kapanınca sayfa ortasında kalınmaz) */ const go = () => { const b = q(); if(!b) return; const d = b.getBoundingClientRect().top - th(); if(Math.abs(d) > 3) islScrollFix(scr, () => { scr.scrollTop += d; }); }; go(); requestAnimationFrame(go); setTimeout(go, 80); setTimeout(go, 320); }
  else { const b1 = q(); if(b1){ const d = b1.getBoundingClientRect().top - y0; islScrollFix(scr, () => { scr.scrollTop += d; }); } } }
function islName(ex){ if(!ex) return ""; let l = String(ex.label || "").replace(/\s*\((dokunmalı|dokunarak)\)\s*$/i, ""); const i = l.indexOf(": "); if(i >= 0){ const a = l.slice(0, i), b = l.slice(i + 2); l = (b.length <= 7 || /^(dokun|dokunarak|seç|bul)$/i.test(b)) ? a : b; } return l; }   /* KURAL: adacık adı ayırt edici kalır ("Sıcak–Soğuk: Dokun" → "Sıcak–Soğuk", "Simge Arama: Harf Arama" → "Harf Arama") */
function islTab(t){ if(t === "harita"){ window.islOpenId = null; showIslandMap(); return; } if(t === "rota"){ const n = gxRouteNext(); if(n){ sfx("go"); window.gxReturnTo = "map"; startGameStop(n.id, n.isl); } else { const r = document.getElementById("islTop"); if(r) r.scrollIntoView({ behavior: "smooth" }); showLevelFlashGame("Bugünün rotası tamam!"); } return; } if(t === "dolap"){ sfx("pop"); gxOpenCloset(); return; } if(t === "odul"){ sfx("pop"); odulAc(); return; } if(t === "cikis"){ const b = document.getElementById("islandBackBtn"); if(b) b.click(); } }
function islRenderV2(){ const sc = document.getElementById("islandScreen"); if(!sc) return; sc.classList.add("isl-v2");  let top = document.getElementById("islTop"); if(!top){ top = document.createElement("div"); top.id = "islTop"; sc.insertBefore(top, sc.firstChild); } const csS = getComputedStyle(sc), pl = parseFloat(csS.paddingLeft) || 0, pr = parseFloat(csS.paddingRight) || 0, pt = parseFloat(csS.paddingTop) || 0, pb = parseFloat(csS.paddingBottom) || 0; top.style.margin = `${-pt}px ${-pr}px 12px ${-pl}px`; top.style.top = `${-pt}px`;   /* yapışkan çubuk ekranın dolgusunu da örter: tam üstte ve tam genişlikte */ sc.style.setProperty("--islTopH", top.offsetHeight + "px"); if(!sc.__islMini){ sc.__islMini = true; const tgt = islScroller() === sc ? sc : window; const onS = () => { const y = islScroller().scrollTop; const t = document.getElementById("islTop"); if(t) t.classList.toggle("mini", y > 70); }; tgt.addEventListener("scroll", onS, { passive: true }); }   /* KURAL: harita kaydırılınca üst çubuktaki sayaç satırı gizlenir, yalnız rota şeridi kalır; en üste dönünce geri gelir */ try{ const mp = document.getElementById("islandMap"); if(mp) mp.classList.toggle("lag-open", !!window.islOpenId); }catch(e){}
  const nm = (currentPlayerName || "").trim(), lvl = readingLevel === "pre" ? "Okul Öncesi" : "Okul Sonrası", g = gxGet(), days = gxWeekDays(g), dn = Math.min(days.length, WEEK_GOAL);
  const av = nm ? (() => { try{ return avatarHTML(nm, 38); }catch(e){ return `<span class="it-av">${escHTML(nm[0])}</span>`; } })() : `<span class="it-av none">?</span>`;
  const r = nm ? gxRoute() : null, nx = nm ? gxRouteNext() : null, all = r && r.done.every(Boolean);
  const routeBtn = !nm ? "" : `<button type="button" class="it-route${all ? " ok" : ""}" ${nx ? `data-play="${nx.id}" data-isl="${nx.isl}"` : 'data-isltab="harita"'}><span class="it-rt"><span class="it-rt1"><span>BUGÜNÜN ROTASI · ${r.done.filter(Boolean).length}/${r.steps.length}</span><span class="it-steps">${r.steps.map((st, i) => `<i class="${r.done[i] ? "d" : nx && nx.id === st.id ? "n" : ""}">${i + 1}</i>`).join("")}</span></span><span class="it-rt2">${all ? "Rota tamam!" : escHTML((nx && nx.role ? rtRoleLabel(nx.role) + ": " : "") + (nx ? gameChildLabel(exerciseById(nx.id)) : ""))}</span></span><span class="it-play">${all ? '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>' : '<svg viewBox="0 0 24 24" width="20" height="20" fill="#fff"><path d="M8 5v14l11-7z"/></svg>'}</span></button>`;
  top.innerHTML = `<div class="it-row"><button type="button" class="it-who" id="islWhoBtn" aria-label="Kim oynuyor: ${escHTML(nm || "seç")}"><span class="it-ring" style="--p:${Math.round(dn / WEEK_GOAL * 100)}%">${av}</span><span class="it-nm"><b>${escHTML(nm || "Kim oynuyor?")}</b><small>${lvl} ▾</small></span></button><div class="it-stats"><span class="it-st y">${GAME_STAR_SVG(true)}<b>${gameTotalStars()}</b><small>yıldız</small></span><span class="it-st p">${I_SPARK}<b>${g.light}</b><small>ışık</small></span>${typeof dlStatBtns === "function" ? dlStatBtns() : ""}</div></div>${routeBtn}`;   /* KURAL (adalarda kupa ve taş düğmesi, 2026-12-10 f; kullanıcı kararı — "Zihin Adaları'nda dakika ve gün görünümünün yerine kupa ve taş düğmeleri gelsin"): üst sayaçlar yıldız, ışık, kupa, taş; kupa ve taş düğmedir, dokununca Dolabım açılır (dikey ve yatay). Haftalık gün ilerlemesi adın çevresindeki halkada durur */
  document.getElementById("islWhoBtn").onclick = (e) => { e.stopPropagation(); try{ openGameWho(true); }catch(err){ const s2 = document.getElementById("gamePlayerSelect"); if(s2) s2.focus(); } };
  /* açık adanın sıradaki düğmesi */
  let dock = document.getElementById("islDock"); if(!dock){ dock = document.createElement("div"); dock.id = "islDock"; sc.appendChild(dock); } dock.style.margin = `auto ${-pr}px ${-pb}px ${-pl}px`; dock.style.bottom = `${-pb}px`; let nb = document.getElementById("islOpenNext"); if(!nb){ nb = document.createElement("div"); nb.id = "islOpenNext"; dock.appendChild(nb); }
  const oi = window.islOpenId ? GAME_ISLANDS.find(x => x.id === window.islOpenId) : null, oc = oi ? gameIslandStops(oi).find(x => gameStars(x) < 3) : null, ost = oi ? gameIslandStops(oi) : [];
  nb.innerHTML = oi && oc ? `<button type="button" class="isl-nextbtn" data-play="${oc}" data-isl="${oi.id}"><span class="nb-coin"><svg viewBox="0 0 24 24" width="22" height="22" fill="#2E86DA"><path d="M8 5v14l11-7z"/></svg></span><span class="nb-tx"><span class="nb1">${escHTML(oi.name.toLocaleUpperCase("tr"))} · SIRADAKİ ${ost.indexOf(oc) + 1}/${ost.length}</span><span class="nb2">${escHTML(islName(exerciseById(oc)))}</span></span></button>` : "";
  nb.style.display = oi && oc ? "" : "none"; sc.classList.toggle("isl-acik", !!(oi && oc)); if(oi && !window.__islSoft && islYatay()){ const wr = sc.querySelector(".isl-wrap"); const showY = () => { const t = document.querySelector(".isl-islet.cur") || document.querySelector(`#islandMap .isl-island[data-isl="${oi.id}"]`); if(!t || !wr) return; const d = t.getBoundingClientRect().left - (wr.getBoundingClientRect().left + 160); if(Math.abs(d) > 3) wr.scrollLeft += d; }; requestAnimationFrame(showY); setTimeout(showY, 200); } else if(oi && !window.__islSoft){ const scr2 = islScroller(); const show = () => { const t = document.querySelector(".isl-islet.cur") || document.querySelector(`#islandMap .isl-island[data-isl="${oi.id}"]`); if(!t) return; const d = t.getBoundingClientRect().top - (top.offsetHeight + 60); if(Math.abs(d) > 3) islScrollFix(scr2, () => { scr2.scrollTop += d; }); }; requestAnimationFrame(show); setTimeout(show, 200); }   /* KURAL: oyundan haritaya dönünce açık adada kalınır ve sıradaki adacık görünür */
  /* alt sekmeler */
  let tb = document.getElementById("islTabs"); if(!tb){ tb = document.createElement("nav"); tb.id = "islTabs"; tb.setAttribute("aria-label", "Zihin Adaları"); dock.appendChild(tb); }
  const T = [["harita", "Harita", "#1469A3", '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>'], ["rota", "Rota", "#8B6CF6", '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>'], ["dolap", "Dolap", "#FF9F2E", '<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M3 13h18M5 9a7 5 0 0 1 14 0M12 12v3"/>'], ["odul", "Ödüller", "#1FA463", '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4"/>'], ["cikis", "Çıkış", "#3D9BF0", '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>']];
  /* KURAL (ada alt çubuğu, 2026-11-06): Zihin Adaları'nın alt düğmeleri Aile/Uzman sayfasının alt çubuğuyla aynı tasarımdadır — bitişik renkli düğmeler (Harita, Rota, Dolap, Ödüller, Çıkış; Ödüller 2026-12-06'da eklendi), beyaz simge ve yazı, uçları yuvarlak, alt gölgeli; bulunulan sekme beyaz alt çizgiyle belirtilir */
    const DARK = { harita:["#1469A3","#0A456E"], rota:["#7D5CF0","#5537C4"], dolap:["#E8861C","#A95A06"], odul:["#1FA463","#137A47"], cikis:["#3D8FE0","#1F63AE"] };
    tb.classList.add("cd-like"); tb.innerHTML = T.map(([k, t, c, d]) => `<button type="button" data-isltab="${k}" class="cd-b${k === "harita" ? " on" : ""}" style="--c:${DARK[k] ? DARK[k][0] : c};--d:${DARK[k] ? DARK[k][1] : c};--tc:${c}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg><span>${t}</span></button>`).join("");
  /* adaların etiketlerine Aç / Kapat */
  document.querySelectorAll("#islandMap .isl-island").forEach(b => { const isl = GAME_ISLANDS.find(x => x.id === b.dataset.isl); if(!isl || isl.legacy || isl.special || isl.mola || isl.adv || b.classList.contains("locked")) return; const lbl = b.querySelector(".isl-lbl") || b; const op = window.islOpenId === isl.id; if(op) b.classList.add("open"); lbl.insertAdjacentHTML("beforeend", `<span class="isl-oc" aria-hidden="true">${op ? "Kapat ▴" : "Aç ▾"}</span>`); b.setAttribute("aria-expanded", op ? "true" : "false"); });
}

function showIslandStops(islId){
const isl = GAME_ISLANDS.find(x => x.id === islId);
if(!isl) return;
if(isl.legacy){ if(gxOver()){ gxShowSleep(); return; } hideGameScreens(); showChildModeScreen(); return; }
if(gameIslandLocked(isl)){ showLevelFlashGame(`${isl.name} ${gameIslandNeed(isl)} yıldızla açılır. Şu an ${gameTotalStars()} yıldızın var.`); return; }
if(isl.mola){ showMola(); return; }
if(isl.adv){ showAdventure(); return; }
gameIsland = islId;
try{ lastSave("cocuk", gameProfile(), { isl: islId }); }catch(e){}   /* kaldığın yerden devam: açılan ada kaydedilir (2026-12-12 a) */
exitGameMode();
hideGameScreens();
document.getElementById("mainApp").style.display = "none";
document.getElementById("islandStopsTitle").textContent = isl.name;
const info = gameIslandStarInfo(isl);
document.getElementById("islandStopsSub").textContent = `${info.got}/${info.total} yıldız`;
/* KURAL (ada durakları A1, 2026-12-09 g; kullanıcı isteği — "üstteki mavi yer turuncu gibi olacak; oyunlar yan yana üç tane"): ada durakları sayfasının üst kartı turuncu, sağında adanın resmi ve altında yıldız ilerleme çubuğu; duraklar oyun simgeli karolar hâlinde dikeyde yan yana üç tanedir (yatay telefonda beş) */
try{ const hd = document.querySelector("#islandStopsScreen .isl-head"); if(hd){ hd.classList.add("ish-a1"); let im = hd.querySelector(".ish-art"); const art = gimg("isl_" + isl.id); if(art){ if(!im){ im = document.createElement("img"); im.className = "ish-art"; im.alt = ""; hd.appendChild(im); } im.src = art; } else if(im) im.remove(); let br = hd.querySelector(".ish-bar"); if(!br){ br = document.createElement("span"); br.className = "ish-bar"; br.innerHTML = "<i></i>"; hd.firstElementChild.appendChild(br); } br.firstChild.style.width = Math.max(4, Math.round(100 * info.got / Math.max(1, info.total))) + "%"; } }catch(e){}
document.getElementById("islandStops").innerHTML = gameIslandStops(isl).map((id, k) => {
const ex = exerciseById(id), r = gameRecord(id), t = gameNextTier(id);
const done = r.stars.every(Boolean);
return `<div class="isl-stop${done ? " complete" : ""}"><span class="num" style="background:${isl.color.replace(/^#/, "#")};color:#1C2B39;">${k + 1}</span>${typeof zaGameIcon === "function" ? zaGameIcon(id) : ""}<div class="tx"><div class="t1">${gameChildLabel(ex)}</div>
<div class="t2">${done ? "Tüm yıldızlar tamam · yeniden oynayabilirsin" : "Sıradaki: " + GAME_TIER_NAMES[t]}</div>${devIslandMark(id)}
<div class="st${r.shine && r.stars.every(Boolean) ? " parlak" : ""}"${r.shine && r.stars.every(Boolean) ? ' title="Parlak yıldız: rekorunu geçtin"' : ""}>${r.stars.map(GAME_STAR_SVG).join("")}${r.crown ? `<span class="st-bolt" title="Usta tacı">👑</span>` : ""}${(r.bolt || []).filter(Boolean).length ? `<span class="st-bolt" title="Şimşek rozeti">⚡${(r.bolt || []).filter(Boolean).length}</span>` : ""}</div></div>
<div class="isl-pb" style="display:flex;align-items:center"><button type="button" class="isl-play" data-play="${id}" data-isl="${islId}">Oyna</button>${COOP_IDS.includes(id) ? `<button type="button" class="isl-play coop" data-coop="${id}" data-isl="${islId}" title="Birlikte oyna">👥</button>` : ""}</div></div>`;
}).join("");
document.getElementById("islandStopsScreen").style.display = "flex";
document.getElementById("islandStopsScreen").scrollTop = 0;
}
function showLevelFlashGame(msg){
let el = document.getElementById("gameToast");
if(!el){ el = document.createElement("div"); el.id = "gameToast"; el.style.cssText = "position:fixed;left:50%;bottom:32px;transform:translateX(-50%);z-index:230;background:#1F2A33;color:#fff;padding:12px 18px;border-radius:14px;font-weight:800;font-size:15px;max-width:90%;text-align:center;pointer-events:none"; document.body.appendChild(el); }   /* KURAL (bilgi yazısı dokunmayı engellemez, 2026-12-04; tam oyun denetimi): oyun içi bilgi yazısı ekranın altında 2 sn durur; altındaki seçeneğe yapılan dokunuşu yutmaz, yeni oyun açılınca kalkar */
el.style.top = ""; el.style.left = "50%"; el.style.bottom = "32px"; el.classList.remove("zn-sm");
el.textContent = msg; el.style.display = "block";
try{ if(typeof zaToastPlace === "function") zaToastPlace(el, true); }catch(e){}   /* KURAL (bildirim içeriği örtmez, 2026-12-11 b; kural taraması): oyun içi bilgi yazısı da aynı kurala uyar — alttaki yeri boşsa orada kalır, tahtadaki içeriğin üstüne geliyorsa boş yere taşınır */
clearTimeout(el._t); el._t = setTimeout(() => { el.style.display = "none"; }, 2200);
}

function sfxTone(ctx, freq, t0, dur, type, vol, glideTo){
const o = ctx.createOscillator(), g = ctx.createGain();
o.type = type || "triangle";
o.frequency.setValueAtTime(freq, t0);
if(glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, t0 + dur);
g.gain.setValueAtTime(0.0001, t0);
g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
o.connect(g); g.connect(sfxBus(ctx));
o.start(t0); o.stop(t0 + dur + 0.02);
}
/* KURAL (Heykel çeldirici sesi zil, 2026-12-10 g): zil sesi metal zil kısmi tonlarıyla (1 · 2,76 · 5,4 · 8,9) çalar; sıkıştırıcıdan geçmez, doğrudan ve yüksek çıkar */
function sfxZil(ctx, t0, f, dur, vol){ try{ const out = ctx.createGain(); out.gain.value = 1; out.connect(ctx.destination);
  [[1, 1, dur], [2.76, .55, dur * .7], [5.4, .32, dur * .45], [8.93, .16, dur * .3]].forEach(([r, a, d]) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine"; o.frequency.setValueAtTime(f * r, t0);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol * a, t0 + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d); o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + d + 0.02); }); }catch(e){} }
function sfx(kind){
if(typeof soundEnabled !== "undefined" && !soundEnabled) return;
try{ if(zaOzSus(kind)){ zaTani("ef_sus"); return; } }catch(e){}
window.__zaSfxT = Date.now();   /* konuşma, efekt sesinin hemen ardından başlamaz (bkz. _ttsSpeak) */
zaAudioPlay((ctx) => {   /* ses zamanında çalar kuralı: bağlam hazır değilse ses sıraya konmaz, kısa sürede açılmazsa atlanır */
const t = ctx.currentTime + 0.005;
try{ if(typeof zaEfektCal === "function"){ zaEfektYukle(ctx); if(ZA_EFEKT_DOSYA[kind] && zaEfektCal(ctx, kind, t)) return; } }catch(e){}   /* KURAL (ses efektleri lisanslı hazır set, 2026-12-16): seçilen Kenney (CC0) sesi çözülmüşse o çalar; yoksa aşağıdaki üretilmiş ses (yedek) */
const N = { C5:523.25, D5:587.33, E5:659.25, G5:783.99, A5:880, C6:1046.5, E6:1318.5, G6:1568, C7:2093 };
try{
switch(kind){
case "tap":     sfxTone(ctx, 1150, t, 0.035, "sine", 0.07, 820); break; /* düğme dokunuşu: kısa, yumuşak tık */
case "pop":     sfxTone(ctx, 520, t, 0.08, "sine", 0.18, 880); break;
case "drop":    sfxTone(ctx, 700, t, 0.07, "sine", 0.16, 420); break;
case "correct": sfxTone(ctx, N.E5, t, 0.10, "triangle", 0.20); sfxTone(ctx, N.A5, t + 0.07, 0.16, "triangle", 0.20); break;
case "wrong":   sfxTone(ctx, 300, t, 0.16, "triangle", 0.20, 190); sfxTone(ctx, 220, t + 0.06, 0.16, "sine", 0.10, 150); break;
case "solved":  [N.C5, N.E5, N.G5, N.C6].forEach((f, i) => sfxTone(ctx, f, t + i * 0.07, 0.18, "triangle", 0.18)); break;
case "star":    [N.C6, N.E6, N.G6, N.C7].forEach((f, i) => sfxTone(ctx, f, t + i * 0.05, 0.22, "sine", 0.14)); break;
case "fanfare": [N.G5, N.C6, N.E6].forEach((f, i) => sfxTone(ctx, f, t + i * 0.11, 0.2, "triangle", 0.2));
[N.C6, N.E6, N.G6].forEach(f => sfxTone(ctx, f, t + 0.36, 0.55, "triangle", 0.12)); break;
case "soft":    [N.G5, N.E5, N.D5].forEach((f, i) => sfxTone(ctx, f, t + i * 0.1, 0.2, "sine", 0.14)); break;   // "bir daha dene"
case "go":      sfxTone(ctx, N.C5, t, 0.1, "triangle", 0.18); sfxTone(ctx, N.G5, t + 0.1, 0.18, "triangle", 0.2); break;
case "zil":  sfxZil(ctx, t, 1760, 1.4, 0.44); sfxZil(ctx, t + 0.32, 1760, 1.6, 0.4); break;   /* masa zili: iki kez çalınır */
case "zil2": for(let i = 0; i < 9; i++) sfxZil(ctx, t + i * 0.065, 2350, 0.14, 0.34); break;   /* bisiklet zili: hızlı çın çın */
case "zil3": sfxZil(ctx, t, 1318.5, 1.3, 0.44); sfxZil(ctx, t + 0.45, 1046.5, 1.6, 0.42); break;   /* kapı zili: ding–dong */
}
}catch(e){}
}, kind === "tap" ? 160 : 300);
}
/* KURAL (düğme sesi, 2026-11-09): Ayarlar'da ses efektleri açıkken düğmelere basınca kısa, yumuşak bir tık sesi çıkar (parmak kalkınca). Tahtanın içindeki dokunuşlar kendi doğru/yanlış sesini kullandığı için bu sesi çalmaz; devre dışı düğmeler ses çıkarmaz. iPhone'da telefon sessiz moddayken düğme ve efekt sesleri çalmaz (ses oturumu türü değiştirilmez; ses oturumu kendiliğinden kuralı, 2026-12-21 r) */
function rtRoleLabel(r){ return r === "Isınma" ? "Başlangıç" : r; }   /* ekranda "Isınma" yazısı yok kuralı: rota kaydındaki eski rol adı ekranda "Başlangıç" olur */
const ZA_TAP_SFX_SEL = 'button, [role="button"], .category-card, .dev-head, .fam-go, .exh-it, .mode-card, .cd-b, a.btn, label.switch';
let __zaTapSfxAt = 0;
/* KURAL (düğme sesi yalnız dokunuşta, 2026-11-17): tık sesi yalnız gerçek dokunuşta çalar — parmak aynı düğmede inip kalkmışsa, 10 px'ten fazla kaymamışsa ve arada sayfa kaymamışsa. Sayfayı aşağı yukarı kaydırırken, parmak bir düğmenin ya da kartın üstünden geçerken ses çıkmaz */
let __zaTapDown = null;
/* KURAL (dokunulan her düğme ses verir, 2026-11-17): tık sesi yalnız "button" öğelerinde değil, dokunulabilen bütün öğelerde çalar — ana sayfadaki Bilişsel Etkinlik kartı, etkinlik başlığı, Ayarlar'daki açılır başlıklar ve bağlantılar dahil (işaretçisi el olan her öğe düğme sayılır). Tahtanın içi bu kuralın dışındadır (kendi doğru/yanlış sesi var) */
const zaTapEl = (ev) => { try{ const t = ev.target; if(!t || !t.closest) return null; const el = t.closest(ZA_TAP_SFX_SEL + ", summary, a[href], [onclick]"); if(el) return el; if(getComputedStyle(t).cursor !== "pointer") return null; let a = t; while(a.parentElement && a.parentElement !== document.body && getComputedStyle(a.parentElement).cursor === "pointer") a = a.parentElement; return a; }catch(e){ return null; } };
document.addEventListener("pointerdown", (ev) => { try{ __zaTapDown = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, el: zaTapEl(ev), moved: false }; }catch(e){ __zaTapDown = null; } }, { capture: true, passive: true });
document.addEventListener("pointermove", (ev) => { try{ const d = __zaTapDown; if(d && d.id === ev.pointerId && !d.moved && Math.hypot(ev.clientX - d.x, ev.clientY - d.y) > 10) d.moved = true; }catch(e){} }, { capture: true, passive: true });
document.addEventListener("pointercancel", () => { __zaTapDown = null; }, { capture: true, passive: true });
document.addEventListener("scroll", () => { try{ if(__zaTapDown) __zaTapDown.moved = true; }catch(e){} }, { capture: true, passive: true });
function zaIsTap(ev, el){ const d = __zaTapDown; __zaTapDown = null; return !!d && d.id === ev.pointerId && !d.moved && d.el === el && Math.hypot(ev.clientX - d.x, ev.clientY - d.y) <= 10; }
document.addEventListener("pointerup", (ev) => { try{ const el = zaTapEl(ev), tap = zaIsTap(ev, el); if(ev.pointerType === "mouse" && ev.button !== 0) return; if(!soundEnabled) return; if(!tap) return; if(!el || el.disabled || el.getAttribute("aria-disabled") === "true") return; const bd = document.getElementById("board"); if(bd && bd.contains(el)) return; if(el.closest("#tourOverlay") && !el.closest("button")) return; const now = Date.now(); if(now - __zaTapSfxAt < 60) return; __zaTapSfxAt = now; sfx("tap"); }catch(e){} }, { capture: true, passive: true });
/* KURAL (dokunuş sesi dört alanda aynı, 2026-12-21 t; kullanıcı: “Ses açıkken de yıldızlara dokunulduğunda ses gelmiyor” — Bilişsel Etkinlik sayfasında, Kenardan Gelen): uygulamanın saydığı dokunmalı çalışmalarda doğru / yanlış / patlama / yerleştirme sesleri Bilişsel Etkinlik’te de çalar — önceden yalnız Zihin Adaları, Tüm Oyunlar ve Testler’de çalıyor, Bilişsel Etkinlik’te tahta sessiz kalıyordu. “Ses efektleri” kapalıyken hiçbiri çalmaz. Zihni’nin “bir daha” hareketi yalnız oyun modundadır */
function gameSfx(kind){ sfx(kind); if(kind === "wrong" && typeof gameMode !== "undefined" && gameMode) zihniAgain(); }
/* KURAL: oyun modunda yanlış cevaptan sonra köşede 1,1 sn "Olsun, bir daha!" diyen Zihni çıkar (en çok 3 sn'de bir; dokunmayı engellemez; Sade görünümde ve hareketi azalt ayarında yalnız belirip kaybolur) */
let _zAgainT = 0; function zihniAgain(){ try{ const now = Date.now(); if(now - _zAgainT < 3000) return; _zAgainT = now; let el = document.getElementById("zAgain"); if(!el){ el = document.createElement("div"); el.id = "zAgain"; el.setAttribute("aria-hidden", "true"); document.body.appendChild(el); } el.innerHTML = `<span class="za-z">${zihniSVG("again")}</span><span class="za-t">Olsun, bir daha!</span>`; el.classList.remove("on"); void el.offsetWidth; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("on"), 1100); }catch(e){} }

let _trVoice = null;
/* KURAL (okuma sesi): uygulama cihazdaki en doğal Türkçe sesi kendiliğinden seçer; Ayarlar > Okuma sesi'nden ses ve hız elle seçilebilir, seçim saklanır; seçilen ses cihazda yoksa en iyisine döner */
const VOICE_KEY = "wm_voice_v1";
const VOICE_SAMPLES = ["Ekranda şekiller var. Soldan sağa, satır satır her şeklin adını hızlıca söyle.", "Merhaba, ben Zihni! Bugün birlikte oynayalım mı?", "Zihni, ekmek, kırmızı, toprak, çiçek, kalem.", "Sana bir durum anlatacağım. Sen böyle bir durumda ne yaparsın? Anlat.", "Harika! Yeni bir yıldız kazandın!", "Tavşanın elinde bir havuç. Bahçede üç ağaç.", "Çiftçi tarlada neler yapar? Bugün Türkçe dersimiz var.", "Gökyüzünde bir ay. Burası bir köy. Annem sıcak bir çay koydu.", "Ekranda resimler var. Diğer kartlar değişir. Doğru seçeneğe dokun."];   /* son örnek: R ve Ğ okunuş denemesi kuralı (sonu R ile biten ve Ğ içeren kelimeler) */
/* KURAL: iPhone/iPad'de standart okuma ayarı (kullanıcının seçtiği): hız %120, ton %120, cümle arası duraklama açık; kullanıcı kendi ayarını yaparsa onunki geçerli, "sıfırla" bu standarda döner. Diğer cihazlarda hız %100, ton %100 */
function isAppleTouch(){ try{ return /iPad|iPhone|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && "ontouchend" in document); }catch(e){ return false; } }
function voiceDefaults(){ return isAppleTouch() ? { rateV: 1.20, pitchV: 1.20, pause: true, rate: "hizli" } : {}; }
function voicePrefStored(){ try{ return JSON.parse(localStorage.getItem(VOICE_KEY) || "{}") || {}; }catch(e){ return {}; } }
function voicePref(){ return Object.assign({}, voiceDefaults(), voicePrefStored()); }
function voiceRateMul(){ const p = voicePref(); if(typeof p.rateV === "number") return p.rateV; const r = p.rate; return r === "yavas" ? 0.86 : r === "hizli" ? 1.14 : 1; }
function voicePitch(base){ const p = voicePref(); return Math.max(0.5, Math.min(2, (base || 1) * (typeof p.pitchV === "number" ? p.pitchV : 1))); }
/* KURAL (okuma sesi ince ayarı): okumadan önce metin hazırlanır — kullanıcının okunuş düzeltmeleri uygulanır, tırnak/simgeler okunmaz, "…" ve "·" kısa duraklamaya döner; "cümle arası duraklama" açıksa her cümle ayrı okunur */
const TTS_BASE_FIX = [];
/* İsteğe bağlı: iki ünsüzün yan yana geldiği hece sınırına (Zih|ni, ek|mek) küçük bir ayırıcı konur; tek ünsüzlü geçişlere (me|ra|ba) dokunulmaz */
function ttsSyllableSoften(x, sep){ const V = "aeıioöuüâîûAEIİOÖUÜÂÎÛ"; return x.replace(/[A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû]{4,}/g, w => { const isV = (ch) => V.indexOf(ch) >= 0; const vi = []; for(let i = 0; i < w.length; i++) if(isV(w[i])) vi.push(i); if(vi.length < 2) return w; const cut = []; for(let k = 0; k + 1 < vi.length; k++){ const gap = vi[k + 1] - vi[k] - 1; if(gap >= 2) cut.push(vi[k + 1] - 1); } if(!cut.length) return w; let out = ""; for(let i = 0; i < w.length; i++){ if(cut.includes(i)) out += sep; out += w[i]; } return out; }); }
/* KURAL (Türkçe okuma vurgusu, 2026-11-17): seslendirmede gereksiz uzatma ve vurgu olmaz; okunacak metin Türkçe söyleyişe göre hazırlanır (ekrandaki yazı değişmez):
   1) Noktalı virgül (;) ve iki nokta (:) cümle sonu gibi alçalır — önceki hece uzatılıp askıda bırakılmaz; ayraç ( ) ve aralıklı tire ( – ) kısa duraklamaya döner.
   2) Örnek tırnakları ‘sağa bir’ okunmaz; kelime içindeki kesme işareti (Zihni’nin) düz kesmeye (Zihni'nin) çevrilir, kelime bölünmez.
   3) Ne / nerede / hangi / kaç / nasıl soruları Türkçedeki gibi alçalan ezgiyle okunur (soru işareti noktaya döner); "mı / mi" soruları soru ezgisini korur.
   4) Rakamdan hemen sonra nokta konmaz (3! → 3, ; 12… → 12,) — sıra sayısı ("üçüncü") okunmaz; "15. saniye" gibi sıra sayıları bölünmez.
   5) Cümleler yalnız büyük harfle başlayan yeni cümlede ayrı okunur; bir-iki kelimelik kısa cümleler ("Harika!", "Dinle.") tek başına okunmaz, sonraki cümleyle birlikte okunur — tek kelimelik okunuşta son hece uzar.
   6) ✓ / ✗ "tik / çarpı" diye okunur; ok, emoji ve süs simgeleri okunmaz. Tek harf, Türkçe harf adıyla okunur (B → be, Ğ → yumuşak ge).
   7) Cümle sonunda nokta yoksa eklenir (askıda kalan ezgi son heceyi uzatır); rakamla bitende eklenmez.
   8) Oyun sesleri (Başla, ödül cümleleri) ayrıca inceltilmez; ton Ayarlar'daki okuma tonuyla aynıdır (önceden %120 × %120 = %144 oluyor, abartılı vurgu yapıyordu) */
const TR_LETTER = { A:"a", B:"be", C:"ce", "Ç":"çe", D:"de", E:"e", F:"fe", G:"ge", "Ğ":"yumuşak ge", H:"he", I:"ı", "İ":"i", J:"je", K:"ke", L:"le", M:"me", N:"ne", O:"o", "Ö":"ö", P:"pe", R:"re", S:"se", "Ş":"şe", T:"te", U:"u", "Ü":"ü", V:"ve", Y:"ye", Z:"ze", Q:"kü", W:"çift ve", X:"iks" };
const TR_WH = /(^|[^\p{L}])(ne(yi|ye|yin|yle|den|de|dir|ydi|ymiş|si|sini|sine|ler|leri|lere|lerde|lerden|lerle|re(de|ye|den|si|sini|sine|sinde)?(dir|ydi|ymiş)?)?|niçin|niye|kim(i|e|in|den|le|inle|indi|indir|dir|di|ydi|ler|lerle|leri|lere|lerin)?|kaç(ar|ıncı|ta|tan|a|ı)?|hangi(si|sini|sine|sinde|sinden|sinin|siyle|sidir|leri|lerini|lerinin)?|nasıl(dı|dır)?)(?=$|[^\p{L}])/iu;   /* KURAL (soru sözcükleri genişledi, 2026-11-24): "neler", "neydi", "nedir", "neredeydi", "kimindi", "kimlerle", "kaça", "nasıldı" gibi biçimler de soru sözcüğü sayılır — bu sorular sonu yükselmeden, düzgün vurguyla okunur ("Çiftçi neler yapar?" sonu yükselerek okunuyordu) */
const TR_MI = /(^|[^\p{L}])(mı|mi|mu|mü)(sın|sin|sun|sün|yım|yim|yum|yüm|yız|yiz|yuz|yüz|sınız|siniz|sunuz|sünüz|dır|dir|dur|dür|ydı|ydi|ydu|ydü)?(?=$|[^\p{L}])/iu;
function ttsTurkish(x){ try{
  x = x.replace(/✓['’]?(y?[ea])(?=$|[^\p{L}])/gu, "tik işaretine").replace(/✗['’]?(y?[ea])(?=$|[^\p{L}])/gu, "çarpı işaretine").replace(/[✓✔]/g, "tik").replace(/[✗✘]/g, "çarpı");
  x = x.replace(/[\u2190-\u21FF\u2B00-\u2BFF\u25A0-\u25FF\u2600-\u27BF\uFE0F\u200D\u{1F000}-\u{1FAFF}]/gu, " ");   /* yalnız sabit aralıklar: eski iPhone'larda tanınmayan özellik adı betiği çökertmesin */
  x = x.replace(/(\p{L})[’‘`´](\p{L})/gu, "$1'$2").replace(/[‘’‚‛`´]/g, "");
  x = x.replace(/(^|[^\p{L}])(\p{Lu}{2,})'(\p{Ll}+)/gu, (m, pre, w, suf) => pre + w.toLocaleLowerCase("tr-TR") + suf);   /* BÜYÜK harfli düğme adına gelen ek kesmesiz okunur: GÜNEŞ'e → güneşe, DOKUN'a → dokuna */
  x = x.replace(/(\d)\s*[;:!]+(?=\s|$)/g, "$1,").replace(/;\s*/g, ". ").replace(/:\s+/g, ". ").replace(/\s*[()]\s*/g, ", ").replace(/\s[–—]\s/g, ", ").replace(/([^\d\s])\s-\s/g, "$1, ");   /* rakam arasındaki eksi (12 - 4) korunur */
  x = x.replace(/,\s*([.?!])/g, "$1").replace(/([.?!])\s*,/g, "$1").replace(/,(\s*,)+/g, ",").replace(/^\s*,\s*/, "").replace(/\s+([,.?!])/g, "$1").replace(/\s+/g, " ").trim();
  x = x.replace(/[^.?!]*\?/g, (q) => (TR_WH.test(q) && !TR_MI.test(q)) ? q.replace(/\?$/, /\d\s*\?$/.test(q) ? "," : ".") : q);
}catch(e){} return x; }
const TTS_FINAL_FIX = [["say", "say bakalım"]];   /* say uzatılmaz kuralı: cümle sonunda uzayan tek heceli kelime → seslendirmede son kelime olmayacak biçimi */
function ttsSayFix(x){ TTS_FINAL_FIX.forEach(([a, b]) => { x = x.replace(new RegExp("(^|[^\\p{L}])" + a + "(?=\\s*(?:[.!?]|$))", "giu"), (m, pre) => pre + (m.slice(pre.length, pre.length + 1) === a[0].toLocaleUpperCase("tr-TR") ? b[0].toLocaleUpperCase("tr-TR") + b.slice(1) : b)); }); return x; }
/* KURAL (noktalı harfler dengeli okunur, 2026-11-19; kullanıcı kararı): yönerge okunurken noktalı / işaretli Türkçe harfler (ç, ğ, ı, i, ö, ş, ü) bozulmadan, öteki harflerle aynı biçimde okunur. Bunun için okunacak metin ses motoruna gitmeden önce hazırlanır (ekrandaki yazı değişmez):
   1) Harf ile noktası / işareti ayrı ayrı yazılmışsa tek harfe birleştirilir (o + ¨ → ö, s + ¸ → ş, g + ˘ → ğ); "İ"nin küçültülmesinden kalan fazladan nokta (i̇) ve kelime içindeki görünmez ayırıcılar (yumuşak tire, sıfır genişlikli boşluk) silinir — kelime noktalı harfin yanında bölünmez.
   2) Büyük-küçük harf çevirisi her zaman Türkçe kuralla yapılır (I ↔ ı, İ ↔ i); noktalı harf noktasız okunmaz, noktasız harf noktalı okunmaz.
   3) Cümle içinde tek başına duran harf / ses, noktalı olsun olmasın Türkçe harf adıyla okunur (k → ke, ş → şe, ç → çe, ğ → yumuşak ge, I → ı, İ → i) — noktalı harfler öteki harflerden farklı okunmaz. "o" kelimesi, rakamdan sonra gelen birimler (5 m) ve çarpı işareti (3 x 4) değişmez.
   4) Okunan metindeki noktalı harfler ekrandaki yazıyla aynıdır: hiçbir yönergede noktalı harf eksilmez, artmaz, noktasız karşılığına dönmez */
function ttsDots(x){ try{ x = String(x).normalize("NFC").replace(/[\u00AD\u200B\u200C\u2060\uFEFF]/g, "").replace(/[\u0300-\u036F]/g, "").replace(/\u0219/g, "ş").replace(/\u0218/g, "Ş").replace(/\u021B/g, "ţ"); }catch(e){} return x; }
function ttsLoneLetters(x){ try{ return x.replace(/(^|[^\p{L}\p{N}'’\-])(\p{L})(?=$|[^\p{L}\p{N}'’\-])/gu, (m, pre, ch, off, str) => { if(/^[oOxX]$/.test(ch)) return m; if(/\d\s*$/.test(str.slice(0, off + pre.length))) return m; const nm = TR_LETTER[ch.toLocaleUpperCase("tr-TR")]; return nm ? pre + nm : m; }); }catch(e){ return x; } }
function ttsRSoft(x){ try{ return x.replace(/(\p{L}*[rR])\.\s+(?=[\p{Lu}\d])/gu, "$1, "); }catch(e){ return x; } }   /* R ve Ğ okunuş denemesi kuralı */
/* KURAL (sondaki Y yumuşar, 2026-11-23; kullanıcı isteği): ses motoru, ünlüden sonra kelimenin sonunda gelen Y'yi cümle sonunda (okumanın sonu dahil) uzatıp hışırtıyla "patlatarak" okuyor ("ay." → "ayyh"). Bunun için okunacak metinde yalnız bu konumdaki Y, I/İ gibi yumuşak okunacak biçimde yazılır (ay. → ai., bir çay → bir çai); kelimenin içindeki, arkasından başka kelime ya da virgül gelen Y (ayna, köy yolu, ay ışığı, "İleri say, geri dön") değişmez. Ekrandaki yazı değişmez. Ayarlar > Okuma sesi > İnce ayar'da "Sondaki Y'yi yumuşak oku" seçeneğiyle açılıp kapanır; açık gelir. "say bakalım" (say uzatılmaz kuralı) bundan önce uygulanır */
/* KURAL (üç sessiz harf yan yana, 2026-11-24; kullanıcı isteği): "Çiftçi", "Türkçe", "kırkta" gibi üç sessiz harfin yan yana geldiği ve son ikisinin patlamalı sessiz (p, b, t, d, k, g, ç, c) olduğu kelimelerde ses motoru sessiz harfleri patlatıp vurguyu kaydırıyor; okunacak metinde bu kelimeler hece sınırından kısa çizgiyle ayrılır (Çift-çi, Türk-çe). "farklı", "renkli", "kartlar", "üstte" gibi kelimelere ve iki sessiz harfli kelimelere dokunulmaz (onlar için "Yan yana iki sessiz harfte yavaşla" seçeneği vardır). Ekrandaki yazı değişmez. Ayarlar > Okuma sesi > İnce ayar'da açık gelir, kapatılabilir */
function ttsCluster3(x){ try{ const V = "aeıioöuüâîûAEIİOÖUÜÂÎÛ"; return x.replace(/[A-Za-zÇĞİÖŞÜçğıöşüÂÎÛâîû]{4,}/g, w => { const vi = []; for(let i = 0; i < w.length; i++) if(V.indexOf(w[i]) >= 0) vi.push(i); if(vi.length < 2) return w; const cut = []; const ST = "pbtdkgçcPBTDKGÇC"; for(let k = 0; k + 1 < vi.length; k++){ const j = vi[k + 1]; if(j - vi[k] - 1 >= 3 && ST.indexOf(w[j - 1]) >= 0 && ST.indexOf(w[j - 2]) >= 0 && w[j - 1].toLowerCase() !== w[j - 2].toLowerCase()) cut.push(j - 1); } if(!cut.length) return w; let out = ""; for(let i = 0; i < w.length; i++){ if(cut.includes(i)) out += "-"; out += w[i]; } return out; }); }catch(e){ return x; } }
function ttsYSoft(x){ try{ return x.replace(/([aeıioöuüâîûAEIİOÖUÜÂÎÛ])([yY])(?=\s*(?:[.?!;:]|$))/gu, (m, v, y) => v + (y === "Y" ? "İ" : "i")); }catch(e){ return x; } }
function ttsGSoft(x){ try{ return x.replace(/([eiöüEİÖÜ])ğ(?=[eiöü])/g, "$1y"); }catch(e){ return x; } }
function ttsEnd(c){ c = c.replace(/,\s*$/, "").trim(); return !c || /[.?!]$/.test(c) || /\d$/.test(c) ? c : c + "."; }
/* KURAL (sondaki Ç belirgin, 2026-11-25; kullanıcı isteği): ses motoru ünlüden sonra kelime sonunda gelen Ç'yi duraklamadan önce (cümle sonu, virgül, okumanın sonu) Ş gibi okuyor ("havuç" → "havuş"). Okunacak metinde bu Ç'nin önüne kapanma sesi eklenir (havuç. → havutç.) — Ç'nin başındaki "t" duyulur, Ş'ye kaymaz. Kelime içindeki ve arkasından kelime gelen Ç değişmez (havuçlar, havuç yedi). Ekrandaki yazı değişmez; İnce ayar'da "Sondaki Ç'yi belirgin oku" açık gelir, kapatılabilir */
function ttsCSoft(x){ try{ return x.replace(/([aeıioöuüâîûAEIİOÖUÜÂÎÛ])([çÇ])(?=\s*(?:[.,?!;:]|$))/gu, (m, v, c) => v + (c === "Ç" ? "TÇ" : "tç")); }catch(e){ return x; } }
/* KURAL (okuma kuralları tek yapıda, 2026-11-25; kullanıcı isteği): seslendirmeyle ilgili bütün düzeltmeler TTS_KURALLAR listesinde, uygulanma sırasıyla tek yerde durur; ttsPrep yalnız bu listeyi sırayla uygular ve en sonda cümlelere böler; İnce ayar'daki okuma seçenekleri de bu listeden çizilir (başlık, açıklama, örnek cümle, varsayılan durum). Sıra: kullanıcının okunuş düzeltmeleri → tırnak ve simgeler → tek harf adları → Türkçe vurgu (noktalama, soru ezgisi) → büyük harfli kelimeler → "say" uzatılmaz → seçenekler (Ğ, R, sondaki Ç, sondaki Y, üç sessiz harf, iki sessiz harfte yavaşlama) → cümlelere bölme. Kuralların birbirine uyumu ttsUyumDenetimi ile denetlenir: her kuralın örnekleri (TTS_ORNEKLER) beklenen okunuşu verir; bütün seçenek birleşimlerinde okuma hata vermez, boş kalmaz, çift ayırıcı ve çift noktalama oluşmaz, iki kez hazırlanan metin değişmez (kurallar birbirinin çıktısını yeniden bozmaz), seçenek kuralları öteki seçenekler açıkken de örneklerini korur (yalnız "iki sessiz harfte yavaşla" açıkken "üç sessiz harf" kendini kapatır — ikisi aynı işi yapar) */
const TTS_KURALLAR = [
  { id:"duzeltme", ad:"Okunuş düzeltmeleri (Ayarlar'da kullanıcının yazdıkları)", f:(x, vp) => { (vp.fixes || []).concat(TTS_BASE_FIX).forEach(fx => { if(!fx || !fx.a) return; const esc = fx.a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); const re = new RegExp("(^|[^\\p{L}])(" + esc + ")(?=$|[^\\p{L}])", "giu"); x = x.replace(re, (m, pre) => pre + (fx.b || "")); }); return x; } },
  { id:"simge", ad:"Tırnaklar okunmaz; “…” ve “·” kısa duraklama", f:(x) => x.replace(/[“”"«»„]/g, "").replace(/(\d)\s*…/g, "$1, ").replace(/…/g, ". ").replace(/\s·\s/g, ", ").replace(/\s+/g, " ").trim() },
  { id:"hece-ses", ad:"Şapkalı harfler düz okunur (kâğıt → kağıt); ğ ile başlayan hece ğ'siz okunur (kâ … ğıt → ka … ıt)", f:(x) => x.replace(/[âÂ]/g, (c) => c === "â" ? "a" : "A").replace(/[îÎ]/g, (c) => c === "î" ? "i" : "İ").replace(/[ûÛ]/g, (c) => c === "û" ? "u" : "U").replace(/(^|[^\p{L}])[ğĞ](?=\p{L})/gu, "$1") },   /* KURAL (hece okunuşu, 2026-12-07; kullanıcı bildirimi — Heceleri Birleştir'de "kâğıt" "tağıt" diye okunuyordu): şapkalı ünlüler (â, î, û) sesli okumada düz ünlüye çevrilir; Türkçede ğ ile başlayan kelime olmadığından tek başına okunan ğ'li hece (ğıt, ğaç, ğurt) ğ'siz okunur — "kâ … ğıt" → "ka … ıt", "a … ğaç" → "a … aç" */
  { id:"tek-harf", ad:"Tek harf Türkçe harf adıyla (B → be, Ğ → yumuşak ge)", f:(x) => { try{ const m1 = x.match(/^(\p{L})[.!?]?$/u); if(m1){ const L1 = m1[1].toLocaleUpperCase("tr-TR"); if(TR_LETTER[L1]) x = TR_LETTER[L1]; } }catch(e){} return ttsLoneLetters(x); } },
  { id:"vurgu", ad:"Türkçe okuma vurgusu: noktalama, soru ezgisi, ✓ / ✗, simgeler", f:(x) => ttsTurkish(x) },
  /* KURAL (büyük harfli kelime okunuşu, 2026-11-16): yönergedeki BÜYÜK HARFLİ kelimeler (GERİ SAY, UÇAR, BÜYÜK…) okunmadan önce Türkçe küçük harfe çevrilir — ses motoru onları uzatıp vurgulayarak ("sayyy") okumaz; ekrandaki yazı değişmez. Ünlem ve art arda noktalama tek noktaya iner */
  { id:"buyuk", ad:"BÜYÜK harfli kelimeler küçük harfle okunur; ünlem noktaya iner", f:(x) => { try{ return x.replace(/(^|[^\p{L}])(\p{Lu}{2,})(?=$|[^\p{L}])/gu, (m, pre, w) => pre + w.toLocaleLowerCase("tr-TR")).replace(/[!]+/g, ".").replace(/([.?,;:])\1+/g, "$1").replace(/\.\s*\./g, "."); }catch(e){ return x; } } },
  /* KURAL (say uzatılmaz, 2026-11-19; kullanıcı kararı): seslendirmede "say" kelimesi uzatılarak ("saayy") okunmaz. Ses motoru, cümlenin son kelimesi olan tek heceli "say"ı uzatıyor; bu yüzden cümle sonundaki "say" seslendirmede "say bakalım" diye okunur — "say" cümlenin son kelimesi olmaz, kısa okunur ("heceleri say." → "heceleri say bakalım."). Ekrandaki yazı değişmez; cümle içindeki "say" (ardından başka kelime ya da virgül gelen) olduğu gibi kalır. BÜYÜK harfli SAY önce küçük harfe çevrilir (büyük harfli kelime okunuşu kuralı), sonra aynı kural uygulanır */
  { id:"say", ad:"Cümle sonundaki “say” uzatılmaz (say bakalım)", f:(x) => { try{ return ttsSayFix(x); }catch(e){ return x; } } },
  /* KURAL (R ve Ğ okunuş denemesi, 2026-11-20; kullanıcı isteği): R ve Ğ seslerini telefonun Türkçe sesi üretir; uygulama sesi değil, yalnız okunacak metni değiştirebilir. Varsayılan durumda R ve Ğ içeren hiçbir kelime değiştirilmeden okunur (noktalı harfler dengeli okunur kuralı). Ayarlar > Okuma sesi > İnce ayar'da iki deneme seçeneği vardır, ikisi de kapalı gelir; ekrandaki yazı değişmez:
     1) "Sonu R ile biten cümleden sonra durma": cümle R ile biten bir kelimeyle bitiyorsa nokta yerine virgülle okunur, sonraki cümle ara vermeden gelir ("…resimler var. Soldan…" → "…resimler var, Soldan…") — cümle sonunda uzayıp hışırtılı okunan R'yi azaltmak için.
     2) "İnce ünlüler arasındaki Ğ'yi belirgin oku": e, i, ö, ü arasındaki Ğ, yutulmasın diye "y" olarak okutulur (değil → deyil, diğer → diyer, seçeneğe → seçeneye); kalın ünlülerin yanındaki Ğ (sağa, doğru) değişmez.
     Kullanıcı kendi telefonunda dinleyip karar verir; İnce ayar'daki örnek cümlelerin sonuncusu R ve Ğ içerir, Okunuş düzeltmeleri satırındaki Dinle düğmesi yazılan okunuşu ekleme yapmadan dinletir */
  { id:"g-ince", ad:"İnce ünlüler arasındaki Ğ", ayar:"gSoft", acik:false, ui:{ el:"vGSoft", baslik:"İnce ünlüler arasındaki Ğ'yi belirgin oku (deneme)", not:"\"değil\", \"diğer\", \"seçeneğe\" gibi kelimelerde Ğ yutuluyorsa açın." }, f:(x) => ttsGSoft(x) },
  { id:"r-durak", ad:"R ile biten cümleden sonra durma", ayar:"rSoft", acik:false, ui:{ el:"vRSoft", baslik:"Sonu R ile biten cümleden sonra durma (deneme)", not:"\"…resimler var. Soldan…\" cümle sonunda R uzayıp hışırtılı geliyorsa açın." }, f:(x) => ttsRSoft(x) },
  { id:"sondaki-c", ad:"Sondaki Ç belirgin (havuç → havutç)", ayar:"cSoft", acik:true, ui:{ el:"vCSoft", baslik:"Sondaki Ç'yi belirgin oku", not:"\"havuç\", \"ağaç\", \"üç\" gibi kelimelerin sonundaki Ç, Ş gibi geliyorsa açık tutun." }, f:(x) => ttsCSoft(x) },
  { id:"sondaki-y", ad:"Sondaki Y yumuşar (ay. → ai.)", ayar:"ySoft", acik:true, ui:{ el:"vYSoft", baslik:"Sondaki Y'yi yumuşak oku", not:"\"ay\", \"çay\", \"köy\" gibi kelimelerin sonundaki Y uzayıp patlayarak geliyorsa açık tutun; sesiniz daha kötü okursa kapatın." }, f:(x) => ttsYSoft(x) },
  { id:"uc-sessiz", ad:"Üç sessiz harf yan yana (Çift-çi, Türk-çe)", ayar:"cc3", acik:true, kosul:(vp) => !vp.syl, ui:{ el:"vCC3", baslik:"Üç sessiz harf yan yana gelince ayır", not:"\"çiftçi\", \"Türkçe\" gibi kelimelerde sessiz harfler patlıyor, vurgu kayıyorsa açık tutun." }, f:(x) => ttsCluster3(x) },
  { id:"hece", ad:"Yan yana iki sessiz harfte yavaşla (Zih-ni)", ayar:"syl", acik:false, ui:{ el:"vSyl", baslik:"Yan yana iki sessiz harfte yavaşla", not:"\"Zihni\", \"ekmek\" gibi kelimelerde hece arasına kısa bir ayrım konur." }, f:(x, vp) => ttsSyllableSoften(x, vp.sylSep === "space" ? " " : "-") }
];
function ttsKuralAcik(k, vp){ if(!k.ayar) return true; const v = vp[k.ayar], on = v === undefined || v === null ? !!k.acik : !!v; return on && (!k.kosul || k.kosul(vp)); }
function ttsPrep(t, vpOver){ const vp = vpOver || voicePref(); let x = ttsDots(String(t || ""));
  TTS_KURALLAR.forEach(k => { try{ if(ttsKuralAcik(k, vp)){ const y = k.f(x, vp); if(typeof y === "string") x = y; } }catch(e){} });
  if(!vp.pause) return [ttsEnd(x)];
  const raw = x.replace(/([^\d][.!?]|\?)\s+(?=[\p{Lu}\d])/gu, "$1\n").split("\n").map(y => y.trim()).filter(Boolean), parts = []; let buf = "";   /* Türkçe okuma vurgusu kuralı: yalnız büyük harfle (ya da rakamla) başlayan yeni cümlede bölünür; "15. saniye" bölünmez */
  raw.forEach((y, i) => { y = buf ? buf + " " + y : y; buf = ""; if(i < raw.length - 1 && y.split(/\s+/).length <= 2){ buf = y; return; } parts.push(ttsEnd(y)); });
  if(buf){ if(parts.length) parts[parts.length - 1] += " " + ttsEnd(buf); else parts.push(ttsEnd(buf)); }   /* kısa cümle tek başına okunmaz */
  if(parts.length > 1 && parts[parts.length - 1].split(/\s+/).length <= 2){ const z = parts.pop(); parts[parts.length - 1] += " " + z; }   /* sondaki kısa cümle öncekine katılır */
  return parts.length ? parts : [ttsEnd(x)]; }   /* geriye bakan regex kullanılmaz (eski iPhone'larda betiği çökertir) */
/* okuma kuralları tek yapıda kuralı: her kuralın örnekleri — [okunacak yazı, varsayılan ayarlarla beklenen okunuş (cümle arası duraklama kapalı), (seçenek kuralıysa) yalnız bu seçenek açıkken beklenen] */
const TTS_ORNEKLER = [
  ["simge", "Zihni’nin “kedi” resmi… Bak · dinle.", "Zihni'nin kedi resmi. Bak, dinle."],
  ["hece-ses", "kâğıt", "kağıt."], ["hece-ses", "Heceleri birleştir. kâ ğıt", "Heceleri birleştir. ka ıt."], ["hece-ses", "ğaç hecesi nerede?", "aç hecesi nerede."],
  ["tek-harf", "B", "be."], ["tek-harf", "Ğ harfini bul.", "yumuşak ge harfini bul."],
  ["vurgu", "Kitap neredeydi?", "Kitap neredeydi."], ["vurgu", "Çiftçi neler yapar?", "Çift-çi neler yapar."], ["vurgu", "Kedi uyuyor mu?", "Kedi uyuyor mu?"], ["vurgu", "✓'e dokun; sonra bekle.", "tik işaretine dokun. sonra bekle."],
  ["buyuk", "GERİ SAY!", "geri say bakalım."], ["buyuk", "GÜNEŞ'e dokun.", "güneşe dokun."],
  ["say", "Heceleri say.", "Heceleri say bakalım."], ["say", "İleri say, geri dön.", "İleri say, geri dön."],
  ["sondaki-c", "Elinde bir havuç.", "Elinde bir havutç.", "Elinde bir havutç."], ["sondaki-c", "Havuç, elma, armut.", "Havutç, elma, armut."], ["sondaki-c", "Tavşan havuç yedi.", "Tavşan havuç yedi."], ["sondaki-c", "Havuçlar turuncu.", "Havuçlar turuncu."],
  ["sondaki-y", "Gökyüzünde bir ay.", "Gökyüzünde bir ai.", "Gökyüzünde bir ai."], ["sondaki-y", "Ay ışığı parlak.", "Ay ışığı parlak."], ["sondaki-y", "Köy, çay ve kolay.", "Köy, çay ve kolai."],
  ["uc-sessiz", "Bugün Türkçe var.", "Bugün Türk-çe var.", "Bugün Türk-çe var."], ["uc-sessiz", "Farklı renkli kartlar.", "Farklı renkli kartlar."],
  ["g-ince", "Bu değil.", "Bu değil.", "Bu deyil."], ["r-durak", "Resimler var. Soldan başla.", "Resimler var. Soldan başla.", "Resimler var, Soldan başla."], ["hece", "Zihni ekmek yedi.", "Zihni ekmek yedi.", "Zih-ni ek-mek yedi."],
  ["birlikte", "Bahçede üç ağaç. Köyde bir çay.", "Bahçede üç ağatç. Köyde bir çai."], ["birlikte", "Çiftçi havuç say.", "Çift-çi havuç say bakalım."]
];
function ttsUyumDenetimi(){ const sorun = [], P = (t, o) => ttsPrep(t, Object.assign({ pause:false, fixes:[] }, o || {})).join(" ");
  const OP = TTS_KURALLAR.filter(k => k.ayar), varsay = {}; OP.forEach(k => { varsay[k.ayar] = !!k.acik; });
  TTS_ORNEKLER.forEach(([id, a, b, c]) => { const o = P(a, varsay); if(o !== b) sorun.push(`${id}: "${a}" → "${o}" (beklenen "${b}")`); if(c){ const k = TTS_KURALLAR.find(z => z.id === id); const yalniz = {}; OP.forEach(z => { yalniz[z.ayar] = false; }); yalniz[k.ayar] = true; const o2 = P(a, yalniz); if(o2 !== c) sorun.push(`${id} (yalnız bu seçenek): "${a}" → "${o2}" (beklenen "${c}")`); } });
  const metin = TTS_ORNEKLER.map(e => e[1]).concat(VOICE_SAMPLES);
  for(let m = 0; m < (1 << OP.length); m++){ const o = {}; OP.forEach((k, i) => { o[k.ayar] = !!(m & (1 << i)); }); [false, true].forEach(pz => { o.pause = pz; metin.forEach(t => { let r; try{ r = ttsPrep(t, Object.assign({ fixes:[] }, o)); }catch(e){ sorun.push(`hata (${JSON.stringify(o)}): ${t}`); return; } const j = r.join(" "); if(!j.trim()) sorun.push(`boş okunuş: ${t}`); if(/--|- -|,,|\.\.|\s[,.]|,\./.test(j)) sorun.push(`çift ayırıcı / noktalama: "${j}"`); if(!pz){ const j2 = ttsPrep(j, Object.assign({ fixes:[] }, o)).join(" "); if(j2 !== j) sorun.push(`iki kez hazırlanınca değişiyor (${OP.filter(k => o[k.ayar]).map(k => k.id).join("+") || "seçeneksiz"}): "${j}" → "${j2}"`); } }); });
    TTS_ORNEKLER.forEach(([id, a, b, c]) => { const k = TTS_KURALLAR.find(z => z.id === id); if(!c || !k || !o[k.ayar] || (k.kosul && !k.kosul(o))) return; const r = P(a, o); const bekle = c.replace(/[.,]$/, ""); const sade = (s) => s.replace(/-/g, ""); if(!sade(r).includes(sade(bekle).split(" ").slice(-1)[0].replace(/[.,]/g, ""))) sorun.push(`${id} öteki seçeneklerle bozuluyor (${OP.filter(z => o[z.ayar]).map(z => z.id).join("+")}): "${a}" → "${r}"`); }); }
  return sorun; }
function trVoices(){ try{ return speechSynthesis.getVoices().filter(v => /^tr/i.test(v.lang)); }catch(e){ return []; } }
function voiceScore(v){ return (/(premium|enhanced|neural|natural|gelişmiş|geliştirilmiş|yüksek|improved|superior)/i.test(v.name) ? 10 : 0) + (/samsung/i.test(v.name) ? 6 : 0) + (/google/i.test(v.name) ? 4 : 0) + (/yelda|emel|filiz|seda|ahmet/i.test(v.name) ? 3 : 0) + (/compact|kompakt/i.test(v.name) ? -3 : 0) + (v.localService ? 1 : 0); }
function pickTurkishVoice(){ try{ const vs = trVoices(); if(!vs.length) return null; const want = voicePref().name; if(want){ const f = vs.find(v => v.name === want); if(f) return f; } return vs.slice().sort((a, b) => voiceScore(b) - voiceScore(a))[0]; }catch(e){ return null; } }
function voiceLabel(v){ const q = voiceScore(v) >= 10 ? "doğal" : voiceScore(v) >= 4 ? "iyi" : "standart"; return `${v.name} · ${q}`; }
function renderVoiceSettings(){ try{ let g = document.getElementById("voiceGroup"); if(!g){ const lab = [...document.querySelectorAll("#settingsScreen .settings-label")].find(x => /^Altyazı/.test(x.textContent.trim())); const host = lab ? lab.closest(".settings-group") : null; if(!host) return; g = document.createElement("div"); g.className = "settings-group"; g.id = "voiceGroup"; g.style.display = "block"; g.style.minWidth = "0"; g.style.overflow = "hidden"; host.parentNode.insertBefore(g, host.nextSibling); }
  const vs = trVoices(), cur = pickTurkishVoice(), pref = voicePref(), r = pref.rate || "normal", ios = /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent) && "ontouchend" in document;
  const help = ios ? "Daha doğal ses için: iPhone Ayarlar → Erişilebilirlik → Seslendirme İçeriği → Sesler → Türkçe → <b>Yelda (Gelişmiş)</b> sesini indirin, sonra burada seçin." : "Daha doğal ses için: telefon Ayarlar → Genel yönetim → <b>Metin okuma</b> (Metin okuma çıkışı) → tercih edilen motor <b>Samsung</b> ya da <b>Google</b> → Türkçe ses verisini indirin, sonra burada seçin.";
  g.innerHTML = `<div class="settings-label">Okuma sesi<br><span style="font-size:12px;font-weight:600;color:var(--ink-soft)">Yönergeleri ve soruları okuyan ses. Uygulama cihazdaki en doğal Türkçe sesi kendisi seçer; isterseniz değiştirin.</span></div>
    ${typeof zaSesSayisi === "function" && zaSesSayisi() ? `<div style="display:flex;gap:6px;margin-top:10px">${[["uygulama", "Uygulama sesi"], ["cihaz", "Cihaz sesi"]].map(([k, t]) => { const on = (k === "uygulama") === zaSesAcik(); return `<button type="button" data-vkaynak="${k}" aria-pressed="${on}" style="flex:1;padding:10px 6px;border-radius:12px;font:inherit;font-weight:800;border:1.5px solid ${on ? "var(--teal,#0F588B)" : "var(--line,#DDE6EE)"};background:${on ? "var(--teal,#0F588B)" : "#fff"};color:${on ? "#fff" : "var(--ink,#1C2B39)"}">${t}</button>`; }).join("")}</div>` : ""}
    ${vs.length ? `<div style="display:flex;gap:8px;margin-top:10px;align-items:center"><select id="voiceSel" style="flex:1;min-width:0;padding:10px 8px;border-radius:12px;border:1.5px solid var(--line,#DDE6EE);font:inherit;font-size:16px;font-weight:700;background:#fff;text-overflow:ellipsis">${vs.map(v => `<option value="${escHTML(v.name)}"${cur && v.name === cur.name ? " selected" : ""}>${escHTML(voiceLabel(v))}</option>`).join("")}</select><button type="button" id="voiceTry" style="flex:0 0 auto;padding:10px 16px;border-radius:12px;font:inherit;font-weight:800;border:1.5px solid var(--teal,#0F588B);background:#fff;color:var(--teal-dark,#0B3D5F)">Dinle</button></div>` : `<div style="margin-top:8px;font-weight:700;color:#B4532A">Bu cihazda Türkçe ses bulunamadı; yönergeler altyazıyla gösterilir.</div>`}
    <div style="display:flex;gap:6px;margin-top:10px">${[["yavas","Yavaş"],["normal","Normal"],["hizli","Hızlı"]].map(([k, t]) => `<button type="button" data-vrate="${k}" style="flex:1;padding:10px 6px;border-radius:12px;font:inherit;font-weight:800;border:1.5px solid ${r === k ? "var(--teal,#0F588B)" : "var(--line,#DDE6EE)"};background:${r === k ? "var(--teal,#0F588B)" : "#fff"};color:${r === k ? "#fff" : "var(--ink,#1C2B39)"}">${t}</button>`).join("")}</div>
    <div style="font-size:12px;font-weight:600;color:var(--ink-soft);margin-top:10px;line-height:1.45">${help}</div>
    <details id="voiceFine" style="margin-top:12px;min-width:0;max-width:100%;overflow:hidden"${window.__vfOpen ? " open" : ""}><summary style="font-weight:800;cursor:pointer;padding:9px 0;min-height:38px;box-sizing:border-box">İnce ayar</summary>
      <div style="margin-top:10px;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;min-width:0">
        <label style="font-weight:700">Hız: <b id="vRateV">${Math.round(voiceRateMul() * 100)}%</b><input type="range" id="vRate" min="60" max="130" step="2" value="${Math.round(voiceRateMul() * 100)}" style="width:100%"></label>
        <label style="font-weight:700">Ton (incelik): <b id="vPitchV">${Math.round((pref.pitchV || 1) * 100)}%</b><input type="range" id="vPitch" min="70" max="140" step="2" value="${Math.round((pref.pitchV || 1) * 100)}" style="width:100%"></label>
        <label style="display:flex;gap:8px;align-items:center;font-weight:700"><input type="checkbox" id="vPause"${pref.pause ? " checked" : ""}> Cümleler arasında kısa duraklama</label>
        ${TTS_KURALLAR.filter(k => k.ui).map(k => `<label style="display:flex;gap:8px;align-items:flex-start;font-weight:700"><input type="checkbox" id="${k.ui.el}" data-vkural="${k.id}"${ttsKuralAcik(Object.assign({}, k, { kosul:null }), pref) ? " checked" : ""} style="margin-top:3px"> <span>${escHTML(k.ui.baslik)}<br><span style="font-size:12px;font-weight:600;color:var(--ink-soft)">${escHTML(k.ui.not)}</span></span></label>`).join("")}   <!-- okuma kuralları tek yapıda kuralı: seçenekler TTS_KURALLAR'dan çizilir -->
        <div style="display:flex;gap:6px;align-items:center;font-size:13px;font-weight:700${pref.syl ? "" : ";opacity:.45;pointer-events:none"}">Ayrım biçimi: ${[["dash","Kısa çizgi"],["space","Boşluk"]].map(([k, t]) => `<button type="button" data-vsep="${k}" style="flex:1;padding:7px 6px;border-radius:10px;font:inherit;font-weight:800;border:1.5px solid ${(pref.sylSep || "dash") === k ? "var(--teal,#0F588B)" : "var(--line,#DDE6EE)"};background:${(pref.sylSep || "dash") === k ? "var(--teal,#0F588B)" : "#fff"};color:${(pref.sylSep || "dash") === k ? "#fff" : "var(--ink,#1C2B39)"}">${t}</button>`).join("")}</div>
        <div style="display:flex;gap:8px"><select id="vSample" style="flex:1;min-width:0;padding:9px 8px;border-radius:12px;border:1.5px solid var(--line,#DDE6EE);font:inherit;font-size:16px;background:#fff">${VOICE_SAMPLES.map((x, i) => `<option value="${i}">${escHTML(x.slice(0, 40))}${x.length > 40 ? "…" : ""}</option>`).join("")}</select><button type="button" id="vSampleGo" style="flex:0 0 auto;padding:9px 14px;border-radius:12px;font:inherit;font-weight:800;border:1.5px solid var(--teal,#0F588B);background:#fff;color:var(--teal-dark,#0B3D5F)">Dinle</button></div>
        <div><div style="font-weight:800;margin-bottom:6px">Okunuş düzeltmeleri</div><div style="font-size:12px;font-weight:600;color:var(--ink-soft);margin-bottom:6px">Yanlış okunan bir kelimeyi, okunmasını istediğiniz biçimde yazın (ör. "Zihni" → "Zih-ni").</div>
          ${(pref.fixes || []).map((f, i) => `<div style="display:flex;gap:6px;align-items:center;margin-bottom:6px"><span style="flex:1;font-weight:700">${escHTML(f.a)} → ${escHTML(f.b)}</span><button type="button" data-vfdel="${i}" style="padding:6px 10px;border-radius:10px;border:1.5px solid var(--line,#DDE6EE);background:#fff;font:inherit;font-weight:700">Sil</button></div>`).join("")}
          <div style="display:flex;gap:6px"><input id="vFixA" placeholder="Yazılışı" style="flex:1;min-width:0;padding:9px;border-radius:10px;border:1.5px solid var(--line,#DDE6EE);font:inherit;font-size:16px"><input id="vFixB" placeholder="Okunuşu" style="flex:1;min-width:0;padding:9px;border-radius:10px;border:1.5px solid var(--line,#DDE6EE);font:inherit;font-size:16px"><button type="button" id="vFixAdd" style="padding:9px 12px;border-radius:10px;border:none;background:var(--teal,#0F588B);color:#fff;font:inherit;font-weight:800">Ekle</button></div>
          <button type="button" id="vFixTry" style="margin-top:6px;padding:8px 14px;border-radius:10px;font:inherit;font-weight:800;border:1.5px solid var(--teal,#0F588B);background:#fff;color:var(--teal-dark,#0B3D5F)">Dinle (yazdığım okunuş)</button></div>
        <button type="button" id="vReset" style="padding:9px;border-radius:12px;border:1.5px solid var(--line,#DDE6EE);background:#fff;font:inherit;font-weight:700">Ses ayarlarını sıfırla</button>
      </div></details>`;
  const save = (o) => { try{ localStorage.setItem(VOICE_KEY, JSON.stringify(Object.assign(voicePrefStored(), o))); }catch(e){} _trVoice = pickTurkishVoice(); };
  const sel = g.querySelector("#voiceSel"); if(sel) sel.onchange = () => { save({ name: sel.value }); speakText("Merhaba, ben Zihni. Hadi birlikte çalışalım!"); };
  const tr = g.querySelector("#voiceTry"); if(tr) tr.onclick = () => speakText("Merhaba, ben Zihni. Hadi birlikte çalışalım!");
  g.querySelectorAll("[data-vkaynak]").forEach(b => b.onclick = () => { try{ localStorage.setItem(ZA_SES_KAYNAK_KEY, b.dataset.vkaynak); }catch(e){} renderVoiceSettings(); speakText("Merhaba! Ben Zihni. Birlikte oynayalım mı?"); });   /* KURAL (uygulama sesi, 2026-12-17): Okuma sesi › Uygulama sesi / Cihaz sesi — yalnız ses paketi varken görünür */
  g.querySelectorAll("[data-vrate]").forEach(b => b.onclick = () => { save({ rate: b.dataset.vrate, rateV: b.dataset.vrate === "yavas" ? 0.86 : b.dataset.vrate === "hizli" ? 1.14 : 1 }); renderVoiceSettings(); speakText("Bu hızla okuyacağım."); });
  const fd = g.querySelector("#voiceFine"); if(fd) fd.ontoggle = () => { window.__vfOpen = fd.open; };
  const rr = g.querySelector("#vRate"), pp = g.querySelector("#vPitch"), sm = g.querySelector("#vSample");
  const sample = () => speakText(VOICE_SAMPLES[+(sm ? sm.value : 0)] || VOICE_SAMPLES[0]);
  if(rr){ rr.oninput = () => { g.querySelector("#vRateV").textContent = rr.value + "%"; }; rr.onchange = () => { const v = +rr.value / 100; save({ rateV: v, rate: v < 0.93 ? "yavas" : v > 1.07 ? "hizli" : "normal" }); sample(); }; }
  if(pp){ pp.oninput = () => { g.querySelector("#vPitchV").textContent = pp.value + "%"; }; pp.onchange = () => { save({ pitchV: +pp.value / 100 }); sample(); }; }
  const pz = g.querySelector("#vPause"); if(pz) pz.onchange = () => { save({ pause: pz.checked }); sample(); };
  const ORNEK = { "hece":VOICE_SAMPLES[2], "r-durak":VOICE_SAMPLES[VOICE_SAMPLES.length - 1], "g-ince":VOICE_SAMPLES[VOICE_SAMPLES.length - 1], "sondaki-y":VOICE_SAMPLES[VOICE_SAMPLES.length - 2], "uc-sessiz":VOICE_SAMPLES[VOICE_SAMPLES.length - 3], "sondaki-c":VOICE_SAMPLES[VOICE_SAMPLES.length - 4] };
  g.querySelectorAll("[data-vkural]").forEach(cb => cb.onchange = () => { const k = TTS_KURALLAR.find(z => z.id === cb.dataset.vkural); if(!k) return; save({ [k.ayar]: cb.checked }); if(k.id === "hece"){ window.__vfOpen = true; renderVoiceSettings(); } speakText(ORNEK[k.id] || VOICE_SAMPLES[0]); });   /* okuma kuralları tek yapıda kuralı: her seçenek kendi örnek cümlesiyle dinletir */
  g.querySelectorAll("[data-vsep]").forEach(b => b.onclick = () => { save({ sylSep: b.dataset.vsep }); window.__vfOpen = true; renderVoiceSettings(); speakText(VOICE_SAMPLES[2]); });
  const sg = g.querySelector("#vSampleGo"); if(sg) sg.onclick = sample;
  const fa = g.querySelector("#vFixAdd"); if(fa) fa.onclick = () => { const a = (g.querySelector("#vFixA").value || "").trim(), b = (g.querySelector("#vFixB").value || "").trim(); if(!a || !b) return; const fx = (voicePref().fixes || []).filter(f => f.a.toLocaleLowerCase("tr") !== a.toLocaleLowerCase("tr")).concat([{ a, b }]); save({ fixes: fx }); window.__vfOpen = true; renderVoiceSettings(); speakText(a); };
  const ft = g.querySelector("#vFixTry"); if(ft) ft.onclick = () => { const a = (g.querySelector("#vFixA").value || "").trim(), b = (g.querySelector("#vFixB").value || "").trim(); if(a || b) speakText(b || a); };   /* R ve Ğ okunuş denemesi kuralı: yazılan okunuş eklemeden dinlenir */
  g.querySelectorAll("[data-vfdel]").forEach(b => b.onclick = () => { const fx = (voicePref().fixes || []).slice(); fx.splice(+b.dataset.vfdel, 1); save({ fixes: fx }); window.__vfOpen = true; renderVoiceSettings(); });
  const rs = g.querySelector("#vReset"); if(rs) rs.onclick = () => { try{ localStorage.removeItem(VOICE_KEY); }catch(e){} _trVoice = pickTurkishVoice(); window.__vfOpen = true; renderVoiceSettings(); };
}catch(e){} }
try{ if(window.speechSynthesis) speechSynthesis.onvoiceschanged = () => { _trVoice = pickTurkishVoice(); try{ if(document.getElementById("voiceGroup")) renderVoiceSettings(); }catch(e){} }; }catch(e){}
(function voiceSettingsHook(){ const tryIt = () => { try{ renderVoiceSettings(); }catch(e){} }; setTimeout(tryIt, 600); setTimeout(tryIt, 3000); try{ new MutationObserver(() => { const sc = document.getElementById("settingsScreen"); if(sc && sc.style.display !== "none" && !document.getElementById("voiceGroup")) tryIt(); }).observe(document.body, { attributes: true, subtree: true, attributeFilter: ["style"] }); }catch(e){} })();
/* KURAL (konuşmanın başı kesilmez, 2026-12-07 k; kullanıcı bildirimi — Değerlendirme turunda "Temiz tişört" sorusunda "temiz" okunmadı): iPhone'da efekt sesi (doğru/yanlış sesi) çalarken ya da hemen ardından başlayan konuşmanın ilk sözcüğü yutuluyordu. Değerlendirme turunda ve yönergelerde konuşma son efekt sesinden en az 650 ms sonra başlar; önceki konuşma kesildiyse en az 250 ms beklenir (süre ölçen oyunların uyaranları kaymaz) */
function _ttsSpeak(u, sfxBekle){ try{ zaAudioAfterSpeech(); }catch(e){} try{ const busy = speechSynthesis.speaking || speechSynthesis.pending; if(busy){ window.__zaCancelN = (window.__zaCancelN || 0) + 1; speechSynthesis.cancel(); u.__zc = window.__zaCancelN;   /* altyazı yalnız ses gelmezse kuralı: kesilen eski konuşmadır, yenisi değil */ } try{ speechSynthesis.resume(); }catch(e){}
const bekle = sfxBekle ? Math.max(busy ? 250 : 0, (window.__zaSfxT || 0) + 650 - Date.now()) : (busy ? 120 : 0);   /* bekleme yalnız Değerlendirme turunda ve yönergede: süre ölçen oyunlarda uyaranın zamanı kaymaz */
if(bekle > 0){ const g0 = window.__zaSpGen || 0; setTimeout(() => { if((window.__zaSpGen || 0) !== g0) return; try{ speechSynthesis.speak(u); }catch(e){} }, bekle); return bekle; } speechSynthesis.speak(u); return 0; }catch(e){ return 0; } }
/* KURAL (örnek tahta kurulurken hiçbir konuşma çıkmaz, 2026-12-23 z; kullanıcı — "Resimli Dinleme Aralığı tahtasına geçilince otomatik eski ses, tahtada oyun oynanıyormuş gibi konuşmaya başlıyor"): Başlat'tan önceki örnek tahta kurulurken oyunun ilk adımı çalışır; sayTask bu sırada susuyordu ama doğrudan speakText çağıran oyunlar (Resimli Dinleme Aralığı'nın ilk cümlesi) konuşuyordu. Örnek kurulurken speakText de susar — bütün oyunlarda */
function speakText(t, opts){
try{
if(!t) return;
if(window.__zaPvBusy) return;
/* KURAL (altyazı, 2026-11-06): siyah altyazı balonu yönerge okunurken çıkmaz (eski "sesi kapat" durumu hiçbir yerden açılamıyordu, 2026-12-15'te silindi) (yönerge zaten ekranda yazılı). Altyazı yalnız Ayarlar'daki altyazı açıksa ya da cihazda Türkçe ses yokken (yönerge dışındaki konuşmalarda) görünür */ if(!(opts && opts.instr) && (captionOn() || !("speechSynthesis" in window) || !ttsUsable())) showCaption(t);   // altyazı: ayar açıkken, ses kapalıyken ya da Türkçe ses yokken
if(!("speechSynthesis" in window)) return;
if(!_ttsUnlocked) _ttsMissed = { t, opts, at: Date.now(), g: window.__zaSpGen || 0 };
const isInstr = !!(opts && opts.instr); let instrG = 0; if(isInstr){ instrG = window.__zaInstrG = (window.__zaInstrG || 0) + 1; window.__zaInstrActive = true; clearTimeout(window.__zaInstrT); window.__zaInstrT = setTimeout(() => { if(window.__zaInstrG === instrG) zaInstrDone(); }, Math.min(30000, 1500 + String(t).length * 75)); } else if(window.__zaInstrActive){ window.__zaInstrActive = false; } /* yönerge okunurken başka bir konuşma başlarsa yönerge bitmiş sayılır */
try{ zaSpeakMark(); }catch(e){} const chunks = (typeof zaSesVar === "function" && zaSesVar(t)) ? [String(t)] : ttsPrep(t), sesVar = chunks.length === 1 && typeof zaSesVar === "function" && zaSesVar(t); _trVoice = _trVoice || pickTurkishVoice(); let d0 = 0;   /* uygulama sesi varsa metin tek parça çalınır (KURAL uygulama sesi, 2026-12-17) */
chunks.forEach((c, i) => { const u = new SpeechSynthesisUtterance(c); if(i === 0 && typeof zaSesIsaret === "function") zaSesIsaret(u, sesVar || chunks.length === 1 ? t : null, (opts && opts.rate) || 0.85), u.__zaTum = t; if(isInstr) u.__zaYon = true;   /* yönerge biraz hızlı kuralı (2026-12-24 a) */
  if(i === 0){ u.onstart = () => { if(_ttsMissed && _ttsMissed.t === t) _ttsMissed = null; }; ttsCaptionOnFail(u, t, !!(opts && opts.instr));   /* altyazı yalnız ses gelmezse kuralı: kesilen konuşma (iptal / kesme hatası, yeni konuşma, durdurma) altyazı göstermez */ }   // gerçekten çaldıysa tekrar okunmasın
  u.lang = "tr-TR"; u.rate = ((opts && opts.rate) || 0.85) * voiceRateMul() * (isInstr && typeof ZA_YON_HIZ === "number" ? ZA_YON_HIZ : 1); u.pitch = voicePitch((opts && opts.pitch) || 1.0);
  if(_trVoice) u.voice = _trVoice;
  if(isInstr && i === chunks.length - 1){ const g1 = instrG; const done = () => { if(window.__zaInstrG === g1) setTimeout(() => { if(window.__zaInstrG === g1) zaInstrDone(); }, 250); }; u.onend = done; if(i > 0) u.onerror = done; }
  if(i === 0) d0 = _ttsSpeak(u, isInstr || (typeof placeRun !== "undefined" && !!placeRun)) || 0; else { const g0 = window.__zaSpGen || 0; setTimeout(() => { if((window.__zaSpGen || 0) !== g0) return; try{ zaAudioAfterSpeech(); }catch(e){} try{ speechSynthesis.speak(u); }catch(e){} }, 150 + d0); } });   /* sonraki parçalar ilk parçanın beklemesi kadar kayar, sıra bozulmaz */
}catch(e){}
}
let _ttsUnlocked = false, _ttsMissed = null;
function ttsUnlock(){ if(_ttsUnlocked || !("speechSynthesis" in window)) return; _ttsUnlocked = true;
try{ speechSynthesis.getVoices(); const m = _ttsMissed; _ttsMissed = null;
{ const u = new SpeechSynthesisUtterance(" "); u.volume = 0; u.lang = "tr-TR"; speechSynthesis.speak(u); } if(m && Date.now() - m.at < 6000){ const g0 = m.g || 0; setTimeout(() => { if(g0 !== (window.__zaSpGen || 0)) return; speakText(m.t, m.opts); }, 60); } /* kaçırılan konuşma, dokunuş bir çıkış düğmesine değilse okunur (çıkış konuşma sırasını değiştirir) */ }catch(e){} }
/* KURAL (yönerge sürekliliği, 2026-11-09): ilk dokunuşta kaçırılan yönergenin yeniden okunması, dokunuş düzey/kişi/aşama/çalışma seçicilerine ya da açık bir menüye yapıldıysa atlanır — sayfa içi ayar değişikliği yönergeyi baştan başlatmaz */
["touchend","pointerup","click","keydown"].forEach(ev => document.addEventListener(ev, (e) => { try{ const t = e.target && e.target.closest ? e.target.closest("#tierRow, #playerRow, #stageRow, #exerciseRow, #exHead, .exh-pop, .exh-bd, #whoSheet") : null; if(t && e.type !== "keydown"){  _ttsMissed = null; ttsUnlock(); _ttsMissed = null; return; } }catch(err){} ttsUnlock(); }, { capture: true, passive: true }));
/* KURAL (Bravo yok, 2026-12-21 p; kullanıcı: “Yeni sesletim Bravo’yu söyleyemiyor. Tüm bravolar yerine başka bir şey kullanalım”): uygulamanın hiçbir yazısında ve okumasında bu sözcük geçmez — Azure sesi (Emel) bu sözcüğü yanlış okuyor; yerine "Aferin", "Muhteşem" gibi sözler */
const GAME_LINES = {
start:   ["Hadi başlayalım!", "Hazır mısın?", "Haydi bakalım!", "Yeni bir macera!"],
go:      ["Başla!", "Hadi!", "Şimdi!"],
newStar: ["Harika! Yeni bir yıldız kazandın!", "Süpersin! Yıldızı kaptın!", "Aferin! Bir yıldız daha senin!", "Muhteşem! Yıldız cebinde!"],
good:    ["Aferin, çok güzel!", "Harikasın!", "Çok iyi iş çıkardın!", "Tebrikler!"],
allStars:["Vay canına! Bu duraktaki bütün yıldızları topladın!", "İnanılmaz! Hepsini topladın!"],
faster:  ["Üstelik öncekinden daha hızlıydın!", "Bu sefer daha da hızlıydın!"],
retry:   ["Az kaldı! Bir daha deneyelim.", "Neredeyse oluyordu, hadi bir daha!", "Sorun değil, bir daha dene, yapabilirsin!"]
};
function gameLine(k){ const a = GAME_LINES[k] || [""]; return a[Math.floor(Math.random() * a.length)]; }
/* KURAL (yönergede çocuğa söylenen bölüm, 2026-11-25; kullanıcı isteği): hoparlöre dokununca okunan, yönergedeki çocuğa söylenen tırnaklı bölümdür (koyu yazılmış "…"). Yetişkin bölümünde başka tırnaklı söz geçse de ("Mesajı ilet!" gelince…) o okunmaz; önceden ilk tırnaklı söz alındığı için Mesajı İlet'te yalnız "Mesajı ilet!" okunuyordu. Koyu tırnaklı bölüm yoksa ilk tırnaklı söz, o da yoksa yönergenin tamamı okunur */
function childInstructionText(){
const ib = document.getElementById("instructionBox"); if(!ib) return "";
try{ const qs = [...ib.querySelectorAll("b")].map(b => (b.innerText || b.textContent || "").replace(/\s+/g, " ").trim()).filter(x => /^["“].*["”]$/.test(x) && x.length > 3); if(qs.length) return qs.map(x => x.replace(/^["“]|["”]$/g, "").trim()).join(" "); }catch(e){}
const t = (ib.innerText || "").replace(/\s+/g, " ");
const m = t.match(/"([^"]+)"/);
return (m ? m[1] : t).trim();
}

let gamePendingStart = null;
/* KURAL (aynı oyun her alanda aynı, 2026-12-10 a; kullanıcı kararı — "bir oyundaki hata düzeltilince diğer oyun alanlarındaki aynı oyunlar ve kodları da kapsanacak şekilde düzeltilir"): Zihin Adaları, Tüm Oyunlar ve Testler'deki oyun, Bilişsel Etkinlik'teki çalışmanın KENDİSİDİR — aynı akış kullanılır (selectCategory → goToIndex → newPage → renderBoard → applyBoardLayout); oyun için ayrı kopya yazılmaz. Bir oyunda yapılan düzeltme bu ortak koda yapılır, böylece bütün alanlara birlikte geçer. Oyuna özgü dallar (html.game-mode) yalnız çerçeveyi (üst şerit, düzey satırı, ödül) değiştirir; tahtanın dizilişini, öğe sayısını ve resim boyunu değiştirmez — yalnız yer darsa Başlat'tan önce tahtanın ekrana sığması için resimler küçülebilir. Her düzeltmeden sonra aynı oyun iki modda açılıp karşılaştırılır (denetim: istek10a, parite) */
function startGameStop(exId, islId, opts){ try{ ["levelFlash", "zaToast", "gameToast"].forEach(id => { const el = document.getElementById(id); if(el){ clearTimeout(el._hideTimer); clearTimeout(el._h); el.style.display = "none"; el._zaSticky = 0; } }); }catch(e){}   /* KURAL (önceki oyunun yazısı kalmaz, 2026-12-08 d eki): yazı, resimler inmeyi beklese de oyun açılır açılmaz kaldırılır — önceden resim beklenirken kaldırma adımı atlanıyor, testte "Bitti! 2 hata." sıradaki oyunun başında kalıyordu */ if(!imagesReady()){ imgWait(() => startGameStop(exId, islId, opts)); return; }   /* KURAL (önceki oyunun yazısı kalmaz, 2026-11-28; kullanıcı isteği — testte sonraki oyunun başlangıcında "Bitti! 2 hata." kalıyordu): bir oyun açılırken (Testler, Zihin Adaları, Tüm Oyunlar) önceki oyunun sonuç / düzey yazısı kaldırılır; yeni oyunun kendi yazısı sonra gelir */ try{ const __c = CATEGORIES.find(c => c.exerciseIds.includes(exId)); if(__c) applyPlacedLevel(__c.id, gameProfile()); }catch(e){}
const ci = CATEGORIES.findIndex(c => c.exerciseIds.includes(exId));
if(ci < 0) return;
if(!(currentPlayerName || "").trim()){ gamePendingStart = [exId, islId]; openGameWho(); return; }
if(!(opts && opts.test) && gxOver()){ gxShowSleep(); return; }   /* testler oyun süresine sayılmaz */
gameStop = { exId, islandId: islId || gameIsland, coop: opts && opts.coop ? opts.coop : null, test: !!(opts && opts.test) };
try{ if(typeof zaLastOyun === "function") zaLastOyun(exId, gameStop.islandId, gameStop.test); }catch(e){}   /* KURAL (kaldığın yerden devam: yer kaydı, 2026-12-12 a): açılan oyun, geldiği alana göre (Zihin Adaları · Tüm Oyunlar · Testler) kişinin kaldığı yer olarak kaydedilir */
try{ const mb = document.getElementById("gameMapBtn"); if(mb && mb.lastChild) mb.lastChild.textContent = gameStop.test ? " Testi bitir" : (window.gxReturnTo === "all" ? " Oyunlar" : " Harita"); }catch(e){}   /* KURAL (Tüm Oyunlar / Testler, 2026-11-25): geri düğmesi geldiği yere döner */
gameIsland = gameStop.islandId;
hideGameScreens();
/* KURAL (oyun açılışı, 2026-11-25): oyun hangi sayfadan açılırsa açılsın (ana sayfa, Tüm Oyunlar, Testler) o sayfa kapanır, oyun üstte görünür */ ["whoScreen", "allGamesScreen", "testsScreen", "testResultScreen", "testInterScreen"].forEach(id => { const e = document.getElementById(id); if(e) e.style.display = "none"; });
hideAllKidScreens();
appMode = "aile";
gameMode = true;
document.documentElement.classList.add("game-mode");   /* KURAL (tahtada açıklama etiketi yok, 2026-12-10 e; kullanıcı kararı — "ortalardaki gereksiz açıklamaları kaldır, bu açıklama diğer noktalarda zaten yazıyor"): oyunda tahtanın üst kenarına "Bu oyun: …" etiketi konmaz; oyunun ne çalıştırdığı Bilim ne diyor? kartında, durak kartında ve oyun sonunda yazar */
selectCategory(ci);
zaVariantFocus(exId); const e = currentCategoryExercises().findIndex(x => x.id === exId);
const t = gameStop.islandId === "usta" ? 2 : (opts && opts.tier != null ? Math.max(opts.tier, (exerciseById(exId) || {}).minTier || 0) : gameNextTier(exId));
let idx = findSeqIndex(t, e);
if(idx === undefined || idx < 0) idx = findSeqIndex(0, e);
goToIndex(idx);
currentStageIndex = 0;
renderStageRow();
newPage();
const ex = currentExercise();
document.getElementById("gameStopTitle").textContent = gameChildLabel(ex);
document.getElementById("gameStopStars").innerHTML = gameRecord(exId).stars.map(GAME_STAR_SVG).join("");
renderGameWho();
const rr = gameRecord(exId), tt = currentCombo().t, hint = gxHintFor(exId);
const needHint = false && !!hint && rr.fails && ((rr.fails[tt] || 0) >= 1 || (rr.fails[tt + 1] || 0) >= 2);   /* KURAL (ipucu yazısı yok, 2026-11-29; kullanıcı isteği): oyunlarda "💡 İpucu: …" şeridi hiç gösterilmez; "ipucunu kullandın" ışığı da verilmez */
gameStop.hinted = needHint;
const hb = document.getElementById("gameHint"); hb.style.display = needHint ? "" : "none"; hb.textContent = needHint ? "💡 İpucu: " + hint : "";
window.scrollTo(0, 0);
try{ setTimeout(zaGamePreFit, 0); setTimeout(zaGamePreFit, 120); setTimeout(zaGamePreFit, 450); }catch(e){}   /* oyunlarda tahta başlamadan önce de ekrana sığar kuralı */
gameStop.pred = null;
try{ gmLevelRender(); }catch(e){}
/* yönerge kendiliğinden okunmaz; yönerge kutusundaki hoparlörle dinlenir (KURAL yönerge elle, 2026-11-09) */
}

function gameAfterStop(){
if(!gameMode || !gameStop) return;
const ex = currentExercise();
if(ex.id !== gameStop.exId) return;
const finished = isInteractiveExercise(ex) ? interactiveIsDone() : (ex.isMotion ? elapsedMs >= (motionDurationMs - 300) : false);
if(!finished) return;
const ms = elapsedMs, errors = currentErrorCount;
if(gameStop.test){ try{ zaTestAfter(ex, ms, errors); }catch(e){ console.error(e); } return; }   /* KURAL (Testler, 2026-11-25): test oyunu yıldız/ödül ekranı açmaz, sıradaki oyuna bağlanır */
if(gameStop.coop){ try{ coopAfter(mtState, errors); }catch(e){ console.error(e); } return; }
try{ recordSession(ms, errors); }catch(e){}
const n = ex.isTouch ? Math.max(1, touchGoTotal()) : Math.max(1, Array.isArray(currentGrid) ? currentGrid.length : 1);
const allowed = ex.isMotion ? 0 : Math.max(1, Math.floor(n * 0.1)) + adaptInevitable(ex);   /* kaçınılmaz hatalar yıldızı engellemez */
/* KURAL (ilk hatada biten oyunda başarı, 2026-12-04; tam oyun denetimi — "yanlış oyuncu" Renk Simon ve Deniz Feneri Işıkları'nda ilk dizide yanlış tuşa basıp oyunu sıfır puanla bitirdiği hâlde "başardın" ve yeni yıldız alıyordu): bu oyunlar ilk yanlışta biter; hata sayısı hep 1 olduğu için "izin verilen hata" ölçüsü başarıyı ayırt etmez. Dizi oyunlarında (Renk Simon, Deniz Feneri Işıkları, Sırayı Hatırla) başarı, hedef dizi uzunluğuna ulaşmaktır */
const smnEksik = !!(mtState && mtState.kind === "smn" && mtState.cfg && (mtState.score || 0) < mtState.cfg.target);
const slAsti = !!(mtState && mtState.kind === "slide" && (mtState.moves || 0) > (mtState.limit || Infinity));   /* Kayan Yapboz: hamle sınırı aşılırsa yıldız yok kuralı */
const good = errors <= allowed && !smnEksik && !slAsti;
const t = currentCombo().t;
const r = gameRecord(ex.id);
if(t === 3){ r.plays = (r.plays || 0) + 1; const newCrown = good && !r.crown; if(good) r.crown = true; gameRecordSave(ex.id, r);
let gxU = []; try{ gxU = gxAfterStop(ex.id, gameStop.islandId, { good, newStar:false, faster:false, hinted:false }); }catch(e){}
if(newCrown){ try{ const g = gxGet(); g.light = (g.light || 0) + 3; gxSave(g); }catch(e){} gxU.unshift({ k:"crown", t:"👑 Usta tacı! Bu durağın ustası oldun. +3 ışık" }); }
else if(!good) gxU.unshift({ k:"crown", t:"Usta düzeyi zorlu; bir daha dene!" });
showGameReward({ ex, t: 2, good, newStar: false, faster: false, r, gx: gxU });
setTimeout(() => { const c = document.getElementById("grCard"); if(c) c.innerHTML = c.innerHTML.replace(/Zor düzey(ini|i)?/g, "Usta düzeyini"); }, 30);
return; }
r.plays = (r.plays || 0) + 1;
const newStar = good && !r.stars[t];
if(good) r.stars[t] = true;
const faster = good && r.best[t] && ms < r.best[t];
if(good) r.best[t] = r.best[t] ? Math.min(r.best[t], ms) : ms;
r.fails = r.fails || [0, 0, 0];
const warmedUp = good && t < 2 && (r.fails[t + 1] || 0) >= 2;
if(good){ r.fails[t] = 0; if(warmedUp) r.fails[t + 1] = 0; }
else r.fails[t] = (r.fails[t] || 0) + (errors >= Math.max(4, allowed * 3) ? 2 : 1);
const stepDown = !good && t > 0 && r.fails[t] >= 2;
let skipped = false;
if(r.jump === t){ delete r.jump; if(good && t === 2 && !r.stars[1]){ r.stars[1] = true; skipped = true; } }
let jumped = false;
if(good && newStar && t === 0 && !r.stars[2] && !ex.isMotion && gxFastFlawless(ex, ms, errors)){ r.jump = 2; jumped = true; }
if(!good && !ex.isMotion) r.lastBad = todayKey(); else if(good && r.lastBad) delete r.lastBad;
try{ catGameStreak(ex, t, good); }catch(e){}
r.bolt = r.bolt || [false, false, false];
const onTime = good && !ex.isMotion && !ex.noBolt && gxOnTime(ex, ms), newBolt = onTime && !r.bolt[t]; if(onTime) r.bolt[t] = true;
gameRecordSave(ex.id, r);
const predHit = false;
const spIsl = GAME_ISLANDS.find(x => x.id === gameStop.islandId && x.special);
if(spIsl && spIsl.id === "macera"){ try{ advTaskDone(ex.id); }catch(e){} }
if(spIsl){ gxWeekMark(spIsl.id, ex.id); if(spIsl.id === "usta" && good){ gx0Usta = true; } }
let gx = []; try{ gx = gxAfterStop(ex.id, spIsl ? ((gxIslandOf(ex.id) || {}).id || null) : gameStop.islandId, { good, newStar, faster, hinted: !!gameStop.hinted, bolt: newBolt, pred: predHit }); }catch(e){ console.error(e); }
if(newBolt) gx.unshift({ k:"bolt", t:"⚡ Şimşek rozeti! Süre hedefini tutturdun." });
if(!good && (r.fails && r.fails[t] >= 2)) setTimeout(() => { try{ const c = document.getElementById("grCard"); if(c && !c.querySelector(".mola-inv")){ const d = document.createElement("button"); d.type = "button"; d.className = "mola-inv"; d.textContent = "🌿 Biraz mola verelim mi?"; d.onclick = () => { document.getElementById("gameReward").style.display = "none"; showMola(); }; c.appendChild(d); } }catch(e){} }, 300);
if(warmedUp) gx.unshift({ k:"up", t:`Isındın! Şimdi yeniden ${GAME_TIER_NAMES[t + 1]} düzeyi deneyebilirsin.` });
if(stepDown) gx.unshift({ k:"down", t:"Bir dahaki sefere biraz daha kolayıyla ısınacağız." });
if(jumped) gx.unshift({ k:"up", t:"Çok hızlı ve hatasızdın! Orta'yı atlayıp Zor düzeyi deneyeceksin." });
if(skipped) gx.unshift({ k:"up", t:"Zor düzeyi başardığın için Orta da tamamlandı." });
showGameReward({ ex, t, good, newStar, faster, r, gx });
}
/* KURAL (oyun sonu sığar, 2026-12-06): oyun sonu ekranı açılınca ve ekran dönünce grFit çalışır — taşma varsa k1, k2, k3 sırayla eklenir; "Sıradaki …" yazısı 18 px'ten 14 px'e kadar küçülür, yine sığmazsa iki satıra dengeli bölünür */
function grFit(){ try{ const g = document.getElementById("gameReward"); if(!g || g.style.display === "none") return; g.classList.remove("k1", "k2", "k3"); const rb = document.getElementById("grRouteBtn"), rl = rb && rb.querySelector(".gr-rl");
  if(rl){ rb.classList.remove("wrap"); rl.style.fontSize = ""; let fs = 18; rl.style.fontSize = fs + "px"; while(rl.scrollWidth > rl.clientWidth + 1 && fs > 14){ fs--; rl.style.fontSize = fs + "px"; } if(rl.scrollWidth > rl.clientWidth + 1) rb.classList.add("wrap"); }
  /* KURAL (oyun sonu yatayda sığar, 2026-12-11 c): yatay telefonda sıkıştırma, sol sütundaki başlık bölümü kendi yerine sığmadığında yapılır (sayfa orada kaymaz). Ekran dönünce ölçüm hemen yapılır, 0,12 ve 0,4 sn sonra yinelenir — önceden 0,12 sn beklendiği için Zihni yataya dönüşte bir an görünüp kayboluyordu */
  const ls = window.matchMedia && window.matchMedia("(orientation:landscape) and (max-height:560px)").matches, hd = g.querySelector(".gr-head");
  const hdNeed = () => { try{ const ks = [...hd.children].filter(e => e.offsetHeight > 0); if(!ks.length) return 0; return (ks[ks.length - 1].offsetTop + ks[ks.length - 1].offsetHeight) - ks[0].offsetTop; }catch(e){ return 0; } };   /* yerleşim boyu: yıldız patlaması gibi hareketli süsler ölçümü şişirmez */
  const tas = () => g.scrollHeight - g.clientHeight > 1 || (ls && hd && hdNeed() - hd.clientHeight > 1); for(const k of ["k1", "k2", "k3"]){ if(!tas()) break; g.classList.add(k); } }catch(e){} }
window.addEventListener("resize", () => { grFit(); clearTimeout(window.__grFitT); window.__grFitT = setTimeout(() => { grFit(); setTimeout(grFit, 280); }, 120); });
try{ window.addEventListener("orientationchange", () => { grFit(); }); }catch(e){}
function showGameReward({ ex, t, good, newStar, faster, r, gx }){
const isl = GAME_ISLANDS.find(x => x.id === (gameStop && gameStop.islandId));
const agEnd = window.gxReturnTo === "all"; let agCat = null; try{ if(agEnd){ const g0 = zaAllGamesList().find(g => g.id === ex.id); const ck = g0 ? g0.isl : (isl && isl.id); agCat = ZA_AG_CATS[ck] ? ZA_AG_CATS[ck][0] : null; } }catch(e){}   /* KURAL (Tüm Oyunlar oyun sonu kendi adıyla, 2026-11-29; kullanıcı bildirimi — Tüm Oyunlar'daki oyunun sonu Zihin Adaları gibi "Hız Adası · Durak tamam!" diyordu): Tüm Oyunlar'dan açılan oyunun sonunda üst yazı Tüm Oyunlar kategori adını ("Hız Oyunları · …") ve başlık "Oyun tamam!" gösterir; ekran ag-rw sınıfını alır. Ada adı ve "Durak tamam!" yalnız Zihin Adaları'ndan girilince */
document.getElementById("gameReward").classList.toggle("ag-rw", agEnd);
document.getElementById("grWhere").textContent = agEnd ? `${agCat ? agCat + " · " : ""}${gameChildLabel(ex)}` : `${isl ? isl.name + " · " : ""}${gameChildLabel(ex)}`;
document.getElementById("grTitle").textContent = good ? (agEnd ? "Oyun tamam!" : "Durak tamam!") : "Az kaldı!";
document.getElementById("grTitle").classList.toggle("soft", !good);
document.getElementById("grMascot").innerHTML = zihniSVG(good ? "cheer" : "encourage");
document.querySelector("#gameReward .gr-rays").style.display = good ? "" : "none";
const burst = document.getElementById("grBurst");
burst.innerHTML = good && newStar ? Array.from({length: 14}, (_, k) => {
const a = (k / 14) * Math.PI * 2, d = 90 + Math.random() * 60;
return `<i style="--dx:${(Math.cos(a) * d).toFixed(0)}px;--dy:${(Math.sin(a) * d).toFixed(0)}px;animation-delay:${(0.3 + Math.random() * 0.15).toFixed(2)}s"></i>`;
}).join("") : "";
document.getElementById("grStars").innerHTML = r.stars.map((on, i) => GAME_STAR_SVG(on).replace("<svg ", `<svg class="${i === 1 ? "mid" : ""}" `)).join("");
document.getElementById("grChips").innerHTML = GAME_TIER_NAMES.map((nm, i) => `<span class="gr-chip${r.stars[i] ? " on" : ""}">${nm}${r.stars[i] ? " ✓" : ""}${r.bolt && r.bolt[i] ? " ⚡" : ""}</span>`).join("");
const L = (icon, color, text) => `<div class="gr-line"><svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>${text}</div>`;
const I_OK = '<path d="M4.5 12.5l4.5 4.5 10.5-11"/>', I_UP = '<path d="M5 14l7-7 7 7"/>', I_NEXT = '<path d="M5 12h14M13 6l6 6-6 6"/>', I_AGAIN = '<path d="M4 12a8 8 0 1 0 3-6.2"/><path d="M4 4v4h4"/>';
const lines = [];
if(good){
lines.push(L(I_OK, "#2E546F", `${GAME_TIER_NAMES[t]} düzeyini bitirdin`));
if(newStar) lines.push(L(I_OK, "#2E546F", "Yeni yıldız kazandın!"));
if(faster) lines.push(L(I_UP, "#2E546F", "Öncekinden daha hızlıydın"));
const nt = r.stars.findIndex(x => !x);
lines.push(nt < 0 ? L(I_OK, "#9A5A12", "Bu duraktaki tüm yıldızları topladın!") : L(I_NEXT, "#9A5A12", `Sıradaki: ${GAME_TIER_NAMES[gameNextTier(ex.id)]} düzey`));
} else {
lines.push(L(I_AGAIN, "#9A5A12", "Biraz acele ettin. Bir daha dene, bu kez daha dikkatli!"));
}
const I_SP = '<path d="M12 3l2 5.6 5.6 2-5.6 2L12 18.2l-2-5.6-5.6-2 5.6-2z"/>';
(gx || []).forEach(x => lines.push(L(x.k === "down" ? I_AGAIN : x.k === "up" ? I_UP : I_SP, "#B07D00", x.t).replace('class="gr-line"', 'class="gr-line gx"')));
if(good){ const bl = zaBilimOdul(ex.id); if(bl) lines.push(L(I_SP, "#2E546F", bl).replace('class="gr-line"', 'class="gr-line bl-odul"')); }   /* KURAL (Bilim ne diyor? oyun sonu satırı, 2026-12-07): her 5 oyunda bir, oyunun alanından emeğe yönelik tek satır ("Bugün: aklında tutmayı çalıştırdın."); testlerde yoktur */
document.getElementById("grCard").innerHTML = lines.join("");
document.getElementById("gameReward").classList.toggle("many", lines.length > 4);
const over = gxOver();
const agCtx = window.gxReturnTo === "all";   /* KURAL (Tüm Oyunlar'da sıradaki oyun, 2026-11-29; kullanıcı bildirimi — Tüm Oyunlar'dan girilen oyunun sonunda "Sıradaki durak"a basınca Zihin Adaları'na geçiliyordu): Tüm Oyunlar'dan açılan oyunun sonunda düğme "Sıradaki oyun: …" olur ve aynı kategorideki bir sonraki oyunu açar (Tüm Oyunlar'daki sırayla, en sondaysa baştan); oyun Tüm Oyunlar bağlamında kalır, "Oyunlara dön" Tüm Oyunlar'a döner. Zihin Adaları rotası (Bugünün Rotası) yalnız adalardan girilince önerilir */
let nxt = over ? null : (agCtx ? (() => { try{ const all = zaAllGamesList(), cur = all.find(g => g.id === ex.id); const cat = cur ? cur.isl : gameStop.islandId; const L = all.filter(g => g.isl === cat), k = L.findIndex(g => g.id === ex.id); const ord = L.slice(k + 1).concat(L.slice(0, Math.max(0, k))).filter(g => g.id !== ex.id); return ord.length ? { id: ord[0].id, isl: ord[0].isl, ag: true } : null; }catch(e){ return null; } })() : gxRouteNext()); if(nxt && nxt.id === ex.id) nxt = null;
if(!nxt && !over && !agCtx){ try{ const isl = GAME_ISLANDS.find(i => i.id === gameStop.islandId); if(isl && !isl.special){ const ids = gameIslandStops(isl), k = ids.indexOf(ex.id); const order = ids.slice(k + 1).concat(ids.slice(0, Math.max(0, k)));
const nid = order.find(id => gameStars(id) < 3) || null; if(nid) nxt = { id: nid, isl: isl.id }; } }catch(e){} }
const rb = document.getElementById("grRouteBtn"); rb.style.display = nxt ? "" : "none";
if(nxt){ rb.dataset.play = nxt.id; rb.dataset.isl = nxt.isl; rb.dataset.ret = nxt.ag ? "all" : "map"; const nx = exerciseById(nxt.id); rb.innerHTML = `<span class="gr-play" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5.2v13.6c0 .8.9 1.3 1.6.8l10-6.8c.6-.4.6-1.2 0-1.6l-10-6.8C8.9 3.9 8 4.4 8 5.2z" fill="currentColor"/></svg></span><span class="gr-rl">${nxt.ag ? "Sıradaki oyun" : "Sıradaki durak"}: ${nx ? escHTML(gameChildLabel(nx)) : ""}</span>`; rb.classList.add("gr-primary"); /* KURAL (ödül ekranı, 2026-11-06): "Sıradaki durak" düğmesi Haritaya dön · Bir daha satırının hemen üstündedir; başlama üçgeni beyaz yuvarlak içinde belirgin */ { const row = document.querySelector("#gameReward .gr-btns"); if(row && row.firstElementChild !== rb) row.insertBefore(rb, row.firstChild); } /* alttaki sabit (yapışık) düğme alanının içinde, iki düğmenin üstünde tam genişlik */ }
const leftSec = (() => { try{ return gxAllowedSec() - gxUsedSec(); }catch(e){ return 9999; } })();
let mb = document.getElementById("grMolaNear"); if(mb) mb.remove();
if(!over && !agCtx && leftSec > 0 && leftSec <= 180){ lines.push(L(I_SP, "#2E5F7D", "Son bir durak daha, sonra Mola Adası'nda dinlenelim 🌿").replace('class="gr-line"', 'class="gr-line gx"'));
document.getElementById("grCard").innerHTML = lines.join("");
mb = document.createElement("button"); mb.type = "button"; mb.id = "grMolaNear"; mb.className = rb.className.replace("gr-primary", "").trim(); mb.textContent = "🌿 Mola Adası"; rb.parentNode.insertBefore(mb, rb.nextSibling);
mb.onclick = () => { document.getElementById("gameReward").style.display = "none"; try{ exitGameMode(); showMola(); }catch(e){ showIslandMap(); } }; }
if(over){ const done = (() => { try{ return gxRoute().done.filter(Boolean).length; }catch(e){ return 0; } })();
lines.push(L(I_SP, "#2E5F7D", done ? `Bugünlük bu kadar! ${done} durak bitirdin, harikaydın. Zihni yarın seni bekliyor 💤` : "Bugünlük bu kadar! Yarın yeni duraklar seni bekliyor 💤").replace('class="gr-line"', 'class="gr-line gx"'));
document.getElementById("grCard").innerHTML = lines.join(""); }
document.getElementById("grAgainBtn").style.display = over ? "none" : "";
document.getElementById("grMapBtn").textContent = over ? "Zihni uyusun" : (window.gxReturnTo === "all" ? "Oyunlara dön" : "Haritaya dön");
document.getElementById("gameReward").style.display = "block";
document.getElementById("gameReward").scrollTop = 0; grFit(); requestAnimationFrame(grFit);
const allDone = r.stars.every(Boolean);
sfx(good ? (newStar ? "fanfare" : "solved") : "soft");
if(newStar) setTimeout(() => sfx("star"), 650);
const say = good ? [allDone && newStar ? gameLine("allStars") : (newStar ? gameLine("newStar") : gameLine("good")), faster ? gameLine("faster") : ""].join(" ") : gameLine("retry");
const sayEnd = over ? " Bugünlük bu kadar, harikaydın!" : (leftSec > 0 && leftSec <= 180 ? " Son bir durak daha, sonra mola!" : "");
setTimeout(() => speakText(say + sayEnd), 500);   /* Türkçe okuma vurgusu kuralı: ödül cümlesi ayrıca inceltilmez */
}


function renderGameWho(){
const b = document.getElementById("gameWhoBtn"); if(!b) return;
const n = (currentPlayerName || "").trim();
b.classList.toggle("unset", !n);
b.innerHTML = n ? `${avatarHTML(n, 30)}<span class="nm">${n.replace(/</g, "&lt;")}</span>`
: `<span class="gw-plus">+</span><span class="nm">Kişi seç</span>`;
b.disabled = !!timerRunning;
b.setAttribute("aria-label", n ? `Kim oynuyor: ${n}. Değiştirmek için dokunun` : "Kişi seç");
}
let whoCallback = null, whoNoGuest = false;
function pickPerson(cb, opts){ whoCallback = cb; whoNoGuest = !!(opts && opts.noGuest); openGameWho(false, true); }
function openGameWho(focusNew, keepCallback){
if(timerRunning) return;
if(!keepCallback){ whoCallback = null; whoNoGuest = false; }
const cur = (currentPlayerName || "").trim();
const names = (typeof playersList !== "undefined" ? playersList : []).filter(n => n !== "Misafir").concat(whoNoGuest ? [] : ["Misafir"]);
document.getElementById("gwList").innerHTML = names.map(n => `<button type="button" class="gw-item${n === cur ? " on" : ""}" data-who="${n.replace(/"/g, "&quot;")}">${avatarHTML(n, 34)}<span>${n.replace(/</g, "&lt;")}</span>${n === cur ? '<span class="ok">Oynuyor</span>' : ""}</button>`).join("");
document.getElementById("gwNewName").value = "";
document.getElementById("gameWhoSheet").style.display = "flex";
if(focusNew === true) setTimeout(() => document.getElementById("gwNewName").focus(), 50);
}
function setGamePlayer(name){
document.getElementById("gameWhoSheet").style.display = "none"; try{ if(name && name !== "Misafir" && playersList.includes(name)) whoSelSet(name); }catch(e){}   /* KURAL (seçili kişi her yerde aynı, 2026-12-09 i) */
if(whoCallback){ const f = whoCallback; whoCallback = null; whoNoGuest = false; currentPlayerName = name; try{ renderPlayerOptions(); const ps = document.getElementById("playerSelect"); if(ps) ps.value = name; updatePlayerAvatar(name); }catch(e){} f(name); return; }
const pending = gamePendingStart; gamePendingStart = null;
if(pending){ currentPlayerName = name; sfx("pop"); startGameStop(pending[0], pending[1]); return; }
if(name === (currentPlayerName || "").trim()) return;
currentPlayerName = name;
sfx("pop");
if(gameMode && gameStop) startGameStop(gameStop.exId, gameStop.islandId);
else showIslandMap();
}
function gameAddPlayer(name){
name = cleanPersonName(name); if(!name) return;
if(!playersList.includes(name)){ setTimeout(() => { try{ if(!placeGet(name)) placeOffer(name); }catch(e){} }, 600);
if(firestoreReady && window.__fb){ const { db, collection, addDoc } = window.__fb; addDoc(collection(db, "players"), withUid({ name, createdAt: Date.now() })).catch(e => console.error("Profil eklenemedi:", e)); playersList = playersList.concat([name]); }
else { playersList.push(name); try{ renderPlayerOptions(); }catch(e){} queuePendingWrite("players", { name, createdAt: Date.now() }); }
}
setGamePlayer(name);
}
(function initGameWho(){
document.getElementById("gameWhoBtn").addEventListener("click", openGameWho);
document.getElementById("gwList").addEventListener("click", e => { const b = e.target.closest("[data-who]"); if(b) setGamePlayer(b.dataset.who); });
document.getElementById("gwAddBtn").addEventListener("click", () => gameAddPlayer(document.getElementById("gwNewName").value));
document.getElementById("gwNewName").addEventListener("keydown", e => { if(e.key === "Enter") gameAddPlayer(e.target.value); });
document.getElementById("gwCancelBtn").addEventListener("click", () => {
const hadCb = !!whoCallback; whoCallback = null; whoNoGuest = false; gamePendingStart = null;
document.getElementById("gameWhoSheet").style.display = "none";
if(!gameMode && !hadCb) showIslandMap();
});
})();

/* KURAL (ebeveyn kontrolü yok, 2026-12-10 e; kullanıcı kararı — "Tüm ebeveyn kontrolü işlemlerini uygulamadan sil"): uygulamada çarpma sorulu ebeveyn kilidi yoktur. Adalardan çıkış, "10 dakika daha", Türkiye karşılaştırmasını açma ve ana menüye dönüş doğrudan yapılır (karşılaştırma yine onay sorusuyla açılır). Kilit penceresi, kodu ve stilleri silindi; geri eklenmez */
(function initGameUI(){
document.getElementById("islandBackBtn").addEventListener("click", () => {
hideGameScreens(); exitGameMode(); if(viaWho) showWho(); else document.getElementById("modeScreen").style.display = "flex";
});
document.getElementById("islandStopsBackBtn").addEventListener("click", showIslandMap);
document.getElementById("islandScreen").addEventListener("click", e => {
if(e.target.closest("#closetBtn")){ sfx("pop"); gxOpenCloset(); return; }
const p = e.target.closest("[data-play]"); if(p){ sfx("go"); window.gxReturnTo = "map"; startGameStop(p.dataset.play, p.dataset.isl); return; }
const b = e.target.closest(".isl-island"); if(b){ sfx("pop"); islToggle(b.dataset.isl); return; } const tb = e.target.closest("[data-isltab]"); if(tb){ islTab(tb.dataset.isltab); }
});
document.getElementById("islandStops").addEventListener("click", e => { const cp = e.target.closest("[data-coop]"); if(cp){ sfx("go"); startGameStop(cp.dataset.coop, cp.dataset.isl, { coop: { res:[] } }); return; } const p = e.target.closest("[data-play]"); if(p){ sfx("go"); window.gxReturnTo = "stops"; startGameStop(p.dataset.play, p.dataset.isl); } });
document.getElementById("gamePlayerSelect").addEventListener("change", e => {
const v = e.target.value;
if(v === "__new__"){ renderGamePlayerSelect(); openGameWho(true); return; }
currentPlayerName = v; try{ if(v && playersList.includes(v)) whoSelSet(v); }catch(err){} /* KURAL (seçili kişi her yerde aynı, 2026-12-09 i): oyunda kişi değişince ana sayfanın seçili kişisi de o olur */ showIslandMap();
});
document.getElementById("gameMapBtn").addEventListener("click", () => {
if(gameStop && gameStop.test){ zaTestQuit(); return; }
if(window.gxReturnTo === "all"){ resetTimer(); exitGameMode(); document.getElementById("mainApp").style.display = "none"; showAllGames(); return; }
resetTimer();
exitGameMode();
document.getElementById("mainApp").style.display = "none";
if(gameIsland && window.gxReturnTo !== "map") showIslandStops(gameIsland); else showIslandMap();
});
/* KURAL (tek hoparlör, 2026-11-09): Zihin Adaları sayfalarında başlıktaki oyun hoparlörü kaldırıldı; yönerge kutusundaki hoparlör yeterli */
document.getElementById("grRouteBtn").addEventListener("click", (e) => {
const b = e.currentTarget; document.getElementById("gameReward").style.display = "none"; resetTimer(); sfx("go"); try{ zaAraGecis(); }catch(err){} const ag = b.dataset.ret === "all"; window.gxReturnTo = ag ? "all" : "map";
if(ag){ try{ zaAgTouch(b.dataset.play); }catch(e){} let __t = null; try{ __t = zaAgTierGet(b.dataset.play); }catch(e){} startGameStop(b.dataset.play, b.dataset.isl, __t == null ? undefined : { tier: __t }); return; }
startGameStop(b.dataset.play, b.dataset.isl);
});
document.getElementById("gsExitBtn").addEventListener("click", () => { document.getElementById("gameSleep").style.display = "none"; hideGameScreens(); exitGameMode(); showWho(); });
document.getElementById("gsMoreBtn").addEventListener("click", () => { const g = gxGet(), k = todayKey(); g.extra[k] = (g.extra[k] || 0) + 10; g.warned[k] = 0; gxSave(g); document.getElementById("gameSleep").style.display = "none"; showIslandMap(); });
document.getElementById("closetCloseBtn").addEventListener("click", () => { document.getElementById("closetSheet").style.display = "none"; showIslandMap(); });
document.getElementById("grMapBtn").addEventListener("click", () => {
if(gxOver()){ document.getElementById("gameReward").style.display = "none"; resetTimer(); gxShowSleep(); return; }
document.getElementById("gameReward").style.display = "none";
resetTimer(); exitGameMode(); document.getElementById("mainApp").style.display = "none";
if(window.gxReturnTo === "all"){ showAllGames(); return; }
if(gameIsland === "macera"){ showAdventure(); return; }
if(gameIsland && window.gxReturnTo !== "map") showIslandStops(gameIsland); else showIslandMap();
});
document.getElementById("grAgainBtn").addEventListener("click", () => {
document.getElementById("gameReward").style.display = "none";
resetTimer();
if(gameStop) startGameStop(gameStop.exId, gameStop.islandId);
});
document.querySelectorAll("#viewSwitch .view-btn").forEach(b => b.addEventListener("click", (e) => { e.stopPropagation(); setEtkinlikView(b.dataset.view); }));
renderViewSwitch();
try{ if(window.speechSynthesis) speechSynthesis.getVoices(); }catch(e){}
})();


const GX_KEY = "wm_gamex_v1", GX_ROUTE_KEY = "wm_game_route_v1", GX_LIMIT_KEY = "wm_game_limit_v1";
function mascotName(){ try{ const n = (gxGet().mname || "").trim(); return n || "Zihni"; }catch(e){ return "Zihni"; } }
function gxAll(){ try{ return JSON.parse(localStorage.getItem(GX_KEY) || "{}"); }catch(e){ return {}; } }
function gxGet(){ const d = gxAll(), p = gameProfile(); const g = d[p] || {};
return Object.assign({ light:0, lightIsl:{}, owned:[], worn:{}, routes:0, weeks:{}, weekGoals:0, screen:{}, extra:{}, warned:{} }, g); }
function gxSave(g){ const d = gxAll(); d[gameProfile()] = g; try{ localStorage.setItem(GX_KEY, JSON.stringify(d)); }catch(e){} }

function gxLimitMin(){ try{ const v = localStorage.getItem(GX_LIMIT_KEY); return v === null ? 20 : Number(v); }catch(e){ return 20; } }
function gxUsedSec(){ const g = gxGet(); return g.screen[todayKey()] || 0; }
function gxAllowedSec(){ const L = gxLimitMin(); if(!L) return Infinity; const g = gxGet(); return (L + (g.extra[todayKey()] || 0)) * 60; }
function gxOver(){ return gxUsedSec() >= gxAllowedSec(); }
function gxScreensActive(){ return gameMode || ["islandScreen","islandStopsScreen","gameReward"].some(id => { const el = document.getElementById(id); return el && el.style.display !== "none"; }); }
setInterval(() => { try{
if(document.hidden || window.zaTest || !gxScreensActive() || !(currentPlayerName || "").trim()) return;
const g = gxGet(), k = todayKey(); g.screen[k] = (g.screen[k] || 0) + 5;
for(const old in g.screen){ if(old < todayKey(new Date(Date.now() - 14 * 864e5))) delete g.screen[old]; }
const left = gxAllowedSec() - g.screen[k];
if(left <= 120 && left > 0 && !g.warned[k]){ g.warned[k] = 1; gxSave(g); showLevelFlashGame(`${mascotName()} esniyor… Biraz sonra dinlenme zamanı.`); try{ speakText(`${mascotName()} esniyor. Bu son durağın olabilir.`); }catch(e){} return; }
gxSave(g);
if(left <= 0 && !timerRunning && Date.now() - (window._lastStopAt || 0) > 3000 && document.getElementById("gameReward").style.display === "none" && document.getElementById("gameSleep").style.display === "none") gxShowSleep();
}catch(e){} }, 5000);
function gxShowSleep(){
hideGameScreens(); exitGameMode(); document.getElementById("mainApp").style.display = "none";
document.getElementById("gsMascot").innerHTML = zihniSVG("sleepy");
document.getElementById("gsText").textContent = `${mascotName()} çok çalıştı, şimdi dinleniyor. Yarın yine buluşalım.`;
document.getElementById("gameSleep").style.display = "flex";
try{ speakText(`Bugünlük bu kadar! ${mascotName()} dinleniyor. Yarın yine buluşalım.`); }catch(e){}
}

function gxOnTime(ex, ms){
const n = ex.isSeqRows ? Math.max(1, currentGrid.length * 2) : Array.isArray(currentGrid) && currentGrid.length ? currentGrid.length : 1;
const k = ex.speedFactor || (ex.isSeqRows ? 3 : (ex.isScatter ? 2 : 1));
return (ms / 1000) / n <= SUCCESS_SEC_PER_ITEM * k;
}
function gxFastFlawless(ex, ms, errors){
if(errors !== 0) return false;
const n = ex.isSeqRows ? Math.max(1, currentGrid.length * 2) : Array.isArray(currentGrid) && currentGrid.length ? currentGrid.length : 1;
const k = ex.speedFactor || (ex.isSeqRows ? 3 : (ex.isScatter ? 2 : 1));
return (ms / 1000) / n <= SUCCESS_SEC_PER_ITEM * k * 0.6;
}
function gxHintFor(exId){ const sp = typeof STRATEGIES !== "undefined" ? STRATEGIES[exId] : null; return sp ? sp[2] : ""; }

const GROW = [ { at:5, nm:"çiçekler açtı" }, { at:15, nm:"gökkuşağı çıktı" }, { at:30, nm:"deniz feneri yandı" } ];
const GROW_SVG = [
'<svg viewBox="0 0 24 24"><g fill="#FF7AB6"><circle cx="12" cy="6.5" r="3.6"/><circle cx="17.2" cy="10.3" r="3.6"/><circle cx="15.2" cy="16.4" r="3.6"/><circle cx="8.8" cy="16.4" r="3.6"/><circle cx="6.8" cy="10.3" r="3.6"/></g><circle cx="12" cy="12" r="3.4" fill="#FFD23F"/></svg>',
'<svg viewBox="0 0 24 24" fill="none" stroke-width="2.6" stroke-linecap="round"><path d="M3 18a9 9 0 0 1 18 0" stroke="#E5484D"/><path d="M6 18a6 6 0 0 1 12 0" stroke="#F5C518"/><path d="M9 18a3 3 0 0 1 6 0" stroke="#2E6FD8"/></svg>',
'<svg viewBox="0 0 24 24"><path d="M9 21l1.5-14h3L15 21z" fill="#fff" stroke="#C0392B" stroke-width="1.2"/><path d="M9.8 14h4.4l.3 3H9.5z" fill="#E5484D"/><path d="M10.3 9.5h3.4l.2 2H10.1z" fill="#E5484D"/><path d="M9.5 7h5l-1-3h-3z" fill="#FFD23F"/><path d="M15.5 5.5l5-2M15.5 6.5l5 1" stroke="#FFD23F" stroke-width="1.6" stroke-linecap="round"/></svg>'
];
function gxIslGrowth(islId){ const n = gxGet().lightIsl[islId] || 0; return GROW.filter(x => n >= x.at).length; }

const ACCS = [
{ id:"bow",     slot:"neck", nm:"Papyon",        need:"İlk rotanı tamamla",              ok:(g) => g.routes >= 1 },
{ id:"glasses", slot:"face", nm:"Gözlük",        need:"10 ışık topla",                   ok:(g) => g.light >= 10 },
{ id:"explorer",slot:"head", nm:"Kâşif şapkası", need:"30 ışık topla",                   ok:(g) => g.light >= 30 },
{ id:"scarf",   slot:"neck", nm:"Atkı",          need:"Bir haftada 4 gün oyna",          ok:(g) => g.weekGoals >= 1 },
{ id:"flowers", slot:"head", nm:"Çiçek tacı",    need:"3 rota tamamla",                  ok:(g) => g.routes >= 3 },
{ id:"cape",    slot:"back", nm:"Pelerin",       need:"80 ışık topla",                   ok:(g) => g.light >= 80 },
{ id:"crown",   slot:"head", nm:"Taç",           need:"Bir adanın tüm yıldızlarını topla", ok:() => GAME_ISLANDS.some(i => !i.legacy && (() => { const s = gameIslandStarInfo(i); return s.total && s.got >= s.total; })()) }
];
const ACC_SVG = {
cape:     '<path d="M32 40 Q20 70 24 98 L96 98 Q100 70 88 40 Z" fill="#7B5CFF"/><path d="M32 40 Q26 70 29 98" fill="none" stroke="#5B3FE0" stroke-width="3"/>',
explorer: '<ellipse cx="60" cy="17" rx="36" ry="6.5" fill="#B88A45"/><path d="M38 17 Q39 -6 60 -8 Q81 -6 82 17 Z" fill="#D9B26B"/><rect x="39" y="9" width="42" height="6" fill="#8B5A2B"/>',
crown:    '<path d="M40 19 L40 2 L50 10 L60 -5 L70 10 L80 2 L80 19 Z" fill="#FFC83D" stroke="#D99A00" stroke-width="2" stroke-linejoin="round"/><circle cx="60" cy="12" r="3" fill="#E5484D"/><circle cx="48" cy="14" r="2.2" fill="#2E6FD8"/><circle cx="72" cy="14" r="2.2" fill="#1FA463"/>',
flowers:  [[34,24],[45,15],[60,12],[75,15],[86,24]].map(([x, y], k) => `<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * 4.2).toFixed(1)}" cy="${(Math.sin(a * Math.PI / 180) * 4.2).toFixed(1)}" r="3.4" fill="${["#FF7AB6","#FFD23F","#FF8A3D","#B58CFF","#FF7AB6"][k]}"/>`).join("")}<circle r="2.6" fill="#fff"/></g>`).join(""),
glasses:  '<circle cx="45" cy="50" r="14.5" fill="none" stroke="#1C2B39" stroke-width="3.5"/><circle cx="75" cy="50" r="14.5" fill="none" stroke="#1C2B39" stroke-width="3.5"/><path d="M59 48 Q60 45 61 48" fill="none" stroke="#1C2B39" stroke-width="3.5"/>',
bow:      '<path d="M60 83 L45 74 L45 92 Z" fill="#E5484D"/><path d="M60 83 L75 74 L75 92 Z" fill="#E5484D"/><circle cx="60" cy="83" r="4.5" fill="#B8262B"/>',
scarf:    '<path d="M27 70 Q60 88 93 70 L94 79 Q60 97 26 79 Z" fill="#FF8A3D"/><path d="M78 82 L84 102 L74 103 L70 85 Z" fill="#FF8A3D"/><path d="M30 74 Q60 90 90 74" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 5" opacity=".7"/>'
};
function zihniSVG(mood){
let s = mascotSVG(mood); s = s.replace('<svg ', `<svg data-zw="1" data-mood="${mood || "happy"}" `);
if(!(currentPlayerName || "").trim()) return s;
const w = gxGet().worn || {}; const ids = Object.values(w).filter(Boolean);
if(!ids.length) return s;
s = s.replace('viewBox="0 0 120 120"', 'viewBox="0 -14 120 134"');   /* uzun başlıklar (sihirbaz şapkası, kulaklık) taşar; Zihni küçülmez (resim overflow:visible) */
const pz = zihniPose(mood || "happy"); if(w.back) s = s.replace('<g class="bob">', '<g class="bob">' + zihniAcc(w.back, pz));
const front = ["neck","face","head"].map(k => w[k] ? zihniAcc(w[k], pz) : "").join("");
return s.replace(/<\/g><\/svg>\s*$/, front + "</g></svg>");
}
function gxUnlockNew(g){ const got = []; ACCS.forEach(a => { if(!g.owned.includes(a.id) && a.ok(g)){ g.owned.push(a.id); got.push(a); } }); return got; }

const WEEK_GOAL = 4;
function gxWeekDays(g){ return (g.weeks[weekKey()] || []); }

function gxIslandOf(exId){ return GAME_ISLANDS.find(i => !i.legacy && !i.special && gameIslandStops(i).includes(exId)); }
function gxExpertGames(){ const p = typeof familyProgram === "function" ? familyProgram() : null; return p && Array.isArray(p.games) ? p.games.filter(id => { const i = gxIslandOf(id); return i && !gameIslandLocked(i); }) : []; }
function gxBuildRoute(){
const rnd = seededRand("route" + todayKey() + gameProfile() + gxLvl());
const pick = (arr) => arr.length ? arr[Math.floor(rnd() * arr.length)] : null;
const open = GAME_ISLANDS.filter(i => !i.legacy && !i.special && !gameIslandLocked(i));
const stopsOf = (i) => gameIslandStops(i);
const notFull = (ids) => { const a = ids.filter(id => gameStars(id) < 3); return a.length ? a : ids; };
const used = new Set(), steps = [];
const add = (id, role, expert) => { if(id && !used.has(id)){ used.add(id); steps.push({ id, isl: gxIslandOf(id).id, role, expert: !!expert }); } };
const goz = open.find(i => i.id === "goz"); if(goz) add(pick(notFull(stopsOf(goz))), "Isınma");
const L = (appMode === "cocuk" || gxLvl() === "pre") ? 3 : 4;
gxExpertGames().slice(0, 2).forEach(id => add(id, "Özel görev", true));
const tgt = (() => { try{ return famTarget(); }catch(e){ return null; } })();
const tgtIds = open.flatMap(stopsOf).filter(id => tgt && (CATEGORIES.find(c => c.id === tgt) || { exerciseIds:[] }).exerciseIds.includes(id) && !used.has(id));
while(steps.length < L - 1){ const pool = notFull(tgtIds.filter(id => !used.has(id))); const id = pick(pool.length ? pool : notFull(open.filter(i => i.id !== "goz").flatMap(stopsOf).filter(id => !used.has(id)))); if(!id) break; add(id, "Ana durak"); }
const daysAgo = (k) => { const a = new Date(k + "T00:00:00"), b = new Date(todayKey() + "T00:00:00"); return Math.round((b - a) / 86400000); };
const review = open.flatMap(stopsOf).filter(id => !used.has(id) && gameRecord(id).lastBad && daysAgo(gameRecord(id).lastBad) >= 2);
if(review.length){ if(steps.length >= L - 1) { const k = steps.map(x => x.role).lastIndexOf("Ana durak"); if(k >= 0){ used.delete(steps[k].id); steps.splice(k, 1); } } add(pick(review), "Tekrar"); }
const plays = (i) => stopsOf(i).reduce((a, id) => a + (gameRecord(id).plays || 0), 0);
const mainIsl = new Set(steps.filter(s => s.role !== "Isınma").map(s => s.isl));
const cands = open.filter(i => i.id !== "goz");
const fav = cands.some(i => plays(i) > 0) ? cands.sort((a, b) => plays(b) - plays(a))[0] : (pick(cands.filter(i => !mainIsl.has(i.id))) || pick(cands));
if(fav) add(pick(stopsOf(fav).filter(id => !used.has(id))), "Kapanış");
return { steps, done: steps.map(() => false), sig: gxExpertGames().join("+") };
}
function gxRoute(){
let st; try{ st = JSON.parse(localStorage.getItem(GX_ROUTE_KEY) || "{}"); }catch(e){ st = {}; }
const k = gameProfile() + "|" + gxLvl() + "|" + todayKey();
try{ const pre = gameProfile() + "|", suf = "|" + todayKey(), n = (r) => r && Array.isArray(r.done) ? r.done.filter(Boolean).length : -1; for(const kk in st){ if(kk !== k && kk.startsWith(pre) && kk.endsWith(suf)){ if(n(st[kk]) > n(st[k]) && n(st[kk]) > 0) st[k] = st[kk]; delete st[kk]; } } }catch(e){}   /* eski sürümde aynı gün iki okul dönemi anahtarıyla bölünmüş rota tek kayıtta birleşir: en çok ilerlemiş olan geçerlidir */
const sig = gxExpertGames().join("+");
if(!st[k] || (st[k].sig !== sig && !st[k].done.some(Boolean))){ st[k] = gxBuildRoute(); }
for(const kk in st){ if(!kk.endsWith(todayKey())) delete st[kk]; }
try{ localStorage.setItem(GX_ROUTE_KEY, JSON.stringify(st)); }catch(e){}
return st[k];
}
function gxRouteSave(r){ let st; try{ st = JSON.parse(localStorage.getItem(GX_ROUTE_KEY) || "{}"); }catch(e){ st = {}; } st[gameProfile() + "|" + gxLvl() + "|" + todayKey()] = r; try{ localStorage.setItem(GX_ROUTE_KEY, JSON.stringify(st)); }catch(e){} }
function gxRouteNext(){ const r = gxRoute(); const i = r.done.findIndex(x => !x); return i < 0 ? null : r.steps[i]; }
const I_LETTER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>';
const I_SPARK = '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.2 6.3 6.3 2.2-6.3 2.2L12 19.5l-2.2-6.3L3.5 11l6.3-2.2z" fill="#FFC83D" stroke="#E0A100" stroke-width="1.2" stroke-linejoin="round"/></svg>';
function gxRenderMapExtras(){
const box = document.getElementById("islandRoute"); if(!box) return;
if(!(currentPlayerName || "").trim()){ box.innerHTML = ""; return; }
setTimeout(() => { try{ let pc = document.getElementById("placeCard"); const nm = gameProfile(); const due = nm !== "Misafir" && placeDue(nm), had = !!placeGet(nm);
if(!due){ if(pc) pc.remove(); return; } if(!pc){ pc = document.createElement("div"); pc.id = "placeCard"; box.parentNode.insertBefore(pc, box); }
pc.innerHTML = `<div class="place-card"><span>🧭</span><div><b>${had ? "Yeniden değerlendirme turu" : "Değerlendirme turu"}</b><div>${had ? "6 hafta oldu, düzeyler güncellensin" : "Zihni ile başlangıç düzeyini bul"}</div></div><button type="button" class="gr-btn" id="placeCardBtn">Oyna</button></div>`;
document.getElementById("placeCardBtn").onclick = () => placeStart(nm); }catch(e){} }, 0);
const g = gxGet(), r = gxRoute(), days = gxWeekDays(g), ti = todayDayIdx();
const allDone = r.done.every(Boolean), nx = gxRouteNext();
const steps = r.steps.map((s, i) => { const ex = exerciseById(s.id), isl = GAME_ISLANDS.find(x => x.id === s.isl);
return `<button type="button" class="rt-step${r.done[i] ? " done" : ""}${nx && nx.id === s.id ? " now" : ""}" data-play="${s.id}" data-isl="${s.isl}"><span class="rt-dot" style="background:${isl ? isl.color : "#ccc"}">${r.done[i] ? I_CHECK : i + 1}</span><span class="rt-tx"><span class="rt-role">${s.expert ? I_LETTER + " " : ""}${rtRoleLabel(s.role)}</span><span class="rt-nm">${gameChildLabel(ex)}</span>${r.done[i] ? `<span class="rt-stars">${"★".repeat(gameStars(s.id))}${"☆".repeat(Math.max(0, 3 - gameStars(s.id)))}</span>` : ""}</span></button>`; }).join("");
const L = gxLimitMin(), leftMin = L ? Math.max(0, Math.ceil((gxAllowedSec() - gxUsedSec()) / 60)) : null;
box.innerHTML = `<div class="rt-card"><div class="rt-h"><span>Bugünün Rotası</span>${allDone ? `<span class="rt-ok">Tamam!</span>` : `<span class="rt-cnt">${r.done.filter(Boolean).length}/${r.steps.length}</span>`}</div>
<div class="rt-steps">${steps}</div>
${allDone ? `<div class="rt-msg">Rotayı bitirdin! İstersen başka duraklarda da oynayabilirsin.</div>` : nx ? `<button type="button" class="isl-play rt-go" data-play="${nx.id}" data-isl="${nx.isl}">Rotaya devam</button>` : ""}</div>
<div class="rt-row"><div class="rt-pill" title="Işık">${I_SPARK}<b>${g.light}</b> ışık</div>
<div class="rt-pill rt-week" title="Bu hafta oynanan günler">${DAY_SHORT.map((d, i) => `<i class="${days.includes(i) ? "on" : ""}${i === ti ? " today" : ""}"></i>`).join("")}<b>${Math.min(days.length, WEEK_GOAL)}/${WEEK_GOAL}</b> gün</div>
<button type="button" class="rt-pill rt-closet" id="closetBtn">${mascotSVG("happy").replace('class="zmascot"', 'class="zmascot mini"')}Dolap</button></div>
${leftMin !== null ? `<div class="rt-time">Bugün kalan oyun süresi: <b>${leftMin} dk</b></div>` : ""}`;
}
function gxOpenCloset(){
const g = gxGet(); gxUnlockNew(g); gxSave(g);
const sheet = document.getElementById("closetSheet");
const draw = () => { const g2 = gxGet();
document.getElementById("closetPreview").innerHTML = zihniSVG("happy");
document.getElementById("closetList").innerHTML = ACCS.filter(a => !a.odul || (typeof odImg === "function" && odImg("acc", a.id))).map(a => { const own = g2.owned.includes(a.id), on = g2.worn[a.slot] === a.id;
return `<button type="button" class="cl-item${own ? "" : " locked"}${on ? " on" : ""}" data-acc="${a.id}"><svg viewBox="${(typeof ZACC_UZUN !== "undefined" && ZACC_UZUN.includes(a.id)) ? "0 -30 120 150" : "0 -14 120 134"}" class="cl-ico">${a.slot === "back" ? zihniAcc(a.id) : ""}${(() => { const z = zihniPose("happy"); return z ? `<image href="${z.u}" x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" opacity="${own ? 0.4 : 0.18}" preserveAspectRatio="none"/>` : ""; })()}${a.slot !== "back" ? zihniAcc(a.id) : ""}</svg><span class="cl-nm">${a.nm}</span><span class="cl-need">${own ? (on ? "Takılı · çıkar" : "Tak") : "🔒 " + a.need}</span></button>`; }).join("");
};
draw(); sheet.style.display = "flex";
const nin = document.getElementById("mascotNameIn"); nin.value = (gxGet().mname || "");
document.getElementById("clTitle").textContent = `Dolap · ${mascotName()}`;
document.getElementById("mascotNameBtn").onclick = () => { const v = nin.value.replace(/[^A-Za-zÇĞİÖŞÜçğıöşü ]/g, "").replace(/\s+/g, " ").trim().slice(0, 12);
const g3 = gxGet(); g3.mname = v; gxSave(g3); nin.value = v; document.getElementById("clTitle").textContent = `Dolap · ${mascotName()}`; sfx("solved"); showLevelFlashGame(`Yeni adı: ${mascotName()}`); };
document.getElementById("closetList").onclick = (e) => { const b = e.target.closest("[data-acc]"); if(!b) return; const a = ACCS.find(x => x.id === b.dataset.acc), g2 = gxGet();
if(!g2.owned.includes(a.id)){ showLevelFlashGame(`${a.nm}: ${a.need}`); return; }
g2.worn[a.slot] = g2.worn[a.slot] === a.id ? null : a.id; gxSave(g2); sfx("pop"); draw(); };
}
let gx0Usta = false;
function gxWeekDone(islId){ const g = gxGet(), k = weekKey(); return ((g.spw || {})[k] || {})[islId] || {}; }
function gxWeekMark(islId, exId){ const g = gxGet(), k = weekKey(); g.spw = g.spw || {}; for(const w in g.spw) if(w !== k) delete g.spw[w]; g.spw[k] = g.spw[k] || {}; g.spw[k][islId] = g.spw[k][islId] || {}; g.spw[k][islId][exId] = true; gxSave(g); }
function gxSeeded(seedStr){ let h = 2166136261; for(const c of seedStr) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h >>> 0) % 10000) / 10000; }; }
function gxUstaStops(){ const rnd = gxSeeded(weekKey() + "|usta|" + (currentPlayerName || "") + "|" + gxLvl());
return GAME_ISLANDS.filter(i => !i.legacy && !i.special && i.id !== "goz").map(i => { const st = gameIslandStops(i).filter(id => !exerciseById(id).isMotion); return st.length ? st[Math.floor(rnd() * st.length)] : null; }).filter(Boolean); }
function gxGezginStops(){ const rnd = gxSeeded(weekKey() + "|gezgin|" + (currentPlayerName || "") + "|" + gxLvl());
const all = GAME_ISLANDS.filter(i => !i.legacy && !i.special && !gameIslandLocked(i)).flatMap(i => gameIslandStops(i)).filter(id => !exerciseById(id).isMotion);
const score = (id) => { const r = gameRecord(id); return (r.lastBad ? -100 : 0) + (r.plays || 0) * 3 + rnd() * 2; };
const out = [], seenIsl = new Set();
for(const id of all.slice().sort((a, b) => score(a) - score(b))){ const isl = gxIslandOf(id); if(isl && seenIsl.has(isl.id) && out.length < 5) continue; out.push(id); if(isl) seenIsl.add(isl.id); if(out.length >= 6) break; }
return out; }
/* MOLA_KEY: hiçbir yerde kullanılmıyordu, silindi (2026-11-09, 7. adım) */
function showMola(){ let el = document.getElementById("molaScreen"); if(!el){ el = document.createElement("div"); el.id = "molaScreen"; document.body.appendChild(el); }
el.innerHTML = `<div class="mola-card"><button type="button" class="mola-x" data-mola="close">✕</button><div style="width:90px;height:90px;margin:0 auto">${zihniSVG("happy")}</div><div class="mola-h">Mola Adası</div><div class="mola-s">Biraz dinlenelim. Hangisini yapalım?</div>
<div class="mola-list"><button type="button" data-mola="breath"><span>🎈</span>Nefes Balonu</button><button type="button" data-mola="stretch"><span>🤸</span>Esneme Zamanı</button><button type="button" data-mola="senses"><span>👀</span>5-4-3-2-1</button></div></div>`;
el.style.display = "flex"; speakText("Biraz dinlenelim. Hangisini yapalım?");
el.querySelectorAll("[data-mola]").forEach(b => b.onclick = () => { const k = b.dataset.mola; if(k === "close"){ el.style.display = "none"; return; } molaRun(k); }); }
function molaDone(){ const el = document.getElementById("molaScreen"); const g = gxGet(), d = todayKey(); g.mola = g.mola || {}; let bonus = false; if(!g.mola[d]){ g.mola = { [d]: true }; g.light = (g.light || 0) + 1; bonus = true; gxSave(g); }
el.innerHTML = `<div class="mola-card"><div style="width:90px;height:90px;margin:0 auto">${zihniSVG("happy")}</div><div class="mola-h">Harika dinlendin!</div><div class="mola-s">${bonus ? "+1 ışık · mola" : "Hazır olunca oyuna dönebilirsin."}</div><div class="mola-list"><button type="button" data-mola="again"><span>🌿</span>Başka mola</button><button type="button" data-mola="close"><span>🗺️</span>Haritaya dön</button></div></div>`;
speakText("Harika dinlendin!"); el.querySelectorAll("[data-mola]").forEach(b => b.onclick = () => { if(b.dataset.mola === "again") showMola(); else { el.style.display = "none"; try{ showIslandMap(); }catch(e){} } }); }
function molaRun(k){ const el = document.getElementById("molaScreen"); let alive = true; const stop = () => { alive = false; };
const frame = (inner) => { el.innerHTML = `<div class="mola-card"><button type="button" class="mola-x" data-mola="x">✕</button>${inner}</div>`; const x = el.querySelector("[data-mola=x]"); if(x) x.onclick = () => { stop(); showMola(); }; };
if(k === "breath"){ let c = 0; const cyc = () => { if(!alive) return; if(c >= 4){ molaDone(); return; } c++;
frame(`<div class="mola-h">Nefes Balonu · ${c}/4</div><div class="mola-ball-wrap"><div class="mola-ball in"></div></div><div class="mola-s" id="molaTx">Burnundan nefes al…</div>`); speakText("Nefes al");
setTimeout(() => { if(!alive) return; const b = el.querySelector(".mola-ball"); if(b){ b.classList.remove("in"); b.classList.add("out"); } const tx = document.getElementById("molaTx"); if(tx) tx.textContent = "Ağzından yavaşça ver…"; speakText("Yavaşça ver"); }, 4000);
setTimeout(cyc, 8500); }; cyc(); }
else if(k === "stretch"){ const order = shuffleArray(MOVES.map((m, i) => i).filter(i => i !== 2)).slice(0, 5); let j = 0;
const nx = () => { if(!alive) return; if(j >= order.length){ molaDone(); return; } const m = order[j++];
frame(`<div class="mola-h">Esneme Zamanı · ${j}/${order.length}</div><div style="width:160px;height:160px;margin:6px auto"><img src="${MOVE_IMAGES[m]}" alt="" style="width:100%;height:100%;object-fit:contain"></div><div class="mola-s" style="font-size:22px;font-weight:900">${cap(MOVES[m])}!</div>`); speakText(cap(MOVES[m]));
setTimeout(nx, 5000); }; nx(); }
else { const steps = ["Etrafında gördüğün 5 şeyi göster.","Dokunabildiğin 4 şeye dokun.","Duyduğun 3 sesi söyle.","Kokusunu alabildiğin 2 şeyi düşün.","Sevdiğin 1 tadı söyle."]; let j = 0;
const nx = () => { if(!alive) return; if(j >= steps.length){ molaDone(); return; } const t = steps[j++]; frame(`<div class="mola-h">${6 - j}</div><div class="mola-s" style="font-size:21px;font-weight:800">${t}</div><div class="mola-list"><button type="button" id="molaNext"><span>👍</span>Yaptım</button></div>`); speakText(t);
const b = document.getElementById("molaNext"); if(b) b.onclick = nx; }; nx(); } }
function gxAfterStop(exId, islId, info){
const g = gxGet(), lines = []; let light = 1; const why = ["bitirdin"];
if(info.good){ light++; why.push("başardın"); }
if(info.newStar){ light++; why.push("yeni yıldız"); }
if(info.faster){ light++; why.push("kendini geçtin"); }
if(info.good && info.hinted){ light++; why.push("ipucunu kullandın"); }
if(info.bolt){ light++; why.push("şimşek rozeti"); }
if(info.pred){ light++; why.push("doğru tahmin"); }
if(gx0Usta){ gx0Usta = false; light += info.bolt ? 2 : 1; why.push(info.bolt ? "usta durağı ×2" : "usta durağı"); }
const before = islId ? gxIslGrowth(islId) : 0;
const r = gxRoute(); const ri = r.steps.findIndex((s, i) => s.id === exId && !r.done[i]);
let routeDone = false;
if(ri >= 0){ r.done[ri] = true; gxRouteSave(r); if(r.done.every(Boolean)){ routeDone = true; light += 3; g.routes = (g.routes || 0) + 1; } }
const wk = weekKey(), di = todayDayIdx(); g.weeks[wk] = g.weeks[wk] || []; let weekGoal = false;
if(!g.weeks[wk].includes(di)){ g.weeks[wk].push(di); if(g.weeks[wk].length === WEEK_GOAL){ weekGoal = true; light += 5; g.weekGoals = (g.weekGoals || 0) + 1; } }
for(const k in g.weeks){ if(k < todayKey(new Date(Date.now() - 60 * 864e5))) delete g.weeks[k]; }
g.light = (g.light || 0) + light; if(islId) g.lightIsl[islId] = (g.lightIsl[islId] || 0) + light;
const after = islId ? (g.lightIsl[islId] >= GROW[0].at ? GROW.filter(x => g.lightIsl[islId] >= x.at).length : 0) : 0;
const unlocked = gxUnlockNew(g); gxSave(g);
lines.push({ k:"light", t:`+${light} ışık · ${why.join(", ")}${routeDone ? ", rota" : ""}${weekGoal ? ", haftalık hedef" : ""}` });
if(routeDone) lines.push({ k:"route", t:"Bugünün rotası tamam!" });
if(weekGoal) lines.push({ k:"week", t:`Bu hafta ${WEEK_GOAL} gün oynadın!` });
if(after > before){ const isl = GAME_ISLANDS.find(x => x.id === islId); lines.push({ k:"grow", t:`${isl ? isl.name : "Ada"}: ${GROW[after - 1].nm}!` }); }
unlocked.forEach(a => lines.push({ k:"acc", t:`Dolaba yeni: ${a.nm}` }));
return lines;
}

(function initGameSettings(){
const sel = document.getElementById("gameLimitSel");
if(sel){ sel.value = String(gxLimitMin()); sel.addEventListener("change", () => { try{ localStorage.setItem(GX_LIMIT_KEY, sel.value); }catch(e){} }); }
const keys = [GAME_KEY, GX_KEY];
const bb = document.getElementById("gameBackupBtn"), rb = document.getElementById("gameRestoreBtn"), rf = document.getElementById("gameRestoreFile");
if(bb) bb.addEventListener("click", () => {
const data = { app:"zihin-atolyesi", kind:"game-progress", v:1, at: new Date().toISOString(), keys:{} };
keys.forEach(k => { try{ data.keys[k] = JSON.parse(localStorage.getItem(k) || "{}"); }catch(e){} });
const blob = new Blob([JSON.stringify(data)], { type:"application/json" }), a = document.createElement("a");
a.href = URL.createObjectURL(blob); a.download = `zihin-atolyesi-oyun-yedegi-${todayKey()}.json`; document.body.appendChild(a); a.click();
setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
showLevelFlash("Yedek dosyası hazırlandı ✓", "levelup");
});
if(rb) rb.addEventListener("click", () => rf.click());
if(rf) rf.addEventListener("change", () => {
const f = rf.files && rf.files[0]; if(!f) return;
const rd = new FileReader();
rd.onload = async () => { try{
const d = JSON.parse(rd.result); if(!d || d.kind !== "game-progress" || !d.keys) throw 0;
if(!await zaConfirm("Bu cihazdaki oyun ilerlemesi yedektekiyle birleştirilsin mi? Aynı kişinin kayıtlarında yedekteki geçerli olur.")) return;
keys.forEach(k => { if(!d.keys[k]) return; let cur = {}; try{ cur = JSON.parse(localStorage.getItem(k) || "{}"); }catch(e){} localStorage.setItem(k, JSON.stringify(Object.assign(cur, d.keys[k]))); });
showLevelFlash("Oyun ilerlemesi geri yüklendi ✓", "levelup");
}catch(e){ showLevelFlash("Bu dosya bir oyun yedeği değil.", "down"); } rf.value = ""; };
rd.readAsText(f);
});
})();

function chooseReadingLevel(level){ try{
readingLevel = level;
applyLevelDefaultThresholds(level);
if(pendingLevelPlayerName){
const name = pendingLevelPlayerName;
if(pendingLevelPlayerIsNew && !playersList.includes(name)){
if(firestoreReady && window.__fb){
const { db, collection, addDoc } = window.__fb;
addDoc(collection(db, "players"), withUid({ name, createdAt: Date.now(), readingLevel: level }))
.catch(e=> console.error("Profil eklenemedi:", e));
} else {
playersList.push(name);
queuePendingWrite("players", { name, createdAt: Date.now(), readingLevel: level });
}
}
rememberPlayerLevel(name, level);
currentPlayerName = name;
pendingLevelPlayerName = null;
pendingLevelPlayerIsNew = false;
renderPlayerOptions();
}
categoryBackTarget = "readingLevelScreen";
document.getElementById("readingLevelScreen").style.display = "none";
renderCategoryList();
document.getElementById("categoryScreen").style.display = "block";
}finally{ try{ if(appMode === "aile" || appMode === "uzman") lastSave(appMode, currentPlayerName); }catch(e){} } }


function hideAllKidScreens(){
["childLevelScreen","childSoonScreen","childModeScreen","kidResultScreen","kidOddOneOutScreen","kidMemoryScreen","kidQuickTapScreen"]
.forEach(id => { const el = document.getElementById(id); if(el) el.style.display = "none"; });
}

function showChildModeScreen(){
hideAllKidScreens();
document.getElementById("childModeScreen").style.display = "flex";
}

let kidResultReplayFn = null;
function showKidResult({stars, title, detail, replay}){
hideAllKidScreens();
document.getElementById("kidResultStars").textContent = "⭐️".repeat(stars) + "☆".repeat(3-stars);
document.getElementById("kidResultTitle").textContent = title;
document.getElementById("kidResultDetail").textContent = detail;
kidResultReplayFn = replay;
document.getElementById("kidResultScreen").style.display = "flex";
playSound("save");
vibrate([40]);
}

document.getElementById("childLevelBackBtn").addEventListener("click", ()=>{
document.getElementById("childLevelScreen").style.display = "none";
document.getElementById("modeScreen").style.display = "flex";
});
document.querySelectorAll(".mode-card[data-kidgroup]").forEach(card=>{
card.addEventListener("click", ()=>{
readingLevel = card.dataset.kidgroup === "pre" ? "pre" : "post";
try{ applyLevelDefaultThresholds(readingLevel); }catch(e){}
showIslandMap();
});
});
document.getElementById("childSoonBackBtn").addEventListener("click", ()=>{
hideAllKidScreens();
document.getElementById("childLevelScreen").style.display = "flex";
});
document.getElementById("childModeBackBtn").addEventListener("click", ()=>{
showIslandMap();
});
const parkGuard = (fn) => () => { try{ if(typeof gxOver === "function" && gxOver()){ hideAllKidScreens(); gxShowSleep(); return; } }catch(e){} fn(); };
document.getElementById("kidGameOddOneOutBtn").addEventListener("click", parkGuard(startOddOneOut));
document.getElementById("kidGameMemoryBtn").addEventListener("click", parkGuard(startMemoryGame));
document.getElementById("kidGameQuickTapBtn").addEventListener("click", parkGuard(startQuickTap));
document.getElementById("kidOddBackBtn").addEventListener("click", showChildModeScreen);
document.getElementById("kidMemoryBackBtn").addEventListener("click", ()=>{ clearInterval(kidMemoryTimerId); showChildModeScreen(); });
document.getElementById("kidQuickTapBackBtn").addEventListener("click", ()=>{ kidQuickTapActive = false; showChildModeScreen(); });
document.getElementById("kidPlayAgainBtn").addEventListener("click", ()=>{ if(kidResultReplayFn) kidResultReplayFn(); });
document.getElementById("kidBackToGamesBtn").addEventListener("click", showChildModeScreen);

let kidOddState = {};
const KID_ODD_ROUNDS_FULL = [4,4,6,6,9,9,12,12];
const KID_ODD_ROUNDS_PRE = [3,3,4,5,7];
function kidOddRounds(){ return isPre() ? KID_ODD_ROUNDS_PRE : KID_ODD_ROUNDS_FULL; }

function startOddOneOut(){ if(!imagesReady()){ imgWait(() => startOddOneOut()); return; }
hideAllKidScreens();
document.getElementById("kidOddOneOutScreen").style.display = "flex";
kidOddState = { round: 0, mistakes: 0, startTime: Date.now() };
renderOddRound();
}

function renderOddRound(){
const board = document.getElementById("kidOddBoard");
board.innerHTML = "";
const n = kidOddRounds()[kidOddState.round] || 12;
const baseShape = randomItem(SHAPES);
const baseColor = randomItem(COLORS);
let oddColor = baseColor, oddShape = baseShape;
if(Math.random() < 0.5){
do { oddColor = randomItem(COLORS); } while(oddColor === baseColor);
} else {
do { oddShape = randomItem(SHAPES); } while(oddShape === baseShape);
}
const oddIndex = Math.floor(Math.random()*n);
for(let i=0;i<n;i++){
const btn = document.createElement("button");
btn.className = "kid-shape-btn";
const isOdd = (i === oddIndex);
btn.innerHTML = shapeSVG(isOdd?oddShape:baseShape, isOdd?oddColor:baseColor);
btn.addEventListener("click", ()=> handleOddTap(isOdd, btn));
board.appendChild(btn);
}
document.getElementById("kidOddProgress").textContent = `${kidOddState.round+1} / ${kidOddRounds().length}`;
}

function handleOddTap(correct, btn){
if(correct){
btn.classList.add("kid-correct");
playSound("up");
vibrate([25]);
setTimeout(()=>{
kidOddState.round++;
if(kidOddState.round >= kidOddRounds().length){
finishOddOneOut();
} else {
renderOddRound();
}
}, 450);
} else {
kidOddState.mistakes++;
btn.classList.add("kid-wrong");
setTimeout(()=> btn.classList.remove("kid-wrong"), 350);
}
}

function finishOddOneOut(){
const seconds = ((Date.now() - kidOddState.startTime)/1000).toFixed(1);
const m = kidOddState.mistakes;
const stars = m === 0 ? 3 : m <= 2 ? 2 : 1;
showKidResult({
stars,
title: "Harika iş!",
detail: `${seconds} saniyede, ${m} yanlışla tamamladın.`,
replay: startOddOneOut
});
}

let kidMemoryState = {};
let kidMemoryTimerId = null;

function startMemoryGame(){ if(!imagesReady()){ imgWait(() => startMemoryGame()); return; }
hideAllKidScreens();
document.getElementById("kidMemoryScreen").style.display = "flex";
let icons;
if(isPre()){
icons = PRE_SHAPES.map((s,i)=>({shape:s, color:PRE_COLORS[i]}));
icons.push({shape: PRE_SHAPES[0], color: COLORS[4]});
} else {
icons = SHAPES.map((s,i)=>({shape:s, color:COLORS[i]}));
icons.push({shape: SHAPES[0], color: COLORS[4]});
}
const deck = [...icons, ...icons].map((icon,i)=>({...icon, id:i}));
for(let i=deck.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [deck[i],deck[j]]=[deck[j],deck[i]]; }
kidMemoryState = { deck, flipped: [], matched: new Set(), moves: 0, startTime: Date.now(), locked:false };
clearInterval(kidMemoryTimerId);
kidMemoryTimerId = setInterval(updateMemoryProgress, 500);
renderMemoryBoard();
updateMemoryProgress();
}

function updateMemoryProgress(){
const seconds = ((Date.now() - kidMemoryState.startTime)/1000).toFixed(0);
document.getElementById("kidMemoryProgress").textContent = `${kidMemoryState.moves} hamle · ${seconds} sn`;
}

function renderMemoryBoard(){ try{
const board = document.getElementById("kidMemoryBoard");
board.innerHTML = "";
kidMemoryState.deck.forEach((card, idx)=>{
const btn = document.createElement("button");
btn.className = "kid-memory-card";
btn.innerHTML = shapeSVG(card.shape, card.color);
btn.addEventListener("click", ()=> handleMemoryTap(idx, btn));
board.appendChild(btn);
});
}finally{ try{ zaTapRestore(); }catch(e){} } }

function handleMemoryTap(idx, btn){
if(kidMemoryState.locked) return;
if(kidMemoryState.matched.has(idx)) return;
if(kidMemoryState.flipped.some(f=>f.idx===idx)) return;
btn.classList.add("flipped");
kidMemoryState.flipped.push({idx, btn});
if(kidMemoryState.flipped.length === 2){
kidMemoryState.moves++;
const [a,b] = kidMemoryState.flipped;
const cardA = kidMemoryState.deck[a.idx], cardB = kidMemoryState.deck[b.idx];
if(cardA.shape === cardB.shape && cardA.color === cardB.color){
kidMemoryState.matched.add(a.idx);
kidMemoryState.matched.add(b.idx);
a.btn.classList.add("matched");
b.btn.classList.add("matched");
kidMemoryState.flipped = [];
playSound("up");
if(kidMemoryState.matched.size === kidMemoryState.deck.length){
setTimeout(finishMemoryGame, 400);
}
} else {
kidMemoryState.locked = true;
setTimeout(()=>{
a.btn.classList.remove("flipped");
b.btn.classList.remove("flipped");
kidMemoryState.flipped = [];
kidMemoryState.locked = false;
}, 700);
}
}
}

function finishMemoryGame(){
clearInterval(kidMemoryTimerId);
const seconds = ((Date.now() - kidMemoryState.startTime)/1000).toFixed(1);
const moves = kidMemoryState.moves;
const pairs = kidMemoryState.deck.length / 2;
const stars = moves <= Math.round(16*pairs/6) ? 3 : moves <= Math.round(22*pairs/6) ? 2 : 1;
showKidResult({
stars,
title: "Tüm eşleri buldun!",
detail: `${moves} hamlede, ${seconds} saniyede tamamladın.`,
replay: startMemoryGame
});
}

let kidQuickTapState = {};
let kidQuickTapActive = false;
function kidQuickTapRounds(){ return isPre() ? 5 : 8; }

function startQuickTap(){ if(!imagesReady()){ imgWait(() => startQuickTap()); return; }
hideAllKidScreens();
document.getElementById("kidQuickTapScreen").style.display = "flex";
kidQuickTapState = { round: 0, times: [] };
kidQuickTapActive = true;
document.getElementById("kidQuickTapProgress").textContent = `0 / ${kidQuickTapRounds()}`;
document.getElementById("kidQuickTapBoard").innerHTML = "";
setTimeout(spawnQuickTapTarget, 500);
}

function spawnQuickTapTarget(){
if(!kidQuickTapActive) return;
const board = document.getElementById("kidQuickTapBoard");
board.innerHTML = "";
const rect = board.getBoundingClientRect();
const margin = 40;
const x = margin + Math.random() * Math.max(1, rect.width - margin*2);
const y = margin + Math.random() * Math.max(1, rect.height - margin*2);
const target = document.createElement("button");
target.className = "kid-quicktap-target";
target.style.left = x + "px";
target.style.top = y + "px";
target.innerHTML = shapeSVG(randomItem(SHAPES), randomItem(COLORS));
const spawnTime = Date.now();
target.addEventListener("click", ()=>{
if(!kidQuickTapActive) return;
kidQuickTapState.times.push(Date.now() - spawnTime);
kidQuickTapState.round++;
playSound("up");
vibrate([20]);
document.getElementById("kidQuickTapProgress").textContent = `${kidQuickTapState.round} / ${kidQuickTapRounds()}`;
board.innerHTML = "";
if(kidQuickTapState.round >= kidQuickTapRounds()){
kidQuickTapActive = false;
setTimeout(finishQuickTap, 300);
} else {
setTimeout(spawnQuickTapTarget, 400 + Math.random()*500);
}
});
board.appendChild(target);
}

function finishQuickTap(){
const times = kidQuickTapState.times;
const avg = times.reduce((a,b)=>a+b,0) / times.length;
const best = Math.min(...times);
const stars = avg <= 700 ? 3 : avg <= 1100 ? 2 : 1;
showKidResult({
stars,
title: "Tüm turları tamamladın!",
detail: `Ortalama tepki süren ${(avg/1000).toFixed(2)} sn, en hızlın ${(best/1000).toFixed(2)} sn.`,
replay: startQuickTap
});
}

const AVATAR_COLORS = ["#2E546F","#C97F32","#3A6EA5","#4F829D","#8A5A8C","#2E5F8A","#D62839","#0072B2"];
function avatarColor(name){
let hash = 0;
for(let i=0;i<name.length;i++) hash = name.charCodeAt(i) + ((hash<<5)-hash);
return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

/* ===================== Ödüller (2026-12-06, 06-f) ===================== */
/* KURAL (ödül sistemi, 2026-12-06; kullanıcı kararı — "Kazanılan ödüller ne işe yarıyor" denetiminden sonra önerilerin tümü): Zihin Adaları'nın alt çubuğunda "Ödüller" düğmesi vardır.
   (1) Haftalık görevler: her hafta çocuğa üç kolay görev gelir (kişiye ve haftaya göre seçilir); her görev +2 ışık, üçü de bitince +5 ışık. (2) Işık kesesi: kazanılan her ışık keseye de girer;
   mağazada keseden harcanır, toplam ışık (eşya, ada büyümesi) hiç azalmaz. (3) Parlak yıldız: üç yıldızı tamam bir durakta çocuk kendi rekorunu geçince durağın yıldızları parlar.
   (4) Zihni'den kart: önemli anlarda (4 gün, üç görev, aile hedefi, ilk parlak yıldız, her 50 ışık) haritada Zihni'nin sesli kısa tebrik kartı çıkar; kart oyunu engellemez, dokununca ya da kendiliğinden kapanır.
   (5) Aile ödül hedefi: Bu hafta sayfasından aile gerçek bir ödül yazar (gün / ışık / yıldız hedefi); çocuk ilerlemeyi Ödüller'de çubukla görür. (6) Başarı belgesi: yazdırılabilir belge.
   Ödüller yalnız kazanılır, hiçbir şey geri alınmaz; seri bozulunca ceza yok; şans kutusu yok. Görselli kısımlar (rozet, albüm, arkadaşlar, mağaza süsleri, yeni dolap eşyaları, ada süsleri) görseller gelince açılır; ilerleme şimdiden sayılır */
const OD_GOREV = [
  { id:"adalar3",  t:"3 farklı adada oyna",            n:3 },
  { id:"gecti",    t:"Bir oyunda kendini geç",         n:1 },
  { id:"ipucusuz", t:"3 durağı ipucusuz başar",        n:3 },
  { id:"yildiz2",  t:"2 yeni yıldız kazan",            n:2 },
  { id:"durak8",   t:"8 durak bitir",                  n:8 },
  { id:"rota",     t:"Bugünün rotasını bir kez bitir", n:1 },
  { id:"gun3",     t:"Bu hafta 3 gün oyna",            n:3 },
  { id:"simsek",   t:"Bir şimşek rozeti kazan",        n:1 }
];
const OD_GOREV_ISIK = 2, OD_HEPSI_ISIK = 5;
function odGorevler(g, ad){ const wk = weekKey(); let q = g.wq;
  if(!q || q.wk !== wk){ const rnd = gxSeeded(wk + "|gorev|" + (ad || gameProfile())); const ids = OD_GOREV.map(x => x.id).sort(() => rnd() - 0.5).slice(0, 3); q = g.wq = { wk, ids, c:{}, isl:[], ok:{}, all:false }; }
  return q; }
function odGorevSay(g, q, id){ if(id === "gun3") return (g.weeks[q.wk] || []).length; if(id === "adalar3") return (q.isl || []).length; return (q.c || {})[id] || 0; }
function odKese(g){ return Math.max(0, (g.light || 0) - (g.spent || 0)); }
function odHedefIlerle(g){ const h = g.hedef; if(!h) return null; let v = 0;
  if(h.tur === "gun"){ v = h.ok ? h.n : (g.weeks[weekKey()] || []).length; }   /* gün hedefi: içinde bulunulan haftanın günleri */
  else if(h.tur === "isik") v = (g.light || 0) - (h.base || 0);
  else { try{ v = gameTotalStars() - (h.base || 0); }catch(e){ v = 0; } }
  return Math.max(0, Math.min(h.n, v)); }
const OD_HEDEF_TUR = { gun:["gün oyna", "bu hafta"], isik:["ışık kazan", ""], yildiz:["yıldız kazan", ""] };
/* KURAL (sabit konuşmaların sesi, 2026-12-21 p; kullanıcı: “Bu haftanın üç görevini bitirdin” konuşması Zihin Adaları’nda eski sesle geldi): koddaki sabit cümleler (speakText, odKart, sayChain, GAME_LINES), ışık eşikleri ve takım puanı cümleleri Ses Üretici listesindedir; kullanıcının yazdığı söz içeren kartta yalnız sabit kısım okunur — liste dışı cümleyi telefonun eski sesi okur */
function odKart(g, t, s){ g.kartQ = (g.kartQ || []).concat([Object.assign({ t, at: todayKey() }, s ? { s } : {})]).slice(-4); }   /* s: okunacak metin (kartta yazanın içinde kullanıcının yazdığı söz varsa yalnız sabit kısmı okunur — uygulama sesiyle okunabilsin) */
(function odSarmala(){ try{ const A0 = gxAfterStop;
  gxAfterStop = function(exId, islId, info){ const g0 = gxGet(), r0 = g0.routes || 0, w0 = g0.weekGoals || 0, l0 = g0.light || 0;
    const lines = A0(exId, islId, info) || [];
    try{ const g = gxGet(), q = odGorevler(g), add = [];
      q.c = q.c || {}; const inc = (k, n) => { q.c[k] = (q.c[k] || 0) + (n || 1); };
      inc("durak8"); if(islId && !(q.isl || []).includes(islId)){ q.isl = (q.isl || []).concat([islId]); }
      if(info && info.faster) inc("gecti"); if(info && info.good && !info.hinted) inc("ipucusuz"); if(info && info.newStar) inc("yildiz2"); if(info && info.bolt) inc("simsek");
      if((g.routes || 0) > r0) inc("rota");
      g.cnt = g.cnt || {}; const cnt = (k) => { g.cnt[k] = (g.cnt[k] || 0) + 1; };
      if(info && info.faster) cnt("faster"); if(info && info.good && !info.hinted) cnt("nohint"); if(window.__odUsta) cnt("usta");
      let isik = 0;
      q.ids.forEach(id => { const d = OD_GOREV.find(x => x.id === id); if(!d || q.ok[id]) return; if(odGorevSay(g, q, id) >= d.n){ q.ok[id] = todayKey(); isik += OD_GOREV_ISIK; add.push({ k:"gorev", t:`Görev tamam: ${d.t} · +${OD_GOREV_ISIK} ışık` }); } });
      if(!q.all && q.ids.every(id => q.ok[id])){ q.all = todayKey(); isik += OD_HEPSI_ISIK; cnt("wqAll"); add.push({ k:"gorev", t:`Haftanın üç görevi de tamam! +${OD_HEPSI_ISIK} ışık` }); odKart(g, "Bu haftanın üç görevini de bitirdin. Seninle gurur duyuyorum!"); }
      if(isik){ g.light = (g.light || 0) + isik; }
      /* parlak yıldız */
      if(info && info.faster){ const r = gameRecord(exId); if(r.stars.every(Boolean) && !r.shine){ r.shine = todayKey(); gameRecordSave(exId, r); cnt("shine"); add.push({ k:"shine", t:"Parlak yıldız! Üç yıldızlı durakta rekorunu geçtin." }); if(g.cnt.shine === 1) odKart(g, "İlk parlak yıldızını kazandın! Rekorunu geçince yıldızların parlıyor."); } }
      /* kartlar */
      if((g.weekGoals || 0) > w0) odKart(g, "Bu hafta dört gün oynadın. Harika bir seri!");
      const l1 = g.light || 0; if(Math.floor(l1 / 50) > Math.floor(l0 / 50)) odKart(g, `${Math.floor(l1 / 50) * 50} ışığa ulaştın! Işıkların adaları aydınlatıyor.`);
      /* aile hedefi */
      if(g.hedef && !g.hedef.ok){ const v = odHedefIlerle(g); if(v >= g.hedef.n){ g.hedef.ok = todayKey(); add.push({ k:"hedef", t:`Aile hedefine ulaştın: ${g.hedef.txt}` }); odKart(g, `Ailenle kurduğun hedefe ulaştın! Ödülün: ${g.hedef.txt}`, "Ailenle kurduğun hedefe ulaştın! Ödülün kartta yazıyor."); } }
      try{ (window.__odEk || []).forEach(f => { try{ f(g, exId, islId, info, add); }catch(e){} }); }catch(e){}
      window.__odUsta = false; gxSave(g);
      if(isik && lines.length && lines[0].k === "light"){ /* ışık satırı tek kalır */ lines[0].t = lines[0].t.replace(/^\+(\d+) ışık/, (m, n) => `+${+n + isik} ışık`) + ", görev"; add.forEach(x => { if(x.k === "gorev") x.t = x.t.replace(/ · \+\d+ ışık$/, "").replace(/ \+\d+ ışık$/, ""); }); }
      return lines.concat(add.slice(0, 3)); }catch(e){ return lines; } };
}catch(e){} })();
/* usta durağı sayacı: gx0Usta, gxAfterStop içinde sıfırlanmadan önce yakalanır */
(function odUstaSay(){ try{ const S0 = startGameStop; startGameStop = function(id, islId, o){ window.__odUsta = islId === "usta"; return S0.apply(this, arguments); }; }catch(e){} })();

/* Ödüller sayfası (çocuk) */
const OD_SEKME = [["gorev", "Görevler"], ["rozet", "Rozetler"], ["album", "Albüm"], ["arkadas", "Arkadaşlar"], ["magaza", "Mağaza"]];
function odSekmeVar(k){ if(k === "gorev") return true; try{ return typeof ODUL_IMG !== "undefined" && !!ODUL_IMG[k === "album" ? "stk" : k]; }catch(e){ return false; } }
function odParlakSay(){ try{ const d = gameStoreAll()[gameProfile()] || {}; let n = 0; for(const l in d) for(const id in d[l]){ const r = d[l][id]; if(r && r.shine && (r.stars || []).every(Boolean)) n++; } return n; }catch(e){ return 0; } }
function odAc(sek){ let el = document.getElementById("odulSheet"); if(!el){ el = document.createElement("div"); el.id = "odulSheet"; el.className = "parent-lock"; el.style.display = "none"; document.body.appendChild(el);
    el.addEventListener("click", (e) => { if(e.target === el || e.target.closest(".od-x")){ el.style.display = "none"; return; } const s = e.target.closest("[data-odsek]"); if(s){ sfx("pop"); odCiz(s.dataset.odsek); return; } if(e.target.closest("#odBelgeBtn")){ sfx("pop"); odBelge(gameProfile()); return; } (window.__odTik || []).find(f => f(e)); }); }
  odCiz(sek || "gorev"); el.style.display = "flex"; }
function odulAc(){ odAc("gorev"); }
function odCiz(sek){ const el = document.getElementById("odulSheet"); if(!el) return; const g = gxGet(), q = odGorevler(g); try{ if(typeof odKazan === "function") odKazan(g, []); }catch(e){} gxSave(g);
  const sekler = OD_SEKME.filter(([k]) => odSekmeVar(k)); if(!sekler.some(([k]) => k === sek)) sek = "gorev";
  const tabs = sekler.length > 1 ? `<div class="od-tabs" role="tablist">${sekler.map(([k, t]) => `<button type="button" role="tab" class="od-tab${k === sek ? " on" : ""}" data-odsek="${k}" aria-selected="${k === sek}">${t}</button>`).join("")}</div>` : "";
  let body = "";
  if(sek === "gorev"){
    const row = (id) => { const d = OD_GOREV.find(x => x.id === id); if(!d) return ""; const v = Math.min(d.n, odGorevSay(g, q, id)), ok = !!q.ok[id];
      return `<div class="od-g${ok ? " ok" : ""}"><span class="od-ck" aria-hidden="true">${ok ? I_CHECK : ""}</span><span class="od-gt">${d.t}</span><span class="od-gv">${ok ? "+" + OD_GOREV_ISIK : v + "/" + d.n}</span></div>`; };
    const nOk = q.ids.filter(id => q.ok[id]).length;
    const hed = g.hedef ? (() => { const h = g.hedef, v = odHedefIlerle(g), p = Math.round(100 * v / Math.max(1, h.n)); return `<div class="od-box od-hedef${h.ok ? " ok" : ""}"><div class="od-h">Aile hedefi</div><div class="od-ht">${escHTML(h.txt)}</div><div class="od-bar"><i style="width:${h.ok ? 100 : p}%"></i></div><div class="od-hs">${h.ok ? "Ulaştın! 🎉" : `${v}/${h.n} ${OD_HEDEF_TUR[h.tur][0]}${OD_HEDEF_TUR[h.tur][1] ? " · " + OD_HEDEF_TUR[h.tur][1] : ""}`}</div></div>`; })() : "";
    body = `<div class="od-cols"><div class="od-box"><div class="od-h">Bu haftanın görevleri <b>${nOk}/3</b></div>${q.ids.map(row).join("")}<div class="od-bonus${q.all ? " ok" : ""}">${q.all ? `Üçü de tamam! +${OD_HEPSI_ISIK} ışık kazandın` : `Üçü de bitince +${OD_HEPSI_ISIK} ışık`}</div></div>
      <div class="od-side">${hed}<div class="od-box od-parlak"><div class="od-h"><span class="od-pi" aria-hidden="true">${GAME_STAR_SVG(true)}</span>Parlak yıldız <b>${odParlakSay()}</b></div><div class="od-s">Üç yıldızlı bir durakta rekorunu geçince yıldızların parlar.</div></div>
      <button type="button" class="od-belge" id="odBelgeBtn">Başarı belgem</button></div></div>`;
  } else { try{ body = (window.__odSekmeCiz || {})[sek] ? window.__odSekmeCiz[sek](g) : ""; }catch(e){ body = ""; } }
  el.innerHTML = `<div class="pl-card cl-card od-card" role="dialog" aria-modal="true" aria-labelledby="odTitle"><div class="pl-title od-title" id="odTitle">Ödüller</div>
    <div class="od-pills"><span class="od-pill">${I_SPARK}<b>${g.light || 0}</b> ışık</span><span class="od-pill od-kese" title="Mağazada harcanabilir; toplam ışık azalmaz"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7h8l-1.5-3h-5z" fill="#C98A2B"/><path d="M6 9c-2 3-2 11 6 11s8-8 6-11z" fill="#E8A93A" stroke="#B57716" stroke-width="1.2"/><path d="M9 9h6" stroke="#B57716" stroke-width="1.4"/></svg><b>${odKese(g)}</b> kese</span></div>
    ${tabs}<div class="od-body">${body}</div><button type="button" class="cl-x od-x" aria-label="Kapat">✕</button></div>`; }

/* Zihni'den kart: haritada, oyunu engellemeden */
function odKartGoster(){ try{ if(gameMode) return; const sc = document.getElementById("islandScreen"); if(!sc || sc.style.display === "none") return; const g = gxGet(); if(!(g.kartQ || []).length || document.getElementById("odKart")) return;
  const k = g.kartQ.shift(); g.kartQ.length ? 0 : delete g.kartQ; gxSave(g);
  const c = document.createElement("div"); c.id = "odKart"; c.setAttribute("role", "status"); c.innerHTML = `<div class="ok-z">${zihniSVG("cheer")}</div><div class="ok-t"><div class="ok-h">${escHTML(mascotName())}'den kart</div><div class="ok-m">${escHTML(k.t)}</div></div><button type="button" class="ok-x" aria-label="Kapat">✕</button>`;
  document.body.appendChild(c); requestAnimationFrame(() => c.classList.add("on")); try{ sfx("star"); }catch(e){} setTimeout(() => { try{ speakText(k.s || k.t); }catch(e){} }, 350);
  const kapat = () => { c.classList.remove("on"); setTimeout(() => { c.remove(); setTimeout(odKartGoster, 400); }, 300); };
  c.onclick = kapat; setTimeout(() => { if(c.isConnected) kapat(); }, 9000); }catch(e){} }
(function odKartSarmala(){ try{ const M0 = gxRenderMapExtras; gxRenderMapExtras = function(){ const r = M0.apply(this, arguments); setTimeout(odKartGoster, 700); return r; }; }catch(e){} })();
document.addEventListener("visibilitychange", () => { const c = document.getElementById("odKart"); if(c && document.hidden) c.remove(); });

/* Başarı belgesi (yazdırılabilir) */
function odBelge(ad){ try{ const d = gxAll()[ad] || {}; const g = Object.assign({ light:0, routes:0, weekGoals:0, cnt:{} }, d);
  let yildiz = 0, adalar = 0; try{ const P = currentPlayerName; currentPlayerName = ad; yildiz = gameTotalStars(); adalar = GAME_ISLANDS.filter(i => !i.legacy && !i.special && gameIslandStarInfo(i).got > 0).length; currentPlayerName = P; }catch(e){}
  const parlak = (g.cnt || {}).shine || 0, tarih = new Date().toLocaleDateString("tr-TR", { day:"numeric", month:"long", year:"numeric" });
  let el = document.getElementById("zaBelge"); if(!el){ el = document.createElement("div"); el.id = "zaBelge"; document.body.appendChild(el); }
  const kal = [[yildiz, "yıldız"], [g.light || 0, "ışık"], [g.routes || 0, "rota"], [adalar, "ada"], [g.weekGoals || 0, "4 günlük hafta"], [parlak, "parlak yıldız"]].filter(x => x[0] > 0);
  el.innerHTML = `<div class="zb-k"><div class="zb-s"><div class="zb-z">${(() => { try{ const p = zihniPose("cheer"); return p ? `<img src="${p.u}" alt="">` : ""; }catch(e){ return ""; } })()}</div>
    <div class="zb-u">Zihin Atölyesi</div><h1>Başarı Belgesi</h1><div class="zb-ad">${escHTML(ad)}</div>
    <div class="zb-m">Zihin Adaları'nda gösterdiği emek ve başarılar için bu belgeyi almaya hak kazanmıştır.</div>
    <div class="zb-l">${kal.map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join("")}</div><div class="zb-t">${tarih}</div></div>
    <div class="zb-btn"><button type="button" class="fam-cta" id="zbPrint">Yazdır</button><button type="button" class="fam-cta ghost" id="zbClose">Kapat</button></div></div>`;
  el.style.display = "flex"; document.getElementById("zbClose").onclick = () => { el.style.display = "none"; }; document.getElementById("zbPrint").onclick = () => { try{ window.print(); }catch(e){} }; }catch(e){ console.error(e); } }

/* Bu hafta (aile): oyun ödülleri, ödül hedefi, belge */
(function odHaftaSarmala(){ try{ const W0 = showWeek; showWeek = function(){ const r = W0.apply(this, arguments); try{ odHaftaKart(); }catch(e){ console.error(e); } return r; }; }catch(e){} })();
function odGAd(ad){ const d = gxAll()[ad] || {}; return Object.assign({ light:0, lightIsl:{}, owned:[], worn:{}, routes:0, weeks:{}, weekGoals:0, screen:{}, extra:{}, warned:{} }, d); }
function odGKaydet(ad, g){ const d = gxAll(); d[ad] = g; try{ localStorage.setItem(GX_KEY, JSON.stringify(d)); }catch(e){} }
function odHaftaKart(){ const w = document.getElementById("weekWrap"); if(!w) return; const ad = famProfile(); const old = document.getElementById("odHafta"); if(old) old.remove();
  const g = odGAd(ad), q = odGorevler(g, ad), nOk = q.ids.filter(id => q.ok[id]).length; const P = currentPlayerName; let v = 0; try{ currentPlayerName = ad; v = odHedefIlerle(g) || 0; }catch(e){} finally{ currentPlayerName = P; }
  const h = g.hedef;
  const form = `<div class="od-hf"><input id="odHTxt" maxlength="40" placeholder="Ödül (ör. Parka gideriz)" autocomplete="off"><div class="od-hr"><select id="odHTur" aria-label="Hedef türü"><option value="gun">Bu hafta … gün oyna</option><option value="isik">… ışık kazan</option><option value="yildiz">… yıldız kazan</option></select><select id="odHN" aria-label="Hedef sayısı"></select></div><button type="button" class="fam-cta" id="odHKaydet">Hedefi kur</button></div>`;
  const durum = h ? `<div class="od-ht">${escHTML(h.txt)}</div><div class="od-bar"><i style="width:${h.ok ? 100 : Math.round(100 * v / Math.max(1, h.n))}%"></i></div><div class="od-hs">${h.ok ? "Ulaşıldı ✓ — ödülü verme zamanı!" : `${v}/${h.n} ${OD_HEDEF_TUR[h.tur][0]}${OD_HEDEF_TUR[h.tur][1] ? " · " + OD_HEDEF_TUR[h.tur][1] : ""}`}</div><button type="button" class="fam-cta ghost od-hsil" id="odHSil">${h.ok ? "Yeni hedef kur" : "Hedefi kaldır"}</button>` : form;
  const c = document.createElement("div"); c.id = "odHafta"; c.className = "fam-card";
  c.innerHTML = `<div style="font-size:15px;font-weight:900;margin-bottom:8px">Oyun ödülleri</div>
    <div class="fam-stats"><div class="fam-stat"><b>${g.light || 0}</b><span>ışık</span></div><div class="fam-stat"><b>${nOk}/3</b><span>haftalık görev</span></div><div class="fam-stat"><b>${(g.cnt || {}).shine || 0}</b><span>parlak yıldız</span></div></div>
    <div style="font-size:15px;font-weight:900;margin:14px 0 6px">Ödül hedefi</div><div class="fam-sub" style="font-weight:600;line-height:1.45;margin-bottom:8px">Çocuğunuzla birlikte gerçek bir ödül belirleyin; ilerlemeyi Zihin Adaları'ndaki Ödüller'de görür.</div>${durum}
    <button type="button" class="fam-cta ghost" id="odBelgeAile" style="margin-top:12px">Başarı belgesi</button>`;
  const k = w.querySelector(".wk-kiyas"); w.insertBefore(c, k || null);
  const nSel = () => { const s = document.getElementById("odHN"), t = document.getElementById("odHTur"); if(!s || !t) return; const L = t.value === "gun" ? [2, 3, 4, 5, 6, 7] : t.value === "isik" ? [20, 40, 60, 100, 150] : [3, 5, 10, 15, 20]; s.innerHTML = L.map(n => `<option value="${n}"${n === (t.value === "gun" ? 4 : L[1]) ? " selected" : ""}>${n}</option>`).join(""); };
  nSel(); const t = document.getElementById("odHTur"); if(t) t.onchange = nSel;
  const kb = document.getElementById("odHKaydet"); if(kb) kb.onclick = () => { const txt = (document.getElementById("odHTxt").value || "").replace(/[<>]/g, "").trim().slice(0, 40); if(!txt){ showLevelFlash("Ödülü yazın (ör. Parka gideriz)", "down"); return; }
    const tur = document.getElementById("odHTur").value, n = +document.getElementById("odHN").value, g2 = odGAd(ad); let base = 0;
    if(tur === "isik") base = g2.light || 0; else if(tur === "yildiz"){ const P2 = currentPlayerName; try{ currentPlayerName = ad; base = gameTotalStars(); }catch(e){} finally{ currentPlayerName = P2; } }
    g2.hedef = { txt, tur, n, base, wk: weekKey(), t: todayKey() }; odGKaydet(ad, g2); showLevelFlash("Hedef kuruldu ✓", "levelup"); odHaftaKart(); };
  const sb = document.getElementById("odHSil"); if(sb) sb.onclick = () => { const g2 = odGAd(ad); delete g2.hedef; odGKaydet(ad, g2); odHaftaKart(); };
  const bb = document.getElementById("odBelgeAile"); if(bb) bb.onclick = () => odBelge(ad); }
/* Görselli ödüller (rozet, albüm, arkadaşlar, mağaza): ODUL_IMG paketi (zihin-gorsel-10.js) gelince açılır. İlk açılışta o güne kadar hak edilenler sessizce verilir; sonrakiler oyun sonunda satır ve kartla duyurulur */
const OD_STK = [
  { id:"rota",   nm:"İlk rota",        need:"İlk rotanı bitir",                     ok:(g) => (g.routes || 0) >= 1 },
  { id:"alev",   nm:"Seri",            need:"Bir haftada 4 gün oyna",               ok:(g) => (g.weekGoals || 0) >= 1 },
  { id:"takvim", nm:"Haftalık görev",  need:"Bir haftanın üç görevini bitir",       ok:(g) => ((g.cnt || {}).wqAll || 0) >= 1 },
  { id:"roket",  nm:"Roket",           need:"5 kez kendini geç",                    ok:(g) => ((g.cnt || {}).faster || 0) >= 5 },
  { id:"ampul",  nm:"Ampul",           need:"10 durağı ipucusuz başar",             ok:(g) => ((g.cnt || {}).nohint || 0) >= 10 },
  { id:"kupa",   nm:"Usta Durağı",     need:"Usta Adası'nda bir durak bitir",       ok:(g) => ((g.cnt || {}).usta || 0) >= 1 },
  { id:"isik",   nm:"Işık topu",       need:"100 ışık topla",                       ok:(g) => (g.light || 0) >= 100 },
  { id:"dunya",  nm:"Bütün adalar",    need:"Bütün adalarda yıldız kazan",          ok:() => GAME_ISLANDS.filter(i => !i.legacy && !i.special).every(i => gameIslandStarInfo(i).got > 0) }
];
const OD_ARK = [
  { id:"kaplumbaga", nm:"Tosbik",  tur:"kaplumbağa", need:"15 yıldız topla",          ok:() => gameTotalStars() >= 15 },
  { id:"yengec",     nm:"Kıskaç",  tur:"yengeç",     need:"3 rota bitir",             ok:(g) => (g.routes || 0) >= 3 },
  { id:"denizati",   nm:"Dalga",   tur:"denizatı",   need:"İki hafta 4'er gün oyna",  ok:(g) => (g.weekGoals || 0) >= 2 },
  { id:"yunus",      nm:"Zıpzıp",  tur:"yunus",      need:"40 yıldız topla",          ok:() => gameTotalStars() >= 40 },
  { id:"balina",     nm:"Pufi",    tur:"balina",     need:"300 ışık topla",           ok:(g) => (g.light || 0) >= 300 }
];
const OD_MAGAZA = [ { id:"yildiz", nm:"Deniz yıldızı", fiyat:30 }, { id:"palmiye", nm:"Palmiye", fiyat:45 }, { id:"ucurtma", nm:"Uçurtma", fiyat:60 }, { id:"gemi", nm:"Yelkenli", fiyat:80 }, { id:"balon", nm:"Sıcak hava balonu", fiyat:100 } ];
const OD_ROZET = ["bronz", "gumus", "altin"], OD_ROZET_AD = { bronz:"bronz", gumus:"gümüş", altin:"altın" };
function odImg(k, id){ try{ const a = (typeof ODUL_IMG !== "undefined" && ODUL_IMG[k]) ? ODUL_IMG[k][id] : null; return a ? (a.u || a) : null; }catch(e){ return null; } }
function odRozetSev(isl){ const s = gameIslandStarInfo(isl); if(!s.total) return -1; const r = s.got / s.total; return r >= 1 ? 2 : r >= 2 / 3 ? 1 : r >= 1 / 3 ? 0 : -1; }
function odRozetAdalar(){ return GAME_ISLANDS.filter(i => !i.legacy && !i.special); }
function odKazan(g, add){ const sessiz = !g.odInit; g.stk = g.stk || {}; g.ark = g.ark || {}; g.roz = g.roz || {};
  if(odSekmeVar("album")){ OD_STK.forEach(s => { if(!g.stk[s.id] && s.ok(g)){ g.stk[s.id] = todayKey(); if(!sessiz){ add.push({ k:"stk", t:`Albüme yeni çıkartma: ${s.nm}` }); } } });
    odRozetAdalar().forEach(i => { const k = "isl_" + i.id; if(!g.stk[k] && odRozetSev(i) === 2){ g.stk[k] = todayKey(); if(!sessiz) add.push({ k:"stk", t:`Albüme yeni çıkartma: ${i.name}` }); } }); }
  if(odSekmeVar("arkadas")){ OD_ARK.forEach(a => { if(!g.ark[a.id] && a.ok(g)){ g.ark[a.id] = todayKey(); if(!sessiz){ add.push({ k:"ark", t:`Yeni arkadaş: ${a.nm} (${a.tur})!` }); odKart(g, `Yeni bir arkadaşım var: ${a.nm}! Bizimle adalarda dolaşacak.`); } } }); }
  if(odSekmeVar("rozet")){ odRozetAdalar().forEach(i => { const v = odRozetSev(i), o = g.roz[i.id] == null ? -1 : g.roz[i.id]; if(v > o){ g.roz[i.id] = v; if(!sessiz){ add.push({ k:"roz", t:`${i.name}: ${OD_ROZET_AD[OD_ROZET[v]]} rozet!` }); if(v === 2) odKart(g, `${i.name}'nın altın rozetini kazandın!`); } } }); }
  if(odSekmeVar("album") || odSekmeVar("arkadas") || odSekmeVar("rozet")) g.odInit = g.odInit || todayKey(); }
window.__odEk = (window.__odEk || []).concat([(g, exId, islId, info, add) => odKazan(g, add)]);
window.__odSekmeCiz = {
  rozet(g){ const L = odRozetAdalar(); return `<div class="od-s" style="margin-bottom:8px">Bir adanın yıldızlarının üçte birini toplayınca bronz, üçte ikisini toplayınca gümüş, hepsini toplayınca altın rozet.</div><div class="od-grid">${L.map(i => { const v = odRozetSev(i), s = gameIslandStarInfo(i), img = v >= 0 ? odImg("rozet", OD_ROZET[v]) : null, ic = gimg("isl_" + i.id);
      return `<div class="od-it${v < 0 ? " kilit" : ""}"><span class="od-roz">${img ? `<img src="${img}" alt="">` : `<span class="od-bos"></span>`}${ic ? `<img class="od-roz-ic" src="${ic}" alt="">` : ""}</span><b>${escHTML(i.name.replace(/ Adası$/, ""))}</b><small>${v >= 0 ? OD_ROZET_AD[OD_ROZET[v]] : `${s.got}/${s.total} yıldız`}</small></div>`; }).join("")}</div>`; },
  album(g){ const st = g.stk || {}; const A = OD_STK.map(s => ({ id:s.id, nm:s.nm, need:s.need, img: odImg("stk", s.id) })).concat(odRozetAdalar().map(i => ({ id:"isl_" + i.id, nm:i.name.replace(/ Adası$/, ""), need:`${i.name}'nın bütün yıldızları`, img: gimg("isl_" + i.id), ada:true })));
    const n = A.filter(a => st[a.id]).length; return `<div class="od-h">Çıkartma albümü <b>${n}/${A.length}</b></div><div class="od-grid od-stk">${A.map(a => st[a.id] ? `<div class="od-it ok"><span class="od-st${a.ada ? " ada" : ""}"><img src="${a.img}" alt=""></span><b>${escHTML(a.nm)}</b></div>` : `<div class="od-it kilit"><span class="od-st bos">?</span><small>${escHTML(a.need)}</small></div>`).join("")}</div>`; },
  arkadas(g){ const k = g.ark || {}; return `<div class="od-s" style="margin-bottom:8px">${escHTML(mascotName())}'nin arkadaşları. Kazandıkların haritada yanında durur.</div><div class="od-grid od-ark">${OD_ARK.map(a => `<div class="od-it${k[a.id] ? " ok" : " kilit"}"><span class="od-ak">${odImg("arkadas", a.id) ? `<img src="${odImg("arkadas", a.id)}" alt="">` : ""}</span><b>${k[a.id] ? escHTML(a.nm) : "?"}</b><small>${k[a.id] ? a.tur : escHTML(a.need)}</small></div>`).join("")}</div>`; },
  magaza(g){ const m = g.mg || {}, kese = odKese(g); return `<div class="od-s" style="margin-bottom:8px">Keseden harcarsın; toplam ışığın azalmaz. Aldıkların haritayı süsler.</div><div class="od-grid od-mg">${OD_MAGAZA.map(x => { const al = !!m[x.id], yet = kese >= x.fiyat;
      return `<div class="od-it${al ? " ok" : ""}"><span class="od-ak">${odImg("magaza", x.id) ? `<img src="${odImg("magaza", x.id)}" alt="">` : ""}</span><b>${x.nm}</b>${al ? `<small>Haritada ✓</small>` : `<button type="button" class="od-al${yet ? "" : " az"}" data-odal="${x.id}">${I_SPARK}${x.fiyat}</button>`}</div>`; }).join("")}</div>`; }
};
window.__odTik = (window.__odTik || []).concat([(e) => { const b = e.target.closest("[data-odal]"); if(!b) return false; const x = OD_MAGAZA.find(y => y.id === b.dataset.odal), g = gxGet(); if(!x) return true;
  if((g.mg || {})[x.id]) return true; if(odKese(g) < x.fiyat){ showLevelFlashGame(`Kesede ${odKese(g)} ışık var; ${x.nm} için ${x.fiyat} gerekir.`); return true; }
  g.mg = g.mg || {}; g.mg[x.id] = todayKey(); g.spent = (g.spent || 0) + x.fiyat; gxSave(g); try{ sfx("solved"); }catch(e){} showLevelFlashGame(`${x.nm} haritaya kondu!`); odCiz("magaza"); try{ odHaritaSus(); }catch(e){} return true; }]);
/* KURAL (ödül dolabı eşyaları ve ada süsleri, 2026-12-06; kullanıcının gönderdiği resimler): dolaba yedi yeni eşya (toplam ışıkla açılır: sihirbaz şapkası 120, kulaklık 160, kalp gözlük 200, kabuk kolye 250, korsan şapkası 300, kahraman maskesi 400, kelebek kanatları 500); her ada 50 ışıkta martılar, 75'te köprü, 100'de ev ile büyür. Resim paketi gelmeden eşya listede görünmez ve açılmaz */
[ { id:"wizard", slot:"head", nm:"Sihirbaz şapkası", at:120 }, { id:"headphones", slot:"head", nm:"Kulaklık", at:160 }, { id:"heartglasses", slot:"face", nm:"Kalp gözlük", at:200 }, { id:"shells", slot:"neck", nm:"Kabuk kolye", at:250 },
  { id:"pirate", slot:"head", nm:"Korsan şapkası", at:300 }, { id:"mask", slot:"face", nm:"Kahraman maskesi", at:400 }, { id:"wings", slot:"back", nm:"Kelebek kanatları", at:500 } ].forEach(a => { if(!ACCS.some(x => x.id === a.id)) ACCS.push({ id:a.id, slot:a.slot, nm:a.nm, need:`${a.at} ışık topla`, odul:true, ok:(g) => (g.light || 0) >= a.at && !!odImg("acc", a.id) }); });
[ ["martilar", 50, "martılar geldi"], ["kopru", 75, "köprü kuruldu"], ["ev", 100, "ev yapıldı"] ].forEach(([id, at, nm]) => { if(GROW.some(x => x.at === at)) return; GROW.push({ at, nm, odul:id }); GROW_SVG.push({ toString(){ const u = odImg("grow", id); return u ? `<img src="${u}" alt="">` : ""; } }); });
(function odGrowSinir(){ try{ const G0 = gxIslGrowth; gxIslGrowth = function(islId){ const n = G0(islId); let k = 0; while(k < n && (!GROW[k].odul || odImg("grow", GROW[k].odul))) k++; return k; }; }catch(e){} })();   /* resmi gelmemiş süs sayılmaz */
/* KURAL (haritada arkadaşlar ve mağaza süsleri, 2026-12-06; kullanıcının gönderdiği resimler): kazanılan arkadaşlardan son ikisi haritada Zihni'nin yanında durur; mağazadan alınan süsler (deniz yıldızı, palmiye, uçurtma, yelkenli, balon) haritada adaların boş yanında durur; süsler dokunmayı engellemez, ada kartlarının ve etiketlerin üstüne binmez */
function odHaritaSus(){ try{ const map = document.getElementById("islandMap"); if(!map) return; map.querySelectorAll(".od-sus").forEach(e => e.remove()); if(!(currentPlayerName || "").trim()) return; const g = gxGet();
  const ms = map.querySelector(".isl-mascot"), ark = OD_ARK.filter(a => (g.ark || {})[a.id] && odImg("arkadas", a.id)).slice(-2), mw = map.clientWidth || map.scrollWidth;
  if(ms && ark.length){ ms.insertAdjacentHTML("beforeend", `<span class="od-sus od-ark-m" aria-hidden="true">${ark.map(a => `<img src="${odImg("arkadas", a.id)}" alt="">`).join("")}</span>`); }
  const al = OD_MAGAZA.filter(x => (g.mg || {})[x.id] && odImg("magaza", x.id)); if(!al.length || map.classList.contains("lag-open")) return;
  const isl = [...map.querySelectorAll(".isl-island")], ls = islYatay(), mh = map.clientHeight || map.scrollHeight, S = 60;
  const engel = [...map.querySelectorAll(".isl-island, .isl-mascot, .isl-section")].map(e => ({ l: e.offsetLeft, t: e.offsetTop, r: e.offsetLeft + e.offsetWidth, b: e.offsetTop + e.offsetHeight }));
  const ust = Math.min(...isl.map(e => e.offsetTop)); const bos = (L, T) => L >= 0 && T >= 0 && L + S <= mw && (!ls || T + S <= mh) && !engel.some(q => L < q.r - 4 && q.l < L + S - 4 && T < q.b - 4 && q.t < T + S - 4);
  let k0 = 1; al.forEach(x => { for(let k = k0; k < isl.length; k++){ const b = isl[k]; const ad = ls ? (b.offsetTop <= ust + 20 ? [[b.offsetLeft + 36, b.offsetTop + b.offsetHeight + 4], [b.offsetLeft + 4, b.offsetTop + b.offsetHeight + 4]] : [])   /* yatayda yukarıdaki adaların altı boş */
      : (b.offsetLeft + b.offsetWidth / 2 < mw / 2 ? [[b.offsetLeft + b.offsetWidth + 16, b.offsetTop + 24], [mw - S - 10, b.offsetTop + 40]] : [[b.offsetLeft - S - 16, b.offsetTop + 24], [10, b.offsetTop + 40]]);
      const yer = ad.find(([L, T]) => bos(L, T)); if(yer){ map.insertAdjacentHTML("beforeend", `<img class="od-sus od-mg-m" src="${odImg("magaza", x.id)}" alt="" aria-hidden="true" style="left:${Math.round(yer[0])}px;top:${Math.round(yer[1])}px">`); engel.push({ l: yer[0], t: yer[1], r: yer[0] + S, b: yer[1] + S }); k0 = k + 2; return; } } });
}catch(e){} }
(function odHaritaSarmala(){ try{ const S0 = showIslandMap; showIslandMap = function(){ const r = S0.apply(this, arguments); try{ odHaritaSus(); }catch(e){} return r; }; }catch(e){} })();
