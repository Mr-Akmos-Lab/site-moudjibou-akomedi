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

/* ---------- E-mail, citations, onglets ---------- */
(function(){
  var ADR='moudjiboua@gmail.com',html=document.documentElement;
  function t(a,b){return '<span lang="fr">'+a+'</span><span lang="en">'+b+'</span>'}
  function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function copy(txt,btn){
    function ok(){if(!btn.dataset.h)btn.dataset.h=btn.innerHTML;btn.innerHTML=t('Copié','Copied');clearTimeout(btn._t);btn._t=setTimeout(function(){btn.innerHTML=btn.dataset.h},1800)}
    function old(){var a=document.createElement('textarea');a.value=txt;a.style.position='fixed';a.style.opacity='0';(btn.closest('dialog')||document.body).appendChild(a);a.select();var r=false;try{r=document.execCommand('copy')}catch(e){}a.remove();if(r)ok()}
    if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(txt).then(ok,old);else old();}
  function open(inner,label){var d=document.createElement('dialog');d.className='dlg';d.setAttribute('aria-label',label);
    d.innerHTML='<button type="button" class="x" aria-label="'+(html.lang==='en'?'Close':'Fermer')+'">×</button>'+inner;
    document.body.appendChild(d);
    d.addEventListener('click',function(e){if(e.target===d||e.target.closest('.x'))d.close()});
    d.addEventListener('close',function(){d.remove()});
    if(d.showModal)d.showModal();else d.setAttribute('open','');return d;}
  // E-mail : beaucoup d'ordinateurs n'ont pas de messagerie par défaut, le lien mailto seul ne fait alors rien.
  function mail(a){var u=new URL(a.href),s=u.searchParams.get('subject')||'';
    if(html.lang==='en'&&a.dataset.subEn)s=a.dataset.subEn;
    var S=encodeURIComponent(s),arrow='<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';
    var g='<a class="btn" target="_blank" rel="noopener" href="https://mail.google.com/mail/?view=cm&fs=1&to='+ADR+'&su='+S+'">'+t('Écrire avec Gmail','Write with Gmail')+arrow+'</a>',
        o='<a class="btn" target="_blank" rel="noopener" href="https://outlook.live.com/mail/0/deeplink/compose?to='+ADR+'&subject='+S+'">'+t('Écrire avec Outlook','Write with Outlook')+arrow+'</a>',
        m='<a class="btn" data-direct href="mailto:'+ADR+(s?'?subject='+S:'')+'">'+t('Ouvrir mon application de messagerie','Open my email app')+arrow+'</a>';
    var tactile=matchMedia('(pointer:coarse)').matches;
    var d=open('<h2>'+t('Écrire à Moudjibou Akomedi','Write to Moudjibou Akomedi')+'</h2><p class="sub">'+(s?t('Objet : ','Subject: ')+esc(s):t('Choisissez la messagerie que vous utilisez.','Choose the email service you use.'))+'</p><div class="adr"><b>'+ADR+'</b><button type="button" class="btn" data-copy-mail>'+t("Copier l’adresse",'Copy the address')+'</button></div><div class="ways">'+(tactile?m+g+o:g+o+m)+'</div>','E-mail');
    return d;}
  var refs=null;
  function getRefs(){if(!refs){var e=document.getElementById('refs');refs=e?JSON.parse(e.textContent):{}}return refs}
  function ris(k){var b=new Blob([getRefs()[k].ris+'\r\n'],{type:'application/x-research-info-systems'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='akomedi_'+k+'.ris';a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},2000)}
  document.addEventListener('click',function(e){
    var el=e.target.closest('a,button');if(!el)return;
    if(el.matches('a[href^="mailto:"]:not([data-direct])')){if(e.ctrlKey||e.metaKey)return;e.preventDefault();mail(el)}
    else if(el.hasAttribute('data-copy-mail'))copy(ADR,el);
    else if(el.hasAttribute('data-copy'))copy(el.parentNode.querySelector('p,pre').textContent,el);
    else if(el.dataset.copyRef){copy(getRefs()[el.dataset.copyRef].bib,el)}
    else if(el.dataset.ris)ris(el.dataset.ris);
    else if(el.dataset.cite){var k=el.dataset.cite,r=getRefs()[k];
      open('<h2>'+t('Citer ce travail','Cite this work')+'</h2><p class="sub">APA</p><div class="ob-citebox"><p>'+esc(r.apa)+'</p><button type="button" class="btn" data-copy>'+t('Copier','Copy')+'</button></div><div class="lks"><button type="button" class="lk" data-copy-ref="'+k+'">'+t('Copier le BibTeX','Copy BibTeX')+'</button><button type="button" class="lk" data-ris="'+k+'">'+t('Fichier RIS pour Zotero ou Mendeley','RIS file for Zotero or Mendeley')+'</button></div>','Citation')}
  });
  // Onglets des pages de publication (chaque partie a son adresse, par exemple #resultats)
  var bar=document.querySelector('.tabs');
  if(bar){html.classList.add('js');
    var tb=[].slice.call(bar.querySelectorAll('[role=tab]'));
    function show(id,scroll){var k=tb.findIndex(function(b){return b.getAttribute('aria-controls')===id});if(k<0)k=0;
      tb.forEach(function(b,i){var on=i===k;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).classList.toggle('on',on)});
      if(scroll){var y=bar.parentNode.getBoundingClientRect().top+scrollY-72;if(scrollY>y)scrollTo(0,y);bar.scrollLeft=Math.max(0,tb[k].offsetLeft-bar.offsetLeft-20)}}
    tb.forEach(function(b,i){b.addEventListener('click',function(){var id=b.getAttribute('aria-controls');history.replaceState(null,'','#'+id);show(id,true)});
      b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();var n=tb[(i+d+tb.length)%tb.length];n.focus();n.click()}})});
    addEventListener('hashchange',function(){show(location.hash.slice(1),true)});
    show(location.hash.slice(1),false);}
})();
