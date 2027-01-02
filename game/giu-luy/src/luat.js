// Luật chơi "Giữ lũy": thuần dữ liệu, không đụng màn hình. 5 hàng, 7 cột. x tăng về phía giặc, giặc đi từ phải sang trái.
const HANG=5,COT=7,MEP=7.5;
// gia: lúa. hoi: giây chờ giữa hai lần đặt. mau: máu. Các số khác đọc trong buoc().
const QUAN={
 ruong:{ten:'Ruộng lúa',gia:50,hoi:5,mau:300,nhip:13,lua:25,mo:'Cứ 13 giây cho 25 lúa. Trồng sớm ở cột sát lũy.'},
 no:{ten:'Lính nỏ',gia:100,hoi:5,mau:300,st:20,nh:1.35,rut:1,mo:'Bắn thẳng dọc hàng của mình.'},
 nhu:{ten:'Quân nhử',gia:50,hoi:7,mau:700,st:18,nh:.9,tam:1.1,rut:1,mo:'Chặn giặc, rồi chạm vào để lùi lại, dụ chúng vào bẫy.'},
 luy:{ten:'Lũy tre',gia:50,hoi:16,mau:3200,mo:'Rất dày, đứng chắn cho quân phía sau.'},
 chong:{ten:'Hố chông',gia:25,hoi:16,mau:300,no:1800,ngu:9,mo:'Đào xong sau 9 giây. Tên đầu tiên giẫm phải thì sập hố.'},
 duoc:{ten:'Chậu lửa',gia:125,hoi:6,mau:400,mo:'Tên bay qua bắt lửa, đau gấp đôi. Soi sáng ban đêm.'},
 luoi:{ten:'Lính quăng lưới',gia:150,hoi:6,mau:300,st:20,nh:1.35,rut:1,mo:'Trúng lưới thì giặc đi chậm một nửa.'},
 da:{ten:'Máy ném đá',gia:250,hoi:6,mau:350,st:80,nh:2.7,mo:'Ném qua đầu khiên, trúng cả đám.'},
 giao:{ten:'Lính giáo',gia:125,hoi:7,mau:900,st:45,nh:.7,tam:1.35,rut:1,mo:'Đâm mọi tên ở sát trước mặt. Ngựa không nhảy qua được.'},
 lien:{ten:'Nỏ liên châu',gia:200,hoi:6,mau:300,st:20,nh:1.35,hai:2,rut:1,mo:'Mỗi lần bắn hai mũi.'},
 rom:{ten:'Rơm lửa',gia:150,hoi:32,mau:900,no:1800,cho:1.1,mo:'Nổ ngay, cháy sạch chín ô xung quanh.'},
 trong:{ten:'Trống đồng',gia:100,hoi:10,mau:400,mo:'Quân ở tám ô xung quanh đánh nhanh hơn một nửa.'},
 phao:{ten:'Thần công',gia:325,hoi:12,mau:400,st:120,nh:4.4,mo:'Bắn một phát xuyên cả hàng, khiên và giáp không đỡ được.'},
 voi:{ten:'Voi chiến',gia:275,hoi:26,mau:2600,st:190,mo:'Xông lên dọc hàng, giẫm mọi thứ trên đường.'},
 // chỉ có ở màn cắm cọc và màn đánh đồn, không nằm trong kho quân. v: ô mỗi giây khi tiến. cong: đánh cổng mạnh gấp mấy
 coc:{ten:'Bãi cọc',gia:50,hoi:7,mau:300,no:460,mo:'Cắm dưới sông lúc nước lên. Nước rút là đâm thủng mọi thuyền ở gần.'},
 van:{ten:'Đội khiêng ván',gia:0,hoi:1,mau:2600,st:45,nh:.8,tam:1,v:.34,cong:1,mo:'Ván phủ rơm ướt che tên cho cả hàng phía sau.'},
 hoaho:{ten:'Lính hỏa hổ',gia:0,hoi:1,mau:420,st:62,nh:.9,tam:2,v:.36,cong:1.5,mo:'Phun lửa xa hai ô, đốt cả đám giặc và cổng đồn.'}};
// màn đánh đồn: quân tự tiến từ trái sang, mỗi loại dừng cách cổng bao xa, tầm đánh bao xa
const DI={van:[.55,1],giao:[.95,1.35],hoaho:[1.55,2],no:[2.9,3.4],voi:[.55,.75]},CONG=6.1;
const KHO_MO=['ruong','no','nhu','luy','chong','duoc','luoi','da','giao','lien','rom','trong','voi','phao'];
// khien: máu lớp che, mất trước máu thật. diem: giá của tên giặc khi chia đợt.
const GIAC={
 bo:{ten:'Lính bộ',mau:190,v:.2,an:90,diem:1,meo:'Đi chậm, đông người.'},
 khien:{ten:'Lính mang khiên',mau:190,khien:330,v:.2,an:90,diem:2,meo:'Phải bắn vỡ khiên trước. Đá ném qua được khiên.'},
 ky:{ten:'Kị binh',mau:230,v:.36,an:90,nhay:1,diem:3,meo:'Nhảy qua quân đầu tiên gặp phải. Lính giáo chặn được.'},
 thang:{ten:'Lính vác thang',mau:290,khien:150,v:.3,an:90,thang:1,diem:3,meo:'Bắc thang lên lũy tre cho cả đám trèo qua.'},
 giap:{ten:'Lính giáp sắt',mau:190,khien:880,v:.18,an:100,diem:4,meo:'Rất trâu. Dùng chậu lửa, lính giáo hoặc máy ném đá.'},
 tien:{ten:'Quân tiên phong',mau:560,v:.24,an:120,diem:4,che:1,meo:'Giáp dày, tên với đá gần như vô ích. Nhử vào bẫy là vỡ giáp, còn nhặt được lúa.'},
 co:{ten:'Lính cầm cờ',mau:250,v:.23,an:60,diem:3,meo:'Còn cờ thì cả hàng đi nhanh, đánh mạnh. Nhử vào bẫy để hạ trước.'},
 cung:{ten:'Cung thủ',mau:190,v:.2,an:60,tam:3.3,st:26,nh:1.7,diem:3,meo:'Đứng xa bắn tới. Quân nấp bụi tre thì nó không thấy. Nhử thì nó bỏ cung chạy vào.'},
 xe:{ten:'Xe phá thành',mau:1250,v:.15,nghien:1,diem:7,meo:'Cán nát mọi thứ. Hố chông hoặc rơm lửa phá được.'},
 tuong:{ten:'Tướng giặc',mau:3400,v:.1,an:330,diem:0,meo:'Chỉ huy. Cứ một lúc lại gọi thêm lính.'}};
const MUC={de:{ten:'Dễ',k:.68},vua:{ten:'Vừa',k:1},kho:{ten:'Khó',k:1.2}};
// hang: hàng có đường đi. nuoc: hàng là sông. da: ô có đá. dot: số đợt. co: đợt lớn. loai: [giặc, từ đợt nào]. nen, tang: điểm mỗi đợt.
const TRAN=[
 {id:'loa',chieu:'ten',hang:[1,2,3],dot:6,co:[5],loai:[['bo',0]],nen:1,tang:.35,lua:150},
 {id:'langbac',chieu:'voi',tre:[[3,1],[3,3]],dot:9,co:[5,8],loai:[['bo',0],['khien',3]],nen:1,tang:.34,lua:150},
 {id:'datrach',chieu:'dem',tre:[[2,1],[3,2],[2,3]],dem:1,dot:10,co:[5,9],loai:[['bo',0],['khien',2]],nen:1,tang:0.38,lua:225},
 {id:'bd938',chieu:'coc',tre:[[3,0],[2,2],[3,4]],nuoc:[1,2,3],trieu:1,coc:1,dot:11,co:[5,10],loai:[['bo',0],['khien',2],['giap',6],['cung',4],['xe',7]],nen:1,tang:.65,lua:125},
 {id:'nguyet',chieu:'tho',tre:[[3,1],[4,2],[3,3]],dot:12,co:[5,11],loai:[['bo',0],['khien',1],['thang',3],['co',6]],nen:1.2,tang:.62,lua:125},
 {id:'dbd1258',chieu:'phan',tre:[[3,1],[2,2],[3,3]],dot:12,co:[5,11],loai:[['bo',0],['ky',1],['khien',5],['cung',7]],nen:1.2,tang:0.68,lua:125},
 {id:'hamtu',chieu:'hang',tre:[[3,1],[3,2],[3,4]],nuoc:[0,1],dot:13,co:[6,12],loai:[['bo',0],['khien',1],['ky',3],['giap',5],['co',4]],nen:1.2,tang:0.68,lua:125},
 {id:'bd1288',chieu:'be',tre:[[3,1],[2,2],[3,3]],nuoc:[0,1,2,3,4],trieu:1,coc:1,dot:13,co:[6,12],loai:[['bo',0],['khien',1],['giap',3],['xe',7],['cung',5]],nen:1.3,tang:1.0,lua:150},
 {id:'lang',chieu:'dalan',tre:[[3,1],[3,3]],da:[[4,0],[2,2],[5,2],[4,4]],dot:14,co:[6,13],loai:[['bo',0],['ky',1],['thang',3],['giap',5],['xe',11],['cung',6],['co',8]],nen:1.2,tang:0.72,lua:150},
 {id:'rachgam',chieu:'phao',tre:[[3,0],[3,2],[3,4]],nuoc:[1,3],dot:15,co:[7,14],loai:[['bo',0],['khien',1],['ky',3],['giap',4],['xe',7],['co',3],['cung',5]],nen:1.3,tang:0.48,lua:150},
 {id:'ngochoi',chieu:'hoaho',tre:[[3,1],[3,3]],bang:['no','no','lien','luoi','luy','luy','chong','giao','giao','da','rom','voi','voi','trong','nhu','nhu'],dot:16,co:[5,10,15],loai:[['bo',0],['khien',0],['thang',3],['giap',4],['xe',8],['co',2],['cung',6]],tuong:15,nen:2,tang:2.2,lua:0},
 {id:'danang',chieu:'phao',tre:[[3,2],[2,3],[3,4]],nuoc:[0,1],dot:15,co:[7,14],loai:[['bo',0],['khien',1],['cung',2],['giap',4],['xe',7],['co',5]],nen:1.3,tang:.53,lua:150},
 {id:'caugiay',chieu:'phan',tre:[[3,0],[2,2],[3,4]],dot:16,co:[5,10,15],loai:[['bo',0],['cung',1],['ky',3],['giap',4],['co',5],['xe',8]],tuong:15,nen:1.3,tang:.62,lua:150}];
for(const t of TRAN){t.hang=t.hang||[0,1,2,3,4];t.nuoc=t.nuoc||[];t.da=t.da||[];t.tre=t.tre||[]}
// 39 màn: mỗi trận ba màn. Hai màn đầu ngắn, mỗi màn thêm một điều mới; màn ba là cả trận. mo: lính thưởng khi thắng
const DANHDON={bang:['van','van','van','no','no','giao','giao','hoaho','hoaho','voi'],tre:[],co:[]};
const CHANG=[
 [{ten:'Nỏ đầu tiên',nhac:'Một hàng thôi. Đặt lính nỏ chặn giặc.',hang:[2],dot:4,co:[3],tang:.1,lua:100,mo:'ruong'},{ten:'Ruộng dưới chân thành',nhac:'Trồng ruộng để có lúa gọi thêm lính.',dot:5,co:[4],tang:.3,mo:'nhu'},{ten:'Giữ thành Cổ Loa',nhac:'Quân tiên phong giáp dày, tên bắn không thủng. Cho quân nhử dụ chúng vào bẫy.',mo:'luy'}],
 [{ten:'Bờ hồ Lãng Bạc',nhac:'Lũy tre đứng chặn, lính nỏ bắn phía sau. Gặp quân tiên phong thì nhử.',dot:6,co:[5],loai:[['bo',0]],tang:.25},{ten:'Khiên gỗ',nhac:'Khiên đỡ tên. Dùng kỹ năng hỗ trợ để phá đám đông.',dot:7,co:[6],loai:[['bo',0],['khien',2]],tang:.32,mo:'chong'},{ten:'Trận Lãng Bạc',nhac:'Khí thế đầy thì bấm trống đồng để voi xông trận.'}],
 [{ten:'Vào đầm đêm',nhac:'Đêm tối, không có lúa rơi. Trồng ruộng thật sớm.',dot:6,co:[5],loai:[['bo',0]],tang:.3},{ten:'Mắt trong lau sậy',nhac:'Giặc mang khiên đi trong bóng tối.',dot:8,co:[7],tang:.36,mo:'duoc'},{ten:'Trận Dạ Trạch',nhac:'Chậu lửa soi sáng, tên bay qua bắt lửa.'}],
 [{ten:'Khúc sông đầu',nhac:'Một hàng sông. Quân xuống nước tự đóng bè.',nuoc:[2],trieu:0,coc:0,dot:7,co:[6],loai:[['bo',0],['khien',2]],tang:.45},{ten:'Cung thủ trên thuyền',nhac:'Cung thủ bắn từ xa. Nhử thì nó bỏ cung chạy vào.',nuoc:[1,2],trieu:0,coc:0,dot:9,co:[4,8],loai:[['bo',0],['khien',2],['cung',3]],tang:.52,mo:'luoi'},{ten:'Trận Bạch Đằng 938',nhac:'Cắm cọc lúc nước lên, để thuyền đi qua. Nước rút là đánh úp cả đoàn.'}],
 [{ten:'Thang bắc qua lũy',nhac:'Lính vác thang trèo qua lũy tre. Đừng chỉ trông vào lũy.',dot:8,co:[7],loai:[['bo',0],['khien',1],['thang',3]],tang:.5},{ten:'Lá cờ thúc quân',nhac:'Hạ lính cầm cờ trước, cả hàng giặc sẽ chậm lại.',dot:10,co:[4,9],loai:[['bo',0],['khien',1],['co',3]],tang:.56,mo:'da'},{ten:'Trận Như Nguyệt',nhac:'Máy ném đá ném qua đầu khiên.'}],
 [{ten:'Vó ngựa',nhac:'Ngựa nhảy qua quân đầu tiên. Đặt thứ rẻ làm mồi phía trước.',dot:8,co:[7],loai:[['bo',0],['ky',2]],tang:.52},{ten:'Mưa tên Thăng Long',nhac:'Cung thủ và ngựa cùng tới.',dot:10,co:[4,9],loai:[['bo',0],['ky',1],['cung',4]],tang:.58,mo:'giao'},{ten:'Trận Đông Bộ Đầu',nhac:'Lính giáo chặn được ngựa.'}],
 [{ten:'Bãi lau Hàm Tử',nhac:'Một hàng sông, bốn hàng bãi.',nuoc:[0],dot:9,co:[8],loai:[['bo',0],['khien',1],['ky',3]],tang:.56},{ten:'Giáp sắt',nhac:'Giáp sắt rất trâu. Chậu lửa, lính giáo hoặc đá mới nhanh.',dot:11,co:[5,10],loai:[['bo',0],['ky',2],['giap',4]],tang:.48,mo:'lien'},{ten:'Trận Hàm Tử',nhac:'Nỏ liên châu bắn hai mũi một lần.'}],
 [{ten:'Cửa sông',nhac:'Xe phá thành cán nát mọi thứ. Để dành hố chông.',nuoc:[1,2,3],trieu:0,coc:0,dot:9,co:[8],loai:[['bo',0],['khien',1],['xe',5]],tang:.66},{ten:'Con nước',nhac:'Nhìn đồng hồ con nước. Cắm cọc đúng chỗ đoàn thuyền sẽ tới khi nước rút.',dot:11,co:[5,10],loai:[['bo',0],['khien',1],['giap',3],['cung',5]],tang:.84,mo:'rom'},{ten:'Trận Bạch Đằng 1288',nhac:'Rơm lửa đốt sạch chín ô.'}],
 [{ten:'Lối vào ải',nhac:'Hai tảng đá chắn mất ô đặt quân.',da:[[4,0],[4,4]],dot:10,co:[9],loai:[['bo',0],['ky',1],['thang',3]],tang:.6},{ten:'Kẹt giữa vách núi',nhac:'Bốn tảng đá, giáp sắt và xe phá thành.',dot:12,co:[5,11],loai:[['bo',0],['ky',1],['giap',4],['xe',8]],tang:.4,mo:'trong'},{ten:'Trận Chi Lăng',nhac:'Trống đồng giúp quân quanh nó đánh nhanh.'}],
 [{ten:'Sông Tiền',nhac:'Quân Xiêm kéo tới đông. Một hàng sông.',nuoc:[2],dot:11,co:[10],loai:[['bo',0],['khien',1],['ky',3],['giap',5]],tang:.44},{ten:'Hai nhánh sông',nhac:'Hai hàng sông, xe và cờ cùng tới.',dot:13,co:[6,12],loai:[['bo',0],['khien',1],['giap',4],['xe',7],['co',3]],tang:.46,mo:'voi'},{ten:'Trận Rạch Gầm',nhac:'Voi chiến dọn sạch cả một hàng trên bờ.'}],
 [{ten:'Hành quân thần tốc',nhac:'Không cần lúa. Có ai tới thì đặt ngay người đó.',dot:9,co:[8],loai:[['bo',0],['khien',0],['giap',4]],tang:1.7,tuong:-1},{ten:'Đồn Hà Hồi',nhac:'Đổi vai: mình tiến lên phá đồn. Đội khiêng ván đi trước che tên. Phá hai cổng thì đồn xin hàng.',...DANHDON,hang:[1,2,3],don:{hp:7500,can:2,st:85},dot:99,loai:[['bo',0],['cung',5]],nen:6,tang:1.6,tuong:-1},{ten:'Trận Ngọc Hồi',nhac:'Năm cổng đồn. Phá được ba cổng thì tướng giặc ra trận.',...DANHDON,don:{hp:10000,can:5,st:90},dot:99,loai:[['bo',0],['khien',2],['cung',4],['co',5],['giap',7]],nen:8,tang:2.4}],
 [{ten:'Tàu chiến ngoài vịnh',nhac:'Giặc mang súng, bắn từ xa. Nấp vào bụi tre hoặc nhử cho chúng đuổi.',nuoc:[0],dot:10,co:[9],loai:[['bo',0],['cung',1],['khien',3]],tang:.55},{ten:'Lũy chặn bờ vịnh',nhac:'Đại bác giặc cán tới. Hố chông và rơm lửa phá được.',dot:13,co:[6,12],loai:[['bo',0],['cung',1],['giap',4],['xe',6]],tang:.5,mo:'phao'},{ten:'Vây giặc ở Đà Nẵng',nhac:'Súng thần công bắn xuyên cả hàng.'}],
 [{ten:'Giặc ra khỏi thành',nhac:'Kị binh Pháp đi trước, lính súng theo sau.',dot:11,co:[10],loai:[['bo',0],['ky',1],['cung',3]],tang:.58},{ten:'Ổ phục kích',nhac:'Năm hàng đều có giặc đông. Nhử chúng vào bẫy.',dot:13,co:[6,12],loai:[['bo',0],['cung',1],['ky',2],['giap',4],['co',5]],tang:.6,tuong:-1},{ten:'Trận Cầu Giấy',nhac:'Chỉ huy giặc ra trận ở đợt cuối.'}]];
// năm thời kì, từ cổ đại tới cận đại
const THOI=[{ten:'Cổ đại',phu:'Nước Âu Lạc',nam:'Trước Công nguyên',tran:[0]},{ten:'Nghìn năm Bắc thuộc',phu:'Khởi nghĩa giành độc lập',nam:'Năm 40 đến 938',tran:[1,2,3]},{ten:'Thời Lý, Trần',phu:'Chống Tống, chống Nguyên',nam:'1077 đến 1288',tran:[4,5,6,7]},{ten:'Thời Lê, Tây Sơn',phu:'Chống Minh, Xiêm, Thanh',nam:'1427 đến 1789',tran:[8,9,10]},{ten:'Cận đại',phu:'Chống Pháp',nam:'1858 đến 1873',tran:[11,12]}];
const MAN=TRAN.flatMap((t,a)=>CHANG[a].map((c,b)=>({...t,...c,tran:a,chang:b,khoa:b===2?t.id:t.id+'-'+(b+1)})));
// càng về sau giặc càng đông: hệ số theo trận, chỉnh bằng bot.js
const HE=[1,1,1,1.15,1.2,1.04,1.1,1.15,.6,.8,1.3,1.04,.95],HEM={11:.9,16:.9,22:1.35,23:1.3,20:.66,25:.72,26:.5,28:.85,38:.74};
for(const[i,m]of MAN.entries()){m.tien=m.don||i<2?0:i===2?1:2;if(m.tran>2&&!m.don)m.tang=+(m.tang*HE[m.tran]*(HEM[i]||1)).toFixed(3);m.nuoc=m.nuoc.filter(y=>m.hang.includes(y));m.tre=m.tre.filter(d=>m.hang.includes(d[1]))}
/* kỹ năng hỗ trợ: cây ba nhánh, mỗi nhánh có một chỗ rẽ hai đường. gia: điểm để học. hoi: giây chờ dùng lại. nham: phải chỉ ô */
const KN={
 muaten:{nhanh:0,bac:0,gia:3,hoi:34,nham:1,ten:'Mưa tên',mo:'Chỉ một ô, tên rơi xuống chín ô quanh đó.'},
 tenlua:{nhanh:0,bac:1,gia:4,ten:'Tên lửa',mo:'Mưa tên gây cháy, đau hơn một nửa.'},
 tenday:{nhanh:0,bac:1,gia:4,ten:'Ống tên đầy',mo:'Mưa tên dùng lại nhanh hơn một phần ba.'},
 voixung:{nhanh:0,bac:2,gia:8,hoi:60,nham:1,ten:'Gọi voi',mo:'Chỉ một hàng, voi chạy dọc hàng đó.'},
 muisat:{nhanh:0,bac:3,gia:9,ten:'Mũi tên đồng',mo:'Mọi lính bắn xa đánh đau hơn 15%.'},
 khoimu:{nhanh:1,bac:0,gia:3,hoi:32,nham:1,ten:'Khói mù',mo:'Chỉ một ô, giặc trong chín ô đứng im ba giây rưỡi.'},
 khoicay:{nhanh:1,bac:1,gia:4,ten:'Khói ớt',mo:'Giặc trong khói bị cay mắt, trúng đòn đau hơn 40%.'},
 khoirong:{nhanh:1,bac:1,gia:4,ten:'Khói rộng',mo:'Khói phủ ba hàng, dài năm cột.'},
 dunglu:{nhanh:1,bac:2,gia:8,hoi:48,nham:1,ten:'Dựng lũy',mo:'Dựng ngay ba đoạn lũy tre theo một cột.'},
 luychac:{nhanh:1,bac:3,gia:9,ten:'Lũy chắc',mo:'Mọi lũy tre dày hơn 40%.'},
 boithu:{nhanh:2,bac:0,gia:3,hoi:40,ten:'Mùa bội thu',mo:'Có ngay 75 lúa. Ở trận không dùng lúa thì gọi ngay hai quân.'},
 khodau:{nhanh:2,bac:1,gia:4,ten:'Kho đầy',mo:'Vào trận có thêm 50 lúa.'},
 ruongtot:{nhanh:2,bac:1,gia:4,ten:'Ruộng tốt',mo:'Ruộng cho lúa nhanh hơn 15%.'},
 bepquan:{nhanh:2,bac:2,gia:8,hoi:45,ten:'Bếp quân',mo:'Mọi quân trên bãi hồi nửa sức.'},
 taphop:{nhanh:2,bac:3,gia:9,ten:'Tù và gọi quân',mo:'Mọi thẻ quân hồi nhanh hơn 15%.'}};
const NHANH=['Đánh','Giữ','Nuôi quân'];
const hocDuoc=(co,k)=>{const q=KN[k];return !co.includes(k)&&!Object.keys(KN).some(z=>z!==k&&KN[z].nhanh===q.nhanh&&KN[z].bac===q.bac&&co.includes(z))&&(!q.bac||Object.keys(KN).some(z=>KN[z].nhanh===q.nhanh&&KN[z].bac===q.bac-1&&co.includes(z)))};
// đủ sáu loại mà có quân mới thì bớt loại nào trước
const BOT=['trong','chong','duoc','voi','luoi','rom','giao','phao','da','lien','nhu'];
const themBo=(bo,k)=>{if(bo.length>=6){const b=BOT.find(z=>bo.includes(z));bo.splice(bo.indexOf(b),1)}bo.push(k)};
const SO_THE=6,NGHI=21;
// vô tận: lấy ngẫu nhiên mọi loại giặc, mỗi đợt một nặng
const VO_TAN={id:'loa',khoa:'votan',tran:8,votan:1,tien:2,chieu:'voi',tre:[[3,1],[4,2],[3,3]],hang:[0,1,2,3,4],nuoc:[],da:[],dot:1e9,co:[],loai:[['bo',0],['khien',1],['ky',3],['thang',4],['co',4],['giap',5],['cung',6],['xe',8]],nen:1,tang:1,lua:150};
const laCo=(t,i)=>t.don?i%5===4:t.votan?i%6===5:t.co.includes(i);
function vanMoi(t,muc,the,kn={co:[],mang:[]}){const co=new Set(kn.co);return{t,muc,co,kn:kn.mang.map(k=>({k,cho:12,hoi:KN[k].hoi*(k==='muaten'&&co.has('tenday')?.66:1)})),tran:t.tran,lua:t.lua+(co.has('khodau')&&!t.bang?50:0),quan:[],giac:[],dan:[],bo:[],su:[],id:0,gio:0,dot:0,ke:t.don?6:t.hang.length<5?16:19,hangCho:[],
 the:t.bang?[]:[...the,...(t.coc?['coc']:[])].map(k=>({k,cho:['ruong','no','coc'].includes(k)?0:QUAN[k].hoi*.5})),giu:new Set,don:t.don?t.hang.map(y=>({y,hp:t.don.hp*MUC[muc].k,max:t.don.hp*MUC[muc].k,cho:1+y*.3,dau:0})):null,mat:0,bangT:1,roi:5,cong:t.hang.map(y=>({y,x:-.75,con:1,chay:0})),nghiRut:0,bay:[],khi:0,trungKe:0,xong:[],lenh:null,hang:0,sang:0,het:'',diet:0,can:0,hangTruoc:-1}}
const taiO=(G,x,y)=>G.quan.find(q=>q.x0===x&&q.y===y&&q.k!=='voi'&&q.hp>0);
const duocDat=(G,k,x,y)=>x>=0&&x<COT&&G.t.hang.includes(y)&&!taiO(G,x,y)&&!G.t.da.some(d=>d[0]===x&&d[1]===y)&&!(G.t.nuoc.includes(y)&&(k==='voi'||G.t.coc&&k==='chong'))&&(k!=='coc'||G.t.nuoc.includes(y))&&!(G.don&&k!=='luy'&&(x>1||G.don.find(d=>d.y===y).hp<=0||G.quan.some(q=>q.di&&q.y===y&&Math.abs(q.x-x)<.5)));
/* nâng cấp: đặt quân mạnh đè lên quân cùng việc nhưng yếu hơn, quân cũ trả lại đủ lúa theo phần sức còn. Lũy hỏng quá nửa thì đè lũy mới lên */
const BAC=[['no','luoi','lien','da','phao'],['nhu','giao']];
const lenDuoc=(G,k,x,y)=>{const c=taiO(G,x,y);if(!c||c.chay||c.k===k&&k!=='luy')return null;if(k==='luy')return c.k==='luy'&&c.hp<c.max*.55?c:null;return BAC.some(b=>b.includes(k)&&b.indexOf(c.k)>=0&&b.indexOf(c.k)<b.indexOf(k))?c:null};
const traLai=c=>c.k==='luy'?0:Math.round(QUAN[c.k].gia*c.hp/c.max/5)*5;
function datQuan(G,i,x,y){const th=G.the[i];if(!th||G.het)return null;const q=QUAN[th.k];if(!G.t.bang&&(th.cho>0||G.lua<q.gia)||!duocDat(G,th.k,x,y)&&!lenDuoc(G,th.k,x,y))return null;const cu=lenDuoc(G,th.k,x,y);
  if(G.t.bang)G.the.splice(i,1);else{G.lua-=q.gia;th.cho=q.hoi*(G.co.has('taphop')?.85:1)}
  const mau=q.mau*(th.k==='luy'&&G.co.has('luychac')?1.4:1),c={id:++G.id,k:th.k,x0:x,x,y,hp:mau,max:mau,cho:th.k==='ruong'?q.nhip*.45:th.k==='chong'?q.ngu:th.k==='rom'?q.cho:.4,giat:0,dau:0,t:0};if(G.don){c.di=1;c.x0=-9}if(th.k==='coc'){c.cho=0;c.dung=0;c.da=new Set}if(cu){G.quan=G.quan.filter(u=>u!==cu);const n=G.t.bang?0:traLai(cu);G.lua+=n;c.len=1;G.su.push({l:'len',x,y,n})}G.quan.push(c);G.su.push({l:'dat',x,y});return c}
function doQuan(G,x,y){const c=taiO(G,x,y);if(!c)return false;G.quan=G.quan.filter(q=>q!==c);if(!G.t.bang)G.lua+=Math.round(QUAN[c.k].gia*.4*c.hp/c.max/5)*5;G.su.push({l:'do',x,y});return true}
/* Nhử và phục: quân lùi về ô trống gần nhất phía sau, xa nhất 3 ô (len qua được hố chông và quân mình), giặc gần đó đuổi theo; tên đầu tiên bước vào ô vừa bỏ thì sập bẫy,
   quân ở hai hàng bên đánh chéo vào, khiên không đỡ được. */
const RUT=9,TAMNHU=2.6,DANH={no:95,lien:150,luoi:80,giao:150,nhu:85,da:170,phao:190,voi:220};
const trongTre=(G,q)=>G.t.tre.some(d=>d[0]===q.x0&&d[1]===q.y)&&q.k!=='voi';
const cuaLui=(G,q)=>{for(let x=q.x0-1;x>=0&&x>=q.x0-3;x--)if(duocDat(G,q.k,x,q.y))return x;return-1};
const keDuoi=(G,q)=>G.giac.filter(e=>e.hp>0&&e.y===q.y&&e.k!=='xe'&&e.x-q.x0<TAMNHU&&e.x-q.x0>-.3);
const banPhuc=(G,x,y,tru)=>G.quan.filter(q=>q!==tru&&q.hp>0&&DANH[q.k]&&!q.chay&&Math.abs(q.y-y)===1&&Math.abs(q.x-x)<=3.2).sort((a,b)=>DANH[b.k]-DANH[a.k]).slice(0,4);
function xetRut(G,q){if(!QUAN[q.k].rut)return'khong';if(G.nghiRut>0)return'cho';if(q.chay||!keDuoi(G,q).length)return'xa';return cuaLui(G,q)<0?'ket':'duoc'}
function rut(G,x,y){const q=taiO(G,x,y);if(!q||G.het)return'';const k=xetRut(G,q);if(k!=='duoc')return k;const ds=keDuoi(G,q);G.bay.push({x:q.x0,y,t:4.5,q});q.x0=cuaLui(G,q);q.chay=1;G.nghiRut=RUT;for(const e of ds)e.duoi=e.k==='tuong'?1.5:3;G.su.push({l:'rut',x,y});return k}
const themKhi=(G,n)=>{if(G.khi<100&&(G.khi=Math.min(100,G.khi+n))>=100)G.su.push({l:'day'})};
function sapBay(G,b){const ds=banPhuc(G,b.x,b.y,b.q),o=G.giac.filter(e=>e.hp>0&&e.y===b.y&&Math.abs(e.x-b.x)<.95).sort((a,c)=>Math.abs(a.x-b.x)-Math.abs(c.x-b.x));let n=50;const tu=[];if(b.q.hp>0&&QUAN[b.q.k].st)ds.push(b.q);for(const q of ds){n+=DANH[q.k]*(trongTre(G,q)?2:1);q.giat=.25;tu.push({x:q.x,y:q.y,k:q.k})}
  o.forEach((e,i)=>{e.so=Math.max(e.so,e.k==='tuong'?.8:1.6);e.ho=4;e.duoi=0;trung(G,e,n*(i?.6:1),{qua:1,cham:ds.some(q=>q.k==='luoi')})});const ben=tu.filter(q=>q.y!==b.y).length;if(ben){G.trungKe++;if(!G.t.bang)G.bo.push({x:b.x,y:b.y,n:25,t:0});themKhi(G,14+5*ben)}G.su.push({l:'bay',x:b.x,y:b.y,n:ben,tu})}
/* Cắm cọc chờ nước rút: nước lên thì cọc chìm, thuyền đi qua được. Lúc nước rút, mọi thuyền ở gần bãi cọc đều thủng và kẹt lại. Một bãi dùng được hai lần nước. */
const CHU=t=>t.coc?[32,22]:[30,17],COCXA=1.5;
const conRut=G=>{const[c,a]=CHU(G.t),p=G.gio%c;return p<a?a-p:0},conLen=G=>{const[c]=CHU(G.t);return c-G.gio%c};
// thuyền này sẽ ở đâu khi nước rút
const seToi=(G,e)=>{let x=e.x-e.v*conRut(G);for(const q of G.quan)if(q.hp>0&&q.y===e.y&&q.k!=='coc'&&q.x<e.x&&!q.di)x=Math.max(x,q.x+.5);return x};
function nhoCoc(G){const trung1=new Set;let n=0;for(const q of G.quan)if(q.k==='coc'&&q.hp>0){q.da=new Set;const a=G.giac.filter(e=>e.hp>0&&e.y===q.y&&!trung1.has(e)&&Math.abs(e.x-q.x)<COCXA);for(const e of a){trung1.add(e);q.da.add(e.id);e.so=Math.max(e.so,e.k==='tuong'?1:3.4);e.ho=5;e.duoi=0;trung(G,e,QUAN.coc.no*(e.k==='xe'?2:1),{qua:1})}if(a.length)q.dung++;n+=a.length;G.su.push({l:'coclen',x:q.x,y:q.y,n:a.length,ds:a.map(e=>e.x)})}
  if(n){themKhi(G,6*n);if(n>2)for(let i=0;i<Math.min(4,Math.floor(n/3));i++)G.bo.push({x:3+i*.8,y:G.t.nuoc[i%G.t.nuoc.length],n:25,t:0})}G.cocTrung=(G.cocTrung||0)+n;G.su.push({l:'cocxong',n})}
/* Đánh đồn: cổng vỡ thì quân ở hàng đó tràn sang hàng gần nhất còn cổng, giặc hàng đó bỏ chạy */
const conCong=G=>G.don.filter(d=>d.hp>0),daPha=G=>G.don.length-conCong(G).length;
function voCong(G,d){d.hp=0;G.su.push({l:'phacong',x:6.4,y:d.y});themKhi(G,18);const c=conCong(G);if(daPha(G)>=G.t.don.can){G.het='thang';return}const gan=y=>c.slice().sort((a,b)=>Math.abs(a.y-y)-Math.abs(b.y-y))[0].y;
  for(const q of G.quan)if(q.di&&q.y===d.y){q.y=gan(d.y);q.ly=d.y-q.y;q.x=Math.min(q.x,4.9)}for(const e of G.giac)if(e.y===d.y){if(e.k==='tuong'){e.y=gan(d.y);e.ly=d.y-e.y}else e.lui=9}G.giu.delete(d.y);
  if(G.t.tuong>0&&!G.tuongRa&&daPha(G)>=G.t.don.can-2){G.tuongRa=1;sinh(G,'tuong',gan(2),6.3);G.su.push({l:'tuongra'})}}
const danhCong=(G,y,n)=>{const d=G.don&&G.don.find(d=>d.y===y);if(d&&d.hp>0){d.hp-=n*.45;d.dau=.12;if(d.hp<=0)voCong(G,d)}};
// chạm vào quân đang tiến: cả hàng dừng lại chờ nhau, chạm lần nữa thì xông lên
function lenhGiu(G,y){if(!G.don||!G.quan.some(q=>q.di&&q.y===y&&q.hp>0))return false;G.giu.has(y)?G.giu.delete(y):G.giu.add(y);G.su.push({l:'giu',y,on:G.giu.has(y)});return true}
function buocDi(G,q,c,dt,nhanh){const[dung,tam]=DI[q.k],d=G.don.find(d=>d.y===q.y),a=G.giac.filter(e=>song(e)&&e.y===q.y&&e.x>q.x-.35&&e.x-q.x<tam),cg=d.hp>0&&CONG-q.x<tam+.05;if(q.ly)q.ly=Math.abs(q.ly)<dt*1.4?0:q.ly-Math.sign(q.ly)*dt*1.4;
  if(q.k==='voi'){q.danh=a.length||cg;for(const e of a)trung(G,e,c.st*dt,{qua:1});if(cg)danhCong(G,q.y,c.st*1.1*dt)}
  else if((q.cho-=dt*nhanh)<=0&&(a.length||cg)){q.cho=c.nh;q.giat=.25;if(q.k==='no')banTen(G,q,c);else{for(const e of a)trung(G,e,c.st,{lua:q.k==='hoaho',qua:q.k==='hoaho'});if(cg)danhCong(G,q.y,c.st*(c.cong||1));G.su.push({l:q.k==='hoaho'?'phun':'dam',x:q.x,y:q.y})}}
  q.di=1;if(G.het||G.giu.has(q.y)||q.ly||a.some(e=>e.x-q.x<(q.k==='no'?2.6:q.k==='hoaho'?1.4:.7)))return;
  let x=Math.min(q.x+(c.v||{no:.36,giao:.4,voi:.5}[q.k])*dt*(G.hang>0?1.5:1),CONG-dung);if(q.k!=='voi')for(const u of G.quan)if(u!==q&&u.di&&u.hp>0&&u.y===q.y&&u.k!=='voi'&&(u.x>q.x||u.x===q.x&&u.id<q.id))x=Math.min(x,Math.max(q.x,u.x-.48));if(x>q.x+1e-5)q.di=2;q.x=x}
/* Tổng phản công: khí thế đầy thì đánh trống, mỗi trận một đòn */
const CHAY={voi:[3.2,700],be:[2.6,480],dalan:[3.6,430],hoaho:[3,460]};
const t0coc=G=>G.t.coc&&!G.can;
function danhTrong(G){if(G.khi<100||G.het||G.lenh)return false;const k=G.t.chieu;G.khi=0;G.lenh={k,t:{ten:1.7,phao:2.6}[k]||.1,n:0};const a=G.giac.filter(song);
  if(CHAY[k])for(const y of G.t.hang)G.xong.push({l:k,x:-1-Math.random()*.6,y,v:CHAY[k][0],st:CHAY[k][1],da:new Set});
  if(k==='dem'){G.sang=9;for(const e of a){e.so=5;e.ho=6;trung(G,e,120,{qua:1})}}
  if(k==='coc'&&t0coc(G))nhoCoc(G);if(k==='coc')for(const e of a){const w=G.t.nuoc.includes(e.y);e.so=w?4:1.5;trung(G,e,w?340:150,{qua:1})}
  if(k==='tho')for(const e of a){e.lui=3.6;trung(G,e,70,{qua:1})}
  if(k==='phan')for(const e of a){e.so=1.5;if(e.x>3)trung(G,e,360,{qua:1})}
  if(k==='hang'){G.hang=9;for(const q of G.quan)if(!['chong','rom'].includes(q.k))q.hp=Math.min(q.max,q.hp+q.max*.5)}
  G.su.push({l:'tong',k});return true}
// dùng kỹ năng thứ i vào ô x,y. Trả về true nếu dùng được
function dungKN(G,i,x,y){const c=G.kn[i];if(!c||c.cho>0||G.het)return false;const k=c.k,co=G.co,t=G.t;if(KN[k].nham&&!t.hang.includes(y))return false;const trong9=(r=1.5)=>G.giac.filter(e=>e.hp>0&&Math.abs(e.y-y)<=1&&Math.abs(e.x-x)<=r);
  if(k==='muaten'){const a=co.has('tenlua');for(const e of trong9())trung(G,e,a?225:150,{qua:1,lua:a,xa:1})}
  else if(k==='khoimu'){for(const e of trong9(co.has('khoirong')?2.5:1.5)){e.so=Math.max(e.so,e.k==='tuong'?1.5:3.5);if(co.has('khoicay'))e.ho=Math.max(e.ho,6)}}
  else if(k==='voixung')G.xong.push({l:'voi',x:-1,y,v:3.2,st:620,da:new Set});
  else if(k==='dunglu'){let n=0;for(const v of[y-1,y,y+1])if(duocDat(G,'luy',x,v)&&!G.giac.some(e=>e.y===v&&Math.abs(e.x-x)<.5)){n++;const m=QUAN.luy.mau*.45*(co.has('luychac')?1.4:1);G.quan.push({id:++G.id,k:'luy',x0:x,x,y:v,hp:m,max:m,cho:.4,giat:0,dau:0,t:0});G.su.push({l:'dat',x,y:v,kn:1})}if(!n)return false}
  else if(k==='boithu'){if(t.bang)for(let j=0;j<2;j++)G.the.push({k:t.bang[Math.floor(Math.random()*t.bang.length)],cho:0,moi:G.gio+j});else G.lua+=75}
  else if(k==='bepquan')for(const q of G.quan)if(!['chong','rom'].includes(q.k))q.hp=Math.min(q.max,q.hp+q.max*.5);
  c.cho=c.hoi;G.su.push({l:'kn',k,x,y,rong:co.has('khoirong'),lua:co.has('tenlua')});return true}
const nhatLua=(G,b)=>{if(b.lay)return;b.lay=1;G.lua+=b.n;G.su.push({l:'lua',b})};
const diemDot=(t,i)=>{const d=t.nen+t.tang*i;return Math.round(laCo(t,i)?d*2+3:d)};
// số quân tiên phong ở đợt thường: về sau càng dày, để việc nhử luôn có ích
const TP=(a,i,de,it=a===8||a===12)=>a<3||de?i>3&&i%3===0||a===1&&i===2?1:0:i>2&&i%3===0?(i>8?2:1)+(a>5&&!it?1:0):a>5&&!it&&i>4&&i%3===1?1:0;
function chiaDot(G){const t=G.don?{...G.t,hang:conCong(G).map(d=>d.y),tuong:-1}:G.t,i=G.dot,co=laCo(t,i);let d=Math.round(diemDot(t,i)*(G.don?.45+.55*t.hang.length/G.don.length:1)*(G.muc==='de'&&G.tran>2&&!t.bang?.62:1)),n=0;const R=Math.random,ds=[];
  if(t.tuong===i)ds.push('tuong');
  const l=t.loai.filter(q=>q[1]<=i).map(q=>q[0]);if(t.loai.some(q=>q[1]===i&&i)){const k=t.loai.find(q=>q[1]===i)[0];ds.push(k);d-=GIAC[k].diem}
  const tp=t.don?0:t.tien===1?i===2||co?1:0:t.tien?co?[1,1,1,1,2,2,2,2,2,2,3][G.tran]||2:TP(G.tran,i,G.muc==='de'):0;if(t.tien===2&&G.tran>5&&G.muc!=='de')d=Math.max(2,d-tp*2);for(let j=0;j<tp;j++)ds.push('tien');
  while(d>0&&n++<60){const c=l.filter(k=>GIAC[k].diem<=d),k=c[Math.floor(R()**1.15*c.length)];ds.push(k);d-=GIAC[k].diem}
  let hg=[];ds.forEach((k,j)=>{const hop=t.hang.filter(y=>!(t.nuoc.includes(y)&&(k==='ky'||k==='thang'))&&(k!=='tuong'||y===2)&&!(t.coc&&k==='xe'&&!t.nuoc.includes(y)));const nua=hg.filter(y=>hop.includes(y));if(!nua.length)hg=[...t.hang].sort(()=>R()-.5);let y=(nua.length?nua:hg.filter(y=>hop.includes(y)))[0];
    if(y===G.hangTruoc&&hop.length>1&&!j)y=hop.filter(q=>q!==y)[Math.floor(R()*(hop.length-1))];hg=hg.filter(q=>q!==y);if(!j)G.hangTruoc=y;G.hangCho.push({k,y,t:G.gio+(co?3:0)+j*(co?.75:1.6)*(.6+R()*.8)})});
  G.dot++;G.ke=(t.don?13:NGHI)+(co?6:0);G.su.push({l:co?'dotlon':'dot',cuoi:G.dot===t.dot})}
function sinh(G,k,y,x=MEP){const q=GIAC[k],m=MUC[G.muc].k*(G.t.votan?1+G.dot*.02:1);G.giac.push({id:++G.id,k,y,x,hp:q.mau*m,max:q.mau*m,khien:(q.khien||0)*m,kmax:(q.khien||0)*m,v:q.v*(.92+Math.random()*.16),nhay:q.nhay||0,che:q.che||0,thang:q.thang||0,cham:0,so:0,ho:0,duoi:0,lui:0,ngam:1,dau:0,d:Math.random()*3,goi:8,bo:0,lech:((G.id*37)%5-2)*.035})}
// da: ném qua khiên. lua: đốt, hết chậm
function trung(G,e,n,{qua,lua,cham,xa}={}){if(e.hp<=0)return;e.dau=.12;if(e.che){if(qua&&!xa){e.che=0;e.so=Math.max(e.so,.6);G.su.push({l:'vo',x:e.x,y:e.y,k:e.k})}else n*=xa?.45:G.tran>3&&G.muc!=='de'?.15:.22}if(e.ho>0)n*=1.4;if(e.khien>0&&!qua){const a=Math.min(e.khien,n);e.khien-=a;n-=a;if(e.khien<=0){e.khien=0;if(!e.thang)G.su.push({l:'vo',x:e.x,y:e.y,k:e.k});else e.thang=0}}e.hp-=n;if(lua)e.cham=0;if(cham)e.cham=3;if(e.hp<=0){G.diet++;themKhi(G,GIAC[e.k].diem*.9);G.su.push({l:'chet',x:e.x,y:e.y,k:e.k,lua,bay:e.ho>0})}}
const song=e=>e.hp>0;
const banTen=(G,q,c)=>G.dan.push({l:q.k==='luoi'?'luoi':'ten',x:q.x+.3,y:q.y,st:c.st*(G.co.has('muisat')?1.15:1)});
function buoc(G,dt){if(G.het)return;G.gio+=dt;const t=G.t;G.nghiRut=Math.max(0,G.nghiRut-dt);G.hang=Math.max(0,G.hang-dt);G.sang=Math.max(0,G.sang-dt);
  for(const b of G.bay){b.t-=dt;if(G.giac.some(e=>song(e)&&e.y===b.y&&!(e.bay>0)&&Math.abs(e.x-b.x)<.45)){b.t=0;sapBay(G,b)}}G.bay=G.bay.filter(b=>b.t>0);
  if(G.lenh){const h=G.lenh;h.t-=dt;h.n-=dt;if(h.n<=0){const a=G.giac.filter(song);if(h.k==='ten'){h.n=.2;for(const e of a)trung(G,e,42,{qua:1})}else if(h.k==='phao'){h.n=.26;if(a.length){const c=a[Math.floor(Math.random()*a.length)],x=c.x,y=c.y;for(const e of a)if(Math.abs(e.y-y)<=1&&Math.abs(e.x-x)<1)trung(G,e,e.y===y?170:70,{qua:1,lua:1});G.su.push({l:'noNho',x,y})}}}if(h.t<=0)G.lenh=null}
  for(const c of G.xong){c.x+=c.v*dt;for(const e of G.giac)if(song(e)&&e.y===c.y&&!c.da.has(e)&&Math.abs(e.x-c.x)<.5){c.da.add(e);if(c.l==='dalan')e.so=1.2;trung(G,e,c.st,{qua:1,lua:c.l==='be'||c.l==='hoaho'});G.su.push({l:'trung',x:e.x,y:e.y,lua:c.l!=='dalan'&&c.l!=='voi'})}}if(G.don)for(const c of G.xong)if(!c.cg&&c.x>CONG-.3){c.cg=1;danhCong(G,c.y,c.l==='hoaho'?2600:1600)}G.xong=G.xong.filter(c=>c.x<COT+1);
  for(const c of G.kn)if(c.cho>0)c.cho=Math.max(0,c.cho-dt);
  for(const c of G.the)if(c.cho>0)c.cho=Math.max(0,c.cho-dt);
  if(t.bang&&(G.bangT-=dt)<=0){G.bangT=G.don?G.gio<10?2:4.6:G.dot<2?3:5.6;if(G.the.length<7){const ds=t.bang.filter(k=>G.the.filter(c=>c.k===k).length<2),k=ds[Math.floor(Math.random()*ds.length)];G.the.push({k,cho:0,moi:G.gio})}}
  if(!t.dem&&!t.bang&&(G.roi-=dt)<=0){G.roi=7.5+Math.random()*2;G.bo.push({x:.5+Math.random()*(COT-1.5),y:t.hang[Math.floor(Math.random()*t.hang.length)],n:25,t:0,roi:1})}
  for(const b of G.bo){b.t+=dt;if(b.t>6&&!b.lay)nhatLua(G,b)}G.bo=G.bo.filter(b=>!b.lay);
  if(t.trieu){const c=conRut(G)?0:1;if(c!==G.can){G.can=c;G.su.push({l:'trieu',can:c});if(t.coc){if(c)nhoCoc(G);else for(const q of G.quan)if(q.k==='coc'&&q.dung>1)q.hp=0}}}
  // đợt giặc
  G.ke-=dt;const con=G.giac.length+G.hangCho.length;if(G.dot<t.dot&&(G.ke<=0||G.dot&&!con&&G.ke>2.5&&(G.ke=2.5,false)))chiaDot(G);
  G.hangCho=G.hangCho.filter(q=>q.t>G.gio||(G.don&&!conCong(G).some(d=>d.y===q.y)||sinh(G,q.k,q.y,G.don?6.5:MEP),false));
  if(G.don)for(const d of conCong(G)){d.dau=Math.max(0,d.dau-dt);if((d.cho-=dt)<=0){const q=G.quan.filter(q=>q.hp>0&&q.di&&q.y===d.y&&q.x>1.2&&!q.ly);d.cho=1.5;if(q.length){d.ban=.2;G.dan.push({l:'giac',x:CONG-.3,y:d.y,st:G.t.don.st||75,dai:1});G.su.push({l:'congban',x:CONG,y:d.y})}}d.ban=Math.max(0,(d.ban||0)-dt)}
  // quân ta
  for(const q of G.quan){const c=QUAN[q.k];q.t+=dt;q.dau=Math.max(0,q.dau-dt);q.giat=Math.max(0,q.giat-dt);if(q.hp<=0)continue;
    const nhanh=(G.quan.some(u=>u.k==='trong'&&u!==q&&u.hp>0&&Math.abs(u.x-q.x)<1.1&&Math.abs(u.y-q.y)<1.1)?1.5:1)*(G.hang>0?2.2:1);if(q.chay){q.x-=4.2*dt;if(q.x<=q.x0){q.x=q.x0;q.chay=0;q.cho=Math.min(q.cho,.2)}continue}
    if(q.di){buocDi(G,q,c,dt,nhanh);if(G.het)return;continue}
    if(q.k==='coc'){if(G.can)for(const e of G.giac)if(song(e)&&e.y===q.y&&Math.abs(e.x-q.x)<.45&&!q.da.has(e.id)){q.da.add(e.id);if(!q.dung)q.dung=1;e.so=Math.max(e.so,e.k==='tuong'?.6:1.6);trung(G,e,QUAN.coc.no*.5,{qua:1});G.su.push({l:'sap',x:q.x,y:q.y})}continue}
    if(q.k==='ruong'){if((q.cho-=dt)<=0){q.cho=c.nhip*(G.co.has('ruongtot')?.85:1);G.bo.push({x:q.x+.12,y:q.y,n:c.lua,t:0})}continue}
    if(q.k==='chong'){q.cho=Math.max(0,q.cho-dt);if(!q.cho){const e=G.giac.find(e=>song(e)&&e.y===q.y&&Math.abs(e.x-q.x)<.42);if(e){for(const u of G.giac)if(u.y===q.y&&Math.abs(u.x-q.x)<.55)trung(G,u,c.no,{qua:1});q.hp=0;G.su.push({l:'sap',x:q.x,y:q.y})}}continue}
    if(q.k==='rom'){if((q.cho-=dt)<=0){for(const u of G.giac)if(Math.abs(u.y-q.y)<=1&&Math.abs(u.x-q.x)<1.65)trung(G,u,c.no,{qua:1,lua:1});q.hp=0;G.su.push({l:'no',x:q.x,y:q.y})}continue}
    if(q.k==='voi'){const a=G.giac.filter(e=>song(e)&&e.y===q.y&&e.x>q.x-.4&&e.x-q.x<.75);q.danh=a.length;for(const e of a)trung(G,e,c.st*dt,{qua:1});q.x+=(a.length?.12:.55)*dt;if(q.x>COT+.6)q.hp=0;continue}
    if(!c.nh)continue;q.cho-=dt*nhanh;if(q.ban2>0&&(q.ban2-=dt)<=0)banTen(G,q,c);if(q.cho>0)continue;
    const a=G.giac.filter(e=>song(e)&&e.y===q.y&&e.x>q.x-.35&&e.x<COT-.2);if(!a.length)continue;
    if(c.tam){const g=a.filter(e=>e.x-q.x<c.tam);if(!g.length)continue;q.cho=c.nh;q.giat=.25;for(const e of g)trung(G,e,c.st);G.su.push({l:'dam',x:q.x,y:q.y});continue}
    q.cho=c.nh;q.giat=.22;if(q.k==='da'){const e=a.reduce((m,e)=>e.x<m.x?e:m);G.dan.push({l:'da',x:q.x,y:q.y,x0:q.x,x1:Math.max(q.x+.6,e.x-(e.an||e.so>0?0:e.v*.85)),t:0,bay:.95,st:c.st*(G.co.has('muisat')?1.15:1)})}
    else if(q.k==='phao'){for(const e of a)trung(G,e,c.st*(G.co.has('muisat')?1.15:1),{qua:1,xa:1});G.su.push({l:'phaoban',x:q.x,y:q.y})}
    else{banTen(G,q,c);if(c.hai)q.ban2=.16}}
  G.quan=G.quan.filter(q=>q.hp>0||(['chong','rom','voi'].includes(q.k)||G.su.push({l:'mat',x:q.x,y:q.y,k:q.k}),false));
  // đạn
  for(const d of G.dan){if(d.l==='da'){d.t+=dt;d.x=d.x0+(d.x1-d.x0)*Math.min(1,d.t/d.bay);if(d.t>=d.bay){d.xong=1;G.su.push({l:'roi',x:d.x1,y:d.y});for(const e of G.giac)if(Math.abs(e.y-d.y)<=1&&Math.hypot(e.x-d.x1,(e.y-d.y)*1.1)<(e.y===d.y?.7:1.2))trung(G,e,e.y===d.y?d.st:d.st*.35,{qua:1,xa:1})}continue}
    if(d.l==='giac'){d.x-=5*dt;const q=G.quan.find(q=>q.hp>0&&q.y===d.y&&q.k!=='chong'&&q.k!=='coc'&&!q.chay&&!trongTre(G,q)&&Math.abs(q.x+.15-d.x)<.15);if(q){q.hp-=d.st*(q.k==='van'?.35:q.k==='voi'?.5:1);q.dau=.12;d.xong=1;G.su.push({l:'trung',x:d.x,y:d.y})}else if(d.x<-.8)d.xong=1;continue}
    const x=d.x;d.x+=6.2*dt;if(d.l==='ten'&&!d.lua&&G.quan.some(q=>q.k==='duoc'&&q.y===d.y&&q.x>x-.01&&q.x<=d.x))d.lua=1;
    const e=G.giac.filter(e=>song(e)&&e.y===d.y&&e.x>x-.3&&e.x-.22<=d.x).sort((a,b)=>a.x-b.x)[0];if(e){d.xong=1;trung(G,e,d.st*(d.lua?2:1),{lua:d.lua,cham:d.l==='luoi'});G.su.push({l:'trung',x:e.x-.15,y:e.y,lua:d.lua,sat:e.khien>0||e.che})}else if(G.don&&d.x>CONG-.25&&G.don.some(c=>c.y===d.y&&c.hp>0)){d.xong=1;danhCong(G,d.y,d.st);if(G.het)return;G.su.push({l:'trung',x:CONG-.2,y:d.y})}else if(d.x>COT+.6)d.xong=1}
  G.dan=G.dan.filter(d=>!d.xong);
  // giặc
  for(const e of G.giac){if(!song(e))continue;const c=GIAC[e.k];e.dau=Math.max(0,e.dau-dt);e.cham=Math.max(0,e.cham-dt);e.ho=Math.max(0,e.ho-dt);e.duoi=Math.max(0,e.duoi-dt);if(e.so>0){e.so-=dt;continue}
    if(e.ly)e.ly=Math.abs(e.ly)<dt*1.4?0:e.ly-Math.sign(e.ly)*dt*1.4;if(e.lui>0){e.lui-=dt;if(G.don&&e.x>6.6&&e.lui>3.7){e.hp=-1;continue}e.x=Math.min(MEP,e.x+.75*dt);e.d+=dt*9;e.an=0;continue}
    const co=e.k!=='co'&&G.giac.some(u=>u.k==='co'&&u.y===e.y&&song(u)&&Math.abs(u.x-e.x)<2.6)?1.35:1,k=co*(e.duoi>0?1.7:1)*(e.cham>0?.5:1)*(G.can&&t.nuoc.includes(e.y)?.45:1);
    if(e.bay>0){e.bay-=dt;e.x-=dt*2.6;continue}
    const voi=G.quan.find(q=>q.k==='voi'&&q.hp>0&&q.y===e.y&&e.x>q.x-.3&&e.x-q.x<.75);
    const q=voi||G.quan.filter(q=>q.k!=='voi'&&q.hp>0&&!q.chay&&q.y===e.y&&!(q.k==='chong'&&!q.cho)&&q.k!=='coc'&&!(q.k==='luy'&&q.thang)&&e.x-q.x<.52&&e.x-q.x>-.3).sort((a,b)=>b.x-a.x)[0];
    e.an=0;if(q){
      if(e.nhay&&!voi&&q.k!=='giao'&&!(e.duoi>0)){e.nhay=0;e.bay=.45;e.v=.24;G.su.push({l:'nhay',x:e.x,y:e.y});continue}if(q.k==='giao')e.nhay=0;
      if(e.thang&&q.k==='luy'){q.thang=1;e.thang=0;e.khien=0;G.su.push({l:'thang',x:q.x,y:q.y});continue}
      if(c.nghien){if(voi)q.hp-=260*dt;else{q.hp=0;e.so=.5}}else{q.hp-=c.an*k*dt;q.dau=.1;e.an=1;e.d+=dt*5}continue}
    if(c.tam&&!(e.duoi>0)&&e.x<COT-.3&&G.quan.some(q=>q.hp>0&&q.y===e.y&&!['chong','voi','coc'].includes(q.k)&&!q.chay&&!trongTre(G,q)&&e.x-q.x<c.tam&&e.x>q.x)){e.ngam-=dt*(e.cham>0?.5:1);if(e.ngam<=0){e.ngam=c.nh;e.giat=.25;G.dan.push({l:'giac',x:e.x-.3,y:e.y,st:c.st*co})}e.giat=Math.max(0,(e.giat||0)-dt);continue}
    e.x-=e.v*k*dt;e.d+=dt*(e.k==='ky'?9:6)*k;
    if(e.k==='tuong'&&(e.goi-=dt)<=0&&e.x<MEP-.5){e.goi=11;for(const y of t.hang.filter(y=>Math.abs(y-e.y)===1))sinh(G,'bo',y,e.x+.5);G.su.push({l:'goi',x:e.x,y:e.y})}
    if(e.x<-.55){const g=G.cong.find(g=>g.y===e.y);if(g.con){g.con=0;g.chay=1;G.su.push({l:'voicong',y:e.y})}else if(!g.chay&&e.x<-.8){G.het='thua';G.su.push({l:'thua',y:e.y});return}}}
  // voi giữ cổng: mỗi hàng một lần
  for(const g of G.cong)if(g.chay){g.x+=3.4*dt;for(const e of G.giac)if(song(e)&&e.y===g.y&&Math.abs(e.x-g.x)<.6)trung(G,e,e.k==='tuong'?900*dt:5000,{qua:1});if(g.x>COT+1)g.chay=0}
  G.giac=G.giac.filter(song);if(G.het)return;
  if(!G.don&&G.dot>=t.dot&&!G.giac.length&&!G.hangCho.length){G.het='thang';for(const b of G.bo)nhatLua(G,b)}}
const saoDat=G=>{const n=G.cong.filter(g=>g.con).length/G.cong.length;return n===1?3:n>=.6?2:1};
