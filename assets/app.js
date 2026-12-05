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
/* Iframes are mounted lazily as cards approach the viewport, so a page
   with 100 posts does not load 100 embeds at once. */
let embedObserver = null;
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
  slot.appendChild(f);
}
function observeEmbeds(root){
  const slots = (root || document).querySelectorAll(".embed-slot[data-src]:not([data-mounted])");
  if(!("IntersectionObserver" in window)){ slots.forEach(mountEmbed); return; }
  if(!embedObserver){
    embedObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if(e.isIntersecting){ mountEmbed(e.target); embedObserver.unobserve(e.target); }
      });
    }, { rootMargin: "600px 0px" });
  }
  slots.forEach(s => embedObserver.observe(s));
}
function embedSlotHTML(code){
  return '<div class="embed-slot" data-src="https://www.instagram.com/p/' + code + '/embed/"></div>';
}
function embedCardHTML(post){
  const code = igShortcode(post.url);
  if(!code) return "";
  const gender = post.gender === "men" ? "Men" : "Women";
  const like = { id: "ig-" + code, likes: 0 };
  return '<article class="card card-embed" data-gender="' + gender + '">' +
    '<div class="card-media embed-media"><span class="badge badge-snap">Snap</span>' +
      embedSlotHTML(code) + '</div>' +
    '<div class="card-body"><p class="card-items"><span class="card-area">' + esc(post.area) + '</span> · ' + esc(post.outfit) + '</p>' +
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
function fmtPct(p){
  return (p % 1 === 0 ? String(p) : p.toFixed(1)) + "% of looks";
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
    '<span class="r-pct">' + (row.pct == null ? "" : fmtPct(row.pct)) + '</span>';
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
function renderCount(){
  document.querySelectorAll("[data-count-block]").forEach(block => {
    const def = block.getAttribute("data-default") || "all";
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

/* ---------- AI TREND images (Base64 text edition) ----------
   assets/ai-images.js carries the weekly AI images as Base64 text
   (window.WT_AI_IMAGES) so the site can be deployed with text-only
   pushes. Decode the strings back into the exact original WebP bytes
   (no recompression, no resizing) and use Blob object URLs as the
   <img> sources. */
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
function applyAiImages(){
  document.querySelectorAll("img[data-ai-img]").forEach(img => {
    const url = aiImageURL(img.getAttribute("data-ai-img"));
    if(url) img.src = url;
  });
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  applyScheduleToday();
  applyAiImages();
  renderCount();
  bindLikes(document);
  syncLikeCounts();
  initGenderToggle();
  if(window.WT_SITE_CONFIG) applyHeroMode(window.WT_SITE_CONFIG);
  loadRealEmbeds();
});
