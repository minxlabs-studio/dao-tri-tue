/* ===== Màn 2: Cây khế (tranh 2D, 8 chặng; kịch bản ở tab "Kịch bản Màn 2" của tài liệu mô tả game) ===== */
const KI=(f,c)=>`<img class="k2${c?' '+c:''}" src="assets/k-${f}.webp" alt="" draggable="false">`;
const SAU='<svg class="sauk clue" viewBox="0 0 90 50" aria-hidden="true"><g fill="#8fd14a" stroke="#3b2417" stroke-width="4"><circle cx="16" cy="34" r="11"/><circle cx="32" cy="26" r="12"/><circle cx="49" cy="32" r="12"/><circle cx="68" cy="24" r="15"/></g><circle cx="65" cy="22" r="3" fill="#3b2417"/><circle cx="75" cy="22" r="3" fill="#3b2417"/><path d="M62 10l-4 -8M74 10l5 -8" stroke="#3b2417" stroke-width="4" stroke-linecap="round"/></svg>';
/* bàn tay xòe để đo một gang */
const GANG=`<svg class="gang" viewBox="0 0 120 100" aria-hidden="true">${[1,0].map(k=>`<g stroke="${k?'#3b2417':'#f3bf92'}" stroke-width="${k?25:16}" stroke-linecap="round" fill="none"><path d="M60 72L14 50M60 72L36 20M60 72L60 13M60 72L84 20M60 72L106 50"/></g><circle cx="60" cy="72" r="${k?25:20.5}" fill="${k?'#3b2417':'#f3bf92'}"/>`).join('')}</svg>`;
Object.assign(MISSIONS[1],{img:'assets/c2-07.webp',winBg:'assets/c2-18.webp',map:'assets/map-l2.jpg',mapL:'assets/map-l2-ngang.jpg',
 stg:[['k-nha-nho','Tìm nhà người em'],['k-nuoc-do','Chăm cây khế'],['k-khe','Hái khế chín'],['k-chim','Mời chim thần'],['k-tui','May túi ba gang'],['k-dao','Bay ra đảo vàng'],['k-chuoi','Bổ trái cây'],['k-tui-to','Người anh tham lam']],
 win:['Khế chín vàng, cả làng cùng vui!','Min học được điều hay! Biết đủ và biết chia sẻ thì ai cũng vui!','Bé được tặng một quả khế thật ngọt!'],
 steps:(()=>{const S_=(bg,...lines)=>({s:{bg:`assets/c2-${bg}.webp`,lines}}),G_=(g,t)=>({g,l:1,o:null,t}),B_=(bg,...lines)=>({brk:{bg:`assets/c2-${bg}.webp`,lines}}),UX=f=>`<img class="uxp" src="assets/ux-k-${f}.webp" alt="" draggable="false">`;return[
S_('01','Ngày xưa, ở một làng quê có hai anh em.'),
S_('02','Người anh tham lam, lấy ngôi nhà to và cả con trâu.'),
S_('03','Người em hiền lành, chỉ có túp lều nhỏ và một cây khế.','Min|To là','EN|big','Min|nhỏ là','EN|small','Min|Bé giúp người em tìm nhà của mình nhé!'),
G_('pz','c2nha'),
B_('03','Min|Bé tìm đúng nhà và cây khế rồi! Giỏi quá!'),
S_('04','Ngày nào người em cũng chăm cây khế.','Hôm nay trời nắng gắt, cây khế héo lá rồi!','Min|Cái cây, tiếng Anh là','EN|tree','Min|Muốn cây tươi lại thì mình phải chăm cây nhé!'),
G_('pz','c2cay'),
B_('05','Cây khế tươi tốt trở lại rồi!','Min|Nước, tiếng Anh là','EN|water'),
S_('05','Cây khế ra đầy quả chín vàng!','Min|Quả vàng là quả chín, quả xanh còn chua lắm!','Min|Muốn có khế ngọt thì mình hái quả vàng nhé!'),
G_('nhat','khe'),
B_('05','Min|Giỏ đầy khế ngọt rồi! Bé hái giỏi quá!'),
S_('06','Bỗng nhiên, một con chim thật to bay tới!','Min|Con chim, tiếng Anh là','EN|bird','Chim nhìn những quả khế chín vàng.'),
{q:{man:1,bg:'assets/c2-06.webp',say:'Chim đói bụng, muốn ăn khế. Người em nên làm gì nhỉ?',opts:[[UX('moi'),'Người em mời chim ăn khế',1],[UX('nem'),'Người em ném đá đuổi chim'],[UX('khoc'),'Người em ngồi khóc']],hint:'Khách tới nhà đang đói, mình mời khách ăn nhé! Bé chọn lại nào!',yes:'Người em nói: Mời chim ăn khế ạ! Chim vui lắm!'}},
S_('07','Chim ăn khế ngon lành.','Chim thần|Khế ngọt quá! Cảm ơn em nhé!'),
B_('07','Min|Bé biết mời khách lễ phép rồi! Ngoan quá!'),
S_('08','Chim thần|Ăn một quả, trả cục vàng!','Chim thần|May túi ba gang, mang đi mà đựng!','Min|Bé xòe bàn tay ra, đó là một gang tay!'),
S_('09','Người em lấy vải ra may túi.','Min|Muốn may túi thì mình đo vải ba gang tay nhé!'),
G_('nhat','gang'),
S_('09','Người em may xong hai cái túi.','Min|Túi lành thì vàng mới không rơi. Mình xem kỹ nhé!'),
G_('pz','c2tui'),
B_('09','Min|Túi ba gang xong rồi! Bé khéo tay quá!'),
S_('10','Sáng hôm sau, chim thần đến đón người em.','Chim thần|Em ngồi lên lưng ta nhé!','Chim bay qua biển xanh, lượn theo hàng mây như nét chữ.','Min|Bé kéo chim bay theo hàng mây nhé!'),
G_('mecung','bien'),
S_('11','Tới đảo rồi! Vàng sáng lấp lánh!','Min|Vàng, tiếng Anh là','EN|gold','Min|Túi ba gang nhỏ thôi, mình lấy ba cục là đủ nhé!'),
G_('nhat','vang'),
B_('11','Min|Người em lấy vừa đủ rồi về nhà. Bé giỏi quá!'),
S_('12','Người em đổi vàng lấy gạo, chia cho cả làng.','Dân làng|Cảm ơn em nhiều lắm!','Min|Chia sẻ, tiếng Anh là','EN|share'),
S_('13','Cả làng trải chiếu, mời nhau ăn trái cây.','Min|Muốn mời cả làng thì mình bổ trái cây ra nhé!'),
G_('botrai'),
B_('13','Min|Cả làng ăn ngon lành! Chia nhau ăn vui thật là vui!'),
S_('14','Người anh nghe chuyện, chạy sang nhà em.','Người anh|Ta đổi nhà to lấy cây khế này nhé!'),
S_('15','Chim thần lại đến ăn khế, lại dặn may túi ba gang.','Nhưng người anh may một cái túi thật to!','Min|Túi to đầy vàng thì nặng lắm! Bé tìm túi nhẹ cho chim nhé!'),
G_('pz','c2nhe'),
S_('16','Nhưng người anh không nghe lời, vẫn mang cái túi to.','Túi nặng quá, chim bay chao đảo!'),
S_('17','Ùm! Người anh rơi xuống biển, may mà bơi được vào bờ.','Túi vàng trôi mất, chim thần bay đi rồi.'),
{q:{man:1,bg:'assets/c2-17.webp',say:'Người anh biết mình tham lam rồi. Người anh nên làm gì với em nhỉ?',opts:[[UX('loi'),'Người anh xin lỗi em',1],[UX('do'),'Người anh đổ lỗi cho em'],[UX('di'),'Người anh quay lưng bỏ đi']],hint:'Làm sai thì mình nói lời xin lỗi nhé! Bé chọn lại nào!',yes:'Người anh nói: Anh xin lỗi em! Người em nói: Em không giận anh đâu!'}},
S_('18','Min|Xin lỗi, tiếng Anh là','EN|sorry','Từ đó hai anh em cùng chăm cây khế và thương yêu nhau.','Min|Mình kể lại chuyện Cây khế nhé!'),
G_('seq')]})()});
['intro','g','mid'].forEach(k=>delete MISSIONS[1][k]);
for(let i=1;i<19;i++)VERT.add('c2-'+String(i).padStart(2,'0'));
PZ.c2nha={title:'Nhà của người em',make(){return[
 {cls:'m2',say:'Người em có túp lều nhỏ. Bé chọn ngôi nhà nhỏ nhé!',shown:'Chọn nhà nhỏ',scene:`<span class="actor">${KI('em')}</span>`,
  o:[O_(KI('nha-nho','nho')+'<small>nhà nhỏ</small>','nhà nhỏ'),O_(KI('nha-to')+'<small>nhà to</small>','nhà to','Ngôi nhà to này là của người anh mà!',KI('anh','fx'),'Nhà to là của người anh.')],a:0,
  h1:'Bé tìm ngôi nhà nhỏ hơn nhé!',h2:'Nhà của người em nhỏ xíu, mái lợp bằng rơm đó!',yes:'Đúng rồi! Túp lều nhỏ là nhà của người em!',we:'✨'},
 {cls:'m2',say:'Cạnh nhà người em có một cây khế. Bé chọn cây khế nhé!',shown:'Chọn cây khế',scene:`<span class="actor">${KI('nha-nho')}</span>`,
  o:[O_(KI('cay-khe')+'<small>cây khế</small>','cây khế'),O_(KI('bui-tre')+'<small>bụi tre</small>','bụi tre','Đây là bụi tre, không có quả đâu!',KI('bui-tre','fx'),'Bụi tre không có quả.')],a:0,
  h1:'Cây khế có quả màu vàng đó!',h2:'Bé tìm cây có nhiều quả vàng nhé!',yes:'Đúng rồi! Cây khế có thật nhiều quả vàng!',we:'✨'}]}};
PZ.c2cay={title:'Chăm cây khế',make(){return[
 {cls:'m2',say:'Cây khế héo lá vì khát! Mình cho cây cái gì nhỉ?',shown:'Cây khát rồi! Cho cây gì nhỉ?',scene:`<span class="actor khat">${KI('cay-khat')}</span>`,
  o:[O_(KI('nuoc-do')+'<small>nước mát</small>','nước mát'),O_(KI('da')+'<small>hòn đá</small>','hòn đá','Hòn đá không làm cây hết khát đâu!',KI('da','fx'),'Hòn đá cứng lắm, cây không uống được.')],a:0,
  h1:'Khi khát, bé uống gì nhỉ?',h2:'Cây cũng uống nước như bé đó!',yes:'Nước mát quá! Lá khế xanh trở lại rồi!',we:'💧',
  onwin(){setTimeout(()=>{const a=document.querySelector('.m2 .actor .k2');if(a){a.src='assets/k-cay-vui.webp';a.parentNode.classList.remove('khat');sparkle(a)}},700)}},
 {cls:'m2',say:'Ôi, có con sâu đang ăn lá khế! Bé gọi bạn nào tới bắt sâu nhỉ?',shown:'Bạn nào bắt được sâu?',scene:`<span class="actor">${KI('cay-vui')}${SAU}</span>`,
  o:[O_(KI('chim-sau')+'<small>chim sâu</small>','chim sâu'),O_(KI('ca')+'<small>con cá</small>','con cá','Con cá sống dưới nước, không lên cây được!',KI('ca','fx'),'Con cá không lên cây được.')],a:0,
  h1:'Bạn nào bay được lên cây nhỉ?',h2:'Bạn đó có cánh và có mỏ nhọn đó!',yes:'Chim sâu bắt được sâu rồi! Cây khế cảm ơn bé!',we:KI('chim-sau','fx'),
  onwin(){const s=document.querySelector('.sauk');s&&s.classList.add('di')}}]}};
PZ.c2tui={title:'Chọn túi lành',make(){return[
 {cls:'m2',say:'Túi nào đựng vàng mà không bị rơi? Bé chọn giúp người em nhé!',shown:'Túi nào không bị rơi vàng?',scene:`<span class="actor">${KI('vang')}</span>`,
  o:[O_(KI('tui')+'<small>túi lành</small>','túi lành'),O_(KI('tui-thung')+'<small>túi thủng</small>','túi thủng','Túi này bị thủng, vàng rơi ra ngoài mất rồi!',KI('vang','fx roi'),'Túi thủng thì vàng rơi mất.')],a:0,
  h1:'Bé nhìn xem túi nào có lỗ thủng nhé!',h2:'Vàng rơi qua lỗ thủng kìa. Bé chọn túi kia nhé!',yes:'Túi lành thì vàng không rơi!',we:'✨'}]}};
PZ.c2nhe={title:'Chọn túi nhẹ cho chim',make(){return[
 {cls:'m2',say:'Chim thần chở được túi nào nhỉ? Bé chọn túi nhẹ nhé!',shown:'Chọn túi nhẹ',scene:`<span class="actor">${KI('chim')}</span>`,
  o:[O_(KI('tui','nho')+'<small>túi nhỏ</small>','túi nhỏ'),O_(KI('tui-to')+'<small>túi thật to</small>','túi thật to','Ối, túi này nặng quá, chim không bay nổi!',KI('tui-to','fx roi'),'Túi to đầy vàng, nặng lắm.')],a:0,
  h1:'Túi to đầy vàng thì nặng lắm!',h2:'Bé chọn túi nhỏ để chim bay được nhé!',yes:'Túi nhỏ nhẹ tênh, chim bay được rồi!',we:'✨'}]}};
/* Nhặt đủ ba món đúng, vừa nhặt vừa đếm (hái khế, nhặt vàng, đo ba gang) */
A.nhat={title:'Nhặt đủ ba',rounds:1,own:1,
 K:{khe:{t:'Hái khế chín',ok:'khe',no:'khe-xanh',gio:'<img class="nhg" src="assets/e3-gio.webp" alt="">',n:[1,2],
   say:['Bé chạm vào ba quả khế vàng để hái nhé!','Hái thêm ba quả khế vàng nữa nhé!'],show:'Hái 3 quả khế vàng!',sai:'Quả xanh còn chua lắm! Bé hái quả vàng nhé!',xong:['Ba quả khế chín vàng! Bé giỏi quá!','Thêm ba quả nữa! Giỏ đầy khế ngọt rồi!'],tok:'quả khế vàng',tno:'quả khế xanh'},
  vang:{t:'Nhặt vàng trên đảo',ok:'vang',no:'da',gio:'<img class="nhg" src="assets/k-tui.webp" alt="">',n:[2],
   say:['Bé nhặt ba cục vàng bỏ vào túi nhé!'],show:'Nhặt 3 cục vàng!',sai:'Đây là hòn đá, không phải vàng đâu!',xong:['Đủ ba cục vàng rồi! Túi ba gang vừa đầy!'],tok:'cục vàng',tno:'hòn đá'},
  gang:{t:'Đo vải ba gang tay',n:[0],say:['Bé chạm vào tấm vải để đặt từng gang tay nhé! Đủ ba gang là được!'],show:'Đo 3 gang tay!',xong:['Một gang, hai gang, ba gang! Vải đủ dài để may túi rồi!'],tok:'chỗ đặt gang tay'}},
 P:[[21,24],[50,17],[79,24],[29,55],[71,55]],
 start(){this.k=this.K[HERO.on&&HERO.th]?HERO.th:'khe';this.D=this.K[this.k];this.rounds=this.D.n.length;this.r=0;$('actTitle').textContent=this.D.t;this.round()},
 round(){const D=this.D,g=this.k==='gang';this.lock=false;this.c=0;this.w=0;
  const L=g?[1,1,1]:shuffle([1,1,1].concat(Array(D.n[this.r]).fill(0))),P=L.length===4?[0,2,3,4].map(i=>this.P[i]):this.P;this.L=L;let a=0,z=0;this.ix=L.map(o=>o?a++:z++);
  const tan='<i class="nhb"></i>';
  $('stage').innerHTML=g?`<div class="nh gang"><div class="gem">${KI('em')}</div><div class="gv">${KI('dai-vai')}<div class="gvo">${L.map((_,i)=>`<button class="gvb" data-g="${i}" aria-label="${D.tok}"></button>`).join('')}</div></div></div>`
   :`<div class="nh ${this.k}">${this.k==='khe'?tan:''}${L.map((o,i)=>`<button class="nhi" data-g="${i}" style="left:${P[i][0]}%;top:${P[i][1]}%;--d:-${(i*.7).toFixed(1)}s" aria-label="${o?D.tok:D.tno}">${KI(this.nm(i))}</button>`).join('')}<div class="nhk">${D.gio}<span>${'<i></i>'.repeat(3)}</span></div></div>`;
  mood('idle');talk(D.say[this.r],null,D.show)},
 nm(i){const D=this.D,o=this.L[i],l=o?D.oks:D.nos;return l?l[this.ix[i]]:o?D.ok:D.no},
 tap(b){if(this.lock||b.classList.contains('got'))return;const D=this.D,i=+b.dataset.g,g=this.k==='gang';
  if(!this.L[i]){this.w++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');jingle('no');mood('sad','no-no');$('say').textContent=D.sai;speak(D.sai);return}
  if(g)b=document.querySelector(`.gvb[data-g="${this.c}"]`);
  b.classList.add('got');this.c++;note(520+this.c*110,.15);sparkle(b);const last=this.c===3;
  if(g)b.innerHTML=GANG+`<b>${this.c}</b>`;else{const k=document.querySelectorAll('.nhk i')[this.c-1],q=b.getBoundingClientRect(),z=k.getBoundingClientRect(),im=KI(this.nm(i));
   b.animate([{},{translate:`${(z.left+z.width/2-q.left-q.width/2).toFixed(0)}px ${(z.top+z.height/2-q.top-q.height/2).toFixed(0)}px`,scale:'.35'}],{duration:480,easing:'ease-in',fill:'forwards'}).onfinish=()=>{b.style.visibility='hidden';k.innerHTML=im}}
  mood('happy','hop');const ten=D.ten&&D.ten[this.ix[i]];if(!last){speak(ten||cap(NUMS[this.c])+'!');return}
  this.lock=true;speak(ten||'Ba!',()=>{if(cur!=='nhat')return;jingle('ok');burst(24);talk(D.xong[this.r],()=>{if(cur!=='nhat')return;if(++this.r>=this.rounds)win();else this.round()})})},
 help(){const t=this.target();if(t){t.classList.remove('hintp');void t.offsetWidth;t.classList.add('hintp')}},
 target(){if(this.lock)return null;return[...document.querySelectorAll('.nhi,.gvb')].find(b=>this.L[+b.dataset.g]&&!b.classList.contains('got'))||null}};
/* Bổ trái cây: quả bay thật chậm, không rơi mất; bé vuốt ngang hoặc chạm vào quả Min gọi tên */
A.botrai={title:'Bổ trái cây',rounds:4,own:1,
 F:{chuoi:['chuối','dài và cong, vỏ vàng','banana'],buoi:['bưởi','tròn to, vỏ xanh'],dua:['dừa','tròn, vỏ nâu xù xì','coconut'],khe:['khế','màu vàng, cắt ra hình ngôi sao']},
 start(){this.r=0;this.o=['chuoi','buoi','dua','khe'];this.done=[];this.round()},
 round(){this.lock=false;this.w=0;const t=this.t=this.o[this.r],x=shuffle(this.o.filter(k=>k!==t)).slice(0,this.r?2:1);this.L=shuffle([t,...x]);const n=this.L.length;
  $('stage').innerHTML=`<div class="bt" id="bt"><svg class="btv"><polyline points="" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>${this.L.map((k,i)=>`<button class="btq" data-g="${i}" style="left:${n===2?[29,71][i]:[18,50,82][i]}%;top:${n===2?36:[42,28,42][i]}%;--d:-${(i*1.9).toFixed(1)}s" aria-label="quả ${this.F[k][0]}">${KI(k)}</button>`).join('')}<div class="btm">${this.o.map(k=>`<i>${this.done.includes(k)?KI(k+'-cat'):''}</i>`).join('')}</div></div>`;
  const box=$('bt'),pl=box.querySelector('polyline');let pts=null,hit=0;const at=e=>{const R=box.getBoundingClientRect();pts.push((e.clientX-R.left).toFixed(0)+','+(e.clientY-R.top).toFixed(0));if(pts.length>14)pts.shift();pl.setAttribute('points',pts.join(' '));
    if(hit||this.lock||GATE)return;const b=document.elementsFromPoint(e.clientX,e.clientY).map(z=>z.closest&&z.closest('.btq')).find(Boolean);if(b){hit=1;this.cut(b)}};
  box.onpointerdown=e=>{pts=[];hit=0;at(e)};box.onpointermove=e=>{if(pts)at(e)};box.onpointerup=box.onpointercancel=()=>{pts=null;pl.setAttribute('points','')};
  mood('idle');talk(`Bé bổ quả ${this.F[t][0]} giúp Min nhé!`,null,`Bổ quả ${this.F[t][0]}!`)},
 tap(b){if(Date.now()-(this.ct||0)>400)this.cut(b)},
 cut(b){if(this.lock||GATE)return;this.ct=Date.now();const k=this.L[+b.dataset.g],F=this.F,t=this.t;
  if(k!==t){this.w++;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');jingle('no');mood('sad','no-no');$('say').textContent=`Đây là quả ${F[k][0]}!`;speak(`Đây là quả ${F[k][0]}. Quả ${F[t][0]} ${F[t][1]}!`);if(this.w>1)this.help();return}
  this.lock=true;b.classList.add('cut');b.innerHTML=KI(k+'-cat');sparkle(b);note(700,.1);jingle('ok');mood('happy','hop');burst(20);this.done.push(k);
  const s=document.querySelectorAll('.btm i')[this.o.indexOf(k)];setTimeout(()=>{if(s)s.innerHTML=KI(k+'-cat')},500);
  const nx=()=>{if(cur!=='botrai')return;if(++this.r<this.rounds)return this.round();talk('Đủ bốn món trái cây rồi! Mời cả làng ăn nhé!',()=>cur==='botrai'&&win())};
  F[k][2]?bi(`Bé bổ được quả ${F[k][0]} rồi! Tiếng Anh là`,F[k][2],nx):talk(`Bé bổ được quả ${F[k][0]} rồi!`,nx)},
 help(){const t=this.target();if(t){t.classList.remove('hintp');void t.offsetWidth;t.classList.add('hintp')}},
 target(){return this.lock?null:document.querySelector(`.btq[data-g="${this.L.indexOf(this.t)}"]`)}};
STOPS.push({id:'nhat',n:'Nhặt đủ ba',ic:'🧺',c:'#d97706'},{id:'botrai',n:'Bổ trái cây',ic:'🍌',c:'#16a34a'});
A.seq.EVM[1]={an:[SQI('c2-07'),'Chim ăn khế','chim ăn khế'],bay:[SQI('c2-10'),'Bay ra đảo vàng','bay ra đảo vàng'],chia:[SQI('c2-12'),'Chia gạo cho cả làng','chia gạo cho cả làng']};
A.seq.RDM[1]=[{o:['an','bay','chia'],pre:1},{o:['an','bay','chia'],pre:0}];

