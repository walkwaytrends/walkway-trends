/* Walkway Trends — Archive data (GENERATED — do not hand-edit)
   Generated from files/canonical-data.json by files/generate-site-data.py.
   Counts + AI trend metadata only — no photo embeds in the archive.
   Panels use wtCat / WT_PAL from assets/data.js (loaded first on
   archive.html). A week's `all` AI slot is null until that Saturday's
   roundup posts, and filled from then on. */
"use strict";

/* Walkway Trends — archive panels, Week 1 (Nov 28 – Dec 5, 2026)
   Generated from files/canonical-data.json. Category tally bases differ per city (see each row's denominator in canonical-data.json); Week 1 city panels use whole-percent shares. */
const WT_ARCHIVE_W1 = {
  newyork: {
    heroNum:"40",
    heroLabel:"Jackets & coats — the outer layer in 71% of looks",
    nLine:"n = 52 · Women 28 · Men 24 — category tallies on a base of 56 (see foot)",
    intro:"Long coats lead for women — coats, fur and ponchos reach 60% of the women's batch — over wide bottoms, on denim and leather as the two lead materials (32% each). Black and blue tie as the No. 1 colours (36% each), the only tied top colour of the five cities, and ties are the street-tailoring signature: neckties in 12% of looks.",
    groups:[{ label:"", base:"", cats:[
      wtCat("items", [
        { name:"Jackets / Coats (outerwear)", count:40, pct:71, note:"Outerwear is a combined Week-1 record — the single-item split is not recorded" },
        { name:"Bag", count:26, pct:46, note:"Bag types were not recorded this week — all 26 bags are type-unknown" },
        { name:"Jeans", count:16, pct:29 },
        { name:"Cap / Hat", count:12, pct:21 },
      ]),
      wtCat("colour", [
        { name:"Black", count:20, pct:36, note:"No. 1 colour — tied with Blue / Navy", sw:"#0B0B0C" },
        { name:"Blue / Navy", count:20, pct:36, note:"No. 1 colour — tied with Black", shades:WT_PAL.blueGroup },
        { name:"Brown", count:18, pct:32, shades:WT_PAL.brownGroup },
        { name:"White", count:11, pct:20, sw:"#FFFFFF" },
        { name:"Beige / Cream", count:9, pct:16, shades:WT_PAL.beigeGroup },
        { name:"Red / Burgundy", count:8, pct:14, shades:WT_PAL.redGroup },
      ]),
      wtCat("silhouette", [
        { name:"Wide / Baggy", count:26, pct:46 },
        { name:"Long", count:13, pct:23 },
        { name:"Cropped / Short", count:10, pct:18 },
        { name:"Oversized coat", count:5, pct:9 },
        { name:"Slim / Fitted", count:4, pct:7 },
      ]),
      wtCat("material", [
        { name:"Denim", count:18, pct:32, note:"Tied as the No. 1 material" },
        { name:"Leather", count:18, pct:32, note:"Tied as the No. 1 material" },
        { name:"Fur / Faux fur", count:6, pct:11 },
        { name:"Suede", count:2, pct:4 },
        { name:"Knit", count:2, pct:4 },
      ]),
      wtCat("pattern", [
        { name:"Plain", count:33, pct:59 },
        { name:"Check / Plaid", count:6, pct:11 },
        { name:"Stripe", count:3, pct:5 },
        { name:"Patchwork", count:3, pct:5 },
        { name:"Graphic / Print", count:3, pct:5 },
      ]),
      wtCat("details", [
        { name:"Sunglasses", count:17, pct:30 },
        { name:"Cap / Hat", count:12, pct:21 },
        { name:"Necktie", count:7, pct:12, note:"The highest tie rate of the five cities" },
        { name:"Colour socks", count:3, pct:5 },
        { name:"Jewellery", count:3, pct:5 },
        { name:"Scarf", count:3, pct:5 },
      ]),
    ]}],
    foot:"New York — Week 1, Nov 28 – Dec 5, 2026. Official n = 52 (Women 28 + Men 24). Category tallies sit on a base of 56, which also holds 2 children, 1 gender-unknown look and 1 age-ambiguous man excluded from the official n, so % is the share of the 56 tallied looks. Colours were counted by family this week. No week-on-week change: this is the first counted week."
  },
  london: {
    heroNum:"29",
    heroLabel:"Long coats — 43% of tallied looks, over trousers at 58%",
    nLine:"n = 81 · Women 33 · Men 48 — category tallies on a base of 67 (see foot)",
    intro:"London is the long-coat city: long coats lead at 43% of tallied looks and trousers are the No. 1 item at 58%. Brown / tan / camel (34%) runs almost level with black (36%), and leather shoes / loafers (33%) beat sneakers (25%) — the tidiest of the five cities, with plain at 81%.",
    groups:[{ label:"", base:"", cats:[
      wtCat("items", [
        { name:"Bag", count:30, pct:45, note:"Bag types were not recorded this week — all 30 bags are type-unknown" },
        { name:"Long coat", count:29, pct:43 },
        { name:"Leather shoes / Loafers", count:22, pct:33 },
        { name:"Jackets", count:17, pct:25 },
      ]),
      wtCat("colour", [
        { name:"Black", count:24, pct:36, note:"No. 1 colour — brown / tan / camel runs almost level", sw:"#0B0B0C" },
        { name:"Brown / Tan / Camel", count:23, pct:34, shades:WT_PAL.brownGroup },
        { name:"Blue", count:22, pct:33, shades:WT_PAL.blueGroup },
        { name:"White", count:16, pct:24, sw:"#FFFFFF" },
        { name:"Grey", count:14, pct:21, shades:WT_PAL.greyGroup },
        { name:"Olive / Green", count:7, pct:10 },
        { name:"Navy", count:2, pct:3, sw:"#1B2A4A", note:"Recorded separately from Blue in the display batch" },
      ]),
      wtCat("silhouette", [
        { name:"Long", count:29, pct:43 },
        { name:"Wide / Baggy", count:25, pct:37 },
        { name:"Slim / Tailored", count:5, pct:7 },
        { name:"Oversized", count:4, pct:6 },
        { name:"Cropped / Short", count:4, pct:6 },
      ]),
      wtCat("material", [
        { name:"Denim", count:16, pct:24, note:"Tied as the No. 1 material" },
        { name:"Knit", count:16, pct:24, note:"Tied as the No. 1 material" },
        { name:"Wool / Tweed", count:11, pct:16 },
        { name:"Fur / Faux fur", count:7, pct:10 },
        { name:"Leather", count:5, pct:7 },
      ]),
      wtCat("pattern", [
        { name:"Plain", count:54, pct:81, note:"The highest plain rate of the five cities" },
        { name:"Stripe", count:5, pct:7 },
        { name:"Camouflage", count:2, pct:3 },
        { name:"Check / Houndstooth", count:2, pct:3 },
      ]),
      wtCat("details", [
        { name:"Sunglasses / Glasses", count:20, pct:30, note:"Recorded combined this week" },
        { name:"Cap / Hat", count:15, pct:22, note:"Hat types were not split in the combined tally" },
        { name:"Scarf", count:5, pct:7 },
        { name:"Necktie", count:4, pct:6 },
        { name:"Gloves", count:4, pct:6 },
      ]),
    ]}],
    foot:"London — Week 1, Nov 28 – Dec 5, 2026. Official n = 81 (Women 33 + Men 48). Category tallies cover 67 of those looks; the remaining 14 fresh top-up looks were counted for n only, so % is the share of the 67 tallied looks. Colours were counted by family this week. No week-on-week change: this is the first counted week."
  },
  seoul: {
    heroNum:"68",
    heroLabel:"Black — 85% of looks, the most saturated black of the five cities",
    nLine:"n = 80 · Women 43 · Men 27 · plus 10 looks with gender not recorded",
    intro:"Seoul is the outlier: black saturates 85% of looks, the outer layer is technical — puffers, fleece (19%) and nylon (16%) — not long coats (6%), and the silhouette is loose all over, oversized tops (44%) over wide / baggy bottoms (50%). Bags are the rarest of the five cities at 18%.",
    groups:[{ label:"", base:"", cats:[
      wtCat("items", [
        { name:"Outerwear", count:53, pct:66, note:"Outerwear is a combined Week-1 record — puffers are 9 of these" },
        { name:"Wide / Baggy pants", count:35, pct:44 },
        { name:"Tops", count:17, pct:21 },
        { name:"Hoodie", count:11, pct:14 },
        { name:"Puffers", count:9, pct:11 },
      ]),
      wtCat("colour", [
        { name:"Black", count:68, pct:85, note:"No. 1 colour — saturated, far ahead of the next", sw:"#0B0B0C" },
        { name:"Brown / Beige", count:26, pct:32, shades:WT_PAL.brownGroup },
        { name:"Grey", count:21, pct:26, shades:WT_PAL.greyGroup },
        { name:"White / Cream", count:19, pct:24, shades:WT_PAL.whiteGroup },
        { name:"Blue / Navy", count:9, pct:11, shades:WT_PAL.blueGroup },
        { name:"Red", count:8, pct:10, sw:"#A6192E" },
        { name:"Pink", count:5, pct:6 },
      ]),
      wtCat("silhouette", [
        { name:"Wide / Baggy bottom", count:40, pct:50 },
        { name:"Oversized top", count:35, pct:44 },
        { name:"Long coat", count:5, pct:6, note:"Seoul is not a long-coat city" },
      ]),
      wtCat("material", [
        { name:"Fleece", count:15, pct:19, note:"The No. 1 material by appearance" },
        { name:"Knit", count:14, pct:18 },
        { name:"Nylon", count:13, pct:16 },
        { name:"Faux fur", count:12, pct:15 },
      ], "Material counted by look, by appearance."),
      wtCat("pattern", [
        { name:"Plain", count:56, pct:70 },
        { name:"Graphic / Lettering", count:12, pct:15, note:"Nearly all patterned looks are logo / lettering" },
      ]),
      wtCat("details", [
        { name:"Bag", count:14, pct:18, note:"The lowest carry rate of the five cities — bag types were not recorded, all 14 are type-unknown" },
      ], "Other details were tallied only in the MUSINSA first batch, not on the combined base of 80, so no further detail rows are shown."),
    ]}],
    foot:"Seoul — Week 1, Nov 28 – Dec 5, 2026. Official n = 80 (Women 43 + Men 27 + 10 gender-unknown). Figures are from the pro trend analysis (the counts-production.json Seoul entries were overwritten with Week 2 data and were not used). % is the share of all 80 looks. Colours were counted by family this week. No week-on-week change: this is the first counted week."
  },
  paris: {
    heroNum:"33",
    heroLabel:"Long & fur coats — 33 looks across Paris women and men",
    nLine:"n = 86 · Women 43 · Men 43",
    intro:"Paris splits by gender: women run on coats — long and fur coats at 40% — with sunglasses at 36%, while men are the most tailored of the five cities, in long overcoats (36%), wide trousers (41%) and leather shoes / boots (45%), with scarves and gloves at 25% each.",
    groups:[
      { label:"Women", base:"n = 43 looks · Items on 43, other categories on 28", cats:[
        wtCat("items", [
          { name:"Bag", count:26, pct:60, note:"Bag types were not recorded this week — all 26 bags are type-unknown, so bags are not a headline item" },
          { name:"Coats (long coat & fur)", count:17, pct:40 },
          { name:"Jeans", count:12, pct:28 },
          { name:"Turtleneck", count:8, pct:19 },
        ]),
        wtCat("colour", [
          { name:"Black", count:15, pct:54, note:"No. 1 colour", sw:"#0B0B0C" },
          { name:"White / Cream", count:11, pct:39, shades:WT_PAL.whiteGroup },
          { name:"Blue", count:10, pct:36, shades:WT_PAL.blueGroup },
          { name:"Burgundy / Red", count:6, pct:21, shades:WT_PAL.redGroup },
          { name:"Brown", count:4, pct:14, shades:WT_PAL.brownGroup },
        ], "Colour on a base of 28 looks."),
        wtCat("silhouette", [
          { name:"Wide / Flare", count:13, pct:46 },
        ], "Silhouette on a base of 28 looks; only the leading silhouette was recorded on that base."),
        wtCat("material", [
          { name:"Denim", count:9, pct:32, note:"The No. 1 material by appearance" },
          { name:"Faux fur", count:6, pct:21 },
          { name:"Sequin", count:3, pct:11, note:"Sequin appears only in Paris women this week" },
        ], "Material on a base of 28 looks, counted by appearance."),
        wtCat("pattern", [
          { name:"Plain", count:17, pct:61 },
        ], "Pattern on a base of 28 looks; only the leading pattern was recorded on that base."),
        wtCat("details", [
          { name:"Sunglasses", count:10, pct:36, note:"The highest sunglasses rate of the five cities" },
        ], "Details on a base of 28 looks; only the leading detail was recorded on that base."),
      ]},
      { label:"Men", base:"n = 43 looks · Items on 44, other categories on 14", cats:[
        wtCat("items", [
          { name:"Leather shoes / Boots", count:20, pct:45 },
          { name:"Wide trousers", count:18, pct:41 },
          { name:"Long overcoat", count:16, pct:36 },
          { name:"Turtleneck", count:11, pct:25 },
          { name:"Jackets", count:6, pct:14, note:"General jackets — no single-item split recorded" },
          { name:"Leather jacket", count:5, pct:11 },
        ]),
        wtCat("colour", [
          { name:"Black", count:9, pct:64, note:"No. 1 colour", sw:"#0B0B0C" },
          { name:"Brown / Camel", count:6, pct:43, shades:WT_PAL.brownGroup },
          { name:"Beige / Cream", count:5, pct:36, shades:WT_PAL.beigeGroup },
          { name:"Blue", count:5, pct:36, shades:WT_PAL.blueGroup },
          { name:"Navy", count:1, pct:7, sw:"#1B2A4A", note:"The only shade-level blue recorded this week" },
        ], "Colour on a base of 14 looks."),
        wtCat("silhouette", [
          { name:"Wide-leg", count:8, pct:57 },
        ], "Silhouette on a base of 14 looks; only the leading silhouette was recorded on that base."),
        wtCat("material", [
          { name:"Wool-look", count:6, pct:43, note:"The No. 1 material by appearance" },
        ], "Material on a base of 14 looks, counted by appearance."),
        wtCat("pattern", [
          { name:"Check", count:4, pct:29, note:"The highest check rate of the five cities" },
        ], "Pattern on a base of 14 looks; only the leading pattern was recorded on that base."),
        wtCat("details", [
          { name:"Scarf", count:11, pct:25 },
          { name:"Gloves", count:11, pct:25 },
        ], "Details on a base of 44 looks."),
      ]},
    ],
    foot:"Paris — Week 1, Nov 28 – Dec 5, 2026. Official n = 86 (Women 43 + Men 43). Figures are from the pro trend analysis (the counts-production.json Paris entries were overwritten with Week 2 data and were not used). Women's Items are on 43, other women's categories on 28; men's Items are on 44, other men's categories on 14. Colours were counted by family this week, except the single shade-level Navy record in men's Colour. No week-on-week change: this is the first counted week."
  },
  tokyo: {
    heroNum:"36",
    heroLabel:"Wide pants — Tokyo's No. 1 bottom, topped with its signature leather jacket",
    nLine:"n = 65 · Women 34 · Men 31",
    intro:"Tokyo dresses by material: leather jackets lead the primary count (5 of 15 outer layers, 33%), and knit / cardigan layering is the second story. Women break the five-city pattern — in the women's batch, White / Cream (67%) beats Black. Fair Isle knit appears only in Tokyo.",
    groups:[{ label:"", base:"", cats:[
      wtCat("items", [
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
    foot:"Tokyo — Week 1, Nov 28 – Dec 5, 2026. n = 65 (Women 34 + Men 31); % is the share of all 65 looks. Colours were counted by family this week. No week-on-week change: this is the first counted week."
  },
};

/* Week 1 All Cities panel — generated from files/canonical-data.json (n=364). */
const WT_ARCHIVE_W1_ALL = {
    heroNum:"145",
    heroLabel:"Wide & baggy bottoms — the one silhouette shared by all five cities",
    nLine:"n = 364 · Tokyo 65 · Paris 86 · London 81 · New York 52 · Seoul 80",
    intro:"Read at item level, the shared story splits: long coats lead in four cities — London, Paris, New York, Tokyo — but not Seoul, where puffers and fleece take over. Black is No. 1 everywhere, but the story is the depth, not the rank: saturated in Seoul (85%), contested in New York and London (36% each).",
    groups:[{ label:"", base:"", cats:[
      wtCat("items", [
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
};

/* Walkway Trends — archive data, Week 2 (2026-W50 week)
   Generated from files/canonical-data.json. Week 2 covers Dec 1 – 12, 2026; each city counted its own window inside it (New York Dec 6 – 12, 2026, London Dec 1 – 7, 2026, Seoul Dec 1 – 7, 2026, Paris Dec 1 – 8, 2026, Tokyo Dec 3 – 9, 2026).
   Week 2 has its 5-city AI pair from Saturday's roundup. */
"use strict";


const WT_ARCHIVE_W2 = {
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
    heroNum:"177",
    heroLabel:"Looks counted in full — long coats × wide bottoms lead New York, on a denim lead for women",
    nLine:"n = 177 · Women 114 · Men 62 · plus 1 look with gender not recorded",
    intro:"Long coat families lead the outer layer for both genders — women 34%, men 29% — over wide bottoms. Women run on denim: jeans are the No. 1 item at 38%. Men run on trousers (63%), with baseball caps as the signature detail. Black is the No. 1 outer colour for both genders, and sunglasses sit at 32% of looks combined.",
    groups:[
      { label:"Women", base:"n = 114 looks", cats:[
        wtCat("items", [
          { name:"Jeans", count:43, pct:37.7, note:"The No. 1 item — wide fits lead (32)" },
          { name:"Wide-Leg Trousers", count:29, pct:25.4, note:"Of the trousers family of 36; bare 'Trousers' is not used as a headline" },
          { name:"Long coats", count:33, pct:28.9, note:"The No. 1 outer layer — with trench coats, the long-coat family reaches 39 (34.2%)" },
          { name:"Leather jackets", count:14, pct:12.3 },
          { name:"Fur items", count:12, pct:10.5, note:"Fur coats 7 + cropped fur jackets 5" },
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
          { name:"Loafers", count:18, pct:15.8 },
          { name:"Glasses", count:8, pct:7 },
          { name:"Hats", count:15, pct:13.2, note:"Baseball caps 6 · beanies 4 · berets 3" },
        ]),
      ]},
      { label:"Men", base:"n = 62 looks", cats:[
        wtCat("items", [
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
          { name:"Glasses", count:3, pct:4.8 },
        ]),
      ]},
    ],
    foot:"New York — week of Dec 6 – 12, 2026, recounted in full from all 177 looks in the source posts (the other cities show their Nov 28 – Dec 5 count until their own day). Colours are counted as one main colour per garment area (outer / bottoms), so colour rows are shares of looks. Material is counted by look, by appearance. Week-on-week figures are reference values only, because last week's base was defined differently: sunglasses 31.8% combined (+1.8pt on last week) and wide bottoms 54.0% combined (+8.0pt)."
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

/* Walkway Trends — archive data, Week 3 (2026-W51 week)
   Generated from files/canonical-data.json. Week 3 covers Dec 6 – 12, 2026; each city counted its own window inside it (New York Dec 6 – 12, 2026, London Dec 6 – 12, 2026, Seoul Dec 6 – 12, 2026, Paris Dec 6 – 12, 2026, Tokyo Dec 6 – 12, 2026).
   Week 3 has its 5-city AI pair from Saturday's roundup. */
"use strict";


const WT_ARCHIVE_W3 = {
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
    heroNum:63,
    heroLabel:"Knit Sweaters 26% leads women — Black × Knit Sweaters 29% leads men",
    nLine:"n = 63 · Women 35 · Men 28",
    intro:"Knit sweaters are the No. 1 item for women at 26% — in cream and mid grey, with no black knits measured — and tie with wide-leg trousers for men at 29%. Wide bottoms run through both genders, and black is the No. 1 colour for both (35% of women’s colour records, 42% of men’s). Long coats stay minor here at 10% of all looks.",
    groups:[
      { label:"Women", base:"n = 35 looks", cats:[
        wtCat("items", [
          { name:"Knit Sweater", count:9, pct:25.7, note:"The No. 1 item — including 5 turtlenecks; top type unknown for 17 looks; no black knits measured" },
          { name:"Wide-Leg Trousers", count:7, pct:20, note:"Of the trousers family of 12; 7 are wide-leg, 5 subtype unknown" },
          { name:"Mini Skirts", count:5, pct:14.3, note:"Skirts split mini 5 · maxi 1 · flare 1 · unknown 1" },
          { name:"Puffer Jackets", count:4, pct:11.4, note:"No outer layer in 18 of 35 looks" },
          { name:"Hoodies", count:3, pct:8.6 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 79 / Men 82)", rows:[
          { name:"Black", count:28, pct:35.4, sw:"#0B0B0C" },
          { name:"White", count:6, pct:7.6, sw:"#FFFFFF" },
          { name:"Navy", count:5, pct:6.3, sw:"#1B2A4A" },
          { name:"Charcoal", count:5, pct:6.3, sw:"#3A3F44" },
          { name:"Chocolate", count:4, pct:5.1, sw:"#3B2416" },
          { name:"Cream", count:4, pct:5.1, sw:"#F5EEDD" },
          { name:"Mid Grey", count:4, pct:5.1, sw:"#8A8D8F" },
          { name:"Sky Blue", count:3, pct:3.8, sw:"#87CEEB" },
          { name:"Black (shade unknown)", count:1, pct:1.3 }
        ], foot:"Unknown-colour records (43) and no-layer records (18) are excluded from the denominator. Black (shade unknown) is listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Oversized", count:22, pct:62.9, note:"Silhouette tags; multiple tags per look" },
          { name:"Wide", count:12, pct:34.3 },
          { name:"Slim", count:7, pct:20 },
          { name:"Cropped", count:5, pct:14.3 },
        ]),
        wtCat("material", [
          { name:"Knit", count:10, pct:28.6, note:"Tops material; unknown for 24 looks" },
          { name:"Wool-look", count:3, pct:8.6, note:"Outer main material" },
          { name:"Fur", count:3, pct:8.6, note:"Outer main material; real/faux not distinguished" },
          { name:"Denim", count:3, pct:8.6, note:"Bottom material; unknown for 32 looks" },
          { name:"Leather", count:1, pct:2.9, note:"Outer main material" },
        ], "Counted by look, by appearance. Wool-look, fur and leather are outer main materials; knit is tops material; denim is bottom material."),
        wtCat("pattern", [
          { name:"Plain", count:27, pct:77.1 },
          { name:"Patterned", count:5, pct:14.3, note:"Leopard, herringbone, camouflage, stripe and lettering 1 each" },
          { name:"Check (type unknown)", count:2, pct:5.7 },
        ]),
        wtCat("details", [
          { name:"Hats", count:7, pct:20, note:"Baseball caps 3 · beanies 3 · bucket hat 1; hat type unknown for 17 looks" },
          { name:"Shoulder bags", count:5, pct:14.3 },
        ], "Bag type is unknown for 21 of 35 looks, so bag shares are a floor."),
      ]},
      { label:"Men", base:"n = 28 looks", cats:[
        wtCat("items", [
          { name:"Knit Sweater", count:8, pct:28.6, note:"Tied No. 1 item — including 2 turtlenecks and 3 black knits; top type unknown for 14 looks" },
          { name:"Wide-Leg Trousers", count:8, pct:28.6, note:"Tied No. 1 item — of the trousers family of 14; wide 8 · straight 3 · unknown 3" },
          { name:"Puffer Jackets", count:5, pct:17.9, note:"4 of 5 in black" },
          { name:"Wide Jeans", count:5, pct:17.9, note:"Jeans 8 in total: wide 5 · straight 2 · skinny 1" },
          { name:"Long Coats", count:4, pct:14.3 },
          { name:"Leather Jackets", count:4, pct:14.3 },
          { name:"Military Jackets", count:4, pct:14.3, note:"Bomber 2 · flight 2; olive in 3 of 4" },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 79 / Men 82)", rows:[
          { name:"Black", count:34, pct:41.5, sw:"#0B0B0C" },
          { name:"Chocolate", count:8, pct:9.8, sw:"#3B2416" },
          { name:"Olive", count:6, pct:7.3, sw:"#6F7248" },
          { name:"Burgundy", count:5, pct:6.1, sw:"#6E1423" },
          { name:"White", count:4, pct:4.9, sw:"#FFFFFF" },
          { name:"Mid Grey", count:4, pct:4.9, sw:"#8A8D8F" },
          { name:"Multicolour", count:1, pct:1.2 }
        ], foot:"Unknown-colour records (27) and no-layer records (3) are excluded from the denominator. Multicolour is listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide", count:16, pct:57.1, note:"Silhouette tags; multiple tags per look — wide bottoms also 16 of 28" },
          { name:"Oversized", count:14, pct:50 },
          { name:"Long", count:6, pct:21.4 },
          { name:"Tailored", count:4, pct:14.3 },
          { name:"Straight", count:4, pct:14.3 },
        ]),
        wtCat("material", [
          { name:"Knit", count:8, pct:28.6, note:"Tops material; unknown for 19 looks" },
          { name:"Denim", count:8, pct:28.6, note:"Bottom material; unknown for 19 looks" },
          { name:"Leather", count:4, pct:14.3, note:"Outer main material" },
          { name:"Down", count:2, pct:7.1, note:"Outer main material" },
        ], "Counted by look, by appearance. Leather and down are outer main materials; knit is tops material; denim is bottom material."),
        wtCat("pattern", [
          { name:"Plain", count:20, pct:71.4 },
          { name:"Patterned", count:8, pct:28.6, note:"Graphic/print 4 · stripe 2 · camouflage and lettering 1 each" },
        ]),
        wtCat("details", [
          { name:"Hats", count:8, pct:28.6, note:"Baseball caps 4 · beanies 4; hat type unknown for 9 looks" },
          { name:"Shoulder bags", count:3, pct:10.7 },
          { name:"Sunglasses", count:3, pct:10.7 },
          { name:"Tote bags", count:2, pct:7.1 },
        ], "Bag type is unknown for 14 of 28 looks and 8 looks carry no bag, so bag shares are a floor."),
      ]},
    ],
    foot:"Seoul — week of Dec 6 – 12, 2026, counted in full from all 63 looks in the source posts. Colours are all main colours combined across garment areas, share of main-colour records (Women 79 / Men 82; unknown and no-layer records excluded). Material is counted by look, by appearance. No week-on-week figures: this week’s source mix differs from last week’s, so changes are reference only."
  },
  paris: {
    heroNum:58,
    heroLabel:"Jeans 25% leads women — Black × Wide-Leg Trousers 41% leads men",
    nLine:"n = 58 · Women 24 · Men 34",
    intro:"Jeans and wide-leg trousers tie as the No. 1 item for women at 25% each — the jeans in sky blue, with no black jeans measured — while wide-leg trousers lead men at 41%, one look ahead of long coats. Fur outerwear is the Paris women’s signature at 29% of looks, and black is the No. 1 colour for both genders (34% of women’s colour records, 39% of men’s).",
    groups:[
      { label:"Women", base:"n = 24 looks", cats:[
        wtCat("items", [
          { name:"Jeans", count:6, pct:25, note:"Tied No. 1 item — wide 4 · flare 1 · subtype unknown 1; sky blue 5 · navy 1, no black jeans measured" },
          { name:"Wide-Leg Trousers", count:6, pct:25, note:"Tied No. 1 item — of the trousers family of 8; wide-leg 6 · skinny 1 · subtype unknown 1" },
          { name:"Long Coats", count:5, pct:20.8, note:"Black in 4 of 5" },
          { name:"Fur Coats", count:5, pct:20.8, note:"Fur outerwear 7 in total with 2 fur jackets" },
          { name:"Leather Jackets", count:4, pct:16.7 },
          { name:"Loafers", count:4, pct:16.7, note:"Shoe type unknown for 14 looks" },
          { name:"Mini Skirts", count:3, pct:12.5, note:"Skirts split mini 3 · subtype unknown 2" },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 65 / Men 121)", rows:[
          { name:"Black", count:22, pct:33.8, sw:"#0B0B0C" },
          { name:"Chocolate", count:7, pct:10.8, sw:"#3B2416" },
          { name:"Sky Blue", count:5, pct:7.7, sw:"#87CEEB" },
          { name:"Olive", count:4, pct:6.2, sw:"#6F7248" },
          { name:"Beige", count:4, pct:6.2, sw:"#E3D5C0" },
          { name:"Mid Grey", count:4, pct:6.2, sw:"#8A8D8F" },
          { name:"Navy", count:3, pct:4.6, sw:"#1B2A4A" },
          { name:"Burgundy", count:3, pct:4.6, sw:"#6E1423" },
          { name:"Cream", count:3, pct:4.6, sw:"#F5EEDD" }
        ], foot:"Unknown-colour records (30) and no-layer records (1) are excluded from the denominator." },
        wtCat("silhouette", [
          { name:"Wide", count:10, pct:41.7, note:"Silhouette tags; multiple tags per look" },
          { name:"Long", count:9, pct:37.5 },
          { name:"Oversized", count:6, pct:25 },
          { name:"Cropped", count:1, pct:4.2 },
          { name:"Slim", count:1, pct:4.2 },
        ]),
        wtCat("material", [
          { name:"Fur / faux fur", count:8, pct:33.3, note:"By look; real/faux not distinguished" },
          { name:"Denim", count:6, pct:25 },
          { name:"Leather", count:5, pct:20.8 },
          { name:"Knit", count:4, pct:16.7 },
          { name:"Down", count:2, pct:8.3 },
        ], "Counted by look, by appearance. Material is unknown for many parts — shoe material for all 24 looks — so shares cover identified looks only."),
        wtCat("pattern", [
          { name:"Plain", count:18, pct:75 },
          { name:"Check (type unknown)", count:4, pct:16.7, note:"5 looks including second patterns; listed separately, never a headline" },
          { name:"Leopard", count:2, pct:8.3, note:"3 looks including second patterns" },
        ]),
        wtCat("details", [
          { name:"Sunglasses", count:10, pct:41.7 },
          { name:"Hats", count:6, pct:25, note:"Beanies 3 · baseball caps 2 · wide-brim hat 1; hat type unknown for 1 look" },
          { name:"Tote bags", count:4, pct:16.7 },
          { name:"Crossbody bags", count:2, pct:8.3 },
        ], "Bag type is unknown for 16 of 24 looks, so bag shares are a floor."),
      ]},
      { label:"Men", base:"n = 34 looks", cats:[
        wtCat("items", [
          { name:"Wide-Leg Trousers", count:14, pct:41.2, note:"The No. 1 item — of the trousers family of 21; wide-leg 14 · straight 4 · subtype unknown 3; black in 7" },
          { name:"Long Coats", count:13, pct:38.2, note:"Black in 6 of 13" },
          { name:"Knit Sweaters", count:11, pct:32.4, note:"Top type unknown for 13 looks" },
          { name:"Loafers", count:9, pct:26.5, note:"Black 6 · burgundy 3; shoe type unknown for 18 looks" },
          { name:"Leather Jackets", count:8, pct:23.5, note:"Black in 5 of 8" },
          { name:"Wide Jeans", count:6, pct:17.6, note:"Jeans 11 in total: wide 6 · flare 2 · straight 2 · subtype unknown 1" },
          { name:"Short Coats", count:6, pct:17.6 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 65 / Men 121)", rows:[
          { name:"Black", count:47, pct:38.8, sw:"#0B0B0C" },
          { name:"Chocolate", count:11, pct:9.1, sw:"#3B2416" },
          { name:"White", count:8, pct:6.6, sw:"#FFFFFF" },
          { name:"Navy", count:7, pct:5.8, sw:"#1B2A4A" },
          { name:"Charcoal", count:6, pct:5, sw:"#3A3F44" },
          { name:"Mid Grey", count:6, pct:5, sw:"#8A8D8F" },
          { name:"Denim Blue", count:6, pct:5, sw:"#4A6FA5" },
          { name:"Burgundy", count:4, pct:3.3, sw:"#6E1423" },
          { name:"Multicolour", count:1, pct:0.8 }
        ], foot:"Unknown-colour records (14) and no-layer records (1) are excluded from the denominator. Multicolour is listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide", count:23, pct:67.6, note:"Silhouette tags; multiple tags per look — wide bottoms in 21 of 34" },
          { name:"Long", count:14, pct:41.2 },
          { name:"Cropped", count:3, pct:8.8 },
          { name:"Oversized", count:3, pct:8.8 },
          { name:"Straight", count:1, pct:2.9 },
        ]),
        wtCat("material", [
          { name:"Leather", count:16, pct:47.1, note:"By look — jackets, shoes and bottoms combined" },
          { name:"Knit", count:12, pct:35.3 },
          { name:"Denim", count:12, pct:35.3 },
          { name:"Wool-look", count:1, pct:2.9 },
          { name:"Down", count:1, pct:2.9 },
          { name:"Fur / faux fur", count:1, pct:2.9 },
        ], "Counted by look, by appearance. Material is unknown for many parts, so shares cover identified looks only."),
        wtCat("pattern", [
          { name:"Plain", count:29, pct:85.3 },
          { name:"Patterned", count:4, pct:11.8, note:"Herringbone, stripe, pinstripe and argyle 1 each" },
        ]),
        wtCat("details", [
          { name:"Sunglasses", count:15, pct:44.1 },
          { name:"Hats", count:11, pct:32.4, note:"Baseball caps 7 · beanies 2 · flat cap 1 · beret 1; hat type unknown for 17 looks" },
          { name:"Eyeglasses", count:7, pct:20.6 },
          { name:"Tote bags", count:6, pct:17.6 },
          { name:"Shoulder bags", count:3, pct:8.8 },
        ], "Bag type is unknown for 22 of 34 looks, so bag shares are a floor."),
      ]},
    ],
    foot:"Paris — week of Dec 6 – 12, 2026, counted in full from all 58 looks in the source posts. Colours are all main colours combined across garment areas, share of main-colour records (Women 65 / Men 121; unknown and no-layer records excluded). Material is counted by look, by appearance. No week-on-week figures: this week’s source mix differs from last week’s, so changes are reference only."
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

/* Walkway Trends — archive data, Week 4 (2026-W52 week)
   Generated from files/canonical-data.json. Week 4 covers Dec 13 – 24, 2026; each city counted its own window inside it (New York Dec 13 – 19, 2026, London Dec 13 – 19, 2026, Seoul Dec 13 – 19, 2026, Paris Dec 13 – 19, 2026, Tokyo Dec 15 – 24, 2026).
   Week 4 has its 5-city AI pair from Saturday's roundup. */
"use strict";


const WT_ARCHIVE_W4 = {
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

/* Walkway Trends — archive data, Week 5 (2026-W53 week)
   Generated from files/canonical-data.json. Week 5 covers Dec 18 – 31, 2026; each city counted its own window inside it (New York Dec 18 – 27, 2026, London Dec 19 – 28, 2026, Seoul Dec 20 – 29, 2026, Paris Dec 21 – 30, 2026, Tokyo Dec 22 – 31, 2026).
   Week 5 has its 5-city AI pair from Saturday's roundup. */
"use strict";


const WT_ARCHIVE_W5 = {
  all: {
    heroNum:"275",
    heroLabel:"Long coats lead in all five cities — black is No.1 colour everywhere, wide-leg trousers and knit sweaters in every city",
    nLine:"n = 275 · New York 66 · London 56 · Seoul 67 · Paris 46 · Tokyo 40",
    intro:"Long coats (71 of 275 looks, 25.8%), wide-leg trousers (57, 20.7%) and knit sweaters (34, 12.4%) appear in all five cities, though long coats are weaker in Seoul and Tokyo and wide-leg trousers weaker in Seoul and Paris. Black is the No.1 colour for women and men in every city — 268 of 1,100 main-colour records (24.4% of records, not looks) — and beige (29 records) and sky blue (28) appear in all five cities. Jeans (34, 12.4%) appear in two cities; Seoul, Paris and Tokyo record wide-leg jeans separately (17). Each city was counted over its own 10 days, from Dec 18 – 27, 2026 in New York to Dec 22 – 31 in Tokyo.",
    groups:[{ label:"", base:"", cats:[
      wtCat("items", [
        { name:"Long Coats", count:71, pct:25.8, note:"No.1 item, in all 5 cities but uneven — London 25 of 56 looks (44.6%), Paris 15 of 46 (32.6%) and New York 20 of 66 (30.3%); weaker in Tokyo (6 of 40, 15.0%) and Seoul (5 of 67, 7.5%)" },
        { name:"Wide-Leg Trousers", count:57, pct:20.7, note:"In all 5 cities — Tokyo highest at 18 of 40 looks (45.0%); weaker in Paris (4 of 46, 8.7%) and Seoul (4 of 67, 6.0%, men only)" },
        { name:"Jeans", count:34, pct:12.4, note:"2 cities only — New York, London; Seoul, Paris and Tokyo record Wide-Leg Jeans as a separate row, so this is not a five-city common item and the two rows are not merged" },
        { name:"Knit Sweaters", count:34, pct:12.4, note:"In all 5 cities — Paris highest at 10 of 46 looks (21.7%); a lower bound, as tops type is unrecorded for many looks" },
        { name:"Leather Jackets", count:23, pct:8.4, note:"In all 5 cities, but weak in Paris and Tokyo (2 of 46 and 2 of 40)" },
        { name:"Puffer Jackets", count:20, pct:7.3, note:"3 cities only — New York, Seoul, Tokyo; Seoul-led (12 of 67)" },
        { name:"Wide-Leg Jeans", count:17, pct:6.2, note:"3 cities only — Seoul, Paris, Tokyo; kept separate from Jeans" },
        { name:"Hoodies", count:12, pct:4.4, note:"3 cities only — London, Seoul, Tokyo" },
        { name:"Mini Skirts", count:10, pct:3.6, note:"3 cities only — Seoul, Paris, Tokyo" },
        { name:"Straight Trousers", count:9, pct:3.3, note:"1 city only — New York" },
        { name:"Fur Jackets", count:7, pct:2.5, note:"2 cities only — Seoul, Paris" },
        { name:"Leggings", count:7, pct:2.5, note:"2 cities only — New York, London" },
        { name:"Tailored Jackets", count:6, pct:2.2, note:"1 city only — Paris" },
        { name:"Blazers", count:4, pct:1.5, note:"2 cities only — Paris, Tokyo" },
        { name:"Cardigans", count:4, pct:1.5, note:"2 cities only — Seoul, Tokyo" },
        { name:"Sweatshirts", count:4, pct:1.5, note:"1 city only — Seoul" },
        { name:"Cargo Trousers", count:3, pct:1.1, note:"1 city only — Seoul" },
        { name:"Work Jackets", count:3, pct:1.1, note:"1 city only — New York" },
        { name:"Jogger Pants", count:2, pct:0.7, note:"1 city only — London" },
        { name:"Long Skirts", count:2, pct:0.7, note:"1 city only — London" },
        { name:"Sweatpants", count:2, pct:0.7, note:"1 city only — Seoul" },
        { name:"Trench Coats", count:2, pct:0.7, note:"1 city only — Paris" },
        { name:"Varsity Jackets", count:2, pct:0.7, note:"1 city only — Seoul" },
      ], "Counts sum the city panels' rows; a city or gender with no row is not necessarily zero, so sums are panel-row lower bounds. Fur Items 12 (New York and London women) is a catch-all and is listed here, not as a trend row. Count-1 rows are not displayed."),
      { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of 1,100 main-colour records (Women 580 / Men 520)", rows:[
        { name:"Black", count:268, pct:24.4, note:"No.1 colour for women and men in all 5 cities — share of main-colour records, not looks (see foot)", sw:"#0B0B0C" },
        { name:"White", count:51, pct:4.6, note:"In all 5 cities", sw:"#FFFFFF" },
        { name:"Beige", count:29, pct:2.6, note:"In all 5 cities — share of main-colour records, not looks; thickest in Tokyo (10 records), thinnest in New York (3)", sw:"#E3D5C0" },
        { name:"Sky Blue", count:28, pct:2.5, note:"In all 5 cities — share of main-colour records, not looks", sw:"#87CEEB" },
        { name:"Navy", count:24, pct:2.2, note:"4 cities — no Paris row", sw:"#1B2A4A" },
        { name:"Charcoal", count:23, pct:2.1, note:"4 cities — no Tokyo row; grey family, not counted into black; share of main-colour records, not looks", sw:"#3A3F44" },
        { name:"Cream", count:21, pct:1.9, note:"3 cities only — New York, London, Paris", sw:"#F5EEDD" },
        { name:"Olive", count:20, pct:1.8, note:"4 cities — no Paris row", sw:"#6F7248" },
        { name:"Chocolate", count:19, pct:1.7, note:"3 cities only — New York, London, Seoul", sw:"#3B2416" },
        { name:"Mid Grey", count:14, pct:1.3, note:"1 city only — Seoul", sw:"#8A8D91" },
        { name:"Tan", count:14, pct:1.3, note:"4 cities — no Tokyo row", sw:"#D2B48C" },
        { name:"Red", count:11, pct:1, note:"In all 5 cities but women only — share of main-colour records, not looks", sw:"#A6192E" },
        { name:"Indigo", count:10, pct:0.9, note:"3 cities only — New York, London, Paris", sw:"#2C3E70" },
        { name:"Denim Blue", count:8, pct:0.7, note:"3 cities only — Seoul, Paris, Tokyo", sw:"#4A6FA5" },
        { name:"Light Grey", count:7, pct:0.6, note:"3 cities only — London, Seoul, Tokyo", sw:"#C9CCCE" },
        { name:"Camel", count:6, pct:0.5, note:"1 city only — London", sw:"#C19A6B" },
        { name:"Ivory", count:2, pct:0.2, note:"1 city only — Seoul", sw:"#FFFFF0" },
        { name:"Khaki", count:2, pct:0.2, note:"1 city only — Seoul", sw:"#8A7D5A" },
        { name:"Sage", count:2, pct:0.2, note:"1 city only — Tokyo", sw:"#9CAF88" },
        { name:"Taupe", count:2, pct:0.2, note:"1 city only — London", sw:"#8B7D6B" }
      ], foot:"Every city counts a four-part frame (looks x 4), and unknown, shade-unknown and no-layer records stay in the denominator, so colour rows sum to 563 of 1,100 records. Multicolour 2 is listed here, never as a headline row. Count-1 rows are not displayed." },
      wtCat("silhouette", [
        { name:"Wide", count:105, pct:38.2, note:"In all 5 cities but Paris is far lower (7 of 46, 15.2%) than the other four (34.3–62.5%); Wide and Wide Bottoms are overlapping tags kept as separate rows, not merged" },
        { name:"Wide Bottoms", count:101, pct:36.7, note:"In all 5 cities, Paris lower (7 of 46, 15.2%); overlaps the Wide tag and is kept separate, not merged" },
        { name:"Long", count:89, pct:32.4, note:"In all 5 cities but uneven — London 34 of 56 (60.7%), Seoul 5 of 67 (7.5%)" },
        { name:"Cropped", count:40, pct:14.5, note:"In all 5 cities" },
        { name:"Oversized", count:35, pct:12.7, note:"4 cities — no Paris row" },
        { name:"Straight", count:32, pct:11.6, note:"3 cities only — New York, London, Paris" },
        { name:"Slim", count:23, pct:8.4, note:"4 cities — no Tokyo row" },
        { name:"Straight Bottoms", count:12, pct:4.4, note:"1 city only — New York" },
        { name:"Defined Waist", count:8, pct:2.9, note:"1 city only — New York" },
        { name:"Tailored", count:6, pct:2.2, note:"1 city only — Paris" },
      ], "Wide and Wide Bottoms are overlapping tags kept as separate rows as recorded — not merged. Wide and Baggy, Slim and Tailored are also kept separate."),
      wtCat("material", [
        { name:"Denim (bottoms)", count:63, pct:22.9, note:"In all 5 cities — counted by appearance" },
        { name:"Knit (tops)", count:39, pct:14.2, note:"In all 5 cities (Seoul women only) — material of tops overall, a different definition from the Knit Sweaters item row" },
        { name:"Wool-look (outer)", count:26, pct:9.5, note:"3 cities only — Seoul, Paris, Tokyo; wool-look by appearance, not confirmed wool" },
        { name:"Fur / Faux Fur (outer)", count:24, pct:8.7, note:"4 cities — no Tokyo row (Tokyo records Fur (outer) separately, not merged); real and faux fur are not separated" },
        { name:"Leather (outer)", count:23, pct:8.4, note:"In all 5 cities — counted by appearance; some city/gender rows are missing, so this is a panel-row lower bound" },
        { name:"Cotton (tops)", count:19, pct:6.9, note:"2 cities only — Paris, Tokyo" },
        { name:"Leather (shoes)", count:17, pct:6.2, note:"3 cities only — London, Seoul, Paris" },
        { name:"Nylon (outer)", count:14, pct:5.1, note:"1 city only — Seoul" },
        { name:"Shearling (outer)", count:6, pct:2.2, note:"3 cities only — New York, London, Paris" },
        { name:"Denim (outer)", count:3, pct:1.1, note:"1 city only — New York" },
        { name:"Corduroy (bottoms)", count:2, pct:0.7, note:"1 city only — Tokyo" },
        { name:"Cotton (outer)", count:2, pct:0.7, note:"1 city only — Paris" },
        { name:"Down (outer)", count:2, pct:0.7, note:"1 city only — Tokyo" },
        { name:"Fur (outer)", count:2, pct:0.7, note:"1 city only — Tokyo" },
        { name:"Leather (bottoms)", count:2, pct:0.7, note:"1 city only — London" },
      ], "Counted by look, by appearance (wool is Wool-look; real and faux fur are not separated). All five cities record material by garment part this week, but coverage differs by city and gender (for example Wool-look (outer) in 3 cities, Cotton (tops) in 2, Leather (shoes) in 3 cities, men only), so rows are panel-row lower bounds and levels are not directly comparable. Fur / Faux Fur (outer) and Tokyo's Fur (outer) are kept as recorded, not merged."),
      wtCat("pattern", [
        { name:"Plain", count:196, pct:71.3, note:"In all 5 cities — highest in London (51 of 56, 91.1%), lowest in Tokyo (21 of 40, 52.5%)" },
        { name:"Graphic / Print", count:17, pct:6.2, note:"3 cities only — Seoul, Paris, Tokyo" },
        { name:"Graphic", count:10, pct:3.6, note:"1 city only — New York" },
        { name:"Stripe", count:8, pct:2.9, note:"2 cities only — Seoul, Tokyo" },
        { name:"Check", count:5, pct:1.8, note:"2 cities only — Paris, Tokyo" },
        { name:"Pinstripe", count:4, pct:1.5, note:"2 cities only — Paris, Tokyo" },
        { name:"Camo", count:3, pct:1.1, note:"1 city only — Seoul" },
        { name:"Herringbone", count:2, pct:0.7, note:"1 city only — Paris" },
        { name:"Leopard", count:2, pct:0.7, note:"1 city only — Seoul" },
        { name:"Paisley", count:2, pct:0.7, note:"1 city only — New York" },
      ], "Patterned 79 and Check (type unknown) 9 are listed here, never as headline rows. Graphic / Print (Paris, Seoul, Tokyo) and Graphic (New York), and Check (Paris, Tokyo), are kept as recorded. Count-1 rows are not displayed."),
      wtCat("details", [
        { name:"Baseball Caps", count:40, pct:14.5, note:"In all 5 cities — men 30 of 130 looks, women 10 of 145" },
        { name:"Shoulder Bags", count:31, pct:11.3, note:"In all 5 cities — women 27 of 145 looks, men 4 of 130" },
        { name:"Sunglasses", count:30, pct:10.9, note:"3 cities only — New York, London, Paris, and concentrated in New York (20 of 66); not a five-city common detail" },
        { name:"Beanies", count:17, pct:6.2, note:"4 cities — no Paris row" },
        { name:"Loafers", count:14, pct:5.1, note:"3 cities only — London, Paris, Tokyo" },
        { name:"Derby Shoes", count:13, pct:4.7, note:"3 cities only — Seoul, Paris, Tokyo" },
        { name:"Top-Handle Bags", count:13, pct:4.7, note:"3 cities only — New York, London, Paris" },
        { name:"Tote Bags", count:12, pct:4.4, note:"3 cities only — New York, London, Tokyo" },
        { name:"Crossbody Bags", count:10, pct:3.6, note:"3 cities only — New York, London, Tokyo" },
        { name:"Glasses", count:10, pct:3.6, note:"2 cities only — New York, Seoul" },
        { name:"Mid-Cut Boots", count:8, pct:2.9, note:"2 cities only — Seoul, Paris" },
        { name:"Knee-High Boots", count:5, pct:1.8, note:"1 city only — Paris" },
        { name:"Shopping Bags", count:5, pct:1.8, note:"1 city only — New York" },
        { name:"Clutch Bags", count:4, pct:1.5, note:"2 cities only — London, Paris" },
        { name:"Shopper Bags", count:4, pct:1.5, note:"1 city only — London" },
        { name:"Fur Hats", count:3, pct:1.1, note:"1 city only — London" },
        { name:"Berets", count:2, pct:0.7, note:"1 city only — Paris" },
        { name:"Hobo Bags", count:2, pct:0.7, note:"1 city only — Tokyo" },
      ], "Bags and hats are counted by kind. Count-1 rows are not displayed."),
    ]}],
    foot:"Week 5 totals: New York counted Dec 18 – 27, 2026, London Dec 19 – 28, Seoul Dec 20 – 29, Paris Dec 21 – 30 and Tokyo Dec 22 – 31 (each 10 days to 1 day before its posting day). Each count sums the five city panels' women and men rows; item, silhouette, material, pattern and detail % are shares of all 275 looks, colour % are shares of 1,100 main-colour records (every city counts a four-part frame, with unknown records staying in the denominator, so colour rows sum to 563 of 1,100). A city or gender with no row for an element is not necessarily zero — sums are panel-row based and read as lower bounds. Catch-all rows are not shown as trend rows: Fur Items 12 of 275 looks; Multicolour 2 of 1,100 colour records; Patterned 79 and Check (type unknown) 9 of 275 looks. Count-1 rows are not displayed. No week-on-week figures: city sizes, source mix and counting frames differ too much from last week to compare."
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
    heroNum:"40",
    heroLabel:"Black × Wide-Leg Trousers 40% leads women — Black × Wide-Leg Trousers 50% leads men",
    nLine:"n = 40 · Women 20 · Men 20",
    intro:"Wide-leg trousers lead both genders in Tokyo, at 40% for women and 50% for men. Black is the No. 1 colour for both genders (29% of women’s colour records, 30% of men’s).",
    groups:[
      { label:"Women", base:"n = 20 looks", cats:[
        wtCat("items", [
          { name:"Wide-Leg Trousers", count:8, pct:40, note:"The No. 1 item — black in 4 of 8" },
          { name:"Wide-Leg Jeans", count:4, pct:20 },
          { name:"Mini Skirts", count:3, pct:15 },
          { name:"Long Coats", count:3, pct:15 },
          { name:"Puffer Jackets", count:3, pct:15 },
          { name:"Knit Sweaters", count:3, pct:15 },
          { name:"Blazers", count:2, pct:10 },
          { name:"Leather Jackets", count:2, pct:10 },
          { name:"Hoodies", count:2, pct:10 },
          { name:"Cardigans", count:2, pct:10 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 80 / Men 80)", rows:[
          { name:"Black", count:23, pct:28.7, sw:"#0B0B0C" },
          { name:"Beige", count:5, pct:6.2, sw:"#E3D5C0" },
          { name:"White", count:4, pct:5, sw:"#FFFFFF" },
          { name:"Sky Blue", count:3, pct:3.8, sw:"#87CEEB" },
          { name:"Navy", count:3, pct:3.8, sw:"#1B2A4A" },
          { name:"Red", count:2, pct:2.5, sw:"#A6192E" },
          { name:"Olive", count:2, pct:2.5, sw:"#6F7248" },
          { name:"Sage", count:2, pct:2.5, sw:"#9CAF88" }
        ], foot:"Unknown, shade-unknown (Brown women 8, men 5; Grey women 6, men 4) and no-layer records stay in the denominator. Shade-unknown rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide Bottoms", count:12, pct:60 },
          { name:"Wide", count:13, pct:65 },
          { name:"Long", count:5, pct:25 },
          { name:"Cropped", count:3, pct:15 },
          { name:"Oversized", count:2, pct:10 },
        ]),
        wtCat("material", [
          { name:"Knit (tops)", count:6, pct:30 },
          { name:"Cotton (tops)", count:6, pct:30 },
          { name:"Denim (bottoms)", count:4, pct:20 },
          { name:"Wool-look (outer)", count:4, pct:20 },
          { name:"Fur (outer)", count:2, pct:10 },
          { name:"Down (outer)", count:2, pct:10 },
          { name:"Leather (outer)", count:2, pct:10 },
        ], "Counted by look, by appearance."),
        wtCat("pattern", [
          { name:"Plain", count:9, pct:45 },
          { name:"Patterned", count:11, pct:55 },
          { name:"Graphic / Print", count:4, pct:20 },
          { name:"Stripe", count:3, pct:15 },
          { name:"Pinstripe", count:2, pct:10 },
        ]),
        wtCat("details", [
          { name:"Loafers", count:4, pct:20 },
          { name:"Beanies", count:3, pct:15 },
          { name:"Hobo Bags", count:2, pct:10 },
          { name:"Shoulder Bags", count:2, pct:10 },
          { name:"Baseball Caps", count:2, pct:10 },
        ], "Bag and hat shares are a floor where type is unknown."),
      ]},
      { label:"Men", base:"n = 20 looks", cats:[
        wtCat("items", [
          { name:"Wide-Leg Trousers", count:10, pct:50, note:"The No. 1 item — black in 3 of 10" },
          { name:"Long Coats", count:3, pct:15 },
          { name:"Knit Sweaters", count:2, pct:10 },
        ]),
        { id:"colour", title:"Colour", note:"Palette · shade-level — all parts combined, share of main-colour records (Women 80 / Men 80)", rows:[
          { name:"Black", count:24, pct:30, sw:"#0B0B0C" },
          { name:"Beige", count:5, pct:6.2, sw:"#E3D5C0" },
          { name:"Navy", count:3, pct:3.8, sw:"#1B2A4A" },
          { name:"White", count:2, pct:2.5, sw:"#FFFFFF" },
          { name:"Denim Blue", count:2, pct:2.5, sw:"#4A6FA5" },
          { name:"Olive", count:2, pct:2.5, sw:"#6F7248" },
          { name:"Light Grey", count:2, pct:2.5, sw:"#C9CCCE" }
        ], foot:"Unknown, shade-unknown (Brown women 8, men 5; Grey women 6, men 4) and no-layer records stay in the denominator. Shade-unknown rows are listed separately and never used as a headline." },
        wtCat("silhouette", [
          { name:"Wide Bottoms", count:12, pct:60 },
          { name:"Wide", count:12, pct:60 },
          { name:"Long", count:5, pct:25 },
        ]),
        wtCat("material", [
          { name:"Cotton (tops)", count:4, pct:20 },
          { name:"Wool-look (outer)", count:3, pct:15 },
          { name:"Leather (outer)", count:3, pct:15 },
          { name:"Knit (tops)", count:3, pct:15 },
          { name:"Denim (bottoms)", count:2, pct:10 },
          { name:"Corduroy (bottoms)", count:2, pct:10 },
        ], "Counted by look, by appearance."),
        wtCat("pattern", [
          { name:"Plain", count:12, pct:60 },
          { name:"Patterned", count:8, pct:40 },
          { name:"Graphic / Print", count:2, pct:10 },
          { name:"Check", count:2, pct:10 },
        ]),
        wtCat("details", [
          { name:"Baseball Caps", count:7, pct:35 },
          { name:"Derby Shoes", count:5, pct:25 },
          { name:"Crossbody Bags", count:2, pct:10 },
          { name:"Tote Bags", count:2, pct:10 },
        ], "Bag and hat shares are a floor where type is unknown."),
      ]},
    ],
    foot:"Tokyo — counted window Dec 22 – 31, 2026, counted in full from all 40 looks in the source posts. Colours are all main colours combined across garment areas, share of main-colour records (Women 80 / Men 80; unknown, shade-unknown and no-layer records stay in the denominator). Material is counted by look, by appearance. No week-on-week figures: this week’s source mix differs from last week’s, so changes are reference only."
  },
};

const WT_ARCHIVE_AI = {
  w1: {
    women: {
      title:"Black long coat × wide-leg trousers × shoulder bag",
      copy:"Built from the week's verified elements: long coats lead women's layers in London (67%), New York (60%) and Paris (40%), black is No. 1 in every city, and the bag is a shoulder bag — the most-read bag type in this week's posts.",
      chips:["Long coat · black","Wide-leg trousers","Shoulder bag"]
    },
    men: {
      title:"Camel / brown long wool coat × wide trousers",
      copy:"A camel-brown long wool coat over wide trousers, with leather shoes and a scarf — Paris men's tailoring (long overcoat 36%, leather shoes 45%, scarf 25%) meets London's long coats (43%) and trousers (58%).",
      chips:["Long wool coat · camel / brown","Wide trousers","Leather shoes","Scarf"]
    }
  },
  w2: {
    newyork: {
      women: {
        title:"Black wool-look long coat × wide jeans × shoulder bag × sunglasses",
        copy:"Built from New York women's verified elements: long coats lead the outer layer (long-coat family 34%), jeans are the No. 1 item at 38% with wide fits leading, shoulder bags sit at 51% and sunglasses at 31% — all in black, the No. 1 outer colour at 33%.",
        chips:["Long coat · Black","Wide jeans","Shoulder bag","Sunglasses"]
      },
      men: {
        title:"Black wool-look long coat × wide-leg trousers × sunglasses",
        copy:"Built from New York men's verified elements: long coats lead at 29% (long-coat family) over wide-leg trousers (29% of looks), with black the No. 1 outer colour at 24% and sunglasses at 34%.",
        chips:["Long coat · Black","Wide-leg trousers","Sunglasses"]
      }
    },
    london: {
      women: {
        title:"Black fur-collar long coat × wide black trousers × shoulder bag × sunglasses",
        copy:"Built from London women's verified elements: long coats lead at 61%, black is the No. 1 outer colour at 27%, fur is the second outer story at 18%, with shoulder bags at 46% and sunglasses at 12%.",
        chips:["Long coat · Black","Wide-leg trousers · Black","Shoulder bag","Sunglasses"]
      },
      men: {
        title:"Black long coat × black straight trousers × baseball cap",
        copy:"Built from London men's verified elements: long coats lead at 25% on thin evidence — only 9 of 20 outer colours were recorded — with black the No. 1 recorded outer colour and baseball caps as the signature detail.",
        chips:["Long coat · Black","Black bottoms","Baseball cap"]
      }
    },
    seoul: {
      women: {
        title:"White oversized knit × blue denim jeans × white sneakers",
        copy:"Built from Seoul women's verified elements: jeans tie as the No. 1 item at 21% — with no black jeans recorded, the look stays in white and denim blue, with an oversized knit top and white sneakers.",
        chips:["Oversized knit · White","Denim jeans · Blue","White sneakers"]
      },
      men: {
        title:"Black puffer jacket × black wide trousers",
        copy:"Built from Seoul men's verified elements: black trousers lead at 34% (wide fits 8 of 11) under short technical outers — puffers and military jackets tie at 16% — with black the No. 1 main colour at 32% of colour records.",
        chips:["Puffer jacket · Black","Wide trousers · Black"]
      }
    },
    paris: {
      women: {
        title:"Black long coat × blue wide jeans × knit top",
        copy:"Built from Paris women's verified elements: jeans are the No. 1 item (27%, wide fits lead), black is the No. 1 main colour (30% of colour records), denim is the No. 1 material by appearance (31%) and wide is the leading silhouette tag (31%) — and with denim blue the jeans' leading shade, the jeans stay blue.",
        chips:["Long coat · Black","Wide jeans · Denim Blue","Knit top"]
      },
      men: {
        title:"Black long coat × black knit sweater × sunglasses",
        copy:"Built from Paris men's verified elements: long coats lead at 50%, knit sweaters follow at 35%, black is the No. 1 main colour (48% of colour records, in 70% of looks) and sunglasses sit at 40%.",
        chips:["Long coat · Black","Knit sweater · Black","Sunglasses"]
      }
    },
    tokyo: {
      women: {
        title:"Black knit cardigan × long pleated skirt × black boots × shoulder bag",
        copy:"Built from Tokyo women's verified elements: a black knit cardigan worn as the outermost layer (7/30, the No. 1 specific item by count — the women's headline, Cardigan 23%) over a long pleated skirt (the long-skirt shape, 5/30), with black boots and a shoulder bag. The skirt is not black: only 1 of 9 skirts was black.",
        chips:["Knit cardigan · Black","Long pleated skirt","Black boots","Shoulder bag"]
      },
      men: {
        title:"Black leather jacket × black wide-leg trousers × black knit sweater × sunglasses",
        copy:"Built from Tokyo men's verified elements: a black leather jacket — all four recorded are black leather — over black wide-leg trousers, the No. 1 headline at 25%, with a black knit sweater and sunglasses at 30%. The jacket-and-wide-trousers pairing is a composite of the two lead elements, not an observed single look.",
        chips:["Leather jacket · Black","Wide-leg trousers · Black","Knit sweater · Black","Sunglasses"]
      }
    },
    all: {
      women: {
        title:"Black wool-look long coat × blue wide jeans × shoulder bag × sunglasses",
        copy:"Built from the week's verified elements: a black wool-look long coat over blue wide jeans — jeans are the No. 1 item at 95 of 398 looks (24%), long coats second at 93 — with a black shoulder bag and sunglasses. Long coats lead women's layers in London (61%) and New York (29%). Blue, not black, jeans: black jeans contradict this week's counts.",
        chips:["Long coat · Black","Blue wide jeans","Shoulder bag","Sunglasses"]
      },
      men: {
        title:"Black wool-look long coat × black wide-leg trousers × sunglasses",
        copy:"Built from the week's verified elements: a black wool-look long coat over black wide-leg trousers — wide bottoms run through all five cities at 143 of 398 looks (36%) — with sunglasses. Long coats lead men's layers in Paris (50%) and London (25%), and black is the No. 1 colour in every city at 233 of 398 looks (58%).",
        chips:["Long coat · Black","Wide-leg trousers · Black","Sunglasses"]
      }
    }
  },
  w3: {
    newyork: {
      women: {
        title:"Charcoal wool-look long coat × wide jeans × shoulder bag",
        copy:"Built from New York women's verified elements: long coats lead the outer layer at 22% (long-coat family 32%), jeans are the No. 1 item at 41% with wide fits leading, and shoulder bags sit at 54% — in charcoal, the measured long-coat colour, over sky-blue wide jeans.",
        chips:["Long coat · Charcoal","Wide jeans","Shoulder bag"]
      },
      men: {
        title:"Knit sweater × black wide-leg trousers × sunglasses",
        copy:"Built from New York men's verified elements: wide-leg trousers are the No. 1 item at 33%, knit sweaters lead tops at 24%, and sunglasses sit at 43% — in black, the No. 1 colour at 19%.",
        chips:["Knit sweater","Wide-leg trousers · Black","Sunglasses"]
      }
    },
    london: {
      women: {
        title:"Black wool-look long coat × black wide-leg trousers × shoulder bag × ballet flats",
        copy:"Built from London women's verified elements: long coats are the No. 1 item at 37% (17 of 22 wool-look), wide-leg trousers sit at 30%, shoulder bags at 35% and ballet flats at 20% — in black, the No. 1 colour at 23% of colour records.",
        chips:["Long coat · Black","Wide-leg trousers · Black","Shoulder bag","Ballet flats"]
      },
      men: {
        title:"Black turtleneck knit sweater × chocolate long coat × black straight trousers × loafers",
        copy:"Built from London men's verified elements: knit sweaters are the No. 1 item at 37% (6 of 11 turtlenecks, black the leading colour), straight trousers and loafers each sit at 33%, with a chocolate long coat layered over — black is the No. 1 colour at 33% of colour records.",
        chips:["Knit sweater · Black","Long coat · Chocolate","Straight trousers","Loafers"]
      }
    },
    seoul: {
      women: {
        title:"Cream turtleneck knit sweater × navy wide-leg trousers × shoulder bag",
        copy:"Built from Seoul women’s verified elements: knit sweaters are the No. 1 item at 26% (5 of 9 turtlenecks, cream and mid grey leading, no black knits), wide-leg trousers sit at 20% and shoulder bags at 14% — worn without an outer layer, as in 51% of looks.",
        chips:["Knit sweater · Cream","Wide-leg trousers · Navy","Shoulder bag"]
      },
      men: {
        title:"Black knit sweater × black puffer jacket × black wide-leg trousers",
        copy:"Built from Seoul men’s verified elements: knit sweaters tie wide-leg trousers as the No. 1 item at 29% (3 of 8 knits in black), puffer jackets sit at 18% with 4 of 5 in black — black is the No. 1 colour at 42% of colour records.",
        chips:["Knit sweater · Black","Puffer jacket · Black","Wide-leg trousers · Black"]
      }
    },
    paris: {
      women: {
        title:"Beige oversized leather jacket × sky blue wide jeans × tote bag",
        copy:"Built from Paris women’s verified elements: jeans tie wide-leg trousers as the No. 1 item at 25% (sky blue in 5 of 6, wide in 4, no black jeans measured), leather jackets sit at 17% — the leather-jacket × wide-jeans pairing itself appears in 3 looks — and tote bags at 17%.",
        chips:["Leather jacket · Beige","Wide jeans · Sky Blue","Tote bag"]
      },
      men: {
        title:"Black long coat × black wide-leg trousers × burgundy loafers",
        copy:"Built from Paris men’s verified elements: wide-leg trousers are the No. 1 item at 41% (black in 7 of 14), long coats follow at 38% and loafers at 26% (burgundy in 3 of 9) — black is the No. 1 colour at 39% of colour records.",
        chips:["Long coat · Black","Wide-leg trousers · Black","Loafers · Burgundy"]
      }
    },
    tokyo: {
      women: {
        title:"Black leather jacket × black wide-leg trousers × shoulder bag",
        copy:"Built from Tokyo women's verified elements: wide-leg trousers are the No. 1 item at 30% (black in 3 of 9), leather jackets sit at 10% — black in all 3 — and shoulder bags at 23%, in black, the No. 1 colour at 44% of colour records.",
        chips:["Leather jacket · Black","Wide-leg trousers · Black","Shoulder bag"]
      },
      men: {
        title:"Forest knit sweater × light grey wide-leg trousers",
        copy:"Built from Tokyo men's counted elements: wide-leg trousers tie jeans as the No. 1 item at 26%, knit sweaters sit at 23% with forest in 2 of 7, and tote bags at 29% — though 6 of those 9 are one person on different days, so the bag is left out of this look. Black is the No. 1 colour at 29% of colour records, kept out of the trousers here because black wide-leg trousers measured only 2 looks.",
        chips:["Knit sweater · Forest","Wide-leg trousers · Light Grey"]
      }
    },
    all: {
      women: {
        title:"Black long coat × chocolate knit sweater × black wide-leg trousers × black shoulder bag",
        copy:"Built from the week's counted elements: a black long coat over a chocolate knit sweater and black wide-leg trousers, with a black shoulder bag. Wide-leg trousers are the No.1 item across the five cities at 88 of 334 looks (26.3%), knit sweaters second at 78 (23.4%) and long coats third at 71 (21.3%); black is the No.1 colour for women and men in every city (328 of 1,122 main-colour records), and chocolate appears in all five cities (66 records). Long coats concentrate in London and Paris and are weaker in Seoul and Tokyo.",
        chips:["Long coat · Black","Knit sweater · Chocolate","Wide-leg trousers · Black","Shoulder bag · Black"]
      },
      men: {
        title:"Chocolate long coat × black knit sweater × black wide-leg trousers",
        copy:"Built from the week's counted elements: a chocolate long coat over a black knit sweater and black wide-leg trousers. Knit sweaters lead men's items across the five cities at 42 of 144 looks (29.2%), ahead of wide-leg trousers at 37 (25.7%) and long coats at 32 (22.2%); black is the No.1 colour for men in every city (160 of 490 main-colour records), and chocolate appears for men in all five cities (34 records).",
        chips:["Long coat · Chocolate","Knit sweater · Black","Wide-leg trousers · Black"]
      }
    }
  },
  w4: {
    newyork: {
      women: {
        title:"Chocolate long coat × indigo wide jeans × shoulder bag",
        copy:"Built from New York women's verified elements: jeans are the No. 1 item at 54% (wide fits 22 of 40, indigo and denim-blue shades leading, black jeans only 1), long coats sit at 20% (wool-look in 14 of 15, chocolate in 3), shoulder bags at 24% and sunglasses at 36%.",
        chips:["Long coat · Chocolate","Wide jeans · Indigo","Shoulder bag"]
      },
      men: {
        title:"Camel long coat × black wide-leg trousers × sunglasses",
        copy:"Built from New York men's verified elements: long coats are the No. 1 item at 38% (wool-look in 14 of 18, camel in 3, no black long coats measured), wide-leg trousers sit at 21% (black in 3 of 10) and sunglasses at 40%.",
        chips:["Long coat · Camel","Wide-leg trousers · Black","Sunglasses"]
      }
    },
    london: {
      women: {
        title:"Cream fur jacket × cream knit sweater × black wide-leg trousers × shoulder bag",
        copy:"Built from London women's verified elements: knit sweaters are the No. 1 item at 33% (cream the leading colour), fur items sit at 29%, wide-leg trousers at 24% (black in 3 of 5) and shoulder bags at 33% — black is the No. 1 colour at 37% of colour records.",
        chips:["Fur jacket · Cream","Knit sweater · Cream","Wide-leg trousers · Black","Shoulder bag"]
      },
      men: {
        title:"Black wool-look long coat × black wide-leg trousers × black loafers",
        copy:"Built from London men's verified elements: wide-leg trousers are the No. 1 item at 42% (black in 4 of 18), long coats sit at 40% (all wool-look, black the leading colour) and loafers at 19% (black in 7 of 8) — black is the No. 1 colour at 30% of colour records.",
        chips:["Long coat · Black","Wide-leg trousers · Black","Loafers · Black"]
      }
    },
    seoul: {
      women: {
        title:"Black faux-fur jacket × cream knit sweater × black mini skirt × knee-high boots",
        copy:"Built from Seoul women's verified elements: knit sweaters are the No. 1 item at 30% (cream the leading colour), mini skirts sit at 26%, fur outerwear at 30% combined and knee-high boots at 17% — black is the No. 1 colour at 33% of colour records.",
        chips:["Fur jacket · Black","Knit sweater · Cream","Mini skirt · Black","Knee-high boots · Black"]
      },
      men: {
        title:"Black puffer jacket × charcoal knit sweater × denim-blue wide-leg jeans × baseball cap",
        copy:"Built from Seoul men's verified elements: wide-leg jeans are the No. 1 item at 39%, puffer jackets sit at 29% and baseball caps at 21% — black is the No. 1 colour at 38% of colour records.",
        chips:["Puffer jacket · Black","Knit sweater · Charcoal","Wide-leg jeans · Denim Blue","Baseball cap · Black"]
      }
    },
    paris: {
      women: {
        title:"Chocolate fur jacket × sky-blue wide-leg jeans × top-handle bag",
        copy:"Built from Paris women's verified elements: fur jackets sit at 23% (chocolate the leading colour), wide-leg jeans at 23% (sky blue in 5 of 7, no black jeans measured) and top-handle bags at 40% — black is the No. 1 colour at 34% of colour records.",
        chips:["Fur jacket · Chocolate","Wide-leg jeans · Sky Blue","Top-handle bag","Mid-calf boots · Black"]
      },
      men: {
        title:"Black long coat × cream knit sweater × black wide-leg trousers",
        copy:"Built from Paris men's verified elements: wide-leg trousers are the No. 1 item at 53% (black in 10 of 16), long coats follow at 47% (all wool-look, black the leading colour) and knit sweaters sit at 30% — black is the No. 1 colour at 49.5% of colour records.",
        chips:["Long coat · Black","Knit sweater · Cream","Wide-leg trousers · Black","Low-top sneakers · Black"]
      }
    },
    tokyo: {
      women: {
        title:"Cream cable-knit sweater × charcoal maxi skirt × brown mid-calf boots",
        copy:"Built from Tokyo women's verified elements: knit sweaters are the No. 1 item at 46% and wide-leg trousers sit at 38%. Black is the No. 1 colour, with mid grey second.",
        chips:["Knit sweater · Cream","Maxi skirt · Charcoal","Mid-calf boots · Brown"]
      },
      men: {
        title:"Charcoal long coat × black knit sweater × black wide-leg trousers",
        copy:"Built from Tokyo men's verified elements: wide-leg trousers are the No. 1 item at 46% (black in 8 of 19), wide-leg jeans sit at 24% and long coats at 12%. Black is the No. 1 colour at 49% of colour records.",
        chips:["Long coat · Charcoal","Knit sweater · Black","Wide-leg trousers · Black"]
      }
    },
    all: {
      women: {
        title:"Black long coat × cream knit sweater × black wide-leg trousers × black shoulder bag",
        copy:"Built from the week's counted elements: a black long coat over a cream knit sweater and black wide-leg trousers, with a black shoulder bag. Wide-leg trousers are the No.1 item across the five cities at 116 of 374 looks (31.0%), knit sweaters second at 99 (26.5%) and long coats third at 94 (25.1%); black is the No.1 colour for women and men in every city (411 of 1,310 main-colour records), and cream appears in all five cities (34 of 648 women's records). Long coats are weaker in Seoul and Tokyo.",
        chips:["Long coat · Black","Knit sweater · Cream","Wide-leg trousers · Black","Shoulder bag · Black"]
      },
      men: {
        title:"Chocolate long coat × black knit sweater × black wide-leg trousers",
        copy:"Built from the week's counted elements: a chocolate long coat over a black knit sweater and black wide-leg trousers. Wide-leg trousers lead men's items across the five cities at 72 of 189 looks (38.1%), ahead of long coats at 56 (29.6%) and knit sweaters at 41 (21.7%); black is the No.1 colour for men in every city (228 of 662 main-colour records), and chocolate appears for men in all five cities (47 records).",
        chips:["Long coat · Chocolate","Knit sweater · Black","Wide-leg trousers · Black"]
      }
    }
  },
  w5: {
    newyork: {
      women: {
        title:"Black long coat × straight jeans × shoulder bag × sunglasses",
        copy:"Built from New York women's verified elements: jeans are the No. 1 item at 40% (straight fits 7 of 14, sky-blue and indigo shades leading, black jeans only 1), long coats sit at 34% (black in 5 of 12), shoulder bags at 31% and sunglasses at 34%.",
        chips:["Long coat · Black","Straight jeans · Indigo","Shoulder bag","Sunglasses"]
      },
      men: {
        title:"Black long coat × black straight trousers × baseball cap",
        copy:"Built from New York men's verified elements: straight trousers are the No. 1 item at 29% (black in 4 of 9), long coats sit at 26% (black in 5 of 8) and baseball caps at 29%.",
        chips:["Long coat · Black","Straight trousers · Black","Baseball cap"]
      }
    },
    london: {
      women: {
        title:"Black long coat × sky-blue wide jeans × shoulder bag",
        copy:"Built from London women's verified elements: long coats are the No. 1 item at 32% (black in 6 of 10), jeans sit at 29% (wide fits 5 of 9, sky-blue shades leading, black jeans only 1) and shoulder bags at 16%.",
        chips:["Long coat · Black","Wide jeans · Sky Blue","Shoulder bag"]
      },
      men: {
        title:"Black long coat × black wide-leg trousers × knit sweater",
        copy:"Built from London men's verified elements: long coats are the No. 1 item at 60% (black in 3 of 15, camel in 3), wide-leg trousers sit at 28% (black in 6 of 7) and knit sweaters at 24%.",
        chips:["Long coat · Black","Wide-leg trousers · Black","Knit sweater"]
      }
    },
    seoul: {
      women: {
        title:"Mid-grey cropped puffer jacket × wide-leg jeans × baseball cap",
        copy:"Built from Seoul women's verified elements: puffer jackets are the No. 1 item at 21% (mid grey the leading shade, black in none), cropped silhouettes sit at 26% and baseball caps at 18%.",
        chips:["Puffer jacket · Mid Grey","Wide-leg jeans","Baseball cap"]
      },
      men: {
        title:"Sky-blue wide-leg jeans × black leather jacket × baseball cap",
        copy:"Built from Seoul men's verified elements: wide-leg jeans are the No. 1 item at 21% (sky blue the leading shade), leather jackets sit at 12% in black and baseball caps at 27%.",
        chips:["Wide-leg jeans · Sky Blue","Leather jacket · Black","Baseball cap"]
      }
    },
    paris: {
      women: {
        title:"Brown fur jacket × black mini skirt × knee-high boots",
        copy:"Built from Paris women's verified elements: mini skirts tie for No. 1 at 20% (black in 3 of 5), fur jackets sit at 16% and knee-high boots at 20%.",
        chips:["Fur jacket · Brown","Mini skirt · Black","Knee-high boots"]
      },
      men: {
        title:"Black long coat × cream wide-leg trousers × loafers",
        copy:"Built from Paris men's verified elements: long coats are the No. 1 item at 48% (black in 4 of 10) and loafers sit at 19%.",
        chips:["Long coat · Black","Wide-leg trousers · Cream","Loafers"]
      }
    },
    tokyo: {
      women: {
        title:"Beige fur coat × black wide-leg trousers × loafers",
        copy:"Built from Tokyo women’s verified elements: wide-leg trousers are the No. 1 item at 40% (black in 4 of 8) and loafers sit at 20%.",
        chips:["Fur coat · Beige","Wide-leg trousers · Black","Loafers"]
      },
      men: {
        title:"Long coat × black wide-leg trousers × baseball cap",
        copy:"Built from Tokyo men’s verified elements: wide-leg trousers are the No. 1 item at 50% (black in 3 of 10) and baseball caps sit at 35%.",
        chips:["Long coat","Wide-leg trousers · Black","Baseball cap"]
      }
    },
    all: {
      women: {
        title:"Black long coat × sky blue knit sweater × black wide-leg trousers × black shoulder bag",
        copy:"Built from the week's counted elements: a black long coat over a sky blue knit sweater and black wide-leg trousers, with a black shoulder bag. Long coats are the No.1 item across the five cities at 71 of 275 looks (25.8%), wide-leg trousers second at 57 (20.7%) and knit sweaters third at 34 (12.4%); black is the No.1 colour for women and men in every city (268 of 1,100 main-colour records), and sky blue appears in all five cities (16 of 580 women's records). Long coats are weaker in Seoul and Tokyo.",
        chips:["Long coat · Black","Knit sweater · Sky Blue","Wide-leg trousers · Black","Shoulder bag · Black"]
      },
      men: {
        title:"Black long coat × beige knit sweater × black wide-leg trousers",
        copy:"Built from the week's counted elements: a black long coat over a beige knit sweater and black wide-leg trousers. Long coats lead men's items across the five cities at 38 of 130 looks (29.2%), ahead of wide-leg trousers at 30 (23.1%) and knit sweaters at 18 (13.8%); black is the No.1 colour for men in every city (135 of 520 main-colour records), and beige appears in all five cities (10 of 520 men's records).",
        chips:["Long coat · Black","Knit sweater · Beige","Wide-leg trousers · Black"]
      }
    }
  }
};

/* ---------- week map (calendar lookup) ---------- */
const WT_ARCHIVE = {
  weeks: {
    "2026-11-30": {
      label: "Week 1 · Nov 30 – Dec 6, 2026",
      panels: WT_ARCHIVE_W1,
      all: WT_ARCHIVE_W1_ALL,
      ai: {
        newyork: WT_ARCHIVE_AI.w1, london: WT_ARCHIVE_AI.w1, seoul: WT_ARCHIVE_AI.w1,
        paris: WT_ARCHIVE_AI.w1, tokyo: WT_ARCHIVE_AI.w1, all: WT_ARCHIVE_AI.w1
      },
      aiKeys: {
        newyork: { women:"women", men:"men" }, london: { women:"women", men:"men" },
        seoul: { women:"women", men:"men" }, paris: { women:"women", men:"men" },
        tokyo: { women:"women", men:"men" }, all: { women:"women", men:"men" }
      }
    },
    "2026-12-07": {
      label: "Week 2 · Dec 7 – 13, 2026",
      panels: WT_ARCHIVE_W2,
      all: WT_ARCHIVE_W2.all,
      ai: {
        newyork: WT_ARCHIVE_AI.w2.newyork, london: WT_ARCHIVE_AI.w2.london,
        seoul: WT_ARCHIVE_AI.w2.seoul, paris: WT_ARCHIVE_AI.w2.paris,
        tokyo: WT_ARCHIVE_AI.w2.tokyo, all: WT_ARCHIVE_AI.w2.all
      },
      aiKeys: {
        newyork: { women:"ny-women", men:"ny-men" },
        london: { women:"london-women", men:"london-men" },
        seoul: { women:"seoul-women", men:"seoul-men" },
        paris: { women:"paris-women", men:"paris-men" },
        tokyo: { women:"tokyo-women", men:"tokyo-men" },
        all: { women:"saturday-women", men:"saturday-men" }
      }
    },
    "2026-12-14": {
      label: "Week 3 · Dec 14 – 20, 2026",
      panels: WT_ARCHIVE_W3,
      all: WT_ARCHIVE_W3.all,
      ai: {
        newyork: WT_ARCHIVE_AI.w3.newyork, london: WT_ARCHIVE_AI.w3.london,
        seoul: WT_ARCHIVE_AI.w3.seoul, paris: WT_ARCHIVE_AI.w3.paris,
        tokyo: WT_ARCHIVE_AI.w3.tokyo, all: WT_ARCHIVE_AI.w3.all
      },
      aiKeys: {
        newyork: { women:"ny-women", men:"ny-men" },
        london: { women:"london-women", men:"london-men" },
        seoul: { women:"seoul-women", men:"seoul-men" },
        paris: { women:"paris-women", men:"paris-men" },
        tokyo: { women:"tokyo-women", men:"tokyo-men" },
        all: { women:"saturday-women", men:"saturday-men" }
      }
    },
    "2026-12-21": {
      label: "Week 4 · Dec 21 – 27, 2026",
      panels: WT_ARCHIVE_W4,
      all: WT_ARCHIVE_W4.all,
      ai: {
        newyork: WT_ARCHIVE_AI.w4.newyork, london: WT_ARCHIVE_AI.w4.london,
        seoul: WT_ARCHIVE_AI.w4.seoul, paris: WT_ARCHIVE_AI.w4.paris,
        tokyo: WT_ARCHIVE_AI.w4.tokyo, all: WT_ARCHIVE_AI.w4.all
      },
      aiKeys: {
        newyork: { women:"ny-women", men:"ny-men" },
        london: { women:"london-women", men:"london-men" },
        seoul: { women:"seoul-women", men:"seoul-men" },
        paris: { women:"paris-women", men:"paris-men" },
        tokyo: { women:"tokyo-women", men:"tokyo-men" },
        all: { women:"saturday-women", men:"saturday-men" }
      }
    },
    "2026-12-28": {
      label: "Week 5 · Dec 28, 2026 – Jan 3, 2027",
      panels: WT_ARCHIVE_W5,
      all: WT_ARCHIVE_W5.all,
      ai: {
        newyork: WT_ARCHIVE_AI.w5.newyork, london: WT_ARCHIVE_AI.w5.london,
        seoul: WT_ARCHIVE_AI.w5.seoul, paris: WT_ARCHIVE_AI.w5.paris,
        tokyo: WT_ARCHIVE_AI.w5.tokyo, all: WT_ARCHIVE_AI.w5.all
      },
      aiKeys: {
        newyork: { women:"ny-women", men:"ny-men" },
        london: { women:"london-women", men:"london-men" },
        seoul: { women:"seoul-women", men:"seoul-men" },
        paris: { women:"paris-women", men:"paris-men" },
        tokyo: { women:"tokyo-women", men:"tokyo-men" },
        all: { women:"saturday-women", men:"saturday-men" }
      }
    }
  }
};
