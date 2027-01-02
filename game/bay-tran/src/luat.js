// Luật trận: thuần dữ liệu, không đụng màn hình.
const W=8,H=10,key=(x,y)=>x+','+y,cach=(a,b)=>Math.abs(a.x-b.x)+Math.abs(a.y-b.y);
// vũ khí: kiếm thắng rìu, rìu thắng giáo, giáo thắng kiếm
const KHAC={kiem:'riu',riu:'giao',giao:'kiem'},VK={kiem:'Kiếm',giao:'Giáo',riu:'Rìu',no:'Nỏ',thuoc:'Thuốc'};
const DAT={'.':{ten:'Bãi cỏ',cp:1},'=':{ten:'Đường đất',cp:1},T:{ten:'Rừng',cp:2,thu:1,ne:20},H:{ten:'Điện',cp:1,thu:2,ne:10},C:{ten:'Cổng thành',cp:1,thu:2,ne:10},L:{ten:'Lều thuốc',cp:1,thu:1,hoi:6},
 '#':{ten:'Tường thành',cp:99},w:{ten:'Lạch sâu',cp:99,nuoc:1},s:{ten:'Bãi bồi',cp:99,nuoc:1},x:{ten:'Bãi cọc',cp:99,nuoc:1}};
// hp, công, thủ, nhanh, đi, tầm; lon = mỗi cấp tăng thêm
const TUONG={
 quyen:{ten:'Ngô Quyền',vk:'kiem',s:[24,11,6,9,5],r:[1,1],lon:[2,1,1,1]},
 kha:{ten:'Dương Tam Kha',vk:'giao',s:[23,11,6,7,4],r:[1,1],lon:[2,1,1,1]},
 thac:{ten:'Đỗ Cảnh Thạc',vk:'riu',s:[27,13,5,5,4],r:[1,1],lon:[3,2,0,1]},
 ngap:{ten:'Ngô Xương Ngập',vk:'no',s:[19,10,3,8,4],r:[2,2],lon:[2,1,1,1]},
 sen:{ten:'Cô Sen',vk:'thuoc',s:[18,10,3,7,4],r:[1,1],lon:[2,1,1,1]},
 to:{ten:'Nguyễn Tất Tố',vk:'kiem',s:[23,10,5,11,5],r:[1,1],lon:[2,1,1,1],thuyen:1,cap:2},
 cheo:{ten:'Trai chài',vk:'giao',s:[20,9,4,8,5],r:[1,1],lon:[2,1,1,1],thuyen:1,cap:2},
 lk:{ten:'Lính kiếm',vk:'kiem',s:[17,8,3,5,4],r:[1,1]},lg:{ten:'Lính giáo',vk:'giao',s:[18,8,4,4,4],r:[1,1]},lr:{ten:'Lính rìu',vk:'riu',s:[20,10,2,3,4],r:[1,1]},
 ln:{ten:'Lính nỏ',vk:'no',s:[14,8,2,5,4],r:[2,2]},tien:{ten:'Kiều Công Tiễn',vk:'kiem',s:[32,12,5,8,0],r:[1,1],chu:1},
 tv:{ten:'Thuyền chiến',vk:'no',s:[27,13,8,3,3],r:[1,2],thuyen:1,nang:1},thao:{ten:'Hoằng Tháo',vk:'no',s:[42,15,9,5,3],r:[1,2],thuyen:1,nang:1,chu:1}};
const CHUONG=[
 {ten:'Chương 1: Hỏi tội ở Đại La',nam:'Năm 938',muc:'Đánh bại Kiều Công Tiễn',han:20,
  ban:['########','#=HHHH=#','#======#','#=T==T=#','###CC###','T.====.T','..T==...','L..==.T.','T......T','...==...'],
  ta:{quyen:[3,8],kha:[4,8],thac:[2,8],ngap:[3,9],sen:[4,9]},
  dich:[['tien',3,1,'giu'],['lg',2,2,'giu'],['ln',5,2,'giu'],['lk',3,4,'giu'],['lr',4,5,'canh'],['lg',2,5,'canh'],['lk',6,6,'canh'],['ln',5,3,'canh']]},
 {ten:'Chương 2: Sông Bạch Đằng',nam:'Cuối năm 938',muc:'Đánh bại Hoằng Tháo, đừng để thuyền hắn thoát ra biển',han:16,trieu:5,
  ban:['T.swws.T','..swwsT.','T.swws..','.TswwsT.','..swws.L','L.swwsT.','.TxxxxT.','..swws..','T.swws.T','..swws..'],
  ta:{to:[3,5],cheo:[4,4],quyen:[6,2],kha:[1,2],thac:[0,3],ngap:[7,3],sen:[0,2]},
  dich:[['tv',3,7],['thao',4,8],['tv',4,7],['tv',2,8],['tv',5,8],['lg',0,9,'canh'],['lr',7,9,'canh'],['lk',1,8,'canh']]}];
const MUC={de:{hp:.75,ct:-2},vua:{hp:1,ct:0},kho:{hp:1.15,ct:1}};
function taoTuong(k){const t=TUONG[k],[max,ct,th,nh,di]=t.s;return{k,cap:t.cap||1,xp:0,max,ct,th,nh,di}}
function vao(ch,doi,lv){ // doi = {k: chỉ số đang có}, tướng mất (mức Khó) thì không có trong doi
 const c=CHUONG[ch],S={ch,lv,luot:1,quan:[],xong:'',vi:'',hat:Date.now()%99991,ha:0,nga:[]};
 for(const k in c.ta){const d=doi[k];if(!d||d.mat)continue;const[x,y]=c.ta[k];S.quan.push({id:k,phe:'ta',...d,hp:d.max,x,y,di1:0,het:0})}
 c.dich.forEach(([k,x,y,ai],i)=>{const d=taoTuong(k),m=MUC[lv];d.max=Math.round(d.max*m.hp);d.ct+=m.ct;S.quan.push({id:k+i,phe:'dich',...d,hp:d.max,x,y,ai:ai||'thuyen',di1:0,het:0})});
 return S}
const rut=S=>{const t=CHUONG[S.ch].trieu;return!!t&&S.luot>=t};
const o=(S,x,y)=>x<0||y<0||x>=W||y>=H?'#':CHUONG[S.ch].ban[y][x];
const tai=(S,x,y)=>S.quan.find(u=>u.x===x&&u.y===y);
const T=u=>TUONG[u.k];
function phi(S,u,x,y){const c=o(S,x,y),d=DAT[c];if(T(u).thuyen){if(!d.nuoc)return 99;return 1}
 if(d.nuoc)return rut(S)&&c!=='w'?2:99;return d.cp}
const mac=(S,u,x=u.x,y=u.y)=>!!T(u).nang&&rut(S)&&o(S,x,y)!=='w';
function dat(S,x,y){const d=DAT[o(S,x,y)];return{thu:d.thu||0,ne:d.ne||0}}
function toi(S,u){const d={[key(u.x,u.y)]:0},q=[{x:u.x,y:u.y}],ra=[{x:u.x,y:u.y}];if(u.di1||mac(S,u))return ra;
 while(q.length){q.sort((a,b)=>d[key(a.x,a.y)]-d[key(b.x,b.y)]);const c=q.shift(),k0=d[key(c.x,c.y)];if(c!==u&&(c.x!==u.x||c.y!==u.y)&&mac(S,u,c.x,c.y))continue;
  for(const[a,b]of[[0,1],[0,-1],[1,0],[-1,0]]){const x=c.x+a,y=c.y+b,n=k0+phi(S,u,x,y),v=tai(S,x,y);
   if(n>u.di||(v&&v.phe!==u.phe)||(key(x,y)in d&&d[key(x,y)]<=n))continue;const moi=!(key(x,y)in d);d[key(x,y)]=n;q.push({x,y});if(moi&&!v)ra.push({x,y})}}
 return ra}
const trong=(u,a,b)=>{const c=cach(a,b),r=T(u).r;return T(u).vk!=='thuoc'&&c>=r[0]&&c<=r[1]};
const bia=(S,u,p=u)=>S.quan.filter(e=>e.phe!==u.phe&&trong(u,p,e));
const benh=(S,u,p=u)=>T(u).vk!=='thuoc'?[]:S.quan.filter(e=>e!==u&&e.phe===u.phe&&e.hp<e.max&&cach(p,e)===1);
function don(S,a,b,pa=a,pb=b){const va=T(a).vk,vb=T(b).vk,k=KHAC[va]===vb?1:KHAC[vb]===va?-1:0,d=dat(S,pb.x,pb.y),ket=mac(S,b,pb.x,pb.y);
 const sat=Math.max(1,a.ct+k*2-Math.max(0,b.th-(ket?5:0))-d.thu);
 const trung=S.lv==='de'&&a.phe==='ta'?100:Math.max(30,Math.min(100,88+(a.nh-b.nh)*3+k*12-(ket?-30:d.ne)));
 return{sat,trung,lan:a.nh-b.nh>=4?2:1,k}}
function duBao(S,a,b,pa=a){const p=don(S,a,b,pa,b);return{a:p,b:trong(b,b,pa)?don(S,b,a,b,pa):null}}
const xn=S=>{S.hat=(S.hat*16807)%2147483647;return(S.hat%1000)/10};
function thangCap(u){const l=T(u).lon;u.cap++;u.xp-=100;u.max+=l[0];u.hp+=l[0];u.ct+=l[1];u.th+=l[2];u.nh+=l[3]}
function cong(u,n){if(!T(u).lon)return 0;u.xp+=n;if(u.xp>=100){thangCap(u);return 1}return 0}
function guc(S,u,bo){S.quan=S.quan.filter(q=>q!==u);if(u.phe==='dich')S.ha++;else S.nga.push(u.id);
 if(u.k==='quyen')ket(S,'thua','Ngô Quyền bị thương nặng, quân ta phải lui.');
 if(T(u).chu)ket(S,'thang',T(u).ten+' đã bại trận.')}
function ket(S,x,v){if(!S.xong){S.xong=x;S.vi=v}}
function danh(S,a,b){const p=duBao(S,a,b),nk=[];const danh1=(x,y,d)=>{if(x.hp<=0||y.hp<=0)return;const t=xn(S)<d.trung;if(t)y.hp=Math.max(0,y.hp-d.sat);nk.push({ai:x.id,bi:y.id,t,sat:t?d.sat:0,con:y.hp})};
 danh1(a,b,p.a);if(p.b)danh1(b,a,p.b);if(p.a.lan>1)danh1(a,b,p.a);if(p.b&&p.b.lan>1)danh1(b,a,p.b);
 a.het=a.di1=1;const r={nk,len:[]};for(const[u,v]of[[a,b],[b,a]])if(u.phe==='ta'&&u.hp>0){const g=nk.some(n=>n.ai===u.id&&n.t);if(cong(u,v.hp<=0?(T(v).chu?100:55):g?22:8))r.len.push(u.id)}
 for(const u of[b,a])if(u.hp<=0)guc(S,u);return r}
function chua(S,a,b){const n=Math.min(a.ct,b.max-b.hp);b.hp+=n;a.het=a.di1=1;return{n,len:cong(a,30)?[a.id]:[]}}
// sơ đồ đường đi thật (bỏ qua quân đứng chắn) để tiến về phía mục tiêu
function xa(S,u,dich){const d={},q=[];dich.forEach(p=>{d[key(p.x,p.y)]=0;q.push(p)});while(q.length){q.sort((a,b)=>d[key(a.x,a.y)]-d[key(b.x,b.y)]);const c=q.shift();
 for(const[a,b]of[[0,1],[0,-1],[1,0],[-1,0]]){const x=c.x+a,y=c.y+b,k=key(x,y);if(x<0||y<0||x>=W||y>=H)continue;const n=d[key(c.x,c.y)]+Math.min(50,phi(S,u,x,y));if(k in d&&d[k]<=n)continue;d[k]=n;q.push({x,y})}}return d}
function nghiDich(S,u){ // trả {di:{x,y}, danh:mục tiêu, thoat}
 const ds=u.ai==='giu'&&!u.dong?(u.di?toi(S,u):[{x:u.x,y:u.y}]):toi(S,u),chay=u.ai==='thuyen'&&rut(S);
 if(chay&&u.y===H-1)return{thoat:1};
 let hay=null;const xet=p=>{for(const b of bia(S,u,p)){const f=duBao(S,u,b,p),v=f.a.sat*f.a.lan*f.a.trung/100+(f.a.sat>=b.hp?15:0)-(f.b?f.b.sat*f.b.lan*f.b.trung/250:0)+dat(S,p.x,p.y).thu+(b.k==='quyen'?2:0);if(!hay||v>hay.v)hay={v,di:p,danh:b}}};
 if(chay){const d=xa(S,u,[2,3,4,5].map(x=>({x,y:H-1})));const p=ds.slice().sort((a,b)=>d[key(a.x,a.y)]-d[key(b.x,b.y)])[0];xet(p);return hay||{di:p}}
 ds.forEach(xet);if(hay){u.dong=1;return hay}
 if(u.ai==='giu'&&!u.dong)return{di:{x:u.x,y:u.y}};
 let m=S.quan.filter(q=>q.phe!==u.phe);if(u.ai==='thuyen'){const t=m.filter(q=>T(q).thuyen);if(t.length)m=t;else m=[{x:3,y:1},{x:4,y:1}]}
 if(u.ai==='canh'&&!u.dong&&!m.some(q=>cach(q,u)<=6))return{di:{x:u.x,y:u.y}};
 const d=xa(S,u,m);return{di:ds.slice().sort((a,b)=>d[key(a.x,a.y)]-d[key(b.x,b.y)])[0]}}
function dauLuot(S){ // hết lượt địch: sang lượt mới
 const truoc=rut(S);S.luot++;const ra=[];if(!truoc&&rut(S))ra.push({t:'rut'});
 for(const u of S.quan.slice()){u.het=u.di1=0;const c=o(S,u.x,u.y);if(c==='L'&&u.hp<u.max){const n=Math.min(6,u.max-u.hp);u.hp+=n;ra.push({t:'hoi',u,n})}
  if(mac(S,u)&&c==='x'){const n=Math.min(8,u.hp);u.hp-=n;ra.push({t:'coc',u,n});if(u.hp<=0)guc(S,u)}}
 if(S.luot>CHUONG[S.ch].han)ket(S,'thua','Trận đánh kéo quá dài, viện binh địch đã tới.');return ra}
function vungNguy(S){const r=new Set();for(const u of S.quan)if(u.phe==='dich')for(const p of(u.di?toi(S,{...u,di1:0}):[u]))for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(trong(u,p,{x,y}))r.add(key(x,y));return r}
function capNhatDoi(S,doi){const sau=JSON.parse(JSON.stringify(doi));for(const u of S.quan)if(u.phe==='ta'&&sau[u.k]){const{cap,xp,max,ct,th,nh,di}=u;sau[u.k]={k:u.k,cap,xp,max,ct,th,nh,di}}
 if(S.lv==='kho')S.nga.forEach(k=>{if(sau[k])sau[k].mat=1});return sau}
const doiMoi=()=>Object.fromEntries(['quyen','kha','thac','ngap','sen','to','cheo'].map(k=>[k,taoTuong(k)]));
