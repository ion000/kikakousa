/* 幾何公差ビジュアル図鑑  © 2026 Kazuki Suzawa. All rights reserved. */
/* トップページ: 14種類の図、図面での指示例、最大実体公差方式 */
const C=[
{id:'straight',cat:'形状公差',nm:'真直度',dat:[],ds:'不要',phi:0,zs:'平行2直線（軸線なら円筒）',err:'実際の凹凸の幅',zone:'指示した方向に間隔 t だけ離れた平行2直線。公差値に φ を付けて軸線に指示すると、直径 t の円筒になります。',what:'線（表面の母線や軸線）がどれだけまっすぐか。',use:'長いシャフト、ピン、ガイドレールの稜線。',tip:'公差域の向きは自由で、実際の線に沿って最も幅が狭くなるように当てて評価します。'},
{id:'flat',cat:'形状公差',nm:'平面度',dat:[],ds:'不要',phi:0,zs:'平行2平面',err:'面の凹凸の幅',zone:'間隔 t だけ離れた平行2平面。',what:'面がどれだけ平らか。反りやうねりを含みます。',use:'合わせ面、シール面、取付けベース。',tip:'データムがないので面の傾きは問いません。傾きまで決めたいときは平行度を使います。'},
{id:'round',cat:'形状公差',nm:'真円度',dat:[],ds:'不要',phi:0,zs:'同心2円',err:'半径の最大差',zone:'同じ断面内で、半径差が t の同心2円。',what:'円筒や円すいの断面が、どれだけ真円に近いか。',use:'軸受がはまる部分、回転する軸、ピストン。',tip:'断面ごとの評価なので、軸方向の曲がりや先細りは対象外です。'},
{id:'cyl',cat:'形状公差',nm:'円筒度',dat:[],ds:'不要',phi:0,zs:'同軸2円筒',err:'半径の最大差',zone:'半径差が t の同軸2円筒。',what:'円筒面全体が、どれだけ理想の円筒に近いか。',use:'精密なしゅう動軸、油圧シリンダーの内面。',tip:'真円度・母線の真直度・テーパをまとめて規制する、厳しめの指示です。'},
{id:'lprof',cat:'形状公差',nm:'線の輪郭度',dat:[],ds:'なし／あり',phi:0,zs:'直径 t の円の包絡線',err:'理想輪郭からのずれ幅',zone:'理論的に正確な輪郭線の上に中心を置いた、直径 t の円を並べてできる2本の包絡線。',what:'断面の曲線が、図面で決めた理想の形にどれだけ沿っているか。',use:'カム、翼形、樹脂部品の断面形状。',tip:'見るのは1つの断面の「線」だけ。断面ごとに評価するので、断面と断面の間の形は問いません。データムを指示すると位置や向きも規制されます。'},
{id:'sprof',cat:'形状公差',nm:'面の輪郭度',dat:[],ds:'なし／あり',phi:0,zs:'直径 t の球の包絡面',err:'理想曲面からのずれ幅',zone:'理論的に正確な曲面の上に中心を置いた、直径 t の球の包絡面2面。',what:'曲面全体が、理想の形にどれだけ沿っているか。',use:'外装部品の意匠面、金型、タービンブレード。',tip:'線の輪郭度との違いは、奥行き方向も含めた「面全体」を一度に見ること。検査は三次元測定機でCADデータと比べるのが一般的です。'},
{id:'para',cat:'姿勢公差',nm:'平行度',dat:['A'],ds:'要',phi:0,zs:'データムに平行な2平面',err:'データムに平行な方向から見た幅',zone:'データムに平行で、間隔 t だけ離れた平行2平面。',what:'面や軸が、データムに対してどれだけ平行か。',use:'部品の上下面、2本の軸どうし。',tip:'公差域の向きはデータムに固定されますが、高さ方向は寸法公差の範囲で動けます。平面度も同時に規制されます。'},
{id:'perp',cat:'姿勢公差',nm:'直角度',dat:['A'],ds:'要',phi:0,zs:'データムに直角な2平面',err:'直角方向からのずれ幅',zone:'データムに直角で、間隔 t だけ離れた平行2平面。',what:'面や軸が、データムに対してどれだけ直角か。',use:'取付面に立つ壁、取付面に開けた穴の軸。',tip:'穴の軸線に φt で指示すると、データムに直角な直径 t の円筒が公差域になります。'},
{id:'angle',cat:'姿勢公差',nm:'傾斜度',dat:['A'],ds:'要',phi:0,zs:'所定の角度の2平面',err:'理想角度からのずれ幅',zone:'データムに対して理論的に正確な角度（枠で囲んだ角度）だけ傾いた、間隔 t の平行2平面。',what:'斜めの面や軸が、決めた角度にどれだけ正確か。',use:'面取り面、斜め穴、ダブテール。',tip:'角度そのものに ± は付けません。角度の誤差を「面の幅 t」に置き換えて規制します。'},
{id:'pos',cat:'位置公差',nm:'位置度',dat:['A','B'],ds:'通常は要',phi:1,zs:'真位置を中心とする円・円筒',err:'中心ずれ × 2',zone:'データムから理論的に正確な寸法（枠で囲んだ寸法）で決まる真位置を中心にした、直径 t の円（穴の軸線なら円筒）。',what:'穴やピンの中心が、決めた位置からどれだけずれているか。',use:'ボルト穴、ピン穴、コネクタの取付け穴。',tip:'±の座標公差の四角い公差域に比べ、同じ最大ずれで円形の公差域は面積が約57%広く、合格範囲を有効に使えます。'},
{id:'coax',cat:'位置公差',nm:'同軸度',dat:['A'],ds:'要',phi:1,zs:'データム軸と同軸の円筒',err:'軸線のずれ × 2',zone:'データム軸線と同軸の、直径 t の円筒。',what:'軸線が、データムの軸線とどれだけ一直線上にあるか。',use:'段付き軸、ベアリングの2か所のはめあい部。',tip:'対象が平面内の点（円の中心）なら同心度と呼びます。記号は同じです。'},
{id:'sym',cat:'位置公差',nm:'対称度',dat:['A'],ds:'要',phi:0,zs:'データム中心平面に対称な2平面',err:'中心平面のずれ × 2',zone:'データム中心平面に対して対称な、間隔 t の平行2平面。',what:'溝やキーの中心平面が、データムの中心平面とどれだけ一致しているか。',use:'キー溝、スロット、左右対称の爪。',tip:'溝の中心平面と、データムとする外側幅の中心平面を比べます。'},
{id:'crun',cat:'振れ公差',nm:'円周振れ',dat:['A-B'],ds:'要',phi:0,zs:'各断面での読みの差',err:'1回転中の読みの最大差',zone:'データム軸線まわりに1回転させたとき、測定する各断面でのダイヤルゲージの読みの最大差が t 以内。',what:'回したときの、断面ごとの「ぶれ」。偏心と真円度の誤差が合わさって現れます。',use:'プーリ、ギヤの外周、回転軸のはめあい部。',tip:'測定方法そのものが定義になっているので、現場で検査しやすい公差です。'},
{id:'trun',cat:'振れ公差',nm:'全振れ',dat:['A-B'],ds:'要',phi:0,zs:'表面全体での読みの差',err:'表面全体での読みの最大差',zone:'データム軸線まわりに回しながら、ゲージを軸方向に動かして表面全体を測ったときの読みの最大差が t 以内。',what:'表面全体で見た回転時のぶれ。',use:'モーター軸、ロールの外周、高速回転部品。',tip:'円筒度と同軸度をまとめて規制できる、円周振れより厳しい指示です。'}
];
const N=fn=>{let lo=1e9,hi=-1e9;for(let i=0;i<=400;i++){const v=fn(i/400);lo=Math.min(lo,v);hi=Math.max(hi,v)}return u=>(fn(u)-(lo+hi)/2)/(hi-lo)};
const w1=N(u=>Math.sin(T*u*1.25+.4)*.7+Math.sin(T*u*3.2+1.1)*.3);
const w2=N(u=>Math.sin(T*u*.9+2)*.6+Math.sin(T*u*2.6)*.4);
const wt=N(u=>(u-.5)*.85+Math.sin(T*u*2.3)*.05);
const wc=N(u=>Math.cos(T*u*3)*.6+Math.cos(T*u*5+1)*.4);
const F0=(u,v)=>Math.sin(5*u+1)*Math.cos(4*v)+.5*Math.sin(9*u*v+2);
let flo=1e9,fhi=-1e9;for(let i=0;i<=40;i++)for(let j=0;j<=40;j++){const v=F0(i/40,j/40);flo=Math.min(flo,v);fhi=Math.max(fhi,v)}
const F=(u,v)=>(F0(u,v)-(flo+fhi)/2)/(fhi-flo);
const cp=(c,o,n=90)=>{const r=[];for(let i=0;i<=n;i++){const u=i/n,a=c(u),b=c(Math.min(1,u+.002)),q=c(Math.max(0,u-.002)),dx=b[0]-q[0],dy=b[1]-q[1],L=Math.hypot(dx,dy)||1,k=o(u);r.push([a[0]+dy/L*k,a[1]-dx/L*k])}return r};
const band=(c,z)=>P(cp(c,()=>z/2).concat(cp(c,()=>-z/2).reverse()))+'Z';
const ell=(x,y,rx,ry)=>`M${f(x-rx)},${f(y)}a${f(rx)},${f(ry)} 0 1,0 ${f(2*rx)},0a${f(rx)},${f(ry)} 0 1,0 ${f(-2*rx)},0`;
const td=(x,y,g,z)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${g})"><path class="ln" d="M0,${f(-z/2-24)}V${f(-z/2)}M0,${f(z/2)}V${f(z/2+24)}"/><path class="ar" d="M0,${f(-z/2)}l-4,-8h8zM0,${f(z/2)}l-4,8h8z"/><text x="0" y="${f(-z/2-30)}" class="tz" text-anchor="middle" transform="rotate(${-g} 0 ${f(-z/2-30)})">t</text></g>`;
const OUT=(p,g)=>{let d='';const lp=(i,j)=>{const t=g[i]/(g[i]-g[j]);return[p[i][0]+(p[j][0]-p[i][0])*t,p[i][1]+(p[j][1]-p[i][1])*t]};for(let i=0;i<p.length;i++){if(!(g[i]>0))continue;if(i==0||!(g[i-1]>0)){const q=i?lp(i-1,i):p[i];d+=`M${f(q[0])},${f(q[1])}`}d+=`L${f(p[i][0])},${f(p[i][1])}`;if(i<p.length-1&&!(g[i+1]>0)){const q=lp(i,i+1);d+=`L${f(q[0])},${f(q[1])}`}}return d?`<path class="o" d="${d}"/>`:''};
const oc=(c,o,z,n=90)=>{const fl=[];for(let i=0;i<=n;i++)fl.push(Math.abs(o(i/n))-z/2);return OUT(cp(c,o,n),fl)};
let phi=0;
const D={
straight(W,H,z,d){const x0=W*.1,x1=W*.9,y=H*.4,c=u=>[x0+(x1-x0)*u,y],a=cp(c,u=>d*w1(u));
return `<path class="p" d="${P(a.concat([[x1,H*.78],[x0,H*.78]]))}Z"/><path class="c" d="M${f(x0-14)},${f(H*.59)}H${f(x1+14)}"/><path class="z" d="${band(c,z)}"/><path class="a" d="${P(a)}"/>${oc(c,u=>d*w1(u),z)}`+td(W*.72,y,0,z)+lb(x0,H*.9,'ピンの上側の線（母線）が赤い帯に収まるか')},
flat(W,H,z,d){const O=[W*.1,H*.84],ex=[W*.58,0],ey=[W*.22,-H*.34],hb=H*.1,p=(u,v,h)=>[O[0]+u*ex[0]+v*ey[0],O[1]+u*ex[1]+v*ey[1]-h],L=(fu)=>{const r=[];for(let i=0;i<=40;i++)r.push(fu(i/40));return r},act=(u,v)=>p(u,v,hb+d*F(u,v));
const e0=L(u=>act(u,0)),e1=L(v=>act(1,v)),e2=L(u=>act(u,1)).reverse(),e3=L(v=>act(0,v)).reverse();
const pl=h=>P([p(0,0,h),p(1,0,h),p(1,1,h),p(0,1,h)])+'Z';let m='';
for(let i=0;i<=4;i++){m+=`<path class="a" style="stroke-width:${i?1.6:3}" d="${P(L(u=>act(u,i/4)))}"/><path class="a" style="stroke-width:${i==4?3:1.6}" d="${P(L(v=>act(i/4,v)))}"/>`}
const q=p(1,1,hb);let ov='';for(let i=0;i<=4;i++){ov+=OUT(L(u=>act(u,i/4)),L(u=>Math.abs(d*F(u,i/4))-z/2))+OUT(L(v=>act(i/4,v)),L(v=>Math.abs(d*F(i/4,v))-z/2))}
return `<path class="p" d="${P(e0.concat([p(1,0,0),p(0,0,0)]))}Z"/><path class="p" d="${P(e1.concat([p(1,1,0),p(1,0,0)]))}Z"/><path class="p" style="stroke:none" d="${P(e0.concat(e1,e2,e3))}Z"/><path class="z" d="${pl(hb-z/2)}"/>${m}<path class="z" d="${pl(hb+z/2)}"/>${ov}`+td(p(0,0,hb)[0]-30,p(0,0,hb)[1],0,z)+lb(W*.1,H*.1,'間隔 t の平行2平面の間に、面全体が入るか')},
round(W,H,z,d){const x=W/2,y=H/2,R=Math.min(W*.3,H*.36),a=[];for(let i=0;i<=120;i++){const u=i/120,r=R+d*wc(u);a.push([x+r*Math.cos(T*u),y+r*Math.sin(T*u)])}
return `<path class="p" d="${P(a)}Z"/><path class="z" fill-rule="evenodd" d="${circ(x,y,R+z/2)+circ(x,y,R-z/2)}"/><path class="a" d="${P(a)}Z"/>${OUT(a,a.map((_,i)=>Math.abs(d*wc(i/120))-z/2))}<path class="c" d="M${f(x-R-20)},${f(y)}H${f(x+R+20)}M${f(x)},${f(y-R-20)}V${f(y+R+20)}"/>`+td(x-R*.707,y-R*.707,-45,z)+lb(x+R*.6,y+R+28,'半径差 t の同心2円','tz')},
cyl(W,H,z,d){const x0=W*.12,x1=W*.8,y=H*.5,R=H*.25,rx=R*.26,ct=u=>[x0+(x1-x0)*u,y-R],cb=u=>[x0+(x1-x0)*u,y+R],t=cp(ct,u=>d*w1(u)),b=cp(cb,u=>-d*w2(u));
return `<path class="p" d="${P(t.concat(b.reverse()))}Z"/><path class="p" d="${ell(x1,y,rx,R)}"/><path class="z" fill-rule="evenodd" d="${ell(x1,y,rx+z/2*.26,R+z/2)+ell(x1,y,Math.max(1,rx-z/2*.26),R-z/2)}"/><path class="z" d="${band(ct,z)}"/><path class="z" d="${band(cb,z)}"/><path class="a" d="${P(t)}"/><path class="a" d="${P(cp(cb,u=>-d*w2(u)))}"/>${oc(ct,u=>d*w1(u),z)+oc(cb,u=>-d*w2(u),z)}<path class="c" d="M${f(x0-16)},${f(y)}H${f(x1+rx+20)}"/>`+td(W*.45,y-R,0,z)+lb(x0,H*.94,'円筒面全体が同軸2円筒の間に入るか')},
lprof(W,H,z,d){const x0=W*.1,x1=W*.9,c=u=>[x0+(x1-x0)*u,H*.7-H*.4*Math.sin(Math.PI*u)*(.75+.25*u)],a=cp(c,u=>d*w1(u));let cs='';
for(let u=.1;u<1;u+=.2){const q=c(u);cs+=`<circle class="zc" cx="${f(q[0])}" cy="${f(q[1])}" r="${f(z/2)}"/>`}const q=c(.55);
return `<path class="p" d="${P(a.concat([[x1,H*.9],[x0,H*.9]]))}Z"/><path class="z" d="${band(c,z)}"/>${cs}<path class="c" d="${P(cp(c,()=>0))}"/><path class="a" d="${P(a)}"/>${oc(c,u=>d*w1(u),z)}`+td(q[0],q[1],0,z)+lb(W*.1,H*.1,'断面図：1本の輪郭線だけを見る')},
sprof(W,H,z,d){const O=[W*.08,H*.9],ex=[W*.6,0],ey=[W*.22,-H*.2],hg=u=>H*.08+H*.36*Math.sin(Math.PI*u)*(.75+.25*u),p=(u,v,h)=>[O[0]+u*ex[0]+v*ey[0],O[1]+v*ey[1]-h],L=fu=>{const r=[];for(let i=0;i<=40;i++)r.push(fu(i/40));return r},act=(u,v)=>p(u,v,hg(u)+d*F(u,v)),sh=o=>{const g=(u,v)=>p(u,v,hg(u)+o);return P(L(u=>g(u,0)).concat(L(v=>g(1,v)),L(u=>g(u,1)).reverse(),L(v=>g(0,v)).reverse()))+'Z'};
const e0=L(u=>act(u,0)),e1=L(v=>act(1,v)),e2=L(u=>act(u,1)).reverse(),e3=L(v=>act(0,v)).reverse();let m='',sp='';
for(let i=0;i<=4;i++)m+=`<path class="a" style="stroke-width:${i?1.4:3}" d="${P(L(u=>act(u,i/4)))}"/>`;
for(let i=0;i<=8;i++)m+=`<path class="a" style="stroke-width:${i==8?3:1.2}" d="${P(L(v=>act(i/8,v)))}"/>`;
{const st=Math.max(22,z*2);let acc=st,pv=p(0,0,hg(0));for(let i=0;i<=400;i++){const u=i/400,q=p(u,0,hg(u));acc+=Math.hypot(q[0]-pv[0],q[1]-pv[1]);pv=q;if(acc>=st||i==400){acc=0;sp+=`<circle cx="${f(q[0])}" cy="${f(q[1])}" r="${f(Math.max(2.5,z/2))}" fill="url(#sg)" stroke="var(--zone)" stroke-width=".6" stroke-opacity=".5" opacity=".45"/>`}}
const k0=p(.16,0,hg(.16)),lx=Math.max(W*.04,k0[0]-W*.06),ly=k0[1]+z/2+52;sp+=`<path class="ln" d="M${f(k0[0])},${f(k0[1]+z/2)}L${f(lx+20)},${f(ly-16)}"/>`+lb(lx,ly,'直径 t の球を手前の縁に並べた様子','tz')+lb(lx,ly+20,'球が面に沿って通る範囲＝公差域','tz')}
const q=p(.55,0,hg(.55));let ov='';for(let i=0;i<=4;i++)ov+=OUT(L(u=>act(u,i/4)),L(u=>Math.abs(d*F(u,i/4))-z/2));for(let i=0;i<=8;i++)ov+=OUT(L(v=>act(i/8,v)),L(v=>Math.abs(d*F(i/8,v))-z/2));
return `<defs><radialGradient id="sg" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="var(--bg)"/><stop offset="1" stop-color="var(--zone)" stop-opacity=".5"/></radialGradient></defs><path class="p" d="${P(e0.concat([p(1,0,0),p(0,0,0)]))}Z"/><path class="p" d="${P(e1.concat([p(1,1,0),p(1,0,0)]))}Z"/><path class="p" style="stroke:none" d="${P(e0.concat(e1,e2,e3))}Z"/><path class="z" d="${sh(-z/2)}"/>${m}<path class="z" style="opacity:.7" d="${sh(z/2)}"/>${sp}${ov}`+td(q[0],q[1],0,z)+lb(W*.08,H*.08,'立体図：奥行きを含む面全体を見る')},

orient(W,H,z,d,k){const yb=H-66,x0=W*.1,x1=W*.9;let s='',c,body;
if(k=='para'){const yt=H*.3;c=u=>[x0+(x1-x0)*u,yt];const a=cp(c,u=>d*wt(u));s=`<path class="p" d="${P(a.concat([[x1,yb],[x0,yb]]))}Z"/><path class="z" d="${band(c,z)}"/><path class="a" d="${P(a)}"/>${oc(c,u=>d*wt(u),z)}`+td(W*.78,yt,0,z)+lb(x0,yt-z/2-16,'データム A に平行な2平面','tz')}
if(k=='perp'){const yt=yb-H*.16,xw=W*.5,yw=H*.08,ww=W*.12;c=u=>[xw,yt-(yt-yw)*u];const a=cp(c,u=>d*wt(u));s=`<path class="p" d="M${f(x0)},${f(yt)}H${f(x1)}V${f(yb)}H${f(x0)}Z"/><path class="p" d="${P(a.concat([[xw+ww,yw],[xw+ww,yt]]))}Z"/><path class="z" d="${band(c,z)}"/><path class="a" d="${P(a)}"/>${oc(c,u=>d*wt(u),z)}`+td(xw,yt-(yt-yw)*.55,90,z)+lb(xw-z/2-14,yw+14,'A に直角な2平面','tz','end')}
if(k=='angle'){const yt=yb-H*.14,sx=W*.2,g=Math.PI/6,Lg=Math.min(W*.66,(yt-H*.1)/Math.sin(g));c=u=>[sx+Lg*u*Math.cos(g),yt-Lg*u*Math.sin(g)];const a=cp(c,u=>d*wt(u)),e=c(1);
s=`<path class="p" d="M${f(x0)},${f(yt)}H${f(x1)}V${f(yb)}H${f(x0)}Z"/><path class="p" d="${P(a.concat([[e[0],yt]]))}Z"/><path class="z" d="${band(c,z)}"/><path class="a" d="${P(a)}"/>${oc(c,u=>d*wt(u),z)}<path class="ln" d="M${f(sx+90)},${f(yt)}A90,90 0 0,0 ${f(sx+90*Math.cos(g))},${f(yt-90*Math.sin(g))}"/>`+ted(sx+122,yt-20,'30°')+td(c(.62)[0],c(.62)[1],-30,z)+lb(W*.12,H*.1,'A から 30° 傾いた、間隔 t の2平面','tz')}
return s+`<path class="ln" d="M${f(x0-12)},${f(yb)}H${f(x1+12)}" style="stroke-width:2"/>`+dat(k=='angle'?W*.75:W*.3,yb,0,'A')},
para(W,H,z,d){return D.orient(W,H,z,d,'para')},perp(W,H,z,d){return D.orient(W,H,z,d,'perp')},angle(W,H,z,d){return D.orient(W,H,z,d,'angle')},
pos(W,H,z,d){const x0=W*.2,x1=W*.88,y0=H*.08,y1=H*.74,tx=x0+(x1-x0)*.48,ty=y0+(y1-y0)*.45,rh=Math.min(W,H)*.12,g=-.6,ax=tx+d/2*Math.cos(g),ay=ty+d/2*Math.sin(g),hy=ty+rh+26,vx=tx+rh+30;
return `<path class="p" d="M${f(x0)},${f(y0)}H${f(x1)}V${f(y1)}H${f(x0)}Z"/><circle class="h" cx="${f(ax)}" cy="${f(ay)}" r="${f(rh)}"/><circle class="c" cx="${f(tx)}" cy="${f(ty)}" r="${f(rh)}"/><path class="c" d="M${f(tx-rh-14)},${f(ty)}H${f(tx+rh+14)}M${f(tx)},${f(ty-rh-14)}V${f(ty+rh+14)}"/><circle class="z" cx="${f(tx)}" cy="${f(ty)}" r="${f(z/2)}"/><circle cx="${f(ax)}" cy="${f(ay)}" r="4" fill="var(--feat)"/>${d>z+.01?OUT([[tx+z/2*Math.cos(g),ty+z/2*Math.sin(g)],[ax,ay]],[0,1])+`<circle cx="${f(ax)}" cy="${f(ay)}" r="8" class="o2"/>`:''}
<path class="ln" d="M${f(x0)},${f(hy)}H${f(tx)}M${f(tx)},${f(ty+rh+6)}V${f(hy+6)}M${f(vx)},${f(y1)}V${f(ty)}M${f(tx+rh+6)},${f(ty)}H${f(vx+6)}"/><path class="ar" d="M${f(x0)},${f(hy)}l8,-4v8zM${f(tx)},${f(hy)}l-8,-4v8zM${f(vx)},${f(y1)}l-4,-8h8zM${f(vx)},${f(ty)}l-4,8h8z"/>`+ted((x0+tx)/2,hy,'40')+ted(vx+28,(y1+ty)/2,'25')+lb(tx-rh*.2,ty-rh-24,'中心が φt の円に入るか','tz','middle')+dat(x0,(y0+y1)/2,90,'A')+dat(x0+(x1-x0)*.2,y1,0,'B')},
coax(W,H,z,d){const x0=W*.08,xm=W*.44,x1=W*.9,y=H*.44,Rb=H*.27,Rs=H*.15,ax=u=>[xm+(x1-xm)*u,y-d/2*(.25+.75*u)],tp=[],bt=[],al=[];for(let i=0;i<=20;i++){const q=ax(i/20);al.push(q);tp.push([q[0],q[1]-Rs]);bt.push([q[0],q[1]+Rs])}const xd=x0+W*.08;
return `<path class="p" d="M${f(x0)},${f(y-Rb)}H${f(xm)}V${f(y+Rb)}H${f(x0)}Z"/><path class="p" d="${P(tp.concat(bt.reverse()))}Z"/><path class="z" d="M${f(xm)},${f(y-z/2)}H${f(x1)}V${f(y+z/2)}H${f(xm)}Z"/><path class="c" d="M${f(x0-12)},${f(y)}H${f(x1+14)}"/><path class="a" d="${P(al)}"/>${OUT(al,al.map((_,i)=>d/2*(.25+.75*i/20)-z/2))}
<path class="ln" d="M${f(xd)},${f(y-Rb)}V${f(y+Rb)}"/><path class="ar" d="M${f(xd)},${f(y-Rb)}l-4,8h8z"/>`+lb(xd+8,y-Rb*.45,'φD')+dat(xd,y+Rb,0,'A')+td(x1-W*.06,y,0,z)+lb(xm+8,y+Rs+30,'軸線が φt の円筒に入るか','tz')},
sym(W,H,z,d){const bx0=W*.2,bx1=W*.8,by0=H*.2,by1=H*.72,hw=Math.max(30,W*.07),sd=H*.32,cx=W/2,sx=cx+d/2,dy=by1+24;
return `<path class="p" d="${P([[bx0,by0],[sx-hw,by0],[sx-hw,by0+sd],[sx+hw,by0+sd],[sx+hw,by0],[bx1,by0],[bx1,by1],[bx0,by1]])}Z"/><path class="a" d="M${f(sx-hw)},${f(by0)}V${f(by0+sd)}H${f(sx+hw)}V${f(by0)}"/><path class="z" d="M${f(cx-z/2)},${f(H*.07)}H${f(cx+z/2)}V${f(by0+sd+12)}H${f(cx-z/2)}Z"/><path class="c" d="M${f(cx)},${f(H*.04)}V${f(by1+10)}"/><path class="a" style="stroke-width:2;stroke-dasharray:6 4" d="M${f(sx)},${f(by0-8)}V${f(by0+sd)}"/>${d>z+.01?OUT([[sx,by0-8],[sx,by0+sd]],[1,1]):''}
<path class="ln" d="M${f(bx0)},${f(by1)}V${f(dy+6)}M${f(bx1)},${f(by1)}V${f(dy+6)}M${f(bx0)},${f(dy)}H${f(bx1)}"/><path class="ar" d="M${f(bx0)},${f(dy)}l8,-4v8z"/>`+dat(bx1,dy,-90,'A')+td(cx,H*.12,90,z)+lb(sx+hw+10,by0+sd-6,'溝の中心平面','ta')},
crun(W,H,z,d,t,k){const R=Math.min(H*.24,W*.2),cx=W*.28,cy=H*.62,e=d/2,ax=cx+e*Math.cos(phi),ay=cy+e*Math.sin(phi),rd=a=>(cy-R)-(cy+e*Math.sin(a)-Math.sqrt(R*R-(e*Math.cos(a))**2)),r0=rd(phi),ty=cy-R-r0,dr=Math.min(34,H*.09),dy=H*.12;
const gx0=W*.56,gx1=W*.95,gy=H*.5,pts=[];let mx=-1e9,mn=1e9;for(let i=0;i<=72;i++){const v=rd(T*i/72);mx=Math.max(mx,v);mn=Math.min(mn,v);pts.push([gx0+(gx1-gx0)*i/72,gy-v])}const mid=(mx+mn)/2,ph=((phi%T)+T)%T,na=-90+r0*2.2;
return `<path class="z" fill-rule="evenodd" d="${circ(cx,cy,R+z/2)+circ(cx,cy,R-z/2)}"/><circle class="p" cx="${f(ax)}" cy="${f(ay)}" r="${f(R)}"/><circle class="a" cx="${f(ax)}" cy="${f(ay)}" r="${f(R)}"/>${(()=>{const q=[];for(let i=0;i<=120;i++){const a=T*i/120;q.push([ax+R*Math.cos(a),ay+R*Math.sin(a)])}return OUT(q,q.map(p=>Math.abs(Math.hypot(p[0]-cx,p[1]-cy)-R)-z/2))})()}<path class="ln" d="M${f(ax)},${f(ay)}L${f(ax+R*.8*Math.cos(phi+2))},${f(ay+R*.8*Math.sin(phi+2))}"/><path class="c" d="M${f(cx-R-14)},${f(cy)}H${f(cx+R+14)}M${f(cx)},${f(cy-14)}V${f(cy+R+14)}"/>
<path class="ln" style="stroke-width:2" d="M${f(cx)},${f(ty)}V${f(dy+dr)}"/><circle cx="${f(cx)}" cy="${f(ty)}" r="3" fill="var(--ink)"/><circle class="db" cx="${f(cx)}" cy="${f(dy)}" r="${f(dr)}"/><path class="ln" style="stroke:var(--zone);stroke-width:2.4" d="M${f(cx)},${f(dy)}l${f(dr*.82*Math.cos(na*Math.PI/180))},${f(dr*.82*Math.sin(na*Math.PI/180))}"/>`+lb(cx+dr+8,dy+5,'ダイヤルゲージ')+lb(cx,cy+R+32,'回転中心＝データム軸 A–B','','middle')+
`<path class="z" d="M${f(gx0)},${f(gy-mid-z/2)}H${f(gx1)}V${f(gy-mid+z/2)}H${f(gx0)}Z"/><path class="ln" style="stroke-dasharray:3 3" d="M${f(gx0)},${f(gy-mx)}H${f(gx1)}M${f(gx0)},${f(gy-mn)}H${f(gx1)}"/><path class="a" d="${P(pts)}"/>${OUT(pts,pts.map(q=>Math.abs(gy-q[1]-mid)-z/2))}<circle cx="${f(gx0+(gx1-gx0)*ph/T)}" cy="${f(gy-r0)}" r="5" fill="var(--zone)"/><path class="ln" d="M${f(gx0)},${f(gy+H*.24)}H${f(gx1)}"/>`+lb(gx0,H*.14,'1回転のゲージの読み')+lb(gx0,gy+H*.24+20,'0°')+lb(gx1,gy+H*.24+20,'360°','','end')},
trun(W,H,z,d){const y=H*.52,Rj=H*.15,Rm=H*.22,xa=W*.26,xb=W*.74,ct=u=>[xa+(xb-xa)*u,y-Rm],cb=u=>[xa+(xb-xa)*u,y+Rm],t=cp(ct,u=>d*w1(u)),b=cp(cb,u=>-d*w2(u)),gu=.5-.5*Math.cos(phi*.35),gx=xa+(xb-xa)*gu,gy=y-Rm-d*w1(gu),dr=Math.min(30,H*.08),dy=H*.1;
const r=(x0,x1,R)=>`<path class="p" d="M${f(x0)},${f(y-R)}H${f(x1)}V${f(y+R)}H${f(x0)}Z"/>`;
return r(W*.05,W*.2,Rj)+r(W*.8,W*.95,Rj)+r(W*.2,xa,Rj*.7)+r(xb,W*.8,Rj*.7)+`<path class="p" d="${P(t.concat(b.slice().reverse()))}Z"/><path class="z" d="${band(ct,z)}"/><path class="z" d="${band(cb,z)}"/><path class="a" d="${P(t)}"/><path class="a" d="${P(b)}"/>${oc(ct,u=>d*w1(u),z)+oc(cb,u=>-d*w2(u),z)}<path class="c" d="M${f(W*.03)},${f(y)}H${f(W*.97)}"/>
<path class="ln" style="stroke-width:2" d="M${f(gx)},${f(gy)}V${f(dy+dr)}"/><circle class="db" cx="${f(gx)}" cy="${f(dy)}" r="${f(dr)}"/><path class="ln" d="M${f(xa)},${f(dy+dr+12)}H${f(xb)}"/><path class="ar" d="M${f(xa)},${f(dy+dr+12)}l8,-4v8zM${f(xb)},${f(dy+dr+12)}l-8,-4v8z"/>`+dat(W*.125,y+Rj,0,'A')+dat(W*.875,y+Rj,0,'B')+lb(W/2,y+Rm+38,'回しながらゲージを左右に動かす','','middle')}
};
let cur='straight';try{cur=localStorage.getItem('gdt-cur')||cur}catch(e){}
if(!C.find(c=>c.id==cur))cur='straight';
const groups=[...new Set(C.map(c=>c.cat))];
$('#pick').innerHTML=groups.map(g=>`<div class="grp"><h3>${g}</h3><div class="bs">${C.filter(c=>c.cat==g).map(c=>`<button type="button" class="k" id="k-${c.id}" data-id="${c.id}" aria-pressed="false">${sv(c.id)}${c.nm}</button>`).join('')}</div></div>`).join('');
$('#bfs').innerHTML=sv('pos');$('#mfs').innerHTML=sv('pos');
$('#tb').innerHTML=C.map(c=>`<tr><td data-l="分類">${c.cat}</td><td data-l="記号">${sv(c.id)}</td><td data-l="名称"><b>${c.nm}</b></td><td data-l="データム">${c.ds}</td><td data-l="公差域">${c.zs}</td></tr>`).join('');
const s=$('#sv'),fig=$('#fig'),tt=$('#tt'),ee=$('#ee');
const draw2=()=>{const W=fig.clientWidth,H=fig.clientHeight,k=Math.min(500,H*1.2),t=+tt.value,e=+ee.value;s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.innerHTML=D[cur](W,H,t*k,e*k,t,k);
if(cur!='flat'&&cur!='sprof'&&s.querySelector('.o,.o2')){const ns='http://www.w3.org/2000/svg',m=document.createElementNS(ns,'mask'),r=document.createElementNS(ns,'rect');m.id='mz';m.setAttribute('maskUnits','userSpaceOnUse');for(const [a,v] of [['x',0],['y',0],['width',W],['height',H]]){m.setAttribute(a,v);r.setAttribute(a,v)}r.setAttribute('fill','#fff');m.append(r);s.querySelectorAll('.z').forEach(z=>{const c=z.cloneNode();c.removeAttribute('class');c.removeAttribute('style');c.setAttribute('fill','#000');m.append(c)});s.prepend(m);s.querySelectorAll('.o,.o2').forEach(o=>o.setAttribute('mask','url(#mz)'))}};
const K3=36;
const N2=fn=>{let lo=1e9,hi=-1e9;for(let i=0;i<=30;i++)for(let j=0;j<=30;j++){const v=fn(i/30,j/30);lo=Math.min(lo,v);hi=Math.max(hi,v)}return(u,v)=>(fn(u,v)-(lo+hi)/2)/(hi-lo)};
const Tl=N2((u,v)=>(u-.5)*.9+.1*Math.sin(5*u+3*v)),Cy=N2((u,v)=>.45*(u-.5)+.55*Math.cos(T*v*3+u*2));
const grid=(Q,S,nu,nv,s,out,ex,late)=>{for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const u0=i/nu,u1=(i+1)/nu,v0=j/nv,v1=(j+1)/nv,um=(u0+u1)/2,vn=(v0+v1)/2;let p=[S(u0,v0),S(u1,v0),S(u1,v1),S(u0,v1)],n=nz(cr(vs(p[2],p[0]),vs(p[3],p[1])));if(dt(n,out(um,vn))<0){p.reverse();n=vm(n,-1)}Q.push({p,n,s,h:ex?ex(um,vn)>0:0,late})}};
const poly=(Q,p,s,o,late)=>{let n=[0,0,0];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];n[0]+=(a[1]-b[1])*(a[2]+b[2]);n[1]+=(a[2]-b[2])*(a[0]+b[0]);n[2]+=(a[0]-b[0])*(a[1]+b[1])}n=nz(n);if(dt(n,o)<0){p=p.slice().reverse();n=vm(n,-1)}Q.push({p,n,s,late})};
const ZL=(Q,p)=>(Q.zl||(Q.zl=[])).push(p);const zc=(x,c,r)=>{const p=[];for(let i=0;i<=48;i++){const a=T*i/48;p.push([x,c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)])}return p};
const slab=(Q,O,A,B,N,h,na,nb,late)=>{const Pp=(a,b,t)=>va(O,vm(A,a),vm(B,b),vm(N,t*h));for(const t of[-.5,.5]){ZL(Q,[Pp(0,0,t),Pp(1,0,t),Pp(1,1,t),Pp(0,1,t),Pp(0,0,t)])}for(const[a,b]of[[0,0],[1,0],[1,1],[0,1]])ZL(Q,[Pp(a,b,-.5),Pp(a,b,.5)]);grid(Q,(a,b)=>Pp(a,b,.5),na,nb,'zone',()=>N,0,late);grid(Q,(a,b)=>Pp(a,b,-.5),na,nb,'zone',()=>vm(N,-1),0,late);grid(Q,(b,t)=>Pp(0,b,t-.5),nb,1,'zone',()=>vm(A,-1),0,late);grid(Q,(b,t)=>Pp(1,b,t-.5),nb,1,'zone',()=>A,0,late);grid(Q,(a,t)=>Pp(a,0,t-.5),na,1,'zone',()=>vm(B,-1),0,late);grid(Q,(a,t)=>Pp(a,1,t-.5),na,1,'zone',()=>B,0,late)};
const cylG=(Q,x0,x1,rf,cf,nu,nv,s,ex,late)=>{if(s=='zone'){ZL(Q,zc(x0,cf(0),rf(0,0)));ZL(Q,zc(x1,cf(1),rf(1,0)));(Q.zcy||(Q.zcy=[])).push({ax:'x',a0:x0,a1:x1,r:rf(0,0),c:cf(0)})}grid(Q,(u,v)=>{const c=cf(u),r=rf(u,v);return[x0+(x1-x0)*u,c[0]+r*Math.cos(T*v),c[1]+r*Math.sin(T*v)]},nu,nv,s,(u,v)=>[0,Math.cos(T*v),Math.sin(T*v)],ex,late)};
const capX=(Q,x,rf,c,s,dir,late)=>{const p=[];for(let i=0;i<40;i++){const v=i/40,r=rf(v);p.push([x,c[0]+r*Math.cos(T*v),c[1]+r*Math.sin(T*v)])}poly(Q,p,s||'cap',[dir,0,0],late)};
const ann=(Q,x,r0,r1,dir,late)=>{ZL(Q,zc(x,[0,0],r0));ZL(Q,zc(x,[0,0],r1));grid(Q,(v,t)=>{const r=r0+(r1-r0)*t;return[x,r*Math.cos(T*v),r*Math.sin(T*v)]},60,2,'zone',()=>[dir,0,0],0,late)};
const boxQ=(Q,x0,y0,z0,x1,y1,z1,s)=>{s=s||'cap';poly(Q,[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],s,[0,0,1]);poly(Q,[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]],s,[0,0,-1]);poly(Q,[[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],s,[1,0,0]);poly(Q,[[x0,y0,z0],[x0,y1,z0],[x0,y1,z1],[x0,y0,z1]],s,[-1,0,0]);grid(Q,(u,v)=>[x0+(x1-x0)*u,y1,z0+(z1-z0)*v],8,6,s=='cap'?'part':s,()=>[0,1,0])};
const sideH=(Q,top,len,ax)=>{/* walls under a height-field top: top(u,v)->y, footprint 0..len[0] x 0..len[1] */const[X,Z]=len;grid(Q,(u,t)=>[X*u,t*top(u,1),Z],16,1,'part',()=>[0,0,1]);grid(Q,(u,t)=>[X*u,t*top(u,0),0],16,1,'part',()=>[0,0,-1]);grid(Q,(w,t)=>[X,t*top(1,w),Z*w],10,1,'part',()=>[1,0,0]);grid(Q,(w,t)=>[0,t*top(0,w),Z*w],10,1,'part',()=>[-1,0,0]);poly(Q,[[0,0,0],[X,0,0],[X,0,Z],[0,0,Z]],'cap',[0,-1,0])};
const lin=(p,t,g,n)=>({p,t,g,n});
const cC=u=>[40*u,ya(40*u)],cN=u=>{const d=yd(40*u),L=Math.hypot(d,1);return[-d/L,1/L]};
const blk=(Q,dv,s,ex)=>{const tp=(u,v)=>{const c=cC(u),n=cN(u),o=dv(u,v);return[c[0]+n[0]*o,c[1]+n[1]*o,20*v]};grid(Q,tp,24,10,s,u=>[...cN(u),0],ex);const fr=b=>{const p=[[0,0,20*b],[40,0,20*b]];for(let i=0;i<=24;i++)p.push(tp(1-i/24,b));return p};poly(Q,fr(1),'cap',[0,0,1]);poly(Q,fr(0),'cap',[0,0,-1]);grid(Q,(v,t)=>lr([40,0,20*v],tp(1,v),t),10,1,'part',()=>[1,0,0]);grid(Q,(v,t)=>lr([0,0,20*v],tp(0,v),t),10,1,'part',()=>[-1,0,0]);poly(Q,[[0,0,0],[40,0,0],[40,0,20],[0,0,20]],'cap',[0,-1,0]);return tp};
const bnd3=(Q,zz,z,dir,late)=>{const of=o=>{const p=[];for(let i=0;i<=30;i++){const c=cC(i/30),n=cN(i/30);p.push([c[0]+n[0]*o,c[1]+n[1]*o,zz])}return p},a=of(z/2),b=of(-z/2);ZL(Q,a.concat(b.slice().reverse(),[a[0]]));grid(Q,(u,t)=>{const c=cC(u),n=cN(u),o=-z/2+z*t;return[c[0]+n[0]*o,c[1]+n[1]*o,zz]},30,1,'zone',()=>[0,0,dir],0,late)};
const S3={
straight(z,d){const Q=[],c=u=>d*w1(u);cylG(Q,0,48,()=>6,u=>[c(u),0],32,20,'part');capX(Q,0,()=>6,[c(0),0],0,-1);capX(Q,48,()=>6,[c(1),0],0,1);slab(Q,[-2,6,-5],[52,0,0],[0,0,10],[0,1,0],z,26,3);
const p=[],g=[];for(let i=0;i<=60;i++){const u=i/60;p.push([48*u,c(u)+6,0]);g.push(Math.abs(c(u))-z/2)}return{td3:{p:[36,6,0],n:[0,1,0]},Q,L:[lin([[-4,0,0],[52,0,0]],'c'),lin(p,'a',g)],da:[]}},
flat(z,d){const Q=[],tp=(u,v)=>8+d*F(u,v);grid(Q,(u,v)=>[40*u,tp(u,v),25*v],20,12,'act',()=>[0,1,0],(u,v)=>Math.abs(d*F(u,v))-z/2);sideH(Q,tp,[40,25]);slab(Q,[-1.5,8,-1.5],[43,0,0],[0,0,28],[0,1,0],z,20,12);return{td3:{p:[30,8,26.5],n:[0,1,0]},Q,L:[],da:[]}},
round(z,d){const Q=[],R=10,rf=(u,v)=>R+d*wc(v);cylG(Q,0,24,rf,()=>[0,0],10,48,'part');capX(Q,0,v=>rf(0,v),[0,0],0,-1);capX(Q,24,v=>rf(0,v),[0,0],0,1);ann(Q,24.1,R-z/2,R+z/2,1);
const p=[],g=[],n=[];for(let i=0;i<=60;i++){const v=i/60,r=rf(0,v);p.push([24.15,r*Math.cos(T*v),r*Math.sin(T*v)]);g.push(Math.abs(d*wc(v))-z/2);n.push([1,0,0])}return{td3:{p:[24.1,7.07,7.07],n:[0,.707,.707]},Q,L:[lin([[-4,0,0],[32,0,0]],'c'),lin(p,'a',g,n)],da:[],y:-1,b:.3}},
cyl(z,d){const Q=[],R=8,rf=(u,v)=>R+d*Cy(u,v);cylG(Q,0,48,rf,()=>[0,0],28,40,'act',(u,v)=>Math.abs(d*Cy(u,v))-z/2);capX(Q,0,v=>rf(0,v),[0,0],0,-1);capX(Q,48,v=>rf(1,v),[0,0],0,1);cylG(Q,-1,49,()=>R+z/2,()=>[0,0],20,40,'zone');ann(Q,49,R-z/2,R+z/2,1);ann(Q,-1,R-z/2,R+z/2,-1);return{td3:{p:[49,8,0],n:[0,1,0]},Q,L:[lin([[-5,0,0],[53,0,0]],'c')],da:[]}},
lprof(z,d){const Q=[],tp=blk(Q,(u,v)=>d*F(u,v),'part');bnd3(Q,20.1,z,1);const p=[],g=[],n=[];for(let i=0;i<=40;i++){const u=i/40,q=tp(u,1);p.push([q[0],q[1],20.15]);g.push(Math.abs(d*F(u,1))-z/2);n.push([0,0,1])}return{td3:{p:[...cC(.55),20.1],n:[...cN(.55),0]},Q,L:[lin(p,'a',g,n)],da:[]}},
sprof(z,d){const Q=[];blk(Q,(u,v)=>d*F(u,v),'act',(u,v)=>Math.abs(d*F(u,v))-z/2);grid(Q,(u,v)=>{const c=cC(u),n=cN(u);return[c[0]+n[0]*z/2,c[1]+n[1]*z/2,-1+22*v]},24,10,'zone',u=>[...cN(u),0]);for(const u of[0,1]){const c=cC(u),n=cN(u);ZL(Q,[[c[0]+n[0]*z/2,c[1]+n[1]*z/2,-1],[c[0]+n[0]*z/2,c[1]+n[1]*z/2,21]])}bnd3(Q,21,z,1);bnd3(Q,-1,z,-1);return{td3:{p:[...cC(.55),21],n:[...cN(.55),0]},Q,L:[],da:[{p:[22,0,20],at:[.5,.86],L:'A'}]}},
para(z,d){const Q=[],tp=(u,v)=>12+d*Tl(u,v);grid(Q,(u,v)=>[40*u,tp(u,v),25*v],20,12,'act',()=>[0,1,0],(u,v)=>Math.abs(d*Tl(u,v))-z/2);sideH(Q,tp,[40,25]);slab(Q,[-1.5,12,-1.5],[43,0,0],[0,0,28],[0,1,0],z,20,12);return{td3:{p:[30,12,26.5],n:[0,1,0]},Q,L:[],da:[{p:[12,0,25],at:[.3,.86],L:'A'}]}},
perp(z,d){const Q=[],lf=(a,b)=>[26-d*Tl(a,b),6+24*a,25*b];poly(Q,[[0,0,25],[40,0,25],[40,6,25],[0,6,25]],'cap',[0,0,1]);poly(Q,[[0,0,0],[40,0,0],[40,6,0],[0,6,0]],'cap',[0,0,-1]);poly(Q,[[0,0,0],[0,6,0],[0,6,25],[0,0,25]],'cap',[-1,0,0]);poly(Q,[[40,0,0],[40,6,0],[40,6,25],[40,0,25]],'cap',[1,0,0]);grid(Q,(u,v)=>[40*u,6,25*v],10,6,'part',()=>[0,1,0]);poly(Q,[[0,0,0],[40,0,0],[40,0,25],[0,0,25]],'cap',[0,-1,0]);for(const q of Q)q.bs=1;
grid(Q,lf,12,10,'act',()=>[-1,0,0],(a,b)=>Math.abs(d*Tl(a,b))-z/2);poly(Q,[[32,6,0],[32,30,0],[32,30,25],[32,6,25]],'cap',[1,0,0]);grid(Q,(b,t)=>lr(lf(1,b),[32,30,25*b],t),10,1,'part',()=>[0,1,0]);grid(Q,(a,t)=>lr(lf(a,1),[32,6+24*a,25],t),12,1,'part',()=>[0,0,1]);grid(Q,(a,t)=>lr(lf(a,0),[32,6+24*a,0],t),12,1,'part',()=>[0,0,-1]);
slab(Q,[26,6.3,-1.5],[0,25.2,0],[0,0,28],[1,0,0],z,12,12);return{td3:{p:[26,28,26.5],n:[1,0,0]},Q,L:[],da:[{p:[30,0,25],at:[.62,.86],L:'A'}],y:.6}},
angle(z,d){const Q=[],A=[32,18.48,0],Nn=[-.5,.866,0],ac=(a,b)=>{const dv=d*Tl(a,b);return[8+32*a+Nn[0]*dv,6+18.48*a+Nn[1]*dv,20*b]};grid(Q,ac,16,10,'act',()=>Nn,(a,b)=>Math.abs(d*Tl(a,b))-z/2);
const cap=b=>{const p=[[0,0,20*b],[40,0,20*b]];for(let i=0;i<=16;i++)p.push(ac(1-i/16,b));p.push([0,6,20*b]);return p};poly(Q,cap(1),'cap',[0,0,1]);poly(Q,cap(0),'cap',[0,0,-1]);grid(Q,(b,t)=>lr([40,0,20*b],ac(1,b),t),10,1,'part',()=>[1,0,0]);poly(Q,[[0,0,0],[0,0,20],[0,6,20],[0,6,0]],'cap',[-1,0,0]);poly(Q,[[0,6,0],[0,6,20],[8,6,20],[8,6,0]],'cap',[0,1,0]);poly(Q,[[0,0,0],[40,0,0],[40,0,20],[0,0,20]],'cap',[0,-1,0]);
slab(Q,va([8,6,-1.5],vm(A,-.04)),vm(A,1.08),[0,0,23],Nn,z,16,10);return{td3:{p:[27.2,17.09,21.5],n:[-.5,.866,0]},Q,L:[],da:[{p:[20,0,20],at:[.5,.86],L:'A'}]}},
pos(z,d){const Q=[],g=-.6,hx=40+d/2*Math.cos(g),hz=15+d/2*Math.sin(g);poly(Q,[[0,0,40],[60,0,40],[60,8,40],[0,8,40]],'cap',[0,0,1]);poly(Q,[[0,0,0],[60,0,0],[60,8,0],[0,8,0]],'cap',[0,0,-1]);poly(Q,[[0,0,0],[0,8,0],[0,8,40],[0,0,40]],'cap',[-1,0,0]);poly(Q,[[60,0,0],[60,8,0],[60,8,40],[60,0,40]],'cap',[1,0,0]);grid(Q,(u,v)=>[60*u,8,40*v],12,8,'part',()=>[0,1,0]);poly(Q,[[0,0,0],[60,0,0],[60,0,40],[0,0,40]],'cap',[0,-1,0]);
const zr=Math.max(.3,z/2),pc=y=>{const p=[];for(let i=0;i<32;i++)p.push([40+zr*Math.cos(T*i/32),y,15+zr*Math.sin(T*i/32)]);return p},sp=(y0,y1,l,QQ)=>grid(QQ,(v,t)=>[40+zr*Math.cos(T*v),y0+(y1-y0)*t,15+zr*Math.sin(T*v)],32,1,'zone',v=>[Math.cos(T*v),0,Math.sin(T*v)],0,l),HQ=[];sp(8,15,1,Q);sp(-7,0,-1,Q);sp(0,8,0,HQ);poly(Q,pc(15),'zone',[0,1,0],1);poly(Q,pc(-7),'zone',[0,-1,0],-1);for(const y of[15,-7]){const p=pc(y);ZL(Q,p.concat([p[0]]))}(Q.zcy||(Q.zcy=[])).push({ax:'y',a0:-7,a1:15,r:zr,c:[40,15]});
const ex=d/2-z/2;return{td3:{p:[40,15,15],n:[1,0,0],l:'φt'},Q,Hs:[{x:hx,z:hz,r:6,y0:0,y1:8,Q:HQ}],L:[lin([[40,-3,15],[40,21,15]],'c'),lin([[hx,-9,hz],[hx,19,hz]],'a',[ex,ex])],da:[{p:[0,4,20],at:[.06,.62],L:'A'},{p:[30,4,40],at:[.42,.86],L:'B'}],y:.6,b:.6}},
coax(z,d){const Q=[],ay=u=>d/2*(.25+.75*u);cylG(Q,0,25,()=>10,()=>[0,0],8,32,'part');capX(Q,0,()=>10,[0,0],0,-1);capX(Q,25,()=>10,[0,0],0,1);cylG(Q,25,50,()=>6,u=>[ay(u),0],12,28,'act');capX(Q,50,()=>6,[ay(1),0],'act',1);cylG(Q,25,52,()=>Math.max(.4,z/2),()=>[0,0],10,20,'zone');
const p=[],g=[];for(let i=0;i<=20;i++){const u=i/20;p.push([25+25*u,ay(u),0]);g.push(ay(u)-z/2)}return{td3:{p:[52,0,0],n:[0,1,0],l:'φt'},Q,L:[lin([[-4,0,0],[56,0,0]],'c'),lin(p,'a',g)],da:[{p:[12,5,8.66],at:[.14,.84],L:'A'}],xr:1}},
sym(z,d){const Q=[],s=d/2,pf=[[0,0],[40,0],[40,20],[26+s,20],[26+s,10],[14+s,10],[14+s,20],[0,20]];for(const fc of pr(pf,0,25,{hl:[3,5]}))Q.push({p:fc.p,n:fc.n,s:fc.h?'act':'cap'});slab(Q,[20,10,-1.5],[0,14,0],[0,0,28],[1,0,0],z,8,12);
const x=20+s,ex=s-z/2;grid(Q,(a,b)=>[x,10+13*a,25*b],6,10,'mp',()=>[1,0,0]);return{td3:{p:[20,24,26.5],n:[1,0,0]},Q,L:[lin([[20,-3,25],[20,27,25],[20,27,0],[20,-3,0],[20,-3,25]],'c'),lin([[x,10,25],[x,23,25],[x,23,0],[x,10,0],[x,10,25]],'a',[ex,ex,ex,ex,ex])],da:[{p:[40,10,12],at:[.86,.5],L:'A'}]}},
crun(z,d,ph){const Q=[],e=d/2,ey=e*Math.cos(ph),ez=e*Math.sin(ph);cylG(Q,0,10,()=>6,()=>[0,0],4,24,'part');capX(Q,0,()=>6,[0,0],0,-1);cylG(Q,40,50,()=>6,()=>[0,0],4,24,'part');capX(Q,50,()=>6,[0,0],0,1);cylG(Q,10,40,()=>10,()=>[ey,ez],10,36,'part');capX(Q,10,()=>10,[ey,ez],0,-1);capX(Q,40,()=>10,[ey,ez],0,1);cylG(Q,23,27,()=>10+z/2,()=>[0,0],2,36,'zone');ann(Q,23,10-z/2,10+z/2,-1);ann(Q,27,10-z/2,10+z/2,1);
const p=[],g=[],n=[];for(let i=0;i<=60;i++){const a=T*i/60,y=ey+10*Math.cos(a),w=ez+10*Math.sin(a);p.push([25,y,w]);n.push([0,Math.cos(a),Math.sin(a)]);g.push(Math.abs(Math.hypot(y,w)-10)-z/2)}const ty=ey+Math.sqrt(100-ez*ez);return{td3:{p:[27,-10,0],n:[0,-1,0]},Q,L:[lin([[-4,0,0],[54,0,0]],'c'),lin(p,'a',g,n)],da:[{p:[5,3,5.2],at:[.06,.84],L:'A'},{p:[45,3,5.2],at:[.86,.84],L:'B'}],dial:{p:[25,ty,0],v:ty-10}}},
trun(z,d,ph){const Q=[],rf=(u,v)=>10+d*Cy(u,(v-ph/T+10)%1);cylG(Q,0,10,()=>6,()=>[0,0],4,24,'part');capX(Q,0,()=>6,[0,0],0,-1);cylG(Q,40,50,()=>6,()=>[0,0],4,24,'part');capX(Q,50,()=>6,[0,0],0,1);cylG(Q,10,40,rf,()=>[0,0],20,36,'act',(u,v)=>Math.abs(rf(u,v)-10)-z/2);capX(Q,10,v=>rf(0,v),[0,0],0,-1);capX(Q,40,v=>rf(1,v),[0,0],0,1);cylG(Q,9.5,40.5,()=>10+z/2,()=>[0,0],12,36,'zone');ann(Q,40.5,10-z/2,10+z/2,1);
const gu=.5-.5*Math.cos(ph*.35),ty=rf(gu,.25);return{td3:{p:[40.5,10,0],n:[0,1,0]},Q,L:[lin([[-4,0,0],[54,0,0]],'c')],da:[{p:[5,3,5.2],at:[.06,.84],L:'A'},{p:[45,3,5.2],at:[.86,.84],L:'B'}],dial:{p:[10+30*gu,ty,0],v:ty-10}}}
};
let mv={k:''};
const draw3=()=>{const W=fig.clientWidth,H=fig.clientHeight,t=+tt.value,e=+ee.value,sc=S3[cur](t*K3,e*K3,phi);
if(mv.k!=cur){const b=S3[cur](.1*K3,0,0);let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(const q of b.Q)for(const p of q.p)for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],p[i]);hi[i]=Math.max(hi[i],p[i])}mv={k:cur,c:lo.map((v,i)=>(v+hi[i])/2),r:Math.hypot(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])/2,y:b.y??-.6,b:b.b??.45,z:1,px:0,py:0}}
const cy=Math.cos(mv.y),sy=Math.sin(mv.y),cb=Math.cos(mv.b),sb=Math.sin(mv.b),k=Math.min(W*.5,H*.56)/mv.r*mv.z,ox=W/2+mv.px,oy=H*.5+mv.py;
const R=v=>{const x1=v[0]*cy+v[2]*sy,z1=-v[0]*sy+v[2]*cy;return[x1,v[1]*cb-z1*sb,v[1]*sb+z1*cb]},Pj=q=>{const r=R(vs(q,mv.c));return[ox+r[0]*k,oy-r[1]*k,r[2]]};
const Ld=[-.35,.75,.56],sh=(b,dd)=>{const m=.58+.42*Math.max(0,dd);return`rgb(${b.map(v=>Math.round(v*m)).join(',')})`};
const st=(q,dd)=>{if(q.s=='zone')return'fill="var(--zone)" fill-opacity=".15" stroke="none"';if(q.s=='mp')return'fill="var(--feat)" fill-opacity=".22" stroke="none"';if(q.s=='act'){const c=sh(q.h?[250,205,70]:[110,146,236],dd);return`fill="${c}" stroke="${q.h?c:'rgba(20,50,150,.18)'}" stroke-width=".7"`}const c=sh([200,206,214],dd),o=sc.xr?' fill-opacity=".38"':'';return q.s=='cap'?`fill="${c}"${o} stroke="var(--ink)" stroke-opacity=".55" stroke-width="1"`:`fill="${c}"${o} stroke="${sc.xr?'none':c}" stroke-width="1"`};
const up=R([0,1,0])[2]>0,fs=[[],[]],zf=[];for(const q of sc.Q){const n=R(q.n);if(n[2]<=1e-4&&q.s!='zone'&&q.s!='mp')continue;const pp=q.p.map(Pj);const L1=(q.late==1&&up)||(q.late==-1&&!up);(L1?fs[1]:(q.s=='zone'||q.s=='mp')&&!q.late?zf:fs[0]).push({pp,z:pp.reduce((a,v)=>a+v[2],0)/pp.length,a:st(q,dt(n,Ld)),op:q.s!='zone'&&q.s!='mp'&&!sc.xr,bs:q.bs?(up?-1:1):0,zs:q.s=='zone',bk:n[2]<=1e-4})}
const out=a=>a.sort((x,y)=>(x.bs||0)-(y.bs||0)||x.z-y.z).map(o=>`<path d="${P(o.pp)}Z" ${o.a} stroke-linejoin="round"/>`).join('');let h=out(fs[0]);
const bk=sc.Q.filter(q=>q.late==(up?-1:1)).map(q=>{const pp=q.p.map(Pj);return{pp,z:pp.reduce((a,v)=>a+v[2],0)/pp.length,a:st(q,0)}}).sort((a,b)=>a.z-b.z).map(v=>`<path d="${P(v.pp)}Z" ${v.a}/>`).join('');
for(const o of Math.abs(R([0,1,0])[2])<.06?[]:sc.Hs||[]){const tp=[],w=[],yo=up?o.y1:o.y0;for(let i=0;i<48;i++){const a=T*i/48;tp.push(Pj([o.x+o.r*Math.cos(a),yo,o.z+o.r*Math.sin(a)]))}for(let i=0;i<48;i++){const a=T*i/48,b=T*(i+1)/48,m=(a+b)/2,n=R([-Math.cos(m),0,-Math.sin(m)]);if(n[2]<=0)continue;const q=[[a,o.y1],[b,o.y1],[b,o.y0],[a,o.y0]].map(([tt2,y])=>Pj([o.x+o.r*Math.cos(tt2),y,o.z+o.r*Math.sin(tt2)]));w.push({q,z:q.reduce((s2,v)=>s2+v[2],0)/4,c:sh([110,146,236],dt(n,Ld))})}w.sort((a,b)=>a.z-b.z);
h+=`<clipPath id="hc3"><path d="${P(tp)}Z"/></clipPath><g clip-path="url(#hc3)"><path d="${P(tp)}Z" fill="var(--bg)"/>${bk}${w.map(v=>`<path d="${P(v.q)}Z" fill="${v.c}" stroke="${v.c}" stroke-width=".8"/>`).join('')}${(o.Q||[]).map(q=>{const pp=q.p.map(Pj);return{pp,z:pp.reduce((a,v)=>a+v[2],0)/pp.length,a:st(q,0)}}).sort((a,b)=>a.z-b.z).map(v=>`<path d="${P(v.pp)}Z" ${v.a}/>`).join('')}</g><path d="${P(tp)}Z" fill="none" stroke="var(--feat)" stroke-width="2"/>`}
h+=out(fs[1]);
const occ=fs[0].filter(o=>o.op).map(o=>{const p=o.pp;let nx=0,ny=0,nz2=0,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];nx+=(a[1]-b[1])*(a[2]+b[2]);ny+=(a[2]-b[2])*(a[0]+b[0]);nz2+=(a[0]-b[0])*(a[1]+b[1]);x0=Math.min(x0,a[0]);x1=Math.max(x1,a[0]);y0=Math.min(y0,a[1]);y1=Math.max(y1,a[1])}return{p,nx,ny,nz:nz2,b:[x0,y0,x1,y1]}}).filter(o=>Math.abs(o.nz)>1e-6);
const hid=q=>{for(const o of occ){if(q[0]<o.b[0]||q[0]>o.b[2]||q[1]<o.b[1]||q[1]>o.b[3])continue;let c=0;const p=o.p;for(let i=0,j=p.length-1;i<p.length;j=i++){if((p[i][1]>q[1])!=(p[j][1]>q[1])&&q[0]<(p[j][0]-p[i][0])*(q[1]-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c^=1}if(!c)continue;const zf=p[0][2]-(o.nx*(q[0]-p[0][0])+o.ny*(q[1]-p[0][1]))/o.nz;if(zf>q[2]+.5)return 1}return 0};
const spl=pp=>{let v='',w='',st=-1;for(let i=1;i<pp.length;i++){const a=pp[i-1],b=pp[i],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/6));for(let j=0;j<n;j++){const s0=j/n,s1=(j+1)/n,m=(s0+s1)/2,P0=[a[0]+(b[0]-a[0])*s0,a[1]+(b[1]-a[1])*s0],P1=[a[0]+(b[0]-a[0])*s1,a[1]+(b[1]-a[1])*s1],hh=hid([a[0]+(b[0]-a[0])*m,a[1]+(b[1]-a[1])*m,a[2]+(b[2]-a[2])*m]),seg=(hh===st?'':`M${f(P0[0])},${f(P0[1])}`)+`L${f(P1[0])},${f(P1[1])}`;if(hh)w+=seg;else v+=seg;st=hh}}return[v,w]};
const zst='fill="none" stroke="var(--zone)" stroke-width="1.3" stroke-dasharray="5 3" stroke-linejoin="round"';
{const ctr=p=>p.reduce((a,v)=>[a[0]+v[0],a[1]+v[1],a[2]+v[2]],[0,0,0]).map(v=>v/p.length),lp3=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t],vis=[];
const emit=(o,pp,dp)=>{if(pp.length!=4){if(!hid(ctr(pp)))vis.push({...o,pp});return}const sm=[...pp.map(p=>lp3(p,ctr(pp),.08)),ctr(pp)].map(hid),n=sm.filter(Boolean).length;if(n==0){vis.push({...o,pp});return}if(n==5)return;if(dp>=3){if(!sm[4])vis.push({...o,pp});return}const[a0,a1,a2,a3]=pp,m01=lp3(a0,a1,.5),m12=lp3(a1,a2,.5),m23=lp3(a2,a3,.5),m30=lp3(a3,a0,.5),mc=ctr(pp);for(const q of[[a0,m01,mc,m30],[m01,a1,m12,mc],[mc,m12,a2,m23],[m30,mc,m23,a3]])emit(o,q,dp+1)};
for(const o of zf)emit(o,o.pp,0);const zp=o=>`<path d="${P(o.pp)}Z"/>`,zg=a=>a.length?`<g fill="var(--zone)" stroke="var(--zone)" stroke-width=".8" stroke-linejoin="round" opacity=".15">${a.map(zp).join('')}</g>`:'';h+=zg(vis.filter(o=>o.zs&&o.bk))+zg(vis.filter(o=>o.zs&&!o.bk))+vis.filter(o=>!o.zs).sort((x,y)=>x.z-y.z).map(o=>`<path d="${P(o.pp)}Z" ${o.a} stroke-linejoin="round"/>`).join('')}
const zline=pp=>{const[v,w]=spl(pp);return(v?`<path d="${v}" ${zst}/>`:'')+(w?`<path d="${w}" ${zst} stroke-opacity=".22"/>`:'')};const vw=[-sy*cb,sb,cy*cb];for(const o of sc.Q.zcy||[]){const th=o.ax=='x'?Math.atan2(-vw[1],vw[2]):Math.atan2(-vw[0],vw[2]);for(const a of[th,th+Math.PI]){const u=o.r*Math.cos(a),w=o.r*Math.sin(a),pp=o.ax=='x'?[[o.a0,o.c[0]+u,o.c[1]+w],[o.a1,o.c[0]+u,o.c[1]+w]]:[[o.c[0]+u,o.a0,o.c[1]+w],[o.c[0]+u,o.a1,o.c[1]+w]];h+=zline(pp.map(Pj))}}
for(const l of sc.Q.zl||[])h+=zline(l.map(Pj));
for(const l of sc.L){const pp=l.p.map(Pj),vis=l.p.map((_,i)=>!l.n||R(l.n[i])[2]>0);if(l.t=='c'){h+=`<path class="c" d="${P(pp)}"/>`;continue}let dd='',dw='';for(let i=1;i<pp.length;i++){const[v,w]=spl([pp[i-1],pp[i]]);if(vis[i]&&vis[i-1]){dd+=v;dw+=w}else dw+=v+w}const bs='fill="none" stroke="var(--feat)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';if(dw)h+=`<path d="${dw}" ${bs} stroke-opacity=".2"/>`;if(dd)h+=`<path d="${dd}" ${bs}/>`;if(l.g)h+=OUT(pp,l.g.map((v,i)=>vis[i]?v:-1))}
if(sc.dial){const a=Pj(sc.dial.p),r=Math.min(18,H*.05),cyD=a[1]-58,na=(-90+sc.dial.v*k*2.2)*Math.PI/180;h+=`<path class="ln" style="stroke-width:2" d="M${f(a[0])},${f(a[1])}V${f(cyD+r)}"/><circle cx="${f(a[0])}" cy="${f(a[1])}" r="3" fill="var(--ink)"/><circle class="db" cx="${f(a[0])}" cy="${f(cyD)}" r="${f(r)}"/><path class="ln" style="stroke:var(--zone);stroke-width:2.4" d="M${f(a[0])},${f(cyD)}l${f(r*.8*Math.cos(na))},${f(r*.8*Math.sin(na))}"/>`}
if(sc.td3){const q=sc.td3,hz=t*K3/2,A=Pj(va(q.p,vm(q.n,-hz))),B=Pj(va(q.p,vm(q.n,hz))),c=Pj(q.p),e=Pj(va(q.p,q.n));let dx=e[0]-c[0],dy=e[1]-c[1];const L=Math.hypot(dx,dy);if(L>.15*k){dx/=L;dy/=L;const g=Math.atan2(dy,dx);h+=`<path class="ln" d="M${f(A[0]-dx*26)},${f(A[1]-dy*26)}L${f(A[0])},${f(A[1])}M${f(B[0]+dx*26)},${f(B[1]+dy*26)}L${f(B[0])},${f(B[1])}"/>`+hd(A[0],A[1],g)+hd(B[0],B[1],g+Math.PI)+`<text x="${f(B[0]+dx*40)}" y="${f(B[1]+dy*40+5)}" class="tz" text-anchor="middle">${q.l||'t'}</text>`}}
const near=(a,x,y,w,hh)=>[Math.max(x,Math.min(a[0],x+w)),Math.max(y,Math.min(a[1],y+hh))];
for(const dd of sc.da){const a=Pj(dd.p),x=Math.min(dd.at[0]*W,W-30),y=Math.min(dd.at[1]*H,H-30),b=near(a,x,y,26,26),g=Math.atan2(b[1]-a[1],b[0]-a[0]),px=-Math.sin(g)*8,py=Math.cos(g)*8;h+=`<path class="ld" d="M${f(b[0])},${f(b[1])}L${f(a[0])},${f(a[1])}"/><path class="ar" d="M${f(a[0]+px)},${f(a[1]+py)}L${f(a[0]-px)},${f(a[1]-py)}L${f(a[0]+12*Math.cos(g))},${f(a[1]+12*Math.sin(g))}Z"/><rect class="db" x="${f(x)}" y="${f(y)}" width="26" height="26"/><text x="${f(x+13)}" y="${f(y+19)}" text-anchor="middle" class="tb">${dd.L}</text>`}
s.setAttribute('viewBox',`0 0 ${W} ${H}`);s.innerHTML=h};
let mode='3';try{mode=localStorage.getItem('gdt-mode')||'3'}catch(e){}
const draw=()=>{if(mode=='3')draw3();else draw2()};
const setMode=m=>{mode=m;try{localStorage.setItem('gdt-mode',m)}catch(e){}$('#m2').setAttribute('aria-pressed',m=='2');$('#m3').setAttribute('aria-pressed',m=='3');$('#vh').hidden=m!='3';$('#vw').hidden=m!='3';$('#zm').hidden=m!='3';fig.classList.toggle('rot',m=='3');draw()};
{const pts=new Map();let last=null,pin=null;const loc=ev=>{const r=fig.getBoundingClientRect();return[ev.clientX-r.left,ev.clientY-r.top]};
const zoomAt=(cx,cy,fz)=>{if(!mv.k)draw3();const W=fig.clientWidth,H=fig.clientHeight,ox=W/2+mv.px,oy=H*.5+mv.py,nz=Math.max(.5,Math.min(6,mv.z*fz)),r=nz/mv.z;mv.px=cx-W/2-(cx-ox)*r;mv.py=cy-H*.5-(cy-oy)*r;mv.z=nz;draw3()};
const two=()=>{const[a,b]=[...pts.values()];return{d:Math.hypot(a[0]-b[0],a[1]-b[1]),m:[(a[0]+b[0])/2,(a[1]+b[1])/2]}};
fig.addEventListener('pointerdown',ev=>{if(mode!='3')return;fig.setPointerCapture(ev.pointerId);pts.set(ev.pointerId,loc(ev));last=loc(ev);if(pts.size==2)pin=two()});
fig.addEventListener('pointermove',ev=>{if(!pts.has(ev.pointerId))return;const p=loc(ev);pts.set(ev.pointerId,p);if(pts.size>=2){const n=two();if(pin){mv.px+=n.m[0]-pin.m[0];mv.py+=n.m[1]-pin.m[1];zoomAt(n.m[0],n.m[1],n.d/pin.d)}pin=n;return}if(!last)return;const dx=p[0]-last[0],dy=p[1]-last[1];last=p;if(ev.shiftKey||ev.buttons==2||ev.buttons==4){mv.px+=dx;mv.py+=dy}else{mv.y+=dx*.01;mv.b=Math.max(-1.5,Math.min(1.5,mv.b+dy*.01))}draw3()});
const up2=ev=>{pts.delete(ev.pointerId);pin=pts.size==2?two():null;last=pts.size==1?[...pts.values()][0]:null};fig.addEventListener('pointerup',up2);fig.addEventListener('pointercancel',up2);fig.addEventListener('contextmenu',ev=>{if(mode=='3')ev.preventDefault()});
fig.addEventListener('wheel',ev=>{if(mode!='3')return;ev.preventDefault();const p=loc(ev);zoomAt(p[0],p[1],Math.exp(-ev.deltaY*.0015))},{passive:false});
fig.addEventListener('dblclick',()=>{if(mode=='3'){mv.k='';draw3()}});
$('#zi').addEventListener('click',()=>zoomAt(fig.clientWidth/2,fig.clientHeight/2,1.3));$('#zo').addEventListener('click',()=>zoomAt(fig.clientWidth/2,fig.clientHeight/2,1/1.3))}
$('#vw').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||mode!='3')return;if(!mv.k)draw3();const v=b.dataset.v;if(v=='iso'){mv.k='';draw3();return}const V={fr:[0,0],sd:[-Math.PI/2,0],tp:[0,Math.PI/2-.001]}[v];mv.y=V[0];mv.b=V[1];draw3()});
$('#m2').addEventListener('click',()=>setMode('2'));$('#m3').addEventListener('click',()=>setMode('3'));

const pin=()=>ol('M80,110H300V150H80Z')+cl('M66,130H314')+dV(330,110,150,'φ10');
const arcP='M70,190V150A150,150 0 0,1 310,150V190Z';
const shaft=()=>ol('M50,110H110V170H50Z')+ol('M110,80H270V200H110Z')+ol('M270,110H330V170H270Z')+cl('M38,140H342')+`<path class="ld" style="stroke-width:.8" d="M80,110V170M300,110V170"/>`+hd(80,110,-Math.PI/2)+hd(300,110,-Math.PI/2)+dat(80,170,0,'A')+dat(300,170,0,'B');
const D2={
straight:()=>pin()+fcf(150,40,'straight','0.02',[])+lead([150,52],[120,52],[120,110]),
flat:()=>ol('M70,120H310V170H70Z')+fcf(170,50,'flat','0.05',[])+lead([170,62],[130,62],[130,120]),
round:()=>ol('M220,95H350V175H220Z')+cl('M210,135H360')+ol(circ(110,135,50))+cl('M50,135H170M110,75V195')+fcf(185,48,'round','0.01',[])+lead([185,60],[145.4,99.6]),
cyl:()=>pin()+fcf(150,40,'cyl','0.01',[])+lead([150,52],[120,52],[120,110]),
lprof:()=>ol(arcP)+dH(70,310,215,'120',1)+ex2(70,190,70,222)+ex2(310,190,310,222)+ted(300,70,'R150')+lead([284,82],[270,113.1])+fcf(230,30,'lprof','0.1',[])+lead([230,42],[150,42],[150,95.4]),
sprof:()=>ol(arcP)+ted(300,70,'R150')+lead([284,82],[270,113.1])+fcf(230,30,'sprof','0.1',['A'])+lead([230,42],[150,42],[150,95.4])+dat(130,190,0,'A'),
para:()=>ol('M70,100H310V170H70Z')+fcf(180,40,'para','0.02',['A'])+lead([180,52],[150,52],[150,100])+dat(130,170,0,'A'),
perp:()=>ol('M60,190H320V160H230V60H200V160H60Z')+fcf(60,88,'perp','0.03',['A'])+lead([60+fw('0.03',['A']),100],[200,100])+dat(110,190,0,'A'),
angle:()=>ol('M60,190H320V56L140,160H60Z')+ex2(140,160,235,160)+`<path class="ld" style="stroke-width:.8" d="M210,160A70,70 0 0,0 200.6,125"/>`+ted(232,140,'30°')+fcf(56,32,'angle','0.05',['A'])+lead([56+fw('0.05',['A']),44],[200,44],[230,108])+dat(100,190,0,'A'),
pos:()=>ol('M64,40H289V190H64Z')+`<circle cx="214" cy="96" r="22.5" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/>`+cl('M188,96H240M214,70V122')+ex2(64,40,64,16)+ex2(214,70,214,16)+dH(64,214,22,'40',1)+ex2(240,96,316,96)+ex2(289,190,316,190)+dV(310,96,190,'25',1)+lb(262,30,'φ12')+fcf(262,36,'pos','φ0.1',['A','B'])+lead([262,48],[229.9,80.1])+dat(64,140,90,'A')+dat(130,190,0,'B'),
coax:()=>ol('M60,80H180V200H60Z')+ol('M180,110H330V170H180Z')+cl('M48,140H342')+`<path class="ld" style="stroke-width:.8" d="M110,80V200M280,110V170"/>`+hd(110,80,-Math.PI/2)+lb(116,128,'φ40')+dat(110,200,0,'A')+hd(280,170,Math.PI/2)+lb(286,150,'φ24')+fcf(230,40,'coax','φ0.02',['A'])+lead([280,64],[280,110]),
sym:()=>ol('M80,200H320V80H230V140H170V80H80Z')+cl('M200,40V215')+ex2(80,200,80,232)+ex2(320,200,320,232)+`<path class="ld" style="stroke-width:.8" d="M80,225H320"/>`+hd(80,225,Math.PI)+lb(200,219,'40','','middle')+dat(320,225,-90,'A')+ex2(170,80,170,52)+ex2(230,80,230,52)+`<path class="ld" style="stroke-width:.8" d="M160,60H230"/>`+hd(170,60,0)+hd(230,60,0)+lb(212,54,'12','','middle')+fcf(60,48,'sym','0.05',['A']),
crun:()=>shaft()+fcf(170,24,'crun','0.02',['A-B'])+lead([170,36],[150,36],[150,80]),
trun:()=>shaft()+fcf(170,24,'trun','0.03',['A-B'])+lead([170,36],[150,36],[150,80])
};
const NT={straight:'外形線に矢印を直角に当てると、その面の母線が対象。寸法線の延長に当てて φ を付けると軸線の真直度になります。',flat:'面の外形線（または延長線）に矢印を当てます。データムの欄は書きません。',round:'円筒の外形線か、端面図の円に半径方向から矢印を当てます。データムなし。',cyl:'円筒の外形線に矢印を当てます。円筒面全体が対象で、データムなし。',lprof:'形は枠で囲んだ理論的に正確な寸法（TED）で決め、輪郭線に矢印を当てます。',sprof:'線の輪郭度と同じくTEDで形を決めます。データム A を付けたので、形に加えて底面に対する位置と向きも規制されます。',para:'基準にする面にデータム記号（黒い三角）を付け、記入枠の3つ目の欄にその文字を書きます。',perp:'規制したい壁の面に矢印を当て、取付け面をデータムにします。',angle:'角度は枠で囲んだTED（30°）で示し、±公差は付けません。',pos:'穴の寸法（φ12）の下に記入枠を置きます。位置は枠で囲んだTEDで示し、公差値に φ を付けます。',coax:'寸法線の延長上に矢印やデータム記号を当てると、面ではなく軸線が対象になります。',sym:'溝幅の寸法線に記入枠をつなぐと、溝の中心平面が対象になります。データムも外側幅の寸法線に付けます。',crun:'2か所の軸受部をデータム A・B とし、2つでつくる共通の軸線を「A-B」と書きます。',trun:'円周振れと同じ書き方で、記号だけが全振れになります。'};
/* 3D */
const ring=(x,r)=>{const p=[],n=[];for(let i=0;i<=60;i++){const a=T*i/60;p.push([x,r*Math.cos(a),r*Math.sin(a)]);n.push([0,Math.cos(a),Math.sin(a)])}return{p,n}};
const ya=x=>6+10*Math.sin(Math.PI*x/40),yd=x=>10*Math.PI/40*Math.cos(Math.PI*x/40);
const arcPr=()=>{const p=[[0,0],[40,0]];for(let i=0;i<=24;i++){const x=40-40*i/24;p.push([x,ya(x)])}return p};
const soft=[];for(let i=2;i<26;i++)soft.push(i);
const crv=z=>{const p=[],n=[];for(let i=0;i<=40;i++){const x=i,d=yd(x),L=Math.hypot(d,1);p.push([x,ya(x),z]);n.push([-d/L,1/L,0])}return{p,n}};
const shaft3=h=>cx3(0,10,6).concat(cx3(10,40,10,h),cx3(40,50,6));
const fr=(id,v,ds,p,at)=>({id,v,ds,p,at});
const M3={
straight:()=>({F:cx3(0,40,5),L:[{p:[[0,5,0],[40,5,0]],n:[[0,1,0],[0,1,0]]}],fr:[fr('straight','0.02',[],[24,5,0],[.06,.08])],da:[]}),
flat:()=>({F:pr(rect(40,8),0,25,{hl:[2]}),fr:[fr('flat','0.05',[],[26,8,12],[.06,.08])],da:[]}),
round:()=>({F:cx3(0,40,5),L:[ring(20,5)],fr:[fr('round','0.01',[],[20,5,0],[.06,.08])],da:[]}),
cyl:()=>({F:cx3(0,40,5,1),fr:[fr('cyl','0.01',[],[28,5,0],[.06,.08])],da:[]}),
lprof:()=>({F:pr(arcPr(),0,20,{soft}),L:[crv(10)],fr:[fr('lprof','0.1',[],[24,ya(24),10],[.06,.08])],da:[]}),
sprof:()=>({F:pr(arcPr(),0,20,{soft,hl:soft}),fr:[fr('sprof','0.1',['A'],[24,ya(24),12],[.06,.08])],da:[{p:[22,0,20],at:[.5,.84],L:'A'}]}),
para:()=>({F:pr(rect(40,12),0,25,{hl:[2]}),fr:[fr('para','0.02',['A'],[28,12,12],[.06,.08])],da:[{p:[12,0,25],at:[.3,.84],L:'A'}]}),
perp:()=>({y:.6,F:pr([[0,0],[40,0],[40,6],[32,6],[32,26],[26,26],[26,6],[0,6]],0,25,{hl:[5]}),fr:[fr('perp','0.03',['A'],[26,18,14],[.04,.1])],da:[{p:[30,0,25],at:[.62,.86],L:'A'}]}),
angle:()=>({F:pr([[0,0],[40,0],[40,24.48],[8,6],[0,6]],0,20,{hl:[2]}),fr:[fr('angle','0.05',['A'],[24,15.24,10],[.06,.08])],da:[{p:[20,0,20],at:[.5,.86],L:'A'}]}),
pos:()=>({y:.6,F:pr(rect(60,8),0,40),Hs:[{x:40,z:15,r:6,y0:0,y1:8}],fr:[fr('pos','φ0.1',['A','B'],[40,8,21],[.5,.06])],da:[{p:[0,4,20],at:[.06,.62],L:'A'},{p:[30,4,40],at:[.42,.86],L:'B'}]}),
coax:()=>({F:cx3(0,25,10).concat(cx3(25,50,6,1)),fr:[fr('coax','φ0.02',['A'],[40,6,0],[.5,.06])],da:[{p:[12,5,8.66],at:[.18,.84],L:'A'}]}),
sym:()=>({F:pr([[0,0],[40,0],[40,20],[26,20],[26,10],[14,10],[14,20],[0,20]],0,25,{hl:[3,5]}),fr:[fr('sym','0.05',['A'],[14,16,25],[.04,.08])],da:[{p:[40,10,12],at:[.86,.5],L:'A'}]}),
crun:()=>({F:shaft3(0),L:[ring(25,10)],fr:[fr('crun','0.02',['A-B'],[25,10,0],[.3,.06])],da:[{p:[5,3,5.2],at:[.08,.84],L:'A'},{p:[45,3,5.2],at:[.84,.84],L:'B'}]}),
trun:()=>({F:shaft3(1),fr:[fr('trun','0.03',['A-B'],[30,10,0],[.3,.06])],da:[{p:[5,3,5.2],at:[.08,.84],L:'A'},{p:[45,3,5.2],at:[.84,.84],L:'B'}]})
};
let vy=-.6,vp=.45,mc=null,mk='';
const r3=()=>{const sv3=$('#d3'),bx=$('#f3'),W=bx.clientWidth,H=bx.clientHeight;if(!W)return;if(mk!=cur){mc=M3[cur]();mk=cur;vy=mc.y??-.6;vp=.45;let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(const fc of mc.F)for(const q of fc.p)for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],q[i]);hi[i]=Math.max(hi[i],q[i])}mc.c=lo.map((v,i)=>(v+hi[i])/2);mc.r=Math.hypot(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])/2}
const cy=Math.cos(vy),sy=Math.sin(vy),cb=Math.cos(vp),sb=Math.sin(vp),sc=Math.min(W*.4,H*.38)/mc.r,ox=W/2,oy=H*.52;
const R=v=>{const x1=v[0]*cy+v[2]*sy,z1=-v[0]*sy+v[2]*cy;return[x1,v[1]*cb-z1*sb,v[1]*sb+z1*cb]};
const Pj=q=>{const r=R([q[0]-mc.c[0],q[1]-mc.c[1],q[2]-mc.c[2]]);return[ox+r[0]*sc,oy-r[1]*sc,r[2]]};
const Ld=[-.35,.75,.56];const col=(h,d)=>{const k=.6+.4*Math.max(0,d),b=h?[232,92,58]:[196,203,212];return`rgb(${b.map(v=>Math.round(v*k)).join(',')})`};
const fs=[];for(const fc of mc.F){const n=R(fc.n);if(n[2]<=1e-4)continue;const pp=fc.p.map(Pj);fs.push({pp,z:pp.reduce((a,q)=>a+q[2],0)/pp.length,c:col(fc.h,n[0]*Ld[0]+n[1]*Ld[1]+n[2]*Ld[2]),e:fc.e})}
fs.sort((a,b)=>a.z-b.z);let s=fs.map(o=>`<path d="${P(o.pp)}Z" fill="${o.c}" ${o.e?'stroke="var(--ink)" stroke-opacity=".6" stroke-width="1"':`stroke="${o.c}" stroke-width=".8"`} stroke-linejoin="round"/>`).join('');
for(const h of mc.Hs||[]){const tp=[],w=[];for(let i=0;i<48;i++){const a=T*i/48;tp.push(Pj([h.x+h.r*Math.cos(a),h.y1,h.z+h.r*Math.sin(a)]))}
for(let i=0;i<48;i++){const a=T*i/48,b=T*(i+1)/48,m=(a+b)/2,n=R([-Math.cos(m),0,-Math.sin(m)]);if(n[2]<=0)continue;const q=[[a,h.y1],[b,h.y1],[b,h.y0],[a,h.y0]].map(([t,y])=>Pj([h.x+h.r*Math.cos(t),y,h.z+h.r*Math.sin(t)]));w.push({q,z:q.reduce((s2,v)=>s2+v[2],0)/4,c:col(1,n[0]*Ld[0]+n[1]*Ld[1]+n[2]*Ld[2])})}
w.sort((a,b)=>a.z-b.z);s+=`<clipPath id="hc"><path d="${P(tp)}Z"/></clipPath><g clip-path="url(#hc)"><path d="${P(tp)}Z" fill="var(--bg)"/>${w.map(o=>`<path d="${P(o.q)}Z" fill="${o.c}" stroke="${o.c}" stroke-width=".8"/>`).join('')}</g><path d="${P(tp)}Z" fill="none" stroke="var(--ink)" stroke-opacity=".7"/>`}
for(const l of mc.L||[]){let d='';for(let i=1;i<l.p.length;i++){if(R(l.n[i])[2]>0&&R(l.n[i-1])[2]>0){const a=Pj(l.p[i-1]),b=Pj(l.p[i]);d+=`M${f(a[0])},${f(a[1])}L${f(b[0])},${f(b[1])}`}}if(d)s+=`<path d="${d}" fill="none" stroke="var(--zone)" stroke-width="4" stroke-linecap="round"/>`}
const near=(a,x,y,w,h)=>[Math.max(x,Math.min(a[0],x+w)),Math.max(y,Math.min(a[1],y+h))];
for(const d of mc.da){const a=Pj(d.p),x=d.at[0]*W,y=d.at[1]*H,b=near(a,x,y,26,26),g=Math.atan2(b[1]-a[1],b[0]-a[0]),px=-Math.sin(g)*8,py=Math.cos(g)*8;
s+=`<path class="ld" d="M${f(b[0])},${f(b[1])}L${f(a[0])},${f(a[1])}"/><path class="ar" d="M${f(a[0]+px)},${f(a[1]+py)}L${f(a[0]-px)},${f(a[1]-py)}L${f(a[0]+12*Math.cos(g))},${f(a[1]+12*Math.sin(g))}Z"/><rect class="db" x="${f(x)}" y="${f(y)}" width="26" height="26"/><text x="${f(x+13)}" y="${f(y+19)}" text-anchor="middle" class="tb">${d.L}</text>`}
for(const q of mc.fr){const a=Pj(q.p),x=Math.min(q.at[0]*W,W-fw(q.v,q.ds)-6),y=q.at[1]*H,b=near(a,x,y,fw(q.v,q.ds),24);s+=lead(b,a)+fcf(x,y,q.id,q.v,q.ds)}
sv3.setAttribute('viewBox',`0 0 ${W} ${H}`);sv3.innerHTML=s};
const dwg=()=>{$('#d2').innerHTML=D2[cur]();$('#dn').textContent=NT[cur];mk='';r3()};
{const bx=$('#f3');let dr=null;bx.addEventListener('pointerdown',e=>{dr=[e.clientX,e.clientY];bx.setPointerCapture(e.pointerId)});bx.addEventListener('pointermove',e=>{if(!dr)return;vy+=(e.clientX-dr[0])*.01;vp=Math.max(.05,Math.min(1.25,vp+(e.clientY-dr[1])*.01));dr=[e.clientX,e.clientY];r3()});bx.addEventListener('pointerup',()=>dr=null);bx.addEventListener('pointercancel',()=>dr=null);bx.addEventListener('dblclick',()=>{mk='';r3()});const ro3=new ResizeObserver(r3);ro3.observe(bx)}

const panel=()=>{const c=C.find(x=>x.id==cur),t=+tt.value,e=+ee.value,ok=e<=t+1e-9;
document.querySelectorAll('.k').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id==cur));
$('#cat').textContent=c.cat+(c.dat.length?'（データムあり）':'（データムなし）');$('#nm').textContent=c.nm;
$('#fr').innerHTML=`<span>${sv(c.id)}</span><span>${c.phi?'φ':''}${t.toFixed(2)}</span>`+c.dat.map(x=>`<span>${x}</span>`).join('');
$('#to').textContent=t.toFixed(2)+' mm';$('#eo').textContent=e.toFixed(3)+' mm';$('#el').firstChild.nodeValue=c.err+' ';
const v=$('#ver');v.className='ver '+(ok?'ok':'ng');v.innerHTML=(ok?'合格：公差域の中に収まっている':'不合格：公差域からはみ出している')+`<span>誤差 ${e.toFixed(3)} ${ok?'≤':'>'} 公差 ${t.toFixed(2)} mm</span>`;
$('#ex').innerHTML=[['規制するもの',c.what],['公差域',c.zone],['データム',c.ds],['よく使う場所',c.use],['ポイント',c.tip]].map(r=>`<div><h4>${r[0]}</h4><p>${r[1]}</p></div>`).join('');draw();dwg()};
$('#pick').addEventListener('click',ev=>{const b=ev.target.closest('.k');if(!b)return;cur=b.dataset.id;try{localStorage.setItem('gdt-cur',cur)}catch(e){}panel()});
tt.addEventListener('input',panel);ee.addEventListener('input',panel);
$('#pOk').addEventListener('click',()=>{tt.value=.1;ee.value=.06;panel()});
$('#pNg').addEventListener('click',()=>{tt.value=.06;ee.value=.12;panel()});
const ro=new ResizeObserver(draw);ro.observe(fig);
const rm=matchMedia('(prefers-reduced-motion: reduce)');if(rm.matches)phi=.9;
const loop=()=>{if(!rm.matches&&(cur=='crun'||cur=='trun')){phi+=.025;draw()}requestAnimationFrame(loop)};
/* parts examples */
setMode(mode);panel();requestAnimationFrame(loop);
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

/* ---------- TED: ±寸法と位置度の公差域の比較 ---------- */
{
const tsv=$('#tsv'),tx=$('#tdx'),ty=$('#tdy');let tm=1;
const ZX=425,ZY=150,ZH=90,ZK=420,TV=.2;
const sg=v=>(v>0?'+':v<0?'−':'±')+Math.abs(v).toFixed(3);
const tdraw=()=>{const dx=+tx.value,dy=+ty.value;
let s=ol('M60,60H240V180H60Z')+`<circle cx="180" cy="105" r="18" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/>`+cl('M152,105H208M180,77V133');
s+=ex2(60,184,60,218)+ex2(180,127,180,218)+ex2(244,180,274,180)+ex2(202,105,274,105);
s+=dH(60,180,212,tm?'40':'40±0.1',tm)+dV(268,105,180,tm?'25':'25±0.1',tm);
if(tm)s+=fcf(120,20,'pos','φ0.2',['A','B'])+`<path class="ld" d="M180,44V87"/>`+hd(180,87,Math.PI/2)+dat(210,180,0,'A')+dat(60,80,90,'B');
else s+=lb(150,40,'φ12','','middle')+lead([150,46],[171.8,89]);
/* 拡大図 */
const sq=.1*ZK,cr=TV/2*ZK,hx=ZX+dx*ZK,hy=ZY-dy*ZK;
s+=`<rect x="${ZX-ZH}" y="${ZY-ZH}" width="${2*ZH}" height="${2*ZH}" fill="var(--bg)" stroke="var(--rule)" stroke-width="1.2"/>`;
const zs=`<rect x="${f(ZX-sq)}" y="${f(ZY-sq)}" width="${f(2*sq)}" height="${f(2*sq)}" ${tm?'fill="none" stroke="var(--ink)" stroke-width="1" stroke-dasharray="4 3"':'class="z"'}/>`,zc=`<circle cx="${ZX}" cy="${ZY}" r="${f(cr)}" ${tm?'class="z"':'fill="none" stroke="var(--ink)" stroke-width="1" stroke-dasharray="4 3"'}/>`;
s+=tm?zs+zc:zc+zs;
s+=cl(`M${ZX-ZH},${ZY}H${ZX+ZH}M${ZX},${ZY-ZH}V${ZY+ZH}`);
s+=`<path d="M${ZX},${ZY}L${f(hx)},${f(hy)}" stroke="var(--feat)" stroke-width="1.5"/><circle cx="${f(hx)}" cy="${f(hy)}" r="6" fill="var(--feat)" stroke="#fff" stroke-width="1.5" style="cursor:grab"/>`;
s+=lb(ZX,ZY-ZH-10,'穴の中心のまわりを拡大','','middle')+lb(ZX,ZY+ZH+22,tm?'円：φ0.2':'四角：±0.1','tz','middle');
tsv.innerHTML=s;
const okS=Math.abs(dx)<=.1+1e-9&&Math.abs(dy)<=.1+1e-9,pv=2*Math.hypot(dx,dy),okT=pv<=TV+1e-9,ok=tm?okT:okS,v=$('#tver');
v.className='ver '+(ok?'ok':'ng');
const lS=`± 寸法（±0.1 の四角）：${okS?'合格':'不合格'}`,lT=`TED と位置度（φ0.2 の円）：位置度 φ${pv.toFixed(3)} で${okT?'合格':'不合格'}`;
v.innerHTML=(tm?lT:lS)+`<span>同じ穴をもう一方で指示すると → ${tm?lS:lT}</span>`;
$('#tdxo').textContent=sg(dx)+' mm';$('#tdyo').textContent=sg(dy)+' mm'};
const tset=m=>{tm=m;document.querySelectorAll('#tmode button').forEach((b,i)=>b.setAttribute('aria-pressed',i==m));$('#ttx').textContent=m?'40 と 25 を枠で囲んだ TED にすると、この2つは公差のない「真位置」を表します。ずれの許し方は記入枠の φ0.2 だけで決まり、公差域は真位置を中心にした円になります。どの向きにずれても、中心から 0.1 mm までが合格です。':'40±0.1 と 25±0.1 のように ± 寸法で位置を決めると、左右と上下を別々に判定するので、公差域は四角になります。真横には 0.1 mm しかずれられないのに、斜めの角の向きには 0.14 mm までずれても合格になります。'};
$('#tmode').addEventListener('click',e=>{const b=e.target.closest('button');if(b){tset(+b.dataset.m);tdraw()}});
tx.addEventListener('input',tdraw);ty.addEventListener('input',tdraw);
{let dr=0;const mv=e=>{const p=tsv.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(tsv.getScreenCTM().inverse());const r=v=>Math.max(-.15,Math.min(.15,Math.round(v/.005)*.005));tx.value=r((q.x-ZX)/ZK);ty.value=r((ZY-q.y)/ZK);tdraw()};
tsv.addEventListener('pointerdown',e=>{const p=tsv.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(tsv.getScreenCTM().inverse());if(Math.abs(q.x-ZX)>ZH||Math.abs(q.y-ZY)>ZH)return;dr=1;tsv.setPointerCapture(e.pointerId);mv(e)});
tsv.addEventListener('pointermove',e=>{if(dr)mv(e)});tsv.addEventListener('pointerup',()=>dr=0);tsv.addEventListener('pointercancel',()=>dr=0)}
tset(1);tdraw();
}

/* ---------- 公差の組み合わせ: 面の輪郭度・平行度・平面度を1つの面に重ねる ---------- */
{
const sv2=$('#csv2'),of=$('#cof'),tl=$('#ctl'),wv=$('#cwv');
const X0=40,X1=420,Y0=195,YB=300,K=480,NS=120,TP=.2,TA=.1,TF=.04;
const wr=u=>Math.sin(T*1.4*u+.3)*.6+Math.sin(T*3.6*u+1.2)*.4;let wlo=1e9,whi=-1e9;for(let i=0;i<=NS;i++){const v=wr(i/NS);wlo=Math.min(wlo,v);whi=Math.max(whi,v)}
const w=u=>(wr(u)-(wlo+whi)/2)/(whi-wlo);
const mm2=v=>(v>0?'+':v<0?'−':'±')+Math.abs(v).toFixed(3)+' mm';
const cdraw=()=>{const o=+of.value,t=+tl.value,a=+wv.value,U=[],D=[];for(let i=0;i<=NS;i++){const u=i/NS;U.push(u);D.push(o+t*(u-.5)+a*w(u))}
const mx=Math.max(...D),mn=Math.min(...D),vP=2*Math.max(Math.abs(mx),Math.abs(mn)),vA=mx-mn;
let vF=1e9,bs=0,bc=0;for(let k=-300;k<=300;k++){const s=k/1000;let h=-1e9,l=1e9;for(let i=0;i<=NS;i++){const r=D[i]-s*(U[i]-.5);h=Math.max(h,r);l=Math.min(l,r)}if(h-l<vF){vF=h-l;bs=s;bc=(h+l)/2}}
const px=u=>X0+(X1-X0)*u,py=d=>Y0-d*K,pts=U.map((u,i)=>[px(u),py(D[i])]);
let s=`<path d="${P([[X0,YB],[X1,YB],...pts.slice().reverse()])}Z" class="p"/>`;
const nP=vP>TP+1e-9,nA=vA>TA+1e-9,nF=vF>TF+1e-9;s+=`<path class="z" d="M${X0-24},${f(py(TP/2))}H${X1+24}V${f(py(-TP/2))}H${X0-24}Z"${nP?' style="stroke-width:3"':''}/>`;
const am=(mx+mn)/2;s+=`<path d="M${X0-12},${f(py(am+TA/2))}H${X1+12}V${f(py(am-TA/2))}H${X0-12}Z" fill="var(--c2)" fill-opacity=".14" stroke="var(--c2)" stroke-width="${nA?3:1.6}" stroke-dasharray="6 3"/>`;
const fp=e=>[[X0-3,py(bc-bs*.5+e)],[X1+3,py(bc+bs*.5+e)]],fa=fp(TF/2),fb=fp(-TF/2);s+=`<path d="${P([...fa,...fb.reverse()])}Z" fill="var(--c3)" fill-opacity=".22" stroke="none"/><path d="${P(fa)}${P(fp(-TF/2))}" stroke="var(--c3)" stroke-width="${nF?3.2:1.8}" stroke-dasharray="6 3" fill="none"/>`;
s+=`<path class="a" d="${P(pts)}"/>`+OUT(pts,D.map((d,i)=>Math.max(Math.abs(d)-TP/2,Math.abs(d-am)-TA/2,Math.abs(d-(bc+bs*(U[i]-.5)))-TF/2)));
/* 図面の指示 */
const CF=[['sprof','0.2',['A'],'var(--zone)'],['para','0.1',['A'],'var(--c2)'],['flat','0.04',[],'var(--c3)']];CF.forEach((q,i)=>{const y=10+24*i,w2=fw(q[1],q[2]);s+=fcf(300,y,q[0],q[1],q[2])+`<rect x="300" y="${y}" width="${w2}" height="24" fill="${q[3]}" fill-opacity=".16" pointer-events="none"/><rect x="289" y="${y}" width="8" height="24" fill="${q[3]}"/>`});s+=lead([350,82],[350,py(D[Math.round(NS*(350-X0)/(X1-X0))])]);
s+=ex2(X1+4,Y0,500,Y0)+ex2(X1+4,YB,500,YB)+dV(494,Y0,YB,'20',1)+dat(220,YB,0,'A');
sv2.innerHTML=s;
const row=(id,v,ds,val,lim,c)=>{const ok=val<=lim+1e-9;return`<div class="cr" style="--cc:${c}"><span class="frame">${sv(id)}<span>${v}</span>${ds.map(d=>`<span>${d}</span>`).join('')}</span><span>${val.toFixed(3)} mm<small>　公差 ${lim}</small></span><span class="bd ${ok?'ok':'ng'}">${ok?'合格':'不合格'}</span></div>`};
$('#crs').innerHTML=row('sprof','0.2',['A'],vP,TP,'var(--zone)')+row('para','0.1',['A'],vA,TA,'var(--c2)')+row('flat','0.04',[],vF,TF,'var(--c3)');
$('#cofo').textContent=mm2(o);$('#ctlo').textContent=t.toFixed(3)+' mm';$('#cwvo').textContent=a.toFixed(3)+' mm'};
[of,tl,wv].forEach(e=>e.addEventListener('input',cdraw));
$('#cpre').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.p.split(',');of.value=v[0];tl.value=v[1];wv.value=v[2];cdraw()});
cdraw();
}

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
