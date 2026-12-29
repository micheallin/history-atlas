import json,sys
ED=[["  add(ev.at); if(ev.zoom)","  add(ev.at); (A.map.frame||[]).forEach(add); if(ev.zoom)"],
["function focusEvent(ev,instant){","/* Region name; a place may carry as:{factionId:[en,zh]} for what it was called while that faction held it. */\nconst rname=(k,f)=>{const P=A.places[k];return tx((P.as&&P.as[f])||P.n);};\n/* map.frame: optional [[lat,lon],…] kept in view in every scene. */\nfunction focusEvent(ev,instant){"],
["t.textContent=tx(P.n)+(f?' · '+tx(A.factions[f].n):''); node.appendChild(t);","t.textContent=rname(k,f)+(f?' · '+tx(A.factions[f].n):''); node.appendChild(t);"],
["if(label('region-name',x+(f&&A.factions[f].em?8:0),y+4,tx(P.n),","if(label('region-name',x+(f&&A.factions[f].em?8:0),y+4,rname(k,f),"],
["const w=[...tx(P.n)].reduce(","const w=[...rname(k,f)].reduce("],
["<div class=\"row\">${esc(tx(A.places[c.k].n))}：${c.from?facBadge(c.from):L().none}","<div class=\"row\">${A.places[c.k].as?(n=>esc(n[0]===n[1]?n[0]:n.join(' → ')))([rname(c.k,c.from),rname(c.k,c.to)]):esc(tx(A.places[c.k].n))}：${c.from?facBadge(c.from):L().none}"],
["${ks.map(k=>esc(tx(A.places[k].n))).join('、')}</span></td></tr>","${ks.map(k=>esc(rname(k,f))).join('、')}</span></td></tr>"]]
if __name__=='__main__':
    p=sys.argv[1];s=open(p).read()
    for a,b in ED:
        if b in s: print('already');continue
        assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
    open(p,'w').write(s)
