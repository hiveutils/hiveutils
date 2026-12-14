/* true while the tutorial is practising: the hive, amulets and optimizer list are not saved */
let demoing=false;
/* noted now, as opening a shared hive takes the code off the address */
const CAME_ON_LINK=location.hash.startsWith("#h=");
/* A new mutation or beequip starts without the old one's numbers. */
const setMut=(b,m)=>{if((b.m||"")!==m){b.m=m;delete b.mv}},setEquip=(b,q)=>{if((b.q||"")!==q){b.q=q;delete b.ev;delete b.ex}};
/* Why a beequip can't go on a bee, or "" if it can. Ability needs aren't tracked, so they are only shown. */
function refuse(q,h){const e=EQUIP[q];if(e.who&&!e.who.some(w=>w===h.bee||w===RARITY[h.bee]||(w==="Red"&&RED.includes(h.bee))||(w==="Blue"&&BLUE.includes(h.bee))))return`${q} can't go on ${h.bee} Bee`;
 if(e.need==="gifted"&&!h.g)return`${q} needs a gifted bee`;
 if(e.need==="mutation"&&!h.m)return`${q} needs a bee with a mutation`;
 if(e.need.endsWith(" mutation")&&h.m!==e.need.slice(0,-9))return`${q} needs the ${e.need}`;return""}
const worn=(cells,q)=>cells.filter(x=>x&&x.q===q).length;
/* a hive wears 15 beequips at most; changing the one a bee already has doesn't count as another */
const MAXEQUIPS=15,equipsFull=b=>!b.q&&hive.filter(x=>x&&x.q).length>=MAXEQUIPS,FULLTEXT=`A hive can wear ${MAXEQUIPS} beequips at most`;
function clean(){const n={};let gone=0,total=0;hive.forEach(h=>{if(!h||!h.q)return;n[h.q]=(n[h.q]||0)+1;if(!Object.hasOwn(EQUIP,h.q)||refuse(h.q,h)||n[h.q]>EQUIP[h.q].max||++total>MAXEQUIPS){delete h.q;delete h.ev;delete h.ex;gone++}});if(gone)toast("Removed a beequip that no longer fits")}
const brushOf=(type,value)=>({kind:"brush",type,value,name:value||(type==="m"?"no mutation":"no beequip"),shape:[]});
let lastMut="Attack",lastEquip="Bandage",stroke=false;
/* Apply the brush to one slot. A whole swipe counts as one undo step. */
function brushAt(n){const h=hive[n-1];if(!h)return;const r=result(held,n);
 if(!r){const e=EQUIP[held.value];return toast(refuse(held.value,h)||equipsFull(h)&&FULLTEXT||`Only ${e.max} ${held.value} allowed per hive`)}
 if((h[held.type]||"")===held.value)return;if(!stroke){snap();stroke=true}hive=r.next;all();
 const e=held.type==="q"&&EQUIP[held.value];if(e&&e.need.endsWith("ability"))toast(`Check this bee has the ${e.need}`)}
const fits=(s,h)=>h&&h.bee===s.bee&&(!s.g||h.g);
function matches(hive){const out=[];LIST.forEach((co,i)=>{const s0=co.slots[0];for(let n=1;n<=50;n++){const[c,u]=cell(n),dc=c-s0.c,du=u-s0.u;if((dc+du)&1)continue;
 const cells=[];if(co.slots.every(s=>{const m=at[[s.c+dc,s.u+du]];if(!m)return false;const h=hive[m-1];if(!fits(s,h)||(co.mut&&h.m!==co.mut))return false;cells.push(m);return true}))out.push({i,cells})}});return out}
/* When the same bees could form a combo in several places, the spot the player put it in wins: those slots carry the combo's name in "k". */
function best(ms,v=hive){let top=[],score=0,steps=0;const own=m=>m.cells.filter(c=>v[c-1]&&v[c-1].k===LIST[m.i].name).length;
 /* the most that could still be added from each match on: a branch that can't beat the best found is skipped */
 const worth=ms.map(m=>100+m.cells.length+own(m)*10),rest=[];rest[ms.length]=0;for(let k=ms.length-1;k>=0;k--)rest[k]=rest[k+1]+worth[k];
 (function go(k,used,ids,pick,sc){if(sc>score){score=sc;top=pick.slice()}if(k>=ms.length||sc+rest[k]<=score||steps++>60000)return;
 const m=ms[k];if(!ids.has(m.i)&&m.cells.every(c=>!used.has(c))){m.cells.forEach(c=>used.add(c));ids.add(m.i);pick.push(m);go(k+1,used,ids,pick,sc+worth[k]);pick.pop();ids.delete(m.i);m.cells.forEach(c=>used.delete(c))}
 go(k+1,used,ids,pick,sc)})(0,new Set(),new Set(),[],0);return top}
const snap=()=>{past.push(JSON.stringify(hive));future=[];if(past.length>80)past.shift()};
const step=(from,to)=>{if(!from.length)return;to.push(JSON.stringify(hive));hive=JSON.parse(from.pop());drop();all()};
/* A held thing is a shape of one or more bees. "from" lists the slots it was picked up from. */
const single=(bee,g,m)=>({kind:"bee",name:bee,shape:[{c:1,u:2,bee,g,m:m||""}]});
const group=i=>({kind:"combo",i,name:LIST[i].name,shape:LIST[i].slots.map(s=>({c:s.c,u:s.u,bee:s.bee,g:s.g,m:LIST[i].mut}))});
const lift=(cells,grab,name,ci)=>({kind:"move",ci,name,from:cells,grab:cells.indexOf(grab),shape:cells.map(n=>{const[c,u]=cell(n);return{c,u,...hive[n-1]}})});
function spot(h,n){const q=h.shape,[c,u]=cell(n),mc=q.reduce((a,s)=>a+s.c,0)/q.length,mu=q.reduce((a,s)=>a+s.u,0)/q.length;
 const order=q.slice().sort((p,r)=>Math.hypot(p.c-mc,p.u-mu)-Math.hypot(r.c-mc,r.u-mu));if(h.grab>=0)order.unshift(q[h.grab]);
 for(const k of order){const cells=q.map(s=>at[[s.c+c-k.c,s.u+u-k.u]]);if(cells.every(Boolean))return cells}return null}
/* Work out what the hive would look like after dropping, so preview and drop always agree. */
function result(h,n){if(h.kind==="brush"){const b=hive[n-1],v=h.value;if(!b||(h.type==="q"&&v&&b.q!==v&&(refuse(v,b)||equipsFull(b)||worn(hive,v)>=EQUIP[v].max)))return null;const next=hive.slice(),nb={...b};(h.type==="q"?setEquip:setMut)(nb,v);next[n-1]=nb;return{cells:[n],next}}
 const cells=spot(h,n);if(!cells)return null;const next=hive.slice(),from=h.from||[];
 const out=cells.map(m=>hive[m-1]).filter((b,k)=>b&&!from.includes(cells[k]));from.forEach(m=>next[m-1]=null);
 h.shape.forEach((s,k)=>{const old=hive[cells[k]-1],same=h.kind==="combo"&&old&&old.bee===s.bee;
  let b;const{c,u,...own}=s;
  if(h.kind!=="combo"){b={...own,m:s.m||"",q:s.q||""};if(h.ci==null)delete b.k}
  else{b=same?{...old}:{bee:s.bee,m:"",q:""};b.g=s.g||(same?old.g:gift);if(s.m)setMut(b,s.m)}
  if(RARITY[b.bee]==="Event")next.forEach((x,j)=>{if(x&&x.bee===b.bee&&!cells.includes(j+1))next[j]=null});next[cells[k]-1]=b});
 /* bees pushed out by a move take the slots it left; "moved" says where they went, so they can be marked too */
 const moved=[];
 if(h.kind==="move")from.filter(m=>!cells.includes(m)).forEach(m=>{if(out.length){next[m-1]=out.shift();moved.push(m)}});
 const ci=h.kind==="combo"?h.i:h.ci;
 if(ci!=null){const nm=LIST[ci].name;next.forEach((x,j)=>{if(x&&x.k===nm&&!cells.includes(j+1)){const y={...x};delete y.k;next[j]=y}});cells.forEach(c=>{if(next[c-1])next[c-1]={...next[c-1],k:nm}})}
 /* "swapped" is where the carried bees push others out; "moved" is where those end up */
 const swapped=moved.length?cells.filter(c=>hive[c-1]&&!from.includes(c)):[];
 return{cells,next,moved,swapped}}
function put(n){const r=result(held,n);if(!r)return toast("That doesn't fit there"),false;
 const changed=JSON.stringify(r.next)!==JSON.stringify(hive);
 const added=held.kind==="brush"||!changed?[]:held.kind==="move"?[...r.cells,...r.moved]:r.cells.filter(c=>!hive[c-1]||hive[c-1].bee!==r.next[c-1].bee);
 if(changed){snap();hive=r.next}
 if(added.length)flash(added,held.kind==="move"?"":"NEW",r.swapped,r.moved);
 if(held.kind!=="bee"){toast(held.name+(held.kind==="move"?" moved":" placed"));held=null;panels()}all();return true}
function drop(){held=null;sel=null;picking=false;armed=hover=null;ghost();closeMenu()}
function hold(h){sel=null;closeMenu();held=h;armed=null;panels();draw()}
function remove(cells){snap();cells.forEach(n=>hive[n-1]=null);sel=null;closeMenu();all()}
