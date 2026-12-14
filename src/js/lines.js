/* A floating card is tied by a line to what it is about, so there is never a doubt which bee or button it means. */
function leader(a,b,hex){const clamp=(v,lo,hi)=>Math.min(Math.max(v,lo),hi);let x,y,u,v;
 if(hex){/* a hive slot is a flat-topped hexagon, so the corners of its box are empty: start on its outline, aimed from its middle */
  const w=a.width/2,h=a.height/2,cx=a.left+w,cy=a.top+h;u=clamp(cx,b.left,b.right);v=clamp(cy,b.top,b.bottom);
  if(u!==cx&&v!==cy){u+=Math.sign(u-cx)*4;v+=Math.sign(v-cy)*4}/* the card's corners are rounded */
  const dx=u-cx,dy=v-cy,t=Math.min(1,h/Math.abs(dy),w*h/(Math.abs(dx)*h+Math.abs(dy)*w/2));x=cx+dx*t;y=cy+dy*t}
 else{x=clamp(b.left+b.width/2,a.left,a.right);y=clamp(b.top+b.height/2,a.top,a.bottom);u=clamp(x,b.left,b.right);v=clamp(y,b.top,b.bottom)}
 if(Math.hypot(u-x,v-y)<6)return"";const d=`M${x} ${y}L${u} ${v}`;
 return`<path class="edge" d="${d}"/><path d="${d}"/><circle cx="${x}" cy="${y}" r="5"/>`}
/* the hover card and the slot menu; on narrow screens the menu is a sheet, not a floating card */
function slotLines(){$("lines").innerHTML=["tip","menu"].map(id=>{const card=$(id),slot=!card.hidden&&!COMPACT.matches&&$("board").querySelector(`g[data-n="${card.dataset.n}"]`);
 return slot?leader((slot.querySelector("polygon")||slot).getBoundingClientRect(),card.getBoundingClientRect(),true):""}).join("")}
const lineWatch=new MutationObserver(slotLines),lineSize=new ResizeObserver(slotLines);
["tip","menu"].forEach(id=>{lineWatch.observe($(id),{attributes:true,attributeFilter:["hidden","style","data-n"]});lineSize.observe($(id))});
addEventListener("resize",()=>requestAnimationFrame(slotLines));
/* A popup is tied back to the button that opened it, which also gets a ring. The button is remembered by name
   as well, because a list is often redrawn while its popup is up. Only the popup on top has a line. */
let openedBy=null;const popups=[];
const nameOf=b=>b.id?"#"+b.id:[...b.attributes].filter(a=>a.name.startsWith("data-")).map(a=>`[${a.name}="${CSS.escape(a.value)}"]`).join("");
addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("button");if(b&&!b.classList.contains("xbtn"))openedBy={el:b,name:nameOf(b)}},true);
function popupLines(){document.querySelectorAll("dialog:not(#tour):not(#cine)").forEach(d=>{let svg=d.querySelector(":scope>.dlgline");
 if(!d.open||d!==popups.at(-1)){if(svg)svg.innerHTML="";return}
 if(!svg){svg=document.createElementNS("http://www.w3.org/2000/svg","svg");svg.setAttribute("class","leaders dlgline");svg.setAttribute("aria-hidden","true");d.append(svg)}
 const f=d.from,b=f&&(f.el.isConnected?f.el:f.name&&document.querySelector("button"+f.name)),a=b&&!d.contains(b)&&b.getBoundingClientRect(),c=d.getBoundingClientRect();
 svg.innerHTML=a&&a.width&&!$("tour").open&&!(a.left+a.width/2>c.left&&a.left+a.width/2<c.right&&a.top+a.height/2>c.top&&a.top+a.height/2<c.bottom)
  ?`<rect x="${a.left-4}" y="${a.top-4}" width="${a.width+8}" height="${a.height+8}" rx="10"/>`+leader(a,c):""})}
const dlgSize=new ResizeObserver(popupLines),dlgOpen=new MutationObserver(list=>{list.forEach(({target:d})=>{const i=popups.indexOf(d);
  if(!d.open){if(i>=0)popups.splice(i,1)}else if(i<0){popups.push(d);d.from=openedBy}});popupLines()});
document.querySelectorAll("dialog:not(#tour):not(#cine)").forEach(d=>{dlgOpen.observe(d,{attributes:true,attributeFilter:["open"]});dlgSize.observe(d)});
addEventListener("resize",()=>requestAnimationFrame(popupLines));
