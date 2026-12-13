/* Infirmier Mobile — Prototype navigable */
(function () {
  'use strict';

  var current = 'login';

  window.go = function (id) {
    var target = document.getElementById('screen-' + id);
    if (!target) return;
    var screens = document.querySelectorAll('.screen');
    for (var i = 0; i < screens.length; i++) screens[i].classList.remove('active');
    target.classList.add('active');
    current = id;
    var sc = target.querySelector('.scroll');
    if (sc) sc.scrollTop = 0;
    syncToolbar(id);
  };

  function syncToolbar(id) {
    var btns = document.querySelectorAll('.proto-toolbar button[data-goto]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('on', btns[i].getAttribute('data-goto') === id);
    }
  }

  var toolbar = document.querySelector('.proto-toolbar');
  if (toolbar) {
    toolbar.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-goto]');
      if (b) go(b.getAttribute('data-goto'));
    });
  }

  /* Thème clair / sombre */
  window.toggleTheme = function () {
    var root = document.documentElement;
    var dark = root.getAttribute('data-theme') === 'dark';
    root.setAttribute('data-theme', dark ? 'light' : 'dark');
    var sw = document.getElementById('sw-dark');
    if (sw) sw.classList.toggle('on', !dark);
    var tb = document.getElementById('toolbar-theme');
    if (tb) tb.textContent = dark ? '🌙 Sombre' : '☀️ Clair';
  };
  var themeBtn = document.getElementById('toolbar-theme');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  /* Feuilles modales */
  window.openSheet = function (id) {
    var bd = document.getElementById('backdrop');
    var sh = document.getElementById(id);
    if (bd && sh) { bd.classList.add('open'); sh.classList.add('open'); }
  };
  window.closeSheets = function () {
    var bd = document.getElementById('backdrop');
    var sheets = document.querySelectorAll('.sheet');
    if (bd) bd.classList.remove('open');
    for (var i = 0; i < sheets.length; i++) sheets[i].classList.remove('open');
  };

  window.confirmFinish = function () { openSheet('sheet-confirm'); };

  /* Toast de confirmation */
  var toastTimer = null;
  window.toast = function (msg) {
    var t = document.getElementById('toast');
    var m = document.getElementById('toast-msg');
    if (!t || !m) return;
    m.textContent = msg;
    t.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  };

  /* Agenda : journalier / hebdomadaire */
  window.segAgenda = function (mode) {
    var day = document.getElementById('agenda-day');
    var week = document.getElementById('agenda-week');
    var bj = document.getElementById('seg-jour');
    var bs = document.getElementById('seg-semaine');
    if (!day || !week) return;
    day.style.display = mode === 'jour' ? 'block' : 'none';
    week.style.display = mode === 'semaine' ? 'block' : 'none';
    if (bj) bj.classList.toggle('on', mode === 'jour');
    if (bs) bs.classList.toggle('on', mode === 'semaine');
  };

  /* Historique : constantes / interventions */
  window.segHistory = function (mode) {
    var c = document.getElementById('hist-const');
    var i = document.getElementById('hist-interv');
    var bc = document.getElementById('hseg-const');
    var bi = document.getElementById('hseg-interv');
    if (!c || !i) return;
    c.style.display = mode === 'const' ? 'block' : 'none';
    i.style.display = mode === 'interv' ? 'block' : 'none';
    if (bc) bc.classList.toggle('on', mode === 'const');
    if (bi) bi.classList.toggle('on', mode === 'interv');
  };

  /* Échelle EVA / EN */
  var eva = document.getElementById('eva');
  if (eva) {
    eva.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      var btns = eva.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++) btns[i].classList.remove('sel');
      b.classList.add('sel');
      toast('Douleur évaluée à ' + b.textContent + '/10');
    });
  }

  /* Filtres de patients (démo) */
  var pchips = document.querySelectorAll('#screen-patients .filter-chips .chip');
  for (var i = 0; i < pchips.length; i++) {
    pchips[i].addEventListener('click', function () {
      for (var j = 0; j < pchips.length; j++) {
        pchips[j].classList.remove('chip-blue');
        pchips[j].classList.add('chip-gray', 'off');
      }
      this.classList.remove('chip-gray', 'off');
      this.classList.add('chip-blue');
      toast('Filtre : ' + this.textContent.trim());
    });
  }

  /* Interrupteurs génériques (paramètres) */
  var switches = document.querySelectorAll('.switch');
  for (var k = 0; k < switches.length; k++) {
    switches[k].addEventListener('click', function (e) {
      if (this.id === 'sw-dark') return;
      this.classList.toggle('on');
    });
  }

  /* Raccourci clavier : flèches gauche/droite pour naviguer les écrans */
  var order = ['login', 'dashboard', 'patients', 'patient', 'agenda', 'intervention', 'vitals', 'history', 'dar', 'settings'];
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    var idx = order.indexOf(current);
    var next = e.key === 'ArrowRight' ? Math.min(idx + 1, order.length - 1) : Math.max(idx - 1, 0);
    go(order[next]);
  });

  syncToolbar('login');
})();
