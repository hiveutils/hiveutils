/* Cinematic view: the hive, its combos and every amulet stat on one 16:9 screen, for videos and streams.
   It is laid out at 1600 by 900 and scaled to the window, so a recording always looks the same. */
function cineFit(){const d=$("cine");if(!d.open)return;$("cinestage").style.transform=`translate(-50%,-50%) scale(${Math.min(innerWidth/1600,innerHeight/900)})`}
function cineDraw(){const bees=hive.filter(Boolean),count=list=>bees.filter(b=>list.includes(b.bee)).length,red=count(RED),blue=count(BLUE),worn=amWorn();
 const chip=(v,l,c)=>`<span style="--c:${c}"><b>${v}</b>${l}</span>`;
 $("cinestage").innerHTML=`<header><img src="${document.querySelector(".brand img").src}" alt=""><h2>HiveUtils<small>hiveutils.github.io</small></h2><p>${chip(`${bees.length}/${owned}`,"bees","#2f4152")}${chip(bees.filter(b=>b.g).length,"gifted","#8f6600")}${chip(red,"red","#c2371f")}${chip(blue,"blue","#2569a8")}${chip(bees.length-red-blue,"colourless","#64707c")}</p></header>
 <section class="ccombos"><h3>Combos<i>${ACT.length}</i></h3><div><ul class="${ACT.length>7?"two":""}">${ACT.map(m=>`<li style="--k:${hue(m.i)}">${shape(m.i)}<p><b>${LIST[m.i].name}</b><span>${LIST[m.i].fx}</span></p></li>`).join("")||"<li class=\"none\">No combos yet</li>"}</ul></div></section>
 <section class="chive" data-copy></section>
 <section class="cams"><h3>Amulets<i>${worn.length}</i></h3><div><ul class="${worn.length>3?"two":""}">${worn.map(k=>`<li><header><img src="${amPic(k)}" alt=""><b>${AMU[k].name}</b></header>${amRolls(k,amPicks[k]).map(([id,v])=>`<p><span>${AMSTATS[id][0]}</span><em>${amVal(id,v)||"Passive"}</em></p>`).join("")||"<p><span>No stats picked</span></p>"}</li>`).join("")||"<li class=\"none\">No amulets equipped</li>"}</ul></div></section>`;
 $("cinestage").querySelector(".chive").append(boardCopy())}
/* a long list is shrunk until all of it shows, since a video can't scroll */
function cineShrink(){$("cinestage").querySelectorAll("section>div").forEach(d=>{const list=d.firstElementChild;list.style.zoom=1;
 for(let z=1;z>.4&&list.getBoundingClientRect().height>d.getBoundingClientRect().height+1;z-=.04)list.style.zoom=z})}
let cineIdle;
function cineWake(){const d=$("cine");d.classList.add("awake");clearTimeout(cineIdle);cineIdle=setTimeout(()=>d.classList.remove("awake"),2200)}
function showCine(){drop();panels();draw();$("share").close();
 document.documentElement.requestFullscreen?.().catch(()=>{});
 cineDraw();$("cine").showModal();$("cine").focus();cineFit();cineShrink();cineWake()}
$("cinego").onclick=showCine;
$("cine").addEventListener("pointermove",cineWake);$("cine").addEventListener("pointerdown",cineWake);
$("cine").addEventListener("close",()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});$("cinestage").innerHTML=""});
addEventListener("resize",cineFit);
