/* Import and export: one short text code holds the whole hive. */
const extra=h=>{const o={};["lv","mv","ev","ex","alt"].forEach(k=>{if(h[k])o[k]=h[k]});return Object.keys(o).length?"!"+encodeURIComponent(JSON.stringify(o)):""};
const encode=()=>"HIVE1:"+hive.map(h=>h?h.bee+(h.g?"*":"")+(h.m?"/"+h.m:"")+(h.q?"~"+h.q:"")+extra(h):"").join(",")+(writeAmulets()?"|"+writeDecor()+"|"+writeAmulets():writeDecor()?"|"+writeDecor():"");
/* Anything in a code can come from a stranger's link, so only known names and short text get through. */
function checked(o,nested){if(!o||!Object.hasOwn(RARITY,o.bee)||(o.m&&!Object.hasOwn(MUT,o.m))||(o.q&&!Object.hasOwn(EQUIP,o.q)))throw 0;
 const b={bee:o.bee,g:!!o.g,m:o.m||"",q:o.q||""},text=v=>String(v).slice(0,12);
 if(Number.isInteger(o.lv)&&o.lv>=1&&o.lv<=25)b.lv=o.lv;
 if(o.mv&&b.m)b.mv=text(o.mv);
 if(o.ev&&b.q){const ev={};for(const[i,v]of Object.entries(o.ev))if((ROLLS[b.q]||[])[i])ev[i]=text(v);if(Object.keys(ev).length)b.ev=ev}
 if(Array.isArray(o.ex)&&b.q){const ex=(ROLLS[b.q]||[]).filter(([k,n,r])=>k==="A"&&r==="wax"&&o.ex.includes(n)).map(r=>r[1]);if(ex.length)b.ex=ex}
 if(o.alt&&!nested)b.alt=checked(o.alt,true);
 return b}
function decode(text){let t=text.trim();const at=t.indexOf("#h=");if(at>=0)t=decodeURIComponent(t.slice(at+3));
 if(!t.startsWith("HIVE1:"))throw"That isn't a hive code. It should start with HIVE1:";
 const[cells,look,worn]=t.slice(6).split("|"),q=cells.split(",");if(q.length!==50)throw"This code is incomplete. Copy the whole thing and try again.";
 const seen={},out=q.map((s,k)=>{if(!s)return null;let b;
  try{const cut=s.indexOf("!"),base=cut<0?s:s.slice(0,cut),more=cut<0?{}:JSON.parse(decodeURIComponent(s.slice(cut+1)));
   const[y,q=""]=base.split("~"),[x,m=""]=y.split("/"),g=x.endsWith("*");b=checked({...more,bee:g?x.slice(0,-1):x,g,m,q})}
  catch(e){throw`Slot ${k+1} has a bee, mutation or beequip that doesn't exist.`}
  if(RARITY[b.bee]==="Event"){if(seen[b.bee])throw`${b.bee} is an event bee, so the hive can only hold one.`;seen[b.bee]=1}return b});if(look)out.decor=readDecor(look);if(worn)out.amulets=readAmulets(worn);return out}
function share(mode){drop();panels();draw();const d=$("share"),out=mode==="export";$("sharetitle").textContent=out?"Share hive":"Import a hive";
 $("sharetext").textContent=out?"Send it to someone, or keep it to open again later.":"Paste a hive code, or choose a file you exported. This replaces your current hive, and Undo brings it back.";
 d.dataset.mode=mode;$("code").value=out?encode():"";$("linkbox").value=out?link():"";$("code").readOnly=out;$("shareerr").textContent="";d.classList.remove("showcode");d.showModal();d.focus()}
const link=()=>location.origin+location.pathname+"#h="+encodeURIComponent(encode());
$("pvok").onclick=()=>$("preview").close();
$("export").onclick=()=>{if(!hive.some(Boolean))return toast("Add some bees first, then share");share("export")};$("back").onclick=()=>{$("share").close();$("myhives").click()};
/* Both windows close from the corner button, Escape, or a press that starts and ends on the darkened page around them. */
document.querySelectorAll("dialog").forEach(d=>{const outside=e=>{const r=d.getBoundingClientRect();return e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)};let from=false;
 if(d.id!=="tour"){d.addEventListener("pointerdown",e=>from=outside(e));d.addEventListener("click",e=>{if(from&&outside(e))d.close()})}d.querySelector(".xbtn").onclick=()=>d.close()});
$("import").onclick=()=>{$("hives").close();share("import")};
function copy(text,done,c=$("code")){const ok=()=>{$("share").close();toast(done)},manual=()=>{$("share").classList.add("showcode");c.value=text;c.select();if(document.execCommand("copy"))ok();else $("shareerr").textContent="Couldn't copy automatically. Press Ctrl+C or Cmd+C."};
 navigator.clipboard?navigator.clipboard.writeText(text).then(ok,manual):manual()}
$("copy").onclick=()=>copy(encode(),"Code copied");
$("copylink").onclick=()=>copy(link(),"Link copied",$("linkbox"));
/* A picture can't load anything from elsewhere while it is drawn, so every icon is embedded first. */
const asData=url=>fetch(url,{referrerPolicy:"no-referrer"}).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>new Promise(res=>{const f=new FileReader();f.onload=()=>res(f.result);f.readAsDataURL(b)}));
const SVGNS="http://www.w3.org/2000/svg";
/* the colour filters and clips the bee faces refer to */
function faceDefs(){const defs=document.createElementNS(SVGNS,"defs");document.querySelectorAll("filter[id^=t-],clipPath[id^=c-]").forEach(f=>{if(!f.closest("[data-copy]"))defs.appendChild(f.cloneNode(true))});return defs}
/* a copy of the board that looks right away from the page's styles */
function boardCopy(){const board=$("board"),svg=board.cloneNode(true),live=board.querySelectorAll(".empty,.num");svg.removeAttribute("id");svg.querySelectorAll(".stkx,.fx").forEach(e=>e.remove());
 svg.querySelectorAll(".empty,.num").forEach((el,i)=>{const c=getComputedStyle(live[i]);for(const p of["fill","stroke","stroke-width","font-size","font-weight"])el.setAttribute(p,c.getPropertyValue(p))});return svg}
/* an SVG as a picture for the canvas, with everything it shows embedded */
const artCache={};
async function svgImage(svg,width,height){svg.setAttribute("xmlns",SVGNS);svg.setAttribute("width",width);svg.setAttribute("height",height);svg.setAttribute("font-family","Fredoka,Nunito,Segoe UI,sans-serif");svg.prepend(faceDefs());
 await Promise.all([...svg.querySelectorAll("image")].map(async el=>{const url=el.getAttribute("href");
  try{el.setAttribute("href",await(artCache[url]=artCache[url]||asData(url)))}
  catch(e){delete artCache[url];const w=+el.getAttribute("width"),t=document.createElementNS(SVGNS,"text");Object.entries({x:+el.getAttribute("x")+w/2,y:+el.getAttribute("y")+w*.68,"text-anchor":"middle","font-size":w*.45,"font-weight":800,fill:"#1b2a35"}).forEach(([k,v])=>t.setAttribute(k,v));t.textContent=el.dataset.q?initials(el.dataset.q):"";el.replaceWith(t)}}));
 const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:"image/svg+xml"}));
 try{return await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url})}finally{URL.revokeObjectURL(url)}}
const markupSvg=html=>{const d=document.createElement("div");d.innerHTML=html;return d.firstElementChild};
const loadImage=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src});
/* each kind of bee on the hive, the most common first */
const beeKinds=()=>Object.entries(hive.filter(Boolean).reduce((o,b)=>{const x=o[b.bee]||(o[b.bee]={n:0,g:false});x.n++;x.g=x.g||b.g;return o},{})).sort((a,b)=>b[1].n-a[1].n||a[0].localeCompare(b[0]));
async function picture(){const vb=$("board").viewBox.baseVal;
 const art=await svgImage(boardCopy(),vb.width*3,vb.height*3),logo=await loadImage(document.querySelector(".brand img").src),ams=await Promise.all(amWorn().map(k=>loadImage(amPic(k))));
 const combos=new Map(),bees=new Map();
 for(const m of ACT)if(!combos.has(m.i)){const s=markupSvg(shape(m.i)),[,,w,h]=s.getAttribute("viewBox").split(" ").map(Number);combos.set(m.i,await svgImage(s,w*2,h*2))}
 for(const[name,k]of beeKinds())bees.set(name,await svgImage(markupSvg(`<svg viewBox="-30 -28 60 56">${face(name,0,0,27,k.g)}</svg>`),120,112));
 await Promise.all(["600 30px Fredoka","700 15px Nunito"].map(f=>document.fonts.load(f)));
 return drawCard(art,logo,ams,vb.width/vb.height,{combos,bees})}
/* The saved picture is a card: a title bar with the totals, the hive, and beside it the combos and amulets on it. */
function drawCard(art,logo,ams,ratio,icons){const bees=hive.filter(Boolean),PAD=16,HEAD=92,FOOT=40,HW=430,HH=HW/ratio,SIDE=340,ROW=58,
 combos=ACT.map(m=>m.i),amH=ams.length?44+Math.ceil(ams.length/4)*74:0,kinds=beeKinds(),
 beeH=kinds.length?48+Math.ceil(kinds.length/5)*56:0,side=44+Math.max(combos.length,1)*ROW+(beeH?beeH+PAD:0)+(amH?amH+PAD:0),
 body=Math.max(HH+20,side),W=PAD*3+HW+20+SIDE,H=HEAD+PAD+body+PAD+FOOT,cv=document.createElement("canvas"),g=cv.getContext("2d");
 cv.width=W*2;cv.height=H*2;g.scale(2,2);
 const box=(x,y,w,h,r,fill,line,thick=3)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();if(line){g.lineWidth=thick;g.strokeStyle=line;g.stroke()}};
 const font=(size,heavy)=>`${heavy?600:700} ${size}px ${heavy?"Fredoka":"Nunito"},"Segoe UI",sans-serif`;
 /* text that is too long loses its end and gets dots */
 const text=(t,x,y,size,heavy,fill,align="left",max=1e4)=>{g.font=font(size,heavy);g.fillStyle=fill;g.textAlign=align;g.textBaseline="middle";
  if(g.measureText(t).width>max){while(t.length>1&&g.measureText(t+"…").width>max)t=t.slice(0,-1);t+="…"}g.fillText(t,x,y);return g.measureText(t).width};
 box(0,0,W,H,0,"#2f4152");
 box(0,0,W,HEAD,0,"#ffc21a");box(0,HEAD-5,W,5,0,"#1b2a35");
 g.drawImage(logo,PAD,15,58,58);text("HiveUtils",PAD+70,34,32,true,"#1b2a35");text("Bee Swarm Simulator hive",PAD+71,62,14,false,"#1b2a35");
 /* totals, right to left */
 let x=W-PAD;const chip=(value,label,fill)=>{g.font=font(22,true);const a=g.measureText(value).width;g.font=font(11,false);const w=Math.max(a,g.measureText(label).width)+22;x-=w;
  box(x,18,w,52,9,fill,"#1b2a35",2);text(value,x+w/2,36,22,true,"#fff","center");text(label,x+w/2,58,11,false,"#fff","center");x-=8};
 const count=list=>bees.filter(b=>list.includes(b.bee)).length,red=count(RED),blue=count(BLUE);
 chip(String(bees.length-red-blue),"colourless","#64707c");chip(String(blue),"blue","#2569a8");chip(String(red),"red","#c2371f");chip(String(bees.filter(b=>b.g).length),"gifted","#2f4152");chip(`${bees.length}/${owned}`,"bees","#1b2a35");
 /* the hive on its honey background */
 const top=HEAD+PAD;box(PAD,top,HW+20,body,12,"#f5bb33","#1b2a35");g.drawImage(art,PAD+10,top+(body-HH)/2,HW,HH);
 const sx=PAD*2+HW+20,heading=(t,y,h,fill,n)=>{box(sx,y,SIDE,h,12,"#e9edf1","#1b2a35");box(sx,y,SIDE,34,[12,12,0,0],fill,"#1b2a35");text(t,sx+12,y+18,16,true,"#fff");if(n!==undefined)text(String(n),sx+SIDE-12,y+18,16,true,"#fff","right")};
 const comboH=body-(amH?amH+PAD:0)-(beeH?beeH+PAD:0);heading("Combos",top,comboH,"#2f4152",combos.length);
 if(!combos.length)text("No combos yet",sx+SIDE/2,top+66,14,false,"#4a5864","center");
 /* a picture fitted inside a space, keeping its shape */
 const fit=(img,x,y,w,h)=>{const s=Math.min(w/img.width,h/img.height);g.drawImage(img,x+(w-img.width*s)/2,y+(h-img.height*s)/2,img.width*s,img.height*s)};
 combos.forEach((i,k)=>{const y=top+42+k*ROW,c=LIST[i];box(sx+8,y,SIDE-16,ROW-6,8,"#fff","#9da5ae",2);box(sx+8,y,8,ROW-6,[8,0,0,8],hue(i));
  fit(icons.combos.get(i),sx+20,y+4,54,ROW-14);text(c.name,sx+84,y+17,15,true,"#1b2a35","left",SIDE-102);text(c.fx,sx+84,y+36,11.5,false,"#4a5864","left",SIDE-102)});
 if(beeH){const y=top+comboH+PAD;heading("Bees",y,beeH,"#2f4152",kinds.length);
  const cell=(SIDE-16)/5;kinds.forEach(([name,x],k)=>{const bx=sx+8+(k%5)*cell,by=y+40+Math.floor(k/5)*56;fit(icons.bees.get(name),bx+(cell-48)/2,by,48,45);
   g.font=font(12,true);const w=g.measureText("×"+x.n).width+10;box(bx+cell-w-3,by+33,w,17,8,"#1b2a35","#fff",1.5);text("×"+x.n,bx+cell-3-w/2,by+42,12,true,"#fff","center")})}
 if(amH){const y=top+comboH+PAD+(beeH?beeH+PAD:0);heading("Amulets",y,amH,"#2f4152",ams.length);
  ams.forEach((pic,k)=>{const cx=sx+14+(k%4)*78,cy=y+44+Math.floor(k/4)*74;box(cx,cy,68,66,10,"#fff","#9da5ae",2);g.drawImage(pic,cx+8,cy+7,52,52)})}
 box(0,H-FOOT,W,FOOT,0,"#1b2a35");text("hiveutils.github.io",W/2,H-FOOT/2+1,19,true,"#fff","center");
 return new Promise(res=>cv.toBlob(res,"image/png"))}
const download=(blob,name)=>{const l=document.createElement("a");l.href=URL.createObjectURL(blob);l.download=name;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),1000)};
/* a picture is shown first; it is only downloaded when you ask */
let pvBlob,pvName;
function showPicture(b,name,what){$("pvsave").textContent="Download";pvBlob=b;pvName=name;const pv=$("pvimg");if(pv.src.startsWith("blob:"))URL.revokeObjectURL(pv.src);pv.src=URL.createObjectURL(b);pv.alt=what;$("pvfile").textContent=name;$("preview").showModal();$("preview").focus()}
$("pvsave").onclick=()=>{download(pvBlob,pvName);$("pvsave").textContent="Downloaded ✓"};
$("picture").onclick=()=>{hi=null;draw();picture().then(b=>{showPicture(b,"my-hive.png","Your hive picture")},()=>$("shareerr").textContent="Couldn't make the picture in this browser.")};
/* Named hives, kept in this browser. */
const saves=()=>{try{const v=JSON.parse(localStorage.getItem("saves"));return Array.isArray(v)?v.filter(x=>x&&typeof x.name==="string"&&typeof x.code==="string"):[]}catch(e){return[]}};
const keep=list=>{try{localStorage.setItem("saves",JSON.stringify(list));return true}catch(e){toast("This browser won't let the site save");return false}};
function hiveList(){$("hivelist").innerHTML=saves().map((x,i)=>`<li><span><b>${esc(x.name)}</b><small>${x.code.slice(6).split("|")[0].split(",").filter(Boolean).length} bees</small></span><button data-load="${i}">Load</button><button data-del="${i}" class="danger">Delete</button></li>`).join("")||`<li class="none">No saved hives yet.</li>`}
$("myhives").onclick=()=>{drop();panels();draw();hiveList();$("hivename").value="";$("hives").showModal();$("hives").focus()};
$("savehive").onclick=()=>{if(!hive.some(Boolean))return $("hivename").placeholder="The hive is empty";const list=saves(),name=$("hivename").value.trim()||"Hive "+(list.length+1),i=list.findIndex(x=>x.name===name),item={name,code:encode()};
 if(i<0)list.push(item);else list[i]=item;if(keep(list)){$("hivename").value="";hiveList()}};
$("hivename").onkeydown=e=>{if(e.key==="Enter")$("savehive").click()};
$("hivelist").onclick=e=>{const b=e.target.closest("button");if(!b)return;const list=saves(),d=b.dataset;
 if(d.del!==undefined){if(b.textContent!=="Sure?")return b.textContent="Sure?";list.splice(+d.del,1);if(keep(list))hiveList();return}
 const x=list[+d.load];let next;try{next=decode(x.code)}catch(err){$("hives").close();return toast("That saved hive is damaged")}
 const load=()=>{snap();hive=next;useDecor(next);useAmulets(next);$("hives").close();panels();all();toast(`Loaded ${esc(x.name)}. Undo goes back`)};
 if(!hive.some(Boolean))return load();ask(`Load ${x.name}?`,"It replaces the hive you have now. Undo brings the bees back.","Load hive",load)};
$("save").onclick=()=>{const l=document.createElement("a");l.href=URL.createObjectURL(new Blob([encode()],{type:"text/plain"}));l.download="my-hive.txt";l.click();setTimeout(()=>URL.revokeObjectURL(l.href),1000)};
$("file").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{$("code").value=t;$("shareerr").textContent=""});e.target.value=""};
$("pickfile").onclick=()=>$("file").click();
$("apply").onclick=()=>{let next;try{next=decode($("code").value)}catch(err){$("shareerr").textContent=err;return}snap();hive=next;useDecor(next);useAmulets(next);$("share").close();panels();all();toast("Hive imported")};
/* Anything that wipes work asks first. */
let askDo;
function ask(title,text,yes,fn){$("asktitle").textContent=title;$("asktext").textContent=text;$("askyes").textContent=yes;askDo=fn;$("ask").showModal()}
$("askno").onclick=()=>$("ask").close();$("askyes").onclick=()=>{$("ask").close();askDo()};
$("clear").onclick=()=>{drop();if(!hive.some(Boolean))return toast("The hive is already empty");const n=hive.filter(Boolean).length;
 ask("Clear the hive?",`This removes ${n===1?"your 1 bee":`all ${n} bees`}. Undo brings them back.`,"Clear hive",()=>{snap();hive=Array(50).fill(null);panels();all();toast("Cleared. Undo brings it back")})};
$("undo").onclick=()=>step(past,future);$("redo").onclick=()=>step(future,past);
addEventListener("keydown",e=>{const k=e.key.toLowerCase();if($("share").open||$("hives").open||$("amdlg").open||$("preview").open||$("tour").open||$("ask").open||$("cine").open||$("scan").open||$("home").open||(e.target.matches("input,select,textarea")&&k!=="escape"))return;
 if(k==="escape"){sheet();drop();panels();draw()}
 if((k==="delete"||k==="backspace")&&sel&&hive[sel-1]){e.preventDefault();remove([sel])}
 if((e.ctrlKey||e.metaKey)&&(k==="z"||k==="y")){e.preventDefault();$(k==="y"||e.shiftKey?"redo":"undo").click()}});
addEventListener("resize",()=>{if(sel&&!$("menu").contains(document.activeElement))menu()});
try{const s=JSON.parse(localStorage.getItem("hive"));if(Array.isArray(s)&&s.length===50)hive=s}catch(e){}
/* Opening a shared link puts that hive on the board; Undo brings your own back. */
function fromLink(){if(!location.hash.startsWith("#h="))return;
 try{const next=decode(location.href);snap();hive=next;useDecor(next);useAmulets(next);toast("Opened a shared hive. Undo brings yours back")}catch(e){toast("That link doesn't hold a valid hive")}
 history.replaceState(null,"",location.pathname+location.search)}
addEventListener("hashchange",()=>{fromLink();drop();panels();all()});
fromLink();applyFolds();panels();all();

