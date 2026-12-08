/* 幾何公差ビジュアル図鑑  © 2026 Kazuki Suzawa. All rights reserved. */
/* なぜデータムが必要か: 6自由度の3Dアニメーション、置き方でばらつく測定、公差域の向き、データムの順番 */
{
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lerp=(a,b,t)=>a+(b-a)*t;
const tri=(x,y,a,c)=>`<path d="M${f(x)},${f(y)}L${f(x-10*Math.cos(a)-4*Math.sin(a))},${f(y-10*Math.sin(a)+4*Math.cos(a))}L${f(x-10*Math.cos(a)+4*Math.sin(a))},${f(y-10*Math.sin(a)-4*Math.cos(a))}Z" fill="${c}"/>`;

/* ---------- 1. 6自由度 ---------- */
const fig=$('#dfig'),sv1=$('#dsv');
const STEPS=[
{off:[8,11,9],amp:[5,4,5,.22,.35,.22],t:'データムがないと、部品は空中で自由に動ける状態です。移動3つ（X・Y・Z）と回転3つ、合わせて6つの自由度が残っているので、どこを基準に測るのかが決まりません。'},
{off:[8,0,9],amp:[5,0,5,0,.35,0],t:'底面を第1データム A（定盤）に置くと、底面の3点が当たります。上下の移動と、前後・左右に傾く回転が止まり、残りは3つ（X・Z 方向の移動と、Y 軸まわりの回転）です。'},
{off:[8,0,0],amp:[5,0,0,0,0,0],t:'奥の面を第2データム B に押し当てると、2点が当たります。奥行き方向の移動と、向きが変わる回転が止まり、残りは X 方向の移動だけです。'},
{off:[0,0,0],amp:[0,0,0,0,0,0],t:'左の端面を第3データム C に当てると、1点が当たって最後の移動も止まります。3＋2＋1＝6点で6つの自由度がすべて決まり、部品の位置と向きが1つに定まります。'}];
const FR=[.9,1.25,.75,1.1,.8,1.45],PH=[0,1.3,2.1,.6,2.7,1.9];
let step=0,st={off:[...STEPS[0].off],amp:[...STEPS[0].amp],pl:[0,0,0]},tm=0,yaw=-.62,pit=.42,auto=null;
const BX=40,BY=14,BZ=24,BC=[20,7,12];
const CON=[[[6,0,4],[34,0,4],[20,0,20]],[[8,7,0],[32,7,0]],[[0,7,12]]];
const rot=(p,r)=>{let[x,y,z]=p;let c=Math.cos(r[2]),s=Math.sin(r[2]);[x,y]=[x*c-y*s,x*s+y*c];c=Math.cos(r[0]);s=Math.sin(r[0]);[y,z]=[y*c-z*s,y*s+z*c];c=Math.cos(r[1]);s=Math.sin(r[1]);[x,z]=[x*c+z*s,-x*s+z*c];return[x,y,z]};
const draw1=()=>{const W=fig.clientWidth,H=fig.clientHeight;if(!W)return;
const sw=i=>st.amp[i]*Math.sin(tm*FR[i]+PH[i]),tr=[0,1,2].map(i=>st.off[i]+sw(i)),rr=[3,4,5].map(i=>sw(i));
const L=p=>va(rot(vs(p,BC),rr),BC,tr),LN=n=>rot(n,rr);
const cy=Math.cos(yaw),sy=Math.sin(yaw),cb=Math.cos(pit),sb=Math.sin(pit),k=Math.min(W*.5,H*.62)/40,ox=W/2,oy=H*.56,C=[26,10,18];
const R=v=>{const x1=v[0]*cy+v[2]*sy,z1=-v[0]*sy+v[2]*cy;return[x1,v[1]*cb-z1*sb,v[1]*sb+z1*cb]},Pj=q=>{const r=R(vs(q,C));return[ox+r[0]*k,oy-r[1]*k,r[2]]};
const Ld=[-.35,.75,.56],sh=(b,d)=>{const m=.6+.4*Math.max(0,d);return`rgb(${b.map(v=>Math.round(v*m)).join(',')})`};
let h='';
/* datum planes */
const PL=[{p:[[-2,0,-2],[60,0,-2],[60,0,44],[-2,0,44]],n:[0,1,0],L:'A',lp:[50,0,40]},{p:[[-2,0,0],[60,0,0],[60,30,0],[-2,30,0]],n:[0,0,1],L:'B',lp:[50,24,0]},{p:[[0,0,-2],[0,30,-2],[0,30,44],[0,0,44]],n:[1,0,0],L:'C',lp:[0,24,38]}];
PL.forEach((q,i)=>{const a=st.pl[i];if(a<.02)return;const pp=q.p.map(Pj);h+=`<path d="${P(pp)}Z" fill="var(--feat)" fill-opacity="${f(.1*a)}" stroke="var(--feat)" stroke-opacity="${f(.7*a)}" stroke-width="1.3" stroke-dasharray="6 4"/>`});
/* block */
const fc=[[[0,0,0],[BX,0,0],[BX,0,BZ],[0,0,BZ],[0,-1,0]],[[0,BY,0],[0,BY,BZ],[BX,BY,BZ],[BX,BY,0],[0,1,0]],[[0,0,0],[0,BY,0],[BX,BY,0],[BX,0,0],[0,0,-1]],[[0,0,BZ],[BX,0,BZ],[BX,BY,BZ],[0,BY,BZ],[0,0,1]],[[0,0,0],[0,0,BZ],[0,BY,BZ],[0,BY,0],[-1,0,0]],[[BX,0,0],[BX,BY,0],[BX,BY,BZ],[BX,0,BZ],[1,0,0]]];
const fs=[];for(const q of fc){const n=R(LN(q[4]));if(n[2]<=1e-4)continue;const pp=q.slice(0,4).map(p=>Pj(L(p)));fs.push({pp,z:pp.reduce((a,v)=>a+v[2],0)/4,c:sh([200,206,214],dt(n,Ld))})}
const CN=[[0,-1,0],[0,0,-1],[-1,0,0]];let hb='',hf='';
CON.forEach((ps,i)=>{const a=st.pl[i];if(a<.5)return;const near=STEPS[step].off;const d=Math.hypot(...st.off.map((v,j)=>v-near[j]))+Math.abs(st.amp[1])*3;if(step<i+1||d>1.5)return;const vis=R(LN(CN[i]))[2]>0;for(const p of ps){const q=Pj(L(p)),c=`<circle cx="${f(q[0])}" cy="${f(q[1])}" r="5.5" fill="var(--zone)" stroke="#fff" stroke-width="1.6"/>`;if(vis)hf+=c;else hb+=c}});
fs.sort((a,b)=>a.z-b.z);h+=hb+fs.map(o=>`<path d="${P(o.pp)}Z" fill="${o.c}" fill-opacity=".8" stroke="var(--ink)" stroke-opacity=".6" stroke-width="1.2" stroke-linejoin="round"/>`).join('')+hf;
/* DOF arrows */
const w=[0,1,2,3,4,5].map(i=>Math.min(1,st.amp[i]/STEPS[0].amp[i]));
const arr=(pts,c,op,two)=>{const pp=pts.map(p=>Pj(L(p)));let s=`<path d="${P(pp)}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity="${f(op)}"/>`;const n=pp.length,a1=Math.atan2(pp[n-1][1]-pp[n-2][1],pp[n-1][0]-pp[n-2][0]);s+=`<g opacity="${f(op)}">`+tri(pp[n-1][0],pp[n-1][1],a1,c);if(two){const a0=Math.atan2(pp[0][1]-pp[1][1],pp[0][0]-pp[1][0]);s+=tri(pp[0][0],pp[0][1],a0,c)}return s+'</g>'};
const arc=(f3,c,op)=>{const p=[];for(let i=0;i<=24;i++)p.push(f3(-.9+3.6*i/24));return arr(p,c,op)};
if(w[0]>.03)h+=arr([[BX+3,7,12],[BX+16,7,12]],'var(--feat)',w[0],1);
if(w[1]>.03)h+=arr([[20,BY+3,12],[20,BY+16,12]],'var(--feat)',w[1],1);
if(w[2]>.03)h+=arr([[20,7,BZ+3],[20,7,BZ+16]],'var(--feat)',w[2],1);
if(w[3]>.03)h+=arc(a=>[BX+5,7+7*Math.cos(a),12+7*Math.sin(a)],'var(--zone)',w[3]);
if(w[4]>.03)h+=arc(a=>[20+9*Math.cos(a),BY+1,12+9*Math.sin(a)],'var(--zone)',w[4]);
if(w[5]>.03)h+=arc(a=>[20+7*Math.cos(a),7+7*Math.sin(a),BZ+5],'var(--zone)',w[5]);
/* datum labels */
PL.forEach((q,i)=>{const a=st.pl[i];if(a<.3)return;const p=Pj(q.lp);h+=`<g opacity="${f(a)}"><rect class="db" x="${f(p[0]-14)}" y="${f(p[1]-14)}" width="28" height="28"/><text x="${f(p[0])}" y="${f(p[1]+6)}" text-anchor="middle" class="tb">${q.L}</text></g>`});
sv1.setAttribute('viewBox',`0 0 ${W} ${H}`);sv1.innerHTML=h};
const mark=(sel,stp,names,chain)=>{document.querySelectorAll(sel+' button').forEach((b,i)=>{b.setAttribute('aria-pressed',i==stp);b.classList.toggle('on',i>0&&i<stp);let t=b.querySelector('.st');if(!t){t=document.createElement('em');t.className='st';b.insertBefore(t,b.querySelector('span'))}t.textContent=i>0&&i<=stp?'✓ 当てている':''});
$(chain).innerHTML='<span class="lbl">いま当てているデータム</span>'+(stp==0?'<span class="cl2 none">なし</span>':'')+names.map((n,i)=>`${i?'<span class="ar2">→</span>':''}<span class="cl2 ${i<stp?'on':''}">第${i+1} ${n}</span>`).join('')};
const DOFN=['移動 X','移動 Y','移動 Z','回転 X','回転 Y','回転 Z'];
const panel1=()=>{mark('#dsteps',step,['A（底面）','B（奥の面）','C（端面）'],'#dchain');const a=STEPS[step].amp,free=a.filter(v=>v>0).length;
$('#dofn').textContent=free;$('#dof').innerHTML=DOFN.map((n,i)=>`<span class="dc ${a[i]>0?'on':''} ${i<3?'tr':'rt'}">${n}<small>${a[i]>0?'動く':'固定'}</small></span>`).join('');$('#dtx').textContent=STEPS[step].t};
const go=i=>{step=i;panel1()};
$('#dsteps').addEventListener('click',e=>{const b=e.target.closest('button[data-s]');if(!b)return;if(auto){clearInterval(auto);auto=null;$('#dplay').textContent='順番に再生'}go(+b.dataset.s)});
$('#dplay').addEventListener('click',()=>{if(auto){clearInterval(auto);auto=null;$('#dplay').textContent='順番に再生';return}go(0);$('#dplay').textContent='停止';auto=setInterval(()=>{if(step>=3){clearInterval(auto);auto=null;$('#dplay').textContent='順番に再生';return}go(step+1)},3200)});
{let dr=null;fig.addEventListener('pointerdown',e=>{dr=[e.clientX,e.clientY];fig.setPointerCapture(e.pointerId)});fig.addEventListener('pointermove',e=>{if(!dr)return;yaw+=(e.clientX-dr[0])*.01;pit=Math.max(.05,Math.min(1.25,pit+(e.clientY-dr[1])*.01));dr=[e.clientX,e.clientY]});fig.addEventListener('pointerup',()=>dr=null);fig.addEventListener('pointercancel',()=>dr=null);fig.addEventListener('dblclick',()=>{yaw=-.62;pit=.42})}

/* ---------- 2. 置き方でばらつく ---------- */
const sv2=$('#rsv');let m2=0,w2=0;
const draw2=()=>{const th=(1-w2)*(rm?.035:.05*Math.sin(tm*1.7)),lift=w2*10,PX=260,PY=230;
const lb2=(x,y)=>{const yb=-6*(1-(x/150)**2);return[x,yb]};
const pts=[];for(let i=0;i<=30;i++){const x=-150+300*i/30;pts.push([x,-6*(x/150)**2])}
const body=[[-150,-92],[150,-92],...pts.slice().reverse()];
const tf=p=>{const c=Math.cos(th),s=Math.sin(th);const y0=w2?-(10-6*(110/150)**2):0;return[PX+p[0]*c-p[1]*s,PY+y0*w2+p[0]*s+p[1]*c]};
const pt=body.map(tf);const gx=120,top=tf([gx,-92]),base=PY-92-(10-6*(110/150)**2)*w2,rd=(base-top[1])/4;
let s=`<rect x="30" y="${PY}" width="460" height="26" fill="var(--soft)" stroke="var(--ink)" stroke-width="1.4"/>`+lb(40,PY+44,'定盤')+
(w2>.02?`<g opacity="${f(w2)}"><rect x="${PX-114}" y="${PY-10}" width="8" height="10" fill="var(--ink)"/><rect x="${PX+106}" y="${PY-10}" width="8" height="10" fill="var(--ink)"/><rect x="${PX-4}" y="${PY-10}" width="8" height="10" fill="none" stroke="var(--ink)" stroke-dasharray="2 2"/></g>`:'')+
`<path d="${P(pt)}Z" fill="var(--part)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/>`+
`<path d="M${f(top[0])},${f(top[1])}V40" stroke="var(--ink)" stroke-width="2"/><circle cx="${f(top[0])}" cy="${f(top[1])}" r="3" fill="var(--ink)"/><circle cx="${f(top[0])}" cy="24" r="20" class="db"/><path d="M${f(top[0])},24l${f(16*Math.cos(-Math.PI/2+rd*.25))},${f(16*Math.sin(-Math.PI/2+rd*.25))}" stroke="var(--zone)" stroke-width="2.4"/>`+
lb(top[0]-28,30,'ダイヤルゲージ','','end');
sv2.innerHTML=s;{const v=rd/20*.1;$('#rread').textContent=(v>=0.0005?'+':v<=-0.0005?'−':'±')+Math.abs(v).toFixed(3)+' mm'}};
const set2=m=>{m2=m;document.querySelectorAll('#rmode button').forEach((b,i)=>b.setAttribute('aria-pressed',i==m));$('#rtx').textContent=m?'3つの支持点（データムターゲット）に載せると、置き方が1つに決まります。揺れがなくなり、ゲージの読みが安定します。':'底面がわずかに反っているだけで、定盤の上でシーソーのように揺れます。どこが当たるかで読みが変わり、測るたびに結果がばらつきます。'};
$('#rmode').addEventListener('click',e=>{const b=e.target.closest('button');if(b)set2(+b.dataset.m)});

/* ---------- 3. 公差域の向き ---------- */
const sv3=$('#zsv'),sl=$('#ztilt');let m3=0,ang=0;
const surf=x=>{const a=+sl.value;return -a*x+3*Math.sin(x/22)};
const draw3=()=>{const a=+sl.value,PX=260,PY=230,tz=18,tgt=m3?0:a;ang=lerp(ang,tgt,.12);if(Math.abs(ang-tgt)<1e-4)ang=tgt;
const top=x=>PY-110+surf(x);const pts=[];for(let i=0;i<=60;i++){const x=-150+300*i/60;pts.push([PX+x,top(x)])}
const mean=pts.reduce((s,p)=>s+p[1],0)/pts.length;const dev=p=>(p[1]-(mean-ang*(p[0]-PX)))*Math.cos(Math.atan(ang)),out=pts.map(p=>Math.abs(dev(p))-tz/2),ok=out.every(v=>v<=0);
const zl=o=>{const x0=PX-165,x1=PX+165;return[[x0,mean-ang*(x0-PX)+o],[x1,mean-ang*(x1-PX)+o]]};
const za=zl(-tz/2),zb=zl(tz/2);
let s=`<rect x="30" y="${PY}" width="460" height="26" fill="var(--soft)" stroke="var(--ink)" stroke-width="1.4"/>`+
`<path d="${P([[PX-150,PY],[PX+150,PY],...pts.slice().reverse()])}Z" fill="var(--part)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/>`+
`<path d="${P([...za,...zb.slice().reverse()])}Z" class="z"/>`+`<path d="${P(pts)}" class="a"/>`+OUT(pts,out)+`<g opacity="${m3?1:.25}">`+dat(PX-60,PY+26,0,'A')+'</g>';
s+=m3?fcf(330,30,'para','0.1',['A']):fcf(330,30,'flat','0.1',[]);
sv3.innerHTML=s;const v=$('#zver');v.className='ver '+(ok?'ok':'ng');v.innerHTML=(ok?'合格：公差域に収まっている':'不合格：公差域からはみ出している')+`<span>${m3?'公差域はデータム A に平行な向きに固定されます':'公差域は面の傾きに合わせて自由に向きを変えられます'}</span>`};
const OUT=(p,g)=>{let d='';const lp=(i,j)=>{const t=g[i]/(g[i]-g[j]);return[p[i][0]+(p[j][0]-p[i][0])*t,p[i][1]+(p[j][1]-p[i][1])*t]};for(let i=0;i<p.length;i++){if(!(g[i]>0))continue;if(i==0||!(g[i-1]>0)){const q=i?lp(i-1,i):p[i];d+=`M${f(q[0])},${f(q[1])}`}d+=`L${f(p[i][0])},${f(p[i][1])}`;if(i<p.length-1&&!(g[i+1]>0)){const q=lp(i,i+1);d+=`L${f(q[0])},${f(q[1])}`}}return d?`<path class="o" d="${d}"/>`:''};
const set3=m=>{m3=m;document.querySelectorAll('#zmode button').forEach((b,i)=>b.setAttribute('aria-pressed',i==m));$('#ztx').textContent=m?'平行度は「データム A に平行な2平面」が公差域です。向きが底面に固定されるので、面が傾いているとその分はみ出します。':'平面度はデータムを持たないので、公差域は面の傾きに合わせて回せます。面が平らでさえあれば、傾いていても合格です。'};
$('#zmode').addEventListener('click',e=>{const b=e.target.closest('button');if(b)set3(+b.dataset.m)});
sl.addEventListener('input',()=>{$('#ztv').textContent=(+sl.value*300/180).toFixed(3)+' mm'});

/* ---------- 4. 軸・穴のデータム ---------- */
const figA=$('#afig'),svA=$('#asv');
const cyl=(ax,a0,a1,r,c,N=36)=>{const F=[];for(let i=0;i<N;i++){const t0=T*i/N,t1=T*(i+1)/N,tm2=(t0+t1)/2;const pt=(t,a)=>ax=='x'?[a,c[0]+r*Math.cos(t),c[1]+r*Math.sin(t)]:[c[0]+r*Math.cos(t),a,c[1]+r*Math.sin(t)];F.push({p:[pt(t0,a0),pt(t1,a0),pt(t1,a1),pt(t0,a1)],n:ax=='x'?[0,Math.cos(tm2),Math.sin(tm2)]:[Math.cos(tm2),0,Math.sin(tm2)],e:0})}
const cap=a=>{const p=[];for(let i=0;i<N;i++){const t=T*i/N;p.push(ax=='x'?[a,c[0]+r*Math.cos(t),c[1]+r*Math.sin(t)]:[c[0]+r*Math.cos(t),a,c[1]+r*Math.sin(t)])}return p};
F.push({p:cap(a1),n:ax=='x'?[1,0,0]:[0,1,0],e:1},{p:cap(a0).reverse(),n:ax=='x'?[-1,0,0]:[0,-1,0],e:1});return F};
const box=(x0,y0,z0,x1,y1,z1)=>[{p:[[x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[x1,y1,z0]],n:[0,1,0]},{p:[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],n:[0,-1,0]},{p:[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],n:[0,0,1]},{p:[[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[x1,y0,z0]],n:[0,0,-1]},{p:[[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],n:[1,0,0]},{p:[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],n:[-1,0,0]}].map(q=>({...q,e:1}));
const disc=(ax,a,r,c,N=40)=>{const p=[];for(let i=0;i<N;i++){const t=T*i/N;p.push(ax=='y'?[c[0]+r*Math.cos(t),a,c[1]+r*Math.sin(t)]:[a,c[0]+r*Math.cos(t),c[1]+r*Math.sin(t)])}return p};
const SC={
shaft:{ctr:[25,0,0],view:[-.62,.38],cam:[28,2,0],span:44,
 part:()=>[...cyl('x',0,50,6,[0,0]),...cyl('x',50,56,12,[0,0])],
 decal:[{p:[[14,6.02,-1.6],[30,6.02,-1.6],[30,6.02,1.6],[14,6.02,1.6]],n:[0,1,0]}],
 sims:[{F:()=>cyl('x',4,44,6.7,[0,0]),L:'A',lp:[8,-9,0]},{F:()=>[{p:[[49.9,-16,-16],[49.9,16,-16],[49.9,16,16],[49.9,-16,16]],n:[-1,0,0]}],L:'B',lp:[49.9,14,-14]},{F:()=>box(18,4.6,-1.5,26,11,1.5),L:'C',lp:[22,15,0]}],
 steps:[{off:[6,10,6],amp:[4,3,4,.8,.22,.22]},{off:[6,0,0],amp:[4,0,0,.8,0,0]},{off:[0,0,0],amp:[0,0,0,.8,0,0]},{off:[0,0,0],amp:[0,0,0,0,0,0]}],
 btn:[['データムなし','自由度 6'],['＋ 軸線 A','外周をつかむ'],['＋ 端面 B','肩を突き当てる'],['＋ キー溝 C','キーを入れる']],
 tx:['データムがない軸は、移動3つと回転3つ、6つの自由度がすべて残っています。',
 '軸の外周をチャックやVブロックでつかむと、その中心が第1データム A の「軸線」になります。軸線の位置と向きが決まるので、上下・前後の移動と、傾く2つの回転、合わせて4つが一度に止まります。残りは、軸方向にすべる移動と、軸まわりの回転です。',
 '肩の端面を第2データム B の面に突き当てると、軸方向の移動が止まります。残りは、軸まわりの回転だけです。',
 'キー溝を第3データム C にしてキーを入れると、回転の向き（位相）も決まり、6つすべてが止まります。軸線のデータム1つで4つの自由度が止まるのがポイントです。']},
plate:{ctr:[15,3,17],view:[-.6,.6],cam:[25,4,17],span:40,
 part:()=>box(0,0,0,50,6,34),
 decal:[{p:disc('y',6.02,4,[15,17]),n:[0,1,0]},{p:[[36,6.02,15.5],[44,6.02,15.5],[44,6.02,18.5],[36,6.02,18.5]],n:[0,1,0]}],
 sims:[{F:()=>[{p:[[-6,-.05,-6],[56,-.05,-6],[56,-.05,40],[-6,-.05,40]],n:[0,1,0]}],L:'A',lp:[52,0,38]},{F:()=>cyl('y',6,15,4,[15,17]),L:'B',lp:[15,18,17]},{F:()=>cyl('y',6,13,1.5,[40,17]),L:'C',lp:[40,16,17]}],
 steps:[{off:[6,10,6],amp:[4,3,4,.2,.35,.2]},{off:[6,0,6],amp:[4,0,4,0,.35,0]},{off:[0,0,0],amp:[0,0,0,0,.35,0]},{off:[0,0,0],amp:[0,0,0,0,0,0]}],
 btn:[['データムなし','自由度 6'],['＋ 底面 A','3点で当てる'],['＋ 穴 B','ピンを差す'],['＋ 長穴 C','ピンを差す']],
 tx:['データムがない板は、6つの自由度がすべて残っています。',
 '底面を第1データム A に置くと、上下の移動と2つの傾きが止まります。残りは、面の上でのすべり（X・Z）と、面内の回転です。',
 '穴を第2データム B にして、穴にぴったり入るピンを差します。ピンの中心（軸線）が基準になり、面の上でのすべりが2つとも止まります。残りは、ピンを中心にした回転だけです。',
 'もう1つの穴（長穴）を第3データム C にしてピンを入れると、回転も止まります。「底面＋穴＋長穴」は、治具で部品を位置決めするときの定番の組み合わせです。']}};
let sc='shaft',astep=0,ast={off:[...SC.shaft.steps[0].off],amp:[...SC.shaft.steps[0].amp],sm:[0,0,0]},ayaw=SC.shaft.view[0],apit=SC.shaft.view[1],aauto=null;
const drawA=()=>{const W=figA.clientWidth,H=figA.clientHeight;if(!W)return;const S2=SC[sc];
const sw=i=>ast.amp[i]*Math.sin(tm*FR[i]+PH[i]),tr=[0,1,2].map(i=>ast.off[i]+sw(i)),rr=[3,4,5].map(i=>sw(i)+(i==3&&sc=='shaft'?0:0));
const L=p=>va(rot(vs(p,S2.ctr),rr),S2.ctr,tr),LN=n=>rot(n,rr);
const cy=Math.cos(ayaw),sy=Math.sin(ayaw),cb=Math.cos(apit),sb=Math.sin(apit),k=Math.min(W*.5,H*.62)/S2.span*1.05,ox=W/2,oy=H*.54;
const R=v=>{const x1=v[0]*cy+v[2]*sy,z1=-v[0]*sy+v[2]*cy;return[x1,v[1]*cb-z1*sb,v[1]*sb+z1*cb]},Pj=q=>{const r=R(vs(q,S2.cam));return[ox+r[0]*k,oy-r[1]*k,r[2]]};
const Ld=[-.35,.75,.56],sh=(b,d)=>{const m=.6+.4*Math.max(0,d);return`rgb(${b.map(v=>Math.round(v*m)).join(',')})`};
const faces=(F,tf,tn,cls)=>F.map(q=>{const n=R(tn(q.n));return n[2]<=1e-4?null:{pp:q.p.map(p=>Pj(tf(p))),n,e:q.e,cls}}).filter(Boolean);
let h='';const pr2=a=>a.map(o=>({...o,z:o.pp.reduce((s,v)=>s+v[2],0)/o.pp.length}));
const id=p=>p,idn=n=>n;
/* simulators behind/under: draw plate A first */
const simF=S2.sims.map((s,i)=>({i,a:ast.sm[i],F:faces(s.F(),id,idn)}));
const simHtml=o=>o.a<.02?'':`<g opacity="${f(o.a)}">${pr2(o.F).sort((a,b)=>a.z-b.z).map(q=>`<path d="${P(q.pp)}Z" ${q.e?'fill="var(--feat)" fill-opacity=".16" stroke="var(--feat)" stroke-opacity=".75" stroke-width="1"':'fill="var(--feat)" fill-opacity=".16" stroke="none"'} stroke-linejoin="round"/>`).join('')}</g>`;
const back=sc=='plate'?[0]:[1],front=sc=='plate'?[1,2]:[0,2];
for(const i of back)h+=simHtml(simF[i]);
const pf=pr2(faces(S2.part(),L,LN)).sort((a,b)=>a.z-b.z);
h+=pf.map(o=>{const c=sh([200,206,214],dt(o.n,Ld));return`<path d="${P(o.pp)}Z" fill="${c}" ${o.e?'stroke="var(--ink)" stroke-opacity=".55" stroke-width="1.1"':`stroke="${c}" stroke-width=".8"`} stroke-linejoin="round"/>`}).join('');
for(const d of S2.decal){if(R(LN(d.n))[2]<=0)continue;h+=`<path d="${P(d.p.map(p=>Pj(L(p))))}Z" fill="#2a3038" stroke="var(--ink)" stroke-width="1"/>`}
for(const i of front)h+=simHtml(simF[i]);
/* axis line */
if(sc=='shaft')h+=`<path class="c" d="${P([[-6,0,0],[62,0,0]].map(p=>Pj(L(p))))}"/>`;
else{for(const c2 of[[15,17],[40,17]])h+=`<path class="c" d="${P([[c2[0],-4,c2[1]],[c2[0],18,c2[1]]].map(p=>Pj(L(p))))}"/>`}
/* DOF arrows */
const w=[0,1,2,3,4,5].map(i=>Math.min(1,ast.amp[i]/Math.max(1e-6,S2.steps[0].amp[i])));
const arr=(pts,c,op,two)=>{const pp=pts.map(p=>Pj(L(p)));let s=`<path d="${P(pp)}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity="${f(op)}"/>`;const n=pp.length,a1=Math.atan2(pp[n-1][1]-pp[n-2][1],pp[n-1][0]-pp[n-2][0]);s+=`<g opacity="${f(op)}">`+tri(pp[n-1][0],pp[n-1][1],a1,c);if(two){const a0=Math.atan2(pp[0][1]-pp[1][1],pp[0][0]-pp[1][0]);s+=tri(pp[0][0],pp[0][1],a0,c)}return s+'</g>'};
const arc=(f3,c,op)=>{const p=[];for(let i=0;i<=24;i++)p.push(f3(-.9+3.6*i/24));return arr(p,c,op)};
const G=sc=='shaft'?{tx:[[-4,0,0],[-16,0,0]],ty:[[30,9,0],[30,20,0]],tz:[[30,0,9],[30,0,20]],rx:a=>[-3,8*Math.cos(a),8*Math.sin(a)],ry:a=>[14+8*Math.cos(a),0,8*Math.sin(a)],rz:a=>[38+8*Math.cos(a),8*Math.sin(a),0]}:{tx:[[52,3,17],[64,3,17]],ty:[[25,8,17],[25,20,17]],tz:[[25,3,36],[25,3,48]],rx:a=>[52,3+6*Math.cos(a),17+6*Math.sin(a)],ry:a=>[15+8*Math.cos(a),7,17+8*Math.sin(a)],rz:a=>[25+6*Math.cos(a),3+6*Math.sin(a),36]};
if(w[0]>.03)h+=arr(G.tx,'var(--feat)',w[0],1);if(w[1]>.03)h+=arr(G.ty,'var(--feat)',w[1],1);if(w[2]>.03)h+=arr(G.tz,'var(--feat)',w[2],1);
if(w[3]>.03)h+=arc(G.rx,'var(--zone)',w[3]);if(w[4]>.03)h+=arc(G.ry,'var(--zone)',w[4]);if(w[5]>.03)h+=arc(G.rz,'var(--zone)',w[5]);
S2.sims.forEach((s,i)=>{const a=ast.sm[i];if(a<.3)return;const p=Pj(s.lp);h+=`<g opacity="${f(a)}"><rect class="db" x="${f(p[0]-14)}" y="${f(p[1]-14)}" width="28" height="28"/><text x="${f(p[0])}" y="${f(p[1]+6)}" text-anchor="middle" class="tb">${s.L}</text></g>`});
svA.setAttribute('viewBox',`0 0 ${W} ${H}`);svA.innerHTML=h};
const panelA=()=>{const S2=SC[sc];document.querySelectorAll('#ascn button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c==sc));
$('#asteps').innerHTML=S2.btn.map((b,i)=>`<button type="button" data-s="${i}"><b>${b[0]}</b><span>${b[1]}</span></button>`).join('');mark('#asteps',astep,sc=='shaft'?['A（軸線）','B（肩の端面）','C（キー溝）']:['A（底面）','B（穴）','C（長穴）'],'#achain');
const a=S2.steps[astep].amp;$('#adofn').textContent=a.filter(v=>v>0).length;$('#adof').innerHTML=DOFN.map((n,i)=>`<span class="dc ${a[i]>0?'on':''} ${i<3?'tr':'rt'}">${n}<small>${a[i]>0?'動く':'固定'}</small></span>`).join('');$('#atx').textContent=S2.tx[astep]};
const stopA=()=>{if(aauto){clearInterval(aauto);aauto=null;$('#aplay').textContent='順番に再生'}};
$('#asteps').addEventListener('click',e=>{const b=e.target.closest('button[data-s]');if(!b)return;stopA();astep=+b.dataset.s;panelA()});
$('#ascn').addEventListener('click',e=>{const b=e.target.closest('button[data-c]');if(!b||b.dataset.c==sc)return;stopA();sc=b.dataset.c;astep=0;const S2=SC[sc];ast={off:[...S2.steps[0].off],amp:[...S2.steps[0].amp],sm:[0,0,0]};[ayaw,apit]=S2.view;panelA()});
$('#aplay').addEventListener('click',()=>{if(aauto){stopA();return}astep=0;panelA();$('#aplay').textContent='停止';aauto=setInterval(()=>{if(astep>=3){stopA();return}astep++;panelA()},3200)});
{let dr=null;figA.addEventListener('pointerdown',e=>{dr=[e.clientX,e.clientY];figA.setPointerCapture(e.pointerId)});figA.addEventListener('pointermove',e=>{if(!dr)return;ayaw+=(e.clientX-dr[0])*.01;apit=Math.max(.05,Math.min(1.25,apit+(e.clientY-dr[1])*.01));dr=[e.clientX,e.clientY]});figA.addEventListener('pointerup',()=>dr=null);figA.addEventListener('pointercancel',()=>dr=null);figA.addEventListener('dblclick',()=>{[ayaw,apit]=SC[sc].view})}
const stepA=kk=>{const T3=SC[sc].steps[astep];for(let i=0;i<3;i++){ast.off[i]=lerp(ast.off[i],T3.off[i],kk);ast.sm[i]=lerp(ast.sm[i],astep>i?1:0,kk*1.4)}for(let i=0;i<6;i++)ast.amp[i]=lerp(ast.amp[i],T3.amp[i],kk)};

/* ---------- 5. 軸線の決まり方（最大内接・最小外接） ---------- */
const svB=$('#bsv');let bm=0,bt=0;
const prof=t=>60+4.5*Math.cos(3*t+.4)+2.5*Math.cos(2*t+1.3)+1.5*Math.cos(5*t);
const PP=[];for(let i=0;i<180;i++){const t=T*i/180,r=prof(t);PP.push([r*Math.cos(t),r*Math.sin(t)])}
const best=mode=>{let bc=[0,0],bv=mode?1e9:-1e9;for(let x=-6;x<=6;x+=.25)for(let y=-6;y<=6;y+=.25){const ds=PP.map(p=>Math.hypot(p[0]-x,p[1]-y));if(mode){const v=Math.max(...ds);if(v<bv){bv=v;bc=[x,y]}}else{const v=Math.min(...ds);if(v>bv){bv=v;bc=[x,y]}}}return{c:bc,r:bv}};
const BI=best(0),BO=best(1);
const drawB=()=>{const CX=260,CY=150,K=1.55;const B=bm?BO:BI;bt=(bt+1/200)%1;const ph=rm?1:Math.min(1,bt/0.6);const ease=1-(1-ph)**3;
const r=bm?lerp(B.r*1.35,B.r,ease):lerp(B.r*.35,B.r,ease);const cx=CX+B.c[0]*K,cy=CY+B.c[1]*K;
const pp=PP.map(p=>[CX+p[0]*K,CY+p[1]*K]);let s='';
if(bm)s+=`<path d="${P(pp)}Z" fill="var(--part)" stroke="var(--feat)" stroke-width="3"/>`;
else s+=`<rect x="100" y="20" width="320" height="260" fill="var(--part)"/><path d="${P(pp)}Z" fill="var(--bg)" stroke="var(--feat)" stroke-width="3"/>`;
s+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r*K)}" fill="${bm?'none':'var(--zone)'}" fill-opacity="${bm?0:.14}" stroke="var(--zone)" stroke-width="2.4"/>`;
if(ph>=1){const dv=PP.map(p=>Math.abs(Math.hypot(p[0]-B.c[0],p[1]-B.c[1])-B.r)),cs=[];dv.forEach((v,i)=>{const n=dv.length;if(v<.3&&v<=dv[(i+1)%n]&&v<=dv[(i+n-1)%n]&&v<=dv[(i+2)%n]&&v<=dv[(i+n-2)%n])cs.push(pp[i])});s+=cs.map(p=>`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="5" fill="var(--zone)" stroke="#fff" stroke-width="1.5"/>`).join('');
s+=`<path class="c" d="M${f(cx-90)},${f(cy)}H${f(cx+90)}M${f(cx)},${f(cy-90)}V${f(cy+90)}"/><circle cx="${f(cx)}" cy="${f(cy)}" r="4" fill="var(--ink)"/>`+lb(cx+8,cy-8,'データム軸線')}
$('#blg').innerHTML=bm?'<span><i style="background:var(--feat);height:4px"></i>実際の軸の断面</span><span><i style="background:var(--zone);height:4px"></i>縮んでいくコレット（最小外接円）</span>':'<span><i style="background:var(--feat);height:4px"></i>実際の穴の断面</span><span><i style="background:var(--zone);height:4px"></i>広がっていくピン（最大内接円）</span>';
svB.innerHTML=s};
const setB=m=>{bm=m;bt=0;document.querySelectorAll('#bmode button').forEach((b,i)=>b.setAttribute('aria-pressed',i==m));$('#btx').textContent=m?'軸は少しいびつでも、その外側を包む一番細い円筒（最小外接円筒）の中心を軸線とします。実際にはコレットやチャックで外周をつかんだ状態が、これにあたります。':'穴は少しいびつでも、その中に入る一番太い円筒（最大内接円筒）の中心を軸線とします。実際には、穴の中で広がるピン（エキスパンドマンドレル）や、ぴったり入るゲージピンがこれにあたります。'};
$('#bmode').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setB(+b.dataset.m)});
panelA();setB(0);
/* ---------- 6. 記号の付け方 ---------- */
{const sh2=(x)=>ol(`M${x},90H${x+150}V150H${x}Z`)+cl(`M${x-12},120H${x+162}`);
let s=sh2(30)+`<path class="ld" style="stroke-width:.8" d="M70,90V150"/>`+hd(70,90,-Math.PI/2)+lb(76,124,'φ20')+dat(70,150,0,'A')+lb(105,240,'軸線がデータム','ta','middle');
s+=sh2(320)+`<path class="ld" style="stroke-width:.8" d="M360,90V150"/>`+hd(360,90,-Math.PI/2)+hd(360,150,Math.PI/2)+lb(366,124,'φ20')+dat(430,150,0,'A')+lb(395,240,'表面（母線）がデータム','tz','middle');
s+=lb(105,60,'寸法線の延長上','','middle')+lb(395,60,'寸法線から離す','','middle');
$('#csv').innerHTML=s}

/* ---------- 7. データムの順番 ---------- */
const svO=$('#osv'),osl=$('#otilt');let mo=0,oa=0;
const OE=64,OK=4,OX=120,OY=250,HX=40,HY=25;
const oPos=(d,m)=>{if(!m)return 0;const a=Math.atan(d/40);return 2*Math.hypot(HX*Math.cos(a)-HY*Math.sin(a)-HX,HX*Math.sin(a)+HY*Math.cos(a)-HY)};
const drawO=()=>{const d=+osl.value,th=Math.atan(Math.atan(d/40)*OE),tg=mo?th:0;oa=lerp(oa,tg,.12);if(Math.abs(oa-tg)<1e-5)oa=tg;
const c=Math.cos(oa),sn=Math.sin(oa),M=p=>[OX+(p[0]*c-p[1]*sn)*OK,OY-(p[0]*sn+p[1]*c)*OK];
const part=[[0,0],[60,0],[60,40],[40*Math.tan(th),40]].map(M),hc=M([HX,HY]),ZX=OX+HX*OK,ZY=OY-HY*OK,set=Math.abs(oa-tg)<.01;
let s=`<rect x="${OX-18}" y="${OY}" width="340" height="18" fill="var(--soft)" stroke="var(--ink)" stroke-width="1.4"/><rect x="${OX-18}" y="60" width="18" height="${OY-60}" fill="var(--soft)" stroke="var(--ink)" stroke-width="1.4"/>`;
s+=`<path d="${P(part)}Z" class="ol"/>`;
s+=`<circle cx="${f(hc[0])}" cy="${f(hc[1])}" r="${6*OK}" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.6"/>`;
const ax=[[HX-9,HY],[HX+9,HY]].map(M),ay=[[HX,HY-9],[HX,HY+9]].map(M);s+=`<path class="c" d="${P(ax)}${P(ay)}"/>`;
s+=dH(OX,ZX,ZY,'40',1)+dV(ZX,ZY,OY,'25',1);
s+=`<circle class="z" cx="${f(ZX)}" cy="${f(ZY)}" r="${f(.05*OE*OK)}"/><circle cx="${f(hc[0])}" cy="${f(hc[1])}" r="4.5" fill="var(--feat)" stroke="#fff" stroke-width="1.2"/>`;
/* 当たり方 */
const q=`stroke="var(--zone)" stroke-width="5" stroke-linecap="round" opacity="${set?1:.35}"`;
s+=mo?`<path d="M${OX},${OY}V${OY-160}" ${q}/>`:`<path d="M${OX},${OY}H${OX+240}" ${q}/>`;
s+=`<circle cx="${OX}" cy="${OY}" r="6" fill="var(--zone)" stroke="#fff" stroke-width="1.6" opacity="${set?1:.35}"/>`;
/* データムの名前 */
const bx=(x,y,L)=>`<rect class="db" x="${x-14}" y="${y-14}" width="28" height="28"/><text x="${x}" y="${y+6}" text-anchor="middle" class="tb">${L}</text>`;
s+=bx(OX+352,OY+9,'A')+lb(OX+352,OY+48,mo?'第2':'第1',mo?'':'tz','middle')+bx(OX-9,36,'B')+lb(OX-30,42,mo?'第1':'第2',mo?'tz':'','end');
s+=fcf(300,24,'pos','φ0.1',mo?['B','A']:['A','B']);
svO.innerHTML=s;
const v=oPos(d,mo),ok=v<=.1+1e-9,e=$('#over');e.className='ver '+(ok?'ok':'ng');e.innerHTML=`位置度の測定値 φ${v.toFixed(3)} mm（公差 φ0.1）：${ok?'合格':'不合格'}<span>${mo?'B 面に合わせて部品が傾くので、穴の中心が公差域の中心からずれます':'A 面にぴったり置いた姿勢で測るので、穴は狙いどおりの位置です'}</span>`};
const setO=m=>{mo=m;document.querySelectorAll('#omode button').forEach((b,i)=>b.setAttribute('aria-pressed',i==m));$('#otx').textContent=m?'第1データム B（側面）を直角定規にぴったり当ててから、A（定盤）に下ろします。今度は B の傾きに合わせて部品が回り、A は左下の角の1か所でしか当たりません。部品は同じなのに、穴の位置がずれて測られます。':'第1データム A（底面）を定盤にぴったり置いてから、第2データム B（直角定規）に押し当てます。B の面は少し傾いているので、当たるのは左下の角の1か所だけです。この姿勢で穴の位置を測ります。'};
$('#omode').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setO(+b.dataset.m)});
osl.addEventListener('input',()=>{$('#otv').textContent=(+osl.value).toFixed(3)+' mm'});

/* ---------- loop ---------- */
let last=performance.now();
const loop=now=>{const dt2=Math.min(.05,(now-last)/1000);last=now;if(!rm)tm+=dt2;const T2=STEPS[step],kk=Math.min(1,dt2*3);
for(let i=0;i<3;i++){st.off[i]=lerp(st.off[i],T2.off[i],kk);st.pl[i]=lerp(st.pl[i],step>i?1:0,kk*1.4)}for(let i=0;i<6;i++)st.amp[i]=lerp(st.amp[i],T2.amp[i],kk);
w2=lerp(w2,m2,kk);stepA(kk);draw1();draw2();draw3();drawA();drawB();drawO();requestAnimationFrame(loop)};
panel1();set2(0);set3(0);setO(0);sl.dispatchEvent(new Event('input'));osl.dispatchEvent(new Event('input'));requestAnimationFrame(loop);
}
