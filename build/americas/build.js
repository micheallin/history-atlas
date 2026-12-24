const fs=require('fs');const [,,id,out]=process.argv;const A=require('./'+id+'.js');
fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(out+'/'+id+'.js',"window.ATLAS_DATA=window.ATLAS_DATA||{};\nwindow.ATLAS_DATA['"+id+"']="+JSON.stringify(A)+';\n');
console.log(id,A.events.length,'events',A.events.filter(e=>e.works).length,'with works',A.events.filter(e=>e.alt).length,'alt');
