/* The hive on the board beside a saved one: a single list of counts, and only the lines that differ. */
function sideBy(cells){const bees=cells.filter(Boolean),n=(list,name)=>list.reduce((o,x)=>(o[name(x)]=(o[name(x)]||0)+1,o),{});
 const red=bees.filter(h=>RED.includes(h.bee)).length,blue=bees.filter(h=>BLUE.includes(h.bee)).length;
 return{Totals:{Bees:bees.length,Gifted:bees.filter(h=>h.g).length,Red:red,Blue:blue,Colourless:bees.length-red-blue},
  Combos:n(best(matches(cells),cells),m=>LIST[m.i].name),
  Abilities:Object.fromEntries(Object.entries(abilitySlots(cells)).map(([a,at])=>[a,at.length])),
  "Hive bonuses":Object.fromEntries(bees.filter(h=>h.g).map(h=>[h.bee,1])),
  Bees:n(bees,h=>h.bee),
  Mutations:n(bees.filter(h=>h.m),h=>h.m),
  Beequips:n(bees.filter(h=>h.q),h=>h.q)}}
const CMPPIC={Totals:k=>k==="Bees"?miniBee("Basic"):k==="Gifted"?wimg(STARURL):wimg(FLOWER[k[0]==="C"?"W":k[0]]),
 Combos:k=>shape(LIST.findIndex(c=>c.name===k)),
 Abilities:k=>abUrl(k)?`<img src="${abUrl(k)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:"",
 "Hive bonuses":k=>`<svg viewBox="-30 -28 60 56">${face(k,0,0,27,true)}</svg>`,
 Bees:k=>miniBee(k),
 Mutations:k=>`<svg viewBox="-9 -9 18 18">${badge(0,0,9,k)}</svg>`,
 Beequips:k=>eqIcon(k)};
function showCompare(name,other){const now=sideBy(hive),then=sideBy(other);let html="",differs=false;
 for(const part in now){const a=now[part],b=then[part],all=part==="Totals";
  const rows=Object.keys({...a,...b}).filter(k=>all||(a[k]||0)!==(b[k]||0)).sort((x,y)=>all?0:((b[y]||0)-(a[y]||0))-((b[x]||0)-(a[x]||0))||x.localeCompare(y));
  if(!rows.length)continue;
  html+=`<tbody><tr><th colspan="4" scope="rowgroup">${part}</th></tr>`+rows.map(k=>{const x=a[k]||0,y=b[k]||0,by=y-x;if(by)differs=true;
   const show=v=>part==="Hive bonuses"?v?"Yes":"No":v;
   return`<tr><th scope="row"><span><i>${CMPPIC[part](k)}</i>${k}</span></th><td>${show(x)}</td><td>${show(y)}</td><td class="${by>0?"up":by<0?"down":""}">${by&&part!=="Hive bonuses"?(by>0?"+":"−")+Math.abs(by):""}</td></tr>`}).join("")+`</tbody>`}
 $("cmpnote").textContent=differs?"What would change if you switched.":"Both have the same bees, combos, abilities, mutations and beequips.";
 $("cmptable").innerHTML=`<thead><tr><td></td><th scope="col">Now</th><th scope="col">${esc(name)}</th><td></td></tr></thead>`+html;
 $("hives").close();$("cmp").showModal();$("cmp").focus();$("cmp").scrollTop=0}
$("cmpback").onclick=()=>{$("cmp").close();$("myhives").click()};
