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
/* What is on screen, and where: two side columns of blocks, with the hive left of, between or right of them.
   All of it is chosen in the view itself and kept in this browser. */
const CINEPARTS=[["hive","Hive"],["combos","Combos"],["desc","Combo descriptions","combos"],["bees","Bees"],["abils","Ability counts"],["muts","Mutations"],["equips","Beequips"],["eqstats","Beequip stats","equips"],["amulets","Amulets"],["amstats","Amulet stats","amulets"]];
const CINEBLOCKS=["combos","equips","bees","amulets","abils","muts"];
const cineDefault=()=>({on:{hive:true,combos:true,desc:true,bees:false,abils:false,muts:true,equips:true,eqstats:true,amulets:true,amstats:true},cols:[["combos","equips","bees"],["amulets","abils","muts"]],hive:1});
let cineSet=cineDefault();
try{const s=JSON.parse(localStorage.getItem("cineshow"));if(s&&s.cols.flat().sort().join()===[...CINEBLOCKS].sort().join())cineSet={on:{...cineSet.on,...s.on},cols:s.cols,hive:s.hive}}catch(e){}
const cineKeep=()=>{try{localStorage.setItem("cineshow",JSON.stringify(cineSet))}catch(e){}};
/* the hive as it should look: beequips and mutations that are switched off are left off the bees too */
const cineCopies={};
function cineHive(){const real=hive,on=cineSet.on,key=!!on.equips+"|"+!!on.muts;if(cineCopies[key])return cineCopies[key];
 hive=hive.map(h=>h&&{...h,q:on.equips?h.q:"",m:on.muts?h.m:""});draw();const copy=boardCopy();hive=real;draw();return cineCopies[key]=copy}
/* each block's writing; nothing at all for a block with nothing to say */
function cineBlock(id){const bees=hive.filter(Boolean),on=cineSet.on;if(!on[id])return"";
 const panel=(title,items,cls="")=>items?`<section class="c${id}" data-part="${id}"><h3>${title}</h3><div><ul class="${cls}">${items}</ul></div></section>`:"";
 const count=(list,key)=>list.reduce((o,x)=>(o[key(x)]=(o[key(x)]||0)+1,o),{}),most=o=>Object.keys(o).sort((a,b)=>o[b]-o[a]||a.localeCompare(b));
 const row=(pic,name,n)=>`<li title="${name}">${pic}<p><b>${name}</b></p><em>× ${n}</em></li>`,rows=n=>Object.keys(n).length>12?"rows brief":"rows";
 if(id==="combos")return panel("Combos",ACT.map(m=>`<li style="--k:${hue(m.i)}">${shape(m.i)}<p><b>${LIST[m.i].name}</b><span>${LIST[m.i].fx}</span></p></li>`).join("")||`<li class="none">No combos yet</li>`,on.desc?"":"brief");
 if(id==="bees"){const n=count(bees,h=>h.bee);return panel("Bees",most(n).map(b=>row(`<svg viewBox="-30 -28 60 56">${face(b,0,0,27,bees.some(h=>h.bee===b&&h.g))}</svg>`,b,n[b])).join(""),rows(n))}
 if(id==="abils"){const got=bees.flatMap(h=>[...(ABIL[h.bee]||"").split("|").filter(a=>a&&(h.g||!GIFTED_ONLY.includes(a))),...(ROLLS[h.q]||[]).filter(([kind,name,range])=>kind==="A"&&(range!=="wax"||(h.ex||[]).includes(name))).map(r=>r[1])]),n=count(got,a=>a);
  return panel("Abilities",most(n).map(a=>row(abUrl(a)?`<img src="${abUrl(a)}" alt="" onerror="this.remove()">`:"",a,n[a])).join(""),rows(n))}
 if(id==="muts"){const n=count(bees.filter(h=>h.m),h=>h.m);return panel("Mutations",most(n).map(k=>row(`<svg viewBox="-9 -9 18 18">${badge(0,0,9,k)}</svg>`,k,n[k])).join(""),"rows")}
 if(id==="equips"){/* bees wearing the same beequip with the same numbers share a card */
  const wear=new Map();bees.filter(h=>h.q).forEach(h=>{const key=h.q+"|"+rolled(h),x=wear.get(key)||wear.set(key,{h,on:[]}).get(key);x.on.push(h)});
  return panel("Beequips",[...wear.values()].sort((a,b)=>a.h.q.localeCompare(b.h.q)).map(({h,on:who})=>`<li class="${rolled(h)?"rolled":""}"><header>${eqIcon(h.q)}<b>${h.q}${who.length>1?" × "+who.length:""}</b></header><span class="on">${[...new Set(who.map(x=>x.bee))].map(miniBee).join("")}</span>${on.eqstats?cineStats(h):""}</li>`).join(""),on.eqstats?"":"brief")}
 const amCard=k=>`<div class="am"><header><img src="${amPic(k)}" alt=""><b>${AMU[k].name}</b></header>${on.amstats?amRolls(k,amPicks[k]).map(([i,v])=>`<p><span>${AMSTATS[i][0]}</span><em>${amVal(i,v)||"Passive"}</em></p>`).join("")||"<p><span>No stats picked</span></p>":""}</div>`;
 return panel("Amulets",amWorn().map(k=>`<li>${amCard(k)}</li>`).join(""))}
function cineDraw(bare){const stage=$("cinestage"),sides=cineSet.cols.map(ids=>ids.map(cineBlock).join("")),showHive=cineSet.on.hive;
 const cols=[];sides.forEach((html,i)=>{if(html)cols.push({side:i,html,wide:html.includes('data-part="amulets"')})});
 if(showHive){const at=cineSet.hive===0?0:cineSet.hive===2?cols.length:cols.filter(c=>c.side===0).length;cols.splice(at,0,{hive:true})}
 stage.innerHTML=cols.map(c=>c.hive?`<section class="chive" data-part="hive" data-copy></section>`:`<div class="cside" data-side="${c.side}">${c.html}</div>`).join("");
 const sideCols=cols.filter(c=>!c.hive),wide=sideCols.some(c=>c.wide),two=sideCols.length===2;
 stage.style.gridTemplateColumns=cols.map(c=>c.hive?(wide&&two?"minmax(0,1fr)":"460px"):c.wide?(showHive?"700px":"900px"):two&&wide?(showHive?"420px":"560px"):showHive&&two?"460px":"560px").join(" ");
 if(showHive&&!bare)stage.querySelector(".chive").append(cineHive());
 $("cineopts").querySelectorAll("input").forEach(i=>{const p=CINEPARTS.find(x=>x[0]===i.value);i.checked=!!cineSet.on[i.value];i.disabled=!!p[2]&&!cineSet.on[p[2]]})}
/* Each list is scaled to its panel: shrunk until all of it shows, since a video can't scroll, or grown if there's room. */
/* `floor` is a size to beat: if the list doesn't fit at that, one measurement says so and the search is skipped. */
function cineZoom(d,most=1,floor=0){const list=d.firstElementChild,lines=[...list.querySelectorAll("header b,p")],room=d.getBoundingClientRect().height+1,
  fits=z=>{list.style.zoom=z;return list.getBoundingClientRect().height<=room&&lines.every(e=>e.scrollWidth<=e.clientWidth+1)};
 if(fits(most))return most;if(floor&&!fits(floor))return 0;
 let lo=floor||.15,hi=most;for(let k=0;k<6;k++){const mid=(lo+hi)/2;fits(mid)?lo=mid:hi=mid}list.style.zoom=lo;return lo}
/* packed into however many columns leave it largest */
function cinePack(d,most){const list=d.firstElementChild;if(list.classList.contains("rows")&&list.classList.contains("brief"))return cineZoom(d);
 let best=[0,1];
 for(let n=1;n<=Math.min(most,list.children.length);n++){list.style.columnCount=n;const z=cineZoom(d,1,best[0]&&best[0]+.02);if(z>best[0])best=[z,n];if(best[0]===1)break}
 list.style.columnCount=best[1];list.style.zoom=best[0];return best[0]}
/* the blocks in a column share its height: a short one keeps what it needs and the long ones split the rest */
function cineShare(col){const blocks=[...col.children],gap=14,want=blocks.map(s=>{const list=s.querySelector("ul"),id=s.dataset.part;
  list.style.zoom=1;list.style.columnCount=id==="combos"?2:id==="equips"?4:id==="amulets"?1:2;
  if(id==="amulets")return s.querySelector("h3").offsetHeight+10+Math.ceil([...s.querySelectorAll(".am")].reduce((a,c)=>a+c.offsetHeight+18,0)/(col.clientWidth>600?3:1));
  return s.querySelector("h3").offsetHeight+10+list.getBoundingClientRect().height/cineScale});
 let left=col.clientHeight-gap*(blocks.length-1),todo=want.map((w,i)=>i);const got=[];
 while(todo.length){const total=todo.reduce((a,i)=>a+want[i],0),short=todo.filter(i=>want[i]<=left/todo.length);
  if(total<=left){todo.forEach(i=>got[i]=want[i]);break}
  if(!short.length){todo.forEach(i=>got[i]=left*want[i]/total);break}
  short.forEach(i=>{got[i]=want[i];left-=want[i]});todo=todo.filter(i=>!short.includes(i))}
 blocks.forEach((s,i)=>s.style.height=got[i]+"px")}
function cineShrink(){const stage=$("cinestage"),at=id=>stage.querySelector(`[data-part="${id}"]>div`);
 stage.querySelectorAll(".cside").forEach(cineShare);
 /* a lot of combos go side by side, and past that they keep their picture and name only */
 const c=at("combos");if(c){const list=c.firstElementChild;list.style.columnCount=1;
  if(cineZoom(c,1.25)<.9&&cinePack(c,2)<.8){list.classList.add("brief");cinePack(c,3)}}
 const d=at("equips");if(d){const list=d.firstElementChild;
  /* too many to read: the standard ranges go, and the numbers typed in stay */
  if(cinePack(d,4)<.7){list.classList.add("brief");cinePack(d,4)}}
 ["bees","abils","muts"].forEach(id=>{const e=at(id);if(e)cinePack(e,3)});
 const am=at("amulets");if(!am)return;const list=am.firstElementChild,cards=[...list.querySelectorAll(".am")];
 /* the amulets are dealt into columns of about the same length, whichever number leaves the text larger */
 const deal=n=>{const cols=Array.from({length:n},()=>document.createElement("li")),long=Array(n).fill(0);
  cards.forEach(c=>{const i=long.indexOf(Math.min(...long));cols[i].append(c);long[i]+=c.children.length+1.5});list.replaceChildren(...cols);list.style.columnCount=1};
 let best=[0,1];for(let n=1;n<=Math.min(3,cards.length);n++){deal(n);const z=cineZoom(am,1.3,best[0]&&best[0]+.05);if(z>best[0])best=[z,n]}
 deal(best[1]);list.style.zoom=best[0]}
const cineRedo=bare=>{cineDraw(bare);cineShrink()};
let cineIdle;
function cineWake(){const d=$("cine");d.classList.add("awake");clearTimeout(cineIdle);if($("cineopts").hidden&&!cineMove)cineIdle=setTimeout(()=>d.classList.remove("awake"),2200)}
function showCine(){drop();panels();draw();$("share").close();$("cineopts").hidden=true;for(const k in cineCopies)delete cineCopies[k];
 document.documentElement.requestFullscreen?.().catch(()=>{});
 $("cine").showModal();$("cine").focus();cineFit();cineRedo();cineWake()}
$("cinego").onclick=showCine;
/* the choices */
$("cineopts").querySelector("ul").innerHTML=CINEPARTS.map(([id,name,parent])=>`<li class="${parent?"sub":""}"><label><input type="checkbox" value="${id}">${name}</label></li>`).join("");
$("cineopts").onchange=e=>{cineSet.on[e.target.value]=e.target.checked;cineKeep();cineRedo()};
$("cinepick").onclick=()=>{$("cineopts").hidden=!$("cineopts").hidden;cineWake()};
$("cinereset").onclick=()=>{cineSet={...cineDefault(),on:cineSet.on};cineKeep();cineRedo()};
/* Moving things: drag a block by any part of it. Blocks go to either side and into any order; the hive goes
   left, middle or right. A box shows the place and size it will have if let go. */
let cineMove=null;
/* where the pointer is asking for: a hive position, or a side and the block to go in front of */
function cineDrop(x,y){const stage=$("cinestage"),sr=stage.getBoundingClientRect(),hr=stage.querySelector(".chive")?.getBoundingClientRect();
 if(cineMove.id==="hive")return{hive:Math.max(0,Math.min(2,Math.floor((x-sr.left)/sr.width*3)))};
 /* which side: split the room beside the hive down its middle */
 let from=sr.left,to=sr.right;if(hr&&cineSet.hive===0)from=hr.right;if(hr&&cineSet.hive===2)to=hr.left;
 const side=x<(from+to)/2?0:1,before=[...stage.querySelectorAll(`.cside[data-side="${side}"]>[data-part]`)].filter(s=>s.dataset.part!==cineMove.id)
  .find(s=>{const r=s.getBoundingClientRect();return y<r.top+r.height/2});
 return{side,before:before?.dataset.part}}
function cineMoved(to){const next={...cineSet,cols:cineSet.cols.map(c=>[...c])};
 if(to.hive!==undefined)next.hive=to.hive;
 else{next.cols=next.cols.map(c=>c.filter(id=>id!==cineMove.id));const c=next.cols[to.side];c.splice(to.before?c.indexOf(to.before):c.length,0,cineMove.id)}
 return next}
/* Laid out the new way just long enough to measure it, then the same elements are put straight back, all before
   the screen is next painted. Each place is only measured once in a drag. */
function cinePreview(next,key){const m=cineMove,stage=$("cinestage"),now=cineSet,same=key===JSON.stringify(now);
 let r=m.seen.get(key);
 if(!r){const kept=[...stage.childNodes],cols=stage.style.gridTemplateColumns;cineSet=next;cineRedo(true);
  r=stage.querySelector(`[data-part="${m.id}"]`).getBoundingClientRect();cineSet=now;stage.replaceChildren(...kept);stage.style.gridTemplateColumns=cols;m.seen.set(key,r)}
 const box=$("cineland");box.hidden=false;Object.assign(box.style,{left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px"});
 box.textContent=CINEPARTS.find(p=>p[0]===m.id)[1]+(same?" stays here":" goes here")}
$("cinestage").addEventListener("pointerdown",e=>{e.stopPropagation();const s=e.target.closest("[data-part]");if(!s||e.button!==0)return;e.preventDefault();
 cineMove={id:s.dataset.part,x:e.clientX,y:e.clientY,on:false,seen:new Map()};$("cinestage").setPointerCapture(e.pointerId)});
$("cinestage").addEventListener("pointermove",e=>{e.stopPropagation();cineWake();const m=cineMove;if(!m)return;
 if(!m.on){if(Math.hypot(e.clientX-m.x,e.clientY-m.y)<8)return;m.on=true;$("cinestage").querySelector(`[data-part="${m.id}"]`).classList.add("lifted")}
 const next=cineMoved(cineDrop(e.clientX,e.clientY)),key=JSON.stringify(next);
 if(key!==m.key){m.key=key;cinePreview(next,key)}});
function cineLet(){const m=cineMove;cineMove=null;$("cineland").hidden=true;$("cinestage").querySelector(".lifted")?.classList.remove("lifted");return m}
$("cinestage").addEventListener("pointerup",e=>{e.stopPropagation();const m=cineMove;if(!m)return;if(!m.on)return void cineLet();
 cineSet=cineMoved(cineDrop(e.clientX,e.clientY));cineLet();cineKeep();cineRedo();cineWake()});
$("cinestage").addEventListener("pointercancel",cineLet);
$("cine").addEventListener("pointermove",cineWake);$("cine").addEventListener("pointerdown",cineWake);
$("cine").addEventListener("close",()=>{cineLet();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});$("cinestage").innerHTML=""});
addEventListener("resize",cineFit);
/* the same two things, one press from the main screen */
$("quickcine").onclick=()=>hive.some(Boolean)?showCine():toast("Add some bees first");
$("quickpic").onclick=()=>hive.some(Boolean)?$("picture").click():toast("Add some bees first");
