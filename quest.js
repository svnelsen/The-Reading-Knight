'use strict';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],root=$('#stage');
const url=p=>window.offlineFiles?.[p]||p,art=k=>url('assets/'+k+'.webp');
const img=(k,c='')=>'<img alt="" draggable="false" class="'+c+'" src="'+art(k)+'">';
const btn=(title,action,cls='')=>'<button class="'+cls+'" data-act="'+action+'">'+title+'</button>';
const names=['The Magic Valley',"Gentle Cindy’s Castle",'The Castle of Friendly Ghosts','Build Your Castle','The Final Story'];
const places=['Волшебная долина','Замок Синди','Замок призраков','Строим башню','Последняя история'];
const prizes=['sword','rose','medal','cape','grail','crown'],titles=['Клинок','Роза Синди','Медаль','Красный плащ','Грааль','Королевский венец'];
const key='meridian.readingKnight.v1',fresh=()=>({done:[],at:0,mode:'intro',i:0,music:false,level:90,seen:[],started:false,built:0});
let state=fresh();
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{warn('Браузер не сохраняет прогресс')}}
let epoch=0,busy=false,media,release,replay,again,resolveBlend,ambient=new Audio(),warnTimer;
const engine=new MeridianBlendingEngine(Q),timers=new Map();
function warn(s){$('#warning').textContent=s;clearTimeout(warnTimer);warnTimer=setTimeout(()=>$('#warning').textContent='',3600)}
function delay(ms){return new Promise(r=>{let id=setTimeout(()=>{timers.delete(id);r(true)},ms);timers.set(id,r)})}
function silence(){
 engine.stop();resolveBlend?.(false);resolveBlend=null;
 release?.(false);media?.pause();media=null
}
function leave(){
 epoch++;silence();busy=false;replay=again=null;
 for(const [id,r] of timers){clearTimeout(id);r(false)}timers.clear();
 $('#warning').textContent='';root.className='';root.style.backgroundImage=''
}
function volume(){
 const v=state.level/100;
 if(media)media.volume=v*(media.fx?.36:1);
 ambient.volume=v*(busy?.026:.13);
 // The approved gain stays at .9. The user controls the output bus.
 if(engine.master)engine.master.gain.value=v/.9
}
function unlock(){
 if(!window.AudioContext&&!window.webkitAudioContext)return;
 engine.unlock().catch(()=>{});
 if(!engine.master){
  const ctx=engine.ctx,bus=engine.master=ctx.createGain();bus.connect(ctx.destination);
  const create=ctx.createGain.bind(ctx);
  ctx.createGain=()=>{const g=create(),connect=g.connect.bind(g);g.connect=node=>connect(node===ctx.destination?bus:node);return g};
 }
 volume();
 if(state.music&&!document.hidden&&!$('iframe')){
  if(!ambient.src){ambient.src=url(Q.paths['music-background']);ambient.loop=true}
  ambient.play().catch(()=>{})
 }else ambient.pause()
}
function sound(k,fx=false){
 const path=Q.paths[k];if(!path)return Promise.resolve(false);
 release?.(false);
 return new Promise(resolve=>{
  const a=media=new Audio(url(path));a.fx=fx;volume();
  const timer=setTimeout(()=>finish(false),8000);
  function finish(ok){
   if(media!==a)return;
   clearTimeout(timer);a.onended=a.onerror=a.onplaying=null;a.pause();release=null;media=null;resolve(ok)
  }
  release=finish;a.onplaying=()=>clearTimeout(timer);a.onended=()=>finish(true);a.onerror=()=>finish(false);
  a.play().catch(()=>finish(false))
 })
}
async function run(fn){
 if(busy)return;const token=epoch;busy=true;root.classList.add('busy');volume();
 try{if(await fn()===false&&token===epoch){again=fn;warn('Звук не запустился. Нажми «Повторить»');if(!$('#retry'))root.insertAdjacentHTML('beforeend','<button id="retry" data-act="retry">Повторить</button>')}}
 finally{if(token===epoch){busy=false;root.classList.remove('busy');volume()}}
}
function frame(scene,instruction,content,foot='',counter=''){
 leave();root.className='screen '+state.mode;root.style.backgroundImage='url("'+art('scene/'+scene)+'")';
 root.innerHTML='<header>'+btn('⌂ Карта','map')+'<div class="prompt">'+instruction+'</div><b>'+counter+'</b>'+btn('♫','settings','gear')+'</header><section class="field">'+content+'</section><footer>'+foot+'</footer>'
}
function burst(at=root,count=22){
 for(let i=0;i<count;i++){
  const star=document.createElement('i');star.className='spark';star.textContent=i%2?'✦':'★';
  star.style.color=['#ffcb30','#fff','#91faff','#ff85ca'][i%4];at.append(star);
  let a=Math.random()*6.28,r=10+Math.random()*34;
  star.animate([{transform:'scale(.2)'},{opacity:1,offset:.3},{transform:'translate('+r*Math.cos(a)+'vmin,'+r*Math.sin(a)+'vmin) rotate(240deg)',opacity:0}],{duration:700+Math.random()*550,fill:'forwards'}).onfinish=()=>star.remove()
 }
}
function rack(){return '<div class="rack">'+[0,2,1,3,4,5].map(i=>'<span class="'+(state.done.includes(i)?'won':'locked')+'" title="'+titles[i]+'">'+img('reward/'+prizes[i])+'</span>').join('')+'</div>'}
function open(i){return i===4||i===0||state.done.includes(i-1)}
function map(){
 leave();ambient.pause();root.className='home';
 root.innerHTML='<div class="board">'+img('scene/quest-map','cover')+names.map((n,i)=>'<button style="--i:'+i+'" class="pin p'+i+'" data-act="go:'+i+'" '+(open(i)?'':'disabled')+'><span>'+ (state.done.includes(i)?'✓ ':open(i)?'':'🔒 ')+n+'</span></button>').join('')+rack()+'</div>'+
 '<nav>'+btn('▤ Лист','sheet')+btn(state.done.includes(5)&&state.mode==='ceremony'?'Посвящение':state.started?'Продолжить':'Начать приключение','continue','gold')+btn('Награды','collection')+btn('♫','settings','gear')+'</nav>'
}
function collect(){
 frame('ceremony','Мои награды','<div class="panel collection">'+rack()+'<h2>'+state.done.length+' из 6</h2><p>'+titles.filter((_,i)=>state.done.includes(i)).join(' • ')+'</p></div>',btn('На карту','map','gold'))
}
function locationStart(i){
 if(!open(i))return;
 if(i===4&&(!state.done.includes(3)||state.done.includes(4)&&state.done.includes(5)))return reader(true);
 if(!state.started||i!==state.at||state.mode==='won'||state.mode==='ceremony'){
  if(state.started&&state.at!==i&&state.mode!=='won'&&state.mode!=='ceremony'){
   state.locations??={};
   const {at,mode,i:step,queue,checked,built}=state;
   state.locations[at]={at,mode,i:step,queue,checked,built}
  }
  if(state.locations?.[i]){Object.assign(state,state.locations[i]);delete state.locations[i];return resume()}
  state.at=i;state.started=true;state.i=0;state.mode='intro';state.checked=false;state.queue=null;
  if(i===3)state.built=0;
 }
 resume()
}
function move(mode,i=0){state.mode=mode;state.i=i;resume()}
function resume(){
 save();
 ({intro,watch,stars,face,fall,ghost,build,reader:()=>reader(false),won:reward,ceremony})[state.mode]()
}
const segments=[[1,2,3,4,5],[6,7,8],[9,10,11,12,13],[14,15,16],[17,18,19]];
function lineKey(i){return i===5?'story-05-new':'story-'+String(i).padStart(2,'0')}
async function lines(list){
 for(const i of list){
  const k=lineKey(i);$('#subtitle').textContent=Q.lines[k];
  if(!await sound(k))return false
 }
 return true
}
function intro(){
 const i=state.at,who=['knight/hello','cindy/rose','ghost/happy','knight/jump','knight/ready'][i];
 frame(['valley','portals','corridor','tower-site','library'][i],places[i],
 '<div class="arrival">'+img(who,'actor')+'<div class="panel"><h2>'+names[i]+'</h2><p id="subtitle"></p></div></div>',
 btn('↻ Повторить','repeat')+btn(state.seen.includes(i)?'Пропустить':'Дальше →','begin','gold'));
 // Independent depth layers move only while the introduction is mounted.
 const scenery=document.createElement('div');
 scenery.className='scenery';
 scenery.setAttribute('aria-hidden','true');
 scenery.style.backgroundImage=root.style.backgroundImage;
 root.prepend(scenery);
 if(i===1||i===3){
 const gate=document.createElement('div');gate.className='veil';gate.append(...[0,1].map(()=>document.createElement('i')));root.append(gate);
 }
 burst();replay=()=>lines(segments[i]);
 run(async()=>{if([1,2,3].includes(i)&&!await sound('fx-gate',true))return false;return replay()})
}
function acquire(i){if(!state.done.includes(i)){state.done.push(i);save();return true}return false}
function reward(){
 const i=state.at,first=acquire(i);
 frame(['valley','portals','corridor','tower-site','library'][i],first?'Новая награда!':'Испытание пройдено!',
 '<div class="panel prize">'+img('reward/'+prizes[i])+'<h2>'+titles[i]+'</h2></div>',btn('Карта','map')+btn(i===4?'Посвящение':'Продолжить →','advance','gold'));
 burst();run(()=>sound('effects-win',true))
}
function begin(){
 if(!state.seen.includes(state.at))state.seen.push(state.at);
 move(['watch','face','ghost','build','reader'][state.at])
}
function travel(i){
 if(i===4&&!state.done.includes(3))return reader(true);
 map();unlock();const pin=$('.p'+i),board=$('.board');
 if(pin.offsetWidth&&innerWidth>750&&innerWidth>innerHeight){
  board.insertAdjacentHTML('beforeend',img('knight/walk','walker'));
  const to=pin.getBoundingClientRect(),from=($('.p'+Math.max(0,i-1))).getBoundingClientRect(),b=board.getBoundingClientRect();
  $('.walker').animate([{left:(i?from.x:from.x-100)-b.x+'px',top:from.y-b.y+'px'},{left:to.x-b.x+'px',top:to.y-b.y-35+'px'}],{duration:680,fill:'forwards'});
  delay(680).then(ok=>{if(ok)locationStart(i)})
 }else{
  const destination=pin.getBoundingClientRect();
  const origin=$('.p'+Math.max(0,i-1)).getBoundingClientRect();
  board.insertAdjacentHTML('beforeend',img('knight/walk','walker mobile-walker'));
  $('.walker').animate([
    {top:(i?origin.top:origin.top+36)+'px',left:(origin.right-36)+'px'},
    {top:destination.top+'px',left:(destination.right-36)+'px'}
  ],{duration:330,fill:'forwards'});
  pin.animate([{scale:1},{scale:1.04,filter:'brightness(1.35)'},{scale:1}],330);
  burst(pin,9);delay(330).then(ok=>{if(ok)locationStart(i)})
 }
}
const R=Q.rounds,valley=[...R['R1.Y'],...R['R1.IGH'],...R['R1.I_E']],castle=[...R['R3.KN'].slice(0,-1),...R['R3.WR'],'knight'];
const wordKey=w=>Q.words[w.toLowerCase()];
const index=()=>state.i+1,repeatButton=()=>btn('↻ Повторить','repeat','wait');
function groups(w){
 const split=w.endsWith('e')&&!w.endsWith('ee')&&w.includes('i');
 const seq=[];let n=/^(kn|wr)/.test(w)?1:0;
 while(n<w.length-(split?1:0)){
  const token=w.slice(n).match(/^(igh|sh|ee|ck|.)/)[0];
  seq.push(split&&token==='i'?[n,w.length-1]:[...token].map((_,j)=>n+j));n+=token.length
 }
 if(seq.length!==Q.blend[w].length)throw Error(w);
 return seq
}
function letters(w,click=false){
 return '<div class="word" aria-label="'+w+'">'+[...w].map((s,i)=>click?btn(s,'letter:'+i,'glyph'):'<span class="glyph">'+s+'</span>').join('')+'</div>'
}
function picture(w){
 if(['five','nine','line','bright'].includes(w))return '<div class="count '+w+'">'+img('fx/star').repeat(({five:5,nine:9,line:6,bright:1})[w])+'</div>';
 if(w==='high')return '<div class="heightPic">'+img('progress/final')+img('knight/ready')+'</div>';
 return img(({knight:'knight/ready',fly:'ghost/happy'})[w]||'cards/'+w,'pic '+w)
}
function blend(w){
 const glyph=all('.glyph'),pic=$('.picture'),word=$('.word'),sets=groups(w);
 pic.classList.remove('reveal');word.classList.remove('whole');
 const steps=Q.blend[w].map((p,i)=>({
  key:'phonemes-'+p,indices:sets[i],
  startCue(){sets[i].forEach(j=>glyph[j].classList.add('lit'))},
  finish(){sets[i].forEach(j=>glyph[j].classList.remove('lit'))}
 }));
 steps.push({key:wordKey(w),whole:true,startCue(){pic.classList.add('reveal');word.classList.add('whole')},finish(){word.classList.remove('whole')}});
 return new Promise(r=>{resolveBlend=r;engine.play(steps,{done(){resolveBlend=null;$('#forward').disabled=false;r(true)},error(){resolveBlend=null;r(false)}})})
}
function card(w,silent=false){
 const title=silent?'Нажми на букву, которую не слышно':'Послушай звуки и прочитай слово';
 frame(silent?'corridor':'valley',title,
 '<div class="lesson">'+(silent?'':img('knight/ready','buddy'))+letters(w,silent)+'<div class="picture">'+picture(w)+'</div></div>',
 repeatButton()+'<button id="forward" class="gold wait" data-act="next" disabled>Дальше →</button>',index()+' / '+(silent?11:24));
 if(silent){$('[data-act=repeat]').disabled=true;return}
 replay=()=>blend(w);run(replay)
}
function watch(){card(valley[state.i])}
function ghost(){card(castle[state.i],true)}
async function letter(i){
 const el=all('.glyph')[i];if(i!==0){el.animate([{translate:'-7px'},{translate:'7px'},{translate:'0'}],260);return sound('phrases-no')}
 const w=castle[state.i];
 all('.glyph').forEach(g=>g.disabled=true);el.classList.add('silent');
 el.insertAdjacentHTML('beforeend',img('ghost/'+['happy','reader','mage'][state.i%3],'spirit'));
 replay=()=>blend(w);$('[data-act=repeat]').disabled=false;
 if(!await sound('fx-shhh',true))return false;
 return blend(w)
}
function shuffle(a){const bag=FallingComponents.shuffleBag(a);return a.map(()=>bag.draw())}
let mistakes=0;
function stars(){
 const list=valley.slice(Math.floor(state.i/8)*8,Math.floor(state.i/8)*8+8);
 if(!state.queue?.length){state.queue=shuffle(list);save()}
 mistakes=0;
 const target=state.queue[0],options=shuffle([target,...shuffle(list.filter(x=>x!==target)).slice(0,3)]);
 frame('valley','Найди звезду с этим словом','<div class="starsGrid">'+options.map(w=>btn(img('fx/star')+'<span>'+w+'</span>','pick:'+w,'tile')).join('')+'</div>',repeatButton()+'<strong class="counter">★ '+state.i+' / 24</strong>');
 replay=()=>sound(wordKey(target));run(replay)
}
async function chooseHunt(w){
 const target=state.queue[0],correct=w===target,tile=$('[data-act="pick:'+w+'"]');
 tile.classList.add('selected');
 if(!await sound(wordKey(w)))return false;
 tile.classList.add(correct?'yes':'no');
 if(correct){
  const b=tile.getBoundingClientRect(),e=$('.counter').getBoundingClientRect();
  tile.animate([{transform:'scale(1)'},{transform:'translate('+(e.x-b.x)+'px,'+(e.y-b.y)+'px) scale(.1)'}],{duration:540,fill:'forwards'});burst(tile);
 }
 if(!await sound('phrases-'+(correct?'yes':'no')))return false;
 if(!correct){
  tile.classList.remove('no','selected');
  if(++mistakes>=2)all('.tile span').forEach(el=>el.innerHTML=el.textContent.replace(/igh|y|i|e/g,s=>'<mark>'+s+'</mark>'));
  return
 }
 state.queue.shift();if(index()===24){state.queue=null;move('won')}else move('stars',index())
}
const examples={
 c:[['cat',0,'k'],['cent',0,'s']],g:[['goat',0,'g'],['gem',0,'j']],
 e:[['cent',0,'s'],['gem',0,'j'],['get',0,'g']],
 i:[['city',0,'s'],['giant',0,'j'],['give',0,'g'],['girl',0,'g']],
 y:[['cycle',0,'s'],['gym',0,'j'],['cycle',2,'k']]
};
const ipa={k:'k',g:'ɡ',j:'dʒ',s:'s'};
function marked(w,j,underline=true){return [...w].map((l,i)=>i===j?'<mark>'+l+'</mark>':underline&&i===j+1&&/[aeiouy]/.test(l)?'<u>'+l+'</u>':l).join('')}
function face(){
 frame('portals','Нажми на буквы лица Синди','<div class="lesson cindy"><div class="face">'+img('cindy/face')+Q.face.map(p=>'<button data-act="example:'+p.letter+'" style="left:'+p.x*100+'%;top:'+p.y*100+'%">'+p.letter+'</button>').join('')+'</div><div class="panel rules">Перед <b>e, i, y</b> буква <b>c</b> обычно читается /s/, а <b>g</b> часто читается /dʒ/.<div id="examples"></div></div></div>',btn('К порталам →','portals','gold'));
 showExamples('c');
 $('#examples').insertAdjacentHTML('afterend','<div class="more">'+['gentle','cindy'].map(w=>btn(marked(w,0),'listen:'+w)).join('')+'</div>')
}
function showExamples(l){
 $('#examples').innerHTML=examples[l].map(([w,j,k],i)=>btn(marked(w,j)+' /'+ipa[k]+'/','sample:'+l+':'+i)).join('');
 all('.cindy .face button').forEach(b=>b.classList.toggle('focus',b.textContent===l))
}
async function demonstrate(l,one){
 showExamples(l);
 for(let i=0;i<examples[l].length;i++){
  if(one!==undefined&&i!==one)continue;
  const [w,,k]=examples[l][i],b=all('#examples button')[i];b.classList.add('selected');
  if(!await sound('phonemes-'+k)||!await sound(wordKey(w)))return false;
  b.classList.remove('selected')
 }
}
const category=(w,c)=>({word:w,group:c,soft:R['R2.soft'+c].includes(w)});
const pool=c=>shuffle([...R['R2.hard'+c],...R['R2.soft'+c]]).map(w=>category(w,c));
let stream,falling,drop;
function fall(){
 if(!state.queue?.length){
  let c=pool('C'),g=pool('G');state.queue=state.i===0?c:state.i===1?g:c.flatMap((x,i)=>[x,g[i]]);save()
 }
 stream=FallingComponents.wordStream(state.queue,[],0);drawFall()
}
function drawFall(){
 falling=stream.take([]);const {word:w,group:c}=falling;
 const sounds=c==='C'?['k','s']:['g','j'];
 frame('portals','Выбери портал для выделенной буквы','<div class="track"><div class="fallWord">'+marked(w,w.indexOf(c.toLowerCase()),false)+'</div></div><div class="gates">'+sounds.map((k,i)=>btn(img('fx/portal')+'<span>/'+ipa[k]+'/</span>','gate:'+i,'gate')).join('')+'</div>','<strong class="counter">'+['C','G','C + G'][state.i]+' · '+state.queue.length+' осталось</strong>',index()+' / 3');
 const el=$('.fallWord'),token=epoch;
 drop=el.animate([{top:'0%'},{top:'100%',transform:'translateY(-100%)'}],{duration:14500,fill:'forwards'});
 drop.onfinish=()=>{
  if(epoch!==token||busy)return;
  stream.miss(falling);state.queue.push(state.queue.shift());save();drawFall()
 }
}
async function gate(i){
 drop.pause();
 const correct=+falling.soft===i,el=$('.fallWord'),door=all('.gate')[i];
 door.classList.add('selected');
 if(!await sound(wordKey(falling.word))||!await sound('phrases-'+(correct?'yes':'no')))return false;
 if(!correct){door.classList.remove('selected');drop.currentTime=Math.min(drop.currentTime,8500);drop.play();return}
 const a=el.getBoundingClientRect(),b=door.getBoundingClientRect();
 el.animate([{translate:'0 0'},{translate:(b.x+b.width/2-a.x-a.width/2)+'px '+(b.y-a.y)+'px',scale:.05,opacity:0}],{duration:440,fill:'forwards'});burst(door);
 if(!await delay(445))return;
 state.queue.shift();save();
 if(state.queue.length)drawFall();else if(state.i<2)move('fall',index());else move('won')
}
function layers(n){return Q.tower.slice(0,n).map(s=>'<img alt="" data-step="'+s.step+'" src="'+art(s.id)+'" style="z-index:'+s.z+';left:'+s.x/2.48+'%;top:'+s.y/5+'%;width:'+s.width/2.48+'%;height:'+s.height/5+'%">').join('')}
function build(){
 frame('tower-site','Прочитай слово самостоятельно','<div class="construction"><div class="word">'+R.R4[state.i]+'</div><div class="tower">'+layers(state.built)+'</div></div>',
 btn(state.checked?'Послушать ещё раз':'Проверь себя','check','gold wait')+(state.checked?btn('Следующее слово →','next','wait'):''),index()+' / 26')
}
async function check(){
 if(!await sound(wordKey(R.R4[state.i])))return false;
 if(state.checked)return;
 state.built=index();state.checked=true;save();
 const tower=$('.tower');
 const holder=document.createElement('div');holder.innerHTML=layers(state.built);const part=holder.lastElementChild;tower.append(part);
 part.animate([{translate:state.built===25?'0 -65%':'0 80%',opacity:.1,scale:state.built===26?.1:1},{translate:'0 0',scale:1,opacity:1}],480);
 if(state.built===26){tower.classList.add('glow');for(const ms of [550,1100,1510])delay(ms).then(ok=>{if(ok)burst(root,28)})}
 burst(tower,state.built===26?55:16);
 const token=epoch;
 for(const id of ['fx-stone','effects-win','fx-firework']){await sound(id,true);if(epoch!==token)return}
 $('[data-act=check]').textContent='Послушать ещё раз';
 $('footer').insertAdjacentHTML('beforeend',btn(index()===26?'Получить плащ':'Следующее слово →','next','wait'))
}
function embed(file,title){
 leave();ambient.pause();root.className='embedded';
 root.innerHTML='<iframe title="'+title+'" allow="autoplay"></iframe>';
 const view=$('iframe');
 view.onload=()=>view.contentWindow.postMessage({level:state.level,page:state.page??0,earned:state.done.includes(4)},'*');
 if(window.pages?.[file])view.srcdoc=window.pages[file];else view.src=file
}
let direct=false;
function reader(free=false){direct=free;embed('Week3text/index.html','The Brave Knight and the Magic Cake')}
addEventListener('message',e=>{
 if(!$('iframe')||e.source!==$('iframe').contentWindow)return;
 if(typeof e.data?.readingPage==='number'){
  state.page=e.data.readingPage;save()
 }
 if(e.data==='map')map();
 if(e.data==='finished'&&$('iframe').title!=='Рабочий лист'){
  if(direct&&(!state.done.includes(3)||state.done.includes(5))){acquire(4);collect()}
  else{state.at=4;move('won')}
 }
});
function ceremony(){
 acquire(5);
 frame('ceremony','You are a Reading Knight!','<div class="celebration">'+img('knight/cup','champion')+'<div class="panel finale"><h2>Congratulations!</h2>'+rack()+'<p>Поздравляем! Ты прошёл все испытания и стал настоящим рыцарем чтения!</p><p>Спасибо, что прошёл Школу чтения Meridian!</p><small id="subtitle"></small></div></div>',btn('На карту','map')+btn('Перечитать историю','read')+btn('Повторить испытание','favorites')+btn('↻','repeat'));
 burst(root,68);replay=()=>lines([20,21,22,23]);run(async()=>{if(await sound('effects-win',true))return replay()})
}
root.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;
 const [action,x,y]=b.dataset.act.split(':');
 if(action==='map')return map();
 if(action==='settings'){
  $('#level').value=state.level;$('#music').checked=state.music;$('#settings').showModal();return
 }
 if(action==='begin'){unlock();return begin()}
 if(action==='repeat'&&busy&&replay&&root.querySelector('#subtitle')){
  // Restart the current speech without advancing or mixing two voices.
  const speak=replay;epoch++;silence();busy=false;unlock();return run(speak)
 }
 if(busy)return;
 if(action!=='retry')$('#retry')?.remove();
 unlock();
 switch(action){
  case 'retry':b.remove();run(again);break;
  case 'continue':if(state.done.includes(5)&&state.mode==='ceremony')move('ceremony');else if(state.started)resume();else travel(0);break;
  case 'go':travel(+x);break;
  case 'sheet':embed('sheet.html','Рабочий лист');break;
  case 'collection':collect();break;
  case 'favorites':frame('ceremony','Выбери любимое испытание','<div class="panel favorites">'+places.slice(0,4).map((name,i)=>btn(name,'go:'+i)).join('')+'</div>');break;
  case 'repeat':if(replay)run(replay);break;
  case 'advance':state.at===4?move('ceremony'):travel(state.at+1);break;
  case 'read':state.page=0;save();reader(true);break;
  case 'letter':run(()=>letter(+x));break;
  case 'pick':run(()=>chooseHunt(x));break;
  case 'listen':run(()=>sound(wordKey(x)));break;
  case 'example':run(()=>demonstrate(x));break;
  case 'sample':run(()=>demonstrate(x,+y));break;
  case 'portals':move('fall');break;
  case 'gate':run(()=>gate(+x));break;
  case 'check':run(check);break;
  case 'next':{
   const n=index(),m=state.mode;
   if(m==='build')state.checked=false;
   if(n===({watch:24,ghost:11,build:26})[m])move(m==='watch'?'stars':'won');else move(m,n)
  }
 }
});
$('#level').oninput=e=>{state.level=+e.target.value;volume();save()};
$('#music').onchange=e=>{state.music=e.target.checked;unlock();save()};
$('#close').onclick=()=>$('#settings').close();
$('#reset').onclick=()=>{if(confirm('Начать заново? Все награды и прогресс этого квеста будут сброшены.')){state=fresh();try{for(const k of ['reader.page','reader.coin','sheet.v1'])localStorage.removeItem('meridian.readingKnight.'+k)}catch{}save();$('#settings').close();map()}};
window.addEventListener('pagehide',()=>{silence();ambient.pause()});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){ambient.pause();media?.pause();if(engine.job)engine.pause()}
 else{if(engine.paused)engine.resume();if(media)media.play().catch(()=>release?.(false));if(state.music&&!$('iframe'))ambient.play().catch(()=>{})}
});
map();



