(function(){
  var html=document.documentElement;
  var saved=null;try{saved=localStorage.getItem('lang')}catch(e){}
  function setLang(l){html.setAttribute('lang',l);try{localStorage.setItem('lang',l)}catch(e){}
    document.querySelectorAll('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.l===l);b.setAttribute('aria-pressed',b.dataset.l===l)});
    var t=document.querySelector('meta[name=title-'+l+']');if(t)document.title=t.content;}
  setLang(saved==='en'?'en':'fr'); // français par défaut pour tous, anglais au clic : Google lisait le site en anglais (28/12/2026)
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

/* ---------- Journal : data/journal.json, modifiable directement sur GitHub ---------- */
(function(){
  var M=[['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],['January','February','March','April','May','June','July','August','September','October','November','December']];
  function esc(s){return String(s||'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function t(a,b){return '<span lang="fr">'+esc(a)+'</span><span lang="en">'+esc(b||a)+'</span>'}
  function jd(d){var p=String(d).split('-').map(Number),f=M[0][p[1]-1]+' '+p[0],e=M[1][p[1]-1]+' '+p[0];if(p[2]){f=(p[2]===1?'1er':p[2])+' '+f;e=p[2]+' '+e}return '<time datetime="'+esc(d)+'">'+t(f,e)+'</time>'}
  function url(u){return /^(https:\/\/|[\w-]+\.html)/.test(u||'')?esc(u.replace(/^([\w-]+)\.html/,'$1')):'journal'}
  var L=document.querySelectorAll('[data-journal]'),now=document.querySelector('[data-now]');
  if((L.length||now)&&window.fetch)fetch('data/journal.json').then(function(r){return r.ok?r.json():Promise.reject()}).then(function(J){
    J.sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:0});
    L.forEach(function(o){var n=o.dataset.journal==='all'?J.length:+o.dataset.journal;
      o.innerHTML=J.slice(0,n).map(function(e){return '<li>'+jd(e.date)+'<div><h3><a href="'+url(e.lien)+'">'+t(e.fr,e.en)+'</a></h3><p>'+t(e.texte_fr,e.texte_en)+'</p></div></li>'}).join('')});
    if(now&&J[0])now.innerHTML='<a href="'+url(J[0].lien)+'">'+t(J[0].fr,J[0].en)+'</a> '+jd(J[0].date);
  }).catch(function(){});

  /* Vidéos : data/videos.json, modifiable directement sur GitHub */
  var V=document.querySelector('[data-videos]');
  if(V&&window.fetch)fetch('data/videos.json').then(function(r){return r.ok?r.json():Promise.reject()}).then(function(J){
    J.sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:0});
    V.innerHTML=J.filter(function(e){return /^[\w-]{6,20}$/.test(e.video||'')}).map(function(e){return '<li><a href="https://youtu.be/'+e.video+'"><h3>'+t(e.fr,e.en)+'</h3><p>'+t(e.texte_fr,e.texte_en)+'</p><span>'+jd(e.date)+'</span></a></li>'}).join('');
  }).catch(function(){});

  /* Fil du Journal : les nouvelles et les vidéos ajoutées dans data/ s'y placent à leur date */
  var F=document.querySelector('[data-fil]');
  if(F&&window.fetch)Promise.all(['data/journal.json','data/videos.json'].map(function(u){return fetch(u).then(function(r){return r.ok?r.json():Promise.reject()})})).then(function(R){
    var A=R[0].map(function(e){return[e,url(e.lien),'']}).concat(R[1].filter(function(e){return /^[\w-]{6,20}$/.test(e.video||'')}).map(function(e){return[e,'https://youtu.be/'+e.video,'<p class="par">'+t('Vidéo','Video')+'</p>']}));
    F.querySelectorAll('[data-act]').forEach(function(l){l.remove()});
    A.sort(function(a,b){return a[0].date<b[0].date?1:a[0].date>b[0].date?-1:0}).forEach(function(x){var e=x[0],l=document.createElement('li');l.dataset.d=e.date;l.dataset.act='';
      l.innerHTML=jd(e.date)+'<div><h3><a href="'+x[1]+'">'+t(e.fr,e.en)+'</a></h3><p>'+t(e.texte_fr,e.texte_en)+'</p>'+x[2]+'</div>';
      F.insertBefore(l,[].find.call(F.children,function(c){return c.dataset.d<e.date})||null)});
  }).catch(function(){});

  /* Accueil : décisions par filière */
  var oa=document.getElementById('oa');if(!oa)return;
  var EN={'Toutes':'All','Coton':'Cotton','Cajou':'Cashew','Soja':'Soybean','Riz':'Rice','Maïs':'Maize','Ananas':'Pineapple','Karité':'Shea','Élevage':'Livestock','Pêche':'Fisheries'};
  fetch('assets/accueil-obs.json').then(function(r){return r.json()}).then(function(D){
    var f='Toutes',y='2025',ff=oa.querySelector('.oaf'),bb=oa.querySelector('.oab'),dd=oa.querySelector('.oad');
    ff.innerHTML=Object.keys(D).map(function(k){return '<button type="button" data-f="'+esc(k)+'">'+t(k,EN[k])+'</button>'}).join('');
    function draw(){
      var Y=D[f],ys=Object.keys(Y),mx=Math.max.apply(null,ys.map(function(k){return Y[k].n}));
      ff.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===f)});
      bb.innerHTML=ys.map(function(k){return '<button type="button" data-y="'+k+'" aria-pressed="'+(k===y)+'" aria-label="'+k+' : '+Y[k].n+'"><b>'+Y[k].n+'</b><i style="height:'+(Y[k].n/mx*78)+'%"></i><span>'+k+'</span></button>'}).join('');
      var c=Y[y],h='observatoire-base#y0='+y+'&y1='+y+(f==='Toutes'?'':'&f='+encodeURIComponent(f)),n=c.n;
      dd.innerHTML='<h3>'+t(f==='Toutes'?'Toutes les filières, '+y:f+', '+y,f==='Toutes'?'All value chains, '+y:EN[f]+', '+y)+'</h3>'+(n?'<ol>'+c.t.map(function(e){return '<li><a href="observatoire#n='+e[1]+'">'+jd(e[0])+esc(e[2])+'</a></li>'}).join('')+'</ol><a class="lk" href="'+h+'">'+(n===1?t('Voir la décision dans la base','See the decision in the database'):t('Voir les '+n+' décisions','See all '+n+' decisions'))+'</a>':'<p>'+t('Aucune décision relevée cette année-là.','No decision recorded that year.')+'</p>');
    }
    ff.onclick=function(e){var b=e.target.closest('button');if(b){f=b.dataset.f;if(!D[f][y].n)y=Object.keys(D[f]).filter(function(k){return D[f][k].n}).pop();draw()}};
    bb.onclick=function(e){var b=e.target.closest('button');if(b){y=b.dataset.y;draw();bb.querySelector('[data-y="'+y+'"]').focus()}};
    draw();
  }).catch(function(){oa.hidden=true});
})();

/* Réalisations : catégories */
(function(){
  var c=document.querySelector('.cats');if(!c)return;
  var w=document.getElementById('tout'),L=[].slice.call(c.querySelectorAll('a')),S=[].slice.call(w.querySelectorAll('.rcat'));
  function show(k){
    if(!S.some(function(s){return s.id===k}))k='tout';
    L.forEach(function(a){if(a.getAttribute('href')==='#'+k)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current')});
    S.forEach(function(s){s.hidden=k!=='tout'&&s.id!==k});w.classList.toggle('filtre',k!=='tout');
  }
  c.onclick=function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();var k=a.getAttribute('href').slice(1);history.replaceState(null,'',k==='tout'?location.pathname+location.search:'#'+k);show(k)};
  addEventListener('hashchange',function(){show(location.hash.slice(1))});
  show(location.hash.slice(1));
})();
