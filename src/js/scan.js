/* Scan a hive from a screenshot. Everything happens in this browser: the picture is never sent anywhere.
   You line four dots up with the corner slots, which fixes where all fifty are even when the hive is seen at an angle,
   then each slot is compared with every bee's face. It isn't always right, so the result is shown to be corrected first. */
const SCAN_CORNERS=[46,50,5,1],SCAN_N=36,SCAN_K=.62;
let scanImg=null,scanPts=[],scanFound=[],scanPick=0,scanTemplates=null;
/* the mapping from the flat board to the picture that puts the four corner slots under the four dots */
function scanMap(pts){const A=[],b=[];SCAN_CORNERS.forEach((n,i)=>{const[x,y]=pos(n),[u,v]=pts[i];A.push([x,y,1,0,0,0,-u*x,-u*y],[0,0,0,x,y,1,-v*x,-v*y]);b.push(u,v)});
 for(let c=0;c<8;c++){let p=c;for(let r=c+1;r<8;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;[A[c],A[p]]=[A[p],A[c]];[b[c],b[p]]=[b[p],b[c]];
  for(let r=0;r<8;r++)if(r!==c){const f=A[r][c]/A[c][c];for(let k=c;k<8;k++)A[r][k]-=f*A[c][k];b[r]-=f*b[c]}}
 const h=b.map((v,i)=>v/A[i][i]);return(x,y)=>{const w=h[6]*x+h[7]*y+1;return[(h[0]*x+h[1]*y+h[2])/w,(h[3]*x+h[4]*y+h[5])/w]}}
/* which pixels of a face count, and how much: the level, mutation badge and beequip sit on top of the edges */
const SCAN_MASK=(()=>{const m=[];for(let j=0;j<SCAN_N;j++)for(let i=0;i<SCAN_N;i++){const x=(i+.5)/SCAN_N*2-1,y=(j+.5)/SCAN_N*2-1,r=Math.hypot(x,y);
 m.push(r>.95?0:(x<-.4&&y<.35)||(x>.55)||(x>.05&&y>.35)?.3:1)}return m})();
/* a face as numbers that don't care about brightness or contrast */
function scanVector(rgb){const out=new Float32Array(rgb.length),mean=[0,0,0];let total=0;
 SCAN_MASK.forEach((w,p)=>{total+=w;for(let c=0;c<3;c++)mean[c]+=w*rgb[p*3+c]});
 const all=(mean[0]+mean[1]+mean[2])/(3*total);let size=0;
 SCAN_MASK.forEach((w,p)=>{for(let c=0;c<3;c++){/* mostly shape, partly the colour it sits on */
   const v=(rgb[p*3+c]-(.6*mean[c]/total+.4*all))*Math.sqrt(w);out[p*3+c]=v;size+=v*v}});
 size=Math.sqrt(size)||1;return out.map(v=>v/size)}
async function scanFaces(){if(scanTemplates)return scanTemplates;const R=46,h=SCAN_K*R,list=[];
 for(const bee of Object.keys(RARITY)){const img=await svgImage(markupSvg(`<svg viewBox="${-h} ${-h} ${2*h} ${2*h}">${face(bee,0,0,R,true)}</svg>`),SCAN_N*3,SCAN_N*3);
  const c=document.createElement("canvas");c.width=c.height=SCAN_N;const g=c.getContext("2d");g.drawImage(img,0,0,SCAN_N,SCAN_N);const d=g.getImageData(0,0,SCAN_N,SCAN_N).data,rgb=[];
  for(let p=0;p<SCAN_N*SCAN_N;p++)rgb.push(d[p*4],d[p*4+1],d[p*4+2]);list.push({bee,v:scanVector(rgb)})}
 return scanTemplates=list}
/* one slot of the picture, straightened out; dx, dy and s nudge the window when the dots are a little off */
function scanPatch(data,map,n,dx,dy,s){const[x,y]=pos(n),R=46,h=SCAN_K*R*s,rgb=new Float32Array(SCAN_N*SCAN_N*3),{width:W,height:H,data:d}=data;
 for(let j=0;j<SCAN_N;j++)for(let i=0;i<SCAN_N;i++){const[u,v]=map(x+dx*R+((i+.5)/SCAN_N*2-1)*h,y+dy*R+((j+.5)/SCAN_N*2-1)*h),
   a=Math.min(W-2,Math.max(0,u)),b=Math.min(H-2,Math.max(0,v)),a0=a|0,b0=b|0,fx=a-a0,fy=b-b0,o=(b0*W+a0)*4,p=(j*SCAN_N+i)*3;
  for(let c=0;c<3;c++)rgb[p+c]=(d[o+c]*(1-fx)+d[o+4+c]*fx)*(1-fy)+(d[o+W*4+c]*(1-fx)+d[o+W*4+4+c]*fx)*fy}
 return rgb}
/* every slot: the best bee, how sure that is, and the runners up */
async function scanRead(canvas,pts){const faces=await scanFaces(),data=canvas.getContext("2d").getImageData(0,0,canvas.width,canvas.height),map=scanMap(pts),out=[];
 for(let n=1;n<=50;n++){const best=new Map(faces.map(f=>[f.bee,-1]));
  for(const s of[.88,1,1.14])for(const dx of[-.1,0,.1])for(const dy of[-.1,0,.1]){const v=scanVector(scanPatch(data,map,n,dx,dy,s));
   faces.forEach(f=>{let sum=0;for(let k=0;k<v.length;k++)sum+=v[k]*f.v[k];if(sum>best.get(f.bee))best.set(f.bee,sum)})}
  const ranked=[...best].sort((a,b)=>b[1]-a[1]);out.push({bee:ranked[0][0],score:ranked[0][1],ranked:ranked.slice(0,5),near:ranked.slice(0,4).map(r=>r[0]),sure:ranked[0][1]>.62&&ranked[0][1]-ranked[1][1]>.04});
  if(n%5===0)await new Promise(r=>setTimeout(r))}
 /* hives repeat bees, so a doubtful slot leans towards one that was clearly read elsewhere in the same picture */
 const seen={};out.forEach(x=>{if(x.sure)seen[x.bee]=(seen[x.bee]||0)+1});
 out.forEach(x=>{if(!x.sure)x.bee=x.ranked.map(([b,s])=>[b,s+Math.min(seen[b]||0,4)*.015]).sort((a,b)=>b[1]-a[1])[0][0]});
 return out}
/* Dots placed by hand are never exact, so they are nudged until the honeycomb fits: every slot in the game has a gold
   frame, and the best position is where the most gold lies along where the frames should be. */
function scanSnap(canvas,pts){const{width:W,height:H,data:d}=canvas.getContext("2d").getImageData(0,0,canvas.width,canvas.height),R=46;
 const gold=(u,v)=>{const x=u|0,y=v|0;if(x<0||y<0||x>=W||y>=H)return 0;const o=(y*W+x)*4;return Math.max(0,Math.min(d[o],d[o+1]*1.3)-d[o+2]*1.2)};
 const ring=[];for(let e=0;e<6;e++)for(let k=0;k<4;k++){const a=e*Math.PI/3,b=(e+1)*Math.PI/3,t=(k+.5)/4;ring.push([Math.cos(a)+(Math.cos(b)-Math.cos(a))*t,Math.sin(a)+(Math.sin(b)-Math.sin(a))*t])}
 const fit=p=>{const map=scanMap(p);let sum=0;for(let n=1;n<=50;n++){const[x,y]=pos(n);for(const[cx,cy]of ring){const[u,v]=map(x+cx*R*.93,y+cy*R*.93);sum+=gold(u,v);const[i,j]=map(x+cx*R*1.16,y+cy*R*1.16);if(n%5===1||n%5===0||n<6||n>45)sum-=gold(i,j)*.25}}return sum};
 let best=pts.map(p=>p.slice()),score=fit(best);const size=Math.hypot(pts[1][0]-pts[0][0],pts[1][1]-pts[0][1]);
 for(let step=size*.04;step>=.7;step*=.6)for(let pass=0,moved=true;moved&&pass<6;pass++){moved=false;
  /* each dot on its own, then all four together, then a side at a time */
  for(const set of[[0],[1],[2],[3],[0,1,2,3],[0,1],[2,3],[1,2],[0,3]])for(let axis=0;axis<2;axis++)for(const way of[1,-1]){const trial=best.map((p,i)=>{const q=p.slice();if(set.includes(i))q[axis]+=way*step;return q}),s=fit(trial);
    if(s>score){score=s;best=trial;moved=true}}}
 /* never wander off to a neighbouring slot */
 return best.every((p,i)=>Math.hypot(p[0]-pts[i][0],p[1]-pts[i][1])<size*.09)?best:pts}

/* the window: choose a picture, line the dots up, check the result */
function scanStep(s){["pick","fit","result"].forEach(k=>$("scan"+k).hidden=k!==s)}
function showScan(){drop();panels();draw();scanImg=null;scanStep("pick");$("scanerr").textContent="";$("scan").showModal();$("scan").focus();scanFaces()}
function scanDraw(){const c=$("scancanvas"),map=scanMap(scanPts);
 $("scangrid").setAttribute("viewBox",`0 0 ${c.width} ${c.height}`);
 $("scangrid").innerHTML=Array.from({length:50},(_,i)=>{const[x,y]=pos(i+1);return`<polygon points="${[0,1,2,3,4,5].map(k=>map(x+46*Math.cos(k*Math.PI/3),y+46*Math.sin(k*Math.PI/3)).map(v=>v.toFixed(1)).join(",")).join(" ")}"/>`}).join("");
 document.querySelectorAll("#scanfit [data-dot]").forEach(d=>{const p=scanPts[+d.dataset.dot];d.style.left=p[0]/c.width*100+"%";d.style.top=p[1]/c.height*100+"%"})}
async function scanOpen(file){if(!file)return;$("scanerr").textContent="";
 let img;const url=URL.createObjectURL(file);try{img=await loadImage(url)}catch(e){return $("scanerr").textContent="That file isn't a picture this browser can open."}finally{URL.revokeObjectURL(url)}
 const c=$("scancanvas"),s=Math.min(1,1400/Math.max(img.width,img.height));c.width=img.width*s;c.height=img.height*s;c.getContext("2d").drawImage(img,0,0,c.width,c.height);scanImg=c;
 const W=c.width,H=c.height;scanPts=[[W*.22,H*.14],[W*.78,H*.14],[W*.72,H*.86],[W*.16,H*.86]];scanStep("fit");scanDraw()}
let scanDrag=null;
$("scanfit").addEventListener("pointerdown",e=>{const d=e.target.closest("[data-dot]");if(!d)return;e.preventDefault();scanDrag=+d.dataset.dot;d.setPointerCapture(e.pointerId)});
$("scanfit").addEventListener("pointermove",e=>{if(scanDrag===null)return;const c=$("scancanvas"),r=c.getBoundingClientRect();
 scanPts[scanDrag]=[Math.min(c.width,Math.max(0,(e.clientX-r.left)*c.width/r.width)),Math.min(c.height,Math.max(0,(e.clientY-r.top)*c.height/r.height))];scanDraw()});
["pointerup","pointercancel"].forEach(t=>$("scanfit").addEventListener(t,()=>scanDrag=null));
function scanShow(){const board=$("board");
 $("scanhive").setAttribute("viewBox",board.getAttribute("viewBox"));
 $("scanhive").innerHTML=scanFound.map((x,i)=>{const[cx,cy]=pos(i+1),doubt=!x.sure&&!x.checked;
  return`<g data-slot="${i}" role="button" tabindex="0" aria-label="Slot ${i+1}: ${x.bee||"empty"}${doubt?", not sure":""}">${x.bee?face(x.bee,cx,cy,45,$("scangift").checked):`<polygon points="${hexPts(cx,cy,44)}" class="scanempty"/>`}${doubt?`<polygon points="${hexPts(cx,cy,42)}" class="scandoubt"/>`:""}${i===scanPick?`<polygon points="${hexPts(cx,cy,44)}" class="scansel"/>`:""}</g>`}).join("");
 const x=scanFound[scanPick],left=scanFound.filter(f=>!f.sure&&!f.checked).length;
 $("scanleft").textContent=left?`${left} to check, outlined in red. Tap any slot to change it.`:"All checked. Tap any slot to change it.";
 $("scanslot").textContent=`Slot ${scanPick+1}: ${x.bee||"empty"}`;
 $("scannear").innerHTML=x.near.map(b=>`<button type="button" data-bee="${b}" class="${b===x.bee?"on":""}"><svg viewBox="-30 -28 60 56">${face(b,0,0,27,$("scangift").checked)}</svg><span>${b}</span></button>`).join("");
 $("scanany").value=x.bee||""}
function scanSet(bee){const x=scanFound[scanPick];x.bee=bee;x.checked=true;
 const next=scanFound.findIndex((f,i)=>i>scanPick&&!f.sure&&!f.checked),any=scanFound.findIndex(f=>!f.sure&&!f.checked);scanPick=next>=0?next:any>=0?any:scanPick;scanShow()}
$("scanread").onclick=async()=>{const b=$("scanread");b.disabled=true;b.textContent="Reading…";
 try{scanPts=scanSnap(scanImg,scanPts);scanDraw();scanFound=await scanRead(scanImg,scanPts);scanPick=Math.max(0,scanFound.findIndex(f=>!f.sure));scanStep("result");scanShow()}
 catch(e){$("scanerr").textContent="Couldn't read that picture."}b.disabled=false;b.textContent="Read the bees"};
$("scanhive").onclick=e=>{const g=e.target.closest("[data-slot]");if(g){scanPick=+g.dataset.slot;scanShow()}};
$("scanhive").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();$("scanhive").onclick(e)}};
$("scannear").onclick=e=>{const b=e.target.closest("[data-bee]");if(b)scanSet(b.dataset.bee)};
$("scanany").innerHTML=`<option value="">Empty slot</option>`+Object.keys(RARITY).sort().map(b=>`<option>${b}</option>`).join("");
$("scanany").onchange=()=>scanSet($("scanany").value);
$("scangift").onchange=scanShow;
$("scanback").onclick=()=>scanStep("fit");
$("scanuse").onclick=()=>{const g=$("scangift").checked,once=new Set(),next=scanFound.map(x=>{if(!x.bee)return null;if(RARITY[x.bee]==="Event"){if(once.has(x.bee))return null;once.add(x.bee)}return{bee:x.bee,g,m:"",q:""}});
 const load=()=>{snap();hive=next;if(owned<50)setOwned(50);$("scan").close();panels();all();toast("Scanned hive loaded. Undo goes back")};
 if(!hive.some(Boolean))return load();ask("Use the scanned hive?","It replaces the hive you have now. Undo brings your bees back.","Use hive",load)};
$("scanchoose").onclick=()=>$("scanfile").click();
$("scanfile").onchange=e=>{scanOpen(e.target.files[0]);e.target.value=""};
addEventListener("paste",e=>{if(!$("scan").open)return;const f=[...e.clipboardData.files].find(f=>f.type.startsWith("image/"));if(f){e.preventDefault();scanOpen(f)}});
$("goscan").onclick=()=>{$("home").close();showScan()};
$("toscan").onclick=()=>{$("hives").close();showScan()};
