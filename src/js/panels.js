/* Wiki pictures used as icons: flowers cut from the wiki's flower tiles, a Star Treat for gifted, Neonberry, Beequip Case. */
const FLOWER={"R": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAEWElEQVR4AYxVbUybVRR+7ktpqbRlICijCTApFhFmhwuySRbNsmQki+JM1EQz/aHJ4vBrUX/o/NgfE//ID40alk0TzPZjMaJmv5iJH6xhGUNxFTsQB4zvklDetkA/3vfunJe+GyNr4eY+95x77jnnuee8t6mCTY4zbQ3yxyO75bnX9spNhhhumyKY8NXJx6e34ZGpe9Ewlo/p1lZ55VDLpog2JAg2V0lLlRcymYRcWAASCUDXUazacOGgd0OSrASfv+2TDu1u6JOTSPn9SPT1IdHTA21oCIhG4Z4pwNdtdVlJshL4RsIQVwahBQIIz89DpaQGgkGs9PYi+vcg6v+cNXqdaclKELLnIEVJw4S1CTTaxMgmCY6hBXz03sMZq7gjwdE3fPLdl+qlK7SMCCUzp06KCTOjsqDBPRfD0QwkNwmOvemT3xyqll2PlsiW0wHs6wzA2T0Fvi19VixR8pU1YFuK9npKovbbq2g5MQCO/aG1Qn7xer3JD4Pgpyc98uAlBfW/LKLoQghKiEI1iSQl4ERxkssENQ3W2cZnjBSRcEwpxXq6xrCncxQdrz5okCjth33Ss1QJa+FWum0uOJDyGHOeVk62QjKxy4Ha83XY2WdByZcK2KaRnc9ZkooYLbrDgZza7djVvUQ7QNk+GobItULrvYg4PUe26rQwqA6EATiPedD4lRdFFQKWPKB8jwL3SQWLdDZNYD/2Z7Au8vORU1GF7gPbpOLCVughags9Qys5r528p58WtjRaYHcCqfi/MIetegsi+wG7aUjLZXpZUlUhFxdhU2NQwiW56SNA4PbBN7KQSR1PIZVUSVudKc2CxRB5q3y6ajNXw6KlmyYElJ4auhpoUO/ySJh0SlovIDnX9h8Gfx6BpM8Wjjgxc92Oma4VxP0p45WwL7kZ0055RB5nAn5rckM5/v45MexRYWluhkKH3BbDkxZOXkTSRph7R8dfpzRM9Ev8f2ABuZ0xuMm++ilJocm+TCacdAmvHR982i94j9YzV0V/2XVM7sxH1G2FYhHgSri/ORTI98knGW+XiB4Jg3W2ce1lZOckdooRNgGZjGE2EcDe736nHsKokFyA50/9I/b/Oiv8zz6Aa8/ch8i+MnA/uSIbeTCZiySDdbbxmf5QASaerkSQYi6/4IX/CS8eOz8uyNWYTG4o5vLxZwPi5dMjYqCh1KjEJOEbm7iLnDk5V6d6CvHi96NGzCsng+Lw2eDN5OR2qwLerEUyR0Av5BQwXhffxATMQW1J2FZ9TNN6yTHrbcb++CeXRfT+QvCrcNLHX59G1NRA81ZjrNRh+GdaMhJwwKz3HuTR68rdsQPO4mK4iMhBcJEuKsoxVevCW9RS9s2ErAR/VDog6F+Mn52lsRHWpibkEaw+H4roN9Fytu+2ft+JJCtB+4cXhXt+XiQDfsjhYfAfDCeRY2PorZxidUNkJTCjy8fD4sRzBbhUF0HH7gjKhofFUx2BDW/P8TcAAAD//5qOtdwAAAAGSURBVAMASxCI5cVrE5YAAAAASUVORK5CYII=", "B": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAEuElEQVR4AYxUaWxUVRT+7rnvzT5tB2YELDtRKUUSIiJuQaNoIgFUYvSfxD8kEoMLBIWiUCKExISouBA1/DAx+oMYIYohrZCqiFEQl4YSKhhauqaMnXZm+uYtx/NeoYmhnfZmzrn3neX7zrn3ZAgTXA/VH+HH6o/zyl1NPMGUIGxCBKs3Xeb70nfhkTmLsDSzANv29/Ka7ecmRDQuwcMvN3MyHsaFLg9nWkto7bBxucdBgibhwS2nxiUpS7C4/l1WdgzZfiuQth4LlzqL6M5a6M0W4eUyqN16sCxJWQLdX4uhkofsYEmqttDzb0nODjqvltDXb4u4UL0LUW6VJRjyikLAyOU9wWAodmQHPPm0bAYzwIUkaut3yylw3aBGJajZsoNrnn+TvUIVipagSZpiG+QOQLl5AR4GFzPgEdzcPNTs3DkqyQjBkm37ePGmIzx/3Q9s/70adtdKOFfTQbWulOw5FtizhGAAcPIIbMLtd+FerIH95yrc+uz3PH9DI9du+3iELCBYtvEEZ/KPI5FbAJVPBVWxgLBrCRDDdV0Bt4XMuba7YvOGfR6LrRjkIJ9GRX4Wkp0PYFndoYCE7t36GcdKs2GSAXYlOLhnBaVMeHY/PNeWZBdzKhhfbGzE8bo67F51RmwOmF2JKYA9iYGSvQSlFKozMaRyS4IbpKm0EPOqY8gPuRgolCAFiYOhSMtuwxvqxvp72nHwpQMSdxiR8C9YcecGvL22CewURXIgCkmsFAcRubMhy8W0dBQrtpxlmhytRCbJMDShaCshEHB40LBg6uHE+2tPoyrRDMc6J0DDv/kzP8LS1F/QRNDKhmQGjoF8CSXbQzrOqDCToLbBLEKmDpyGkASHQDGkPBlNFxc7Z8CxBwOrrxzXQFffIuQsUz7lpUVLcKDDpmApCKZ8KgaVKs8GVUfChCmpMOJhUxqV0VMRuCzvYlZi++Hbcei7zWBOITuQwaWOJ/B501No6c8EMa7EMrQgArGoiXjUwIVuRiHWDGp8dZ062d4qRhOVSRPhkAF/ef7kUBRkVsh7mKg/tgj7v/wAp5pfwNMHXsHRf2ZDhTJgz39sPwMwzCiUVM/M6HOu4OhraxT5roY9d6setMAzBuHKrAMKZIRhhBJQSiojA1qu79Oz0/DGN8vlDIA0SAApJGMNBaVMEcCyXbQXO9Cw9w4lUSBf+dKwa7k6vOc2xbN/gp7eCpXqB5GC9kUTSBEUhQNh6UxrA1p8lPCgp10BVbeAp/+GYvRHnH5vaQAOWSTyv9+ZXevV+XfWKnPGz0FFJBGaCMqQ9nUEJJNlGNfACTCrenD+/VVBTstbz6jmD9eNgPvA5KtRRUYP5CFqEqIhQiykAQqBpQtTi03sERHDdEdNv24ck6D59a1KxQaQqjAxc2pMBmD48TUREhGNdFUIkys1jETndaxR9zEJ/Gg9qQ3hsEI8ZqBKJmzuzTHMmhLBlHQESbHpeBa/7nxO+bFjSVmC3/c+qdgDCkVbSEzpwkSqKoyodKANhcKkprFwR+w0chrj8PW+mSpvWZheKX94aeCWmxhxw0Gv8QdObH6xbPU+5LgEftC3++aqY4WDaOg6ia+yn+BAXbVq3PHouOB+7n8AAAD//5aXqmoAAAAGSURBVAMAXA35I1h4Y6EAAAAASUVORK5CYII=", "W": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAADvUlEQVR4AZRUW28TVxD+5uyuvXYSbJNLVRUhIJQnFKHWgAptQUUVqFVboYrXqs+VqkqV+mPav1C16msVeOCiEG4JQkYJwgiRKAEEtrG9vmQvPsycxHYchU042tkzM2dmvpk5s6vwnuv/O9P6fVx2BVAql3SlUjF04nAeFeYXny7uCmhHgKXVJa2ob6a1htBEZgK3Ht7ZEaTv+Y6608m0CRgEAVqtFtrtNqIoMtYfZT40e9wrFuBW4ba2lGUC1ut1AyAgnucZ3vd9zBXmY6uIBSjVymhxxrVabSDJTqeD9lob4NAjyeGBs61CLEDWzXCmzZ6P9L5LElwQLBUbAgOnf1/5R1+dvabn5ub0/fl5vTedg+5o0yK5gy6FYcg6Jq6kw5deKBSMj/hO37zCdfVyWgeYnrmsFx4t6Kl9R7F3KIfu1IRhYAKFfMHSb7lgIeGDgAGiiM8jSMvEZ3zPGA5NHEDxSbEHYio49MFB2Mo2xpKdJm060PAa8P0AgWQcNrDP/RcH7V8xEs1C7GSafL7oqBNBfISXFhIIxeI6iJqZv2nQiAjiYIpjjRhG3IJms4mUWsHhkT8xbP8Hi2Yx5vyCrL7O99NCtVo1bcSGj1QjMYgI1+/d0Ko7BUQEy7KweYksAGl9Fwn1EOHaQv+4+Rfa3ks4jtPXMSdV8GYe13GhSo2yEeRFRLL1SKpQlkIr2o8o9Hr6MLLR8I+hQ3ZP12XUlqlSZ4+f6UWVbCRrMSYiU1HKTaEaHcVy7Q/uQg5vvHG8rl+E51xi2QURGcLGSiQSGxxwfCq//pN5/LJolEQE27IMDxDcVApDQ0OmDTVM4Rm3peT/hqr7O5LD+5HNZiETho0ltkRkpJXKqtnNFF04dZ4mJyfpReU5mvKFspFlKUg2FgPato1kMoHQOQA9cp71STisc90k9mQyANvbjsM7uCrNFZbwZf4LAi8DwLt5Tuc/p/wnn1Lx1ROUWxVYSkEAHMfmoAm4rmtIgCWgZdkIdIil8hIWnz/CkY+P0I0HMzh57IQJLkGVvLbSpa9/pLMnz5DizCwlIDakCoez7JIAswHKzTJ++Op7Eh+J8/PFn3rBRd4WQA6E5DsA2F4eBiMiEBH6i7AW+X1xGy4WoL7mweb2yCQprmSzv8BEUYhvTl0QdvPRAB8LsFJdRYonSXovE7KZl5/c8uvlgWDbCbEA353+lqT3RATZBSCdTvNEJTE6Oopzn52LzV4AYwHEIJfLUcitIBqMJXo534l2BJAA42PjJAFvF+9CdiHR74beAgAA//9cjsLtAAAABklEQVQDABL9rH5EYbsnAAAAAElFTkSuQmCC"},
 STARURL="img/icon/star-treat.webp",NEONURL="img/icon/neonberry.webp",CASEURL="img/icon/beequip-case.webp",
 wimg=(u,c="")=>`<img class="${c}" src="${u}" alt="" referrerpolicy="no-referrer">`;
const starSvg=wimg(STARURL,"st");
/* empty lists: a faded picture, a short title and what to do next, sitting in the list's recessed box */
const empty=(pic,title,hint)=>`<li class="none"><span class="nopic">${pic}</span><b>${title}</b><p>${hint}</p></li>`,
 comboPic=()=>`<svg viewBox="0 0 24 24">${[[7.95,12],[16.05,7.32],[16.05,16.68]].map(([x,y])=>`<polygon points="${hexPts(x,y,5.4)}" fill="#ffb000" stroke="#1b2a35" stroke-width="1.6" stroke-linejoin="round"/>`).join("")}</svg>`;
/* Only the switch at the end of a row turns it on or off. */
const toggleRow=(on,attr,label,icon)=>`<div class="gift ${on?"on":""}">${icon}<span>${label}</span><button type="button" class="switch" role="switch" aria-checked="${!!on}" aria-label="${label}" ${attr}></button></div>`;
/* Only one of each event bee fits in a hive, so one that's already down is faded and picking it moves it. */
const downAt=b=>RARITY[b]==="Event"?hive.findIndex(h=>h&&h.bee===b)+1:0,
 pickUp=b=>{const n=downAt(b);return n?lift([n],n,b):single(b,gift,"")};
const beeBtn=(b,attr)=>`<button class="bee ${held&&held.kind==="bee"&&held.name===b?"on":""} ${downAt(b)?"down":""}" ${attr}="${b}" title="${b}"><svg viewBox="-30 -28 60 56">${face(b,0,0,27,gift)}${marks(0,0,27,gift,"")}</svg><span>${b}</span></button>`;
/* Everything starts open; collapsing lasts until the page is reloaded. */
const folds=new Set();
const applyFolds=()=>["left","right","top"].forEach(f=>{const shut=folds.has(f),b=document.querySelector(`[data-fold=${f}]`);document.body.classList.toggle("fold-"+f,shut);b.title=(shut?"Show ":"Hide ")+(f==="top"?"toolbar":"panel");b.setAttribute("aria-expanded",!shut)});
function flip(k){folds.has(k)?folds.delete(k):folds.add(k);applyFolds()}
/* Hive settings folds away to leave more room for the bees; open unless it was closed before. */
function setupFold(shut){$("setupfold").closest(".setup").classList.toggle("shut",shut);$("setupfold").setAttribute("aria-expanded",!shut)}
try{setupFold(localStorage.getItem("setup")==="shut")}catch(e){}
$("setupfold").onclick=()=>{const shut=$("setupfold").getAttribute("aria-expanded")==="true";setupFold(shut);try{localStorage.setItem("setup",shut?"shut":"open")}catch(e){}};
const beeGroups=attr=>Object.entries(RG).map(([r,l])=>{const list=attr==="data-b";const q=list?$("beesearch").value.trim().toLowerCase():"",bees=l.split(" ").filter(b=>!q||(b+" bee").toLowerCase().includes(q)||[r,RED.includes(b)?"red":BLUE.includes(b)?"blue":"colourless"].some(w=>w.toLowerCase()===q));if(!bees.length)return"";
 return`<section class="well" data-r="${r}"><h4>${r}</h4><div class="grid">${bees.map(b=>beeBtn(b,attr)).join("")}</div></section>`}).join("")||`<p class="hint">No bees match.</p>`;
const eqIcon=q=>`<span class="eqicon">${!q?"✕":eqOk[q]?`<img src="${eqUrl(q)}" alt="" referrerpolicy="no-referrer">`:initials(q)}</span>`;
const miniBee=b=>`<svg class="face" viewBox="-30 -28 60 56"><title>${b} Bee</title>${face(b,0,0,27,false)}</svg>`;
/* What a beequip asks for, drawn: who can wear it, then anything else it needs. */
function reqs(q){const e=EQUIP[q],pill=(t,icon="",style="")=>`<span class="pill" style="${style}">${icon}${t}</span>`;let s="";
 if(!e.who)s+=pill("Any bee");
 else e.who.forEach(w=>{if(RG[w])s+=pill(w+" bees","",`background:${RAR[w]}`);else if(w==="Red"||w==="Blue")s+=(w==="Red"?RED:BLUE).map(miniBee).join("");else s+=miniBee(w)});
 if(e.need==="gifted")s+=pill("Gifted",wimg(STARURL));
 else if(e.need){const m=e.need.replace(" mutation","");s+=e.need.endsWith("ability")?pill("Needs "+e.need):pill(MUT[m]?m:"Any mutation",`<svg viewBox="-9 -9 18 18">${badge(0,0,9,MUT[m]?m:"Attack")}</svg>`)}
 return`<span class="req">${s}${pill("Max "+e.max)}</span>`}
/* A beequip's stats the way the game lists them: bee stats, [Hive Bonus] lines and +Ability. With a bee, its own rolls replace the ranges. */
function statList(k,h){const r=ROLLS[k]||[];if(!r.length)return"";
 return`<ul class="eqstats">${r.map(([kind,name,range],i)=>{const v=h&&(h.ev||{})[i],wax=range==="wax",tagW=wax?'<i>wax</i>':"";
  if(kind==="A")return`<li class="pos">+Ability: ${name}${tagW}</li>`;
  const val=v?esc(v):wax?"":range,neg=/^-/.test(v||range);
  return`<li class="${kind==="H"?"hive":neg?"neg":"pos"}">${kind==="H"?"[Hive Bonus] ":""}${val?val+" ":""}${name}${tagW}</li>`}).join("")}</ul>`}
const eqCard=(k,slots)=>{const bees=[...new Set(slots.map(n=>hive[n-1].bee))];
 return`<li class="eqcard"><header><b>${k}</b><span>${slots.length} / ${EQUIP[k].max}</span></header><div class="eqtop"><span class="eqpic">${eqIcon(k)}</span><div><small class="lbl">On</small><span class="req">${bees.map(miniBee).join("")}</span><small class="lbl">Only for</small>${reqs(k)}</div></div>${statList(k)}</li>`};
/* What each mutation does, for the Mutations tab. */
const MUTFX={"Attack":"Bee hits mobs harder","Gather Amount":"More pollen each time the bee gathers","Convert Rate":"Bee turns pollen into honey faster at the hive","Ability Rate":"Bee uses its abilities more often","Critical Chance":"More critical hits and gathers","Instant Conversion":"Some pollen it gathers turns straight into honey","Movespeed":"Bee flies faster","Energy":"Bee works longer before it needs rest"};
function mutControls(){const on=t=>held&&held.kind==="brush"&&held.type===t;
 let s=toggleRow(on("m"),'data-brush="m"',"Apply mutations",`<img src="img/icon/neonberry.webp" alt="" referrerpolicy="no-referrer">`);
 if(on("m"))s+=`<div class="muts">${["",...Object.keys(MUT)].map(k=>`<button type="button" data-bm="${k}" class="${held.value===k?"on":""}" style="--k:${k?MUT[k][0]:"#8a96a3"}"><svg viewBox="-9 -9 18 18">${k?badge(0,0,9,k):'<circle r="8" fill="none" stroke="#7e8790" stroke-width="1.5"/>'}</svg>${k||"None"}</button>`).join("")}</div>`;
 return s}
function equipControls(){const on=t=>held&&held.kind==="brush"&&held.type===t;
 let s=toggleRow(on("q"),'data-brush="q"',"Apply beequips",`<img src="img/icon/beequip-case.webp" alt="" referrerpolicy="no-referrer">`);
 return s}
/* The whole Beequips tab is the list, grouped by who can wear each one. Picking one leaves it where it is. */
const EQCATS=[["eq-any","Any bee",w=>!w],["eq-col","Red or blue bees",w=>w&&(w[0]==="Red"||w[0]==="Blue")],["eq-rar","By bee rarity",w=>w&&RG[w[0]]],["eq-bee","Certain bees",()=>true]];
function equipList(){const box=$("equiplist"),top=box.scrollTop,query=$("eqsearch")?$("eqsearch").value:"",on=held&&held.kind==="brush"&&held.type==="q"?held.value:null;
 const row=(q,attrs="")=>`<button type="button" class="eq ${on===q?"on":""}" data-eq="${q}" aria-pressed="${on===q}" ${attrs}>${eqIcon(q)}<span><b>${q||"Remove beequip"}</b>${q?reqs(q):""}${q&&on===q?statList(q):""}</span></button>`;
 const left=Object.keys(EQUIP).sort(),groups=EQCATS.map(([id,label,test])=>{const list=left.filter(q=>test(EQUIP[q].who));list.forEach(q=>left.splice(left.indexOf(q),1));
  return`<section class="well" data-cat="${id}"><h4>${label}</h4>${list.map(q=>row(q,`data-find="${(q+" "+(EQUIP[q].who||["any"]).join(" ")).toLowerCase()}"`)).join("")}</section>`}).join("");
 box.innerHTML=`<input id="eqsearch" type="search" placeholder="Search beequip or bee" aria-label="Search beequips">${row("")}${groups}<p class="hint" id="eqnone" hidden>No beequips match.</p>`;
 /* a search opens every group, so a match is never hidden inside a closed one */
 const filter=()=>{const t=$("eqsearch").value.trim().toLowerCase();let any=false;
  box.querySelectorAll("section").forEach(c=>{let found=false;c.querySelectorAll("[data-find]").forEach(b=>{const hit=b.dataset.find.includes(t);found=found||hit;b.hidden=!hit});c.hidden=!found;any=any||found});
  $("eqnone").hidden=any};
 $("eqsearch").value=query;$("eqsearch").oninput=filter;filter();box.scrollTop=top}
function panels(){$("giftslot").innerHTML=toggleRow(gift,'id="gift"',"Place as gifted",starSvg);$("mutslot").innerHTML=mutControls();$("equipslot").innerHTML=equipControls();equipList();document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("on",b.dataset.tab===tab));["bees","combos","muts","equips","decor"].forEach(t=>$("tab-"+t).hidden=t!==tab);if(tab==="decor")decorPanel();
 const s=$("bees").scrollTop,s2=$("combolist").scrollTop;$("bees").innerHTML=beeGroups("data-b");if(tab==="combos")combos();$("bees").scrollTop=s;$("combolist").scrollTop=s2;hint()}
let tipTimer,tipShown="";
const fadeTip=ms=>{clearTimeout(tipTimer);tipTimer=setTimeout(()=>{if(!held)$("hint").classList.add("faded")},ms)};
function hint(){const h=$("hint"),touch=TOUCH.matches;
 if(note){tipShown="";clearTimeout(tipTimer);h.className=held?"holding":"";h.innerHTML=held?`<span>${note}</span><button id="done">Done</button>`:`<p>${note}</p>`;if(held)$("done").onclick=()=>{note="";drop();panels();draw()};return}
 if(!held){const text=COMPACT.matches?"Tap a slot, or choose Bees or Combos.":"Drag a bee or a combo onto the hive, or click any slot to edit it.";
 if(tipShown===text)return;tipShown=text;h.className="";h.innerHTML=`<p>${text}<small>Drag to move or swap · right-click to remove · Ctrl+Z (Cmd+Z) to undo</small></p>`;return fadeTip(7000)}
 tipShown="";clearTimeout(tipTimer);
 /* only one of an event bee fits in a hive, so it is placed, not painted */
 const one=held.kind==="bee"&&RARITY[held.name]==="Event";
 const how=one?(touch?"tap a slot":"click a slot")+". Only one fits in a hive":held.kind==="brush"?(touch?"tap or swipe across bees":"click or swipe across bees"):held.kind==="bee"?(touch?"tap or swipe across slots":"click or swipe across slots"):(touch?"tap a spot, then tap again":"click where you want it");
 /* painting carries on until it is stopped, so the label says so and how */
 const painting=!one&&(held.kind==="bee"||held.kind==="brush"),equip=held.kind==="brush"&&held.type==="q"&&held.value;
 h.className="holding"+(equip?" equipping":held.kind==="brush"?" brushing":"");h.innerHTML=`<span>${held.kind==="move"?"Moving":held.kind==="brush"?"Applying":held.kind==="bee"&&!one?"Painting":"Placing"} <b>${held.name}</b>: ${how}.${painting?" Press Done to stop.":""}</span><button id="done">${painting?"Done":"Cancel"}</button>`;$("done").onclick=()=>{drop();panels();draw()}}
$("hint").onpointerenter=()=>{if(held)return;clearTimeout(tipTimer);tipTimer=setTimeout(()=>$("hint").classList.remove("faded"),350)};
$("hint").onpointerleave=()=>{if(!held)fadeTip(2500)};
