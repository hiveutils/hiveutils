/* The tutorial shows each step being done on the real interface: a pointer presses the real buttons, on a practice
   hive. Nothing is saved while it runs (see `demoing`), and your own hive is put back afterwards. */
const STILL=matchMedia("(prefers-reduced-motion:reduce)"),DEMOWINDOWS=["amdlg","share","optim","cine"];
let demoRun=0,mine=null,raised=[];
function demoBegin(){mine={hive,goals,amOn,amPicks,past:past.slice(),future:future.slice(),cine:JSON.stringify(cineSet)};demoing=true;
 DEMOWINDOWS.forEach(id=>$(id).showModal=function(){this.show()});/* windows open beneath the tutorial's card */
 [...document.body.children].forEach(c=>{if(c.id!=="tour")c.inert=true});document.body.classList.add("touring")}
/* close whatever a step opened and start it again from an empty practice hive */
function demoClear(){DEMOWINDOWS.forEach(id=>{if($(id).open)$(id).close()});/* the page comes back at once, not when the view gets round to saying it closed */
 document.body.classList.remove("cineon");raised.forEach(e=>e.classList.remove("demoup"));raised=[];drop();sheet();hi=null;
 hive=Array(50).fill(null);goals=[];amOn={};amPicks={};all();panels();drawRack()}
function demoStop(){demoRun++;$("demo").innerHTML=""}
function demoEnd(){demoStop();if(!mine)return;demoClear();({hive,goals,amOn,amPicks}=mine);cineSet=JSON.parse(mine.cine);past.splice(0,past.length,...mine.past);future.splice(0,future.length,...mine.future);
 DEMOWINDOWS.forEach(id=>delete $(id).showModal);[...document.body.children].forEach(c=>c.inert=false);document.body.classList.remove("touring");
 mine=null;demoing=false;all();panels();drawRack()}
function demoPlay(name){demoStop();const run=demoRun,layer=$("demo"),still=STILL.matches,STOP={},compact=COMPACT.matches,home=tab;
 const live=()=>{if(run!==demoRun)throw STOP},wait=async ms=>{await new Promise(r=>setTimeout(r,still?0:ms));live()};
 const rect=el=>el.getBoundingClientRect(),mid=el=>{const r=rect(el);return[r.left+r.width/2,r.top+r.height/2]},q=s=>document.querySelector(s);
 /* brought out from under the dimming */
 const up=el=>{if(el){el.classList.add("demoup");raised.push(el)}};
 let hand,at;
 /* scroll only the list the thing is in; scrollIntoView would drag the whole window along */
 const reveal=el=>{for(let p=el.parentElement;p&&p!==document.body;p=p.parentElement)if(/auto|scroll/.test(getComputedStyle(p).overflowY)&&p.scrollHeight>p.clientHeight){
  const r=rect(el),b=rect(p);if(r.bottom>b.bottom)p.scrollTop+=r.bottom-b.bottom+8;else if(r.top<b.top)p.scrollTop-=b.top-r.top+8;return}};
 const move=async(to,ms=700)=>{const t=p=>({translate:`${p[0]}px ${p[1]}px`}),from=at;at=to;
  await hand.animate([t(from),t(to)],{duration:still?1:ms,easing:"ease-in-out",fill:"forwards"}).finished.catch(()=>{});live()};
 const press=async()=>{const r=document.createElement("div");r.className="dripple";r.style.left=at[0]+"px";r.style.top=at[1]+"px";layer.append(r);
  r.animate([{opacity:1,scale:".2"},{opacity:0,scale:"1.6"}],{duration:still?1:450,easing:"ease-out",fill:"forwards"});
  hand.animate([{scale:"1"},{scale:".8"},{scale:"1"}],{duration:still?1:220});await wait(200);r.remove()};
 const tap=async(el,ms)=>{if(!el)return;reveal(el);await move(mid(el),ms);await press();el.click();$("tournext").focus({preventScroll:true});await wait(350)};
 const slotEl=n=>q(`#grid g[data-n="${n}"]`);
 /* slots the tutorial card isn't covering, nearest first */
 const open50=()=>{const c=rect($("tourcard"));return Array.from({length:50},(_,i)=>i+1).filter(n=>{const r=rect(slotEl(n));return!(r.left<c.right+6&&r.right>c.left-6&&r.top<c.bottom+6&&r.bottom>c.top-6)})};
 const nearest=()=>open50().sort((a,b)=>Math.hypot(...mid(slotEl(a)).map((v,i)=>v-at[i]))-Math.hypot(...mid(slotEl(b)).map((v,i)=>v-at[i])));
 /* point at a slot, let the hive preview what would land there, then place it */
 const place=async n=>{await move(mid(slotEl(n)));hover=n;draw();await wait(300);await press();put(n);hover=null;draw();await wait(250)};
 const comboSlot=i=>{const ok=new Set(open50()),near=nearest();return near.find(n=>{const res=result(group(i),n);return res&&res.cells.every(c=>ok.has(c))})||near.find(n=>result(group(i),n))};
 const addCombo=i=>{const n=Array.from({length:50},(_,k)=>k+1).filter(n=>result(group(i),n));if(n.length){hive=result(group(i),n[n.length>>1]).next;all()}};
 const openSheet=async k=>{if(compact){await tap(q(`#dock [data-open=${k}]`));up($(k==="active"?"activewin":"tools"))}};
 const shut=()=>{if(compact)sheet()};
 const show=el=>{up(el);tourPlace(el)};
 const scenes={
  async bees(){up($("board"));await openSheet("bees");await tap(q('#bees [data-b="Basic"]')||q("#bees [data-b]"));shut();
   /* one press, then across the slots without letting go */
   for(let k=0;k<5&&held;k++){const n=nearest().find(n=>!hive[n-1]);if(!n)break;await move(mid(slotEl(n)),k?260:700);if(!k)await press();const r=held&&result(held,n);if(!r)break;hive=r.next;all()}
   await wait(500);drop();panels();draw()},
  async swap(){up($("board"));const free=open50(),a=free[free.length>>1],b=free.find(n=>n!==a&&Math.abs(n-a)>5)||free.find(n=>n!==a);
   hive[a-1]={bee:"Bomber",g:true,m:"",q:""};hive[b-1]={bee:"Cool",g:false,m:"",q:""};all();
   await move(mid(slotEl(a)));await press();held=lift([a],a,"Bomber");draw();await move(mid(slotEl(b)),900);hover=b;draw();await wait(1100);put(b);hover=null;draw();await wait(900)},
  async combos(){up($("board"));await openSheet("combos");const c=q("#combolist [data-i]");if(!c)return;const i=+c.dataset.i;await tap(c);shut();const n=comboSlot(i);if(n)await place(n)},
  async change(){up($("board"));const all50=open50(),n=all50[all50.length>>1];hive[n-1]={bee:"Bomber",g:false,m:"",q:""};all();
   await move(mid(slotEl(n)));await press();open(n);show($("menu"));await wait(700);await tap(q('#menu [data-a="gift"]'));
   const lv=q('#menu [data-f="lv"]');if(lv){reveal(lv);await move(mid(lv));await press();
    for(const v of["1","15"]){lv.value=v;lv.dispatchEvent(new Event("input",{bubbles:true}));lv.dispatchEvent(new Event("change",{bubbles:true}));await wait(200)}}},
  async active(){up($("board"));addCombo(0);if(compact)await openSheet("active");else up($("activewin"));await wait(300);
   const row=q("#active [data-i]");if(!row)return;await move(mid(row));hi=0;draw();await wait(1200)},
  async optimize(){await tap(q(compact?"#openopt3":"#openopt2"));if(!$("optim").open)return;show($("optim"));
   for(let k=0;k<2;k++){const b=[...document.querySelectorAll("#optfind [data-add]")].find(b=>!goals.some(g=>g.i===+b.dataset.add));await tap(b)}
   await tap($("optrun"));for(let k=0;k<30&&!q("#optapply");k++)await wait(100);await wait(900);
   if(q("#optapply")){await tap($("optapply"));up($("board"));tourPlace($("board"))}},
  async amulets(){await tap(q("#rack [data-am]"));if(!$("amdlg").open)return;show($("amdlg"));await wait(400);
   const tiers=document.querySelectorAll("#amcard [data-tier]");await tap(tiers[tiers.length-1]);
   for(let k=0;k<2;k++)await tap(q("#amcard [data-pick]:not(:checked):not(:disabled)"))},
  async cinema(){addCombo(0);up($("board"));await tap($("quickcine"));
   if(!$("cine").open)return;cineBar(true);tourPlace($("cinebar"));await wait(1200);for(let k=0;k<2;k++){await tap($("cinenext"));tourPlace($("cinebar"));await wait(900)}},
  async share(){addCombo(0);up($("board"));await wait(300);await tap($("export"));if(!$("share").open)return;show($("share"));await wait(500);
   await move(mid($("copylink")));await press()/* not pressed for real: that would replace what you have copied */}};
 (async()=>{do{layer.innerHTML="";demoClear();tab=home;panels();tourPlace();at=mid($("tourcard"));
   hand=document.createElement("div");hand.className="dhand"+(compact||TOUCH.matches?" tap":"");if(!compact&&!TOUCH.matches)hand.innerHTML='<svg viewBox="0 0 24 24"><path d="M3 2l7 19 2.6-7.4L20 11z"/></svg>';
   hand.style.translate=`${at[0]}px ${at[1]}px`;hand.hidden=still;layer.append(hand);await wait(500);await scenes[name]();await wait(1800)}while(!still)})().catch(e=>{if(e!==STOP)console.error(e)})}
