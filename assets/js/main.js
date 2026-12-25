(function () {
  var d = document, r = d.documentElement, src = d.currentScript && d.currentScript.src;

  // Theme toggle (preference is saved in localStorage)
  var tb = d.getElementById('theme');
  if (tb) {
    var sync = function () { tb.setAttribute('aria-pressed', r.dataset.theme === 'dark'); };
    sync();
    tb.addEventListener('click', function () {
      var t = r.dataset.theme === 'dark' ? 'light' : 'dark';
      r.dataset.theme = t;
      try { localStorage.setItem('theme', t); } catch (e) {}
      sync();
    });
  }

  // Mobile navigation
  var nt = d.getElementById('navtoggle'), nav = d.getElementById('nav');
  if (nt && nav) {
    nt.addEventListener('click', function () {
      nt.setAttribute('aria-expanded', nav.classList.toggle('open'));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') { nav.classList.remove('open'); nt.setAttribute('aria-expanded', 'false'); }
    });
  }

  // CV buttons stay hidden until the PDF really exists at assets/cv/
  var cv = d.querySelectorAll('[data-cv]');
  if (src && cv.length && location.protocol.indexOf('http') === 0) {
    var u = new URL('../cv/Barsam_Hassanzadeh-Aski_CV.pdf', src).href;
    fetch(u, { method: 'HEAD' }).then(function (x) {
      if (x.ok) cv.forEach(function (a) { a.href = u; a.hidden = false; });
    }).catch(function () {});
  }

  // Highlight the current section in the navigation
  var links = [].slice.call(d.querySelectorAll('#nav a[href^="#"]'));
  if (links.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + e.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = d.querySelector(a.getAttribute('href')); if (s) io.observe(s); });
  }

  var y = d.getElementById('year'); if (y) y.textContent = new Date().getFullYear();
})();
