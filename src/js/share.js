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
/* the logo is the tab icon, so there is one copy of it */
const LOGO=document.querySelector('link[rel=icon][type="image/svg+xml"]').href;
/* each kind of bee on the hive, the most common first */
const beeKinds=()=>Object.entries(hive.filter(Boolean).reduce((o,b)=>{const x=o[b.bee]||(o[b.bee]={n:0,g:false});x.n++;x.g=x.g||b.g;return o},{})).sort((a,b)=>b[1].n-a[1].n||a[0].localeCompare(b[0]));
async function picture(){const vb=$("board").viewBox.baseVal;
 const art=await svgImage(boardCopy(),vb.width*3,vb.height*3),logo=await loadImage(LOGO),ams=await Promise.all(amWorn().map(k=>loadImage(amPic(k))));
 const combos=new Map(),bees=new Map();
 for(const m of ACT)if(!combos.has(m.i)){const s=markupSvg(shape(m.i)),[,,w,h]=s.getAttribute("viewBox").split(" ").map(Number);combos.set(m.i,await svgImage(s,w*2,h*2))}
 for(const[name,k]of beeKinds())bees.set(name,await svgImage(markupSvg(`<svg viewBox="-30 -28 60 56">${face(name,0,0,27,k.g)}</svg>`),120,112));
 await Promise.all(["600 30px Fredoka","700 15px Nunito"].map(f=>document.fonts.load(f)));
 return drawCard(art,logo,ams,vb.width/vb.height,{combos,bees},await loadImage("background.jpg?v=2"))}
/* The saved picture is laid out like a screenshot from the game: the hive on the dimmed background, and the combos,
   bees and amulets lettered straight onto it. No boxes. */
function drawCard(art,logo,ams,ratio,icons,back){const PAD=30,HW=430,HH=HW/ratio,SIDE=440,ROW=82,GAP=34,HEAD=58,cv=document.createElement("canvas"),g=cv.getContext("2d"),
 font=(size,heavy)=>`${heavy?600:700} ${size}px ${heavy?"Fredoka":"Nunito"},"Segoe UI",sans-serif`,
 /* an effect runs over two lines at most */
 lines=(t,size,max)=>{g.font=font(size,false);const words=t.split(" "),out=[""];for(const w of words){const next=(out[out.length-1]+" "+w).trim();if(g.measureText(next).width<=max||!out[out.length-1])out[out.length-1]=next;else out.push(w)}return out.length>2?[out[0],out.slice(1).join(" ")]:out},
 /* each effect starts a new line, and a combo with many of them gets a taller row */
 combos=ACT.map(m=>{const fx=LIST[m.i].fx.split("; ").flatMap(f=>lines(f,14,SIDE-84));return{i:m.i,fx,h:Math.max(ROW,46+fx.length*18)}}),kinds=beeKinds(),worn=amWorn(),
 comboH=HEAD+(combos.reduce((a,c)=>a+c.h,0)||ROW),beeH=kinds.length?HEAD+Math.ceil(kinds.length/5)*66:0,amH=ams.length?HEAD+Math.ceil(ams.length/2)*58:0,
 side=comboH+(beeH?GAP+beeH:0)+(amH?GAP+amH:0),body=Math.max(HH,side),W=PAD*2+HW+40+SIDE,H=PAD*2+body+30;
 cv.width=W*2;cv.height=H*2;g.scale(2,2);
 const cover=Math.max(W/back.width,H/back.height);g.filter="blur(5px)";g.drawImage(back,(W-back.width*cover)/2-8,(H-back.height*cover)/2-8,back.width*cover+16,back.height*cover+16);g.filter="none";
 g.fillStyle="rgba(8,13,18,.74)";g.fillRect(0,0,W,H);
 /* outlined lettering; text that is too long loses its end and gets dots */
 const text=(t,x,y,size,heavy,fill,align="left",max=1e4)=>{g.font=font(size,heavy);g.textAlign=align;g.textBaseline="middle";g.lineJoin="round";
  if(g.measureText(t).width>max){while(t.length>1&&g.measureText(t+"…").width>max)t=t.slice(0,-1);t+="…"}
  g.lineWidth=Math.max(3,size*.18);g.strokeStyle="#0c1217";g.strokeText(t,x,y);g.fillStyle=fill;g.fillText(t,x,y);return g.measureText(t).width};
 const fit=(img,x,y,w,h)=>{const s=Math.min(w/img.width,h/img.height);g.drawImage(img,x+(w-img.width*s)/2,y+(h-img.height*s)/2,img.width*s,img.height*s)};
 g.drawImage(art,PAD,PAD+(body-HH)/2,HW,HH);
 const x=PAD+HW+40,head=(t,y)=>text(t,x,y+22,38,true,"#ffc21a");let y=PAD;
 head("Combos",y);if(!combos.length)text("None yet",x,y+HEAD+20,18,false,"#fff");
 let top=y+HEAD;combos.forEach(({i,fx,h})=>{const c=LIST[i];fit(icons.combos.get(i),x,top,68,68);text(c.name,x+84,top+14,22,true,"#fff","left",SIDE-84);
  fx.forEach((l,n)=>text(l,x+84,top+39+n*18,14,false,"#e6eef5","left",SIDE-84));top+=h});
 y+=comboH+GAP;
 if(beeH){head("Bees",y);const cell=SIDE/5;kinds.forEach(([name,n],k)=>{const bx=x+(k%5)*cell,by=y+HEAD+Math.floor(k/5)*66;fit(icons.bees.get(name),bx,by,56,52);text("×"+n.n,bx+56,by+44,17,true,"#fff","center")});y+=beeH+GAP}
 if(amH){head("Amulets",y);ams.forEach((pic,k)=>{const cx=x+(k%2)*(SIDE/2),cy=y+HEAD+Math.floor(k/2)*58;g.drawImage(pic,cx,cy,48,48);
  const words=AMU[worn[k]].name.replace(/ Amulet$/,"");text(words,cx+58,cy+25,18,true,"#fff","left",SIDE/2-66)})}
 g.drawImage(logo,PAD,H-PAD-22,26,26);text("hiveutils.github.io",PAD+34,H-PAD-9,18,true,"#fff");
 return new Promise(res=>cv.toBlob(res,"image/png"))}
const download=(blob,name)=>{const l=document.createElement("a");l.href=URL.createObjectURL(blob);l.download=name;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),1000)};
/* a picture is shown first; it is only downloaded when you ask */
let pvBlob,pvName;
function showPicture(b,name,what){$("pvsave").textContent="Download";pvBlob=b;pvName=name;const pv=$("pvimg");if(pv.src.startsWith("blob:"))URL.revokeObjectURL(pv.src);pv.src=URL.createObjectURL(b);pv.alt=what;$("pvfile").textContent=name;$("preview").showModal();$("preview").focus()}
$("pvsave").onclick=()=>{download(pvBlob,pvName);$("pvsave").textContent="Downloaded ✓"};
$("picture").onclick=()=>{hi=null;draw();picture().then(b=>{showPicture(b,"my-hive.png","Your hive picture")},()=>{const why="Couldn't make the picture in this browser.";$("share").open?$("shareerr").textContent=why:toast(why)})};
/* Named hives, kept in this browser. */
const saves=()=>{try{const v=JSON.parse(localStorage.getItem("saves"));return Array.isArray(v)?v.filter(x=>x&&typeof x.name==="string"&&typeof x.code==="string"):[]}catch(e){return[]}};
const keep=list=>{try{localStorage.setItem("saves",JSON.stringify(list));return true}catch(e){toast("This browser won't let the site save");return false}};
function hiveList(){$("hivelist").innerHTML=saves().map((x,i)=>`<li><span><b>${esc(x.name)}</b><small>${x.code.slice(6).split("|")[0].split(",").filter(Boolean).length} bees</small></span><button data-load="${i}">Load</button><button data-compare="${i}">Compare</button><button data-del="${i}" class="danger">Delete</button></li>`).join("")||`<li class="none">No saved hives yet.</li>`}
$("myhives").onclick=()=>{drop();panels();draw();hiveList();$("hivename").value="";$("hives").showModal();$("hives").focus()};
$("savehive").onclick=()=>{if(!hive.some(Boolean))return $("hivename").placeholder="The hive is empty";const list=saves(),name=$("hivename").value.trim()||"Hive "+(list.length+1),i=list.findIndex(x=>x.name===name),item={name,code:encode()};
 if(i<0)list.push(item);else list[i]=item;if(keep(list)){$("hivename").value="";hiveList()}};
$("hivename").onkeydown=e=>{if(e.key==="Enter")$("savehive").click()};
$("hivelist").onclick=e=>{const b=e.target.closest("button");if(!b)return;const list=saves(),d=b.dataset;
 if(d.del!==undefined){if(b.textContent!=="Sure?")return b.textContent="Sure?";list.splice(+d.del,1);if(keep(list))hiveList();return}
 const x=list[+(d.load??d.compare)];let next;try{next=decode(x.code)}catch(err){$("hives").close();return toast("That saved hive is damaged")}
 if(d.compare!==undefined)return showCompare(x.name,next);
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
addEventListener("keydown",e=>{const k=e.key.toLowerCase();if($("share").open||$("hives").open||$("cmp").open||$("about").open||$("amdlg").open||$("preview").open||$("tour").open||$("ask").open||$("cine").open||(e.target.matches("input,select,textarea")&&k!=="escape"))return;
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

