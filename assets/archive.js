/* Walkway Trends — Archive (calendar)
   Pick a date to see that day's This Week's Count and AI Trend.
   Data is weekly, one city a day (Mon New York · Tue London ·
   Wed Seoul · Thu Paris · Fri Tokyo); Saturday is the 5-city
   roundup, Sunday is the Best Look. Weeks live in
   assets/archive-data.js (WT_ARCHIVE). No photo embeds here —
   the archive shows counts + AI images only. */
"use strict";

/* ---------- helpers (same markup as app.js count rendering) ---------- */
function esc(s){
  return String(s == null ? "" : s).replace(/[&<>"']/g, c =>
    ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}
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
function panelHTML(p){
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

/* ---------- AI TREND images (same Base64 split files as the top page) ---------- */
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
let aiObserver = null;
function applyAiImages(root){
  const imgs = (root || document).querySelectorAll("img[data-ai-img]");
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

/* ---------- date → content ---------- */
const CITY_BY_DOW = { 1:"newyork", 2:"london", 3:"seoul", 4:"paris", 5:"tokyo" };
const CITY_NAME = { newyork:"New York", london:"London", seoul:"Seoul", paris:"Paris", tokyo:"Tokyo" };
const CITY_SHORT = { newyork:"NY", london:"LDN", seoul:"SEL", paris:"PAR", tokyo:"TYO" };
const PLACEHOLDER = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

function toISODate(d){
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" +
    String(d.getDate()).padStart(2, "0");
}
function parseISO(s){
  const p = s.split("-").map(Number);
  return new Date(p[0], p[1] - 1, p[2], 12, 0, 0);
}
function mondayOf(dateStr){
  const d = parseISO(dateStr);
  const diff = (d.getDay() + 6) % 7; /* days since Monday */
  d.setDate(d.getDate() - diff);
  return toISODate(d);
}
/* What a date shows: { week, kind, city } or null when no data. */
function archiveFor(dateStr){
  const weekKey = mondayOf(dateStr);
  const weeks = (typeof WT_ARCHIVE !== "undefined" && WT_ARCHIVE.weeks) || {};
  const week = weeks[weekKey];
  if(!week) return null;
  const dow = parseISO(dateStr).getDay();
  /* Week 1 was published only as the Saturday 5-city roundup and the
     Sunday Best Look — there were no Week 1 weekday posts, so
     Nov 30 – Dec 4, 2026 have no data. */
  if(weekKey === "2026-11-30" && dow >= 1 && dow <= 5) return null;
  if(dow === 6) return { week, weekKey, kind:"roundup", city:null };
  if(dow === 0) return { week, weekKey, kind:"best", city:null };
  return { week, weekKey, kind:"city", city:CITY_BY_DOW[dow] };
}
function dayLabel(dateStr){
  const d = parseISO(dateStr);
  return d.toLocaleDateString("en-US", { weekday:"long", month:"long", day:"numeric", year:"numeric" });
}

/* Archive starts 2026-11-30: earlier dates are not shown, and
   2026-11-30 – 2026-12-03 are shown greyed-out and cannot be selected. */
const ARCHIVE_START = "2026-11-30";
const LOCKED_END = "2026-12-03";
function isLockedDate(iso){
  return iso >= ARCHIVE_START && iso <= LOCKED_END;
}
/* "Today" in Asia/Tokyo, computed dynamically (never hard-coded):
   the archive only allows selecting up to yesterday. */
function tokyoTodayStr(){
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Tokyo" });
}
function addDaysISO(iso, n){
  const d = parseISO(iso);
  d.setDate(d.getDate() + n);
  return toISODate(d);
}
/* Today and future dates can never be selected: in the morning the
   day's post has not been published yet, and future days have no
   data at all. Selectable dates end at yesterday. */
function isNotYetSelectable(iso){
  return iso >= tokyoTodayStr();
}

/* ---------- rendering the selected day ---------- */
function aiCardHTML(ai, imgKey, gender){
  if(!ai) return "";
  return '<article class="ai-card">' +
    '<div class="card-media">' +
    '<img class="ph-img" data-ai-img="' + imgKey + '" src="' + PLACEHOLDER + '" alt="' + esc(ai.title || "") + '">' +
    '<span class="badge badge-ai" style="position:absolute;top:10px;left:10px;z-index:2">AI TREND ANALYSIS</span>' +
    '</div><div class="card-body">' +
    '<h3>' + esc(ai.title || "") + '</h3>' +
    '<p>' + esc(ai.copy || "") + '</p>' +
    (ai.chips && ai.chips.length ? '<div class="chips">' +
      ai.chips.map(c => '<span class="chip">' + esc(c) + '</span>').join("") + '</div>' : "") +
    '<p class="ai-note">AI-generated image — not a real person</p>' +
    '</div></article>';
}
function renderDay(dateStr){
  const box = document.getElementById("archive-day");
  if(!box) return;
  const head = document.getElementById("archive-day-head");
  if(isLockedDate(dateStr) || dateStr < ARCHIVE_START || isNotYetSelectable(dateStr)){
    if(head) head.textContent = dayLabel(dateStr);
    box.innerHTML = '<p class="empty-note show">No data for this date yet.</p>';
    return;
  }
  const found = archiveFor(dateStr);
  if(head) head.textContent = dayLabel(dateStr);
  if(!found){
    box.innerHTML = '<p class="empty-note show">No data for this date yet.</p>';
    return;
  }
  const week = found.week;
  let panel, aiPair, imgKeys, sub;
  if(found.kind === "city"){
    panel = week.panels[found.city];
    aiPair = week.ai[found.city];
    imgKeys = [week.aiKeys[found.city].women, week.aiKeys[found.city].men];
    sub = CITY_NAME[found.city] + " · " + week.label;
  } else if(found.kind === "roundup"){
    panel = week.all;
    aiPair = week.ai.all;
    imgKeys = [week.aiKeys.all.women, week.aiKeys.all.men];
    sub = "5-City Roundup · " + week.label;
  } else {
    panel = week.all;
    aiPair = week.ai.all;
    imgKeys = [week.aiKeys.all.women, week.aiKeys.all.men];
    sub = "Best Look · " + week.label;
  }
  let h = '<p class="sec-note" style="margin-bottom:14px">' + esc(sub) + '</p>';
  if(found.kind === "best"){
    h += '<p class="sec-note" style="margin-bottom:14px">The Best Look photo itself is announced on the top page hero on Sundays — the archive keeps the week&rsquo;s count and AI trend here.</p>';
  }
  if(aiPair){
    h += '<div class="ai-grid" style="margin-bottom:24px">' +
      aiCardHTML(aiPair.women, imgKeys[0], "Women") +
      aiCardHTML(aiPair.men, imgKeys[1], "Men") +
      '</div>';
  } else {
    h += '<p class="sec-note" style="margin-bottom:24px">The 5-city AI trend for this week will be added after Saturday&rsquo;s roundup.</p>';
  }
  h += '<div class="sec-head"><h2>This Week&rsquo;s Count</h2><span class="sub">' + esc(sub) + '</span></div>' +
    panelHTML(panel);
  box.innerHTML = h;
  if(aiPair) applyAiImages(box);
}

/* ---------- calendar ---------- */
let calYear, calMonth; /* month: 0-11 */
let selectedDate = null;
const DOW_HEAD = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function renderCalendar(){
  const cal = document.getElementById("archive-cal");
  if(!cal) return;
  const label = document.getElementById("archive-cal-label");
  const first = new Date(calYear, calMonth, 1);
  const monthName = first.toLocaleDateString("en-US", { month:"long", year:"numeric" });
  if(label) label.textContent = monthName;
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const startCol = (first.getDay() + 6) % 7; /* Mon-first */
  let h = '<div class="cal-head">' + DOW_HEAD.map(d => '<span>' + d + '</span>').join("") + '</div>' +
    '<div class="cal-grid">';
  for(let i = 0; i < startCol; i++) h += '<span class="cal-cell cal-blank"></span>';
  for(let day = 1; day <= daysInMonth; day++){
    const d = new Date(calYear, calMonth, day, 12, 0, 0);
    const iso = toISODate(d);
    if(iso < ARCHIVE_START){
      h += '<span class="cal-cell cal-blank"></span>';
      continue;
    }
    if(isLockedDate(iso) || isNotYetSelectable(iso)){
      h += '<button type="button" class="cal-cell locked" data-date="' + iso + '" disabled aria-label="Not selectable">' +
        '<span class="cal-num">' + day + '</span></button>';
      continue;
    }
    const found = archiveFor(iso);
    const cls = ["cal-cell"];
    if(found) cls.push("has-data");
    if(iso === selectedDate) cls.push("selected");
    let tag = "";
    if(found){
      tag = found.kind === "roundup" ? "5 Cities" :
        found.kind === "best" ? "Best" : CITY_SHORT[found.city];
    }
    h += '<button type="button" class="' + cls.join(" ") + '" data-date="' + iso + '"' +
      (found ? "" : ' aria-label="No data"') + '>' +
      '<span class="cal-num">' + day + '</span>' +
      (tag ? '<span class="cal-tag">' + tag + '</span>' : "") + '</button>';
  }
  h += '</div>';
  cal.innerHTML = h;
  cal.querySelectorAll("[data-date]:not([disabled])").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedDate = btn.getAttribute("data-date");
      renderCalendar();
      renderDay(selectedDate);
      document.getElementById("archive-day-head").scrollIntoView({ behavior:"smooth", block:"start" });
    });
  });
  updateCalNav();
}

function updateCalNav(){
  const prev = document.getElementById("archive-cal-prev");
  const next = document.getElementById("archive-cal-next");
  /* Prev is disabled on November 2026: going back would show October,
     which is entirely before the archive start (2026-11-30). */
  if(prev) prev.disabled = (calYear === 2026 && calMonth === 10);
  if(next) next.disabled = false;
}

/* ---------- boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  /* Default: the latest selectable date — yesterday in Tokyo (today
     and future dates can never be selected). Walk back while the day
     has no data (e.g. a Week 1 weekday). */
  let def = addDaysISO(tokyoTodayStr(), -1);
  let guard = 0;
  while(guard < 120 && def >= ARCHIVE_START && !archiveFor(def)){
    def = addDaysISO(def, -1);
    guard++;
  }
  if(!archiveFor(def) || def < ARCHIVE_START){
    def = addDaysISO(tokyoTodayStr(), -1);
  }
  selectedDate = def;
  const d = parseISO(def);
  calYear = d.getFullYear();
  calMonth = d.getMonth();
  renderCalendar();
  renderDay(selectedDate);
  document.getElementById("archive-cal-prev").addEventListener("click", () => {
    calMonth--; if(calMonth < 0){ calMonth = 11; calYear--; }
    renderCalendar();
  });
  document.getElementById("archive-cal-next").addEventListener("click", () => {
    calMonth++; if(calMonth > 11){ calMonth = 0; calYear++; }
    renderCalendar();
  });
});
