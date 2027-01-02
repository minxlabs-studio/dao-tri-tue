/* thẻ hướng dẫn quân mới: một cảnh diễn mẫu chạy bằng chính luật chơi, rồi ba dòng ngắn. Mỗi loại quân chỉ tự hiện một lần. */
// dai: số giây một vòng. quan: [loại, cột, hàng, lúc đặt]. Quân mới được bàn tay đặt xuống, quân phụ đứng sẵn. giac: [loại, x, hàng, lúc ra, phần sức]. cham: [lúc, cột, hàng, việc]
const DIEN={
 coc:{dai:10.5,tran:{nuoc:[1,2,3],trieu:1,coc:1},gio:15.5,cot:7.1,quan:[['coc',3,2,.9]],giac:[['bo',4.2,2,0,1],['khien',4.9,2,0,.6],['xe',5.5,2,0,.6]]},
 van:{dai:10,tran:{don:{hp:9e3,can:9,st:40}},cot:7.1,quan:[['van',1,2,.9],['no',0,2,1.9],['no',0,2,3.4]],giac:[['bo',6,2,3,.6]]},
 hoaho:{dai:10,tran:{don:{hp:9e3,can:9,st:40}},cot:7.1,quan:[['hoaho',1.3,2,.9],['van',2.3,2,0]],giac:[['bo',5.6,2,0,.8],['bo',6,2,0,.8],['khien',6.3,2,0,.5]]},
 no:{dai:9,quan:[['no',1,2,.9]],giac:[['bo',5.6,2,0,.55]]},
 ruong:{dai:8,quan:[['ruong',0,2,.9]],giac:[],chin:2.4,cham:[[5,0,2,'nhat']]},
 nhu:{dai:9.5,quan:[['nhu',4,2,.9],['no',2,1,0],['no',2,3,0]],giac:[['tien',5.6,2,0,.5]],cham:[[4.6,4,2,'rut']]},
 luy:{dai:9,quan:[['luy',4,2,.9],['no',1,2,0]],giac:[['bo',5.5,2,0,1.1]]},
 chong:{dai:8,quan:[['chong',3,2,.9]],giac:[['giap',5,2,0,1]],dao:1.6},
 duoc:{dai:9,quan:[['duoc',2,2,.9],['no',1,2,0]],giac:[['bo',5.8,2,0,1.1]]},
 luoi:{dai:9,quan:[['luoi',1,2,.9]],giac:[['bo',5.5,2,0,3],['bo',5.5,3,0,3]]},
 da:{dai:9,quan:[['da',1,2,.9]],giac:[['khien',5.4,2,0,.8],['bo',5.5,1,0,.3],['bo',5.4,3,0,.3]]},
 giao:{dai:8,quan:[['giao',3,2,.9]],giac:[['ky',5.7,2,0,1]]},
 lien:{dai:9,quan:[['no',1,2,0],['lien',1,2,1.4]],giac:[['bo',5.5,2,0,1]]},
 rom:{dai:6.5,quan:[['rom',4,2,2]],giac:[['bo',5.1,1,0,1],['giap',5,2,0,1],['bo',5.3,3,0,1],['khien',5.4,2,0,1]]},
 trong:{dai:9,quan:[['trong',1,2,.9],['no',1,1,0],['no',1,3,0],['lien',2,2,0]],giac:[['bo',5.6,1,0,1],['giap',5.6,2,0,.5],['bo',5.6,3,0,1]]},
 phao:{dai:9,quan:[['phao',1,2,.9]],giac:[['khien',4,2,0,.35],['giap',4.8,2,0,.35],['bo',5.5,2,0,1]]},
 voi:{dai:9,quan:[['voi',0,2,.9]],giac:[['bo',3.6,2,0,1],['khien',4.5,2,0,.7],['bo',5.3,2,0,1]]}};
// [làm gì, đặt ở đâu, mẹo]
const BAI={
 coc:['Cắm dưới sông lúc nước lên. Nước rút là đâm thủng mọi thuyền ở gần.','Chỗ bóng thuyền mờ sẽ tới. Số ×2, ×3 là số thuyền sẽ dính.','Để thuyền đi qua, đừng bắn vội. Một bãi cọc dùng được hai lần nước rút.'],
 van:['Ván phủ rơm ướt che tên cho cả hàng phía sau. Tới sát giặc thì bỏ ván, rút đao.','Một trong hai cột bên trái, rồi đội tự tiến lên.','Cho đội này đi trước. Chạm vào quân đang tiến để cả hàng dừng chờ nhau.'],
 hoaho:['Phun lửa xa hai ô, đốt cả đám giặc và cổng đồn.','Một trong hai cột bên trái, ngay sau đội khiêng ván.','Ống tre nhồi thuốc, áp sát mới phun tới, nên cần ván che phía trước.'],
 no:['Bắn thẳng dọc hàng của mình.','Cột 2 hoặc cột 3, phía sau ruộng.','Hàng nào có giặc cũng cần ít nhất một lính nỏ.'],
 ruong:['Cứ 13 giây cho 25 lúa. Bấm bó lúa để nhặt.','Cột 1, sát chân thành.','Trồng sớm trước khi giặc đông.'],
 nhu:['Chặn giặc. Chạm vào là lùi lại, giặc đuổi theo thì sập bẫy.','Cột 5, có lính đánh ở hàng trên và hàng dưới.','Trúng kế thì vỡ giáp quân tiên phong và được thêm 25 lúa.'],
 luy:['Rất dày, đứng chặn cho lính phía sau bắn.','Cột 5 hoặc cột 6, trước mặt lính nỏ.','Lũy không biết đánh, phía sau phải có lính.'],
 chong:['Giặc đầu tiên giẫm vào là sập hố.','Cột 5 hoặc cột 6, trên đường giặc tới.','Đào mất 9 giây, nên đặt trước khi giặc tới gần.'],
 duoc:['Tên bay qua bắt lửa, đau gấp đôi.','Ngay trước mặt lính nỏ, cùng một hàng.','Ban đêm còn soi sáng bãi đánh.'],
 luoi:['Trúng lưới thì giặc đi chậm một nửa.','Cột 3, cùng hàng với lính nỏ.','Giặc chậm lại thì lính nỏ bắn được nhiều hơn.'],
 da:['Ném qua đầu khiên, trúng cả đám.','Cột 2, sau các lính khác.','Dành cho giặc mang khiên đi thành đám.'],
 giao:['Đâm mọi tên giặc ở sát trước mặt.','Cột 5, đứng trước lính nỏ.','Ngựa không nhảy qua được. Đặt đè lên quân nhử thì chỉ trả phần chênh.'],
 lien:['Mỗi lần bắn hai mũi.','Cột 2 hoặc cột 3, như lính nỏ.','Đặt đè lên lính nỏ để nâng cấp, chỉ trả thêm 100 lúa.'],
 rom:['Nổ ngay, cháy sạch chín ô xung quanh.','Giữa đám giặc đông nhất.','Lâu mới dùng lại được, để dành lúc nguy.'],
 trong:['Quân ở tám ô xung quanh đánh nhanh hơn một nửa.','Cột 2 hoặc cột 3, giữa đám lính bắn.','Trống không biết đánh, phải có lính vây quanh.'],
 phao:['Bắn một phát xuyên cả hàng, khiên và giáp không đỡ được.','Cột 2, ở hàng giặc đông nhất.','Bắn chậm, cần lũy hoặc lính giáo chặn phía trước.'],
 voi:['Xông lên dọc hàng, giẫm mọi thứ trên đường.','Cột 1, ở hàng đang nguy.','Voi chỉ đi trên bờ, không xuống sông.']};
// máy đã chơi từ trước: những quân từng mang qua một màn thắng thì coi như biết rồi
let daXem=giu.get('daxem',null);if(!daXem){daXem=KHO_MO.filter(k=>{const i=k==='no'?0:manCho(k)+1;return i<=CUOI&&thang(i)});giu.set('daxem',daXem)}
const TRAN_DIEN={...MAN[0],id:'loa',hang:[1,2,3],nuoc:[],da:[],tre:[],dot:99,bang:null,dem:0,trieu:0};
function dienMau(c,k){const D=DIEN[k],SU1={trung:.18,no:.75,phaoban:.35,roi:.4,sap:.4,chet:.45,bay:.95,vo:.6,mat:.45};let Gd,Ld,nenD,hi,ng,lo,ru,gi,cu=performance.now(),xongQ,xongG,xongC;
 const lai=()=>{Gd=vanMoi({...TRAN_DIEN,...D.tran},'vua',[]);Gd.cong=[];Gd.ke=Gd.roi=1e9;if(D.gio)Gd.gio=D.gio;hi=[];ng=[];lo=[];ru=0;gi=0;xongQ=new Set;xongG=new Set;xongC=new Set};lai();
 const co=()=>{const r=c.getBoundingClientRect(),w=r.width,h=r.height,d=Math.min(2,devicePixelRatio||1);if(!w||Ld&&Math.abs(Ld.w-w)<1&&Math.abs(Ld.h-h)<1)return;c.width=w*d;c.height=h*d;const cw=(w-8)/(D.cot||6.15),ch=(h-22)/3;Ld={sl:0,w,h,cw,ch,ox:5,oy:16-ch,s:Math.min(cw/55,ch/68),d};
  nenD=document.createElement('canvas');nenD.width=c.width;nenD.height=c.height;const x=nenD.getContext('2d');x.scale(d,d);coVe(x);const cuL=L;L=Ld;let r0=77;const rd=()=>(r0=r0*16807%2147483647)/2147483647;g.fillStyle=D.tran?.nuoc?'#3f97a2':'#7d5c3e';g.fillRect(0,0,w,h);for(let y=1;y<4;y++)for(let a=0;a<COT;a++)D.tran?.nuoc?(g.fillStyle=(a+y)%2?'#5bb5bb':'#4fa9b1',g.fillRect(Ld.ox+a*cw,Ld.oy+y*ch,cw,ch)):oDat(Ld.ox+a*cw,Ld.oy+y*ch,cw,ch,Ld.s,a,y,rd,0);L=cuL};
 // mượn phần vẽ của trận thật: đổi tạm các biến chung rồi trả lại
 const muon=f=>{const a=[G,L,nen,chonThe,doQ,tro,chonKN,intro,hieu,nga,loiNoi,rungM,mauG,hoc,I,day];[G,L,nen,chonThe,doQ,tro,chonKN,intro,hieu,nga,loiNoi,rungM,mauG,hoc,I,day]=[Gd,Ld,nenD,-1,false,null,-1,null,hi,ng,lo,0,{p:'b'},null,k==='nhu'?5:0,0];try{f();hi=hieu;ng=nga}finally{[G,L,nen,chonThe,doQ,tro,chonKN,intro,hieu,nga,loiNoi,rungM,mauG,hoc,I,day]=a}};
 const buoc1=dt=>{gi+=dt;D.giac.forEach((z,i)=>{if(gi>=z[3]&&!xongG.has(i)){xongG.add(i);sinh(Gd,z[0],z[2],z[1]);const e=Gd.giac[Gd.giac.length-1];e.hp=e.max=e.max*z[4];if(e.khien)e.khien=e.kmax=e.khien*z[4];e.v=GIAC[z[0]].v*1.15}});
  D.quan.forEach((z,i)=>{if(gi>=z[3]&&!xongQ.has(i)){xongQ.add(i);const q=QUAN[z[0]],cuQ=taiO(Gd,z[1],z[2]);if(cuQ){Gd.quan=Gd.quan.filter(u=>u!==cuQ);hi.push({l:'len',x:z[1],y:z[2],n:100,t:0,d:1})}Gd.quan.push({id:++Gd.id,k:z[0],x0:z[1],x:z[1],y:z[2],hp:q.mau,max:q.mau,cho:z[0]==='ruong'?D.chin:z[0]==='chong'?D.dao:z[0]==='rom'?q.cho:.4,giat:0,dau:0,t:z[3]?0:1,...(Gd.don?{di:1,x0:-9}:z[0]==='coc'?{cho:0,dung:0,da:new Set}:{})});if(z[3])Gd.su.push({l:'roi',x:z[1],y:z[2]})}});
  (D.cham||[]).forEach((z,i)=>{if(gi>=z[0]&&!xongC.has(i)){xongC.add(i);if(z[3]==='rut')rut(Gd,z[1],z[2]);else for(const b of Gd.bo)nhatLua(Gd,b)}});
  buoc(Gd,dt);Gd.giac=Gd.giac.filter(e=>e.x>-.3);
  for(const e of Gd.su){if(e.l==='lua')hi.push({...e,t:0,d:.9,o:[Ld.ox+.5*Ld.cw,Ld.oy+2.5*Ld.ch],n:e.b.n,x:0,y:0});else if(SU1[e.l])hi.push({...e,t:0,d:SU1[e.l]});if(e.l==='coclen')for(const x of e.ds)hi.push({l:'vo',x,y:e.y,t:0,d:.6});if(e.l==='chet')ng.push({l:e.k==='xe'&&D.tran?.nuoc?'thuyen':undefined,k:e.k,t:0,d:1.5,x:e.x,y:e.y,lua:e.lua})}Gd.su.length=0};
 // bàn tay chỉ chỗ bấm
 const tay=(x,y,p)=>{const a=Ld.ox+(x+.5)*Ld.cw,b=Ld.oy+(y+.55)*Ld.ch,n=Math.abs(p);g.globalAlpha=Math.min(1,(1-n)*3);g.strokeStyle='#c8402b';g.lineWidth=4;if(p>-.25){g.beginPath();g.ellipse(a,b,(10+(p+.25)*22)*Ld.s,(6+(p+.25)*13)*Ld.s,0,0,TAU);g.stroke()}dat(a,b+Math.max(0,-p)*22*Ld.s,Ld.s*1.25,()=>{g.beginPath();g.moveTo(-4,2);g.quadraticCurveTo(0,-5,4,2);g.lineTo(4,15);g.quadraticCurveTo(17,15,17,24);g.lineTo(14,39);g.lineTo(-6,39);g.lineTo(-15,24);g.quadraticCurveTo(-13,18,-4,24);g.closePath();g.fillStyle='#fff8e6';g.fill();g.lineWidth=2.6;g.strokeStyle=MUC_VE;g.stroke()});g.globalAlpha=1};
 const khung=n=>{if(!c.isConnected||!$('phu').classList.contains('on'))return;const dt=Math.min(.05,(n-cu)/1000);cu=n;co();if(Ld){if(gi>D.dai)lai();muon(()=>{buoc1(dt);ve(n/1000,c);for(const z of[...D.quan.filter(z=>z[3]).map(z=>[z[3],z[1],z[2]]),...(D.cham||[])]){const p=(gi-z[0])/.8;if(Math.abs(p)<1)tay(z[1],z[2],p)}})}requestAnimationFrame(khung)};requestAnimationFrame(khung);c._tua=t=>{lai();co();muon(()=>{for(let i=0;i<t*60;i++)buoc1(1/60)})}}
function theQuan(k,moi,xong){const q=QUAN[k],b=BAI[k];the(`<div class="dayQ"><canvas id="dien" role="img" aria-label="Cảnh mẫu: ${q.ten}. ${b[0]}"></canvas><div><p class="nhanM">${moi?'Quân mới':'Cách dùng'}${q.gia?`<b>${q.gia} lúa</b>`:''}</p><h2>${q.ten}</h2><p class="chinhD">${b[0]}</p><dl><dt>Đặt ở</dt><dd>${b[1]}</dd><dt>Mẹo</dt><dd>${b[2]}</dd></dl></div></div><div class="hang cuoi"><button class="chinh" id="hieuRoi">${moi?'Hiểu rồi, vào trận':'Đóng'}</button></div>`);$('the').classList.add('rong');dienMau($('dien'),k);
 $('the').onclick=e=>{if(e.target.closest('#hieuRoi')){if(!daXem.includes(k)){daXem.push(k);giu.set('daxem',daXem)}phat('cham',.5);xong()}}}
// gọi lúc vào trận: có quân chưa xem thì dừng trận, hiện thẻ. Mỗi trận nhiều nhất một thẻ, quân vừa nhận được xem trước
function dayQuanMoi(t,bo){const ds=(t.bang||[...(t.coc?['coc']:[]),...bo]).filter(k=>!daXem.includes(k));if(!ds.length)return;const vua=t.coc&&ds.includes('coc')?'coc':I>0&&MAN[I-1].mo,k=ds.includes(vua)?vua:ds[0];dungLai=true;theQuan(k,1,()=>{dong();dungLai=false;gio=performance.now()})}
