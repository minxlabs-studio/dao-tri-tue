/* ---------- dictionary ---------- */
let dcat=0,zw=null;
function renderDict(){
  $('cats').innerHTML=DICT.map((c,i)=>`<button class="${i===dcat?'sel':''}" data-cat="${i}" style="--c:${c.c}"><span>${c.ic}</span>${c.n}</button>`).join('');
  $('words').innerHTML=DICT[dcat].it.map((w,i)=>`<button class="wc" data-w="${i}" aria-label="${w[1]}"><span>${pic(w[0],w[2])}</span><b>${cap(w[1])}</b><i>${w[2]}</i></button>`).join('');
}
function sayWord(w){speak(cap(w[1]),()=>speakEn(w[2]))}
function zoomWord(w){zw=w;$('zE').innerHTML=pic(w[0],w[2]);$('zVi').textContent=cap(w[1]);$('zEn').textContent=w[2];$('zoom').classList.add('on');note(784,.15);sayWord(w)}
$('zAgain').onclick=()=>zw&&sayWord(zw);
$('zClose').onclick=()=>$('zoom').classList.remove('on');
$('zoom').onclick=e=>{if(e.target.id==='zoom')$('zoom').classList.remove('on')};

/* ---------- v2: four islands, new games, Min's room ---------- */
const ISLANDS=[
 {n:'Đảo Vườn Cây',en:'Garden Island',ic:'🍎',sea:'#7fd0f5',land:['#ffe29a','#9be07a'],fr:['🐰','bạn Thỏ','rabbit'],stops:['tao','the','to'],
  deco:[['🌴',6,24,'sway'],['🌷',46,58,'sway'],['🍄',50,86,'sway'],['🦋',38,14,'fly'],['🐝',60,70,'fly'],['⛵',2,46,'boat']],
  story:'Ngày xưa có cây khế ra quả ngọt trong vườn nhà tranh! Chim thần bay tới ăn khế rồi hứa trả vàng! Bé cùng Min chơi thật giỏi để giúp bạn Thỏ hái khế nhé!'},
 {n:'Đảo Biển Xanh',en:'Ocean Island',ic:'🐬',sea:'#3fa9f5',land:['#ffe9b0','#ffd98a'],fr:['🐬','bạn Cá Heo','dolphin'],stops:['ao','bong','anh'],
  deco:[['🐚',10,30,'sway'],['🦀',80,88,'sway'],['🐠',4,56,'boat'],['🐳',84,10,'boat'],['🌴',84,46,'sway'],['🦭',46,70,'sway']],
  story:'Thủy Tinh giận dữ làm nước dâng cao khắp làng! Bạn Cá Heo đang lo lắng lắm! Bé cùng Min chơi thật giỏi để giúp cả làng giữ đê nhé!'},
 {n:'Đảo Rừng Xanh',en:'Jungle Island',ic:'🐘',sea:'#5cc1a5',land:['#c8e6a0','#5fbf5a'],fr:['🐘','bạn Voi','elephant'],stops:['rung','nha','nhac'],
  deco:[['🌳',8,24,'sway'],['🌲',84,40,'sway'],['🦜',40,12,'fly'],['🐒',50,66,'sway'],['🍄',14,62,'sway'],['🦋',70,80,'fly']],
  story:'Thạch Sanh dùng tiếng đàn thần để đuổi Chằn Tinh trong rừng! Bạn Voi cần bé giúp tìm lại cây đàn! Bé cùng Min đi tìm nhé!'},
 {n:'Đảo Bầu Trời',en:'Sky Island',ic:'🌈',sea:'#a9c8ff',land:['#ffffff','#dfe9ff'],fr:['🐦','bạn Chim','bird'],stops:['xep','mau'],
  deco:[['🌈',8,10,'sway'],['🎈',84,30,'fly'],['⭐',14,52,'sway'],['🪁',70,72,'fly'],['☁️',44,52,'boat'],['🌙',84,86,'sway']],
  story:'Rồng và Tiên sinh ra người Việt mình! Bạn Chim muốn thắp sáng đèn lồng trên trời! Bé giúp Min nhé!'}];
const STONES=[[[50,83.5],[62.5,74.3],[47.5,66.5],[58,53],[39.6,46.3],[62.5,35.8],[50,21.5]],
 [[46.7,78],[61.2,68.3],[49,59.2],[41,50.4],[59,42.8],[45.8,35.5],[60,28.7]],
 [[50,89.5],[63,79.4],[46.3,71],[58.5,56.6],[38.3,49.2],[63.4,38],[50.5,22]],
 [[50,89.5],[63,79.4],[46.3,71],[58.5,56.6],[38.3,49.2],[63.4,38],[50.5,22]]];
const STONE_IDX={5:[0,2,3,5,6],4:[0,2,4,6],3:[0,3,6],2:[1,5]};
const f3on=()=>REMOTE&&!window.__noArt;
const islPos=(ii,n)=>f3on()?((ii>=2&&n===4)?[1,3,4,6]:(STONE_IDX[n]||[0,3,6])).map(k=>STONES[ii][k]):ISL_POS[n];
const ISL_POS={5:[[22,88],[68,74],[30,56],[70,38],[32,18]],4:[[24,84],[70,66],[28,44],[66,22]],3:[[24,80],[72,56],[30,26]],2:[[28,72],[70,32]]};
const islOf=id=>ISLANDS.findIndex(I=>I.stops.includes(id));
const islCleared=i=>ISLANDS[i].stops.reduce((n,id)=>n+unlocked(id)-1,0);
const islNeed=i=>6;
const islOpen=i=>i===0||islCleared(i-1)>=islNeed(i-1);
const islDone=i=>islCleared(i)>=islNeed(i);
STOPS.push({id:'the',n:'Lật thẻ',ic:'🐾',c:'#3d5adf'},{id:'bong',n:'Bóng bay',ic:'🎈',c:'#ff5a8a'},{id:'nha',n:'Nhà của thú',ic:'🏡',c:'#8a5a2b'},{id:'mau',n:'Xếp màu',ic:'🧺',c:'#f08c00'});
Object.assign(LVINFO,{
 the:['5 vòng, 2–4 cặp','5 vòng, có tìm bóng','6 vòng, bóng và số','6 vòng, đến 7 cặp','7 vòng, đến 8 cặp'],
 bong:['Bóng 2 màu','Bóng 3 màu','Số 1 đến 5','Số 1 đến 10','Nghe màu tiếng Anh'],
 nha:['2 ngôi nhà','3 ngôi nhà','4 ngôi nhà','Nhiều con vật hơn','6 con vật liền'],
 mau:['2 giỏ màu','3 giỏ màu','4 giỏ màu','Nhiều đồ hơn','5 giỏ màu']});
RANKS.splice(0,RANKS.length,[0,'Hạt mầm','🌱'],[4,'Chồi non','🌿'],[9,'Cây con','🪴'],[16,'Bông hoa','🌼'],[25,'Ngôi sao nhỏ','⭐'],[36,'Nhà thám hiểm','🏅'],[50,'Vua của đảo','👑']);

// Min's wardrobe: unlocked by stars (levels cleared), never spent
const ITEMS=[['🎀','nơ hồng','bow','hat',1],['🧣','khăn quàng','scarf','neck',2],['🧢','mũ lưỡi trai','cap','hat',4],['🕶️','kính râm','sunglasses','face',6],
 ['👒','mũ rơm','straw hat','hat',9],['🌸','vòng hoa','flower','neck',12],['👓','kính tròn','glasses','face',15],['🎩','mũ ảo thuật','top hat','hat',20],
 ['🏅','huy chương','medal','neck',26],['🥽','kính bơi','goggles','face',32],['⛑️','mũ cứu hộ','helmet','hat',38],['👑','vương miện','crown','hat',45]];
const wearSvg=()=>{const w=S.wear||{};return (w.neck?`<text x="100" y="160" font-size="46" text-anchor="middle">${w.neck}</text>`:'')+(w.face?`<text x="100" y="98" font-size="58" text-anchor="middle">${w.face}</text>`:'')+(w.hat?`<text x="100" y="46" font-size="62" text-anchor="middle">${w.hat}</text>`:'')};
function renderRoom(){
  const n=cleared();$('roomCat').innerHTML=cat('happy');$('roomStars').textContent=n;
  $('closet').innerHTML=ITEMS.map((it,i)=>{const ok=n>=it[4],on=(S.wear||{})[it[3]]===it[0];return `<button class="it ${on?'on':''} ${ok?'':'lock'}" data-it="${i}" aria-label="${it[1]}"><span>${ok?it[0]:'🔒'}</span><small>${ok?cap(it[1]):'⭐ '+it[4]}</small></button>`}).join('');
}
function tapItem(i){const it=ITEMS[i],n=cleared();
  if(n<it[4]){jingle('no');return talk(`Bé cần ${it[4]} ngôi sao để mở ${it[1]}. Bé chơi thêm nhé!`,null,`Cần ${it[4]} ⭐`)}
  S.wear=S.wear||{};S.wear[it[3]]=S.wear[it[3]]===it[0]?null:it[0];save();renderRoom();jingle('pop');sparkle($('roomCat'));
  if(S.wear[it[3]])bi(`Min đội ${it[1]}!`,it[2]);else speak('Cởi ra rồi!')}

// story cards
function story(txt,big,btn,after){$('stE').innerHTML=big;$('stT').textContent=txt;$('stB').textContent=btn||'Đi thôi!';$('story').classList.add('on');
  const m=$('stM');m.innerHTML=`<svg viewBox="0 0 200 205">${cat('happy')}</svg>`;
  if(REMOTE){const im=new Image();im.alt='';im.onload=()=>{m.innerHTML='';m.appendChild(im)};im.src=MUOP_IMG}
  const fi=(S.isl||0);if(REMOTE&&ART['fr'+fi]&&!/🌈/.test(big))$('stE').innerHTML=`<img class="fri" src="${ART['fr'+fi]}" alt="" onerror="this.outerHTML='${ISLANDS[fi].fr[0]}'">`;
  storyNext=after||null;jingle('win');speak(txt)}
let storyNext=null;

