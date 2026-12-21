/* ak-lp4in1 v18 loader: يشتغل فقط داخل صفحة سلة اللي فيها العنصر #ak4in1-seo */
(function(){
'use strict';
if(window.__ak4in1)return; window.__ak4in1=1;
var S=document.currentScript, B=(S&&S.src)?S.src.replace(/loader\.js.*$/,''):'';
function start(){
  var seo=document.getElementById('ak4in1-seo'); if(!seo||!B)return;
  var guide=/[?&]guide=1\b/.test(location.search);
  if(!document.getElementById('ak4in1-fonts')){var l=document.createElement('link');l.id='ak4in1-fonts';l.rel='stylesheet';l.href=B+'fonts.css';document.head.appendChild(l);}
  var st=document.createElement('style');st.id='ak4in1-page-css';
  st.textContent='#ak4in1-host{display:block;width:100vw;max-width:100vw;margin-inline:calc(50% - 50vw);position:relative;z-index:1}'+
   'html.ak4in1-on .breadcrumbs,html.ak4in1-on nav.breadcrumbs,html.ak4in1-on salla-breadcrumb{display:none!important}'+
   '#ak4in1-seo{max-width:900px;margin:32px auto;padding:0 16px;line-height:1.9}#ak4in1-seo details{margin-top:12px}';
  document.head.appendChild(st);
  var host=document.createElement('div');host.id='ak4in1-host';
  seo.parentNode.insertBefore(host,seo);
  var root=host.attachShadow({mode:'open'});
  var name=guide?'guide':'app';
  fetch(B+name+'.frag.html').then(function(r){if(!r.ok)throw 0;return r.text();}).then(function(h){
    root.innerHTML=h; document.documentElement.classList.add('ak4in1-on');
    var tt=document.querySelector('main h1:not(#ak4in1-seo h1), .page-title, .main-title');
    if(tt&&!seo.contains(tt))tt.style.display='none';
    root.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href^="#"]'); if(!a)return;
      var id=a.getAttribute('href').slice(1), t=id&&root.getElementById(id);
      if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}
    });
    if(location.hash){var t=root.getElementById(location.hash.slice(1));if(t)setTimeout(function(){t.scrollIntoView();},300);}
    if(guide)return;
    return fetch(B+'app.js').then(function(r){return r.text();}).then(function(code){
      var over={querySelector:function(s){return root.querySelector(s);},querySelectorAll:function(s){return root.querySelectorAll(s);},
        getElementById:function(i){return root.getElementById(i);},documentElement:host,readyState:'complete'};
      var D=new Proxy(document,{get:function(t,p){if(p in over)return over[p];var v=t[p];return typeof v==='function'?v.bind(t):v;}});
      (new Function('document',code))(D);
    });
  }).catch(function(e){try{host.remove();}catch(_){}console&&console.warn('ak4in1',e);});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
