/* Walkway Trends — sample dataset (SAMPLE DATA ONLY)
   All counts, likes and rankings below are dummy figures reused from the
   approved mockup (current 572 set) for layout purposes. They are NOT real
   counted results. Replace with real weekly data before launch. */
"use strict";

const WT_WEEK = "Nov 30 – Dec 6, 2026";

const WT_CITIES = [
  { id:"tokyo",   name:"Tokyo",    day:"Friday",   n:132, accounts:["@drop_tokyo","@stylearena.jp"],
    areas:["Harajuku","Shibuya","Daikanyama","Shimokitazawa","Ginza"] },
  { id:"paris",   name:"Paris",    day:"Thursday", n:96,  accounts:["@parisontrend","@ootd"],
    areas:["Le Marais","Saint-Germain","Canal Saint-Martin","Oberkampf","Palais Royal"] },
  { id:"london",  name:"London",   day:"Tuesday",  n:84,  accounts:["@uniformdisplay","@the___gloss"],
    areas:["Shoreditch","Soho","Camden","Notting Hill","Dalston"] },
  { id:"newyork", name:"New York", day:"Monday",   n:148, accounts:["@watchingnewyork","@ootd"],
    areas:["SoHo","Bushwick","Williamsburg","Lower East Side","Chelsea"] },
  { id:"seoul",   name:"Seoul",    day:"Wednesday", n:112, accounts:["@jaggadatv","@howmuch_official"],
    areas:["Seongsu","Hannam","Hongdae","Apgujeong","Mangwon"] },
];

/* Six count categories — mockup's current figures, verbatim.
   Row: [name, stage, count, share%, change label, bar%] */
const WT_COUNT = [
  { id:"items", title:"Items", note:"What they wear", rows:[
    ["Long coats","Peak",154,"26.9%","▲ 18.2%",65],
    ["Chunky sneakers","Peak",118,"20.6%","▲ 3.5%",50],
    ["Leather jackets","Rising",104,"18.2%","▲ 11.8%",44],
    ["Turtlenecks","Rising",78,"13.6%","▲ 21.9%",33],
    ["Ballet flats","Emerging",43,"7.5%","▲ 38.7%",18],
  ]},
  { id:"colour", title:"Colour", note:"Top colours", rows:[
    ["Black","Peak",236,"41.3%","▲ 2.1%",100],
    ["Camel","Rising",74,"12.9%","▲ 16.4%",31],
    ["Cobalt","Emerging",31,"5.4%","▲ 47.6%",13],
  ]},
  { id:"silhouette", title:"Silhouette", note:"Shape & fit", rows:[
    ["Wide-leg","Peak",141,"24.7%","▲ 9.3%",60],
    ["Oversized","Rising",92,"16.1%","▲ 14.6%",39],
    ["Slim fit","Declining",58,"10.1%","▼ 8.2%",25],
  ]},
  { id:"material", title:"Material", note:"Counted by look", rows:[
    ["Leather-look","Rising",121,"21.2%","▲ 12.4%",51],
    ["Knit","Peak",96,"16.8%","▲ 6.8%",41],
    ["Denim","Declining",63,"11.0%","▼ 3.1%",27],
  ]},
  { id:"pattern", title:"Pattern", note:"Prints & checks", rows:[
    ["Plaid & check","Declining",66,"11.5%","▼ 6.4%",28],
    ["Stripes","Emerging",34,"5.9%","▲ 24.0%",14],
  ]},
  { id:"details", title:"Details & Styling", note:"How it's worn", rows:[
    ["Layering","Peak",168,"29.4%","▲ 15.2%",71],
    ["One bright accent","Emerging",47,"8.2%","▲ 41.3%",20],
  ]},
];

/* Rising in all 5 cities — rebuilt from the Rising-stage rows. */
const WT_RISING = [
  ["Turtlenecks","▲ 21.9% vs last week"],
  ["Camel","▲ 16.4% vs last week"],
  ["Oversized","▲ 14.6% vs last week"],
  ["Leather-look","▲ 12.4% vs last week"],
  ["Leather jackets","▲ 11.8% vs last week"],
];
const WT_FLOW = "Flow — Paris → New York → London · Seoul → Tokyo";

/* AI TREND cards */
const WT_AI = [
  { gender:"Women", img:"assets/ai-women.webp", title:"Long coat × wide-leg trousers",
    copy:"Camel long coat, wide-leg trousers and loafers — the week's top women's combo.", likes:203,
    chips:["Long coats · 154 looks","Camel · 74 looks","Wide-leg trousers · 141 looks"] },
  { gender:"Men", img:"assets/ai-men.webp", title:"Leather jacket × wide-leg trousers",
    copy:"Black leather jacket and wide-leg trousers — the week's top men's combo.", likes:176,
    chips:["Leather jackets · 104 looks","Wide-leg trousers · 141 looks","Sneakers · 118 looks"] },
];

/* Best look (Sunday hero) — the week's most-liked SNAP look, sample. */
const WT_BEST_LOOK = {
  city:"New York", gender:"Women", area:"SoHo", source:"@watchingnewyork",
  items:"Long coat, layered knit, wide-leg trousers", likes:231,
  headline:"Best Look of the Week",
};

/* Sample look cards: 20 per city (10 Women + 10 Men, alternating).
   Generated deterministically so every page shows the same set. */
const WT_ITEM_LINES = {
  Women:[
    "Long coat, layered knit, wide-leg trousers",
    "Graphic hoodie, plaid skirt, platform boots",
    "Oversized blazer, turtleneck, ballet flats",
    "Camel coat, striped knit, chunky sneakers",
    "Leather jacket, long skirt, loafers",
  ],
  Men:[
    "Long coat, turtleneck, tailored trousers",
    "Leather riders jacket, turtleneck, tailored trousers",
    "Oversized coat, knit, wide-leg trousers",
    "Denim jacket, plaid shirt, chunky sneakers",
    "Black blazer, slim trousers, boots",
  ],
};
function wtLooks(city){
  const out=[];
  for(let i=0;i<20;i++){
    const gender = i%2===0 ? "Women" : "Men";
    const k = Math.floor(i/2); /* 0..9 per gender */
    const seed = (city.id.charCodeAt(0)*31 + i*17) % 90;
    out.push({
      id: city.id+"-"+(gender==="Women"?"w":"m")+(k+1),
      city: city.id, cityName: city.name, gender: gender,
      area: city.areas[k % city.areas.length],
      items: WT_ITEM_LINES[gender][k % WT_ITEM_LINES[gender].length],
      source: city.accounts[k % city.accounts.length],
      likes: 24 + seed + (city.id==="newyork" && i===0 ? 140 : 0),
      tone: (i % 4) + 1,
    });
  }
  /* Anchor examples from the mockup */
  if(city.id==="tokyo"){
    out[0].items="Graphic hoodie, plaid skirt, platform boots"; out[0].likes=128; out[0].area="Harajuku";
    out[1].items="Leather riders jacket, turtleneck, tailored trousers"; out[1].likes=84; out[1].area="Shibuya";
  }
  if(city.id==="newyork"){ out[0].likes = WT_BEST_LOOK.likes; out[0].area = WT_BEST_LOOK.area; out[0].items = WT_BEST_LOOK.items; }
  return out;
}
