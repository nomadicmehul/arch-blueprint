/* ========================================
   Arch Blueprint — Interactive Behaviors
   ======================================== */

(function () {
  'use strict';

  // --- DOM references ---
  var sidebar = document.getElementById('sidebar');
  var hamburger = document.getElementById('hamburger');
  var sidebarClose = document.getElementById('sidebar-close');
  var overlay = document.getElementById('overlay');
  var themeToggle = document.getElementById('theme-toggle');
  var searchInput = document.getElementById('search');
  var navLinks = document.querySelectorAll('.nav-link');
  var chapters = document.querySelectorAll('.chapter');
  var collapsibleToggles = document.querySelectorAll('.collapsible-toggle');
  var hero = document.querySelector('.hero');
  var progressBar = document.getElementById('reading-progress-bar');
  var backToTop = document.getElementById('back-to-top');

  var chapterList = Array.prototype.slice.call(chapters);
  var firstId = chapterList.length ? chapterList[0].id : null;
  var currentChapterId = null;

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
  if (hamburger) hamburger.addEventListener('click', openSidebar);
  if (sidebarClose) sidebarClose.addEventListener('click', closeSidebar);
  if (overlay) overlay.addEventListener('click', closeSidebar);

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
  setTheme(getPreferredTheme());
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme');
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // --- Collapsible Sections ---
  collapsibleToggles.forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      var expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      var content = this.nextElementSibling;
      if (content) content.classList.toggle('expanded');
    });
  });

  // --- Keyboard shortcuts ---
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      if (searchInput) { searchInput.focus(); searchInput.select(); }
    }
    if (e.key === 'Escape') {
      closeSidebar();
      if (searchInput) searchInput.blur();
    }
  });

  // ============================================================
  //  Build ids, heading anchors, sidebar sub-nav + chevron,
  //  and prev / next chapter cards (all from existing markup)
  // ============================================================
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
  var chevronSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';

  var navLinkList = Array.prototype.slice.call(navLinks);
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

    var h2 = chapter.querySelector('.chapter-header h2');
    if (h2) addAnchor(h2, chapterId);

    var candidates = Array.prototype.slice.call(chapter.querySelectorAll('h3, .diagram-step-title'));
    var headings = candidates.filter(function (el) {
      if (el.closest(excludeSel)) return false;
      if (el.tagName === 'H3' && el.closest('.diagram-step')) return false;
      return true;
    });

    if (navLink && headings.length > 1) {
      var navLi = navLink.closest('li');
      // chevron toggle
      var toggle = document.createElement('button');
      toggle.className = 'subnav-toggle';
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Toggle sections for ' + (labelById[chapterId] || chapterId));
      toggle.innerHTML = chevronSvg;
      // sub-nav list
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
      if (navLi) { navLi.appendChild(toggle); navLi.appendChild(ul); }
    } else {
      headings.forEach(function (h) {
        if (h.tagName === 'H3') addAnchor(h, ensureId(h, chapterId));
      });
    }

    // prev / next chapter cards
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

  var subnavs = document.querySelectorAll('.subnav');

  // ============================================================
  //  Reading progress + back-to-top
  // ============================================================
  function updateProgress() {
    if (!progressBar) return;
    var doc = document.documentElement;
    var scrollTop = window.scrollY || doc.scrollTop || 0;
    var height = doc.scrollHeight - doc.clientHeight;
    var pct = height > 0 ? (scrollTop / height) * 100 : 0;
    progressBar.style.width = pct.toFixed(2) + '%';
  }
  function updateBackToTop() {
    if (!backToTop) return;
    backToTop.classList.toggle('visible', (window.scrollY || 0) > 500);
  }
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ============================================================
  //  Pagination — show one chapter "page" at a time
  // ============================================================
  document.body.classList.add('paginated');

  function openSubnavFor(id) {
    var sn = document.querySelector('.subnav[data-chapter="' + id + '"]');
    if (!sn) return;
    sn.classList.add('open');
    var li = sn.closest('li');
    var btn = li && li.querySelector('.subnav-toggle');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  }

  function showChapter(id, scrollTop) {
    var chapter = document.getElementById(id);
    if (!chapter || !chapter.classList.contains('chapter')) return;
    currentChapterId = id;
    if (searchInput && searchInput.value) searchInput.value = '';
    if (noResultsEl) noResultsEl.style.display = 'none';

    chapterList.forEach(function (c) {
      c.classList.toggle('chapter-visible', c.id === id);
    });
    if (hero) hero.style.display = (id === firstId) ? '' : 'none';

    navLinks.forEach(function (l) {
      l.classList.toggle('active', l.getAttribute('href') === '#' + id);
    });
    openSubnavFor(id);

    // keep the active chapter link visible in the sidebar
    var activeLink = document.querySelector('.nav-link[href="#' + id + '"]');
    if (activeLink) {
      var lr = activeLink.getBoundingClientRect();
      if (lr.top < 70 || lr.bottom > window.innerHeight - 40) {
        activeLink.scrollIntoView({ block: 'nearest' });
      }
    }

    if (scrollTop !== false) window.scrollTo(0, 0);
    updateProgress();
    updateBackToTop();
  }

  function navigateToHash(hash, fromLoad) {
    var id = (hash || '').replace(/^#/, '');
    var el = id ? document.getElementById(id) : null;
    var chapter = null;
    if (el) chapter = el.classList.contains('chapter') ? el : el.closest('.chapter');
    if (!chapter) { showChapter(firstId); return; }
    var isSection = el && !el.classList.contains('chapter');
    showChapter(chapter.id, !isSection);
    if (isSection) {
      window.requestAnimationFrame(function () {
        el.scrollIntoView({ behavior: fromLoad ? 'auto' : 'smooth', block: 'start' });
      });
    }
  }

  window.addEventListener('hashchange', function () {
    navigateToHash(location.hash);
  });

  // Intercept in-page (#) links → drive pagination via the URL hash
  document.addEventListener('click', function (e) {
    var toggle = e.target.closest ? e.target.closest('.subnav-toggle') : null;
    if (toggle) {
      e.preventDefault();
      e.stopPropagation();
      var li = toggle.closest('li');
      var sn = li && li.querySelector('.subnav');
      if (sn) {
        var open = sn.classList.toggle('open');
        toggle.setAttribute('aria-expanded', String(open));
      }
      return;
    }
    var a = e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href || href.charAt(0) !== '#' || href.length < 2) return;
    var target = document.getElementById(href.slice(1));
    if (!target) return;
    e.preventDefault();
    if (location.hash === href) {
      navigateToHash(href);
    } else {
      location.hash = href;
    }
    if (window.innerWidth <= 900) closeSidebar();
  });

  // ============================================================
  //  Search (works with pagination — shows all matches)
  // ============================================================
  var noResultsEl = document.createElement('div');
  noResultsEl.className = 'no-results';
  noResultsEl.textContent = 'No topics found. Try a different search term.';
  var contentArea = document.querySelector('.content');
  if (contentArea) contentArea.appendChild(noResultsEl);

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      var q = this.value.toLowerCase().trim();
      if (!q) {
        noResultsEl.style.display = 'none';
        showChapter(currentChapterId || firstId, false);
        return;
      }
      if (hero) hero.style.display = 'none';
      var count = 0;
      chapterList.forEach(function (c) {
        var match = c.textContent.toLowerCase().indexOf(q) !== -1;
        c.classList.toggle('chapter-visible', match);
        if (match) count++;
      });
      noResultsEl.style.display = count === 0 ? 'block' : 'none';
      window.scrollTo(0, 0);
    });
  }

  // ============================================================
  //  Sub-section scroll-spy (highlight current section in sub-nav)
  // ============================================================
  if (subHeadingTargets.length && 'IntersectionObserver' in window) {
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

  // ============================================================
  //  Scroll listener (progress + back-to-top), rAF-throttled
  // ============================================================
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        updateProgress();
        updateBackToTop();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });

  // --- Animate diagram bars on scroll ---
  var bars = document.querySelectorAll('.bar');
  if ('IntersectionObserver' in window) {
    var barObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.style.width;
          barObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    bars.forEach(function (bar) { barObserver.observe(bar); });
  }

  // --- Scroll-reveal for progression steps (respects reduced motion) ---
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var steps = document.querySelectorAll('.diagram-step');
  if (steps.length && 'IntersectionObserver' in window && !prefersReducedMotion) {
    steps.forEach(function (step) { step.classList.add('dg-reveal'); });
    var stepObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('dg-in');
          stepObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    steps.forEach(function (step) { stepObserver.observe(step); });
  }

  // --- Initial route ---
  navigateToHash(location.hash, true);

})();
