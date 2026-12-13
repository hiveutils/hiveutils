/* The hive library: ready-made hives anyone can start from. Each is a hive code, so adding one is a line here.
   These three were put together from combos by the optimiser, then filled up with gifted bees of their colour. */
const LIBRARY=[
 {name:"Red starter",colour:"#c2371f",code:"HIVE1:Shy*,Shy*,Fuzzy*,Rage*,Stubborn*,Fuzzy*,Demon*,Shy*,Spicy*,Stubborn*,Rascal*,Rascal*,Windy*,Commander*,Bomber*,Rascal*,Fire*,Fire*,Precise*,Fire*,Demon*,Fuzzy*,Demon*,Demo*,Gummy*,Brave*,Looker*,Rascal*,Fuzzy*/Attack,Demon*,Rage*,Rad*,Photon*,Precise*,Rage*/Attack,Lion*,Rad*,Looker*,Commander*,Lion*/Attack,Rad*/Convert Rate,Rad*,Riley*,Exhausted*,Rage*,Honey*/Convert Rate,Fuzzy*/Convert Rate,Shy*,Bear*,Baby*"},
 {name:"Blue starter",colour:"#2569a8",code:"HIVE1:Music*,Lion*,Baby*,Ninja*,Carpenter*,Bubble*,Music*,Cool*,Bomber*,Bucko*,Frosty*,Music*,Cool*,Bumble*,Cool*,Digital*,Vector*,Bumble*,Vector*,Bumble*,Tadpole*,Bumble*,Vicious*,Bucko*,Cool*,Diamond*,Shocked*,Vector*,Frosty*,Cool*,Buoyant*,Frosty*,Looker*,Frosty*,Cool*,Frosty*,Festive*,Frosty*,Hasty*,Puppy*,Bumble*,Frosty*,Ninja*,Ninja*,Tadpole*,Bumble*,Basic*,Bumble*,Lion*,Baby*"},
 {name:"Colourless starter",colour:"#64707c",code:"HIVE1:Basic*,Basic*,Basic*,Basic*,Basic*,Exhausted*,Demo*,Exhausted*,Demo*,Bomber*,Commander*,Commander*,Looker*,Looker*,Puppy*,Music*,Shocked*,Baby*,Carpenter*,Bomber*,Honey*,Honey*,Lion*,Lion*,Stubborn*,Fuzzy*,Stubborn*,Honey*,Lion*,Honey*,Photon*,Exhausted*,Demo*,Commander*,Demo*,Fuzzy*,Music*,Tabby*,Basic*,Bomber*,Music*,Basic*,Brave*,Brave*,Hasty*,Music*,Looker*,Looker*,Hasty*,Hasty*"}];
/* a small drawing of the hive, laid out from the real board */
function miniHive(cells){const board=$("board"),parts=cells.map((h,k)=>{const b=board.querySelector(`g[data-n="${k+1}"]`).getBBox(),x=b.x+b.width/2,y=b.y+b.height/2,r=b.width/2;
 const pts=Array.from({length:6},(_,i)=>(x+r*Math.cos(i*Math.PI/3)).toFixed(1)+","+(y+r*Math.sin(i*Math.PI/3)).toFixed(1)).join(" ");
 return`<polygon points="${pts}" fill="#ffe08a" stroke="#c48800" stroke-width="3"/>`+(h?face(h.bee,x,y,r*.92,h.g):"")});
 return`<svg viewBox="${board.getAttribute("viewBox")}" aria-hidden="true">${parts.join("")}</svg>`}
function showLibrary(){drop();panels();draw();
 $("liblist").innerHTML=LIBRARY.map((x,i)=>{const hiveOf=decode(x.code),bees=hiveOf.filter(Boolean);
  /* the combos are read off the hive itself, so the list can't drift from the code */
  const combos=best(matches(hiveOf)).map(a=>LIST[a.i].name);
  return`<li style="--c:${x.colour}"><h3>${x.name}</h3>${miniHive(hiveOf)}<p><b>${bees.length} bees · ${combos.length} combos</b><small>${combos.join(", ")}</small></p><button type="button" class="main" data-lib="${i}">Use this hive</button></li>`}).join("");
 $("library").showModal();$("library").focus()}
$("liblist").onclick=e=>{const b=e.target.closest("[data-lib]");if(!b)return;const x=LIBRARY[+b.dataset.lib],next=decode(x.code);
 const load=()=>{snap();hive=next;if(owned<50)setOwned(50);$("library").close();panels();all();toast(`Loaded ${x.name}. Undo goes back`)};
 if(!hive.some(Boolean))return load();ask(`Use the ${x.name}?`,"It replaces the hive you have now. Undo brings your bees back.","Use hive",load)};
$("golibrary").onclick=()=>{$("home").close();showLibrary()};
$("tolibrary").onclick=()=>{$("hives").close();showLibrary()};
