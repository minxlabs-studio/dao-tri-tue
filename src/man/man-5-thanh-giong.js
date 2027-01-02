/* ===== Màn 5: Thánh Gióng (tranh 2D, 8 chặng; kịch bản ở tab "Kịch bản Màn 5" của tài liệu mô tả game) ===== */
Object.assign(MISSIONS[4],{img:'assets/c5-13.webp',winBg:'assets/c5-19.webp',map:'assets/map-l5.jpg',mapL:'assets/map-l5-ngang.jpg',
 stg:[['k-chanto','Dấu chân to'],['k-giong-1','Bé Gióng nằm im'],['k-sugia','Sứ giả tới'],['k-ngua-sat','Ngựa sắt'],['k-com-nam','Cả làng góp gạo'],['k-giong-4','Gióng vươn vai'],['k-tre','Nhổ tre'],['k-giong-bay','Bay về trời']],
 win:['Cả làng nhớ ơn Gióng, làm hội Gióng thật vui!','Min học được điều hay! Cả làng cùng góp sức thì việc khó cũng xong!','Bé được tặng một cây tre xanh thật khỏe!'],
 steps:(()=>{const S_=(bg,...lines)=>({s:{bg:`assets/c5-${bg}.webp`,lines}}),G_=(g,t)=>({g,l:1,o:null,t}),B_=(bg,...lines)=>({brk:{bg:`assets/c5-${bg}.webp`,lines}}),UX=f=>`<img class="uxp" src="assets/ux-g-${f}.webp" alt="" draggable="false">`;return[
S_('01','Ngày xưa ở làng Gióng, có một bà mẹ hiền.','Min|Mẹ, tiếng Anh là','EN|mother'),
S_('02','Bà thấy một dấu chân thật to ngoài ruộng!','Min|Mình tìm dấu chân thật to giúp bà nhé!'),
G_('pz','c5chan'),
S_('02','Min|Bàn chân, tiếng Anh là','EN|foot'),
B_('03','Rồi bà sinh ra bé Gióng.','Min|Em bé, tiếng Anh là','EN|baby'),
S_('04','Gióng lên ba mà chưa biết nói, chưa biết cười.','Min|Mình tìm đồ chơi để dỗ em bé nhé!'),
G_('pz','c5do'),
S_('04','Min|Lắc cắc! Lắc cắc! Gióng nhìn theo cái trống lắc kìa!'),
G_('pz','c5bong'),
B_('04','Min|Gióng thích trống lắc lắm! Nhưng Gióng vẫn chưa nói gì cả.'),
S_('05','Bỗng nhiên, giặc Ân kéo tới!'),
S_('06','Sứ giả đi tìm người tài.'),
S_('07','Gióng cất tiếng nói:','Gióng|Mẹ ơi, mời sứ giả vào đây!'),
{q:{man:1,bg:'assets/c5-07.webp',say:'Khách tới nhà, Gióng nên làm gì nhỉ?',opts:[[UX('moi'),'Gióng chào và mời khách vào nhà',1],[UX('tron'),'Gióng trốn đi'],[UX('het'),'Gióng hét thật to']],hint:'Khách tới nhà thì mình chào và mời vào nhé! Bé chọn lại nào!',yes:'Sứ giả nói: Cảm ơn Gióng! Gióng lễ phép quá!'}},
B_('07','Min|Mời vào, tiếng Anh là','EN|come in','Min|Gióng biết nói rồi! Mẹ vui quá!'),
S_('08','Gióng xin vua một con ngựa sắt, một áo giáp sắt, một cái roi sắt.','Min|Con ngựa, tiếng Anh là','EN|horse'),
S_('09','Thợ rèn làm việc ngày đêm.','Min|Mình tìm ba món của Gióng trong lò rèn nhé!'),
G_('nhat','loren'),
B_('09','Min|Sắt, tiếng Anh là','EN|iron','Min|Đủ ngựa sắt, áo giáp và roi sắt rồi!'),
S_('10','Gióng ăn bao nhiêu cũng chưa no!','Min|Ăn, tiếng Anh là','EN|eat'),
S_('11','Cả làng cùng góp gạo, góp cà.','Min|Mình đút cơm cho Gióng nhé!'),
G_('dutcom'),
B_('11','Min|Cơm, tiếng Anh là','EN|rice','Min|Gióng ăn no, lớn nhanh quá!'),
S_('12','Gióng vươn vai một cái, thành tráng sĩ!','Min|To lớn, tiếng Anh là','EN|big','Min|Khỏe mạnh, tiếng Anh là','EN|strong'),
S_('13','Ngựa sắt phun lửa, phi như bay.','Min|Mình cùng Gióng cưỡi ngựa nhé!'),
G_('mecung','ngua'),
B_('13','Min|Hí hí hí! Ngựa sắt chạy nhanh quá!'),
S_('14','Giặc Ân đông quá!'),
S_('15','Rắc! Roi sắt gãy mất rồi!','Min|Gióng cần một cái gậy khác, vừa dài vừa cứng!'),
G_('pz','c5tre'),
S_('15','Min|Cây tre, tiếng Anh là','EN|bamboo','Min|Mình nhổ tre cùng Gióng nhé!'),
G_('nhotre'),
B_('16','Gióng nhổ tre bên đường, giặc sợ quá bỏ chạy!','Min|Hoan hô! Làng Gióng bình yên rồi!'),
S_('17','Hết giặc, Gióng cởi áo giáp, chào cả làng.'),
{q:{man:1,bg:'assets/c5-17.webp',say:'Gióng giúp cả làng rồi. Bé nên làm gì nhỉ?',opts:[[UX('camon'),'Bé khoanh tay cảm ơn Gióng',1],[UX('ngo'),'Bé quay mặt đi'],[UX('doi'),'Bé đòi quà']],hint:'Được giúp thì mình nói cảm ơn nhé! Bé chọn lại nào!',yes:'Gióng cười thật tươi! Gióng vui lắm!'}},
S_('17','Min|Cảm ơn, tiếng Anh là','EN|thank you','Min|Mây che mất đường bay rồi! Mình thổi mây đi nhé!'),
G_('thoimay'),
S_('18','Ngựa sắt bay lên trời xanh.','Min|Bầu trời, tiếng Anh là','EN|sky'),
S_('19','Cả làng nhớ ơn Gióng, làm hội Gióng thật vui.','Min|Mình kể lại chuyện Gióng nhé!'),
G_('seq')]})()});
['intro','g','mid','dan'].forEach(k=>delete MISSIONS[4][k]);
for(let i=1;i<20;i++)VERT.add('c5-'+String(i).padStart(2,'0'));
PZ.c5chan=PZ2('Tìm dấu chân to',{sc:'me-giong',a:['chanto','dấu chân to'],b:['chanto','dấu chân nhỏ','nho'],say:'Dấu chân nào thật to nhỉ?',shown:'Tìm dấu chân thật to',no:'Dấu chân này nhỏ xíu thôi!',why:'Dấu chân này nhỏ hơn.',h1:'Bé tìm dấu chân to hơn nhé!',h2:'Dấu chân to thật to đó!',yes:'Đúng rồi! Dấu chân này to thật to!'});
PZ.c5do=PZ2('Dỗ bé Gióng',{sc:'giong-1',sw:'giong-0',a:['trong-lac','trống lắc'],b:['da','hòn đá'],say:'Cái nào là đồ chơi để dỗ em bé nhỉ?',shown:'Đồ chơi nào cho em bé?',no:'Hòn đá cứng lắm, không phải đồ chơi đâu!',why:'Hòn đá không phải đồ chơi.',h1:'Món nào kêu lắc cắc nhỉ?',h2:'Món đó màu đỏ, có cái cán để cầm!',yes:'Lắc cắc! Lắc cắc! Bé Gióng thích lắm!'});
PZ.c5bong=PZ2('Bóng của cái gì?',{sc:'trong-lac',scc:'bongden',sw:'trong-lac',a:['trong-lac','trống lắc'],b:['com-nam','nắm cơm'],say:'Cái bóng này là của cái gì nhỉ?',shown:'Bóng của cái gì?',no:'Nắm cơm không có cái cán dài đâu!',why:'Nắm cơm không có cán.',h1:'Cái bóng này có một cái cán dài đó!',h2:'Món đồ chơi này kêu lắc cắc!',yes:'Đúng rồi! Đó là cái trống lắc!'});
PZ.c5tre=PZ2('Tìm gậy cho Gióng',{sc:'roi-gay',sw:'tre',a:['tre','cây tre'],b:['hoa','bông hoa'],say:'Roi sắt gãy rồi! Cái nào dài và cứng để Gióng cầm nhỉ?',shown:'Cái nào dài và cứng?',no:'Bông hoa mềm lắm, không làm gậy được đâu!',why:'Bông hoa mềm và ngắn.',h1:'Bé tìm món dài và cứng nhé!',h2:'Cây này màu xanh, mọc cao bên đường!',yes:'Đúng rồi! Cây tre vừa dài vừa cứng!'});
A.nhat.K.loren={t:'Tìm đồ trong lò rèn',ok:'ngua-sat',oks:['ngua-sat','giap','roi'],ten:['Ngựa sắt đây rồi!','Áo giáp sắt đây rồi!','Roi sắt đây rồi!'],no:'nieu',nos:['nieu','hoa'],gio:'',n:[2],say:['Đồ sắt của Gióng có màu xám. Bé tìm ba món màu xám nhé!'],show:'Tìm 3 món màu xám!',sai:'Món này không phải màu xám! Bé tìm món màu xám nhé!',xong:['Đủ ba món rồi! Mang về cho Gióng thôi!'],tok:'đồ của Gióng',tno:'món khác'};
A.mecung.CHU.G={a:.95,n:'gờ',d:Array.from({length:25},(_,i)=>{const t=(-55-305*i/24)*Math.PI/180;return[.5+.5*Math.cos(t),.5+.5*Math.sin(t)]}).concat([[.95,.52],[.78,.52],[.58,.52]]),t:'Đường này cong như chữ gờ! Bé kéo ngựa sắt chạy theo nhé!'};
A.mecung.CHU.D={a:.8,n:'dờ',d:[[0,0],[0,.25],[0,.5],[0,.75],[0,.97],[.04,1],[.22,1]].concat(Array.from({length:19},(_,i)=>{const t=(90-10*i)*Math.PI/180;return[.4+.6*Math.cos(t),.5+.5*Math.sin(t)]}),[[.24,0]]),t:'Đường này giống chữ dờ! Bé kéo ngựa sắt chạy một vòng nhé!'};
A.mecung.TH.ngua={ck:['G','D'],tok:'k-giong-bay',giua:'k-giac',giuaR:1,g1:'k-com-nam',go:'Kéo ngựa sắt theo ',r1:' Có nắm cơm này!',r2:' Ngựa chạy một vòng quanh giặc Ân rồi!',idle:'Mình cưỡi ngựa chạy tiếp nhé!'};
/* Đút cơm: kéo nắm cơm tới Gióng hoặc chạm vào nắm cơm; ăn xong Gióng lớn thêm */
A.dutcom={title:'Đút cơm cho Gióng',rounds:1,own:1,
 start(){this.r=0;this.c=0;this.lock=false;$('stage').innerHTML=`<div class="dc" id="dc"><div class="dcg c0">${KI('giong-1')}</div><div class="dck">${[0,1,2].map(i=>`<button class="dcb" data-g="${i}" aria-label="nắm cơm">${KI('com-nam')}</button>`).join('')}</div></div>`;
  document.querySelectorAll('.dcb').forEach(b=>{let d=null;b.onpointerdown=e=>{if(this.lock||GATE)return;d=[e.clientX,e.clientY];b.setPointerCapture(e.pointerId);b.classList.add('keo')};
   b.onpointermove=e=>{if(d)b.style.translate=`${e.clientX-d[0]}px ${e.clientY-d[1]}px`};
   b.onpointerup=b.onpointercancel=e=>{if(!d)return;const mv=Math.hypot(e.clientX-d[0],e.clientY-d[1]);d=null;b.classList.remove('keo');if(mv>40&&e.type==='pointerup')this.an(b);else b.style.translate=''}});
  mood('idle');talk('Gióng đói bụng quá! Bé đút ba nắm cơm cho Gióng nhé!',null,'Đút 3 nắm cơm cho Gióng!')},
 tap(b){if(b.classList.contains('dcb'))this.an(b)},
 an(b){if(this.lock||GATE||b.classList.contains('got'))return;b.classList.add('got');this.lock=true;const g=document.querySelector('.dcg'),q=b.getBoundingClientRect(),z=g.getBoundingClientRect(),t=(b.style.translate||'0px 0px').split(' ').map(parseFloat),x=t[0]+z.left+z.width/2-q.left-q.width/2,y=(t[1]||0)+z.top+z.height*.32-q.top-q.height/2;
  b.animate([{translate:b.style.translate||'0px 0px',scale:'1'},{translate:`${x}px ${y}px`,scale:'.25'}],{duration:420,easing:'ease-in',fill:'forwards'}).onfinish=()=>{b.style.visibility='hidden';if(cur!=='dutcom')return;this.c++;noise(.08,.25,0,1800);note(520+this.c*110,.15);g.className='dcg c'+this.c;g.innerHTML=KI('giong-'+(this.c+1));sparkle(g);mood('happy','hop');
   if(this.c<3){speak(['','Một! Măm măm! Gióng lớn thêm rồi!','Hai! Măm măm! Gióng lớn nữa rồi!'][this.c]);$('say').textContent=['','Gióng lớn thêm rồi!','Gióng lớn nữa rồi!'][this.c];setTimeout(()=>{if(cur==='dutcom')this.lock=false},500);return}
   speak('Ba!',()=>{if(cur!=='dutcom')return;jingle('ok');burst(24);talk('Gióng no bụng rồi! Gióng cao lớn quá!',()=>cur==='dutcom'&&win())})}},
 help(){const t=this.target();if(t){t.classList.remove('hintp');void t.offsetWidth;t.classList.add('hintp')}},
 target(){return this.lock?null:document.querySelector('.dcb:not(.got)')}};
/* Nhổ tre: vuốt lên cho tre bật gốc, hoặc chạm ba lần; mỗi cây tre nhổ lên thì một tên giặc bỏ chạy */
A.nhotre={title:'Nhổ tre đuổi giặc',rounds:1,own:1,
 start(){this.r=0;this.c=0;this.lock=false;this.h=[0,0,0];this.sk=0;$('stage').innerHTML=`<div class="nt"><div class="ntg">${[0,1,2].map(()=>`<span>${KI('giac')}</span>`).join('')}</div><div class="ntr">${[0,1,2].map(i=>`<button class="ntb" data-g="${i}" aria-label="cây tre">${KI('tre')}</button>`).join('')}</div><i class="ntd"></i></div>`;
  document.querySelectorAll('.ntb').forEach(b=>{const im=b.firstElementChild,i=+b.dataset.g;let d=null;b.onpointerdown=e=>{if(this.lock||GATE||this.h[i]>2)return;d=e.clientY;b.setPointerCapture(e.pointerId)};
   b.onpointermove=e=>{if(d===null)return;const u=Math.max(0,d-e.clientY);im.style.translate=`0 ${-Math.min(u,70)*.8}px`;if(u>70){d=null;this.sk=Date.now();this.bat(b)}};
   b.onpointerup=b.onpointercancel=e=>{if(d===null)return;const u=d-e.clientY;d=null;if(u>14){this.sk=Date.now();this.nhich(b)}else im.style.translate=`0 ${-this.h[i]*14}px`}});
  mood('idle');talk('Bé đặt ngón tay lên cây tre rồi vuốt lên trời nhé!',null,'Vuốt lên để nhổ 3 cây tre!')},
 nhich(b){const i=+b.dataset.g;if(this.lock||GATE||this.h[i]>2)return;this.h[i]++;if(this.h[i]>2)return this.bat(b);b.firstElementChild.style.translate=`0 ${-this.h[i]*14}px`;noise(.08,.25,0,700);b.classList.remove('rung');void b.offsetWidth;b.classList.add('rung');$('say').textContent='Tre lung lay rồi! Nhổ mạnh nữa nào!'},
 tap(b){if(!b.classList.contains('ntb')||Date.now()-this.sk<350)return;this.nhich(b)},
 bat(b){const i=+b.dataset.g;if(b.classList.contains('got'))return;this.h[i]=3;b.classList.add('got');this.c++;noise(.18,.4,0,900);tone(180,.25,'square',.12,0,420);note(520+this.c*110,.15);sparkle(b);mood('happy','hop');
  const g=document.querySelectorAll('.ntg span')[this.c-1];if(g){g.innerHTML=KI('giac-chay');g.classList.add('chay')}
  if(this.c<3){speak(cap(NUMS[this.c])+'!');$('say').textContent='Bật gốc rồi! Nhổ tiếp nào!';return}
  this.lock=true;speak('Ba!',()=>{if(cur!=='nhotre')return;jingle('ok');burst(30);talk('Ba cây tre bật gốc! Giặc Ân sợ quá, chạy mất rồi!',()=>cur==='nhotre'&&win())})},
 help(){const t=this.target();if(t){t.classList.remove('hintp');void t.offsetWidth;t.classList.add('hintp')}},
 target(){return this.lock?null:document.querySelector('.ntb:not(.got)')}};
/* Thổi mây: mỗi hơi thổi bay một đám mây, ngựa bay cao dần */
A.thoimay={title:'Thổi mây cho ngựa bay',rounds:1,own:1,
 start(){this.r=0;this.c=0;this.lock=false;$('stage').innerHTML=`<div class="tm"><span class="tmn">${KI('giong-bay')}</span>${[0,1,2].map(i=>`<span class="tmm m${i}">${KI('may')}</span>`).join('')}</div>`;
  mood('idle');talk('Mây che kín trời rồi! Bé thổi nhẹ cho mây bay đi, nhớ cách xa điện thoại một gang tay nhé!',()=>{if(cur!=='thoimay')return;
   BLOW.run({need:3,inside:1,host:document.querySelector('.tm'),tick:()=>{},blow:n=>{const m=document.querySelector('.tm .m'+(n-1));m&&m.classList.add('bay');const h=document.querySelector('.tmn');h&&(h.className='tmn n'+n);this.c=n;note(500+n*100,.2);mood('happy','hop');$('say').textContent=n<3?'Mây bay đi rồi! Thổi nữa nào!':'Trời quang rồi!'},
    done:()=>{this.lock=true;jingle('ok');burst(30);talk('Hết mây rồi! Ngựa sắt bay lên cao!',()=>cur==='thoimay'&&win())}})},'Thổi mây bay đi!')},
 tap(){},help(){const t=$('leafB');if(t){t.classList.remove('hintp');void t.offsetWidth;t.classList.add('hintp')}},target(){return $('leafB')}};
STOPS.push({id:'dutcom',n:'Đút cơm cho Gióng',ic:'🍙',c:'#b45309'},{id:'nhotre',n:'Nhổ tre',ic:'🎋',c:'#2b8a3e'},{id:'thoimay',n:'Thổi mây',ic:'☁️',c:'#0369a1'});
A.seq.EVM[4]={be:[SQI('c5-04'),'Bé Gióng nằm im','bé Gióng nằm im'],an:[SQI('c5-10'),'Gióng ăn cơm','Gióng ăn cơm, lớn nhanh'],bay:[SQI('c5-18'),'Gióng bay về trời','Gióng cưỡi ngựa bay về trời']};
A.seq.RDM[4]=[{o:['be','an','bay'],pre:1},{o:['be','an','bay'],pre:0}];
