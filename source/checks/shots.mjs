// Pictures of the new behaviour: the steps run in the real page script, rt.mjs draws the result
import {open} from './layout.mjs'; import {freeze} from './snap.mjs';
const AH='#/stop/al-ahsa-saudi-arabia/al-ahsa-saudi-arabia',RUS='#/stop/kfupm-jabal/rus-formation',CPG='#/stop/reference-location/cpg-bridge',REF='#/map/reference-location';
const wait=(ms=5)=>new Promise(r=>setTimeout(r,ms)),M=n=>`[data-menu-button="${n}"]`,O=n=>`[data-open="${n}"]`;
const head=p=>[...p.d.querySelectorAll('.panel .view__head,.panel .tab-head')].find(e=>!e.closest('[hidden]')&&!(e.matches('.view__head')&&p.st().tab!=='annotations'&&p.st().view==='stop'&&p.st().panel==='open'));
const submit=(p,f)=>p.$(`[data-form=${f}]`).dispatchEvent(new p.w.Event('submit',{bubbles:true,cancelable:true}));
async function note(p,ph,shape,pts,title,text,tagsIn,ref){await p.click('.control--add');await p.click((ph?'.sheet-menu':'.menu')+' [data-action=start-placing]');await p.click(`[data-shape=${shape}]`);for(const [x,y] of pts){const c=p.cam(),l=p.L(),ox=ph?0:1979.2-l.W;p.tap(p.$('.picture'),ox+l.left+c.x+x*l.w*c.z,l.top+c.y+y*l.h*c.z)}
 await p.click('[data-action=finish-placing]');p.type('#note-title',title);p.type('#note-text',text);for(const g of tagsIn){p.$('#note-tags').value=g;p.key('Enter',p.$('#note-tags'))}if(ref){p.type('#note-reference',ref);await p.click('[data-action=add-reference]')}}
const wheel=(p,dy,x,y)=>p.fire(p.$('.picture'),'wheel',{deltaY:dy,deltaMode:0,clientX:x,clientY:y});
const LONG='Contact between the Rus Formation and the Dammam Formation on the north side of the road cut, with weathered blocks below the upper ledge';
const P=[411.43,719.24],D=[1979.2,1084.8];
const S={
 'pn-location-hidden':[REF,1,async p=>{p.swipe(head(p),150)}],
 'pn-map-hidden':['#/map',1,async p=>{p.swipe(head(p),80)}],
 'pn-location-half':[REF,1,async p=>{p.swipe(head(p),170,{lift:false})}],
 'pn-note':[AH,1,async p=>{await note(p,1,'point',[[.80,.485]],'Cliff top','Sandstone cap above softer beds',['Sandstone','Al Ahsa']);submit(p,'annotation');await p.click('.note-row__main')}],
 'pn-shapes':[AH,1,async p=>{await note(p,1,'line',[[.72,.50],[.80,.478],[.9,.476],[.99,.47]],'Cliff edge','x',[]);submit(p,'annotation');await note(p,1,'area',[[.35,.62],[.62,.56],[.82,.62],[.7,.74],[.42,.75]],'Rubble','x',[]);submit(p,'annotation');p.key('l',p.d.body)}],
 'pn-list':[AH,1,async p=>{await note(p,1,'point',[[.80,.485]],'Cliff top','x',['Sandstone']);submit(p,'annotation');p.swipe(head(p),-200)}],
 'pn-form':[AH,1,async p=>{await note(p,1,'point',[[.80,.485]],'Cliff top','Sandstone cap above softer beds',['Sandstone','Al Ahsa'],'Vaslet et al. (1991)')}],
 'pn-form-hidden':[AH,1,async p=>{await note(p,1,'point',[[.80,.485]],'Cliff top','x',['Sandstone']);p.swipe(head(p),60,{ms:80})}],
 'pn-comments':[RUS,1,async p=>{await p.click('.sheet-handle');await p.click('#tab-comments');await p.click('[data-reply="1"]');p.type('#comment-text','@System Admin The Middle Rus');submit(p,'comment')}],
 'pn-switch':[RUS,1,async p=>{await p.click('.sheet-handle');await p.click('#tab-comments');await p.click('.switch')}],
 'pn-bookmark':[CPG,1,async p=>{await p.click('.sheet-handle');await p.click(O('bookmarks'));await p.click(O('save-bookmark'));await p.click('[data-action=new-collection]')}],
 'pn-bookmarks':[AH,1,async p=>{await p.click('.sheet-handle');await p.click(O('bookmarks'));await p.click(O('save-bookmark'));p.d.querySelectorAll('#collection-checks input')[1].checked=true;submit(p,'bookmark')}],
 'pn-bookmarks-long':[AH,1,async p=>{await p.click('.sheet-handle');await p.click(O('bookmarks'));for(let i=0;i<12;i++){await p.click(O('save-bookmark'));if(i<4)await p.click('[data-action=new-collection]');if(i===2)p.type('#bookmark-name','Contact between the Rus Formation and the Dammam Formation, north side of the road cut');submit(p,'bookmark')}}],
 'pn-checks-long':[AH,1,async p=>{await p.click('.sheet-handle');await p.click(O('bookmarks'));for(let i=0;i<9;i++){await p.click(O('save-bookmark'));await p.click('[data-action=new-collection]');submit(p,'bookmark')}await p.click(O('save-bookmark'));p.d.querySelectorAll('#collection-checks span')[2].textContent='Contact between the Rus Formation and the Dammam Formation'}],
 'pn-search':['#/map',1,async p=>{await p.click('.searchbar [data-action=search]');p.type(p.$('.searchbar input'),'ahsa')}],
 'pn-zoom':[CPG,1,async p=>{wheel(p,-240,100,420);wheel(p,-240,100,420)}],
 'pn-map-zoom':['#/map',1,async p=>{wheel(p,-240,260,300);wheel(p,-240,260,300)}],
 'pn-cpg':[CPG,1,async()=>{}],'pn-cpg-open':[CPG,1,async p=>{await p.click('.sheet-handle')}],
 'dn-zoom-note':[RUS,0,async p=>{for(let i=0;i<2;i++)wheel(p,-200,1100,430);await note(p,0,'point',[[.47,.49]],'Weathered bed','Loose blocks below the ledge',['Rus'],'Weijermars 1999');submit(p,'annotation');await p.click('.note-row:last-child .note-row__main')}],
 'dn-shapes':[AH,0,async p=>{await p.click('[data-action=zoom-in]');await note(p,0,'area',[[.62,.3],[.75,.27],[.82,.36],[.78,.62],[.66,.66]],'Overhang','x',[]);submit(p,'annotation');p.key('l',p.d.body)}],
 'dn-form':[AH,0,async p=>{await note(p,0,'line',[[.62,.3],[.75,.27],[.82,.36]],'Overhang','Edge of the block',['Sandstone','Cliff'],'Vaslet et al. (1991)')}],
 'dn-search':['#/map',0,async p=>{await p.click('.namebar [data-action=search]');p.type(p.$('.location-search input'),'ahsa')}],
 'dn-stops':['#/map/al-ahsa-saudi-arabia',0,async p=>{await p.click('.view[data-view=location] [data-action=search]')}],
 'dn-bookmarks':[AH,0,async p=>{await p.click(O('bookmarks'));await p.click(O('save-bookmark'));p.d.querySelectorAll('#collection-checks input')[1].checked=true;submit(p,'bookmark')}],
 'dn-bookmarks-long':[AH,0,async p=>{await p.click(O('bookmarks'));for(let i=0;i<16;i++){await p.click(O('save-bookmark'));if(i<6)await p.click('[data-action=new-collection]');if(i===2)p.type('#bookmark-name','Contact between the Rus Formation and the Dammam Formation, north side of the road cut');submit(p,'bookmark')}}],
 'dn-cpg':[CPG,0,async()=>{}],'dn-cpg-closed':[CPG,0,async p=>{await p.click('.panel .view[data-view=stop] [data-action=close-panel]')}],
 'dn-rus-closed':[RUS,0,async p=>{await p.click('.panel .view[data-view=stop] [data-action=close-panel]')}],
 'pn-rus':[RUS,1,async()=>{}],'pn-alahsa-hidden':['#/map/al-ahsa-saudi-arabia',1,async p=>{p.swipe(head(p),150)}],

 // what changed after the review of 2 January 2027
 'dr-locations':['#/map',0,async p=>{await p.click('.namebar__open')}],
 'dr-locations-search':['#/map',0,async p=>{await p.click('.namebar__search');p.type(p.$('.location-search input'),'saudi')}],
 'dr-locations-no-match':['#/map',0,async p=>{await p.click('.namebar__search');p.type(p.$('.location-search input'),'zzz')}],
 'dr-map':['#/map',0,async()=>{}],
 'dr-library-map':['#/map/qiddiya-descent',0,async()=>{},[1979.2,1026.8]],
 'dr-rus-info':[RUS,0,async p=>{await p.click(O('stop-info'))}],
 'dr-rus':[RUS,0,async()=>{}],
 'dr-text-kept':[AH,0,async p=>{await note(p,0,'point',[[.72,.42]],'Cliff top','Sandstone cap above softer beds',['Sandstone']);await p.click('.view[data-view=new-annotation] .round');await p.click('.control--add');await p.click('.menu [data-action=start-placing]');await p.click('[data-action=finish-placing]')}],
 'dr-long-title':[RUS,0,async p=>{await note(p,0,'point',[[.35,.40]],LONG,'Loose blocks below the ledge',['Rus']);submit(p,'annotation');await p.click('.note-row:last-child .note-row__main')}],
 'dr-library':['#/library',0,async()=>{}],
 'dr-library-no-match':['#/library',0,async p=>{p.type('#library-search','zzz')}],
 'dr-library-year':['#/library',0,async p=>{await p.click('[data-date=this-year]')}],
 'dr-media':[RUS,0,async p=>{await p.click('#tab-media')}],
 'dr-location':['#/map/al-ahsa-saudi-arabia',0,async()=>{}],
 'pr-map':['#/map',1,async()=>{}],
 'pr-map-hidden':['#/map',1,async p=>{p.swipe(head(p),80)}],
 'pr-no-match':['#/map',1,async p=>{await p.click('.searchbar [data-action=search]');p.type(p.$('.searchbar input'),'zzz')}],
 'pr-library-map':['#/map/qiddiya-descent',1,async()=>{}],
 'pr-location':[REF,1,async()=>{}],
 'pr-rus-info':[RUS,1,async p=>{await p.click('.sheet-handle');await p.click(O('stop-info'))}],
 'pr-cpg-info':[CPG,1,async p=>{await p.click('.sheet-handle');await p.click(O('stop-info'))}],
 'pr-text-kept':[AH,1,async p=>{await note(p,1,'point',[[.80,.485]],'Cliff top','Sandstone cap above softer beds',['Sandstone']);await p.click('.view[data-view=new-annotation] .view__back');await p.click('.control--add');await p.click('.sheet-menu [data-action=start-placing]');await p.click('[data-action=finish-placing]')}],
 'pr-long-title':[RUS,1,async p=>{await note(p,1,'point',[[.5,.35]],LONG,'Loose blocks below the ledge',['Rus']);submit(p,'annotation')}],
 'pr-long-title-open':[RUS,1,async p=>{await note(p,1,'point',[[.5,.35]],LONG,'Loose blocks below the ledge',['Rus']);submit(p,'annotation');await p.click('.sheet-handle');await p.click('.note-row:last-child .note-row__main')}],
 'pr-long-title-list':[RUS,1,async p=>{await note(p,1,'point',[[.5,.35]],LONG,'Loose blocks below the ledge',['Rus']);submit(p,'annotation');await p.click('.sheet-handle')}],
 'pr-library':['#/library',1,async()=>{}],
 'pr-library-no-match':['#/library',1,async p=>{p.type('#library-search','zzz')}],
};
const only=process.argv.slice(2);
for(const [n,[h,ph,f,size]] of Object.entries(S)){if(only.length&&!only.includes(n))continue;const p=await open(h,!!ph,{size:size||(ph?P:D)});await f(p);if(p.errs.length)console.log(n,p.errs[0]);freeze(p,ph,n)}
