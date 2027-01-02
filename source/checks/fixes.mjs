// What was repaired after the review of 2 January 2027: one part per repair. Run: node fixes.mjs [part]
import {open} from './snap.mjs'; import {open as sized} from './layout.mjs';
let ok=0,bad=0;const t=(n,c)=>{c?ok++:(bad++,console.log('FAIL',n))};
const AH='#/stop/al-ahsa-saudi-arabia/al-ahsa-saudi-arabia',RUS='#/stop/kfupm-jabal/rus-formation',CPG='#/stop/reference-location/cpg-bridge';
const vis=(p,s)=>[...p.d.querySelectorAll(s)].some(x=>!x.closest('[hidden]')),wait=(ms=8)=>new Promise(r=>setTimeout(r,ms)),txt=(p,s)=>p.$(s).textContent.replace(/\s+/g,' ').trim();
const go=async(p,h)=>{p.w.location.hash=h;await wait(15)};
const submit=(p,f)=>p.$(`[data-form=${f}]`).dispatchEvent(new p.w.Event('submit',{bubbles:true,cancelable:true}));
const only=process.argv[2],part=async(n,f)=>{if(!only||only===n)await f()};
const place=async(p,ph)=>{await p.click('.control--add');await p.click((ph?'.sheet-menu':'.menu')+' [data-action=start-placing]')};

await part('facts',async()=>{
 let p=await open(CPG,false);await p.click('[data-open=stop-info]');
 t('CPG Bridge keeps its values',txt(p,'#stop-facts')==='CreatorSystem AdminImportedDec 26, 2026Version2026-12 (8)Image size7680 × 3840'&&p.d.querySelectorAll('#stop-versions li').length===8&&vis(p,'.versions-title'));
 p=await open(AH,false);await p.click('[data-open=stop-info]');t('Al Ahsa: only the creator',txt(p,'#stop-facts')==='CreatorSystem AdminImported–Version–Image size–'&&!vis(p,'.versions-title')&&!p.$('#stop-versions li'));t('Al Ahsa info line',txt(p,'#picture-facts')==='Creator System Admin');
 p=await open(RUS,false);await p.click('[data-open=stop-info]');t('Rus Formation: nothing of another stop',txt(p,'#stop-facts')==='Creator–Imported–Version–Image size–'&&!p.$('#picture-facts li')&&!vis(p,'.versions-title'));t('Rus Formation keeps its seen view',txt(p,'#view-facts')==='Yaw 169.6°Pitch -4.4°FOV 100.0°');
});

await part('typed text',async()=>{
 for(const ph of [false,true]){const n=ph?'phone ':'desk ';const p=await open(RUS,ph);
  await place(p,ph);await p.click('.placing__done');t(n+'Done waits for a point',p.$('.viewer').dataset.mode==='placing'&&vis(p,'.placing__hint'));
  await p.click('[data-shape=line]');await p.click('.placing__done');t(n+'Done with a line and no point shows the hint',vis(p,'.placing')&&!p.$('.placing__hint').hidden);await p.click('[data-shape=point]');
  await p.click('.picture');await p.click('.placing__done');t(n+'form opens',vis(p,'.view[data-view=new-annotation]'));
  p.type('#note-title','Kept title');p.type('#note-text','Kept text');p.$('#note-tags').value='Dune';p.key('Enter',p.$('#note-tags'));
  for(const way of ph?['.view__back','Escape']:['.round','.back-link','Escape']){
   if(way==='Escape')p.key('Escape');else await p.click('.view[data-view=new-annotation] '+way);
   t(n+way+' closes',!vis(p,'.view[data-view=new-annotation]'));await place(p,ph);t(n+way+': point still there',!!p.$('.picture .marker--private'));await p.click('.placing__done');
   t(n+way+' keeps title, text and tag',p.$('#note-title').value==='Kept title'&&p.$('#note-text').value==='Kept text'&&p.$('#note-tag-list').textContent==='Dune'&&!p.$('.pill--save').disabled)}
  await go(p,CPG);await place(p,ph);await p.click('.picture');await p.click('.placing__done');
  t(n+'another stop starts empty',p.$('#note-title').value===''&&p.$('#note-text').value===''&&p.$('#note-tag-list').textContent===''&&p.$('.pill--save').disabled);
  p.type('#note-title','Bridge');await go(p,'#/library');await go(p,RUS);await place(p,ph);await p.click('.placing__done');t(n+'back at the first stop',p.$('#note-title').value==='Kept title');
  await p.click('[data-action=discard-annotation]');t(n+'Discard closes',!vis(p,'.view[data-view=new-annotation]'));await place(p,ph);t(n+'Discard: no point',!p.$('.picture .marker--private'));await p.click('.picture');await p.click('.placing__done');t(n+'Discard empties',p.$('#note-title').value===''&&p.$('#note-text').value===''&&!p.$('#note-tag-list').textContent);
  p.type('#note-title','Saved');p.type('#note-text','x');submit(p,'annotation');t(n+'Save adds it',[...p.d.querySelectorAll('.note-row strong')].some(e=>e.textContent==='Saved'));
  await place(p,ph);t(n+'after Save: no old point',!p.$('.picture .marker--private'));await p.click('.picture');await p.click('.placing__done');t(n+'after Save: empty',p.$('#note-title').value==='');
  await go(p,CPG);await place(p,ph);await p.click('.placing__done');t(n+'the other stop kept its own',p.$('#note-title').value==='Bridge');p.key('Escape');
  if(!ph){await p.click('[role=tab][data-tab-button=comments]');p.type('#comment-text','half a comment');await go(p,AH);t('comment does not follow',p.$('#comment-text').value==='');await go(p,CPG);t('comment is kept',p.$('#comment-text').value==='half a comment')}
  t(n+'no errors',!p.errs.length)}
 // turning the phone and back
 const p=await open(CPG,true);await place(p,true);await p.click('.picture');await p.click('.placing__done');p.type('#note-title','Turned');
 for(const to of [false,true]){p.turn(to);t('turned '+to+': form open with text',vis(p,'.view[data-view=new-annotation]')&&p.$('#note-title').value==='Turned'&&p.$('.viewer').dataset.panel==='open');t('turned '+to+': point still there',!!p.$('.picture .marker--private'))}
 p.key('Escape');await p.click('.control--add');t('add sheet',p.$('.viewer').dataset.view==='add');p.turn(false);t('a sheet closes on the wide design',p.$('.viewer').dataset.view==='stop');
 await go(p,'#/map');t('map wide',p.$('.viewer').dataset.panel==='closed');p.turn(true);t('map phone',p.$('.viewer').dataset.panel==='peek');t('turn: no errors',!p.errs.length);
});

await part('locations',async()=>{
 const p=await open('#/map',false),list=()=>p.d.querySelectorAll('#location-list a').length,panel=()=>p.$('.viewer').dataset.panel;
 await p.click('.namebar__open');t('Locations opens its panel',panel()==='open');t('empty box, empty list',!p.$('#location-list').childElementCount);t('words of the app',p.$('.location-search input').placeholder==='Search locations or regions');
 const box=p.$('.location-search input'),clear=p.$('.location-search__clear');t('no clear button yet',clear.hidden);
 p.type(box,'saudi');t('region finds both',list()===2);t('clear button',!clear.hidden);await p.click('.location-search__clear');t('clear empties',box.value===''&&list()===0&&clear.hidden&&p.d.activeElement===box);
 p.type(box,'reference');t('Reference location found',list()===1);p.type(box,'zzz');t('no match',p.$('#location-list').textContent==='No locations match.'&&p.d.querySelectorAll('.marker').length===11);
 await p.click('.view[data-view=locations] [data-action=close-panel]');t('arrow hides it',panel()==='closed'&&p.d.activeElement===p.$('.namebar__open'));
 p.key('o',p.d.body);t('O shows',panel()==='open');p.key('o',p.d.body);t('O hides',panel()==='closed');
 await p.click('.namebar__search');t('search button opens the box',panel()==='open'&&p.d.activeElement===box);p.key('Escape');t('Esc hides',panel()==='closed');
 // every drawn stop can be reached from the map
 const to=async(...s)=>{await go(p,'#/map');for(const x of s){if(x[0]==='='){await p.click('.namebar__open');p.type(box,x.slice(1));await p.click('.location-row')}else await p.click(x);await wait(15)}return p.w.location.hash};
 t('map -> CPG Bridge',await to('=reference','#stop-list a.view-button')===CPG);t('map -> CPG Bridge by its dot',await to('a.marker[aria-label="Reference location"]','#stop-list a.view-button')===CPG);t('map -> Al Ahsa',await to('=ahsa','#stop-list a.view-button')===AH);
 t('no errors',!p.errs.length);
 const q=await open('#/map',true);await q.click('.searchbar [data-action=search]');q.type('.searchbar input','zzz');t('phone: no match',q.$('#location-list').textContent==='No locations match.'&&q.d.querySelectorAll('a.marker').length===1);
});

await part('leads somewhere',async()=>{
 const p=await open('#/library',false);const maps=Object.fromEntries([...p.d.querySelectorAll('.record__map')].map(a=>[a.getAttribute('aria-label').replace(/^Show | on the map$/g,''),a.getAttribute('href')]));
 t('Map of each record',JSON.stringify(maps)===JSON.stringify({'KFUPM Jabal':'#/map/kfupm-jabal','Qiddiya Descent':'#/map/qiddiya-descent','Umm Jabal Lake':'#/map/umm-jabal-lake','Dadan AlUla':'#/map/dadan-alula','Daedalus Reef':'#/map/daedalus-reef','Antra Rock':'#/map/antra-rock','Wabah Crater':'#/map/wabah-crater',Nabkha:'#/map'}));
 t('only the record with a stop opens',[...p.d.querySelectorAll('.record__more')].map(b=>b.disabled).join()==='false'+',true'.repeat(7));
 // the map opens with that place in the middle
 for(const ph of [false,true])for(const h of Object.values(maps).slice(0,-1)){const q=await sized(h,ph);const l=q.L(),c=q.cam(),name=h.split('/').pop();const m=[...q.d.querySelectorAll('.picture .marker')].find(e=>(e.getAttribute('aria-label')||'').toLowerCase().replace(/[^a-z]+/g,'-')===name||name==='kfupm-jabal'&&e.matches('a[href$=reference-location]'));
  const x=l.left+c.x+parseFloat(m.style.getPropertyValue('--at-x'))/100*l.w*c.z,y=l.top+c.y+parseFloat(m.style.getPropertyValue('--at-y'))/100*l.h*c.z;
  t((ph?'phone ':'desk ')+name+' in view'+[x|0,y|0,l.W|0,l.H|0],c.z===2&&x>-10&&x<l.W&&y>60&&y<l.H-24);if(!ph||name!=='daedalus-reef')t((ph?'phone ':'desk ')+name+' near the middle '+[x|0,y|0,l.W|0,l.H|0],Math.abs(x-l.W/2)<l.W*.36&&Math.abs(y-l.H/2)<l.H*.36);t(name+' covers',q.covers())}
 const r=await open(RUS,false);t('empty annotations are no buttons',r.d.querySelectorAll('button.note-row__main').length===1&&r.d.querySelectorAll('div.note-row__main[data-todo]').length===3);await r.click('.view[data-view=stop] .back-link');await wait(15);t('KFUPM Jabal leads to its place',r.w.location.hash==='#/map/kfupm-jabal');
 const u=await open('#/map/nowhere',false);t('unknown place opens the whole map',u.$('.scene').style.getPropertyValue('--zoom')==='1'&&!u.errs.length);
});

await part('library',async()=>{
 const p=await open('#/library',false),n=()=>p.d.querySelectorAll('.record').length,says=()=>txt(p,'.records__empty');
 p.type('#library-search','zzz');t('no match says so',n()===0&&says()==='Nothing matches this search. Clear search');await p.click('[data-clear-library]');t('Clear search',n()===8&&p.$('#library-search').value===''&&p.d.activeElement===p.$('#library-search'));
 const box=v=>p.$(`.filters__types input[value=${v}]`),tick=(v,on)=>{const b=box(v);b.checked=on;b.dispatchEvent(new p.w.Event('change',{bubbles:true}))};
 for(const v of ['location','annotation','media','tags','comments']){tick(v,true);t('type '+v+' without a search changes nothing',n()===8);tick(v,false)}
 const look=(v,q,k)=>{tick(v,true);p.type('#library-search',q);t(v+' looks for '+q,n()===k);tick(v,false);p.type('#library-search','')};
 look('location','riyadh',2);look('annotation','calcarenite',1);look('annotation','riyadh',0);look('media','stratigraphic column',1);look('tags','dhahran',1);look('comments','thanks',1);
 const year=new p.w.Date().getFullYear();await p.click('[data-date=this-year]');t('This year is the real year',n()===(year===2026?8:0));if(!n()){t('filters say so',says()==='No locations match these filters. Clear filters');await p.click('[data-clear-library]');t('Clear filters',n()===8&&p.$('[data-date=any]').getAttribute('aria-pressed')==='true')}
 await p.click('[data-date=since-last-year]');t('Since last year',n()===(year<=2027?8:0));t('no errors',!p.errs.length);
});

await part('credit',async()=>{
 for(const ph of [false,true]){const p=await open('#/map',ph);t('credit as in the app',txt(p,'.map-credit')==='Leaflet | Esri, Maxar, Earthstar Geographics'&&p.$('.map-credit').matches('.only-map'))}
});

// An open annotation card goes when its stop is left, by any way
await part('open card',async()=>{
 const card=p=>p.$('.note-card'),hash=p=>p.w.location.hash;
 const ways=ph=>[['back arrow',p=>p.click(ph?'.stage-back':'.view[data-view=stop] .back-link'),'#/map/reference-location'],['browser back',p=>p.w.history.back(),'#/library'],
  ...['home','locations','library'].map(n=>[(ph?'phone menu ':'top menu ')+n,async p=>{if(ph){await p.click('.stage-back');await wait(15);await p.click('.searchbar [data-action=main-menu]')}await p.click((ph?'#main-menu':'.topbar')+` [data-nav=${n}]`)},n==='home'?'#/':n==='library'?'#/library':'#/map'])];
 for(const ph of [false,true])for(const [name,leave,to] of ways(ph)){const n=(ph?'phone ':'desk ')+name;
  const p=await open('#/library',ph);await go(p,RUS);await p.click('.marker--note[data-note], .picture [data-note]');t(n+': card is open',!!card(p));
  await leave(p);await wait(40);t(n+': leaves '+hash(p),hash(p)!==RUS&&(name==='back arrow'||hash(p)===to));t(n+': no card',!card(p));
  for(const h of ['#/map','#/map/al-ahsa-saudi-arabia','#/map/reference-location',AH]){await go(p,h);t(n+': no card on '+h,!card(p))}
  await go(p,RUS);t(n+': on return as at the start',!!card(p)===!ph);if(!ph)await p.click('.note-card [data-action=close-note]');t(n+': closed',!card(p));await p.click('.picture [data-note]');t(n+': opens again',!!card(p));await p.click('.note-card [data-action=close-note]');t(n+': its X closes it',!card(p));t('no errors',!p.errs.length)}
 // what is typed stays, with a card open too
 for(const ph of [false,true]){const p=await open(RUS,ph);await place(p,ph);await p.click('.picture');await p.click('.placing__done');p.type('#note-title','Kept title');p.type('#note-text','Kept text');await p.click('.view[data-view=new-annotation] '+(ph?'.view__back':'.back-link'));
  await p.click('.picture [data-note]');t('card beside the typed text',!!card(p));await go(p,'#/map');t('card gone',!card(p));await go(p,RUS);await place(p,ph);t('point kept',!!p.$('.picture .marker--private'));await p.click('.placing__done');t('typed text kept',p.$('#note-title').value==='Kept title'&&p.$('#note-text').value==='Kept text'&&!p.$('.pill--save').disabled)}
});

// The card and all on the picture stand where they would on a fresh page, however the page before was moved or zoomed
await part('card place',async()=>{
 const inPage=p=>p.$('.picture').innerHTML+'|'+(p.$('.note-card')?.getAttribute('style')||'no card'),wheel=p=>p.fire(p.$('.picture'),'wheel',{deltaY:-240,deltaMode:0,clientX:900,clientY:400});
 const fits=p=>{const s=p.$('.note-card').style,c=p.cam();return +s.getPropertyValue('--open-zoom')===c.z&&parseFloat(s.getPropertyValue('--open-x'))===c.x&&parseFloat(s.getPropertyValue('--open-y'))===c.y};
 const fresh={};for(const ph of [false,true])for(const h of [RUS,AH,CPG]){const p=await sized(h,ph);fresh[h+ph]=inPage(p)}
 t('the card of Rus Formation is open at the start',!fresh[RUS+false].endsWith('no card')&&fresh[RUS+true].endsWith('no card'));
 // back arrow to the map, which opens zoomed at KFUPM Jabal, then the browser's back
 let p=await sized(RUS,false);await p.click('.view[data-view=stop] .back-link');await wait(30);t('the map is zoomed',p.cam().z===2);p.w.history.back();await wait(40);
 t('back at the stop',p.w.location.hash===RUS&&p.cam().z===1);t('card fits after the back arrow and back',fits(p)&&inPage(p)===fresh[RUS+false]);
 for(const ph of [false,true])for(const h of ['#/map','#/map/al-ahsa-saudi-arabia','#/map/reference-location',AH,CPG])for(const to of [RUS,AH,CPG]){if(h===to)continue;
  p=await sized(h,ph);wheel(p);wheel(p);const z=p.cam().z;await go(p,to);t(`${ph?'phone':'desk'} ${h} at ${z.toFixed(1)}, then ${to}`,z>1.5&&p.cam().z===1&&inPage(p)===fresh[to+ph]);t('no errors',!p.errs.length)}
 // a stop with a default view of its own
 p=await sized(RUS,false);wheel(p);await p.click('[data-menu-button=settings]');p.$('.menu[data-menu=settings] [data-action=set-default-zoom]').click();await go(p,'#/map');await go(p,RUS);t('card fits a zoomed default view',p.cam().z>1.3&&fits(p));
 // a window that becomes narrow or wide
 p=await sized(RUS,false);wheel(p);p.turn(false);await wait(10);t('card fits after a change of the window',!p.$('.note-card')||fits(p));
});

// Every control on every screen does something, is switched off, or says in data-todo what the app has to connect
await part('controls',async()=>{
 const todo=new Map(),acts='[href],[data-action],[data-open],[data-menu-button],[data-tab-button],[data-note],[data-shape],[data-language],[data-date],[data-reply],[data-like-comment],[data-collection],[data-bookmark],[data-toggle-label],[data-toggle-marker],[data-action-record],[data-clear-library],[type=submit],:disabled,#library-sort';
 const O=n=>`[data-open="${n}"]`,M=n=>`[data-menu-button="${n}"]`,T=n=>`[role=tab][data-tab-button="${n}"]`,U='.sheet-handle',AHM='#/map/al-ahsa-saudi-arabia',REF='#/map/reference-location';
 const both=[['Home','#/'],['Map','#/map'],['Location',AHM],['Location',REF],['Stop',AH],['Stop',RUS],['Library','#/library','.record__more'],['Add',AH,M('add')],['Add media',AH,M('add'),O('add-media')],['Add a version',AH,M('add'),O('add-version')]];
 const inStop=[['Settings',AH,M('settings')],['Share',AH,M('share')],['Markers',AH,M('markers')],['Bookmarks',CPG,O('bookmarks'),'[data-collection]'],['Save a bookmark',CPG,O('bookmarks'),O('save-bookmark')],['Stop info',CPG,O('stop-info')],['Comments',RUS,T('comments')],['Media',RUS,T('media')]];
 for(const ph of [false,true])for(const [name,h,...steps] of [...both,...inStop]){const p=await open(h,ph);if(ph&&inStop.some(([n])=>n===name))await p.click(U);for(const s of steps)await p.click(s);if(ph&&name==='Map')await p.click('[data-action=main-menu]');
  for(const e of p.d.querySelectorAll('button,a,[role=link],[data-todo]')){if(e.closest('[hidden]')||e.closest(ph?'.wide-only':'.phone-only,.main-menu'))continue;
   const say=e.dataset.todo;if(say){const k=say+'|'+((e.getAttribute('aria-label')||e.placeholder||e.textContent).replace(/\s+/g,' ').trim().slice(0,40));todo.set(say,(todo.get(say)||new Set()).add(name+(ph?' (phone)':' (desktop)')))}
   else t(`${ph?'phone':'desk'} ${name}: ${e.outerHTML.slice(0,90)}`,e.matches(acts))}
  t(`${name} no errors`,!p.errs.length)}
 if(process.env.LIST)console.log([...todo].map(([k,v])=>`- ${k}: ${[...v].join(', ')}`).join('\n'));
});

console.log(only||'all',ok,'passed',bad,'failed');if(bad)process.exitCode=1;
