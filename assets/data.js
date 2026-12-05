/* Walkway Trends — production dataset
   Real counted data for the week of Nov 28 – Dec 5, 2026.
   Source of truth: assets/counts-production.json (final compile,
   364 looks) and the pro trend analysis built from it. Percentages are
   share of looks. This is the first counted week, so there is no
   week-on-week change and no trend stage anywhere below. */
"use strict";

const WT_WEEK = "Nov 28 – Dec 5, 2026";

const WT_CITIES = [
  { id:"tokyo",   name:"Tokyo",    day:"Friday",   n:65, accounts:["@drop_tokyo","@stylearena.jp"],
    areas:["Harajuku","Shibuya","Daikanyama","Shimokitazawa","Ginza"] },
  { id:"paris",   name:"Paris",    day:"Thursday", n:86, accounts:["@parisontrend","@ootd"],
    areas:["Le Marais","Saint-Germain","Canal Saint-Martin","Oberkampf","Palais Royal"] },
  { id:"london",  name:"London",   day:"Tuesday",  n:81, accounts:["@uniformdisplay","@the___gloss"],
    areas:["Shoreditch","Soho","Camden","Notting Hill","Dalston"] },
  { id:"newyork", name:"New York", day:"Monday",   n:52, accounts:["@watchingnewyork","@ootd"],
    areas:["SoHo","Bushwick","Williamsburg","Lower East Side","Chelsea"] },
  { id:"seoul",   name:"Seoul",    day:"Wednesday", n:80, accounts:["@jaggadatv","@howmuch_official"],
    areas:["Seongsu","Hannam","Hongdae","Apgujeong","Mangwon"] },
];

/* ---------- This Week's Count panels ----------
   One panel per tab: All Cities + one per city. Paris was counted
   separately by gender, so its panel has Women / Men groups.
   Row: { name, count, pct, note?, sw?, shades? }
   - pct is % of looks on the panel's tally base (see each panel's foot).
   - Colour rows counted by family this week are shown with the colour
     dictionary's swatches (shades list); single-shade rows carry sw. */
const WT_PAL = {
  black:{ name:"Black", sw:"#0B0B0C" },
  brownGroup:[["Chocolate","#3B2416"],["Camel","#C19A6B"],["Tan","#D2B48C"],["Beige","#E3D5C0"]],
  whiteGroup:[["White","#FFFFFF"],["Ivory","#FFFFF0"],["Cream","#F5EEDD"]],
  blueGroup:[["Navy","#1B2A4A"],["Indigo","#2C3E70"],["Cobalt","#0047AB"],["Denim Blue","#4A6FA5"],["Sky Blue","#87CEEB"]],
  greyGroup:[["Charcoal","#3A3F44"],["Mid Grey","#8A8D8F"],["Light Grey","#C9CCCE"]],
  beigeGroup:[["Beige","#E3D5C0"],["Cream","#F5EEDD"]],
  redGroup:[["Red","#A6192E"],["Burgundy","#6E1423"],["Wine","#722F37"]],
};
const CAT_NOTES = {
  items:["Items","What they wear"],
  colour:["Colour","Palette · group counts this week — shade-level counts from next week"],
  silhouette:["Silhouette","Shape & fit"],
  material:["Material","Counted by look"],
  pattern:["Pattern","Prints & patterns"],
  details:["Details & Styling","Finishing touches"],
};
function wtCat(id, rows, foot){
  return { id:id, title:CAT_NOTES[id][0], note:CAT_NOTES[id][1], rows:rows, foot:foot || "" };
}

const WT_COUNT_PANELS = {
  all: {
    heroNum:"145",
    heroLabel:"Wide & baggy bottoms — the one silhouette shared by all five cities",
    nLine:"n = 364 · Tokyo 65 · Paris 86 · London 81 · New York 52 · Seoul 80",
    intro:"Read at item level, the shared story splits: long coats lead in four cities — London, Paris, New York, Tokyo — but not Seoul, where puffers and fleece take over. Black is No. 1 everywhere, but the story is the depth, not the rank: saturated in Seoul (85%), contested in New York and London (36% each).",
    groups:[{ label:"", base:"", cats:[
      wtCat("items", [
        { name:"Trousers & wide pants", count:148, pct:40.7, note:"Wide fits lead the bottom half in every city" },
        { name:"Jeans", count:57, pct:15.7 },
      ], "Bags aren't ranked as an item this week — bag types weren't recorded, so all 118 carried bags are type-unknown. The carry rate is a contrast only: Paris women 60% · New York 46% · London 45% · Tokyo 32% · Seoul 18%."),
      wtCat("colour", [
        { name:"Black", count:178, pct:48.9, note:"No.1 in every city — a staple; the depth differs", sw:"#0B0B0C" },
        { name:"Brown / Beige / Camel", count:105, pct:28.8, shades:WT_PAL.brownGroup },
        { name:"White / Cream", count:105, pct:28.8, shades:WT_PAL.whiteGroup },
        { name:"Blue", count:84, pct:23.1, shades:WT_PAL.blueGroup },
        { name:"Grey", count:55, pct:15.1, shades:WT_PAL.greyGroup },
      ]),
      wtCat("silhouette", [
        { name:"Wide / Baggy bottom", count:145, pct:39.8, note:"Top silhouette in every city" },
        { name:"Oversized top", count:76, pct:20.9 },
        { name:"Long", count:66, pct:18.1 },
      ]),
      wtCat("material", [
        { name:"Denim", count:63, pct:17.3 },
        { name:"Knit", count:57, pct:15.7 },
        { name:"Leather", count:48, pct:13.2, note:"Top material in Tokyo & New York — different items" },
        { name:"Fur / Faux fur", count:37, pct:10.2, note:"A top material in four cities" },
      ]),
      wtCat("pattern", [
        { name:"Plain", count:209, pct:57.4, note:"Solid beats print in every city" },
        { name:"Graphic / Print", count:19, pct:5.2 },
        { name:"Check", count:15, pct:4.1, note:"Highest in Paris men — 29%" },
        { name:"Stripe", count:11, pct:3 },
      ]),
      wtCat("details", [
        { name:"Sunglasses", count:70, pct:19.2 },
        { name:"Cap / Hat / Beret", count:58, pct:15.9 },
        { name:"Scarf", count:25, pct:6.9 },
        { name:"Gloves", count:19, pct:5.2 },
      ]),
    ]}],
    foot:"All Cities totals add up the counts in the five city views; each % is the share of all 364 looks. Colours were counted by family this week and are shown with dictionary swatches — shade-level recording (Navy, Cobalt, Indigo, Denim Blue…) starts next week."
  },

  tokyo: {
    heroNum:"36",
    heroLabel:"Wide pants — Tokyo's No. 1 bottom, topped with its signature leather jacket",
    nLine:"n = 65 · Women 34 · Men 31",
    intro:"Tokyo dresses by material: leather jackets lead the primary count (5 of 15 outer layers, 33%), and knit / cardigan layering is the second story. Women break the five-city pattern — in the women's batch, White / Cream (67%) beats Black. Fair Isle knit appears only in Tokyo.",
    groups:[{ label:"", base:"", cats:[
      wtCat("items", [
        { name:"Wide pants / Trousers", count:36, pct:55 },
        { name:"Bag", count:21, pct:32 },
        { name:"Knit / Cardigan tops", count:17, pct:26, note:"Layered, not just for warmth" },
      ]),
      wtCat("colour", [
        { name:"Black", count:42, pct:65, sw:"#0B0B0C" },
        { name:"Brown / Beige", count:28, pct:43, shades:WT_PAL.brownGroup },
        { name:"White / Cream", count:26, pct:40, note:"Women's batch: White / Cream leads at 67%", shades:WT_PAL.whiteGroup },
        { name:"Blue / Light blue", count:18, pct:28, shades:WT_PAL.blueGroup },
        { name:"Grey", count:12, pct:18, shades:WT_PAL.greyGroup },
        { name:"Red / Burgundy", count:10, pct:15, shades:WT_PAL.redGroup },
      ]),
      wtCat("silhouette", [
        { name:"Wide bottom", count:33, pct:51 },
        { name:"Oversized top", count:28, pct:43 },
        { name:"Long", count:10, pct:15 },
        { name:"Relaxed", count:9, pct:14 },
      ]),
      wtCat("material", [
        { name:"Leather", count:18, pct:28, note:"No.1 material — the leather jacket city" },
        { name:"Knit", count:17, pct:26 },
        { name:"Denim", count:15, pct:23 },
        { name:"Wool-look", count:10, pct:15 },
      ]),
      wtCat("pattern", [
        { name:"Plain", count:40, pct:62 },
        { name:"Graphic", count:4, pct:6 },
        { name:"Floral", count:4, pct:6 },
        { name:"Check", count:3, pct:5 },
      ]),
      wtCat("details", [
        { name:"Sunglasses", count:10, pct:15 },
        { name:"Cap / Hat", count:9, pct:14 },
        { name:"Layering", count:3, pct:5 },
        { name:"Scarf (draped)", count:2, pct:3 },
      ]),
    ]}],
    foot:""
  },

  paris: {
    heroNum:"17",
    heroLabel:"Fur coat × long coat — Paris women's No. 1 item, 40% of women's looks",
    nLine:"n = 86 · Women 43 · Men 43 · counted separately by gender",
    intro:"Paris splits by gender: women lead with fur & long coats (40%) — faux fur is the coat's face; men are the most tailored of the five cities — long overcoats, wide trousers and leather shoes, with scarves and gloves both at 25%.",
    groups:[
      { label:"Women", base:"Items on 43 looks · other categories on 28 tallied looks", cats:[
        wtCat("items", [
          { name:"Long coats & fur coats", count:17, pct:40, note:"The women's No. 1 specific item" },
          { name:"Jeans", count:12, pct:28 },
        ], "Bags aren't ranked as an item: carried by 60% of Paris women (26 looks — the five-city high), but bag types weren't recorded this week, so the carry rate is a contrast only."),
        wtCat("colour", [
          { name:"Black", count:15, pct:54, sw:"#0B0B0C" },
          { name:"White / Cream", count:11, pct:39, shades:WT_PAL.whiteGroup },
          { name:"Blue", count:10, pct:36, shades:WT_PAL.blueGroup },
        ]),
        wtCat("silhouette", [
          { name:"Wide / Flare", count:13, pct:46 },
          { name:"Long", count:5, pct:18 },
          { name:"Mini / Short", count:5, pct:18 },
        ]),
        wtCat("material", [
          { name:"Denim", count:9, pct:32 },
          { name:"Faux fur", count:6, pct:21, note:"The face of the Paris coat" },
          { name:"Knit", count:4, pct:14 },
        ]),
        wtCat("pattern", [
          { name:"Plain", count:17, pct:61 },
          { name:"Patterned (unspecified)", count:5, pct:18 },
          { name:"Animal / Spot", count:2, pct:7 },
        ]),
        wtCat("details", [
          { name:"Sunglasses", count:10, pct:36, note:"Highest level of the five cities" },
          { name:"Scarf", count:4, pct:14 },
          { name:"Beret / Hat", count:3, pct:11 },
        ]),
      ]},
      { label:"Men", base:"Items & Details on 44 tallied looks · other categories on 14 tallied looks", cats:[
        wtCat("items", [
          { name:"Leather shoes / Boots", count:20, pct:45 },
          { name:"Wide trousers / Trousers", count:18, pct:41 },
          { name:"Long overcoat / Coat", count:16, pct:36, note:"Wool-look — the tailored lead" },
          { name:"Leather jacket", count:5, pct:11, note:"A supporting act in Paris, unlike Tokyo" },
        ]),
        wtCat("colour", [
          { name:"Black", count:9, pct:64, sw:"#0B0B0C" },
          { name:"Brown / Camel", count:6, pct:43, shades:WT_PAL.brownGroup },
          { name:"Beige / Cream", count:5, pct:36, shades:WT_PAL.beigeGroup },
          { name:"Blue", count:5, pct:36, shades:WT_PAL.blueGroup },
          { name:"Navy", count:1, pct:7, note:"The week's only shade-level blue on record", sw:"#1B2A4A" },
        ]),
        wtCat("silhouette", [
          { name:"Wide leg", count:8, pct:57 },
          { name:"Relaxed / Straight", count:7, pct:50 },
          { name:"Long coat", count:4, pct:29 },
        ]),
        wtCat("material", [
          { name:"Wool-look", count:6, pct:43 },
          { name:"Denim", count:5, pct:36 },
          { name:"Knit", count:4, pct:29 },
        ]),
        wtCat("pattern", [
          { name:"Plain", count:9, pct:64 },
          { name:"Check", count:4, pct:29, note:"The five-city high for check" },
          { name:"Stripe", count:1, pct:7 },
        ]),
        wtCat("details", [
          { name:"Scarf", count:11, pct:25, note:"Worn to be seen, with gloves" },
          { name:"Gloves", count:11, pct:25 },
          { name:"Sunglasses", count:7, pct:16 },
        ]),
      ]},
    ],
    foot:""
  },

  london: {
    heroNum:"39",
    heroLabel:"Trousers — London's No. 1 item, worn with long coats",
    nLine:"n = 81 · Women 33 · Men 48",
    intro:"London is the tailored city: trousers (58%) and long coats (43%) beat casual, leather shoes / loafers (33%) beat sneakers, and Camel / Tan browns (34%) nearly match Black (36%). It is also the plainest city — 81% no pattern. In the women's batch, bags (73%) edge even coats (67%).",
    groups:[{ label:"", base:"", cats:[
      wtCat("items", [
        { name:"Trousers", count:39, pct:58 },
        { name:"Bag", count:30, pct:45 },
        { name:"Long coat", count:29, pct:43 },
        { name:"Leather shoes / Loafers", count:22, pct:33, note:"Above sneakers (25%)" },
      ]),
      wtCat("colour", [
        { name:"Black", count:24, pct:36, sw:"#0B0B0C" },
        { name:"Brown / Tan / Camel", count:23, pct:34, note:"Nearly level with Black", shades:WT_PAL.brownGroup },
        { name:"Blue", count:22, pct:33, shades:WT_PAL.blueGroup },
        { name:"White", count:16, pct:24, sw:"#FFFFFF" },
        { name:"Navy", count:2, pct:3, note:"Recorded as its own shade in the coding batch", sw:"#1B2A4A" },
      ]),
      wtCat("silhouette", [
        { name:"Long", count:29, pct:43 },
        { name:"Wide / Baggy", count:25, pct:37 },
        { name:"Slim / Tailored", count:5, pct:7 },
        { name:"Oversized", count:4, pct:6 },
      ]),
      wtCat("material", [
        { name:"Denim", count:16, pct:24 },
        { name:"Knit", count:16, pct:24 },
        { name:"Wool / Tweed", count:11, pct:16 },
        { name:"Fur / Faux fur", count:7, pct:10 },
      ]),
      wtCat("pattern", [
        { name:"Plain", count:54, pct:81, note:"The five-city high — London skips print" },
        { name:"Stripe", count:5, pct:7 },
        { name:"Camouflage", count:2, pct:3 },
        { name:"Check / Houndstooth", count:2, pct:3 },
      ]),
      wtCat("details", [
        { name:"Sunglasses / Glasses", count:20, pct:30 },
        { name:"Cap / Hat", count:15, pct:22 },
        { name:"Scarf", count:5, pct:7 },
        { name:"Necktie", count:4, pct:6 },
      ]),
    ]}],
    foot:"Shares are % of the 67 tallied looks (of the 81 counted)."
  },

  newyork: {
    heroNum:"18",
    heroLabel:"Leather & denim — New York's twin top materials, 32% each; long & fur coats lead women's layers",
    nLine:"n = 52 · Women 28 · Men 24",
    intro:"New York is the only city where Black and Blue tie at the top (36% each) — denim culture, counted. Leather and denim tie as top materials (32% each). Women lead with long coats and fur (60% of the women's batch) and boots (60%); the blazer with a necktie (12%) is the street-tailoring signal.",
    groups:[{ label:"", base:"", cats:[
      wtCat("items", [
        { name:"Jeans", count:16, pct:29 },
        { name:"Boots", count:13, pct:23, note:"Women's batch: 60%" },
        { name:"Blazer", count:4, pct:7, note:"Worn with neckties — 12% of looks" },
      ], "Bags aren't ranked as an item: carried in 46% of looks (26), but bag types weren't recorded this week, so the carry rate is a contrast only."),
      wtCat("colour", [
        { name:"Black", count:20, pct:36, note:"Tied with Blue — the only tied city", sw:"#0B0B0C" },
        { name:"Blue / Navy", count:20, pct:36, note:"Primary count mixes Navy / Light Blue / Denim Blue shades", shades:WT_PAL.blueGroup },
        { name:"Brown", count:18, pct:32, shades:WT_PAL.brownGroup },
        { name:"White", count:11, pct:20, sw:"#FFFFFF" },
        { name:"Beige / Cream", count:9, pct:16, shades:WT_PAL.beigeGroup },
      ]),
      wtCat("silhouette", [
        { name:"Wide / Baggy", count:26, pct:46 },
        { name:"Long", count:13, pct:23 },
        { name:"Cropped / Short", count:10, pct:18 },
        { name:"Oversized coat", count:5, pct:9 },
      ]),
      wtCat("material", [
        { name:"Denim", count:18, pct:32, note:"Tied with Leather" },
        { name:"Leather", count:18, pct:32, note:"Jackets, boots & bags together" },
        { name:"Fur / Faux fur", count:6, pct:11, note:"Women's batch: 40%" },
        { name:"Suede", count:2, pct:4 },
      ]),
      wtCat("pattern", [
        { name:"Plain", count:33, pct:59 },
        { name:"Check / Plaid", count:6, pct:11 },
        { name:"Stripe", count:3, pct:5 },
        { name:"Patchwork", count:3, pct:5, note:"Women's batch: 30% — a small-base signal" },
      ]),
      wtCat("details", [
        { name:"Sunglasses", count:17, pct:30 },
        { name:"Cap / Hat", count:12, pct:21 },
        { name:"Necktie", count:7, pct:12, note:"The five-city high for ties" },
        { name:"Colour socks", count:3, pct:5 },
      ]),
    ]}],
    foot:"Shares are % of the 56 tallied looks."
  },

  seoul: {
    heroNum:"40",
    heroLabel:"Wide / baggy bottoms — Seoul's No. 1 silhouette, under puffers & fleece — not long coats",
    nLine:"n = 80 · Women 43 · Men 27 · incl. 10 gender-unknown",
    intro:"Seoul is not a coat city: long-coat silhouettes are just 6%, while puffers (11%), fleece (19%) and nylon (16%) build a technical layer over oversized tops (44%). Black saturates at 85% — the five-city extreme — and bags nearly disappear (18%, the lowest carry rate).",
    groups:[{ label:"", base:"", cats:[
      wtCat("items", [
        { name:"Wide / baggy pants", count:35, pct:44 },
        { name:"Tops", count:17, pct:21 },
        { name:"Hoodies", count:11, pct:14 },
        { name:"Puffers", count:9, pct:11, note:"The technical outer layer — with fleece & nylon" },
      ]),
      wtCat("colour", [
        { name:"Black", count:68, pct:85, note:"Saturation — the five-city high", sw:"#0B0B0C" },
        { name:"Brown / Beige", count:26, pct:32, shades:WT_PAL.brownGroup },
        { name:"Grey", count:21, pct:26, shades:WT_PAL.greyGroup },
        { name:"White / Cream", count:19, pct:24, shades:WT_PAL.whiteGroup },
        { name:"Blue / Navy", count:9, pct:11, shades:WT_PAL.blueGroup },
        { name:"Red", count:8, pct:10, sw:"#A6192E" },
      ]),
      wtCat("silhouette", [
        { name:"Wide / baggy bottom", count:40, pct:50 },
        { name:"Oversized top", count:35, pct:44 },
        { name:"Fitted / slim", count:5, pct:6 },
        { name:"Long coat", count:5, pct:6, note:"Just 6% — Seoul is the exception" },
      ]),
      wtCat("material", [
        { name:"Fleece", count:15, pct:19, note:"Technical, not tailored" },
        { name:"Knit", count:14, pct:18 },
        { name:"Nylon", count:13, pct:16 },
        { name:"Cotton / Jersey", count:13, pct:16 },
      ]),
      wtCat("pattern", [
        { name:"Plain", count:56, pct:70 },
        { name:"Graphic / Lettering", count:12, pct:15, note:"Almost all of Seoul's pattern is logos & lettering" },
        { name:"Camouflage", count:3, pct:4 },
        { name:"Pinstripe", count:1, pct:1 },
      ]),
      wtCat("details", [
        { name:"Bag", count:14, pct:18, note:"The lowest carry rate of the five cities" },
        { name:"Beanie", count:8, pct:10 },
        { name:"Cap / Hat", count:8, pct:10 },
        { name:"Sunglasses", count:6, pct:8 },
      ]),
    ]}],
    foot:""
  },
};

const WT_COUNT_TABS = [
  ["all","All Cities"], ["tokyo","Tokyo"], ["paris","Paris"],
  ["london","London"], ["newyork","New York"], ["seoul","Seoul"],
];

/* Shared across the five cities — this week's cross-city findings.
   No week-on-week change: there is no previous counted week yet. */
const WT_SHARED = [
  ["Wide / baggy bottoms", "In all 5 cities — 145 of 364 looks (40%)"],
  ["Long coats", "Lead in 4 of 5 cities — not Seoul"],
  ["Black", "No. 1 colour in every city — 178 looks (49%)"],
  ["Fur / faux fur", "A top material in 4 cities"],
  ["Plain patterns", "Dominate everywhere — 209 looks (57%)"],
];
const WT_FLOW = "Flow — Paris → New York → London · Seoul → Tokyo";

/* AI TREND cards — elements verified in the final count (pro analysis §6).
   Like counts start at 0; shared counts come from the likes API. */
const WT_AI = [
  { gender:"Women", imgKey:"women", title:"Black long coat × wide-leg trousers × shoulder bag",
    copy:"Built from the week's verified elements: long coats lead women's layers in London (67%), New York (60%) and Paris (40%), black is No. 1 in every city, and the bag is a shoulder bag — the most-read bag type in this week's posts.", likes:0,
    chips:["Long coat · black","Wide-leg trousers","Shoulder bag"] },
  { gender:"Men", imgKey:"men", title:"Camel / brown long wool coat × wide trousers",
    copy:"A camel-brown long wool coat over wide trousers, with leather shoes and a scarf — Paris men's tailoring (long overcoat 36%, leather shoes 45%, scarf 25%) meets London's long coats (43%) and trousers (58%).", likes:0,
    chips:["Long wool coat · camel / brown","Wide trousers","Leather shoes","Scarf"] },
];
