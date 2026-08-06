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

  // ============================================================
  //  Navigation & reading aids
  // ============================================================

  // --- Reading progress bar ---
  var progressBar = document.getElementById('reading-progress-bar');
  function updateProgress() {
    if (!progressBar) return;
    var doc = document.documentElement;
    var scrollTop = window.scrollY || doc.scrollTop || 0;
    var height = doc.scrollHeight - doc.clientHeight;
    var pct = height > 0 ? (scrollTop / height) * 100 : 0;
    progressBar.style.width = pct.toFixed(2) + '%';
  }

  // --- Back to top ---
  var backToTop = document.getElementById('back-to-top');
  function updateBackToTop() {
    if (!backToTop) return;
    backToTop.classList.toggle('visible', (window.scrollY || 0) > 500);
  }
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // --- Helpers for ids / anchors ---
  function slugify(text) {
    return text.toLowerCase().replace(/[^\w]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 50);
  }
  var usedIds = {};
  function ensureId(el, prefix) {
    if (el.id) return el.id;
    var base = prefix + '-' + (slugify(el.textContent) || 'section');
    var id = base, n = 2;
    while (document.getElementById(id) || usedIds[id]) { id = base + '-' + n++; }
    usedIds[id] = true;
    el.id = id;
    return id;
  }
  function addAnchor(el, id) {
    if (el.querySelector('.heading-anchor')) return;
    var a = document.createElement('a');
    a.className = 'heading-anchor';
    a.href = '#' + id;
    a.setAttribute('aria-label', 'Link to this section');
    a.textContent = '#';
    el.appendChild(a);
  }

  var chapterList = Array.prototype.slice.call(chapters);
  var navLinkList = Array.prototype.slice.call(navLinks);

  // Short chapter labels from the sidebar (e.g. "Rate Limiter")
  var labelById = {};
  navLinkList.forEach(function (link) {
    var href = link.getAttribute('href') || '';
    if (href.charAt(0) === '#') {
      var num = link.querySelector('.nav-num');
      var label = link.textContent;
      if (num) label = label.replace(num.textContent, '');
      labelById[href.slice(1)] = label.trim();
    }
  });

  var subHeadingTargets = [];
  var excludeSel = '.diagram-container, .takeaways, .community-notes, .collapsible-content, .dialogue, .callout, .interview-tip, .requirements, .concept-card, .code-block, .chapter-nav';

  chapterList.forEach(function (chapter) {
    var chapterId = chapter.id;
    var navLink = document.querySelector('.nav-link[href="#' + chapterId + '"]');

    // Anchor on the chapter title
    var h2 = chapter.querySelector('.chapter-header h2');
    if (h2) addAnchor(h2, chapterId);

    // Navigable sub-section headings (real section headings + progression step titles)
    var candidates = Array.prototype.slice.call(chapter.querySelectorAll('h3, .diagram-step-title'));
    var headings = candidates.filter(function (el) {
      if (el.closest(excludeSel)) return false;
      if (el.tagName === 'H3' && el.closest('.diagram-step')) return false;
      return true;
    });

    // Build the sidebar sub-navigation
    if (navLink && headings.length > 1) {
      var ul = document.createElement('ul');
      ul.className = 'subnav';
      ul.setAttribute('data-chapter', chapterId);
      headings.forEach(function (h) {
        var id = ensureId(h, chapterId);
        if (h.tagName === 'H3') addAnchor(h, id);
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.className = 'subnav-link';
        a.href = '#' + id;
        a.textContent = h.textContent.replace(/#\s*$/, '').trim();
        li.appendChild(a);
        ul.appendChild(li);
        subHeadingTargets.push(h);
      });
      var navLi = navLink.closest('li');
      if (navLi) navLi.appendChild(ul);
    } else {
      headings.forEach(function (h) {
        if (h.tagName === 'H3') addAnchor(h, ensureId(h, chapterId));
      });
    }

    // Prev / next chapter navigation
    var idx = chapterList.indexOf(chapter);
    var prev = chapterList[idx - 1];
    var next = chapterList[idx + 1];
    if (prev || next) {
      var cnav = document.createElement('nav');
      cnav.className = 'chapter-nav';
      cnav.setAttribute('aria-label', 'Chapter navigation');
      if (prev) {
        var pa = document.createElement('a');
        pa.className = 'cn-prev';
        pa.href = '#' + prev.id;
        pa.innerHTML = '<span class="cn-dir">← Previous</span><span class="cn-title">' + (labelById[prev.id] || 'Previous') + '</span>';
        cnav.appendChild(pa);
      } else {
        var spacer = document.createElement('span');
        spacer.style.flex = '1';
        cnav.appendChild(spacer);
      }
      if (next) {
        var na = document.createElement('a');
        na.className = 'cn-next';
        na.href = '#' + next.id;
        na.innerHTML = '<span class="cn-dir">Next →</span><span class="cn-title">' + (labelById[next.id] || 'Next') + '</span>';
        cnav.appendChild(na);
      }
      chapter.appendChild(cnav);
    }
  });

  // Wire smooth-scroll for all the newly created in-page links
  document.querySelectorAll('.subnav-link, .chapter-nav a, .heading-anchor').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId && targetId.charAt(0) === '#') {
        var target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.pushState(null, '', targetId);
          if (window.innerWidth <= 900) { closeSidebar(); }
        }
      }
    });
  });

  // --- Open the active chapter's sub-nav + keep active link in view ---
  var subnavs = document.querySelectorAll('.subnav');
  function setActiveChapter(chapterId) {
    subnavs.forEach(function (sn) {
      sn.classList.toggle('open', sn.getAttribute('data-chapter') === chapterId);
    });
    var activeLink = document.querySelector('.nav-link[href="#' + chapterId + '"]');
    if (activeLink) {
      var lr = activeLink.getBoundingClientRect();
      if (lr.top < 70 || lr.bottom > window.innerHeight - 40) {
        activeLink.scrollIntoView({ block: 'nearest' });
      }
    }
  }
  var chapterSpy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) setActiveChapter(entry.target.id);
    });
  }, { rootMargin: '-80px 0px -60% 0px', threshold: 0 });
  chapterList.forEach(function (c) { chapterSpy.observe(c); });

  // --- Sub-section scroll-spy ---
  if (subHeadingTargets.length) {
    var subLinks = document.querySelectorAll('.subnav-link');
    var subSpy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && entry.target.id) {
          subLinks.forEach(function (l) { l.classList.remove('active'); });
          var l = document.querySelector('.subnav-link[href="#' + entry.target.id + '"]');
          if (l) l.classList.add('active');
        }
      });
    }, { rootMargin: '-80px 0px -70% 0px', threshold: 0 });
    subHeadingTargets.forEach(function (h) { subSpy.observe(h); });
  }

  // --- Scroll listener (progress bar + back-to-top), rAF-throttled ---
  var navTicking = false;
  window.addEventListener('scroll', function () {
    if (!navTicking) {
      window.requestAnimationFrame(function () {
        updateProgress();
        updateBackToTop();
        navTicking = false;
      });
      navTicking = true;
    }
  }, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });
  updateProgress();
  updateBackToTop();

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
