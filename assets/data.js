/* Walkway Trends — production dataset (GENERATED — do not hand-edit)
   Generated from files/canonical-data.json by files/generate-site-data.py.
   Rolling current-week view: each city shows its latest posted week
   (see each panel's foot for its counted window). Percentages are share
   of looks unless a panel foot says otherwise; each row's denominator
   is recorded in canonical-data.json. */
"use strict";

const WT_WEEK = "Dec 14 – 20, 2026";

const WT_CITIES = [
  { id:"newyork", name:"New York", day:"Monday",   n:62, accounts:["@watchingnewyork","@ootd"],
    areas:["SoHo","Bushwick","Williamsburg","Lower East Side","Chelsea"] },
  { id:"london",  name:"London",   day:"Tuesday",  n:90, accounts:["@uniformdisplay","@the___gloss"],
    areas:["Shoreditch","Soho","Camden","Notting Hill","Dalston"] },
  { id:"seoul",   name:"Seoul",    day:"Wednesday", n:72, accounts:["@jaggadatv","@howmuch_official"],
    areas:["Seongsu","Hannam","Hongdae","Apgujeong","Mangwon"] },
  { id:"paris",   name:"Paris",    day:"Thursday", n:46, accounts:["@parisontrend","@ootd"],
    areas:["Le Marais","Saint-Germain","Canal Saint-Martin","Oberkampf","Palais Royal"] },
  { id:"tokyo",   name:"Tokyo",    day:"Friday",   n:50, accounts:["@drop_tokyo","@stylearena.jp"],
    areas:["Harajuku","Shibuya","Daikanyama","Shimokitazawa","Ginza"] },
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
    heroNum:"398",
    heroLabel:"Black is No. 1 in all five cities — long coats lead in three, wide bottoms run through all five",
    nLine:"n = 398 · New York 177 · London 53 · Seoul 72 · Paris 46 · Tokyo 50",
    intro:"Jeans (95) and long coats (93) run nearly tied at the top of Week 2, with wide-leg trousers (76) third. Black is the No. 1 colour in all five cities — 233 summed main-colour records — and plain beats print everywhere (233 of 398 looks). The shared story splits by city: long coats lead New York, London and Paris, while Seoul and Tokyo go without them (4 and 2 looks).",
    groups:[{ label:"", base:"", cats:[
      wtCat("items", [
        { name:"Jeans", count:95, pct:23.9, note:"The No. 1 item — New York women lead at 38%; London has no jeans row in its panel" },
        { name:"Long coats", count:93, pct:23.4, note:"Lead in New York (48), London (25) and Paris (14); Seoul 4 and Tokyo 2" },
        { name:"Wide-Leg Trousers", count:76, pct:19.1, note:"Subtype sum — New York 47 · Seoul 12 · Tokyo 11 · Paris 6; London subtypes not recorded" },
        { name:"Leather jackets", count:31, pct:7.8, note:"New York 18 · Seoul 5 · Tokyo 5 · London 2 · Paris 1" },
        { name:"Knit sweaters", count:24, pct:6, note:"Paris 11 · Tokyo 7 · Seoul 6" },
        { name:"Puffer jackets", count:12, pct:3, note:"Seoul 9 · Paris 3 — the short technical outer" },
        { name:"Cardigans", count:12, pct:3, note:"Tokyo 9 · Seoul 3" },
        { name:"Long skirts", count:5, pct:1.3, note:"Tokyo's leading skirt subtype; skirt subtypes were not recorded in the other cities, so this is a Tokyo-only count" },
      ], "Bare 'Trousers' and bare 'Skirt' are not used as row names — subtypes are shown instead. The trousers family totals 122 where recorded (New York 75 · Seoul 19 · Tokyo 16 · Paris men 12), but the family name is not a headline."),
      wtCat("colour", [
        { name:"Black", count:233, pct:58.5, note:"No. 1 in every city — summed main-colour records, not looks (see foot)", sw:"#0B0B0C" },
        { name:"Denim Blue", count:45, pct:11.3, sw:"#4A6FA5" },
        { name:"Cream", count:24, pct:6, sw:"#F5EEDD" },
        { name:"Brown", count:22, pct:5.5, sw:"#6F4E37", note:"New York outer main colour only — other cities' brown shades are split and not summed here" },
        { name:"White", count:21, pct:5.3, sw:"#FFFFFF" },
      ], "Colour counts sum each city's panel rows on different bases — New York counts outer and bottoms separately, London counts outer only, Seoul / Paris / Tokyo count all-parts main-colour records — so the Black total (233) is a sum of records, shown as a share of 398 looks for scale only."),
      wtCat("silhouette", [
        { name:"Wide bottoms", count:143, pct:35.9, note:"The one silhouette direction in all five cities" },
        { name:"Straight bottoms", count:42, pct:10.6 },
        { name:"Oversized", count:26, pct:6.5, note:"Seoul, Paris and Tokyo only — not recorded in the New York or London panels" },
        { name:"Long", count:15, pct:3.8, note:"Seoul, Paris and Tokyo only" },
      ], "Wide bottoms sums the 'Wide bottoms', 'Wide' and 'Wide / Loose bottoms' rows of the city panels."),
      wtCat("material", [
        { name:"Leather", count:57, pct:14.3, note:"New York counts leather-type outer material" },
        { name:"Denim", count:39, pct:9.8, note:"Seoul, Paris and Tokyo only — not recorded in the New York or London panels" },
        { name:"Knit", count:37, pct:9.3, note:"Seoul, Paris and Tokyo only" },
        { name:"Fur", count:32, pct:8, note:"New York, London, Paris and Tokyo — weak in Seoul" },
        { name:"Wool", count:21, pct:5.3, note:"Includes wool-look (Paris, Tokyo)" },
      ], "Counted by look, by appearance. Material rows were not recorded for every city, so each total covers only the cities listed in its note."),
      wtCat("pattern", [
        { name:"Plain", count:233, pct:58.5, note:"Solid beats print in every city" },
        { name:"Check", count:25, pct:6.3, note:"Includes New York men's check 6, recorded inside its Patterned row" },
        { name:"Stripe", count:20, pct:5, note:"Includes New York men's stripe 7, recorded inside its Patterned row" },
        { name:"Graphic / Print", count:10, pct:2.5 },
      ], "London pattern rows were recorded for 3 looks only, so London contributes 1 check to the totals above."),
      wtCat("details", [
        { name:"Shoulder bags", count:97, pct:24.4, note:"The most-read bag type in every city that recorded one" },
        { name:"Sunglasses", count:91, pct:22.9 },
        { name:"Baseball caps", count:36, pct:9, note:"Includes caps recorded inside New York women's and London men's Hats rows" },
        { name:"Beanies", count:19, pct:4.8 },
      ], "Bag types were recorded for only part of each city's looks — no carry rate is calculated."),
    ]}],
    foot:"Week 2 totals (Dec 1 – 12, 2026; each city counted its own window): each count sums the five city panels; each % is the share of all 398 looks. Where a city panel did not record a row (e.g. London jeans, New York knit), that city contributes 0 to the sum. No week-on-week figures: last week's base was defined differently."
  },
  newyork: {
    heroNum:"62",
    heroLabel:"Jeans 41% leads women — Black × Wide-Leg Trousers 33% leads men",
    nLine:"n = 62 · Women 41 · Men 21",
    intro:"Jeans are the No. 1 item for women at 41%, with wide fits leading; wide-leg trousers lead men at 33%. Wide bottoms run through both genders — 59% of women's looks and 67% of men's. Black is the No. 1 colour for both genders (16% of women's colour records, 19% of men's), though its centre has moved from outer layers to shoes. Sunglasses sit at 24% of looks combined.",
    groups:[
      { label:"Women", base:"n = 41 looks", cats:[
        wtCat("items", [
          { name:"Jeans", count:17, pct:41.5, note:"The No. 1 item — wide fits lead (10 of 17)" },
          { name:"Wide-Leg Trousers", count:11, pct:26.8, note:"Of the trousers family of 11; all are wide-leg" },
          { name:"Long coats", count:9, pct:22, note:"With trench coats, the long-coat family reaches 13 (31.7%)" },
          { name:"Knit Sweater", count:6, pct:14.6, note:"The leading recorded top" },
          { name:"Fur items", count:6, pct:14.6, note:"Fur jackets 4 · fur coats 2" },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 164 / Men 84)", rows:[
          { name:"Black", count:26, pct:15.9, sw:"#0B0B0C" },
          { name:"Sky Blue", count:12, pct:7.3, sw:"#87CEEB" },
          { name:"White", count:11, pct:6.7, sw:"#FFFFFF" },
          { name:"Denim Blue", count:8, pct:4.9, sw:"#4A6FA5" },
          { name:"Burgundy", count:7, pct:4.3, sw:"#6E1423" },
          { name:"Multicolour", count:13, pct:7.9 },
          { name:"Brown (shade unknown)", count:5, pct:3, sw:"#6F4E37" },
          { name:"Grey (shade unknown)", count:4, pct:2.4 }
        ], foot:"Multicolour records (13 of 164) and shade-unknown records (9 of 164) are listed separately and never used as a headline. 30 records (18.3%) have no colour recorded." },
        wtCat("silhouette", [
          { name:"Oversized", count:30, pct:73.2 },
          { name:"Wide bottoms", count:24, pct:58.5 },
          { name:"Straight bottoms", count:4, pct:9.8 },
        ]),
        wtCat("material", [
          { name:"Denim", count:20, pct:48.8 },
          { name:"Fur", count:6, pct:14.6 },
          { name:"Wool-look", count:6, pct:14.6 },
          { name:"Suede-look leather", count:5, pct:12.2 },
          { name:"Leather", count:3, pct:7.3 },
        ], "Counted by look, by appearance. Denim is the bottom material; the rest are outer materials. Leather-type combined is 8 (19.5%). Outer material not recorded for 8 looks (19.5%); 9 looks (22.0%) have no outer layer."),
        wtCat("pattern", [
          { name:"Plain", count:25, pct:61 },
          { name:"Floral", count:3, pct:7.3 },
          { name:"Leopard", count:2, pct:4.9 },
          { name:"Check (type unknown)", count:2, pct:4.9 },
          { name:"Graphic", count:2, pct:4.9 },
          { name:"Pattern unknown", count:4, pct:9.8 },
        ]),
        wtCat("details", [
          { name:"Shoulder bags", count:22, pct:53.7 },
          { name:"Sunglasses", count:6, pct:14.6 },
          { name:"Hats", count:6, pct:14.6 },
          { name:"Tote bags", count:4, pct:9.8 },
          { name:"Crossbody bags", count:4, pct:9.8 },
        ], "Bags are carried in 36 of 41 looks (87.8%); types are recorded for 31, 5 more are type-unknown. Hats: baseball caps 3 · wide-brim 1 · bucket 1 · fur-lined trapper 1 (no dictionary code). Footwear is not shown: unknown for 30 of 41 looks (73.2%)."),
      ]},
      { label:"Men", base:"n = 21 looks", cats:[
        wtCat("items", [
          { name:"Wide-Leg Trousers", count:7, pct:33.3, note:"Of the trousers family of 13; all 7 are wide-leg" },
          { name:"Wide Jeans", count:6, pct:28.6, note:"All 6 jeans are wide fits" },
          { name:"Knit Sweater", count:5, pct:23.8, note:"The leading top" },
          { name:"Long coats", count:3, pct:14.3 },
          { name:"Leather jackets", count:2, pct:9.5 },
          { name:"Cardigan", count:2, pct:9.5 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 164 / Men 84)", rows:[
          { name:"Black", count:16, pct:19, sw:"#0B0B0C" },
          { name:"Sky Blue", count:6, pct:7.1, sw:"#87CEEB" },
          { name:"Ivory", count:3, pct:3.6, sw:"#FFFFF0" },
          { name:"Chocolate", count:3, pct:3.6, sw:"#3B2416" },
          { name:"White", count:3, pct:3.6, sw:"#FFFFFF" },
          { name:"Beige", count:3, pct:3.6, sw:"#E3D5C0" },
          { name:"Tan", count:3, pct:3.6, sw:"#D2B48C" },
          { name:"Multicolour", count:6, pct:7.1 },
          { name:"Brown (shade unknown)", count:3, pct:3.6, sw:"#6F4E37" },
          { name:"Grey (shade unknown)", count:3, pct:3.6 }
        ], foot:"Multicolour records (6 of 84) and shade-unknown records (7 of 84) are listed separately and never used as a headline. 17 records (20.2%) have no colour recorded." },
        wtCat("silhouette", [
          { name:"Oversized", count:14, pct:66.7 },
          { name:"Wide bottoms", count:14, pct:66.7 },
          { name:"Straight bottoms", count:4, pct:19 },
        ]),
        wtCat("material", [
          { name:"Denim", count:6, pct:28.6 },
          { name:"Wool-look", count:5, pct:23.8 },
          { name:"Leather", count:2, pct:9.5 },
        ], "Counted by look, by appearance. Denim is the bottom material; the rest are outer materials. Outer material not recorded for 10 looks (47.6%); 2 looks (9.5%) have no outer layer. Fur 1 and Nylon 1 also recorded."),
        wtCat("pattern", [
          { name:"Plain", count:12, pct:57.1 },
          { name:"Patterned", count:9, pct:42.9, note:"10 pattern types, one look each; 1 look carries 2 patterns (Leopard + Stripe)" },
        ]),
        wtCat("details", [
          { name:"Sunglasses", count:9, pct:42.9 },
          { name:"Baseball caps", count:4, pct:19 },
          { name:"Beanie", count:2, pct:9.5 },
          { name:"Backpacks", count:2, pct:9.5 },
          { name:"Tote bags", count:2, pct:9.5 },
          { name:"Shoulder bags", count:2, pct:9.5 },
        ], "Only confirmed kinds are shown. Hat-wearing and bag-carrying rates are not asserted: hat type is unknown for 14 looks (66.7%) and bag type for 12 (57.1%)."),
      ]},
    ],
    foot:"New York — week of Dec 6 – 12, 2026, counted in full from all 62 looks in the source posts. Colours are all main colours combined across garment areas, share of main-colour records (Women 164 / Men 84). Material is counted by look, by appearance. No week-on-week figures: last week's base was defined differently."
  },
  london: {
    heroNum:"90",
    heroLabel:"Black × Long Coats 37% leads women — Black × Knit Sweaters 37% leads men",
    nLine:"n = 90 · Women 60 · Men 30",
    intro:"Long coats are the No. 1 item for women at 37%, over wide-leg trousers at 30%; knit sweaters lead men at 37%, with straight bottoms ahead of wide. Black is the No. 1 colour for both genders (23% of women's colour records, 33% of men's), followed by chocolate. Shoulder bags sit at 35% of women's looks; hats at 33% of men's.",
    groups:[
      { label:"Women", base:"n = 60 looks", cats:[
        wtCat("items", [
          { name:"Long Coats", count:22, pct:36.7, note:"The No. 1 item — 17 of 22 are wool-look" },
          { name:"Wide-Leg Trousers", count:18, pct:30, note:"Of the trousers family of 25; 18 are wide-leg" },
          { name:"Knit Sweater", count:16, pct:26.7, note:"Including 7 turtlenecks; top type unknown for 23 looks" },
          { name:"Ballet Flats", count:12, pct:20 },
          { name:"High-Cut Boots", count:12, pct:20 },
          { name:"Jeans", count:11, pct:18.3, note:"Straight 5 · wide 4 · flare 2" },
          { name:"Maxi Skirts", count:7, pct:11.7, note:"Skirts split maxi 7 · mini 5 · pleated 2" },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 240 / Men 120)", rows:[
          { name:"Black", count:55, pct:22.9, sw:"#0B0B0C" },
          { name:"White", count:19, pct:7.9, sw:"#FFFFFF" },
          { name:"Chocolate", count:17, pct:7.1, sw:"#3B2416" },
          { name:"Red", count:12, pct:5, sw:"#A6192E" },
          { name:"Denim Blue", count:10, pct:4.2, sw:"#4A6FA5" },
          { name:"Multicolour", count:26, pct:10.8 },
          { name:"Colour unknown", count:26, pct:10.8 }
        ], foot:"Multicolour records (26 of 240) and unknown-colour records (26 of 240) are listed separately and never used as a headline. 12 records are no-layer (NONE)." },
        wtCat("silhouette", [
          { name:"Long", count:31, pct:51.7, note:"Silhouette tags; multiple tags per look" },
          { name:"Wide", count:27, pct:45 },
          { name:"Oversized", count:26, pct:43.3 },
        ]),
        wtCat("material", [
          { name:"Wool-look", count:23, pct:38.3, note:"Outer main material" },
          { name:"Knit", count:18, pct:30, note:"Tops material; unknown for 30 looks" },
          { name:"Denim", count:12, pct:20, note:"Bottom material; unknown for 40 looks" },
          { name:"Leather", count:8, pct:13.3, note:"Outer main material" },
          { name:"Fur", count:6, pct:10, note:"Outer main material; real/faux not distinguished" },
        ], "Counted by look, by appearance. Wool-look, leather and fur are outer main materials; knit is tops material; denim is bottom material."),
        wtCat("pattern", [
          { name:"Plain", count:35, pct:58.3 },
          { name:"Patterned", count:24, pct:40, note:"Stripe 8 · graphic 6 · floral 3 · glen check 3" },
          { name:"Check (type unknown)", count:1, pct:1.7 },
        ]),
        wtCat("details", [
          { name:"Sunglasses", count:29, pct:48.3, note:"One source post supplies 24 of 60 looks — read with care" },
          { name:"Shoulder bags", count:21, pct:35 },
          { name:"Tote bags", count:11, pct:18.3 },
          { name:"Hats", count:8, pct:13.3, note:"Baseball caps 3 · beanies 2 · beret 1 · type unknown 2" },
        ], "Bag type is unknown for 13 of 60 looks, so bag shares are a floor. Sunglasses are concentrated in one source post."),
      ]},
      { label:"Men", base:"n = 30 looks", cats:[
        wtCat("items", [
          { name:"Knit Sweater", count:11, pct:36.7, note:"The No. 1 item — including 6 turtlenecks; top type unknown for 10 looks" },
          { name:"Jeans", count:10, pct:33.3, note:"Straight 7 · wide 3" },
          { name:"Loafers", count:10, pct:33.3 },
          { name:"Straight Trousers", count:10, pct:33.3, note:"Of the trousers family of 18; straight 10 · wide 7 · flare 1" },
          { name:"Derby Shoes", count:9, pct:30 },
          { name:"Long Coats", count:8, pct:26.7, note:"All 8 are wool-look" },
          { name:"Leather Jackets", count:5, pct:16.7 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 240 / Men 120)", rows:[
          { name:"Black", count:39, pct:32.5, sw:"#0B0B0C" },
          { name:"Chocolate", count:10, pct:8.3, sw:"#3B2416" },
          { name:"Mid Grey", count:7, pct:5.8, sw:"#8A8D8F" },
          { name:"Beige", count:6, pct:5, sw:"#E3D5C0" },
          { name:"White", count:5, pct:4.2, sw:"#FFFFFF" },
          { name:"Colour unknown", count:13, pct:10.8 },
          { name:"Multicolour", count:1, pct:0.8 }
        ], foot:"Unknown-colour records (13 of 120) and multicolour records (1 of 120) are listed separately and never used as a headline. 4 records are no-layer (NONE)." },
        wtCat("silhouette", [
          { name:"Straight bottoms", count:17, pct:56.7, note:"Bottom subtype basis" },
          { name:"Wide bottoms", count:11, pct:36.7, note:"Bottom subtype basis" },
          { name:"Wide", count:9, pct:30, note:"Silhouette tags; multiple tags per look" },
          { name:"Long", count:8, pct:26.7 },
          { name:"Baggy", count:5, pct:16.7 },
          { name:"Tailored", count:5, pct:16.7 },
        ]),
        wtCat("material", [
          { name:"Knit", count:12, pct:40, note:"Tops material; unknown for 10 looks" },
          { name:"Denim", count:10, pct:33.3, note:"Bottom material; unknown for 19 looks" },
          { name:"Wool-look", count:9, pct:30, note:"Outer main material" },
          { name:"Leather", count:4, pct:13.3, note:"Outer main material" },
        ], "Counted by look, by appearance. Wool-look and leather are outer main materials; knit is tops material; denim is bottom material."),
        wtCat("pattern", [
          { name:"Plain", count:17, pct:56.7, note:"Plain only" },
          { name:"Patterned", count:13, pct:43.3, note:"Graphic 3 · glen check, tartan, paisley, dot, stripe and camouflage 1 each" },
          { name:"Check (type unknown)", count:4, pct:13.3 },
        ]),
        wtCat("details", [
          { name:"Hats", count:10, pct:33.3, note:"Baseball caps 4 · beanies 3 · casquettes 2 · flat cap 1" },
          { name:"Sunglasses", count:5, pct:16.7 },
          { name:"Glasses", count:5, pct:16.7 },
          { name:"Top-handle bags", count:4, pct:13.3 },
        ], "Bag type is unknown for 8 of 30 looks and 10 looks carry no bag, so bag shares are a floor."),
      ]},
    ],
    foot:"London — week of Dec 6 – 12, 2026, counted in full from all 90 looks in the source posts. Colours are all main colours combined across garment areas, share of main-colour records (Women 240 / Men 120). Material is counted by look, by appearance. No week-on-week figures: this week's source mix differs from last week's, so changes are reference only."
  },
  seoul: {
    heroNum:"72",
    heroLabel:"Jeans and trousers tie for women at 21% each — men's black trousers lead at 34%",
    nLine:"n = 72 · Women 39 · Men 32 · plus 1 look with gender not recorded",
    intro:"Seoul is still not a long-coat city: long coats are just 4 of the 71 gendered looks. Women run on jeans and trousers (21% each) over knit and fleece tops; men run on black trousers (34%) under short technical outers — puffers and military jackets tie at 16% each. Black is the No. 1 main colour for men (32% of records) and women (16%, weak).",
    groups:[
      { label:"Women", base:"n = 39 looks", cats:[
        wtCat("items", [
          { name:"Jeans", count:8, pct:20.5, note:"The No. 1 item — tied with trousers; no black jeans recorded" },
          { name:"Hoodie", count:6, pct:15.4 },
          { name:"Knit sweater", count:6, pct:15.4 },
          { name:"Puffer jacket", count:4, pct:10.3 },
          { name:"Sweatshirt", count:4, pct:10.3 },
          { name:"Cardigan", count:3, pct:7.7 },
        ], "Long coats 2 · military jackets 1 — Seoul is not a long-coat city."),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 76 / Men 60)", rows:[
          { name:"Black", count:12, pct:15.8, sw:"#0B0B0C", note:"The No. 1 main colour — but weak: next is White at 7" },
          { name:"White", count:7, pct:9.2, sw:"#FFFFFF" },
          { name:"Light Grey", count:6, pct:7.9, sw:"#C9CCCE" },
          { name:"Blue (shade unknown)", count:6, pct:7.9, note:"Listed separately — never a headline" },
          { name:"Cream", count:5, pct:6.6, sw:"#F5EEDD" },
          { name:"Brown (shade unknown)", count:5, pct:6.6, sw:"#6F4E37", note:"Listed separately — never a headline" },
          { name:"Denim Blue", count:3, pct:3.9, sw:"#4A6FA5" },
          { name:"Tan", count:3, pct:3.9, sw:"#D2B48C" },
          { name:"Chocolate", count:3, pct:3.9, sw:"#3B2416" },
          { name:"Navy", count:3, pct:3.9, sw:"#1B2A4A" },
          { name:"Grey (shade unknown)", count:3, pct:3.9, note:"Listed separately — never a headline" }
        ], foot:"Shade-unknown records (15 of 76) are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Oversized", count:7, pct:17.9, note:"The leading silhouette tag" },
          { name:"Wide", count:2, pct:5.1 },
          { name:"Baggy", count:1, pct:2.6 },
          { name:"Slim", count:1, pct:2.6 },
          { name:"Long", count:1, pct:2.6 },
          { name:"Cropped", count:1, pct:2.6 },
        ], "Tags on 13 of 39 looks only — the silhouette read is thin."),
        wtCat("material", [
          { name:"Knit", count:11, pct:28.2, note:"The No. 1 material by appearance" },
          { name:"Fleece", count:10, pct:25.6 },
          { name:"Denim", count:8, pct:20.5 },
          { name:"Leather", count:3, pct:7.7 },
          { name:"Shearing", count:2, pct:5.1 },
          { name:"Corduroy", count:2, pct:5.1 },
          { name:"Nylon", count:2, pct:5.1 },
          { name:"Down", count:2, pct:5.1 },
        ], "Counted by look, by appearance. Material recorded for 43 garment records only — not every look has a material record."),
        wtCat("pattern", [
          { name:"Plain", count:30, pct:76.9 },
          { name:"Stripe", count:3, pct:7.7 },
          { name:"Graphic / Print", count:3, pct:7.7 },
          { name:"Check (type unknown)", count:2, pct:5.1 },
          { name:"Pattern unknown", count:1, pct:2.6 },
        ]),
        wtCat("details", [
          { name:"Shoulder bags", count:8, pct:20.5, note:"Of the 12 looks with a bag type recorded" },
          { name:"Baseball caps", count:4, pct:10.3 },
          { name:"Beanies", count:3, pct:7.7 },
          { name:"Sunglasses", count:3, pct:7.7 },
        ], "Bag types recorded for 12 of 39 looks only — no carry rate is calculated."),
      ]},
      { label:"Men", base:"n = 32 looks", cats:[
        wtCat("items", [
          { name:"Wide-Leg Trousers", count:8, pct:25, note:"Of the trousers family of 11; bare 'Trousers' is not used as a headline" },
          { name:"Jeans", count:9, pct:28.1 },
          { name:"Puffer jacket", count:5, pct:15.6, note:"Tied as the top outer layer" },
          { name:"Military jacket", count:5, pct:15.6, note:"Tied as the top outer layer" },
          { name:"Leather jacket", count:4, pct:12.5 },
          { name:"Hoodie", count:4, pct:12.5 },
          { name:"Cargo pants", count:3, pct:9.4 },
        ], "Long coats 2 · tailored jackets 2 · fur jackets 2."),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 76 / Men 60)", rows:[
          { name:"Black", count:19, pct:31.7, sw:"#0B0B0C", note:"The No. 1 main colour — in 53% of looks" },
          { name:"Mid Grey", count:6, pct:10, sw:"#8A8D8F" },
          { name:"Brown (shade unknown)", count:4, pct:6.7, sw:"#6F4E37", note:"Listed separately — never a headline" },
          { name:"Khaki", count:4, pct:6.7 },
          { name:"Denim Blue", count:3, pct:5, sw:"#4A6FA5" },
          { name:"Blue (shade unknown)", count:3, pct:5, note:"Listed separately — never a headline" },
          { name:"Light Grey", count:2, pct:3.3, sw:"#C9CCCE" },
          { name:"Wine", count:2, pct:3.3 },
          { name:"Chocolate", count:2, pct:3.3, sw:"#3B2416" },
          { name:"Red", count:2, pct:3.3, sw:"#A6192E" },
          { name:"Forest", count:2, pct:3.3 },
          { name:"Charcoal", count:2, pct:3.3, sw:"#3A3F44" },
          { name:"Olive", count:2, pct:3.3 }
        ], foot:"Shade-unknown records (7 of 60) are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide bottoms", count:10, pct:31.2, note:"Bottom subtype — the only silhouette record" },
          { name:"Straight bottoms", count:5, pct:15.6 },
        ], "No silhouette tags were recorded (0 of 32 looks); these are bottom subtypes."),
        wtCat("material", [
          { name:"Denim", count:10, pct:31.2, note:"The No. 1 material by appearance" },
          { name:"Leather", count:6, pct:18.8, note:"8 records" },
          { name:"Fleece", count:5, pct:15.6 },
          { name:"Cotton", count:4, pct:12.5 },
          { name:"Down", count:3, pct:9.4 },
          { name:"Knit", count:3, pct:9.4 },
          { name:"Nylon", count:3, pct:9.4 },
        ], "Counted by look, by appearance."),
        wtCat("pattern", [
          { name:"Plain", count:24, pct:75 },
          { name:"Graphic / Print", count:3, pct:9.4 },
          { name:"Stripe", count:2, pct:6.2 },
          { name:"Camouflage", count:2, pct:6.2 },
          { name:"Pattern unknown", count:1, pct:3.1 },
        ]),
        wtCat("details", [
          { name:"Beanies", count:6, pct:18.8 },
          { name:"Baseball caps", count:4, pct:12.5 },
          { name:"Shoulder bags", count:2, pct:6.2, note:"Of the 4 looks with a bag type recorded" },
          { name:"Glasses", count:2, pct:6.2 },
          { name:"Sunglasses", count:1, pct:3.1 },
        ], "Bag types recorded for 4 of 32 looks only — no carry rate is calculated."),
      ]},
    ],
    foot:"Seoul — week of Dec 1 – 7, 2026, counted in full from all 72 looks in the source posts (MUSINSA SNAP street snaps and Instagram embeds). Colours are all main colours combined across garment areas, share of main-colour records (Women 76 / Men 60). No week-on-week figures: last week's base was defined differently."
  },
  paris: {
    heroNum:"46",
    heroLabel:"Long coats lead Paris men at 50% — jeans lead women at 27%",
    nLine:"n = 46 · Women 26 · Men 20",
    intro:"Paris splits by gender: women run on jeans (27%) under long and fur coats, with black the No. 1 main colour (30% of colour records); men are the most tailored of the five cities — long coats lead at 50% and black dominates at 48% of colour records.",
    groups:[
      { label:"Women", base:"n = 26 looks", cats:[
        wtCat("items", [
          { name:"Jeans", count:7, pct:26.9, note:"The No. 1 item — wide fits lead (4 of 7)" },
          { name:"Long coat", count:4, pct:15.4 },
          { name:"Fur coat", count:4, pct:15.4, note:"Tied as the top outer layer" },
          { name:"Knit sweater", count:4, pct:15.4 },
          { name:"Puffer jacket", count:2, pct:7.7 },
        ], "Duffle coats 1 · trench coats 1 · fur jackets 1 · dresses 1."),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 47 / Men 48)", rows:[
          { name:"Black", count:14, pct:29.8, sw:"#0B0B0C", note:"The No. 1 main colour" },
          { name:"Beige", count:5, pct:10.6, sw:"#E3D5C0" },
          { name:"Denim Blue", count:4, pct:8.5, sw:"#4A6FA5" },
          { name:"White", count:3, pct:6.4, sw:"#FFFFFF" },
          { name:"Red", count:3, pct:6.4, sw:"#A6192E" },
          { name:"Burgundy", count:2, pct:4.3, sw:"#6E1423" },
          { name:"Purple", count:2, pct:4.3 },
          { name:"Multicolour", count:5, pct:10.6, note:"Listed separately — never a headline" },
          { name:"Grey (shade unknown)", count:3, pct:6.4, note:"Listed separately — never a headline" },
          { name:"Brown (shade unknown)", count:2, pct:4.3, sw:"#6F4E37", note:"Listed separately — never a headline" }
        ], foot:"Shade-unknown records (12 of 47) are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide", count:8, pct:30.8, note:"The leading silhouette tag" },
          { name:"Long", count:2, pct:7.7 },
          { name:"Oversized", count:2, pct:7.7 },
        ]),
        wtCat("material", [
          { name:"Denim", count:8, pct:30.8, note:"The No. 1 material by appearance" },
          { name:"Fur", count:5, pct:19.2 },
          { name:"Knit", count:4, pct:15.4 },
          { name:"Leather", count:2, pct:7.7 },
          { name:"Suede", count:1, pct:3.8 },
          { name:"Velour", count:1, pct:3.8 },
        ], "Counted by look, by appearance. Material recorded for 22 garment records only — not every look has a material record."),
        wtCat("pattern", [
          { name:"Plain", count:16, pct:61.5 },
          { name:"Leopard print", count:3, pct:11.5, note:"Animal prints total 5 of 26 looks" },
          { name:"Pattern unknown", count:3, pct:11.5 },
          { name:"Zebra print", count:1, pct:3.8 },
          { name:"Animal (type unknown)", count:1, pct:3.8 },
          { name:"Stripe", count:1, pct:3.8 },
          { name:"Check (type unknown)", count:1, pct:3.8 },
        ]),
        wtCat("details", [
          { name:"Sunglasses", count:7, pct:26.9 },
          { name:"Shoulder bags", count:4, pct:15.4, note:"Of the 9 looks with a bag type recorded" },
          { name:"Beanie", count:2, pct:7.7 },
          { name:"Beret", count:1, pct:3.8 },
        ], "Bag types recorded for 9 of 26 looks only — no carry rate is calculated."),
      ]},
      { label:"Men", base:"n = 20 looks", cats:[
        wtCat("items", [
          { name:"Long coat", count:10, pct:50, note:"The No. 1 item" },
          { name:"Knit sweater", count:7, pct:35 },
          { name:"Jeans", count:2, pct:10 },
          { name:"Tailored jacket", count:2, pct:10 },
        ], "Blazers 1 · leather jackets 1 · capes 1 · puffer jackets 1."),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 47 / Men 48)", rows:[
          { name:"Black", count:23, pct:47.9, sw:"#0B0B0C", note:"The No. 1 main colour — in 70% of looks" },
          { name:"White", count:4, pct:8.3, sw:"#FFFFFF" },
          { name:"Beige", count:2, pct:4.2, sw:"#E3D5C0" },
          { name:"Tan", count:2, pct:4.2, sw:"#D2B48C" },
          { name:"Denim Blue", count:2, pct:4.2, sw:"#4A6FA5" },
          { name:"Cream", count:2, pct:4.2, sw:"#F5EEDD" },
          { name:"Black (shade unknown)", count:5, pct:10.4, note:"Listed separately — never a headline" },
          { name:"Green (shade unknown)", count:2, pct:4.2, note:"Listed separately — never a headline" },
          { name:"Blue (shade unknown)", count:2, pct:4.2, note:"Listed separately — never a headline" }
        ], foot:"Shade-unknown records (11 of 48) are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Long", count:6, pct:30, note:"The leading silhouette tag" },
          { name:"Wide", count:3, pct:15 },
          { name:"Cropped", count:1, pct:5 },
          { name:"Oversized", count:1, pct:5 },
        ]),
        wtCat("material", [
          { name:"Knit", count:7, pct:35, note:"The No. 1 material by appearance" },
          { name:"Denim", count:2, pct:10 },
          { name:"Wool-look", count:2, pct:10 },
          { name:"Leather", count:2, pct:10 },
          { name:"Cotton", count:1, pct:5 },
          { name:"Corduroy", count:1, pct:5 },
        ], "Counted by look, by appearance. Material recorded for 15 garment records only — not every look has a material record."),
        wtCat("pattern", [
          { name:"Plain", count:11, pct:55 },
          { name:"Check (type unknown)", count:2, pct:10 },
          { name:"Stripe", count:2, pct:10 },
          { name:"Herringbone", count:2, pct:10 },
          { name:"Graphic / Print", count:1, pct:5 },
          { name:"Pattern unknown", count:2, pct:10 },
        ]),
        wtCat("details", [
          { name:"Sunglasses", count:8, pct:40 },
          { name:"Loafers", count:3, pct:15, note:"All black; shoe types recorded for 4 of 20 looks only" },
          { name:"Baseball caps", count:2, pct:10 },
          { name:"Beanie", count:1, pct:5 },
        ], "Bag types recorded for 0 of 20 looks — no bag rows."),
      ]},
    ],
    foot:"Paris — week of Dec 1 – 8, 2026, counted in full from all 46 looks in the source posts (Instagram embeds and YouTube interviews). Colours are all main colours combined across garment areas, share of main-colour records (Women 47 / Men 48). No week-on-week figures: last week's base was defined differently."
  },
  tokyo: {
    heroNum:"50",
    heroLabel:"Cardigan 23% leads women — Black × Wide-Leg Trousers 25% leads men",
    nLine:"n = 50 · Women 30 · Men 20",
    intro:"Tokyo closes Week 2 on knit cardigans and long skirts for women, and black leather jackets over wide-leg trousers for men. Black is the No. 1 main colour for both genders (42% of women's colour records, 39% of men's), long coats are nearly absent (2 of 50 looks), and the women's headline is the knit cardigan (7/30, 23.3%), the No. 1 specific item by count; the long-skirt shape (5) is the leading skirt subtype, from a skirt family of 9.",
    groups:[
      { label:"Women", base:"n = 30 looks", cats:[
        wtCat("items", [
          { name:"Cardigan", count:7, pct:23.3, note:"Headline item — the No. 1 specific item by count for women (7/30, 23.3%); worn as the outermost layer in 5 of 7 looks" },
          { name:"Wide-Leg Trousers", count:6, pct:20, note:"Of the trousers family of 9; bare 'Trousers' is not used as a headline" },
          { name:"Long Skirt", count:5, pct:16.7, note:"The long-skirt shape (maxi 3 + pleated 2); the skirt family is 9/30, but bare 'Skirt' is not used as a headline" },
          { name:"Knit sweater", count:3, pct:10 },
          { name:"Blazer", count:3, pct:10 },
          { name:"Jeans", count:3, pct:10, note:"Denim Blue 2 · Indigo 1; no black jeans" },
          { name:"Shorts", count:3, pct:10 },
          { name:"Long coat", count:2, pct:6.7 },
          { name:"Fur jacket", count:2, pct:6.7 },
        ], "Skirt family 9/30 and trousers family 9/30 tie as the top families; subtypes are shown above instead of the bare family names."),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 52 / Men 51)", rows:[
          { name:"Black", count:22, pct:42.3, sw:"#0B0B0C", note:"The No. 1 main colour — in 50.0% of looks" },
          { name:"Denim Blue", count:3, pct:5.8, sw:"#4A6FA5" },
          { name:"Pink", count:2, pct:3.8 },
          { name:"White", count:2, pct:3.8, sw:"#FFFFFF" },
          { name:"Charcoal", count:2, pct:3.8, sw:"#3A3F44" },
          { name:"Multicolour", count:8, pct:15.4, note:"Listed separately — never a headline" },
          { name:"Brown (shade unknown)", count:5, pct:9.6, sw:"#6F4E37", note:"Listed separately — never a headline" }
        ], foot:"Shade-unknown records (14 of 52) are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Oversized", count:9, pct:30, note:"The leading silhouette tag" },
          { name:"Wide", count:7, pct:23.3 },
          { name:"Long", count:6, pct:20 },
          { name:"Cropped", count:3, pct:10 },
        ]),
        wtCat("material", [
          { name:"Knit", count:8, pct:26.7, note:"The No. 1 material by appearance" },
          { name:"Wool-look", count:5, pct:16.7 },
          { name:"Leather", count:4, pct:13.3 },
          { name:"Denim", count:4, pct:13.3 },
          { name:"Velour", count:2, pct:6.7 },
          { name:"Fur", count:2, pct:6.7 },
        ], "Counted by look, by appearance."),
        wtCat("pattern", [
          { name:"Plain", count:15, pct:50 },
          { name:"Floral", count:4, pct:13.3 },
          { name:"Check (type unknown)", count:3, pct:10 },
          { name:"Stripe", count:3, pct:10 },
          { name:"Pattern unknown", count:3, pct:10 },
        ]),
        wtCat("details", [
          { name:"Shoulder bags", count:6, pct:20, note:"Of the 12 looks with a bag type recorded" },
          { name:"Glasses", count:3, pct:10 },
          { name:"Sunglasses", count:3, pct:10 },
          { name:"Beanie", count:2, pct:6.7 },
        ], "Bag types recorded for 12 of 30 looks only — no carry rate is calculated."),
      ]},
      { label:"Men", base:"n = 20 looks", cats:[
        wtCat("items", [
          { name:"Wide-Leg Trousers", count:5, pct:25, note:"The No. 1 headline — Black × Wide-Leg Trousers; of the trousers family of 7" },
          { name:"Jeans", count:5, pct:25, note:"Tied as the No. 1 item; wide fits 2 of 5" },
          { name:"Leather jacket", count:4, pct:20, note:"All Black, all leather — Tokyo's signature outer, carried from Week 1" },
          { name:"Knit sweater", count:4, pct:20 },
          { name:"Cargo pants", count:2, pct:10 },
          { name:"Cardigan", count:2, pct:10 },
        ], "Trousers family 7/20 is the top family; the subtype name is used instead of the bare family name. The leather-jacket + wide-leg-trousers pairing in the AI image is a composite of the two lead elements, not an observed single look."),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 52 / Men 51)", rows:[
          { name:"Black", count:20, pct:39.2, sw:"#0B0B0C", note:"The No. 1 main colour — in 65.0% of looks" },
          { name:"White", count:5, pct:9.8, sw:"#FFFFFF" },
          { name:"Denim Blue", count:3, pct:5.9, sw:"#4A6FA5" },
          { name:"Tan", count:3, pct:5.9, sw:"#D2B48C" },
          { name:"Indigo", count:2, pct:3.9, sw:"#2C3E70" },
          { name:"Beige", count:2, pct:3.9, sw:"#E3D5C0" },
          { name:"Grey (shade unknown)", count:4, pct:7.8, note:"Listed separately — never a headline" },
          { name:"Brown (shade unknown)", count:3, pct:5.9, sw:"#6F4E37", note:"Listed separately — never a headline" },
          { name:"Multicolour", count:2, pct:3.9, note:"Listed separately — never a headline" }
        ], foot:"Shade-unknown records (10 of 51) are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Oversized", count:7, pct:35, note:"Tied as the leading silhouette tag" },
          { name:"Wide", count:7, pct:35, note:"Tied as the leading silhouette tag" },
          { name:"Straight", count:3, pct:15 },
          { name:"Cropped", count:2, pct:10 },
          { name:"Slim", count:1, pct:5 },
        ]),
        wtCat("material", [
          { name:"Denim", count:7, pct:35, note:"The No. 1 material by appearance" },
          { name:"Leather", count:4, pct:20 },
          { name:"Knit", count:4, pct:20 },
          { name:"Cotton", count:3, pct:15 },
          { name:"Fur", count:2, pct:10 },
          { name:"Corduroy", count:2, pct:10 },
        ], "Counted by look, by appearance."),
        wtCat("pattern", [
          { name:"Plain", count:10, pct:50 },
          { name:"Stripe", count:2, pct:10 },
          { name:"Graphic / Print", count:2, pct:10 },
          { name:"Check (type unknown)", count:1, pct:5 },
          { name:"Dot", count:1, pct:5 },
          { name:"Camouflage", count:1, pct:5 },
          { name:"Pattern unknown", count:4, pct:20 },
        ]),
        wtCat("details", [
          { name:"Sunglasses", count:6, pct:30 },
          { name:"Shoulder bags", count:4, pct:20, note:"Of the 6 looks with a bag type recorded" },
          { name:"Glasses", count:3, pct:15 },
          { name:"Beanie", count:1, pct:5 },
        ], "Bag types recorded for 6 of 20 looks only — no carry rate is calculated."),
      ]},
    ],
    foot:"Tokyo — week of Dec 3 – 9, 2026, counted in full from all 50 looks in the source posts (Instagram and FASHIONSNAP). Colours are all main colours combined across garment areas, share of main-colour records (Women 52 / Men 51). No week-on-week figures: last week's base was defined differently."
  },
};

const WT_COUNT_TABS = [
  ["all","All Cities"], ["newyork","New York"], ["london","London"],
  ["seoul","Seoul"], ["paris","Paris"], ["tokyo","Tokyo"],
];

/* ---------- Hero rotation ----------
   Weekday heroes carry that day's city face; Saturday carries the
   five-city roundup; Sunday is governed by the Best Look hero mode.
   A city's entry is added on its own update day, from its final
   counted data. "roundup" mirrors the static hero in index.html. */
const WT_HEROES = {
  newyork: {
    kicker:"Monday · New York · Dec 6 – 12, 2026",
    title:"Jeans and wide-leg trousers take New York.",
    lede:"62 street looks counted in New York this week. Jeans lead women at 41% and wide-leg trousers lead men at 33% — and Black is the No. 1 colour for both genders.",
    stats:[["62","Looks counted (n)"],["20","Looks shown"],["41%","Jeans — women (17 of 41)"]],
    imgKey:"ny-women",
    imgAlt:"AI-generated trend look: a woman in a charcoal wool-look long coat and sky-blue wide jeans with a shoulder bag crossing a New York street",
    capTitle:"Charcoal wool-look long coat × wide jeans × shoulder bag",
    capNote:"Built from New York's counted elements this week."
  },
  london: {
    kicker:"Tuesday · London · Dec 6 – 12, 2026",
    title:"Long coats and knit sweaters take London.",
    lede:"90 street looks counted in London this week. Long coats lead women at 37% and knit sweaters lead men at 37% — and Black is the No. 1 colour for both genders.",
    stats:[["90","Looks counted (n)"],["20","Looks shown"],["37%","Long coats — women (22 of 60)"]],
    imgKey:"london-women",
    imgAlt:"AI-generated trend look: a woman in a black wool-look long coat and black wide-leg trousers with a shoulder bag and ballet flats crossing a London street",
    capTitle:"Black wool-look long coat × black wide-leg trousers × shoulder bag × ballet flats",
    capNote:"Built from London's counted elements this week."
  },
  seoul: {
    kicker:"Wednesday · Seoul · Dec 1 – 7, 2026",
    title:"Jeans and trousers take Seoul.",
    lede:"72 street looks counted in Seoul this week. Jeans and trousers tie as the women’s No. 1 item at 21% each, men’s black trousers lead at 34% — and Seoul is still not a long-coat city, with long coats in just 4 of the 71 gendered looks.",
    stats:[["72","Looks counted (n)"],["20","Looks shown"],["21%","Jeans — the No. 1 item (women)"]],
    imgKey:"seoul-women",
    imgAlt:"AI-generated trend look: a woman in a white oversized knit, blue denim jeans and white sneakers crossing a Seoul street",
    capTitle:"White oversized knit × blue denim jeans × white sneakers",
    capNote:"Built from Seoul's counted elements this week."
  },
  paris: {
    kicker:"Thursday · Paris · Dec 1 – 8, 2026",
    title:"Long coats take Paris.",
    lede:"46 street looks counted in Paris this week. Long coats lead men at 50% and jeans lead women at 27% — black is the No. 1 main colour for both genders, at 48% of men's colour records and 30% of women's.",
    stats:[["46","Looks counted (n)"],["20","Looks shown"],["50%","Long coat — the No. 1 item (men)"]],
    imgKey:"paris-women",
    imgAlt:"AI-generated trend look: a woman in a black long coat and blue wide jeans with a knit top crossing a Paris street",
    capTitle:"Black long coat × blue wide jeans × knit top",
    capNote:"Built from Paris's counted elements this week."
  },
  tokyo: {
    kicker:"Friday · Tokyo · Dec 3 – 9, 2026",
    title:"Cardigans and wide-leg trousers take Tokyo.",
    lede:"50 street looks counted in Tokyo this week. Cardigans lead women at 23% and black wide-leg trousers lead men at 25% — black is the No. 1 main colour for both genders, at 42% of women's colour records and 39% of men's.",
    stats:[["50","Looks counted (n)"],["20","Looks shown"],["23%","Cardigan — the No. 1 item (women)"]],
    imgKey:"tokyo-women",
    imgAlt:"AI-generated trend look: a woman in a black knit cardigan and long pleated skirt with black boots crossing a Tokyo street",
    capTitle:"Black knit cardigan × long pleated skirt × black boots",
    capNote:"Built from Tokyo's counted elements this week."
  },
  roundup: {
    kicker:"This Week · Dec 1 – 12, 2026",
    title:"Black is No. 1 in all five cities — long coats lead in three, wide bottoms run through all five.",
    lede:"398 street looks counted this week across five cities. Jeans and long coats run nearly tied at the top — and black is No. 1 in every city.",
    stats:[["398","Looks counted (n)"],["100","Looks shown"],["233","Black — No. 1 in all 5"]],
    imgKey:"saturday-women",
    imgAlt:"AI-generated trend look: a woman in a black long coat and blue wide jeans with a black shoulder bag and sunglasses crossing a street",
    capTitle:"Black wool-look long coat × blue wide jeans × shoulder bag × sunglasses",
    capNote:"Built from the elements counted this week."
  },
};

/* Latest actually published city + roundup currency (C-058).
   Hero / Count initial tab follow these, never the weekday:
   an unposted city's hero/panel above is its previous week. */
const WT_LATEST_PUBLISHED = { city:"london", week:"2026-W51", postedAt:"2026-12-15T18:30:00+09:00" };
const WT_ROUNDUP = { week:"2026-W50", postedAt:"2026-12-12T18:30:00+09:00", current:false };

/* Shared across the five cities — this week's cross-city findings.
   No week-on-week change: there is no previous counted week yet. */
const WT_SHARED = [
  ["Jeans", "No. 1 item — 95 of 398 looks (24%)"],
  ["Long coats", "Lead in 3 of 5 cities — rare in Seoul & Tokyo"],
  ["Wide-leg trousers", "Third at 76 of 398 looks (19%) — wide bottoms run through all five"],
  ["Black", "No. 1 colour in every city — 233 looks (58%)"],
  ["Plain patterns", "Dominate everywhere — 233 of 398 looks (58%)"],
];
const WT_FLOW = "Flow — Paris → New York → London · Seoul → Tokyo";

/* AI TREND cards — elements verified in the final count (pro analysis §6).
   Like counts start at 0; shared counts come from the likes API. */
const WT_AI = [
  { gender:"Women", imgKey:"saturday-women", title:"Black wool-look long coat × blue wide jeans × shoulder bag × sunglasses",
    copy:"Built from the week's verified elements: a black wool-look long coat over blue wide jeans — jeans are the No. 1 item at 95 of 398 looks (24%), long coats second at 93 — with a black shoulder bag and sunglasses. Long coats lead women's layers in London (61%) and New York (29%). Blue, not black, jeans: black jeans contradict this week's counts.", likes:0,
    chips:["Long coat · Black","Blue wide jeans","Shoulder bag","Sunglasses"] },
  { gender:"Men", imgKey:"saturday-men", title:"Black wool-look long coat × black wide-leg trousers × sunglasses",
    copy:"Built from the week's verified elements: a black wool-look long coat over black wide-leg trousers — wide bottoms run through all five cities at 143 of 398 looks (36%) — with sunglasses. Long coats lead men's layers in Paris (50%) and London (25%), and black is the No. 1 colour in every city at 233 of 398 looks (58%).", likes:0,
    chips:["Long coat · Black","Wide-leg trousers · Black","Sunglasses"] },
];

/* WT_SITE_CONFIG: Sunday Best Look (C-054). data.js loads
   after the inline config in index.html, so this wins. */
window.WT_SITE_CONFIG = { heroMode: "auto" };
