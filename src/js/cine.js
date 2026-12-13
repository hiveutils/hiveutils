/* Cinematic view: the hive, its combos, beequips and every amulet stat on one 16:9 screen, for videos, streams
   and screenshots. Nothing scrolls: a list too long for its column is shrunk until all of it shows.
   It is laid out at 1600 by 900 and scaled to the window, so a recording always looks the same. */
function cineFit(){const d=$("cine");if(!d.open)return;$("cinestage").style.transform=`translate(-50%,-50%) scale(${Math.min(innerWidth/1600,innerHeight/900)})`}
/* only what this bee's beequip really has: a waxed stat is left out unless it was actually waxed on */
function cineStats(h){const got=(ROLLS[h.q]||[]).map(([kind,name,range],i)=>{const v=(h.ev||{})[i],wax=range==="wax";
  if(kind==="A")return wax&&!(h.ex||[]).includes(name)?"":`+Ability: ${name}`;
  if(wax&&!v)return"";return`${kind==="H"?"Hive: ":""}${v?esc(v):range} ${name}`}).filter(Boolean);
 return got.length?`<p>${got.join(" · ")}</p>`:""}
function cineDraw(){const bees=hive.filter(Boolean),count=list=>bees.filter(b=>list.includes(b.bee)).length,red=count(RED),blue=count(BLUE),worn=amWorn();
 /* bees wearing the same beequip with the same numbers share a card */
 const wear=new Map();bees.filter(h=>h.q).forEach(h=>{const key=h.q+"|"+rolled(h),x=wear.get(key)||wear.set(key,{h,on:[]}).get(key);x.on.push(h)});
 const equips=[...wear.values()].sort((a,b)=>a.h.q.localeCompare(b.h.q)),worns=bees.filter(h=>h.q).length;
 $("cinestage").classList.toggle("four",!!equips.length);
 const stat=(v,l,c)=>`<span style="--c:${c}"><b>${v}</b>${l}</span>`;
 const panel=(cls,title,count,items,none)=>`<section class="${cls}"><h3>${title}<i>${count}</i></h3><div><ul>${items||`<li class="none">${none}</li>`}</ul></div></section>`;
 $("cinestage").innerHTML=`<header><img src="${document.querySelector(".brand img").src}" alt=""><h2>My Hive<small>Made with hiveutils.github.io</small></h2><p>${stat(`${bees.length}/${owned}`,"Bees","#fff")}${stat(bees.filter(b=>b.g).length,"Gifted","#ffc21a")}${stat(red,"Red","#f0604a")}${stat(blue,"Blue","#4ea3ee")}${stat(bees.length-red-blue,"Colourless","#b9c4ce")}</p></header>
 ${panel("ccombos","Combos",ACT.length,ACT.map(m=>`<li style="--k:${hue(m.i)}">${shape(m.i)}<p><b>${LIST[m.i].name}</b><span>${LIST[m.i].fx}</span></p></li>`).join(""),"No combos yet")}
 <section class="chive" data-copy></section>
 ${equips.length?panel("ceq","Beequips",worns,equips.map(({h,on})=>`<li class="${rolled(h)?"rolled":""}"><header>${eqIcon(h.q)}<b>${h.q}${on.length>1?" × "+on.length:""}</b></header><span class="on">${[...new Set(on.map(x=>x.bee))].map(miniBee).join("")}</span>${cineStats(h)}</li>`).join("")):""}
 ${panel("cams","Amulets",worn.length,worn.map(k=>`<li><header><img src="${amPic(k)}" alt=""><b>${AMU[k].name}</b></header>${amRolls(k,amPicks[k]).map(([id,v])=>`<p><span>${AMSTATS[id][0]}</span><em>${amVal(id,v)||"Passive"}</em></p>`).join("")||"<p><span>No stats picked</span></p>"}</li>`).join(""),"No amulets equipped")}`;
 $("cinestage").querySelector(".chive").append(boardCopy())}
/* A long list is shrunk until all of it shows, since a video can't scroll. */
function cineZoom(d){const list=d.firstElementChild,fits=z=>{list.style.zoom=z;return list.getBoundingClientRect().height<=d.getBoundingClientRect().height+1&&[...list.querySelectorAll("header b")].every(b=>b.scrollWidth<=b.clientWidth+1)};
 if(fits(1))return 1;let lo=.15,hi=1;for(let k=0;k<8;k++){const mid=(lo+hi)/2;fits(mid)?lo=mid:hi=mid}fits(lo);return lo}
/* each list is packed into however many columns leave it largest */
function cinePack(d,most){const list=d.firstElementChild;let best=[0,1];
 for(let n=1;n<=Math.min(most,list.children.length);n++){list.style.columnCount=n;const z=cineZoom(d);if(z>best[0]+.01)best=[z,n]}
 list.style.columnCount=best[1];return cineZoom(d)}
function cineShrink(){const at=c=>$("cinestage").querySelector(`.${c}>div`);
 cinePack(at("ccombos"),2);cinePack(at("cams"),3);
 const d=at("ceq");if(!d)return;const list=d.firstElementChild;list.classList.remove("brief");
 /* too many to read: the standard ranges go, and the numbers typed in stay */
 if(cinePack(d,5)<.66){list.classList.add("brief");cinePack(d,5)}}
let cineIdle;
function cineWake(){const d=$("cine");d.classList.add("awake");clearTimeout(cineIdle);cineIdle=setTimeout(()=>d.classList.remove("awake"),2200)}
function showCine(){drop();panels();draw();$("share").close();
 document.documentElement.requestFullscreen?.().catch(()=>{});
 cineDraw();$("cine").showModal();$("cine").focus();cineFit();cineShrink();cineWake()}
$("cinego").onclick=showCine;
$("cine").addEventListener("pointermove",cineWake);$("cine").addEventListener("pointerdown",cineWake);
$("cine").addEventListener("close",()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});$("cinestage").innerHTML=""});
addEventListener("resize",cineFit);
