'use strict';
const main=document.querySelector('main'),dialog=document.querySelector('dialog'),find=id=>document.getElementById(id);
const data={},items=[],key='meridian.readingKnight.sheet.v1';
try{Object.assign(data,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
const hosted=window.name==='meridian-worksheet' && parent!==window;
if(hosted){
 find('back').hidden=true;
 addEventListener('message',e=>{
  if(e.source!==parent || !e.data || !('worksheet' in e.data))return;
  if(e.data.worksheet){
   for(const k of Object.keys(data))delete data[k];
   Object.assign(data,e.data.worksheet);
  }
  render()
 })
}
tasks.forEach(({keys,words},n)=>words.forEach(word=>{
 const el=[...main.querySelectorAll('b')].find(x=>x.textContent===word);
 const choices=Object.keys(keys),answer=choices.find(c=>keys[c].split(' ').includes(word));
 const item={el,n,word,answer,choices};items.push(item);
 el.tabIndex=0;el.setAttribute('role','button');
 el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.click()}};
 el.onclick=()=>{
  dialog.innerHTML='<strong>'+word+'</strong>';
  [...choices,'Убрать','Назад'].forEach(c=>{
   const b=document.createElement('button');b.textContent=c;dialog.append(b);
   b.onclick=()=>{
    if(choices.includes(c))data[word]=c;
    if(c==='Убрать')delete data[word];
    dialog.close();render()
   }
  });dialog.showModal()
 }
}));
function render(check=false){
 main.querySelectorAll('.answer').forEach(e=>e.remove());let right=0;const count={};
 for(const {el,n,word,answer,choices} of items){
  const a=data[word],ok=a===answer;if(ok)right++;
  el.className=check?(ok?'ok':'bad'):a?'used':'';
  el.textContent=word;el.setAttribute('aria-label',word+' '+(a||''));
  if(!a)continue;
  if(!n){
   el.innerHTML=word.includes(a)?word.replace(a,'<u>'+a+'</u>'):word+' <small>('+a+')</small>';
  }else{
   const j=choices.indexOf(a),k=n+a,r=count[k]||0;count[k]=r+1;
   const pos=[[0,0],[290,447],[98,205],[345,452]][n][j];
   const label=document.createElement('b');label.className='answer '+(check?el.className:'');
   label.textContent=word;
   const rows=n===1?4:3;
   label.style.cssText='font-size:'+(r>=rows?1.9:2.7)+'cqw;left:'+(pos+(r>=rows?23:countOverflow(n,a,rows)?-15:0))/5.52+'%;top:'+((n===1?314:589)+r%rows*19)/7.12+'%';
   if(countOverflow(n,a,rows))label.style.fontSize='1.9cqw';
   main.append(label)
  }
 }
 find('note').textContent=check?(right===26?'Всё верно!':right+' из 26. Исправь отмеченные слова.'):'Нажми на слово и выбери ответ. Чтобы исправить, нажми снова.';
 if(document.body.classList.contains('blank'))return;
 if(hosted)parent.postMessage({sheetAnswers:data},'*');
 try{localStorage.setItem(key,JSON.stringify(data))}catch{}
}
function countOverflow(n,a,rows){return tasks[n].words.filter(w=>data[w]===a).length>rows}
find('verify').onclick=()=>render(true);
find('back').onclick=()=>location.assign('index.html');
find('print').onclick=()=>window.print();
find('clean').onclick=()=>{document.body.classList.add('blank');const prior={...data};Object.keys(data).forEach(k=>delete data[k]);render();window.print();Object.assign(data,prior);render()};
find('png').onclick=()=>{
 const c=document.createElement('canvas');c.width=1656;c.height=2136;
 const ctx=c.getContext('2d'),box=main.getBoundingClientRect(),scale=c.width/box.width;
 ctx.drawImage(main.querySelector('img'),0,0,c.width,c.height);
 ctx.fillStyle='#111';ctx.textBaseline='middle';ctx.textAlign='center';
 for(const el of main.querySelectorAll('b')){
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
  while(walker.nextNode()){
   const node=walker.currentNode,range=document.createRange(),size=parseFloat(getComputedStyle(node.parentElement).fontSize)*scale;
   ctx.font='bold '+size+'px Arial';
   for(let i=0;i<node.length;i++){
    range.setStart(node,i);range.setEnd(node,i+1);const r=range.getBoundingClientRect();
    const x=(r.x-box.x)*scale,y=(r.y-box.y+r.height/2)*scale;
    ctx.fillText(node.data[i],x+r.width*scale/2,y);
    if(node.parentElement.tagName==='U')ctx.fillRect(x,y+size*.48,r.width*scale+1,3)
   }
  }
 }
 const link=document.createElement('a');link.download='Gentle-Cindy.png';link.href=c.toDataURL();link.click()
};
if(!hosted)render()
