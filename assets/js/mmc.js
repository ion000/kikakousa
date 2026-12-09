/* 幾何公差ビジュアル図鑑  © 2026 Kazuki Suzawa. All rights reserved. */
/* 最大実体公差方式: ゲージピンと穴の図、図面での指示例 */
{
$('#mfs').innerHTML=sv('pos');
/* ---------- ゲージピンと穴 ---------- */
const hs=$('#hs'),hp=$('#hp'),mf=$('#mfig'),ms=$('#msv');
const mdraw=()=>{const W=mf.clientWidth,H=mf.clientHeight,D=+hs.value,pv=+hp.value,al=D-9.9,ok=pv<=al+1e-9,cx=W/2,cy=H*.5,R0=Math.min(W*.28,H*.3),k=Math.min(W,H)*1.15,rh=R0+al/2*k,g=-.6,hx=cx+pv/2*k*Math.cos(g),hy=cy+pv/2*k*Math.sin(g);
ms.setAttribute('viewBox',`0 0 ${W} ${H}`);
ms.innerHTML=`<defs><clipPath id="mpc"><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R0)}"/></clipPath></defs><rect x="0" y="0" width="${W}" height="${H}" fill="var(--part)"/><circle cx="${f(hx)}" cy="${f(hy)}" r="${f(rh)}" fill="var(--bg)" stroke="var(--feat)" stroke-width="3"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R0)}" fill="var(--part)" stroke="var(--ink)" stroke-width="1.4"/>`+
(ok?'':`<path fill="#ffc400" fill-opacity=".7" fill-rule="evenodd" clip-path="url(#mpc)" d="${circ(cx,cy,R0)+circ(hx,hy,rh)}"/>`)+
`<circle class="z" cx="${f(cx)}" cy="${f(cy)}" r="${f(Math.max(1,al/2*k))}"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(.05*k)}" fill="none" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="3 3"/><path class="c" d="M${f(cx-R0-24)},${f(cy)}H${f(cx+R0+24)}M${f(cx)},${f(cy-R0-24)}V${f(cy+R0+24)}"/><circle cx="${f(hx)}" cy="${f(hy)}" r="4" fill="var(--feat)"/>`+
lb(cx,cy+R0*.55,'ゲージピン φ9.9','','middle')+lb(cx,cy+R0*.55+20,'（真位置に固定）','','middle')+lb(W-12,22,'穴 φ'+D.toFixed(2),'ta','end')+lb(12,22,'公差域 φ'+al.toFixed(2),'tz');
const v=$('#mver');v.className='ver '+(ok?'ok':'ng');v.innerHTML=(ok?'ゲージが通る：合格':'ゲージが当たる：不合格')+`<span>位置度 φ${pv.toFixed(2)} ${ok?'≤':'>'} 使える公差 φ${al.toFixed(2)}（φ0.10 ＋ ボーナス φ${(D-10).toFixed(2)}）</span>`};
const mm=()=>{const D=+hs.value,b=D-10;$('#ho').textContent='φ'+D.toFixed(2);$('#hpo').textContent='φ'+(+hp.value).toFixed(2);$('#b1').style.width='50%';$('#b2').style.width=(b/.2*100)+'%';
const rows=[10,10.02,10.04,10.06,10.08,10.1].map(x=>`<tr class="${Math.abs(x-D)<.005?'on':''}"><td data-l="穴径">φ${x.toFixed(2)}</td><td data-l="ボーナス">φ${(x-10).toFixed(2)}</td><td data-l="使える位置度">φ${(x-9.9).toFixed(2)}</td></tr>`).join('');document.querySelectorAll('.mtb').forEach(t=>t.innerHTML=rows);mdraw()};
hs.addEventListener('input',mm);hp.addEventListener('input',mm);const mro=new ResizeObserver(mdraw);mro.observe(mf);mm();

/* ---------- 最大実体公差方式の図面の例 ---------- */
{
/* 寸法の上下の許容差: 基準寸法の文字の実際の幅を測ってから、その右に置く */
const tl=(x,y,b,u,l)=>`<g class="tol" data-x="${x}">`+lb(x,y,b)+`<text x="${f(x)}" y="${f(y-7)}" style="font-size:11px">${u}</text><text x="${f(x)}" y="${f(y+5)}" style="font-size:11px">${l}</text></g>`;
const tolFix=()=>document.querySelectorAll('#mdw1 .tol,#mdw2 .tol').forEach(g=>{const t=g.querySelectorAll('text'),x=+g.dataset.x+t[0].getComputedTextLength()+3;t[1].setAttribute('x',f(x));t[2].setAttribute('x',f(x))});
/* ボルトの通し穴 */
{const X=60,Y=80,W=270,H=180,HX=[130,270],HY=[130,200],R=11;
let s=ol(`M${X},${Y}H${X+W}V${Y+H}H${X}Z`);
for(const x of HX)for(const y of HY)s+=`<circle cx="${x}" cy="${y}" r="${R}" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/>`+cl(`M${x-R-10},${y}H${x+R+10}M${x},${y-R-10}V${y+R+10}`);
s+=ex2(X,Y-4,X,54)+ex2(HX[0],HY[0]-R-4,HX[0],54)+ex2(HX[1],HY[0]-R-4,HX[1],54)+dH(X,HX[0],60,'30',1)+dH(HX[0],HX[1],60,'60',1);
s+=ex2(HX[1]+R+4,HY[0],386,HY[0])+ex2(HX[1]+R+4,HY[1],386,HY[1])+ex2(X+W+4,Y+H,386,Y+H)+dV(380,HY[0],HY[1],'30',1)+dV(380,HY[1],Y+H,'25',1);
s+=dat(200,Y+H,0,'B')+dat(X,(HY[0]+HY[1])/2,90,'C');
/* 板の図を右に10・下に14ずらして、データム C の四角の余白と、上の許容差の文字と記入枠の場所をとる */
const DX=10,DY=14;s=`<g transform="translate(${DX} ${DY})">${s}</g>`+tl(256,24,'4×φ10','+0.1','0')+fcf(256,36,'pos','φ0.1Ⓜ',['A','B','C'])+lead([346,60],[HX[1]+R*.72+DX,HY[0]-R*.7+DY]);
$('#mdw1').innerHTML=s}
/* ピンの真直度 */
{const X=50,X1=390,YT=110,YB=170,DX=220;
let s=ol(`M${X},${YT}H${X1}V${YB}H${X}Z`)+cl(`M${X-14},${(YT+YB)/2}H${X1+14}`);
s+=`<path class="ld" style="stroke-width:.8" d="M${DX},${YT}V${YB}"/>`+hd(DX,YB,Math.PI/2)+tl(DX+8,YT+20,'φ10','0','−0.1');
s+=fcf(DX-50,40,'straight','φ0.05Ⓜ',[])+lead([DX,64],[DX,YT]);
s+=lb((X+X1)/2,YB+60,'記入枠を寸法線につなぐ → 軸線が対象','ta','middle');
$('#mdw2').innerHTML=s}
tolFix();if(document.fonts)document.fonts.ready.then(tolFix);
}
}
