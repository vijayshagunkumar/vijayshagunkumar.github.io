(function () {
  var root = document.documentElement, tt = document.querySelector('.tt');
  function label() { tt.setAttribute('aria-label', root.dataset.theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'); }
  if (tt) { label(); tt.addEventListener('click', function () { root.dataset.theme = root.dataset.theme === 'light' ? 'night' : 'light'; try { localStorage.setItem('vk-theme', root.dataset.theme); } catch (e) {} label(); }); }

  var nav = document.querySelector('.nav'), mb = document.querySelector('.mb');
  if (mb) mb.addEventListener('click', function () { var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o ? 'true' : 'false'); mb.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); });
  document.querySelectorAll('.nav nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); if (mb) mb.setAttribute('aria-expanded', 'false'); }); });

  /* highlight exactly one active section in view */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav nav a'));
  var sections = navLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);
  var ticking = false;
  function updateNav() {
    ticking = false;
    var activeId = '';
    var scrollBottom = window.innerHeight + window.scrollY;
    var docHeight = document.documentElement.scrollHeight;
    if (sections.length && scrollBottom >= docHeight - 40) {
      activeId = sections[sections.length - 1].id;
    } else {
      var threshold = window.scrollY + Math.min(240, window.innerHeight * 0.35);
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= threshold) activeId = sections[i].id;
      }
    }
    navLinks.forEach(function (a) {
      var match = activeId && a.getAttribute('href') === '#' + activeId;
      a.classList.toggle('on', !!match);
      if (match) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
  }
  function onScroll() { if (!ticking) { ticking = true; window.requestAnimationFrame(updateNav); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateNav();

  /* sync aria-expanded on native <details> disclosures */
  document.querySelectorAll('details').forEach(function (d) {
    var s = d.querySelector('summary');
    if (!s) return;
    s.setAttribute('aria-expanded', d.open ? 'true' : 'false');
    d.addEventListener('toggle', function () { s.setAttribute('aria-expanded', d.open ? 'true' : 'false'); });
  });

  /* filter "More platforms delivered" by company */
  var fb = document.querySelectorAll('.flt button');
  fb.forEach(function (b) { b.addEventListener('click', function () {
    fb.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    var f = b.dataset.f; document.querySelectorAll('.mini').forEach(function (m) { m.hidden = f !== 'all' && m.dataset.org !== f; });
  }); });

  /* product screenshot galleries */
  document.querySelectorAll('.gth').forEach(function (b) { b.addEventListener('click', function () {
    var m = document.getElementById(b.dataset.g); if (!m) return; m.src = b.dataset.src; m.alt = b.dataset.alt;
    document.querySelectorAll('.gth[data-g="' + b.dataset.g + '"]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
  }); });

  var y = document.getElementById('yr'); if (y) y.textContent = new Date().getFullYear();
})();
