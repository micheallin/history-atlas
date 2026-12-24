// Shared helpers for the Americas stories. Usage: node build.js <story> <outdir>
module.exports=()=>{
 const S={factions:{},people:{},places:{},control0:{},sources:{},events:[],phases:[],groups:{}};
 const W=t=>'https://en.wikipedia.org/wiki/'+encodeURIComponent(t.replace(/ /g,'_')).replace(/%2C/g,',').replace(/%3A/g,':');
 S.F=(k,en,zh,sen,szh,c,txt)=>{S.factions[k]={n:[en,zh],short:[sen,szh],c,em:typeof txt==='string'?{txt}:txt};};
 S.P=(k,f,en,zh,life,ren,rzh)=>{S.people[k]={n:[en,zh],f,life,role:[ren,rzh]};};
 S.pl=(k,la,lo,en,zh,kind,x)=>{S.places[k]={ll:[la,lo],k:kind||'city',n:[en,zh],...(x||{})};};
 S.rg=(k,f,en,zh,seeds,reach)=>{S.places[k]={ll:seeds[0],k:'region',n:[en,zh],seeds,reach};S.control0[k]=f;};
 S.so=(k,t,zh,u)=>{S.sources[k]={n:[t,t+'（'+zh+'）'],url:u||W(t)};};
 S.ph=(id,c,en,zh,span)=>{S.phases.push({id,c,n:[en,zh],span:Array.isArray(span)?span:[span,span]});};
 S.w=(en,zh,aen,azh,sen,szh,src,quote)=>({work:[en,zh],author:[aen,azh],says:[sen,szh],...(quote?{quote}:{}),src});
 S.r=(f,by,...p)=>({p,f,...(by?{by}:{})});
 S.e=(id,ph,date,at,side,who,src,t,d,x)=>{S.events.push({id,ph,date,at,side,who,src,t,d,...(x||{})});};
 return S;
};
