// Luật chơi "Giữ lũy": thuần dữ liệu, không đụng màn hình. 5 hàng, 7 cột. x tăng về phía giặc, giặc đi từ phải sang trái.
const HANG=5,COT=7,MEP=7.5;
// gia: lúa. hoi: giây chờ giữa hai lần đặt. mau: máu. Các số khác đọc trong buoc().
const QUAN={
 ruong:{ten:'Ruộng lúa',gia:50,hoi:5,mau:300,nhip:13,lua:25,mo:'Cứ 13 giây cho 25 lúa. Trồng sớm ở cột sát lũy.'},
 no:{ten:'Lính nỏ',gia:100,hoi:5,mau:300,st:20,nh:1.35,mo:'Bắn thẳng dọc hàng của mình.'},
 luy:{ten:'Lũy tre',gia:50,hoi:16,mau:3200,mo:'Rất dày, đứng chắn cho quân phía sau.'},
 chong:{ten:'Hố chông',gia:25,hoi:16,mau:300,no:1800,ngu:9,mo:'Đào xong sau 9 giây. Tên đầu tiên giẫm phải thì sập hố.'},
 duoc:{ten:'Chậu lửa',gia:125,hoi:6,mau:400,mo:'Tên bay qua bắt lửa, đau gấp đôi. Soi sáng ban đêm.'},
 luoi:{ten:'Lính quăng lưới',gia:150,hoi:6,mau:300,st:20,nh:1.35,mo:'Trúng lưới thì giặc đi chậm một nửa.'},
 da:{ten:'Máy ném đá',gia:250,hoi:6,mau:350,st:80,nh:2.7,mo:'Ném qua đầu khiên, trúng cả đám.'},
 giao:{ten:'Lính giáo',gia:125,hoi:7,mau:900,st:45,nh:.7,tam:1.35,mo:'Đâm mọi tên ở sát trước mặt. Ngựa không nhảy qua được.'},
 lien:{ten:'Nỏ liên châu',gia:200,hoi:6,mau:300,st:20,nh:1.35,hai:2,mo:'Mỗi lần bắn hai mũi.'},
 rom:{ten:'Rơm lửa',gia:150,hoi:32,mau:900,no:1800,cho:1.1,mo:'Nổ ngay, cháy sạch chín ô xung quanh.'},
 trong:{ten:'Trống đồng',gia:100,hoi:10,mau:400,mo:'Quân ở tám ô xung quanh đánh nhanh hơn một nửa.'},
 voi:{ten:'Voi chiến',gia:275,hoi:26,mau:2600,st:190,mo:'Xông lên dọc hàng, giẫm mọi thứ trên đường.'}};
const KHO_MO=['ruong','no','luy','chong','duoc','luoi','da','giao','lien','rom','trong','voi'];
// khien: máu lớp che, mất trước máu thật. diem: giá của tên giặc khi chia đợt.
const GIAC={
 bo:{ten:'Lính bộ',mau:190,v:.2,an:90,diem:1,meo:'Đi chậm, đông người.'},
 khien:{ten:'Lính mang khiên',mau:190,khien:330,v:.2,an:90,diem:2,meo:'Phải bắn vỡ khiên trước. Đá ném qua được khiên.'},
 ky:{ten:'Kị binh',mau:230,v:.36,an:90,nhay:1,diem:3,meo:'Nhảy qua quân đầu tiên gặp phải. Lính giáo chặn được.'},
 thang:{ten:'Lính vác thang',mau:290,khien:150,v:.3,an:90,thang:1,diem:3,meo:'Bắc thang lên lũy tre cho cả đám trèo qua.'},
 giap:{ten:'Lính giáp sắt',mau:190,khien:880,v:.18,an:100,diem:4,meo:'Rất trâu. Dùng chậu lửa, lính giáo hoặc máy ném đá.'},
 xe:{ten:'Xe phá thành',mau:1250,v:.15,nghien:1,diem:7,meo:'Cán nát mọi thứ. Hố chông hoặc rơm lửa phá được.'},
 tuong:{ten:'Tướng giặc',mau:3400,v:.1,an:330,diem:0,meo:'Chỉ huy. Cứ một lúc lại gọi thêm lính.'}};
const MUC={de:{ten:'Dễ',k:.75},vua:{ten:'Vừa',k:1},kho:{ten:'Khó',k:1.2}};
// hang: hàng có đường đi. nuoc: hàng là sông. da: ô có đá. dot: số đợt. co: đợt lớn. loai: [giặc, từ đợt nào]. nen, tang: điểm mỗi đợt.
const TRAN=[
 {id:'loa',hang:[1,2,3],dot:6,co:[5],loai:[['bo',0]],nen:1,tang:.35,lua:150,mo:'luy'},
 {id:'langbac',dot:9,co:[5,8],loai:[['bo',0],['khien',3]],nen:1,tang:.5,lua:100,mo:'chong'},
 {id:'datrach',dem:1,dot:10,co:[5,9],loai:[['bo',0],['khien',2]],nen:1,tang:0.5,lua:175,mo:'duoc'},
 {id:'bd938',nuoc:[1,2,3],dot:11,co:[5,10],loai:[['bo',0],['khien',2],['giap',6]],nen:1,tang:.65,lua:125,mo:'luoi'},
 {id:'nguyet',dot:12,co:[5,11],loai:[['bo',0],['khien',1],['thang',3]],nen:1.2,tang:.75,lua:125,mo:'da'},
 {id:'dbd1258',dot:12,co:[5,11],loai:[['bo',0],['ky',1],['khien',5]],nen:1.2,tang:0.68,lua:125,mo:'giao'},
 {id:'hamtu',nuoc:[0,1],dot:13,co:[6,12],loai:[['bo',0],['khien',1],['ky',3],['giap',5]],nen:1.2,tang:0.68,lua:125,mo:'lien'},
 {id:'bd1288',nuoc:[0,1,2,3,4],trieu:1,dot:13,co:[6,12],loai:[['bo',0],['khien',1],['giap',3],['xe',7]],nen:1.3,tang:1.0,lua:150,mo:'rom'},
 {id:'lang',da:[[4,0],[2,2],[5,2],[4,4]],dot:14,co:[6,13],loai:[['bo',0],['ky',1],['thang',3],['giap',5],['xe',10]],nen:1.2,tang:0.72,lua:150,mo:'trong'},
 {id:'rachgam',nuoc:[1,3],dot:15,co:[7,14],loai:[['bo',0],['khien',1],['ky',3],['giap',4],['xe',7]],nen:1.3,tang:0.72,lua:150,mo:'voi'},
 {id:'ngochoi',bang:['no','no','lien','luoi','luy','luy','chong','giao','giao','da','rom','voi','voi','trong'],dot:16,co:[5,10,15],loai:[['bo',0],['khien',0],['thang',3],['giap',4],['xe',8]],tuong:15,nen:2,tang:2.2,lua:0}];
for(const t of TRAN){t.hang=t.hang||[0,1,2,3,4];t.nuoc=t.nuoc||[];t.da=t.da||[]}
const SO_THE=6,NGHI=21;
// vô tận: lấy ngẫu nhiên mọi loại giặc, mỗi đợt một nặng
const VO_TAN={id:'loa',votan:1,hang:[0,1,2,3,4],nuoc:[],da:[],dot:1e9,co:[],loai:[['bo',0],['khien',1],['ky',3],['thang',4],['giap',5],['xe',8]],nen:1,tang:1,lua:150};
const laCo=(t,i)=>t.votan?i%6===5:t.co.includes(i);
function vanMoi(t,muc,the){return{t,muc,lua:t.lua,quan:[],giac:[],dan:[],bo:[],su:[],id:0,gio:0,dot:0,ke:t.hang.length<5?16:19,hangCho:[],
 the:t.bang?[]:the.map(k=>({k,cho:['ruong','no'].includes(k)?0:QUAN[k].hoi*.5})),bangT:1,roi:5,cong:t.hang.map(y=>({y,x:-.75,con:1,chay:0})),het:'',diet:0,can:0,hangTruoc:-1}}
const taiO=(G,x,y)=>G.quan.find(q=>q.x0===x&&q.y===y&&q.k!=='voi'&&q.hp>0);
const duocDat=(G,k,x,y)=>x>=0&&x<COT&&G.t.hang.includes(y)&&!taiO(G,x,y)&&!G.t.da.some(d=>d[0]===x&&d[1]===y)&&!(G.t.nuoc.includes(y)&&k==='voi');
function datQuan(G,i,x,y){const th=G.the[i];if(!th||G.het)return null;const q=QUAN[th.k];if(!G.t.bang&&(th.cho>0||G.lua<q.gia)||!duocDat(G,th.k,x,y))return null;
  if(G.t.bang)G.the.splice(i,1);else{G.lua-=q.gia;th.cho=q.hoi}
  const c={id:++G.id,k:th.k,x0:x,x,y,hp:q.mau,max:q.mau,cho:th.k==='ruong'?q.nhip*.45:th.k==='chong'?q.ngu:th.k==='rom'?q.cho:.4,giat:0,dau:0,t:0};G.quan.push(c);G.su.push({l:'dat',x,y});return c}
function doQuan(G,x,y){const c=taiO(G,x,y);if(!c)return false;G.quan=G.quan.filter(q=>q!==c);if(!G.t.bang)G.lua+=Math.round(QUAN[c.k].gia*.4*c.hp/c.max/5)*5;G.su.push({l:'do',x,y});return true}
const nhatLua=(G,b)=>{if(b.lay)return;b.lay=1;G.lua+=b.n;G.su.push({l:'lua',b})};
const diemDot=(t,i)=>{const d=t.nen+t.tang*i;return Math.round(laCo(t,i)?d*2+3:d)};
function chiaDot(G){const t=G.t,i=G.dot,co=laCo(t,i);let d=diemDot(t,i),n=0;const R=Math.random,ds=[];
  if(t.tuong===i)ds.push('tuong');
  const l=t.loai.filter(q=>q[1]<=i).map(q=>q[0]);if(t.loai.some(q=>q[1]===i&&i)){const k=t.loai.find(q=>q[1]===i)[0];ds.push(k);d-=GIAC[k].diem}
  while(d>0&&n++<60){const c=l.filter(k=>GIAC[k].diem<=d),k=c[Math.floor(R()**1.15*c.length)];ds.push(k);d-=GIAC[k].diem}
  let hg=[];ds.forEach((k,j)=>{const hop=t.hang.filter(y=>!(t.nuoc.includes(y)&&(k==='ky'||k==='thang'))&&(k!=='tuong'||y===2));const nua=hg.filter(y=>hop.includes(y));if(!nua.length)hg=[...t.hang].sort(()=>R()-.5);let y=(nua.length?nua:hg.filter(y=>hop.includes(y)))[0];
    if(y===G.hangTruoc&&hop.length>1&&!j)y=hop.filter(q=>q!==y)[Math.floor(R()*(hop.length-1))];hg=hg.filter(q=>q!==y);if(!j)G.hangTruoc=y;G.hangCho.push({k,y,t:G.gio+(co?3:0)+j*(co?.75:1.6)*(.6+R()*.8)})});
  G.dot++;G.ke=NGHI+(co?6:0);G.su.push({l:co?'dotlon':'dot',cuoi:G.dot===t.dot})}
function sinh(G,k,y,x=MEP){const q=GIAC[k],m=MUC[G.muc].k*(G.t.votan?1+G.dot*.02:1);G.giac.push({id:++G.id,k,y,x,hp:q.mau*m,max:q.mau*m,khien:(q.khien||0)*m,kmax:(q.khien||0)*m,v:q.v*(.92+Math.random()*.16),nhay:q.nhay||0,thang:q.thang||0,cham:0,so:0,dau:0,d:Math.random()*3,goi:8,bo:0,lech:((G.id*37)%5-2)*.035})}
// da: ném qua khiên. lua: đốt, hết chậm
function trung(G,e,n,{qua,lua,cham}={}){if(e.hp<=0)return;e.dau=.12;if(e.khien>0&&!qua){const a=Math.min(e.khien,n);e.khien-=a;n-=a;if(e.khien<=0){e.khien=0;if(!e.thang)G.su.push({l:'vo',x:e.x,y:e.y,k:e.k});else e.thang=0}}e.hp-=n;if(lua)e.cham=0;if(cham)e.cham=3;if(e.hp<=0){G.diet++;G.su.push({l:'chet',x:e.x,y:e.y,k:e.k,lua})}}
const song=e=>e.hp>0;
const banTen=(G,q,c)=>G.dan.push({l:q.k==='luoi'?'luoi':'ten',x:q.x+.3,y:q.y,st:c.st});
function buoc(G,dt){if(G.het)return;G.gio+=dt;const t=G.t;
  for(const c of G.the)if(c.cho>0)c.cho=Math.max(0,c.cho-dt);
  if(t.bang&&(G.bangT-=dt)<=0){G.bangT=G.dot<2?3:5.6;if(G.the.length<7){const k=t.bang[Math.floor(Math.random()*t.bang.length)];G.the.push({k,cho:0,moi:G.gio})}}
  if(!t.dem&&!t.bang&&(G.roi-=dt)<=0){G.roi=7.5+Math.random()*2;G.bo.push({x:.5+Math.random()*(COT-1.5),y:t.hang[Math.floor(Math.random()*t.hang.length)],n:25,t:0,roi:1})}
  for(const b of G.bo){b.t+=dt;if(b.t>6&&!b.lay)nhatLua(G,b)}G.bo=G.bo.filter(b=>!b.lay);
  if(t.trieu){const c=G.gio%30>=17?1:0;if(c!==G.can){G.can=c;G.su.push({l:'trieu',can:c})}}
  // đợt giặc
  G.ke-=dt;const con=G.giac.length+G.hangCho.length;if(G.dot<t.dot&&(G.ke<=0||G.dot&&!con&&G.ke>2.5&&(G.ke=2.5,false)))chiaDot(G);
  G.hangCho=G.hangCho.filter(q=>q.t>G.gio||(sinh(G,q.k,q.y),false));
  // quân ta
  for(const q of G.quan){const c=QUAN[q.k];q.t+=dt;q.dau=Math.max(0,q.dau-dt);q.giat=Math.max(0,q.giat-dt);if(q.hp<=0)continue;
    const nhanh=G.quan.some(u=>u.k==='trong'&&u!==q&&u.hp>0&&Math.abs(u.x-q.x)<1.1&&Math.abs(u.y-q.y)<1.1)?1.5:1;
    if(q.k==='ruong'){if((q.cho-=dt)<=0){q.cho=c.nhip;G.bo.push({x:q.x+.12,y:q.y,n:c.lua,t:0})}continue}
    if(q.k==='chong'){q.cho=Math.max(0,q.cho-dt);if(!q.cho){const e=G.giac.find(e=>song(e)&&e.y===q.y&&Math.abs(e.x-q.x)<.42);if(e){for(const u of G.giac)if(u.y===q.y&&Math.abs(u.x-q.x)<.55)trung(G,u,c.no,{qua:1});q.hp=0;G.su.push({l:'sap',x:q.x,y:q.y})}}continue}
    if(q.k==='rom'){if((q.cho-=dt)<=0){for(const u of G.giac)if(Math.abs(u.y-q.y)<=1&&Math.abs(u.x-q.x)<1.65)trung(G,u,c.no,{qua:1,lua:1});q.hp=0;G.su.push({l:'no',x:q.x,y:q.y})}continue}
    if(q.k==='voi'){const a=G.giac.filter(e=>song(e)&&e.y===q.y&&e.x>q.x-.4&&e.x-q.x<.75);q.danh=a.length;for(const e of a)trung(G,e,c.st*dt,{qua:1});q.x+=(a.length?.12:.55)*dt;if(q.x>COT+.6)q.hp=0;continue}
    if(!c.nh)continue;q.cho-=dt*nhanh;if(q.ban2>0&&(q.ban2-=dt)<=0)banTen(G,q,c);if(q.cho>0)continue;
    const a=G.giac.filter(e=>song(e)&&e.y===q.y&&e.x>q.x-.35&&e.x<COT-.2);if(!a.length)continue;
    if(q.k==='giao'){const g=a.filter(e=>e.x-q.x<c.tam);if(!g.length)continue;q.cho=c.nh;q.giat=.25;for(const e of g)trung(G,e,c.st);G.su.push({l:'dam',x:q.x,y:q.y});continue}
    q.cho=c.nh;q.giat=.22;if(q.k==='da'){const e=a.reduce((m,e)=>e.x<m.x?e:m);G.dan.push({l:'da',x:q.x,y:q.y,x0:q.x,x1:Math.max(q.x+.6,e.x-(e.an||e.so>0?0:e.v*.85)),t:0,bay:.95,st:c.st})}
    else{banTen(G,q,c);if(c.hai)q.ban2=.16}}
  G.quan=G.quan.filter(q=>q.hp>0||(['chong','rom','voi'].includes(q.k)||G.su.push({l:'mat',x:q.x,y:q.y}),false));
  // đạn
  for(const d of G.dan){if(d.l==='da'){d.t+=dt;d.x=d.x0+(d.x1-d.x0)*Math.min(1,d.t/d.bay);if(d.t>=d.bay){d.xong=1;G.su.push({l:'roi',x:d.x1,y:d.y});for(const e of G.giac)if(Math.abs(e.y-d.y)<=1&&Math.hypot(e.x-d.x1,(e.y-d.y)*1.1)<(e.y===d.y?.7:1.2))trung(G,e,e.y===d.y?d.st:d.st*.35,{qua:1})}continue}
    const x=d.x;d.x+=6.2*dt;if(d.l==='ten'&&!d.lua&&G.quan.some(q=>q.k==='duoc'&&q.y===d.y&&q.x>x-.01&&q.x<=d.x))d.lua=1;
    const e=G.giac.filter(e=>song(e)&&e.y===d.y&&e.x>x-.3&&e.x-.22<=d.x).sort((a,b)=>a.x-b.x)[0];if(e){d.xong=1;trung(G,e,d.st*(d.lua?2:1),{lua:d.lua,cham:d.l==='luoi'});G.su.push({l:'trung',x:e.x-.15,y:e.y,lua:d.lua,sat:e.khien>0})}else if(d.x>COT+.6)d.xong=1}
  G.dan=G.dan.filter(d=>!d.xong);
  // giặc
  for(const e of G.giac){if(!song(e))continue;const c=GIAC[e.k];e.dau=Math.max(0,e.dau-dt);e.cham=Math.max(0,e.cham-dt);if(e.so>0){e.so-=dt;continue}
    const k=(e.cham>0?.5:1)*(G.can&&t.nuoc.includes(e.y)?.45:1);
    if(e.bay>0){e.bay-=dt;e.x-=dt*2.6;continue}
    const voi=G.quan.find(q=>q.k==='voi'&&q.hp>0&&q.y===e.y&&e.x>q.x-.3&&e.x-q.x<.75);
    const q=voi||G.quan.filter(q=>q.k!=='voi'&&q.hp>0&&q.y===e.y&&!(q.k==='chong'&&!q.cho)&&!(q.k==='luy'&&q.thang)&&e.x-q.x<.52&&e.x-q.x>-.3).sort((a,b)=>b.x-a.x)[0];
    e.an=0;if(q){
      if(e.nhay&&!voi&&q.k!=='giao'){e.nhay=0;e.bay=.45;e.v=.24;G.su.push({l:'nhay',x:e.x,y:e.y});continue}if(q.k==='giao')e.nhay=0;
      if(e.thang&&q.k==='luy'){q.thang=1;e.thang=0;e.khien=0;G.su.push({l:'thang',x:q.x,y:q.y});continue}
      if(c.nghien){if(voi)q.hp-=260*dt;else{q.hp=0;e.so=.5}}else{q.hp-=c.an*k*dt;q.dau=.1;e.an=1;e.d+=dt*5}continue}
    e.x-=e.v*k*dt;e.d+=dt*(e.k==='ky'?9:6)*k;
    if(e.k==='tuong'&&(e.goi-=dt)<=0&&e.x<MEP-.5){e.goi=11;for(const y of t.hang.filter(y=>Math.abs(y-e.y)===1))sinh(G,'bo',y,e.x+.5);G.su.push({l:'goi',x:e.x,y:e.y})}
    if(e.x<-.55){const g=G.cong.find(g=>g.y===e.y);if(g.con){g.con=0;g.chay=1;G.su.push({l:'voicong',y:e.y})}else if(!g.chay&&e.x<-.8){G.het='thua';G.su.push({l:'thua',y:e.y});return}}}
  // voi giữ cổng: mỗi hàng một lần
  for(const g of G.cong)if(g.chay){g.x+=3.4*dt;for(const e of G.giac)if(song(e)&&e.y===g.y&&Math.abs(e.x-g.x)<.6)trung(G,e,e.k==='tuong'?900*dt:5000,{qua:1});if(g.x>COT+1)g.chay=0}
  G.giac=G.giac.filter(song);
  if(G.dot>=t.dot&&!G.giac.length&&!G.hangCho.length){G.het='thang';for(const b of G.bo)nhatLua(G,b)}}
const saoDat=G=>{const n=G.cong.filter(g=>g.con).length/G.cong.length;return n===1?3:n>=.6?2:1};
