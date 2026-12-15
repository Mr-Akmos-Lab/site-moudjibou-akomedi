/* Observatoire des décisions agricoles : explorateur animé (force-graph, canvas). */
(function () {
  var html = document.documentElement;
  var root = document.getElementById('ob-graph');
  if (!root) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var L = function () { return html.lang === 'en' ? 'en' : 'fr'; };
  var T = {
    fr: { cm: 'Conseil des ministres', texte: 'Lois et décrets', hors: 'Hors Conseil', choc: 'Chocs externes', suivi: 'Décisions suivies', filiere: 'Filière', categorie: 'Catégorie',
      play: 'Lire 2016 → 2026', pause: 'Pause', all: 'Toute la période', cat: 'Couleur : catégorie', grp: 'Couleur : groupe', search: 'Chercher une décision, une filière, un décret…',
      linked: 'éléments liés', decisions: 'décisions et textes', perYear: 'Décisions et textes liés, par année', observed: 'Évolution observée', src: 'Source', open: 'Lire la source officielle',
      inferred: 'lien déduit du titre', date: 'Date', category: 'Catégorie', inst: 'Institution', num: 'Numéro', level: 'Niveau de source', figures: 'Chiffres clés', fil: 'Filières',
      group: 'Groupe', status: 'Statut à la fin du mandat', steps: 'Étapes datées', impl: 'Mise en œuvre chiffrée', docEff: 'Effets documentés', proof: 'Niveau de preuve',
      actor: 'Acteur', period: 'Période', effect: 'Effet documenté au Bénin', reaction: 'Réaction béninoise connue', chocs: 'Chocs externes liés', list: 'Décisions et textes liés',
      hint: 'Survolez un point pour voir ses liens. Cliquez sur une filière (disque noir) ou une décision pour ouvrir sa fiche.', start: 'Commencer par une filière',
      reading: 'Comment lire', descr: "L'observatoire présente les décisions et les chiffres côte à côte. Il ne mesure pas l'effet d'une décision.", none: 'Aucun résultat', noStats: 'Pas de série statistique reliée à cette filière.',
      shown: 'affichés', close: 'Fermer', more: 'autres', today: 'à ce jour', dashed: 'Pointillés : lien déduit du titre (la colonne Filière est vide ou générale).', ended: 'en cours' },
    en: { cm: 'Council of Ministers', texte: 'Laws and decrees', hors: 'Outside Council', choc: 'External shocks', suivi: 'Tracked decisions', filiere: 'Value chain', categorie: 'Category',
      play: 'Play 2016 → 2026', pause: 'Pause', all: 'Whole period', cat: 'Colour: category', grp: 'Colour: group', search: 'Search a decision, a value chain, a decree…',
      linked: 'linked items', decisions: 'decisions and texts', perYear: 'Linked decisions and texts, by year', observed: 'Observed change', src: 'Source', open: 'Read the official source',
      inferred: 'link inferred from the title', date: 'Date', category: 'Category', inst: 'Institution', num: 'Number', level: 'Source level', figures: 'Key figures', fil: 'Value chains',
      group: 'Group', status: 'Status at the end of the term', steps: 'Dated steps', impl: 'Implementation in figures', docEff: 'Documented effects', proof: 'Strength of evidence',
      actor: 'Actor', period: 'Period', effect: 'Documented effect in Benin', reaction: 'Known Beninese response', chocs: 'Linked external shocks', list: 'Linked decisions and texts',
      hint: 'Hover a point to see its links. Click a value chain (black disc) or a decision to open its card.', start: 'Start with a value chain',
      reading: 'How to read', descr: 'The observatory sets decisions and figures side by side. It does not measure the effect of a decision.', none: 'No result', noStats: 'No statistical series linked to this value chain.',
      shown: 'shown', close: 'Close', more: 'more', today: 'to date', dashed: 'Dashed: link inferred from the title (the value-chain column is empty or general).', ended: 'ongoing' }
  };
  var t = function (k) { return T[L()][k] || k; };
  var CATC = { 'nominations': '#8A8F98', 'programmes et financements': '#3E5C76', 'cadre institutionnel': '#4A4E8C', 'autre': '#B5A88E', 'prix et subventions': '#C08A2E',
    'élevage et pêche': '#2A7F7A', 'normes et contrôle': '#7A4E7E', 'commerce et exportations': '#6B7F3A', 'sécurité alimentaire et nutrition': '#A0633B', 'foncier': '#5C7A99', 'importations': '#8C5A3C' };
  var CATEN = { 'nominations': 'Appointments', 'programmes et financements': 'Programmes and funding', 'cadre institutionnel': 'Institutional framework', 'autre': 'Other',
    'prix et subventions': 'Prices and subsidies', 'élevage et pêche': 'Livestock and fisheries', 'normes et contrôle': 'Standards and control', 'commerce et exportations': 'Trade and exports',
    'sécurité alimentaire et nutrition': 'Food security and nutrition', 'foncier': 'Land', 'importations': 'Imports' };
  var INK = '#1A1A1A', RED = '#E0402C', SLATE = '#3E5C76', SHOCK = '#9A6A1F';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var fmt = function (v) { return v == null ? '–' : (Math.abs(v) >= 100 ? Math.round(v) : Math.round(v * 10) / 10).toLocaleString(L() === 'en' ? 'en-GB' : 'fr-FR'); };
  var catLabel = function (c) { return L() === 'en' ? (CATEN[c] || c) : c.charAt(0).toUpperCase() + c.slice(1); };
  function grpColor(g) { var h = (g * 137.508 + 200) % 360; return 'hsl(' + h.toFixed(0) + ',38%,' + (g % 2 ? 40 : 50) + '%)'; }
  function when(s) { if (!s) return null; var m = String(s).match(/^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/); if (!m) return null; return +m[1] + ((+(m[2] || 1)) - 1) / 12 + ((+(m[3] || 1)) - 1) / 365; }

  var D, nodes, links, hubs = [], groupsById = {}, state = { T: 2026.6, mode: 'cat', types: { cm: 1, texte: 1, hors: 1, choc: 1, suivi: 1 }, hover: null, sel: null, focusCat: null, focusGrp: null, playing: false, view: '2d' };
  var nb = {};
  var DOC = { cm: 1, texte: 1, hors: 1, choc: 1, suivi: 1 };

  fetch('assets/obs-data.json').then(function (r) { return r.json(); }).then(init).catch(function () {
    root.innerHTML = '<p class="ob-err">' + (L() === 'en' ? 'The observatory data could not be loaded.' : "Les données de l'observatoire n'ont pas pu être chargées.") + '</p>';
  });

  function init(data) {
    D = data;
    D.groups.forEach(function (g) { groupsById[g.id] = g; });
    nodes = D.nodes.map(function (n, i) {
      n.id = i; n.hub = !DOC[n.k];
      n.t0 = n.hub ? 2015 : (when(n.k === 'choc' ? n.db : n.d) || 2016.3);
      nb[i] = [];
      return n;
    });
    links = D.links.map(function (a) { var l = { source: a[0], target: a[1], rel: a[2], inf: a[3] }; nb[a[0]].push(l); nb[a[1]].push(l); return l; });
    nodes.forEach(function (n) { if (n.hub) { hubs.push(n); n.times = nb[n.id].map(function (l) { return nodes[l.source.id != null ? l.source.id : l.source].t0; }).sort(); } });
    counters(); buildUI(); buildGraph(); groupsSection(); chrono(); defaultPanel();
    new MutationObserver(function () { buildUI(true); if (state.sel != null) showNode(nodes[state.sel]); else defaultPanel(); groupsSection(); chrono(); }).observe(html, { attributes: true, attributeFilter: ['lang'] });
  }

  function counters() {
    var c = D.meta.counts, map = { 'ob-n-cm': c.cm, 'ob-n-texte': c.texte, 'ob-n-hors': c.hors, 'ob-n-choc': c.choc, 'ob-n-fil': c.filiere };
    Object.keys(map).forEach(function (k) { var e = document.getElementById(k); if (e) { e.setAttribute('data-count', map[k]); e.textContent = reduce ? map[k] : '0'; } });
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; io.unobserve(e.target); var el = e.target, to = +el.getAttribute('data-count'), t0 = performance.now();
      (function step(now) { var p = Math.min(1, (now - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(t0); }); }, { threshold: .4 });
    if (!reduce) document.querySelectorAll('[data-count]').forEach(function (e) { if (e.id && e.id.indexOf('ob-n-') === 0) io.observe(e); });
  }

  /* ---------- barre d'outils, frise, légende ---------- */
  var years = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
  function buildUI(again) {
    var bar = document.getElementById('ob-types');
    bar.innerHTML = Object.keys(state.types).map(function (k) {
      var n = nodes.filter(function (x) { return x.k === k; }).length;
      return '<button type="button" class="ob-chip' + (state.types[k] ? ' on' : '') + '" data-k="' + k + '"><i class="sh sh-' + k + '"></i>' + t(k) + ' <b>' + n + '</b></button>';
    }).join('');
    bar.querySelectorAll('button').forEach(function (b) { b.onclick = function () { state.types[b.dataset.k] = state.types[b.dataset.k] ? 0 : 1; b.classList.toggle('on'); vis3(); }; });
    var seg = document.getElementById('ob-color');
    seg.innerHTML = '<button type="button" data-m="cat"' + (state.mode === 'cat' ? ' class="on"' : '') + '>' + t('cat') + '</button><button type="button" data-m="grp"' + (state.mode === 'grp' ? ' class="on"' : '') + '>' + t('grp') + '</button>';
    seg.querySelectorAll('button').forEach(function (b) { b.onclick = function () { setMode(b.dataset.m); }; });
    var vw = document.getElementById('ob-view');
    vw.innerHTML = '<button type="button" data-v="2d"' + (state.view === '2d' ? ' class="on"' : '') + '>2D</button><button type="button" data-v="3d"' + (state.view === '3d' ? ' class="on"' : '') + '>3D</button>';
    vw.querySelectorAll('button').forEach(function (b) { b.onclick = function () { setView(b.dataset.v); }; });
    var s = document.getElementById('ob-search'); s.placeholder = t('search');
    document.getElementById('ob-play').innerHTML = state.playing ? '<span class="ic">❚❚</span>' + t('pause') : '<span class="ic">▶</span>' + t('play');
    legend();
    if (again) return;
    // frise : histogramme des décisions et textes par année
    var cnt = years.map(function (y) { return nodes.filter(function (n) { return (n.k === 'cm' || n.k === 'texte' || n.k === 'hors') && Math.floor(n.t0) === y; }).length; });
    var mx = Math.max.apply(null, cnt);
    document.getElementById('ob-hist').innerHTML = cnt.map(function (c, i) {
      return '<div class="hb" data-y="' + years[i] + '"><i style="height:' + (8 + 92 * c / mx).toFixed(1) + '%"></i><span>' + years[i] + '</span><em>' + c + '</em></div>';
    }).join('');
    var range = document.getElementById('ob-range');
    range.oninput = function () { stop(); setT(+range.value); };
    document.getElementById('ob-play').onclick = function () { state.playing ? stop() : play(); };
    document.getElementById('ob-allp').onclick = function () { stop(); setT(2026.6); };
    s.oninput = function () { searchList(s.value); };
    s.onkeydown = function (e) { if (e.key === 'Enter') { var f = document.querySelector('#ob-results button'); if (f) f.click(); } if (e.key === 'Escape') { s.value = ''; searchList(''); } };
    document.addEventListener('click', function (e) { if (!e.target.closest('.ob-search')) document.getElementById('ob-results').innerHTML = ''; });
    setT(2026.6, true);
  }
  function legend() {
    var el = document.getElementById('ob-legend'), items;
    if (state.mode === 'cat') items = Object.keys(CATC).map(function (c) { return '<button type="button" data-c="' + c + '"' + (state.focusCat === c ? ' class="on"' : '') + '><i style="background:' + CATC[c] + '"></i>' + catLabel(c) + '</button>'; });
    else items = D.groups.slice(0, 24).map(function (g) { return '<button type="button" data-g="' + g.id + '"' + (state.focusGrp === g.id ? ' class="on"' : '') + '><i style="background:' + grpColor(g.id) + '"></i>' + g[L()] + '</button>'; });
    el.innerHTML = items.join('') + '<p>' + t('dashed') + '</p>';
    el.querySelectorAll('button').forEach(function (b) { b.onclick = function () {
      if (b.dataset.c) { state.focusCat = state.focusCat === b.dataset.c ? null : b.dataset.c; }
      else { var g = +b.dataset.g; state.focusGrp = state.focusGrp === g ? null : g; }
      legend(); refresh3(); }; });
  }
  function setMode(m) { state.mode = m; state.focusCat = null; state.focusGrp = null; buildUI(true); refresh3(); }
  function setT(v, silent) {
    var prev = state.T; state.T = v;
    document.getElementById('ob-range').value = v;
    var full = v >= 2026.5;
    document.getElementById('ob-year').textContent = full ? '2016 – 2026' : Math.floor(v);
    var n = nodes.filter(function (x) { return !x.hub && x.t0 <= v; }).length;
    document.getElementById('ob-count').innerHTML = '<b>' + n + '</b> ' + t('decisions') + ' ' + (full ? '' : t('today'));
    document.querySelectorAll('#ob-hist .hb').forEach(function (b) { b.classList.toggle('on', +b.dataset.y <= v); b.classList.toggle('cur', Math.floor(v) === +b.dataset.y && !full); });
    if (G3 && state.view === '3d') { var q = Math.floor(v * 6); if (q !== lastQ) { lastQ = q; vis3(); } }
    if (!silent && G && v > prev && v - prev < .5) links.forEach(function (l) { var s = l.source; if (s.t0 > prev && s.t0 <= v && visible(s)) { if (state.view === '3d') { if (G3 && l.l3) G3.emitParticle(l.l3); } else G.emitParticle(l); s.born = performance.now(); } });
  }
  var raf = null, last = 0;
  function play() {
    state.playing = true; buildUI(true);
    if (state.T >= 2026.5) setT(2016.25);
    last = performance.now();
    (function loop(now) { if (!state.playing) return; var dt = Math.min(64, now - last); last = now; var v = state.T + dt / 1000 * 0.75; if (v >= 2026.6) { setT(2026.6); stop(); return; } setT(v); raf = requestAnimationFrame(loop); })(last);
  }
  function stop() { state.playing = false; if (raf) cancelAnimationFrame(raf); buildUI(true); }

  function searchList(q) {
    var box = document.getElementById('ob-results'); q = norm(q);
    if (q.length < 2) { box.innerHTML = ''; return; }
    var res = nodes.filter(function (n) { return norm(n.l + ' ' + (n.no || '')).indexOf(q) >= 0; }).sort(function (a, b) { return (b.hub - a.hub) || (b.dg - a.dg); }).slice(0, 9);
    box.innerHTML = res.length ? res.map(function (n) { return '<button type="button" data-i="' + n.id + '"><i class="sh sh-' + n.k + '"></i><span>' + esc(n.l.length > 90 ? n.l.slice(0, 88) + '…' : n.l) + '</span><em>' + (n.d ? n.d.slice(0, 4) : t(n.k)) + '</em></button>'; }).join('') : '<p>' + t('none') + '</p>';
    box.querySelectorAll('button').forEach(function (b) { b.onclick = function () { box.innerHTML = ''; focus(nodes[+b.dataset.i]); }; });
  }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  /* ---------- graphe ---------- */
  var G;
  function visible(n) { return n.hub || (state.types[n.k] && n.t0 <= state.T); }
  function colorOf(n) { if (state.mode === 'grp') return grpColor(n.g); if (n.k === 'choc') return SHOCK; return CATC[n.c] || (n.k === 'categorie' ? CATC[n.l.toLowerCase()] : null) || '#8A8F98'; }
  function lit(n) {
    if (state.focusCat) { if (n.k === 'categorie') return n.l.toLowerCase() === state.focusCat; return n.c === state.focusCat || (n.hub && nb[n.id].some(function (l) { return l.source.c === state.focusCat; })); }
    if (state.focusGrp != null) return n.g === state.focusGrp;
    var f = state.hover != null ? state.hover : state.sel; if (f == null) return true;
    if (n.id === f) return true; return nb[f].some(function (l) { return l.source.id === n.id || l.target.id === n.id; });
  }
  function hubR(n) { var lo = 0, hi = n.times.length; while (lo < hi) { var m = (lo + hi) >> 1; if (n.times[m] <= state.T) lo = m + 1; else hi = m; } return (n.k === 'filiere' ? 5 : 4) + Math.sqrt(lo) * (n.k === 'filiere' ? 1.55 : 1.05); }
  function buildGraph() {
    var el = root;
    G = ForceGraph()(el).backgroundColor('rgba(0,0,0,0)').width(el.clientWidth).height(el.clientHeight)
      .graphData({ nodes: nodes, links: links }).nodeId('id').nodeLabel(null).autoPauseRedraw(false).enableNodeDrag(false)
      .minZoom(.4).maxZoom(14).warmupTicks(reduce ? 400 : 320).cooldownTicks(reduce ? 0 : 80)
      .d3VelocityDecay(.35)
      .linkVisibility(function (l) { return visible(l.source) && visible(l.target); })
      .linkColor(function (l) { var on = lit(l.source) && lit(l.target) && (state.hover != null || state.sel != null || state.focusCat || state.focusGrp != null); return on ? 'rgba(224,64,44,.55)' : (anyFocus() ? 'rgba(26,26,26,.03)' : 'rgba(26,26,26,.07)'); })
      .linkWidth(function (l) { return lit(l.source) && lit(l.target) && anyFocus() ? 1.1 : .5; })
      .linkLineDash(function (l) { return l.inf ? [2, 2] : null; })
      .linkDirectionalParticleWidth(2.2).linkDirectionalParticleSpeed(.012).linkDirectionalParticleColor(function () { return RED; })
      .nodeCanvasObject(draw).nodePointerAreaPaint(function (n, c, ctx) { if (!visible(n)) return; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(n.x, n.y, (n.hub ? hubR(n) : 4) + 1.5, 0, 6.3); ctx.fill(); })
      .onNodeHover(function (n) { state.hover = n ? n.id : null; el.style.cursor = n ? 'pointer' : 'grab'; tip(n); })
      .onNodeClick(function (n) { focus(n, true); })
      .onBackgroundClick(function () { state.sel = null; state.focusCat = null; state.focusGrp = null; legend(); defaultPanel(); refresh3(); });
    G.d3Force('charge').strength(function (n) { return n.hub ? -420 : -16; }).distanceMax(420);
    G.d3Force('link').distance(function (l) { var hasF = nb[l.source.id].some(function (x) { return x.target.k === 'filiere'; }); return l.target.k === 'categorie' ? (hasF ? 90 : 22) : 18 + 4 * Math.sqrt(nb[l.target.id].length); })
      .strength(function (l) { var hasF = nb[l.source.id].some(function (x) { return x.target.k === 'filiere'; }); if (l.target.k === 'categorie') return hasF ? .03 : .9; var nf = nb[l.source.id].filter(function (x) { return x.target.k === 'filiere'; }).length; return .9 / nf; });
    G.onEngineStop(function () { if (!G._fit) { G._fit = 1; G.zoomToFit(reduce ? 0 : 900, 40); } });
    setTimeout(function () { if (!G._fit) { G._fit = 1; G.zoomToFit(reduce ? 0 : 900, 40); } }, 2600);
    window.addEventListener('resize', function () { G.width(el.clientWidth).height(el.clientHeight); });
    function dolly(f) { var c = G3.cameraPosition(); G3.cameraPosition({ x: c.x * f, y: c.y * f, z: c.z * f }, null, 400); }
    document.getElementById('ob-zin').onclick = function () { if (state.view === '3d') dolly(.7); else G.zoom(G.zoom() * 1.5, 300); };
    document.getElementById('ob-zout').onclick = function () { if (state.view === '3d') dolly(1.4); else G.zoom(G.zoom() / 1.5, 300); };
    document.getElementById('ob-zfit').onclick = function () { if (state.view === '3d') G3.zoomToFit(600, 30); else G.zoomToFit(600, 40); };
    if (!reduce) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); setTimeout(play, 900); } }, { threshold: .45 }); io.observe(el); }
  }
  function anyFocus() { return state.hover != null || state.sel != null || state.focusCat || state.focusGrp != null; }
  function draw(n, ctx, k) {
    if (!visible(n)) return;
    var on = lit(n), a = on ? 1 : .1, col = colorOf(n), now = performance.now();
    var age = n.hub ? 1 : Math.min(1, (state.T - n.t0) / .35);
    var pop = n.born ? Math.max(0, 1 - (now - n.born) / 900) : 0;
    ctx.globalAlpha = a * (n.hub ? 1 : .35 + .65 * age);
    if (pop > 0 && on) { ctx.strokeStyle = RED; ctx.lineWidth = 1 / k * 1.2; ctx.globalAlpha = pop * .7; ctx.beginPath(); ctx.arc(n.x, n.y, 3 + (1 - pop) * 14, 0, 6.3); ctx.stroke(); ctx.globalAlpha = a; }
    var sel = state.sel === n.id;
    if (n.k === 'filiere') {
      var r = hubR(n);
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 6.3); ctx.fill();
      ctx.lineWidth = 1.6 / k; ctx.strokeStyle = sel ? RED : '#fff'; ctx.stroke();
      label(n, ctx, k, r, 600, INK, 12.5);
    } else if (n.k === 'categorie') {
      var s = hubR(n); ctx.fillStyle = '#fff'; ctx.strokeStyle = sel ? RED : col; ctx.lineWidth = 2.2 / k;
      ctx.beginPath(); ctx.rect(n.x - s, n.y - s, 2 * s, 2 * s); ctx.fill(); ctx.stroke();
      label(n, ctx, k, s, 500, SLATE, 11);
    } else {
      var rr = (n.k === 'suivi' ? 3.8 : n.k === 'choc' ? 4.6 : 3) * (1 + pop * .8);
      ctx.fillStyle = col; ctx.strokeStyle = col; ctx.beginPath();
      if (n.k === 'texte') { ctx.rect(n.x - rr * .85, n.y - rr * .85, rr * 1.7, rr * 1.7); ctx.fill(); }
      else if (n.k === 'hors') { ctx.moveTo(n.x, n.y - rr * 1.1); ctx.lineTo(n.x + rr, n.y + rr * .8); ctx.lineTo(n.x - rr, n.y + rr * .8); ctx.closePath(); ctx.fill(); }
      else if (n.k === 'choc') { ctx.moveTo(n.x, n.y - rr); ctx.lineTo(n.x + rr, n.y); ctx.lineTo(n.x, n.y + rr); ctx.lineTo(n.x - rr, n.y); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 1.6 / k; ctx.stroke(); }
      else if (n.k === 'suivi') { ctx.arc(n.x, n.y, rr, 0, 6.3); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 1.8 / k; ctx.stroke(); }
      else { ctx.arc(n.x, n.y, rr, 0, 6.3); ctx.fill(); }
      if (sel) { ctx.strokeStyle = RED; ctx.lineWidth = 2 / k; ctx.beginPath(); ctx.arc(n.x, n.y, rr + 3, 0, 6.3); ctx.stroke(); }
      if ((sel || state.hover === n.id) || (k > 5 && on && anyFocus())) label(n, ctx, k, rr, 500, INK, 10.5, 46);
    }
    ctx.globalAlpha = 1;
  }
  function label(n, ctx, k, r, w, c, px, cut) {
    var fs = px / k, txt = cut && n.l.length > cut ? n.l.slice(0, cut - 1) + '…' : n.l;
    if (n.k === 'categorie') txt = catLabel(n.l.toLowerCase());
    ctx.font = w + ' ' + fs + "px 'IBM Plex Sans',system-ui,sans-serif"; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.lineWidth = 3 / k; ctx.strokeStyle = 'rgba(255,255,255,.92)'; ctx.strokeText(txt, n.x, n.y + r + 2 / k); ctx.fillStyle = c; ctx.fillText(txt, n.x, n.y + r + 2 / k);
  }
  var tipEl = document.getElementById('ob-tip');
  function tip(n) {
    if (!n || !visible(n)) { tipEl.hidden = true; return; }
    tipEl.hidden = false;
    var deg = nb[n.id].filter(function (l) { return visible(l.source) && visible(l.target); }).length;
    tipEl.innerHTML = '<span class="k"><i class="sh sh-' + n.k + '"></i>' + t(n.k) + (n.d ? ' · ' + n.d : '') + '</span><b>' + esc(n.k === 'categorie' ? catLabel(n.l.toLowerCase()) : n.l) + '</b>' + (n.hub ? '<span class="k">' + deg + ' ' + t('linked') + '</span>' : '');
  }
  root.addEventListener('mousemove', function (e) { var b = root.getBoundingClientRect(); tipEl.style.left = Math.min(b.width - 300, e.clientX - b.left + 14) + 'px'; tipEl.style.top = (e.clientY - b.top + 14) + 'px'; });

  function focus(n, fromClick) {
    if (!n) return; state.sel = n.id; state.focusCat = null; state.focusGrp = null; legend();
    if (!visible(n)) { if (!state.types[n.k] && DOC[n.k]) { state.types[n.k] = 1; buildUI(true); } setT(2026.6); }
    if (state.view === '3d' && G3) { var o = n.n3; if (o && o.x != null) { var dd = n.hub ? 220 : 120, r = 1 + dd / Math.max(1, Math.hypot(o.x, o.y, o.z)); G3.controls().autoRotate = false; G3.cameraPosition({ x: o.x * r, y: o.y * r, z: o.z * r }, o, 900); } refresh3(); }
    else { if (!fromClick || window.innerWidth < 900) G.centerAt(n.x, n.y, 700); if (!fromClick) G.zoom(n.hub ? 2.4 : 4, 800); }
    showNode(n);
  }

  /* ---------- vue 3D ---------- */
  var G3 = null, lastQ = -1, g3el = document.getElementById('ob-graph3'), labEl = document.getElementById('ob-labels'), labs = [], hov3 = null;
  function setView(v) {
    if (v === state.view) return; state.view = v; buildUI(true);
    root.hidden = v === '3d'; g3el.hidden = v !== '3d'; tipEl.hidden = true;
    if (v === '3d') { if (G) G.pauseAnimation(); if (!G3) load3(); else { G3.width(g3el.clientWidth).height(g3el.clientHeight); G3.resumeAnimation(); vis3(); labLoop(); } }
    else { labEl.innerHTML = ''; labs = []; if (G3) G3.pauseAnimation(); if (G) G.resumeAnimation(); }
  }
  function load3() {
    g3el.innerHTML = '<p class="ob-err">' + (L() === 'en' ? 'Loading the 3D view…' : 'Chargement de la vue 3D…') + '</p>';
    var sc = document.createElement('script'); sc.src = 'assets/3d-force-graph.min.js'; sc.onload = build3;
    sc.onerror = function () { g3el.innerHTML = '<p class="ob-err">' + (L() === 'en' ? 'The 3D view could not be loaded.' : "La vue 3D n'a pas pu être chargée.") + '</p>'; };
    document.head.appendChild(sc);
  }
  function col3(n) { if (!lit(n)) return '#E2E2DC'; if (state.sel === n.id) return RED; if (n.k === 'filiere') return INK; if (n.k === 'choc') return SHOCK; return colorOf(n); }
  function size3(n) { if (n.k === 'filiere') return 6 + n.dg * .55; if (n.k === 'categorie') return 3 + n.dg * .2; return n.k === 'choc' ? 2.6 : n.k === 'suivi' ? 1.8 : 1; }
  function build3() {
    g3el.innerHTML = '';
    var n3 = nodes.map(function (n) { var o = { id: n.id, ref: n }; n.n3 = o; return o; });
    var l3 = links.map(function (l) { var o = { source: l.source.id, target: l.target.id, ref: l }; l.l3 = o; return o; });
    G3 = ForceGraph3D({ controlType: 'orbit' })(g3el).backgroundColor('#FCFCFA').showNavInfo(false).width(g3el.clientWidth).height(g3el.clientHeight)
      .graphData({ nodes: n3, links: l3 }).nodeLabel(null).nodeRelSize(2.6).nodeResolution(16).nodeOpacity(.95)
      .nodeVal(function (o) { return size3(o.ref); })
      .linkDirectionalParticleWidth(1.8).linkDirectionalParticleSpeed(.012).linkDirectionalParticleColor(function () { return RED; })
      .linkOpacity(.35).warmupTicks(reduce ? 200 : 140).cooldownTicks(reduce ? 0 : 120)
      .onNodeHover(function (o) { hov3 = o; state.hover = o ? o.id : null; g3el.style.cursor = o ? 'pointer' : 'grab'; tip(o && o.ref); refresh3(); })
      .onNodeClick(function (o) { focus(o.ref, true); })
      .onBackgroundClick(function () { state.sel = null; state.focusCat = null; state.focusGrp = null; legend(); defaultPanel(); refresh3(); });
    G3.d3Force('charge').strength(function (o) { return o.ref.hub ? -260 : -10; });
    G3.d3Force('link').distance(function (l) { return l.ref.target.k === 'categorie' ? 60 : 26; });
    var c = G3.controls(); c.autoRotate = !reduce; c.autoRotateSpeed = .55; c.addEventListener('start', function () { c.autoRotate = false; });
    G3.onEngineStop(function () { if (!G3._fit) { G3._fit = 1; G3.zoomToFit(reduce ? 0 : 900, 20); } });
    window.addEventListener('resize', function () { if (state.view === '3d') G3.width(g3el.clientWidth).height(g3el.clientHeight); });
    vis3(); labLoop();
  }
  function refresh3() {
    if (!G3) return;
    var foc = anyFocus();
    G3.nodeColor(function (o) { return col3(o.ref); })
      .linkColor(function (l) { return foc && lit(l.ref.source) && lit(l.ref.target) ? RED : '#B9B9B2'; })
      .linkWidth(function (l) { return foc && lit(l.ref.source) && lit(l.ref.target) ? .9 : 0; })
      .linkVisibility(function (l) { return visible(l.ref.source) && visible(l.ref.target) && (!foc || (lit(l.ref.source) && lit(l.ref.target))); });
  }
  function vis3() {
    if (!G3) return;
    G3.nodeVisibility(function (o) { return visible(o.ref); });
    refresh3();
  }
  function labLoop() {
    if (!G3 || state.view !== '3d') return;
    if (!labs.length) { labEl.innerHTML = ''; hubs.forEach(function (h) { var d = document.createElement('span'); d.className = 'lab3 ' + h.k; labEl.appendChild(d); labs.push([h, d]); }); }
    labs.forEach(function (p) {
      var h = p[0], d = p[1], o = h.n3; if (o.x == null) return;
      var txt = h.k === 'categorie' ? catLabel(h.l.toLowerCase()) : h.l; if (d.textContent !== txt) d.textContent = txt;
      var sc = G3.graph2ScreenCoords(o.x, o.y, o.z);
      d.style.transform = 'translate(' + sc.x.toFixed(1) + 'px,' + sc.y.toFixed(1) + 'px) translate(-50%,10px)';
      d.style.opacity = lit(h) ? 1 : .18;
    });
    requestAnimationFrame(labLoop);
  }
  document.getElementById('ob-graph3').addEventListener('mousemove', function (e) { var b = this.getBoundingClientRect(); tipEl.style.left = Math.min(b.width - 300, e.clientX - b.left + 14) + 'px'; tipEl.style.top = (e.clientY - b.top + 14) + 'px'; });

  /* ---------- fiche ---------- */
  var panel = document.getElementById('ob-panel');
  function defaultPanel() {
    var top = hubs.filter(function (h) { return h.k === 'filiere'; }).sort(function (a, b) { return b.dg - a.dg; }).slice(0, 12);
    panel.innerHTML = '<div class="ob-p"><span class="kick">' + t('reading') + '</span><p class="lead2">' + t('descr') + '</p><p class="mut">' + t('hint') + '</p>' +
      '<ul class="ob-keys"><li><i class="sh sh-filiere"></i>' + t('filiere') + '</li><li><i class="sh sh-categorie"></i>' + t('categorie') + '</li><li><i class="sh sh-cm"></i>' + t('cm') + '</li><li><i class="sh sh-texte"></i>' + t('texte') + '</li><li><i class="sh sh-hors"></i>' + t('hors') + '</li><li><i class="sh sh-choc"></i>' + t('choc') + '</li><li><i class="sh sh-suivi"></i>' + t('suivi') + '</li></ul>' +
      '<span class="kick">' + t('start') + '</span><div class="ob-pills">' + top.map(function (h) { return '<button type="button" data-i="' + h.id + '">' + esc(h.l) + ' <b>' + h.dg + '</b></button>'; }).join('') + '</div></div>';
    pills();
  }
  function pills() { panel.querySelectorAll('[data-i]').forEach(function (b) { b.onclick = function () { focus(nodes[+b.dataset.i]); }; }); }
  function row(k, v) { return v ? '<dt>' + t(k) + '</dt><dd>' + esc(v) + '</dd>' : ''; }
  function showNode(n) {
    var h = '<div class="ob-p"><button type="button" class="ob-x" aria-label="' + t('close') + '">×</button>';
    if (n.hub) h += hubCard(n); else h += docCard(n);
    panel.innerHTML = h + '</div>';
    panel.querySelector('.ob-x').onclick = function () { state.sel = null; defaultPanel(); refresh3(); };
    pills(); panel.scrollTop = 0;
    if (window.innerWidth < 900) panel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  function docCard(n) {
    var g = groupsById[n.g];
    var h = '<span class="kick"><i class="sh sh-' + n.k + '"></i>' + t(n.k) + (n.d ? ' · ' + n.d : n.db ? ' · ' + n.db + (n.fn ? ' → ' + n.fn : '') : '') + '</span><h3>' + esc(n.l) + '</h3>';
    if (n.st) h += '<p class="ob-status">' + esc(n.st) + '</p>';
    h += '<dl class="ob-meta">' + (n.c ? '<dt>' + t('category') + '</dt><dd><i class="dot" style="background:' + (CATC[n.c] || '#999') + '"></i>' + esc(catLabel(n.c)) + '</dd>' : '') + row('inst', n['in']) + row('num', n.no) + row('actor', n.ac) + row('level', n.nv) +
      (g ? '<dt>' + t('group') + '</dt><dd><i class="dot" style="background:' + grpColor(g.id) + '"></i>' + esc(g[L()]) + '</dd>' : '') + '</dl>';
    if (n.r) h += '<p class="ob-txt">' + esc(n.r) + '</p>';
    if (n.ch) h += '<div class="ob-box"><span class="kick">' + t('figures') + '</span><p>' + esc(n.ch) + '</p></div>';
    if (n.ef) h += '<div class="ob-box"><span class="kick">' + t('effect') + '</span><p>' + esc(n.ef) + '</p></div>';
    if (n.re) h += '<div class="ob-box"><span class="kick">' + t('reaction') + '</span><p>' + esc(n.re) + '</p></div>';
    if (n.et) h += '<div class="ob-box"><span class="kick">' + t('steps') + '</span><p>' + esc(n.et) + '</p></div>';
    if (n.mo) h += '<div class="ob-box"><span class="kick">' + t('impl') + '</span><p>' + esc(n.mo) + '</p></div>';
    if (n.es) h += '<div class="ob-box"><span class="kick">' + t('docEff') + '</span><p>' + esc(n.es) + '</p></div>';
    var fl = nb[n.id].filter(function (l) { return l.source.id === n.id && l.target.k === 'filiere'; });
    if (fl.length) h += '<span class="kick">' + t('fil') + '</span><div class="ob-pills">' + fl.map(function (l) { return '<button type="button" data-i="' + l.target.id + '"' + (l.inf ? ' class="inf" title="' + t('inferred') + '"' : '') + '>' + esc(l.target.l) + '</button>'; }).join('') + '</div>' + (fl.some(function (l) { return l.inf; }) ? '<p class="mut sm">' + t('dashed') + '</p>' : '');
    if (n.s) { var u = String(n.s).match(/https?:\/\/\S+/); h += u ? '<a class="ob-src" href="' + esc(u[0].replace(/[;,.)]+$/, '')) + '" target="_blank" rel="noopener">' + t('open') + ' ↗</a>' : '<p class="mut sm">' + t('src') + ' : ' + esc(n.s) + '</p>'; }
    return h;
  }
  function hubCard(n) {
    var ls = nb[n.id].map(function (l) { return l.source; }).filter(function (d) { return d.t0 <= state.T; });
    var docs = ls.filter(function (d) { return d.k === 'cm' || d.k === 'texte' || d.k === 'hors'; }).sort(function (a, b) { return b.t0 - a.t0; });
    var chocs = ls.filter(function (d) { return d.k === 'choc'; }), suivis = ls.filter(function (d) { return d.k === 'suivi'; });
    var title = n.k === 'categorie' ? catLabel(n.l.toLowerCase()) : n.l;
    var h = '<span class="kick"><i class="sh sh-' + n.k + '"></i>' + t(n.k) + '</span><h3 class="big">' + esc(title) + '</h3>';
    var byType = {}; docs.forEach(function (d) { byType[d.k] = (byType[d.k] || 0) + 1; });
    h += '<div class="ob-kpis">' + ['cm', 'texte', 'hors'].map(function (k) { return '<div><b>' + (byType[k] || 0) + '</b><span>' + t(k) + '</span></div>'; }).join('') + '</div>';
    var per = years.map(function (y) { return docs.filter(function (d) { return Math.floor(d.t0) === y; }).length; });
    h += '<span class="kick">' + t('perYear') + '</span>' + bars(per);
    var st = n.k === 'filiere' ? (D.stats[n.l] || []) : [];
    if (n.k === 'filiere') {
      h += '<span class="kick">' + t('observed') + '</span>';
      h += st.length ? st.map(function (s) { return line(s, per); }).join('') : '<p class="mut sm">' + t('noStats') + '</p>';
      if (D.notes[n.l]) h += '<p class="ob-note">' + esc(D.notes[n.l]) + '</p>';
    }
    if (suivis.length) h += '<span class="kick">' + t('suivi') + '</span><ul class="ob-list">' + suivis.map(li).join('') + '</ul>';
    if (chocs.length) h += '<span class="kick">' + t('chocs') + '</span><ul class="ob-list">' + chocs.map(li).join('') + '</ul>';
    h += '<span class="kick">' + t('list') + ' (' + docs.length + ')</span><ul class="ob-list">' + docs.slice(0, 60).map(li).join('') + '</ul>';
    if (docs.length > 60) h += '<p class="mut sm">+ ' + (docs.length - 60) + ' ' + t('more') + '</p>';
    return h;
  }
  function li(d) { return '<li><button type="button" data-i="' + d.id + '"><i class="sh sh-' + d.k + '"></i><span>' + esc(d.l) + '</span><em>' + ((d.d || d.db || '').slice(0, 7)) + '</em></button></li>'; }
  function bars(per) {
    var mx = Math.max(1, Math.max.apply(null, per)), W = 300, H = 74, bw = W / per.length;
    var s = '<svg class="ob-bars" viewBox="0 0 ' + W + ' ' + (H + 16) + '" role="img">';
    per.forEach(function (v, i) { var h = v ? 4 + (H - 16) * v / mx : 0; s += '<rect x="' + (i * bw + 3) + '" y="' + (H - h) + '" width="' + (bw - 6) + '" height="' + h + '" rx="1.5" fill="' + (years[i] <= state.T ? SLATE : '#DCDCD6') + '"/>' + (v ? '<text x="' + (i * bw + bw / 2) + '" y="' + (H - h - 3) + '" text-anchor="middle">' + v + '</text>' : '') + '<text class="ax" x="' + (i * bw + bw / 2) + '" y="' + (H + 12) + '" text-anchor="middle">' + String(years[i]).slice(2) + '</text>'; });
    return s + '</svg>';
  }
  function line(s, per) {
    var xs = s.x.map(function (x) { return +String(x).slice(0, 4); }), ys = s.y;
    var pts = xs.map(function (x, i) { return [x, ys[i]]; }).filter(function (p) { return p[1] != null; });
    if (pts.length < 2) return '';
    var W = 300, H = 120, pl = 6, pr = 6, pt = 18, pb = 30, x0 = Math.min(xs[0], 2014), x1 = Math.max(xs[xs.length - 1], 2026);
    var vals = pts.map(function (p) { return p[1]; }), lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals); if (hi === lo) { hi += 1; lo -= 1; }
    var X = function (x) { return pl + (x - x0) / (x1 - x0) * (W - pl - pr); }, Y = function (v) { return pt + (1 - (v - lo) / (hi - lo)) * (H - pt - pb); };
    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }).join(' ');
    var g = '<div class="ob-chart"><div class="ob-ch-h"><b>' + esc(s.lab) + '</b><span>' + esc(s.unit) + '</span></div><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(s.lab) + '">';
    years.forEach(function (y, i) { if (per[i]) g += '<rect x="' + (X(y) - 2) + '" y="' + (H - pb + 4) + '" width="4" height="' + Math.min(14, 3 + per[i] * 1.5) + '" fill="' + SLATE + '" opacity=".55"><title>' + y + ' : ' + per[i] + '</title></rect>'; });
    g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + (H - pb + 2) + '" y2="' + (H - pb + 2) + '" stroke="#DCDCD6"/>';
    [x0, 2016, 2020, 2024, x1].filter(function (v, i, a) { return a.indexOf(v) === i; }).forEach(function (y) { g += '<text class="ax" x="' + X(y) + '" y="' + (H - 2) + '" text-anchor="middle">' + y + '</text>'; });
    g += '<rect x="' + X(2016.27) + '" y="' + pt + '" width="' + (X(2026.4) - X(2016.27)) + '" height="' + (H - pt - pb) + '" fill="#F3F3F0"/>';
    g += '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round" class="draw"/>';
    pts.forEach(function (p) { g += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="2.4" fill="#fff" stroke="' + INK + '" stroke-width="1.3"><title>' + p[0] + ' : ' + fmt(p[1]) + ' ' + esc(s.unit) + '</title></circle>'; });
    var f = pts[0], l = pts[pts.length - 1];
    g += '<text class="vl" x="' + X(f[0]) + '" y="' + (Y(f[1]) - 6) + '">' + fmt(f[1]) + '</text><text class="vl" x="' + X(l[0]) + '" y="' + (Y(l[1]) - 6) + '" text-anchor="end">' + fmt(l[1]) + '</text>';
    return g + '</svg><p class="src">' + esc(s.src) + '</p></div>';
  }

  /* ---------- groupes ---------- */
  function groupsSection() {
    var el = document.getElementById('ob-groups'); if (!el) return;
    var mx = D.groups[0].n;
    el.innerHTML = D.groups.map(function (g) {
      return '<button type="button" class="ob-g reveal in" data-g="' + g.id + '"><i style="background:' + grpColor(g.id) + '"></i><b>' + esc(g[L()]) + '</b><span class="mut">' + g.docs + ' ' + t('decisions') + (g.chocs ? ' · ' + g.chocs + ' ' + t('choc').toLowerCase() : '') + '</span><span class="gbar"><span style="width:' + (100 * g.n / mx).toFixed(0) + '%;background:' + grpColor(g.id) + '"></span></span></button>';
    }).join('');
    el.querySelectorAll('button').forEach(function (b) { b.onclick = function () { setMode('grp'); state.focusGrp = +b.dataset.g; legend(); state.sel = null; defaultPanel(); document.getElementById('explorer').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }; });
    var q = document.getElementById('ob-quality'); if (q) q.innerHTML = '<b>' + D.meta.extracted + ' %</b> ' + (L() === 'en' ? 'of the links are read directly from the database (value-chain or category column);' : 'des liens sont lus directement dans la base (colonne Filière ou Catégorie) ;') + ' <b>' + D.meta.inferred + ' %</b> ' + (L() === 'en' ? 'are inferred from the title and drawn dashed.' : 'sont déduits du titre et tracés en pointillés.');
  }

  /* ---------- chronologie ---------- */
  function chrono() {
    var el = document.getElementById('ob-chrono'); if (!el) return;
    var cats = Object.keys(CATC), W = 1100, H = 330, pl = 30, pr = 10, top = 26, base = 240, bw = (W - pl - pr) / years.length;
    var docs = nodes.filter(function (n) { return n.k === 'cm' || n.k === 'texte' || n.k === 'hors'; });
    var mx = 0, data = years.map(function (y) { var o = {}, tot = 0; docs.forEach(function (d) { if (Math.floor(d.t0) === y) { o[d.c] = (o[d.c] || 0) + 1; tot++; } }); mx = Math.max(mx, tot); o._t = tot; return o; });
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + (L() === 'en' ? 'Decisions and texts per year, by category' : 'Décisions et textes par année, par catégorie') + '">';
    [0, .5, 1].forEach(function (f) { var y = base - (base - top) * f; s += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y + '" y2="' + y + '" stroke="#ECECE8"/>'; });
    data.forEach(function (o, i) {
      var x = pl + i * bw + bw * .18, w = bw * .64, y = base;
      s += '<g class="col" style="transition-delay:' + (i * 70) + 'ms">';
      cats.forEach(function (c) { var v = o[c] || 0; if (!v) return; var h = (base - top) * v / mx; y -= h; s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + CATC[c] + '"><title>' + years[i] + ' · ' + catLabel(c) + ' : ' + v + '</title></rect>'; });
      s += '<text class="tot" x="' + (x + w / 2) + '" y="' + (y - 7) + '" text-anchor="middle">' + o._t + '</text></g>';
      s += '<text class="ax" x="' + (x + w / 2) + '" y="' + (base + 18) + '" text-anchor="middle">' + years[i] + (years[i] === 2026 ? '*' : '') + '</text>';
    });
    var ch = nodes.filter(function (n) { return n.k === 'choc'; }).sort(function (a, b) { return a.t0 - b.t0; }), lane = {};
    s += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + (base + 42) + '" y2="' + (base + 42) + '" stroke="#DCDCD6"/>';
    ch.forEach(function (c) { var x = pl + (c.t0 - 2016) * bw, k = Math.round(x / 18); var row = lane[k] = (lane[k] || 0) + 1; var y = base + 34 + (row - 1) * 14;
      s += '<g class="shock" data-i="' + c.id + '"><path d="M' + x + ' ' + (y - 5) + 'l5 5-5 5-5-5z" fill="#fff" stroke="' + SHOCK + '" stroke-width="1.6"/><title>' + esc((c.db || '') + ' · ' + c.l) + '</title></g>'; });
    s += '<text class="ax" x="' + pl + '" y="' + (H - 4) + '">' + (L() === 'en' ? '◇ external shocks (hover for details)    * 2026: until 24 May' : '◇ chocs externes (survoler pour le détail)    * 2026 : jusqu’au 24 mai') + '</text></svg>';
    el.innerHTML = s;
    el.querySelectorAll('.shock').forEach(function (g) { g.onclick = function () { focus(nodes[+g.dataset.i]); document.getElementById('explorer').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }; });
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { threshold: .3 }); io.observe(el);
    document.getElementById('ob-chrono-leg').innerHTML = cats.map(function (c) { return '<span><i style="background:' + CATC[c] + '"></i>' + catLabel(c) + '</span>'; }).join('');
  }
})();
