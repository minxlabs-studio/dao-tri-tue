// Luật chơi: thuần dữ liệu, không đụng màn hình. Đơn vị là ô; bản đồ rộng W, cao H.
const W=9,H=12,KEO=.7,SKILL_HOI=40;
// Mỗi tháp có 3 cấp; lên cấp 3 thì chọn một trong hai nhánh (số liệu nhánh đè lên số liệu cấp 3).
// st = sức đánh, nh = giây giữa hai phát, tam = tầm bắn.
const THAP={
 no:{ten:'Chòi nỏ',gia:[50,45,90],st:[7,12,21],nh:.7,tam:[2.3,2.5,2.8],mo:'Bắn nhanh, trúng một tên. Yếu với lính mặc giáp.',
  nhanh:[{ten:'Nỏ liên châu',mo:'Bắn liên tục',st:14,nh:.38},{ten:'Nỏ xuyên giáp',mo:'Bắn xa, xuyên giáp',st:46,nh:1.3,tam:3.2,xuyen:true}]},
 da:{ten:'Máy ném đá',gia:[90,75,140],st:[16,28,48],nh:1.9,tam:[2.5,2.7,3],no:.95,mo:'Chậm nhưng đá rơi trúng cả đám, xuyên được giáp.',
  nhanh:[{ten:'Đá tảng',mo:'Nổ rộng, rất đau',st:58,nh:2.1,no:1.2},{ten:'Đá lửa',mo:'Giặc cháy thêm 3 giây',st:32,lua:13}]},
 trong:{ten:'Trống đồng',gia:[80,60,110],tang:[.25,.4,.6],tam:[1.8,2.1,2.5],mo:'Không bắn. Tiếng trống giúp tháp ở gần bắn nhanh hơn.',
  nhanh:[{ten:'Trống thúc quân',mo:'Tháp bắn nhanh hơn hẳn',tang:.7},{ten:'Trống trấn giặc',mo:'Làm giặc gần đó khựng lại',tang:.4,tran:5}]},
 chong:{ten:'Bãi chông',gia:[35,30,60],st:[5,10,18],tam:[.6,.6,.6],cham:.5,max:4,mo:'Đặt ngay trên đường. Giặc đi qua bị chậm và mất máu.',
  nhanh:[{ten:'Chông sắt',mo:'Đâm rất đau',st:28},{ten:'Hố bùn',mo:'Giặc đi cực chậm',st:10,cham:.28}]},
 linh:{ten:'Trại lính',gia:[60,45,90],st:[8,13,20],mau:[60,105,170],so:[2,2,3],tam:[1.7,1.9,2.2],mo:'Lính ra đường, mỗi người chặn một tên giặc. Không cản được xe phá thành và chủ tướng.',
  nhanh:[{ten:'Giáo dài',mo:'Lính đánh đau hơn',st:34},{ten:'Khiên lớn',mo:'Lính đứng rất lâu',mau:380}]},
 rao:{ten:'Rào tre',gia:[40,35,60],mau1:[330,620,1100],mo:'Không bắn. Chắn cả hàng để giặc dừng lại.',nhanh:[{ten:'Rào dày',mo:'Rất bền',mau1:1500},{ten:'Rào gai',mo:'Giặc chạm vào bị đau',mau1:900,gai:22}]},
 ruong:{ten:'Ruộng lúa',gia:[45,40,70],thu:[12,18,25],mo:'Cứ 5 giây lại cho thêm lương.',nhanh:[{ten:'Kho thóc',mo:'Nhiều lương hơn',thu:34},{ten:'Hậu cần',mo:'Chữa các tháp ở gần',thu:20,chua:14}]},
 cay:{ten:'Ngả cây',gia:[8],mo:'Chắn lối rừng, bắt giặc đi vòng.'},
 duoc:{ten:'Đuốc',gia:[20],mo:'Soi sáng rộng để tháp nhìn thấy giặc.'},
 hao:{ten:'Đào hào',gia:[8],mo:'Nối dài hào. Tháp chỉ đặt được trong hào.'}};
const MAU_T={no:70,da:85,trong:70,ruong:55,duoc:40};
// số liệu thật của một tháp, tính cả cấp và nhánh
function chiSo(t){const r=chiSo0(t),d=t.dia;if(d&&hopDia(t.k,d)){if(d==='go'){r.tam=+(r.tam*1.2).toFixed(2);r.st*=1.3}else if(d==='lang'){if(r.tang)r.tang+=.2;if(t.k==='trong')r.tam*=1.2;if(r.mau){r.mau=Math.round(r.mau*1.5);r.st*=1.3}if(r.thu)r.thu=Math.round(r.thu*1.35)}else if(d==='hem')r.st*=2}for(const a in t.ks)if(r[a])r[a]*=t.ks[a];if(t.ks?.mau)r.mau=Math.round(r.mau);return r}
function chiSo0(t){const q=THAP[t.k],r={};for(const a of['st','tam','tang','mau','so','mau1','thu'])if(q[a])r[a]=q[a][t.cap];for(const a of['nh','no','cham'])if(q[a])r[a]=q[a];return t.cap===2&&q.nhanh?Object.assign(r,q.nhanh[t.nhanh||0]):r}
// Địa hình: gò cao (bắn xa, đau), bụi rậm (đòn đầu bất ngờ), đất làng (lính, trống, ruộng mạnh hơn), khúc hẹp trên đường (chông đau gấp đôi)
const DIA={go:['no','da'],bui:['no','da','linh'],lang:['linh','trong','ruong'],hem:['chong']},hopDia=(k,d)=>!!DIA[d]?.includes(k),PHUC_NHAN=3;
const mauToi=t=>chiSo(t).mau1||(MAU_T[t.k]||80)*(1+.5*t.cap);
const GIAC={
 bo:{ten:'Lính bộ',hp:26,v:.95,tien:5,mang:1,danh:5,meo:'Đi chậm, đông người.'},
 ky:{ten:'Kị binh',hp:24,v:1.7,tien:6,mang:1,danh:7,meo:'Rất nhanh. Cho trại lính chặn lại.'},
 giap:{ten:'Lính giáp',hp:58,v:.72,tien:9,mang:1,danh:9,giap:.35,meo:'Chịu tên rất tốt. Dùng máy ném đá hoặc bãi chông.'},
 xe:{ten:'Xe phá thành',hp:230,v:.5,tien:24,mang:3,giap:.55,meo:'Lính không cản được. Dồn đá vào nó.'},
 tuong:{ten:'Chủ tướng',hp:620,v:.55,tien:60,mang:6,giap:.6,meo:'Rất trâu, lính không cản được. Để dành tuyệt chiêu.'}};
const MUC={de:{ten:'Dễ',hp:.68,mang:20,tien:60},vua:{ten:'Vừa',hp:1.06,mang:15,tien:0},kho:{ten:'Khó',hp:1.2,mang:10,tien:0}};
// Kiểu chung của các đợt: [loại, số tên, cách nhau mấy giây, chờ mấy giây]. Trận nhiều đường thì mỗi nhóm chia ra các đường.
const MAU_DOT=[[['bo',8,1.1]],[['bo',12,.75]],[['ky',8,.9]],[['bo',10,.7],['giap',4,1.5,4]],[['ky',12,.6],['bo',9,.6,3]],[['giap',10,1.1]],[['xe',2,5],['bo',15,.5,2]],[['ky',15,.45],['giap',8,1,5]],[['xe',4,4],['giap',10,.9,3]],[['bo',14,.5],['tuong',1,1,5],['ky',12,.5,9],['giap',8,1,12]]];
const NHANH_DOT=[0,2,1,4,3,7,5,6,8,9]; // trận nhiều kị binh: kị binh ra sớm
function taoDot(np=1,ky=false){return(ky?NHANH_DOT:[0,1,2,3,4,5,6,7,8,9]).map((a,w)=>MAU_DOT[a].flatMap(([k,n,c,c0=0],i)=>np===1||n<2?[[k,n,c,(w+i)%np,c0]]:
  Array.from({length:Math.min(np,w<2?2:3)},(_,z,m=Math.min(np,w<2?2:3))=>[k,Math.ceil(n/m),c*m*.8,(w+i*2+z)%np,c0+z*c*.6])))}
// duong: các điểm gấp khúc. chan: ô không xây được. che: duong (mặc định) | hang (giữ từng hàng) | mecung | troi.
// Mỗi trận có một luật riêng, xem LUAT_RIENG trong su.js.
const BAN={
 loa:{skin:'xua',mo:{no:0,chong:1,linh:2,da:3,trong:5},duong:[[[-1,1],[7,1],[7,10],[1,10],[1,3],[5,3],[5,8],[3,8],[3,5]]],chan:[[0,0],[8,0],[8,11],[0,11],[4,5],[4,4],[3,4],[5,4],[5,5],[8,5]],tien:150,he:1.55,skill:{loai:'ban',bk:1.9}},
 langbac:{skin:'xua',voi:true,duong:[[[-1,2],[3,2],[3,5],[7,5],[7,8],[2,8],[2,11]]],chan:[[0,5],[8,2],[0,10],[8,11],[1,11],[3,11]],tien:190,he:2.3,skill:{loai:'so',giay:3}},
 datrach:{skin:'xua',dem:true,dung:['no','da','chong','linh','duoc'],duong:[[[8,-1],[8,2],[1,2],[1,5],[6,5],[6,8],[3,8],[3,11]]],chan:[[2,11],[4,11],[0,8],[8,6]],lay:[[3,2],[4,2],[5,2],[3,5],[4,5],[5,8]],tien:170,he:1.18,skill:{loai:'ban',bk:1.6,ghim:2}},
 bd938:{skin:'thuy',trieu:'tu',dung:['no','da','chong','linh'],duong:[[[4,12],[4,9],[7,9],[7,5],[2,5],[2,2],[5,2],[5,0]]],chan:[[4,0],[6,0]],tien:170,he:1.78,skill:{loai:'ban',bk:1.6}},
 tong981:{skin:'xua',thuy:[0],duong:[[[1,-1],[1,4],[3,4],[3,7],[1,7],[1,10],[3,10]],[[7,-1],[7,3],[5,3],[5,7],[7,7],[7,10],[5,10]]],chan:[[4,10],[4,11],[3,11],[5,11]],tien:190,he:0.62,skill:{loai:'so',giay:4.5}},
 nguyet:{skin:'xua',che:'hang',dung:['no','da','trong','rao','ruong'],duong:[2,3,4,5,6].map(x=>[[x,-1],[x,11]]),chan:[],song:[3,4],tien:230,he:1.5,skill:{loai:'so',giay:4.5}},
 dbd1258:{skin:'xua',doi:true,ky:true,duong:[[[-1,0],[7,0],[7,3],[1,3],[1,6],[7,6],[7,9],[1,9],[1,11]]],chan:[[0,11],[2,11],[8,11]],tien:230,he:3.4,skill:{loai:'ban',bk:1.8}},
 hamtu:{skin:'thuy',khi:14,duong:[[[-1,3],[4,3],[4,1],[7,1],[7,6],[2,6],[2,9],[6,9],[6,11]]],chan:[[5,11],[7,11]],tien:170,he:1.28,skill:{loai:'hang',giay:7}},
 bd1288:{skin:'thuy',trieu:'tay',truoc:true,dung:['no','da','chong','linh'],duong:[[[2,-1],[2,3],[6,3],[6,6],[1,6],[1,9],[5,9],[5,11]]],chan:[[4,11],[6,11]],tien:330,he:2.1,skill:{loai:'rut',giay:8}},
 totdong:{skin:'xua',im:true,duong:[[[8,-1],[8,3],[4,3],[4,1],[1,1],[1,6],[6,6],[6,9],[3,9],[3,11]]],chan:[[2,11],[4,11],[0,9]],lay:[[3,6],[4,6],[5,6]],tien:190,he:1.18,skill:{loai:'hieu',giay:6}},
 lang:{skin:'xua',ky:true,duong:[[[4,-1],[4,1],[1,1],[1,4],[6,4],[6,7],[2,7],[2,9],[7,9],[7,11]]],o:[[2,2],[3,3],[5,3],[2,5],[5,5],[7,5],[4,6],[7,7],[3,8],[5,8],[1,8],[5,10]],chan:[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[8,2],[8,3],[8,4],[8,5],[8,6],[0,8],[0,9],[7,0],[8,0],[6,11],[8,11],[3,5]],lay:[[3,4],[4,4],[5,4],[3,7],[4,7],[5,7]],tien:170,he:1.6,skill:{loai:'ban',bk:1.5,ghim:2}},
 rachgam:{skin:'thuy',phao:1,quay:true,duong:[[[-1,1],[6,1],[6,4],[2,4],[2,7],[6,7],[6,11]]],chan:[[5,11],[7,11]],tien:180,he:1.17,skill:{loai:'ban',bk:1.8}},
 ngochoi:{skin:'xua',phao:1,thantoc:13,duong:[[[4,-1],[4,2],[7,2],[7,5],[1,5],[1,8],[5,8],[5,11]]],chan:[[4,11],[6,11]],lay:[[3,5],[4,5]],tien:260,he:1.0,skill:{loai:'hang',giay:7}},
 danang:{skin:'phap',phao:1,ban:true,song:[0,1],duong:[[[3,-1],[3,3],[7,3],[7,6],[1,6],[1,9],[5,9],[5,11]]],chan:[[4,11],[6,11]],tien:190,he:0.63,skill:{loai:'so',giay:4}},
 caugiay:{skin:'phap',phao:1,it:6,song:[5],duong:[[[-1,2],[5,2],[5,7],[2,7],[2,10],[7,10],[7,11]]],chan:[[6,11],[8,11]],tien:200,he:1.32,skill:{loai:'ban',bk:1.6,ghim:1.5}},
 vietbac:{skin:'moi',che:'mecung',dung:['no','da','trong','chong','cay'],duong:[[[4,-1],[4,11]]],chan:[[1,3],[7,3],[2,7],[6,7],[3,11],[5,11]],tien:240,he:0.58,skill:{loai:'ban',bk:1.7}},
 dbp:{skin:'moi',dung:['no','da','trong','chong','linh','hao'],hao:[[5,11],[5,10],[5,9],[4,10],[6,10]],duong:[[[1,-1],[1,2],[6,2],[6,5],[2,5],[2,8],[7,8],[7,11]]],chan:[[6,11],[8,11]],tien:200,he:1.34,skill:{loai:'ban',bk:2}},
 hanoi:{skin:'troi',che:'troi',duong:[[[-1,1],[4,6]],[[4,-2],[4,6]],[[9,1],[4,6]],[[-1,9],[4,6]],[[9,10],[4,6]]],chan:[[3,6],[4,6],[5,6],[3,5],[4,5],[5,5],[4,7],[4,4]],tien:200,he:0.64,skill:{loai:'hang',giay:7}}};
const o2=(x,y)=>x+','+y;
// Hai điểm phục kích của mỗi trận, người chơi tự chạm để kích hoạt, mỗi đợt dùng được một lần.
const BAY={loa:['da','phuc'],langbac:['lua','phuc'],datrach:['lua','phuc'],bd938:['phuc','lua'],tong981:['lut','phuc'],nguyet:['lua','phuc'],dbd1258:['phuc','lua'],hamtu:['lua','phuc'],bd1288:['phuc','lua'],totdong:['lut','phuc'],lang:['da','phuc'],rachgam:['phuc','phuc'],ngochoi:['lua','phuc'],danang:['phuc','lua'],caugiay:['lua','phuc'],vietbac:['min','phuc'],dbp:['min','phuc'],hanoi:['phuc','phuc']};
const DIA_RIENG={nguyet:{go:[[2,8],[6,8]],bui:[[3,6],[5,7]],lang:[[3,10]]},vietbac:{go:[[3,6],[6,4]],bui:[[5,7],[2,9]],lang:[[6,10]]},dbp:{go:[[4,7],[4,4]],bui:[[6,7],[2,3]],lang:[[4,10]]}};
const BAY_RIENG={nguyet:[{x:1,y:6,cx:4,cy:3.6,r:3},{x:7,y:6,cx:4,cy:6,r:3}],vietbac:[{x:2,y:4,r:2.2},{x:6,y:8,r:2.2}],hanoi:[{x:1,y:3,r:2.3},{x:7,y:8,r:2.3}]};
function datDia(b,k){const od=b.che==='duong'?oDuong(b):new Set,dg=[...od].map(c=>c.split(',').map(Number)),chan=new Set(b.chan.map(c=>o2(...c))),H2=Math.hypot,lay=new Set((b.lay||[]).map(c=>o2(...c)));
  const trong=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&!od.has(o2(x,y))&&!chan.has(o2(x,y))&&!(b.song||[]).includes(y);b.dia={};b.co=b.o||null;
  b.bay=(BAY_RIENG[k]||BAY[k].map((_,i)=>{const pi=b.duong.length>1?i:0,p=b.duong[pi],n=daiDuong(p);let c=null,v=1e9;for(let d=n*(i?.56:.24);d<n*(i?.84:.5);d+=.5){const q=cho(p,d);for(let x=0;x<W;x++)for(let y=0;y<H;y++){const z=H2(q.x-x,q.y-y);if(z<1.05&&(trong(x,y)||chan.has(o2(x,y))&&k==='lang'&&y<10)){const e=z+Math.abs(d/n-(i?.68:.36))+(b.hao?.some(h=>h[0]===x&&h[1]===y)?9:0)+(b.o?.some(h=>h[0]===x&&h[1]===y)?3:0)+(y<1?3:0);if(e<v){v=e;c={x,y,cx:q.x,cy:q.y,pi,sd:d,r:1.6}}}}}return c})).map((c,i)=>({...c,cx:c.cx??c.x,cy:c.cy??c.y,loai:BAY[k][i]}));
  for(const c of b.bay){b.chan.push([c.x,c.y]);chan.add(o2(c.x,c.y));if(b.o)b.o=b.o.filter(h=>h[0]!==c.x||h[1]!==c.y)}
  const dem=(x,y)=>dg.filter(([a,c])=>H2(a-x,c-y)<=2.35).length;
  if(!b.o&&!b.hao&&(b.che==='duong'||b.che==='troi')){const u=[];for(let x=0;x<W;x++)for(let y=0;y<H;y++)if(trong(x,y)){if(b.che==='troi'){const d=H2(x-4,y-6);if(d<=3.7)u.push([x,y,9-d])}else{const d=Math.min(...dg.map(([a,c])=>H2(a-x,c-y)));if(d<1.45)u.push([x,y,dem(x,y)+(d<1.05?1:-1.5)])}}
    b.o=[];while(b.o.length<(b.it?12:14)&&u.length){let m=0,v=-99;u.forEach(([x,y,s],i)=>{const e=s-5*b.o.filter(([a,c])=>H2(a-x,c-y)<1.1).length-1.5*b.o.filter(([a,c])=>H2(a-x,c-y)<1.5).length-(b.bay.some(c=>H2(c.x-x,c.y-y)<1.1)?7:0)-(x+y)%2*.5;if(e>v){v=e;m=i}});const[x,y]=u.splice(m,1)[0];b.o.push([x,y])}}
  const gan2=(d,x,y,r)=>Object.keys(b.dia).some(c=>{const[a,e]=c.split(',').map(Number);return b.dia[c]===d&&H2(a-x,e-y)<r}),ds=DIA_RIENG[k];
  if(ds)for(const d in ds)for(const c of ds[d])b.dia[o2(...c)]=d;
  else{const o=b.o.slice().sort((a,c)=>dem(...c)-dem(...a)||a[1]-c[1]);for(const[d,n]of[['go',2],['bui',2],['lang',1]])for(const[r,xa]of[[3.2,2.1],[2.5,1.9],[2,1.4],[1,1.3]]){for(const[x,y]of d==='bui'?o.slice(2):o){if(Object.values(b.dia).filter(q=>q===d).length>=n)break;if(!b.dia[o2(x,y)]&&!gan2(d,x,y,r)&&!b.bay.some(c=>H2(c.x-x,c.y-y)<xa)&&!Object.keys(b.dia).some(c=>{const[a,e]=c.split(',').map(Number);return H2(a-x,e-y)<xa}))b.dia[o2(x,y)]=d}}}
  if(b.che==='duong'&&b.dung.includes('chong'))b.duong.forEach(p=>{const n=daiDuong(p);let m=null,v=-1;for(let d=Math.round(n*.25);d<n*.8;d++){const q=cho(p,d),x=Math.round(q.x),y=Math.round(q.y);if(!od.has(o2(x-q.hx,y-q.hy))||!od.has(o2(x+q.hx,y+q.hy))||od.has(o2(x-q.hy,y+q.hx))||od.has(o2(x+q.hy,y-q.hx))||lay.has(o2(x,y))||b.dia[o2(x,y)])continue;
    const e=Math.min(2.5,...b.bay.map(c=>H2(c.x-x,c.y-y)),...Object.keys(b.dia).map(c=>{const[a,z]=c.split(',').map(Number);return H2(a-x,z-y)}));if(e>v){v=e;m=o2(x,y)}}if(m)b.dia[m]='hem'})}
for(const k in BAN){const b=BAN[k];b.id=k;b.che=b.che||'duong';b.dung=b.dung||['no','da','trong','chong','linh'];b.dot=taoDot(b.duong.length,b.ky)}
function oDuong(b){const s=new Set;for(const p of b.duong)for(let i=1;i<p.length;i++){const[a,c]=p[i-1],[d,e]=p[i],n=Math.abs(d-a)+Math.abs(e-c);
  for(let k=0;k<=n;k++)s.add(o2(a+Math.sign(d-a)*k,c+Math.sign(e-c)*k))}return s}
const daiDuong=p=>p.slice(1).reduce((t,[x,y],i)=>t+Math.hypot(x-p[i][0],y-p[i][1]),0);
function cho(p,d){ // điểm cách đầu đường d ô
  for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[x,y]=p[i],n=Math.hypot(x-a,y-b);if(d<=n&&n||i===p.length-1){const t=Math.max(0,Math.min(1,d/(n||1)));return{x:a+(x-a)*t,y:b+(y-b)*t,hx:(x-a)/(n||1),hy:(y-b)/(n||1)}}d-=n}}
for(const k in BAN)datDia(BAN[k],k);
// mê cung: tìm đường ngắn nhất từ ô (x,y) tới thành, tránh tháp; them = ô đang định xây
function timDuong(G,x,y,them){const c=new Set(G.chan),[gx,gy]=G.b.duong[0].at(-1);for(const t of G.thap)if(t.k!=='chong')c.add(o2(t.x,t.y));if(them)c.add(them);
  const q=[[x,y]],tu={[o2(x,y)]:null};while(q.length){const[a,b]=q.shift();if(a===gx&&b===gy){const r=[];let k=o2(a,b);while(k){r.unshift(k.split(',').map(Number));k=tu[k]}return r}
    for(const[i,j]of[[0,1],[1,0],[-1,0],[0,-1]]){const u=a+i,v=b+j,k=o2(u,v);if(u<0||v<0||u>=W||v>=H||k in tu||c.has(k))continue;tu[k]=o2(a,b);q.push([u,v])}}return null}
function veLai(G){const r=timDuong(G,4,0);G.duong=[[[4,-1],...r]];for(const e of G.giac){const x=Math.round(e.x),y=Math.max(0,Math.round(e.y)),p=timDuong(G,x,y);if(p){e.p=[[e.x,e.y],...p];e.d=0;e.dai=daiDuong(e.p)}}}
function vanMoi(ban,muc,hoc=false,kem=''){const ke1=hopKe(BAN[ban],kem)?KE[kem]:null; // hoc: ván đầu tiên, tháp mở dần theo đợt
  const b=BAN[ban],m=MUC[muc];
  return{ban,muc,b,hoc,vohan:false,thuong:0,duong:b.duong,rut:0,can:b.trieu!=='tu'&&!b.trieu,khi:0,say:0,hieu:0,hieuRoi:false,ke:0,voi:b.voi?{x:4,y:7,tx:4,ty:7,huong:1}:null,hao:b.hao?new Set(b.hao.map(c=>o2(...c))):null,oco:b.o?new Set(b.o.map(c=>o2(...c))):null,ke1,kem:ke1?kem:'',tien:b.tien+m.tien+(ke1?.tien||0),mang:m.mang+(ke1?.mang||0),max:m.mang+(ke1?.mang||0),dot:0,thap:[],giac:[],dan:[],bay:b.bay.map(c=>({...c,san:true})),vung:[],lan:[],hang:[],chay:false,t:0,hoi:0,so:0,diet:0,het:'',su:[],id:0,
   od:b.che==='duong'?oDuong(b):new Set,chan:new Set(b.chan.map(c=>o2(...c))),lay:new Set((b.lay||[]).map(c=>o2(...c)))}}
const taiO=(G,x,y)=>G.thap.find(t=>t.x===x&&t.y===y);
const moO=(G,k)=>G.hoc&&G.b.mo?.[k]>G.dot?G.b.mo[k]:0; // còn khóa thì trả về số đợt phải qua
// Binh thư: thắng trận nào thì được kế của trận đó, mỗi trận mang theo một kế. th: nhân số liệu của loại tháp ('*' là mọi tháp).
const KE={loa:{th:{no:{nh:.88}}},langbac:{th:{trong:{tam:1.25}}},datrach:{bui:4},bd938:{th:{chong:{st:1.4}}},tong981:{tra:6},nguyet:{mang:3},dbd1258:{hp:.94},hamtu:{th:{linh:{mau:1.3,st:1.2}}},bd1288:{bay:1.5,giu:2},totdong:{th:{da:{st:1.15}}},lang:{dau:['tuong',1.3]},rachgam:{th:{'*':{tam:1.06}}},ngochoi:{som:2},danang:{tien:40},caugiay:{re:.9},vietbac:{ban:1},dbp:{th:{da:{no:1.2}}},hanoi:{dau:['xe',1.25]}};
// kế có tác dụng ở trận này không
const hopKe=(b,id)=>{const q=KE[id];return !!q&&id!==b.id&&(!q.th||!!q.th['*']||Object.keys(q.th).some(k=>b.dung.includes(k)))&&(!q.bui||Object.values(b.dia).includes('bui'))&&(!q.som||!b.thantoc&&!b.truoc&&!b.im)};
const gan1=(G,t)=>{const q=G.ke1;if(q?.th)t.ks=q.th[t.k]||q.th['*'];if(q?.re)t.re=q.re;if(q?.ban)t.ban1=1;return t};
const KE4=[[0,1],[1,0],[-1,0],[0,-1]];
const demThap=G=>G.thap.filter(t=>t.k!=='cay'&&t.k!=='duoc').length;
function xayDuoc(G,k,x,y){const b=G.b;if(!b.dung.includes(k)||moO(G,k)||b.truoc&&G.chay)return false;if(x<0||y<0||x>=W||y>=H||taiO(G,x,y)||G.chan.has(o2(x,y)))return false;
  if(b.it&&demThap(G)>=b.it)return false;
  const d=G.od.has(o2(x,y)),s=(b.song||[]).includes(y);
  if(b.che==='hang')return x>=2&&x<=6&&y>=5&&y<=10;
  if(k==='chong'){if(G.thap.filter(t=>t.k==='chong').length>=THAP.chong.max)return false;if(b.che==='duong'){return d&&!b.duong.some(p=>p.at(-1)[0]===x&&p.at(-1)[1]===y)}return b.che==='troi'||!(x===4&&(y===0||y===11))}
  if(d||s)return false;
  if(b.che==='mecung'){if(x===4&&(y===0||y===11)||G.giac.some(e=>gan(e,x,y)<.95))return false;return !!timDuong(G,4,0,o2(x,y))&&G.giac.every(e=>!!timDuong(G,Math.round(e.x),Math.max(0,Math.round(e.y)),o2(x,y)))}
  if(G.oco)return G.oco.has(o2(x,y));
  if(G.hao){const co=G.hao.has(o2(x,y));return k==='hao'?!co&&KE4.some(([i,j])=>G.hao.has(o2(x+i,y+j))):co}
  return true}
function xay(G,k,x,y){const g=THAP[k].gia[0];if(G.tien<g||!xayDuoc(G,k,x,y))return null;G.tien-=g;if(k==='hao'){G.hao.add(o2(x,y));return{k}}
  const t={k,x,y,cap:0,cho:0,chi:g,goc:-1.57,giat:0,dia:G.b.dia[o2(x,y)]};gan1(G,t);t.hp=mauToi(t);G.thap.push(t);if(k==='linh')dongQuan(G,t);if(G.b.che==='mecung'&&k!=='chong')veLai(G);return t}
const giaNang=t=>t.cap<THAP[t.k].gia.length-1?Math.round(THAP[t.k].gia[t.cap+1]*(t.re||1)):0;
const suaGia=t=>Math.round(t.chi*.15);
function sua(G,t){if(!t.hong||G.tien<suaGia(t))return false;G.tien-=suaGia(t);t.hong=false;t.hp=mauToi(t);return true}
function nang(G,t,nhanh=0){const g=giaNang(t);if(!g||G.tien<g||G.b.truoc&&G.chay)return false;G.tien-=g;t.chi+=g;t.cap++;if(t.cap===2)t.nhanh=nhanh;t.hp=mauToi(t);if(t.k==='linh')themLinh(t);return true}
/* trại lính: lính đứng ở điểm t.moc trên đường */
const diemDuong=G=>G.duong.flatMap(p=>{const n=daiDuong(p),r=[];for(let d=0;d<=n-.8;d+=.25)r.push(cho(p,d));return r.filter(q=>q.x>=-.2&&q.y>=-.2)});
function dongQuan(G,t,x=t.x,y=t.y){const r=chiSo(t).tam,d=diemDuong(G).filter(p=>gan(p,t.x,t.y)<=r).sort((a,b)=>gan(a,x,y)-gan(b,x,y))[0];
  if(!d||(x!==t.x||y!==t.y)&&gan(d,x,y)>.8)return false;t.moc={x:d.x,y:d.y};themLinh(t);return true}
function themLinh(t){const c=chiSo(t);t.linh=t.linh||[];if(!t.moc)return;while(t.linh.length<c.so)t.linh.push({x:t.x,y:t.y,hp:c.mau,cho:0,e:0});
  const n=t.linh.length;t.linh.forEach((l,i)=>{const a=n===2?[[-.2,-.13],[.2,.17]]:[[-.24,-.12],[.24,-.06],[0,.22]];l.dx=a[i][0];l.dy=a[i][1];if(l.cho<=0)l.hp=c.mau;l.max=c.mau})}
function buocLinh(G,t,dt){const c=chiSo(t);if(!t.moc)return;for(const l of t.linh){
  if(l.cho>0){l.cho-=dt;if(l.cho<=0){l.hp=l.max;l.x=t.x;l.y=t.y;l.e=0}continue}
  const tx=t.moc.x+l.dx,ty=t.moc.y+l.dy,d=Math.hypot(tx-l.x,ty-l.y);l.di=d>.05;if(l.di){const b=Math.min(d,1.8*dt);l.x+=(tx-l.x)/d*b;l.y+=(ty-l.y)/d*b}
  let e=l.e&&G.giac.find(e=>e.id===l.e&&e.hp>0);if(e&&gan(e,l.x,l.y)>.75){e.giu=0;e=null}
  if(!e){l.e=0;e=G.giac.find(e=>e.hp>0&&!e.giu&&GIAC[e.k].danh&&gan(e,l.x,l.y)<.45);if(e){l.e=e.id;e.giu=1;if(t.dia==='bui'){e.so=Math.max(e.so,.8);trung(G,e,c.st*2.5,true);G.su.push({t:'phuc',x:l.x,y:l.y})}}}
  if(e){l.huong=e.x<l.x?-1:1;trung(G,e,c.st*dt,true);if(!(e.so>0))l.hp-=GIAC[e.k].danh*(1+.1*(G.dot-1))*dt;if(l.hp<=0){l.cho=7;e.giu=0;l.e=0;G.su.push({t:'nga',x:l.x,y:l.y})}}
  else l.hp=Math.min(l.max,l.hp+8*dt)}}
const giaBan=t=>Math.round(t.chi*(t.ban1?1:KEO));
function ban(G,t){for(const l of t.linh||[]){const e=G.giac.find(e=>e.id===l.e);if(e)e.giu=0}G.tien+=giaBan(t);G.thap=G.thap.filter(x=>x!==t);if(G.b.che==='mecung')veLai(G)}
// đợt thứ i; quá đợt cuối (giữ thành vô tận) thì lặp các đợt khó và mỗi lần đông hơn
function layDot(G,i){const d=G.b.dot;if(i<d.length)return d[i];if(!G.vohan)return null;const j=i-d.length;return d[d.length-5+j%5].map(([k,n,c,a,b])=>[k,Math.ceil(n*(1.15+j*.07)),c*.9,a,b])}
const goiSom=G=>!G.b.thantoc&&!G.b.truoc&&!G.b.im&&G.chay&&!G.hang.length&&!!layDot(G,G.dot)&&G.giac.length>0;
const thuongSom=G=>(10+Math.min(30,G.giac.length*3))*(G.ke1?.som||1);
function goiDot(G,ep=false){if(G.het||!layDot(G,G.dot)||G.chay&&!goiSom(G)&&!ep)return false;if(G.chay&&!ep)G.tien+=thuongSom(G);G.chay=true;G.raDot=0;G.hieu=0;G.hieuRoi=false;G.ke=G.b.thantoc||0;for(const c of G.bay)c.san=true;
  G.hang=(ep?G.hang:[]).concat(layDot(G,G.dot).flatMap(([k,n,c,d=0,c0=0])=>Array.from({length:n},(_,i)=>({k,d,t:G.t+c0+i*c}))));G.dot++;G.thuong+=(20+5*Math.min(G.dot,12))*(G.b.doi?3.6:G.b.truoc?3.4:1);G.thuong=Math.round(G.thuong);return true}
function sinh(G,q){const p0=G.duong[q.d]||G.duong[0];const s=GIAC[q.k],hp=Math.round(s.hp*MUC[G.muc].hp*G.b.he*(1+.24*(G.dot-1))*(G.dot>10?1.1**(G.dot-10):1)*(G.ke1?.hp||1));
  G.giac.push({tra:G.ke1?.tra>(G.raDot||0),id:++G.id,k:q.k,p:p0,lo:q.d,thuy:G.b.thuy?G.b.thuy.includes(q.d):G.b.skin==='thuy',dai:daiDuong(p0),d:0,hp,max:hp,lech:((G.id*37)%7-3)*.055,dau:0,so:0,x:0,y:0,...cho(p0,0)});G.raDot=(G.raDot||0)+1}
function trung(G,e,n,xuyen){if(e.hp<=0)return;const g=GIAC[e.k].giap;if(g&&!xuyen)n*=g;if(G.ke1?.dau?.[0]===e.k)n*=G.ke1.dau[1];e.hp-=n;e.dau=.12;
  if(e.hp<=0){G.diet++;if(!G.b.doi)G.tien+=GIAC[e.k].tien;if(G.b.khi)G.khi=Math.min(G.b.khi,G.khi+1);G.su.push({t:'chet',e})}}
const gan=(a,x,y)=>Math.hypot(a.x-x,a.y-y);
const chieuDuoc=G=>G.chay&&!G.het&&(G.b.skill.loai==='hieu'?!G.hieuRoi:G.b.khi?G.khi>=G.b.khi:G.hoi<=0);
function tuyetChieu(G,x,y){if(!chieuDuoc(G))return false;const s=G.b.skill;
  if(s.loai==='hieu'){G.hieuRoi=true;G.hieu=s.giay}
  else if(s.loai==='hang')G.say=s.giay;
  else if(s.loai==='rut')G.rut=s.giay;
  else if(s.loai==='so'){if(!G.giac.length)return false;for(const e of G.giac)e.so=e.k==='tuong'?s.giay/2:s.giay}
  else for(const e of G.giac.slice())if(gan(e,x,y)<=s.bk){if(s.ghim)e.so=e.k==='tuong'?s.ghim/2:s.ghim;trung(G,e,45+15*G.dot,true)}
  G.khi=0;G.hoi=s.loai==='hieu'?0:SKILL_HOI;G.su.push({t:'chieu',x,y});return true}
// điểm phục kích trên bản đồ
const bayDuoc=(G,c)=>c.san&&G.chay&&!G.het;
function keoBay(G,c){if(!bayDuoc(G,c))return false;c.san=false;const n=G.dot,kb=G.ke1?.bay||1,dam=(k,so)=>{so=so&&so+(G.ke1?.giu||0);for(const e of G.giac.slice())if(gan(e,c.cx,c.cy)<=c.r){if(so)e.so=Math.max(e.so,e.k==='tuong'?so/2:so);trung(G,e,k*kb,true)}};if(G.ke1?.giu)for(const e of G.giac)if(gan(e,c.cx,c.cy)<=c.r+.3)e.so=Math.max(e.so,e.k==='tuong'?1:2);
  if(c.loai==='da')G.lan.push({p:G.duong[c.pi],d:c.sd+1,het:Math.max(0,c.sd-6),st:(40+17*n)*kb,da:new Set,x:c.cx,y:c.cy});
  else if(c.loai==='lua')G.vung.push({x:c.cx,y:c.cy,r:c.r,t:5,st:(7+3.2*n)*kb});
  else if(c.loai==='phuc')dam(18+9*n,2.6);else if(c.loai==='min')dam(40+19*n,.6);
  else if(c.loai==='lut')for(const e of G.giac.slice())if(G.duong.indexOf(e.p)===c.pi&&Math.abs(e.d-c.sd)<3.2){e.d=Math.max(0,e.d-(e.k==='tuong'?1:2.6));e.giu=0;e.so=Math.max(e.so,.7);trung(G,e,(14+7*n)*kb,true)}
  G.su.push({t:'bay',c});return true}
function buocBay(G,dt){for(const v of G.vung){v.t-=dt;for(const e of G.giac)if(gan(e,v.x,v.y)<=v.r){trung(G,e,v.st*dt,true);e.lua=Math.max(e.lua||0,.5);e.luaSt=e.luaSt||1}}G.vung=G.vung.filter(v=>v.t>0);
  for(const l of G.lan){l.d-=5*dt;Object.assign(l,cho(l.p,Math.max(0,l.d)));for(const e of G.giac)if(!l.da.has(e.id)&&gan(e,l.x,l.y)<.55){l.da.add(e.id);trung(G,e,l.st,true);G.su.push({t:'no',x:e.x,y:e.y,r:.5})}}G.lan=G.lan.filter(l=>l.d>l.het)}
const conLai=e=>e.chay?e.d:e.dai-e.d; // còn bao xa thì thoát
const sangO=(G,x,y)=>G.thap.some(t=>gan(t,x,y)<=(t.k==='duoc'?2.7:1.45)); // trận đêm: chỉ thấy giặc ở gần tháp hoặc đuốc
function hai(G,t,n){if(t.hong||t.k==='chong')return;t.hp-=n;t.dau=.12;if(t.hp>0)return;G.su.push({t:'do',x:t.x,y:t.y});if(G.b.che==='hang')G.thap=G.thap.filter(u=>u!==t);else{t.hp=0;t.hong=true;if(t.linh)for(const l of t.linh){const e=G.giac.find(e=>e.id===l.e);if(e)e.giu=0;l.e=0}}}
function buoc(G,dt){if(G.het)return;if(!G.chay)return;G.t+=dt;G.hoi=Math.max(0,G.hoi-dt);G.say=Math.max(0,G.say-dt);G.hieu=Math.max(0,G.hieu-dt);G.rut=Math.max(0,G.rut-dt);const b=G.b;
  if(b.trieu){const c=b.trieu==='tu'?G.t%21>=12:G.rut>0;if(c!==G.can){G.can=c;G.su.push({t:'trieu',can:c})}}
  if(b.thantoc&&layDot(G,G.dot)&&!G.hang.length&&(G.ke-=dt)<=0){goiDot(G,true);G.su.push({t:'dotmoi'})}
  G.hang=G.hang.filter(q=>q.t>G.t||(sinh(G,q),false));
  if(G.voi){const v=G.voi,d=Math.hypot(v.tx-v.x,v.ty-v.y);if(d>.03){const k=Math.min(d,1.4*dt);v.huong=Math.abs(v.tx-v.x)>.1?Math.sign(v.tx-v.x):v.huong;v.x+=(v.tx-v.x)/d*k;v.y+=(v.ty-v.y)/d*k}v.di=d>.03;v.danh=false}
  buocBay(G,dt);const ch=G.thap.filter(t=>t.k==='chong');
  for(const e of G.giac){if(e.hp<=0)continue;e.dau=Math.max(0,e.dau-dt);
    let v=GIAC[e.k].v*(b.che==='hang'?.6:b.che==='troi'?.5:1);if(e.tra&&e.d>e.dai*.38){e.tra=0;e.so=Math.max(e.so,e.k==='tuong'?1.5:3)}if(G.lay.has(o2(Math.round(e.x),Math.round(e.y))))v*=.7;
    for(const c of ch)if(gan(e,c.x,c.y)<(b.che==='troi'?1.1:THAP.chong.tam[0])){const q=chiSo(c);if(b.trieu&&!G.can)break;const z=b.trieu?3:1;v*=e.k==='tuong'?.75/z:b.trieu?.1:q.cham;trung(G,e,q.st*z*dt,true);if(b.trieu)e.mac=.2;break}
    if(e.lua>0){e.lua-=dt;trung(G,e,e.luaSt*dt,true)}if(e.giu)v=0;
    e.mac=Math.max(0,(e.mac||0)-dt);if(b.doi)trung(G,e,e.max*.014*dt,true);
    if(G.voi&&gan(e,G.voi.x,G.voi.y)<.9){trung(G,e,(6+2.6*G.dot)*dt,true);v*=.65;G.voi.danh=true}
    e.ban=Math.max(0,(e.ban||0)-dt);
    if(b.che==='hang'){const t=G.thap.find(t=>t.x===e.lo+2&&t.y>=e.y&&t.y-e.y<.78);if(t&&!(e.so>0)){v=0;e.danhT=1;hai(G,t,(GIAC[e.k].danh*1.6||45)*(1+.1*(G.dot-1))*dt);const g=chiSo(t).gai;if(g)trung(G,e,g*dt,true)}else e.danhT=0}
    if(b.ban&&!(e.so>0)&&e.y>1.2){const r=e.k==='xe'||e.k==='tuong'?2.6:1.5;const t=G.thap.filter(t=>!t.hong&&t.k!=='chong'&&gan(t,e.x,e.y)<=r)[0];if(t){if(!e.ban){e.ban=e.k==='xe'?1.6:1;hai(G,t,(e.k==='xe'?12:e.k==='tuong'?12:1.6)*(1+.1*G.dot));e.nham={x:t.x,y:t.y}}}}
    if(e.hp<=0)continue;
    if(e.so>0){e.so-=dt;v=0}
    if(b.quay&&!e.chay&&e.k!=='tuong'&&e.hp<e.max*.4&&e.d>4)e.chay=true;
    if(e.chay){e.d-=v*dt;if(e.d<=0){e.hp=0;G.mang-=1;G.su.push({t:'lot',e});if(G.mang<=0){G.mang=0;G.het='thua';return}continue}}else e.d+=v*dt;Object.assign(e,cho(e.p,e.d));
    if(e.d>=e.dai&&e.hp>0){e.hp=0;G.mang-=GIAC[e.k].mang;G.su.push({t:'lot',e});if(G.mang<=0){G.mang=0;G.het='thua';return}}}
  G.giac=G.giac.filter(e=>e.hp>0);
  const tr=G.thap.filter(t=>t.k==='trong').map(t=>({t,x:t.x,y:t.y,c:chiSo(t)}));
  for(const{t,c}of tr)if(c.tran&&!t.hong&&(t.cho-=dt)<=0){const a=G.giac.filter(e=>gan(e,t.x,t.y)<=c.tam);if(a.length){t.cho=c.tran;for(const e of a)e.so=Math.max(e.so,e.k==='tuong'?.4:.9);G.su.push({t:'tran',x:t.x,y:t.y})}}
  for(const t of G.thap){t.dau=Math.max(0,(t.dau||0)-dt);if(t.hong)continue;const cs=chiSo(t);if(cs.thu){t.cho-=dt;if(t.cho<=0){t.cho=5;G.tien+=cs.thu;G.su.push({t:'thu',x:t.x,y:t.y,n:cs.thu})}if(cs.chua)for(const u of G.thap)if(gan(u,t.x,t.y)<=1.5)u.hp=Math.min(mauToi(u),u.hp+cs.chua*dt);continue}
    if(b.im&&!G.hieuRoi)continue;
    if(t.k==='linh'){buocLinh(G,t,dt);continue}const s=chiSo(t);t.giat=Math.max(0,t.giat-dt);if(!s.nh)continue;t.nghi=(t.nghi||0)+dt;t.cho-=dt;if(t.cho>0)continue;
    const r=s.tam,c=G.giac.filter(e=>(b.che==='hang'?e.lo+2===t.x&&e.y<t.y+.2&&e.y>-.3:gan(e,t.x,t.y)<=r&&e.y>-.6&&e.x>-.6&&e.y<H-.4&&e.x<W-.4)&&(!b.dem||sangO(G,e.x,e.y))).sort((a,b)=>conLai(a)-conLai(b))[0];if(!c)continue;
    const nhanh=Math.max(0,...tr.filter(u=>gan(u,t.x,t.y)<=u.c.tam+.01).map(u=>u.c.tang));
    t.cho=s.nh/(1+nhanh+(G.say>0?1:0));t.giat=.18;t.goc=Math.atan2(c.y-t.y,c.x-t.x);const bay=t.k==='no'?gan(c,t.x,t.y)/9:.55,p=t.k==='no'?c:cho(c.p,c.d+(c.so>0||c.giu?0:GIAC[c.k].v*bay*.8));
    G.dan.push({k:t.k,cap:t.cap,x:t.x,y:t.y,e:c,tx:p.x,ty:p.y,t:0,bay,nhanh:t.cap===2?t.nhanh||0:-1,st:s.st,no:s.no,xuyen:s.xuyen,lua:s.lua});if(G.hieu>0)G.dan.at(-1).st*=3;if(t.dia==='bui'&&t.nghi>=3){G.dan.at(-1).st*=G.ke1?.bui||PHUC_NHAN;G.su.push({t:'phuc',x:t.x,y:t.y})}t.nghi=0}
  for(const b of G.dan){b.t+=dt;if(b.k==='no'&&b.e.hp>0){b.tx=b.e.x;b.ty=b.e.y}
    if(b.t>=b.bay){b.xong=1;if(b.k==='no')trung(G,b.e,b.st,b.xuyen);else{G.su.push({t:'no',x:b.tx,y:b.ty,r:b.no,lua:b.lua});for(const e of G.giac)if(gan(e,b.tx,b.ty)<=b.no){trung(G,e,b.st,true);if(b.lua){e.lua=3;e.luaSt=b.lua}}}}}
  G.dan=G.dan.filter(b=>!b.xong);G.giac=G.giac.filter(e=>e.hp>0);
  if(!G.hang.length&&!G.giac.length&&G.thuong){G.chay=false;G.dan=[];G.vung=[];G.lan=[];if(b.ban||b.che==='hang')for(const t of G.thap)if(!t.hong)t.hp=mauToi(t);const th=G.thuong;G.thuong=0;G.tien+=th;G.su.push({t:'xongdot',th});if(!layDot(G,G.dot))G.het='thang';else if(b.thantoc&&!G.vohan){G.chay=true;G.ke=Math.min(G.ke,4)}}}
const saoDat=G=>G.het!=='thang'?0:G.mang>=G.max*.9?3:G.mang>=G.max*.5?2:1;
