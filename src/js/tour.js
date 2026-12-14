/* The tutorial: a spotlight walks over the real controls, one short line each. */
const TOUR=[
 {title:"Add bees",demo:"bees",on:["#tools","#dock [data-open=bees]"],tab:"bees",text:["Drag a bee onto the hive to place one. To place several, click a bee, then hold and swipe across the hive.","Open Bees and tap one, then tap or swipe across the slots you want."]},
 {title:"Add whole combos",demo:"combos",on:["#tools","#dock [data-open=combos]"],tab:"combos",text:["In the Combos tab, click a combo and then click the hive. Every bee lands in the right spot. A green one is already on your hive.","Open Combos, tap one, then tap the hive. Every bee lands in the right spot. A green one is already on your hive."]},
 {title:"Change a bee",demo:"change",on:["#board","#board"],text:["Click a bee on the hive to set its level, mutation and beequip. Right-click removes it.","Tap a bee on the hive to set its level, mutation and beequip, or to remove it."]},
 {title:"Move and swap",demo:"swap",on:["#board","#board"],text:["Drag a bee on the hive to move it. Drop it on another bee and the two swap places.","Drag a bee on the hive to move it. Drop it on another bee and the two swap places."]},
 {title:"See what's active",demo:"active",on:["#activewin","#dock [data-open=active]"],text:["Every combo your hive has is listed here. Point at one to light up its bees.","Stats lists every combo you have. Tap one to light up its bees."]},
 {title:"Optimize Combos",demo:"optimize",on:["#openopt2","#openopt3"],text:["Choose the combos you want and it works out where to put each bee.","Choose the combos you want and it works out where to put each bee."]},
 {title:"Amulets",demo:"amulets",on:["#rack","#rack"],text:["Click a circle to equip an amulet and set what it rolled.","Tap a circle to equip an amulet and set what it rolled."]},
 {title:"Videos and pictures",demo:"cinema",on:["#quickcine","#quickcine"],text:["Cinematic shows your hive on a clean screen. Step through ready-made slides, add your own text, or save the slides as pictures.","Cinematic shows your hive on a clean screen with ready-made slides and your own text. Turn your phone sideways for it."]},
 {title:"Save and share",demo:"share",on:["#export","#export"],text:["Share your hive as a link, a picture or a code. My hives keeps copies in this browser.","Share your hive as a link, a picture or a code. My hives keeps copies in this browser."]}];
let tourAt=0,tourSteps=[],tourTab;
const tourEl=s=>document.querySelector(s.on[COMPACT.matches?1:0]),seen=s=>{const r=tourEl(s)?.getBoundingClientRect();return r&&r.width>0&&r.height>0};
function tourDraw(){const s=tourSteps[tourAt],compact=COMPACT.matches;if(s.tab&&!compact){tab=s.tab;panels()}
 $("tourtitle").textContent=s.title;$("tourtext").textContent=s.text[compact?1:0];$("tourstep").textContent=`${tourAt+1} of ${tourSteps.length}`;
 $("tourback").disabled=!tourAt;$("tournext").textContent=tourAt===tourSteps.length-1?"Done":"Next";tourPlace();demoPlay(s.demo)}
/* the card goes wherever there is room beside what it points at, and never off the screen */
function tourPlace(el=tourEl(tourSteps[tourAt])){const r=el.getBoundingClientRect(),spot=$("spot"),card=$("tourcard"),p=5;
 Object.assign(spot.style,{left:r.left-p+"px",top:r.top-p+"px",width:r.width+2*p+"px",height:r.height+2*p+"px"});
 /* on a phone or tablet there is no room beside things: the card keeps to one place, and the windows the tutorial
    opens are fitted into what is left (see --tourh) */
 if(COMPACT.matches){const w=card.offsetWidth,h=card.offsetHeight;document.body.style.setProperty("--tourh",h+"px");
  if(innerHeight>=innerWidth){card.style.left=(innerWidth-w)/2+"px";/* the top, unless what is being shown is up there */
   card.style.top=(r.top<h+14&&r.height<innerHeight/2?innerHeight-h-8:8)+"px"}
  else{card.style.left=(r.left+r.width/2>innerWidth/2?8:innerWidth-w-8)+"px";card.style.top=Math.max(8,innerHeight-h-8)+"px"}}
 else{const w=card.offsetWidth,h=card.offsetHeight,g=34,fit=(v,size,max)=>Math.min(Math.max(8,v),max-size-8),midX=fit(r.left+r.width/2-w/2,w,innerWidth),midY=fit(r.top+r.height/2-h/2,h,innerHeight);
 const at=[[r.bottom+g+h<innerHeight,midX,r.bottom+g],[r.top-g-h>0,midX,r.top-g-h],[r.right+g+w<innerWidth,r.right+g,midY],[r.left-g-w>0,r.left-g-w,midY]].find(o=>o[0])||[0,midX,innerHeight-h-8];
 card.style.left=at[1]+"px";card.style.top=at[2]+"px"}
 $("tourline").innerHTML=leader({left:r.left-p,top:r.top-p,right:r.right+p,bottom:r.bottom+p,width:r.width+2*p,height:r.height+2*p},card.getBoundingClientRect())}
function startTour(){drop();panels();draw();sheet();tourTab=tab;tourSteps=TOUR.filter(seen);if(!tourSteps.length)return;tourAt=0;$("tour").show();demoBegin();tourDraw();$("tournext").focus()}
$("helpbtn").onclick=startTour;
$("tournext").onclick=()=>{if(tourAt===tourSteps.length-1)return $("tour").close();tourAt++;tourDraw()};
$("tourback").onclick=()=>{if(tourAt){tourAt--;tourDraw()}};
$("tour").addEventListener("close",()=>{demoEnd();tab=tourTab;panels();try{localStorage.setItem("tour","1")}catch(e){}});
addEventListener("resize",()=>{if(!$("tour").open)return;if(seen(tourSteps[tourAt]))tourDraw();else $("tour").close()});
addEventListener("keydown",e=>{if(e.key==="Escape"&&$("tour").open){e.stopPropagation();$("tour").close()}},true);
/* it opens by itself on the first visit from a device and never again (the ? button replays it). The visit is noted
   straight away, so leaving halfway doesn't bring it back; someone with a hive already, or arriving on a shared one, has no need */
try{if(!localStorage.getItem("tour")){localStorage.setItem("tour","1");if(!location.hash&&!hive.some(Boolean)&&!saves().length)
  requestAnimationFrame(startTour)}}catch(e){}
