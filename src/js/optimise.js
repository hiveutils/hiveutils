/* Combo optimiser: fit a ranked list of combos into the hive, changing as little as possible.
   Combos never share a bee (as in best()), and moving a bee you already have costs nothing but the move,
   so the new bees needed follow from which combos fit; the search then picks where each one sits so that
   as few slots as possible are disturbed. */

/* every way combo i can sit inside the first `slots` slots */
function spots(i,slots){const co=LIST[i],s0=co.slots[0],out=[];for(let n=1;n<=50;n++){const[c,u]=cell(n),dc=c-s0.c,du=u-s0.u;if((dc+du)&1)continue;
 const cells=co.slots.map(s=>at[[s.c+dc,s.u+du]]);if(cells.every(m=>m&&m<=slots))out.push(cells)}return out}

const RANK=["Common","Rare","Epic","Legendary","Mythic","Event"],BEES=Object.keys(RARITY),worthKeeping=h=>(h.g?1000:0)+RANK.indexOf(RARITY[h.bee])*100+(h.lv||1)+(h.q?50:0)+(h.m?20:0)+BEES.indexOf(h.bee)/1000;

/* The slots whose bees would be the ones to go if these combos need more room than is free. */
function expendable(ids,cells50,slots){const need={},have={};ids.forEach(i=>LIST[i].slots.forEach(s=>need[s.bee]=(need[s.bee]||0)+1));
 const full=[];for(let n=1;n<=50;n++){const h=cells50[n-1];if(h){full.push(n);have[h.bee]=(have[h.bee]||0)+1}}
 const over=full.length+Object.keys(need).reduce((a,b)=>a+Math.max(0,need[b]-(have[b]||0)),0)-slots;
 if(over<=0)return new Set();
 const free=full.filter(n=>!need[cells50[n-1].bee]).sort((a,b)=>worthKeeping(cells50[a-1])-worthKeeping(cells50[b-1]));
 return new Set(free.filter((n,k)=>k<over||(free[over-1]&&worthKeeping(cells50[n-1])===worthKeeping(cells50[free[over-1]-1]))))}
/* What one combo slot disturbs: putting a bee on a different one moves that one aside too, unless it is leaving anyway. */
const slotCost=(s,mut,h,leaving)=>!h?1:h.bee!==s.bee?(leaving?1.001:1.9):(s.g&&!h.g)||(mut&&h.m!==mut)?.5:0;

/* Place every combo in `ids` without overlaps, as cheaply as possible. Null if no way was found. */
function pack(ids,cells50,slots,limit){
 const spare=expendable(ids,cells50,slots),items=ids.map(i=>{const co=LIST[i];return{i,size:co.slots.length,opts:spots(i,slots).map(cells=>{let cost=0,lo=0,hi=0;cells.forEach((n,k)=>{cost+=slotCost(co.slots[k],co.mut,cells50[n-1],spare.has(n));if(n<=30)lo|=1<<(n-1);else hi|=1<<(n-31)});
  return{cells,cost,lo,hi,low:Math.min(...cells)}})}});
 if(items.some(x=>!x.opts.length)||items.reduce((a,x)=>a+x.size,0)>slots)return null;
 let best=null,bestCost=Infinity,capped=false;
 /* two orders: cheapest spots first finds good answers, lowest spots first packs tight when space is short */
 for(const by of[(a,b)=>a.cost-b.cost||a.low-b.low,(a,b)=>a.low-b.low||a.cost-b.cost]){
  const list=items.slice().sort((a,b)=>b.size-a.size||a.opts.length-b.opts.length).map(x=>({...x,opts:x.opts.slice().sort(by)}));
  const rest=[],need=[];rest[list.length]=need[list.length]=0;for(let k=list.length-1;k>=0;k--){rest[k]=rest[k+1]+Math.min(...list[k].opts.map(o=>o.cost));need[k]=need[k+1]+list[k].size}
  const pick=[];let nodes=0;
  (function go(k,lo,hi,cost,used){if(cost+rest[k]>=bestCost-1e-9||need[k]>slots-used)return;
   if(k===list.length){bestCost=cost;best=list.map((x,j)=>({i:x.i,cells:pick[j]}));return}
   if(++nodes>limit){capped=true;return}
   for(const o of list[k].opts){if((o.lo&lo)||(o.hi&hi))continue;pick[k]=o.cells;go(k+1,lo|o.lo,hi|o.hi,cost+o.cost,used+list[k].size);if(nodes>limit)return}})(0,0,0,0,0);
  if(best&&!capped)break}
 return best&&{placed:best,cost:bestCost,capped}}

/* only one of each event bee can be in a hive */
const eventClash=ids=>{const n={};return ids.some(i=>LIST[i].slots.some(s=>RARITY[s.bee]==="Event"&&(n[s.bee]=(n[s.bee]||0)+1)>1))};

/* The bees a set of combos costs you, without working out where they go: what to get, gift and lose. Keys ending * are gifted. */
function changes(ids,cells50,slots){const need={},gifted={},get={},gift={},lose={},used=new Set(),add=(o,k,v)=>{if(v>0)o[k]=(o[k]||0)+v};
 ids.forEach(i=>LIST[i].slots.forEach(s=>{need[s.bee]=(need[s.bee]||0)+1;if(s.g)gifted[s.bee]=(gifted[s.bee]||0)+1}));
 const bees=cells50.filter(Boolean).sort((a,b)=>worthKeeping(b)-worthKeeping(a));let count=bees.length;
 for(const b in need){const mine=bees.filter(h=>h.bee===b).slice(0,need[b]),miss=need[b]-mine.length,short=Math.max(0,(gifted[b]||0)-mine.filter(h=>h.g).length),getG=Math.min(miss,short);
  mine.forEach(h=>used.add(h));count+=miss;add(get,b+"*",getG);add(get,b,miss-getG);add(gift,b+"*",short-getG)}
 const spare=bees.filter(h=>!used.has(h));if(count>slots)spare.slice(-(count-slots)).forEach(h=>add(lose,h.bee+(h.g?"*":""),1));
 return{get,gift,lose}}
const beyond=(a,b)=>Object.entries(a).map(([k,v])=>[k,v-(b[k]||0)]).filter(x=>x[1]>0);

/* goals: [{i, must}] most important first. Musts go in first, then the rest in order, each kept only if it still fits. */
function optimise(goals,cells50,slots,asGifted){
 const chosen=[],left=[];let plan={placed:[],cost:0,capped:false};
 for(const g of[...goals.filter(g=>g.must),...goals.filter(g=>!g.must)]){
  const ids=[...chosen,g.i],clash=eventClash(ids),p=!clash&&pack(ids,cells50,slots,60000);
  if(p){chosen.push(g.i);plan=p}else left.push({...g,why:clash?"needs a second copy of an event bee":"no room left for its shape"})}
 if(chosen.length)plan=pack(chosen,cells50,slots,400000)||plan;
 return{...build(plan.placed,cells50,slots,asGifted),placed:plan.placed,left,capped:plan.capped}}

/* Turn the chosen spots into a whole hive, moving your own bees in before asking for new ones. */
function build(placed,cells50,slots,asGifted){
 const want=[];placed.forEach(({i,cells})=>cells.forEach((n,k)=>want.push({n,s:LIST[i].slots[k],mut:LIST[i].mut,name:LIST[i].name})));
 const next=Array(50).fill(null),used=new Set(),from=new Map();
 /* Use your best copies of each bee (the same ones changes() counts): gifted ones in gifted places first, and a new
    bee goes in a gifted place before one you'd have to gift. A bee already in its place stays there. */
 for(const name of new Set(want.map(t=>t.s.bee))){const ts=want.filter(t=>t.s.bee===name),mine=[];for(let m=1;m<=50;m++)if(cells50[m-1]&&cells50[m-1].bee===name)mine.push(m);
  mine.sort((a,b)=>worthKeeping(cells50[b-1])-worthKeeping(cells50[a-1])).splice(ts.length);
  for(const[isG,toG]of[[true,true],[true,false],[false,false],[false,true]])for(const inPlace of[true,false])ts.forEach(t=>{if(from.has(t.n)||t.s.g!==toG)return;
   const fit=mine.filter(m=>!used.has(m)&&!!cells50[m-1].g===isG&&(!inPlace||m===t.n)),pick=fit.find(m=>t.mut&&cells50[m-1].m===t.mut)||fit[0];
   if(pick){used.add(pick);from.set(t.n,pick)}})}
 const added=[],gifted=[],mutated=[];
 want.forEach(t=>{const m=from.get(t.n);let b;
  if(m){b={...cells50[m-1]};if(t.s.g&&!b.g){b.g=true;gifted.push(b.bee)}if(t.mut&&b.m!==t.mut){setMut(b,t.mut);mutated.push({bee:b.bee,g:b.g,m:t.mut})}}
  else{b={bee:t.s.bee,g:t.s.g||asGifted,m:t.mut||"",q:""};added.push({bee:b.bee,g:t.s.g,m:t.mut})}
  b.k=t.name;next[t.n-1]=b});
 /* everything else stays where it is if it can; the least valuable bees make way if there isn't room */
 const value=m=>worthKeeping(cells50[m-1]),under=m=>next[m-1]?0:1;
 let spare=[];for(let m=1;m<=50;m++)if(cells50[m-1]&&!used.has(m))spare.push(m);
 const room=slots-want.length,removed=[];
 if(spare.length>room){const out=new Set(spare.slice().sort((a,b)=>value(a)-value(b)||under(a)-under(b)).slice(0,spare.length-room));out.forEach(m=>removed.push(cells50[m-1].bee+(cells50[m-1].g?"*":"")));spare=spare.filter(m=>!out.has(m))}
 const homeless=[];spare.forEach(m=>{const b={...cells50[m-1]};delete b.k;if(m<=slots&&!next[m-1])next[m-1]=b;else homeless.push({b,m})});
 const moved=[];from.forEach((m,n)=>{if(m!==n)moved.push(cells50[m-1].bee+(cells50[m-1].g?"*":""))});
 homeless.forEach(({b})=>{for(let n=1;n<=slots;n++)if(!next[n-1]){next[n-1]=b;moved.push(b.bee+(b.g?"*":""));return}});
 return{next,added,removed,gifted,mutated,moved}}

/* ---- the screen ---- */
let goals=[];try{goals=JSON.parse(localStorage.getItem("goals")||"[]").map(g=>({i:LIST.findIndex(c=>c.name===g.n),must:!!g.must})).filter(g=>g.i>=0)}catch(e){goals=[]}
let found=null;
const keepGoals=()=>{if(!demoing)try{localStorage.setItem("goals",JSON.stringify(goals.map(g=>({n:LIST[g.i].name,must:g.must}))))}catch(e){}};
function goalList(){found=null;$("optout").innerHTML="";view("pick");keepGoals();
 $("optgoals").innerHTML=goals.map((g,k)=>`<li data-k="${k}"><span class="rank" title="Drag to reorder"><i aria-hidden="true">⠿</i>${k+1}</span>${shape(g.i)}<div class="what"><b>${LIST[g.i].name}</b><small>${LIST[g.i].fx}</small>${needs(g.i)}</div>
  <label class="must"><input type="checkbox" data-o="must" ${g.must?"checked":""}>Must</label>
  <span class="order"><button type="button" data-o="up" aria-label="Higher priority" ${k?"":"disabled"}>▲</button><button type="button" data-o="down" aria-label="Lower priority" ${k<goals.length-1?"":"disabled"}>▼</button></span>
  <button type="button" data-o="del" class="danger" aria-label="Remove ${LIST[g.i].name}">✕</button></li>`).join("")||empty(comboPic(),"No combos picked","Tap the ones you want in the list above.");
 $("optrun").disabled=!goals.length;$("optn").textContent=goals.length?goals.length+" picked":"";suggest()}
const total=o=>Object.values(o).reduce((a,v)=>a+v,0);
/* What picking this combo adds to your shopping list, on top of the other picks. */
function cost(i){const others=goals.map(g=>g.i).filter(x=>x!==i),ids=[...others,i];
 /* only if this combo itself asks for an event bee that it, or another pick, already takes */
 const uses=b=>ids.reduce((a,x)=>a+LIST[x].slots.filter(s=>s.bee===b).length,0);if(LIST[i].slots.some(s=>RARITY[s.bee]==="Event"&&uses(s.bee)>1))return{no:"Needs a second copy of an event bee"};
 if(ids.reduce((a,x)=>a+LIST[x].slots.length,0)>owned)return{no:"No room left with your other picks"};
 const a=changes(ids,hive,owned),b=changes(others,hive,owned),d={get:beyond(a.get,b.get),gift:beyond(a.gift,b.gift),lose:beyond(a.lose,b.lose)};
 return d}
function chip(k,v=1){const g=k.endsWith("*"),b=g?k.slice(0,-1):k;
 return`<span class="need"><svg viewBox="-30 -28 60 56" aria-hidden="true">${face(b,0,0,27,g)}${marks(0,0,27,g,"","",{bee:b},true)}</svg>${v>1?v+"× ":""}${g?"Gifted ":""}${b}</span>`}
function costLine(c){if(c.no)return`<span class="cost"><em class="no">${c.no}</em></span>`;
 const row=(cls,label,list)=>list.length?`<span class="cost ${cls}"><em>${label}</em>${list.map(([k,v])=>chip(k,v)).join("")}</span>`:"";
 return row("get","Add",c.get)+row("get","Gift",c.gift)+row("lose","Remove",c.lose)||`<span class="cost get"><em>No bees added or removed</em></span>`}

/* Every combo, so you can pick by what it does without knowing its name; the ones your hive is closest to come first. */
function suggest(){const q=$("optsearch").value.trim().toLowerCase(),picked=new Set(goals.map(g=>g.i)),box=$("optfind"),top=box.scrollTop;
 box.innerHTML=LIST.map((c,i)=>({c,i,cost:cost(i),alone:changes([i],hive,owned).get})).filter(({c})=>!q||(c.name+" "+c.fx+" "+c.slots.map(s=>s.bee).join(" ")+" "+c.mut).toLowerCase().includes(q)).sort((a,b)=>total(a.alone)-total(b.alone))
  .map(({c,i,cost})=>`<li><button type="button" data-add="${i}" aria-pressed="${picked.has(i)}">${shape(i)}<span class="what"><b>${c.fx}</b><small>${c.name}</small>${needs(i)}</span><span class="tick" aria-hidden="true">${picked.has(i)?"✓":"+"}</span>${costLine(cost)}</button></li>`).join("")||`<li class="nomatch">Nothing matches.</li>`;
 box.scrollTop=top}

/* a small drawing of the suggested hive, with the combos outlined */
function preview(r){let s="",lines="";for(let n=1;n<=50;n++){const[x,y]=pos(n),h=r.next[n-1];
  s+=`<g opacity="${n>owned?.28:1}">`+(h?face(h.bee,x,y,R-1,h.g)+marks(x,y,R,h.g,h.m,h.q,h,true):`<polygon points="${hexPts(x,y,R-2)}" fill="#ffe08a" stroke="#a87300" stroke-width="3"/>`)+`</g>`}
 r.placed.forEach(p=>{const[d,c]=border(p.cells.map(pos),col(p.i),R);lines+=d+c});
 return`<svg class="optboard" viewBox="4 13 390 858" role="img" aria-label="Suggested hive">${s}${lines}</svg>`}
/* ---- the result tab ---- */
const sign=(c,d)=>`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="${c}"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SIGN={fit:()=>sign("#2e7d32","M7 12.5l3.5 3.5L17 9"),add:()=>sign("#2e7d32","M12 7v10M7 12h10"),remove:()=>sign("#c0392b","M7 12h10"),gift:()=>wimg(STARURL),mutate:()=>wimg(NEONURL),
 move:()=>sign("#1d6fb0","M7 9h10l-3-3M17 15H7l3 3"),bad:()=>sign("#c0392b","M12 6v7M12 17.5v.1")};
const grouped=list=>{const n=new Map();list.forEach(k=>n.set(k,(n.get(k)||0)+1));return[...n]};
const card=(icon,title,n,body,c="")=>body?`<li class="${c}"><h4>${SIGN[icon]()}<span>${title}</span>${n?`<i>${n}</i>`:""}</h4><div class="chips">${body}</div></li>`:"";
/* A bee as a tile: its icon (starred if gifted), how many, its name, and any mutation it needs. */
function tile(k,v,mut){const g=k.endsWith("*"),b=g?k.slice(0,-1):k,t=`${v} × ${g?"Gifted ":""}${b} Bee${mut?", "+mut+" mutation":""}`;
 return`<span class="tile" role="img" aria-label="${t}" title="${t}"><svg viewBox="-30 -30 60 58">${face(b,0,0,27,g)}${marks(0,0,27,g,"","",{bee:b},true)}${mut?badge(17,16,11,mut):""}</svg>${v>1?`<i>×${v}</i>`:""}<small>${b}</small></span>`}
const bees=list=>grouped(list).map(([k,v])=>tile(k,v)).join("");
const combo=(i,why)=>`<span class="combochip">${shape(i)}<span><b>${LIST[i].name}</b><small>${why||LIST[i].fx}</small></span></span>`;
function report(r){const still=best(matches(r.next),r.next),lost=ACT.filter(a=>!still.some(m=>LIST[m.i].name===LIST[a.i].name)).map(a=>a.i);
 const must=r.left.filter(g=>g.must),other=r.left.filter(g=>!g.must);
 const withMut=list=>{const n=new Map();list.forEach(a=>{const k=a.bee+(a.g?"*":"")+"|"+(a.m||"");n.set(k,(n.get(k)||0)+1)});return[...n].map(([k,v])=>{const[b,m]=k.split("|");return tile(b,v,m)}).join("")};
 const same=!r.added.length&&!r.removed.length&&!r.gifted.length&&!r.mutated.length&&!r.moved.length;
 $("optout").innerHTML=`<h3>${r.placed.length} of ${goals.length} combos fit · ${r.added.length} new bee${r.added.length===1?"":"s"} needed</h3>
  <div class="optres">${preview(r)}<ul>
  ${card("bad","Can't fit (marked Must)",must.length,must.map(g=>combo(g.i,g.why)).join(""),"bad")}
  ${card("bad","Left out",other.length,other.map(g=>combo(g.i,g.why)).join(""),"bad")}
  ${card("add","Get",r.added.length,withMut(r.added))}
  ${card("remove","Remove",r.removed.length,bees(r.removed))}
  ${card("gift","Gift",r.gifted.length,bees(r.gifted.map(b=>b+"*")))}
  ${card("mutate","Mutate",r.mutated.length,withMut(r.mutated))}
  ${card("move","Move to a new slot",r.moved.length,bees(r.moved))}
  ${card("bad","Combos you'd lose",lost.length,lost.map(i=>combo(i)).join(""),"bad")}
  ${same?card("fit","Nothing to change",0,"Your hive already has these."):""}
  </ul></div>
  ${r.capped?`<p class="optnote">There were too many ways to arrange these to check them all, so a layout with fewer moves may exist.</p>`:""}
  <div class="dbtns"><span class="grow"></span><button type="button" class="main" id="optapply" ${r.placed.length&&!same?"":"disabled"}>Use this hive</button></div>
  ${r.placed.length?`<p class="optsupport">Did this save you some time? <a href="https://ko-fi.com/granddom" target="_blank" rel="noopener noreferrer">Support me here</a></p>`:""}`}
/* The dialog's two tabs: choosing combos, and what the optimiser suggests. */
function view(v){$("optpick").hidden=v!=="pick";$("optout").hidden=v!=="out";$("opttabs").querySelectorAll("button").forEach(b=>{b.classList.toggle("on",b.dataset.view===v);b.setAttribute("aria-selected",b.dataset.view===v)});
 $("opttabs").querySelector("[data-view=out]").disabled=!found}
$("openopt").onclick=$("openopt2").onclick=$("openopt3").onclick=()=>{drop();panels();draw();$("optsearch").value="";goalList();$("optim").showModal();$("optfind").scrollTop=0};
$("optsearch").oninput=()=>{suggest();$("optfind").scrollTop=0};
$("optfind").onclick=e=>{const b=e.target.closest("[data-add]");if(!b)return;const i=+b.dataset.add,k=goals.findIndex(g=>g.i===i);if(k<0)goals.push({i,must:false});else goals.splice(k,1);goalList()};
$("optgoals").onclick=e=>{const b=e.target.closest("[data-o]"),li=e.target.closest("li[data-k]");if(!b||!li)return;const k=+li.dataset.k,o=b.dataset.o;
 if(o==="must")goals[k].must=b.checked;else if(o==="del")goals.splice(k,1);else{const j=o==="up"?k-1:k+1;[goals[k],goals[j]]=[goals[j],goals[k]]}goalList()};
/* Drag a picked combo to change its priority. A mouse can take the row anywhere; a finger takes it by the grip,
   so the rest of the row still scrolls. The arrows do the same from the keyboard. */
let lifted=null;
/* The row comes out of the list and follows the pointer; a gap the same size shows where it will go. */
$("optgoals").onpointerdown=e=>{const li=e.target.closest("li[data-k]");if(lifted||!li||e.button||e.target.closest("button,label,input"))return;
 if(e.pointerType!=="mouse"&&!e.target.closest(".rank"))return;e.preventDefault();$("optgoals").setPointerCapture(e.pointerId);
 const r=li.getBoundingClientRect(),hole=document.createElement("li");hole.className="hole";hole.style.height=r.height+"px";$("optgoals").insertBefore(hole,li);
 Object.assign(li.style,{width:r.width+"px",left:r.left+"px",top:r.top+"px"});li.classList.add("lifted");
 /* "fixed" may be measured from the dialog rather than the screen, so correct for wherever it actually landed */
 const at_=li.getBoundingClientRect(),fix={x:r.left-(at_.left+at_.width/2-r.width/2),y:r.top-(at_.top+at_.height/2-r.height/2)};
 lifted={li,hole,dx:e.clientX-r.left-fix.x,dy:e.clientY-r.top-fix.y};li.style.left=r.left+fix.x+"px";li.style.top=r.top+fix.y+"px"};
const inOrder=()=>[...$("optgoals").children].filter(x=>x!==lifted.li).map(x=>x===lifted.hole?lifted.li:x);
$("optgoals").onpointermove=e=>{if(!lifted)return;const{li,hole,dx,dy}=lifted,list=$("optgoals"),box=list.scrollHeight>list.clientHeight?list:$("optim"),r=box.getBoundingClientRect();li.style.left=e.clientX-dx+"px";li.style.top=e.clientY-dy+"px";
 if(e.clientY<r.top+50)box.scrollTop-=12;else if(e.clientY>r.bottom-50)box.scrollTop+=12;
 const next=[...$("optgoals").children].find(x=>{if(x===li||x===hole)return false;const b=x.getBoundingClientRect();return e.clientY<b.top+b.height/2})||null;
 $("optgoals").insertBefore(hole,next);inOrder().forEach((x,k)=>x.querySelector(".rank").lastChild.textContent=k+1)};
const letGo=keep=>{if(!lifted)return;const{li,hole}=lifted,order=inOrder().map(x=>+x.dataset.k),moved=order.some((k,j)=>k!==j);
 li.classList.remove("lifted");li.removeAttribute("style");if(keep)$("optgoals").insertBefore(li,hole);hole.remove();lifted=null;
 if(keep&&moved){goals=order.map(k=>goals[k]);goalList()}else[...$("optgoals").querySelectorAll("li[data-k] .rank")].forEach((x,k)=>x.lastChild.textContent=k+1)};
$("optgoals").onpointerup=()=>letGo(true);$("optgoals").onpointercancel=$("optgoals").onlostpointercapture=()=>letGo(false);

$("optmine").onclick=()=>{let n=0;ACT.forEach(m=>{if(!goals.some(g=>g.i===m.i)){goals.push({i:m.i,must:false});n++}});if(!n)toast(ACT.length?"Those are already on the list":"There are no combos on your hive yet");goalList()};
$("optempty").onclick=()=>{if(goals.length)ask("Clear the list?","This removes every combo you picked for the optimizer.","Clear list",()=>{goals=[];goalList()})};
$("optrun").onclick=()=>{const b=$("optrun");b.disabled=true;b.textContent="Working…";
 setTimeout(()=>{found=optimise(goals,hive,owned,gift);report(found);b.disabled=false;b.textContent="Optimize";go("out")},30)};
const go=v=>{view(v);$("optim").scrollTop=0};
$("opttabs").onclick=e=>{const b=e.target.closest("[data-view]");if(b)go(b.dataset.view)};
$("optout").onclick=e=>{if(e.target.id!=="optapply"||!found)return;snap();hive=found.next;$("optim").close();all();toast("Hive updated. Undo brings the old one back.")};
