const deep=(root,sel,out=[])=>{root.querySelectorAll(sel).forEach(e=>out.push(e));root.querySelectorAll('*').forEach(e=>{if(e.shadowRoot)deep(e.shadowRoot,sel,out)});return out};
const M=[["280f33f3", "طاولة 4 في 1 بني غامق مع أخضر بطبقاتها الأربع مفصولة"], ["64f24f71", "طاولة 4 في 1 بني غامق مع أخضر مع لوح التنس والشبكة فوقها"], ["a9396188", "خطوات قلب طاولة 4 في 1 بني غامق مع أخضر بالصور"]]; const PID='2015699258';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
for(let k=0;k<40;k++){await sleep(1000); const u=document.querySelector('s-uploader'); if(u&&u.shadowRoot&&u.shadowRoot.querySelectorAll('.s-media-tile').length>=5)break}
if(!location.pathname.endsWith(PID)) throw new Error('wrong page '+location.pathname);
const sr=document.querySelector('s-uploader').shadowRoot; const mo=sr.querySelector('.s-media-tile--more'); if(mo){(mo.querySelector('s-button,button')||mo).click(); await sleep(1200)}
const tiles=[...sr.querySelectorAll('.s-media-tile')]; const log=[];
for(const t of tiles){
 const dd=t.querySelector('s-dropdown'); if(!dd){log.push('NODD');continue} const name=(dd.querySelector('.s-media-tile__menu-name')||{}).textContent||''; const key=name.slice(0,8); const hit=M.find(m=>m[0]===key); if(!hit){log.push('NOKEY '+name.slice(0,12));continue}
 if((t.querySelector('small')||{}).textContent===hit[1]){log.push('SAME '+key);continue}
 dd.querySelector('s-button[data-toggle]').click(); await sleep(500);
 const lab=deep(document,'label').find(e=>/Alt Text/.test(e.textContent)&&e.offsetHeight>0); if(!lab){log.push('NOLAB '+key);continue}
 (lab.closest('.s-dropdown__item')||lab).click(); await sleep(500);
 const ta=deep(document,'textarea').find(x=>x.placeholder==='صف ما يظهر في الصورة'&&x.offsetHeight>0); if(!ta){log.push('NOTA '+key);continue}
 ta.focus(); Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(ta,hit[1]); ta.dispatchEvent(new Event('input',{bubbles:true,composed:true})); ta.dispatchEvent(new Event('change',{bubbles:true,composed:true})); await sleep(300);
 let n=ta; while(n&&!(n.className||'').toString().includes('s-media-alt hydrated')) n=n.parentElement||(n.getRootNode&&n.getRootNode().host);
 deep(n,'s-button').find(b=>b.textContent.trim()==='حفظ').click(); await sleep(600); log.push('OK '+key);
}
const seen=new Set(); const ob=new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{const x=(n.innerText||n.textContent||'').trim(); if(x&&x.length<200)seen.add(x)}))}); ob.observe(document.body,{childList:true,subtree:true}); deep(document,'*').filter(e=>e.shadowRoot).forEach(e=>ob.observe(e.shadowRoot,{childList:true,subtree:true}));
deep(document,'s-button').filter(b=>b.textContent.trim()==='حفظ'&&b.offsetHeight>0)[0].click(); await sleep(4000); ob.disconnect();
JSON.stringify({loc:location.pathname,n:tiles.length,log,msgs:[...seen].slice(0,6)})