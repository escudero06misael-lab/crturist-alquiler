/* ==========================================================================
   CRTurist Alquiler — Interacciones del sitio
   JavaScript vanilla, sin dependencias ni backend.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mobileQuery = window.matchMedia('(max-width: 980px)');

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  /* ---------- Año dinámico en el pie de página ---------- */
  var yearEl = doc.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Menú móvil ---------- */
  var header = doc.getElementById('siteHeader');
  var nav = doc.getElementById('primaryNav');
  var navToggle = doc.getElementById('navToggle');
  var navBackdrop = doc.getElementById('navBackdrop');
  var navLinks = Array.prototype.slice.call(doc.querySelectorAll('.nav__link'));

  function isMenuOpen() {
    return !!(nav && nav.classList.contains('is-open'));
  }

  function setMenu(open) {
    if (!nav || !navToggle || !navBackdrop || !header) return;

    nav.classList.toggle('is-open', open);
    navToggle.classList.toggle('is-active', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    navBackdrop.classList.toggle('is-visible', open);
    header.classList.toggle('menu-open', open);
    doc.body.classList.toggle('no-scroll', open);

    if (mobileQuery.matches) {
      if (open) nav.removeAttribute('inert');
      else nav.setAttribute('inert', '');
    } else {
      nav.removeAttribute('inert');
    }
  }

  function closeMenu(returnFocus) {
    if (!isMenuOpen()) return;
    setMenu(false);
    if (returnFocus && navToggle) navToggle.focus();
  }

  function syncNavForViewport() {
    if (!nav) return;
    if (!mobileQuery.matches) {
      if (isMenuOpen()) setMenu(false);
      nav.removeAttribute('inert');
    } else if (!isMenuOpen()) {
      nav.setAttribute('inert', '');
    }
  }

  if (nav && navToggle && navBackdrop && header) {
    navToggle.addEventListener('click', function () {
      setMenu(!isMenuOpen());
    });

    navBackdrop.addEventListener('click', function () {
      closeMenu(true);
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        if (isMenuOpen()) closeMenu(false);
      });
    });

    doc.addEventListener('keydown', function (event) {
      if (!isMenuOpen()) return;

      if (event.key === 'Escape') {
        closeMenu(true);
        return;
      }

      if (event.key === 'Tab') {
        var focusables = [navToggle].concat(
          Array.prototype.slice.call(nav.querySelectorAll('a[href], button:not([disabled])'))
        );
        var first = focusables[0];
        var last = focusables[focusables.length - 1];

        if (event.shiftKey && doc.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && doc.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    if (typeof mobileQuery.addEventListener === 'function') {
      mobileQuery.addEventListener('change', syncNavForViewport);
    } else if (typeof mobileQuery.addListener === 'function') {
      mobileQuery.addListener(syncNavForViewport);
    }
    syncNavForViewport();
  }

  /* ---------- Scroll: progreso, encabezado, parallax y enlace activo ---------- */
  var progressBar = doc.getElementById('scrollProgress');
  var toTop = doc.getElementById('toTop');
  var parallaxEls = Array.prototype.slice.call(doc.querySelectorAll('[data-parallax]'));
  var sectionIds = ['inicio', 'servicios', 'destinos', 'contacto'];
  var sections = sectionIds
    .map(function (id) { return doc.getElementById(id); })
    .filter(Boolean);
  var ticking = false;

  function updateOnScroll() {
    ticking = false;

    var y = window.scrollY || window.pageYOffset || 0;
    var vh = window.innerHeight || root.clientHeight || 1;
    var docHeight = root.scrollHeight;
    var maxScroll = Math.max(1, docHeight - vh);

    if (progressBar) {
      progressBar.style.transform = 'scaleX(' + clamp(y / maxScroll, 0, 1).toFixed(4) + ')';
    }
    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
    }
    if (toTop) {
      toTop.classList.toggle('is-visible', y > 700);
    }

    /* Parallax suave basado en la posición del elemento respecto al centro del viewport */
    if (!reduceMotion.matches && parallaxEls.length) {
      for (var i = 0; i < parallaxEls.length; i++) {
        var el = parallaxEls[i];
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0;
        var rect = el.getBoundingClientRect();

        if (rect.bottom < -140 || rect.top > vh + 140) continue;

        var rel = (rect.top + rect.height / 2 - vh / 2) / vh;
        var offset = clamp(rel * speed * 100, -46, 46);
        el.style.setProperty('--py', offset.toFixed(1) + 'px');
      }
    }

    /* Enlace de navegación activo según la sección visible */
    if (sections.length && navLinks.length) {
      var probe = y + vh * 0.36;
      var currentId = sections[0].id;

      sections.forEach(function (section) {
        if (section.offsetTop <= probe) currentId = section.id;
      });

      if (y + vh >= docHeight - 4) {
        currentId = sections[sections.length - 1].id;
      }

      navLinks.forEach(function (link) {
        var active = link.getAttribute('data-nav') === currentId;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
  }

  function requestScrollUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateOnScroll);
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true });
  window.addEventListener('resize', requestScrollUpdate, { passive: true });
  window.addEventListener('load', requestScrollUpdate);
  window.addEventListener('pageshow', requestScrollUpdate);

  if (typeof reduceMotion.addEventListener === 'function') {
    reduceMotion.addEventListener('change', requestScrollUpdate);
  } else if (typeof reduceMotion.addListener === 'function') {
    reduceMotion.addListener(requestScrollUpdate);
  }

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Revelado de elementos al entrar en pantalla ---------- */
  var revealEls = Array.prototype.slice.call(doc.querySelectorAll('[data-reveal]'));

  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Contadores animados ---------- */
  var counters = Array.prototype.slice.call(doc.querySelectorAll('[data-count]'));

  function animateCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;

    if (reduceMotion.matches) {
      el.textContent = String(target);
      return;
    }

    var duration = 1400;
    var startTime = null;

    function step(now) {
      if (startTime === null) startTime = now;
      var progress = clamp((now - startTime) / duration, 0, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(eased * target));
      if (progress < 1) window.requestAnimationFrame(step);
      else el.textContent = String(target);
    }

    window.requestAnimationFrame(step);
  }

  if (counters.length && 'IntersectionObserver' in window && !reduceMotion.matches) {
    var counterObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });

    counters.forEach(function (el) {
      el.textContent = '0';
      counterObserver.observe(el);
    });
  }

  /* ---------- Filtro de vehículos por tipo ---------- */
  var filterButtons = Array.prototype.slice.call(doc.querySelectorAll('[data-filter]'));
  var carCards = Array.prototype.slice.call(doc.querySelectorAll('.car-card'));
  var fleetCount = doc.getElementById('fleetCount');

  carCards.forEach(function (card) {
    card.addEventListener('animationend', function (event) {
      if (event.animationName === 'cardIn') card.classList.remove('is-entering');
    });
  });

  function applyFilter(filter) {
    var visible = 0;

    carCards.forEach(function (card) {
      var match = filter === 'all' || card.getAttribute('data-category') === filter;

      card.classList.remove('is-entering');

      if (match) {
        card.hidden = false;
        card.classList.add('is-visible');
        /* Reinicia la animación de entrada */
        void card.offsetWidth;
        card.classList.add('is-entering');
        visible += 1;
      } else {
        card.hidden = true;
      }
    });

    filterButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-filter') === filter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (fleetCount) {
      fleetCount.textContent = 'Mostrando ' + visible + ' de ' + carCards.length + ' vehículos';
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.getAttribute('data-filter') || 'all');
    });
  });

  /* ---------- Ventana modal: Instagram en preparación ---------- */
  var dialog = doc.getElementById('instagramDialog');
  var openDialogBtns = Array.prototype.slice.call(doc.querySelectorAll('[data-open-instagram]'));

  if (dialog && typeof dialog.showModal === 'function' && openDialogBtns.length) {
    var lastTrigger = null;

    openDialogBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        lastTrigger = btn;
        closeMenu(false);
        if (!dialog.open) dialog.showModal();
      });
    });

    var closeBtn = dialog.querySelector('[data-close-dialog]');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () { dialog.close(); });
    }

    /* Clic en el fondo oscuro para cerrar */
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('close', function () {
      if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    });
  }

  /* ---------- Estado inicial ---------- */
  updateOnScroll();
})();
