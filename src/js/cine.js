/* Cinematic view: the hive, its combos, beequips and every amulet stat on one 16:9 screen, for videos, streams
   and screenshots. Nothing scrolls: a list too long for its column is shrunk until all of it shows.
   It is laid out at 1600 by 900 and scaled to the window, so a recording always looks the same. */
let cineScale=1;
function cineFit(){const d=$("cine");if(!d.open)return;cineScale=Math.min(innerWidth/1600,innerHeight/900);$("cinestage").style.transform=`translate(-50%,-50%) scale(${cineScale})`}
/* only what this bee's beequip really has: a waxed stat is left out unless it was actually waxed on */
function cineStats(h){const got=(ROLLS[h.q]||[]).map(([kind,name,range],i)=>{const v=(h.ev||{})[i],wax=range==="wax";
  if(kind==="A")return wax&&!(h.ex||[]).includes(name)?"":`+Ability: ${name}`;
  if(wax&&!v)return"";return`${kind==="H"?"Hive: ":""}${v?esc(v):range} ${name}`}).filter(Boolean);
 return got.length?`<p>${got.join(" · ")}</p>`:""}
function cineDraw(){const bees=hive.filter(Boolean),worn=amWorn();
 /* bees wearing the same beequip with the same numbers share a card */
 const wear=new Map();bees.filter(h=>h.q).forEach(h=>{const key=h.q+"|"+rolled(h),x=wear.get(key)||wear.set(key,{h,on:[]}).get(key);x.on.push(h)});
 const equips=[...wear.values()].sort((a,b)=>a.h.q.localeCompare(b.h.q)),worns=bees.filter(h=>h.q).length;
 const panel=(cls,title,count,items,none)=>`<section class="${cls}"><h3>${title}<i>${count}</i></h3><div><ul>${items||`<li class="none">${none}</li>`}</ul></div></section>`;
 const amCard=k=>`<div class="am"><header><img src="${amPic(k)}" alt=""><b>${AMU[k].name}</b></header>${amRolls(k,amPicks[k]).map(([id,v])=>`<p><span>${AMSTATS[id][0]}</span><em>${amVal(id,v)||"Passive"}</em></p>`).join("")||"<p><span>No stats picked</span></p>"}</div>`;
 $("cinestage").innerHTML=`<div class="cleft">${panel("ccombos","Combos",ACT.length,ACT.map(m=>`<li style="--k:${hue(m.i)}">${shape(m.i)}<p><b>${LIST[m.i].name}</b><span>${LIST[m.i].fx}</span></p></li>`).join(""),"No combos yet")}
 ${equips.length?panel("ceq","Beequips",worns,equips.map(({h,on})=>`<li class="${rolled(h)?"rolled":""}"><header>${eqIcon(h.q)}<b>${h.q}${on.length>1?" × "+on.length:""}</b></header><span class="on">${[...new Set(on.map(x=>x.bee))].map(miniBee).join("")}</span>${cineStats(h)}</li>`).join("")):""}</div>
 <section class="chive" data-copy></section>
 ${worn.length?panel("cams","Amulets",worn.length,worn.map(k=>`<li>${amCard(k)}</li>`).join("")):""}`;
 $("cinestage").classList.toggle("noam",!worn.length);
 $("cinestage").querySelector(".chive").append(boardCopy())}
/* Each list is scaled to its panel: shrunk until all of it shows, since a video can't scroll, or grown if there's room. */
function cineZoom(d,most=1){const list=d.firstElementChild,fits=z=>{list.style.zoom=z;return list.getBoundingClientRect().height<=d.getBoundingClientRect().height+1&&[...list.querySelectorAll("header b,p")].every(e=>e.scrollWidth<=e.clientWidth+1)};
 if(fits(most))return most;let lo=.15,hi=most;for(let k=0;k<8;k++){const mid=(lo+hi)/2;fits(mid)?lo=mid:hi=mid}fits(lo);return lo}
/* packed into however many columns leave it largest */
function cinePack(d,most){const list=d.firstElementChild;let best=[0,1];
 for(let n=1;n<=Math.min(most,list.children.length);n++){list.style.columnCount=n;const z=cineZoom(d);if(z>best[0]+.01)best=[z,n]}
 list.style.columnCount=best[1];return cineZoom(d)}
function cineShrink(){const at=c=>$("cinestage").querySelector(`.${c}>div`);
 /* a lot of combos go side by side, and past that they keep their picture and name only */
 const c=at("ccombos"),combos=c.firstElementChild;combos.classList.remove("brief");combos.style.columnCount=1;
 if(cineZoom(c,1.25)<.9&&cinePack(c,2)<.8){combos.classList.add("brief");cinePack(c,3)}
 const d=at("ceq");if(d){const list=d.firstElementChild;list.classList.remove("brief");
  /* too many to read: the standard ranges go, and the numbers typed in stay */
  if(cinePack(d,4)<.7){list.classList.add("brief");cinePack(d,4)}}
 const am=at("cams");if(!am)return;const list=am.firstElementChild,cards=[...list.querySelectorAll(".am")];if(!cards.length)return;
 /* the amulets are dealt into columns of about the same length, two or three, whichever leaves the text larger */
 const deal=n=>{const cols=Array.from({length:n},()=>document.createElement("li")),long=Array(n).fill(0);
  cards.forEach(c=>{const i=long.indexOf(Math.min(...long));cols[i].append(c);long[i]+=c.children.length+1.5});list.replaceChildren(...cols);list.style.height="";return cineZoom(am,1.3)};
 const two=deal(Math.min(2,cards.length));let z=two;
 if(cards.length>4){z=deal(3);if(z<two+.05)z=deal(2)}
}
let cineIdle;
function cineWake(){const d=$("cine");d.classList.add("awake");clearTimeout(cineIdle);cineIdle=setTimeout(()=>d.classList.remove("awake"),2200)}
function showCine(){drop();panels();draw();$("share").close();
 document.documentElement.requestFullscreen?.().catch(()=>{});
 cineDraw();$("cine").showModal();$("cine").focus();cineFit();cineShrink();cineWake()}
$("cinego").onclick=showCine;
$("cine").addEventListener("pointermove",cineWake);$("cine").addEventListener("pointerdown",cineWake);
$("cine").addEventListener("close",()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});$("cinestage").innerHTML=""});
addEventListener("resize",cineFit);
/* the same two things, one press from the main screen */
$("quickcine").onclick=()=>hive.some(Boolean)?showCine():toast("Add some bees first");
$("quickpic").onclick=()=>hive.some(Boolean)?$("picture").click():toast("Add some bees first");
