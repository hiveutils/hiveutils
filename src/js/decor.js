/* Hive skin and stickers. A sticker goes anywhere on the hive that isn't a slot or the white spawn pad, and there are at most 50, as in the game. */
const SKIN_BY={},STK_BY={};SKINS.forEach(n=>SKIN_BY[slug(n)]=n);STICKERS.forEach(n=>STK_BY[slug(n)]=n);
const within=(v,lo,hi)=>Math.round(Math.min(Math.max(v,lo),hi));
/* how far a sticker's middle may go: a skin adds the room above the slots and the base below them */
const stHeld=(x,y,skin=decor.skin)=>({x:within(x,-70,466),y:skin?within(y,-6,1108):within(y,45,839)});
const onSlot=(x,y)=>{for(let n=1;n<=50;n++){const[a,b]=pos(n);if(Math.hypot(x-a,y-b)<R+16)return true}return false};
/* the white spawn pad is off limits too */
const onPad=(x,y,skin)=>{const a=SKINART[String(skin).replace(/-hive-skin$/,"")];if(!a)return false;const[cx,cy,rx,ry]=a.pad;return Math.hypot((x-cx)/(rx+22),(y-cy)/(ry+18))<1};
const blocked=(x,y,skin)=>onSlot(x,y)||onPad(x,y,skin);
/* the nearest free spot to where it was let go */
function stSnap(x,y,skin){const p=stHeld(x,y,skin);if(!blocked(p.x,p.y,skin))return[p.x,p.y];
 for(let r=4;r<500;r+=4)for(let k=0;k<32;k++){const q=stHeld(p.x+r*Math.cos(k*Math.PI/16),p.y+r*Math.sin(k*Math.PI/16),skin);if(!blocked(q.x,q.y,skin))return[q.x,q.y]}
 return[-46,400]}
/* without a skin there is less surface, so a sticker from above or below the slots shows beside them until a skin is back */
const stAt=s=>(decor.skin||s.y>=45&&s.y<=839)&&!blocked(s.x,s.y,decor.skin)?[s.x,s.y]:stSnap(s.x,s.y,decor.skin);
/* skin;sticker@x@y;... Anything can arrive in a stranger's link, so only known names and sensible numbers get through. */
function readDecor(t){const[skin,...list]=String(t).split(";"),out={skin:Object.hasOwn(SKIN_BY,skin)?skin:"",st:[]};
 list.forEach(p=>{const[k,x,y]=p.split("@");if(out.st.length<50&&Object.hasOwn(STK_BY,k)&&isFinite(+x)&&isFinite(+y)){const[a,b]=stSnap(+x,+y,out.skin||true);out.st.push({k,x:a,y:b})}});return out}
const writeDecor=()=>decor.skin||decor.st.length?[decor.skin,...decor.st.map(s=>s.k+"@"+s.x+"@"+s.y)].join(";"):"";
let decor={skin:"",st:[]},stSel=null,stDrag=null;try{decor=readDecor(localStorage.getItem("decor")||"")}catch(e){}
/* A skin is the hive's backing: its outline traced from the skin's own icon and its colours measured there (tools/make_hives.py) */
const shade=(hex,t)=>"#"+[1,3,5].map(i=>{const v=parseInt(hex.slice(i,i+2),16);return Math.round(t<0?v*(1+t):v+(255-v)*t).toString(16).padStart(2,"0")}).join("");
function hiveArt(a){const edge=shade(a.shades[1],-.45),rim=shade(a.ground,-.35),[cx,cy,rx,ry,mid,out]=a.pad,stops=(l)=>l.map(([o,c,op])=>`<stop offset="${o}" stop-color="${c}"${op!==undefined?` stop-opacity="${op}"`:""}/>`).join("");
 return`<defs><linearGradient id="hw" x2="0" y2="1">${stops(a.shades.map((c,i)=>[i/2,c]))}</linearGradient>`+
  `<linearGradient id="hs">${stops([[0,"#000",.22],[.18,"#000",0],[.55,"#fff",.06],[.85,"#000",0],[1,"#000",.16]])}</linearGradient>`+
  `<radialGradient id="hp" cy=".42" r=".6">${stops([[.35,mid],[1,out]])}</radialGradient></defs>`+
  `<path d="${a.wall}" fill="url(#hw)" stroke="${edge}" stroke-width="6" stroke-linejoin="round"/><path d="${a.wall}" fill="url(#hs)"/>`+
  `<path d="${a.floor}" transform="translate(0 14)" fill="${rim}" stroke="${shade(rim,-.3)}" stroke-width="3" stroke-linejoin="round"/>`+
  `<path d="${a.floor}" fill="${a.ground}" stroke="${rim}" stroke-width="3" stroke-linejoin="round"/>`+
  `<ellipse cx="${cx}" cy="${cy+4}" rx="${rx}" ry="${ry}" fill="#0002"/><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#hp)" stroke="${out}" stroke-width="2"/>`}
/* while a sticker is in hand, light up the whole surface it can go on: everything but the slots */
function stZone(a){const shape=a?`<path d="${a.wall}"/><path d="${a.floor}" transform="translate(0 14)"/><path d="${a.floor}"/>`:`<rect x="-104" y="13" width="606" height="858" rx="24"/>`;
 return`<mask id="stm" maskUnits="userSpaceOnUse" x="-200" y="-200" width="800" height="1400"><rect x="-200" y="-200" width="800" height="1400" fill="#fff"/>${Array.from({length:50},(_,i)=>`<polygon points="${hexPts(...pos(i+1),R)}" fill="#000"/>`).join("")}${a?`<ellipse cx="${a.pad[0]}" cy="${a.pad[1]}" rx="${a.pad[2]+3}" ry="${a.pad[3]+3}" fill="#000"/>`:""}</mask><g class="lit" mask="url(#stm)">${shape}</g>`}
function drawDecor(){const st=decor.st.length||stickerHeld(),key=decor.skin.replace(/-hive-skin$/,""),a=SKINART[key],c=a&&a.slot,b=$("board");
 b.setAttribute("viewBox",c?`-108 ${a.top-8} 612 ${1148-a.top}`:`${st?-104:4} 13 ${st?606:390} 858`);
 [["--cell",c],["--cellline",c&&shade(c,-.35)],["--cellnum",c&&shade(c,.6)]].forEach(([k,v])=>v?b.style.setProperty(k,v):b.style.removeProperty(k));
 $("wall").innerHTML=a?hiveArt(a):"";$("stzone").innerHTML=stickerHeld()?stZone(a):"";
 $("decor").innerHTML=decor.st.map((s,i)=>{const[x,y]=stDrag&&stDrag.moved&&stDrag.i===i?[s.x,s.y]:stAt(s);/* in hand it goes anywhere, over slots and pad alike */return`<g class="stk" data-s="${i}"><image href="img/sticker/${s.k}.webp" x="${x-32}" y="${y-32}" width="64" height="64"><title>${STK_BY[s.k]}</title></image>${stSel===i?`<g class="stkx"><circle cx="${x+26}" cy="${y-26}" r="17" fill="#d0021b" stroke="#fff" stroke-width="3"/><path d="M${x+19} ${y-33}l14 14m0-14l-14 14" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`:""}</g>`}).join("")}
function saveDecor(){try{localStorage.setItem("decor",writeDecor())}catch(e){}drawDecor();if(tab==="decor")decorPanel()}
/* a code that carries a look brings it along; one without leaves yours alone */
const useDecor=next=>{if(next.decor){decor=next.decor;stSel=null;saveDecor()}};
function freeSpot(){for(let k=0;;k++){const side=k%2,row=Math.floor(k/2)%11,layer=Math.floor(k/22),{x,y}=stHeld((side?444:-46)+(layer%2?(side?-20:20):0),64+row*72+layer*24);
 if(k>200||!decor.st.some(s=>Math.hypot(s.x-x,s.y-y)<22))return[x,y]}}
/* laid out like the Bees tab: a search box over wells of tiles */
const decorTile=(attr,k,img,name,label)=>`<button type="button" class="bee" ${attr}="${k}" title="${name}">${img?`<img src="${img}" alt="" loading="lazy">`:`<span class="noskin" aria-hidden="true">✕</span>`}<span>${label||name}</span></button>`;
const well=(title,tiles)=>`<section class="well"><h4>${title}</h4><div class="grid">${tiles}</div></section>`;
function decorList(){const q=$("stksearch").value.trim().toLowerCase(),hit=(n,group)=>!q||n.toLowerCase().includes(q)||group.toLowerCase()===q;
 const skins=SKINS.filter(n=>hit(n,"Hive skins"));
 $("stks").innerHTML=((skins.length?well("Hive skins",(q?"":decorTile("data-skin","","","No skin","None"))+skins.map(n=>decorTile("data-skin",slug(n),`img/skin/${slug(n)}.webp`,n,n.replace(" Hive Skin",""))).join("")):"")+
  Object.entries(STK_GROUPS).map(([g,l])=>{const list=l.filter(n=>hit(n,g));return list.length?well(g,list.map(n=>decorTile("data-stk",slug(n),`img/sticker/${slug(n)}.webp`,n)).join("")):""}).join(""))||`<p class="hint">No stickers match.</p>`;
 decorMarks()}
const decorMarks=()=>$("stks").querySelectorAll("[data-skin]").forEach(b=>b.classList.toggle("on",b.dataset.skin===decor.skin));
function decorPanel(){if($("stks").firstChild)decorMarks();else decorList();
 $("stkn").textContent=decor.st.length+" / 50 stickers";$("stkclear").disabled=!decor.st.length}
/* drag a sticker out of the panel onto the hive; like bees, by mouse or pen, since a finger scrolls the list */
let stNew=null,stDropped=false;
const stickerHeld=()=>!!(stDrag&&stDrag.moved||stNew&&stNew.ghost);
function stHush(){document.body.classList.add("stkdrag");$("tip").hidden=true;if(hi!==null||hover!==null){hi=hover=null;draw()}drawDecor()}
const stWake=()=>{if(document.body.classList.contains("stkdrag")){document.body.classList.remove("stkdrag");drawDecor()}};
$("tab-decor").addEventListener("pointerdown",e=>{const b=e.target.closest("[data-stk]");stDropped=false;if(!b||e.button!==0||e.pointerType==="touch")return;e.preventDefault();stNew={k:b.dataset.stk,x:e.clientX,y:e.clientY,ghost:null}});
addEventListener("pointermove",e=>{const d=stNew;if(!d)return;if(!d.ghost){if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<7)return;d.ghost=document.body.appendChild(Object.assign(new Image(),{id:"stkghost",src:`img/sticker/${d.k}.webp`,alt:""}));stHush()}
 d.ghost.style.left=e.clientX+"px";d.ghost.style.top=e.clientY+"px"});
function stCancel(){const d=stNew;stNew=null;stWake();if(d&&d.ghost)d.ghost.remove();return d}
addEventListener("pointercancel",stCancel);
addEventListener("pointerup",e=>{const d=stCancel();if(!d||!d.ghost)return;stDropped=true;
 const under=document.elementFromPoint(e.clientX,e.clientY);if(!under||under.closest("#tools,#activewin,header,#dock"))return;
 if(decor.st.length>=50)return toast("A hive holds 50 stickers at most");
 const s={k:d.k,x:-46,y:64};decor.st.push(s);stSel=null;drawDecor();/* the view widens for the first sticker, so measure after drawing */
 const p=boardPoint(e);Object.assign(s,stHeld(p.x,p.y));stSettle(decor.st.length-1)});
$("tab-decor").onclick=e=>{const b=e.target.closest("button");if(!b)return;e.stopPropagation();const d=b.dataset;
 if(d.stk&&stDropped){stDropped=false;return}
 if(d.skin!==undefined){decor.skin=d.skin;return saveDecor()}
 if(d.stk){if(decor.st.length>=50)return toast("A hive holds 50 stickers at most");const[x,y]=freeSpot();decor.st.push({k:d.stk,x,y});stSel=null;saveDecor();toast(`Added ${STK_BY[d.stk]}. Drag it where you like`);if(COMPACT.matches)sheet();return}
 if(b.id==="stkclear"){if(b.textContent!=="Sure?"){b.textContent="Sure?";return}b.textContent="Remove all";decor.st=[];stSel=null;saveDecor()}};
$("stksearch").oninput=()=>{decorList();$("stks").scrollTop=0};
/* drag to move; a tap shows the remove button */
function stSettle(i){const s=decor.st[i],{x,y}=s;[s.x,s.y]=stSnap(x,y,decor.skin);saveDecor();const g=$("decor").children[i];
 if(g&&(x!==s.x||y!==s.y)&&!matchMedia("(prefers-reduced-motion:reduce)").matches)g.animate([{transform:`translate(${x-s.x}px,${y-s.y}px)`},{transform:"translate(0px,0px)"}],{duration:220,easing:"ease-out"})}
const boardPoint=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform($("board").getScreenCTM().inverse());
$("decor").addEventListener("pointerdown",e=>{const g=e.target.closest(".stk");if(!g||e.button!==0)return;e.preventDefault();e.stopPropagation();const i=+g.dataset.s;
 if(e.target.closest(".stkx")){decor.st.splice(i,1);stSel=null;return saveDecor()}
 const p=boardPoint(e),s=decor.st[i];stDrag={i,dx:stAt(s)[0]-p.x,dy:stAt(s)[1]-p.y,x:e.clientX,y:e.clientY,moved:false};try{$("board").setPointerCapture(e.pointerId)}catch(err){}});
$("board").addEventListener("pointermove",e=>{const d=stDrag;if(!d)return;if(!d.moved&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<6)return;if(!d.moved)stHush();d.moved=true;stSel=null;
 const p=boardPoint(e);Object.assign(decor.st[d.i],stHeld(p.x+d.dx,p.y+d.dy));drawDecor()});
const stDrop=()=>{const d=stDrag;if(!d)return;stDrag=null;stWake();if(!d.moved){stSel=stSel===d.i?null:d.i;return saveDecor()}stSettle(d.i)};
$("board").addEventListener("pointerup",stDrop);$("board").addEventListener("pointercancel",stDrop);
$("decor").addEventListener("contextmenu",e=>{const g=e.target.closest(".stk");if(!g)return;e.preventDefault();e.stopPropagation();decor.st.splice(+g.dataset.s,1);stSel=null;saveDecor()});
addEventListener("pointerdown",e=>{if(stSel!==null&&!e.target.closest("#decor")){stSel=null;drawDecor()}});
drawDecor();
