/* Walkway Trends — front-end behaviour
   - Renders look rails: real Instagram embeds from assets/embeds-live.json,
     falling back to the placeholder cards from data.js if the fetch fails
   - Gender toggle filtering
   - Like buttons: local state + POST/GET /api/like (stub) with graceful fallback */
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

/* ---------- look cards / rails ---------- */
function esc(s){
  return String(s == null ? "" : s).replace(/[&<>"']/g, ch => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[ch]));
}
function lookCardHTML(look){
  return '<article class="card" data-gender="' + look.gender + '">' +
    '<div class="card-media"><span class="badge badge-snap">Snap</span>' +
      '<div class="ph ph-tone-' + look.tone + '"><span class="ph-city">' + look.cityName + '</span>' +
      '<span class="ph-area">' + look.area + '</span></div></div>' +
    '<div class="card-body"><p class="card-items">' + look.items + '</p>' +
      '<div class="card-meta"><span class="card-src">' + look.source + '</span><span>' + look.gender + '</span></div>' +
      likeButtonHTML(look) +
    '</div></article>';
}
function renderPlaceholderRails(){
  document.querySelectorAll("[data-rail]").forEach(rail => {
    const city = WT_CITIES.find(c => c.id === rail.getAttribute("data-rail"));
    if(!city) return;
    rail.innerHTML = wtLooks(city).map(lookCardHTML).join("");
  });
  afterRailsRender();
}

/* ----- real Instagram embeds (assets/embeds-live.json) ----- */
function igShortcode(url){
  const m = String(url || "").match(/instagram\.com\/(?:p|reel)\/([A-Za-z0-9_-]+)/);
  return m ? m[1] : null;
}
/* Official embed.js, loaded once. It converts the blockquotes below into
   caption-less iframes at Instagram's natural height (no fixed height here). */
let igEmbedScriptRequested = false;
function processIgEmbeds(){
  if(window.instgrm && window.instgrm.Embeds && typeof window.instgrm.Embeds.process === "function"){
    window.instgrm.Embeds.process();
  }
}
function ensureIgEmbedScript(){
  if(window.instgrm && window.instgrm.Embeds){ processIgEmbeds(); return; }
  if(igEmbedScriptRequested) return;
  igEmbedScriptRequested = true;
  const s = document.createElement("script");
  s.src = "https://www.instagram.com/embed.js";
  s.async = true;
  s.onload = processIgEmbeds;
  document.head.appendChild(s);
}
function embedCardHTML(post){
  const code = igShortcode(post.url);
  if(!code) return "";
  const gender = post.gender === "men" ? "Men" : "Women";
  const like = { id: "ig-" + code, likes: 0 };
  const permalink = "https://www.instagram.com/p/" + code + "/?utm_source=ig_embed&utm_campaign=loading";
  return '<article class="card card-embed" data-gender="' + gender + '">' +
    '<div class="card-media embed-media"><span class="badge badge-snap">Snap</span>' +
      '<blockquote class="instagram-media ig-embed" data-instgrm-permalink="' + permalink + '" data-instgrm-version="14" ' +
      'style="background:#FFF;border:0;border-radius:3px;box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15);margin:1px;max-width:540px;padding:0;width:99.375%;width:-webkit-calc(100% - 2px);width:calc(100% - 2px)">' +
      '<div style="padding:16px"><a href="' + permalink + '" style="background:#FFFFFF;line-height:0;padding:0;text-align:center;text-decoration:none;width:100%" target="_blank" rel="noopener">View this post on Instagram</a></div></blockquote></div>' +
    '<div class="card-body"><p class="card-items"><span class="card-area">' + esc(post.area) + '</span> · ' + esc(post.outfit) + '</p>' +
      '<div class="card-meta"><span class="card-src">' + esc(post.account) + '</span><span>' + gender + '</span></div>' +
      likeButtonHTML(like) +
    '</div></article>';
}
function renderRealRails(posts){
  const byCity = {};
  (posts || []).forEach(p => { (byCity[p.city] = byCity[p.city] || []).push(p); });
  document.querySelectorAll("[data-rail]").forEach(rail => {
    const list = byCity[rail.getAttribute("data-rail")] || [];
    /* Real posts only: a city with no verified posts gets an empty rail
       (no placeholder cards) — the section's empty note explains it. */
    rail.innerHTML = list.map(embedCardHTML).join("");
  });
  afterRailsRender();
}
function afterRailsRender(){
  bindLikes(document);
  applyGenderFilter(currentGender);
  syncLikeCounts();
  ensureIgEmbedScript();
  processIgEmbeds();
}
function loadRealEmbeds(){
  fetch("assets/embeds-live.json", { headers:{ "Accept":"application/json" } })
    .then(r => { if(!r.ok) throw new Error("embeds fetch failed"); return r.json(); })
    .then(posts => { if(Array.isArray(posts) && posts.length) renderRealRails(posts); })
    .catch(e => { /* fetch failed — placeholder rails stay */ });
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

/* ---------- gender toggle ---------- */
let currentGender = "All";
function applyGenderFilter(g){
  currentGender = g;
  document.querySelectorAll("[data-gender-card-scope] .card, .rail .card").forEach(card => {
    card.style.display = (g === "All" || card.getAttribute("data-gender") === g) ? "" : "none";
  });
  updateEmptyNotes();
  processIgEmbeds();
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

/* ---------- count blocks ---------- */
function countRowHTML(row){
  const [name, stage, count, pct, change, bar] = row;
  return '<div class="count-row"><span class="r-name">' + name + ' <span class="stage stage-' + stage.toLowerCase() + '">' + stage + '</span></span>' +
    '<span class="r-num">' + count + '</span>' +
    '<span class="r-meta">' + change + ' vs last week</span><span class="r-pct">' + pct + ' of looks</span>' +
    '<span class="bar"><i style="width:' + bar + '%"></i></span></div>';
}
function renderCount(){
  document.querySelectorAll("[data-count-grid]").forEach(grid => {
    grid.innerHTML = WT_COUNT.map(cat =>
      '<div class="cat"><h3>' + cat.title + '</h3><p class="cat-note">' + cat.note + '</p>' +
      cat.rows.map(countRowHTML).join("") + '</div>'
    ).join("");
  });
  document.querySelectorAll("[data-rising-list]").forEach(list => {
    list.innerHTML = WT_RISING.map(r =>
      '<div class="rising-item"><b>' + r[0] + '</b><span class="delta">' + r[1] + '</span></div>'
    ).join("");
  });
}

/* ---------- hero mode (Sunday best look) ---------- */
function applyHeroMode(config){
  const mode = config && config.heroMode ? config.heroMode : "ai";
  const isSunday = new Date().getDay() === 0;
  const useBest = mode === "best" || (mode === "auto" && isSunday);
  if(!useBest) return;
  const hero = document.querySelector("[data-hero]");
  if(!hero) return;
  hero.setAttribute("data-hero-mode", "best");
  const kicker = hero.querySelector("[data-hero-kicker]");
  const h1 = hero.querySelector("[data-hero-title]");
  const lede = hero.querySelector("[data-hero-lede]");
  const media = hero.querySelector("[data-hero-media]");
  if(kicker) kicker.textContent = "Sunday · Best Look";
  if(h1) h1.textContent = WT_BEST_LOOK.headline + ": " + WT_BEST_LOOK.city + ".";
  if(lede) lede.textContent = "The most-liked street look of the week, as voted by readers.";
  if(media){
    media.innerHTML = '<div class="ph ph-tone-2"><span class="ph-city">' + WT_BEST_LOOK.city + '</span>' +
      '<span class="ph-area">' + WT_BEST_LOOK.area + '</span></div>' +
      '<span class="badge badge-best" style="position:absolute;top:12px;left:12px">Best Look</span>' +
      '<div class="hero-cap"><b>' + WT_BEST_LOOK.items + '</b>' + WT_BEST_LOOK.source + ' · ♥ ' + WT_BEST_LOOK.likes + '</div>';
  }
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderPlaceholderRails(); /* instant paint; replaced by real embeds when loaded */
  renderCount();
  initGenderToggle();
  if(window.WT_SITE_CONFIG) applyHeroMode(window.WT_SITE_CONFIG);
  loadRealEmbeds();
});
