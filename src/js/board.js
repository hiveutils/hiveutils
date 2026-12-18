function draw(){let s="",lines="",mk="",lv="";const r=held&&hover?result(held,hover):null,view=r?r.next:hive,lifted=n=>!r&&held&&held.from&&held.from.includes(n),op=k=>hi===null||k===hi?1:.25;
 /* what a placement would do, slot by slot, so new bees never look like the ones already there */
 const was=r&&held.from||[],change={};
 /* with a beequip in hand, every bee is coloured by whether it can wear it */
 const eq=held&&held.kind==="brush"&&held.type==="q"&&held.value,full=eq&&worn(hive,eq)>=EQUIP[eq].max;
 if(r&&!eq){r.cells.forEach(n=>{const old=was.includes(n)?null:hive[n-1];change[n]=!old?"new":old.bee===view[n-1]?.bee?"kept":"swap"});
  for(let n=1;n<=50;n++)if(hive[n-1]&&!view[n-1]&&!was.includes(n))change[n]="gone";
  (r.swapped||[]).forEach(n=>change[n]="swap");(r.moved||[]).forEach(n=>change[n]="out")}
 else if(!eq&&fresh&&fresh.on===hive)fresh.cells.forEach(n=>{if(hive[n-1])change[n]=fresh.out.includes(n)?"out":fresh.swapped.includes(n)?"swap":"new"});
 const fade=r&&held.kind!=="brush",label=r?held.kind==="move"||held.kind==="brush"?"":"NEW":fresh&&fresh.label;
 for(let n=1;n<=50;n++){const[x,y]=pos(n),h=view[n-1],k=OWN[n];
  const o=lifted(n)?.35:n>owned?.28:fade&&h&&!change[n]?.4:op(k);s+=`<g data-n="${n}" opacity="${o}">`+(h?split(h,x,y,R-1,n):`<polygon points="${hexPts(x,y,R-2)}" class="empty"/><text x="${x}" y="${y+9}" text-anchor="middle" class="num">+</text>`)+`</g>`;
  if(h){mk+=`<g opacity="${o}">${marks(x,y,R,h.g,h.m,h.q,h,true)}</g>`;lv+=`<g opacity="${o}">${levelTag(x,y,R,h,h.m)}</g>`}}
 const on=r?best(matches(view),view):ACT;
 /* each combo is drawn whole, one over the next, with the two blues last so they are never covered */
 const blue=m=>["#3b8ed1","#4bf6e0"].includes(col(m.i));
 on.map((m,k)=>[m,k]).sort((a,b)=>blue(a[0])-blue(b[0])).forEach(([m,k])=>{const[d,c]=border(m.cells.map(pos),col(m.i),R);lines+=`<g opacity="${r?fade&&!m.cells.some(c=>change[c])?.4:1:m.cells.some(lifted)?.35:op(k)}">${d}${c}</g>`});
 let top="";
 if(eq){lines=`<g opacity=".2">${lines}</g>`;for(let n=1;n<=50;n++){const h=view[n-1];if(!h)continue;const[x,y]=pos(n),ok=h.q===eq||(!full&&!equipsFull(h)&&!refuse(eq,h));
   top+=`<polygon points="${hexPts(x,y,R-5)}" fill="${ok?"#1fae4b":"#d0021b"}" fill-opacity="${h.q===eq?.2:.55}" stroke="${ok?"#0f6b2c":"#8a0010"}" stroke-width="6" ${ok?"":'stroke-dasharray="10 5"'} stroke-linejoin="round"/>`}}
 const ring=(n,c,dash)=>{const[x,y]=pos(n);return`<polygon points="${hexPts(x,y,R-6)}" fill="none" stroke="${c}" stroke-width="4" ${dash?'stroke-dasharray="9 6"':""} stroke-linejoin="round"/>`};
 if(sel)top+=ring(sel,"#1b2a35");
 let tags="";const COLOUR={new:"#178a34",swap:"#1565c0",out:"#d0021b",gone:"#d0021b",kept:"#1b2a35"},WORD={new:label,swap:"SWAPPING",out:"SWAPPED",gone:"OUT"};
 Object.entries(change).forEach(([n,c])=>{const[x,y]=pos(+n),word=WORD[c];
  tags+=`<g class="fx">`+(c==="kept"?ring(+n,COLOUR[c],1):`<polygon points="${hexPts(x,y,R-4)}" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round"/><polygon points="${hexPts(x,y,R-4)}" fill="none" stroke="${COLOUR[c]}" stroke-width="6" ${c==="gone"?'stroke-dasharray="9 6"':""} stroke-linejoin="round"/>`)
   +(word?`<rect x="${x-Math.max(19,word.length*3.8)}" y="${y+R*.4}" width="${Math.max(38,word.length*7.6)}" height="16" rx="8" fill="${COLOUR[c]}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y+R*.4+12}" text-anchor="middle" style="font-size:${word.length>4?10:11}px;font-weight:800;fill:#fff">${word}</text>`:"")+`</g>`});
 $("grid").innerHTML=s+`<g pointer-events="none">${lines}${top}${mk}${lv}${tags}</g>`}
/* bees just placed stay marked for a moment; on a phone there is no preview, so this is where you see them */
let fresh=null,freshTimer;
function flash(cells,label,swapped=[],out=[]){fresh={on:hive,cells,label,swapped,out};clearTimeout(freshTimer);freshTimer=setTimeout(()=>{fresh=null;draw()},2600)}
function all(){clean();ACT=best(matches(hive));OWN={};ACT.forEach((m,k)=>m.cells.forEach(c=>OWN[c]=k));
 const bs=hive.filter(Boolean),r=bs.filter(h=>RED.includes(h.bee)).length,b=bs.filter(h=>BLUE.includes(h.bee)).length;
 const nc=bs.length-r-b,g=bs.filter(h=>h.g).length;
 $("stats").innerHTML=`<div class="line"><strong>${bs.length}<small> / 50 bees</small></strong><span class="gcount">${wimg(STARURL)}${g} gifted</span></div><div class="meter" role="img" aria-label="${r} red, ${b} blue, ${nc} colourless"><i style="width:${r*2}%;background:var(--red)"></i><i style="width:${b*2}%;background:var(--blue)"></i><i style="width:${nc*2}%;background:#f4f6f8"></i></div><div class="line key"><span>${wimg(FLOWER.R,"fl")}${r} red</span><span>${wimg(FLOWER.B,"fl")}${b} blue</span><span>${wimg(FLOWER.W,"fl")}${nc} colourless</span></div>`;
 $("acount").textContent=$("dcount").textContent=ACT.length;
 const done=ACT.map((m,k)=>{const n=LIST[m.i].slots.length;return`<li data-k="${k}" class="crow">${shape(m.i)}<div><b>${LIST[m.i].name}</b><p>${effects(m.i)}</p>${gives(m.i)}</div><span class="cn">${n}/${n}</span></li>`}).join(""),close=nearCombos();
 $("active").innerHTML=(done||empty(comboPic(),"No combos yet","Drag one from the Combos tab onto the hive."))+(close.length?`<li class="nearhead">Almost there</li>`+close.map(x=>`<li class="crow near" data-near="${x.i}" title="Pick up ${LIST[x.i].name} to place it">${shape(x.i)}<div><b>${LIST[x.i].name}</b><p>${x.miss.length?"Needs "+x.miss.join(", "):"All the bees are here: place them in this shape"}</p></div><span class="cn">${x.got}/${x.n}</span></li>`).join(""):"");
 bonuses();abilities();loadout();document.querySelectorAll("#bees [data-b],#menu [data-pick]").forEach(b=>b.classList.toggle("down",!!downAt(b.dataset.b||b.dataset.pick)));$("undo").disabled=!past.length;$("redo").disabled=!future.length;draw();hint();markCombos();if(!demoing)try{localStorage.setItem("hive",JSON.stringify(hive))}catch(e){}}
/* Combos not on the hive yet that its bees already half fill or more, closest first: how many of the combo's bees the hive has, and what is missing */
function nearCombos(){const live=new Set(ACT.map(m=>m.i)),have={},gifted={};
 hive.forEach(h=>{if(!h)return;have[h.bee]=(have[h.bee]||0)+1;if(h.g)gifted[h.bee]=(gifted[h.bee]||0)+1});
 return LIST.map((c,i)=>{if(live.has(i))return null;const need=new Map();c.slots.forEach(s=>{const k=s.bee+(s.g?"*":"");need.set(k,(need.get(k)||0)+1)});
  let got=0;const miss=[];need.forEach((n,k)=>{const g=k.endsWith("*"),b=k.replace("*",""),a=Math.min(n,(g?gifted[b]:have[b])||0);got+=a;if(a<n)miss.push(`${n-a} × ${g?"gifted ":""}${b}`)});
  return{i,got,n:c.slots.length,miss}}).filter(x=>x&&x.got>0&&x.got/x.n>=.5).sort((a,b)=>b.got/b.n-a.got/a.n||b.got-a.got).slice(0,5)}
function bonuses(){const got={};hive.forEach((h,k)=>{if(h&&h.g)(got[h.bee]=got[h.bee]||[]).push(k+1)});
 const list=Object.keys(RARITY).filter(b=>got[b]);$("bcount").textContent=list.length;
 $("bonuses").innerHTML=list.map(b=>`<li data-b="${b}"><svg viewBox="-30 -28 60 56">${face(b,0,0,27,true)}${marks(0,0,27,true,"")}</svg><div><b>${b}</b><p>${BONUS[b]}</p></div></li>`).join("")||empty(wimg(STARURL),"No hive bonuses yet","Add a gifted bee to the hive.")}
/* What is on the hive right now: each mutation and beequip, with the bees that have it. */
const slotsBy=key=>{const got={};hive.forEach((h,k)=>{if(h&&h[key])(got[h[key]]=got[h[key]]||[]).push(k+1)});return got};
/* The numbers typed in for one bee's beequip, as one line of text. */
const rolled=h=>Object.entries(h.ev||{}).map(([i,v])=>((ROLLS[h.q]||[])[i]||[])[1]+" "+v).concat((h.ex||[]).map(a=>a+" (waxed)")).join(", ");
/* Every ability the hive can produce: what each bee drops, plus what its beequip grants. */
function abilitySlots(cells){const got={};
 cells.forEach((h,k)=>{if(!h)return;const add=a=>(got[a]=got[a]||[]).push(k+1);
  (ABIL[h.bee]||"").split("|").forEach(a=>{if(a&&(h.g||!GIFTED_ONLY.includes(a)))add(a)});
  (ROLLS[h.q]||[]).forEach(([kind,name,range])=>{if(kind==="A"&&(range!=="wax"||(h.ex||[]).includes(name)))add(name)})});
 return got}
function abilities(){const got=abilitySlots(hive);
 const list=Object.keys(got).sort((a,b)=>got[b].length-got[a].length||a.localeCompare(b));
 $("abcount").textContent=list.length;
 $("abils").innerHTML=list.map(a=>`<li><span class="abicon">${abUrl(a)?`<img src="${abUrl(a)}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:""}</span><div><b>${a} × ${got[a].length}</b></div></li>`).join("")||empty(wimg(abUrl("Haste")),"No abilities yet","Add bees to the hive.")}
function loadout(){const m=slotsBy("m"),q=slotsBy("q"),total=o=>Object.values(o).reduce((a,x)=>a+x.length,0);
 $("mcount").textContent=total(m);$("qcount").textContent=total(q);
 $("curmuts").innerHTML=Object.keys(MUT).filter(k=>m[k]).map(k=>{const by={};m[k].forEach(n=>{const h=hive[n-1];(by[h.bee]=by[h.bee]||[]).push(h)});
  const need=[...new Set(ACT.filter(a=>LIST[a.i].mut===k).map(a=>LIST[a.i].name))];
  return`<li class="mutcard" style="--mc:${MUT[k][0]}"><header><svg viewBox="-9 -9 18 18">${badge(0,0,9,k)}</svg><div><b>${k}</b><small>${MUTFX[k]}</small></div><span class="n">× ${m[k].length}</span></header><div class="mutbees">${Object.entries(by).map(([b,hs])=>{const vals=hs.map(h=>h.mv).filter(Boolean).map(esc);
   return`<span class="mb"><svg viewBox="-30 -28 60 56">${face(b,0,0,27,hs.some(h=>h.g))}</svg><b>${b}${hs.length>1?" × "+hs.length:""}</b><small>${vals.length?vals.join(", "):"No value set"}</small></span>`}).join("")}</div>${need.length?`<p class="mutfor">Needed by ${need.join(", ")}</p>`:""}</li>`}).join("")||empty(wimg(NEONURL),"No mutations yet","Add them from the Mutations tab.");
 $("curequips").innerHTML=Object.keys(EQUIP).filter(k=>q[k]).sort().map(k=>eqCard(k,q[k])).join("")||empty(wimg(CASEURL),"No beequips yet","Add them from the Beequips tab.")}
/* a combo's picture never changes, so each is drawn once */
/* kept once drawn, but only if every face had loaded: one drawn too early would stay blank for good */
const SHAPES=[];function shape(i){if(SHAPES[i])return SHAPES[i];const svg=drawShape(i);if(LIST[i].slots.every(s=>ok[s.bee]))SHAPES[i]=svg;return svg}
function drawShape(i){const co=LIST[i],r=17,P=co.slots.map(s=>[s.c*r*1.5,-s.u*r*Math.sqrt(3)/2]),xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),x0=Math.min(...xs)-22,y0=Math.min(...ys)-22,w=Math.max(...xs)-x0+22,h=Math.max(...ys)-y0+22,[d,c]=border(P,col(i),r);
 return`<svg viewBox="${x0} ${y0} ${w} ${h}">${co.slots.map((s,j)=>face(s.bee,...P[j],r,s.g)).join("")}${d}${c}</svg>`}
/* The bees a combo takes, as icons with how many of each, and the mutation they need. */
function needs(i){const n=new Map();LIST[i].slots.forEach(s=>{const k=s.bee+(s.g?"*":""),x=n.get(k);x?x.n++:n.set(k,{...s,n:1})});const m=LIST[i].mut;
 return`<span class="needs">${[...n.values()].map(x=>{const t=`${x.n} × ${x.g?"Gifted ":""}${x.bee} Bee`;return`<span class="need" role="img" aria-label="${t}" title="${t}"><svg viewBox="-30 -28 60 56">${face(x.bee,0,0,27,x.g)}${marks(0,0,27,x.g,"","",x,true)}</svg>${x.n>1?`<i>×${x.n}</i>`:""}</span>`}).join("")}${m?`<span class="need mut" title="${m} mutation"><svg viewBox="-9 -9 18 18">${badge(0,0,9,m)}</svg>${m}</span>`:""}</span>`}
/* what the game hands out the first time a combo is made */
const gives=i=>{const r=LIST[i].gives;return`<small class="gives">Discovery reward: <span class="item"><img src="img/item/${slug(r.split(" × ")[0])}.webp" alt="" loading="lazy">${r}</span></small>`};
/* a combo's effects, one to a line */
const effects=i=>LIST[i].fx.split("; ").map(f=>`<span class="ef">${f}</span>`).join("");
/* combos already on the hive are marked in the list */
const liveCombos=()=>new Set(ACT.map(m=>m.i));
function markCombos(){const live=liveCombos();document.querySelectorAll("#combolist [data-i]").forEach(b=>b.classList.toggle("live",live.has(+b.dataset.i)))}
/* the last list drawn: rebuilding thousands of elements to get the same ones back is wasted work */
let comboDrawn="";
function combos(){const q=$("search").value.trim().toLowerCase(),live=liveCombos();
 const html=LIST.map((c,i)=>[c,i]).filter(([c])=>!q||(c.name+" "+c.fx+" "+c.gives+" "+c.slots.map(s=>s.bee).join(" ")).toLowerCase().includes(q)).map(([c,i])=>
 `<button class="combo${held&&held.i===i?" on":""}${live.has(i)?" live":""}" data-i="${i}" style="--k:${hue(i)}">${shape(i)}<span><b>${c.name}</b><em>${effects(i)}</em>${gives(i)}${needs(i)}<span class="cstate"></span></span></button>`).join("")||`<p class="hint">No combos match.</p>`;
 if(html!==comboDrawn)$("combolist").innerHTML=comboDrawn=html}
