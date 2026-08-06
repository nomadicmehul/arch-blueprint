/* ========================================
   Arch Blueprint — Interactive Behaviors
   ======================================== */

(function () {
  'use strict';

  // --- DOM references ---
  const sidebar = document.getElementById('sidebar');
  const hamburger = document.getElementById('hamburger');
  const sidebarClose = document.getElementById('sidebar-close');
  const overlay = document.getElementById('overlay');
  const themeToggle = document.getElementById('theme-toggle');
  const searchInput = document.getElementById('search');
  const navLinks = document.querySelectorAll('.nav-link');
  const chapters = document.querySelectorAll('.chapter');
  const collapsibleToggles = document.querySelectorAll('.collapsible-toggle');

  // --- Mobile Sidebar ---
  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', openSidebar);
  sidebarClose.addEventListener('click', closeSidebar);
  overlay.addEventListener('click', closeSidebar);

  // Close sidebar on nav link click (mobile)
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 900) {
        closeSidebar();
      }
    });
  });

  // --- Dark Mode Toggle ---
  function getPreferredTheme() {
    var stored = localStorage.getItem('arch-blueprint-theme');
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('arch-blueprint-theme', theme);
  }

  // Initialize theme
  setTheme(getPreferredTheme());

  themeToggle.addEventListener('click', function () {
    var current = document.documentElement.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });

  // --- Active Nav on Scroll ---
  var observerOptions = {
    root: null,
    rootMargin: '-80px 0px -60% 0px',
    threshold: 0
  };

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        var id = entry.target.getAttribute('id');
        navLinks.forEach(function (link) {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, observerOptions);

  chapters.forEach(function (chapter) {
    observer.observe(chapter);
  });

  // --- Search ---
  var noResultsEl = document.createElement('div');
  noResultsEl.className = 'no-results';
  noResultsEl.textContent = 'No topics found. Try a different search term.';
  var contentArea = document.querySelector('.content');
  if (contentArea) {
    contentArea.appendChild(noResultsEl);
  }

  searchInput.addEventListener('input', function () {
    var query = this.value.toLowerCase().trim();

    if (!query) {
      // Show all chapters, remove highlights
      chapters.forEach(function (ch) {
        ch.classList.remove('hidden');
      });
      noResultsEl.style.display = 'none';
      removeHighlights();
      return;
    }

    var visibleCount = 0;
    chapters.forEach(function (ch) {
      var text = ch.textContent.toLowerCase();
      if (text.includes(query)) {
        ch.classList.remove('hidden');
        visibleCount++;
      } else {
        ch.classList.add('hidden');
      }
    });

    noResultsEl.style.display = visibleCount === 0 ? 'block' : 'none';
  });

  function removeHighlights() {
    document.querySelectorAll('.search-highlight').forEach(function (el) {
      var parent = el.parentNode;
      parent.replaceChild(document.createTextNode(el.textContent), el);
      parent.normalize();
    });
  }

  // --- Collapsible Sections ---
  collapsibleToggles.forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      var content = this.nextElementSibling;
      if (content) {
        content.classList.toggle('expanded');
      }
    });
  });

  // --- Smooth scroll for nav links ---
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // Update URL without jumping
          history.pushState(null, '', targetId);
        }
      }
    });
  });

  // --- Keyboard shortcut: Ctrl/Cmd + K to focus search ---
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
    // Escape to close sidebar
    if (e.key === 'Escape') {
      closeSidebar();
      searchInput.blur();
    }
  });

  // --- Scroll to top on hero CTA click ---
  var heroCta = document.querySelector('.hero-cta');
  if (heroCta) {
    heroCta.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  }

  // --- Animate diagram bars on scroll ---
  var bars = document.querySelectorAll('.bar');
  var barObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.style.width; // trigger repaint
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(function (bar) {
    barObserver.observe(bar);
  });

  // --- Scroll-reveal for progression steps (skipped if user prefers reduced motion) ---
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var steps = document.querySelectorAll('.diagram-step');
  if (steps.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    steps.forEach(function (step) {
      step.classList.add('dg-reveal');
    });
    var stepObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('dg-in');
          stepObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    steps.forEach(function (step) {
      stepObserver.observe(step);
    });
  }

})();
