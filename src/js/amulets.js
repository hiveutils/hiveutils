/* Amulets: one of each type, holding whatever it rolled. They sit beside the hive and don't change its own sums. */
const AMU={},AMTYPES=[];
AMULETS.forEach(([k,type,tier,groups])=>{AMU[k]={k,type,tier,groups,name:`${tier?tier+" ":""}${type} Amulet`};if(!AMTYPES.includes(type))AMTYPES.push(type)});
const tiersOf=type=>Object.values(AMU).filter(a=>a.type===type),amPic=k=>`img/amulet/${k}.webp`;
const amVal=(id,v)=>{const f=AMSTATS[id][1];return f==="x"?"x"+v:f==="f"?"+"+v.toLocaleString("en-US"):f==="%"?"+"+Math.round(v*100)+"%":""};
const amTop=id=>AMSTATS[id][2].at(-1),amSure=([fewest,,ids])=>fewest===1&&ids.length===1;
/* every stat an amulet holds: [stat, value]. A guaranteed one is at its best until changed. */
const amRolls=(k,p={})=>AMU[k].groups.flatMap((g,i)=>g[2].flatMap((id,j)=>{const v=p[i+"-"+j];return amSure(g)?[[id,v??amTop(id)]]:v===undefined?[]:[[id,v]]}));
/* key:group-stat=value,...;key:... Anything can arrive in a stranger's link, so only stats that amulet can roll, at values it can reach. */
function amParse(t){return String(t).split(";").flatMap(part=>{const[k,list=""]=part.split(":");if(!Object.hasOwn(AMU,k))return[];const p={},count={};
 list.split(",").forEach(s=>{const m=/^(\d)-(\d)=([\d.]+)$/.exec(s);if(!m)return;const g=AMU[k].groups[m[1]],id=g&&g[2][m[2]],key=m[1]+"-"+m[2];
  if(id===undefined||!AMSTATS[id][2].includes(+m[3])||key in p||(count[m[1]]||0)>=g[1])return;count[m[1]]=(count[m[1]]||0)+1;p[key]=+m[3]});
 return[[k,p]]})}
const amText=list=>list.map(([k,p])=>k+":"+Object.entries(p).map(([a,v])=>a+"="+v).join(",")).join(";");
function readAmulets(t){const on={},picks={};amParse(t).forEach(([k,p])=>{const type=AMU[k].type;if(!on[type]){on[type]=k;picks[k]=p}});return{on,picks}}
let amOn={},amPicks={},amType=AMTYPES[0],amView="one";
try{const v=JSON.parse(localStorage.getItem("amulets"));amParse(v.picks).forEach(([k,p])=>amPicks[k]=p);v.on.forEach(k=>{if(Object.hasOwn(AMU,k))amOn[AMU[k].type]=k})}catch(e){}
const amWorn=()=>AMTYPES.flatMap(t=>amOn[t]?[amOn[t]]:[]);
const writeAmulets=()=>amText(amWorn().map(k=>[k,amPicks[k]||{}]));
function saveAmulets(){try{localStorage.setItem("amulets",JSON.stringify({on:amWorn(),picks:amText(Object.entries(amPicks))}))}catch(e){}drawRack();if($("amdlg").open)amDraw()}
/* a code that carries amulets brings them along; one without leaves yours alone */
const useAmulets=next=>{if(next.amulets){amOn=next.amulets.on;Object.assign(amPicks,next.amulets.picks);saveAmulets()}};
const amLine=([id,v])=>`${amVal(id,v)} ${AMSTATS[id][0]}`.trim();
const amSlot=(type,attr,on)=>{const k=amOn[type],a=k&&AMU[k],title=a?[a.name,...amRolls(k,amPicks[k]).map(amLine)].join("\n"):`${type} Amulet (empty)`;
 return`<button type="button" class="amslot${a?"":" empty"}${on?" on":""}" ${attr}="${type}" title="${title}" aria-label="${a?a.name:type+" Amulet, empty"}"><img src="${amPic(k||tiersOf(type)[0].k)}" alt=""></button>`};
function drawRack(){$("rack").innerHTML=`<b>Amulets</b>`+AMTYPES.map(t=>amSlot(t,"data-am")).join("")}
function amStat(a,i,j){const g=a.groups[i],id=g[2][j],[name,,values]=AMSTATS[id],key=i+"-"+j,p=amPicks[a.k]||{},sure=amSure(g),has=sure||key in p;
 const full=g[2].filter((_,n)=>i+"-"+n in p).length>=g[1],val=p[key]??amTop(id),range=values.length>1?`${amVal(id,values[0])} to ${amVal(id,values.at(-1))}`:amVal(id,values[0]);
 const right=!has?`<small>${range}</small>`:values.length>1?`<select data-val="${key}" aria-label="${name} amount">${[...values].reverse().map(v=>`<option value="${v}"${v===val?" selected":""}>${amVal(id,v)}</option>`).join("")}</select>`:`<em>${amVal(id,values[0])}</em>`;
 return`<li class="${has?"has":""}"><label>${sure?`<i aria-hidden="true">★</i>`:`<input type="checkbox" data-pick="${key}"${has?" checked":""}${!has&&full&&g[1]>1?" disabled":""}>`}<span>${name}</span></label>${right}</li>`}
function amCard(){const tiers=tiersOf(amType),k=amOn[amType],a=k&&AMU[k];
 const pick=tiers.length>1?`<div class="amtiers">${tiers.map(t=>`<button type="button" data-tier="${t.k}" class="${t.k===k?"on":""}" title="${t.name}"><img src="${amPic(t.k)}" alt=""><span>${t.tier}</span></button>`).join("")}</div>`:"";
 if(!a)return pick+`<div class="amempty"><img src="${amPic(tiers[0].k)}" alt=""><p>No ${amType} Amulet equipped.</p>${tiers.length>1?"<small>Choose a tier above to equip one.</small>":`<button type="button" class="main" data-tier="${tiers[0].k}">Equip</button>`}</div>`;
 const p=amPicks[k]||{},sure=[],rest=[];
 a.groups.forEach((g,i)=>{if(amSure(g))return sure.push(amStat(a,i,0));const[fewest,most,ids]=g,n=ids.filter((_,j)=>i+"-"+j in p).length,passive=AMSTATS[ids[0]][1]==="p";
  const head=(fewest===most?`Pick ${most}`:fewest?`Pick ${fewest} or ${most}`:ids.length===1?"May also have":`May have up to ${most}`)+(passive?most>1?" passives":" passive":"");
  rest.push(`<h3>${head}<small>${n} of ${most}</small></h3><ul>${ids.map((_,j)=>amStat(a,i,j)).join("")}</ul>`)});
 return pick+`<div class="amcard well"><div class="amhead"><img src="${amPic(k)}" alt=""><h3>${a.name}</h3></div>${sure.length?`<ul>${sure.join("")}</ul>`:""}${rest.join("")}<button type="button" class="danger" data-off>Remove amulet</button></div>`}
function amTotals(){const sum=new Map(),passives=new Set();
 amWorn().forEach(k=>amRolls(k,amPicks[k]).forEach(([id,v])=>{const[name,f]=AMSTATS[id];if(f==="p")return passives.add(name);const key=name+"|"+f,old=sum.get(key);sum.set(key,{id,name,v:old?f==="x"?old.v*v:old.v+v:v})}));
 if(!amWorn().length)return`<div class="amempty"><p>No amulets equipped yet.</p><small>Equip one and its stats add up here.</small></div>`;
 const well=(title,rows)=>rows.length?`<div class="well"><h4>${title}</h4><ul>${rows.join("")}</ul></div>`:"";
 return well("All your amulets together",[...sum.values()].map(({id,name,v})=>`<li><span>${name}</span><b>${amVal(id,Math.round(v*1000)/1000)}</b></li>`))+well("Passives",[...passives].map(n=>`<li><span>${n}</span></li>`))}
function amDraw(){const one=amView==="one";document.querySelectorAll("#amtabs button").forEach(b=>{const on=b.dataset.view===amView;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)});
 $("amone").hidden=!one;$("amtotals").hidden=one;$("amtypes").innerHTML=AMTYPES.map(t=>amSlot(t,"data-type",t===amType)).join("");$("amcard").innerHTML=amCard();$("amtotals").innerHTML=amTotals();$("amexport").disabled=!amWorn().length;$("amerr").textContent=""}
/* The export is a picture of each equipped amulet and what it holds, drawn to look like the site's own windows. */
async function amPicture(){const worn=amWorn(),W=340,GAP=16,HEAD=72,ROW=32,TOP=64,FOOT=36,cols=Math.min(worn.length,3);
 const pics=await Promise.all(worn.map(k=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=amPic(k)})));
 await Promise.all(["600 20px Fredoka","700 14px Nunito"].map(f=>document.fonts.load(f)));
 const cards=worn.map((k,i)=>({k,pic:pics[i],rows:amRolls(k,amPicks[k]).map(([id,v])=>[AMSTATS[id][0],amVal(id,v)||"Passive"])}));
 /* each card goes under whichever column is shortest so far */
 const high=Array(cols).fill(TOP);cards.sort((a,b)=>b.rows.length-a.rows.length).forEach(c=>{const n=high.indexOf(Math.min(...high));c.x=GAP+n*(W+GAP);c.y=high[n];c.h=HEAD+Math.max(c.rows.length,1)*ROW+8;high[n]+=c.h+GAP});
 const width=GAP+cols*(W+GAP),height=Math.max(...high)+FOOT,cv=document.createElement("canvas"),g=cv.getContext("2d");cv.width=width*2;cv.height=height*2;g.scale(2,2);
 const box=(x,y,w,h,r,fill,line,thick=2)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill();if(line){g.lineWidth=thick;g.strokeStyle=line;g.stroke()}};
 const text=(t,x,y,size,weight,fill,align="left",max)=>{g.font=`${weight} ${size}px ${weight==="600"?"Fredoka":"Nunito"},"Segoe UI",sans-serif`;g.fillStyle=fill;g.textAlign=align;g.textBaseline="middle";g.fillText(t,x,y,max)};
 g.fillStyle="#f5bb33";g.fillRect(0,0,width,height);
 box(GAP,12,width-GAP*2,40,12,"#cfd4da","#7e8790",3);text("My amulets",width/2,33,20,"600","#1b2a35","center");
 cards.forEach(c=>{box(c.x,c.y,W,c.h,12,"#cfd4da","#7e8790",3);g.drawImage(c.pic,c.x+10,c.y+10,52,52);text(AMU[c.k].name,c.x+72,c.y+37,18,"600","#1b2a35","left",W-82);
  if(!c.rows.length)text("No stats picked",c.x+18,c.y+HEAD+ROW/2,13,"700","#4a5864");
  c.rows.forEach(([name,val],i)=>{const y=c.y+HEAD+i*ROW;box(c.x+9,y,W-18,ROW-4,8,"#e4e8ec","#9da5ae");text(name,c.x+19,y+ROW/2-1,13.5,"700","#1b2a35","left",W-130);text(val,c.x+W-19,y+ROW/2-1,14,"700",val==="Passive"?"#8a5a00":"#1b2a35","right")})});
 g.fillStyle="#1b2a35";g.fillRect(0,height-FOOT,width,FOOT);text("hiveutils.github.io",width/2,height-FOOT/2,18,"600","#fff","center");
 return new Promise((res,rej)=>cv.toBlob(b=>b?res(b):rej(),"image/png"))}
$("amexport").onclick=()=>amPicture().then(b=>showPicture(b,"my-amulets.png","Your amulets picture"),()=>$("amerr").textContent="Couldn't make the picture in this browser.");
$("rack").onclick=e=>{const b=e.target.closest("[data-am]");if(!b)return;drop();panels();draw();amType=b.dataset.am;amView="one";amDraw();$("amdlg").showModal();$("ambody").scrollTop=0;$("amdlg").focus()};
$("amdlg").addEventListener("click",e=>{const b=e.target.closest("[data-view],[data-type],[data-tier],[data-off]");if(!b)return;const d=b.dataset;
 if(d.view){amView=d.view;amDraw();return $("ambody").scrollTop=0}
 if(d.type){amType=d.type;return amDraw()}
 if(d.tier){amOn[amType]=d.tier;amPicks[d.tier]||={}}else delete amOn[amType];saveAmulets()});
$("amdlg").addEventListener("change",e=>{const t=e.target,key=t.dataset.pick||t.dataset.val,k=amOn[amType];if(!key||!k)return;
 const[i,j]=key.split("-"),g=AMU[k].groups[i],p=amPicks[k]||={};
 if(t.dataset.val)p[key]=+t.value;
 else if(t.checked){if(g[1]===1)g[2].forEach((_,n)=>delete p[i+"-"+n]);p[key]=amTop(g[2][j])}
 else delete p[key];
 const at=t.dataset.pick?"pick":"val";saveAmulets();$("amdlg").querySelector(`[data-${at}="${key}"]`)?.focus()});
drawRack();
