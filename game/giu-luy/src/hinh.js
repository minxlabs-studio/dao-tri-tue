// Hình của bản giữ hàng: tranh trong hinh/*.webp (cắt bằng catanh.py), chuyển động làm bằng mã.
// Gốc (0,0) của mỗi hình là giữa chân. Quân ta nhìn sang phải, giặc nhìn sang trái. Một ô rộng chừng 55, cao chừng 74.
const{da,tr,ke,dat,to,MUC_VE,TAU}=CU;let g;const coVe=x=>{g=x;CU.datG(x)};
// dáng cử động (cắt bằng cat-dang.py): [cao trong game, chỗ hông trong tranh 0..1, hông đặt ở đâu]
const DANG={'no-nap':[77,.36,-6],'no-lap':[79.3,.3,-6],'no-ban2':[69.8,.4,-6],'no-cuoi':[77,.65,-6],'no-dau':[73.5,.33,-6],'no-nghi':[74.9,.5,-6],'no-mung':[82.1,.58,-6],'no-guc':[28.6,.5,0],
 'nhu-go':[71.1,.43,-3],'nhu-treu':[71.9,.61,-3],'nhu-vo':[75.0,.52,-3],'nhu-do':[68.5,.43,-3],'nhu-chay2':[62.3,.53,0],'nhu-cuoi':[74.8,.34,-3],'nhu-guc':[47.8,.5,0],
 'voi-c1':[125.9,.45,-7],'voi-c2':[124.5,.43,-7],'voi-huc':[139.1,.45,-7],'voi-dau':[125.5,.47,-7],'voi-mung':[135.4,.44,-7],'voi-gai':[129.6,.47,-7],
 'van':[78,.4,-4],'van-quy':[78,.45,-4],'van-danh':[67,.45,2],'hoaho':[76,.25,-6],'hoaho-di':[76,.5,-2],
 'b-bo-danh':[75.1,.64,-8],'m-bo-danh':[76.7,.6,-9],'x-bo-danh':[74.9,.57,7],'t-bo-danh':[68.5,.57,1],'f-bo-danh':[65.8,.6,8],'b-bo-nga':[82.2,.5,0],'m-bo-nga':[81.1,.5,0],'x-bo-nga':[80.4,.5,0],'t-bo-nga':[79.5,.5,0],'f-bo-nga':[77.3,.5,0]};
const HINH={};const TEN_HINH=['ruong','no','luy','chong','duoc','luoi','da','giao','lien','rom','trong','voi','voi-xong','be','lua','tang','tre','nuoc','thanhdat','thanhda','dat','choi','nhu','nhu-chay','ngua','xevo','bui','lau','coc','s-thuyennan','s-thuyenmui','s-sen','s-duanuoc','s-vo','s-vit','s-duoc','s-beo','dalan','belua','manh','khoi','mattrong','co-ta','co-giac','giao-ban','lien-ban','luoi-ban','da-ban','phao','don1','don2','don3','chienthuyen','thuyenvo','f-xe','f-thuyen',...Object.keys(DANG),...Object.keys(KN).map(k=>'kn-'+k),
 ...['b','m','x','t','f'].flatMap(p=>['bo','khien','ky','thang','giap','co','cung','ngat'].map(k=>p+'-'+k)),'xe','thuyen','t-tuong',...TRAN.map(t=>'nen-'+t.id),...['loa','langbac','datrach','bd938','nguyet','dbd1258','hamtu','bd1288','lang','ngochoi','danang','caugiay'].map(k=>'tg-'+k)];
// tải trước những hình cần cho màn đầu; cảnh và quân của các trận sau tải tiếp ở nền, xong cảnh nào thì báo sauHinh(tên)
const SAU=k=>/^(nen-(?!loa)|[mxtf]-|tg-(?!loa)|nhu-(?!chay$)|van|hoaho|don|chienthuyen|thuyenvo|voi-(?!xong))/.test(k);
const tai1=(k,x)=>{const i=HINH[k]=HINH[k]||new Image;i.onload=i.onerror=x;i.src=`hinh/${k}.webp`};
const taiHinh=(bao,sauHinh)=>{const a=TEN_HINH.filter(k=>!SAU(k)),b=TEN_HINH.filter(SAU);for(const k of b)HINH[k]=new Image;let n=0;const tiep=()=>{const k=b.shift();if(k)tai1(k,()=>{sauHinh(k);tiep()})};
 return Promise.all(a.map(k=>new Promise(ok=>tai1(k,()=>{bao(++n/a.length);ok()})))).then(()=>{for(let z=0;z<6;z++)tiep()})};
// trận sắp chơi thì tải trước, không chờ tới lượt
const taiTran=t=>{for(const k of TEN_HINH)if(SAU(k)&&(k==='nen-'+t.id||k==='tg-'+t.id||k.startsWith(daoGiac(t)+'-')||t.don&&/^(van|hoaho|don)/.test(k)||t.nuoc.length&&/thuyen/.test(k)&&SAU(k))&&!HINH[k].src)tai1(k,()=>{})};
// đạo quân giặc: b phương Bắc, m Mông Nguyên, x Xiêm, t Thanh
const daoGiac=t=>t.votan?'b':{dbd1258:'m',hamtu:'m',bd1288:'m',rachgam:'x',ngochoi:'t',danang:'f',caugiay:'f'}[t.id]||'b';
const bong=(x,y,r,r2=r*.28)=>{g.fillStyle='#1a0f0870';g.beginPath();g.ellipse(x,y,r,r2,0,0,TAU);g.fill()};
// vẽ một tranh, chân ở (0,0). dx: lệch tâm
const ha=(k,cao,dx=0,dy=0)=>{const i=HINH[k];if(!i||!i.naturalWidth)return;const w=cao*i.naturalWidth/i.naturalHeight;g.drawImage(i,-w/2+dx,-cao+dy,w,cao)};
const coHinh=k=>HINH[k]?.naturalWidth>0;
const dang=(k,dy=0)=>{const[c,h,x]=DANG[k],i=HINH[k];ha(k,c,x-(h-.5)*c*i.naturalWidth/i.naturalHeight,dy)};
// đổi dáng thì nảy nhẹ một cái; tranh chưa tải xong thì dùng dáng gốc
const dangQ=(q,k,t,goc,dy=0)=>{if(q._k!==k){q._k=k;q._kt=t}const n=Math.max(0,1-(t-q._kt)/.13)*.09;g.save();g.scale(1-n,1+n);if(DANG[k]&&coHinh(k))dang(k,dy);else goc();g.restore()};
// chân rời thân: tranh cắt ngang hông, mỗi chân nghiêng quanh hông nên chỗ nối vẫn liền. lech: bàn chân đi bao xa, nhac: nhấc cao bao nhiêu
const chan=(ten,cao,dx,hong,tach,dy,truoc,sau,gat=0)=>{const i=HINH[ten];if(!i||!i.naturalWidth)return;const W=i.naturalWidth,H=i.naturalHeight,k=cao/H,w=W*k,x=dx-w/2,Y=dy-cao,hy=H*hong,ch=H-hy;
 const mot=(a,b,[lech,nhac])=>{g.save();g.translate(0,Y+hy*k);g.transform(1,0,lech/(ch*k),1-nhac/(ch*k),0,0);g.drawImage(i,a*W,hy,(b-a)*W,ch,x+a*w,0,(b-a)*w,ch*k);g.restore()};mot(tach,1,sau);mot(0,tach,truoc);
 if(gat){const n=H*.4;g.drawImage(i,0,n-1,W,hy-n+2,x,Y+(n-1)*k,w,(hy-n+2)*k);g.save();g.translate(0,Y+n*k);g.transform(1,0,gat,1,0,0);g.drawImage(i,0,0,W,n,x,-n*k,w,n*k);g.restore()}else g.drawImage(i,0,0,W,hy+1,x,Y,w,(hy+1)*k)};
// bước đi của giặc: bàn chân chạm đất thì đứng yên trên đất, rồi nhấc lên đưa về trước
const TACH={b:[.44,.62,.58,.53,.48,.6],m:[.36,.58,.52,.5,.4,.63],x:[.66,.6,.56,.63,.48,.48],t:[.64,.49,.52,.44,.37,.65],f:[.71,.69,.59,.56,.58,.75]},LOAI=['bo','khien','thang','giap','co','cung'],HONG=[.76,.85,.76,.82,.82,.78];
const buoc1=(p,D)=>{p-=Math.floor(p);return p<.6?[D*p/.6,0]:[D*(1-(p-.6)/.4),Math.sin((p-.6)/.4*Math.PI)*4.5]};
const diBo=(p,k,cao,pha)=>{const n=LOAI.indexOf(k),D=cao*.2*(1-HONG[n])/.24,a=buoc1(pha,D),b=buoc1(pha+.5,D),nh=Math.abs(Math.sin(pha*TAU))*1.6;chan(p+'-'+k,cao,0,HONG[n],TACH[p][n],1-nh*.4,a,[b[0]-D,b[1]],k==='bo'?Math.sin(pha*TAU*2)*.045:0);return D/.6};
const lua1=(x,y,s,t)=>dat(x,y,s,()=>{const w=Math.sin(t*13)*3;g.beginPath();g.moveTo(-11,0);g.quadraticCurveTo(-15,-16,-5,-22);g.quadraticCurveTo(-4,-30,w,-38);g.quadraticCurveTo(4,-26,9,-20);g.quadraticCurveTo(15,-10,11,0);g.closePath();g.fillStyle='#ff7a1f';g.fill();g.beginPath();g.moveTo(-5,0);g.quadraticCurveTo(-7,-10,w*.6,-20);g.quadraticCurveTo(8,-9,5,0);g.closePath();g.fillStyle='#ffd23f';g.fill()});
// quanh lửa: quầng sáng nhấp nháy
const quang=(y,r,t)=>{const q=g.createRadialGradient(0,y,2,0,y,r);q.addColorStop(0,'#ffc14a66');q.addColorStop(1,'#ff8a1f00');g.fillStyle=q;g.beginPath();g.arc(0,y,r*(1+Math.sin(t*11)*.06),0,TAU);g.fill()};
// người: nhún theo nhịp thở, giật lùi khi bắn, chồm tới khi đâm
// dáng đánh vẽ trong khung khác dáng đứng: hệ số để người không phình ra hay co lại
const BAN={no:.98,giao:.86,lien:1,luoi:.9};
const nguoi=(k,cao,t,q,dx=0)=>{const n=Math.sin(t*3.2)*.012,b=q.giat>0?q.giat/.22:0;g.save();if(k==='giao'){g.translate(b*13,0);g.rotate(b*.07)}else{g.translate(-b*4,0);g.rotate(k==='luoi'?b*.22:-b*.05)}g.scale(1-n*.6,1+n);const x=q.giat>0&&HINH[k+'-ban'];if(x?.naturalWidth)ha(k+'-ban',cao*(BAN[k]||1),dx);else ha(k,cao,dx);g.restore()};
const VEQ={
 // cọc chìm khi nước lên, nhô lên khi nước rút; trên thẻ thì vẽ cả cọc
 coc(t,q){const len=q.id?(q._n=(q._n||0)+((G?.can?1:0)-(q._n||0))*.09):1;g.fillStyle='#0d3f5c70';g.beginPath();g.ellipse(0,0,31,10,0,0,TAU);g.fill();for(const[x,y,c,n]of[[-17,-6,42,.1],[2,-8,46,-.08],[18,-5,40,.12],[-9,3,48,-.05],[11,4,46,.06]]){g.save();g.translate(x,y);g.beginPath();g.rect(-40,-90,80,91);g.clip();g.rotate(n+.22);g.globalAlpha=.6+.4*len;const h=c*(.42+.58*len);da('#8a5c34',2.2,[-4,6],[-4,-h+13],[0,-h+9],[4,-h+13],[4,6]);da('#c3ccd4',2,[-4.5,-h+14],[0,-h-3],[4.5,-h+14]);g.globalAlpha=1;g.restore();g.strokeStyle='#e9fbff';g.lineWidth=1.8;g.beginPath();g.ellipse(x+Math.sin(t*2+x)*1,y+1,7,2.2,0,0,TAU);g.stroke()}},
 van(t,q){bong(-2,0,34,8);const danh=q.id&&q.cho>0&&q.t>1,di=q.di===2,k=danh||q.mung?'van-danh':di||!q.id?'van':'van-quy',s=Math.sin(t*9);g.save();g.translate(danh?Math.max(0,q.giat||0)*30:0,q.mung?-Math.abs(Math.sin(t*7))*9:di?-Math.abs(s)*3:0);if(di&&!danh)g.rotate(s*.022);if(danh)g.rotate((q.giat||0)*.25);dangQ(q,k,t,()=>ha('van',78));g.restore()},
 hoaho(t,q){bong(-4,0,17);const di=q.di===2&&!(q.giat>0),s=Math.sin(t*9);g.save();if(q.mung)g.translate(0,-Math.abs(Math.sin(t*7+1))*13);else if(di){g.translate(0,-Math.abs(s)*3);g.rotate(s*.03)}else if(q.giat>0)g.translate(-q.giat*16,0);dangQ(q,di||q.mung?'hoaho-di':'hoaho',t,()=>ha('hoaho',76));g.restore();
  if(q.giat>0){const a=q.giat/.25;for(let i=0;i<7;i++)dat(52+i*13+Math.sin(t*40+i)*3,-52+i*3.2+Math.sin(t*31+i*2)*4,(.28+i*.11)*(.5+a*.5),()=>{g.rotate(1.35);lua1(0,12,1,t+i)})}},
 ruong(t,q){const chin=q.cho!=null&&q.cho<2.2;if(chin){const r=g.createRadialGradient(0,-22,3,0,-22,36);r.addColorStop(0,'#fff3a0aa');r.addColorStop(1,'#fff3a000');g.fillStyle=r;g.fillRect(-38,-60,76,64)}g.save();g.transform(1,0,Math.sin(t*1.6)*.03,1,0,0);ha('ruong',Math.min(54,(L?.cw/L?.s||80)*.74)*(chin?1+Math.sin(t*9)*.03:1),0,6);g.restore()},
 no(t,q){bong(-3,0,16);const c=q.cho,z=(t*.11)%1,k=q.mung?'no-mung':q.dau>0&&Math.sin(t*6)>.2?'no-dau':q.giat>0?'no-ban2':q.hay>G?.gio?'no-cuoi':c>.62&&c<1.2?'no-nap':c>.2&&c<1.2?'no-lap':c<=0&&q.id&&z<.17?'no-nghi':'no',b=q.giat>0?q.giat/.22:0;
  g.save();g.translate(-b*5,k==='no-mung'?-Math.abs(Math.sin(t*7))*15:k==='no-nap'?Math.sin(t*22)*.7:0);g.rotate(-b*.06);dangQ(q,k,t,()=>nguoi('no',70,t,{}));g.restore()},
 nhu(t,q){bong(0,0,16);if(q.chay){const s=Math.sin(t*15);if(coHinh('nhu-chay2'))chan('nhu-chay2',62,0,.62,.5,-2-Math.abs(s)*5,[6+s*9,Math.max(0,s)*5],[-6+s*9,Math.max(0,-s)*5],s*.05);else ha('nhu-chay',70,0,2-Math.abs(s)*5);return}
  const z=(t*.15)%1,k=q.mung||q.hay>G?.gio?'nhu-cuoi':q.giat>0?'nhu-go':q.dau>0?'nhu-do':!q.id?'nhu':z<.2?'nhu-treu':z>.45&&z<.65?'nhu-vo':z>.3&&z<.38?'nhu-go':'nhu',b=q.giat>0?q.giat/.25:0;
  g.save();g.translate(b*7,k==='nhu-vo'?-Math.abs(Math.sin(t*11))*3:k==='nhu-cuoi'?-Math.abs(Math.sin(t*13))*3:0);if(k==='nhu-treu')g.rotate(Math.sin(t*12)*.07);dangQ(q,k,t,()=>nguoi('nhu',71,t,{},1));g.restore()},
 lien(t,q){bong(-3,0,17);nguoi('lien',70,t,{...q,giat:q.giat||q.ban2||0})},
 luoi(t,q){bong(2,0,16);nguoi('luoi',73,t,q)},
 giao(t,q){bong(-4,0,18);nguoi('giao',80,t,q,2)},
 da(t,q){bong(0,1,25);g.save();const b=q.giat>0?q.giat/.22:0;g.translate(0,0);g.transform(1,0,-b*.06,1-b*.03,b*2,0);ha(b?'da-ban':'da',b?68:66);g.restore()},
 luy(t,q){const p=q.hp/q.max,h=p<.34?.62:p<.67?.82:1;bong(0,2,23);g.save();if(q.dau>0)g.translate(Math.sin(t*50)*1.4,0);g.scale(1,h);ha('luy',66,0,3);g.restore();if(q.thang)dat(13,2,1,()=>{g.rotate(-.35);for(const x of[-5,5])ke('#c98b45',3,[x,0],[x,-54]);for(let y=-8;y>-52;y-=10)ke('#c98b45',2,[-5,y],[5,y])})},
 chong(t,q,nuoc){const ngu=q.cho>0&&q.max;if(nuoc){g.fillStyle='#0d3f5c55';g.beginPath();g.ellipse(0,-1,25,9,0,0,TAU);g.fill();g.globalAlpha=ngu?.5:1;for(const[x,y]of[[-15,-3],[-5,-6],[6,-5],[15,-2],[-10,3],[1,4],[11,4]]){da('#7a5230',2,[x-3.5,y],[x+4,y-(ngu?10:23)],[x+3.5,y]);g.strokeStyle='#e9fbff';g.lineWidth=1.3;g.beginPath();g.ellipse(x,y,5,1.8,0,0,TAU);g.stroke()}g.globalAlpha=1}else{g.globalAlpha=ngu?.55:1;ha('chong',ngu?17:25,0,6);g.globalAlpha=1}
  if(ngu)dat(0,-22,1,()=>{g.beginPath();g.arc(0,0,6,-Math.PI/2,-Math.PI/2+TAU*(1-q.cho/QUAN.chong.ngu));g.lineWidth=7;g.strokeStyle=MUC_VE;g.stroke();g.lineWidth=3.5;g.strokeStyle='#ffd23f';g.stroke()})},
 duoc(t){bong(0,1,17);quang(-44,34,t);g.save();g.scale(1+Math.sin(t*9)*.01,1+Math.sin(t*12)*.015);ha('duoc',70,0,2);g.restore()},
 rom(t,q){const s=q.max?1+.22*(1-q.cho/QUAN.rom.cho):1;bong(0,1,20);quang(-36,40,t);dat(0,0,s,()=>ha('rom',62,0,3))},
 trong(t){bong(0,2,24);const b=Math.max(0,Math.sin(t*6));g.save();g.scale(1+b*.03,1-b*.02);ha('trong',66,0,2);g.restore();g.globalAlpha=.5*(1-(t*.95%1));g.strokeStyle='#ffe28a';g.lineWidth=2.5;g.beginPath();g.ellipse(2,-25,20+22*(t*.95%1),18+18*(t*.95%1),0,0,TAU);g.stroke();g.globalAlpha=1},
 phao(t,q){bong(0,2,28);const b=q.giat>0?q.giat/.22:0;g.save();g.translate(-b*9,0);g.rotate(-b*.06);ha('phao',52,0,4);g.restore();if(b>.3)dat(40,-36,1+b*.5,()=>lua1(0,10,.8,t))},
 voi(t,q){bong(0,1,36,9);const s=Math.sin(t*13),z=(t*.13)%1,k=q.mung?'voi-mung':q.xong||q.id?q.dau>0&&Math.sin(t*6)>.3?'voi-dau':q.danh?s>0?'voi-huc':'voi-c1':s>0?'voi-c2':'voi-c1':q.chay?s>0?'voi-c2':'voi-c1':q.danh?'voi-c1':q.cong&&z<.16?'voi-gai':'voi',ch=q.chay||q.xong||q.id;
  g.save();g.translate(0,ch?-Math.abs(s)*5:k==='voi-mung'?-Math.abs(Math.sin(t*6))*4:0);g.rotate(Math.sin(t*(ch?6.5:k==='voi-c1'?14:2))*(ch?.03:.012));dangQ(q,k,ch?-9:t,()=>ha(q.danh||ch?'voi-xong':'voi',q.danh||ch?118:112,4,2),2);g.restore()}};
function veQuan(k,th,t,q={},nuoc=0){if(nuoc&&k!=='chong'&&k!=='coc'){const n=Math.sin(t*2)*1.2;g.translate(0,n);g.fillStyle='#0d3f5c44';g.beginPath();g.ellipse(0,3,31,8,0,0,TAU);g.fill();ha('be',24,-2,9)}if(q.chay&&k!=='nhu'&&k!=='voi'){g.scale(-1,1);g.translate(0,-Math.abs(Math.sin(t*16))*4)}VEQ[k](t,q,nuoc)}
/* giặc: bước nhấp nhô, đánh thì chồm tới */
const CAO={bo:72,khien:72,ky:86,thang:74,giap:78,xe:70,tuong:112,co:94,cung:72,tien:84,chien:90};
// tiên phong: vầng giáp cong phía trước, mất khi bị đánh sườn
const khienTo=(d,n)=>{g.save();if(n)g.translate(0,-9);g.lineCap='round';for(const[w,c]of[[9,MUC_VE],[5.5,'#f0b429'],[2,'#fff6cf']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(-8,-36,28,42,0,Math.PI*.68,Math.PI*1.32);g.stroke()}g.restore()};
function veGiac(e,s,nuoc){let k=e.k;if((k==='khien'||k==='giap')&&!(e.khien>0)||k==='thang'&&!e.thang)k='bo';if(k==='tien')k='giap';const p=k==='tuong'&&s.p!=='f'?'t':s.p,xe=p==='f'?'f-xe':'xe',thuyen=p==='f'?'f-thuyen':'thuyen',hinh=k==='tuong'&&p==='f'?'f-ky':p+'-'+k,d=e.d,an=e.an?Math.max(0,Math.sin(d*2.2)):0;
 if(!nuoc)bong(0,0,k==='xe'||k==='ky'||k==='tuong'?28:16);g.save();if(e.dau>0)g.filter='brightness(1.45)';if(e.lui>0)g.scale(-1,1);if(e.giat>0)g.translate(e.giat*14,0);
 if(nuoc&&k==='xe'&&p!=='f'&&coHinh('chienthuyen')){g.translate(0,Math.sin(d*.9)*1.6);g.rotate(Math.sin(d*.7)*.02);g.fillStyle='#0d3f5c55';g.beginPath();g.ellipse(0,4,54,9,0,0,TAU);g.fill();ha('chienthuyen',CAO.chien,0,9);g.strokeStyle='#e9fbff';g.lineWidth=2.4;for(const[a,b]of[[-50,4],[-20,8],[14,8]]){g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(a+15,b+5,a+32,b);g.stroke()}}
 else if(nuoc){g.translate(0,Math.sin(d*.9)*1.5);g.rotate(Math.sin(d*.7)*.025);g.fillStyle='#0d3f5c44';g.beginPath();g.ellipse(0,4,34,8,0,0,TAU);g.fill();dat(k==='xe'?2:4,-9,k==='xe'?.72:.92,()=>{g.rotate(-an*.1);ha(k==='xe'?xe:p+'-'+k,CAO[k]*(k==='xe'&&p==='f'?.8:1))});ha(thuyen,k==='xe'?40:34,0,9);g.strokeStyle='#e9fbff';g.lineWidth=2;g.beginPath();g.moveTo(-34,6);g.quadraticCurveTo(-20,10,0,8);g.quadraticCurveTo(20,10,36,6);g.stroke()}
 else if(k==='xe'){g.translate(Math.sin(d*3)*.8,0);ha(xe,CAO.xe*(p==='f'?.78:1),0,2)}
 else if(k==='ky'||k==='tuong'){const q=Math.sin(d*1.4);g.rotate(q*.045-an*.06);ha(hinh,CAO[k],0,1-Math.abs(q)*3)}
 else{const cao=e.k==='tien'?CAO.tien:CAO[k],cm=k==='bo'&&an>.12&&coHinh(p+'-bo-danh');
  if(cm){g.translate(-an*9+3,0);g.rotate(.06-an*.16);dang(p+'-bo-danh',1)}
  else{const u=L&&e.x!=null?e.x*L.cw/L.s:-d*9,D=cao*.333*(1-HONG[LOAI.indexOf(k)])/.24,pha=(e.lui>0?u:-u)/D;g.translate(-an*6,0);g.rotate((an?0:Math.sin(pha*TAU)*.022)-an*.12);diBo(p,k,cao,pha)}}g.restore();if(e.che)khienTo(d,nuoc)}
/* chiến trường: tranh nền chia ở chân trời, phần cảnh phủ phía trên, phần đất phủ dưới các hàng */
const TROI={loa:432,langbac:452,datrach:452,bd938:436,nguyet:448,dbd1258:470,hamtu:440,bd1288:392,lang:452,rachgam:500,ngochoi:408,danang:474,caugiay:462};
// mỗi trận một tông: màu chính của cảnh, dùng cho cả ô đất. Cảnh nền đã nhuộm cùng tông trong catanh3.py
const TONG={loa:'#7fb04a',langbac:'#4fa98c',datrach:'#5a68b8',bd938:'#3f9fae',nguyet:'#d3a02c',dbd1258:'#e0894a',hamtu:'#c98a5a',bd1288:'#2f9f90',lang:'#5f9a72',rachgam:'#79ab3c',ngochoi:'#dd7f62',danang:'#4f95b8',caugiay:'#8fa63c'};
const song1=(x,y,w)=>{g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x-w/2,y-4,x,y);g.quadraticCurveTo(x+w/2,y+4,x+w,y);g.stroke()};
const phu=(i,sx,sy,sw,sh,x,y,w,h,day)=>{const k=Math.max(w/sw,h/sh),a=w/k,b=h/k;g.drawImage(i,sx+(sw-a)/2,sy+(day?sh-b:0),a,b,x,y,w,h)};
// cảnh trên hàng sông chưa mở: [hình, cột, cao, chỗ đứng trong hàng]
const SONG=[[['s-duanuoc',.55,74,.95],['s-thuyenmui',2.5,42,.8],['s-sen',4.3,38,.85],['s-vo',6.1,84,.98]],[['s-beo',.7,28,.75],['s-vit',2.2,26,.6],['s-duoc',4.9,76,.9],['s-sen',6.5,34,.85]],[['s-sen',1,38,.8],['s-thuyennan',3.4,32,.75],['s-beo',5.8,28,.85]],[['s-thuyennan',1.3,32,.62],['s-sen',3.5,38,.88],['s-duanuoc',6.3,72,.95]],[['s-duoc',.7,70,.92],['s-beo',2.5,28,.8],['s-thuyenmui',4.4,42,.72],['s-sen',6.4,36,.85]]];
// trận có thành đá ong, còn lại là lũy đất cọc tre
const THANHDA=new Set(['dbd1258','hamtu','ngochoi','danang']);
// một ô đất: luống đất đắp nổi, mép không thẳng, cỏ mọc ven
function oDat(x,y,w,h,s,c,r,rd,dem){const m=Math.min(3,w*.05),X=x+m,Y=y+m,W=w-2*m,H=h-2*m-3*s,J=()=>(rd()-.5)*3.4*s,R=Math.min(W,H)*.11;
 const P=[];for(const[a,b]of[[R,0],[W*.5,0],[W-R,0],[W,R],[W,H*.5],[W,H-R],[W-R,H],[W*.5,H],[R,H],[0,H-R],[0,H*.5],[0,R]])P.push([X+a+J()*.6,Y+b+J()*.6]);
 const ve=dy=>{g.beginPath();for(let i=0;i<12;i++){const a=P[i],b=P[(i+1)%12];i?g.quadraticCurveTo(a[0],a[1]+dy,(a[0]+b[0])/2,(a[1]+b[1])/2+dy):g.moveTo((a[0]+b[0])/2,(a[1]+b[1])/2+dy)}const a=P[0],b=P[1];g.quadraticCurveTo(a[0],a[1]+dy,(a[0]+b[0])/2,(a[1]+b[1])/2+dy);g.closePath()};
 ve(4*s);g.fillStyle='#4f3120';g.fill();ve(0);g.save();g.clip();g.fillStyle='#ecd6ac';g.fillRect(x,y,w,h);
 if(HINH.dat?.naturalWidth){const k=.42*s*(L.w>L.h?1.15:1),q=560*k,z=604*k,ax=(c*97+r*53)%200*k,ay=(c*61+r*137)%240*k;for(let a=x-ax;a<x+w;a+=q)for(let b=y-ay;b<y+h;b+=z)g.drawImage(HINH.dat,a,b,q+1,z+1);g.fillStyle='#f6e6c6a8';g.fillRect(x,y,w,h)}
 if((c+r)%2){g.fillStyle='#9a5f2c17';g.fillRect(x,y,w,h)}const v=g.createLinearGradient(0,Y,0,Y+H);v.addColorStop(0,'#fff2cf4d');v.addColorStop(.3,'#fff2cf00');v.addColorStop(.75,'#5a331800');v.addColorStop(1,'#5a331826');g.fillStyle=v;g.fillRect(x,y,w,h);if(dem){g.fillStyle='#14205a55';g.fillRect(x,y,w,h)}g.restore();
 ve(0);g.strokeStyle='#8a6444';g.lineWidth=1.3*s;g.stroke();
 for(let i=0;i<2;i++){const a=X+R+rd()*(W-2*R),b=Y+H+4*s;g.strokeStyle=rd()<.5?'#5f8f45':'#7fa552';g.lineWidth=1.8*s;g.beginPath();g.moveTo(a-3.5*s,b-6*s);g.lineTo(a,b);g.lineTo(a,b-8*s);g.moveTo(a,b);g.lineTo(a+3.5*s,b-6*s);g.stroke()}}
function veNenNho(x,w,h,t){coVe(x);const i=HINH['nen-'+t.id];if(i?.naturalWidth)phu(i,200,0,700,560,0,0,w,h)}
function veNen(x,L,t){coVe(x);const{w,h,cw,ch,ox,oy,sl}=L,sc=L.s;let r=7+t.id.length*97+t.id.charCodeAt(0);const rd=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<9;i++)rd();g.lineJoin=g.lineCap='round';
 const im=HINH['nen-'+t.id],hz=TROI[t.id];if(im?.naturalWidth){phu(im,0,hz+20,1450,785-hz,0,oy-2,w,h-oy+2);phu(im,0,0,1450,hz+6,0,0,w,oy+2,1);g.globalCompositeOperation='multiply';g.fillStyle=TONG[t.id]+'42';g.fillRect(0,0,w,oy+2);g.globalCompositeOperation='source-over'}
 // nền giữa các ô tối hơn ô đất để quân và ô đều nổi
 g.fillStyle='#8d6a47';g.fillRect(0,oy-2,w,h);g.fillStyle=TONG[t.id]+'66';g.fillRect(0,oy-2,w,h);{const b=g.createLinearGradient(0,oy,0,h);b.addColorStop(0,'#2a1a1226');b.addColorStop(.3,'#2a1a1200');b.addColorStop(1,'#2a1a1230');g.fillStyle=b;g.fillRect(0,oy-2,w,h)}
 const het=t.nuoc.length===HANG;
 // sông ngòi: hàng sông có giặc đi, và cả những hàng chưa mở. Hàng chưa mở không có ô, nước đậm hơn, có thuyền, sen, dừa nước
 const dong=y=>!t.hang.includes(y),nc=y=>y>=0&&y<HANG&&!het&&(t.nuoc.includes(y)||dong(y));
 for(let y=0;y<HANG;y++){if(!nc(y)||nc(y-1))continue;let n=1;while(nc(y+n))n++;const Y=y?oy+y*ch:oy-3*sc,C=y+n===HANG?h-Y+8*sc:oy+(y+n)*ch-Y;g.save();g.beginPath();g.rect(0,Y,w,C);g.clip();if(HINH.nuoc.naturalWidth){const k=Math.max(.34*sc,ch/562),q=1040*k,z=562*k;for(let b=Y;b<Y+C;b+=z)for(let a=-((b-Y)/z%2)*q*.37;a<w;a+=q)g.drawImage(HINH.nuoc,a,b,q+1,z+1)}g.fillStyle='#1f8f9a66';g.fillRect(0,Y,w,C);
  for(let i=y;i<y+n;i++)if(dong(i)){g.fillStyle='#0f6f7a2e';g.fillRect(0,i===y?Y:oy+i*ch,w,ch+9*sc)}
  const b=g.createLinearGradient(0,Y,0,Y+16*sc);b.addColorStop(0,'#0f5f6a66');b.addColorStop(1,'#0f5f6a00');g.fillStyle=b;g.fillRect(0,Y,w,16*sc);g.restore();
  for(const[v,d]of[[Y,1],[Y+C,-1]]){g.beginPath();g.moveTo(-5,v-5*d*sc);for(let a=-5;a<=w+12;a+=12)g.lineTo(a,v+(2+rd()*4)*d*sc);g.lineTo(w+12,v-5*d*sc);g.closePath();g.fillStyle='#cfa673';g.fill();g.strokeStyle='#5a3b22';g.lineWidth=1.5;g.stroke();for(let a=rd()*20;a<w;a+=(14+rd()*26)*sc){g.strokeStyle=rd()<.5?'#5f9a55':'#8fb96a';g.lineWidth=2;const z=v-3*d*sc;g.beginPath();g.moveTo(a-4*sc,z-8*sc);g.lineTo(a,z);g.lineTo(a+4*sc,z-9*sc);g.stroke()}}}
 // ô đặt quân
 for(let y=0;y<HANG;y++){const Y=oy+y*ch,n=t.nuoc.includes(y);if(t.hang.includes(y))for(let c=0;c<(t.don?6:COT);c++){if(n){g.beginPath();g.roundRect(ox+c*cw+3,Y+4,cw-6,ch-9,Math.min(cw,ch)*.22);g.fillStyle=(c+y)%2?'#ffffff3d':'#ffffff2b';g.fill();g.strokeStyle='#e9fbf88c';g.lineWidth=1.5;g.stroke()}else oDat(ox+c*cw,Y,cw,ch,sc,c,y,rd,t.dem)}
  else for(const[k,v,cao,d]of SONG[y%SONG.length])dat(ox+v*cw,Y+ch*d,sc,()=>{g.strokeStyle='#eafaf4b0';g.lineWidth=1.6;g.beginPath();g.ellipse(0,-1,cao*.5,cao*.09,0,0,TAU);g.stroke();ha(k,cao)})}
 for(const[c,y]of t.da)dat(ox+(c+.5)*cw,oy+(y+.9)*ch,sc,()=>{bong(0,-2,27,7);ha('tang',52)});
 // thành lũy bên trái: mỗi hàng có giặc là một cổng để voi xông ra, hàng sông là tường kín
 {const X=ox-4*sc,W=X-sl,i=HINH[THANHDA.has(t.id)?'thanhda':'thanhdat'],iw=379,ih=i?.naturalHeight||352,dinh=ih-294,k=(ch+1)/294;g.fillStyle='#4a2c1c';g.fillRect(0,oy-4,X,h);
 if(i?.naturalWidth)for(let y=-1;y<HANG;y++){const Y=y<0?oy-ih*k+ch*.34:oy+y*ch-dinh*k,cg=y>=0&&t.hang.includes(y),VW=Math.min(W,ch*1.25),kx=cg?Math.min(k,VW/190):k;
  if(cg){const sw=Math.min(iw,VW/kx),sx=Math.max(0,188-sw/2);g.drawImage(i,sx,0,sw,ih,X-sw*kx,Y,sw*kx,ih*k);for(let a=X-sw*kx;a>0;a-=96*k)g.drawImage(i,0,0,96,ih,a-96*k+.5,Y,96*k,ih*k)}
  else for(let a=X,n=0;a>0;a-=92*k,n++)g.drawImage(i,n%2?4:283,0,92,ih,a-92*k-.5,Y,92*k+1,ih*k)}
 if(t.dem){g.fillStyle='#0b1a4a70';g.fillRect(0,oy-4,X,h)}
 const b=g.createLinearGradient(X,0,X+16*sc,0);b.addColorStop(0,'#1a0f08a0');b.addColorStop(1,'#1a0f0800');g.fillStyle=b;g.fillRect(X,oy,16*sc,h);g.fillStyle='#24150d';g.fillRect(X-1,oy-2,2.5*sc,h);
 const z=oy/(W>70?104:96);dat(sl+W*.5,oy-2,z,()=>ha('choi',100,8))}
 const v=g.createLinearGradient(0,oy,0,oy+12*sc);v.addColorStop(0,'#0000002e');v.addColorStop(1,'#00000000');g.fillStyle=v;g.fillRect(ox,oy,w,12*sc)}
