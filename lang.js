/* RU / EN: в английском режиме заменяет русские тексты по словарю en.js; выбор запоминается */
{let en=false;try{en=localStorage.getItem('lang')=='en'}catch(e){}
document.write('<style>.lang{position:absolute;top:10px;right:max(12px,env(safe-area-inset-right));z-index:8;display:flex;border:1px solid #8888;border-radius:8px;overflow:hidden;background:light-dark(#fff,#221e1f)}.lang button{all:unset;box-sizing:border-box;min-width:44px;height:40px;text-align:center;font:600 15px/40px system-ui,sans-serif;color:light-dark(#333,#eee);cursor:pointer}.lang button[aria-pressed=true]{background:#c4221c;color:#fff}.lang button:focus-visible{outline:3px solid #1f5c94;outline-offset:-3px}</style>');
if(en){document.documentElement.lang='en';document.write('<script src="en.js?v=6"><\/script>')}
const cy=/[А-Яа-яЁё]/;
const one=s=>{const k=s.trim();if(!k)return s;let t=EN[k];if(t===undefined)for(const[r,f]of ENR){const m=k.match(r);if(m){t=typeof f=='string'?k.replace(r,f):f(m,tr);break}}
return t===undefined?s:s.replace(k,()=>t)};
const tr=s=>typeof EN=='undefined'||!cy.test(s)?s:one(s);
window.tl=s=>en?s.split('\n').map(tr).join('\n'):s;
const AT=['aria-label','alt','placeholder','title'];
const node=n=>{if(n.nodeType==3){const p=n.parentNode;if(p&&/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName))return;const v=n.nodeValue;if(cy.test(v)){const t=tr(v);if(t!==v)n.nodeValue=t}}
else if(n.nodeType==1){AT.forEach(a=>{const v=n.getAttribute(a);if(v&&cy.test(v)){const t=tr(v);if(t!==v)n.setAttribute(a,t)}});if(!/^(SCRIPT|STYLE)$/.test(n.nodeName))n.childNodes.forEach(node)}};
if(en)new MutationObserver(l=>l.forEach(m=>{if(m.type=='childList')m.addedNodes.forEach(node);else node(m.target)})).observe(document,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:AT});
addEventListener('DOMContentLoaded',()=>{const d=document.createElement('div');d.className='lang';d.setAttribute('role','group');d.setAttribute('aria-label','Language / Язык');
for(const[k,t]of[['ru','RU'],['en','EN']]){const b=document.createElement('button');b.textContent=t;b.setAttribute('aria-pressed',(k=='en')==en);b.onclick=()=>{if((k=='en')==en)return;try{localStorage.setItem('lang',k)}catch(e){}location.reload()};d.append(b)}
document.body.append(d)})}
