/* ==========================================================================
   Arya Clinic — site interactions
   - Mobile navigation
   - Live "Open now / Closed" status in India Standard Time
   - Today's hours highlight
   - Scroll reveal + active nav link
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Header shadow on scroll ---------- */
  var header = document.querySelector('[data-header]');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector('[data-nav-toggle]');
  var nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    var setNav = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', function () {
      setNav(!nav.classList.contains('is-open'));
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setNav(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setNav(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && !toggle.contains(e.target)) {
        setNav(false);
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080) setNav(false);
    });
  }

  /* ---------- Clinic hours (Asia/Kolkata) ---------- */
  // Minutes from midnight. Index 0 = Sunday … 6 = Saturday.
  var HOURS = {
    0: { open: 9 * 60, close: 13 * 60 },       // Sunday: 9 AM – 1 PM
    1: { open: 8 * 60, close: 22 * 60 },       // Mon–Sat: 8 AM – 10 PM
    2: { open: 8 * 60, close: 22 * 60 },
    3: { open: 8 * 60, close: 22 * 60 },
    4: { open: 8 * 60, close: 22 * 60 },
    5: { open: 8 * 60, close: 22 * 60 },
    6: { open: 8 * 60, close: 22 * 60 }
  };
  var DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var DAY_INDEX = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  function getISTNow(date) {
    var d = date || new Date();
    try {
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
      }).formatToParts(d);
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      var hour = parseInt(map.hour, 10) % 24;
      var minute = parseInt(map.minute, 10);
      return { day: DAY_INDEX[map.weekday], mins: hour * 60 + minute };
    } catch (err) {
      return { day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes() };
    }
  }

  function fmtTime(mins) {
    var h = Math.floor(mins / 60) % 24;
    var m = mins % 60;
    var suffix = h >= 12 ? 'PM' : 'AM';
    var h12 = h % 12 || 12;
    return m ? h12 + ':' + String(m).padStart(2, '0') + ' ' + suffix : h12 + ' ' + suffix;
  }

  function getStatus(now) {
    var today = HOURS[now.day];
    var isOpen = now.mins >= today.open && now.mins < today.close;

    if (isOpen) {
      return {
        open: true,
        detail: 'Closes ' + fmtTime(today.close),
        todayHours: fmtTime(today.open) + ' – ' + fmtTime(today.close)
      };
    }

    // Find the next opening time (search up to 7 days ahead).
    var nextLabel = '';
    for (var offset = 0; offset <= 7; offset++) {
      var dayIdx = (now.day + offset) % 7;
      var h = HOURS[dayIdx];
      if (offset === 0 && now.mins < h.open) {
        nextLabel = 'Opens ' + fmtTime(h.open);
        break;
      }
      if (offset > 0) {
        var prefix = offset === 1 ? 'Opens tomorrow' : 'Opens ' + DAY_NAMES[dayIdx];
        nextLabel = prefix + ', ' + fmtTime(h.open);
        break;
      }
    }

    return {
      open: false,
      detail: nextLabel,
      todayHours: fmtTime(today.open) + ' – ' + fmtTime(today.close)
    };
  }

  function updateStatus() {
    var now = getISTNow();
    var status = getStatus(now);
    var state = status.open ? 'Open now' : 'Closed now';

    document.querySelectorAll('[data-open-status]').forEach(function (el) {
      el.textContent = state;
    });
    document.querySelectorAll('[data-open-detail]').forEach(function (el) {
      el.textContent = status.detail;
    });
    document.querySelectorAll('[data-open-short]').forEach(function (el) {
      el.textContent = status.open ? 'Open now · ' + status.detail.toLowerCase() : status.detail;
      var eyebrow = el.closest('.eyebrow');
      if (eyebrow) eyebrow.classList.toggle('is-closed', !status.open);
    });
    document.querySelectorAll('[data-today-hours]').forEach(function (el) {
      el.textContent = 'Today · ' + status.todayHours;
    });
    document.querySelectorAll('[data-open-long]').forEach(function (el) {
      el.textContent = status.open
        ? 'Open now · today ' + status.todayHours
        : 'Closed now · ' + status.detail.toLowerCase();
    });

    document.querySelectorAll('[data-status-card], [data-status-pill]').forEach(function (el) {
      el.classList.toggle('is-closed', !status.open);
    });

    // Highlight today's row in the hours table.
    document.querySelectorAll('.hours tr[data-days]').forEach(function (row) {
      var days = row.getAttribute('data-days').split(',').map(Number);
      row.classList.toggle('is-today', days.indexOf(now.day) !== -1);
    });
  }

  updateStatus();
  window.setInterval(updateStatus, 60000);

  /* ---------- Scroll reveal ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (revealEls.length) {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      // Stagger elements that share the same parent.
      var counters = new Map();
      revealEls.forEach(function (el) {
        var parent = el.parentElement;
        var idx = counters.get(parent) || 0;
        counters.set(parent, idx + 1);
        el.style.setProperty('--reveal-delay', (Math.min(idx, 5) * 0.07).toFixed(2) + 's');
      });

      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -7% 0px', threshold: 0.06 });

      revealEls.forEach(function (el) {
        // Anything already in view on load reveals straight away.
        var rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add('is-visible');
        } else {
          revealObserver.observe(el);
        }
      });
    }
  }

  /* ---------- Active nav link ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute('href');
      return id && id.charAt(0) === '#' ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });

    sections.forEach(function (section) { sectionObserver.observe(section); });
  }
})();
