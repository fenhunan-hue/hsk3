/* Записи лежат в файлах a/*.mp3 (много коротких mp3 подряд). IDX: ключ -> [файл, начало, длина]. */
const AE=new Audio(), Buf={}, Url={}, Wait={};
const nativePlay=AE.play.bind(AE), nativePause=AE.pause.bind(AE);
function loadPack(f){return Wait[f]||(Wait[f]=fetch(f).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()}).then(b=>{Buf[f]=b}).catch(e=>{delete Wait[f];throw e}))}
function clipUrl(k){if(Url[k])return Url[k];const c=IDX[k];if(!c||!Buf[c[0]])return null;
 return Url[k]=URL.createObjectURL(new Blob([Buf[c[0]].slice(c[1],c[1]+c[2])],{type:'audio/mpeg'}))}
AE.play=()=>{if(AE._wait){AE._go=1;return Promise.resolve()}return nativePlay().catch(()=>{})};
AE.pause=()=>{AE._go=0;nativePause()};
function mkAudio(k){AE.pause();AE.onended=AE.onpause=AE.onplay=null;AE._k=k;AE._go=0;const u=clipUrl(k);
 if(u){AE._wait=0;AE.src=u}else{AE._wait=1;const c=IDX[k];if(c)loadPack(c[0]).then(()=>{if(AE._k!==k)return;AE._wait=0;AE.src=clipUrl(k);if(AE._go)AE.play()}).catch(()=>{})}
 return AE}
/* небольшие страницы загружают все записи заранее, по очереди */
addEventListener('load',async()=>{const fs=[...new Set(Object.values(IDX).map(c=>c[0]))];for(const f of fs.slice(0,fs.length>8?1:8)){try{await loadPack(f)}catch(e){}}});
/* кнопка «Медленно» в нижней панели: 0,75 скорости, выбор запоминается (на страницах со своим выбором скорости не нужна) */
if(!document.getElementById('rate')){
 let slow=0;try{slow=localStorage.getItem('slow')==='1'?1:0}catch(e){}
 const rate=()=>{AE.preservesPitch=AE.webkitPreservesPitch=true;AE.defaultPlaybackRate=AE.playbackRate=slow?.75:1};
 const add=()=>{const p=document.getElementById('player')||document.getElementById('pl');if(!p||document.getElementById('slow'))return;
  const b=document.createElement('button'),st=[...p.querySelectorAll('button')].pop();b.id='slow';b.type='button';if(st)b.className=st.className;
  const d=()=>{b.textContent=slow?'🐢 0,75×':'🐢 1×';b.setAttribute('aria-pressed',!!slow);b.setAttribute('aria-label',slow?'Медленно, включено':'Медленно, выключено');b.style.cssText=slow?'white-space:nowrap;outline:2px solid currentColor;outline-offset:-2px;font-weight:700':'white-space:nowrap'};
  b.onclick=e=>{e.stopPropagation();slow=slow?0:1;try{localStorage.setItem('slow',slow)}catch(e){}rate();d()};d();st?st.before(b):p.append(b)};
 rate();AE.addEventListener('loadedmetadata',rate);AE.addEventListener('play',rate);
 document.readyState==='loading'?addEventListener('DOMContentLoaded',add):add()}
