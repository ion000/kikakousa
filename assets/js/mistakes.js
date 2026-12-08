/* 幾何公差ビジュアル図鑑  © 2026 Kazuki Suzawa. All rights reserved. */
/* 間違えやすい指示: 間違いと正しい指示の図を並べる */
{
const U=-Math.PI/2,DN=Math.PI/2;
const dl=(x,y1,y2)=>`<path class="ld" style="stroke-width:.8" d="M${f(x)},${f(y1)}V${f(y2)}"/>`;
/* 段付き軸：太い所 φ40、細い所 φ24 */
const stp=(datOnDim,arrowX)=>ol('M30,60H130V140H30Z')+ol('M130,75H270V125H130Z')+cl('M18,100H282')+
 dl(70,60,140)+hd(70,60,U)+lb(76,90,'φ40')+(datOnDim?dat(70,140,0,'A'):hd(70,140,DN)+dat(105,140,0,'A'))+
 dl(200,75,125)+hd(200,125,DN)+lb(206,92,'φ24')+(arrowX==200?'':hd(200,75,U))+
 fcf(150,18,'coax','φ0.02',['A'])+lead([arrowX,42],[arrowX,75]);
/* 穴のある板 */
const plate=(tedOn,v,note)=>ol('M60,50H210V160H60Z')+`<circle cx="165" cy="95" r="15" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/>`+cl('M141,95H189M165,71V119')+
 ex2(60,164,60,191)+ex2(165,112,165,191)+dH(60,165,185,tedOn?'60':'60±0.1',tedOn)+
 ex2(182,95,246,95)+ex2(214,160,246,160)+dV(240,95,160,tedOn?'35':'35±0.1',tedOn)+
 dat(60,130,90,'A')+dat(195,160,0,'B')+fcf(110,18,'pos',v,['A','B'])+lead([165,42],[165,80])+(note?lb(135,100,note,'ta','end'):'');
const blk=()=>ol('M40,90H260V150H40Z');
const L={
coax:g=>stp(1,g?200:245),
datax:g=>stp(g,200),
flat:g=>blk()+(g?fcf(110,30,'flat','0.05',[]):fcf(110,30,'flat','0.05',['A'])+dat(170,150,0,'A'))+lead([110,42],[80,42],[80,90]),
perp:g=>ol('M40,160H260V130H170V40H140V130H40Z')+fcf(190,60,'perp','0.03',g?['A']:[])+lead([190,72],[170,72])+(g?dat(90,160,0,'A'):''),
cyl:g=>ol('M40,80H260V130H40Z')+cl('M28,105H272')+fcf(110,30,'cyl',g?'0.01':'φ0.01',[])+lead([110,42],[80,42],[80,80]),
phi:g=>plate(1,g?'φ0.1':'0.1'),
common:g=>ol('M30,95H80V135H30Z')+ol('M80,75H220V155H80Z')+ol('M220,95H270V135H220Z')+cl('M18,115H282')+
 dl(55,95,135)+hd(55,95,U)+dat(55,135,0,'A')+dl(245,95,135)+hd(245,95,U)+dat(245,135,0,'B')+
 fcf(110,20,'crun','0.02',g?['A-B']:['A','B'])+lead([150,44],[150,75]),
ted:g=>plate(g,'φ0.1'),
angle:g=>ol('M30,170H270V70L120,140H30Z')+ex2(120,140,200,140)+`<path class="ld" style="stroke-width:.8" d="M180,140A60,60 0 0,0 174.4,114.6"/>`+
 (g?ted(212,122,'25°'):lb(190,130,'25°±1°'))+fcf(150,18,'angle','0.05',['A'])+lead([215,42],[215,95.7])+dat(80,170,0,'A'),
mmc:g=>plate(1,g?'φ0.05':'φ0.05Ⓜ','圧入穴')
};
document.querySelectorAll('svg[data-f]').forEach(s=>{s.innerHTML=L[s.dataset.f](+s.dataset.g)});
}
