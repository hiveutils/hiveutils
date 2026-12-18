/* What is being dragged is drawn as itself, at the size it will be on the hive, held by the bee that lands on the slot. */
let ghostOf;
function ghost(e){const g=$("ghost");if(!drag||!drag.on||!e||!held||!held.shape){g.hidden=true;return}
 const scale=$("board").getScreenCTM()?.a||1,key=held.shape.map(s=>[s.bee,s.g,s.c,s.u]).join()+"|"+held.grab+"|"+scale.toFixed(3);
 if(key!==ghostOf){ghostOf=key;const q=held.shape,mc=q.reduce((a,s)=>a+s.c,0)/q.length,mu=q.reduce((a,s)=>a+s.u,0)/q.length;
  const at=held.grab>=0?q[held.grab]:q.slice().sort((a,b)=>Math.hypot(a.c-mc,a.u-mu)-Math.hypot(b.c-mc,b.u-mu))[0];
  const P=q.map(s=>[(s.c-at.c)*R*1.5,-(s.u-at.u)*H/2]),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs)-R,y0=Math.min(...ys)-R,w=Math.max(...xs)+R-x0,h=Math.max(...ys)+R-y0;
  g.innerHTML=`<svg viewBox="${x0} ${y0} ${w} ${h}" width="${w*scale}" height="${h*scale}">${q.map((s,i)=>face(s.bee,...P[i],R-1,s.g??gift)).join("")}</svg>`;g.dataset.x=x0*scale;g.dataset.y=y0*scale}
 g.hidden=false;g.style.left=e.clientX+ +g.dataset.x+"px";g.style.top=e.clientY+ +g.dataset.y+"px"}
function closeMenu(){$("menu").hidden=true}
const COMPACT=matchMedia("(max-width:1100px)"),TOUCH=matchMedia("(pointer:coarse)");
const sheet=name=>{document.body.dataset.sheet=name||"";document.querySelectorAll("#dock button").forEach(b=>b.classList.toggle("on",!!name&&b.dataset.open===(name==="active"?"active":tab)))};
function place(el,n){const b=$("board").querySelector(`g[data-n="${n}"]`).getBoundingClientRect();el.hidden=false;el.dataset.n=n;if(COMPACT.matches){el.style.left=el.style.top="";el.classList.toggle("up",b.top+b.height/2>innerHeight/2);return}let x=b.right+30;if(x+el.offsetWidth>innerWidth-8)x=b.left-el.offsetWidth-30;/* room for the line back to the slot */
 el.style.left=Math.max(8,x)+"px";el.style.top=Math.max(8,Math.min(b.top-20,innerHeight-el.offsetHeight-8))+"px"}
/* The bee menu: a box each for the bee, its mutation and its beequip, then the actions. */
let eqOpen=false;
const eqMine=h=>h.q?`<span class="eqpic">${eqIcon(h.q)}</span>${statList(h.q,h)||"<p>No stats listed</p>"}`:"";
function details(h){
 const choices=Object.keys(EQUIP).sort().filter(q=>h.q===q||(!refuse(q,h)&&!equipsFull(h)&&worn(hive,q)<EQUIP[q].max));
 const bee=`<section class="msec"><h4>Bee</h4>${toggleRow(h.g,'data-a="gift"',"Gifted",starSvg)}
  <label class="field">Level<input data-f="lv" type="number" min="1" max="25" inputmode="numeric" placeholder="1" value="${h.lv||""}"></label>
  ${h.alt?`<div class="altrow"><svg viewBox="-30 -28 60 56">${face(h.alt.bee,0,0,27,h.alt.g)}</svg><span>Alternative: <b>${h.alt.bee}</b></span><button data-a="swap">Swap</button><button data-a="noalt" class="danger">Remove</button></div>`
  :`<div class="altrow"><span>No alternative bee</span><button data-a="alt">Add one</button></div>`}</section>`;
 const mut=`<section class="msec"><h4>Mutation</h4><div class="muts">${["",...Object.keys(MUT)].map(k=>`<button data-mut="${k}" class="${h.m===k?"on":""}" style="--k:${k?MUT[k][0]:"#8a96a3"}"><svg viewBox="-9 -9 18 18">${k?badge(0,0,9,k):'<circle r="8" fill="none" stroke="#a99d85" stroke-width="1.5"/><path d="M-5 5L5-5" stroke="#a99d85" stroke-width="1.5"/>'}</svg>${k||"None"}</button>`).join("")}</div>
  ${h.m?`<label class="field">${h.m} value<input data-f="mv" maxlength="12" placeholder="e.g. +35%" value="${esc(h.mv||"")}"></label>`:""}</section>`;
 let eq=`<section class="msec"><h4>Beequip</h4><div class="eqpick"><button type="button" class="eqcur" data-a="eqlist" aria-expanded="${eqOpen}">${eqIcon(h.q)}<span>${h.q||"No beequip"}</span><i class="chev"></i></button>
  ${eqOpen?`<ul class="eqopts">${["",...choices].map(q=>`<li><button type="button" data-eq="${q}" class="${(h.q||"")===q?"on":""}">${eqIcon(q)}<span>${q||"None"}</span></button></li>`).join("")}</ul>`:""}</div>`;
 if(equipsFull(h))eq+=`<p><small>${FULLTEXT}. Take one off another bee first.</small></p>`;
 if(h.q)eq+=`<div class="eqmine">${eqMine(h)}</div>`;
 if(h.q&&ROLLS[h.q])eq+=`<div class="vals">${ROLLS[h.q].map(([kind,name,range],i)=>kind==="A"
   ?(range==="wax"?`<label class="wide2"><input type="checkbox" data-ex="${name}" ${(h.ex||[]).includes(name)?"checked":""}>${name} ability (waxed)</label>`:`<b class="wide2">Gives ${name}</b>`)
   :`<span>${name}${kind==="H"?" (hive)":""}</span><input data-ev="${i}" maxlength="12" placeholder="${range==="wax"?"waxed":range}" aria-label="${name}" value="${esc((h.ev||{})[i]||"")}">`).join("")}</div>`;
 return bee+mut+eq+"</section>"}
function menu(){const m=$("menu");if(!sel)return closeMenu();$("tip").hidden=true;const h=hive[sel-1],act=ACT[OWN[sel]];
 m.classList.toggle("picker",!h||!!picking);
 if(!h||picking)m.innerHTML=`<header><b>${picking==="alt"?"Alternative bee":h?"Change bee":"Add a bee"} · slot ${sel}</b><button data-a="close" aria-label="Close">✕</button></header><div class="pick">${beeGroups("data-pick")}</div>`;
 else m.innerHTML=`<header><svg viewBox="-30 -28 60 56">${split(h,0,0,27,"m")}${marks(0,0,27,h.g,h.m,h.q,h)}</svg><div><b>${h.bee} Bee</b><small>${RARITY[h.bee]} · slot ${sel}</small></div><button data-a="close" aria-label="Close">✕</button></header>
 ${act?`<div class="incombo"><div class="cmbhead">${shape(act.i)}<div><b>${LIST[act.i].name}</b><small>${effects(act.i)}</small></div></div><div class="acts"><button data-a="movec">Move combo</button><button data-a="removec" class="danger">Remove combo</button>${h.m?`<button data-a="mutc">${h.m} on all</button>`:""}</div></div>`:""}
 ${details(h)}
 <div class="acts mfoot"><button data-a="move">Move</button><button data-a="copy">Place more</button><button data-a="change">Change bee</button><button data-a="remove" class="danger">Remove</button></div>`;
 place(m,sel)}
function open(n){sel=n;picking=false;eqOpen=false;draw();menu();const m=$("menu");m.classList.add("arming");clearTimeout(open.t);open.t=setTimeout(()=>m.classList.remove("arming"),450)}
$("menu").addEventListener("click",e=>{e.stopPropagation();const el=e.target.closest("[data-a],[data-mut],[data-pick],[data-eq]");if(!el)return;const d=el.dataset,n=sel,h=hive[n-1],act=ACT[OWN[n]];
 if(d.pick){snap();
  if(picking==="alt")h.alt={bee:d.pick,g:gift,m:"",q:""};
  else{const b={...h,bee:d.pick,g:h?h.g:gift,m:h?h.m:"",q:h?h.q:""};if(RARITY[b.bee]==="Event")hive=hive.map(x=>x&&x.bee===b.bee?null:x);hive[n-1]=b}
  picking=false;all();return menu()}
 if(d.a==="alt"){picking="alt";return menu()}
 if(d.a==="eqlist"){eqOpen=!eqOpen;return menu()}
 if(d.eq!==undefined){snap();setEquip(h,d.eq);eqOpen=false;all();return menu()}
 if(d.a==="noalt"){snap();delete h.alt;all();return menu()}
 if(d.a==="swap"){snap();const{alt,...main}=h,b={...alt,alt:main};if(RARITY[b.bee]==="Event")hive=hive.map(x=>x&&x.bee===b.bee?null:x);hive[n-1]=b;all();return menu()}
 if(d.mut!==undefined){snap();setMut(h,d.mut);all();return menu()}
 if(d.a==="gift"){snap();h.g=!h.g;all();return menu()}
 if(d.a==="close"){sel=null;closeMenu();return draw()}
 if(d.a==="change"){picking=true;return menu()}
 if(d.a==="remove")return remove([n]);
 if(d.a==="removec")return remove(act.cells);
 if(d.a==="mutc"){snap();act.cells.forEach(c=>setMut(hive[c-1],h.m));all();return menu()}
 if(d.a==="copy"){const k=single(h.bee,h.g,h.m);if(h.lv)k.shape[0].lv=h.lv;if(h.mv)k.shape[0].mv=h.mv;return hold(k)}
 if(d.a==="move")return hold(lift([n],n,h.bee));
 if(d.a==="movec")return hold(lift(act.cells,n,LIST[act.i].name,act.i))});
/* Typed values are saved as you leave the box; only the beequip list redraws the editor. */
$("menu").addEventListener("change",e=>{const el=e.target,h=hive[sel-1];if(!h)return;const d=el.dataset,v=el.value.trim();snap();
 if(d.f==="lv"){const n=Math.round(+v);if(v&&n>=1)h.lv=Math.min(25,n);else delete h.lv;el.value=h.lv||""}
 else if(d.f==="mv"){if(v)h.mv=v.slice(0,12);else delete h.mv}
 else if(d.f==="q"){setEquip(h,v);all();return menu()}
 else if(d.ev!==undefined){const ev={...h.ev};if(v)ev[d.ev]=v.slice(0,12);else delete ev[d.ev];if(Object.keys(ev).length)h.ev=ev;else delete h.ev}
 else if(d.ex!==undefined){const ex=(h.ex||[]).filter(a=>a!==d.ex);if(el.checked)ex.push(d.ex);if(ex.length)h.ex=ex;else delete h.ex}
 all();if(d.ev!==undefined&&h.q){const c=$("menu").querySelector(".eqmine");if(c)c.innerHTML=eqMine(h)}});
/* Short messages about what you just did appear where the hint sits, above the hive. */
let note="",noteTimer;
function toast(m){const t=$("toast");t.textContent=m;t.style.bottom=(COMPACT.matches&&$("dock").offsetHeight?$("dock").offsetHeight+14:24)+"px";t.classList.add("show");clearTimeout(noteTimer);noteTimer=setTimeout(()=>t.classList.remove("show"),2600)}
function tip(e,n){const t=$("tip"),h=n&&hive[n-1];if(!h||held||sel||drag){t.hidden=true;return}const m=ACT[OWN[n]],fact=(text,icon="")=>`<span class="fact">${icon}${text}</span>`;
 t.innerHTML=`<header><svg viewBox="-30 -28 60 56">${face(h.bee,0,0,27,h.g)}</svg><div><b>${h.bee} Bee</b><small>${RARITY[h.bee]} · slot ${n}</small></div></header><div class="facts">`
  +fact("Level "+(h.lv||1))+(h.g?fact("Gifted",wimg(STARURL)):"")
  +(h.m?fact(h.m+(h.mv?" "+esc(h.mv):""),`<svg viewBox="-9 -9 18 18">${badge(0,0,9,h.m)}</svg>`):"")+(h.q?fact(h.q,eqIcon(h.q)):"")+(h.alt?fact("or "+h.alt.bee+" Bee"):"")+`</div>`
  +(m?`<div class="in cmbhead">${shape(m.i)}<div><b>${LIST[m.i].name}</b>${effects(m.i)}</div></div>`:`<div class="in" style="--c:var(--line)"><small>Not part of a combo</small></div>`);
 if(!COMPACT.matches)return place(t,n);
 t.hidden=false;t.style.left=Math.min(e.clientX+16,innerWidth-t.offsetWidth-8)+"px";t.style.top=Math.max(8,Math.min(e.clientY+16,innerHeight-t.offsetHeight-8))+"px"}
const slotAt=e=>{const el=document.elementFromPoint(e.clientX,e.clientY),g=el&&el.closest("#grid g[data-n]");return g?+g.dataset.n:null};
