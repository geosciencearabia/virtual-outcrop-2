// Sizes for jsdom, which has no layout: they follow the page's own style rules. Adds touch, pointer and wheel events.
import {open as open0} from './snap.mjs';
const near=(a,b,e=.6)=>Math.abs(a-b)<=e;
const PIC={map:[[2474,1284],[1080,1640]],'al-ahsa-map':[[2000,1284]],'reference-map':[[1080,1412]],'al-ahsa':[[2474,1284,1,.5],[1080,1950]],'rus-formation':[[2000,1284]],'cpg-bridge':[[1080,1905]]};
const wait=(ms=5)=>new Promise(r=>setTimeout(r,ms));
export async function open(hash,phone,{calm=true,size=phone?[411,719]:[1979,1085]}={}){
 const [W,H]=size; let L;
 const p=await open0(hash,phone,{before(w){
  const mm=w.matchMedia; w.matchMedia=q=>/reduced-motion/.test(q)?{matches:calm,addEventListener(){}}:mm(q);
  const V=()=>w.document.querySelector('.viewer'),S=()=>w.document.querySelector('.scene');
  const natural=()=>{const d=V().dataset,v=d.view,pn=w.document.querySelector('.panel');if(pn.hidden||d.mode==='placing')return 0;if(pn.style.height)return parseFloat(pn.style.height);
   if(d.panel==='closed')return d.page==='map'?76:{stop:76,location:76,add:26,markers:26}[v]??62;
   if(d.panel==='peek')return 136;
   return {locations:192,location:379,stop:{annotations:430,comments:711,media:500}[d.tab],settings:340,share:184,add:180,markers:148,'stop-info':560,'new-annotation':566,'add-media':250,'add-version':420,'save-bookmark':390,bookmarks:214}[v]};
  L=()=>{const ph=phone,pn=natural();const h=ph?H-(pn?pn-24:0):H,ww=ph?W:W-(V().dataset.panel==='open'&&V().dataset.page!=='map'?419:0);const sc=S();const e=PIC[sc.dataset.picture],[pw,phh,x=.5,y=.5]=(ph&&e[1])||e[0];
   const inl=V().style.getPropertyValue('--view-cut');const cut=ph&&sc.hasAttribute('data-tall')?(inl!==''?+inl:V().dataset.mode==='placing'?0:V().dataset.panel==='open'&&V().dataset.page==='stop'?({stop:530,share:247,'add-media':468,'save-bookmark':555,bookmarks:350,'add-version':579,'new-annotation':740,'stop-info':814}[V().dataset.view]??530):0):0;
   const Y=ph&&/^(map|reference-map|al-ahsa|cpg-bridge)$/.test(sc.dataset.picture)?0:y; const width=Math.max(ww,h*pw/(phh-cut));return {W:ww,H:h,panel:pn,left:(ww-width)*(ph?.5:x),top:(h-width*(phh-cut)/pw)*Y-width*cut/pw,w:width,h:width*phh/pw}};
  const cam=()=>{const s=S().style;return{z:+s.getPropertyValue('--zoom')||1,x:parseFloat(s.getPropertyValue('--pan-x'))||0,y:parseFloat(s.getPropertyValue('--pan-y'))||0}};
  const R=(x,y,w,h)=>({x,y,left:x,top:y,width:w,height:h,right:x+w,bottom:y+h});
  w.Element.prototype.getBoundingClientRect=function(){if(!S()?.dataset.picture)return R(0,0,0,0);const l=L();if(this.matches('.stage'))return R(phone?0:W-l.W,0,l.W,l.H);if(this.matches('.picture')){const c=cam();return R((phone?0:W-l.W)+l.left+c.x,l.top+c.y,l.w*c.z,l.h*c.z)}return R(0,0,0,0)};
  Object.defineProperty(w.HTMLElement.prototype,'offsetHeight',{get(){return this.matches('.panel')?natural():this.matches('.note-card')?210:0}});
  const g=w.getComputedStyle.bind(w);w.getComputedStyle=(e,...a)=>{const s=g(e,...a);return new Proxy(s,{get:(o,k)=>k==='overflowY'&&e.dataset?.scrolls?'auto':k==='getPropertyValue'?n=>{if(n==='--view-cut'){const i=V().style.getPropertyValue(n);if(i!=='')return i;const l=V().dataset;return phone&&l.page==='stop'&&l.panel==='open'&&l.mode!=='placing'?'530':''}return o.getPropertyValue(n)}:typeof o[k]==='function'?o[k].bind(o):o[k]})};
 }});
 const w=p.w,d=p.d; let clock=1000;
 const fire=(el,type,props)=>{const e=new w.Event(type,{bubbles:true,cancelable:true});for(const[k,v]of Object.entries({timeStamp:clock,...props}))Object.defineProperty(e,k,{value:v});el.dispatchEvent(e);return e};
 Object.assign(p,{L:()=>L(),fire,tick:n=>clock+=n,cam:()=>{const s=p.$('.scene').style;return{z:+s.getPropertyValue('--zoom'),x:parseFloat(s.getPropertyValue('--pan-x')),y:parseFloat(s.getPropertyValue('--pan-y'))}},
  // finger on the sheet: steps of the way, then lifted
  swipe(el,dy,{ms=300,dx=0,steps=6,lift=true,y=400}={}){const T=(k)=>[{clientX:200+dx*k,clientY:y+dy*k}];fire(el,'touchstart',{touches:T(0)});let prevented=true;for(let i=1;i<=steps;i++){clock+=ms/steps;const e=fire(el,'touchmove',{touches:T(i/steps)});prevented=prevented&&e.defaultPrevented}if(lift){clock+=5;fire(el,'touchend',{touches:[]})}return prevented},
  pt(el,type,id,x,y,o={}){return fire(el,type,{pointerId:id,clientX:x,clientY:y,button:0,pointerType:'touch',...o})},
  drag(el,x,y,dx,dy,{ms=600,type='touch',steps=8,hold=100}={}){p.pt(el,'pointerdown',1,x,y,{pointerType:type});for(let i=1;i<=steps;i++){clock+=ms/steps;p.pt(el,'pointermove',1,x+dx*i/steps,y+dy*i/steps,{pointerType:type})}clock+=hold;p.pt(el,'pointerup',1,x+dx,y+dy,{pointerType:type})},
  tap(el,x,y){p.pt(el,'pointerdown',1,x,y);clock+=40;p.pt(el,'pointerup',1,x,y);const e=new w.MouseEvent('click',{bubbles:true,cancelable:true,clientX:x,clientY:y});el.dispatchEvent(e);return e},
  covers(){const c=p.cam(),l=L();return l.left+c.x<=.6&&l.top+c.y<=.6&&l.left+c.x+l.w*c.z>=l.W-.6&&l.top+c.y+l.h*c.z>=l.H-.6},
  at(x,y){const c=p.cam(),l=L();return[(x-l.left-c.x)/l.w/c.z,(y-l.top-c.y)/l.h/c.z]},
  st:()=>p.$('.viewer').dataset});
 return p}
