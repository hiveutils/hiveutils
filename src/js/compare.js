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
/* About: what the site does, with the game's own pictures, and where to get help */
document.querySelectorAll(".brand .logo,#about .dhead img").forEach(i=>i.src=LOGO);
function showAbout(){const f=[[miniBee("Basic"),"Build a hive","Place bees by hand or swipe across slots, gifted or not."],
 [shape(0),"See your combos","Every combo the hive makes, outlined on the board."],
 [wimg(STARURL),"Hive bonuses and abilities","What each gifted bee adds, and every ability the hive can use."],
 [wimg(CASEURL),"Beequips, mutations, amulets","With the numbers you rolled."],
 [wimg(NEONURL),"Optimize combos","Pick the combos you want; it moves as few bees as it can."],
 [`<svg viewBox="0 0 24 24" fill="none" stroke="#1b2a35" stroke-width="2" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M10 9l5 3-5 3z"/></svg>`,"Cinematic view","A clean 16:9 screen for videos and streams."],
 [`<svg viewBox="0 0 24 24" fill="none" stroke="#1b2a35" stroke-width="2" stroke-linecap="round"><path d="M4 12h16M14 6l6 6-6 6"/></svg>`,"Share and compare","A link or picture to share; compare with a saved hive."]];
 $("aboutfeats").innerHTML=f.map(([i,b,s])=>`<li><i>${i}</i><div><b>${b}</b><span>${s}</span></div></li>`).join("");
 $("aboutcounts").innerHTML=[[LIST.length,"combos"],[Object.keys(RARITY).length,"bees"],[Object.keys(EQUIP).length,"beequips"],[Object.keys(MUT).length,"mutations"]].map(([n,w])=>`<div><b>${n}</b><span>${w}</span></div>`).join("");
 openedBy=null;$("about").showModal();$("about").focus();$("about").scrollTop=0}
$("aboutbtn").onclick=showAbout;
$("abouttour").onclick=e=>{e.preventDefault();$("about").close();$("helpbtn").click()};
$("cmpback").onclick=()=>{$("cmp").close();$("myhives").click()};
