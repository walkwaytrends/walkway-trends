/* Walkway Trends — production dataset (GENERATED — do not hand-edit)
   Generated from files/canonical-data.json by files/generate-site-data.py.
   Rolling current-week view: each city shows its latest posted week
   (see each panel's foot for its counted window). Percentages are share
   of looks unless a panel foot says otherwise; each row's denominator
   is recorded in canonical-data.json. */
"use strict";

const WT_WEEK = "Dec 28 – Jan 3, 2026";

const WT_CITIES = [
  { id:"newyork", name:"New York", day:"Monday",   n:66, accounts:["@watchingnewyork","@ootd"],
    areas:["SoHo","Bushwick","Williamsburg","Lower East Side","Chelsea"] },
  { id:"london",  name:"London",   day:"Tuesday",  n:56, accounts:["@uniformdisplay","@the___gloss"],
    areas:["Shoreditch","Soho","Camden","Notting Hill","Dalston"] },
  { id:"seoul",   name:"Seoul",    day:"Wednesday", n:67, accounts:["@jaggadatv","@howmuch_official"],
    areas:["Seongsu","Hannam","Hongdae","Apgujeong","Mangwon"] },
  { id:"paris",   name:"Paris",    day:"Thursday", n:46, accounts:["@parisontrend","@ootd"],
    areas:["Le Marais","Saint-Germain","Canal Saint-Martin","Oberkampf","Palais Royal"] },
  { id:"tokyo",   name:"Tokyo",    day:"Friday",   n:78, accounts:["@drop_tokyo","@stylearena.jp"],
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
    heroNum:"374",
    heroLabel:"Wide-leg trousers lead in all five cities — black is No.1 colour everywhere, knit sweaters in every city",
    nLine:"n = 374 · New York 121 · London 64 · Seoul 51 · Paris 60 · Tokyo 78",
    intro:"Wide-leg trousers (116 of 374 looks, 31.0%), knit sweaters (99, 26.5%) and long coats (94, 25.1%) appear in all five cities, though long coats are weaker in Seoul and Tokyo. Black is the No.1 colour for women and men in every city — 411 of 1,310 main-colour records (31.4% of records, not looks) — and chocolate appears in all five cities (98 records, 7.5%). Jeans (68, 18.2%) appear in three cities; Paris and Tokyo record wide-leg jeans separately (37). Tokyo was counted over Dec 15 – 24, 2026, the other cities over Dec 13 – 19, and the Tokyo count includes WEAR shop-staff looks, so it leans towards shop styling.",
    groups:[{ label:"", base:"", cats:[
      wtCat("items", [
        { name:"Wide-Leg Trousers", count:116, pct:31, note:"No.1 item, in all 5 cities — Tokyo highest at 33 of 78 looks (42.3%) and Paris 25 of 60 (41.7%); New York 24 of 121 (19.8%) and Seoul 11 of 51 (21.6%) are lower" },
        { name:"Knit Sweaters", count:99, pct:26.5, note:"In all 5 cities — women 58 of 185 looks (31.4%) ahead of men 41 of 189 (21.7%); city levels stay in a narrow 20.3–30.8% range" },
        { name:"Long Coats", count:94, pct:25.1, note:"In all 5 cities but uneven — London 21 of 64 (32.8%) and Paris 21 of 60 (35.0%); weaker in Seoul (5 of 51, 9.8%) and Tokyo (14 of 78, 17.9%)" },
        { name:"Jeans", count:68, pct:18.2, note:"3 cities only — New York, London, Seoul; Paris and Tokyo record Wide-Leg Jeans as a separate row, so this is not a five-city common item" },
        { name:"Leather Jackets", count:42, pct:11.2, note:"In all 5 cities, but New York-led (20 of 121) and weak in Tokyo (2 of 78)" },
        { name:"Wide-Leg Jeans", count:37, pct:9.9, note:"3 cities only — Seoul, Paris, Tokyo; kept separate from Jeans" },
        { name:"Loafers", count:29, pct:7.8, note:"4 cities — no New York row" },
        { name:"Puffer Jackets", count:28, pct:7.5, note:"4 cities — no New York row" },
        { name:"Low-Top Sneakers", count:26, pct:7, note:"3 cities only — Seoul, Paris, Tokyo" },
        { name:"Hoodies", count:25, pct:6.7, note:"4 cities — no New York row" },
        { name:"Mini Skirts", count:18, pct:4.8, note:"In all 5 cities" },
        { name:"Mid-Calf Boots", count:17, pct:4.5, note:"2 cities only — Paris, Tokyo" },
        { name:"Derby Shoes", count:13, pct:3.5, note:"3 cities only — Seoul, Paris, Tokyo" },
        { name:"Dress Shirts", count:13, pct:3.5, note:"2 cities only — Paris, Tokyo" },
        { name:"Cardigans", count:12, pct:3.2, note:"3 cities only — Seoul, Paris, Tokyo" },
        { name:"Knee-High Boots", count:12, pct:3.2, note:"3 cities only — Seoul, Paris, Tokyo" },
        { name:"Maxi Skirts", count:12, pct:3.2, note:"4 cities — no New York row" },
        { name:"Cargo Trousers", count:11, pct:2.9, note:"3 cities only — London, Seoul, Paris" },
        { name:"Fur Jackets", count:11, pct:2.9, note:"2 cities only — Seoul, Paris" },
        { name:"Denim Jackets", count:8, pct:2.1, note:"In all 5 cities" },
        { name:"Bomber Jackets", count:7, pct:1.9, note:"2 cities only — Seoul, Paris" },
        { name:"Blazers", count:6, pct:1.6, note:"4 cities — no Tokyo row" },
        { name:"Short Coats", count:6, pct:1.6, note:"3 cities only — London, Paris, Tokyo" },
        { name:"Fur Coats", count:4, pct:1.1, note:"2 cities only — Seoul, Paris" },
        { name:"Leggings", count:4, pct:1.1, note:"4 cities — no Tokyo row" },
        { name:"Track Jackets", count:4, pct:1.1, note:"4 cities — no Tokyo row" },
        { name:"Work Jackets", count:4, pct:1.1, note:"2 cities only — Paris, Tokyo" },
        { name:"Sweatshirts", count:3, pct:0.8, note:"2 cities only — New York, London" },
        { name:"Ballet Flats", count:2, pct:0.5, note:"2 cities only — Seoul, Paris" },
        { name:"Culottes", count:2, pct:0.5, note:"2 cities only — London, Seoul" },
        { name:"Slip-On Shoes", count:2, pct:0.5, note:"1 city only — Paris" },
        { name:"Trench Coats", count:2, pct:0.5, note:"2 cities only — London, Paris" },
        { name:"Wide Sweatpants", count:2, pct:0.5, note:"2 cities only — Seoul, Paris" },
      ], "Counts sum the city panels' rows; a city or gender with no row is not necessarily zero. Fur Items 20 (New York women 14, London women 6) is a catch-all and is listed here, not as a trend row. Count-1 rows are not displayed."),
      { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of 1,310 main-colour records (Women 648 / Men 662)", rows:[
        { name:"Black", count:411, pct:31.4, note:"No.1 colour for women and men in all 5 cities — share of main-colour records, not looks (see foot)", sw:"#0B0B0C" },
        { name:"Chocolate", count:98, pct:7.5, note:"In all 5 cities — share of main-colour records, not looks; thinner in Seoul (4 records) than London (26) and Tokyo (21)", sw:"#3B2416" },
        { name:"White", count:84, pct:6.4, note:"In all 5 cities", sw:"#FFFFFF" },
        { name:"Charcoal", count:50, pct:3.8, note:"In all 5 cities — grey family, not counted into black; share of main-colour records, not looks", sw:"#3A3A3A" },
        { name:"Cream", count:50, pct:3.8, note:"In all 5 cities", sw:"#F5EEDD" },
        { name:"Mid Grey", count:50, pct:3.8, note:"4 cities — no New York row", sw:"#8A8A8A" },
        { name:"Denim Blue", count:41, pct:3.1, note:"In all 5 cities", sw:"#4A6FA5" },
        { name:"Indigo", count:36, pct:2.7, note:"In all 5 cities", sw:"#2C3E70" },
        { name:"Tan", count:33, pct:2.5, note:"4 cities — no London row", sw:"#D2B48C" },
        { name:"Navy", count:31, pct:2.4, note:"In all 5 cities", sw:"#1F2A44" },
        { name:"Sky Blue", count:20, pct:1.5, note:"3 cities only — New York, Seoul, Paris", sw:"#87CEEB" },
        { name:"Olive", count:19, pct:1.5, note:"4 cities — no New York row", sw:"#6B7043" },
        { name:"Camel", count:15, pct:1.1, note:"3 cities only — London, Seoul, Paris", sw:"#C19A6B" },
        { name:"Khaki", count:13, pct:1, note:"3 cities only — New York, Seoul, Paris", sw:"#C3B091" },
        { name:"Taupe", count:13, pct:1, note:"4 cities — no New York row", sw:"#8B7D6B" },
        { name:"Burgundy", count:12, pct:0.9, note:"4 cities — no New York row", sw:"#6E1423" },
        { name:"Beige", count:9, pct:0.7, note:"3 cities only — Seoul, Paris, Tokyo", sw:"#D6C7A8" },
        { name:"Cobalt", count:9, pct:0.7, note:"4 cities — no New York row", sw:"#2A4D9B" },
        { name:"Pink", count:9, pct:0.7, note:"4 cities — no London row", sw:"#E8A0B4" },
        { name:"Ivory", count:8, pct:0.6, note:"2 cities only — Seoul, Tokyo", sw:"#F3EAD3" },
        { name:"Red", count:8, pct:0.6, note:"In all 5 cities", sw:"#C0392B" },
        { name:"Light Grey", count:7, pct:0.5, note:"2 cities only — Seoul, Paris", sw:"#C9CCCE" },
        { name:"Teal", count:5, pct:0.4, note:"3 cities only — New York, Seoul, Tokyo", sw:"#008080" },
        { name:"Forest", count:3, pct:0.2, note:"2 cities only — New York, Paris", sw:"#224B38" },
        { name:"Purple", count:3, pct:0.2, note:"2 cities only — Seoul, Tokyo", sw:"#6C4A8A" },
        { name:"Ice Blue", count:2, pct:0.2, note:"1 city only — New York", sw:"#C9E4EC" },
        { name:"Orange", count:2, pct:0.2, note:"1 city only — Tokyo", sw:"#E07B39" },
        { name:"Silver", count:2, pct:0.2, note:"2 cities only — New York, Seoul", sw:"#C0C0C0" }
      ], foot:"Denominator definitions differ by city (see panel foot). Multicolour 4 and shade-unknown rows (Grey 1, Green 1) are listed here, never as headline rows. Count-1 rows are not displayed." },
      wtCat("silhouette", [
        { name:"Wide Bottoms", count:216, pct:57.8, note:"In all 5 cities — men 126 of 189 looks (66.7%), women 90 of 185 (48.6%)" },
        { name:"Oversized", count:200, pct:53.5, note:"In all 5 cities — strongest in Paris (46 of 60) and Seoul (38 of 51), weakest in New York (36 of 121)" },
        { name:"Wide", count:178, pct:47.6, note:"4 cities — New York has no Wide row (Wide Bottoms is recorded in all 5 cities as a separate row, not merged)" },
        { name:"Straight", count:67, pct:17.9, note:"In all 5 cities but concentrated in London (31 of 64); New York has 1" },
        { name:"Long", count:35, pct:9.4, note:"1 city only — New York" },
        { name:"Slim", count:26, pct:7, note:"3 cities only — Seoul, Paris, Tokyo" },
        { name:"Tailored", count:9, pct:2.4, note:"1 city only — New York" },
        { name:"Baggy", count:8, pct:2.1, note:"1 city only — New York" },
        { name:"Extra-Long", count:8, pct:2.1, note:"1 city only — New York" },
        { name:"Cropped", count:7, pct:1.9, note:"1 city only — New York" },
      ], "Wide Bottoms (all 5 cities) and Wide (4 cities, no New York row) are kept as separate rows as recorded — not merged. Wide and Baggy, Slim and Tailored are also kept separate."),
      wtCat("material", [
        { name:"Leather (shoes)", count:102, pct:27.3, note:"4 cities — London, Seoul, Paris, Tokyo record material by garment part; New York records Leather without a part (separate row, not merged)" },
        { name:"Cotton (tops)", count:82, pct:21.9, note:"4 cities — no New York row" },
        { name:"Knit (tops)", count:77, pct:20.6, note:"4 cities — no New York row" },
        { name:"Wool-look (outer)", count:73, pct:19.5, note:"4 cities — no New York row" },
        { name:"Denim (bottoms)", count:64, pct:17.1, note:"4 cities — no New York row" },
        { name:"Denim", count:52, pct:13.9, note:"New York only as recorded — the other four cities record Denim (bottoms) as a separate row, not merged" },
        { name:"Wool-look", count:36, pct:9.6, note:"1 city only — New York" },
        { name:"Nylon (outer)", count:26, pct:7, note:"3 cities only — London, Seoul, Paris" },
        { name:"Fur / Faux Fur (outer)", count:21, pct:5.6, note:"4 cities — no New York row" },
        { name:"Leather", count:20, pct:5.3, note:"1 city only — New York" },
        { name:"Leather (outer)", count:19, pct:5.1, note:"3 cities only — London, Seoul, Paris" },
        { name:"Fur / Faux Fur", count:14, pct:3.7, note:"1 city only — New York" },
        { name:"Cotton (bottoms)", count:8, pct:2.1, note:"1 city only — Seoul" },
        { name:"Down (outer)", count:7, pct:1.9, note:"1 city only — Tokyo" },
        { name:"Corduroy (bottoms)", count:6, pct:1.6, note:"1 city only — Tokyo" },
        { name:"Cotton", count:6, pct:1.6, note:"1 city only — New York" },
        { name:"Nylon", count:6, pct:1.6, note:"1 city only — New York" },
      ], "Counted by look, by appearance (wool is Wool-look). Recording units differ by city: New York records material without a garment part (Denim, Wool-look, Leather, Fur / Faux Fur), the other four cities by part (Denim (bottoms), Wool-look (outer), Leather (shoes) and so on). Rows are kept as recorded and not merged across units, so material levels are not directly comparable between New York and the other cities."),
      wtCat("pattern", [
        { name:"Plain", count:273, pct:73, note:"In all 5 cities — solid beats print everywhere, highest in Paris (49 of 60)" },
        { name:"Graphic", count:19, pct:5.1, note:"4 cities — no New York row" },
        { name:"Stripe", count:14, pct:3.7, note:"4 cities — no Seoul row" },
        { name:"Camo", count:6, pct:1.6, note:"1 city only — New York" },
        { name:"Camouflage", count:4, pct:1.1, note:"2 cities only — London, Seoul" },
        { name:"Herringbone", count:4, pct:1.1, note:"1 city only — New York" },
        { name:"Leopard", count:4, pct:1.1, note:"2 cities only — New York, Seoul" },
        { name:"Floral", count:3, pct:0.8, note:"2 cities only — Seoul, Tokyo" },
        { name:"Graphic / Print", count:3, pct:0.8, note:"1 city only — New York" },
        { name:"Lettering", count:3, pct:0.8, note:"1 city only — New York" },
        { name:"Shepherd Check", count:3, pct:0.8, note:"1 city only — New York" },
      ], "Patterned 45 (3 cities), Check (type unknown) 30 (all 5 cities) and Animal catch-alls (type unknown 3, species unknown 2) are listed here, never as headline rows. Camo (New York wording) and Camouflage (London, Seoul wording), and Graphic / Print (New York) and Graphic (other cities), are kept as recorded. Count-1 rows are not displayed."),
      wtCat("details", [
        { name:"Sunglasses", count:60, pct:16, note:"4 cities — no Tokyo row, and concentrated in New York (46 of 121); not a five-city common detail" },
        { name:"Shoulder Bags", count:58, pct:15.5, note:"In all 5 cities — women 48 of 185 looks, men 10 of 189" },
        { name:"Baseball Caps", count:42, pct:11.2, note:"In all 5 cities — men 30 of 189 looks, women 12 of 185" },
        { name:"Top-Handle Bags", count:37, pct:9.9, note:"In all 5 cities but concentrated in Paris (19 of 60)" },
        { name:"Beanies", count:33, pct:8.8, note:"In all 5 cities" },
        { name:"Tote Bags", count:25, pct:6.7, note:"4 cities — no Paris row" },
        { name:"Crossbody Bags", count:14, pct:3.7, note:"3 cities only — London, Seoul, Paris" },
        { name:"Shopping Bags", count:11, pct:2.9, note:"2 cities only — New York, London" },
        { name:"Backpacks", count:6, pct:1.6, note:"3 cities only — New York, London, Seoul" },
        { name:"Glasses", count:6, pct:1.6, note:"2 cities only — Seoul, Paris" },
        { name:"Hobo Bags", count:6, pct:1.6, note:"1 city only — New York" },
        { name:"Bucket Hats", count:3, pct:0.8, note:"2 cities only — New York, Paris" },
        { name:"Messenger Bags", count:2, pct:0.5, note:"1 city only — New York" },
        { name:"Wide-Brim Hats", count:2, pct:0.5, note:"2 cities only — New York, London" },
      ], "Bags and hats are counted by kind. Count-1 rows are not displayed."),
    ]}],
    foot:"Week 4 totals: New York, London, Seoul and Paris counted Dec 13 – 19, 2026; Tokyo counted Dec 15 – 24, 2026 (10 days to 1 day before its Dec 25 posting day) and includes WEAR shop-staff looks. Each count sums the five city panels' women and men rows; item, silhouette, material, pattern and detail % are shares of all 374 looks, colour % are shares of 1,310 main-colour records. Colour denominators are defined differently by city (New York and London count a four-part frame including unknown records; Seoul, Paris and Tokyo count recorded main colours), so colour shares are not directly comparable between cities. Material recording units also differ (see the material foot). A city or gender with no row for an element is not necessarily zero — sums are panel-row based and read as lower bounds. Catch-all rows are not shown as trend rows: Fur Items 20 of 374 looks; Multicolour 4 of 1,310 colour records; Patterned 45, Check (type unknown) 30 and Animal catch-alls 5 of 374 looks. Count-1 rows are not displayed. No week-on-week figures: city sizes and source mix differ too much from last week to compare."
  },
  newyork: {
    heroNum:"66",
    heroLabel:"Jeans 40% leads women — Black × Straight Trousers 29% leads men",
    nLine:"n = 66 · Women 35 · Men 31",
    intro:"Jeans are the No. 1 item for women at 40%, with straight fits leading, while straight trousers lead men at 29%. Long coats sit second for both genders — 34% of women's looks and 26% of men's. Black is the No. 1 colour for both genders (24% of women's colour records, 26% of men's), with olive appearing for both. Sunglasses sit at 34% of women's looks and baseball caps at 29% of men's.",
    groups:[
      { label:"Women", base:"n = 35 looks", cats:[
        wtCat("items", [
          { name:"Jeans", count:14, pct:40, note:"The No. 1 item — straight 7, wide 4, flare 3; black jeans only 1" },
          { name:"Long Coats", count:12, pct:34.3, note:"Black 5, the leading single shade" },
          { name:"Wide-Leg Trousers", count:9, pct:25.7 },
          { name:"Fur Items", count:5, pct:14.3, note:"Fur coats 3 + fur jackets 2" },
          { name:"Leather Jackets", count:4, pct:11.4 },
          { name:"Leggings", count:4, pct:11.4 },
          { name:"Knit Sweaters", count:3, pct:8.6, note:"Top type unknown for 27 looks" },
          { name:"Puffer Jackets", count:3, pct:8.6 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 140 / Men 124)", rows:[
          { name:"Black", count:34, pct:24.3, sw:"#0B0B0C" },
          { name:"White", count:8, pct:5.7, sw:"#FFFFFF" },
          { name:"Chocolate", count:7, pct:5, sw:"#3B2416" },
          { name:"Olive", count:5, pct:3.6, sw:"#6F7248" },
          { name:"Beige", count:3, pct:2.1, sw:"#E3D5C0" },
          { name:"Navy", count:3, pct:2.1, sw:"#1B2A4A" },
          { name:"Sky Blue", count:3, pct:2.1, sw:"#87CEEB" },
          { name:"Indigo", count:3, pct:2.1, sw:"#2C3E70" },
          { name:"Cream", count:2, pct:1.4, sw:"#F5EEDD" },
          { name:"Red", count:2, pct:1.4, sw:"#A6192E" },
          { name:"Tan", count:2, pct:1.4, sw:"#D2B48C" },
          { name:"Multicolour", count:2, pct:1.4, note:"Listed separately, never a headline" }
        ], foot:"Unknown-colour records (women 44 of 140, men 38 of 124), shade-unknown records and no-layer records stay in the denominator. Shade-unknown and check (type unknown) rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide Bottoms", count:13, pct:37.1, note:"Bottom subtype wide; silhouette tags below can overlap" },
          { name:"Long", count:13, pct:37.1 },
          { name:"Wide", count:13, pct:37.1 },
          { name:"Oversized", count:11, pct:31.4 },
          { name:"Straight", count:9, pct:25.7 },
          { name:"Cropped", count:8, pct:22.9 },
          { name:"Slim", count:6, pct:17.1 },
          { name:"Defined Waist", count:5, pct:14.3 },
        ]),
        wtCat("material", [
          { name:"Denim (bottoms)", count:14, pct:40 },
          { name:"Fur / Faux Fur (outer)", count:7, pct:20 },
          { name:"Knit (tops)", count:3, pct:8.6 },
          { name:"Leather (outer)", count:3, pct:8.6 },
          { name:"Shearling (outer)", count:2, pct:5.7 },
        ], "Counted by look, by appearance."),
        wtCat("pattern", [
          { name:"Plain", count:25, pct:71.4, note:"Plain-only looks; 10 looks carry a pattern" },
          { name:"Patterned", count:10, pct:28.6 },
          { name:"Graphic", count:3, pct:8.6 },
          { name:"Check (type unknown)", count:3, pct:8.6, note:"Listed separately, never a headline" },
          { name:"Paisley", count:2, pct:5.7 },
        ]),
        wtCat("details", [
          { name:"Sunglasses", count:12, pct:34.3 },
          { name:"Shoulder Bags", count:11, pct:31.4 },
          { name:"Top-Handle Bags", count:6, pct:17.1 },
          { name:"Tote Bags", count:5, pct:14.3 },
          { name:"Crossbody Bags", count:3, pct:8.6 },
          { name:"Shopping Bags", count:3, pct:8.6 },
          { name:"Baseball Caps", count:2, pct:5.7 },
          { name:"Beanies", count:2, pct:5.7 },
        ], "Bag and hat shares are a floor where type is unknown."),
      ]},
      { label:"Men", base:"n = 31 looks", cats:[
        wtCat("items", [
          { name:"Straight Trousers", count:9, pct:29, note:"The No. 1 item — black in 4 of 9" },
          { name:"Long Coats", count:8, pct:25.8, note:"Black 5, the leading single shade" },
          { name:"Wide-Leg Trousers", count:7, pct:22.6 },
          { name:"Jeans", count:5, pct:16.1, note:"Wide fits 3 of 5" },
          { name:"Work Jackets", count:3, pct:9.7 },
          { name:"Puffer Jackets", count:2, pct:6.5 },
          { name:"Leather Jackets", count:2, pct:6.5 },
          { name:"Knit Sweaters", count:2, pct:6.5, note:"Top type unknown for 18 looks" },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 140 / Men 124)", rows:[
          { name:"Black", count:32, pct:25.8, sw:"#0B0B0C" },
          { name:"Charcoal", count:8, pct:6.5, sw:"#3A3F44" },
          { name:"White", count:7, pct:5.6, sw:"#FFFFFF" },
          { name:"Olive", count:5, pct:4, sw:"#6F7248" },
          { name:"Indigo", count:3, pct:2.4, sw:"#2C3E70" },
          { name:"Tan", count:3, pct:2.4, sw:"#D2B48C" },
          { name:"Sky Blue", count:2, pct:1.6, sw:"#87CEEB" },
          { name:"Navy", count:2, pct:1.6, sw:"#1B2A4A" },
          { name:"Cream", count:2, pct:1.6, sw:"#F5EEDD" }
        ], foot:"Unknown-colour records (women 44 of 140, men 38 of 124), shade-unknown records and no-layer records stay in the denominator. Shade-unknown and check (type unknown) rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Straight Bottoms", count:12, pct:38.7, note:"Bottom subtype straight; silhouette tags below can overlap" },
          { name:"Wide Bottoms", count:11, pct:35.5 },
          { name:"Oversized", count:12, pct:38.7 },
          { name:"Wide", count:12, pct:38.7 },
          { name:"Straight", count:12, pct:38.7 },
          { name:"Long", count:9, pct:29 },
          { name:"Cropped", count:5, pct:16.1 },
          { name:"Defined Waist", count:3, pct:9.7 },
        ]),
        wtCat("material", [
          { name:"Denim (bottoms)", count:5, pct:16.1 },
          { name:"Leather (outer)", count:4, pct:12.9 },
          { name:"Denim (outer)", count:3, pct:9.7 },
          { name:"Fur / Faux Fur (outer)", count:2, pct:6.5 },
          { name:"Knit (tops)", count:2, pct:6.5 },
        ], "Counted by look, by appearance."),
        wtCat("pattern", [
          { name:"Plain", count:20, pct:64.5, note:"Plain-only looks; 11 looks carry a pattern" },
          { name:"Patterned", count:11, pct:35.5 },
          { name:"Graphic", count:7, pct:22.6 },
          { name:"Check (type unknown)", count:4, pct:12.9, note:"Listed separately, never a headline" },
        ]),
        wtCat("details", [
          { name:"Baseball Caps", count:9, pct:29 },
          { name:"Sunglasses", count:8, pct:25.8 },
          { name:"Glasses", count:6, pct:19.4 },
          { name:"Beanies", count:5, pct:16.1 },
          { name:"Tote Bags", count:3, pct:9.7 },
          { name:"Shopping Bags", count:2, pct:6.5 },
          { name:"Shoulder Bags", count:2, pct:6.5 },
        ], "Bag and hat shares are a floor where type is unknown."),
      ]},
    ],
    foot:"New York — counted window Dec 18 – 27, 2026, counted in full from all 66 looks in the source posts. Colours are all main colours combined across garment areas, share of main-colour records (Women 140 / Men 124; unknown, shade-unknown and no-layer records stay in the denominator). Material is counted by look, by appearance. No week-on-week figures: this week's source mix differs from last week's, so changes are reference only."
  },
  london: {
    heroNum:"56",
    heroLabel:"Black × Long Coats 32% leads women — Black × Long Coats 60% leads men",
    nLine:"n = 56 · Women 31 · Men 25",
    intro:"Long coats are the No. 1 item for both genders — 32% of women's looks and 60% of men's. Jeans sit second for women at 29% and wide-leg trousers second for men at 28%. Black is the No. 1 colour for both genders (29% of women's colour records, 30% of men's), with chocolate following for women and navy for men. Wide bottoms run through both genders — 42% of women's looks and 40% of men's.",
    groups:[
      { label:"Women", base:"n = 31 looks", cats:[
        wtCat("items", [
          { name:"Long Coats", count:10, pct:32.3, note:"The No. 1 item — black in 6 of 10" },
          { name:"Jeans", count:9, pct:29, note:"Wide fits 5 of 9; black jeans only 1" },
          { name:"Wide-Leg Trousers", count:8, pct:25.8 },
          { name:"Fur Items", count:7, pct:22.6, note:"Fur coats 5 + fur jackets 2" },
          { name:"Leather Jackets", count:6, pct:19.4 },
          { name:"Leggings", count:3, pct:9.7 },
          { name:"Long Skirts", count:2, pct:6.5 },
          { name:"Knit Sweaters", count:2, pct:6.5, note:"Top type unknown for 27 looks" },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 124 / Men 100)", rows:[
          { name:"Black", count:36, pct:29, sw:"#0B0B0C" },
          { name:"Chocolate", count:7, pct:5.6, sw:"#3B2416" },
          { name:"White", count:6, pct:4.8, sw:"#FFFFFF" },
          { name:"Cream", count:5, pct:4, sw:"#F5EEDD" },
          { name:"Sky Blue", count:4, pct:3.2, sw:"#87CEEB" },
          { name:"Beige", count:4, pct:3.2, sw:"#E3D5C0" },
          { name:"Red", count:3, pct:2.4, sw:"#A6192E" },
          { name:"Camel", count:2, pct:1.6, sw:"#C19A6B" },
          { name:"Navy", count:2, pct:1.6, sw:"#1B2A4A" },
          { name:"Tan", count:2, pct:1.6, sw:"#D2B48C" }
        ], foot:"Unknown-colour records (women 34 of 124, men 9 of 100), shade-unknown records and no-layer records stay in the denominator. Shade-unknown and check (type unknown) rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide Bottoms", count:13, pct:41.9, note:"Bottom subtype wide; silhouette tags below can overlap" },
          { name:"Long", count:18, pct:58.1 },
          { name:"Wide", count:13, pct:41.9 },
          { name:"Slim", count:6, pct:19.4 },
          { name:"Cropped", count:4, pct:12.9 },
          { name:"Straight", count:3, pct:9.7 },
          { name:"Oversized", count:2, pct:6.5 },
        ]),
        wtCat("material", [
          { name:"Denim (bottoms)", count:8, pct:25.8 },
          { name:"Fur / Faux Fur (outer)", count:7, pct:22.6 },
          { name:"Leather (outer)", count:3, pct:9.7 },
          { name:"Leather (bottoms)", count:2, pct:6.5 },
          { name:"Knit (tops)", count:2, pct:6.5 },
        ], "Counted by look, by appearance."),
        wtCat("pattern", [
          { name:"Plain", count:28, pct:90.3, note:"Plain-only looks; 3 looks carry a pattern" },
          { name:"Patterned", count:3, pct:9.7 },
          { name:"Check (type unknown)", count:2, pct:6.5, note:"Listed separately, never a headline" },
        ]),
        wtCat("details", [
          { name:"Sunglasses", count:5, pct:16.1 },
          { name:"Shoulder Bags", count:5, pct:16.1 },
          { name:"Crossbody Bags", count:3, pct:9.7 },
          { name:"Fur Hats", count:3, pct:9.7 },
          { name:"Clutch Bags", count:2, pct:6.5 },
          { name:"Top-Handle Bags", count:2, pct:6.5 },
          { name:"Loafers", count:2, pct:6.5 },
        ], "Bag and hat shares are a floor where type is unknown."),
      ]},
      { label:"Men", base:"n = 25 looks", cats:[
        wtCat("items", [
          { name:"Long Coats", count:15, pct:60, note:"The No. 1 item — black in 3 of 15, camel in 3" },
          { name:"Wide-Leg Trousers", count:7, pct:28, note:"Black in 6 of 7" },
          { name:"Jeans", count:6, pct:24, note:"Wide fits 3 of 6" },
          { name:"Knit Sweaters", count:6, pct:24, note:"Top type unknown for 12 looks" },
          { name:"Hoodies", count:3, pct:12 },
          { name:"Leather Jackets", count:3, pct:12 },
          { name:"Jogger Pants", count:2, pct:8 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 124 / Men 100)", rows:[
          { name:"Black", count:30, pct:30, sw:"#0B0B0C" },
          { name:"Navy", count:8, pct:8, sw:"#1B2A4A" },
          { name:"Cream", count:6, pct:6, sw:"#F5EEDD" },
          { name:"White", count:6, pct:6, sw:"#FFFFFF" },
          { name:"Camel", count:4, pct:4, sw:"#C19A6B" },
          { name:"Sky Blue", count:3, pct:3, sw:"#87CEEB" },
          { name:"Olive", count:3, pct:3, sw:"#6F7248" },
          { name:"Charcoal", count:2, pct:2, sw:"#3A3F44" },
          { name:"Chocolate", count:2, pct:2, sw:"#3B2416" },
          { name:"Taupe", count:2, pct:2, sw:"#8B7D6B" },
          { name:"Indigo", count:2, pct:2, sw:"#2C3E70" },
          { name:"Light Grey", count:2, pct:2, sw:"#C9CCCE" },
          { name:"Tan", count:2, pct:2, sw:"#D2B48C" }
        ], foot:"Unknown-colour records (women 34 of 124, men 9 of 100), shade-unknown records and no-layer records stay in the denominator. Shade-unknown and check (type unknown) rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide Bottoms", count:10, pct:40, note:"Bottom subtype wide; silhouette tags below can overlap" },
          { name:"Long", count:16, pct:64 },
          { name:"Wide", count:11, pct:44 },
          { name:"Straight", count:6, pct:24 },
        ]),
        wtCat("material", [
          { name:"Knit (tops)", count:6, pct:24 },
          { name:"Denim (bottoms)", count:6, pct:24 },
          { name:"Leather (shoes)", count:3, pct:12 },
          { name:"Shearling (outer)", count:2, pct:8 },
        ], "Counted by look, by appearance."),
        wtCat("pattern", [
          { name:"Plain", count:23, pct:92, note:"Plain-only looks; 2 looks carry a pattern" },
          { name:"Patterned", count:2, pct:8 },
        ]),
        wtCat("details", [
          { name:"Shopper Bags", count:4, pct:16 },
          { name:"Loafers", count:4, pct:16 },
          { name:"Baseball Caps", count:3, pct:12 },
          { name:"Sunglasses", count:3, pct:12 },
          { name:"Crossbody Bags", count:2, pct:8 },
          { name:"Tote Bags", count:2, pct:8 },
          { name:"Beanies", count:2, pct:8 },
        ], "Bag and hat shares are a floor where type is unknown."),
      ]},
    ],
    foot:"London — counted window Dec 19 – 28, 2026, counted in full from all 56 looks in the source posts. Colours are all main colours combined across garment areas, share of main-colour records (Women 124 / Men 100; unknown, shade-unknown and no-layer records stay in the denominator). Material is counted by look, by appearance. No week-on-week figures: this week's source mix differs from last week's, so changes are reference only."
  },
  seoul: {
    heroNum:"67",
    heroLabel:"Puffer Jackets 21% leads women — Wide-Leg Jeans 21% leads men",
    nLine:"n = 67 · Women 34 · Men 33",
    intro:"Puffer jackets are the No. 1 item for women at 21%, with cropped silhouettes at 26% and baseball caps at 18%. Wide-leg jeans lead men at 21% (jeans overall 30%), followed by puffer jackets at 15% and leather jackets at 12% — black in all four. Black is the No. 1 colour for both genders (13% of women's colour records, 21% of men's), with mid grey second for both. Long coats stay minor here at 7% of all looks.",
    groups:[
      { label:"Women", base:"n = 34 looks", cats:[
        wtCat("items", [
          { name:"Puffer Jackets", count:7, pct:20.6, note:"The No. 1 item — mid grey in 2 of 7, black in 0" },
          { name:"Hoodies", count:4, pct:11.8 },
          { name:"Fur Jackets", count:3, pct:8.8 },
          { name:"Long Coats", count:3, pct:8.8 },
          { name:"Knit Sweaters", count:3, pct:8.8, note:"Top type unknown for 14 looks" },
          { name:"Wide-Leg Jeans", count:3, pct:8.8 },
          { name:"Mini Skirts", count:2, pct:5.9 },
          { name:"Cardigans", count:2, pct:5.9 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 136 / Men 132)", rows:[
          { name:"Black", count:17, pct:12.5, sw:"#0B0B0C" },
          { name:"Mid Grey", count:9, pct:6.6, sw:"#8A8D91" },
          { name:"Charcoal", count:6, pct:4.4, sw:"#3A3F44" },
          { name:"White", count:4, pct:2.9, sw:"#FFFFFF" },
          { name:"Chocolate", count:3, pct:2.2, sw:"#3B2416" },
          { name:"Sky Blue", count:3, pct:2.2, sw:"#87CEEB" },
          { name:"Ivory", count:2, pct:1.5, sw:"#FFFFF0" },
          { name:"Red", count:2, pct:1.5, sw:"#A6192E" },
          { name:"Beige", count:2, pct:1.5, sw:"#E3D5C0" }
        ], foot:"Unknown-colour records (women 64 of 136, men 45 of 132), shade-unknown records and no-layer records stay in the denominator. Shade-unknown rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide Bottoms", count:6, pct:17.6, note:"Bottom subtype wide; silhouette tags below can overlap" },
          { name:"Cropped", count:9, pct:26.5 },
          { name:"Wide", count:6, pct:17.6 },
          { name:"Oversized", count:5, pct:14.7 },
          { name:"Slim", count:5, pct:14.7 },
          { name:"Long", count:3, pct:8.8 },
        ]),
        wtCat("material", [
          { name:"Nylon (outer)", count:6, pct:17.6 },
          { name:"Knit (tops)", count:6, pct:17.6 },
          { name:"Fur / Faux Fur (outer)", count:3, pct:8.8 },
          { name:"Wool-look (outer)", count:3, pct:8.8 },
          { name:"Denim (bottoms)", count:3, pct:8.8 },
        ], "Counted by look, by appearance."),
        wtCat("pattern", [
          { name:"Plain", count:25, pct:73.5, note:"Plain-only looks; 9 looks carry a pattern" },
          { name:"Patterned", count:9, pct:26.5 },
          { name:"Graphic / Print", count:5, pct:14.7 },
          { name:"Leopard", count:2, pct:5.9 },
          { name:"Stripe", count:2, pct:5.9 },
        ]),
        wtCat("details", [
          { name:"Baseball Caps", count:6, pct:17.6 },
          { name:"Beanies", count:5, pct:14.7 },
          { name:"Shoulder Bags", count:2, pct:5.9 },
          { name:"Glasses", count:2, pct:5.9 },
        ], "Bag and hat shares are a floor where type is unknown."),
      ]},
      { label:"Men", base:"n = 33 looks", cats:[
        wtCat("items", [
          { name:"Wide-Leg Jeans", count:7, pct:21.2, note:"The No. 1 item — jeans overall 10, sky blue in 3 of 7" },
          { name:"Puffer Jackets", count:5, pct:15.2 },
          { name:"Leather Jackets", count:4, pct:12.1, note:"Black in 4 of 4" },
          { name:"Wide-Leg Trousers", count:4, pct:12.1 },
          { name:"Sweatshirts", count:4, pct:12.1 },
          { name:"Hoodies", count:3, pct:9.1 },
          { name:"Knit Sweaters", count:3, pct:9.1, note:"Top type unknown for 14 looks" },
          { name:"Cargo Trousers", count:3, pct:9.1 },
          { name:"Varsity Jackets", count:2, pct:6.1 },
          { name:"Long Coats", count:2, pct:6.1 },
          { name:"Sweatpants", count:2, pct:6.1 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 136 / Men 132)", rows:[
          { name:"Black", count:28, pct:21.2, sw:"#0B0B0C" },
          { name:"Mid Grey", count:5, pct:3.8, sw:"#8A8D91" },
          { name:"Sky Blue", count:4, pct:3, sw:"#87CEEB" },
          { name:"Charcoal", count:4, pct:3, sw:"#3A3F44" },
          { name:"Denim Blue", count:3, pct:2.3, sw:"#4A6FA5" },
          { name:"Navy", count:3, pct:2.3, sw:"#1B2A4A" },
          { name:"Light Grey", count:3, pct:2.3, sw:"#C9CCCE" },
          { name:"Beige", count:3, pct:2.3, sw:"#E3D5C0" },
          { name:"Olive", count:3, pct:2.3, sw:"#6F7248" },
          { name:"White", count:2, pct:1.5, sw:"#FFFFFF" },
          { name:"Khaki", count:2, pct:1.5, sw:"#8A7D5A" },
          { name:"Tan", count:2, pct:1.5, sw:"#D2B48C" }
        ], foot:"Unknown-colour records (women 64 of 136, men 45 of 132), shade-unknown records and no-layer records stay in the denominator. Shade-unknown rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide Bottoms", count:17, pct:51.5, note:"Bottom subtype wide; silhouette tags below can overlap" },
          { name:"Wide", count:18, pct:54.5 },
          { name:"Cropped", count:5, pct:15.2 },
          { name:"Slim", count:4, pct:12.1 },
          { name:"Oversized", count:3, pct:9.1 },
          { name:"Long", count:2, pct:6.1 },
        ]),
        wtCat("material", [
          { name:"Denim (bottoms)", count:10, pct:30.3 },
          { name:"Nylon (outer)", count:8, pct:24.2 },
          { name:"Leather (shoes)", count:7, pct:21.2 },
          { name:"Leather (outer)", count:5, pct:15.2 },
        ], "Counted by look, by appearance."),
        wtCat("pattern", [
          { name:"Plain", count:21, pct:63.6, note:"Plain-only looks; 12 looks carry a pattern" },
          { name:"Patterned", count:12, pct:36.4 },
          { name:"Graphic / Print", count:4, pct:12.1 },
          { name:"Stripe", count:3, pct:9.1 },
          { name:"Camo", count:3, pct:9.1 },
        ]),
        wtCat("details", [
          { name:"Baseball Caps", count:9, pct:27.3 },
          { name:"Derby Shoes", count:5, pct:15.2 },
          { name:"Mid-Cut Boots", count:3, pct:9.1 },
          { name:"Glasses", count:2, pct:6.1 },
        ], "Bag and hat shares are a floor where type is unknown."),
      ]},
    ],
    foot:"Seoul — counted window Dec 20 – 29, 2026, counted in full from all 67 looks in the source posts. Colours are all main colours combined across garment areas, share of main-colour records (Women 136 / Men 132; unknown, shade-unknown and no-layer records stay in the denominator). Material is counted by look, by appearance. No week-on-week figures: this week's source mix differs from last week's, so changes are reference only."
  },
  paris: {
    heroNum:"46",
    heroLabel:"Black × Mini Skirts 20% leads women — Black × Long Coats 48% leads men",
    nLine:"n = 46 · Women 25 · Men 21",
    intro:"Mini skirts, long coats and knit sweaters tie for women at 20% each, with fur jackets at 16%. Long coats lead men at 48%, followed by knit sweaters at 24%. Black is the No. 1 colour for both genders (23% of women's colour records, 25% of men's).",
    groups:[
      { label:"Women", base:"n = 25 looks", cats:[
        wtCat("items", [
          { name:"Mini Skirts", count:5, pct:20, note:"Tied No. 1 with Long Coats and Knit Sweaters — black in 3 of 5" },
          { name:"Long Coats", count:5, pct:20 },
          { name:"Knit Sweaters", count:5, pct:20, note:"Top type unknown for 12 looks" },
          { name:"Fur Jackets", count:4, pct:16 },
          { name:"Wide-Leg Jeans", count:3, pct:12 },
          { name:"Tailored Jackets", count:3, pct:12 },
          { name:"Trench Coats", count:2, pct:8 },
          { name:"Wide-Leg Trousers", count:2, pct:8 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 100 / Men 84)", rows:[
          { name:"Black", count:23, pct:23, sw:"#0B0B0C" },
          { name:"Beige", count:5, pct:5, sw:"#E3D5C0" },
          { name:"White", count:5, pct:5, sw:"#FFFFFF" },
          { name:"Cream", count:3, pct:3, sw:"#F5EEDD" },
          { name:"Sky Blue", count:3, pct:3, sw:"#87CEEB" },
          { name:"Tan", count:3, pct:3, sw:"#D2B48C" },
          { name:"Denim Blue", count:3, pct:3, sw:"#4A6FA5" },
          { name:"Red", count:2, pct:2, sw:"#A6192E" },
          { name:"Indigo", count:2, pct:2, sw:"#2C3E70" }
        ], foot:"Unknown, shade-unknown (Brown women 8, men 4) and no-layer records stay in the denominator. Shade-unknown rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide Bottoms", count:5, pct:20, note:"Bottom subtype wide; silhouette tags below can overlap" },
          { name:"Long", count:7, pct:28 },
          { name:"Cropped", count:6, pct:24 },
          { name:"Wide", count:5, pct:20 },
          { name:"Slim", count:2, pct:8 },
          { name:"Straight", count:2, pct:8 },
        ]),
        wtCat("material", [
          { name:"Denim (bottoms)", count:8, pct:32 },
          { name:"Knit (tops)", count:6, pct:24 },
          { name:"Fur / Faux Fur (outer)", count:5, pct:20 },
          { name:"Wool-look (outer)", count:4, pct:16 },
          { name:"Shearling (outer)", count:2, pct:8 },
          { name:"Cotton (outer)", count:2, pct:8 },
        ], "Counted by look, by appearance."),
        wtCat("pattern", [
          { name:"Plain", count:20, pct:80, note:"Plain-only looks; 5 looks carry a pattern" },
          { name:"Patterned", count:5, pct:20 },
          { name:"Check", count:3, pct:12 },
        ]),
        wtCat("details", [
          { name:"Shoulder Bags", count:7, pct:28 },
          { name:"Top-Handle Bags", count:5, pct:20 },
          { name:"Knee-High Boots", count:5, pct:20 },
          { name:"Mid-Cut Boots", count:5, pct:20 },
          { name:"Berets", count:2, pct:8 },
          { name:"Sunglasses", count:2, pct:8 },
        ], "Bag and hat shares are a floor where type is unknown."),
      ]},
      { label:"Men", base:"n = 21 looks", cats:[
        wtCat("items", [
          { name:"Long Coats", count:10, pct:47.6, note:"The No. 1 item — black in 4 of 10" },
          { name:"Knit Sweaters", count:5, pct:23.8, note:"Top type unknown for 6 looks" },
          { name:"Tailored Jackets", count:3, pct:14.3 },
          { name:"Blazers", count:2, pct:9.5 },
          { name:"Leather Jackets", count:2, pct:9.5 },
          { name:"Wide-Leg Trousers", count:2, pct:9.5 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 100 / Men 84)", rows:[
          { name:"Black", count:21, pct:25, sw:"#0B0B0C" },
          { name:"White", count:7, pct:8.3, sw:"#FFFFFF" },
          { name:"Charcoal", count:3, pct:3.6, sw:"#3A3F44" },
          { name:"Sky Blue", count:3, pct:3.6, sw:"#87CEEB" },
          { name:"Cream", count:3, pct:3.6, sw:"#F5EEDD" },
          { name:"Beige", count:2, pct:2.4, sw:"#E3D5C0" }
        ], foot:"Unknown, shade-unknown (Brown women 8, men 4) and no-layer records stay in the denominator. Shade-unknown rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide Bottoms", count:2, pct:9.5, note:"Bottom subtype wide; silhouette tags below can overlap" },
          { name:"Long", count:11, pct:52.4 },
          { name:"Tailored", count:6, pct:28.6 },
          { name:"Wide", count:2, pct:9.5 },
        ]),
        wtCat("material", [
          { name:"Wool-look (outer)", count:12, pct:57.1 },
          { name:"Cotton (tops)", count:9, pct:42.9 },
          { name:"Leather (shoes)", count:7, pct:33.3 },
          { name:"Knit (tops)", count:5, pct:23.8 },
          { name:"Leather (outer)", count:3, pct:14.3 },
          { name:"Denim (bottoms)", count:3, pct:14.3 },
        ], "Counted by look, by appearance."),
        wtCat("pattern", [
          { name:"Plain", count:13, pct:61.9, note:"Plain-only looks; 8 looks carry a pattern" },
          { name:"Patterned", count:8, pct:38.1 },
          { name:"Pinstripe", count:2, pct:9.5 },
          { name:"Herringbone", count:2, pct:9.5 },
          { name:"Graphic / Print", count:2, pct:9.5 },
        ]),
        wtCat("details", [
          { name:"Loafers", count:4, pct:19 },
          { name:"Derby Shoes", count:3, pct:14.3 },
          { name:"Clutch Bags", count:2, pct:9.5 },
          { name:"Shoulder Bags", count:2, pct:9.5 },
          { name:"Baseball Caps", count:2, pct:9.5 },
        ], "Bag and hat shares are a floor where type is unknown."),
      ]},
    ],
    foot:"Paris — counted window Dec 21 – 30, 2026, counted in full from all 46 looks in the source posts. Colours are all main colours combined across garment areas, share of main-colour records (Women 100 / Men 84; unknown, shade-unknown and no-layer records stay in the denominator). Material is counted by look, by appearance. No week-on-week figures: this week's source mix differs from last week's, so changes are reference only."
  },
  tokyo: {
    heroNum:"78",
    heroLabel:"Knit Sweaters 46% leads women — Black × Wide-Leg Trousers 46% leads men",
    nLine:"n = 78 · Women 37 · Men 41",
    intro:"Knit sweaters are the No. 1 item for women in Tokyo this week at 46% of looks, with wide-leg trousers at 38% and long coats at 24%. For men, wide-leg trousers lead at 46%, followed by wide-leg jeans at 24%. Wide bottoms run through 54% of women's looks and 76% of men's. Black is the No. 1 colour for both genders (28% of women's colour records, 49% of men's), followed by mid grey for women and chocolate for men.",
    groups:[
      { label:"Women", base:"n = 37 looks", cats:[
        wtCat("items", [
          { name:"Knit Sweaters", count:17, pct:45.9 },
          { name:"Wide-Leg Trousers", count:14, pct:37.8 },
          { name:"Long Coats", count:9, pct:24.3 },
          { name:"Maxi Skirts", count:6, pct:16.2 },
          { name:"Low-Top Sneakers", count:6, pct:16.2 },
          { name:"Mid-Calf Boots", count:5, pct:13.5 },
          { name:"Short Coats", count:4, pct:10.8 },
          { name:"Cardigans", count:4, pct:10.8 },
          { name:"Knee-High Boots", count:4, pct:10.8 },
          { name:"Wide-Leg Jeans", count:3, pct:8.1, note:"Jeans overall 3" },
          { name:"Mini Skirts", count:3, pct:8.1 },
          { name:"Puffer Jackets", count:3, pct:8.1 },
          { name:"Hoodies", count:2, pct:5.4 },
          { name:"Loafers", count:2, pct:5.4 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 108 / Men 117)", rows:[
          { name:"Black", count:30, pct:27.8, sw:"#0B0B0C" },
          { name:"Mid Grey", count:15, pct:13.9, sw:"#8A8A8A" },
          { name:"Chocolate", count:10, pct:9.3, sw:"#3B2416" },
          { name:"Navy", count:9, pct:8.3, sw:"#1F2A44" },
          { name:"White", count:9, pct:8.3, sw:"#FFFFFF" },
          { name:"Ivory", count:6, pct:5.6, sw:"#F3EAD3" },
          { name:"Cream", count:5, pct:4.6, sw:"#F5EEDD" },
          { name:"Olive", count:3, pct:2.8, sw:"#6B7043" },
          { name:"Beige", count:3, pct:2.8, sw:"#D6C7A8" },
          { name:"Charcoal", count:2, pct:1.9, sw:"#3A3A3A" },
          { name:"Red", count:2, pct:1.9, sw:"#C0392B" },
          { name:"Teal", count:2, pct:1.9, sw:"#008080" },
          { name:"Orange", count:2, pct:1.9, sw:"#E07B39" },
          { name:"Cobalt", count:2, pct:1.9, sw:"#2A4D9B" },
          { name:"Pink", count:2, pct:1.9, sw:"#E8A0B4" },
          { name:"Denim Blue", count:2, pct:1.9, sw:"#4A6FA5" },
          { name:"Taupe", count:2, pct:1.9, sw:"#8B7D6B" }
        ], foot:"Unknown and no-layer records are excluded from the denominator. Shade-unknown rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide Bottoms", count:20, pct:54.1, note:"Bottom subtype wide; silhouette tags below can overlap" },
          { name:"Wide", count:28, pct:75.7 },
          { name:"Oversized", count:25, pct:67.6 },
          { name:"Straight", count:10, pct:27 },
          { name:"Slim", count:3, pct:8.1 },
        ]),
        wtCat("material", [
          { name:"Knit (tops)", count:20, pct:54.1 },
          { name:"Leather (shoes)", count:13, pct:35.1 },
          { name:"Wool-look (outer)", count:12, pct:32.4 },
          { name:"Cotton (tops)", count:4, pct:10.8 },
          { name:"Down (outer)", count:4, pct:10.8 },
          { name:"Denim (bottoms)", count:3, pct:8.1 },
          { name:"Fur / Faux Fur (outer)", count:2, pct:5.4 },
          { name:"Corduroy (bottoms)", count:2, pct:5.4 },
        ]),
        wtCat("pattern", [
          { name:"Plain", count:28, pct:75.7 },
          { name:"Patterned", count:9, pct:24.3 },
          { name:"Graphic", count:4, pct:10.8 },
          { name:"Check (type unknown)", count:2, pct:5.4, note:"Listed separately, never a headline" },
          { name:"Floral", count:2, pct:5.4 },
        ]),
        wtCat("details", [
          { name:"Shoulder Bags", count:8, pct:21.6 },
          { name:"Top-Handle Bags", count:5, pct:13.5 },
          { name:"Tote Bags", count:4, pct:10.8 },
          { name:"Baseball Caps", count:2, pct:5.4 },
          { name:"Beanies", count:2, pct:5.4 },
        ]),
      ]},
      { label:"Men", base:"n = 41 looks", cats:[
        wtCat("items", [
          { name:"Wide-Leg Trousers", count:19, pct:46.3 },
          { name:"Wide-Leg Jeans", count:10, pct:24.4, note:"Jeans overall 13" },
          { name:"Dress Shirts", count:8, pct:19.5 },
          { name:"Knit Sweaters", count:7, pct:17.1 },
          { name:"Hoodies", count:7, pct:17.1 },
          { name:"Loafers", count:7, pct:17.1 },
          { name:"Long Coats", count:5, pct:12.2 },
          { name:"Cardigans", count:5, pct:12.2 },
          { name:"Derby Shoes", count:5, pct:12.2 },
          { name:"Puffer Jackets", count:3, pct:7.3 },
          { name:"Work Jackets", count:3, pct:7.3 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 108 / Men 117)", rows:[
          { name:"Black", count:57, pct:48.7, sw:"#0B0B0C" },
          { name:"Chocolate", count:11, pct:9.4, sw:"#3B2416" },
          { name:"Mid Grey", count:8, pct:6.8, sw:"#8A8A8A" },
          { name:"Charcoal", count:6, pct:5.1, sw:"#3A3A3A" },
          { name:"Indigo", count:5, pct:4.3, sw:"#2C3E70" },
          { name:"White", count:5, pct:4.3, sw:"#FFFFFF" },
          { name:"Cobalt", count:4, pct:3.4, sw:"#2A4D9B" },
          { name:"Denim Blue", count:4, pct:3.4, sw:"#4A6FA5" },
          { name:"Navy", count:3, pct:2.6, sw:"#1F2A44" },
          { name:"Cream", count:3, pct:2.6, sw:"#F5EEDD" },
          { name:"Beige", count:3, pct:2.6, sw:"#D6C7A8" },
          { name:"Burgundy", count:2, pct:1.7, sw:"#6E1423" },
          { name:"Purple", count:2, pct:1.7, sw:"#6C4A8A" }
        ], foot:"Unknown and no-layer records are excluded from the denominator. Shade-unknown rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide Bottoms", count:31, pct:75.6, note:"Bottom subtype wide; silhouette tags below can overlap" },
          { name:"Wide", count:35, pct:85.4 },
          { name:"Oversized", count:24, pct:58.5 },
          { name:"Straight", count:11, pct:26.8 },
          { name:"Slim", count:2, pct:4.9 },
        ]),
        wtCat("material", [
          { name:"Cotton (tops)", count:20, pct:48.8 },
          { name:"Leather (shoes)", count:14, pct:34.1 },
          { name:"Denim (bottoms)", count:13, pct:31.7 },
          { name:"Knit (tops)", count:9, pct:22 },
          { name:"Wool-look (outer)", count:5, pct:12.2 },
          { name:"Corduroy (bottoms)", count:4, pct:9.8 },
          { name:"Down (outer)", count:3, pct:7.3 },
        ]),
        wtCat("pattern", [
          { name:"Plain", count:26, pct:63.4 },
          { name:"Patterned", count:15, pct:36.6 },
          { name:"Graphic", count:7, pct:17.1 },
          { name:"Check (type unknown)", count:5, pct:12.2, note:"Listed separately, never a headline" },
          { name:"Stripe", count:2, pct:4.9 },
        ]),
        wtCat("details", [
          { name:"Baseball Caps", count:8, pct:19.5 },
          { name:"Shoulder Bags", count:2, pct:4.9 },
        ]),
      ]},
    ],
    foot:"Tokyo — counted Dec 15 – 24, 2026, in full from all 78 looks in the source posts. Colours are all main colours combined across garment areas, share of main-colour records (Women 108 / Men 117; unknown and no-layer records excluded). Material is counted by look, by appearance. Store-staff looks from WEAR are included, so the sample leans toward shop styling. No week-on-week figures: this week's source mix differs from last week's, so changes are reference only."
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
    kicker:"Monday · New York · Dec 18 – 27, 2026",
    title:"Jeans and straight trousers take New York.",
    lede:"66 street looks counted in New York this week. Jeans lead women at 40% and straight trousers lead men at 29% — and black is the No. 1 colour for both genders.",
    stats:[["66","Looks counted (n)"],["20","Looks shown"],["40%","Jeans — women (14 of 35)"]],
    imgKey:"ny-women",
    imgAlt:"AI-generated trend look: a woman in a black long coat and straight indigo jeans with a shoulder bag and sunglasses crossing a New York street",
    capTitle:"Black long coat × straight jeans × shoulder bag × sunglasses",
    capNote:"Built from New York's counted elements this week."
  },
  london: {
    kicker:"Tuesday · London · Dec 19 – 28, 2026",
    title:"Long coats take London.",
    lede:"56 street looks counted in London this week. Long coats lead women at 32% and men at 60% — and black is the No. 1 colour for both genders.",
    stats:[["56","Looks counted (n)"],["20","Looks shown"],["60%","Long coats — men (15 of 25)"]],
    imgKey:"london-women",
    imgAlt:"AI-generated trend look: a woman in a black long coat and sky-blue wide jeans with a shoulder bag crossing a London street",
    capTitle:"Black long coat × sky-blue wide jeans × shoulder bag",
    capNote:"Built from London's counted elements this week."
  },
  seoul: {
    kicker:"Wednesday · Seoul · Dec 20 – 29, 2026",
    title:"Puffers and wide jeans take Seoul.",
    lede:"67 street looks counted in Seoul this week. Puffer jackets lead women at 21% and wide-leg jeans lead men at 21% — and black is the No. 1 colour for both genders.",
    stats:[["67","Looks counted (n)"],["18","Looks shown"],["21%","Puffer jackets — women (7 of 34)"]],
    imgKey:"seoul-women",
    imgAlt:"AI-generated trend look: a woman in a mid-grey cropped puffer jacket and wide-leg jeans with a baseball cap crossing a Seoul street",
    capTitle:"Mid-grey cropped puffer jacket × wide-leg jeans × baseball cap",
    capNote:"Built from Seoul's counted elements this week."
  },
  paris: {
    kicker:"Thursday · Paris · Dec 21 – 30, 2026",
    title:"Mini skirts and long coats take Paris.",
    lede:"46 street looks counted in Paris this week. Black mini skirts lead women at 20% and black long coats lead men at 48% — and black is the No. 1 colour for both genders.",
    stats:[["46","Looks counted (n)"],["20","Looks shown"],["48%","Long coats — men (10 of 21)"]],
    imgKey:"paris-women",
    imgAlt:"AI-generated trend look: a woman in a brown fur jacket and black mini skirt with knee-high boots crossing a Paris street",
    capTitle:"Brown fur jacket × black mini skirt × knee-high boots",
    capNote:"Built from Paris's counted elements this week."
  },
  tokyo: {
    kicker:"Friday · Tokyo · Dec 15 – 24, 2026",
    title:"Wide-leg trousers take Tokyo.",
    lede:"78 street looks counted in Tokyo this week. Knit sweaters lead women at 46% and wide-leg trousers lead men at 46% — and black is the No. 1 colour for both genders.",
    stats:[["78","Looks counted (n)"],["20","Looks shown"],["46%","Knit Sweaters — women (17 of 37)"]],
    imgKey:"tokyo-women",
    imgAlt:"AI-generated trend look: a Japanese woman in a cream cable-knit sweater and charcoal maxi skirt on a Tokyo street",
    capTitle:"Cream cable-knit sweater × charcoal maxi skirt × brown mid-calf boots",
    capNote:"Built from Tokyo's counted elements this week."
  },
  roundup: {
    kicker:"This Week · Dec 13 – 24, 2026",
    title:"Wide-leg trousers lead in all five cities — black is No.1 colour everywhere, knit sweaters in every city.",
    lede:"374 street looks counted this week across five cities. Wide-leg trousers, knit sweaters and long coats appear in every city — and black is the No.1 colour for women and men in all five.",
    stats:[["374","Looks counted (n)"],["100","Looks shown"],["116","Wide-leg trousers — No.1 item"]],
    imgKey:"saturday-women",
    imgAlt:"AI-generated trend look: a woman in a black long coat, cream knit sweater and black wide-leg trousers with a black shoulder bag crossing a street in New York",
    capTitle:"Black long coat × cream knit sweater × black wide-leg trousers × black shoulder bag",
    capNote:"Built from the elements counted this week."
  },
};

/* Latest actually published city + roundup currency (C-058).
   Hero / Count initial tab follow these, never the weekday:
   an unposted city's hero/panel above is its previous week. */
const WT_LATEST_PUBLISHED = { city:"paris", week:"2026-W53", postedAt:"2026-12-31T18:30:00+09:00" };
const WT_ROUNDUP = { week:"2026-W52", postedAt:"2026-12-26T23:42:00+09:00", current:false };

/* Shared across the five cities — this week's cross-city findings.
   No week-on-week change: there is no previous counted week yet. */
const WT_SHARED = [
  ["Wide-leg trousers", "No.1 item — 116 of 374 looks (31.0%), in all 5 cities"],
  ["Knit sweaters", "Second at 99 of 374 looks (26.5%), in all 5 cities"],
  ["Long coats", "94 of 374 looks (25.1%) — in all 5 cities, weaker in Seoul and Tokyo"],
  ["Black", "No.1 colour in every city — 411 of 1,310 main-colour records (31.4% of records, not looks)"],
  ["Chocolate", "In all 5 cities — 98 of 1,310 main-colour records (7.5% of records)"],
];
const WT_FLOW = "Flow — Paris → New York → London · Seoul → Tokyo";

/* AI TREND cards — elements verified in the final count (pro analysis §6).
   Like counts start at 0; shared counts come from the likes API. */
const WT_AI = [
  { gender:"Women", imgKey:"saturday-women", title:"Black long coat × cream knit sweater × black wide-leg trousers × black shoulder bag",
    copy:"Built from the week's counted elements: a black long coat over a cream knit sweater and black wide-leg trousers, with a black shoulder bag. Wide-leg trousers are the No.1 item across the five cities at 116 of 374 looks (31.0%), knit sweaters second at 99 (26.5%) and long coats third at 94 (25.1%); black is the No.1 colour for women and men in every city (411 of 1,310 main-colour records), and cream appears in all five cities (34 of 648 women's records). Long coats are weaker in Seoul and Tokyo.", likes:0,
    chips:["Long coat · Black","Knit sweater · Cream","Wide-leg trousers · Black","Shoulder bag · Black"] },
  { gender:"Men", imgKey:"saturday-men", title:"Chocolate long coat × black knit sweater × black wide-leg trousers",
    copy:"Built from the week's counted elements: a chocolate long coat over a black knit sweater and black wide-leg trousers. Wide-leg trousers lead men's items across the five cities at 72 of 189 looks (38.1%), ahead of long coats at 56 (29.6%) and knit sweaters at 41 (21.7%); black is the No.1 colour for men in every city (228 of 662 main-colour records), and chocolate appears for men in all five cities (47 records).", likes:0,
    chips:["Long coat · Chocolate","Knit sweater · Black","Wide-leg trousers · Black"] },
];

/* WT_SITE_CONFIG: Sunday Best Look (C-054). data.js loads
   after the inline config in index.html, so this wins. */
window.WT_SITE_CONFIG = { heroMode: "auto" };
