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
 d.dataset.mode=mode;$("code").value=out?encode():"";$("linkbox").value=out?link():"";$("code").readOnly=out;$("shareerr").textContent="";d.showModal();d.focus()}
const link=()=>location.origin+location.pathname+"#h="+encodeURIComponent(encode());
$("pvok").onclick=()=>$("preview").close();
$("export").onclick=()=>{if(!hive.some(Boolean))return toast("Add some bees first, then share");share("export")};$("back").onclick=()=>{$("share").close();$("myhives").click()};
/* Both windows close from the corner button, Escape, or a press that starts and ends on the darkened page around them. */
document.querySelectorAll("dialog").forEach(d=>{const outside=e=>{const r=d.getBoundingClientRect();return e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)};let from=false;
 if(d.id!=="tour"){d.addEventListener("pointerdown",e=>from=outside(e));d.addEventListener("click",e=>{if(from&&outside(e))d.close()})}d.querySelector(".xbtn").onclick=()=>d.close()});
$("import").onclick=()=>{$("hives").close();share("import")};
function copy(text,done,c=$("code")){const ok=()=>{$("share").close();toast(done)},manual=()=>{c.value=text;c.select();if(document.execCommand("copy"))ok();else $("shareerr").textContent="Couldn't copy automatically. Press Ctrl+C or Cmd+C."};
 navigator.clipboard?navigator.clipboard.writeText(text).then(ok,manual):manual()}
$("copy").onclick=()=>copy(encode(),"Code copied");
$("copylink").onclick=()=>copy(link(),"Link copied",$("linkbox"));
/* A picture can't load anything from elsewhere while it is drawn, so every icon is embedded first. */
const asData=url=>fetch(url,{referrerPolicy:"no-referrer"}).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>new Promise(res=>{const f=new FileReader();f.onload=()=>res(f.result);f.readAsDataURL(b)}));
async function picture(){const board=$("board"),svg=board.cloneNode(true),vb=board.viewBox.baseVal,NS="http://www.w3.org/2000/svg",make=(tag,attrs)=>{const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);return e};
 /* a strip along the bottom says where the picture came from */
 const foot=36,worn=amWorn(),strip=worn.length?60:0,high=vb.height+strip+foot;
 svg.removeAttribute("id");svg.querySelectorAll(".stkx").forEach(e=>e.remove());svg.setAttribute("xmlns",NS);svg.setAttribute("width",vb.width*3);svg.setAttribute("height",high*3);svg.setAttribute("viewBox",`${vb.x} ${vb.y} ${vb.width} ${high}`);svg.setAttribute("font-family","Fredoka,Nunito,Segoe UI,sans-serif");
 const live=board.querySelectorAll(".empty,.num");svg.querySelectorAll(".empty,.num").forEach((el,i)=>{const c=getComputedStyle(live[i]);for(const p of["fill","stroke","stroke-width","font-size","font-weight"])el.setAttribute(p,c.getPropertyValue(p))});
 const defs=make("defs",{});document.querySelectorAll("filter[id^=t-],clipPath[id^=c-]").forEach(f=>defs.appendChild(f.cloneNode(true)));
 svg.prepend(defs,make("rect",{x:vb.x,y:vb.y,width:vb.width,height:high,fill:"#f5bb33"}));
 /* equipped amulets sit in a row under the hive */
 svg.append(...worn.map((k,i)=>make("image",{href:amPic(k),x:vb.x+vb.width/2-worn.length*27+i*54+2,y:vb.y+vb.height+5,width:50,height:50})));
 const credit=make("text",{x:vb.x+vb.width/2,y:vb.y+vb.height+strip+foot*.65,"text-anchor":"middle","font-size":19,"font-weight":800,fill:"#fff"});credit.textContent="hiveutils.github.io";
 svg.append(make("rect",{x:vb.x,y:vb.y+vb.height+strip,width:vb.width,height:foot,fill:"#1b2a35"}),credit);
 const cache={};await Promise.all([...svg.querySelectorAll("image")].map(async el=>{const url=el.getAttribute("href");
  try{el.setAttribute("href",await(cache[url]=cache[url]||asData(url)))}
  catch(e){const w=+el.getAttribute("width"),t=make("text",{x:+el.getAttribute("x")+w/2,y:+el.getAttribute("y")+w*.68,"text-anchor":"middle","font-size":w*.45,"font-weight":800,fill:"#1b2a35"});t.textContent=el.dataset.q?initials(el.dataset.q):"";el.replaceWith(t)}}));
 const img=new Image(),url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:"image/svg+xml"}));
 await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src=url});
 const c=document.createElement("canvas");c.width=vb.width*3;c.height=high*3;c.getContext("2d").drawImage(img,0,0);URL.revokeObjectURL(url);
 return new Promise(res=>c.toBlob(res,"image/png"))}
const download=(blob,name)=>{const l=document.createElement("a");l.href=URL.createObjectURL(blob);l.download=name;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),1000)};
/* a saved picture is shown back, with the button to save it again */
let pvBlob,pvName;
function showPicture(b,name,what){download(b,name);pvBlob=b;pvName=name;const pv=$("pvimg");if(pv.src.startsWith("blob:"))URL.revokeObjectURL(pv.src);pv.src=URL.createObjectURL(b);pv.alt=what;$("pvfile").textContent=name;$("preview").showModal();$("preview").focus()}
$("pvsave").onclick=()=>download(pvBlob,pvName);
$("picture").onclick=()=>{hi=null;draw();picture().then(b=>{$("share").close();showPicture(b,"my-hive.png","Your saved hive picture")},()=>$("shareerr").textContent="Couldn't make the picture in this browser.")};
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
addEventListener("keydown",e=>{const k=e.key.toLowerCase();if($("share").open||$("hives").open||$("amdlg").open||$("preview").open||$("tour").open||$("ask").open||(e.target.matches("input,select,textarea")&&k!=="escape"))return;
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

