function badge(cx,cy,r,m){const c=MUT[m][0];let g=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="rgb(25,25,25)"/><circle cx="${cx}" cy="${cy}" r="${r*.22}" fill="${c}"/>`;
 [90,210,330].forEach(b=>{const p=(d,q)=>(cx+q*Math.cos(d*Math.PI/180)).toFixed(1)+" "+(cy+q*Math.sin(d*Math.PI/180)).toFixed(1),i=r*.34,o=r*.86;g+=`<path d="M ${p(b-28,i)} L ${p(b-28,o)} A ${o} ${o} 0 0 1 ${p(b+28,o)} L ${p(b+28,i)} Z" fill="${c}"/>`});return g}
function face(b,x,y,R,g){let s=`<polygon points="${hexPts(x,y,R+R*.024)}" fill="rgb(255,176,0)"/>`;

 s+=`<polygon points="${hexPts(x,y,R*.84)}" fill="${RAR[RARITY[b]]}"/>`;
 /* gifted: a neon tube round the inside edge, built from stacked strokes so it also shows in saved pictures */
 if(g)s+=[["#ff8a00",.2],["#fff200",.125],["#fffef0",.045]].map(([c,w])=>`<polygon points="${hexPts(x,y,R*.73)}" fill="none" stroke="${c}" stroke-width="${R*w}" stroke-linejoin="round"/>`).join("");
 if(ok[b])s+=`<image href="${URLS[b]}" x="${x-R*.575}" y="${y-R*.575}" width="${R*1.15}" height="${R*1.15}" clip-path="url(#c-${g?"gift":"plain"})"${tint(b)?` filter="url(#t-${tint(b)})"`:""} preserveAspectRatio="xMidYMid meet"/>`;
 else s+=`<text x="${x}" y="${y+R*.15}" text-anchor="middle" font-size="${R*.45}" font-weight="800" fill="${{red:"#c42f1c",blue:"#1d6fb0",dark:"#17171a"}[tint(b)||"dark"]}">${b.slice(0,3)}</text>`;
 return s}
const tag=(x,y,R,q)=>{if(!q)return"";const w=R*.46,l=x+R*.1,t=y+R*.08;return`<rect x="${l}" y="${t}" width="${w}" height="${w}" rx="${R*.14}" fill="#fff" stroke="#1b2a35" stroke-width="${R*.05}"/>`+(eqOk[q]?`<image data-q="${q}" href="${eqUrl(q)}" x="${l+w*.06}" y="${t+w*.06}" width="${w*.88}" height="${w*.88}" preserveAspectRatio="xMidYMid meet"/>`:`<text x="${l+w/2}" y="${t+w*.68}" text-anchor="middle" font-size="${R*.3}" font-weight="800" fill="#1b2a35">${initials(q)}</text>`)};
/* As in the game: a placed bee shows its level as a bare number on the left, in its mutation's colour. Gifted shows as the yellow ring. */
const levelTag=(x,y,R,h,m)=>h?`<text x="${x-R*.36}" y="${y+R*.14}" text-anchor="middle" font-size="${R*.42}" font-weight="900" fill="${m?MUT[m][0]:"#fff"}" stroke="#14181c" stroke-width="${R*.11}" stroke-linejoin="round" paint-order="stroke">${h.lv||1}</text>`:"";
/* A bee with an alternative is split by a slanted line: its own face on the left, the alternative's on the right. */
function split(h,x,y,R,id){if(!h.alt)return face(h.bee,x,y,R,h.g);const E=R*1.3,d=R*.32,
  L=`${x-E},${y-E} ${x+d},${y-E} ${x-d},${y+E} ${x-E},${y+E}`,Rt=`${x+d},${y-E} ${x+E},${y-E} ${x+E},${y+E} ${x-d},${y+E}`;
 return`<clipPath id="c-sl${id}l" clipPathUnits="userSpaceOnUse"><polygon points="${L}"/></clipPath><clipPath id="c-sl${id}r" clipPathUnits="userSpaceOnUse"><polygon points="${Rt}"/></clipPath>`
  +`<g clip-path="url(#c-sl${id}l)">${face(h.bee,x,y,R,h.g)}</g><g clip-path="url(#c-sl${id}r)">${face(h.alt.bee,x,y,R,h.alt.g)}</g>`
  +`<line x1="${x+R*.24}" y1="${y-R*.78}" x2="${x-R*.24}" y2="${y+R*.78}" stroke="rgb(255,176,0)" stroke-width="${R*.09}" stroke-linecap="round"/><line x1="${x+R*.24}" y1="${y-R*.78}" x2="${x-R*.24}" y2="${y+R*.78}" stroke="#1b2a35" stroke-width="${R*.035}" stroke-linecap="round"/>`}
const marks=(x,y,R,g,m,q,h,noLevel)=>(g?`<polygon points="${pts(x,y-R*.66,R*.27,R*.12)}" fill="#ffd509" stroke="#1b2a35" stroke-width="${R*.06}" stroke-linejoin="round"/>`:"")+tag(x,y,R,q)+(noLevel?"":levelTag(x,y,R,h,m));
/* How combo lines are drawn. "outline" (current game): one line round the outside of the combo.
   "gaps" (old game, kept in case it comes back): an edge is left open when the combo has a bee in the mirrored
   (up/down flipped) direction, matching hive-combos.netlify.app. Set LINES to "gaps" to go back. */
const LINES="outline";
function border(P,color,R){return(LINES==="gaps"?borderGaps:borderOutline)(P,color,R)}
/* An edge gets a line when the cell on the other side of it isn't part of the combo. */
function borderOutline(P,color,R){let d="",c="";const w=R/17,ap=R*Math.sqrt(3)/2;
 P.forEach(([x,y])=>{for(let i=0;i<6;i++){const q=(i+.5)*Math.PI/3,nx=x+2*ap*Math.cos(q),ny=y+2*ap*Math.sin(q);if(P.some(([a,b])=>Math.hypot(a-nx,b-ny)<R*.3))continue;
  const mx=x+ap*Math.cos(q),my=y+ap*Math.sin(q),tx=-Math.sin(q)*R/2,ty=Math.cos(q)*R/2,at=`x1="${(mx-tx).toFixed(2)}" y1="${(my-ty).toFixed(2)}" x2="${(mx+tx).toFixed(2)}" y2="${(my+ty).toFixed(2)}" stroke-linecap="round"`;
  d+=`<line ${at} stroke="rgb(25,25,25)" stroke-width="${6.2*w}"/>`;c+=`<line ${at} stroke="${color}" stroke-width="${4*w}"/>`}});
 return[d,c]}
/* Old style: one line per edge, sat on the edge, exactly as in the combo's picture on hive-combos.netlify.app. */
function borderGaps(P,color,R){let d="",c="";const w=R/17,ap=R*Math.sqrt(3)/2;
 P.forEach(([x,y])=>{for(let i=0;i<6;i++){const q=(i+.5)*Math.PI/3,nx=x+2*ap*Math.cos(q),ny=y-2*ap*Math.sin(q);if(P.some(([a,b])=>Math.hypot(a-nx,b-ny)<R*.3))continue;
  const mx=x+ap*Math.cos(q),my=y+ap*Math.sin(q),tx=-Math.sin(q)*R/2,ty=Math.cos(q)*R/2,at=`x1="${(mx-tx).toFixed(2)}" y1="${(my-ty).toFixed(2)}" x2="${(mx+tx).toFixed(2)}" y2="${(my+ty).toFixed(2)}" stroke-linecap="round"`;
  d+=`<line ${at} stroke="rgb(25,25,25)" stroke-width="${6.2*w}"/>`;c+=`<line ${at} stroke="${color}" stroke-width="${4*w}"/>`}});
 return[d,c]}
const esc=v=>String(v).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
