/* The tutorial: a spotlight walks over the real controls, one short line each. */
const TOUR=[
 {title:"Add bees",on:["#tools","#dock [data-open=bees]"],tab:"bees",text:["Drag a bee onto the hive, or click a bee and then the slots you want.","Open Bees, tap one, then tap the slots you want."]},
 {title:"Add whole combos",on:["#tools","#dock [data-open=combos]"],tab:"combos",text:["In the Combos tab, click a combo and then click the hive. Every bee lands in the right spot. A green one is already on your hive.","Open Combos, tap one, then tap the hive. Every bee lands in the right spot. A green one is already on your hive."]},
 {title:"Change a bee",on:["#board","#board"],text:["Click a bee on the hive to set its level, mutation and beequip. Right-click removes it.","Tap a bee on the hive to set its level, mutation and beequip, or to remove it."]},
 {title:"See what's active",on:["#activewin","#dock [data-open=active]"],text:["Every combo your hive has is listed here. Point at one to light up its bees.","Stats lists every combo you have. Tap one to light up its bees."]},
 {title:"Optimize Combos",on:["#openopt2","#openopt3"],text:["Choose the combos you want and it works out where to put each bee.","Choose the combos you want and it works out where to put each bee."]},
 {title:"Amulets",on:["#rack","#rack"],text:["Click a circle to equip an amulet and set what it rolled.","Tap a circle to equip an amulet and set what it rolled."]},
 {title:"Save and share",on:["#export","#export"],text:["Share your hive as a link, a picture or a code. My hives keeps copies in this browser.","Share your hive as a link, a picture or a code. My hives keeps copies in this browser."]}];
let tourAt=0,tourSteps=[],tourTab;
const tourEl=s=>document.querySelector(s.on[COMPACT.matches?1:0]),seen=s=>{const r=tourEl(s)?.getBoundingClientRect();return r&&r.width>0&&r.height>0};
function tourDraw(){const s=tourSteps[tourAt],compact=COMPACT.matches;if(s.tab&&!compact){tab=s.tab;panels()}
 $("tourtitle").textContent=s.title;$("tourtext").textContent=s.text[compact?1:0];$("tourstep").textContent=`${tourAt+1} of ${tourSteps.length}`;
 $("tourback").disabled=!tourAt;$("tournext").textContent=tourAt===tourSteps.length-1?"Done":"Next";tourPlace()}
/* the card goes wherever there is room beside what it points at, and never off the screen */
function tourPlace(){const r=tourEl(tourSteps[tourAt]).getBoundingClientRect(),spot=$("spot"),card=$("tourcard"),p=5;
 Object.assign(spot.style,{left:r.left-p+"px",top:r.top-p+"px",width:r.width+2*p+"px",height:r.height+2*p+"px"});
 const w=card.offsetWidth,h=card.offsetHeight,g=34,fit=(v,size,max)=>Math.min(Math.max(8,v),max-size-8),midX=fit(r.left+r.width/2-w/2,w,innerWidth),midY=fit(r.top+r.height/2-h/2,h,innerHeight);
 const at=[[r.bottom+g+h<innerHeight,midX,r.bottom+g],[r.top-g-h>0,midX,r.top-g-h],[r.right+g+w<innerWidth,r.right+g,midY],[r.left-g-w>0,r.left-g-w,midY]].find(o=>o[0])||[0,midX,innerHeight-h-8];
 card.style.left=at[1]+"px";card.style.top=at[2]+"px";
 $("tourline").innerHTML=leader({left:r.left-p,top:r.top-p,right:r.right+p,bottom:r.bottom+p,width:r.width+2*p,height:r.height+2*p},card.getBoundingClientRect())}
function startTour(){drop();panels();draw();sheet();tourTab=tab;tourSteps=TOUR.filter(seen);if(!tourSteps.length)return;tourAt=0;$("tour").showModal();tourDraw();$("tournext").focus()}
$("helpbtn").onclick=startTour;
$("tournext").onclick=()=>{if(tourAt===tourSteps.length-1)return $("tour").close();tourAt++;tourDraw()};
$("tourback").onclick=()=>{if(tourAt){tourAt--;tourDraw()}};
$("tour").addEventListener("close",()=>{tab=tourTab;panels();try{localStorage.setItem("tour","1")}catch(e){}});
addEventListener("resize",()=>{if(!$("tour").open)return;if(seen(tourSteps[tourAt]))tourDraw();else $("tour").close()});
/* it opens by itself once, for someone with nothing built or saved who didn't come in on a shared hive */
try{if(!localStorage.getItem("tour")&&!location.hash&&!hive.some(Boolean)&&!saves().length)requestAnimationFrame(startTour)}catch(e){}
