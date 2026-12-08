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
  { id:"london",  name:"London",   day:"Tuesday",  n:53, accounts:["@uniformdisplay","@the___gloss"],
    areas:["Shoreditch","Soho","Camden","Notting Hill","Dalston"] },
  { id:"newyork", name:"New York", day:"Monday",   n:177, accounts:["@watchingnewyork","@ootd"],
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
        { name:"Scarf", count:25, pct:6.9 },
        { name:"Hat — type not recorded", count:25, pct:6.9, note:"Week-1 records kept these as cap / hat without a type split" },
        { name:"Baseball cap", count:22, pct:6 },
        { name:"Gloves", count:19, pct:5.2 },
        { name:"Beanie", count:11, pct:3 },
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
        { name:"Hat — type not recorded", count:5, pct:8 },
        { name:"Baseball cap", count:4, pct:6 },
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
    heroNum:"53",
    heroLabel:"Long coats lead both genders — 61% of women's looks, 25% of men's",
    nLine:"n = 53 · Women 33 · Men 20",
    intro:"London is the long-coat week: women run on long coats (61%) over black trousers or denim, with shoulder bags as the detail; men follow with long coats (25%) but on thin evidence — only 9 of 20 outer colours were recorded. Fur (18% of women's looks) is the second outer story.",
    groups:[
      { label:"Women", base:"n = 33 looks", cats:[
        wtCat("items", [
          { name:"Long coats", count:20, pct:60.6, note:"The No. 1 item — fur-trim, puffer and floral variations included" },
          { name:"Duffle coats", count:3, pct:9.1 },
          { name:"Fur coats", count:3, pct:9.1 },
          { name:"Leather jackets", count:2, pct:6.1 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — outer main colour, share of looks", rows:[
          { name:"Black", count:9, pct:27.3, sw:"#0B0B0C", note:"The No. 1 outer colour" },
          { name:"Cream", count:6, pct:18.2, sw:"#F5EEDD" },
          { name:"Camel", count:5, pct:15.2, sw:"#C19A6B" },
          { name:"Brown (shade unknown)", count:5, pct:15.2, sw:"#6F4E37", note:"Listed separately — never a headline" },
          { name:"Dark Brown", count:3, pct:9.1, sw:"#3B2416" }
        ], foot:"" },
        wtCat("silhouette", [
          { name:"Wide bottoms", count:8, pct:24.2 },
        ], "Only wide bottoms were recorded; the other 25 looks have no silhouette record."),
        wtCat("material", [
          { name:"Fur", count:6, pct:18.2 },
          { name:"Leather", count:2, pct:6.1 },
          { name:"Tweed", count:1, pct:3 },
          { name:"Velvet", count:1, pct:3 },
        ], "Recorded for 10 of 33 looks only — the ranking is among recorded looks."),
        wtCat("pattern", [
          { name:"Floral", count:1, pct:3 },
          { name:"Check", count:1, pct:3 },
          { name:"Black-white scarf", count:1, pct:3 },
        ], "Recorded for 3 of 33 looks only — 'plain dominates' is not claimed."),
        wtCat("details", [
          { name:"Shoulder bags", count:15, pct:45.5, note:"83% of the 18 bag-carrying looks" },
          { name:"Hats", count:5, pct:15.2, note:"Berets 4 · wide-brim 1" },
          { name:"Sunglasses", count:4, pct:12.1 },
        ]),
      ]},
      { label:"Men", base:"n = 20 looks", cats:[
        wtCat("items", [
          { name:"Long coats", count:5, pct:25, note:"The No. 1 item family — long coats 3 + overcoats 2" },
          { name:"Duffle coats", count:3, pct:15 },
        ], "All other items appear once each."),
        { id:"colour", title:"Colour", note:"Palette · shade-level — outer main colour, share of looks", rows:[
          { name:"Black", count:2, pct:10, sw:"#0B0B0C", note:"The No. 1 recorded outer colour — one look ahead of the next" },
          { name:"Olive", count:1, pct:5 },
          { name:"Cream", count:1, pct:5, sw:"#F5EEDD" },
          { name:"Dark Brown", count:1, pct:5, sw:"#3B2416" },
          { name:"Tan", count:1, pct:5, sw:"#D2B48C" },
          { name:"Camel", count:1, pct:5, sw:"#C19A6B" }
        ], foot:"Recorded for 9 of 20 looks only; 11 looks (55%) are unrecorded." },
        wtCat("silhouette", [
          { name:"Wide / Loose bottoms", count:3, pct:15 },
        ], "No other silhouette was recorded."),
        wtCat("material", [
          { name:"Suede", count:2, pct:10 },
          { name:"Leather", count:1, pct:5 },
        ], "Recorded for 3 of 20 looks only — no ranking is made."),
        wtCat("pattern", [
          { name:"Pinstripe", count:2, pct:10 },
          { name:"Black-white scarf", count:1, pct:5 },
        ], "Recorded for 3 of 20 looks only."),
        wtCat("details", [
          { name:"Hats", count:4, pct:20, note:"Baseball caps 2 · fedora 1 · flat cap 1" },
          { name:"Sunglasses", count:3, pct:15 },
        ]),
      ]},
    ],
    foot:"London — week of Dec 1 – 7, 2026, counted in full from all 53 looks in the source posts (YouTube stills, Instagram embeds and the final patrol). Colours are outer main colours, share of looks. No week-on-week figures: last week's base was defined differently."
  },
  newyork: {
    heroNum:"177",
    heroLabel:"Looks counted in full — long coats × wide bottoms lead New York, on a denim lead for women",
    nLine:"n = 177 · Women 114 · Men 62 · plus 1 look with gender not recorded",
    intro:"Long coat families lead the outer layer for both genders — women 34%, men 29% — over wide bottoms. Women run on denim: jeans are the No. 1 item at 38%. Men run on trousers (63%), with baseball caps as the signature detail. Black is the No. 1 outer colour for both genders, and sunglasses sit at 32% of looks combined.",
    groups:[
      { label:"Women", base:"n = 114 looks", cats:[
        wtCat("items", [
          { name:"Jeans", count:43, pct:37.7, note:"The No. 1 item — wide fits lead (32)" },
          { name:"Trousers", count:36, pct:31.6, note:"Wide-leg trousers 29 of 36" },
          { name:"Long coats", count:33, pct:28.9, note:"The No. 1 outer layer — with trench coats, the long-coat family reaches 39 (34.2%)" },
          { name:"Leather jackets", count:14, pct:12.3 },
          { name:"Fur items", count:12, pct:10.5, note:"Fur coats 7 + cropped fur jackets 5" },
          { name:"Skirts", count:11, pct:9.6 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — one main colour per garment area, share of looks", rows:[
          { name:"Outer — Black", count:38, pct:33.3, sw:"#0B0B0C", note:"The No. 1 outer colour" },
          { name:"Outer — Brown", count:14, pct:12.3, sw:"#6F4E37" },
          { name:"Outer — Cream", count:9, pct:7.9, sw:"#F5EEDD" },
          { name:"Bottoms — Black", count:36, pct:31.6, sw:"#0B0B0C" },
          { name:"Bottoms — Denim Blue", count:18, pct:15.8, sw:"#4A6FA5" },
          { name:"Bottoms — Sky Blue", count:17, pct:14.9, sw:"#87CEEB" }
        ], foot:"" },
        wtCat("silhouette", [
          { name:"Wide bottoms", count:66, pct:57.9 },
          { name:"Straight bottoms", count:14, pct:12.3 },
        ]),
        wtCat("material", [
          { name:"Leather-type", count:22, pct:19.3, note:"Outer material — the No. 1 among recorded looks" },
          { name:"Fur", count:17, pct:14.9 },
          { name:"Wool", count:6, pct:5.3 },
        ], "Outer material, counted by appearance. Not recorded for 49 looks (43.0%) — the ranking is among recorded looks."),
        wtCat("pattern", [
          { name:"Plain", count:86, pct:75.4 },
          { name:"Check", count:9, pct:7.9, note:"Looks including a check pattern" },
        ]),
        wtCat("details", [
          { name:"Shoulder bags", count:58, pct:50.9, note:"61% of the 95 bag-carrying looks" },
          { name:"Sunglasses", count:35, pct:30.7 },
          { name:"Boots", count:32, pct:28.1 },
          { name:"Loafers", count:18, pct:15.8 },
          { name:"Glasses", count:8, pct:7 },
          { name:"Hats", count:15, pct:13.2, note:"Baseball caps 6 · beanies 4 · berets 3" },
        ]),
      ]},
      { label:"Men", base:"n = 62 looks", cats:[
        wtCat("items", [
          { name:"Trousers", count:39, pct:62.9, note:"The No. 1 item group — wide 18 · straight 13" },
          { name:"Jeans", count:18, pct:29, note:"Wide fits 11 of 18" },
          { name:"Long coats", count:15, pct:24.2, note:"With trench coats, the long-coat family reaches 18 (29.0%)" },
          { name:"Military jackets", count:9, pct:14.5, note:"Bomber types 6 of 9" },
          { name:"Leather jackets", count:4, pct:6.5 },
          { name:"Blazers", count:3, pct:4.8 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — one main colour per garment area, share of looks", rows:[
          { name:"Outer — Black", count:15, pct:24.2, sw:"#0B0B0C", note:"The No. 1 outer colour" },
          { name:"Outer — Brown", count:8, pct:12.9, sw:"#6F4E37" },
          { name:"Outer — Beige", count:5, pct:8.1, sw:"#E3D5C0" },
          { name:"Bottoms — Black", count:23, pct:37.1, sw:"#0B0B0C" },
          { name:"Bottoms — Denim Blue", count:9, pct:14.5, sw:"#4A6FA5" },
          { name:"Bottoms — Indigo", count:6, pct:9.7, sw:"#2C3E70" }
        ], foot:"" },
        wtCat("silhouette", [
          { name:"Wide bottoms", count:29, pct:46.8 },
          { name:"Straight bottoms", count:20, pct:32.3 },
        ]),
        wtCat("material", [
          { name:"Leather-type", count:11, pct:17.7, note:"Outer material — the No. 1 among recorded looks" },
          { name:"Wool", count:7, pct:11.3 },
          { name:"Tweed", count:3, pct:4.8 },
        ], "Outer material, counted by appearance. Not recorded for 26 looks (41.9%) — the ranking is among recorded looks."),
        wtCat("pattern", [
          { name:"Plain", count:41, pct:66.1 },
          { name:"Patterned", count:21, pct:33.9, note:"Stripe 7 · check 6 · herringbone 3 included" },
        ]),
        wtCat("details", [
          { name:"Baseball caps", count:18, pct:29, note:"The signature detail" },
          { name:"Hats worn", count:29, pct:46.8 },
          { name:"Sunglasses", count:21, pct:33.9 },
          { name:"Boots", count:12, pct:19.4 },
          { name:"Glasses", count:3, pct:4.8 },
        ]),
      ]},
    ],
    foot:"New York — week of Dec 6 – 12, 2026, recounted in full from all 177 looks in the source posts (the other cities show their Nov 28 – Dec 5 count until their own day). Colours are counted as one main colour per garment area (outer / bottoms), so colour rows are shares of looks. Material is counted by look, by appearance. Week-on-week figures are reference values only, because last week's base was defined differently: sunglasses 31.8% combined (+1.8pt on last week) and wide bottoms 54.0% combined (+8.0pt)."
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
        { name:"Baseball cap", count:6, pct:7.5 },
        { name:"Sunglasses", count:6, pct:8 },
        { name:"Hat — type not recorded", count:2, pct:2.5 },
      ]),
    ]}],
    foot:""
  },
};

const WT_COUNT_TABS = [
  ["all","All Cities"], ["tokyo","Tokyo"], ["paris","Paris"],
  ["london","London"], ["newyork","New York"], ["seoul","Seoul"],
];

/* ---------- Hero rotation ----------
   Weekday heroes carry that day's city face; Saturday carries the
   five-city roundup; Sunday is governed by the Best Look hero mode.
   A city's entry is added on its own update day, from its final
   counted data. "roundup" mirrors the static hero in index.html. */
const WT_HEROES = {
  newyork: {
    kicker:"Monday · New York · Dec 6 – 12, 2026",
    title:"Long coats and wide jeans take New York.",
    lede:"177 street looks counted in New York this week. Long coat families lead the outer layer for women (34%) and men (29%) alike, worn over wide legs — and sunglasses sit at 31.8% of looks combined.",
    stats:[["177","Looks counted (n)"],["20","Looks shown"],["34%","Jeans — women & men combined (61 of 177)"]],
    imgKey:"ny-women",
    imgAlt:"AI-generated trend look: a woman in a black wool-look long coat and wide jeans with a black shoulder bag and sunglasses crossing a New York street",
    capTitle:"Black wool-look long coat × wide jeans × shoulder bag × sunglasses",
    capNote:"Built from New York's counted elements this week."
  },
  london: {
    kicker:"Tuesday · London · Dec 1 – 7, 2026",
    title:"Long coats take London.",
    lede:"53 street looks counted in London this week. Long coats lead for women (61%) and men (25%) alike — black is the No. 1 outer colour for women (27%), and shoulder bags sit at 45% of women's looks.",
    stats:[["53","Looks counted (n)"],["20","Looks shown"],["61%","Long coats — women (20 of 33)"]],
    imgKey:"london-women",
    imgAlt:"AI-generated trend look: a woman in a black fur-collar long coat and wide black trousers with a shoulder bag and sunglasses crossing a London street",
    capTitle:"Black fur-collar long coat × wide black trousers × shoulder bag × sunglasses",
    capNote:"Built from London's counted elements this week."
  },
  roundup: {
    kicker:"This Week · Nov 28 – Dec 5, 2026",
    title:"Wide, baggy bottoms — the one silhouette in all five cities.",
    lede:"364 street looks counted this week across five cities. Long coats lead in four of them — Seoul goes technical instead.",
    stats:[["364","Looks counted (n)"],["100","Looks shown"],["145","Wide & baggy bottoms"]],
    imgKey:"women",
    imgAlt:"AI-generated trend look: a woman in a black long coat and wide-leg trousers with a shoulder bag crossing a street",
    capTitle:"Black long coat × wide-leg trousers × shoulder bag",
    capNote:"Built from the elements counted this week."
  },
};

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
