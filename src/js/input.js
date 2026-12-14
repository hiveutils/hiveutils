/* One pointer handler covers clicking, painting and dragging. */
/* where a drag is aiming: a finger hides what is under it, so touch aims a little above */
const aim=e=>({clientX:e.clientX,clientY:drag&&drag.on&&drag.type==="touch"?e.clientY-36:e.clientY});
/* the slot under a point; while dragging, the gaps and the rim count as the nearest slot, so a near miss still lands */
function slotNear(p){const n=slotAt(p);if(n)return n;
 const el=document.elementFromPoint(p.clientX,p.clientY);if(!el||!el.closest(".stage")||el.closest("button"))return null;
 const m=$("board").getScreenCTM();if(!m)return null;const q=new DOMPoint(p.clientX,p.clientY).matrixTransform(m.inverse());
 let best=null,far=R*1.3;for(let k=1;k<=50;k++){const[x,y]=pos(k),d=Math.hypot(q.x-x,q.y-y);if(d<far){far=d;best=k}}return best}
function startDrag(){const touch=drag.type==="touch";drag.on=true;sel=null;closeMenu();$("tip").hidden=true;document.body.classList.add("dragging");
 if(drag.src){const d=drag.src.dataset;held=d.b?pickUp(d.b):group(+d.i);
  /* the list isn't redrawn under a finger, which would lose the touch */
  if(!touch)panels();if(COMPACT.matches)sheet()}
 else if(!held&&!drag.painted&&hive[drag.n-1])held=lift([drag.n],drag.n,hive[drag.n-1].bee)}
function endDrag(){const d=drag;drag=null;if(d)clearTimeout(d.press);document.body.classList.remove("dragging");ghost();return d}
addEventListener("pointerdown",e=>{if(e.button!==0||e.target.closest("#menu"))return;const n=slotAt(e),card=e.target.closest("#bees [data-b],#combolist [data-i]");
 if(sel&&!n){sel=null;closeMenu();draw()}
 if(card){drag={x:e.clientX,y:e.clientY,src:card,on:false,type:e.pointerType};
  /* a mouse drags at once; a finger holds a moment first, so that swiping still scrolls the list */
  if(e.pointerType==="touch")drag.press=setTimeout(()=>{if(!drag||drag.src!==card)return;startDrag();navigator.vibrate?.(12);ghost({clientX:drag.x,clientY:drag.y-36})},230);
  else e.preventDefault();return}
 if(!n)return;e.preventDefault();$("tip").hidden=true;drag={x:e.clientX,y:e.clientY,n,on:false,type:e.pointerType,painted:false};
 if(held&&held.kind==="brush"){drag.painted=true;stroke=false;brushAt(n)}
 else if(held&&held.kind==="bee"){drag.painted=true;snap();const r=result(held,n);hive=r.next;if(RARITY[held.name]==="Event"){toast(held.name+" placed");held=null;panels()}all()}});
addEventListener("pointermove",e=>{if(stickerHeld())return;
 if(drag&&!drag.on&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>7){
  if(drag.src&&drag.type==="touch")return void endDrag();
  startDrag()}
 if(drag&&drag.painted){const n=slotAt(e);if(n&&n!==drag.n&&held){drag.n=n;if(held.kind==="brush")brushAt(n);else{hive=result(held,n).next;all()}}return}
 const p=aim(e),n=drag&&drag.on?slotNear(p):slotAt(e),fits=!!(n&&held&&result(held,n));
 /* over a slot it fits, the hive itself shows where it will go; anywhere else the bees follow the pointer */
 ghost(fits?null:p);if(n!==hover){hover=n;if(held)draw()}
 if(!held&&!drag&&e.pointerType!=="touch"){tip(e,n);const k=n?OWN[n]??null:null;if(k!==hi&&!e.target.closest("#active,#combolist")){hi=k;draw()}}});
addEventListener("pointerup",e=>{const d=drag;if(!d)return;const p=aim(e),n=d.on?slotNear(p):slotAt(e);endDrag();
 if(d.painted)return;
 if(d.on){
  /* the press that began a drag must not also count as a tap on the card */
  if(d.src){const eat=c=>{c.stopPropagation();c.preventDefault()};addEventListener("click",eat,{capture:true,once:true});setTimeout(()=>removeEventListener("click",eat,true),60)}
  if(!held)return;if(n)put(n);held=null;hover=null;panels();return draw()}
 if(d.src)return;
 if(n!==d.n)return;
 if(held){if(d.type==="touch"&&armed!==n){armed=hover=n;return draw()}armed=null;hover=null;put(n);return}
 open(n)});
addEventListener("pointercancel",()=>{const d=endDrag();if(d&&d.on){held=null;hover=null;panels();draw()}});
document.addEventListener("touchmove",e=>{if(drag&&drag.on)e.preventDefault()},{passive:false});
/* holding a finger on a card picks it up, so the browser's own menu stays out of the way */
$("tools").addEventListener("contextmenu",e=>{if(e.target.closest("[data-b],[data-i]"))e.preventDefault()});
$("board").addEventListener("pointerleave",e=>{if(e.pointerType==="touch")return;$("tip").hidden=true;hi=null;if(!drag){hover=armed=null}draw()});
$("board").addEventListener("contextmenu",e=>{e.preventDefault();const n=slotAt(e);if(held){drop();panels();return draw()}if(n&&hive[n-1]){remove([n]);toast("Removed. Ctrl+Z brings it back")}});
$("active").onmouseover=e=>{if(stickerHeld())return;const l=e.target.closest("li[data-k]");const k=l?+l.dataset.k:null;if(k!==hi){hi=k;draw()}};
$("active").onmouseleave=()=>{hi=null;draw()};
/* a combo that is almost there is picked up by clicking it, ready to place */
$("active").addEventListener("click",e=>{const l=e.target.closest("li[data-near]");if(!l)return;hold(group(+l.dataset.near));if(COMPACT.matches)sheet()});
/* pointing at a combo you already have lights it up on the hive, as the right panel does */
$("combolist").onmouseover=e=>{if(stickerHeld()||held)return;const b=e.target.closest("[data-i]"),at=b?ACT.findIndex(m=>m.i===+b.dataset.i):-1,k=at<0?null:at;if(k!==hi){hi=k;draw()}};
$("combolist").onmouseleave=()=>{hi=null;draw()};
$("tocombos").onclick=()=>{tab="combos";panels()};
$("tools").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.close!==undefined)return sheet();
 if(d.bulk){const bees=hive.filter(Boolean);if(!bees.length)return toast("Add some bees first");
  if(d.bulk==="gift"){if(bees.every(h=>h.g))return toast("Every bee is already gifted");snap();bees.forEach(h=>h.g=true);all();return toast("Gifted every bee")}
  const n=Math.round(+$("lvall").value);if(!(n>=1&&n<=25))return toast("Type a level from 1 to 25 first");snap();bees.forEach(h=>h.lv=n);all();return toast(`Set every bee to level ${n}`)}
 if(d.r){flip(d.r);return panels()}
 if(d.tab){tab=d.tab;panels();return COMPACT.matches&&sheet("tools")}
 if(d.b){if(held&&held.kind==="bee"&&held.name===d.b){drop();panels();draw()}else hold(pickUp(d.b))}
 else if(d.i!==undefined){if(held&&held.i===+d.i){drop();panels();draw()}else hold(group(+d.i))}
 if(d.b||d.i!==undefined)sheet()});
/* the slider shades one segment per bought slot past 25; the box beside it takes a typed number */
const setOwned=(v,from)=>{owned=Math.min(50,Math.max(25,Math.round(v)));$("owned").value=owned;$("owned").style.setProperty("--p",(owned-25)*4+"%");if(from!=="box")$("ownedn").value=owned;try{localStorage.setItem("owned",owned)}catch(err){}draw()};
setOwned(owned);$("owned").oninput=e=>setOwned(+e.target.value);
$("ownedn").oninput=e=>{const t=e.target.value.replace(/\D/g,"");e.target.value=t;if(+t>=25&&+t<=50)setOwned(+t,"box")};
$("ownedn").onchange=$("ownedn").onblur=e=>setOwned(+e.target.value||owned);
$("ownedn").onkeydown=e=>{if(e.key==="Enter")e.target.blur()};
$("search").oninput=combos;$("beesearch").oninput=()=>{$("bees").innerHTML=beeGroups("data-b")};
document.querySelectorAll("[data-fold]").forEach(b=>b.onclick=e=>{e.stopPropagation();flip(b.dataset.fold);if(sel)menu()});
const RLISTS=["active","bonuses","abils","curmuts","curequips"],RFIND={active:"Search combos, effects or bees",bonuses:"Search bonuses or bees",abils:"Search abilities",curmuts:"Search mutations or bees",curequips:"Search beequips"},rwords={};let rtab="active";
/* Rows are matched on their text plus the names of the bees they involve. */
function rfilter(){const q=(rwords[rtab]||"").trim().toLowerCase(),list=$(rtab);let shown=0,rows=0;
 [...list.children].forEach(li=>{if(li.matches(".none,.nomatch,.nearhead"))return;rows++;const bees=rtab==="active"&&li.dataset.k?ACT[+li.dataset.k].cells.map(c=>hive[c-1].bee):[];
  li.hidden=!!q&&!(li.textContent+" "+bees.map(b=>b+" bee").join(" ")).toLowerCase().includes(q);if(!li.hidden)shown++});
 list.querySelector(".nomatch")?.remove();if(q&&rows&&!shown)list.insertAdjacentHTML("beforeend",`<li class="nomatch">Nothing matches.</li>`)}
function rshow(){$("rsearch").hidden=!RFIND[rtab];$("rsearch").placeholder=RFIND[rtab]||"";$("rsearch").setAttribute("aria-label",RFIND[rtab]||"Search");$("rsearch").value=rwords[rtab]||"";rfilter()}
{const hexes=`<svg viewBox="0 0 24 24">${[[7.95,12],[16.05,7.32],[16.05,16.68]].map(([x,y])=>`<polygon points="${hexPts(x,y,5.4)}" fill="#ffb000" stroke="#1b2a35" stroke-width="1.6" stroke-linejoin="round"/>`).join("")}</svg>`,
 TI={bees:wimg("img/icon/basic-egg.webp"),combos:hexes,muts:wimg(NEONURL),equips:wimg(CASEURL),decor:wimg("img/sticker/round-basic-bee.webp"),active:hexes,hive:`<svg viewBox="0 0 24 24">${[[12,12],[18.3,15.64],[12.0,19.27],[5.7,15.64],[5.7,8.36],[12.0,4.73],[18.3,8.36]].map(([x,y])=>`<polygon points="${hexPts(x,y,4.2)}" fill="#ffd509" stroke="#1b2a35" stroke-width="1.4"/>`).join("")}</svg>`,bonuses:wimg(STARURL),abils:wimg(abUrl("Haste")),curmuts:wimg(NEONURL),curequips:wimg(CASEURL)};
 document.querySelectorAll("#dock [data-open]").forEach(b=>{const k=b.dataset.open==="active"?"hive":b.dataset.open;b.insertAdjacentHTML("afterbegin",`<span class="ti" aria-hidden="true">${TI[k]}</span>`)});
 document.querySelectorAll("[data-tab],[data-rtab]").forEach(b=>{const k=b.dataset.tab||b.dataset.rtab;const txt=[...b.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(txt){const l=document.createElement("span");l.className="lbl";l.textContent=txt.textContent.trim();txt.replaceWith(l)}
  b.title=b.querySelector(".lbl")?.textContent||"";if(TI[k])b.insertAdjacentHTML("afterbegin",`<span class="ti" aria-hidden="true">${TI[k]}</span>`)});
 /* when a strip runs out of room, the tabs that aren't open show just their icon */
 const fit=t=>{t.classList.remove("tight");if([...t.querySelectorAll("[data-tab],[data-rtab]")].some(b=>{const l=b.querySelector(".lbl");return b.scrollWidth>b.clientWidth+1||(l&&l.scrollWidth>l.clientWidth+1)}))t.classList.add("tight")},ro=new ResizeObserver(es=>requestAnimationFrame(()=>es.forEach(e=>fit(e.target))));
 document.querySelectorAll(".tabs").forEach(t=>{ro.observe(t);t.addEventListener("click",()=>requestAnimationFrame(()=>fit(t)))})}
$("rsearch").oninput=e=>{rwords[rtab]=e.target.value;rfilter()};
document.querySelectorAll("[data-rtab]").forEach(t=>t.onclick=()=>{rtab=t.dataset.rtab;document.querySelectorAll("[data-rtab]").forEach(x=>x.classList.toggle("on",x===t));RLISTS.forEach(id=>$(id).hidden=id!==rtab);rshow();hi=null;draw()});
/* The lists are rebuilt whenever the hive changes, so filter them again afterwards. */
const watch=new MutationObserver(()=>{watch.disconnect();rfilter();watching()}),watching=()=>RLISTS.forEach(id=>watch.observe($(id),{childList:true}));
watching();rshow();
$("dock").onclick=e=>{const b=e.target.closest("button[data-open]");if(!b)return;const k=b.dataset.open;if(b.classList.contains("on"))return sheet();
 sel=null;closeMenu();if(k!=="active"){tab=k;panels()}draw();sheet(k==="active"?"active":"tools")};
$("scrim").onclick=()=>sheet();$("activewin").addEventListener("click",e=>{if(e.target.closest("[data-close]"))return sheet();const l=e.target.closest("li[data-k]");if(l&&COMPACT.matches){sheet();hi=+l.dataset.k;draw()}});
COMPACT.addEventListener("change",()=>{sheet();hint();if(sel)menu()});
$("giftslot").onclick=e=>{const b=e.target.closest("button");if(!b)return;e.stopPropagation();gift=!gift;if(held&&held.kind==="bee")held.shape[0].g=gift;panels()};
$("mutslot").onclick=$("equipslot").onclick=e=>{const b=e.target.closest("button");if(!b)return;e.stopPropagation();const d=b.dataset;
 if(d.brush){if(held&&held.kind==="brush"&&held.type===d.brush){drop();panels();return draw()}return hold(brushOf(d.brush,d.brush==="m"?lastMut:lastEquip))}
 if(d.bm!==undefined){lastMut=d.bm||lastMut;hold(brushOf("m",d.bm));return sheet()}
};
$("equiplist").onclick=e=>{const b=e.target.closest("[data-eq]");if(!b)return;e.stopPropagation();lastEquip=b.dataset.eq||lastEquip;hold(brushOf("q",b.dataset.eq))};
