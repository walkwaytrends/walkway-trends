/* Walkway Trends — front-end behaviour
   - Renders look rails from assets/embeds-live.json as official
     Instagram /embed/ iframes, mounted lazily as cards approach the
     viewport, ordered Men, Women, Men, Women… within each city
   - Gender toggle filtering
   - This Week's Count: tabbed panels (All Cities + per city) rendered
     from the real counted data in data.js
   - Like buttons: local state + POST/GET /api/like with graceful fallback */
"use strict";

/* ---------- likes ---------- */
const LikeStore = (() => {
  const TOKEN_KEY = "wt_visitor_token";
  const LIKED_KEY = "wt_liked";
  const DELTA_KEY = "wt_like_deltas";
  let token = localStorage.getItem(TOKEN_KEY);
  if(!token){
    token = "v-" + Math.random().toString(36).slice(2) + Date.now().toString(36);
    localStorage.setItem(TOKEN_KEY, token);
    document.cookie = "wt_visitor=" + token + "; path=/; max-age=31536000; SameSite=Lax";
  }
  const liked = new Set(JSON.parse(localStorage.getItem(LIKED_KEY) || "[]"));
  const deltas = JSON.parse(localStorage.getItem(DELTA_KEY) || "{}");
  const apiCounts = {}; /* filled from GET /api/like when available */

  function save(){
    localStorage.setItem(LIKED_KEY, JSON.stringify([...liked]));
    localStorage.setItem(DELTA_KEY, JSON.stringify(deltas));
  }
  function count(id, base){
    if(id in apiCounts) return apiCounts[id];
    return base + (deltas[id] || 0);
  }
  function isLiked(id){ return liked.has(id); }
  async function sync(ids){
    try{
      const r = await fetch("/api/like?ids=" + encodeURIComponent(ids.join(",")), { headers:{ "Accept":"application/json" } });
      if(!r.ok) return;
      const data = await r.json();
      if(data && data.counts) Object.assign(apiCounts, data.counts);
    }catch(e){ /* API not deployed yet — local counts only */ }
  }
  async function toggle(id, base){
    const nowLiked = !liked.has(id);
    if(nowLiked){ liked.add(id); deltas[id] = (deltas[id]||0) + 1; }
    else { liked.delete(id); deltas[id] = (deltas[id]||0) - 1; }
    save();
    try{
      const r = await fetch("/api/like", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ id:id, liked:nowLiked, token:token }),
      });
      if(r.ok){
        const data = await r.json();
        if(data && typeof data.count === "number") apiCounts[id] = data.count;
      }
    }catch(e){ /* offline / not deployed — local state already updated */ }
    return count(id, base);
  }
  return { count, isLiked, toggle, sync, token };
})();

function likeButtonHTML(look){
  const c = LikeStore.count(look.id, look.likes);
  const likedCls = LikeStore.isLiked(look.id) ? " liked" : "";
  return '<button class="like-btn' + likedCls + '" data-like="' + look.id + '" data-base="' + look.likes + '" aria-pressed="' + LikeStore.isLiked(look.id) + '">' +
    '<span class="heart">♥</span><span class="like-count">' + c + '</span></button>';
}
function bindLikes(root){
  root.querySelectorAll("[data-like]").forEach(btn => {
    if(btn.dataset.bound) return;
    btn.dataset.bound = "1";
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-like");
      const base = parseInt(btn.getAttribute("data-base"), 10) || 0;
      const c = await LikeStore.toggle(id, base);
      btn.querySelector(".like-count").textContent = c;
      btn.classList.toggle("liked", LikeStore.isLiked(id));
      btn.setAttribute("aria-pressed", LikeStore.isLiked(id));
    });
  });
}
function syncLikeCounts(){
  const ids = [];
  document.querySelectorAll("[data-like]").forEach(b => ids.push(b.getAttribute("data-like")));
  if(!ids.length) return;
  LikeStore.sync(ids).then(() => {
    document.querySelectorAll("[data-like]").forEach(btn => {
      const base = parseInt(btn.getAttribute("data-base"), 10) || 0;
      btn.querySelector(".like-count").textContent = LikeStore.count(btn.getAttribute("data-like"), base);
    });
  });
}

/* ---------- helpers ---------- */
function esc(s){
  return String(s == null ? "" : s).replace(/[&<>"']/g, ch => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[ch]));
}

/* ---------- Instagram embeds (official /embed/ iframes) ---------- */
function igShortcode(url){
  const m = String(url || "").match(/instagram\.com\/(?:p|reel)\/([A-Za-z0-9_-]+)/);
  return m ? m[1] : null;
}
/* Embeds load in stages as cards approach the viewport, so a page
   with 100 posts never fires 100 iframe loads at once. A card that
   enters the approach zone (rootMargin, vertical AND horizontal so
   rail cards pre-load as they near the visible strip) joins a queue;
   at most EMBED_MAX_ACTIVE iframes load concurrently, in the order
   the cards approached. Until an iframe has actually loaded, its slot
   shows a placeholder (source account + loading indicator) instead
   of a blank white box — see .embed-ph in style.css. A timeout
   releases the queue slot even if an iframe never fires load, so the
   queue can never stall. */
let embedObserver = null;
const embedQueue = [];
let embedActive = 0;
const EMBED_MAX_ACTIVE = 3;
const EMBED_LOAD_TIMEOUT = 20000;
function mountEmbed(slot){
  if(slot.getAttribute("data-mounted")) return;
  slot.setAttribute("data-mounted", "1");
  const f = document.createElement("iframe");
  f.src = slot.getAttribute("data-src");
  f.title = "Instagram post";
  f.loading = "lazy";
  f.setAttribute("allowtransparency", "true");
  f.setAttribute("frameborder", "0");
  f.setAttribute("scrolling", "no");
  let settled = false;
  const done = () => {
    if(settled) return;
    settled = true;
    embedActive--;
    pumpEmbedQueue();
  };
  f.addEventListener("load", () => {
    slot.classList.add("is-loaded");
    const ph = slot.querySelector(".embed-ph");
    if(ph) ph.remove();
    done();
  });
  setTimeout(done, EMBED_LOAD_TIMEOUT);
  slot.appendChild(f);
}
function pumpEmbedQueue(){
  while(embedActive < EMBED_MAX_ACTIVE && embedQueue.length){
    const slot = embedQueue.shift();
    if(slot.getAttribute("data-mounted")) continue;
    embedActive++;
    mountEmbed(slot);
  }
}
function queueEmbed(slot){
  if(slot.getAttribute("data-mounted") || slot._wtQueued) return;
  slot._wtQueued = true;
  embedQueue.push(slot);
  pumpEmbedQueue();
}
function observeEmbeds(root){
  const slots = (root || document).querySelectorAll(".embed-slot[data-src]:not([data-mounted])");
  if(!("IntersectionObserver" in window)){ slots.forEach(queueEmbed); return; }
  if(!embedObserver){
    embedObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if(e.isIntersecting){ queueEmbed(e.target); embedObserver.unobserve(e.target); }
      });
    }, { rootMargin: "500px 700px" });
  }
  slots.forEach(s => embedObserver.observe(s));
}
function embedSlotHTML(code, account){
  const ph = '<div class="embed-ph" aria-hidden="true">' +
    (account ? '<span class="embed-ph-name">' + esc(account) + '</span>' : '') +
    '<span class="embed-ph-msg">Loading Instagram post</span>' +
    '<span class="embed-ph-bar"><i></i></span></div>';
  return '<div class="embed-slot" data-src="https://www.instagram.com/p/' + code + '/embed/">' + ph + '</div>';
}
function embedCardHTML(post){
  const code = igShortcode(post.url);
  if(!code) return "";
  const gender = post.gender === "men" ? "Men" : "Women";
  const like = { id: "ig-" + code, likes: 0 };
  return '<article class="card card-embed" data-gender="' + gender + '">' +
    '<div class="card-media embed-media"><span class="badge badge-snap">Snap</span>' +
      embedSlotHTML(code, post.account) + '</div>' +
    '<div class="card-body"><p class="card-items"><span class="card-area">' + esc(post.area) + '</span>' + (post.outfit ? ' · ' + esc(post.outfit) : '') + '</p>' +
      '<div class="card-meta"><a class="card-src" href="' + esc(post.url) + '" target="_blank" rel="noopener">' + esc(post.account) + '</a><span>' + gender + '</span></div>' +
      likeButtonHTML(like) +
    '</div></article>';
}
/* All view order rule: Men, Women, Men, Women… within each city. */
function alternateGenders(list){
  const men = list.filter(p => p.gender === "men");
  const women = list.filter(p => p.gender !== "men");
  const out = [];
  const n = Math.max(men.length, women.length);
  for(let i = 0; i < n; i++){
    if(men[i]) out.push(men[i]);
    if(women[i]) out.push(women[i]);
  }
  return out;
}
function renderRealRails(posts){
  const byCity = {};
  (posts || []).forEach(p => { (byCity[p.city] = byCity[p.city] || []).push(p); });
  document.querySelectorAll("[data-rail]").forEach(rail => {
    const list = alternateGenders(byCity[rail.getAttribute("data-rail")] || []);
    rail.innerHTML = list.map(embedCardHTML).join("");
  });
  afterRailsRender();
}
function afterRailsRender(){
  bindLikes(document);
  applyGenderFilter(currentGender);
  syncLikeCounts();
  observeEmbeds(document);
  initRailGuides();
}

/* ---------- rail scroll guides (Swipe hint + progress bar) ----------
   Format adopted from the mockup (owner decision): directly under
   each photo rail, at the bottom-left, a small grey "Swipe →" hint,
   and directly beneath it a thin progress bar. The bar's fill is the
   visible fraction of the rail and slides as the rail scrolls, ending
   flush right at the end of the rail. When a rail does not overflow
   (nothing to swipe), hint and bar are hidden.
   PC support (owner decision): the same guide row carries ‹ ›
   buttons at its right end. They sit outside the Instagram iframes,
   so a mouse click always reaches them (clicks and wheel events over
   a card are swallowed by the cross-origin iframe). A plain mouse
   wheel over the rail's non-iframe parts is also converted to
   horizontal scrolling — but only until the rail reaches its end in
   that direction; past the end the wheel returns to scrolling the
   page, so vertical page navigation is never trapped. Shift+wheel
   keeps its native horizontal behaviour. */
function updateRailGuide(rail){
  const g = rail._wtGuide;
  if(!g) return;
  const max = rail.scrollWidth - rail.clientWidth;
  if(max <= 0 || !rail.children.length){
    g.wrap.style.display = "none";
    return;
  }
  g.wrap.style.display = "";
  const ratio = rail.clientWidth / rail.scrollWidth;
  const progress = Math.min(1, Math.max(0, rail.scrollLeft / max));
  g.fill.style.width = (ratio * 100) + "%";
  g.fill.style.transform = "translateX(" + (progress * (1 - ratio) / ratio * 100) + "%)";
  if(g.prevBtn) g.prevBtn.disabled = rail.scrollLeft <= 0;
  if(g.nextBtn) g.nextBtn.disabled = rail.scrollLeft >= max - 1;
}
function scrollRailBy(rail, dir){
  const step = Math.max(120, Math.round(rail.clientWidth * 0.8));
  rail.scrollBy({ left: dir * step, behavior: "smooth" });
}
function onRailWheel(rail, e){
  if(e.shiftKey) return; /* Shift+wheel: native horizontal scroll */
  if(Math.abs(e.deltaX || 0) > Math.abs(e.deltaY || 0)) return; /* trackpad horizontal: native */
  let delta = e.deltaY || 0;
  if(!delta) return;
  if(e.deltaMode === 1) delta *= 16; /* lines -> px */
  else if(e.deltaMode === 2) delta *= rail.clientWidth; /* pages -> px */
  const max = rail.scrollWidth - rail.clientWidth;
  if(max <= 0) return;
  const next = Math.min(max, Math.max(0, rail.scrollLeft + delta));
  if(next === rail.scrollLeft) return; /* at the end in that direction: let the page scroll */
  e.preventDefault();
  rail.scrollLeft = next;
}
function updateAllRailGuides(){
  document.querySelectorAll(".rail").forEach(updateRailGuide);
}
let railGuideGlobalsBound = false;
function initRailGuides(){
  document.querySelectorAll(".rail").forEach(rail => {
    if(rail._wtGuide){ updateRailGuide(rail); return; }
    const wrap = document.createElement("div");
    wrap.className = "rail-guide";
    const row = document.createElement("div");
    row.className = "rail-guide-row";
    const hint = document.createElement("div");
    hint.className = "rail-hint";
    hint.setAttribute("aria-hidden", "true");
    hint.innerHTML = 'Swipe <span class="rail-hint-arrow">→</span>';
    const nav = document.createElement("div");
    nav.className = "rail-nav";
    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "rail-btn";
    prevBtn.innerHTML = "‹";
    prevBtn.setAttribute("aria-label", "Scroll looks back");
    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "rail-btn";
    nextBtn.innerHTML = "›";
    nextBtn.setAttribute("aria-label", "Scroll looks forward");
    prevBtn.addEventListener("click", () => scrollRailBy(rail, -1));
    nextBtn.addEventListener("click", () => scrollRailBy(rail, 1));
    nav.appendChild(prevBtn);
    nav.appendChild(nextBtn);
    row.appendChild(hint);
    row.appendChild(nav);
    const bar = document.createElement("div");
    bar.className = "rail-progress";
    bar.setAttribute("aria-hidden", "true");
    const fill = document.createElement("i");
    fill.className = "rail-progress-fill";
    bar.appendChild(fill);
    wrap.appendChild(row);
    wrap.appendChild(bar);
    rail.parentNode.insertBefore(wrap, rail.nextSibling);
    rail._wtGuide = { wrap: wrap, fill: fill, prevBtn: prevBtn, nextBtn: nextBtn };
    rail.addEventListener("wheel", e => onRailWheel(rail, e), { passive: false });
    let ticking = false;
    rail.addEventListener("scroll", () => {
      if(ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; updateRailGuide(rail); });
    }, { passive: true });
    updateRailGuide(rail);
  });
  if(!railGuideGlobalsBound){
    railGuideGlobalsBound = true;
    window.addEventListener("resize", updateAllRailGuides);
    window.addEventListener("load", updateAllRailGuides);
  }
}
function loadRealEmbeds(){
  fetch("assets/embeds-live.json", { headers:{ "Accept":"application/json" } })
    .then(r => { if(!r.ok) throw new Error("embeds fetch failed"); return r.json(); })
    .then(posts => { if(Array.isArray(posts) && posts.length) renderRealRails(posts); else updateEmptyNotes(); })
    .catch(e => { updateEmptyNotes(); });
}

/* ---------- gender toggle ---------- */
let currentGender = "All";
function applyGenderFilter(g){
  currentGender = g;
  document.querySelectorAll(".card[data-gender]").forEach(card => {
    card.style.display = (g === "All" || card.getAttribute("data-gender") === g) ? "" : "none";
  });
  updateEmptyNotes();
  updateAllRailGuides();
}
function updateEmptyNotes(){
  document.querySelectorAll("[data-city-section]").forEach(sec => {
    const visible = sec.querySelectorAll('.card:not([style*="none"])').length;
    const note = sec.querySelector(".empty-note");
    if(note) note.classList.toggle("show", visible === 0);
  });
}
function initGenderToggle(){
  const bar = document.querySelector(".gender-toggle");
  if(!bar) return;
  bar.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      bar.querySelectorAll("button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      applyGenderFilter(btn.getAttribute("data-gender"));
    });
  });
}

/* ---------- This Week's Count (tabbed panels, real data) ---------- */
function fmtPct(p, unit){
  return (p % 1 === 0 ? String(p) : p.toFixed(1)) + "% " + (unit || "of looks");
}
function countRowHTML(row){
  let name = esc(row.name);
  if(row.sw){
    name = '<span class="pal-sw" style="background:' + row.sw + '"></span>' + name +
      '<span class="pal-hex">' + row.sw + '</span>';
  }
  let h = '<div class="count-row"><span class="r-name">' + name + '</span>' +
    '<span class="r-num">' + row.count + '</span>' +
    '<span class="r-meta">' + esc(row.note || "") + '</span>' +
    '<span class="r-pct">' + (row.pct == null ? "" : fmtPct(row.pct, row.mp ? "of mentions" : null)) + '</span>';
  if(row.pct != null) h += '<span class="bar"><i style="width:' + row.pct + '%"></i></span>';
  if(row.shades){
    h += '<span class="pal-strip">' + row.shades.map(s =>
      '<span class="pal-shade"><i style="background:' + s[1] + '"></i>' + esc(s[0]) + '</span>').join("") + '</span>';
  }
  return h + '</div>';
}
function catHTML(cat){
  return '<div class="cat"><h3>' + cat.title + '</h3><p class="cat-note">' + cat.note + '</p>' +
    cat.rows.map(countRowHTML).join("") +
    (cat.foot ? '<p class="cat-foot">' + esc(cat.foot) + '</p>' : "") + '</div>';
}
function panelHTML(id){
  const p = WT_COUNT_PANELS[id];
  if(!p) return "";
  let h = '<div class="count-lede"><span class="big">' + p.heroNum + '</span>' +
    '<span class="big-lab">' + esc(p.heroLabel) + '</span></div>' +
    '<p class="n-line">' + esc(p.nLine) + '</p>';
  if(p.intro) h += '<p class="count-intro">' + esc(p.intro) + '</p>';
  p.groups.forEach(g => {
    if(g.label) h += '<h3 class="count-group">' + esc(g.label) + '</h3>';
    if(g.base) h += '<p class="count-base">' + esc(g.base) + '</p>';
    h += '<div class="cat-grid">' + g.cats.map(catHTML).join("") + '</div>';
  });
  if(p.foot) h += '<p class="count-foot">' + esc(p.foot) + '</p>';
  return h;
}
/* Most recent weekday city with a hero entry. Walks back from the
   given city through Mon newyork → Tue london → Wed seoul → Thu
   paris → Fri tokyo. FALLBACK ONLY (stale cached data.js without
   WT_LATEST_PUBLISHED): a hero entry's existence does NOT mean the
   city posted this week — an unposted city's entry is its previous
   week, which is exactly how an unposted Wednesday Seoul (previous
   week, n=72) once displaced the actually published London. */
function wtLatestPostedCity(today){
  const order = ["newyork", "london", "seoul", "paris", "tokyo"];
  const idx = order.indexOf(today);
  if(idx < 0) return null;
  for(let i = idx; i >= 0; i--){
    if(typeof WT_HEROES !== "undefined" && WT_HEROES && WT_HEROES[order[i]]) return order[i];
  }
  return null;
}
/* The actually published latest city (C-058), named by the generator
   from canonical status.posted_at as WT_LATEST_PUBLISHED. The hero
   and Count initial tab follow this, never the weekday or clock:
   today's city appears only once its posting job has flipped
   status.posted and regenerated data.js. Returns null when the
   generated marker is absent (stale cache) or has no hero entry. */
function wtLatestPublishedCity(){
  if(typeof WT_LATEST_PUBLISHED === "undefined" || !WT_LATEST_PUBLISHED) return null;
  const city = WT_LATEST_PUBLISHED.city;
  if(typeof WT_HEROES !== "undefined" && WT_HEROES && WT_HEROES[city]) return city;
  return null;
}
/* Saturday roundup posted check: WT_ROUNDUP.current (generated from
   canonical status) is true only when the latest posted All-Cities
   roundup belongs to the newest week with posted content — i.e. this
   Saturday's summary has actually been reflected. Data-driven, never
   time-based: the roundup is not assumed to have posted at 18:30.
   The n-sum comparison below is a fallback for stale cached data.js
   without WT_ROUNDUP. */
function wtSaturdayPosted(){
  if(typeof WT_ROUNDUP !== "undefined" && WT_ROUNDUP) return !!WT_ROUNDUP.current;
  if(typeof WT_COUNT_PANELS === "undefined" || !WT_COUNT_PANELS || !WT_COUNT_PANELS.all) return false;
  if(typeof WT_CITIES === "undefined" || !WT_CITIES || !WT_CITIES.length) return false;
  const m = /n\s*=\s*(\d+)/.exec(WT_COUNT_PANELS.all.nLine || "");
  if(!m) return false;
  const allN = parseInt(m[1], 10);
  let sum = 0;
  for(let i = 0; i < WT_CITIES.length; i++) sum += (WT_CITIES[i].n || 0);
  return allN === sum;
}
/* Count default tab (C-058): weekdays show the actually published
   latest city (WT_LATEST_PUBLISHED) — not today's weekday city,
   which may not have posted yet. Sunday is All Cities. Saturday is
   All Cities only once the Saturday roundup has actually posted;
   before that it is the latest published city (Friday's Tokyo). The
   weekday walk-back survives only as a stale-cache fallback. */
function wtTodayPanel(){
  const dow = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tokyo", weekday: "short" }).format(new Date());
  if(dow === "Sun") return "all";
  if(dow === "Sat" && wtSaturdayPosted()) return "all";
  const latest = wtLatestPublishedCity();
  if(latest) return latest;
  const today = { Mon:"newyork", Tue:"london", Wed:"seoul", Thu:"paris", Fri:"tokyo", Sat:"tokyo" }[dow];
  return wtLatestPostedCity(today) || "all";
}
function renderCount(){
  document.querySelectorAll("[data-count-block]").forEach(block => {
    let def = block.getAttribute("data-default") || "all";
    if(def === "today") def = wtTodayPanel();
    block.innerHTML =
      '<div class="city-tabs count-tabs" role="tablist" aria-label="Count by city">' +
      WT_COUNT_TABS.map(t =>
        '<button role="tab" data-count-tab="' + t[0] + '"' + (t[0] === def ? ' class="active" aria-selected="true"' : ' aria-selected="false"') + '>' + t[1] + '</button>'
      ).join("") +
      '</div><div class="count-panels">' +
      WT_COUNT_TABS.map(t =>
        '<div class="count-panel" data-panel="' + t[0] + '"' + (t[0] === def ? "" : " hidden") + '>' + panelHTML(t[0]) + '</div>'
      ).join("") +
      '</div>';
    block.querySelectorAll("[data-count-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-count-tab");
        block.querySelectorAll("[data-count-tab]").forEach(b => {
          const on = b === btn;
          b.classList.toggle("active", on);
          b.setAttribute("aria-selected", on);
        });
        block.querySelectorAll("[data-panel]").forEach(pn => {
          pn.hidden = pn.getAttribute("data-panel") !== id;
        });
      });
    });
  });
  document.querySelectorAll("[data-shared-list]").forEach(list => {
    list.innerHTML = WT_SHARED.map(r =>
      '<div class="rising-item"><b>' + esc(r[0]) + '</b><span class="shared-note">' + esc(r[1]) + '</span></div>'
    ).join("");
  });
}

/* ---------- hero rotation (the day's face) ----------
   Weekdays show the actually published latest city's hero (C-058,
   WT_LATEST_PUBLISHED) — never today's weekday city before it has
   posted; its hero entry would still be last week's. Saturday shows
   the five-city roundup entry ONLY once the roundup has actually
   posted; before that it shows the latest published city (Friday's
   Tokyo), mirroring wtTodayPanel. Sunday is left to the Best Look
   hero mode below. The weekday walk-back is a stale-cache fallback
   only; the static (roundup) hero shows when nothing resolves. */
function applyHeroRotation(){
  const heroes = WT_HEROES;
  if(!heroes) return;
  const dow = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tokyo", weekday: "short" }).format(new Date());
  if(dow === "Sun") return;
  let key;
  if(dow === "Sat" && wtSaturdayPosted()){
    key = "roundup";
  } else {
    key = wtLatestPublishedCity();
    if(!key){
      const today = { Mon:"newyork", Tue:"london", Wed:"seoul", Thu:"paris", Fri:"tokyo", Sat:"tokyo" }[dow];
      key = wtLatestPostedCity(today);
    }
  }
  const h = key && heroes[key];
  if(!h) return;
  const hero = document.querySelector("[data-hero]");
  if(!hero) return;
  hero.setAttribute("data-hero-mode", "ai");
  const kicker = hero.querySelector("[data-hero-kicker]");
  const title = hero.querySelector("[data-hero-title]");
  const lede = hero.querySelector("[data-hero-lede]");
  if(kicker) kicker.textContent = h.kicker;
  if(title) title.textContent = h.title;
  if(lede) lede.textContent = h.lede;
  hero.querySelectorAll(".hero-stats > div").forEach((cell, i) => {
    if(!h.stats[i]) return;
    const num = cell.querySelector(".num");
    const lab = cell.querySelector(".lab");
    if(num) num.textContent = h.stats[i][0];
    if(lab) lab.textContent = h.stats[i][1];
  });
  const media = hero.querySelector("[data-hero-media]");
  if(media){
    const img = media.querySelector("img[data-ai-img]");
    if(img){ img.setAttribute("data-ai-img", h.imgKey); img.setAttribute("alt", h.imgAlt); }
    const cap = media.querySelector(".hero-cap");
    if(cap) cap.innerHTML = "<b>" + esc(h.capTitle) + "</b>" + esc(h.capNote);
  }
}

/* ---------- hero mode (Sunday best look) ----------
   Active only when WT_SITE_CONFIG.bestLook carries a real, selected
   look (chosen from the shared like counts). Without it, the AI hero
   stays — no sample best look is shipped. */
function applyHeroMode(config){
  const best = config && config.bestLook;
  const mode = config && config.heroMode ? config.heroMode : "ai";
  const isSunday = new Date().getDay() === 0;
  const useBest = !!best && (mode === "best" || (mode === "auto" && isSunday));
  if(!useBest) return;
  const hero = document.querySelector("[data-hero]");
  if(!hero) return;
  hero.setAttribute("data-hero-mode", "best");
  const kicker = hero.querySelector("[data-hero-kicker]");
  const h1 = hero.querySelector("[data-hero-title]");
  const lede = hero.querySelector("[data-hero-lede]");
  const media = hero.querySelector("[data-hero-media]");
  if(kicker) kicker.textContent = "Sunday · Best Look";
  if(h1) h1.textContent = "Best Look of the Week: " + best.city + ".";
  if(lede) lede.textContent = "The most-liked street look of the week, as voted by readers.";
  if(media){
    media.innerHTML = embedSlotHTML(best.code) +
      '<span class="badge badge-best" style="position:absolute;top:12px;left:12px;z-index:2">Best Look</span>' +
      '<div class="hero-cap"><b>' + esc(best.items) + '</b>' + esc(best.source) + ' · ♥ ' + best.likes + '</div>';
    observeEmbeds(media);
  }
}

/* ---------- schedule strip: highlight today (JST) ----------
   The Week on Walkway grid: the cell matching today's weekday in
   Japan time gets the .today class (black background, white text —
   see .sched-cell.today in style.css). Cells carry data-dow="Mon"… */
function applyScheduleToday(){
  const cells = document.querySelectorAll(".sched-cell[data-dow]");
  if(!cells.length) return;
  const today = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Tokyo", weekday: "short" }).format(new Date());
  cells.forEach(cell => {
    cell.classList.toggle("today", cell.getAttribute("data-dow") === today);
  });
}

/* ---------- AI TREND images (Base64 text edition, split files) ----------
   The weekly AI images are stored as Base64 text so the site can be
   deployed with text-only pushes. Each image lives in its own file,
   assets/ai-img-<key>.js (window.WT_AI_IMAGES["<key>"]), instead of
   one all-in-one bundle: a page fetches only the files for the
   images it actually contains, and only when an image approaches
   the viewport, so the week-1 pair shared by every city page is
   downloaded once and then served from cache. The strings decode
   back into the exact original WebP bytes (no recompression, no
   resizing) and are used as Blob object URLs for the <img> sources. */
const aiImageURLs = {};
function aiImageURL(key){
  if(aiImageURLs[key]) return aiImageURLs[key];
  const b64 = window.WT_AI_IMAGES && window.WT_AI_IMAGES[key];
  if(!b64) return null;
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for(let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const url = URL.createObjectURL(new Blob([bytes], { type:"image/webp" }));
  aiImageURLs[key] = url;
  return url;
}
const aiDataPromises = {};
function loadAiImageData(key){
  if(window.WT_AI_IMAGES && window.WT_AI_IMAGES[key]) return Promise.resolve(true);
  if(aiDataPromises[key]) return aiDataPromises[key];
  aiDataPromises[key] = new Promise(resolve => {
    const s = document.createElement("script");
    s.src = "assets/ai-img-" + key + ".js";
    s.async = true;
    s.onload = () => resolve(!!(window.WT_AI_IMAGES && window.WT_AI_IMAGES[key]));
    s.onerror = () => resolve(false);
    document.head.appendChild(s);
  });
  return aiDataPromises[key];
}
let aiObserver = null;
function setAiImage(img){
  if(img._wtAiSet) return;
  img._wtAiSet = true;
  const key = img.getAttribute("data-ai-img");
  if(!key) return;
  loadAiImageData(key).then(ok => {
    if(!ok) return;
    const url = aiImageURL(key);
    if(url) img.src = url;
  });
}
function applyAiImages(){
  const imgs = document.querySelectorAll("img[data-ai-img]");
  if(!("IntersectionObserver" in window)){ imgs.forEach(setAiImage); return; }
  if(!aiObserver){
    aiObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if(e.isIntersecting){ setAiImage(e.target); aiObserver.unobserve(e.target); }
      });
    }, { rootMargin: "400px 0px" });
  }
  imgs.forEach(img => aiObserver.observe(img));
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  applyScheduleToday();
  applyHeroRotation();
  applyAiImages();
  initRailGuides();
  renderCount();
  bindLikes(document);
  syncLikeCounts();
  initGenderToggle();
  if(window.WT_SITE_CONFIG) applyHeroMode(window.WT_SITE_CONFIG);
  loadRealEmbeds();
});
