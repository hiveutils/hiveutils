/* A floating card is tied by a line to what it is about, so there is never a doubt which bee or button it means. */
function leader(a,b){const clamp=(v,lo,hi)=>Math.min(Math.max(v,lo),hi),
 x=clamp(b.left+b.width/2,a.left,a.right),y=clamp(b.top+b.height/2,a.top,a.bottom),u=clamp(x,b.left,b.right),v=clamp(y,b.top,b.bottom);
 if(Math.hypot(u-x,v-y)<6)return"";const d=`M${x} ${y}L${u} ${v}`;
 return`<path class="edge" d="${d}"/><path d="${d}"/><circle cx="${x}" cy="${y}" r="5"/>`}
/* the hover card and the slot menu; on narrow screens the menu is a sheet, not a floating card */
function slotLines(){$("lines").innerHTML=["tip","menu"].map(id=>{const card=$(id),slot=!card.hidden&&!COMPACT.matches&&$("board").querySelector(`g[data-n="${card.dataset.n}"]`);
 return slot?leader(slot.getBoundingClientRect(),card.getBoundingClientRect()):""}).join("")}
const lineWatch=new MutationObserver(slotLines),lineSize=new ResizeObserver(slotLines);
["tip","menu"].forEach(id=>{lineWatch.observe($(id),{attributes:true,attributeFilter:["hidden","style","data-n"]});lineSize.observe($(id))});
addEventListener("resize",()=>requestAnimationFrame(slotLines));
