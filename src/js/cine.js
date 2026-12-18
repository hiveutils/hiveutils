/* Cinematic view: the hive, its combos, beequips and every amulet stat on one 16:9 screen, for videos, streams
   and screenshots. Nothing scrolls: a list too long for its column is shrunk until all of it shows.
   It is laid out at 1600 by 900 and scaled to the window, so a recording always looks the same. */
let cineScale=1;
function cineFit(){const d=$("cine");if(!d.open)return;cineScale=Math.min(innerWidth/1600,innerHeight/900);$("cinestage").style.transform=`translate(-50%,-50%) scale(${cineScale})`;
 /* handles keep a finger-sized look however small the stage is drawn */
 $("cinestage").style.setProperty("--k",Math.min(4,Math.max(1,1/cineScale)))}
/* only what this bee's beequip really has: a waxed stat is left out unless it was actually waxed on */
function cineStats(h){return(ROLLS[h.q]||[]).map(([kind,name,range],i)=>{const v=(h.ev||{})[i],wax=range==="wax";
  if(kind==="A")return wax&&!(h.ex||[]).includes(name)?"":`<p><span>${name}</span><em>Ability</em></p>`;
  if(wax&&!v)return"";return`<p><span>${name}${kind==="H"?" (hive)":""}</span><em>${v?esc(v):range}</em></p>`}).join("")}
/* What is on screen, and where. The screen is a grid of compartments, 4 across and 4 down, and each piece takes a
   rectangle of them: [across, down, wide, tall]. All of it is chosen in the view itself and kept in this browser. */
const CINEPARTS=[["hive","Hive"],["combos","Combos"],["desc","Combo descriptions","combos"],["bees","Bees"],["abils","Ability counts"],["muts","Mutations"],["equips","Beequips"],["eqstats","Beequip stats","equips"],["amulets","Amulets"],["amstats","Amulet stats","amulets"]];
const CINEBLOCKS=["hive","combos","equips","amulets","muts","abils","bees"],COLS=4,ROWS=4,PX=385,PY=207,GAP=20;
const cineDefault=()=>({on:{hive:true,combos:true,desc:true,bees:false,abils:false,muts:true,equips:true,eqstats:true,amulets:true,amstats:true},
 at:{hive:[1,0,1,4],combos:[0,0,1,2],equips:[0,2,1,2],amulets:[2,0,2,3],muts:[2,3,2,1],abils:[3,3,1,1],bees:[3,3,1,1]}});
let cineSet=cineDefault();
try{const s=JSON.parse(localStorage.getItem("cinegrid2"));if(s){s.at={...cineSet.at,...s.at}}if(s&&CINEBLOCKS.every(id=>{const r=s.at[id];return r&&r.length===4&&r[0]>=0&&r[1]>=0&&r[2]>0&&r[3]>0&&r[0]+r[2]<=COLS&&r[1]+r[3]<=ROWS}))cineSet={on:{...cineSet.on,...s.on},at:s.at}}catch(e){}
const cineKeep=()=>{try{localStorage.setItem("cinegrid2",JSON.stringify(cineSet))}catch(e){}};
const crosses=(a,b)=>a[0]<b[0]+b[2]&&b[0]<a[0]+a[2]&&a[1]<b[1]+b[3]&&b[1]<a[1]+a[3];
/* pixels on the stage for a rectangle of compartments */
const cineBox=([x,y,w,h])=>({left:40+x*PX+"px",top:30+y*PY+"px",width:w*PX-GAP+"px",height:h*PY-GAP+"px"});
/* the hive as it should look: beequips and mutations that are switched off are left off the bees too */
const cineCopies={};
function cineHive(){const real=hive,on=cineSet.on,key=!!on.equips+"|"+!!on.muts;if(cineCopies[key])return cineCopies[key];
 hive=hive.map(h=>h&&{...h,q:on.equips?h.q:"",m:on.muts?h.m:""});draw();const copy=boardCopy();hive=real;draw();return cineCopies[key]=copy}
/* Words the player has typed: a title for any piece, and text boxes that sit anywhere on the screen.
   A box is its centre in stage pixels, its letter size and its words; the same ones are on every slide. */
let cineWords={titles:{},boxes:[]};
const cineBoxes=list=>(Array.isArray(list)?list:[]).filter(b=>b&&typeof b.text==="string"&&b.text&&[b.x,b.y,b.s].every(Number.isFinite)).slice(0,20)
 .map(b=>({x:Math.max(0,Math.min(1600,b.x)),y:Math.max(0,Math.min(900,b.y)),s:Math.max(14,Math.min(200,b.s)),text:b.text.slice(0,300)}));
/* the first version kept one box inside the grid; its words carry over */
const cineOld=text=>typeof text==="string"&&text?[{x:800,y:80,s:52,text}]:[];
try{const w=JSON.parse(localStorage.getItem("cinewords"));if(w)cineWords={titles:{...w.titles},boxes:cineBoxes(w.boxes||(cineSet.on.text?cineOld(w.text):[]))}}catch(e){}
/* each block's writing; nothing at all for a block with nothing to say */
function cineBlock(id){const bees=hive.filter(Boolean),on=cineSet.on;if(!on[id])return"";
 if(id==="hive")return`<section class="chive" data-part="hive" data-copy></section>`;
 const panel=(title,items,cls="")=>items?`<section class="c${id}" data-part="${id}"><h3>${esc(cineWords.titles[id]||title)}</h3><div><ul class="${cls}">${items}</ul></div></section>`:"";
 const count=(list,key)=>list.reduce((o,x)=>(o[key(x)]=(o[key(x)]||0)+1,o),{}),most=o=>Object.keys(o).sort((a,b)=>o[b]-o[a]||a.localeCompare(b));
 const row=(pic,name,n)=>`<li title="${name}">${pic}<p><b>${name}</b></p><em>× ${n}</em></li>`,rows=n=>Object.keys(n).length>12?"rows brief":"rows";
 if(id==="combos")return panel("Combos",ACT.map(m=>`<li style="--k:${hue(m.i)}">${shape(m.i)}<p><b>${LIST[m.i].name}</b>${effects(m.i)}</p></li>`).join("")||`<li class="none">No combos yet</li>`,on.desc?"":"brief");
 if(id==="bees"){const n=count(bees,h=>h.bee);return panel("Bees",most(n).map(b=>row(`<svg viewBox="-30 -28 60 56">${face(b,0,0,27,bees.some(h=>h.bee===b&&h.g))}</svg>`,b,n[b])).join(""),rows(n))}
 if(id==="abils"){const got=bees.flatMap(h=>[...(ABIL[h.bee]||"").split("|").filter(a=>a&&(h.g||!GIFTED_ONLY.includes(a))),...(ROLLS[h.q]||[]).filter(([kind,name,range])=>kind==="A"&&(range!=="wax"||(h.ex||[]).includes(name))).map(r=>r[1])]),n=count(got,a=>a);
  return panel("Abilities",most(n).map(a=>row(abUrl(a)?`<img src="${abUrl(a)}" alt="" onerror="this.remove()">`:"",a,n[a])).join(""),rows(n))}
 if(id==="muts"){const n=count(bees.filter(h=>h.m),h=>h.m);return panel("Mutations",most(n).map(k=>{/* who has it: the same bee with the same number is listed once */
  const who=new Map();bees.filter(h=>h.m===k).forEach(h=>{const key=h.bee+"|"+(h.mv||""),x=who.get(key)||who.set(key,{h,n:0}).get(key);x.n++});
  return`<li><header><svg viewBox="-9 -9 18 18">${badge(0,0,9,k)}</svg><b>${k} × ${n[k]}</b></header><div class="who">${[...who.values()].map(({h,n})=>`<p>${miniBee(h.bee)}<span>${h.bee}${n>1?" × "+n:""}</span>${h.mv?`<em>${esc(h.mv)}</em>`:""}</p>`).join("")}</div></li>`}).join(""))}
 if(id==="equips"){/* bees wearing the same beequip with the same numbers share a card */
  const wear=new Map();bees.filter(h=>h.q).forEach(h=>{const key=h.q+"|"+rolled(h),x=wear.get(key)||wear.set(key,{h,on:[]}).get(key);x.on.push(h)});
  return panel("Beequips",[...wear.values()].sort((a,b)=>a.h.q.localeCompare(b.h.q)).map(({h,on:who})=>`<li class="${rolled(h)?"rolled":""}"><header>${eqIcon(h.q)}<b>${h.q}${who.length>1?" × "+who.length:""}</b></header><span class="on">${[...new Set(who.map(x=>x.bee))].map(miniBee).join("")}</span>${on.eqstats?cineStats(h):""}</li>`).join(""),on.eqstats?"":"brief")}
 const amCard=k=>`<div class="am"><header><img src="${amPic(k)}" alt=""><b>${AMU[k].name}</b></header>${on.amstats?amRolls(k,amPicks[k]).map(([i,v])=>`<p><span>${AMSTATS[i][0]}</span><em>${amVal(i,v)||"Passive"}</em></p>`).join("")||"<p><span>No stats picked</span></p>":""}</div>`;
 return panel("Amulets",amWorn().map(k=>`<li>${amCard(k)}</li>`).join(""))}
/* `floor` is a size to beat: if the list doesn't fit at that, one measurement says so and the search is skipped. */
/* A list is sized by laying it out wider or narrower and scaling that to the box. Unlike zoom, the browser doesn't
   have to restyle and reshape every word for each size tried. */
const cineSize=(list,z)=>{list.style.width=100/z+"%";list.style.transform=`scale(${z})`};
function cineZoom(d,most=1,floor=0){const list=d.firstElementChild,lines=[...list.querySelectorAll("header b,p")],room=d.clientHeight+1,
  fits=z=>{cineSize(list,z);return list.offsetHeight*z<=room&&lines.every(e=>e.scrollWidth<=e.clientWidth+1)};
 if(fits(most))return most;if(floor&&!fits(floor))return 0;
 let lo=floor||.15,hi=most;for(let k=0;k<6;k++){const mid=(lo+hi)/2;fits(mid)?lo=mid:hi=mid}cineSize(list,lo);return lo}
/* packed into however many columns leave it largest */
function cinePack(d,most,cap=1){const list=d.firstElementChild;if(list.classList.contains("rows")&&list.classList.contains("brief"))return cineZoom(d,cap);
 let best=[0,1];
 for(let n=1;n<=Math.min(most,list.children.length);n++){list.style.columnCount=n;const z=cineZoom(d,cap,best[0]&&best[0]+.02);if(z>best[0])best=[z,n];if(best[0]===cap)break}
 list.style.columnCount=best[1];cineSize(list,best[0]);return best[0]}
/* make one piece's writing as large as its compartments allow */
function cineFill(s){const id=s.dataset.part,d=s.querySelector(":scope>div");if(!d)return;const list=d.firstElementChild,wide=d.clientWidth,most=Math.max(1,Math.round(wide/190)),r=cineSet.at[id],big=r[2]*r[3]>=8,cap=big?2.6:1;
 if(big)s.classList.add("slide");
 if(id==="combos"){list.style.columnCount=1;
  /* a lot of combos go side by side; past that their effects run together, then only the picture and name stay */
  if(big)cinePack(d,most,cap);else{const tight=()=>{list.style.columnCount=1;return cineZoom(d,1.25)<.9&&cinePack(d,most+1)<.8};
   if(tight()){list.classList.add("runon");if(tight()){list.classList.add("brief");cinePack(d,most+1)}}}}
 else if(id==="equips"){/* too many to read: the standard ranges go, and the numbers typed in stay */
  if(cinePack(d,most+2,cap)<.45){list.classList.add("brief");cinePack(d,most+2,cap)}}
 else if(id==="amulets"){const cards=[...list.querySelectorAll(".am")];
  /* dealt into columns of about the same length, whichever number leaves the text larger */
  const deal=n=>{const cols=Array.from({length:n},()=>document.createElement("li")),long=Array(n).fill(0);
   cards.forEach(c=>{const i=long.indexOf(Math.min(...long));cols[i].append(c);long[i]+=c.children.length+1.5});list.replaceChildren(...cols)};
  let best=[0,1];for(let n=1;n<=Math.min(Math.max(1,Math.floor(wide/210)),cards.length);n++){deal(n);const z=cineZoom(d,big?cap:1.3,best[0]&&best[0]+.05);if(z>best[0])best=[z,n]}
  deal(best[1]);cineSize(list,best[0])}
 else if(id==="muts"){/* too many to name: the bees' pictures and any numbers stay */
  if(cinePack(d,most+1,cap)<.55){list.classList.add("brief");cinePack(d,most+1,cap)}}
 else cinePack(d,most,cap);
 /* on a full slide the writing sits in the middle, not along the top */
 if(big){const z=+list.style.transform.slice(6,-1)||1;d.style.flex=`0 0 ${Math.ceil(list.offsetHeight*z)}px`}}
/* a place for a piece whose own is taken: the same size if there is room, else smaller, else half of the biggest */
function cineRoom([x,y,w,h],taken){let found=null;for(let tall=h;tall>0;tall--)for(let wide=w;wide>0;wide--)for(let j=0;j+tall<=ROWS;j++)for(let i=0;i+wide<=COLS;i++){const r=[i,j,wide,tall];if((!found||wide*tall>found[2]*found[3])&&!taken.some(o=>crosses(r,o)))found=r}
 if(found)return found;
 const big=taken.slice().sort((a,b)=>b[2]*b[3]-a[2]*a[3])[0],half=big.slice(),cut=big[3]>1?3:2,first=Math.ceil(big[cut]/2);
 half[cut-2]+=first;half[cut]=big[cut]-first;big[cut]=first;return half}
let cineMade={};
function cineDraw(){const stage=$("cinestage"),html={};CINEBLOCKS.forEach(id=>{const h=cineBlock(id);if(h)html[id]=h});
 for(const id in cineMade)if(!html[id]){cineMade[id].el.remove();delete cineMade[id]}
 /* those already on screen keep their places; a newcomer finds room around them */
 const taken=[],order=Object.keys(html).sort((a,b)=>!!cineMade[b]-!!cineMade[a]);
 order.forEach(id=>{let r=cineSet.at[id];if(taken.some(o=>crosses(r,o)))r=cineSet.at[id]=cineRoom(r,taken);else cineSet.at[id]=r=r.slice();taken.push(r)});
 order.forEach(id=>{const r=cineSet.at[id],on=cineSet.on,key=r[2]+"x"+r[3]+html[id]+(id==="hive"?!!on.equips+"|"+!!on.muts:"");let m=cineMade[id];
  if(m&&m.key===key){Object.assign(m.el.style,cineBox(r));return}
  const box=document.createElement("div");box.innerHTML=html[id];const el=box.firstElementChild;Object.assign(el.style,cineBox(r));
  m?m.el.replaceWith(el):stage.append(el);cineMade[id]={el,key};
  if(id==="hive")el.append(cineHive());el.insertAdjacentHTML("beforeend",`<i class="cinename">${CINEPARTS.find(p=>p[0]===id)[1]}</i><i class="cinesize"></i>`);cineFill(el)});
 $("cineopts").querySelectorAll("ul input").forEach(i=>{const p=CINEPARTS.find(x=>x[0]===i.value);i.checked=!!cineSet.on[i.value];i.disabled=!!p[2]&&!cineSet.on[p[2]]})}
/* ready-made slides: what each shows and where. Picking one doesn't overwrite your own layout until you change
   something. The left and right arrows step through them, for recording. */
const FULL=[0,0,4,4],CINEPRESETS=[["Default"],
 ["Everything",["hive","combos","equips","amulets","muts","abils","bees"],{combos:[0,0,1,2],equips:[0,2,1,2],amulets:[2,0,2,2],abils:[2,2,1,1],bees:[3,2,1,1],muts:[2,3,2,1]}],
 ["Hive only",["hive"],{hive:[1,0,2,4]}],
 ["Hive, combos and mutations",["hive","combos","muts"],{combos:[0,0,1,4],hive:[1,0,2,4],muts:[3,0,1,4]}],
 ["Combos only",["combos"],{combos:FULL}],["Amulets only",["amulets"],{amulets:FULL}],
 ["Beequips only",["equips"],{equips:FULL}],["Mutations only",["muts"],{muts:FULL}]];
/* a slide with nothing to put on it is not offered */
const cineHas=id=>id==="hive"||(id==="combos"?ACT.length:id==="amulets"?amWorn().length:hive.some(h=>h&&(id==="muts"?h.m:id==="equips"?h.q:true)));
const cineReady=([,show])=>!show||show.some(cineHas);
/* the slides in the player's own order, and the one on screen */
const cineNamed=name=>CINEPRESETS.find(p=>p[0]===name);
let cineNow="Default",cineOrder=CINEPRESETS.map(p=>p[0]),cineSkip=new Set();
try{const saved=(JSON.parse(localStorage.getItem("cineorder"))||[]).filter(cineNamed);cineOrder=[...new Set([...saved,...cineOrder])]}catch(e){}
try{cineSkip=new Set(JSON.parse(localStorage.getItem("cineskip"))||[])}catch(e){}
function cinePreset(name){const[,show,at]=cineNamed(cineNow=name),base=cineDefault();
 cineLet();
 cineSet=show?{on:Object.fromEntries(CINEPARTS.map(([id,,parent])=>[id,!!parent||show.includes(id)])),at:{...base.at,...at}}:base;cineClear();cineDraw();cineArrows()}
function cineStep(by){const n=cineOrder.length,at=cineOrder.indexOf(cineNow),from=at<0&&by<0?0:at;
 for(let k=1;k<=n;k++){const name=cineOrder[(((from+by*k)%n)+n)%n];if(!cineSkip.has(name)&&cineReady(cineNamed(name)))return cinePreset(name)}}
/* a message would sit behind this view, so the arrows are greyed out instead */
/* also the number in the top left: where this slide comes among the ticked ones */
const cineArrows=()=>{const list=cineOrder.filter(name=>!cineSkip.has(name)&&cineReady(cineNamed(name))),i=list.indexOf(cineNow);
 $("cineprev").disabled=$("cinenext").disabled=!list.length;$("cinenum").hidden=i<0;$("cinenum").textContent=`${i+1} / ${list.length}`};
/* one row for each slide: whether the arrows include it, and the slide itself. Rows drag into any order. */
function cineSets(){$("cinesets").innerHTML=cineOrder.map(name=>`<div data-name="${name}"><input type="checkbox" data-in="${name}" aria-label="Arrows include ${name}" ${cineSkip.has(name)?"":"checked"}><button type="button" data-preset="${name}" ${cineReady(cineNamed(name))?"":"disabled"}>${name}</button><span class="grip" aria-hidden="true">≡</span></div>`).join("");cineArrows()}
function cineClear(){$("cinestage").querySelectorAll("[data-part]").forEach(e=>e.remove());cineMade={}}
let cineIdle;
function cineWake(){const d=$("cine");d.classList.add("awake");clearTimeout(cineIdle);if($("cineopts").hidden&&!cineMove&&!cineEdit)cineIdle=setTimeout(()=>d.classList.remove("awake"),2200)}
function showCine(){drop();panels();draw();$("share").close();$("cineopts").hidden=true;cineNow=localStorage.getItem("cinegrid2")?"":"Default";for(const k in cineCopies)delete cineCopies[k];cineClear();
 $("cine").showModal();$("cine").focus();cineFit();cineHive();document.body.classList.add("cineon");cineDraw();cineTexts();cineArrows();cineWake()}
$("cinego").onclick=showCine;
$("cinemark").firstElementChild.src=LOGO;
/* the choices */
$("cineopts").querySelector("ul").innerHTML=CINEPARTS.map(([id,name,parent])=>`<li class="${parent?"sub":""}"><label><input type="checkbox" value="${id}">${name}</label></li>`).join("");
$("cineopts").querySelector("ul").onchange=e=>{cineSet.on[e.target.value]=e.target.checked;cineDraw();cineKeep()};
$("cinepick").onclick=()=>{$("cineopts").hidden=!$("cineopts").hidden;cineSay("");cineSets();cineWake()};
const cineStore=(key,v)=>{try{localStorage.setItem(key,JSON.stringify(v))}catch(e){}};
$("cinesets").onchange=e=>{const name=e.target.dataset.in;e.target.checked?cineSkip.delete(name):cineSkip.add(name);cineStore("cineskip",[...cineSkip]);
 /* turning off the slide on screen moves to the first one still ticked */
 const first=name===cineNow&&!e.target.checked&&cineOrder.find(n=>!cineSkip.has(n)&&cineReady(cineNamed(n)));
 first?cinePreset(first):cineArrows()};
/* the buttons are folded into one, out of the picture, until asked for; the choice is remembered */
function cineBar(open){$("cinetools").hidden=!open;$("cinemore").setAttribute("aria-expanded",open);$("cinemore").setAttribute("aria-label",open?"Hide the buttons":"Show the buttons");if(!open)$("cineopts").hidden=true}
cineBar(localStorage.getItem("cinebar")!=="shut");
$("cinemore").onclick=()=>{const open=$("cinetools").hidden;cineBar(open);try{localStorage.setItem("cinebar",open?"open":"shut")}catch(e){}cineWake()};
$("cineprev").onclick=$("cinenext").onclick=e=>{$("cineopts").hidden=true;cineStep(e.currentTarget.id==="cinenext"?1:-1);cineWake()};
/* The whole set-up as a file: the layout, the words, and the slides in order. A file from someone else is
   read field by field, and anything unexpected is left out. */
const cineSpot=r=>Array.isArray(r)&&r.length===4&&r.every(Number.isInteger)&&r[0]>=0&&r[1]>=0&&r[2]>0&&r[3]>0&&r[0]+r[2]<=COLS&&r[1]+r[3]<=ROWS;
const cineSay=m=>{$("cinemsg").textContent=m;$("cinemsg").hidden=!m};
function cineExport(){download(new Blob([JSON.stringify({app:"hiveutils-slides",on:cineSet.on,at:cineSet.at,titles:cineWords.titles,boxes:cineWords.boxes,order:cineOrder,skip:[...cineSkip]})],{type:"application/json"}),"my-slides.json");cineSay("Saved as my-slides.json")}
function cineImport(raw){let d;try{d=JSON.parse(raw)}catch(e){}
 if(!d||d.app!=="hiveutils-slides"||!d.at||!d.on||!CINEBLOCKS.every(id=>cineSpot(d.at[id])))return cineSay("That isn't a slides file.");
 cineLet();cineSet={on:Object.fromEntries(CINEPARTS.map(([id])=>[id,d.on[id]===true])),at:Object.fromEntries(CINEBLOCKS.map(id=>[id,d.at[id].slice()]))};
 cineWords={titles:Object.fromEntries(CINEBLOCKS.filter(id=>d.titles&&typeof d.titles[id]==="string").map(id=>[id,d.titles[id].slice(0,40)])),boxes:cineBoxes(d.boxes||cineOld(d.text))};
 const names=v=>Array.isArray(v)?v.filter(cineNamed):[];
 cineOrder=[...new Set([...names(d.order),...CINEPRESETS.map(p=>p[0])])];cineSkip=new Set(names(d.skip));cineNow="";
 cineKeep();cineStore("cinewords",cineWords);cineStore("cineorder",cineOrder);cineStore("cineskip",[...cineSkip]);
 cineClear();cineDraw();cineTexts();cineSets();cineSay("Layout imported.");cineWake()}
/* The slides as pictures. The stage is written out with its own styles, fonts and pictures embedded, so that the
   browser can draw it exactly as it shows it. */
let cineCss;
async function cineStyles(){if(cineCss)return cineCss;
 const all=[...document.styleSheets].flatMap(s=>[...s.cssRules]).map(r=>r.cssText),faces=all.filter(c=>c.startsWith("@font-face"));
 const fonts=await Promise.all(faces.map(async css=>{const url=/url\("?([^")]+)"?\)/.exec(css)?.[1];return url?css.replace(url,await(artCache[url]=artCache[url]||asData(url))):""}));
 return cineCss=fonts.concat(all.filter(c=>!c.startsWith("@font-face")).map(c=>c.replace(/url\((?!"?#)[^)]*\)/g,"none"))).join("\n")}
const cineEmbed=async url=>url.startsWith("data:")?url:await(artCache[url]=artCache[url]||asData(url));
async function cinePicture(back){const stage=$("cinestage").cloneNode(true),look=getComputedStyle($("cine"));
 stage.querySelectorAll(".cinesize,.cinename,.cinedel,.cinegrow,#cineland,#cinefrom,#cinegrid,[hidden]").forEach(e=>e.remove());
 stage.setAttribute("style","position:absolute;left:0;top:0;transform:none");
 await Promise.all([...stage.querySelectorAll("img,image")].map(async el=>{const at=el.localName==="img"?"src":"href",url=el.getAttribute(at);
  try{el.setAttribute(at,await cineEmbed(url))}catch(e){el.remove()}}));
 const wrap=document.createElement("div"),style=document.createElement("style"),defs=document.createElementNS(SVGNS,"svg");
 wrap.id="cine";wrap.setAttribute("style",`width:1600px;height:900px;margin:0;position:relative;overflow:hidden;background:none!important;font:${look.font};color:${look.color}`);
 style.textContent=await cineStyles()+"\n#cine::before{display:none}";defs.setAttribute("width","0");defs.setAttribute("height","0");defs.setAttribute("style","position:absolute");defs.append(faceDefs());
 wrap.append(style,defs,stage);
 const svg=`<svg xmlns="${SVGNS}" width="1920" height="1080" viewBox="0 0 1600 900"><foreignObject width="1600" height="900">${new XMLSerializer().serializeToString(wrap)}</foreignObject></svg>`;
 const art=await loadImage("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg));
 /* the fonts inside a picture can be a moment behind its "loaded" */
 await new Promise(r=>setTimeout(r,250));
 const cv=document.createElement("canvas"),g=cv.getContext("2d");cv.width=1920;cv.height=1080;
 const cover=Math.max(1920/back.width,1080/back.height);g.drawImage(back,(1920-back.width*cover)/2,(1080-back.height*cover)/2,back.width*cover,back.height*cover);
 g.fillStyle="rgba(8,13,18,.76)";g.fillRect(0,0,1920,1080);g.drawImage(art,0,0,1920,1080);
 return new Promise((res,rej)=>cv.toBlob(b=>b?res(b):rej(),"image/png"))}
/* every ticked slide in its order, after your own layout if you have made one */
async function cineSlides(){const button=$("cineslides"),was={set:JSON.stringify(cineSet),now:cineNow},own=localStorage.getItem("cinegrid2")?JSON.parse(was.set):null;
 let saved=null;try{saved=JSON.parse(localStorage.getItem("cinegrid2"))}catch(e){}
 const list=cineOrder.filter(name=>!cineSkip.has(name)&&cineReady(cineNamed(name)));if(saved&&own)list.unshift("");
 if(!list.length)return cineSay("Tick a slide first.");
 button.disabled=true;cineWake();
 try{const back=await loadImage("background.jpg?v=2");
  for(const[i,name]of list.entries()){if(!$("cine").open)return;cineSay(`Making picture ${i+1} of ${list.length}…`);
   if(name)cinePreset(name);else{cineLet();cineSet={on:{...own.on,...saved.on},at:{...own.at,...saved.at}};cineNow="";cineClear();cineDraw()}
   /* each is its own download, numbered in order; browsers drop ones that come too close together */
   download(await cinePicture(back),`${String(i+1).padStart(2,"0")} ${name||"My layout"}.png`);await new Promise(r=>setTimeout(r,400))}
  cineSay(list.length>1?`Saved ${list.length} pictures. If only one arrived, allow this site to download several files.`:"Saved one picture.")}
 catch(e){cineSay("This browser couldn't make the pictures. Try Chrome, Edge or Firefox.")}
 finally{button.disabled=false;if($("cine").open){cineSet=JSON.parse(was.set);cineNow=was.now;cineClear();cineDraw();cineArrows()}}}
$("cineslides").onclick=cineSlides;
$("cineexport").onclick=cineExport;
$("cineimport").onclick=()=>$("cinefile").click();
$("cinefile").onchange=async e=>{const f=e.target.files[0];e.target.value="";if(f)cineImport(f.size<1e5?await f.text():"")};
/* the choices close so the screen is clean for the picture */
$("cinesets").onclick=e=>{const b=e.target.closest("[data-preset]");if(!b)return;$("cineopts").hidden=true;cinePreset(b.dataset.preset);$("cine").focus();cineWake()};
/* a mouse drags a row from anywhere on it; a finger uses the grip, so the panel can still be scrolled */
let cineRow=null;
$("cinesets").addEventListener("pointerdown",e=>{const row=e.target.closest("#cinesets>div");if(!row||e.button!==0||e.target.closest("input")||(e.pointerType==="touch"&&!e.target.closest(".grip")))return;e.preventDefault();cineRow={row,y:e.clientY,on:false}});
addEventListener("pointermove",e=>{const d=cineRow;if(!d)return;if(!d.on){if(Math.abs(e.clientY-d.y)<6)return;d.on=true;d.row.classList.add("held")}
 const rows=$("cinesets"),next=[...rows.children].filter(r=>r!==d.row).find(r=>{const b=r.getBoundingClientRect();return e.clientY<b.top+b.height/2})||null;
 if(d.row.nextElementSibling!==next)rows.insertBefore(d.row,next)},true);
addEventListener("pointerup",()=>{const d=cineRow;cineRow=null;if(!d||!d.on)return;
 cineOrder=[...$("cinesets").children].map(r=>r.dataset.name);cineStore("cineorder",cineOrder);cineSets();cineWake();
 /* the press that began the drag must not also pick the slide */
 const eat=c=>{c.stopPropagation();c.preventDefault()};addEventListener("click",eat,{capture:true,once:true});setTimeout(()=>removeEventListener("click",eat,true),60)},true);
addEventListener("pointercancel",()=>{if(cineRow){cineRow=null;cineSets()}},true);
$("cine").addEventListener("keydown",e=>{const by={ArrowRight:1,ArrowLeft:-1}[e.key];if(by&&!cineEdit&&!e.target.closest("#cineopts")){e.preventDefault();e.stopPropagation();cineStep(by)}});
$("cinereset").onclick=()=>{cineSet={...cineDefault(),on:cineSet.on};cineClear();cineDraw();cineKeep()};
/* Moving things. Drag a piece, or click it and click again where it should go: the compartments show, and nothing
   moves until it is put down. Over another piece the two swap. The corner changes a piece's size. */
let cineMove=null,cineEdit=null,cineHeld=null;
/* text boxes are a layer of their own over the pieces, free of the grid */
function cineTexts(){const stage=$("cinestage");stage.querySelectorAll(".cinetext").forEach(e=>e.remove());
 cineWords.boxes.forEach((b,i)=>stage.insertAdjacentHTML("beforeend",`<div class="cinetext" data-box="${i}" style="left:${b.x}px;top:${b.y}px;font-size:${b.s}px"><p>${esc(b.text)}</p><button type="button" class="cinedel" aria-label="Remove this text">&#10005;</button><i class="cinegrow"></i></div>`))}
const cineSaveWords=()=>cineStore("cinewords",cineWords);
const cinePoint=e=>{const r=$("cinestage").getBoundingClientRect();return[(e.clientX-r.left)/cineScale,(e.clientY-r.top)/cineScale]};
$("cineaddtext").onclick=()=>{if(cineWords.boxes.length>=20)return;$("cineopts").hidden=true;const n=cineWords.boxes.length%6;
 cineWords.boxes.push({x:800+n*30,y:450+n*60,s:52,text:""});cineTexts();cineType($("cinestage").querySelector(`[data-box="${cineWords.boxes.length-1}"] p`))};
let cineDrag=null;
function cineTextDown(e,el){const i=+el.dataset.box,b=cineWords.boxes[i];
 if(e.target.closest(".cinedel")){cineWords.boxes.splice(i,1);cineSaveWords();cineTexts();return}
 const[px,py]=cinePoint(e);cineDrag={el,b,px,py,x:b.x,y:b.y,s:b.s,grow:!!e.target.closest(".cinegrow"),moved:false};
 try{$("cinestage").setPointerCapture(e.pointerId)}catch(err){}}
function cineTextMove(e){const d=cineDrag,[px,py]=cinePoint(e);if(!d.moved&&Math.hypot(px-d.px,py-d.py)<6)return;d.moved=true;
 if(d.grow){d.b.s=Math.max(14,Math.min(200,d.s*Math.hypot(px-d.x,py-d.y)/Math.max(20,Math.hypot(d.px-d.x,d.py-d.y))));d.el.style.fontSize=d.b.s+"px"}
 else{d.b.x=Math.max(0,Math.min(1600,d.x+px-d.px));d.b.y=Math.max(0,Math.min(900,d.y+py-d.py));d.el.style.left=d.b.x+"px";d.el.style.top=d.b.y+"px"}}
function cineTextUp(){const d=cineDrag;cineDrag=null;if(d.moved)cineSaveWords();else if(!d.grow)cineType(d.el.querySelector("p"));cineWake()}
/* Click a title or a text box to write in it, right where it is. */
function cineType(el){const box=el.closest("[data-box]");cineEdit=el;el.contentEditable="plaintext-only";
 el.focus();getSelection().selectAllChildren(el);cineWake();
 el.onblur=()=>cineTyped(true);
 el.onkeydown=e=>{e.stopPropagation();if(e.key==="Escape"){e.preventDefault();cineTyped(false)}else if(e.key==="Enter"&&!(box&&e.shiftKey)){e.preventDefault();cineTyped(true)}}}
function cineTyped(keep){const el=cineEdit;if(!el)return;cineEdit=null;el.onblur=el.onkeydown=null;el.contentEditable="false";const box=el.closest("[data-box]");
 if(box){const i=+box.dataset.box,b=cineWords.boxes[i];if(keep)b.text=el.innerText.trim().slice(0,300);
  /* a box with nothing in it goes away */
  if(!b.text)cineWords.boxes.splice(i,1);cineSaveWords();cineTexts()}
 else{const id=el.closest("[data-part]").dataset.part;if(keep){const v=el.innerText.trim().slice(0,40);if(v)cineWords.titles[id]=v;else delete cineWords.titles[id];cineSaveWords()}
  if(cineMade[id])cineMade[id].key=""}
 if($("cine").open){cineDraw();$("cine").focus();cineWake()}}
const cineCell=e=>{const r=$("cinestage").getBoundingClientRect();return[Math.max(0,Math.min(COLS-1,Math.floor(((e.clientX-r.left)/cineScale-30)/PX))),Math.max(0,Math.min(ROWS-1,Math.floor(((e.clientY-r.top)/cineScale-20)/PY)))]};
/* where the piece would end up, and what else that changes */
function cineAim(e){const m=cineMove,[cx,cy]=cineCell(e),[x,y,w,h]=m.from,others=Object.keys(cineMade).filter(id=>id!==m.id);
 if(m.size){const rect=[x,y,Math.max(1,cx-x+1),Math.max(1,cy-y+1)];
  return{rect,bad:others.some(id=>crosses(rect,cineSet.at[id]))}}
 const over=others.find(id=>{const r=cineSet.at[id];return crosses([cx,cy,1,1],r)});
 if(over)return{rect:cineSet.at[over],swap:over};
 const rect=[Math.max(0,Math.min(COLS-w,cx-m.grab[0])),Math.max(0,Math.min(ROWS-h,cy-m.grab[1])),w,h];
 return{rect,bad:others.some(id=>crosses(rect,cineSet.at[id]))}}
function cineShow(to){const m=cineMove,box=$("cineland"),name=id=>CINEPARTS.find(p=>p[0]===id)[1];m.to=to;
 box.hidden=false;box.classList.toggle("bad",!!to.bad);Object.assign(box.style,cineBox(to.rect));
 box.textContent=to.bad?"No room here":to.swap?"Swap with "+name(to.swap):m.size?to.rect[2]+" × "+to.rect[3]:"Drop here"}
function cinePick(e,el,size){const id=el.dataset.part,from=cineSet.at[id].slice(),[cx,cy]=cineCell(e);
 cineMove={id,from,size,x:e.clientX,y:e.clientY,dragged:false,grab:[Math.max(0,Math.min(from[2]-1,cx-from[0])),Math.max(0,Math.min(from[3]-1,cy-from[1]))]};
 el.classList.add("lifted");$("cinestage").classList.add("arranging");
 if(!size){$("cinefrom").hidden=false;Object.assign($("cinefrom").style,cineBox(from))}
 cineShow(cineAim(e));cineWake()}
/* the piece itself is carried: the browser keeps it as a picture and only slides it, so nothing is redrawn */
function cineFollow(e){const m=cineMove;if(!m.size)cineMade[m.id].el.style.transform=`translate(${(e.clientX-m.x)/cineScale}px,${(e.clientY-m.y)/cineScale}px)`}
function cineLet(){const m=cineMove,el=m&&cineMade[m.id]?.el;cineMove=null;$("cineland").hidden=$("cinefrom").hidden=true;$("cinestage").classList.remove("arranging");if(el){el.classList.remove("lifted");el.style.transform=""}return m}
function cinePut(){const m=cineMove,to=m&&m.to;if(!to)return;cineLet();
 if(!to.bad){if(to.swap){const was=cineSet.at[m.id];cineSet.at[m.id]=cineSet.at[to.swap];cineSet.at[to.swap]=was}else cineSet.at[m.id]=to.rect;cineDraw();cineKeep()}
 cineWake()}
$("cinestage").addEventListener("pointerdown",e=>{e.stopPropagation();if(e.button!==0)return;
 /* a press elsewhere finishes the typing and does nothing more */
 if(cineEdit){if(cineEdit.contains(e.target))return;e.preventDefault();return cineTyped(true)}
 e.preventDefault();
 if(cineMove){cineShow(cineAim(e));return cinePut()}
 const text=e.target.closest(".cinetext");if(text){$("cineopts").hidden=true;return cineTextDown(e,text)}
 const el=e.target.closest("[data-part]");if(!el)return;$("cineopts").hidden=true;
 /* on writing: a click types in it, a drag still moves the piece */
 const words=e.target.closest("h3");if(words)cineHeld={el,words,clientX:e.clientX,clientY:e.clientY};else cinePick(e,el,!!e.target.closest(".cinesize"));
 try{$("cinestage").setPointerCapture(e.pointerId)}catch(err){}});
$("cinestage").addEventListener("pointermove",e=>{e.stopPropagation();cineWake();
 if(cineDrag)return cineTextMove(e);
 const held=cineHeld;if(held&&Math.hypot(e.clientX-held.clientX,e.clientY-held.clientY)>8){cineHeld=null;cinePick(held,held.el,false)}
 const m=cineMove;if(!m)return;
 if(Math.hypot(e.clientX-m.x,e.clientY-m.y)>8)m.dragged=true;
 cineFollow(e);
 const to=cineAim(e);if(to.swap!==m.to.swap||to.bad!==m.to.bad||to.rect.join()!==m.to.rect.join())cineShow(to)});
/* let go after dragging puts it down; let go after a plain click keeps hold of it until the next click */
$("cinestage").addEventListener("pointerup",e=>{e.stopPropagation();if(cineDrag)return cineTextUp();const held=cineHeld;cineHeld=null;if(held)return cineType(held.words);if(cineMove&&cineMove.dragged)cinePut()});
$("cinestage").addEventListener("pointercancel",()=>{cineHeld=cineDrag=null;cineLet()});
$("cine").addEventListener("cancel",e=>{if(cineEdit){e.preventDefault();return cineTyped(false)}if(cineMove){e.preventDefault();cineLet();cineWake()}});
$("cine").addEventListener("pointermove",cineWake);$("cine").addEventListener("pointerdown",cineWake);
/* the browser can report a close late, after the view has been opened again */
$("cine").addEventListener("close",()=>{if($("cine").open)return;cineLet();document.body.classList.remove("cineon");cineClear()});
addEventListener("resize",cineFit);
/* the same two things, one press from the main screen */
$("quickcine").onclick=()=>hive.some(Boolean)?showCine():toast("Add some bees first");
$("quickpic").onclick=()=>hive.some(Boolean)?$("picture").click():toast("Add some bees first");
