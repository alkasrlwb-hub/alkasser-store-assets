/* ak-lp4in1 v18 loader: يشتغل فقط داخل صفحة سلة اللي فيها العنصر #ak4in1-seo */
(function(){
'use strict';
if(window.__ak4in1)return; window.__ak4in1=1;
var S=document.currentScript, B=(S&&S.src)?S.src.replace(/loader\.js.*$/,''):'';
function FB(u){return String(u).replace(/^https:\/\/cdn\.jsdelivr\.net\/gh\/([^\/]+)\/([^@\/]+)@([^\/]+)\//,'https://raw.githubusercontent.com/$1/$2/$3/');}
function get(u){return fetch(u).then(function(r){if(!r.ok)throw r.status;return r.text();}).catch(function(){return fetch(FB(u)).then(function(r){if(!r.ok)throw r.status;return r.text();});});}
function AkImage(w,h){var i=new Image(w,h);i.addEventListener('error',function(){if(!i.__fb&&/cdn\.jsdelivr\.net/.test(i.src)){i.__fb=1;i.src=FB(i.src);}});return i;}
function start(){
  var seo=document.getElementById('ak4in1-seo'); if(!seo||!B)return;
  if(document.getElementById('ak4in1-host'))return;
  var guide=/[?&]guide=1\b/.test(location.search);
  if(!document.getElementById('ak4in1-fonts')){var l=document.createElement('link');l.id='ak4in1-fonts';l.rel='stylesheet';l.href=B+'fonts.css';document.head.appendChild(l);}
  var st=document.createElement('style');st.id='ak4in1-page-css';
  st.textContent='#ak4in1-host{display:block;width:100vw;max-width:100vw;margin-inline:calc(50% - 50vw);position:relative;z-index:1}'+
   
   '#ak4in1-seo{max-width:900px;margin:32px auto;padding:0 16px;line-height:1.9}#ak4in1-seo details{margin-top:12px}';
  document.head.appendChild(st);
  var host=document.createElement('div');host.id='ak4in1-host';
  var M=document.querySelector('main')||seo.parentNode; M.insertBefore(host,M.firstChild);
  var root=host.attachShadow({mode:'open'});
  var name=guide?'guide':'app';
  get(B+name+'.frag.html').then(function(h){
    root.addEventListener('error',function(e){var t=e.target;if(!t||t.__fb)return;var a=t.tagName==='SOURCE'?'src':(t.currentSrc!==undefined&&t.getAttribute('src')?'src':null);var u=t.getAttribute&&t.getAttribute('src');if(u&&/cdn\.jsdelivr\.net/.test(u)){t.__fb=1;t.setAttribute('src',FB(u));if(t.tagName==='SOURCE'&&t.parentNode&&t.parentNode.load)t.parentNode.load();}var ss=t.getAttribute&&t.getAttribute('srcset');if(ss&&/cdn\.jsdelivr\.net/.test(ss)){t.__fb=1;t.setAttribute('srcset',ss.replace(/https:\/\/cdn\.jsdelivr\.net\/[^ ,]+/g,FB));}},true);
    root.innerHTML=h; document.documentElement.classList.add('ak4in1-on');
    root.addEventListener('click',function(e){
      var a=e.target.closest&&e.target.closest('a[href^="#"]'); if(!a)return;
      var id=a.getAttribute('href').slice(1), t=id&&root.getElementById(id);
      if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'});}
    });
    if(location.hash){var t=root.getElementById(location.hash.slice(1));if(t)setTimeout(function(){t.scrollIntoView();},300);}
    if(guide)return;
    return get(B+'app.js').then(function(code){
      var over={querySelector:function(s){return root.querySelector(s);},querySelectorAll:function(s){return root.querySelectorAll(s);},
        getElementById:function(i){return root.getElementById(i);},documentElement:host,readyState:'complete'};
      var D=new Proxy(document,{get:function(t,p){if(p in over)return over[p];var v=t[p];return typeof v==='function'?v.bind(t):v;}});
      (new Function('document','Image',code))(D,AkImage);
    });
  }).catch(function(e){try{host.remove();}catch(_){}console&&console.warn('ak4in1',e);});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
