/* 幾何公差ビジュアル図鑑  © 2026 Kazuki Suzawa. All rights reserved. */
/* 部品で見る図面の指示例 */
const tg=(F,g)=>{for(const q of F)q.g=g;return F};
const hcY=(x,z,y,r)=>{const p=[];for(let i=0;i<36;i++){const a=T*i/36;p.push([x+r*Math.cos(a),y,z+r*Math.sin(a)])}return p};
const cy3=(y0,y1,r,cx,cz,top=1,bot=1)=>{const F=[],N=40,t=[],b=[];for(let i=0;i<N;i++){const a=T*i/N,c=T*(i+1)/N,m=(a+c)/2,P1=(q,y)=>[cx+r*Math.cos(q),y,cz+r*Math.sin(q)];F.push({p:[P1(a,y0),P1(c,y0),P1(c,y1),P1(a,y1)],n:[Math.cos(m),0,Math.sin(m)],e:0});t.push(P1(a,y1));b.push(P1(a,y0))}if(top)F.push({p:t,n:[0,1,0],e:1});if(bot)F.push({p:b,n:[0,-1,0],e:1});return F};
const ccl=(c,r,n=36)=>{const p=[];for(let i=0;i<n;i++){const a=T*i/n;p.push(c(a,r))}return p};
const B2=(i,x,y,id,v,ds,sel,rt)=>{const w=fw(v,ds),bx=rt?x+w+14:x-14;return(i==sel?`<rect x="${f(x-5)}" y="${f(y-5)}" width="${f(w+10)}" height="34" rx="4" fill="var(--zone)" fill-opacity=".18" stroke="var(--zone)" stroke-width="2"/>`:'')+fcf(x,y,id,v,ds)+`<circle cx="${f(bx)}" cy="${f(y+12)}" r="10" fill="${i==sel?'var(--zone)':'var(--bg)'}" stroke="${i==sel?'var(--zone)':'var(--ink)'}" stroke-width="1.3"/><text x="${f(bx)}" y="${f(y+17)}" text-anchor="middle" style="font-size:13px;font-weight:700;stroke:none;fill:${i==sel?'#fff':'var(--ink)'}">${i+1}</text>`};
const hdn=d=>`<path d="${d}" fill="none" stroke="var(--ink)" stroke-width="1" stroke-dasharray="4 3"/>`;
const vl=(t,x,y,a='start')=>`<text x="${x}" y="${y}" text-anchor="${a}" style="font-size:13px;fill:var(--mute);stroke:none">${t}</text>`;
const PT=[
{id:'shaft',nm:'段付きシャフト',lead:'モーターの回転軸。左右2か所の軸受部をデータム A・B とし、2つでつくる共通の軸線（A-B）を基準に、回転のぶれとキー溝の位置を指示します。',vb:'0 0 790 330',
build:()=>{const F=[...tg(cx3(0,14,6),0),...tg(cx3(14,50,9),1),...tg(cx3(50,64,6),-1)];for(const q of F){if(q.g==1&&q.n[0]>.9)q.g=2;if(q.g==0&&q.n[0]!=0)q.g=-1}const yk=9;return{F,K:[{o:[[24,yk,-2.5],[40,yk,-2.5],[40,yk,2.5],[24,yk,2.5]],dv:[0,6-yk,0],g:3}],L:[[[-4,0,0],[68,0,0]]],da:[{p:[7,3,5.2],at:[.04,.82],L:'A'},{p:[57,3,5.2],at:[.88,.82],L:'B'}]}},
calls:[
{id:'cyl',v:'0.005',ds:[],p:[7,6,0],at:[.03,.05],t:'円筒度 0.005（左の軸受部）',x:'軸受がはまる面です。真円度・真直度・テーパをまとめて抑え、軸受のガタや片当たりを防ぎます。データムにする面なので、形そのものを厳しく管理します。'},
{id:'crun',v:'0.02',ds:['A-B'],p:[20,7.8,4.5],at:[.36,.05],t:'円周振れ 0.02 A-B（中央の太い部分）',x:'2つの軸受部で支えて回したときの外周のぶれです。ここに歯車やプーリが付くので、回転したときの振れを直接規制します。'},
{id:'crun',v:'0.02',ds:['A-B'],p:[50,7.5,4],at:[.66,.05],t:'円周振れ 0.02 A-B（右の肩の端面）',x:'端面に矢印を当てると、軸方向の振れになります。軸受やスペーサを突き当てる面なので、倒れていると組み付けた部品が傾きます。'},
{id:'sym',v:'0.03',ds:['A-B'],p:[32,8.7,0],at:[.5,.88],t:'対称度 0.03 A-B（キー溝、断面 A–A）',x:'キー溝の中心が軸の中心からずれると、相手側（歯車のボス）のキー溝と合わなくなります。溝幅の寸法線に記入枠をつなぐと、溝の中心平面が対象になります。'}],
d2:sel=>{const X=x=>100+6*x;return ol('M100,134H184V206H100Z')+ol('M184,116H244V134H340V116H400V224H184Z')+ol('M400,134H484V206H400Z')+cl('M84,170H500')+
`<path class="ld" style="stroke-width:.8" d="M142,134V206M442,134V206"/>`+hd(142,134,-Math.PI/2)+hd(442,134,-Math.PI/2)+lb(148,162,'φ12')+lb(448,162,'φ12')+dat(142,206,0,'A')+dat(442,206,0,'B')+lb(200,110,'φ18')+
`<path d="M292,92V104M292,236V248" stroke="var(--ink)" stroke-width="3"/>`+lb(298,100,'A')+lb(298,250,'A')+
ol('M546,200A54,54 0 1,0 654,200A54,54 0 1,0 546,200Z').replace('Z"/>','"/>')+`<path d="M585,147.6V164H615V147.6" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/>`+cl('M532,200H668M600,132V268')+vl('断面 A–A',600,292,'middle')+
ex2(585,146,585,122)+ex2(615,146,615,122)+`<path class="ld" style="stroke-width:.8" d="M575,128H640"/>`+hd(585,128,0)+hd(615,128,Math.PI)+lb(600,122,'5','','middle')+
B2(0,40,60,'cyl','0.005',[],sel)+lead([110,84],[110,134])+B2(1,190,40,'crun','0.02',['A-B'],sel)+lead([305,52],[372,52],[372,116])+B2(2,430,30,'crun','0.02',['A-B'],sel)+lead([440,54],[440,125],[400,125])+B2(3,640,116,'sym','0.03',['A-B'],sel,1)}},
{id:'bracket',nm:'L字ブラケット',lead:'モーターを機械に取り付ける金具。底面を第1データム A とし、立ち壁の外面 B、奥の側面 C で位置を決めます。',vb:'0 0 760 540',
build:()=>{const F=pr([[0,0],[60,0],[60,6],[6,6],[6,46],[0,46]],0,40);const gm=[0,-1,-1,1,-1,-1];F.forEach((q,i)=>q.g=i<2?-1:gm[i-2]);const hc=(x,z,y)=>ccl((a,r)=>[x+r*Math.cos(a),y,z+r*Math.sin(a)],3.5),wc=(x)=>ccl((a,r)=>[x,28+r*Math.cos(a),20+r*Math.sin(a)],6);
return{F,K:[{o:hc(40,10,6),dv:[0,-6,0],th:1,g:2},{o:hc(40,30,6),dv:[0,-6,0],th:1,g:2},{o:hc(40,10,0),dv:[0,6,0],th:1,g:2},{o:hc(40,30,0),dv:[0,6,0],th:1,g:2},{o:wc(6),dv:[-6,0,0],th:1,g:3},{o:wc(0),dv:[6,0,0],th:1,g:3}],L:[[[40,-4,10],[40,10,10]],[[40,-4,30],[40,10,30]],[[-4,28,20],[10,28,20]]],da:[{p:[30,0,40],at:[.4,.86],L:'A'},{p:[0,36,40],at:[.04,.5],L:'B'},{p:[50,6,0],at:[.88,.3],L:'C'}],y:-.6,b:.42}},
calls:[
{id:'flat',v:'0.05',ds:[],p:[45,0,40],at:[.62,.84],t:'平面度 0.05（取付け底面＝データム A）',x:'機械に固定する面で、ほかのすべての指示の基準になります。まずこの面が平らであることを保証します。'},
{id:'perp',v:'0.1',ds:['A'],p:[6,38,22],at:[.5,.05],t:'直角度 0.1 A（立ち壁の面）',x:'モーターを取り付ける面です。底面に対して倒れていると、モーターの軸が傾きます。'},
{id:'pos',v:'φ0.2Ⓜ',ds:['A','B','C'],p:[36.5,6,30],at:[.45,.05],t:'位置度 φ0.2 Ⓜ A B C（2×φ7 の取付け穴）',x:'ボルトで締める通し穴なので Ⓜ を付け、穴が大きく仕上がった分だけ位置ずれを許します。位置は B（立ち壁の外面）と C（奥の側面）から、枠で囲んだ寸法で示します。'},
{id:'pos',v:'φ0.1',ds:['A','C'],p:[6,32,24],at:[.04,.06],t:'位置度 φ0.1 A C（φ12 の穴）',x:'モーターのはめあい部が入る穴で、モーター軸の位置を決めます。位置そのものが機能に効くので、Ⓜ を付けずに厳しく指示します。'}],
d2:sel=>vl('平面図',80,262)+ol('M80,80H320V240H80Z')+`<path class="ld" d="M104,80V240"/>`+`<circle cx="240" cy="120" r="14" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/><circle cx="240" cy="200" r="14" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/>`+cl('M220,120H260M220,200H260M240,62V218')+
ex2(80,80,80,52)+dH(80,240,58,'40',1)+ex2(254,120,348,120)+ex2(254,200,382,200)+ex2(320,80,382,80)+dV(340,80,120,'10',1)+dV(376,80,200,'30',1)+dat(300,80,180,'C')+
vl('正面図',112,280)+ol('M80,470H320V446H104V286H80Z')+hdn('M80,334H104M80,382H104M226,446V470M254,446V470')+cl('M70,358H114M240,436V480')+dat(80,400,90,'B')+dat(150,470,0,'A')+
vl('右側面図',420,280)+ol('M420,286H580V470H420Z')+`<path class="ld" d="M420,446H580"/><circle cx="500" cy="358" r="24" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/>`+cl('M468,358H532M500,326V390')+
ex2(420,470,388,470)+ex2(476,358,388,358)+dV(396,358,470,'28',1)+ex2(420,470,420,508)+ex2(500,382,500,508)+dH(420,500,500,'20',1)+
B2(0,230,494,'flat','0.05',[],sel)+lead([240,494],[240,470])+B2(1,150,330,'perp','0.1',['A'],sel,1)+lead([150,342],[104,342])+lb(390,220,'2×φ7')+B2(2,390,226,'pos','φ0.2Ⓜ',['A','B','C'],sel,1)+lead([390,238],[252.1,207])+lb(600,284,'φ12')+B2(3,600,290,'pos','φ0.1',['A','C'],sel,1)+lead([600,302],[517,341])},
{id:'case',nm:'アルミケース',lead:'電子回路を収めるアルミ削り出しのケース。上面にふたが付きます。底面をデータム A、左の側面を B、奥の側面を C とします。',vb:'0 0 560 500',
build:()=>{const F=pr(rect(60,24),0,40);[-1,-1,3,-1,0,-1].forEach((g,i)=>F[i].g=g);const K=[{o:[[6,24,6],[54,24,6],[54,24,34],[6,24,34]],dv:[0,-20,0],g:2}];for(const[x,z]of[[3,3],[57,3],[3,37],[57,37]])K.push({o:hcY(x,z,24,1.25),dv:[0,-6,0],g:1});return{F,K,L:[],da:[{p:[20,0,40],at:[.3,.86],L:'A'},{p:[0,12,40],at:[.03,.5],L:'B'},{p:[40,24,0],at:[.85,.12],L:'C'}]}},
calls:[
{id:'para',v:'0.05',ds:['A'],p:[58,24,20],at:[.55,.05],t:'平行度 0.05 A（上面＝ふたの合わせ面）',x:'ふたをパッキンで押さえてシールする面です。底面（データム A）と平行で、しかも平らであることを1つの指示で保証します（平行度は平面度も含みます）。'},
{id:'pos',v:'φ0.2',ds:['A','B','C'],p:[57,24,37],at:[.55,.05],t:'位置度 φ0.2 A B C（4×M3 のねじ穴）',x:'ふたを留めるねじ穴です。ふた側の通し穴と合うよう、B・C から枠で囲んだ寸法で位置を決めます。ねじ穴には Ⓜ を付けないのが一般的です。'},
{id:'sprof',v:'0.1',ds:['A','B','C'],p:[6,16,20],at:[.04,.05],t:'面の輪郭度 0.1 A B C（ポケットの内壁）',x:'基板やユニットを収める部分です。内壁全体の形と位置を、データムを基準にまとめて規制します。寸法を1つずつ公差で書く代わりに使えます。'},
{id:'flat',v:'0.03',ds:[],p:[30,0,40],at:[.55,.86],t:'平面度 0.03（底面＝データム A）',x:'機械に固定する、すべての基準になる面です。3Dでは下から回すと赤い面が見えます。'}],
d2:sel=>vl('平面図',80,234)+ol('M80,60H320V220H80Z')+`<path class="ld" style="stroke-width:1.6" d="M104,84H296V196H104Z"/>`+[[92,72],[308,72],[92,208],[308,208]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.4"/>`).join('')+
ex2(92,67,92,34)+ex2(308,67,308,34)+dH(92,308,40,'54',1)+ex2(87,72,54,72)+ex2(87,208,54,208)+dV(60,72,208,'34',1)+dat(80,110,90,'B')+dat(250,60,180,'C')+
vl('正面図',80,326)+ol('M80,334H320V430H80Z')+hdn('M104,334V414H296V334')+dat(160,430,0,'A')+
B2(0,340,290,'para','0.05',['A'],sel,1)+lead([340,302],[312,302],[312,334])+lb(340,34,'4×M3')+B2(1,340,40,'pos','φ0.2',['A','B','C'],sel,1)+lead([340,52],[311.5,68.5])+B2(2,150,236,'sprof','0.1',['A','B','C'],sel)+lead([160,236],[160,196])+B2(3,220,452,'flat','0.03',[],sel)+lead([240,452],[240,430])},
{id:'sheet',nm:'板金カバー',lead:'電子機器のふた。厚さ 1.5 mm の鋼板を曲げて作ります。取付けフランジの下面をデータム A、左の側面を B、前端を C とします。',vb:'0 0 590 520',
build:()=>{const pf=[[-8,0],[1.5,0],[1.5,20],[58.5,20],[58.5,0],[68,0],[68,1.5],[60,1.5],[60,21.5],[0,21.5],[0,1.5],[-8,1.5]],F=pr(pf,0,40);F.forEach((q,i)=>{const k=i-2;q.g=k==7||k==9?3:k==8?1:-1});const K=[];for(const[x,z]of[[-4,8],[-4,32],[64,8],[64,32]])K.push({o:hcY(x,z,1.5,2.25),dv:[0,-1.5,0],th:1,g:0});K.push({o:hcY(30,20,21.5,4),dv:[0,-1.5,0],th:1,g:2});return{F,K,L:[],da:[{p:[66,0,40],at:[.86,.86],L:'A'},{p:[0,12,40],at:[.03,.5],L:'B'},{p:[59.3,10,40],at:[.5,.88],L:'C'}]}},
calls:[
{id:'pos',v:'φ0.5Ⓜ',ds:['A','B'],p:[64,1.5,32],at:[.6,.06],t:'位置度 φ0.5 Ⓜ A B（4×φ4.5 の取付け穴）',x:'ねじで固定する通し穴です。板金は曲げのばらつきが大きいので切削部品より大きめの公差にし、Ⓜ で穴径の余裕も使います。'},
{id:'para',v:'0.3',ds:['A'],p:[45,21.5,20],at:[.5,.05],t:'平行度 0.3 A（天面）',x:'取付けフランジの下面（データム A）に対する天面の傾きを抑えます。曲げ角度のばらつきで天面が傾くのを防ぎます。'},
{id:'pos',v:'φ0.3',ds:['A','B','C'],p:[30,21.5,24],at:[.04,.05],t:'位置度 φ0.3 A B C（天面の φ8 穴）',x:'スイッチやランプを通す穴です。中の部品と位置が合うよう、側面 B と前端 C から位置を決めます。'},
{id:'sprof',v:'0.5',ds:['A','B'],p:[60,12,30],at:[.6,.06],t:'面の輪郭度 0.5 A B（左右の側面）',x:'曲げの位置と高さで決まる側面を、輪郭度でまとめて規制します。曲げ寸法を1つずつ公差で書くより、仕上がりの形を直接保証できます。'}],
d2:sel=>{const pf=[[-8,0],[1.5,0],[1.5,20],[58.5,20],[58.5,0],[68,0],[68,1.5],[60,1.5],[60,21.5],[0,21.5],[0,1.5],[-8,1.5]];return vl('平面図',100,218)+ol('M100,60H366V200H100Z')+`<path class="ld" d="M128,60V200M338,60V200"/>`+[[114,88],[114,172],[352,88],[352,172]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7.9" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.4"/>`).join('')+`<circle cx="233" cy="130" r="14" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.6"/>`+cl('M213,130H253M233,110V150')+
ex2(114,80,114,38)+ex2(352,80,352,38)+dH(114,352,44,'68',1)+ex2(106,88,70,88)+ex2(106,172,70,172)+dV(76,88,172,'24',1)+dat(300,200,0,'C')+
vl('正面図',100,366)+ol(P(pf.map(([x,y])=>[100+3.5*(x+8),450-3.5*y]))+'Z')+dat(114,450,0,'A')+dat(128,410,90,'B')+
lb(400,64,'4×φ4.5')+B2(0,400,70,'pos','φ0.5Ⓜ',['A','B'],sel,1)+lead([400,82],[357.6,82.4])+B2(1,190,330,'para','0.3',['A'],sel)+lead([200,354],[200,375])+lb(400,134,'φ8')+B2(2,400,140,'pos','φ0.3',['A','B','C'],sel,1)+lead([400,152],[243,120])+B2(3,400,400,'sprof','0.5',['A','B'],sel,1)+lead([400,412],[338,412])}},
{id:'insert',nm:'インサート成形コネクタ',lead:'基板に実装するコネクタ。金属の端子を入れた金型に樹脂を流し込んで一体にする「インサート成形」で作ります。底面をデータム A、2つの位置決めボスを B・C とします。',vb:'0 0 600 500',
build:()=>{const F=pr(rect(40,12),0,16);[-1,-1,2,-1,3,-1].forEach((g,i)=>F[i].g=g);for(const x of[8,16,24,32]){F.push(...tg(pr([[x-.5,12],[x+.5,12],[x+.5,24],[x-.5,24]],7.5,8.5),0));const b=pr([[x-.5,-6],[x+.5,-6],[x+.5,0],[x-.5,0]],7.5,8.5);b.forEach((q,i)=>q.g=i==2?1:0);F.push(...b)}F.push(...tg(cy3(-3,0,1.5,3,8,0),-1),...tg(cy3(-3,0,1.5,37,8,0),-1));return{F,K:[],L:[[[3,-5,8],[3,2,8]],[[37,-5,8],[37,2,8]]],da:[{p:[10,0,16],at:[.03,.62],L:'A'},{p:[3,-1.5,9.5],at:[.18,.88],L:'B'},{p:[37,-1.5,9.5],at:[.86,.88],L:'C'}],b:-.35}},
calls:[
{id:'pos',v:'φ0.1',ds:['A','B','C'],p:[32,18,8.5],at:[.55,.05],t:'位置度 φ0.1 A B C（4本の端子）',x:'金属の端子は、成形するときの樹脂の圧力で動くことがあります。相手のコネクタにはまり、基板の穴にも入るよう、位置決めボス B・C を基準に位置を指示します。'},
{id:'flat',v:'0.1',ds:[],p:[24,-6,8],at:[.55,.86],t:'平面度 0.1（4本の端子の先端、コプラナリティ）',x:'はんだ付けする端子の先端がそろっていないと、浮いた端子がはんだ不良になります。4本の先端をまとめて1つの平面とみなし、平面度で抑えます。'},
{id:'flat',v:'0.05',ds:[],p:[20,0,12],at:[.3,.86],t:'平面度 0.05（底面＝データム A）',x:'基板に乗る着座面です。樹脂は成形後に反りやすいので、平面度を指示します。'},
{id:'para',v:'0.1',ds:['A'],p:[20,12,16],at:[.04,.05],t:'平行度 0.1 A（上面）',x:'相手のコネクタが突き当たる面です。着座面と平行でないと、はめ込んだときに傾きます。'}],
d2:sel=>vl('正面図',80,106)+ol('M80,188H320V260H80Z')+[128,176,224,272].map(c=>ol(`M${c-3},116H${c+3}V188H${c-3}Z`)+ol(`M${c-3},260H${c+3}V296H${c-3}Z`)).join('')+ol('M89,260H107V278H89Z')+ol('M293,260H311V278H293Z')+cl('M98,250V286M302,250V286')+dat(200,260,0,'A')+
vl('下面図',80,332)+ol('M80,340H320V436H80Z')+[128,176,224,272].map(c=>`<rect x="${c-3}" y="385" width="6" height="6" fill="var(--ink)"/>`).join('')+`<circle cx="98" cy="388" r="9" class="ol"/><circle cx="302" cy="388" r="9" class="ol"/>`+cl('M70,388H330')+dat(89,388,90,'B')+dat(311,388,-90,'C')+
ex2(128,391,128,462)+ex2(272,391,272,462)+ex2(98,397,98,482)+dH(128,272,456,'3×8',1)+`<path class="ld" style="stroke-width:.8" d="M98,476H128"/>`+hd(98,476,Math.PI)+hd(128,476,0)+ted(66,476,'5')+
lb(420,404,'4×端子')+B2(0,420,410,'pos','φ0.1',['A','B','C'],sel,1)+lead([420,422],[275,391])+lb(360,278,'4×端子先端')+B2(1,360,284,'flat','0.1',[],sel,1)+lead([360,296],[276,296])+B2(2,360,224,'flat','0.05',[],sel,1)+lead([360,236],[314,236],[314,260])+B2(3,360,150,'para','0.1',['A'],sel,1)+lead([360,162],[316,162],[316,188])},
{id:'flange',nm:'軸受フランジ',lead:'ベアリングを保持して機械の壁に取り付けるフランジ。旋盤で削り出します。取付け面（フランジの下面）をデータム A、軸受穴 φ22 を B とします。',vb:'0 0 520 500',
build:()=>{const F=[...tg(cy3(0,8,30,0,0),-1)],bs=cy3(8,22,16,0,0,1,0);bs.forEach((q,i)=>q.g=i<40?2:3);F.push(...bs);const K=[{o:hcY(0,0,22,11),dv:[0,-22,0],th:1,g:0},{o:hcY(0,0,0,11),dv:[0,22,0],th:1,g:0}];for(const[x,z]of[[16.26,16.26],[-16.26,16.26],[16.26,-16.26],[-16.26,-16.26]])K.push({o:hcY(x,z,8,3.3),dv:[0,-8,0],th:1,g:1},{o:hcY(x,z,0,3.3),dv:[0,8,0],th:1,g:1});return{F,K,L:[[[0,-6,0],[0,28,0]]],da:[{p:[0,0,30],at:[.4,.88],L:'A'},{p:[-7.8,22,-7.8],at:[.12,.12],L:'B'}],b:.55}},
calls:[
{id:'perp',v:'φ0.02',ds:['A'],p:[0,22,11],at:[.04,.3],t:'直角度 φ0.02 A（軸受穴 φ22 の軸線）',x:'ベアリングが入る穴で、この穴をデータム B にします。取付け面 A に対して軸が倒れていると、軸受に無理な力がかかります。寸法線に記入枠をつないで、軸線を規制します。'},
{id:'pos',v:'φ0.2Ⓜ',ds:['A','B'],p:[16.26,8,16.26],at:[.55,.05],t:'位置度 φ0.2 Ⓜ A B（4×φ6.6 のボルト穴）',x:'ボルトで締める通し穴です。軸受穴 B を中心とした円周上の位置を、枠で囲んだ寸法（ピッチ円 φ46、45°間隔）で決めます。'},
{id:'crun',v:'0.03',ds:['B'],p:[11.3,15,11.3],at:[.6,.86],t:'円周振れ 0.03 B（ボスの外周 φ32）',x:'相手の穴にはまって中心を合わせる「インロー」の部分です。軸受穴を基準に回したときのぶれを抑えます。'},
{id:'para',v:'0.03',ds:['A'],p:[0,22,-13.5],at:[.55,.05],t:'平行度 0.03 A（ボスの上面）',x:'軸受を押さえるカバーが当たる面です。取付け面と平行にして、カバーが均等に当たるようにします。'}],
d2:sel=>vl('平面図',40,24)+ol(circ(200,140,120)+'Z')+`<circle cx="200" cy="140" r="64" fill="none" stroke="var(--ink)" stroke-width="1.4"/><circle cx="200" cy="140" r="44" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.8"/><circle class="c" cx="200" cy="140" r="92"/>`+[[265,75],[135,75],[265,205],[135,205]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.6"/>`).join('')+cl('M70,140H330M200,10V270')+ted(200,48,'φ46')+
vl('正面図',40,364)+ol('M80,398H320V430H80Z')+ol('M136,342H264V398H136Z')+hdn('M156,342V430M244,342V430M122,398V430M148,398V430M252,398V430M278,398V430')+cl('M200,334V440M135,392V436M265,392V436')+dat(110,430,0,'A')+
ex2(156,342,156,322)+ex2(244,342,244,322)+`<path class="ld" style="stroke-width:.8" d="M142,330H244"/>`+hd(156,330,Math.PI)+dat(244,330,-90,'B')+lb(200,324,'φ22','','middle')+
B2(0,40,318,'perp','φ0.02',['A'],sel)+lb(340,34,'4×φ6.6')+B2(1,340,40,'pos','φ0.2Ⓜ',['A','B'],sel,1)+lead([340,52],[274.2,65.8])+B2(2,340,358,'crun','0.03',['B'],sel,1)+lead([340,370],[264,370])+B2(3,330,284,'para','0.03',['A'],sel,1)+lead([330,296],[252,296],[252,342])},
{id:'cover',nm:'樹脂の外装カバー',lead:'電子機器の上ぶた。樹脂の射出成形で作ります。底面をデータム A、右の端面を B、前面を C とします。',vb:'0 0 520 490',
build:()=>{const yc=x=>-25.22+Math.sqrt(1600-(x-25)**2),pf=[[0,0],[50,0]];for(let i=0;i<=24;i++){const x=50-50*i/24;pf.push([x,yc(x)])}const sf=[];for(let i=2;i<26;i++)sf.push(i);const F=pr(pf,0,30,{soft:sf});F.forEach((q,i)=>{const k=i-2;q.g=k==0?1:sf.includes(k)?0:-1});return{F,K:[{o:hcY(8,15,0,1.25),dv:[0,6,0],g:2},{o:hcY(42,15,0,1.25),dv:[0,6,0],g:2}],L:[],da:[{p:[10,0,30],at:[.04,.86],L:'A'},{p:[50,3,15],at:[.88,.55],L:'B'},{p:[25,3,30],at:[.4,.9],L:'C'}]}},
calls:[
{id:'sprof',v:'0.3',ds:['A','B','C'],p:[30,-25.22+Math.sqrt(1575),20],at:[.04,.05],t:'面の輪郭度 0.3 A B C（外から見える曲面）',x:'CADの3Dデータで決めた曲面に対して、面全体を一度に規制します。樹脂は冷えるときに縮んで反るので、寸法を並べるより輪郭度で管理するのが一般的です。'},
{id:'flat',v:'0.2',ds:[],p:[25,0,30],at:[.55,.86],t:'平面度 0.2（底面＝データム A）',x:'本体と合わさる面です。すき間ができると見た目が悪くなり、ほこりや水も入るので、平らさを指示します。'},
{id:'pos',v:'φ0.2',ds:['A','B','C'],p:[42,0,15],at:[.55,.86],t:'位置度 φ0.2 A B C（2×M3 のボス穴）',x:'本体にねじで固定するための下穴です。右端 B と前面 C から、枠で囲んだ寸法で位置を決めます。3Dでは下から回すと見えます。'}],
d2:sel=>vl('正面図',80,112)+ol('M80,200V173A180,180 0 0,1 305,173V200Z')+ted(150,118,'R40')+ex2(150,130,150,138)+dat(305,186,-90,'B')+dat(190,200,0,'A')+hdn('M110,200V173M122,200V173M263,200V173M275,200V173')+
vl('下面図',80,284)+ol('M80,290H305V425H80Z')+`<circle cx="116" cy="357.5" r="5.6" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.4"/><circle cx="269" cy="357.5" r="5.6" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.4"/>`+cl('M104,357.5H128M257,357.5H281M116,346V369M269,346V369')+dat(250,290,180,'C')+
ex2(269,363,269,451)+ex2(305,425,305,451)+`<path class="ld" style="stroke-width:.8" d="M269,445H305"/>`+hd(269,445,Math.PI)+hd(305,445,0)+ted(337,445,'8')+ex2(116,363,116,471)+ex2(305,451,305,471)+dH(116,305,465,'42',1)+ex2(80,290,54,290)+ex2(110,357.5,54,357.5)+dV(60,290,357.5,'15',1)+
B2(0,340,60,'sprof','0.3',['A','B','C'],sel,1)+lead([340,72],[250,72],[250,143])+B2(1,90,212,'flat','0.2',[],sel)+lead([100,212],[100,200])+lb(340,334,'2×M3')+B2(2,340,340,'pos','φ0.2',['A','B','C'],sel,1)+lead([340,352],[274,355])}

];
/* 公差の名前（各公差のページへのリンクに使う） */
const TN={straight:'真直度',flat:'平面度',round:'真円度',cyl:'円筒度',lprof:'線の輪郭度',sprof:'面の輪郭度',para:'平行度',perp:'直角度',angle:'傾斜度',pos:'位置度',coax:'同軸度',sym:'対称度',crun:'円周振れ',trun:'全振れ'};
let pcur=0,psel=0,pv=null;
const rP=()=>{const sv3=$('#p3'),bx=$('#pf3'),W=bx.clientWidth,H=bx.clientHeight;if(!W)return;const pt=PT[pcur];if(!pv||pv.k!=pcur){const m=pt.build();let lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(const q of m.F)for(const p of q.p)for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],p[i]);hi[i]=Math.max(hi[i],p[i])}pv={k:pcur,m,c:lo.map((v,i)=>(v+hi[i])/2),r:Math.hypot(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])/2,y:m.y??-.6,b:m.b??.45}}
const m=pv.m,cy=Math.cos(pv.y),sy=Math.sin(pv.y),cb=Math.cos(pv.b),sb=Math.sin(pv.b),k=Math.min(W*.42,H*.4)/pv.r,ox=W/2,oy=H*.52,sg=pt.calls[psel];
const R=v=>{const x1=v[0]*cy+v[2]*sy,z1=-v[0]*sy+v[2]*cy;return[x1,v[1]*cb-z1*sb,v[1]*sb+z1*cb]},Pj=q=>{const r=R(vs(q,pv.c));return[ox+r[0]*k,oy-r[1]*k,r[2]]};
const Ld=[-.35,.75,.56],col=(h,d)=>{const kk=.6+.4*Math.max(0,d),b=h?[232,92,58]:[196,203,212];return`rgb(${b.map(v=>Math.round(v*kk)).join(',')})`};
const fs=[];for(const q of m.F){const n=R(q.n);if(n[2]<=1e-4)continue;const pp=q.p.map(Pj);fs.push({pp,z:pp.reduce((a,v)=>a+v[2],0)/pp.length,c:col(q.g==psel,dt(n,Ld)),e:q.e})}
fs.sort((a,b)=>a.z-b.z);let h=fs.map(o=>`<path d="${P(o.pp)}Z" fill="${o.c}" ${o.e?'stroke="var(--ink)" stroke-opacity=".6" stroke-width="1"':`stroke="${o.c}" stroke-width=".8"`} stroke-linejoin="round"/>`).join('');
const oc2=fs.map(o=>{const p=o.pp;let nx=0,ny=0,nn=0,x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];nx+=(a[1]-b[1])*(a[2]+b[2]);ny+=(a[2]-b[2])*(a[0]+b[0]);nn+=(a[0]-b[0])*(a[1]+b[1]);x0=Math.min(x0,a[0]);x1=Math.max(x1,a[0]);y0=Math.min(y0,a[1]);y1=Math.max(y1,a[1])}return{p,nx,ny,nz:nn,b:[x0,y0,x1,y1]}}).filter(o=>Math.abs(o.nz)>1e-6);
const hd3=q=>{for(const o of oc2){if(q[0]<o.b[0]||q[0]>o.b[2]||q[1]<o.b[1]||q[1]>o.b[3])continue;let c=0;const p=o.p;for(let i=0,j=p.length-1;i<p.length;j=i++){if((p[i][1]>q[1])!=(p[j][1]>q[1])&&q[0]<(p[j][0]-p[i][0])*(q[1]-p[i][1])/(p[j][1]-p[i][1])+p[i][0])c^=1}if(!c)continue;const zf=p[0][2]-(o.nx*(q[0]-p[0][0])+o.ny*(q[1]-p[0][1]))/o.nz;if(zf>q[2]+.6)return 1}return 0};
m.K.forEach((K,ki)=>{const L=Math.hypot(...K.dv),on=vm(K.dv,-1/L);if(R(on)[2]<=.05)return;const cen=K.o.reduce((a,v)=>va(a,v),[0,0,0]).map(v=>v/K.o.length);if(hd3(Pj(cen)))return;const tp=K.o.map(Pj),bt=K.o.map(v=>Pj(va(v,K.dv))),hl=K.g==psel,w=[];
for(let i=0;i<K.o.length;i++){const a=K.o[i],b=K.o[(i+1)%K.o.length],mid=vm(va(a,b),.5);let n=nz(cr(vs(b,a),K.dv));if(dt(n,vs(cen,mid))<0)n=vm(n,-1);const rn=R(n);if(rn[2]<=0)continue;const q=[a,b,va(b,K.dv),va(a,K.dv)].map(Pj);w.push({q,z:q.reduce((s2,v)=>s2+v[2],0)/4,c:col(hl,dt(rn,Ld))})}w.sort((a,b)=>a.z-b.z);
h+=`<clipPath id="pk${ki}"><path d="${P(tp)}Z"/></clipPath><g clip-path="url(#pk${ki})"><path d="${P(tp)}Z" fill="var(--bg)"/>${K.th?'':`<path d="${P(bt)}Z" fill="${col(hl,dt(R(on),Ld))}"/>`}${w.map(v=>`<path d="${P(v.q)}Z" fill="${v.c}" stroke="${v.c}" stroke-width=".8"/>`).join('')}</g><path d="${P(tp)}Z" fill="none" stroke="var(--ink)" stroke-opacity=".7"/>`});
for(const l of m.L)h+=`<path class="c" d="${P(l.map(Pj))}"/>`;
const near=(a,x,y,w,hh)=>[Math.max(x,Math.min(a[0],x+w)),Math.max(y,Math.min(a[1],y+hh))];
for(const d of m.da){const a=Pj(d.p),x=Math.min(d.at[0]*W,W-30),y=Math.min(d.at[1]*H,H-30),b=near(a,x,y,26,26),g=Math.atan2(b[1]-a[1],b[0]-a[0]),px=-Math.sin(g)*8,py=Math.cos(g)*8;h+=`<path class="ld" d="M${f(b[0])},${f(b[1])}L${f(a[0])},${f(a[1])}"/><path class="ar" d="M${f(a[0]+px)},${f(a[1]+py)}L${f(a[0]-px)},${f(a[1]-py)}L${f(a[0]+12*Math.cos(g))},${f(a[1]+12*Math.sin(g))}Z"/><rect class="db" x="${f(x)}" y="${f(y)}" width="26" height="26"/><text x="${f(x+13)}" y="${f(y+19)}" text-anchor="middle" class="tb">${d.L}</text>`}
const segs=[];for(const d of m.da){const a=Pj(d.p),x=Math.min(d.at[0]*W,W-30),y=Math.min(d.at[1]*H,H-30);segs.push([a,near(a,x,y,26,26)])}const fb=[];
pt.calls.forEach((c,i)=>{if(i!=psel)return;const a=Pj(c.p),w=fw(c.v,c.ds),x=Math.max(6,Math.min(c.at[0]*W,W-w-6)),y=Math.min(c.at[1]*H,H-30),b=near(a,x,y,w,24);segs.push([a,b]);fb.push([x,y,w,24]);h+=lead(b,a)+fcf(x,y,c.id,c.v,c.ds)});
for(const d of m.da){const x=Math.min(d.at[0]*W,W-30),y=Math.min(d.at[1]*H,H-30);fb.push([x,y,26,26])}
const sd=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/L));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};const placed=[];
pt.calls.forEach((c,i)=>{const a=Pj(c.p);let best=null,bs=-1;for(const g of[-45,-135,45,135,0,180,-90,90]){const r=g*Math.PI/180,q=[a[0]+21*Math.cos(r),a[1]+21*Math.sin(r)];let sc2=Math.min(...segs.map(s2=>sd(q,s2[0],s2[1])),...placed.map(p2=>Math.hypot(p2[0]-q[0],p2[1]-q[1])-10),...fb.map(([x,y,w,hh])=>Math.hypot(Math.max(x-q[0],0,q[0]-x-w),Math.max(y-q[1],0,q[1]-y-hh))),99);if(sc2>bs+.01){bs=sc2;best=q}if(sc2>=13)break}placed.push(best);
h+=`<path class="ln" style="stroke-width:.8" d="M${f(a[0])},${f(a[1])}L${f(a[0]+(best[0]-a[0])*.52)},${f(a[1]+(best[1]-a[1])*.52)}"/><circle cx="${f(best[0])}" cy="${f(best[1])}" r="10" fill="${i==psel?'var(--zone)':'var(--bg)'}" stroke="${i==psel?'var(--zone)':'var(--ink)'}" stroke-width="1.3"/><text x="${f(best[0])}" y="${f(best[1]+5)}" text-anchor="middle" style="font-size:13px;font-weight:700;stroke:none;fill:${i==psel?'#fff':'var(--ink)'}">${i+1}</text>`});
sv3.setAttribute('viewBox',`0 0 ${W} ${H}`);sv3.innerHTML=h};
const pdraw=()=>{const pt=PT[pcur];$('#p2').setAttribute('viewBox',pt.vb);$('#p2').innerHTML=pt.d2(psel);$('#plead').textContent=pt.lead;
document.querySelectorAll('#ptab button').forEach((b,i)=>b.setAttribute('aria-pressed',i==pcur));
$('#pcl').innerHTML=pt.calls.map((c,i)=>`<li><button type="button" class="cl" data-i="${i}" aria-pressed="${i==psel}"><span class="cn">${i+1}</span><span><b>${c.t}</b><span class="frame sm"><span>${sv(c.id)}</span><span>${c.v}</span>${c.ds.map(d=>`<span>${d}</span>`).join('')}</span><span class="cx">${c.x}</span></span></button><span class="cl-links"><a href="../tol/${c.id}/index.html">${TN[c.id]}について →</a>${/Ⓜ/.test(c.v+c.t+c.x)?'<a href="../mmc/index.html">最大実体公差方式（Ⓜ）について →</a>':''}</span></li>`).join('');rP()};
$('#ptab').innerHTML=PT.map((p,i)=>`<button type="button" data-i="${i}">${p.nm}</button>`).join('');
$('#ptab').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;pcur=+b.dataset.i;psel=0;pdraw()});
$('#pcl').addEventListener('click',e=>{const b=e.target.closest('.cl');if(!b)return;psel=+b.dataset.i;pdraw()});
{const bx=$('#pf3');let dr=null;bx.addEventListener('pointerdown',e=>{dr=[e.clientX,e.clientY];bx.setPointerCapture(e.pointerId)});bx.addEventListener('pointermove',e=>{if(!dr||!pv)return;pv.y+=(e.clientX-dr[0])*.01;pv.b=Math.max(-1.3,Math.min(1.3,pv.b+(e.clientY-dr[1])*.01));dr=[e.clientX,e.clientY];rP()});bx.addEventListener('pointerup',()=>dr=null);bx.addEventListener('pointercancel',()=>dr=null);bx.addEventListener('dblclick',()=>{pv=null;rP()});const rop=new ResizeObserver(rP);rop.observe(bx)}
pdraw();
