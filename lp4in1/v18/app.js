
(function(){
'use strict';
var CFG={"flipMs":2500,"W":716,"H":469,"lens":{"n":21,"cols":7,"cell":[240,96]},"flip":{"name":"flip","atlas":["https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/flip/f0.webp","https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/flip/f1.webp","https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/flip/f2.webp"],"cell":[652,384],"cols":4,"rect":[28,32,652,384],"base":"bil","frames":[[0,0,0],[0,1,0],[0,2,0],[0,3,0],[0,0,1],[0,1,1],[0,2,1],[0,3,1],[0,0,2],[0,1,2],[0,2,2],[0,3,2],[0,0,3],[0,1,3],[0,2,3],[0,3,3],[1,0,0],[1,1,0],[1,2,0],[1,3,0],[1,0,1],[1,1,1],[1,2,1],[1,3,1],[1,0,2],[1,1,2],[1,2,2],[1,3,2],[1,0,3],[1,1,3],[1,2,3],[1,3,3],[2,0,0],[2,1,0],[2,2,0],[2,3,0],[2,0,1],[2,1,1],[2,2,1],[2,3,1],[2,0,2],[2,1,2],[2,2,2],[2,3,2],[2,0,3],[2,1,3]]},"cycle":{"board_drop":{"atlas":["https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/cyc/board_drop_0.webp"],"cell":[716,469],"cols":5,"rect":[0,0,716,469],"frames":[[0,0,0],[0,1,0],[0,2,0],[0,3,0],[0,4,0],[0,0,1],[0,1,1],[0,2,1],[0,3,1],[0,4,1],[0,0,2],[0,1,2],[0,2,2],[0,3,2],[0,4,2],[0,0,3],[0,1,3],[0,2,3],[0,3,3],[0,4,3],[0,0,4],[0,1,4],[0,2,4],[0,3,4]],"ms":800,"t":[0.0,33.33,66.67,100.0,133.33,166.66,200.0,233.33,266.66,300.0,333.33,366.66,400.0,433.33,466.66,499.99,533.33,566.66,599.99,633.33,666.66,699.99,733.33,766.66],"d":[33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33]},"ten":{"atlas":["https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/cyc/ten_0.webp"],"cell":[716,469],"cols":5,"rect":[0,0,716,469],"frames":[[0,0,0],[0,1,0],[0,2,0],[0,3,0],[0,4,0],[0,0,1],[0,1,1],[0,2,1],[0,3,1],[0,4,1]],"ms":2700,"t":[0.0,33.33,66.67,100.0,133.33,166.66,200.0,233.33,266.66,300.0],"d":[33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,2400]},"din":{"atlas":["https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/cyc/din_0.webp"],"cell":[716,469],"cols":5,"rect":[0,0,716,469],"frames":[[0,0,0],[0,1,0],[0,2,0],[0,3,0],[0,4,0],[0,0,1],[0,1,1],[0,2,1],[0,3,1],[0,4,1],[0,0,2],[0,1,2],[0,2,2],[0,3,2],[0,4,2],[0,0,3]],"ms":3400,"t":[0.0,33.33,66.67,100.0,133.33,166.66,200.0,233.33,266.66,300.0,333.33,366.66,400.0,433.33,466.66,499.99],"d":[33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,2900]},"board_up":{"atlas":["https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/cyc/board_up_0.webp"],"cell":[716,469],"cols":5,"rect":[0,0,716,469],"frames":[[0,0,0],[0,1,0],[0,2,0],[0,3,0],[0,4,0],[0,0,1],[0,1,1],[0,2,1],[0,3,1],[0,4,1],[0,0,2],[0,1,2],[0,2,2],[0,3,2],[0,4,2]],"ms":500,"t":[0.0,33.33,66.67,100.0,133.33,166.66,200.0,233.33,266.66,300.0,333.33,366.66,400.0,433.33,466.66],"d":[33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33,33.33]},"_dur":{"bil":1500,"flip":2500.0,"hoc":4600,"board_drop":800.0,"ten":2700.0,"din":3400.0,"board_up":500.0,"flip_rev":2500.0}},"cycleReady":true,"cycleSrc":"cycle_brown","lock":{"n":10,"cw":78,"rects":[{"r":[645.0,235.0,48.0,59.0],"cell":[74,90],"oy":0},{"r":[526.0,278.0,51.0,66.0],"cell":[78,101],"oy":90}],"src":"https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/lock_anim.webp"},"lensXY":{"x":61.1,"y":33.8}};
var Q=new URLSearchParams(location.search);
var RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var SHOT=Q.get('shot');            /* للتصوير: يثبت حالة */
var HAS_IO='IntersectionObserver' in window;
function $(s,c){return (c||document).querySelector(s);}
function $$(s,c){return [].slice.call((c||document).querySelectorAll(s));}
function sm(u){u=Math.max(0,Math.min(1,u));return u*u*(3-2*u);}
/* النسخة ب: عنوان مختلف، ونفس البداية بالبلياردو */
if(Q.get('bar')==='0')document.documentElement.classList.add('nobar');
if(Q.get('v')==='b'){var h1=$('#h1');h1.textContent=h1.getAttribute('data-b');}

/* ================= تحميل الصور ================= */
var IM={};
function ld(src){return new Promise(function(r){var i=new Image();i.decoding='async';i.onload=function(){(i.decode?i.decode().catch(function(){}):Promise.resolve()).then(function(){r(i);});};i.onerror=function(){r(null);};i.src=src;});}
var HI=(Math.min(window.devicePixelRatio||1,2)*Math.min(innerWidth,700))>760;
var STILLS={bil:HI?'https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/hero_bil_hi.webp':'https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/hero_bil.webp',hoc:HI?'https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/hero_hoc_hi.webp':'https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/hero_hoc.webp',ten:HI?'https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/mode_ten_hi.webp':'https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/mode_ten.webp',din:HI?'https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/mode_din_hi.webp':'https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/mode_din.webp'};
/* perf4: atlases 0.8x on mobile canvases (same frames, integer cells) */
if((Math.min(window.devicePixelRatio||1,2)*Math.min(innerWidth,700))<=800){(function(){function m(o,dir,c){o.atlas=o.atlas.map(function(u){return u.replace(/^.*\/img\/(flip|cyc)\//,'https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@c75edebf41263c60cfe804ba9db2f05bbbb7f7e8/lp4in1/v18/img/$1_m/');});o.cell=c;}m(CFG.flip,'flip',[522,307]);if(CFG.cycle)for(var k in CFG.cycle){if(k!=='_dur'&&CFG.cycle[k].atlas)m(CFG.cycle[k],'cyc',[572,375]);}})();}
var SEQ={flip:CFG.flip};
var DURX={},CKEYS=[];
if(CFG.cycleReady){for(var k in CFG.cycle){if(k==='_dur'){DURX=CFG.cycle[k];}else{SEQ[k]=CFG.cycle[k];SEQ[k].lazy=true;CKEYS.push(k);}}}
(function(){var tp=$('#tenp');if(tp&&CFG.cycleReady&&tp.getAttribute('data-real'))tp.textContent=tp.getAttribute('data-real');})();
var assets=null;
function loadAll(){
  if(assets)return assets;
  var jobs=[];
  Object.keys(STILLS).forEach(function(k){jobs.push(ld(STILLS[k]).then(function(i){IM[k]=i;}));});
  if(CFG.lock)jobs.push(ld(CFG.lock.src).then(function(i){IM.lk=i;}));
  Object.keys(SEQ).forEach(function(k){var s=SEQ[k];if(s.lazy)return;s.img=[];s.atlas.forEach(function(a,j){jobs.push(ld(a).then(function(i){s.img[j]=i;}));});});
  assets=Promise.all(jobs).then(function(){
    var ok=['bil','hoc','ten','din'].every(function(k){return !!IM[k];})&&SEQ.flip.img.length===SEQ.flip.atlas.length&&SEQ.flip.img.every(function(x){return !!x;});
    return ok;
  });
  return assets;
}

/* إطارات اللوح والتنس والطعام: تتحمّل بعد بداية أول قلبة (كسول) */
var cyc=null;
function loadCycle(){
  if(!CFG.cycleReady)return Promise.resolve(false);
  if(cyc)return cyc;var jobs=[];
  CKEYS.forEach(function(k){var s=SEQ[k];s.img=[];s.atlas.forEach(function(a,j){jobs.push(ld(a).then(function(i){s.img[j]=i;}));});});
  cyc=Promise.all(jobs).then(function(){CKEYS.forEach(function(k){var s=SEQ[k];s.ok=s.img.every(function(x){return !!x;});});if(typeof redraw==='function')redraw();return true;});
  return cyc;
}

/* ================= الراسم (مشترك بين الواجهة وقسم الأوضاع) ================= */
function Stage(cv){this.cv=cv;this.g=cv.getContext('2d');this.w=0;this.h=0;}
Stage.prototype.size=function(){var r=this.cv.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2),w=Math.max(2,Math.round(r.width*d)),h=Math.max(2,Math.round(r.height*d));if(w!==this.w||h!==this.h){this.cv.width=this.w=w;this.cv.height=this.h=h;}};
Stage.prototype.img=function(k,a){var i=IM[k];if(!i||a<=0)return;var g=this.g;g.globalAlpha=Math.min(1,a);g.drawImage(i,0,0,this.w,this.h);g.globalAlpha=1;};
Stage.prototype.cell=function(s,i,a){var m=s.frames[i];if(!m||a<=0)return;var A=s.img[m[0]];if(!A)return;var c=s.cell,r=s.rect,sx=this.w/CFG.W,sy=this.h/CFG.H;
  var x=Math.round(r[0]*sx),y=Math.round(r[1]*sy),w=Math.round((r[0]+r[2])*sx)-x,h=Math.round((r[1]+r[3])*sy)-y;
  var g=this.g;g.globalAlpha=Math.min(1,a);g.drawImage(A,m[1]*c[0],m[2]*c[1],c[0],c[1],x,y,w,h);g.globalAlpha=1;};
/* تسلسل بمزج بين كل إطارين متتاليين (نعومة على 60 إطار بالثانية) */
Stage.prototype.seq=function(name,u){var s=SEQ[name];if(!s||!s.img||(s.lazy&&!s.ok))return false;var n=s.frames.length,i,f=0;u=Math.max(0,Math.min(1,u));
  if(s.t){ /* مدة كل إطار معروفة: نختار الإطار بالوقت، والمزج بس على الإطارات الأقصر من 200 مللي ثانية */
    var T=s.ms*u;i=n-1;for(var j=0;j<n;j++){if(T<s.t[j]+s.d[j]){i=j;break;}}
    if(s.d[i]<200&&i+1<n)f=Math.max(0,Math.min(1,(T-s.t[i])/s.d[i]));
  }else{var fi=u*(n-1);i=Math.floor(fi);f=fi-i;}
  if(name==='board_drop'||name==='board_up')f=0; /* مفتش 16b: لوح التنس النازل والطالع لازم يكون صلب بدون مزج */
  if(s.base)this.img(s.base,1);
  this.cell(s,i,1);if(f>0.001&&i+1<n)this.cell(s,i+1,f);return true;};
/* أقفال: إطار حركة الذراع فوق الصورة (0 مفتوح … 9 مقفول) */
Stage.prototype.lk=function(i){var L=CFG.lock,A=IM.lk;if(!L||!A||i<0)return;i=Math.min(L.n-1,Math.round(i));var g=this.g,sx=this.w/CFG.W,sy=this.h/CFG.H;
  L.rects.forEach(function(q){var r=q.r;g.drawImage(A,i*L.cw,q.oy,q.cell[0],q.cell[1],r[0]*sx,r[1]*sy,r[2]*sx,r[3]*sy);});};
var LKT=300; /* مدة فتح/قفل الأقفال بالمللي ثانية في الواجهة */
function lkIdx(k,u){
  var ms;
  switch(k){
    case 'bil':ms=u*DUR.bil-(DUR.bil-LKT);return ms>0?Math.round(9*(1-ms/LKT)):-1;
    case 'flip':return 0;
    case 'hoc':ms=u*DUR.hoc;if(ms<180)return 0;if(ms<500)return 9*(ms-180)/320;return -1;
    case 'board_up':ms=u*DUR.board_up-(DUR.board_up-LKT);return ms>0?Math.round(9*(1-ms/LKT)):-1;
    case 'flip_rev':ms=u*DUR.flip_rev-(DUR.flip_rev-LKT);return ms>0?9*ms/LKT:0;
  }
  return -1;
}
/* يرسم مرحلة من الدورة عند تقدم u (0..1) */
Stage.prototype.stage=function(k,u,lko){var li=(lko===undefined)?lkIdx(k,u):lko;this.stage0(k,u);if(li>=0&&li<9.5)this.lk(li);};
Stage.prototype.stage0=function(k,u){
  switch(k){
    case 'bil':this.img('bil',1);break;
    case 'flip':this.seq('flip',u);break;
    case 'flip_rev':this.seq('flip',1-u);break;
    case 'hoc':this.img('hoc',1);break;
    case 'board_drop':if(!this.seq('board_drop',u)){this.img('hoc',1);this.img('ten',sm(u));}break;
    case 'ten':if(!this.seq('ten',u))this.img('ten',1);break;
    case 'din':if(!this.seq('din',u)){this.img('ten',1);this.img('din',sm(u*(this.fast?5:1)));}break;
    case 'board_up':if(!this.seq('board_up',u)){this.img('din',1);this.img('hoc',sm(u));}break;
  }
};

/* ================= الواجهة: الدورة كاملة ================= */
var STAGES=['bil','flip','hoc','board_drop','ten','din','board_up','flip_rev'];
var DUR={bil:1800,flip:CFG.flipMs,hoc:4600,board_drop:900,ten:2800,din:3400,board_up:900,flip_rev:CFG.flipMs};
if(CFG.cycleReady){STAGES.forEach(function(k){if(DURX[k])DUR[k]=DURX[k];if(SEQ[k]&&SEQ[k].ms)DUR[k]=SEQ[k].ms;});}
DUR.flip=DUR.flip_rev=CFG.flipMs; /* القلبة دايم من المتغير الواحد */
var T0=[],CYC=0;STAGES.forEach(function(k){T0.push(CYC);CYC+=DUR[k];});
window.__AK_HERO={flipMs:CFG.flipMs,stages:STAGES.slice(),durations:DUR,cycleMs:CYC,cycleReady:!!CFG.cycleReady,cycleSrc:CFG.cycleSrc||'placeholder',placeholder:!CFG.cycleReady};
var MODE={bil:'bil',flip:'bil',hoc:'hoc',board_drop:'hoc',ten:'ten',din:'din',board_up:'din',flip_rev:'hoc'};
var NAME={bil:'بلياردو',hoc:'هوكي',ten:'تنس',din:'طاولة طعام أو طاولة مكتبية'};
var hcv=$('#hcanvas'),H=new Stage(hcv);H.fast=true;var hdot=$('#hdot'),hmn=$('#hmn'),hmx=$('#hmx'),hreal=$('#hreal'),hx1=$('#hx1'),hx2=$('#hx2'),hlens=$('#hlens'),mbtn=$$('.modes button');
hdot.style.left=CFG.lensXY.x+'%';hdot.style.top=(CFG.lensXY.y-1.3)+'%'; /* الحلقة فوق الحافة شوي عشان ما تقرب من مسار القرص */
/* عدسة العداد: الأرقام الحمراء الحقيقية */
function lensSetup(el){var L=CFG.lens,rows=Math.ceil(L.n/L.cols);el.style.backgroundImage='url(https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/lens.webp)';el.style.backgroundSize=(L.cols*100)+'% '+(rows*100)+'%';lensF(el,10);}
function lensF(el,i){var L=CFG.lens,rows=Math.ceil(L.n/L.cols),c=i%L.cols,r=Math.floor(i/L.cols);el.style.backgroundPosition=(L.cols>1?c*100/(L.cols-1):0)+'% '+(rows>1?r*100/(rows-1):0)+'%';}
lensSetup(hlens);lensSetup($('#slens'));
var cur={k:'',m:''};
var T_LOCKED='🔒 الأقفال مقفولة وقت اللعب',T_AFTER='🔒 تقفل بعد القلبة',T_WIND='💨 الهوا يرفع القرص ويطير على الطاولة';
var hx3=$('#hx3'),hx3o=$('#hx3 .lsq img.o'),hpuck=$('#hpuck'),hfx=$('#hfx'),hmedia=$('#hcv');
function pv(el,on){el.classList.toggle('on',!!on);var v=el.firstElementChild;if(!v)return;if(on&&!RM){if(v.paused){var p=v.play();if(p&&p.catch)p.catch(function(){});}}else if(!v.paused){v.pause();}}
/* ================= قرص الهوكي الأحمر على سطح الطاولة =================
   المسار يُحسب بالجدول (سم) ويُسقط على صورة الهوكي بإسقاط منظوري (homography) من مستطيل السطح الأبيض إلى زواياه الأربع في الصورة.
   زوايا السطح الأبيض (بإحداثيات hero_hoc_hi 1100×720): قريب-يسار، قريب-يمين، بعيد-يمين، بعيد-يسار. نفس الصورة تُستخدم بالواجهة وبقسم الأوضاع. */
var PK=(function(){
  var Q=[[135,262],[752,360],[975,285],[345,222]],NW=1100,NH=720,L=190,W=92,R=3.6,TH=1.9,PX=15;
  var UMIN=28,UMAX=L-28,VMIN=R+10,VMAX=W-R-22; /* 28 سم من كل طرف: بعيد عن فتحتي المرمى */
  var Hm=(function(){var S=[[0,0],[L,0],[L,W],[0,W]],A=[],i,j,k;
    for(i=0;i<4;i++){var x=S[i][0],y=S[i][1],X=Q[i][0],Y=Q[i][1];A.push([x,y,1,0,0,0,-x*X,-y*X,X]);A.push([0,0,0,x,y,1,-x*Y,-y*Y,Y]);}
    for(i=0;i<8;i++){var m=i;for(j=i+1;j<8;j++)if(Math.abs(A[j][i])>Math.abs(A[m][i]))m=j;var t=A[i];A[i]=A[m];A[m]=t;
      for(j=i+1;j<8;j++){var f=A[j][i]/A[i][i];for(k=i;k<9;k++)A[j][k]-=f*A[i][k];}}
    var h=new Array(8);for(i=7;i>=0;i--){var v=A[i][8];for(j=i+1;j<8;j++)v-=A[i][j]*h[j];h[i]=v/A[i][i];}return h;})();
  function pr(u,v){var d=Hm[6]*u+Hm[7]*v+1;return [(Hm[0]*u+Hm[1]*v+Hm[2])/d/NW,(Hm[3]*u+Hm[4]*v+Hm[5])/d/NH];}
  /* المسار: انزلاق على وسادة هوا، سرعة لعب إنسان (نحو 1.5 م/ث)، ارتداد من الحواف بزاوية الانعكاس مع فقد خفيف */
  var DT=1/240,TR=[],cu=58,cv=24,sp=150,an=36*Math.PI/180,vx=sp*Math.cos(an),vy=sp*Math.sin(an),n,hit=Math.round(1.9/DT);
  for(n=0;n<1400;n++){cu+=vx*DT;cv+=vy*DT;
    if(n===hit){sp=170;an=-34*Math.PI/180;vx=-sp*Math.cos(an);vy=sp*Math.sin(an);} /* ضربة لاعب بنص المسار: يتغير الاتجاه والسرعة */
    if(cu<UMIN){cu=2*UMIN-cu;vx=-vx*.96;}else if(cu>UMAX){cu=2*UMAX-cu;vx=-vx*.96;}
    if(cv<VMIN){cv=2*VMIN-cv;vy=-vy*.96;}else if(cv>VMAX){cv=2*VMAX-cv;vy=-vy*.96;}
    TR.push(cu,cv);}
  function pos(tp){var f=Math.max(0,Math.min(TR.length/2-1.001,tp/1000/DT)),i=Math.floor(f),q=f-i;
    return [TR[2*i]*(1-q)+TR[2*i+2]*q,TR[2*i+1]*(1-q)+TR[2*i+3]*q];}
  function View(cv){this.cv=cv;this.g=cv.getContext('2d');this.w=0;this.h=0;this.d=1;this.cssw=1;this.clear=true;this.last={vis:0};var me=this;
    if(window.ResizeObserver)new ResizeObserver(function(){me.w=0;}).observe(cv);else window.addEventListener('resize',function(){me.w=0;});}
  View.prototype.fit=function(){var r=this.cv.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2),w=Math.max(2,Math.round(r.width*d)),h=Math.max(2,Math.round(r.height*d));
    if(w!==this.cv.width||h!==this.cv.height){this.cv.width=w;this.cv.height=h;}this.w=w;this.h=h;this.d=d;this.cssw=r.width||1;this.clear=false;};
  View.prototype.draw=function(tp,a){
    if(!this.w)this.fit();var g=this.g,w=this.w,h=this.h,d=this.d;
    if(a<=.003||tp<0){if(!this.clear){g.clearRect(0,0,w,h);this.clear=true;}this.last={vis:0,tp:tp,a:a};return;}
    g.clearRect(0,0,w,h);this.clear=false;
    var P=pos(tp),u=P[0],v=P[1],P2=pos(tp+25),P0=pos(Math.max(0,tp-25)),du=P2[0]-P0[0],dv=P2[1]-P0[1],dl=Math.hypot(du,dv)||1;du/=dl;dv/=dl;
    function X(p){return [p[0]*w,p[1]*h];}
    /* حجم القرص: حقيقي (قطر 7.2 سم)، ويكبر لين 15 بكسل CSS كحد أدنى على الجوال */
    var p1=pr(u-R,v),p2=pr(u+R,v),maj=Math.hypot((p2[0]-p1[0])*this.cssw,(p2[1]-p1[1])*this.cssw*h/w),bo=Math.max(1,Math.min(1.9,PX/Math.max(.5,maj))),r=R*bo;
    function circ(cu_,cv_,rr,k){var o=[],i;for(i=0;i<(k||36);i++){var t=i/(k||36)*6.2831853;o.push(X(pr(cu_+rr*Math.cos(t),cv_+rr*Math.sin(t))));}return o;}
    function poly(o,dy){g.beginPath();for(var i=0;i<o.length;i++){var y=o[i][1]-(dy||0);if(i)g.lineTo(o[i][0],y);else g.moveTo(o[i][0],y);}g.closePath();}
    var c0=X(pr(u,v)),sc=Math.hypot(X(pr(u+1,v))[0]-c0[0],X(pr(u+1,v))[1]-c0[1]),hp=Math.max(2*d,TH*bo*sc*.9);
    g.save();g.globalAlpha=Math.min(1,a);
    var q=Q.map(function(z){return [z[0]/NW*w,z[1]/NH*h];});poly(q);g.clip();
    /* ظل ناعم تحت القرص (طافي: الظل منفصل شوي لتحت) */
    var sh=[[1.45,.07],[1.22,.09],[1.02,.14]];
    for(var i=0;i<sh.length;i++){poly(circ(u+.5,v-1.4,r*sh[i][0],28));g.fillStyle='rgba(12,28,48,'+sh[i][1]+')';g.fill();}
    /* هالة هوا شفافة تحت القرص + خطوط هوا خفيفة خلفه */
    var ph=tp/1000*9,hl=[[2.5,.06],[2.0,.08],[1.6,.1]];
    for(i=0;i<hl.length;i++){poly(circ(u,v,r*hl[i][0]*(1+.04*Math.sin(ph+i)),30));g.fillStyle='rgba(120,196,244,'+hl[i][1]+')';g.fill();}
    poly(circ(u,v,r*(1.85+.12*Math.sin(ph)),34));g.strokeStyle='rgba(70,160,225,.34)';g.lineWidth=Math.max(1,d*.9);g.stroke();
    var perp=[-dv,du];
    for(i=-1;i<=1;i++){var a0=X(pr(u-du*r*1.5+perp[0]*r*.62*i,v-dv*r*1.5+perp[1]*r*.62*i)),a1=X(pr(u-du*r*(3.1+.5*(1+i))+perp[0]*r*.7*i,v-dv*r*(3.1+.5*(1+i))+perp[1]*r*.7*i)),lg=g.createLinearGradient(a0[0],a0[1],a1[0],a1[1]);
      lg.addColorStop(0,'rgba(70,160,225,.32)');lg.addColorStop(1,'rgba(70,160,225,0)');g.strokeStyle=lg;g.lineWidth=Math.max(1,d*.9);g.lineCap='round';g.beginPath();g.moveTo(a0[0],a0[1]);g.lineTo(a1[0],a1[1]);g.stroke();}
    /* جسم القرص: جدار جانبي ثم الوجه العلوي بتدرج ولمعة */
    var base=circ(u,v,r,36),k,bx0=1e9,by0=1e9,bx1=-1e9,by1=-1e9;
    for(k=Math.ceil(hp);k>=1;k--){poly(base,k);g.fillStyle=k>hp*.55?'#B3141E':'#8A0F18';g.fill();}
    var tx0=1e9,tx1=-1e9,ty0=1e9,ty1=-1e9;base.forEach(function(z){tx0=Math.min(tx0,z[0]);tx1=Math.max(tx1,z[0]);ty0=Math.min(ty0,z[1]);ty1=Math.max(ty1,z[1]);});
    var rx=(tx1-tx0)/2,ry=(ty1-ty0)/2,cx=(tx0+tx1)/2,cy=(ty0+ty1)/2-hp;
    var gr=g.createRadialGradient(cx-rx*.3,cy-ry*.45,0,cx,cy,rx*1.05);gr.addColorStop(0,'#FF7077');gr.addColorStop(.42,'#E4252F');gr.addColorStop(1,'#B2121C');
    poly(base,hp);g.fillStyle=gr;g.fill();g.strokeStyle='rgba(90,0,8,.55)';g.lineWidth=Math.max(1,d*.8);g.stroke();
    poly(circ(u,v,r*.68,28),hp);g.strokeStyle='rgba(120,0,12,.3)';g.lineWidth=Math.max(1,d*.7);g.stroke();
    g.beginPath();g.ellipse(cx-rx*.3,cy-ry*.42,rx*.3,ry*.2,-.12,0,6.2832);g.fillStyle='rgba(255,255,255,.58)';g.fill();
    g.restore();
    this.last={vis:1,tp:tp,a:a,u:u,v:v,bo:bo,x:cx/w,y:cy/h,rx:rx/w,ry:ry/h,box:[tx0/w,(ty0-hp)/h,tx1/w,(ty1)/h]};
  };
  var api={Q:Q,NW:NW,NH:NH,L:L,W:W,R:R,pos:pos,pr:pr,View:View,UMIN:UMIN,UMAX:UMAX,VMIN:VMIN,VMAX:VMAX};
  window.__AK_PUCK=api;return api;
})();
var PKH=new PK.View($('#hpk'));PK.hero=PKH;
var PK_IN=700,PK_FADE=250,PK_TAIL=200,PK_RM=1200; /* يظهر بعد ما يتقفل القفل، ويختفي قبل نزول لوح التنس */
function pkHero(k,local){
  var tp=-1,a=0;
  if(k==='hoc'){if(RM){tp=PK_RM;a=1;}else{tp=local-PK_IN;a=Math.min(1,tp/PK_FADE,(DUR.hoc-PK_TAIL-local)/PK_FADE);}}
  PKH.draw(tp,Math.max(0,a));
}
/* حلقة «تك» عند القفلين: مرة وحدة كل ما يرجع القفل */
function tekAt(m,on){var tk=m._tk||(m._tk=$$('.tek',m));if(on){if(!m._tg){m._tg=1;tk.forEach(function(e){e.classList.remove('tkgo');void e.offsetWidth;e.classList.add('tkgo');});}}else{m._tg=0;}}
function ui(k,local){
  var m=MODE[k];
  var li_=lkIdx(k,local/DUR[k]);hx3o.style.opacity=(li_<0||li_>=9.5)?0:Math.max(0,Math.min(1,1-li_/9)); /* عدسة القفل بالبطاقة = نفس حالة قفل الهيرو */
  if(k==='flip'&&local>DUR.flip*.5)m='hoc';
  if(k==='flip_rev'&&local>DUR.flip*.5)m='bil';
  if(k==='board_drop'&&local>DUR.board_drop*.5)m='ten';
  if(k==='board_up'&&local>DUR.board_up*.5)m='hoc';
  if(m!==cur.m){cur.m=m;hmn.textContent=NAME[m];mbtn.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-m')===m?'true':'false');});}
  var still=(k==='bil'||k==='hoc');
  hreal.classList.toggle('off',!still);
  var inH=(k==='hoc');
  hdot.classList.toggle('on',inH&&local>=700);
  hx1.classList.toggle('on',inH&&local>=800);
  hx2.classList.toggle('on',inH&&local>=1300);
  hx3.classList.toggle('on',inH&&local>=500);
  if(inH&&local>=800)lensF(hlens,Math.floor((local-800)/125)%CFG.lens.n);
  pv(hpuck,inH&&(RM||local>=1300));
  pkHero(k,local);
  tekAt(hmedia,inH&&local>=500&&local<1300);
  var tx='';
  if(k==='bil'||(k==='flip_rev'&&local>DUR.flip*.5))tx=T_LOCKED;
  else if(k==='flip'&&local>DUR.flip*.5)tx=T_AFTER;
  else if(inH)tx=local<1300?T_AFTER:T_WIND;
  if(tx!==hfx.textContent)hfx.textContent=tx;
  hmx.textContent=(k==='din'&&local>=500)?'210×110 سم':'';
}
var run=false,raf=0,t0=0,tNow=0,cycles=0,MAXC=2,vis=true,ready=false;
function seg(t){for(var i=STAGES.length-1;i>=0;i--){if(t>=T0[i])return i;}return 0;}
function redraw(){if(ready&&!run&&!routing)frame(tNow);if(sready)sdraw(true);}
function frame(t){tNow=t;var i=seg(t),k=STAGES[i],l=t-T0[i];if((k==='flip'&&l>DUR.flip*.6)||(k!=='bil'&&k!=='flip'))loadCycle();H.stage(k,l/DUR[k]);ui(k,l);}
function loop(now){if(!run)return;var t=now-t0;if(t>=CYC){cycles++;if(cycles>=MAXC){run=false;frame(0);return;}t0=now;t=0;}frame(t);raf=requestAnimationFrame(loop);}
function play(from){if(!ready||run||RM)return;routing=false;run=true;t0=performance.now()-(from||0);raf=requestAnimationFrame(loop);}
function stop(){run=false;cancelAnimationFrame(raf);stopRoute();}
/* زر وضع: انتقال ناعم يمر بالمراحل اللي بين الوضع الحالي والمطلوب (بدل القطع الحاد)، وبعدها تكمل الدورة */
var routing=false,rraf=0;
function stopRoute(){routing=false;cancelAnimationFrame(rraf);}
var ENDM={flip:'hoc',board_drop:'ten',board_up:'hoc',flip_rev:'bil'};
var P_={flip:[1,0,1],hocd:[2,0,0,520],drop:[3,0,1],tenp:[4,0,.12],dinp:[5,0,.16],up:[6,0,1],rev:[7,0,1]};
var ROUTES={bil:{hoc:['flip'],ten:['flip','hocd','drop'],din:['flip','drop','tenp']},
 hoc:{bil:['rev'],ten:['drop'],din:['drop','tenp']},
 ten:{hoc:['dinp','up'],bil:['dinp','up','rev'],din:[]},
 din:{hoc:['up'],bil:['up','rev'],ten:['up','drop']}};
function jump(m){
  var ti=STAGES.indexOf(m),t=T0[ti];
  if(!ready){return;}
  loadCycle();stop();stopRoute();cycles=MAXC-1;H.size();
  if(RM){frame(t+(m==='hoc'?800:(m==='din'?600:(m==='ten'?400:0))));return;}
  var i0=seg(tNow),k0=STAGES[i0],route=[],from=ENDM[k0]||k0;
  if(ENDM[k0]){route.push([i0,Math.max(0,Math.min(1,(tNow-T0[i0])/DUR[k0])),1]);}
  if(from!==m&&ROUTES[from]&&ROUTES[from][m]){ROUTES[from][m].forEach(function(n){route.push(P_[n]);});}
  if(!route.length){play(t);return;}
  load_route(route,ti);
}
function load_route(route,ti){
  var ri=0,rs=performance.now();routing=true;
  function segMs(r){return r[3]||(DUR[STAGES[r[0]]]*Math.abs(r[2]-r[1]));}
  function step(now){
    if(!routing)return;
    var r=route[ri],ms=Math.max(1,segMs(r)),f=(now-rs)/ms;
    if(f>=1){ri++;rs=now;if(ri>=route.length){routing=false;play(T0[ti]);return;}r=route[ri];f=0;ms=Math.max(1,segMs(r));}
    var kk=STAGES[r[0]],u=r[1]+(r[2]-r[1])*f;
    tNow=T0[r[0]]+u*DUR[kk];H.stage(kk,u);ui(kk,u*DUR[kk]);
    rraf=requestAnimationFrame(step);
  }
  rraf=requestAnimationFrame(step);
}
mbtn.forEach(function(b){b.addEventListener('click',function(){jump(b.getAttribute('data-m'));});});
ui('bil',0);
function startHero(){loadAll().then(function(ok){if(!ok)return;ready=true;H.size();
  if(SHOT&&SHOT.indexOf('t')===0){loadCycle().then(function(){frame(+SHOT.slice(1));hcv.classList.add('on');});return;}
  var ST0=Math.max(0,DUR.bil-500);/* بند 60: أول مرة القلبة تبدأ بعد نص ثانية */frame(ST0);hcv.classList.add('on');if(!RM&&vis&&!SHOT)play(ST0);});}
if(document.readyState==='complete')setTimeout(startHero,60);else window.addEventListener('load',function(){setTimeout(startHero,60);});
if(HAS_IO)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(!vis)stop();else if(ready&&!RM&&!SHOT&&cycles<MAXC)play(tNow);},{threshold:.3}).observe($('#hcv'));
document.addEventListener('visibilitychange',function(){if(document.hidden)stop();});
window.addEventListener('resize',function(){if(!ready)return;H.size();if(!run)frame(tNow);S.size();sdraw(true);});
window.__AK_HERO.renderAt=function(ms){stop();return loadCycle().then(function(){frame(ms);return true;});};

/* ================= قسم الأوضاع بالتمرير ================= */
var sc=$('#scroly'),S=new Stage($('#scanvas')),steps=$$('.step',sc),prog=$$('.prog span',sc),sdot=$('#sdot'),slast='',sready=false,sbusy=false;
$('#sdot').style.left=CFG.lensXY.x+'%';$('#sdot').style.top=(CFG.lensXY.y-1.3)+'%';
var SK=['bil','flip','hoc','ten','din'];
var sh={run:0,t:0,t0:0,done:0},spuck=$('#spuck'),smedia=$('#smedia'),sfx=$('#sfx');
/* قرص قسم الأوضاع: حلقة خاصة فيه (rAF) تشتغل بس وخطوة الهوكي فعالة وبعد ما يتقفل القفل */
var SPKV=new PK.View($('#spk')),SPK={want:0,a:0,t:0,raf:0,last:0};
function spkLoop(now){
  SPK.raf=0;var dt=Math.min(64,Math.max(0,now-(SPK.last||now)));SPK.last=now;
  if(RM){SPK.a=SPK.want?1:0;}else if(SPK.want){SPK.t+=dt;SPK.a=Math.min(1,SPK.a+dt/PK_FADE);}else{SPK.a=Math.max(0,SPK.a-dt/150);}
  var nf=1;if(!RM&&steps[3]){var en=innerHeight*(innerWidth>=1024?.72:.86);nf=Math.max(0,Math.min(1,(steps[3].getBoundingClientRect().top-en)/80));}
  SPKV.draw(RM?PK_RM:SPK.t,SPK.a*nf);
  if(RM)return;
  if(SPK.want||SPK.a>0){var r=smedia.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;SPK.raf=requestAnimationFrame(spkLoop);}
}
function spkKick(){if((SPK.want||SPK.a>0)&&!SPK.raf){SPK.last=performance.now();SPK.raf=requestAnimationFrame(spkLoop);}}
function spkSet(on){on=on?1:0;if(on&&!SPK.want)SPK.t=0;SPK.want=on;spkKick();}
PK.scroll=SPKV;PK.scrollState=SPK;
function sstate(){ /* أي خطوة فعالة: تبدأ لما الكرت يدخل من تحت (92% من الشاشة) */
  var vh=innerHeight,enter=vh*(innerWidth>=1024?.72:.86),anchor=vh*(innerWidth>=1024?.5:.62),k=0,e=1,u=0;
  for(var i=0;i<steps.length;i++){var r=steps[i].getBoundingClientRect();if(r.top<=enter){k=i;e=(enter-r.top)/Math.max(1,enter-anchor);u=(enter-r.top)/Math.max(1,r.height*.9);}}
  return {i:k,e:Math.max(0,Math.min(1,e)),u:Math.max(0,Math.min(1,u))};
}
function sdraw(force){
  if(!sready)return;var s=sstate(),k=SK[s.i];
  var p=(k==='flip')?(RM?(s.u<.5?0:1):sm(s.u)):(k==='ten'||k==='din')?(RM?1:s.e):0;
  var key=k+':'+Math.round(p*300);
  if(k==='hoc'&&sh.run)key+=':'+Math.round(sh.t/40);
  if(key===slast&&!force)return;
  if(k==='hoc'&&slast.indexOf('flip')===0&&!sh.run&&!RM){sh.run=1;sh.t=0;sh.t0=performance.now();stickHoc();}
  if(k!=='hoc'){sh.run=0;sh.done=0;}
  slast=key;
  if(k==='bil')S.stage('bil',0);
  else if(k==='flip')S.stage('flip',p,p<.07?Math.round(9*(1-p/.07)):0);
  else if(k==='hoc'){S.stage('hoc',0,sh.run?9*Math.min(1,sh.t/450):-1);}
  else if(k==='ten'){if(CFG.cycleReady&&SEQ.ten&&SEQ.ten.ok){if(p<.6)S.stage('board_drop',p/.6);else S.stage('ten',(p-.6)/.4*.12);}else S.stage('board_drop',p);}
  else S.stage('din',(CFG.cycleReady&&SEQ.din&&SEQ.din.ok)?p*.16:p);
  prog.forEach(function(el){var j=SK.indexOf(el.getAttribute('data-k')),on=j<=s.i;el.classList.toggle('on',on);el.classList.toggle('h',on&&j===2);});
  sdot.classList.toggle('on',k==='hoc'&&!sh.run);
  pv(spuck,k==='hoc'&&!sh.run);
  spkSet(k==='hoc'&&!sh.run);
  tekAt(smedia,k==='hoc'&&sh.done);
  $('#slk').classList.toggle('on',k==='hoc');
  var tx=(k==='bil')?T_LOCKED:(k==='flip')?(p>.5?T_AFTER:''):(k==='hoc')?(sh.run?T_AFTER:T_WIND):'';
  if(tx!==sfx.textContent)sfx.textContent=tx;
}
/* بعد دخول خطوة الهوكي: الذراع يرجع بالوقت (مو بالتمرير) */
function stickHoc(){var n=performance.now()-sh.t0;sh.t=n;if(n>=450){sh.run=0;sh.done=1;sdraw(true);return;}sdraw(true);requestAnimationFrame(stickHoc);}
function sonscroll(){spkKick();if(sbusy)return;sbusy=true;requestAnimationFrame(function(){sbusy=false;sdraw(false);});}
function startS(){loadCycle();loadAll().then(function(ok){if(!ok)return;sready=true;S.size();$('#scanvas').classList.add('on');sdraw(true);window.addEventListener('scroll',sonscroll,{passive:true});});}
if(HAS_IO){var sio=new IntersectionObserver(function(es){if(es[0].isIntersecting){startS();sio.disconnect();}},{rootMargin:'400px 0px'});sio.observe(sc);}else startS();
lensF($('#slens'),10);

/* ================= القفل ================= */
var lk=$('#lk'),lkst=$('#lkst'),lkhp=$('#lkhp'),lbtn=$$('.lsw button'),lstate='closed',ltm=0,ldemo=false;
function lset(s){lstate=s;lk.classList.toggle('open',s==='open');lkst.textContent=s==='open'?'مفتوح':'مقفول';lkhp.textContent=s==='open'?'الذراع مسحوب لبرّا، والوجه جاهز يدور.':'الذراع داخل مكانه، والوجه ثابت.';lbtn.forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-s')===s?'true':'false');});}
lbtn.forEach(function(b){b.addEventListener('click',function(){clearTimeout(ltm);lset(b.getAttribute('data-s'));});});
lk.addEventListener('click',function(){clearTimeout(ltm);lset(lstate==='open'?'closed':'open');});
if(SHOT==='lockopen')lset('open');
else if(!RM&&!SHOT&&HAS_IO){var lio=new IntersectionObserver(function(es){if(es[0].isIntersecting&&!ldemo){ldemo=true;ltm=setTimeout(function(){lset('open');ltm=setTimeout(function(){lset('closed');},1900);},700);lio.disconnect();}},{threshold:.6});lio.observe(lk);}

/* ================= اللي معها: تترتب مرة وحدة ================= */
var kit=$('#kit');
if(!RM&&!SHOT&&HAS_IO){kit.classList.add('pre');var kio=new IntersectionObserver(function(es){if(es[0].isIntersecting){$$('li',kit).forEach(function(li,i){li.style.transitionDelay=(i*70)+'ms';});requestAnimationFrame(function(){kit.classList.remove('pre');});kio.disconnect();}},{threshold:.3});kio.observe(kit);}

/* ================= فيديو القلبة الكامل (يتحمّل بس عند الضغط) ================= */
var vd=$('#vdlg'),vf=$('#vfull');
function vopen(){if(!vf.getAttribute('src'))vf.setAttribute('src','https://cdn.jsdelivr.net/gh/alkasrlwb-hub/alkasser-store-assets@ba5743ba772643a29ba8e20e98820551e67fff6d/lp4in1/v18/img/flip_full.mp4');if(vd.showModal)vd.showModal();else vd.setAttribute('open','');var p=vf.play();if(p&&p.catch)p.catch(function(){});}
function vclose(){vf.pause();if(vd.close)vd.close();else vd.removeAttribute('open');}
$('#vopen').addEventListener('click',vopen);$('#vopen2').addEventListener('click',vopen);$('#vclose').addEventListener('click',vclose);
vd.addEventListener('close',function(){vf.pause();});
vd.addEventListener('click',function(e){if(e.target===vd)vclose();});

/* ================= صفحات الكتالوج: تكبير بسيط ================= */
var cd=$('#cdlg'),ci=$('#cimg');
$$('.cpg button').forEach(function(b){b.addEventListener('click',function(){ci.src=b.getAttribute('data-big');if(cd.showModal)cd.showModal();else cd.setAttribute('open','');});});
function cclose(){if(cd.close)cd.close();else cd.removeAttribute('open');}
$('#cclose').addEventListener('click',cclose);cd.addEventListener('click',function(e){if(e.target===cd)cclose();});

/* ================= شريط الطلب (الجوال) ================= */
var bar=$('#bar'),heroIn=true,endIn=false,bsc=false;
/* الشريط ما يطلع إلا بعد ما تعدي صورة الواجهة، وما يغطي أي صورة طاولة (الواجهة أو مسرح الأوضاع) */
function overlapBar(el){var r=el.getBoundingClientRect(),top=innerHeight-(bar.offsetHeight||80)-8;return r.bottom>top&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;}
function bupd(){
  var past=hcv.parentNode.getBoundingClientRect().bottom<=0;
  var cover=overlapBar($('#smedia'))||overlapBar($('#hcv'));
  bar.classList.toggle('up',past&&!heroIn&&!endIn&&!cover);
}
window.addEventListener('scroll',function(){if(bsc)return;bsc=true;requestAnimationFrame(function(){bsc=false;bupd();});},{passive:true});
window.addEventListener('resize',bupd);
if(HAS_IO){
  new IntersectionObserver(function(es){heroIn=es[0].isIntersecting;bupd();},{threshold:0}).observe($('#heroBuy'));
  var eio=new IntersectionObserver(function(es){es.forEach(function(e){e.target._v=e.isIntersecting;});endIn=!!($('#endsec')._v||$('#foot')._v);bupd();},{threshold:0});
  eio.observe($('#endsec'));eio.observe($('#foot'));
}
bupd();
})();
