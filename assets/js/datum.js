/* 幾何公差ビジュアル図鑑  © 2026 Kazuki Suzawa. All rights reserved. */
/* なぜデータムが必要か: 6自由度の3Dアニメーション、置き方でばらつく測定、公差域の向き */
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
const DOFN=['移動 X','移動 Y','移動 Z','回転 X','回転 Y','回転 Z'];
const panel1=()=>{document.querySelectorAll('#dsteps button').forEach((b,i)=>b.setAttribute('aria-pressed',i==step));const a=STEPS[step].amp,free=a.filter(v=>v>0).length;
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

/* ---------- loop ---------- */
let last=performance.now();
const loop=now=>{const dt2=Math.min(.05,(now-last)/1000);last=now;if(!rm)tm+=dt2;const T2=STEPS[step],kk=Math.min(1,dt2*3);
for(let i=0;i<3;i++){st.off[i]=lerp(st.off[i],T2.off[i],kk);st.pl[i]=lerp(st.pl[i],step>i?1:0,kk*1.4)}for(let i=0;i<6;i++)st.amp[i]=lerp(st.amp[i],T2.amp[i],kk);
w2=lerp(w2,m2,kk);draw1();draw2();draw3();requestAnimationFrame(loop)};
panel1();set2(0);set3(0);sl.dispatchEvent(new Event('input'));requestAnimationFrame(loop);
}
