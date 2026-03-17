/* =========================================================
   DIPHU BULLETIN — script.js
   Vanilla JS only. No frameworks.
   ========================================================= */

(function () {
  'use strict';

  /* ---- Date Bar ---- */
  const dateEl = document.getElementById('currentDate');
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  /* ---- Sticky Navbar ---- */
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }, { passive: true });
  }

  /* ---- Hamburger Menu ---- */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', function () {
      const isOpen = mobileNav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile nav when a link is clicked
    mobileNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', false);
      });
    });
  }

  /* ---- Search Overlay ---- */
  const searchToggle = document.getElementById('searchToggle');
  const searchOverlay = document.getElementById('searchOverlay');
  const closeSearch = document.getElementById('closeSearch');

  if (searchToggle && searchOverlay) {
    searchToggle.addEventListener('click', function () {
      searchOverlay.classList.toggle('open');
      if (searchOverlay.classList.contains('open')) {
        const input = searchOverlay.querySelector('input');
        if (input) { setTimeout(function () { input.focus(); }, 50); }
      }
    });
  }

  if (closeSearch && searchOverlay) {
    closeSearch.addEventListener('click', function () {
      searchOverlay.classList.remove('open');
    });
  }

  // Close search on ESC
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && searchOverlay && searchOverlay.classList.contains('open')) {
      searchOverlay.classList.remove('open');
    }
  });

  /* ---- Prevent search form submission (demo) ---- */
  document.querySelectorAll('.search-wrap, .search-overlay-inner').forEach(function (form) {
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    const btn = form.querySelector('button');
    if (btn) {
      btn.addEventListener('click', function (e) { e.preventDefault(); });
    }
  });

})();
