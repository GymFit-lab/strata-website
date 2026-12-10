{
const $=s=>document.querySelector(s);
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const seg=(p,a,b)=>clamp((p-a)/(b-a));
const ease=t=>t<.5?4*t*t*t:1-((-2*t+2)**3)/2;
const eo=t=>1-((1-t)**3);
const lerp=(a,b,t)=>a+(b-a)*t;
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const story=$('#story'),stage=$('#stage'),yard=$('#yard');

/* ---------- yard (side view) ---------- */
const wheel=(cx,cy,r,spin)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#121418"/><circle cx="${cx}" cy="${cy}" r="${r*.56}" fill="#8c96a3"/><g ${spin?'class="spin"':''} data-c="${cx} ${cy}"><rect x="${cx-r*.5}" y="${cy-1.3}" width="${r}" height="2.6" fill="#4a525e"/><rect x="${cx-1.3}" y="${cy-r*.5}" width="2.6" height="${r}" fill="#4a525e"/></g><circle cx="${cx}" cy="${cy}" r="${r*.18}" fill="#2b313b"/>`;
const box=(w)=>`<rect width="${w}" height="52" rx="1.5" fill="currentColor"/><rect y="4" width="${w}" height="44" fill="url(#rib)"/><rect width="${w}" height="5" fill="#fff" opacity=".18"/><rect y="47" width="${w}" height="5" fill="#000" opacity=".28"/><rect width="6" height="52" fill="#000" opacity=".22"/><rect x="${w-6}" width="6" height="52" fill="#000" opacity=".22"/>`;
yard.innerHTML=`<defs>
<pattern id="rib" width="7" height="60" patternUnits="userSpaceOnUse"><rect width="3" height="60" fill="#000" opacity=".12"/></pattern>
<symbol id="c40" viewBox="0 0 240 52" width="240" height="52" overflow="visible">${box(240)}</symbol>
<symbol id="c20" viewBox="0 0 118 52" width="118" height="52" overflow="visible">${box(118)}</symbol>
</defs>
<g id="cam">
 <rect x="-6000" y="640" width="14000" height="6000" fill="#d8d6cf"/>
 <rect id="dark" x="-6000" y="640" width="14000" height="6000" fill="#0b1124" opacity="0"/>
 <rect x="-6000" y="638" width="14000" height="2" fill="#0b1124" opacity=".55"/>
 <g id="stack">
  <ellipse cx="1060" cy="642" rx="200" ry="6" fill="#000" opacity=".12"/>
  <use href="#c40" x="880" y="588" style="color:#1f2a5c"/><use href="#c20" x="1124" y="588" style="color:#c8352b"/>
  <use href="#c40" x="880" y="536" style="color:#d9d2c3"/><use href="#c20" x="1124" y="536" style="color:#2a7f86"/>
 </g>
 <g id="stk">
  <ellipse cx="740" cy="642" rx="170" ry="6" fill="#000" opacity=".14"/>
  <line id="cyl" x1="770" y1="586" x2="770" y2="540" stroke="#9aa3ad" stroke-width="11" stroke-linecap="round"/>
  <g id="boom"><rect id="bin" x="230" y="-12" width="120" height="24" fill="#2a2f38"/><rect x="-26" y="-17" width="290" height="34" rx="5" fill="#16191f"/><rect x="-26" y="-17" width="290" height="4" fill="#fff" opacity=".12"/><text x="70" y="5" fill="#8a94a3" font-family="Archivo,sans-serif" font-size="13" font-weight="800" letter-spacing="3">STRATA</text><circle r="10" fill="#3b424d"/></g>
  <rect x="596" y="584" width="284" height="26" rx="4" fill="#1b1f27"/>
  <path d="M600 584V556q0-10 10-10h90l12 20h156q10 0 10 10v8z" fill="#2f7fe0"/>
  <path d="M610 547h90" stroke="#9cc8ff" stroke-width="2"/>
  <rect x="596" y="556" width="30" height="40" rx="6" fill="#2363b8"/>
  <rect x="724" y="488" width="82" height="7" rx="3" fill="#2f7fe0"/>
  <rect x="728" y="493" width="74" height="76" rx="6" fill="#1b1f27"/>
  <rect x="736" y="501" width="58" height="40" rx="3" fill="#a9d4f5"/><path d="M741 505h17l-14 32h-8z" fill="#fff" opacity=".35"/>
  ${wheel(838,606,34)}${wheel(644,610,30)}
 </g>
 <g id="trk">
  <ellipse cx="1060" cy="642" rx="210" ry="6" fill="#000" opacity=".16"/>
  <rect x="868" y="596" width="266" height="12" fill="#1b1f27"/><rect x="866" y="604" width="10" height="16" fill="#3b424d"/><rect x="965" y="608" width="6" height="24" fill="#3b424d"/>
  <rect x="1100" y="600" width="140" height="12" fill="#1b1f27"/>
  <path d="M1148 604v-56q0-8 8-8h12v64z" fill="#1b1f27"/>
  <path d="M1168 604V532q0-10 10-10h44q14 0 16 14l2 68z" fill="#232a36"/>
  <path d="M1226 530l10 2 2 34h-12z" fill="#a9d4f5"/><rect x="1186" y="532" width="30" height="24" rx="3" fill="#a9d4f5"/>
  <rect x="1168" y="576" width="72" height="6" fill="#2a35ff"/>
  <rect x="1158" y="508" width="5" height="50" rx="2" fill="#9aa3ad"/>
  <rect x="1234" y="592" width="10" height="16" rx="2" fill="#9aa3ad"/><rect x="1236" y="584" width="5" height="6" fill="#ffd76a"/>
  ${[1010,1046,1082,1128,1162,1222].map(x=>wheel(x,623,17,1)).join('')}
 </g>
 <g id="box"><use href="#c40" style="color:#cdd0d4"/><text x="120" y="34" text-anchor="middle" fill="#fff" font-family="Archivo,sans-serif" font-size="20" font-weight="800" letter-spacing="5" opacity=".85">STRATA</text></g>
 <g id="spr"><rect x="-12" y="0" width="24" height="20" fill="#16191f"/><rect x="-120" y="20" width="240" height="12" rx="2" fill="#f2b51e"/><rect x="-120" y="20" width="16" height="14" fill="#16191f"/><rect x="104" y="20" width="16" height="14" fill="#16191f"/></g>
</g>`;
const cam=$('#cam'),boxG=$('#box'),spr=$('#spr'),boom=$('#boom'),bin=$('#bin'),cyl=$('#cyl'),stk=$('#stk'),stack=$('#stack'),trk=$('#trk'),dark=$('#dark');
const spins=[...document.querySelectorAll('.spin')];

/* ---------- top-down truck ---------- */
$('#tdt').innerHTML=`<defs><pattern id="ribT" width="9" height="120" patternUnits="userSpaceOnUse"><rect width="3" height="120" fill="#000" opacity=".1"/></pattern></defs>
<rect x="14" y="16" width="600" height="104" rx="8" fill="#000" opacity=".3"/>
<rect x="0" y="6" width="450" height="104" rx="3" fill="#d9dce0"/><rect x="0" y="6" width="450" height="104" fill="url(#ribT)"/>
<rect x="0" y="6" width="450" height="4" fill="#fff" opacity=".5"/><rect x="0" y="106" width="450" height="4" fill="#000" opacity=".2"/>
<text x="225" y="72" text-anchor="middle" font-family="Archivo,sans-serif" font-size="40" font-weight="800" letter-spacing="10" fill="#fff" opacity=".8">STRATA</text>
<rect x="450" y="40" width="24" height="36" fill="#1b1f27"/>
<rect x="472" y="10" width="140" height="96" rx="14" fill="#232a36"/><rect x="482" y="18" width="72" height="80" rx="10" fill="#2e3644"/>
<rect x="590" y="16" width="14" height="84" rx="4" fill="#a9d4f5" opacity=".85"/><rect x="472" y="10" width="8" height="96" fill="#2a35ff"/>
<rect x="578" y="0" width="8" height="12" rx="2" fill="#1b1f27"/><rect x="578" y="104" width="8" height="12" rx="2" fill="#1b1f27"/>`;

/* ---------- ship (top view, bow up) ---------- */
{
 let s=11;const r=()=>(s=s*16807%2147483647)/2147483647;
 const cols=['#c8352b','#2a52e8','#e2852c','#2f8f6a','#ecebe6','#1f2a5c','#d9b23a','#8a96a8','#b8432f','#3b7fd1','#ecebe6'];
 let c='';
 for(let b=0;b<15;b++){const y=196+b*38;for(let k=0;k<8;k++){if(b<2&&(k<1||k>6))continue;if(r()<.05)continue;const x=22+k*24.5;c+=`<rect x="${x}" y="${y}" width="22.5" height="35" rx="1" fill="${cols[r()*cols.length|0]}"/><rect x="${x}" y="${y}" width="22.5" height="3" fill="#fff" opacity=".25"/>`}}
 let f='';for(let i=0;i<90;i++){const y=1010+r()*1250,spread=40+(y-1000)*.42,x=120+(r()*2-1)*spread,l=8+r()*26;f+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${(l/2).toFixed(1)} -3 ${l.toFixed(1)} 0" stroke="#fff" stroke-opacity="${(.15+r()*.35).toFixed(2)}" stroke-width="${(1+r()*2).toFixed(1)}" fill="none"/>`}
 const hull='M120 0C175 40 230 150 232 300V900c0 60-32 95-112 100C40 995 8 960 8 900V300C10 150 65 40 120 0z';
 $('#ship').innerHTML=`<defs><linearGradient id="wk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="fm" cx=".5" cy=".3" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
 <path d="M40 985L200 985L470 2300L-230 2300Z" fill="url(#wk)" opacity=".55"/>
 <ellipse cx="120" cy="1180" rx="80" ry="260" fill="url(#fm)"/>${f}
 <path d="M120 -10C60 40 4 150 -40 330M120 -10C180 40 236 150 280 330" stroke="#fff" stroke-opacity=".55" stroke-width="5" fill="none"/>
 <path d="M2 320C-8 600-6 850 4 980M238 320C248 600 246 850 236 980" stroke="#fff" stroke-opacity=".35" stroke-width="7" fill="none"/>
 <path d="${hull}" fill="#1a1e2b" transform="translate(10 14)" opacity=".35"/>
 <path d="${hull}" fill="#3a4152" stroke="#0d111a" stroke-width="5"/>
 <path d="M120 30C160 60 195 120 205 180H35C45 120 80 60 120 30z" fill="#4a5265"/>
 <circle cx="96" cy="110" r="7" fill="#262c38"/><circle cx="144" cy="110" r="7" fill="#262c38"/><rect x="117" y="60" width="6" height="90" fill="#262c38"/>
 ${c}
 <rect x="16" y="782" width="208" height="58" rx="3" fill="#f1f2f4"/><rect x="16" y="782" width="208" height="9" fill="#22324a"/><rect x="34" y="798" width="172" height="34" fill="#dfe2e7"/>
 <rect x="92" y="880" width="56" height="36" rx="4" fill="#1b1f27"/><rect x="92" y="888" width="56" height="8" fill="#2a35ff"/>`;
}

/* ---------- wave texture ---------- */
{
 const cv=document.createElement('canvas');cv.width=cv.height=512;const g=cv.getContext('2d');
 let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;
 for(let i=0;i<520;i++){const x=r()*512,y=r()*512,l=6+r()*28,a=.04+r()*.16,d=r()<.3;
  g.strokeStyle=d?`rgba(2,10,60,${a+.05})`:`rgba(255,255,255,${a})`;g.lineWidth=.8+r()*1.8;
  for(const ox of [0,-512])for(const oy of [0,-512]){g.beginPath();g.moveTo(x+ox,y+oy);g.quadraticCurveTo(x+ox+l/2,y+oy-2-r()*3,x+ox+l,y+oy);g.stroke()}}
 $('#waves').style.backgroundImage=`url(${cv.toDataURL()})`;
}

/* ---------- clouds ---------- */
const cl=[[-70,-55,-8,-12,.03],[75,-50,10,-8,.0],[-80,45,-12,10,.05],[80,55,12,12,.02],[0,-90,0,-4,.07],[0,95,0,6,.04],[-40,0,-3,0,.09],[45,10,4,2,.1]];
$('#clouds').innerHTML=cl.map(()=>`<div class="cloud"><i style="left:4%;top:30%;width:46%;height:62%"></i><i style="left:26%;top:6%;width:44%;height:74%"></i><i style="left:50%;top:22%;width:44%;height:64%"></i><i style="left:14%;top:46%;width:70%;height:50%"></i></div>`).join('');
const clouds=[...document.querySelectorAll('.cloud')];

/* ---------- elements ---------- */
const E=id=>document.getElementById(id);
const hero=E('hero'),big=E('big'),bTxt=E('bTxt'),svc=E('svc'),road=E('road'),rw=E('rw'),bt=E('bt'),bb=E('bb'),lane=E('lane'),tdt=E('tdt'),cTxt=E('cTxt'),sea=E('sea'),ww=E('ww'),waves=E('waves'),ship=E('ship'),dTxt=E('dTxt'),sky=E('sky'),hdr=E('hdr'),ind=E('ind'),ring=E('ring'),chap=E('chap');
const msLi=[...document.querySelectorAll('#ms li')],fts=[...document.querySelectorAll('.ft')];
const show=(el,o)=>{el.style.opacity=o;el.style.visibility=o<.01?'hidden':'visible'};
const chapters=[[0,'The yard'],[.18,'Services'],[.41,'On the road'],[.62,'At sea'],[.85,'Arrival']];

let W,H,mob,base,D,Lt,R0,R1,shipK,rowW,K;
function size(){
 W=stage.clientWidth;H=stage.clientHeight;mob=W<720;
 base=Math.min(H/900,W/1150);
 yard.setAttribute('viewBox',`0 0 ${W} ${H}`);
 K=mob?[{cx:930,cy:540,s:1,fy:.72},{cx:1000,cy:440,s:2.2,fy:.56},{cx:1050,cy:570,s:2,fy:.56},{cx:1055,cy:640,s:1.6,fy:.4}]
      :[{cx:930,cy:520,s:1,fy:.62},{cx:1000,cy:440,s:1.9,fy:.5},{cx:1050,cy:565,s:1.5,fy:.5},{cx:1055,cy:640,s:1.25,fy:.44}];
 const gy=H*K[3].fy;
 bTxt.style.top=(gy+Math.max(24,H*.05))+'px';svc.style.top=(gy+Math.max(24,H*.06))+'px';
 big.style.top=Math.max(64,H*.07)+'px';big.style.fontSize=Math.min(W*.24,(gy-80)*1.05)+'px';
 D=Math.ceil(Math.hypot(W,H))+40;
 Object.assign(rw.style,{width:D+'px',height:D+'px',left:(W-D)/2+'px',top:(H-D)/2+'px'});
 Lt=mob?W*.62:Math.min(W*.36,H*.62);tdt.style.width=Lt+'px';
 R0=H*(mob?.3:.42);R1=mob?Math.max(110,H*.17):clamp(W*.13,140,220);
 cTxt.style.setProperty('--R',R1+'px');
 shipK=H*(mob?1.15:1.3)/1000;
 ship.style.width=760*shipK+'px';ship.style.height=2400*shipK+'px';ship.style.transformOrigin=`${380*shipK}px ${580*shipK}px`;
 rowW=svc.scrollWidth;
}

function camAt(p){
 const a=ease(seg(p,.035,.09)),b=ease(seg(p,.115,.165)),c=ease(seg(p,.165,.235));
 const m=(k)=>({cx:lerp(lerp(lerp(K[0][k],K[1][k],a),K[2][k],b),K[3][k],c)});
 return{cx:m('cx').cx,cy:m('cy').cx,s:m('s').cx,fy:m('fy').cx};
}

function render(p){
 /* hero */
 const h=seg(p,0,.035);show(hero,1-h);hero.style.transform=`translateY(${-h*40}px)`;
 /* lift, lower, release */
 const lift=ease(seg(p,0,.05)),lower=ease(seg(p,.11,.14)),rel=ease(seg(p,.14,.165));
 const top=484-90*lift+150*lower;
 boxG.setAttribute('transform',`translate(880 ${top})`);
 const tipY=top-32;
 spr.setAttribute('transform',`translate(1000 ${tipY-170*rel})`);spr.style.opacity=1-rel;
 const dx=370,dy=tipY-540,L=Math.hypot(dx,dy),ang=Math.atan2(dy,dx),ux=dx/L,uy=dy/L;
 boom.setAttribute('transform',`translate(630 540) rotate(${ang*180/Math.PI})`);bin.setAttribute('width',Math.max(10,L-218));
 cyl.setAttribute('x2',630+ux*150-uy*16);cyl.setAttribute('y2',540+uy*150+ux*16);
 const f=seg(p,.06,.095);stk.style.opacity=1-f;stack.style.opacity=1-f;
 const tx=-1500*(1-eo(seg(p,.07,.115)));trk.setAttribute('transform',`translate(${tx} 0)`);
 const rot=tx/17*57.3;for(const g of spins)g.setAttribute('transform',`rotate(${rot} ${g.dataset.c})`);
 const c=camAt(p);
 cam.setAttribute('transform',`translate(${W/2} ${H*c.fy}) scale(${base*c.s}) translate(${-c.cx} ${-c.cy})`);
 dark.setAttribute('opacity',ease(seg(p,.17,.23)));
 show(yard,1-seg(p,.415,.45));
 /* services */
 const bg=seg(p,.17,.22)*(1-seg(p,.4,.43));show(big,bg);big.style.transform=`translateX(${lerp(.1,-1.05,seg(p,.17,.42))*W}px)`;
 const bi=seg(p,.2,.25),bo=seg(p,.29,.32);show(bTxt,bi*(1-bo));
 bTxt.style.transform=`translateY(${(1-bi)*40-bo*60}px)`;bTxt.style.setProperty('--e',1-bi*.65);
 const si=seg(p,.29,.33)*(1-seg(p,.4,.43));show(svc,si);
 svc.style.transform=`translateX(${lerp(W*.85,-(rowW-W+Math.max(W*.1,56)),ease(seg(p,.29,.4)))}px)`;
 /* road */
 const up=ease(seg(p,.62,.68));
 show(road,seg(p,.405,.44)*(up<1?1:0));
 const band=ease(seg(p,.42,.46)),nar=ease(seg(p,.46,.5));
 const R=lerp(R0,R1,nar),half=(D-R)/2;
 bt.style.height=bb.style.height=half*band+'px';lane.style.height=R+'px';
 lane.style.backgroundPositionX=(-(p*9000)%96)+'px';
 const angle=mob?0:-90*nar;
 rw.style.transform=`translateY(${-up*H*1.15}px) rotate(${angle}deg)`;
 const drive=ease(seg(p,.52,.635))*(mob?(W/2+Lt):(H/2+Lt));
 tdt.style.transform=`translate(-50%,-50%) translateX(${drive}px)`;
 const ci=seg(p,.5,.53);show(cTxt,ci*(up<1?1:0));cTxt.style.transform=`translateY(${(1-ci)*30-up*H*1.15}px)`;
 cTxt.querySelector('h2').style.setProperty('--e',1-ci*.65);
 const mk=seg(p,.515,.62);msLi.forEach((li,i)=>li.classList.toggle('on',mk>=i/5+.01));
 /* sea */
 sea.style.visibility=p>.6?'visible':'hidden';
 sea.style.transform=`translateY(${(1-up)*H*1.15}px)`;
 const enter=eo(seg(p,.63,.74)),zk=ease(seg(p,.72,.81)),out=ease(seg(p,.84,.97));
 const z=lerp(1,mob?.21:.3,zk)*lerp(1,.55,out);
 const sy=lerp(H*1.9,H*.5,enter)+H*(mob?-.1:.08)*zk;
 ship.style.transform=`translate(${W/2-380*shipK}px,${sy-580*shipK}px) scale(${z})`;
 ww.style.transform=`scale(${lerp(1,.45,zk)*lerp(1,.6,out)})`;
 waves.style.transform=`translateY(${(p*H*5)%420}px)`;
 const di=seg(p,.765,.8),dout=seg(p,.845,.875);show(dTxt,di*(1-dout));
 dTxt.querySelector('h2').style.setProperty('--e',1-di*.65);
 const fi=seg(p,.785,.825);fts.forEach((el,i)=>{const t=clamp(fi*1.6-i*.2);el.style.opacity=t;el.style.transform=`translateY(${(1-t)*20}px)`});
 /* clouds */
 clouds.forEach((el,i)=>{const [x0,y0,x1,y1,dl]=cl[i];const t=ease(seg(p,.84+dl*.5,.95+dl*.3));
  el.style.opacity=t;el.style.transform=`translate(${lerp(x0,x1,t)}vw,${lerp(y0,y1,t)}vh) scale(${lerp(.5,2.2,t)})`});
 sky.style.opacity=seg(p,.935,.985);
 /* chrome */
 const tone=(p>.405&&p<.45)||(p>.668&&p<.9)?'light':'dark';hdr.dataset.tone=tone;ind.dataset.tone=tone;
 ring.style.strokeDashoffset=100.5*(1-p);
 let ch=chapters[0][1];for(const [a,n] of chapters)if(p>=a)ch=n;chap.textContent=ch;
 ind.style.opacity=(p>=.995||target>=.999)?0:1;
}

let cur=0,target=0,raf=0;
function frame(){
 cur+=(target-cur)*(rm?1:.14);if(Math.abs(target-cur)<.00004)cur=target;
 render(cur);raf=cur!==target?requestAnimationFrame(frame):0;
}
function onScroll(){
 const r=story.getBoundingClientRect();target=clamp(-r.top/(story.offsetHeight-H));
 if(!raf)raf=requestAnimationFrame(frame);
}
function goP(p){scrollTo({top:story.offsetTop+p*(story.offsetHeight-H),behavior:rm?'auto':'smooth'})}
document.querySelectorAll('[data-p]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();goP(+a.dataset.p)}));
document.querySelectorAll('a[href="#top"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();goP(0)}));

const qf=E('qf'),msg=E('msg');
qf.addEventListener('submit',async e=>{
 e.preventDefault();
 const need=['q-name','q-mail','q-from','q-to'].map(E).filter(i=>!i.value.trim()||(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(i.value)));
 if(need.length){msg.style.color='#b42318';msg.textContent='Please fill in name, a valid email, pickup and delivery city.';need[0].focus();return}
 const btn=qf.querySelector('button');btn.disabled=true;msg.style.color='var(--mute)';msg.textContent='Sending…';
 const data=Object.fromEntries(new FormData(qf));
 try{
  const r=await fetch('/api/quote',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
  if(!r.ok)throw new Error(r.status);
  msg.style.color='#1b7a43';msg.textContent=`Thanks, ${E('q-name').value.trim().split(' ')[0]}. A coordinator will reply within one working day.`;qf.reset();
 }catch(err){
  msg.style.color='#b42318';msg.textContent='Could not send right now. Please email quotes@strata-logistics.example or call +91 20 5550 0140.';
 }finally{btn.disabled=false}
});

addEventListener('resize',()=>{size();onScroll();render(cur)});
addEventListener('scroll',onScroll,{passive:true});
size();onScroll();cur=target;render(cur);
}
