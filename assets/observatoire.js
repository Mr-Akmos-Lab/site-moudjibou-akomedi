/* Observatoire des décisions agricoles du Bénin : réseau, parcours, liens, tableaux, base, données. */
(function () {
  var html = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (id) { return document.getElementById(id); };
  var L = function () { return html.lang === 'en' ? 'en' : 'fr'; };
  var T = {
    fr: { cm: 'Conseil des ministres', texte: 'Lois et décrets', hors: 'Hors Conseil', choc: 'Chocs externes', suivi: 'Décisions suivies', filiere: 'Filière', categorie: 'Catégorie',
      play: 'Lire 2016 → 2026', pause: 'Pause', cat: 'Couleur : catégorie', grp: 'Couleur : groupe', typ: 'Couleur : type de mesure', search: 'Chercher une décision, une filière, un décret…',
      linked: 'éléments liés', decisions: 'décisions et textes', perYear: 'Décisions et textes liés, par année', observed: 'Évolution observée', src: 'Source', open: 'Lire la source officielle',
      inferred: 'lien déduit du titre ou du résumé', nom: 'Nominations', nomOut: 'hors nominations', nomMore: 'nominations liées, affichables avec le bouton « Nominations »', same: 'Même mesure, annonce et texte signé', category: 'Catégorie', inst: 'Institution', num: 'Numéro', level: 'Niveau de source', figures: 'Chiffres clés', fil: 'Filières',
      group: 'Groupe', type: 'Type de mesure', status: 'Statut à la fin du mandat', steps: 'Étapes datées', impl: 'Mise en œuvre chiffrée', docEff: 'Effets documentés', proof: 'Niveau de preuve',
      actor: 'Acteur', effect: 'Effet documenté au Bénin', reaction: 'Réaction béninoise connue', chocs: 'Chocs externes liés', list: 'Décisions et textes liés',
      hint: 'Survolez un point pour voir ses liens. Cliquez sur une filière (disque noir) ou une décision pour ouvrir sa fiche. Double-cliquez pour isoler un élément et ses liens.', start: 'Commencer par une filière',
      reading: 'Comment lire', descr: "L'observatoire présente les décisions et les chiffres côte à côte. Il ne mesure pas l'effet d'une décision.", none: 'Aucun résultat', noStats: 'Pas de série statistique reliée à cette filière.',
      close: 'Fermer', more: 'autres', today: 'à ce jour', dashed: 'Pointillés : lien déduit du titre ou du résumé (la colonne Filière est vide ou générale).',
      path: 'Voir le parcours de la filière', cite: 'Citer', copy: 'Copier', copied: 'Copié', permalink: 'Copier le lien permanent', iso: 'Isolé', exitIso: 'Tout afficher', inNet: 'Voir dans le réseau',
      auto: 'classement automatique', year: 'Année',
      v_cube: 'Perspective', v_carte: 'Vue de dessus', v_frise: 'Frise par filière',
      c_cube: 'La hauteur indique la date, de 2016 en bas à 2026 en haut.', c_carte: 'Vue de dessus, chaque filière garde la place qu’elle a sur la carte 2D.', c_frise: 'Les filières sont alignées de la plus à la moins fournie, avant les décisions sans filière précise.',
      hint3: 'Chaque colonne représente une filière, et chaque point est placé à la hauteur de sa date. Un trait horizontal relie une décision aux autres filières qu’elle concerne. Faites glisser pour tourner, puis cliquez sur un point ou un nom pour ouvrir sa fiche.' },
    en: { cm: 'Council of Ministers', texte: 'Laws and decrees', hors: 'Outside Council', choc: 'External shocks', suivi: 'Tracked decisions', filiere: 'Value chain', categorie: 'Category',
      play: 'Play 2016 → 2026', pause: 'Pause', cat: 'Colour: category', grp: 'Colour: group', typ: 'Colour: measure type', search: 'Search a decision, a value chain, a decree…',
      linked: 'linked items', decisions: 'decisions and texts', perYear: 'Linked decisions and texts, by year', observed: 'Observed change', src: 'Source', open: 'Read the official source',
      inferred: 'link inferred from the title or summary', nom: 'Appointments', nomOut: 'appointments excluded', nomMore: 'linked appointments, shown with the “Appointments” button', same: 'Same measure, announcement and signed text', category: 'Category', inst: 'Institution', num: 'Number', level: 'Source level', figures: 'Key figures', fil: 'Value chains',
      group: 'Group', type: 'Measure type', status: 'Status at the end of the term', steps: 'Dated steps', impl: 'Implementation in figures', docEff: 'Documented effects', proof: 'Strength of evidence',
      actor: 'Actor', effect: 'Documented effect in Benin', reaction: 'Known Beninese response', chocs: 'Linked external shocks', list: 'Linked decisions and texts',
      hint: 'Hover a point to see its links. Click a value chain (black disc) or a decision to open its card. Double-click to isolate an item and its links.', start: 'Start with a value chain',
      reading: 'How to read', descr: 'The observatory sets decisions and figures side by side. It does not measure the effect of a decision.', none: 'No result', noStats: 'No statistical series linked to this value chain.',
      close: 'Close', more: 'more', today: 'to date', dashed: 'Dashed: link inferred from the title or summary (the value-chain column is empty or general).',
      path: 'See the value chain pathway', cite: 'Cite', copy: 'Copy', copied: 'Copied', permalink: 'Copy the permanent link', iso: 'Isolated', exitIso: 'Show all', inNet: 'See in the network',
      auto: 'automatic classification', year: 'Year',
      v_cube: 'Perspective', v_carte: 'Top view', v_frise: 'Timeline by value chain',
      c_cube: 'Height shows the date, from 2016 at the bottom to 2026 at the top.', c_carte: 'Seen from above, each value chain keeps its place on the 2D map.', c_frise: 'Value chains are lined up from the most to the least documented, before decisions without a specific value chain.',
      hint3: 'Each column is a value chain, and each point sits at the height of its date. A horizontal line links a decision to the other value chains it concerns. Drag to rotate, then click a point or a name to open its card.' }
  };
  var t = function (k) { return T[L()][k] || k; };
  var CATC = { 'nominations': '#8A8F98', 'programmes et financements': '#3E5C76', 'cadre institutionnel': '#4A4E8C', 'autre': '#B5A88E', 'prix et subventions': '#C08A2E',
    'élevage et pêche': '#2A7F7A', 'normes et contrôle': '#7A4E7E', 'commerce et exportations': '#6B7F3A', 'sécurité alimentaire et nutrition': '#A0633B', 'foncier': '#5C7A99', 'importations': '#8C5A3C' };
  var CATEN = { 'nominations': 'Appointments', 'programmes et financements': 'Programmes and funding', 'cadre institutionnel': 'Institutional framework', 'autre': 'Other',
    'prix et subventions': 'Prices and subsidies', 'élevage et pêche': 'Livestock and fisheries', 'normes et contrôle': 'Standards and control', 'commerce et exportations': 'Trade and exports',
    'sécurité alimentaire et nutrition': 'Food security and nutrition', 'foncier': 'Land', 'importations': 'Imports' };
  var TYC = { nomination: '#8A8F98', export_restr: '#6B7F3A', import_restr: '#8C5A3C', taxe: '#9A6A1F', prix: '#C08A2E', subvention: '#D0A85C', campagne: '#7F9A4A', aide: '#A0633B',
    norme: '#7A4E7E', institution: '#4A4E8C', financement: '#3E5C76', programme: '#5C7A99', infrastructure: '#2A7F7A', agrement: '#B5A88E', foncier: '#6F6A5E', autre: '#BDBDB5' };
  var INK = '#1A1A1A', RED = '#E0402C', SLATE = '#3E5C76', SHOCK = '#9A6A1F', DIM = '#E7E7E2', DIMTXT = '#BDBDB5';
  var YEARS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var fmt = function (v) { return v == null ? '–' : (Math.abs(v) >= 100 ? Math.round(v) : Math.round(v * 10) / 10).toLocaleString(L() === 'en' ? 'en-GB' : 'fr-FR'); };
  var catLabel = function (c) { c = String(c || '').toLowerCase(); return L() === 'en' ? (CATEN[c] || c) : c.charAt(0).toUpperCase() + c.slice(1); };
  var norm = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
  function grpColor(g) { var h = (g * 137.508 + 200) % 360; return 'hsl(' + h.toFixed(0) + ',38%,' + (g % 2 ? 40 : 50) + '%)'; }
  function when(s) { if (!s) return null; var m = String(s).match(/^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/); if (!m) return null; return +m[1] + ((+(m[2] || 1)) - 1) / 12 + ((+(m[3] || 1)) - 1) / 365; }
  function hashGet() { var o = hashRaw(); if (o.n != null && nodes && nodes[+o.n] && nodes[+o.n].k === 'doublon') o.n = nodes[+o.n].v; return o; }
  function hashRaw() { var o = {}; location.hash.replace(/^#/, '').split('&').forEach(function (p) { var i = p.indexOf('='); if (i > 0) o[decodeURIComponent(p.slice(0, i))] = decodeURIComponent(p.slice(i + 1)); }); return o; }
  function hashSet(o) { var s = Object.keys(o).filter(function (k) { return o[k] !== '' && o[k] != null; }).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(o[k]); }).join('&'); history.replaceState(null, '', s ? '#' + s : location.pathname); }
  function copyText(txt, btn) {
    var done = function () { if (btn) { var o = btn.textContent; btn.textContent = t('copied'); setTimeout(function () { btn.textContent = o; }, 1400); } };
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(done, function () { prompt('', txt); }); else { prompt('', txt); }
  }
  function download(name, text, mime) { var b = new Blob(['﻿' + text], { type: mime || 'text/csv;charset=utf-8' }); var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
  function csv(rows) { return rows.map(function (r) { return r.map(function (v) { v = v == null ? '' : String(v); return /[";\n,]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(';'); }).join('\n'); }

  var D, nodes, links, nb = {}, hubs = [], groupsById = {}, typeById = {};
  var DOC = { cm: 1, texte: 1, hors: 1, choc: 1, suivi: 1 }, TXT = { cm: 1, texte: 1, hors: 1 };
  var hooks = [], NOM = false;                             // NOM : nominations affichées ou non
  function isNom(n) { return n.c === 'nominations' || (n.k === 'categorie' && n.l === 'Nominations'); }
  var anyRoot = ['ob-graph', 'ob-path', 'ob-link', 'ob-heat', 'ob-base', 'ob-data'].some(function (i) { return $(i); });
  if (!anyRoot) return;
  fetch('assets/obs-data.json?v=11').then(function (r) { return r.json(); }).then(init).catch(function (e) {
    var el = document.querySelector('.obs-root'); if (el) el.insertAdjacentHTML('afterbegin', '<p class="ob-err">' + (L() === 'en' ? 'The observatory data could not be loaded.' : "Les données de l'observatoire n'ont pas pu être chargées.") + '</p>');
    if (window.console) console.error(e);
  });

  function init(data) {
    D = data;
    D.groups.forEach(function (g) { groupsById[g.id] = g; });
    D.types.forEach(function (x) { typeById[x.id] = x; });
    nodes = D.nodes.map(function (n, i) { n.id = i; n.hub = n.k === 'filiere' || n.k === 'categorie'; n.t0 = n.hub ? 2015 : (when(n.k === 'choc' ? n.db : n.d) || 2016.3); nb[i] = []; return n; });
    links = D.links.map(function (a) { var l = { source: nodes[a[0]], target: nodes[a[1]], rel: a[2], inf: a[3] }; nb[a[0]].push(l); nb[a[1]].push(l); return l; });
    nodes.forEach(function (n) { if (n.hub) { hubs.push(n); var sn = nb[n.id].filter(function (l) { return isNom(n) || !isNom(l.source); }); n.dgv = sn.length; n.times = sn.map(function (l) { return l.source.t0; }).sort(function (a, b) { return a - b; }); } });
    counters();
    if ($('ob-graph')) network();
    if ($('ob-groups')) groupsSection();
    if ($('ob-chrono')) chrono();
    if ($('ob-path')) pathPage();
    if ($('ob-link')) linkPage();
    if ($('ob-heat')) heatPage();
    if ($('ob-base')) basePage();
    if ($('ob-data')) dataPage();
    new MutationObserver(function () { hooks.forEach(function (f) { f(); }); }).observe(html, { attributes: true, attributeFilter: ['lang'] });
  }
  function counters() {
    var c = D.meta.counts, map = { 'ob-n-cm': c.cm, 'ob-n-texte': c.texte, 'ob-n-hors': c.hors, 'ob-n-choc': c.choc, 'ob-n-fil': c.filiere };
    Object.keys(map).forEach(function (k) { var e = $(k); if (e) { e.setAttribute('data-count', map[k]); e.textContent = reduce ? map[k] : '0'; } });
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; io.unobserve(e.target); var el = e.target, to = +el.getAttribute('data-count'), t0 = performance.now();
      (function step(now) { var p = Math.min(1, (now - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(t0); }); }, { threshold: .4 });
    if (!reduce) document.querySelectorAll('[data-count]').forEach(function (e) { if (e.id && e.id.indexOf('ob-n-') === 0) io.observe(e); });
  }
  function typeLabel(id) { var x = typeById[id]; return x ? x[L()] : ''; }
  function fils(n) { return nb[n.id].filter(function (l) { return l.source === n && l.target.k === 'filiere'; }).map(function (l) { return l.target; }); }
  function filiereByName(name) { name = norm(name); for (var i = 0; i < hubs.length; i++) if (hubs[i].k === 'filiere' && norm(hubs[i].l) === name) return hubs[i]; return null; }
  function srcUrl(n) { var u = String(n.s || '').match(/https?:\/\/[^\s;,]+/); return u ? u[0].replace(/[.)]+$/, '') : ''; }
  function fdate(d) { if (!d) return ''; var m = String(d).match(/^(\d{4})-(\d{2})-(\d{2})/); if (!m) return d; try { return new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString(L() === 'en' ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return d; } }

  /* ---------- citations ---------- */
  var OBS_URL = 'https://moudjibou.akomedi.com/observatoire.html';
  function author(n) { if (n.k === 'cm') return 'République du Bénin, Conseil des ministres'; if (n.k === 'texte') return n['in'] === 'Assemblée nationale' ? 'République du Bénin, Assemblée nationale' : 'République du Bénin'; return n['in'] || n.ac || 'République du Bénin'; }
  function genre(n) { if (n.k === 'cm') return 'Compte rendu du Conseil des ministres'; if (n.k === 'texte') return (n.tt || 'texte').replace(/^./, function (c) { return c.toUpperCase(); }); if (n.k === 'hors') return (n.tt || 'document').replace(/^./, function (c) { return c.toUpperCase(); }); return n.k === 'choc' ? 'Contexte externe' : 'Fiche de suivi'; }
  function apa(n) {
    var y = (n.d || n.db || '').slice(0, 4) || 's. d.', dd = n.d && n.d.length >= 10 ? y + ', ' + fdate(n.d).replace(/\s?\d{4}$/, '').trim() : y;
    var u = srcUrl(n);
    return author(n) + '. (' + dd + '). ' + n.l + ' [' + genre(n) + ']. ' + (n.k === 'cm' ? 'Secrétariat général du Gouvernement. ' : '') + (u ? u : '') + ' Cité via Akomedi, M. (2026), Observatoire des décisions agricoles du Bénin, ' + OBS_URL + '#n=' + n.id;
  }
  function bibKey(n) { return 'benin' + (n.d || n.db || '').slice(0, 4) + '_' + n.k + n.id; }
  function bib(n) { var u = srcUrl(n); return '@misc{' + bibKey(n) + ',\n  author = {{' + author(n) + '}},\n  title = {{' + n.l.replace(/[{}]/g, '') + '}},\n  year = {' + ((n.d || n.db || '').slice(0, 4)) + '},\n  howpublished = {' + genre(n) + (n.no ? ', n° ' + n.no : '') + '},\n' + (u ? '  url = {' + u + '},\n' : '') + '  note = {Observatoire des décisions agricoles du Bénin, ' + OBS_URL + '#n=' + n.id + '}\n}'; }
  function ris(n) { var u = srcUrl(n); return ['TY  - GOVDOC', 'AU  - ' + author(n), 'TI  - ' + n.l, 'PY  - ' + (n.d || n.db || '').slice(0, 4), n.d ? 'DA  - ' + n.d.replace(/-/g, '/') : '', 'M3  - ' + genre(n), n.no ? 'VL  - ' + n.no : '', u ? 'UR  - ' + u : '', 'N1  - Observatoire des décisions agricoles du Bénin, ' + OBS_URL + '#n=' + n.id, 'ER  - '].filter(Boolean).join('\n'); }
  function citeBlock(n) {
    return '<details class="ob-cite"><summary>' + t('cite') + '</summary><p class="apa">' + esc(apa(n)) + '</p><div class="ob-cite-b"><button type="button" data-c="apa">APA · ' + t('copy') + '</button><button type="button" data-c="bib">BibTeX</button><button type="button" data-c="ris">RIS</button><button type="button" data-c="link">' + t('permalink') + '</button></div></details>';
  }
  function wireCite(el, n) {
    el.querySelectorAll('.ob-cite button').forEach(function (b) { b.onclick = function () {
      var c = b.dataset.c; if (c === 'apa') copyText(apa(n), b); else if (c === 'bib') download(bibKey(n) + '.bib', bib(n), 'application/x-bibtex'); else if (c === 'ris') download(bibKey(n) + '.ris', ris(n), 'application/x-research-info-systems'); else copyText(OBS_URL + '#n=' + n.id, b);
    }; });
  }

  /* ---------- fiches (réseau, parcours, liens) ---------- */
  function row(k, v) { return v ? '<dt>' + t(k) + '</dt><dd>' + esc(v) + '</dd>' : ''; }
  function docCard(n, opts) {
    opts = opts || {};
    var g = groupsById[n.g];
    var h = '<span class="kick"><i class="sh sh-' + n.k + '"></i>' + t(n.k) + (n.d ? ' · ' + fdate(n.d) : n.db ? ' · ' + n.db + (n.fn ? ' → ' + n.fn : '') : '') + '</span><h3>' + esc(n.l) + '</h3>';
    if (n.st) h += '<p class="ob-status">' + esc(n.st) + '</p>';
    h += '<dl class="ob-meta">' + (n.ty ? '<dt>' + t('type') + '</dt><dd><i class="dot" style="background:' + (TYC[n.ty] || '#999') + '"></i><span>' + esc(typeLabel(n.ty)) + ' <small class="mut">(' + t('auto') + ')</small></span></dd>' : '') +
      (n.c ? '<dt>' + t('category') + '</dt><dd><i class="dot" style="background:' + (CATC[n.c] || '#999') + '"></i>' + esc(catLabel(n.c)) + '</dd>' : '') + row('inst', n['in']) + row('num', n.no) + row('actor', n.ac) + row('level', n.nv) + row('proof', n.k === 'suivi' ? n.nv : '') +
      (g ? '<dt>' + t('group') + '</dt><dd><i class="dot" style="background:' + grpColor(g.id) + '"></i>' + esc(g[L()]) + '</dd>' : '') + '</dl>';
    if (n.r) h += '<p class="ob-txt">' + esc(n.r) + '</p>';
    [['ch', 'figures'], ['ef', 'effect'], ['re', 'reaction'], ['mo', 'impl'], ['es', 'docEff']].forEach(function (p) { if (n[p[0]]) h += '<div class="ob-box"><span class="kick">' + t(p[1]) + '</span><p>' + esc(n[p[0]]) + '</p></div>'; });
    if (n.ep && n.ep.length) h += '<div class="ob-box"><span class="kick">' + t('steps') + '</span><ol class="ob-steps">' + n.ep.map(function (e) { return '<li><b>' + esc(e[0]) + '</b> ' + esc(e[1]) + '</li>'; }).join('') + '</ol></div>';
    else if (n.et) h += '<div class="ob-box"><span class="kick">' + t('steps') + '</span><p>' + esc(n.et) + '</p></div>';
    var fl = nb[n.id].filter(function (l) { return l.source === n && l.target.k === 'filiere'; });
    if (fl.length) h += '<span class="kick">' + t('fil') + '</span><div class="ob-pills">' + fl.map(function (l) { return '<button type="button" data-i="' + l.target.id + '"' + (l.inf ? ' class="inf" title="' + t('inferred') + '"' : '') + '>' + esc(l.target.l) + '</button>'; }).join('') + '</div>' + (fl.some(function (l) { return l.inf; }) ? '<p class="mut sm">' + t('dashed') + '</p>' : '');
    if (n.mm) h += '<span class="kick">' + t('same') + '</span><ul class="ob-list ob-same">' + n.mm.map(function (i) { return li(nodes[i]); }).join('') + '</ul>';
    var u = srcUrl(n);
    h += '<div class="ob-actions">' + (u ? '<a class="ob-src" href="' + esc(u) + '" target="_blank" rel="noopener">' + t('open') + ' ↗</a>' : (n.s ? '<p class="mut sm">' + t('src') + ' : ' + esc(n.s) + '</p>' : '')) + (opts.net ? '<a class="ob-src" href="observatoire.html#n=' + n.id + '">' + t('inNet') + ' →</a>' : '') + '</div>';
    if (n.k !== 'choc') h += citeBlock(n);
    return h;
  }
  function hubCard(n, T0) {
    var Tm = T0 == null ? 2026.6 : T0;
    var ls = nb[n.id].map(function (l) { return l.source; }).filter(function (d) { return d.t0 <= Tm; });
    var all = ls.filter(function (d) { return TXT[d.k]; }), docs = all.filter(function (d) { return NOM || isNom(n) || !isNom(d); }).sort(function (a, b) { return b.t0 - a.t0; });
    var chocs = ls.filter(function (d) { return d.k === 'choc'; }), suivis = ls.filter(function (d) { return d.k === 'suivi'; });
    var title = n.k === 'categorie' ? catLabel(n.l) : n.l;
    var h = '<span class="kick"><i class="sh sh-' + n.k + '"></i>' + t(n.k) + '</span><h3 class="big">' + esc(title) + '</h3>';
    var byType = {}; docs.forEach(function (d) { byType[d.k] = (byType[d.k] || 0) + 1; });
    h += '<div class="ob-kpis">' + ['cm', 'texte', 'hors'].map(function (k) { return '<div><b>' + (byType[k] || 0) + '</b><span>' + t(k) + '</span></div>'; }).join('') + '</div>';
    if (n.k === 'filiere') h += '<a class="btn dark ob-pathbtn" href="observatoire-parcours.html#f=' + encodeURIComponent(n.l) + '">' + t('path') + ' →</a>';
    var per = YEARS.map(function (y) { return docs.filter(function (d) { return Math.floor(d.t0) === y; }).length; });
    h += '<span class="kick">' + t('perYear') + '</span>' + bars(per, Tm);
    if (n.k === 'filiere') {
      var st = D.stats[n.l] || [];
      h += '<span class="kick">' + t('observed') + '</span>' + (st.length ? st.map(function (s) { return line(s, per); }).join('') : '<p class="mut sm">' + t('noStats') + '</p>');
      if (D.notes[n.l]) h += '<p class="ob-note">' + esc(D.notes[n.l]) + '</p>';
    }
    if (suivis.length) h += '<span class="kick">' + t('suivi') + '</span><ul class="ob-list">' + suivis.map(li).join('') + '</ul>';
    if (chocs.length) h += '<span class="kick">' + t('chocs') + '</span><ul class="ob-list">' + chocs.map(li).join('') + '</ul>';
    h += '<span class="kick">' + t('list') + ' (' + docs.length + ')</span><ul class="ob-list">' + docs.slice(0, 60).map(li).join('') + '</ul>';
    if (docs.length > 60) h += '<p class="mut sm">+ ' + (docs.length - 60) + ' ' + t('more') + '</p>';
    if (all.length > docs.length) h += '<p class="mut sm">+ ' + (all.length - docs.length) + ' ' + t('nomMore') + '</p>';
    return h;
  }
  function li(d) { return '<li><button type="button" data-i="' + d.id + '"><i class="sh sh-' + d.k + '"></i><span>' + esc(d.l) + '</span><em>' + ((d.d || d.db || '').slice(0, 7)) + '</em></button></li>'; }
  function bars(per, Tm) {
    var mx = Math.max(1, Math.max.apply(null, per)), W = 300, H = 74, bw = W / per.length;
    var s = '<svg class="ob-bars" viewBox="0 0 ' + W + ' ' + (H + 16) + '" role="img">';
    per.forEach(function (v, i) { var h = v ? 4 + (H - 16) * v / mx : 0; s += '<rect x="' + (i * bw + 3) + '" y="' + (H - h) + '" width="' + (bw - 6) + '" height="' + h + '" rx="1.5" fill="' + (YEARS[i] <= Tm ? SLATE : '#DCDCD6') + '"/>' + (v ? '<text x="' + (i * bw + bw / 2) + '" y="' + (H - h - 3) + '" text-anchor="middle">' + v + '</text>' : '') + '<text class="ax" x="' + (i * bw + bw / 2) + '" y="' + (H + 12) + '" text-anchor="middle">' + String(YEARS[i]).slice(2) + '</text>'; });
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
    g += '<rect x="' + X(2016.27) + '" y="' + pt + '" width="' + (X(2026.4) - X(2016.27)) + '" height="' + (H - pt - pb) + '" fill="#F3F3F0"/>';
    if (per) YEARS.forEach(function (y, i) { if (per[i]) g += '<rect x="' + (X(y) - 2) + '" y="' + (H - pb + 4) + '" width="4" height="' + Math.min(14, 3 + per[i] * 1.5) + '" fill="' + SLATE + '" opacity=".55"><title>' + y + ' : ' + per[i] + '</title></rect>'; });
    g += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + (H - pb + 2) + '" y2="' + (H - pb + 2) + '" stroke="#DCDCD6"/>';
    [x0, 2016, 2020, 2024, x1].filter(function (v, i, a) { return a.indexOf(v) === i; }).forEach(function (y) { g += '<text class="ax" x="' + X(y) + '" y="' + (H - 2) + '" text-anchor="middle">' + y + '</text>'; });
    g += '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="1.8" stroke-linejoin="round" class="draw"/>';
    pts.forEach(function (p) { g += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="2.4" fill="#fff" stroke="' + INK + '" stroke-width="1.3"><title>' + p[0] + ' : ' + fmt(p[1]) + ' ' + esc(s.unit) + '</title></circle>'; });
    var f = pts[0], l = pts[pts.length - 1];
    g += '<text class="vl" x="' + X(f[0]) + '" y="' + (Y(f[1]) - 6) + '">' + fmt(f[1]) + '</text><text class="vl" x="' + X(l[0]) + '" y="' + (Y(l[1]) - 6) + '" text-anchor="end">' + fmt(l[1]) + '</text>';
    return g + '</svg><p class="src">' + esc(s.src) + '</p></div>';
  }

  /* recherche réutilisable : champ + liste de résultats */
  function picker(input, box, onPick, filter) {
    function run() {
      var q = norm(input.value); if (q.length < 2) { box.innerHTML = ''; return; }
      var res = nodes.filter(function (n) { return n.k !== 'doublon' && (!filter || filter(n)) && norm(n.l + ' ' + (n.no || '')).indexOf(q) >= 0; }).sort(function (a, b) { return (b.hub - a.hub) || (b.dg - a.dg); }).slice(0, 9);
      box.innerHTML = res.length ? res.map(function (n) { return '<button type="button" data-i="' + n.id + '"><i class="sh sh-' + n.k + '"></i><span>' + esc(n.l.length > 90 ? n.l.slice(0, 88) + '…' : (n.k === 'categorie' ? catLabel(n.l) : n.l)) + '</span><em>' + (n.d ? n.d.slice(0, 4) : t(n.k)) + '</em></button>'; }).join('') : '<p>' + t('none') + '</p>';
      box.querySelectorAll('button').forEach(function (b) { b.onclick = function () { box.innerHTML = ''; onPick(nodes[+b.dataset.i]); }; });
    }
    input.addEventListener('input', run);
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var f = box.querySelector('button'); if (f) f.click(); } if (e.key === 'Escape') { input.value = ''; box.innerHTML = ''; } });
    document.addEventListener('click', function (e) { if (!box.contains(e.target) && e.target !== input) box.innerHTML = ''; });
  }

  /* =================== 1. RÉSEAU =================== */
  function network() {
    var root = $('ob-graph'), panel = $('ob-panel'), tipEl = $('ob-tip');
    var st = { T: 2026.6, mode: 'cat', types: { cm: 1, texte: 1, hors: 1, choc: 1, suivi: 1 }, hover: null, sel: null, focusCat: null, focusGrp: null, playing: false, view: '2d', iso: null };
    var G = null, G3 = null, isoSet = null, lastClick = { id: null, t: 0 }, bounds = null, fitK = 1;
    var visible = function (n) { if (isoSet && !isoSet[n.id]) return false; if (!NOM && isNom(n)) return false; return n.hub || (st.types[n.k] && n.t0 <= st.T); };
    var anyFocus = function () { return st.hover != null || st.sel != null || st.focusCat || st.focusGrp != null; };
    function colorOf(n) { if (st.mode === 'grp') return grpColor(n.g); if (n.k === 'choc') return SHOCK; if (st.mode === 'typ' && n.ty) return TYC[n.ty] || '#999'; return CATC[n.c] || (n.k === 'categorie' ? CATC[n.l.toLowerCase()] : null) || '#8A8F98'; }
    function lit(n) {
      if (st.focusCat) { if (st.mode === 'typ') return n.ty === st.focusCat || (n.hub && nb[n.id].some(function (l) { return l.source.ty === st.focusCat; })); if (n.k === 'categorie') return n.l.toLowerCase() === st.focusCat; return n.c === st.focusCat || (n.hub && nb[n.id].some(function (l) { return l.source.c === st.focusCat; })); }
      if (st.focusGrp != null) return n.g === st.focusGrp;
      var f = st.hover != null ? st.hover : st.sel; if (f == null) return true;
      if (n.id === f) return true; return nb[f].some(function (l) { return l.source.id === n.id || l.target.id === n.id; });
    }
    function hubR(n) { var lo = 0, hi = n.times.length; while (lo < hi) { var m = (lo + hi) >> 1; if (n.times[m] <= st.T) lo = m + 1; else hi = m; } return (n.k === 'filiere' ? 6 : 5) + Math.sqrt(lo) * (n.k === 'filiere' ? 1.5 : 1); }

    // --- barre d'outils
    function ui() {
      var bar = $('ob-types');
      bar.innerHTML = Object.keys(st.types).map(function (k) { var n = nodes.filter(function (x) { return x.k === k && (NOM || !isNom(x)); }).length; return '<button type="button" class="ob-chip' + (st.types[k] ? ' on' : '') + '" data-k="' + k + '"><i class="sh sh-' + k + '"></i>' + t(k) + ' <b>' + n + '</b></button>'; }).join('') + '<button type="button" class="ob-chip ob-nom' + (NOM ? ' on' : '') + '" data-nom="1" aria-pressed="' + NOM + '">' + t('nom') + ' <b>' + nodes.filter(function (x) { return x.c === 'nominations'; }).length + '</b></button>';
      bar.querySelectorAll('button').forEach(function (b) { b.onclick = function () { if (b.dataset.nom) { NOM = !NOM; if (!NOM && st.sel != null && isNom(nodes[st.sel])) clearSel(); ui(); drawHist(); vis3(); if (st.sel != null) showNode(nodes[st.sel]); return; } st.types[b.dataset.k] = st.types[b.dataset.k] ? 0 : 1; b.classList.toggle('on'); vis3(); }; });
      $('ob-color').innerHTML = ['cat', 'typ', 'grp'].map(function (m) { return '<button type="button" data-m="' + m + '"' + (st.mode === m ? ' class="on"' : '') + '>' + t(m) + '</button>'; }).join('');
      $('ob-color').querySelectorAll('button').forEach(function (b) { b.onclick = function () { st.mode = b.dataset.m; st.focusCat = null; st.focusGrp = null; ui(); refresh3(); }; });
      $('ob-view').innerHTML = '<button type="button" data-v="2d"' + (st.view === '2d' ? ' class="on"' : '') + '>2D</button><button type="button" data-v="3d"' + (st.view === '3d' ? ' class="on"' : '') + '>3D</button>';
      $('ob-view').querySelectorAll('button').forEach(function (b) { b.onclick = function () { setView(b.dataset.v); }; });
      $('ob-search').placeholder = t('search');
      $('ob-play').innerHTML = st.playing ? '<span class="ic">❚❚</span>' + t('pause') : '<span class="ic">▶</span>' + t('play');
      legend(); setT(st.T, true);
    }
    function legend() {
      var el = $('ob-legend'), items;
      if (st.mode === 'cat') items = Object.keys(CATC).filter(function (c) { return NOM || c !== 'nominations'; }).map(function (c) { return '<button type="button" data-c="' + c + '"' + (st.focusCat === c ? ' class="on"' : '') + '><i style="background:' + CATC[c] + '"></i>' + catLabel(c) + '</button>'; });
      else if (st.mode === 'typ') items = D.types.map(function (x) { return '<button type="button" data-c="' + x.id + '"' + (st.focusCat === x.id ? ' class="on"' : '') + '><i style="background:' + TYC[x.id] + '"></i>' + x[L()] + '</button>'; });
      else items = D.groups.map(function (g) { return '<button type="button" data-g="' + g.id + '"' + (st.focusGrp === g.id ? ' class="on"' : '') + '><i style="background:' + grpColor(g.id) + '"></i>' + g[L()] + '</button>'; });
      el.innerHTML = items.join('') + '<p>' + t('dashed') + (st.mode === 'typ' ? ' ' + (L() === 'en' ? 'Measure types: ' : 'Types de mesure : ') + t('auto') + '.' : '') + '</p>';
      el.querySelectorAll('button').forEach(function (b) { b.onclick = function () {
        if (b.dataset.c) st.focusCat = st.focusCat === b.dataset.c ? null : b.dataset.c; else { var g = +b.dataset.g; st.focusGrp = st.focusGrp === g ? null : g; }
        legend(); refresh3(); }; });
    }
    function drawHist() {
    var hist = YEARS.map(function (y) { return nodes.filter(function (n) { return TXT[n.k] && (NOM || !isNom(n)) && Math.floor(n.t0) === y; }).length; }), hmx = Math.max.apply(null, hist);
    $('ob-hist').innerHTML = hist.map(function (c, i) { return '<div class="hb" data-y="' + YEARS[i] + '"><i style="height:' + (8 + 92 * c / hmx).toFixed(1) + '%"></i><span>' + YEARS[i] + '</span><em>' + c + '</em></div>'; }).join('');
    setT(st.T, true); }
    drawHist();
    $('ob-range').oninput = function () { var v = +this.value; stop(); setT(v); };
    $('ob-play').onclick = function () { st.playing ? stop() : play(); };
    $('ob-allp').onclick = function () { stop(); setT(2026.6); };
    picker($('ob-search'), $('ob-results'), function (n) { focus(n); });

    function setT(v, silent) {
      var prev = st.T; st.T = v; $('ob-range').value = v;
      var full = v >= 2026.5;
      $('ob-yr').textContent = full ? '2016 – 2026' : Math.floor(v);
      var n = nodes.filter(function (x) { return TXT[x.k] && (NOM || !isNom(x)) && x.t0 <= v; }).length;
      $('ob-count').innerHTML = '<b>' + n + '</b> ' + t('decisions') + (full ? '' : ' ' + t('today')) + (NOM ? '' : ', ' + t('nomOut'));
      document.querySelectorAll('#ob-hist .hb').forEach(function (b) { b.classList.toggle('on', +b.dataset.y <= v); b.classList.toggle('cur', Math.floor(v) === +b.dataset.y && !full); });
      if (G3 && st.view === '3d') vis3();
      if (!silent && G && v > prev && v - prev < .5) links.forEach(function (l) { var s = l.source; if (s.t0 > prev && s.t0 <= v && visible(s)) { if (st.view === '2d') G.emitParticle(l); s.born = performance.now(); } });
    }
    var raf = null, last = 0;
    function play() { st.playing = true; ui(); if (st.T >= 2026.5) setT(2016.25); last = performance.now();
      (function loop(now) { if (!st.playing) return; var dt = Math.min(64, now - last); last = now; var v = st.T + dt / 1000 * 0.75; if (v >= 2026.6) { setT(2026.6); stop(); return; } setT(v); raf = requestAnimationFrame(loop); })(last); }
    function stop() { st.playing = false; if (raf) cancelAnimationFrame(raf); ui(); }

    // --- graphe 2D, positions fixes
    nodes.forEach(function (n) { n.fx = n.x; n.fy = n.y; });
    var xs = nodes.map(function (n) { return n.x; }), ys = nodes.map(function (n) { return n.y; });
    bounds = { x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), y0: Math.min.apply(null, ys), y1: Math.max.apply(null, ys) };
    G = new ForceGraph(root).backgroundColor('rgba(0,0,0,0)').width(root.clientWidth).height(root.clientHeight)
      .graphData({ nodes: nodes, links: links }).nodeId('id').nodeLabel(null).autoPauseRedraw(false).enableNodeDrag(false)
      .warmupTicks(0).cooldownTicks(0).maxZoom(14)
      .linkVisibility(function (l) { if (!(visible(l.source) && visible(l.target))) return false; return anyFocus() ? lit(l.source) && lit(l.target) : true; })
      .linkColor(function (l) { return anyFocus() ? 'rgba(224,64,44,.6)' : 'rgba(26,26,26,.055)'; })
      .linkWidth(function () { return anyFocus() ? 1.1 : .5; })
      .linkLineDash(function (l) { return l.inf ? [2, 2] : null; })
      .linkDirectionalParticleWidth(2.4).linkDirectionalParticleSpeed(.014).linkDirectionalParticleColor(function () { return RED; })
      .nodeCanvasObject(draw).nodePointerAreaPaint(function (n, c, ctx) { if (!visible(n)) return; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(n.x, n.y, (n.hub ? hubR(n) : 4) + 1.5, 0, 6.3); ctx.fill(); })
      .onNodeHover(function (n) { st.hover = n && visible(n) ? n.id : null; root.style.cursor = n ? 'pointer' : 'grab'; tip(n); })
      .onNodeClick(function (n) { var now = Date.now(); if (lastClick.id === n.id && now - lastClick.t < 380) { isolate(n); lastClick = { id: null, t: 0 }; return; } lastClick = { id: n.id, t: now }; focus(n, true); })
      .onBackgroundClick(clearSel)
      .onZoom(clampView);
    G.d3Force('charge', null); G.d3Force('link', null); G.d3Force('center', null);
    function clearSel() { st.sel = null; if (st.view === '3d' && G3) G3.reset(); st.focusCat = null; st.focusGrp = null; legend(); defaultPanel(); refresh3(); hashSet({}); }
    function fit(ms, filter) { G.zoomToFit(ms, 36, filter); setTimeout(function () { fitK = G.zoom(); G.minZoom(Math.max(.2, fitK * .7)); }, (ms || 0) + 30); }
    var guard = false;
    function clampView(z) {
      if (guard || !bounds) return; var c = G.centerAt(); if (!c) return;
      var cx = Math.min(bounds.x1, Math.max(bounds.x0, c.x)), cy = Math.min(bounds.y1, Math.max(bounds.y0, c.y));
      if (cx !== c.x || cy !== c.y) { guard = true; G.centerAt(cx, cy); guard = false; }
    }
    window.addEventListener('resize', function () { G.width(root.clientWidth).height(root.clientHeight); if (G3 && st.view === '3d') G3.resize(); });
    setTimeout(function () { fit(reduce ? 0 : 700); }, 60);

    function draw(n, ctx, k) {
      if (!visible(n)) return;
      var on = lit(n), col = on ? colorOf(n) : DIM, now = performance.now();
      var age = n.hub ? 1 : Math.min(1, (st.T - n.t0) / .35);
      var pop = n.born ? Math.max(0, 1 - (now - n.born) / 900) : 0;
      if (pop > 0 && on) { ctx.strokeStyle = RED; ctx.lineWidth = 1.2 / k; ctx.globalAlpha = pop * .7; ctx.beginPath(); ctx.arc(n.x, n.y, 3 + (1 - pop) * 14, 0, 6.3); ctx.stroke(); }
      ctx.globalAlpha = n.hub || !on ? 1 : .4 + .6 * age;
      var sel = st.sel === n.id;
      if (n.k === 'filiere') {
        var r = hubR(n); ctx.fillStyle = on ? INK : '#D9D9D3'; ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, 6.3); ctx.fill();
        ctx.lineWidth = 2 / k; ctx.strokeStyle = sel ? RED : '#fff'; ctx.stroke();
        label(n, ctx, k, r, 600, on ? INK : DIMTXT, 12.5, true);
      } else if (n.k === 'categorie') {
        var s = hubR(n) * .9; ctx.fillStyle = '#fff'; ctx.strokeStyle = sel ? RED : (on ? colorOf(n) : '#D9D9D3'); ctx.lineWidth = 2.2 / k;
        ctx.beginPath(); ctx.rect(n.x - s, n.y - s, 2 * s, 2 * s); ctx.fill(); ctx.stroke();
        label(n, ctx, k, s, 500, on ? SLATE : DIMTXT, 11, true);
      } else {
        var rr = (n.k === 'suivi' ? 3.6 : n.k === 'choc' ? 4.4 : 2.7) * (1 + pop * .8);
        ctx.fillStyle = col; ctx.strokeStyle = col; ctx.beginPath();
        if (n.k === 'texte') { ctx.rect(n.x - rr * .85, n.y - rr * .85, rr * 1.7, rr * 1.7); ctx.fill(); }
        else if (n.k === 'hors') { ctx.moveTo(n.x, n.y - rr * 1.1); ctx.lineTo(n.x + rr, n.y + rr * .8); ctx.lineTo(n.x - rr, n.y + rr * .8); ctx.closePath(); ctx.fill(); }
        else if (n.k === 'choc') { ctx.moveTo(n.x, n.y - rr); ctx.lineTo(n.x + rr, n.y); ctx.lineTo(n.x, n.y + rr); ctx.lineTo(n.x - rr, n.y); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 1.6 / k; ctx.stroke(); }
        else if (n.k === 'suivi') { ctx.arc(n.x, n.y, rr, 0, 6.3); ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 1.8 / k; ctx.stroke(); }
        else { ctx.arc(n.x, n.y, rr, 0, 6.3); ctx.fill(); }
        if (sel) { ctx.strokeStyle = RED; ctx.lineWidth = 2 / k; ctx.beginPath(); ctx.arc(n.x, n.y, rr + 3, 0, 6.3); ctx.stroke(); }
        if (sel || st.hover === n.id || (k > 4.5 && on && anyFocus())) label(n, ctx, k, rr, 500, INK, 10.5, false, 46);
      }
      ctx.globalAlpha = 1;
    }
    function label(n, ctx, k, r, w, c, px, box, cut) {
      var fs = px / k, txt = n.k === 'categorie' ? catLabel(n.l) : (cut && n.l.length > cut ? n.l.slice(0, cut - 1) + '…' : n.l);
      ctx.font = w + ' ' + fs + "px 'IBM Plex Sans',system-ui,sans-serif"; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      var y = n.y + r + 3 / k;
      if (box) { var tw = ctx.measureText(txt).width, pad = 3 / k; ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fillRect(n.x - tw / 2 - pad, y - pad / 2, tw + 2 * pad, fs * 1.25 + pad); }
      else { ctx.lineWidth = 3 / k; ctx.strokeStyle = 'rgba(255,255,255,.92)'; ctx.strokeText(txt, n.x, y); }
      ctx.fillStyle = c; ctx.fillText(txt, n.x, y);
    }
    function tip(n) {
      if (!n || !visible(n)) { tipEl.hidden = true; return; }
      tipEl.hidden = false;
      var deg = nb[n.id].filter(function (l) { return visible(l.source) && visible(l.target); }).length;
      tipEl.innerHTML = '<span class="k"><i class="sh sh-' + n.k + '"></i>' + t(n.k) + (n.d ? ' · ' + n.d : '') + '</span><b>' + esc(n.k === 'categorie' ? catLabel(n.l) : n.l) + '</b>' + (n.hub ? '<span class="k">' + deg + ' ' + t('linked') + '</span>' : (n.ty ? '<span class="k">' + esc(typeLabel(n.ty)) + '</span>' : ''));
    }
    ['ob-graph', 'ob-graph3'].forEach(function (id) { $(id).addEventListener('mousemove', function (e) { var b = this.getBoundingClientRect(); tipEl.style.left = Math.min(b.width - 300, e.clientX - b.left + 14) + 'px'; tipEl.style.top = (e.clientY - b.top + 14) + 'px'; }); });
    $('ob-zin').onclick = function () { if (st.view === '3d') { if (G3) G3.zoom(.75); } else G.zoom(G.zoom() * 1.4, 300); };
    $('ob-zout').onclick = function () { if (st.view === '3d') { if (G3) G3.zoom(1.33); } else G.zoom(G.zoom() / 1.4, 300); };
    $('ob-zfit').onclick = function () { if (st.view === '3d') { if (G3) G3.fit(); } else fit(600); };
    function isolate(n) {
      st.iso = n.id; isoSet = {}; isoSet[n.id] = 1; nb[n.id].forEach(function (l) { isoSet[l.source.id] = 1; isoSet[l.target.id] = 1; });
      st.sel = n.id; showNode(n); vis3();
      $('ob-iso').hidden = false; $('ob-iso').innerHTML = '<span>' + t('iso') + ' : <b>' + esc(n.k === 'categorie' ? catLabel(n.l) : n.l.slice(0, 60)) + '</b></span><button type="button">' + t('exitIso') + '</button>';
      $('ob-iso').querySelector('button').onclick = unisolate;
      if (st.view === '2d') setTimeout(function () { G.zoomToFit(600, 50, function (x) { return isoSet && isoSet[x.id]; }); }, 30); else if (G3) G3.fitIds(isoSet);
    }
    function unisolate() { st.iso = null; isoSet = null; $('ob-iso').hidden = true; vis3(); if (st.view === '2d') fit(600); else if (G3) G3.fit(); }

    function focus(n, fromClick) {
      if (!n) return; st.sel = n.id; st.focusCat = null; st.focusGrp = null; legend();
      if (isoSet && !isoSet[n.id]) unisolate();
      if (!NOM && isNom(n)) { NOM = true; ui(); drawHist(); vis3(); }
      if (!visible(n)) { if (DOC[n.k] && !st.types[n.k]) { st.types[n.k] = 1; ui(); } setT(2026.6); }
      if (st.view === '3d') { if (G3) { G3.focus(n); refresh3(); } }
      else { if (!fromClick || window.innerWidth < 900) G.centerAt(n.x, n.y, 700); if (!fromClick) G.zoom(Math.max(fitK * (n.hub ? 2.2 : 3.5), 1), 800); }
      showNode(n); hashSet({ n: n.id });
    }
    function defaultPanel() {
      var top = hubs.filter(function (h) { return h.k === 'filiere'; }).sort(function (a, b) { return b.dgv - a.dgv; }).slice(0, 12);
      panel.innerHTML = '<div class="ob-p"><span class="kick">' + t('reading') + '</span><p class="lead2">' + t('descr') + '</p><p class="mut">' + t(st.view === '3d' ? 'hint3' : 'hint') + '</p>' +
        '<ul class="ob-keys">' + ['filiere', 'categorie', 'cm', 'texte', 'hors', 'choc', 'suivi'].map(function (k) { return '<li><i class="sh sh-' + k + '"></i>' + t(k) + '</li>'; }).join('') + '</ul>' +
        '<span class="kick">' + t('start') + '</span><div class="ob-pills">' + top.map(function (h) { return '<button type="button" data-i="' + h.id + '">' + esc(h.l) + ' <b>' + h.dgv + '</b></button>'; }).join('') + '</div></div>';
      pills();
    }
    function pills() { panel.querySelectorAll('[data-i]').forEach(function (b) { b.onclick = function () { focus(nodes[+b.dataset.i]); }; }); }
    function showNode(n) {
      panel.innerHTML = '<div class="ob-p"><button type="button" class="ob-x" aria-label="' + t('close') + '">×</button>' + (n.hub ? hubCard(n, st.T) : docCard(n)) + '</div>';
      panel.querySelector('.ob-x').onclick = clearSel;
      pills(); wireCite(panel, n); panel.scrollTop = 0;
      if (window.innerWidth < 900) panel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }

    // --- vue 3D : plan des filières au sol, hauteur = date (code dans vue3d/cube.js)
    var g3el = $('ob-graph3'), labEl = $('ob-labels'), cam3 = $('ob-cam');
    function bar3() {
      if (!cam3) return; cam3.hidden = st.view !== '3d' || !G3; if (cam3.hidden) return;
      cam3.innerHTML = '<div class="seg">' + ['cube', 'carte', 'frise'].map(function (v) { return '<button type="button" data-v="' + v + '"' + (G3.view() === v ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + '>' + t('v_' + v) + '</button>'; }).join('') + '</div><p>' + t('c_' + G3.view()) + '</p>';
      cam3.querySelectorAll('button').forEach(function (b) { b.onclick = function () { G3.setView(b.dataset.v); bar3(); }; });
    }
    function setView(v) {
      if (v === st.view) return; st.view = v; st.hover = null; ui();
      root.hidden = v === '3d'; g3el.hidden = v !== '3d'; labEl.hidden = v !== '3d'; tipEl.hidden = true;
      if (v === '3d') { G.pauseAnimation(); if (!G3) load3(); else { G3.resume(); vis3(); } }
      else { if (G3) G3.pause(); G.resumeAnimation(); }
      bar3(); if (st.sel == null) defaultPanel();
    }
    function load3() {
      var msg = function (x) { g3el.innerHTML = '<p class="ob-err">' + x + '</p>'; };
      msg(L() === 'en' ? 'Loading the 3D view…' : 'Chargement de la vue 3D…');
      var ko = function () { msg(L() === 'en' ? 'This browser cannot display the 3D view. The 2D view contains the same decisions.' : 'Ce navigateur ne peut pas afficher la vue 3D. La vue 2D contient les mêmes décisions.'); };
      var sc = document.createElement('script'); sc.src = 'assets/observatoire-3d.min.js?v=2'; sc.onerror = ko;
      sc.onload = function () { try { g3el.innerHTML = ''; G3 = ObsCube.create(g3el, labEl, { nodes: nodes, nb: nb, visible: visible, lit: lit, colorOf: colorOf, state: st, reduce: reduce, when: when,
        name: function (n) { return n.k === 'categorie' ? catLabel(n.l) : n.l; }, hover: hover3, click: click3, empty: clearSel }); if (st.view !== '3d') G3.pause(); vis3(); bar3(); if (st.sel != null) G3.focus(nodes[st.sel]); } catch (e) { G3 = null; if (window.console) console.error(e); ko(); } };
      document.head.appendChild(sc);
    }
    function hover3(n) { var id = n ? n.id : null; if (st.hover === id) return; st.hover = id; tip(n); refresh3(); }
    function click3(n) { var now = Date.now(); if (lastClick.id === n.id && now - lastClick.t < 380) { isolate(n); lastClick = { id: null, t: 0 }; return; } lastClick = { id: n.id, t: now }; focus(n, true); }
    function refresh3() { if (G3) G3.refresh(); }
    function vis3() { if (G3) { G3.time(st.playing); G3.refresh(); } }

    ui(); defaultPanel();
    var h0 = hashGet();
    if (h0.n != null && nodes[+h0.n]) setTimeout(function () { focus(nodes[+h0.n]); }, 800);
    else if (!reduce) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); setTimeout(play, 900); } }, { threshold: .45 }); io.observe(root); }
    hooks.push(function () { ui(); bar3(); if (G3) G3.names(); if (st.sel != null) showNode(nodes[st.sel]); else defaultPanel(); });
  }

  /* ---------- groupes et chronologie (page réseau) ---------- */
  function groupsSection() {
    function render() {
      var el = $('ob-groups'), mx = D.groups[0].n;
      el.innerHTML = D.groups.map(function (g) { return '<div class="ob-g"><i style="background:' + grpColor(g.id) + '"></i><b>' + esc(g[L()]) + '</b><span class="mut">' + g.docs + ' ' + t('decisions') + (g.chocs ? ' · ' + g.chocs + ' ' + t('choc').toLowerCase() : '') + '</span><span class="gbar"><span style="width:' + (100 * g.n / mx).toFixed(0) + '%;background:' + grpColor(g.id) + '"></span></span></div>'; }).join('');
      var q = $('ob-quality'); if (q) q.innerHTML = '<b>' + D.meta.extracted + ' %</b> ' + (L() === 'en' ? 'of the links are read directly from the database (value-chain or category column);' : 'des liens sont lus directement dans la base (colonne Filière ou Catégorie) ;') + ' <b>' + D.meta.inferred + ' %</b> ' + (L() === 'en' ? 'are inferred from the title or summary and drawn dashed.' : 'sont déduits du titre ou du résumé et tracés en pointillés.');
    }
    render(); hooks.push(render);
  }
  function chrono() {
    function render() {
      var el = $('ob-chrono'), cats = Object.keys(CATC), W = 1100, H = 330, pl = 30, pr = 10, top = 26, base = 240, bw = (W - pl - pr) / YEARS.length;
      var docs = nodes.filter(function (n) { return TXT[n.k]; });
      var mx = 0, data = YEARS.map(function (y) { var o = {}, tot = 0; docs.forEach(function (d) { if (Math.floor(d.t0) === y) { o[d.c] = (o[d.c] || 0) + 1; tot++; } }); mx = Math.max(mx, tot); o._t = tot; return o; });
      var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img">';
      [0, .5, 1].forEach(function (f) { var y = base - (base - top) * f; s += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y + '" y2="' + y + '" stroke="#ECECE8"/>'; });
      data.forEach(function (o, i) {
        var x = pl + i * bw + bw * .18, w = bw * .64, y = base;
        s += '<g class="col" style="transition-delay:' + (i * 70) + 'ms">';
        cats.forEach(function (c) { var v = o[c] || 0; if (!v) return; var h = (base - top) * v / mx; y -= h; s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + CATC[c] + '"><title>' + YEARS[i] + ' · ' + catLabel(c) + ' : ' + v + '</title></rect>'; });
        s += '<text class="tot" x="' + (x + w / 2) + '" y="' + (y - 7) + '" text-anchor="middle">' + o._t + '</text></g><text class="ax" x="' + (x + w / 2) + '" y="' + (base + 18) + '" text-anchor="middle">' + YEARS[i] + (YEARS[i] === 2026 ? '*' : '') + '</text>';
      });
      var ch = nodes.filter(function (n) { return n.k === 'choc'; }).sort(function (a, b) { return a.t0 - b.t0; }), lane = {};
      s += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + (base + 42) + '" y2="' + (base + 42) + '" stroke="#DCDCD6"/>';
      ch.forEach(function (c) { var x = pl + (c.t0 - 2016) * bw, k = Math.round(x / 18), row = lane[k] = (lane[k] || 0) + 1, y = base + 34 + (row - 1) * 14;
        s += '<a href="observatoire.html#n=' + c.id + '"><g class="shock"><path d="M' + x + ' ' + (y - 5) + 'l5 5-5 5-5-5z" fill="#fff" stroke="' + SHOCK + '" stroke-width="1.6"/><title>' + esc((c.db || '') + ' · ' + c.l) + '</title></g></a>'; });
      s += '<text class="ax" x="' + pl + '" y="' + (H - 4) + '">' + (L() === 'en' ? '◇ external shocks (hover for details)    * 2026: until 24 May' : '◇ chocs externes (survoler pour le détail)    * 2026 : jusqu’au 24 mai') + '</text></svg>';
      el.innerHTML = s;
      $('ob-chrono-leg').innerHTML = cats.map(function (c) { return '<span><i style="background:' + CATC[c] + '"></i>' + catLabel(c) + '</span>'; }).join('');
    }
    render(); hooks.push(render);
    var el = $('ob-chrono'), io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { el.classList.add('in'); io.disconnect(); } }, { threshold: .3 }); io.observe(el);
  }

  /* =================== 2. PARCOURS ET COMPARAISON =================== */
  function pathPage() {
    var h0 = hashGet();
    var sel = (h0.f || 'Coton').split('|').map(filiereByName).filter(Boolean).slice(0, 3);
    if (!sel.length) sel = [filiereByName('Coton')];
    var opt = { nom: h0.nom === '1' };
    var detail = $('ob-path-detail');
    function chips() {
      var fl = hubs.filter(function (h) { return h.k === 'filiere'; }).sort(function (a, b) { return a.l.localeCompare(b.l, 'fr'); });
      $('ob-path-chips').innerHTML = fl.map(function (h) { var on = sel.indexOf(h) >= 0; return '<button type="button" class="ob-chip' + (on ? ' on' : '') + '" data-i="' + h.id + '">' + esc(h.l) + ' <b>' + h.dgv + '</b></button>'; }).join('');
      $('ob-path-chips').querySelectorAll('button').forEach(function (b) { b.onclick = function () {
        var h = nodes[+b.dataset.i], i = sel.indexOf(h);
        if (i >= 0) { if (sel.length > 1) sel.splice(i, 1); } else { if (sel.length >= 3) sel.shift(); sel.push(h); }
        render(); }; });
      $('ob-path-nom').checked = opt.nom;
    }
    $('ob-path-nom').onchange = function () { opt.nom = this.checked; render(); };
    $('ob-path-link').onclick = function () { copyText(location.href, this); };
    $('ob-path-csv').onclick = function () {
      var rows = [['filiere', 'date', 'nature', 'type_de_mesure', 'intitule', 'source']];
      sel.forEach(function (f) { items(f).forEach(function (d) { rows.push([f.l, d.d || d.db || '', t(d.k), typeLabel(d.ty), d.l, srcUrl(d)]); }); });
      download('parcours_' + sel.map(function (f) { return norm(f.l).replace(/[^a-z]+/g, '-'); }).join('_') + '.csv', csv(rows));
    };
    function items(f) { return nb[f.id].map(function (l) { return l.source; }).filter(function (d) { return DOC[d.k] && (opt.nom || d.ty !== 'nomination'); }).sort(function (a, b) { return a.t0 - b.t0; }); }
    var X0 = 2016, X1 = 2026.6, LW = 230;
    function render() {
      hashSet({ f: sel.map(function (f) { return f.l; }).join('|'), nom: opt.nom ? 1 : '' });
      chips();
      var W = 1180, X = function (v) { return LW + (Math.max(X0, Math.min(X1, v)) - X0) / (X1 - X0) * (W - LW - 16); };
      var out = '';
      sel.forEach(function (f) {
        var its = items(f), sv = its.filter(function (d) { return d.k === 'suivi'; }), ch = its.filter(function (d) { return d.k === 'choc'; }), docs = its.filter(function (d) { return TXT[d.k]; });
        var lanes = []; D.types.forEach(function (ty) { var ds = docs.filter(function (d) { return d.ty === ty.id; }); if (ds.length) lanes.push([ty, ds]); });
        var rowH = 26, y = 34, s = '';
        // axe
        var axis = function (yy) { var a = ''; YEARS.forEach(function (yr) { a += '<line x1="' + X(yr) + '" x2="' + X(yr) + '" y1="22" y2="' + yy + '" stroke="#EFEFEA"/><text class="ax" x="' + X(yr) + '" y="14" text-anchor="middle">' + yr + '</text>'; }); return a; };
        // chocs
        if (ch.length) { s += '<text class="ln" x="0" y="' + (y + 4) + '">' + t('choc') + '</text>'; ch.forEach(function (c) { var x = X(c.t0), x2 = c.fn ? X(when(c.fn) || c.t0) : null; if (x2 && x2 > x + 2) s += '<line x1="' + x + '" x2="' + x2 + '" y1="' + y + '" y2="' + y + '" stroke="' + SHOCK + '" stroke-width="3" opacity=".25"/>'; s += '<g class="pt" data-i="' + c.id + '"><path d="M' + x + ' ' + (y - 6) + 'l6 6-6 6-6-6z" fill="#fff" stroke="' + SHOCK + '" stroke-width="1.6"/><title>' + esc((c.db || '') + ' · ' + c.l) + '</title></g>'; }); y += rowH + 4; }
        // décisions suivies : chemin des étapes
        sv.forEach(function (d) {
          var ep = (d.ep || []).map(function (e) { return [when(e[0]), e[1], e[0]]; }).filter(function (e) { return e[0]; });
          if (!ep.length) ep = [[d.t0, d.l, d.d]];
          s += '<text class="ln sv" x="0" y="' + (y + 4) + '"><title>' + esc(d.l) + '</title>' + esc(d.l.length > 34 ? d.l.slice(0, 33) + '…' : d.l) + '</text>';
          s += '<line x1="' + X(ep[0][0]) + '" x2="' + X(ep[ep.length - 1][0]) + '" y1="' + y + '" y2="' + y + '" stroke="' + SLATE + '" stroke-width="2"/>';
          ep.forEach(function (e, k) { s += '<g class="pt" data-i="' + d.id + '"><circle cx="' + X(e[0]) + '" cy="' + y + '" r="4.5" fill="' + (k === ep.length - 1 ? SLATE : '#fff') + '" stroke="' + SLATE + '" stroke-width="1.8"/><title>' + esc(e[2] + ' · ' + e[1]) + '</title></g>'; });
          if (d.st) s += '<text class="stt" x="' + (X(ep[ep.length - 1][0]) + 9) + '" y="' + (y + 4) + '">' + esc(d.st) + '</text>';
          y += rowH;
        });
        if (sv.length) y += 6;
        // lignes par type de mesure
        lanes.forEach(function (p) {
          var ty = p[0], ds = p[1], col = TYC[ty.id];
          s += '<text class="ln" x="0" y="' + (y + 4) + '"><tspan fill="' + col + '">●</tspan> ' + esc(ty[L()].length > 32 ? ty[L()].slice(0, 31) + '…' : ty[L()]) + ' <tspan class="mut">' + ds.length + '</tspan></text>';
          s += '<polyline points="' + ds.map(function (d) { return X(d.t0).toFixed(1) + ',' + y; }).join(' ') + '" fill="none" stroke="' + col + '" stroke-width="1.4" opacity=".55"/>';
          ds.forEach(function (d) { var x = X(d.t0), sh = d.k === 'texte' ? '<rect x="' + (x - 4) + '" y="' + (y - 4) + '" width="8" height="8" fill="' + col + '"/>' : d.k === 'hors' ? '<path d="M' + x + ' ' + (y - 5) + 'l5 8.5h-10z" fill="' + col + '"/>' : '<circle cx="' + x + '" cy="' + y + '" r="4.3" fill="' + col + '"/>';
            s += '<g class="pt" data-i="' + d.id + '">' + sh + '<title>' + esc((d.d || '') + ' · ' + d.l) + '</title></g>'; });
          y += rowH;
        });
        // séries
        var series = (D.stats[f.l] || []), sh = '';
        series.forEach(function (sr) {
          var pts = sr.x.map(function (x, i) { return [+String(x).slice(0, 4) + .5, sr.y[i]]; }).filter(function (p) { return p[1] != null && p[0] >= 2014; });
          if (pts.length < 2) return;
          var vals = pts.map(function (p) { return p[1]; }), lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals); if (hi === lo) { hi++; lo--; }
          var h = 54, yy = y + 10, Y = function (v) { return yy + h - (v - lo) / (hi - lo) * h; };
          sh += '<text class="ln" x="0" y="' + (yy + 10) + '">' + esc(sr.lab.length > 32 ? sr.lab.slice(0, 31) + '…' : sr.lab) + '</text><text class="ln mut" x="0" y="' + (yy + 26) + '">' + esc(sr.unit) + '</text>';
          sh += '<line x1="' + LW + '" x2="' + (W - 16) + '" y1="' + (yy + h) + '" y2="' + (yy + h) + '" stroke="#E4E4DF"/>';
          sh += '<polyline points="' + pts.filter(function (p) { return p[0] >= X0; }).map(function (p) { return X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1); }).join(' ') + '" fill="none" stroke="' + INK + '" stroke-width="1.7"/>';
          pts.filter(function (p) { return p[0] >= X0; }).forEach(function (p) { sh += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="2.3" fill="#fff" stroke="' + INK + '" stroke-width="1.2"><title>' + Math.floor(p[0]) + ' : ' + fmt(p[1]) + ' ' + esc(sr.unit) + '</title></circle>'; });
          var a = pts.filter(function (p) { return p[0] >= X0; }); if (a.length) { var la = a[a.length - 1]; sh += '<text class="vl" x="' + (X(la[0]) + 6) + '" y="' + (Y(la[1]) + 4) + '">' + fmt(la[1]) + '</text>'; }
          y += h + 22;
        });
        if (series.length) y += 6;
        var svg = '<svg viewBox="0 0 ' + W + ' ' + (y + 6) + '" class="ob-lanes" role="img" aria-label="' + esc(f.l) + '"><rect x="' + LW + '" y="22" width="' + (W - LW - 16) + '" height="' + (y - 22) + '" fill="#FCFCFA"/>' + axis(y) + s + sh + '</svg>';
        var nT = docs.length;
        out += '<article class="ob-pblock"><header><h3>' + esc(f.l) + '</h3><span class="mut">' + nT + ' ' + t('decisions') + (sv.length ? ' · ' + sv.length + ' ' + (sv.length > 1 ? t('suivi').toLowerCase() : (L() === 'en' ? 'tracked decision' : 'décision suivie')) : '') + (ch.length ? ' · ' + ch.length + ' ' + (ch.length > 1 ? t('choc').toLowerCase() : (L() === 'en' ? 'external shock' : 'choc externe')) : '') + '</span>' + (D.notes[f.l] ? '<p class="ob-note">' + esc(D.notes[f.l]) + '</p>' : '') + '</header>' + (nT || sv.length ? svg : '<p class="mut">' + t('none') + '</p>') + '</article>';
      });
      $('ob-path-out').innerHTML = out;
      $('ob-path-out').querySelectorAll('.pt').forEach(function (g) { g.onclick = function () { var n = nodes[+g.dataset.i]; detail.innerHTML = '<div class="ob-p"><button type="button" class="ob-x" aria-label="' + t('close') + '">×</button>' + docCard(n, { net: 1 }) + '</div>'; detail.hidden = false; wireCite(detail, n);
        detail.querySelector('.ob-x').onclick = function () { detail.hidden = true; }; detail.querySelectorAll('[data-i]').forEach(function (b) { b.onclick = function () { var h = nodes[+b.dataset.i]; if (sel.indexOf(h) < 0) { if (sel.length >= 3) sel.shift(); sel.push(h); render(); } }; }); }; });
    }
    render(); hooks.push(render);
  }

  /* =================== 3. LIEN ENTRE DEUX ÉLÉMENTS =================== */
  function linkPage() {
    var A = null, B = null, h0 = hashGet();
    if (h0.a != null && nodes[+h0.a]) A = nodes[+h0.a]; if (h0.b != null && nodes[+h0.b]) B = nodes[+h0.b];
    function show() { $('ob-la').value = A ? (A.k === 'categorie' ? catLabel(A.l) : A.l) : ''; $('ob-lb').value = B ? (B.k === 'categorie' ? catLabel(B.l) : B.l) : ''; }
    picker($('ob-la'), $('ob-lar'), function (n) { A = n; show(); go(); });
    picker($('ob-lb'), $('ob-lbr'), function (n) { B = n; show(); go(); });
    $('ob-lcat').onchange = go;
    $('ob-lswap').onclick = function () { var x = A; A = B; B = x; show(); go(); };
    function paths(a, b, allowCat) {
      // recherche en largeur, tous les plus courts chemins (au plus 6)
      var dist = {}, prev = {}, q = [a.id]; dist[a.id] = 0; prev[a.id] = [];
      while (q.length) { var u = q.shift(); if (u === b.id) continue;
        nb[u].forEach(function (l) { var v = l.source.id === u ? l.target.id : l.source.id; var vn = nodes[v]; if (!allowCat && vn.k === 'categorie' && v !== b.id) return;
          if (dist[v] == null) { dist[v] = dist[u] + 1; prev[v] = [[u, l]]; q.push(v); } else if (dist[v] === dist[u] + 1) prev[v].push([u, l]); }); }
      if (dist[b.id] == null) return [];
      var res = [];
      (function back(v, acc) { if (res.length >= 6) return; if (v === a.id) { res.push(acc.slice().reverse()); return; } prev[v].forEach(function (p) { back(p[0], acc.concat([[v, p[1]]])); }); })(b.id, []);
      return res;
    }
    function relTxt(r) { var m = { 'concerne': L() === 'en' ? 'concerns' : 'concerne', 'relève de': L() === 'en' ? 'belongs to' : 'relève de', 'touche': L() === 'en' ? 'affects' : 'touche', 'suit la décision': L() === 'en' ? 'tracks the decision' : 'suit la décision' }; return m[r] || r; }
    function card(n) { return '<div class="ob-lcard" data-i="' + n.id + '"><span class="kick"><i class="sh sh-' + n.k + '"></i>' + t(n.k) + (n.d ? ' · ' + n.d : n.db ? ' · ' + n.db : '') + '</span><b>' + esc(n.k === 'categorie' ? catLabel(n.l) : n.l) + '</b>' + (n.ty ? '<span class="mut sm">' + esc(typeLabel(n.ty)) + '</span>' : '') + '</div>'; }
    function go() {
      hashSet({ a: A ? A.id : '', b: B ? B.id : '' });
      var out = $('ob-lout');
      if (!A || !B) { out.innerHTML = '<p class="mut">' + (L() === 'en' ? 'Choose two items: a decision, a decree, an external shock, a value chain or a category.' : 'Choisissez deux éléments : une décision, un décret, un choc extérieur, une filière ou une catégorie.') + '</p>'; return; }
      if (A === B) { out.innerHTML = '<p class="mut">' + (L() === 'en' ? 'Choose two different items.' : 'Choisissez deux éléments différents.') + '</p>'; return; }
      var ps = paths(A, B, $('ob-lcat').checked);
      if (!ps.length && !$('ob-lcat').checked) { ps = paths(A, B, true); }
      if (!ps.length) { out.innerHTML = '<p class="mut">' + (L() === 'en' ? 'No link between these two items in the database.' : 'Aucun lien entre ces deux éléments dans la base.') + '</p>'; return; }
      var steps = ps[0].length;
      var h = '<p class="ob-lsum"><b>' + steps + '</b> ' + (L() === 'en' ? 'step(s) · ' : 'étape(s) · ') + '<b>' + ps.length + (ps.length >= 6 ? '+' : '') + '</b> ' + (L() === 'en' ? 'shortest path(s) found' : 'chemin(s) le(s) plus court(s) trouvé(s)') + '</p>';
      ps.slice(0, 3).forEach(function (p, k) {
        h += '<div class="ob-lpath"><span class="kick">' + (L() === 'en' ? 'Path ' : 'Chemin ') + (k + 1) + '</span><div class="ob-lrow">' + card(A);
        p.forEach(function (st) { h += '<div class="ob-larrow' + (st[1].inf ? ' inf' : '') + '"><span>' + relTxt(st[1].rel) + (st[1].inf ? ' · ' + t('inferred') : '') + '</span></div>' + card(nodes[st[0]]); });
        h += '</div></div>';
      });
      // filières en commun
      if (DOC[A.k] && DOC[B.k]) { var fa = fils(A), fb = fils(B), com = fa.filter(function (x) { return fb.indexOf(x) >= 0; }); if (com.length) h += '<p class="mut">' + (L() === 'en' ? 'Value chains in common: ' : 'Filières en commun : ') + com.map(function (x) { return '<a href="observatoire-parcours.html#f=' + encodeURIComponent(x.l) + '">' + esc(x.l) + '</a>'; }).join(', ') + '</p>'; }
      h += '<p class="mut sm">' + (L() === 'en' ? 'A path shows that two items are linked in the database (same value chain, same category, tracking sheet). It says nothing about cause and effect.' : 'Un chemin montre que deux éléments sont reliés dans la base (même filière, même catégorie, fiche de suivi). Il ne dit rien d’une cause ni d’un effet.') + '</p>';
      out.innerHTML = h;
      out.querySelectorAll('.ob-lcard').forEach(function (c) { c.onclick = function () { var n = nodes[+c.dataset.i], d = $('ob-ldetail'); d.hidden = false; d.innerHTML = '<div class="ob-p"><button type="button" class="ob-x" aria-label="' + t('close') + '">×</button>' + (n.hub ? '<span class="kick">' + t(n.k) + '</span><h3>' + esc(n.k === 'categorie' ? catLabel(n.l) : n.l) + '</h3><a class="ob-src" href="' + (n.k === 'filiere' ? 'observatoire-parcours.html#f=' + encodeURIComponent(n.l) : 'observatoire.html#n=' + n.id) + '">' + (n.k === 'filiere' ? t('path') : t('inNet')) + ' →</a>' : docCard(n, { net: 1 })) + '</div>'; wireCite(d, n); d.querySelector('.ob-x').onclick = function () { d.hidden = true; }; }; });
    }
    // exemples tirés de la base
    var ex = [], find = function (re, k) { for (var i = 0; i < nodes.length; i++) if ((!k || nodes[i].k === k) && re.test(nodes[i].l)) return nodes[i]; return null; };
    [[find(/Nigeria/i, 'choc'), filiereByName('Soja')], [find(/Ukraine/i, 'choc'), filiereByName('Coton')], [find(/cajou/i, 'choc'), filiereByName('Soja')], [find(/H5N1|aviaire/i, 'choc'), filiereByName('Élevage')]].forEach(function (p) { if (p[0] && p[1]) ex.push(p); });
    function exUI() { $('ob-lex').innerHTML = '<span class="mut sm">' + (L() === 'en' ? 'Examples:' : 'Exemples :') + '</span>' + ex.map(function (p, i) { return '<button type="button" data-k="' + i + '">' + esc(p[0].l.slice(0, 42)) + ' → ' + esc(p[1].l) + '</button>'; }).join(''); $('ob-lex').querySelectorAll('button').forEach(function (b) { b.onclick = function () { A = ex[+b.dataset.k][0]; B = ex[+b.dataset.k][1]; show(); go(); }; }); }
    exUI(); show(); go(); hooks.push(function () { exUI(); show(); go(); });
  }

  /* =================== 4. TABLEAUX =================== */
  function heatPage() {
    var opt = { kinds: { cm: 1, texte: 1, hors: 1 }, nom: false, mode: 'year' };
    function data() {
      var fl = hubs.filter(function (h) { return h.k === 'filiere'; });
      var cols = opt.mode === 'year' ? YEARS.map(function (y) { return { id: y, lab: String(y) }; }) : D.types.filter(function (x) { return opt.nom || x.id !== 'nomination'; }).map(function (x) { return { id: x.id, lab: x[L()] }; });
      var rows = fl.map(function (f) { var ds = nb[f.id].map(function (l) { return l.source; }).filter(function (d) { return opt.kinds[d.k] && (opt.nom || d.ty !== 'nomination'); });
        var vals = cols.map(function (c) { return ds.filter(function (d) { return opt.mode === 'year' ? Math.floor(d.t0) === c.id : d.ty === c.id; }).length; });
        return { f: f, vals: vals, tot: vals.reduce(function (a, b) { return a + b; }, 0) }; }).filter(function (r) { return r.tot; }).sort(function (a, b) { return b.tot - a.tot; });
      return { cols: cols, rows: rows };
    }
    function render() {
      var tb = data(), mx = 1; tb.rows.forEach(function (r) { r.vals.forEach(function (v) { mx = Math.max(mx, v); }); });
      $('ob-heat-kinds').innerHTML = ['cm', 'texte', 'hors'].map(function (k) { return '<button type="button" class="ob-chip' + (opt.kinds[k] ? ' on' : '') + '" data-k="' + k + '"><i class="sh sh-' + k + '"></i>' + t(k) + '</button>'; }).join('');
      $('ob-heat-kinds').querySelectorAll('button').forEach(function (b) { b.onclick = function () { opt.kinds[b.dataset.k] = opt.kinds[b.dataset.k] ? 0 : 1; render(); }; });
      $('ob-heat-mode').innerHTML = '<button type="button" data-m="year"' + (opt.mode === 'year' ? ' class="on"' : '') + '>' + (L() === 'en' ? 'Value chain × year' : 'Filière × année') + '</button><button type="button" data-m="type"' + (opt.mode === 'type' ? ' class="on"' : '') + '>' + (L() === 'en' ? 'Value chain × measure type' : 'Filière × type de mesure') + '</button>';
      $('ob-heat-mode').querySelectorAll('button').forEach(function (b) { b.onclick = function () { opt.mode = b.dataset.m; render(); }; });
      var colTot = tb.cols.map(function (c, i) { return tb.rows.reduce(function (a, r) { return a + r.vals[i]; }, 0); });
      var h = '<table class="ob-hm' + (opt.mode === 'type' ? ' ty' : '') + '"><thead><tr><th></th>' + tb.cols.map(function (c) { return '<th><span>' + esc(c.lab) + '</span></th>'; }).join('') + '<th class="tot">Total</th></tr></thead><tbody>';
      tb.rows.forEach(function (r) {
        h += '<tr><th><a href="observatoire-parcours.html#f=' + encodeURIComponent(r.f.l) + '">' + esc(r.f.l) + '</a></th>' + r.vals.map(function (v, i) {
          var a = v ? .1 + .9 * Math.sqrt(v / mx) : 0, dark = a > .55;
          var q = opt.mode === 'year' ? 'f=' + encodeURIComponent(r.f.l) + '&y0=' + tb.cols[i].id + '&y1=' + tb.cols[i].id : 'f=' + encodeURIComponent(r.f.l) + '&ty=' + tb.cols[i].id;
          return '<td style="background:rgba(62,92,118,' + a.toFixed(2) + ');color:' + (dark ? '#fff' : INK) + '">' + (v ? '<a href="observatoire-base.html#' + q + (opt.nom ? '&nom=1' : '') + '" title="' + esc(r.f.l + ' · ' + tb.cols[i].lab + ' : ' + v) + '">' + v + '</a>' : '') + '</td>';
        }).join('') + '<td class="tot">' + r.tot + '</td></tr>';
      });
      h += '</tbody><tfoot><tr><th>Total</th>' + colTot.map(function (v) { return '<td class="tot">' + v + '</td>'; }).join('') + '<td class="tot">' + colTot.reduce(function (a, b) { return a + b; }, 0) + '</td></tr></tfoot></table>';
      $('ob-heat').innerHTML = h;
      $('ob-heat-nom').checked = opt.nom;
      $('ob-heat-csv').onclick = function () { var rows = [['filiere'].concat(tb.cols.map(function (c) { return c.lab; })).concat(['total'])]; tb.rows.forEach(function (r) { rows.push([r.f.l].concat(r.vals).concat([r.tot])); }); download('observatoire_' + (opt.mode === 'year' ? 'filiere_annee' : 'filiere_type') + '.csv', csv(rows)); };
    }
    $('ob-heat-nom').onchange = function () { opt.nom = this.checked; render(); };
    render(); hooks.push(render);
  }

  /* =================== 5. BASE, RECHERCHE ET CORPUS =================== */
  function basePage() {
    var h0 = hashGet(), page = 0, PER = 50, open = {};
    var corpus = {}; try { (JSON.parse(localStorage.getItem('obsCorpus') || '[]')).forEach(function (i) { corpus[i] = 1; }); } catch (e) {}
    var saveC = function () { try { localStorage.setItem('obsCorpus', JSON.stringify(Object.keys(corpus))); } catch (e) {} };
    var F = { q: h0.q || '', y0: h0.y0 || '2016', y1: h0.y1 || '2026', f: h0.f || '', ty: h0.ty || '', c: h0.c || '', nv: h0.nv || '', k: h0.k || 'cm,texte,hors', nom: h0.nom === '1' };
    var fl = hubs.filter(function (h) { return h.k === 'filiere'; }).sort(function (a, b) { return a.l.localeCompare(b.l, 'fr'); });
    var levels = []; nodes.forEach(function (n) { if (DOC[n.k] && n.nv && levels.indexOf(n.nv) < 0) levels.push(n.nv); }); levels.sort();
    function opts(list, cur, all) { return '<option value="">' + all + '</option>' + list.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(cur) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join(''); }
    function form() {
      var all = L() === 'en' ? 'All' : 'Toutes';
      $('ob-bq').value = F.q; $('ob-bq').placeholder = L() === 'en' ? 'Words in the title, summary or key figures…' : 'Mots dans l’intitulé, le résumé ou les chiffres clés…';
      $('ob-by0').innerHTML = YEARS.map(function (y) { return '<option' + (String(y) === F.y0 ? ' selected' : '') + '>' + y + '</option>'; }).join('');
      $('ob-by1').innerHTML = YEARS.map(function (y) { return '<option' + (String(y) === F.y1 ? ' selected' : '') + '>' + y + '</option>'; }).join('');
      $('ob-bf').innerHTML = opts(fl.map(function (h) { return [h.l, h.l]; }), F.f, all);
      $('ob-bty').innerHTML = opts(D.types.map(function (x) { return [x.id, x[L()]]; }), F.ty, L() === 'en' ? 'All' : 'Tous');
      $('ob-bc').innerHTML = opts(Object.keys(CATC).map(function (c) { return [c, catLabel(c)]; }), F.c, all);
      $('ob-bnv').innerHTML = opts(levels.map(function (v) { return [v, v]; }), F.nv, L() === 'en' ? 'All' : 'Tous');
      var ks = F.k.split(',');
      $('ob-bk').innerHTML = ['cm', 'texte', 'hors', 'choc', 'suivi'].map(function (k) { return '<label><input type="checkbox" value="' + k + '"' + (ks.indexOf(k) >= 0 ? ' checked' : '') + '> <i class="sh sh-' + k + '"></i>' + t(k) + '</label>'; }).join('');
      $('ob-bnom').checked = F.nom;
    }
    function read() {
      F.q = $('ob-bq').value.trim(); F.y0 = $('ob-by0').value; F.y1 = $('ob-by1').value; F.f = $('ob-bf').value; F.ty = $('ob-bty').value; F.c = $('ob-bc').value; F.nv = $('ob-bnv').value; F.nom = $('ob-bnom').checked;
      F.k = [].map.call(document.querySelectorAll('#ob-bk input:checked'), function (i) { return i.value; }).join(',');
      if (+F.y0 > +F.y1) { var x = F.y0; F.y0 = F.y1; F.y1 = x; }
      page = 0; render();
    }
    ['ob-by0', 'ob-by1', 'ob-bf', 'ob-bty', 'ob-bc', 'ob-bnv', 'ob-bnom'].forEach(function (id) { $(id).onchange = read; });
    $('ob-bk').onchange = read;
    var tmr; $('ob-bq').oninput = function () { clearTimeout(tmr); tmr = setTimeout(read, 220); };
    $('ob-breset').onclick = function () { F = { q: '', y0: '2016', y1: '2026', f: '', ty: '', c: '', nv: '', k: 'cm,texte,hors', nom: false }; form(); page = 0; render(); };
    function results() {
      var ks = F.k.split(','), qs = norm(F.q).split(/\s+/).filter(Boolean), fh = F.f ? filiereByName(F.f) : null;
      return nodes.filter(function (n) {
        if (!DOC[n.k] || ks.indexOf(n.k) < 0) return false;
        var y = Math.floor(n.t0); if (y < +F.y0 || y > +F.y1) return false;
        if (!F.nom && n.ty === 'nomination' && F.ty !== 'nomination') return false;
        if (F.ty && n.ty !== F.ty) return false; if (F.c && n.c !== F.c) return false; if (F.nv && n.nv !== F.nv) return false;
        if (fh && !nb[n.id].some(function (l) { return l.target === fh; })) return false;
        if (qs.length) { var hay = norm(n.l + ' ' + (n.r || '') + ' ' + (n.ch || '') + ' ' + (n.no || '') + ' ' + (n.ac || '') + ' ' + (n.et || '')); if (!qs.every(function (q) { return hay.indexOf(q) >= 0; })) return false; }
        return true;
      }).sort(function (a, b) { return b.t0 - a.t0; });
    }
    function rowsFor(list) { var r = [['id', 'date', 'nature', 'type_de_mesure', 'categorie', 'filieres', 'intitule', 'numero', 'institution', 'resume', 'chiffres_cles', 'niveau_de_source', 'source', 'lien_observatoire']];
      list.forEach(function (n) { r.push([n.id, n.d || n.db || '', t(n.k), typeLabel(n.ty), n.c ? catLabel(n.c) : '', fils(n).map(function (f) { return f.l; }).join(' | '), n.l, n.no || '', n['in'] || n.ac || '', n.r || '', n.ch || '', n.nv || '', srcUrl(n) || n.s || '', OBS_URL + '#n=' + n.id]); }); return r; }
    function render() {
      hashSet({ q: F.q, y0: F.y0 !== '2016' ? F.y0 : '', y1: F.y1 !== '2026' ? F.y1 : '', f: F.f, ty: F.ty, c: F.c, nv: F.nv, k: F.k !== 'cm,texte,hors' ? F.k : '', nom: F.nom ? 1 : '' });
      var res = results(), pages = Math.max(1, Math.ceil(res.length / PER)); page = Math.min(page, pages - 1);
      var nC = Object.keys(corpus).length;
      $('ob-bcount').innerHTML = '<b>' + res.length + '</b> ' + (L() === 'en' ? 'results' : 'résultats');
      $('ob-bcorpus').innerHTML = (L() === 'en' ? 'My corpus: ' : 'Mon corpus : ') + '<b>' + nC + '</b>';
      var sl = res.slice(page * PER, page * PER + PER);
      var h = '<table class="ob-bt"><thead><tr><th class="ck"><input type="checkbox" id="ob-ball" aria-label="' + (L() === 'en' ? 'Select page' : 'Cocher la page') + '"></th><th>Date</th><th>' + (L() === 'en' ? 'Title' : 'Intitulé') + '</th><th>' + t('type') + '</th><th>' + t('fil') + '</th></tr></thead><tbody>';
      sl.forEach(function (n) {
        h += '<tr class="r' + (open[n.id] ? ' op' : '') + '" data-i="' + n.id + '"><td class="ck"><input type="checkbox" data-c="' + n.id + '"' + (corpus[n.id] ? ' checked' : '') + '></td><td class="dt">' + esc((n.d || n.db || '').slice(0, 10)) + '</td><td><span class="kick"><i class="sh sh-' + n.k + '"></i>' + t(n.k) + '</span>' + esc(n.l) + '</td><td>' + (n.ty ? '<i class="dot" style="background:' + TYC[n.ty] + '"></i>' + esc(typeLabel(n.ty)) : '') + '</td><td>' + fils(n).map(function (f) { return esc(f.l); }).join(', ') + '</td></tr>';
        if (open[n.id]) h += '<tr class="det"><td></td><td colspan="4"><div class="ob-p flat">' + docCard(n, { net: 1 }) + '</div></td></tr>';
      });
      h += '</tbody></table>';
      if (!res.length) h = '<p class="mut">' + t('none') + '</p>';
      $('ob-bres').innerHTML = h;
      $('ob-bpage').innerHTML = pages > 1 ? '<button type="button" data-p="-1"' + (page ? '' : ' disabled') + '>←</button><span>' + (page + 1) + ' / ' + pages + '</span><button type="button" data-p="1"' + (page < pages - 1 ? '' : ' disabled') + '>→</button>' : '';
      $('ob-bpage').querySelectorAll('button').forEach(function (b) { b.onclick = function () { page += +b.dataset.p; render(); $('ob-bres').scrollIntoView({ behavior: 'auto', block: 'start' }); }; });
      $('ob-bres').querySelectorAll('tr.r').forEach(function (tr) { tr.onclick = function (e) { if (e.target.tagName === 'INPUT') return; var i = tr.dataset.i; open[i] = !open[i]; render(); }; });
      $('ob-bres').querySelectorAll('input[data-c]').forEach(function (c) { c.onchange = function () { if (c.checked) corpus[c.dataset.c] = 1; else delete corpus[c.dataset.c]; saveC(); render(); }; });
      var all = $('ob-ball'); if (all) { all.checked = sl.length && sl.every(function (n) { return corpus[n.id]; }); all.onchange = function () { sl.forEach(function (n) { if (all.checked) corpus[n.id] = 1; else delete corpus[n.id]; }); saveC(); render(); }; }
      $('ob-bres').querySelectorAll('tr.det').forEach(function (tr) { var n = nodes[+tr.previousSibling.dataset.i]; wireCite(tr, n); });
      $('ob-bdl').onclick = function () { download('observatoire_recherche.csv', csv(rowsFor(res))); };
      var cl = function () { return Object.keys(corpus).map(function (i) { return nodes[+i]; }).filter(Boolean).sort(function (a, b) { return a.t0 - b.t0; }); };
      $('ob-bcdl').onclick = function () { download('observatoire_corpus.csv', csv(rowsFor(cl()))); };
      $('ob-bcbib').onclick = function () { download('observatoire_corpus.bib', cl().map(bib).join('\n\n'), 'application/x-bibtex'); };
      $('ob-bcris').onclick = function () { download('observatoire_corpus.ris', cl().map(ris).join('\n\n'), 'application/x-research-info-systems'); };
      $('ob-bcclear').onclick = function () { corpus = {}; saveC(); render(); };
      $('ob-blink').onclick = function () { copyText(location.href, this); };
      ['ob-bcdl', 'ob-bcbib', 'ob-bcris', 'ob-bcclear'].forEach(function (id) { $(id).disabled = !nC; });
    }
    form(); render(); hooks.push(function () { form(); render(); });
  }

  /* =================== 6. DONNÉES ET CITATION =================== */
  function dataPage() {
    function render() {
      var m = D.meta, c = m.counts;
      var cite = 'Akomedi, M. (2026). Observatoire des décisions agricoles du Bénin, 2016-2026 (version 1.1) [Base de données]. ' + OBS_URL;
      var bibo = '@misc{akomedi2026observatoire,\n  author = {Akomedi, Moudjibou},\n  title = {Observatoire des décisions agricoles du Bénin, 2016-2026},\n  year = {2026},\n  version = {1.1},\n  howpublished = {Base de données en ligne},\n  url = {' + OBS_URL + '}\n}';
      $('ob-dcite').textContent = cite; $('ob-dbib').textContent = bibo;
      $('ob-dcopy').onclick = function () { copyText(cite, this); }; $('ob-dbibcopy').onclick = function () { copyText(bibo, this); };
      $('ob-dstats').innerHTML = [[c.cm, t('cm')], [c.texte, t('texte')], [c.hors, t('hors')], [c.choc, t('choc')], [c.suivi, t('suivi')], [m.n_links, L() === 'en' ? 'links' : 'liens']].map(function (p) { return '<div><b>' + p[0] + '</b><span>' + p[1] + '</span></div>'; }).join('');
      $('ob-dtypes').innerHTML = D.types.map(function (x) { var n = nodes.filter(function (d) { return d.ty === x.id; }).length; return '<tr><td><i class="dot" style="background:' + TYC[x.id] + '"></i>' + esc(x[L()]) + '</td><td>' + esc(D.orient[x.o] ? D.orient[x.o][L()] : '') + '</td><td class="num">' + n + '</td></tr>'; }).join('');
    }
    render(); hooks.push(render);
  }
})();
