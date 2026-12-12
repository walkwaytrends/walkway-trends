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
    }
  }
};
