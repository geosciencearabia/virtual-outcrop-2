import {open,PAGE} from './snap.mjs';
let ok=0,bad=0;const errs=[]; const t=(n,c)=>{c?ok++:(bad++,console.log('FAIL',n))};
const AH='#/stop/al-ahsa-saudi-arabia/al-ahsa-saudi-arabia',RUS='#/stop/kfupm-jabal/rus-formation';
const vis=(p,s)=>{const e=[...p.d.querySelectorAll(s)];return e.some(x=>!x.closest('[hidden]'))};
const wait=()=>new Promise(r=>setTimeout(r,8));
// --- desktop
let p=await open('#/',false);
t('home nav current',p.$('[data-nav=home]').getAttribute('aria-current')==='page');
await p.click('.home__actions .pill--lime');await wait();t('Explore Locations -> map',p.w.location.hash==='#/map'&&vis(p,'.viewer'));
t('map: panel closed on desktop',p.$('.viewer').dataset.panel==='closed');
await p.click('.namebar__open');t('map name bar opens the panel',p.$('.viewer').dataset.panel==='open');
await p.click('.control--add');t('map + does nothing',!vis(p,'.menu[data-menu=add]'));
await p.click('[data-action=shortcuts]');t('shortcuts open',vis(p,'.shortcuts'));p.key('Escape');t('shortcuts Esc',!vis(p,'.shortcuts'));
await p.click('a.marker--private[href$="al-ahsa-saudi-arabia"]');await wait();t('marker -> Al Ahsa',p.w.location.hash.includes('al-ahsa')&&vis(p,'[data-view=location]'));
t('location 4 stops',p.d.querySelectorAll('#stop-list .stop-row').length===4);
await p.click('.view[data-view=location] [data-action=close-panel]');t('panel closes',p.$('.viewer').dataset.panel==='closed');t('focus on name bar',p.d.activeElement===p.$('.namebar__open'));
await p.click('.namebar__open');t('panel reopens',p.$('.viewer').dataset.panel==='open');
p.key('o',p.d.body);t('O hides',p.$('.viewer').dataset.panel==='closed');p.key('o',p.d.body);
await p.click('#stop-list a.view-button');await wait();t('View -> stop',p.w.location.hash===AH&&vis(p,'[data-view=stop]'));
await p.click('[data-action=like]');t('like 1',p.$('[data-text=like-count]').textContent==='1');await p.click('[data-action=like]');t('like 0',p.$('[data-text=like-count]').textContent==='0');
for(const m of ['share','settings','markers','add']){await p.click(`[data-menu-button=${m}]`);t(m+' opens',vis(p,`.menu[data-menu=${m}]`));t(m+' focus in menu',!!p.d.activeElement.closest('.menu'));p.key('ArrowDown');t(m+' arrow',p.d.activeElement===p.$(`.menu[data-menu=${m}]`).querySelectorAll('.menu__item')[1]);p.key('Escape');t(m+' Esc',!vis(p,'.menu')&&p.d.activeElement.dataset.menuButton===m);
 await p.click(`[data-menu-button=${m}]`);await p.click('.picture');t(m+' click outside',!vis(p,'.menu'));await p.click(`[data-menu-button=${m}]`);await p.click(`[data-menu-button=${m}]`);t(m+' toggles',!vis(p,'.menu'))}
for(const v of ['stop-info','bookmarks']){await p.click(`[data-open=${v}]`);t(v,vis(p,`.view[data-view=${v}]`)&&!vis(p,'.view[data-view=stop]'));p.key('Escape');t(v+' Esc',vis(p,'.view[data-view=stop]'));await p.click(`[data-open=${v}]`);await p.click('.view[data-view='+v+'] .round');t(v+' X',vis(p,'.view[data-view=stop]'))}
for(const x of ['comments','media','annotations']){await p.click(`[role=tab][data-tab-button=${x}]`);t('tab '+x,vis(p,`.tabpanel[data-tab=${x}]`)&&[...p.d.querySelectorAll('.tabpanel')].filter(e=>!e.hidden).length===1)}
p.$('#tab-annotations').focus();p.key('ArrowRight');t('tab arrow',p.$('.viewer').dataset.tab==='comments'&&p.d.activeElement.id==='tab-comments');p.key('ArrowLeft');t('tab arrow left',p.$('.viewer').dataset.tab==='annotations');
await p.click('[data-menu-button=add]');await p.click('.menu [data-action=start-placing]');t('placing bar',vis(p,'.placing'));
await p.click('[data-shape=line]');t('line chosen, hint hidden',p.$('[data-shape=line]').getAttribute('aria-pressed')==='true'&&p.$('.placing__hint').hidden);await p.click('[data-shape=point]');
await p.click('[data-action=cancel-placing]');t('cancel placing',!vis(p,'.placing'));
p.key('n',p.d.body);t('N places',vis(p,'.placing'));await p.click('[data-action=finish-placing]');t('Done waits for a point',vis(p,'.placing'));await p.click('.picture');await p.click('[data-action=finish-placing]');t('Done -> New annotation',vis(p,'[data-view=new-annotation]')&&!vis(p,'.placing'));
const save=p.$('.pill--save');t('Save off',save.disabled);p.type('#note-title','a');t('Save still off',save.disabled);p.type('#note-text','b');t('Save on',!save.disabled);
p.$('[data-form=annotation]').dispatchEvent(new p.w.Event('submit',{bubbles:true,cancelable:true}));t('Save closes, annotation in the list',vis(p,'.view[data-view=stop]')&&p.d.querySelectorAll('.note-row').length===1&&p.$('.note-row strong').textContent==='a');t('form cleared',p.$('#note-title').value==='');
p.key('m',p.d.body);t('M add media',vis(p,'.view[data-view=add-media]'));p.key('Escape');
await p.click('[data-menu-button=add]');await p.click('.menu [data-open=add-version]');t('Add a version',vis(p,'.view[data-view=add-version]'));await p.click('.view[data-view=add-version] .pill');t('version cancel',vis(p,'.view[data-view=stop]'));
let fs=0;p.d.documentElement.requestFullscreen=()=>{fs++;return Promise.resolve()};await p.click('[data-action=fullscreen]');t('full screen asks browser',fs===1);
await p.click('.view[data-view=stop] .back-link');await wait();t('back link -> location',p.w.location.hash==='#/map/al-ahsa-saudi-arabia');t('no errors',!(errs.push(...p.errs),p.errs.length));
// Rus
p=await open(RUS,false);t('note open',vis(p,'.note-card'));await p.click('.note-card [data-action=close-note]');t('note closes',!vis(p,'.note-card')&&!vis(p,'.note-row.is-selected'));
await p.click('.picture [data-note]');t('note from point',vis(p,'.note-card'));p.key('Escape');await p.click('.note-row__main[data-note]');t('note from row',vis(p,'.note-card'));
await p.click('[data-menu-button=markers]');await p.click('.menu [data-action=hide-markers]');t('hide markers',!vis(p,'.marker')&&!vis(p,'.note-card'));p.key('h',p.d.body);t('H shows again',vis(p,'.marker'));
p.type('[data-search=annotations]','dammam');t('search annotations',p.d.querySelectorAll('.note-row').length===1);
await p.click('.note-card__comment');t('note comment icon -> comments',p.$('.viewer').dataset.tab==='comments'&&p.d.querySelectorAll('.comment').length===2);await p.click('[data-like-comment]');t('comment like',p.$('[data-like-comment]').textContent.trim()==='1');
await p.click('#tab-media');p.type('[data-search=media]','weijermars');t('search media',p.d.querySelectorAll('.media-row').length===1);t('no errors rus',!(errs.push(...p.errs),p.errs.length));
// Library
p=await open('#/library',false);const n=()=>p.d.querySelectorAll('.record').length,names=()=>[...p.d.querySelectorAll('.record__name')].map(e=>e.textContent.trim());
t('8 records',n()===8);p.type('#library-search','riyadh');t('search riyadh 2',n()===2);p.type('#library-search','alaflaj');t('search description',n()===1);p.type('#library-search','');
const box=v=>p.$(`.filters__types input[value=${v}]`),chk=(v,c)=>{box(v).checked=c;box(v).dispatchEvent(new p.w.Event('change',{bubbles:true}))};
chk('location',true);t('Location 8',n()===8);chk('location',false);chk('media',true);t('Media without a search changes nothing',n()===8);chk('location',true);t('Media+Location 8',n()===8);chk('media',false);chk('location',false);
await p.click('[data-date=this-year]');t('this year is the real year',n()===(new Date().getFullYear()===2026?8:0)&&p.$('[data-date=this-year]').getAttribute('aria-pressed')==='true');await p.click('[data-date=since-last-year]');t('since last year 8',n()===8);
p.$('#library-year').value='2026';p.$('#library-year').dispatchEvent(new p.w.Event('change',{bubbles:true}));t('year 2026',n()===8&&p.$('span[data-date=year]').classList.contains('is-on'));await p.click('[data-date=any]');
const orig=names().join();await p.click('#library-sort');t('newest first',names()[0]==='KFUPM Jabal'&&names()[7]==='Daedalus Reef');await p.click('#library-sort');t('oldest first',names()[0]==='Daedalus Reef');await p.click('#library-sort');t('order back',names().join()===orig);
await p.click('[data-action-record]');t('expand',p.$('.record-item ul').hidden===false);await p.click('.record-item ul a');await wait();t('View -> Rus',p.w.location.hash===RUS);
p=await open('#/library',false);await p.click('.record__map');await wait();t('Map -> its own place on the map',p.w.location.hash==='#/map/kfupm-jabal'&&vis(p,'.viewer'));t('no errors lib',!(errs.push(...p.errs),p.errs.length));
// --- phone
p=await open('#/map',true);t('phone panel shows',!p.$('.panel').hidden);await p.click('.sheet-handle');t('sheet up',p.$('.viewer').dataset.panel==='open');await p.click('.location-row');await wait();t('row -> reference',p.w.location.hash==='#/map/reference-location');
await p.click('a.view-button');await wait();t('View -> CPG',p.w.location.hash.endsWith('cpg-bridge')&&p.$('.viewer').dataset.panel==='closed');
await p.click('.sheet-handle');t('stop sheet up',p.$('.viewer').dataset.panel==='open');
for(const m of ['share','settings','markers']){await p.click(`.panel [data-menu-button=${m}]`);t('phone sheet '+m,vis(p,`.view[data-view=${m}]`)&&!vis(p,'.menu'));await p.click('.sheet-handle');t('phone sheet closes '+m,vis(p,'.view[data-view=stop]'))}
for(const v of ['stop-info','bookmarks']){await p.click(`.panel [data-open=${v}]`);t('phone '+v,vis(p,`.view[data-view=${v}]`)&&p.$('.viewer').dataset.back==='off');await p.click(`.view[data-view=${v}] .view__back`);t('phone back '+v,vis(p,'.view[data-view=stop]'))}
await p.click('.panel [data-open=bookmarks]');await p.click('.panel [data-open=save-bookmark]');t('phone save',vis(p,'.view[data-view=save-bookmark]'));await p.click('.view[data-view=save-bookmark] .view__back');t('phone save back to the list',vis(p,'.view[data-view=bookmarks]'));await p.click('.view[data-view=bookmarks] .view__back');t('phone list back to the stop',vis(p,'.view[data-view=stop]'));
await p.click('[role=tab][data-tab-button=media]');t('phone media',p.$('.viewer').dataset.tab==='media');await p.click('.tab-head--media .view__back');t('phone media X',p.$('.viewer').dataset.tab==='annotations');
await p.click('.picture');t('tap picture lowers sheet',p.$('.viewer').dataset.panel==='closed');await p.click('.control--add');t('phone +',vis(p,'.view[data-view=add]'));await p.click('.sheet-menu [data-action=start-placing]');t('phone placing',p.$('.viewer').dataset.mode==='placing');
await p.click('.picture');await p.click('[data-action=finish-placing]');t('phone form',vis(p,'[data-view=new-annotation]'));await p.click('.view[data-view=new-annotation] .view__back');
await p.click('[data-action=back]');await wait();t('back -> location',p.w.location.hash==='#/map/reference-location');t('no errors phone',!(errs.push(...p.errs),p.errs.length));
// --- the whole file
import fs2 from 'fs';const html=fs2.readFileSync(PAGE,'utf8');const out=[...html.replace(/base64,[A-Za-z0-9+/=]+/g,'').matchAll(/(?:https?:)?\/\/[a-z][\w.-]+\.\w+/gi)].map(m=>m[0]).filter(u=>u!=='https://doi.org');t('nothing loaded from outside: '+out.slice(0,5),out.length===0);
p=await open(RUS,false);const un=[...p.d.querySelectorAll('button,a,input,select,textarea')].filter(e=>!(e.textContent.trim()||e.getAttribute('aria-label')||e.placeholder||e.closest('label')?.textContent.trim()||(e.id&&p.d.querySelector(`label[for=${e.id}]`))));t('all controls named: '+un.map(e=>e.outerHTML.slice(0,80)),un.length===0);
const ids=[...p.d.querySelectorAll('[id]')].map(e=>e.id);t('ids unique',new Set(ids).size===ids.length);const miss=[...p.d.querySelectorAll('use')].filter(u=>!p.d.getElementById(u.getAttribute('href').slice(1)));t('icons exist '+miss.map(u=>u.outerHTML),!miss.length);
const dead=[...p.d.querySelectorAll('button')].filter(b=>!b.matches('[data-todo],[data-action],[data-open],[data-menu-button],[data-tab-button],[data-shape],[data-date],[data-note],[data-like-comment],[data-action-record],[data-toggle-label],[data-language],[data-toggle-marker],[data-reply],[data-collection],[data-bookmark],[type=submit],#library-sort'));t('no silent buttons '+dead.map(e=>e.outerHTML.slice(0,90)),!dead.length);
if(bad)console.log([...new Set(errs)].join('\n').slice(0,600));console.log(ok,'passed',bad,'failed');
if(bad)process.exitCode=1;
