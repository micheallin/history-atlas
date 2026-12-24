/* World chronicle: the part of the timeline that belongs to no single story.
   The comparison page (js/world.js) already reads every story in ATLASES by its events' date.y, so stories need nothing here.

   spans:  a story whose events have no calendar year. It gets a dashed bar and is never plotted as dated events.
   events: reserved for world events outside the stories. Format:
     {id:'x', t:[en,zh], date:{y:-221, y2:-210, approx:1}, ll:[lat,lon], n:[place en, zh], d:[en,zh], src:'https://…'}
   Years: numeric, negative for BCE (221 BCE = -221), and there is no year 0. Months and days are Western calendar. */
window.WORLD={
  spans:{
    odyssey:{y:-1194,y2:-1174,note:['Legendary. These years follow the ancient Greek reckoning that Troy fell in 1184 BC, counting ten years of war before it and ten years of wandering after. They are not established history.','傳說年代。依古希臘人推算的特洛伊城陷於西元前 1184 年，往前算十年戰爭、往後算十年漂流，並非已確立的史實。']}
  },
  events:[]
};
