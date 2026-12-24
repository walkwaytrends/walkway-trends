/* Walkway Trends — production dataset (GENERATED — do not hand-edit)
   Generated from files/canonical-data.json by files/generate-site-data.py.
   Rolling current-week view: each city shows its latest posted week
   (see each panel's foot for its counted window). Percentages are share
   of looks unless a panel foot says otherwise; each row's denominator
   is recorded in canonical-data.json. */
"use strict";

const WT_WEEK = "Dec 21 – 27, 2026";

const WT_CITIES = [
  { id:"newyork", name:"New York", day:"Monday",   n:121, accounts:["@watchingnewyork","@ootd"],
    areas:["SoHo","Bushwick","Williamsburg","Lower East Side","Chelsea"] },
  { id:"london",  name:"London",   day:"Tuesday",  n:64, accounts:["@uniformdisplay","@the___gloss"],
    areas:["Shoreditch","Soho","Camden","Notting Hill","Dalston"] },
  { id:"seoul",   name:"Seoul",    day:"Wednesday", n:51, accounts:["@jaggadatv","@howmuch_official"],
    areas:["Seongsu","Hannam","Hongdae","Apgujeong","Mangwon"] },
  { id:"paris",   name:"Paris",    day:"Thursday", n:60, accounts:["@parisontrend","@ootd"],
    areas:["Le Marais","Saint-Germain","Canal Saint-Martin","Oberkampf","Palais Royal"] },
  { id:"tokyo",   name:"Tokyo",    day:"Friday",   n:61, accounts:["@drop_tokyo","@stylearena.jp"],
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
    heroNum:"334",
    heroLabel:"Wide-leg trousers lead in all five cities — black is No.1 colour everywhere, long coats concentrate in London and Paris",
    nLine:"n = 334 · New York 62 · London 90 · Seoul 63 · Paris 58 · Tokyo 61",
    intro:"Wide-leg trousers (88 of 334 looks, 26.3%), knit sweaters (78, 23.4%) and long coats (71, 21.3%) appear in all five cities, though long coats concentrate in London and Paris and are weaker in Seoul and Tokyo. Black is the No.1 colour for women and men in every city — 328 of 1,122 main-colour records (29.2% of records, not looks) — and chocolate appears in all five cities (66 records, 5.9%). Jeans (56, 16.8%) appear in four cities, not Seoul.",
    groups:[{ label:"", base:"", cats:[
      wtCat("items", [
        { name:"Wide-Leg Trousers", count:88, pct:26.3, note:"No.1 item, in all 5 cities — Paris highest at 20 of 58 looks (34.5%), London lowest at 18 of 90 (20.0%); no London men row" },
        { name:"Knit Sweaters", count:78, pct:23.4, note:"In all 5 cities — men 42 of 144 looks (29.2%) ahead of women 36 of 190 (18.9%); no Paris women row" },
        { name:"Long Coats", count:71, pct:21.3, note:"In all 5 cities but concentrated in London (30) and Paris (18) — weaker in Seoul (4) and Tokyo (7)" },
        { name:"Jeans", count:56, pct:16.8, note:"4 cities — no Seoul row (Wide Jeans is a separate row); not a five-city common item" },
        { name:"Leather Jackets", count:29, pct:8.7, note:"In all 5 cities, but Paris-led: 12 of 58 Paris looks (20.7%)" },
        { name:"Loafers", count:23, pct:6.9, note:"2 cities only — London, Paris" },
        { name:"Wide Jeans", count:17, pct:5.1, note:"3 cities, men only — kept separate from Jeans" },
        { name:"Ballet Flats", count:12, pct:3.6, note:"1 city only — London" },
        { name:"High-Cut Boots", count:12, pct:3.6, note:"1 city only — London" },
        { name:"Maxi Skirts", count:12, pct:3.6, note:"2 cities only — London, Tokyo" },
        { name:"Mini Skirts", count:11, pct:3.3, note:"3 cities only — Seoul, Paris, Tokyo" },
        { name:"Puffer Jackets", count:11, pct:3.3, note:"2 cities only — Seoul, Tokyo" },
        { name:"Straight Trousers", count:10, pct:3, note:"1 city only — London" },
        { name:"Derby Shoes", count:9, pct:2.7, note:"1 city only — London" },
        { name:"Hoodies", count:7, pct:2.1, note:"2 cities only — Seoul, Tokyo" },
        { name:"Short Coats", count:7, pct:2.1, note:"2 cities only — Paris, Tokyo" },
        { name:"Fur Coats", count:6, pct:1.8, note:"2 cities only — Paris, Tokyo" },
        { name:"Military Jackets", count:5, pct:1.5, note:"2 cities only — Seoul, Tokyo" },
        { name:"Blazers", count:3, pct:0.9, note:"1 city only — Tokyo" },
        { name:"Cardigan", count:3, pct:0.9, note:"2 cities only — New York, Tokyo" },
        { name:"Sweatshirts", count:3, pct:0.9, note:"1 city only — Tokyo" },
        { name:"Chino Pants", count:2, pct:0.6, note:"1 city only — Tokyo" },
        { name:"Denim Jackets", count:2, pct:0.6, note:"1 city only — Tokyo" },
        { name:"Fur Jackets", count:2, pct:0.6, note:"1 city only — Tokyo" },
        { name:"Vests", count:2, pct:0.6, note:"1 city only — Tokyo" },
        { name:"Windbreakers", count:2, pct:0.6, note:"1 city only — Tokyo" },
      ], "Counts sum the city panels' rows; a city or gender with no row is not necessarily zero. Fur items 6 (New York women) is a catch-all and is listed in the panel foot, not as a trend row."),
      { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of 1,122 main-colour records (Women 632 / Men 490)", rows:[
        { name:"Black", count:328, pct:29.2, note:"No.1 colour for women and men in all 5 cities — share of main-colour records, not looks (see foot)", sw:"#0B0B0C" },
        { name:"White", count:75, pct:6.7, note:"In all 5 cities — share of main-colour records, not looks", sw:"#FFFFFF" },
        { name:"Chocolate", count:66, pct:5.9, note:"In all 5 cities (New York men only) — thickest in Paris, London and Seoul, thin in New York and Tokyo; share of main-colour records, not looks", sw:"#3B2416" },
        { name:"Denim Blue", count:31, pct:2.8, note:"4 cities — no Seoul row", sw:"#4A6FA5" },
        { name:"Mid Grey", count:30, pct:2.7, note:"4 cities — no New York row", sw:"#8A8D8F" },
        { name:"Sky Blue", count:30, pct:2.7, note:"4 cities — no London row", sw:"#87CEEB" },
        { name:"Burgundy", count:21, pct:1.9, note:"4 cities — no London row", sw:"#6E1423" },
        { name:"Navy", count:20, pct:1.8, note:"3 cities only — Seoul, Paris, Tokyo", sw:"#1B2A4A" },
        { name:"Beige", count:18, pct:1.6, note:"4 cities — no Seoul row", sw:"#E3D5C0" },
        { name:"Red", count:14, pct:1.2, note:"2 cities only — London, Tokyo", sw:"#A6192E" },
        { name:"Charcoal", count:13, pct:1.2, note:"3 cities only — Seoul, Paris, Tokyo", sw:"#3A3F44" },
        { name:"Olive", count:13, pct:1.2, note:"3 cities only — Seoul, Paris, Tokyo", sw:"#6F7248" },
        { name:"Cream", count:10, pct:0.9, note:"3 cities only — Seoul, Paris, Tokyo", sw:"#F5EEDD" },
        { name:"Indigo", count:4, pct:0.4, note:"1 city only — Tokyo", sw:"#2C3E70" },
        { name:"Forest", count:3, pct:0.3, note:"1 city only — Tokyo", sw:"#2E4B3F" },
        { name:"Ivory", count:3, pct:0.3, note:"1 city only — New York", sw:"#FFFFF0" },
        { name:"Khaki", count:3, pct:0.3, note:"1 city only — Tokyo", sw:"#C3B091" },
        { name:"Light Grey", count:3, pct:0.3, note:"1 city only — Tokyo", sw:"#C9CCCE" },
        { name:"Tan", count:3, pct:0.3, note:"1 city only — New York", sw:"#D2B48C" },
        { name:"Cobalt", count:2, pct:0.2, note:"1 city only — Tokyo", sw:"#0047AB" },
        { name:"Magenta", count:2, pct:0.2, note:"1 city only — Tokyo", sw:"#C2185B" },
        { name:"Pink", count:2, pct:0.2, note:"1 city only — Tokyo", sw:"#E7A6B7" }
      ], foot:"Denominator definitions differ by city (see panel foot). Multicolour 54, Colour unknown 39 and shade-unknown rows are listed in the panel foot, never as headline rows." },
      wtCat("silhouette", [
        { name:"Oversized", count:133, pct:39.8, note:"In all 5 cities — strongest in New York (44 of 62) and Seoul (36 of 63), weakest in Paris (9 of 58); no London men row" },
        { name:"Wide", count:119, pct:35.6, note:"4 cities — New York records Wide bottoms instead (separate row, not merged)" },
        { name:"Long", count:83, pct:24.9, note:"4 cities — no New York row; follows the London/Paris long-coat concentration" },
        { name:"Wide bottoms", count:49, pct:14.7, note:"New York and London wording — kept separate from Wide (4 cities), not merged" },
        { name:"Straight bottoms", count:25, pct:7.5, note:"2 cities only — New York, London" },
        { name:"Slim", count:14, pct:4.2, note:"3 cities only — Seoul, Paris, Tokyo" },
        { name:"Cropped", count:13, pct:3.9, note:"3 cities only — Seoul, Paris, Tokyo" },
        { name:"Tailored", count:9, pct:2.7, note:"2 cities only — London, Seoul" },
        { name:"Baggy", count:5, pct:1.5, note:"1 city only — London" },
        { name:"Straight", count:5, pct:1.5, note:"2 cities only — Seoul, Paris" },
      ], "Wide and Wide bottoms, Straight and Straight bottoms are kept as separate rows as recorded — not merged."),
      wtCat("material", [
        { name:"Denim", count:91, pct:27.2, note:"No.1 material, in all 5 cities — including Seoul, where Jeans has no row" },
        { name:"Knit", count:75, pct:22.5, note:"4 cities — no New York material row" },
        { name:"Wool-look", count:50, pct:15, note:"In all 5 cities but concentrated in London (32) and New York (11); material judged by appearance" },
        { name:"Leather", count:49, pct:14.7, note:"In all 5 cities, but Paris-led at 21 of 58 looks (36.2%); material judged by appearance" },
        { name:"Fur", count:15, pct:4.5, note:"3 cities — Fur / Faux Fur (Paris, Tokyo) is a separate row, not merged; material judged by appearance" },
        { name:"Fur / Faux Fur", count:13, pct:3.9, note:"Paris and Tokyo — Fur (New York, London, Seoul) is a separate row, not merged; material judged by appearance" },
        { name:"Down", count:7, pct:2.1, note:"3 cities only — Seoul, Paris, Tokyo" },
        { name:"Suede-look leather", count:5, pct:1.5, note:"1 city only — New York" },
        { name:"Corduroy", count:2, pct:0.6, note:"1 city only — Tokyo" },
        { name:"Fleece", count:2, pct:0.6, note:"1 city only — Tokyo" },
        { name:"Nylon", count:2, pct:0.6, note:"1 city only — Tokyo" },
        { name:"Tweed", count:2, pct:0.6, note:"1 city only — Tokyo" },
      ], "Counted by look, by appearance (wool is Wool-look). Fur and Fur / Faux Fur are kept separate as recorded."),
      wtCat("pattern", [
        { name:"Plain", count:222, pct:66.5, note:"In all 5 cities — solid beats print everywhere, highest in Paris (47 of 58)" },
        { name:"Graphic / Print", count:6, pct:1.8, note:"1 city only — Tokyo" },
        { name:"Leopard", count:5, pct:1.5, note:"3 cities only — New York, Paris, Tokyo" },
        { name:"Floral", count:4, pct:1.2, note:"2 cities only — New York, Tokyo" },
        { name:"Stripe", count:3, pct:0.9, note:"1 city only — Tokyo" },
        { name:"Camo", count:2, pct:0.6, note:"1 city only — Tokyo" },
        { name:"Dot", count:2, pct:0.6, note:"1 city only — Tokyo" },
        { name:"Graphic", count:2, pct:0.6, note:"1 city only — New York" },
        { name:"Lettering", count:2, pct:0.6, note:"1 city only — Tokyo" },
      ], "Patterned 63, Check (type unknown) 19 and Pattern unknown 4 are catch-alls, listed in the panel foot, never as headline rows."),
      wtCat("details", [
        { name:"Sunglasses", count:83, pct:24.9, note:"In all 5 cities — London women concentrated in one source post; weak in Seoul and Tokyo" },
        { name:"Shoulder bags", count:66, pct:19.8, note:"In all 5 cities — women 55 of 190 looks, men 11 of 144; bag kind often unrecorded, so read as a lower bound" },
        { name:"Tote bags", count:42, pct:12.6, note:"In all 5 cities — Tokyo men include 6 looks of one person; bag kind often unrecorded, so read as a lower bound" },
        { name:"Eyeglasses", count:17, pct:5.1, note:"2 cities only — Paris, Tokyo" },
        { name:"Baseball caps", count:16, pct:4.8, note:"2 cities only — New York, Tokyo" },
        { name:"Crossbody bags", count:8, pct:2.4, note:"3 cities only — New York, Paris, Tokyo" },
        { name:"Top-handle bags", count:8, pct:2.4, note:"2 cities only — London, Tokyo" },
        { name:"Glasses", count:5, pct:1.5, note:"1 city only — London" },
        { name:"Beanie", count:3, pct:0.9, note:"2 cities only — New York, Tokyo" },
        { name:"Shopper bags", count:3, pct:0.9, note:"1 city only — Tokyo" },
        { name:"Backpacks", count:2, pct:0.6, note:"1 city only — New York" },
      ], "Bag kind is often unrecorded, so bag shares are a floor. Hats 56 is a catch-all (kinds recorded separately in Tokyo), listed in the panel foot."),
    ]}],
    foot:"Week 3 totals (Dec 6 – 12, 2026): each count sums the five city panels' women and men rows; item, silhouette, material, pattern and detail % are shares of all 334 looks, colour % are shares of 1,122 main-colour records. Colour denominators are defined differently by city (New York and London count a four-part frame including multicolour and unknown records; Seoul, Paris and Tokyo exclude unknown and no-layer records), so colour shares are not directly comparable between cities. A city or gender with no row for an element is not necessarily zero — sums are panel-row based and read as lower bounds. Catch-all rows are not shown as trend rows: Multicolour 54, Colour unknown 39, Brown (shade unknown) 14, Grey (shade unknown) 7 and Black (shade unknown) 4 of 1,122 colour records; Patterned 63, Check (type unknown) 19 and Pattern unknown 4 of 334 looks; Hats 56 of 334 looks (hat kinds recorded separately in Tokyo); Fur items 6 of 334 looks (New York women). Count-1 rows are not displayed. No week-on-week figures: last week's city sizes and source mix differ too much to compare."
  },
  newyork: {
    heroNum:"121",
    heroLabel:"Jeans 54% leads women — Long Coats 38% leads men",
    nLine:"n = 121 · Women 74 · Men 47",
    intro:"Jeans are the No. 1 item for women at 54%, with wide fits leading, while long coats lead men at 38%. Wide bottoms run through both genders — 51% of women's looks and 47% of men's. Black is the No. 1 colour for both genders (23% of women's colour records, 20% of men's), with chocolate second for both at 7%. Sunglasses sit at 36% of women's looks and 40% of men's.",
    groups:[
      { label:"Women", base:"n = 74 looks", cats:[
        wtCat("items", [
          { name:"Jeans", count:40, pct:54.1, note:"The No. 1 item — wide fits lead (22 of 40); indigo 13, denim blue 13, sky blue 7; black jeans only 1" },
          { name:"Knit Sweaters", count:19, pct:25.7, note:"Top type unknown for 36 looks" },
          { name:"Long Coats", count:15, pct:20.3, note:"Wool-look in 14 of 15; black 3, chocolate 3" },
          { name:"Wide-Leg Trousers", count:14, pct:18.9, note:"Of the trousers family of 18" },
          { name:"Fur Items", count:14, pct:18.9, note:"Fur coats 7 + fur jackets 7" },
          { name:"Leather Jackets", count:12, pct:16.2 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 296 / Men 188)", rows:[
          { name:"Black", count:68, pct:23, sw:"#0B0B0C" },
          { name:"Chocolate", count:22, pct:7.4, sw:"#3B2416" },
          { name:"Indigo", count:15, pct:5.1, sw:"#2C3E70" },
          { name:"Denim Blue", count:13, pct:4.4, sw:"#4A6FA5" },
          { name:"White", count:13, pct:4.4, sw:"#FFFFFF" },
          { name:"Tan", count:10, pct:3.4, sw:"#D2B48C" },
          { name:"Sky Blue", count:9, pct:3, sw:"#87CEEB" },
          { name:"Multicolour", count:3, pct:1, note:"Listed separately, never a headline" }
        ], foot:"Unknown-colour records (women 58 of 296, men 32 of 188) and no-layer records (women 9, men 5) stay in the denominator. Multicolour and shade-unknown rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide Bottoms", count:38, pct:51.4, note:"Bottom subtype wide; silhouette tags below can overlap" },
          { name:"Oversized", count:24, pct:32.4 },
          { name:"Long", count:23, pct:31.1 },
          { name:"Cropped", count:7, pct:9.5 },
          { name:"Baggy", count:3, pct:4.1 },
        ]),
        wtCat("material", [
          { name:"Denim", count:42, pct:56.8, note:"Bottom material; the rest are outer materials" },
          { name:"Wool-look", count:20, pct:27 },
          { name:"Fur / Faux Fur", count:14, pct:18.9 },
          { name:"Leather", count:9, pct:12.2 },
          { name:"Nylon", count:6, pct:8.1 },
        ], "Counted by look, by appearance. Denim is the bottom material; the rest are outer materials."),
        wtCat("pattern", [
          { name:"Plain", count:53, pct:71.6, note:"Plain-only looks; 21 looks carry a pattern" },
          { name:"Stripe", count:6, pct:8.1 },
          { name:"Check (type unknown)", count:6, pct:8.1, note:"Listed separately, never a headline" },
          { name:"Lettering", count:3, pct:4.1 },
          { name:"Animal (species unknown)", count:2, pct:2.7, note:"Listed separately, never a headline" },
          { name:"Graphic / Print", count:2, pct:2.7 },
        ]),
        wtCat("details", [
          { name:"Sunglasses", count:27, pct:36.5 },
          { name:"Shoulder Bags", count:18, pct:24.3 },
          { name:"Tote Bags", count:7, pct:9.5 },
          { name:"Shopping Bags", count:6, pct:8.1 },
          { name:"Hobo Bags", count:6, pct:8.1 },
          { name:"Baseball Caps", count:5, pct:6.8 },
          { name:"Beanies", count:4, pct:5.4 },
          { name:"Top-Handle Bags", count:4, pct:5.4 },
        ], "Bag type is unknown for 5 of 74 looks and hat type for 3, so bag and hat shares are a floor."),
      ]},
      { label:"Men", base:"n = 47 looks", cats:[
        wtCat("items", [
          { name:"Long Coats", count:18, pct:38.3, note:"The No. 1 item — wool-look in 14 of 18; camel, khaki, mid grey and chocolate 3 each; no black long coats measured" },
          { name:"Knit Sweaters", count:12, pct:25.5, note:"Top type unknown for 11 looks" },
          { name:"Wide-Leg Trousers", count:10, pct:21.3, note:"Of the trousers family of 24; black in 3 of 10" },
          { name:"Jeans", count:10, pct:21.3, note:"Wide fits 7 of 10" },
          { name:"Leather Jackets", count:8, pct:17, note:"Black in 5 of 8" },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 296 / Men 188)", rows:[
          { name:"Black", count:38, pct:20.2, sw:"#0B0B0C" },
          { name:"Chocolate", count:14, pct:7.4, sw:"#3B2416" },
          { name:"White", count:11, pct:5.9, sw:"#FFFFFF" },
          { name:"Tan", count:10, pct:5.3, sw:"#D2B48C" },
          { name:"Navy", count:7, pct:3.7, sw:"#1B2A4A" },
          { name:"Khaki", count:7, pct:3.7, sw:"#C3B091" },
          { name:"Indigo", count:7, pct:3.7, sw:"#2C3E70" },
          { name:"Charcoal", count:7, pct:3.7, sw:"#3A3F44" }
        ], foot:"Unknown-colour records (women 58 of 296, men 32 of 188) and no-layer records (women 9, men 5) stay in the denominator. Multicolour and shade-unknown rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide Bottoms", count:22, pct:46.8, note:"Bottom subtype wide; silhouette tags below can overlap" },
          { name:"Long", count:12, pct:25.5 },
          { name:"Oversized", count:12, pct:25.5 },
          { name:"Extra-Long", count:8, pct:17 },
          { name:"Tailored", count:8, pct:17 },
          { name:"Baggy", count:5, pct:10.6 },
        ]),
        wtCat("material", [
          { name:"Wool-look", count:16, pct:34, note:"Outer material; denim below is the bottom material" },
          { name:"Leather", count:11, pct:23.4 },
          { name:"Denim", count:10, pct:21.3 },
          { name:"Cotton", count:6, pct:12.8 },
        ], "Counted by look, by appearance. Denim is the bottom material; the rest are outer materials."),
        wtCat("pattern", [
          { name:"Plain", count:29, pct:61.7, note:"Plain-only looks; 18 looks carry a pattern" },
          { name:"Camo", count:5, pct:10.6 },
          { name:"Herringbone", count:4, pct:8.5 },
          { name:"Stripe", count:2, pct:4.3 },
          { name:"Shepherd Check", count:2, pct:4.3 },
          { name:"Check (type unknown)", count:2, pct:4.3, note:"Listed separately, never a headline" },
        ]),
        wtCat("details", [
          { name:"Sunglasses", count:19, pct:40.4 },
          { name:"Beanies", count:9, pct:19.1 },
          { name:"Tote Bags", count:7, pct:14.9 },
          { name:"Baseball Caps", count:6, pct:12.8 },
          { name:"Backpacks", count:3, pct:6.4 },
          { name:"Shopping Bags", count:3, pct:6.4 },
        ], "Bag type is unknown for 1 of 47 looks and hat type for 3, so bag and hat shares are a floor."),
      ]},
    ],
    foot:"New York — week of Dec 13 – 19, 2026, counted in full from all 121 looks in the source posts. Colours are all main colours combined across garment areas, share of main-colour records (Women 296 / Men 188; unknown and no-layer records stay in the denominator). Material is counted by look, by appearance. No week-on-week figures: this week's source mix differs from last week's, so changes are reference only."
  },
  london: {
    heroNum:"64",
    heroLabel:"Knit Sweaters 33% leads women — Black × Wide-Leg Trousers 42% leads men",
    nLine:"n = 64 · Women 21 · Men 43",
    intro:"Knit sweaters are the No. 1 item for women at 33%, with fur items close behind at 29%; wide-leg trousers lead men at 42%, with long coats at 40%. Black is the No. 1 colour for both genders (37% of women's colour records, 30% of men's), followed by cream for women and chocolate for men. Shoulder bags sit at 33% of women's looks; wide bottoms run through both genders — 43% of women's looks and 60% of men's.",
    groups:[
      { label:"Women", base:"n = 21 looks", cats:[
        wtCat("items", [
          { name:"Knit Sweaters", count:7, pct:33.3, note:"The No. 1 item — crew neck 4, turtleneck 3; cream 3, black 2; top type unknown for 12 looks" },
          { name:"Fur Items", count:6, pct:28.6, note:"Fur jackets 4 + fur coats 2" },
          { name:"Wide-Leg Trousers", count:5, pct:23.8, note:"Of the trousers family of 10; black in 3 of 5" },
          { name:"Long Coats", count:4, pct:19, note:"Wool-look in 3 of 4" },
          { name:"Jeans", count:4, pct:19, note:"Wide fits 3 of 4; denim blue 3, indigo 1; no black jeans" },
          { name:"Leather Jackets", count:3, pct:14.3 },
          { name:"Maxi Skirts", count:3, pct:14.3 },
          { name:"Puffer Jackets", count:2, pct:9.5, note:"Both black nylon" },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 84 / Men 172)", rows:[
          { name:"Black", count:31, pct:36.9, sw:"#0B0B0C" },
          { name:"Cream", count:8, pct:9.5, sw:"#F5EEDD" },
          { name:"Chocolate", count:7, pct:8.3, sw:"#3B2416" },
          { name:"Mid Grey", count:4, pct:4.8, sw:"#8A8D8F" },
          { name:"Camel", count:4, pct:4.8, sw:"#C19A6B" },
          { name:"Denim Blue", count:4, pct:4.8, sw:"#4A6FA5" },
          { name:"Taupe", count:3, pct:3.6, sw:"#483C32" },
          { name:"White", count:3, pct:3.6, sw:"#FFFFFF" }
        ], foot:"Unknown-colour records (women 14 of 84, men 22 of 172) and no-layer records (women 1, men 2) stay in the denominator. Shade-unknown rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide Bottoms", count:9, pct:42.9, note:"Bottom subtype wide; silhouette tags below can overlap" },
          { name:"Oversized", count:19, pct:90.5 },
          { name:"Wide", count:10, pct:47.6 },
        ]),
        wtCat("material", [
          { name:"Knit (tops)", count:7, pct:33.3, note:"Tops material; the rest are outer or shoe materials" },
          { name:"Leather (shoes)", count:11, pct:52.4 },
          { name:"Fur / Faux Fur (outer)", count:5, pct:23.8 },
          { name:"Denim (bottoms)", count:5, pct:23.8 },
          { name:"Wool-look (outer)", count:4, pct:19 },
          { name:"Leather (outer)", count:3, pct:14.3 },
        ], "Counted by look, by appearance. Fur is not split into real and faux."),
        wtCat("pattern", [
          { name:"Plain", count:16, pct:76.2, note:"Plain-only looks; 5 looks carry a pattern" },
          { name:"Animal (type unknown)", count:3, pct:14.3, note:"Listed separately, never a headline" },
        ]),
        wtCat("details", [
          { name:"Shoulder Bags", count:7, pct:33.3 },
          { name:"Baseball Caps", count:3, pct:14.3 },
          { name:"Tote Bags", count:2, pct:9.5 },
          { name:"Sunglasses", count:2, pct:9.5 },
        ], "Hat type is unknown for 2 of 21 looks, so hat shares are a floor. Shoe subtype is unknown for most looks, so no shoe row is shown."),
      ]},
      { label:"Men", base:"n = 43 looks", cats:[
        wtCat("items", [
          { name:"Wide-Leg Trousers", count:18, pct:41.9, note:"The No. 1 item — of the trousers family of 27; chocolate 5, black 4, charcoal 4" },
          { name:"Long Coats", count:17, pct:39.5, note:"All wool-look; black 5, taupe 3, charcoal 3" },
          { name:"Jeans", count:11, pct:25.6, note:"Wide fits 3 of 11; denim blue 6, indigo 4" },
          { name:"Loafers", count:8, pct:18.6, note:"Black in 7 of 8; shoe type unknown for 21 looks" },
          { name:"Knit Sweaters", count:6, pct:14, note:"Crew neck 5, turtleneck 1; top type unknown for 21 looks" },
          { name:"Leather Jackets", count:6, pct:14, note:"Burgundy, black and chocolate 2 each" },
          { name:"Cargo Trousers", count:5, pct:11.6, note:"All wide" },
          { name:"Hoodies", count:5, pct:11.6 },
          { name:"Puffer Jackets", count:4, pct:9.3, note:"All nylon" },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 84 / Men 172)", rows:[
          { name:"Black", count:51, pct:29.7, sw:"#0B0B0C" },
          { name:"Chocolate", count:19, pct:11, sw:"#3B2416" },
          { name:"Charcoal", count:12, pct:7, sw:"#3A3F44" },
          { name:"White", count:11, pct:6.4, sw:"#FFFFFF" },
          { name:"Denim Blue", count:10, pct:5.8, sw:"#4A6FA5" },
          { name:"Mid Grey", count:8, pct:4.7, sw:"#8A8D8F" },
          { name:"Navy", count:7, pct:4.1, sw:"#1B2A4A" },
          { name:"Camel", count:7, pct:4.1, sw:"#C19A6B" },
          { name:"Olive", count:6, pct:3.5, sw:"#6F7248" },
          { name:"Cream", count:5, pct:2.9, sw:"#F5EEDD" },
          { name:"Indigo", count:4, pct:2.3, sw:"#2C3E70" },
          { name:"Burgundy", count:3, pct:1.7, sw:"#6E1423" },
          { name:"Taupe", count:3, pct:1.7, sw:"#483C32" }
        ], foot:"Unknown-colour records (women 14 of 84, men 22 of 172) and no-layer records (women 1, men 2) stay in the denominator. Shade-unknown rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide Bottoms", count:26, pct:60.5, note:"Bottom subtype wide; silhouette tags below can overlap" },
          { name:"Straight", count:31, pct:72.1 },
          { name:"Wide", count:27, pct:62.8 },
          { name:"Oversized", count:12, pct:27.9 },
        ]),
        wtCat("material", [
          { name:"Wool-look (outer)", count:18, pct:41.9, note:"Outer material; cotton and knit below are tops materials" },
          { name:"Cotton (tops)", count:16, pct:37.2 },
          { name:"Leather (shoes)", count:15, pct:34.9 },
          { name:"Denim (bottoms)", count:11, pct:25.6 },
          { name:"Knit (tops)", count:6, pct:14 },
          { name:"Leather (outer)", count:6, pct:14 },
          { name:"Nylon (outer)", count:4, pct:9.3 },
        ], "Counted by look, by appearance."),
        wtCat("pattern", [
          { name:"Plain", count:31, pct:72.1, note:"Plain-only looks; 12 looks carry a pattern" },
          { name:"Check (type unknown)", count:4, pct:9.3, note:"Listed separately, never a headline" },
          { name:"Graphic", count:3, pct:7 },
          { name:"Camouflage", count:3, pct:7 },
          { name:"Stripe", count:2, pct:4.7 },
        ]),
        wtCat("details", [
          { name:"Top-Handle Bags", count:6, pct:14 },
          { name:"Baseball Caps", count:6, pct:14 },
          { name:"Beanies", count:6, pct:14 },
          { name:"Crossbody Bags", count:3, pct:7 },
          { name:"Shoulder Bags", count:3, pct:7 },
          { name:"Shopping Bags", count:2, pct:4.7 },
          { name:"Backpacks", count:2, pct:4.7 },
          { name:"Sunglasses", count:2, pct:4.7 },
        ], "Bag and hat shares are a floor where type is unrecorded."),
      ]},
    ],
    foot:"London — week of Dec 13 – 19, 2026, counted in full from all 64 looks in the source posts. Colours are all main colours combined across garment areas, share of main-colour records (Women 84 / Men 172; unknown and no-layer records stay in the denominator). Material is counted by look, by appearance. No week-on-week figures: this week's source mix differs from last week's, so changes are reference only."
  },
  seoul: {
    heroNum:"51",
    heroLabel:"Knit Sweaters 30% leads women — Wide-Leg Jeans 39% leads men",
    nLine:"n = 51 · Women 23 · Men 28",
    intro:"Knit sweaters are the No. 1 item for women at 30%, with mini skirts at 26% and fur outerwear at 30% combined; wide-leg jeans lead men at 39%, with puffer jackets at 29% and wide bottoms at 86% of men's looks. Black is the No. 1 colour for both genders (33% of women's colour records, 38% of men's), followed by cream for women and charcoal for men. Long coats stay minor here at 10% of all looks.",
    groups:[
      { label:"Women", base:"n = 23 looks", cats:[
        wtCat("items", [
          { name:"Knit Sweaters", count:7, pct:30.4 },
          { name:"Mini Skirts", count:6, pct:26.1 },
          { name:"Fur Jackets", count:4, pct:17.4 },
          { name:"Knee-High Boots", count:4, pct:17.4 },
          { name:"Long Coats", count:3, pct:13 },
          { name:"Puffer Jackets", count:3, pct:13 },
          { name:"Fur Coats", count:3, pct:13 },
          { name:"Jeans", count:3, pct:13 },
          { name:"Low-Top Sneakers", count:3, pct:13 },
          { name:"Wide-Leg Trousers", count:2, pct:8.7 },
          { name:"Hoodies", count:2, pct:8.7 },
          { name:"Cardigans", count:2, pct:8.7 },
          { name:"Bomber Jackets", count:2, pct:8.7 },
          { name:"Loafers", count:2, pct:8.7 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 67 / Men 86)", rows:[
          { name:"Black", count:22, pct:32.8, sw:"#0B0B0C" },
          { name:"Cream", count:8, pct:11.9, sw:"#F5EEDD" },
          { name:"Charcoal", count:6, pct:9, sw:"#3A3F44" },
          { name:"Mid Grey", count:6, pct:9, sw:"#8A8D8F" },
          { name:"White", count:4, pct:6, sw:"#FFFFFF" },
          { name:"Chocolate", count:4, pct:6, sw:"#3B2416" },
          { name:"Pink", count:2, pct:3, sw:"#E7A6B7" },
          { name:"Khaki", count:2, pct:3, sw:"#C3B091" }
        ], foot:"Unknown-colour records (women 20, men 19) and no-layer records (women 5, men 7) are excluded from the denominator. Shade-unknown rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Oversized", count:17, pct:73.9 },
          { name:"Wide", count:10, pct:43.5 },
          { name:"Slim", count:9, pct:39.1 },
          { name:"Wide Bottoms", count:6, pct:26.1 },
          { name:"Straight", count:3, pct:13 },
        ]),
        wtCat("material", [
          { name:"Knit (tops)", count:9, pct:39.1 },
          { name:"Leather (shoes)", count:9, pct:39.1 },
          { name:"Cotton (tops)", count:8, pct:34.8 },
          { name:"Fur / Faux Fur (outer)", count:6, pct:26.1 },
          { name:"Nylon (outer)", count:5, pct:21.7 },
          { name:"Wool-look (outer)", count:4, pct:17.4 },
          { name:"Denim (bottoms)", count:3, pct:13 },
          { name:"Cotton (bottoms)", count:3, pct:13 },
        ], "Counted by look, by appearance (looks-based, not confirmed fabric)."),
        wtCat("pattern", [
          { name:"Plain", count:16, pct:69.6 },
          { name:"Patterned", count:7, pct:30.4 },
          { name:"Check (type unknown)", count:3, pct:13 },
          { name:"Leopard", count:3, pct:13 },
        ]),
        wtCat("details", [
          { name:"Shoulder Bags", count:7, pct:30.4 },
          { name:"Beanies", count:5, pct:21.7 },
          { name:"Top-Handle Bags", count:3, pct:13 },
          { name:"Crossbody Bags", count:3, pct:13 },
        ], "Bag type is unknown for 6 of 23 looks and hat type for 3, so bag and hat shares are a floor."),
      ]},
      { label:"Men", base:"n = 28 looks", cats:[
        wtCat("items", [
          { name:"Wide-Leg Jeans", count:11, pct:39.3 },
          { name:"Wide-Leg Trousers", count:9, pct:32.1 },
          { name:"Puffer Jackets", count:8, pct:28.6 },
          { name:"Knit Sweaters", count:7, pct:25 },
          { name:"Low-Top Sneakers", count:7, pct:25 },
          { name:"Hoodies", count:6, pct:21.4 },
          { name:"Leather Jackets", count:4, pct:14.3 },
          { name:"Cargo Trousers", count:4, pct:14.3 },
          { name:"Loafers", count:4, pct:14.3 },
          { name:"Bomber Jackets", count:3, pct:10.7 },
          { name:"Long Coats", count:2, pct:7.1 },
          { name:"Denim Jackets", count:2, pct:7.1 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 67 / Men 86)", rows:[
          { name:"Black", count:33, pct:38.4, sw:"#0B0B0C" },
          { name:"Charcoal", count:8, pct:9.3, sw:"#3A3F44" },
          { name:"Mid Grey", count:6, pct:7, sw:"#8A8D8F" },
          { name:"Tan", count:6, pct:7, sw:"#D2B48C" },
          { name:"White", count:5, pct:5.8, sw:"#FFFFFF" },
          { name:"Olive", count:5, pct:5.8, sw:"#6F7248" },
          { name:"Cream", count:4, pct:4.7, sw:"#F5EEDD" },
          { name:"Denim Blue", count:3, pct:3.5, sw:"#4A6FA5" },
          { name:"Indigo", count:3, pct:3.5, sw:"#2C3E70" },
          { name:"Beige", count:2, pct:2.3, sw:"#E3D5C0" },
          { name:"Taupe", count:2, pct:2.3, sw:"#483C32" },
          { name:"Burgundy", count:2, pct:2.3, sw:"#6E1423" }
        ], foot:"Unknown-colour records (women 20, men 19) and no-layer records (women 5, men 7) are excluded from the denominator. Shade-unknown rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide", count:25, pct:89.3 },
          { name:"Wide Bottoms", count:24, pct:85.7 },
          { name:"Oversized", count:21, pct:75 },
          { name:"Straight", count:3, pct:10.7 },
        ]),
        wtCat("material", [
          { name:"Cotton (tops)", count:12, pct:42.9 },
          { name:"Denim (bottoms)", count:12, pct:42.9 },
          { name:"Leather (shoes)", count:11, pct:39.3 },
          { name:"Nylon (outer)", count:10, pct:35.7 },
          { name:"Knit (tops)", count:8, pct:28.6 },
          { name:"Cotton (bottoms)", count:5, pct:17.9 },
          { name:"Leather (outer)", count:4, pct:14.3 },
          { name:"Wool-look (outer)", count:4, pct:14.3 },
        ], "Counted by look, by appearance (looks-based, not confirmed fabric)."),
        wtCat("pattern", [
          { name:"Plain", count:25, pct:89.3 },
          { name:"Patterned", count:3, pct:10.7 },
        ]),
        wtCat("details", [
          { name:"Baseball Caps", count:6, pct:21.4 },
          { name:"Beanies", count:4, pct:14.3 },
          { name:"Glasses", count:4, pct:14.3 },
          { name:"Shoulder Bags", count:3, pct:10.7 },
          { name:"Crossbody Bags", count:2, pct:7.1 },
          { name:"Tote Bags", count:2, pct:7.1 },
          { name:"Sunglasses", count:2, pct:7.1 },
        ], "Bag type is unknown for 14 of 28 looks and hat type for 4, so bag and hat shares are a floor."),
      ]},
    ],
    foot:"Seoul — week of Dec 13 – 19, 2026, counted in full from all 51 looks in the source posts. Colours are all main colours combined across garment areas, share of main-colour records (Women 67 / Men 86; unknown and no-layer records excluded). Material is counted by look, by appearance. No week-on-week figures: this week's source mix differs from last week's, so changes are reference only."
  },
  paris: {
    heroNum:"60",
    heroLabel:"Black × Wide-Leg Trousers 30% leads women — Black × Wide-Leg Trousers 53% leads men",
    nLine:"n = 60 · Women 30 · Men 30",
    intro:"Wide-leg trousers are the No. 1 item for both genders in Paris this week — 30% of women's looks and 53% of men's — with knit sweaters at 27% for women and long coats at 47% for men. Fur jackets and long coats sit at 23% each for women, and wide bottoms run through 57% of women's looks and 77% of men's. Black is the No. 1 colour for both genders (34% of women's colour records, 49.5% of men's), followed by cream for women and white for men.",
    groups:[
      { label:"Women", base:"n = 30 looks", cats:[
        wtCat("items", [
          { name:"Wide-Leg Trousers", count:9, pct:30 },
          { name:"Knit Sweaters", count:8, pct:26.7 },
          { name:"Fur Jackets", count:7, pct:23.3 },
          { name:"Long Coats", count:7, pct:23.3 },
          { name:"Wide-Leg Jeans", count:7, pct:23.3 },
          { name:"Mini Skirts", count:7, pct:23.3 },
          { name:"Mid-Calf Boots", count:6, pct:20 },
          { name:"Puffer Jackets", count:4, pct:13.3 },
          { name:"Knee-High Boots", count:4, pct:13.3 },
          { name:"Loafers", count:3, pct:10 },
          { name:"Low-Top Sneakers", count:3, pct:10 },
          { name:"Denim Jackets", count:2, pct:6.7 },
          { name:"Maxi Skirts", count:2, pct:6.7 },
          { name:"Slip-On Shoes", count:2, pct:6.7 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 93 / Men 99)", rows:[
          { name:"Black", count:32, pct:34.4, sw:"#0B0B0C" },
          { name:"Cream", count:12, pct:12.9, sw:"#F5EEDD" },
          { name:"White", count:9, pct:9.7, sw:"#FFFFFF" },
          { name:"Chocolate", count:8, pct:8.6, sw:"#3B2416" },
          { name:"Sky Blue", count:7, pct:7.5, sw:"#87CEEB" },
          { name:"Tan", count:4, pct:4.3, sw:"#D2B48C" },
          { name:"Khaki", count:3, pct:3.2, sw:"#C3B091" },
          { name:"Olive", count:3, pct:3.2, sw:"#6F7248" },
          { name:"Pink", count:2, pct:2.2, sw:"#E7A6B7" },
          { name:"Navy", count:2, pct:2.2, sw:"#1B2A4A" },
          { name:"Light Grey", count:2, pct:2.2, sw:"#C9CCCE" },
          { name:"Taupe", count:2, pct:2.2, sw:"#483C32" }
        ], foot:"Unknown-colour records (women 23, men 19) and no-layer records (women 4, men 2) are excluded from the denominator. Shade-unknown rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Oversized", count:25, pct:83.3 },
          { name:"Wide", count:21, pct:70 },
          { name:"Wide Bottoms", count:17, pct:56.7 },
          { name:"Slim", count:6, pct:20 },
          { name:"Straight", count:2, pct:6.7 },
        ]),
        wtCat("material", [
          { name:"Leather (shoes)", count:16, pct:53.3 },
          { name:"Denim (bottoms)", count:10, pct:33.3 },
          { name:"Wool-look (outer)", count:9, pct:30 },
          { name:"Knit (tops)", count:8, pct:26.7 },
          { name:"Cotton (tops)", count:7, pct:23.3 },
          { name:"Fur / Faux Fur (outer)", count:7, pct:23.3 },
          { name:"Nylon (outer)", count:4, pct:13.3 },
        ], "Counted by look, by appearance (looks-based, not confirmed fabric). Fur is not split into real and faux."),
        wtCat("pattern", [
          { name:"Plain", count:24, pct:80 },
          { name:"Patterned", count:6, pct:20 },
          { name:"Check (type unknown)", count:4, pct:13.3 },
        ]),
        wtCat("details", [
          { name:"Top-Handle Bags", count:12, pct:40 },
          { name:"Shoulder Bags", count:8, pct:26.7 },
          { name:"Sunglasses", count:4, pct:13.3 },
          { name:"Beanies", count:2, pct:6.7 },
        ], "Bag type is unknown for 9 of 30 looks and hat type for 5, so bag and hat shares are a floor."),
      ]},
      { label:"Men", base:"n = 30 looks", cats:[
        wtCat("items", [
          { name:"Wide-Leg Trousers", count:16, pct:53.3 },
          { name:"Long Coats", count:14, pct:46.7 },
          { name:"Knit Sweaters", count:9, pct:30 },
          { name:"Wide-Leg Jeans", count:6, pct:20 },
          { name:"Low-Top Sneakers", count:6, pct:20 },
          { name:"Leather Jackets", count:5, pct:16.7 },
          { name:"Derby Shoes", count:5, pct:16.7 },
          { name:"Mid-Calf Boots", count:5, pct:16.7 },
          { name:"Dress Shirts", count:5, pct:16.7 },
          { name:"Loafers", count:3, pct:10 },
          { name:"Blazers", count:2, pct:6.7 },
          { name:"Bomber Jackets", count:2, pct:6.7 },
          { name:"Hoodies", count:2, pct:6.7 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 93 / Men 99)", rows:[
          { name:"Black", count:49, pct:49.5, sw:"#0B0B0C" },
          { name:"White", count:14, pct:14.1, sw:"#FFFFFF" },
          { name:"Charcoal", count:7, pct:7.1, sw:"#3A3F44" },
          { name:"Cream", count:4, pct:4, sw:"#F5EEDD" },
          { name:"Light Grey", count:3, pct:3, sw:"#C9CCCE" },
          { name:"Denim Blue", count:3, pct:3, sw:"#4A6FA5" },
          { name:"Burgundy", count:3, pct:3, sw:"#6E1423" },
          { name:"Chocolate", count:3, pct:3, sw:"#3B2416" },
          { name:"Camel", count:2, pct:2, sw:"#C19A6B" },
          { name:"Forest", count:2, pct:2, sw:"#224B38" },
          { name:"Mid Grey", count:2, pct:2, sw:"#8A8D8F" },
          { name:"Sky Blue", count:2, pct:2, sw:"#87CEEB" }
        ], foot:"Unknown-colour records (women 23, men 19) and no-layer records (women 4, men 2) are excluded from the denominator. Shade-unknown rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide Bottoms", count:23, pct:76.7 },
          { name:"Wide", count:22, pct:73.3 },
          { name:"Oversized", count:21, pct:70 },
          { name:"Straight", count:6, pct:20 },
          { name:"Slim", count:5, pct:16.7 },
        ]),
        wtCat("material", [
          { name:"Wool-look (outer)", count:17, pct:56.7 },
          { name:"Cotton (tops)", count:15, pct:50 },
          { name:"Leather (shoes)", count:13, pct:43.3 },
          { name:"Knit (tops)", count:10, pct:33.3 },
          { name:"Denim (bottoms)", count:7, pct:23.3 },
          { name:"Leather (outer)", count:6, pct:20 },
          { name:"Nylon (outer)", count:3, pct:10 },
        ], "Counted by look, by appearance (looks-based, not confirmed fabric)."),
        wtCat("pattern", [
          { name:"Plain", count:25, pct:83.3 },
          { name:"Patterned", count:5, pct:16.7 },
          { name:"Graphic", count:3, pct:10 },
          { name:"Check (type unknown)", count:2, pct:6.7 },
        ]),
        wtCat("details", [
          { name:"Top-Handle Bags", count:7, pct:23.3 },
          { name:"Crossbody Bags", count:4, pct:13.3 },
          { name:"Baseball Caps", count:4, pct:13.3 },
          { name:"Sunglasses", count:3, pct:10 },
        ], "Bag type is unknown for 4 of 30 looks and hat type for 4, so bag and hat shares are a floor."),
      ]},
    ],
    foot:"Paris — week of Dec 13 – 19, 2026, counted in full from all 60 looks in the source posts. Colours are all main colours combined across garment areas, share of main-colour records (Women 93 / Men 99; unknown and no-layer records excluded). Material is counted by look, by appearance. No week-on-week figures: this week's source mix differs from last week's, so changes are reference only."
  },
  tokyo: {
    heroNum:61,
    heroLabel:"Black × Wide-Leg Trousers 30% leads women — Wide-Leg Trousers 26% leads men (tied with Jeans)",
    nLine:"n = 61 · Women 30 · Men 31",
    intro:"Wide-leg trousers are the No. 1 item for women at 30%, ahead of maxi skirts and knit sweaters at 17% each. For men, wide-leg trousers and jeans tie as the No. 1 item at 26% each. Black is the No. 1 colour for both genders (44% of women's colour records, 29% of men's). Note on the men's figures: 6 of the 31 looks are one person, @knt.96.098, in different outfits on different days, lifting tote bags, baseball caps and sneakers.",
    groups:[
      { label:"Women", base:"n = 30 looks", cats:[
        wtCat("items", [
          { name:"Wide-Leg Trousers", count:9, pct:30, note:"The No. 1 item — black in 3 of 9, beige in 3" },
          { name:"Maxi Skirts", count:5, pct:16.7, note:"Skirts 11 in total: maxi 5 · mini 3 · subtype unknown 3" },
          { name:"Knit Sweaters", count:5, pct:16.7, note:"Top type unknown for 16 looks" },
          { name:"Jeans", count:4, pct:13.3, note:"Wide 3 · subtype unknown 1" },
          { name:"Long Coats", count:3, pct:10, note:"Black in 2 of 3, charcoal 1" },
          { name:"Leather Jackets", count:3, pct:10, note:"Black in all 3" },
          { name:"Mini Skirts", count:3, pct:10 },
          { name:"Blazers", count:2, pct:6.7 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 84 / Men 83)", rows:[
          { name:"Black", count:37, pct:44, sw:"#0B0B0C" },
          { name:"White", count:11, pct:13.1, sw:"#FFFFFF" },
          { name:"Chocolate", count:4, pct:4.8, sw:"#3B2416" },
          { name:"Beige", count:3, pct:3.6, sw:"#E3D5C0" },
          { name:"Navy", count:2, pct:2.4, sw:"#1B2A4A" },
          { name:"Magenta", count:2, pct:2.4, sw:"#C2185B" },
          { name:"Khaki", count:2, pct:2.4, sw:"#C3B091" },
          { name:"Cream", count:2, pct:2.4, sw:"#F5EEDD" },
          { name:"Denim Blue", count:2, pct:2.4, sw:"#4A6FA5" },
          { name:"Brown (shade unknown)", count:3, pct:3.6, note:"Listed separately, never a headline" }
        ], foot:"Unknown-colour and no-layer records are excluded from the denominator. Shade-unknown and multicolour rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide", count:12, pct:40, note:"Silhouette tags; multiple tags per look" },
          { name:"Oversized", count:11, pct:36.7 },
          { name:"Long", count:9, pct:30 },
          { name:"Cropped", count:4, pct:13.3 },
          { name:"Slim", count:4, pct:13.3 },
        ]),
        wtCat("material", [
          { name:"Knit", count:6, pct:20, note:"By look, by appearance" },
          { name:"Denim", count:5, pct:16.7 },
          { name:"Leather", count:3, pct:10 },
          { name:"Fur / Faux Fur", count:3, pct:10 },
          { name:"Tweed", count:2, pct:6.7 },
        ], "Counted by look, by appearance. Material is unknown for many parts — shoe material for all 30 looks — so shares cover identified looks only."),
        wtCat("pattern", [
          { name:"Plain", count:24, pct:80 },
          { name:"Check (type unknown)", count:3, pct:10, note:"Listed separately, never a headline" },
          { name:"Dot", count:2, pct:6.7 },
          { name:"Graphic / Print", count:2, pct:6.7 },
        ]),
        wtCat("details", [
          { name:"Shoulder bags", count:7, pct:23.3 },
          { name:"Tote bags", count:4, pct:13.3 },
          { name:"Top-handle bags", count:3, pct:10 },
          { name:"Shopper bags", count:2, pct:6.7 },
          { name:"Baseball caps", count:4, pct:13.3 },
          { name:"Eyeglasses", count:5, pct:16.7 },
        ], "Bag type is unknown for 13 of 30 looks (43.3%), so bag shares are a floor. Hat type is unknown for 3 looks."),
      ]},
      { label:"Men", base:"n = 31 looks", cats:[
        wtCat("items", [
          { name:"Wide-Leg Trousers", count:8, pct:25.8, note:"Tied No. 1 item with Jeans — black in 2 of 8" },
          { name:"Jeans", count:8, pct:25.8, note:"Tied No. 1 item with Wide-Leg Trousers — wide 2 · straight 1 · ripped 1 · subtype unknown 4" },
          { name:"Knit Sweaters", count:7, pct:22.6, note:"Forest in 2 of 7; top type unknown for 11 looks" },
          { name:"Long Coats", count:4, pct:12.9, note:"Black in 2 of 4" },
          { name:"Leather Jackets", count:3, pct:9.7, note:"Black in all 3" },
          { name:"Hoodies", count:3, pct:9.7 },
          { name:"Sweatshirts", count:3, pct:9.7 },
          { name:"Windbreakers", count:2, pct:6.5, note:"Both looks are one person (@knt.96.098)" },
          { name:"Chino Pants", count:2, pct:6.5 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 84 / Men 83)", rows:[
          { name:"Black", count:24, pct:28.9, sw:"#0B0B0C" },
          { name:"White", count:8, pct:9.6, sw:"#FFFFFF" },
          { name:"Denim Blue", count:5, pct:6, sw:"#4A6FA5" },
          { name:"Mid Grey", count:4, pct:4.8, sw:"#8A8D8F" },
          { name:"Forest", count:3, pct:3.6, sw:"#2E4B3F" },
          { name:"Navy", count:3, pct:3.6, sw:"#1B2A4A" },
          { name:"Sky Blue", count:3, pct:3.6, sw:"#87CEEB" },
          { name:"Indigo", count:3, pct:3.6, sw:"#2C3E70" },
          { name:"Beige", count:2, pct:2.4, sw:"#E3D5C0" },
          { name:"Light Grey", count:2, pct:2.4, sw:"#C9CCCE" },
          { name:"Chocolate", count:2, pct:2.4, sw:"#3B2416" },
          { name:"Cobalt", count:2, pct:2.4, sw:"#0047AB" },
          { name:"Burgundy", count:2, pct:2.4, sw:"#6E1423" },
          { name:"Olive", count:2, pct:2.4, sw:"#6F7248" },
          { name:"Multicolour", count:5, pct:6, note:"Listed separately, never a headline" },
          { name:"Brown (shade unknown)", count:3, pct:3.6, note:"Listed separately, never a headline" },
          { name:"Black (shade unknown)", count:2, pct:2.4, note:"Listed separately, never a headline" }
        ], foot:"Unknown-colour and no-layer records are excluded from the denominator. Shade-unknown and multicolour rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide", count:10, pct:32.3, note:"Silhouette tags; multiple tags per look" },
          { name:"Oversized", count:7, pct:22.6 },
          { name:"Long", count:6, pct:19.4 },
          { name:"Slim", count:2, pct:6.5 },
        ]),
        wtCat("material", [
          { name:"Denim", count:9, pct:29, note:"By look, by appearance" },
          { name:"Knit", count:5, pct:16.1 },
          { name:"Leather", count:3, pct:9.7 },
          { name:"Wool-look", count:3, pct:9.7 },
          { name:"Fleece", count:2, pct:6.5 },
          { name:"Nylon", count:2, pct:6.5, note:"Both looks are one person (@knt.96.098)" },
          { name:"Corduroy", count:2, pct:6.5, note:"Both looks are one person (@knt.96.098)" },
        ], "Counted by look, by appearance. Material is unknown for many parts — shoe material for all 31 looks — so shares cover identified looks only. Nylon and corduroy (2 each) are both from one person (@knt.96.098)."),
        wtCat("pattern", [
          { name:"Plain", count:15, pct:48.4 },
          { name:"Graphic / Print", count:4, pct:12.9 },
          { name:"Check (type unknown)", count:3, pct:9.7, note:"Listed separately, never a headline" },
          { name:"Stripe", count:2, pct:6.5 },
          { name:"Lettering", count:2, pct:6.5, note:"Both looks are one person (@knt.96.098)" },
          { name:"Camo", count:2, pct:6.5, note:"Both looks are one person (@knt.96.098)" },
        ]),
        wtCat("details", [
          { name:"Tote bags", count:9, pct:29, note:"6 of 9 are one person (@knt.96.098)" },
          { name:"Shoulder bags", count:3, pct:9.7 },
          { name:"Baseball caps", count:8, pct:25.8, note:"4 of 8 are one person (@knt.96.098)" },
          { name:"Eyeglasses", count:5, pct:16.1 },
          { name:"Sunglasses", count:5, pct:16.1 },
        ], "Bag type is unknown for 12 of 31 looks (38.7%), so bag shares are a floor. Tote bags (6 of 9) and baseball caps (4 of 8) are lifted by one person (@knt.96.098, 6 of 31 looks)."),
      ]},
    ],
    foot:"Tokyo — week of Dec 6 – 12, 2026, counted in full from all 61 looks in the source posts. Colours are all main colours combined across garment areas, share of main-colour records (Women 84 / Men 83; unknown and no-layer records excluded). Material is counted by look, by appearance. Rows counted once are recorded in the count but not shown. No week-on-week figures: this week's source mix differs from last week's, so changes are reference only. Men's tote bags (6 of 9), baseball caps (4 of 8) and sneakers (6 of 13) are lifted by one person (@knt.96.098, 6 of 31 looks); the men's No. 1 item and No. 1 colour are unchanged without those looks."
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
    kicker:"Monday · New York · Dec 13 – 19, 2026",
    title:"Denim and long coats take New York.",
    lede:"121 street looks counted in New York this week. Jeans lead women at 54% and long coats lead men at 38% — and black is the No. 1 colour for both genders.",
    stats:[["121","Looks counted (n)"],["20","Looks shown"],["54%","Jeans — women (40 of 74)"]],
    imgKey:"ny-women",
    imgAlt:"AI-generated trend look: a woman in a chocolate long coat and indigo wide jeans with a shoulder bag and sunglasses crossing a New York street",
    capTitle:"Chocolate long coat × indigo wide jeans × shoulder bag",
    capNote:"Built from New York's counted elements this week."
  },
  london: {
    kicker:"Tuesday · London · Dec 13 – 19, 2026",
    title:"Knit sweaters and wide-leg trousers take London.",
    lede:"64 street looks counted in London this week. Knit sweaters lead women at 33% and wide-leg trousers lead men at 42% — and Black is the No. 1 colour for both genders.",
    stats:[["64","Looks counted (n)"],["20","Looks shown"],["33%","Knit sweaters — women (7 of 21)"]],
    imgKey:"london-women",
    imgAlt:"AI-generated trend look: a woman in a cream fur jacket over a cream knit sweater and black wide-leg trousers with a shoulder bag crossing a London street",
    capTitle:"Cream fur jacket × cream knit sweater × black wide-leg trousers × shoulder bag",
    capNote:"Built from London's counted elements this week."
  },
  seoul: {
    kicker:"Wednesday · Seoul · Dec 13 – 19, 2026",
    title:"Knit sweaters and wide-leg jeans take Seoul.",
    lede:"51 street looks counted in Seoul this week. Knit sweaters lead women at 30% and wide-leg jeans lead men at 39% — and Black is the No. 1 colour for both genders.",
    stats:[["51","Looks counted (n)"],["20","Looks shown"],["30%","Knit sweaters — women (7 of 23)"]],
    imgKey:"seoul-women",
    imgAlt:"AI-generated trend look: a woman in a black faux-fur jacket over a cream knit sweater and black mini skirt with knee-high boots crossing a Seoul street",
    capTitle:"Black faux-fur jacket × cream knit sweater × black mini skirt × knee-high boots",
    capNote:"Built from Seoul's counted elements this week."
  },
  paris: {
    kicker:"Thursday · Paris · Dec 13 – 19, 2026",
    title:"Wide-leg trousers take Paris.",
    lede:"60 street looks counted in Paris this week. Wide-leg trousers lead women at 30% and men at 53% — and Black is the No. 1 colour for both genders.",
    stats:[["60","Looks counted (n)"],["20","Looks shown"],["30%","Wide-leg trousers — women (9 of 30)"]],
    imgKey:"paris-women",
    imgAlt:"AI-generated trend look: a woman in a chocolate fur jacket and sky-blue wide-leg jeans with a top-handle bag crossing a Paris street",
    capTitle:"Chocolate fur jacket × sky-blue wide-leg jeans × top-handle bag",
    capNote:"Built from Paris's counted elements this week."
  },
  tokyo: {
    kicker:"Friday · Tokyo · Dec 6 – 12, 2026",
    title:"Black and wide in Tokyo.",
    lede:"61 street looks counted in Tokyo this week. Black wide-leg trousers lead women at 30%, wide-leg trousers and jeans tie for men at 26% each — and black is the No. 1 colour for both genders.",
    stats:[["61","Looks counted (n)"],["20","Looks shown"],["30%","Wide-Leg Trousers — women (9 of 30)"]],
    imgKey:"tokyo-women",
    imgAlt:"AI-generated trend look: a woman in a black leather jacket and black wide-leg trousers with a shoulder bag crossing a Tokyo street",
    capTitle:"Black leather jacket × black wide-leg trousers × shoulder bag",
    capNote:"Built from Tokyo's counted elements this week."
  },
  roundup: {
    kicker:"This Week · Dec 6 – 12, 2026",
    title:"Wide-leg trousers lead in all five cities — black is No.1 colour everywhere, long coats concentrate in London and Paris.",
    lede:"334 street looks counted this week across five cities. Wide-leg trousers, knit sweaters and long coats appear in every city — and black is the No.1 colour for women and men in all five.",
    stats:[["334","Looks counted (n)"],["100","Looks shown"],["88","Wide-leg trousers — No.1 item"]],
    imgKey:"saturday-women",
    imgAlt:"AI-generated trend look: a woman in a black long coat, chocolate knit sweater and black wide-leg trousers with a black shoulder bag crossing a street in London",
    capTitle:"Black long coat × chocolate knit sweater × black wide-leg trousers × black shoulder bag",
    capNote:"Built from the elements counted this week."
  },
};

/* Latest actually published city + roundup currency (C-058).
   Hero / Count initial tab follow these, never the weekday:
   an unposted city's hero/panel above is its previous week. */
const WT_LATEST_PUBLISHED = { city:"paris", week:"2026-W52", postedAt:"2026-12-24T18:30:00+09:00" };
const WT_ROUNDUP = { week:"2026-W51", postedAt:"2026-12-19T18:30:00+09:00", current:false };

/* Shared across the five cities — this week's cross-city findings.
   No week-on-week change: there is no previous counted week yet. */
const WT_SHARED = [
  ["Wide-leg trousers", "No.1 item — 88 of 334 looks (26.3%), in all 5 cities"],
  ["Knit sweaters", "Second at 78 of 334 looks (23.4%), in all 5 cities"],
  ["Long coats", "71 of 334 looks (21.3%) — concentrated in London and Paris, weaker in Seoul and Tokyo"],
  ["Black", "No.1 colour in every city — 328 of 1,122 main-colour records (29.2% of records, not looks)"],
  ["Chocolate", "In all 5 cities — 66 of 1,122 main-colour records (5.9% of records)"],
];
const WT_FLOW = "Flow — Paris → New York → London · Seoul → Tokyo";

/* AI TREND cards — elements verified in the final count (pro analysis §6).
   Like counts start at 0; shared counts come from the likes API. */
const WT_AI = [
  { gender:"Women", imgKey:"saturday-women", title:"Black long coat × chocolate knit sweater × black wide-leg trousers × black shoulder bag",
    copy:"Built from the week's counted elements: a black long coat over a chocolate knit sweater and black wide-leg trousers, with a black shoulder bag. Wide-leg trousers are the No.1 item across the five cities at 88 of 334 looks (26.3%), knit sweaters second at 78 (23.4%) and long coats third at 71 (21.3%); black is the No.1 colour for women and men in every city (328 of 1,122 main-colour records), and chocolate appears in all five cities (66 records). Long coats concentrate in London and Paris and are weaker in Seoul and Tokyo.", likes:0,
    chips:["Long coat · Black","Knit sweater · Chocolate","Wide-leg trousers · Black","Shoulder bag · Black"] },
  { gender:"Men", imgKey:"saturday-men", title:"Chocolate long coat × black knit sweater × black wide-leg trousers",
    copy:"Built from the week's counted elements: a chocolate long coat over a black knit sweater and black wide-leg trousers. Knit sweaters lead men's items across the five cities at 42 of 144 looks (29.2%), ahead of wide-leg trousers at 37 (25.7%) and long coats at 32 (22.2%); black is the No.1 colour for men in every city (160 of 490 main-colour records), and chocolate appears for men in all five cities (34 records).", likes:0,
    chips:["Long coat · Chocolate","Knit sweater · Black","Wide-leg trousers · Black"] },
];

/* WT_SITE_CONFIG: Sunday Best Look (C-054). data.js loads
   after the inline config in index.html, so this wins. */
window.WT_SITE_CONFIG = { heroMode: "auto" };
