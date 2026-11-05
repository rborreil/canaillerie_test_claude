/* ==========================================================================
   LA CANAILLERIE — Prototype : interactions (JavaScript Vanilla, sans build)
   Chaque module vérifie la présence de ses éléments : un seul fichier pour
   toutes les pages. Script classique (pas de module ES) pour fonctionner en
   ouvrant directement les fichiers HTML (file://).
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.CANAILLE_DATA || { menu: { categories: [], items: [] }, events: [], eventTypes: [] };
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function img(id, w) {
    return 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=' + w + '&q=70';
  }
  var TAGS = {
    veg: '<span class="tag tag--veg">Végétarien</span>',
    share: '<span class="tag tag--share">À partager</span>',
    signature: '<span class="tag tag--signature">Maison</span>'
  };
  var ICON_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  /* ---------- 1. TOASTS (messages accessibles) ---------- */
  var toastRegion = document.createElement('div');
  toastRegion.className = 'toast-region';
  toastRegion.setAttribute('role', 'status');
  toastRegion.setAttribute('aria-live', 'polite');
  document.body.appendChild(toastRegion);

  function toast(html, duration) {
    var el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = '<div>' + html + '</div><button type="button" aria-label="Fermer le message">×</button>';
    toastRegion.appendChild(el);
    var remove = function () { if (el.parentNode) el.parentNode.removeChild(el); };
    el.querySelector('button').addEventListener('click', remove);
    setTimeout(remove, duration || 6000);
    while (toastRegion.children.length > 3) toastRegion.removeChild(toastRegion.firstChild);
  }
  window.canailleToast = toast;

  // Tout élément marqué data-demo affiche un message explicite au lieu d'agir.
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-demo]');
    if (!t) return;
    e.preventDefault();
    toast('<b>Démonstration.</b> ' + esc(t.getAttribute('data-demo')));
  });
  // Formulaires non connectés : la touche Entrée affiche aussi le message de démo.
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('[data-demo-submit]');
    if (!f) return;
    e.preventDefault();
    toast('<b>Démonstration.</b> ' + esc(f.getAttribute('data-demo-submit')));
  });

  /* ---------- 2. HEADER & NAVIGATION MOBILE ---------- */
  var header = $('.site-header');
  var toggle = $('.nav__toggle');
  var panel = $('#nav-panel');
  var desktopMQ = window.matchMedia('(min-width: 1024px)');

  function setMenu(open) {
    if (!toggle || !panel) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.nav__toggle-label').textContent = open ? 'Fermer' : 'Menu';
    panel.classList.toggle('is-open', open);
    document.body.classList.toggle('is-locked', open);
    if (open) {
      var first = panel.querySelector('a, button');
      if (first) first.focus();
    }
  }
  if (toggle && panel) {
    toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); }
    });
    // Piège de focus léger dans le panneau ouvert
    panel.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || desktopMQ.matches || !panel.classList.contains('is-open')) return;
      var f = $$('a, button', panel);
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); toggle.focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); toggle.focus(); }
    });
    var onMQ = function () { if (desktopMQ.matches) setMenu(false); };
    if (desktopMQ.addEventListener) desktopMQ.addEventListener('change', onMQ); else desktopMQ.addListener(onMQ);
  }
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- 3. RÉVÉLATION AU SCROLL ---------- */
  function observeReveal(scope) {
    var els = $$('.reveal:not(.is-visible)', scope);
    if (reduceMotion || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- 4. CARTE ---------- */
  function dishHTML(d) {
    var tags = (d.tags || []).map(function (t) { return TAGS[t] || ''; }).join('');
    return '<li class="dish">' +
      '<span class="dish__name">' + esc(d.name) + '</span>' +
      '<span class="dish__price">' + d.price + '&nbsp;€</span>' +
      '<p class="dish__desc">' + esc(d.desc) + '</p>' +
      (tags ? '<div class="dish__tags">' + tags + '</div>' : '') +
    '</li>';
  }

  // 4a. Aperçu « Carte du moment » (accueil) : onglets ARIA
  var teaser = $('[data-menu-teaser]');
  if (teaser) {
    var cats = DATA.menu.categories.slice(0, 4);
    var tablist = $('.tablist', teaser);
    var panelEl = $('.menu-panel', teaser);
    tablist.innerHTML = cats.map(function (c, i) {
      return '<button class="chip" role="tab" type="button" id="tab-' + c.id + '" aria-controls="menu-teaser-panel"' +
        ' aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-cat="' + c.id + '">' + esc(c.label) + '</button>';
    }).join('');
    var showCat = function (id) {
      var items = DATA.menu.items.filter(function (d) { return d.cat === id; }).slice(0, 4);
      panelEl.setAttribute('aria-labelledby', 'tab-' + id);
      $('.dish-list', panelEl).innerHTML = items.map(dishHTML).join('');
      $$('[role="tab"]', tablist).forEach(function (b) {
        var on = b.getAttribute('data-cat') === id;
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
      });
    };
    tablist.addEventListener('click', function (e) {
      var b = e.target.closest('[role="tab"]');
      if (b) showCat(b.getAttribute('data-cat'));
    });
    tablist.addEventListener('keydown', function (e) {
      var tabs = $$('[role="tab"]', tablist);
      var i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); next.focus(); showCat(next.getAttribute('data-cat')); }
    });
    showCat(cats[0].id);
  }

  // 4b. Page carte complète : catégories, filtres, recherche
  var fullMenu = $('[data-menu-full]');
  if (fullMenu) {
    var state = { cat: 'all', veg: false, share: false, q: '' };
    var catBar = $('[data-cat-filters]');
    var out = $('[data-menu-output]');
    var count = $('[data-results-count]');
    var search = $('#menu-search');
    var seasonEl = $('[data-season]');
    if (seasonEl) seasonEl.textContent = DATA.menu.season;

    var allCats = [{ id: 'all', label: 'Toute la carte' }].concat(DATA.menu.categories);
    catBar.innerHTML = allCats.map(function (c) {
      var n = c.id === 'all' ? DATA.menu.items.length : DATA.menu.items.filter(function (d) { return d.cat === c.id; }).length;
      return '<button class="chip" type="button" aria-pressed="' + (c.id === 'all') + '" data-cat="' + c.id + '">' +
        esc(c.label) + '<span class="count">' + n + '</span></button>';
    }).join('');

    var normalize = function (s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
    var render = function () {
      var q = normalize(state.q.trim());
      var shown = 0;
      var html = DATA.menu.categories.filter(function (c) { return state.cat === 'all' || state.cat === c.id; }).map(function (c) {
        var items = DATA.menu.items.filter(function (d) {
          if (d.cat !== c.id) return false;
          if (state.veg && d.tags.indexOf('veg') < 0) return false;
          if (state.share && d.tags.indexOf('share') < 0) return false;
          if (q && normalize(d.name + ' ' + d.desc).indexOf(q) < 0) return false;
          return true;
        });
        shown += items.length;
        if (!items.length) return '';
        return '<section class="menu-category menu-panel" id="cat-' + c.id + '" aria-labelledby="h-' + c.id + '">' +
          '<h2 id="h-' + c.id + '">' + esc(c.label) + ' <span class="hand">' + esc(c.hand) + '</span></h2>' +
          '<ul class="dish-list">' + items.map(dishHTML).join('') + '</ul></section>';
      }).join('');
      out.innerHTML = shown ? html :
        '<div class="empty-state"><p>Aucun plat ne correspond à ces critères.</p>' +
        '<button class="btn btn--sm btn--sun" type="button" data-reset-filters>Réinitialiser les filtres</button></div>';
      count.textContent = shown + (shown > 1 ? ' plats affichés' : ' plat affiché');
    };

    catBar.addEventListener('click', function (e) {
      var b = e.target.closest('[data-cat]');
      if (!b) return;
      state.cat = b.getAttribute('data-cat');
      $$('[data-cat]', catBar).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      render();
      var top = fullMenu.getBoundingClientRect().top + window.scrollY - 90;
      if (window.scrollY > top) window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
    $$('[data-toggle]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-toggle');
        state[k] = !state[k];
        b.setAttribute('aria-pressed', String(state[k]));
        render();
      });
    });
    var debounce;
    search.addEventListener('input', function () {
      clearTimeout(debounce);
      debounce = setTimeout(function () { state.q = search.value; render(); }, 120);
    });
    out.addEventListener('click', function (e) {
      if (!e.target.closest('[data-reset-filters]')) return;
      state = { cat: 'all', veg: false, share: false, q: '' };
      search.value = '';
      $$('[data-cat]', catBar).forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-cat') === 'all')); });
      $$('[data-toggle]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      render();
      search.focus();
    });
    render();
  }

  /* ---------- 5. ÉVÉNEMENTS ---------- */
  var DAYS = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'];
  var DAYS_LONG = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
  var MONTHS = ['janv', 'févr', 'mars', 'avr', 'mai', 'juin', 'juil', 'août', 'sept', 'oct', 'nov', 'déc'];
  var MONTHS_LONG = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

  function eventDate(ev) {
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    var diff = (ev.weekday - d.getDay() + 7) % 7;
    if (diff === 0) diff = 7;
    d.setDate(d.getDate() + diff + ev.week * 7);
    return d;
  }
  var events = DATA.events.map(function (ev) {
    var copy = {};
    for (var k in ev) copy[k] = ev[k];
    copy.date = eventDate(ev);
    return copy;
  }).sort(function (a, b) { return a.date - b.date; });

  function ticketHTML(ev) {
    var d = ev.date;
    return '<li class="reveal"><article class="ticket" data-type="' + ev.type + '">' +
      '<div class="ticket__date" aria-hidden="true"><span class="w">' + DAYS[d.getDay()] + '</span><span class="d">' + d.getDate() + '</span><span class="m">' + MONTHS[d.getMonth()] + '</span></div>' +
      '<div class="ticket__body">' +
        '<div class="ticket__meta"><span>' + ev.time + '</span><span class="demo-tag">Exemple</span></div>' +
        '<h3>' + esc(ev.title) + '</h3>' +
        '<p><span class="visually-hidden">Le ' + DAYS_LONG[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS_LONG[d.getMonth()] + ' à ' + ev.time + '. </span>' + esc(ev.teaser) + '</p>' +
        '<div class="ticket__actions"><button class="btn btn--sm btn--cream" type="button" data-event="' + ev.id + '">Voir la fiche ' + ICON_ARROW + '</button></div>' +
      '</div></article></li>';
  }

  var agendaEls = $$('[data-agenda]');
  agendaEls.forEach(function (list) {
    var limit = parseInt(list.getAttribute('data-limit'), 10) || events.length;
    list.innerHTML = events.slice(0, limit).map(ticketHTML).join('');
  });

  var evFilters = $('[data-event-filters]');
  if (evFilters) {
    var agenda = $('[data-agenda-full]');
    var evCount = $('[data-event-count]');
    evFilters.innerHTML = DATA.eventTypes.map(function (t, i) {
      return '<button class="chip" type="button" aria-pressed="' + (i === 0) + '" data-type="' + t.id + '">' + esc(t.label) + '</button>';
    }).join('');
    var renderAgenda = function (type) {
      var list = events.filter(function (e) { return type === 'all' || e.type === type; });
      agenda.innerHTML = list.map(ticketHTML).join('');
      evCount.textContent = list.length + (list.length > 1 ? ' rendez-vous' : ' rendez-vous') + ' à venir (exemples)';
      observeReveal(agenda);
    };
    evFilters.addEventListener('click', function (e) {
      var b = e.target.closest('[data-type]');
      if (!b) return;
      $$('[data-type]', evFilters).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      renderAgenda(b.getAttribute('data-type'));
    });
    renderAgenda('all');
  }

  // Fiche événement (dialog natif)
  var sheet = $('#event-sheet');
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function icsFor(ev) {
    var d = ev.date;
    var hm = ev.time.split('h');
    var start = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(+hm[0]) + pad(+(hm[1] || 0)) + '00';
    var endH = Math.min(+hm[0] + 3, 23);
    var end = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + 'T' + pad(endH) + pad(+(hm[1] || 0)) + '00';
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//La Canaillerie//Prototype//FR', 'BEGIN:VEVENT',
      'UID:' + ev.id + '-' + start + '@prototype-canaillerie', 'DTSTAMP:' + start,
      'DTSTART;TZID=Europe/Paris:' + start, 'DTEND;TZID=Europe/Paris:' + end,
      'SUMMARY:[EXEMPLE] ' + ev.title + ' — La Canaillerie',
      'DESCRIPTION:Événement fictif issu du prototype de démonstration.',
      'LOCATION:La Canaillerie\\, Anglet', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  }
  if (sheet) {
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-event]');
      if (!b) return;
      var ev = events.filter(function (x) { return x.id === b.getAttribute('data-event'); })[0];
      if (!ev) return;
      var d = ev.date;
      var dateTxt = DAYS_LONG[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS_LONG[d.getMonth()];
      $('.event-sheet__media', sheet).innerHTML = '<img src="' + img(ev.img, 800) + '" alt="" width="800" height="400">';
      $('[data-sheet-title]', sheet).textContent = ev.title;
      $('[data-sheet-date]', sheet).textContent = dateTxt.charAt(0).toUpperCase() + dateTxt.slice(1) + ' · ' + ev.time;
      $('[data-sheet-desc]', sheet).textContent = ev.desc;
      var dl = $('[data-sheet-ics]', sheet);
      dl.onclick = function () {
        var blob = new Blob([icsFor(ev)], { type: 'text/calendar;charset=utf-8' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'canaillerie-' + ev.id + '-exemple.ics';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
        toast('<b>Fichier agenda généré.</b> Il s’agit d’un événement d’exemple, à ne pas considérer comme confirmé.');
      };
      openDialog(sheet, b);
    });
  }

  /* ---------- 6. DIALOGS ---------- */
  function openDialog(dlg, opener) {
    if (typeof dlg.showModal !== 'function') { toast('Votre navigateur ne gère pas cette fenêtre.'); return; }
    dlg._opener = opener;
    dlg.showModal();
    document.body.classList.add('is-locked');
  }
  $$('dialog').forEach(function (dlg) {
    dlg.addEventListener('close', function () {
      document.body.classList.remove('is-locked');
      if (dlg._opener) dlg._opener.focus();
    });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
    });
  });
  var protoDlg = $('#proto-dialog');
  $$('[data-open-proto]').forEach(function (b) {
    b.addEventListener('click', function () { if (protoDlg) openDialog(protoDlg, b); });
  });

  /* ---------- 7. WIDGET DE RÉSERVATION (simulé) ---------- */
  var widget = $('[data-booking]');
  if (widget) {
    var guests = 2;
    var outEl = $('output', widget);
    var dateInput = $('#booking-date', widget);
    var today = new Date();
    var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
    dateInput.min = iso(today);
    var tomorrow = new Date(today.getTime() + 864e5);
    dateInput.value = iso(tomorrow);
    $$('[data-step]', widget).forEach(function (b) {
      b.addEventListener('click', function () {
        guests = Math.max(1, Math.min(12, guests + parseInt(b.getAttribute('data-step'), 10)));
        outEl.textContent = guests;
      });
    });
    widget.addEventListener('submit', function (e) {
      e.preventDefault();
      var res = $('.widget__result', widget);
      var btn = $('button[type="submit"]', widget);
      if (!dateInput.value || dateInput.value < dateInput.min) {
        res.innerHTML = '<p class="field__error">Choisissez une date à partir d’aujourd’hui.</p>';
        dateInput.focus();
        return;
      }
      var slot = $('input[name="service"]:checked', widget);
      btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
      res.innerHTML = '<p class="muted">Recherche des disponibilités… (simulation)</p>';
      setTimeout(function () {
        btn.removeAttribute('aria-busy'); btn.disabled = false;
        var d = new Date(dateInput.value + 'T12:00:00');
        res.innerHTML = '<div class="demo-note"><strong>Démo :</strong><span>' + guests + ' couvert' + (guests > 1 ? 's' : '') + ', ' +
          DAYS_LONG[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS_LONG[d.getMonth()] + ', ' + esc(slot ? slot.value : '') +
          '. Aucune disponibilité n’est vérifiée et aucune table n’est réservée. En production, ce bouton ouvrira l’outil de réservation de l’établissement.</span></div>';
      }, reduceMotion ? 300 : 1200);
    });
  }

  /* ---------- 8. FORMULAIRE DE DEVIS (validation + envoi simulé) ---------- */
  var quote = $('#quote-form');
  if (quote) {
    var MSG = {
      valueMissing: 'Ce champ est requis.',
      typeMismatch: 'Le format ne semble pas correct (ex. prenom@entreprise.fr).',
      rangeUnderflow: 'Indiquez au moins {min} personnes.',
      rangeOverflow: 'Au-delà de {max} personnes, précisez-le dans votre message.',
      patternMismatch: 'Le format ne semble pas correct.',
      tooShort: 'Merci de préciser un peu plus ({min} caractères minimum).'
    };
    var errorFor = function (field) {
      var v = field.validity;
      if (field.type === 'radio') {
        var group = $$('input[name="' + field.name + '"]', quote);
        return group.some(function (r) { return r.checked; }) ? '' : 'Choisissez un format d’événement.';
      }
      if (field.name === 'date' && field.value && field.min && field.value < field.min) return 'Choisissez une date future.';
      if (v.valid) return '';
      for (var key in MSG) {
        if (v[key]) return MSG[key].replace('{min}', field.min || field.minLength).replace('{max}', field.max);
      }
      return field.validationMessage;
    };
    var showError = function (field) {
      var msg = errorFor(field);
      var wrapId = field.type === 'radio' ? 'err-' + field.name : field.getAttribute('aria-describedby').split(' ')[0];
      var errEl = document.getElementById(wrapId);
      var target = field.type === 'radio' ? field.closest('.radio-cards') : field;
      if (errEl) errEl.textContent = msg;
      target.setAttribute('aria-invalid', msg ? 'true' : 'false');
      return msg;
    };
    var dateField = $('#q-date', quote);
    var minD = new Date(); minD.setDate(minD.getDate() + 1);
    dateField.min = minD.getFullYear() + '-' + pad(minD.getMonth() + 1) + '-' + pad(minD.getDate());

    // Validation à la sortie du champ, puis en direct une fois l'erreur affichée
    $$('input, select, textarea', quote).forEach(function (f) {
      if (!f.required && !(f.minLength > 0) && f.type !== 'email' && f.type !== 'number') return;
      if (f.type !== 'radio' && !f.getAttribute('aria-describedby')) return;
      f.addEventListener('blur', function () { if (f.type !== 'radio') showError(f); });
      f.addEventListener('input', function () {
        var t = f.type === 'radio' ? f.closest('.radio-cards') : f;
        if (t.getAttribute('aria-invalid') === 'true') showError(f);
      });
      f.addEventListener('change', function () { if (f.type === 'radio') showError(f); });
    });

    var summary = $('.form-summary', quote);
    quote.addEventListener('submit', function (e) {
      e.preventDefault();
      var seen = {};
      var errors = [];
      $$('[required], [minlength], input[type="email"], input[type="number"]', quote).forEach(function (f) {
        if (f.type === 'radio') { if (seen[f.name]) return; seen[f.name] = true; }
        var m = showError(f);
        if (m) {
          var label = f.type === 'radio' ? 'Format de l’événement' : (f.closest('.field').querySelector('label') || {}).textContent;
          errors.push({ id: f.type === 'radio' ? f.id : f.id, label: (label || '').replace('*', '').trim(), msg: m });
        }
      });
      if (errors.length) {
        summary.hidden = false;
        summary.innerHTML = '<strong>' + errors.length + (errors.length > 1 ? ' champs à compléter' : ' champ à compléter') + ' :</strong><ul>' +
          errors.map(function (er) { return '<li><a href="#' + er.id + '">' + esc(er.label) + '</a> — ' + esc(er.msg) + '</li>'; }).join('') + '</ul>';
        summary.focus();
        return;
      }
      summary.hidden = true;
      var btn = $('button[type="submit"]', quote);
      btn.setAttribute('aria-busy', 'true'); btn.disabled = true;
      $('.btn__label', btn).textContent = 'Envoi en cours…';
      var fd = new FormData(quote);
      setTimeout(function () {
        var fmt = function (k) { return esc(fd.get(k) || '—'); };
        var dVal = fd.get('date') ? new Date(fd.get('date') + 'T12:00:00') : null;
        var success = $('#quote-success');
        $('[data-recap]', success).innerHTML =
          '<dt>Contact</dt><dd>' + fmt('name') + (fd.get('company') ? ' · ' + fmt('company') : '') + '</dd>' +
          '<dt>E-mail</dt><dd>' + fmt('email') + '</dd>' +
          '<dt>Format</dt><dd>' + fmt('format') + '</dd>' +
          '<dt>Date</dt><dd>' + (dVal ? dVal.getDate() + ' ' + MONTHS_LONG[dVal.getMonth()] + ' ' + dVal.getFullYear() : '—') + ' · ' + fmt('moment') + '</dd>' +
          '<dt>Personnes</dt><dd>' + fmt('guests') + '</dd>' +
          '<dt>Budget</dt><dd>' + fmt('budget') + '</dd>';
        quote.hidden = true;
        success.hidden = false;
        success.focus();
        success.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
      }, reduceMotion ? 400 : 1600);
    });

    var again = $('[data-quote-again]');
    if (again) again.addEventListener('click', function () {
      quote.reset();
      var btn = $('button[type="submit"]', quote);
      btn.removeAttribute('aria-busy'); btn.disabled = false;
      $('.btn__label', btn).textContent = 'Envoyer ma demande';
      $$('[aria-invalid]', quote).forEach(function (x) { x.setAttribute('aria-invalid', 'false'); });
      $$('.field__error', quote).forEach(function (x) { x.textContent = ''; });
      $('#quote-success').hidden = true;
      quote.hidden = false;
      $('input', quote).focus();
    });

    // Pré-sélection du format depuis un lien (?format=afterwork)
    var pre = new URLSearchParams(window.location.search).get('format');
    if (pre) { var r = $('input[name="format"][data-key="' + pre + '"]', quote); if (r) r.checked = true; }
  }

  /* ---------- 9. DIVERS ---------- */
  // Image indisponible (réseau, photo retirée…) : on la masque proprement,
  // le conteneur garde sa couleur de fond et la mise en page ne casse pas.
  function markBroken(im) { im.classList.add('is-broken'); }
  document.addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'IMG') markBroken(e.target);
  }, true);
  $$('img').forEach(function (im) { if (im.complete && im.naturalWidth === 0 && im.currentSrc) markBroken(im); });

  $$('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  observeReveal(document);
})();
