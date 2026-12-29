/* Year-by-year annals shown on the world chronicle page (js/world.js). One line per file.
   src:   the file. Its name without "data/annals-" and ".js" is its key in window.ANNALS.
   group: europe | mideast, or region/country where the region is split: asia/china, seasia/mainland, americas/north (ids from ATLAS_REGIONS in index.html).
   y, y2: optional first and last year. With them the file loads only when the reader opens a year inside the range.
   reviewed:true once the site's owner has read the file. Without it the page says the entries have not been reviewed by a person.
   Keep a file under about 400 KB. Split a larger one by period, e.g. annals-asia-china-2.js, and give every part y and y2.

   File format:
   window.ANNALS=window.ANNALS||{};
   ANNALS['asia-china']={
     sources:{ zztj1:{n:['Zizhi Tongjian, vol. 1','《資治通鑑》卷一'], u:'https://zh.wikisource.org/wiki/…'} },   // optional, for sources cited often
     items:[ {date:{y:-403}, t:['Title','標題'], d:['One sentence.','一句說明。'], src:'zztj1'} ],                       // src: a sources id, an https link, or a list of them
     none:[ {y:-1000, y2:-900, why:['Why no year can be given','為什麼沒有可考的年份']} ]                                 // looked for, and no datable record exists
   };
   date is the same as in the stories ({y,y2,m,d,approx,note,label}; BCE negative, no year 0). An item with y2 shows in every year it covers.
   Optional map point on an item: ll:[lat,lon], n:['Place','地名'].
   A year in neither items, none nor a story shows as "not collected yet". Never fill a year with anything a source does not say.
   Check a file with: node build/validate_annals.js data/annals-asia-china.js */
window.ANNALS_FILES=[
  {src:'data/annals-europe.js', group:'europe', y:477, y2:1945},
  {src:'data/annals-europe-2.js', group:'europe', y:-264, y2:476},
  {src:'data/annals-europe-3.js', group:'europe', y:1946, y2:2026},
  {src:'data/annals-mideast.js', group:'mideast', y:603, y2:1945},
  {src:'data/annals-mideast-2.js', group:'mideast', y:-2112, y2:602},
  {src:'data/annals-mideast-3.js', group:'mideast', y:1946, y2:2026},
  {src:'data/annals-asia-china.js', group:'asia/china', y:-900, y2:220},
  {src:'data/annals-asia-china-2.js', group:'asia/china', y:221, y2:959},
  {src:'data/annals-asia-china-3.js', group:'asia/china', y:960, y2:1367},
  {src:'data/annals-asia-china-4.js', group:'asia/china', y:1368, y2:1911},
  {src:'data/annals-asia-china-5.js', group:'asia/china', y:1912, y2:1945},
  {src:'data/annals-asia-china-6.js', group:'asia/china', y:1946, y2:2026},
  {src:'data/annals-asia-japan.js', group:'asia/japan', y:57, y2:887},
  {src:'data/annals-asia-japan-2.js', group:'asia/japan', y:888, y2:1867},
  {src:'data/annals-asia-japan-3.js', group:'asia/japan', y:1868, y2:1945},
  {src:'data/annals-asia-japan-4.js', group:'asia/japan', y:1946, y2:2026},
  {src:'data/annals-asia-korea.js', group:'asia/korea', y:-900, y2:935},
  {src:'data/annals-asia-korea-2.js', group:'asia/korea', y:936, y2:1391},
  {src:'data/annals-asia-korea-3.js', group:'asia/korea', y:1392, y2:1945},
  {src:'data/annals-asia-korea-4.js', group:'asia/korea', y:1946, y2:2026},
  {src:'data/annals-asia-taiwan.js', group:'asia/taiwan'},
  {src:'data/annals-asia-taiwan-2.js', group:'asia/taiwan', y:1946, y2:2026},
  {src:'data/annals-southasia-2.js', group:'southasia', y:-599, y2:1000},
  {src:'data/annals-southasia.js', group:'southasia', y:1001, y2:1745},
  {src:'data/annals-southasia-3.js', group:'southasia', y:1746, y2:2026},
  {src:'data/annals-seasia-mainland.js', group:'seasia/mainland', y:-257, y2:1499},
  {src:'data/annals-seasia-mainland-2.js', group:'seasia/mainland', y:1500, y2:2026},
  {src:'data/annals-seasia-islands.js', group:'seasia/islands', y:-257, y2:1499},
  {src:'data/annals-seasia-islands-2.js', group:'seasia/islands', y:1500, y2:2026},
  {src:'data/annals-americas-north.js', group:'americas/north'},
  {src:'data/annals-americas-north-3.js', group:'americas/north', y:1800, y2:1945},
  {src:'data/annals-americas-north-2.js', group:'americas/north', y:1946, y2:2026},
  {src:'data/annals-americas-central.js', group:'americas/central'},
  {src:'data/annals-americas-central-3.js', group:'americas/central', y:1800, y2:1945},
  {src:'data/annals-americas-central-2.js', group:'americas/central', y:1946, y2:2026},
  {src:'data/annals-americas-south.js', group:'americas/south'},
  {src:'data/annals-americas-south-3.js', group:'americas/south', y:1800, y2:1945},
  {src:'data/annals-americas-south-2.js', group:'americas/south', y:1946, y2:2026},
  {src:'data/annals-africa-north.js', group:'africa/north', y:610, y2:2026},
  {src:'data/annals-africa-nile.js', group:'africa/nile', y:615, y2:2026},
  {src:'data/annals-africa-west.js', group:'africa/west', y:1441, y2:2026},
  {src:'data/annals-africa-central.js', group:'africa/central', y:1491, y2:2026},
  {src:'data/annals-africa-south.js', group:'africa/south', y:1497, y2:2026},
  {src:'data/annals-oceania-aus.js', group:'oceania/aus', y:-5400, y2:2026},
  {src:'data/annals-oceania-nz.js', group:'oceania/nz', y:-5400, y2:2026},
  {src:'data/annals-oceania-islands.js', group:'oceania/islands', y:-5400, y2:2026}
];
