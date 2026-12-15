(function(){
  var html=document.documentElement;
  var saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
  function setLang(l){html.setAttribute('lang',l);try{localStorage.setItem('lang',l)}catch(e){}
    document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.l===l);b.setAttribute('aria-pressed',b.dataset.l===l)});
    var t=document.querySelector('meta[name=title-'+l+']');if(t)document.title=t.content;}
  setLang(saved||((navigator.language||'fr').slice(0,2)==='en'?'en':'fr'));
  document.querySelectorAll('.lang button').forEach(function(b){b.addEventListener('click',function(){setLang(b.dataset.l)})});
  var top=document.querySelector('.top');
  addEventListener('scroll',function(){top&&top.classList.toggle('scrolled',scrollY>8)},{passive:true});
  var bg=document.querySelector('.burger'),nav=document.querySelector('.nav');
  if(bg)bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  // apparition douce
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
    document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});}else document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in')});
  // photo 3D (réglages validés)
  var zone=document.querySelector('.hero'),img=document.querySelector('.photo img');
  if(zone&&img&&!reduce&&matchMedia('(pointer:fine)').matches){
    zone.addEventListener('mousemove',function(e){var r=zone.getBoundingClientRect(),x=((e.clientX-r.left)/r.width-.5)*2,y=((e.clientY-r.top)/r.height-.5)*2;
      img.style.animation='none';
      img.style.transform='perspective(900px) rotateY('+(x*9)+'deg) rotateX('+(-y*4)+'deg) translate3d('+(x*16)+'px,'+(y*6)+'px,0) scale('+(1+Math.abs(x)*.02)+')';
      });
    zone.addEventListener('mouseleave',function(){img.style.transform=''});}
  // chiffres qui montent
  document.querySelectorAll('[data-count]').forEach(function(el){var n=+el.dataset.count,s=el.dataset.suffix||'';
    if(reduce){el.textContent=n+s;return}var t0=performance.now()+300;
    (function f(t){var p=Math.max(0,Math.min(1,(t-t0)/1500));el.textContent=Math.round(n*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)})(t0);});
  // terminal « analyse en cours »
  var term=document.querySelector('.term span.out');
  if(term){var L={fr:['Décisions agricoles du Bénin, 2016-2026 : 412 décisions inventoriées.','Méthodes : ESR, score de propension, logit fractionnaire.','Outils : Stata, R, SPSS, QGIS, NVivo.'],
      en:['Benin agricultural decisions, 2016-2026: 412 decisions catalogued.','Methods: ESR, propensity score matching, fractional logit.','Tools: Stata, R, SPSS, QGIS, NVivo.']};
    var i=0,n=0,p=0;
    if(reduce){term.textContent=L[html.lang][0]}else setInterval(function(){var m=L[html.lang==='en'?'en':'fr'][i];
      if(n<m.length){n++;term.textContent=m.slice(0,n)}else if(++p>45){p=0;n=0;i=(i+1)%3}},50);}
  var y=document.getElementById('year');if(y)y.textContent=new Date().getFullYear();
})();
