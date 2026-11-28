/* ==========================================================================
   ARIZONA — app
   Renders the menu from js/menu-data.js, handles language switching,
   the sticky category navigation and small interactions.
   You normally do not need to edit this file.
   ========================================================================== */

(function () {
  'use strict';

  var T = window.TRANSLATIONS;
  var MENU = window.MENU;
  var IMAGES = window.IMAGES || {};
  var INFO = window.RESTAURANT_INFO || {};
  var LANGS = window.LANGUAGES;
  var STORAGE_KEY = 'arizona-lang';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Icons (Lucide-style, 24×24, stroke) ---------- */
  var ICONS = {
    pizza: '<path d="M15 11h.01"/><path d="M11 15h.01"/><path d="M16 16h.01"/><path d="m2 16 20 6-6-20A20 20 0 0 0 2 16"/><path d="M5.71 17.11a17.04 17.04 0 0 1 11.4-11.4"/>',
    sandwich: '<path d="M3 11 12 4l9 7"/><path d="M3 11h18"/><path d="M4 15c2.5 1.2 4 1.2 6 0s4-1.2 6 0 3 .9 4 0"/><path d="M4 11v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8"/>',
    coffee: '<path d="M10 2v2"/><path d="M14 2v2"/><path d="M6 2v2"/><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1"/>',
    soda: '<path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8"/><path d="M5 8h14"/><path d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0"/><path d="m12 8 1-6h2"/>',
    citrus: '<path d="M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z"/><path d="M19.65 15.66A8 8 0 0 1 8.35 4.34"/><path d="m14 10-5.5 5.5"/><path d="M14 17.85V10H6.15"/>',
    pin: '<path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    map: '<path d="M14.1 4.5 9.9 3.1a2 2 0 0 0-1.4.1L4.6 4.9A1 1 0 0 0 4 5.8v13.6a1 1 0 0 0 1.4.9l3.1-1.4a2 2 0 0 1 1.4-.1l4.2 1.4a2 2 0 0 0 1.4-.1l3.9-1.7a1 1 0 0 0 .6-.9V4.6a1 1 0 0 0-1.4-.9l-3.1 1.4a2 2 0 0 1-1.4-.1z"/><path d="M15 5.8v15"/><path d="M9 3.2v15"/>',
    instagram: '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    plus: '<path d="M12 5v14"/><path d="M5 12h14"/>'
  };

  function icon(name, cls) {
    return '<svg class="' + (cls || 'ic') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  /* Branded illustration used when a photo is missing or fails to load */
  var fallbackCache = {};
  function fallbackImage(iconName) {
    if (fallbackCache[iconName]) return fallbackCache[iconName];
    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240">' +
      '<defs><radialGradient id="g" cx="35%" cy="30%" r="85%">' +
      '<stop offset="0" stop-color="#FFEDD5"/><stop offset=".65" stop-color="#FDBA74"/><stop offset="1" stop-color="#F97316"/></radialGradient></defs>' +
      '<rect width="240" height="240" fill="url(#g)"/>' +
      '<circle cx="120" cy="120" r="70" fill="#FFF7ED" fill-opacity=".55"/>' +
      '<g transform="translate(78 78) scale(3.5)" fill="none" stroke="#7C2D12" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
      (ICONS[iconName] || ICONS.pizza) + '</g></svg>';
    fallbackCache[iconName] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    return fallbackCache[iconName];
  }

  /* ---------- Language ---------- */
  function readStoredLang() {
    try { return window.sessionStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function storeLang(code) {
    try { window.sessionStorage.setItem(STORAGE_KEY, code); } catch (e) { /* private mode: ignore */ }
  }
  function isLang(code) { return !!(code && T[code]); }

  function initialLang() {
    var param = null;
    try { param = new URLSearchParams(window.location.search).get('lang'); } catch (e) {}
    if (param === 'al') param = 'sq';
    if (isLang(param)) return param;
    var stored = readStoredLang();
    if (isLang(stored)) return stored;
    return window.DEFAULT_LANGUAGE || 'sq';
  }

  var lang = initialLang();
  function t(key) { return (T[lang] && T[lang][key]) || T.en[key] || ''; }
  function loc(value) {
    if (value == null) return '';
    if (typeof value === 'string') return value;
    return value[lang] || value.en || '';
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) { return String(s).toLowerCase().replace(/[.\s’'&-]/g, ''); }

  /* ---------- Rendering ---------- */
  function priceHTML(price) {
    if (price == null) return '<span class="price price-soon">' + esc(t('priceSoon')) + '</span>';
    return '<span class="price"><strong>' + price + '</strong> <small>' + esc(t('currency')) + '</small></span>';
  }

  function badgesHTML(badges) {
    if (!badges || !badges.length) return '';
    var names = T[lang].badges;
    return '<div class="badges">' + badges.map(function (b) {
      return '<span class="badge badge-' + b + '">' + esc(names[b] || b) + '</span>';
    }).join('') + '</div>';
  }

  function imgHTML(item, iconName) {
    var src = IMAGES[item.id] || fallbackImage(iconName);
    return '<img src="' + esc(src) + '" alt="" loading="lazy" decoding="async" ' +
      'data-fallback="' + iconName + '">';
  }

  function cardHTML(item, cat, index) {
    var name = loc(item.name);
    var desc = loc(item.desc);
    var showDesc = desc && norm(desc) !== norm(name);
    var delay = reduceMotion ? 0 : Math.min(index, 6) * 50;

    if (item.addon) {
      return '<li class="addon reveal" style="--d:' + delay + 'ms">' +
        '<span class="addon-ic">' + icon('plus') + '</span>' +
        '<span class="addon-text"><span class="addon-kicker">' + esc(t('addOn')) + '</span>' +
        '<span class="addon-name">' + esc(name) + '</span></span>' +
        priceHTML(item.price) + '</li>';
    }

    var layout = cat.layout === 'compact' ? 'card-compact' : 'card-feature';
    return '<li class="card ' + layout + ' reveal" style="--d:' + delay + 'ms">' +
      '<div class="card-media">' + imgHTML(item, cat.icon) +
      badgesHTML(item.badges) + '</div>' +
      '<div class="card-body">' +
        '<h3 class="card-name">' + esc(name) + '</h3>' +
        (showDesc ? '<p class="card-desc">' + esc(desc) + '</p>' : '') +
        '<div class="card-foot">' + priceHTML(item.price) + '</div>' +
      '</div></li>';
  }

  function renderMenu() {
    var html = MENU.map(function (cat, ci) {
      var regular = cat.items.filter(function (i) { return !i.addon; }).length;
      var countWord = regular === 1 ? t('item') : t('items');
      var num = ci + 1 < 10 ? '0' + (ci + 1) : String(ci + 1);
      return '<section class="cat cat-' + cat.layout + '" id="' + cat.id + '" aria-labelledby="h-' + cat.id + '">' +
        '<div class="cat-head">' +
          '<span class="cat-num" aria-hidden="true">' + num + '</span>' +
          '<div class="cat-titles">' +
            '<h2 id="h-' + cat.id + '">' + esc(loc(cat.title)) + '</h2>' +
            '<p class="cat-count">' + regular + ' ' + esc(countWord) + '</p>' +
          '</div>' +
          '<span class="cat-icon">' + icon(cat.icon) + '</span>' +
        '</div>' +
        '<ul class="grid grid-' + cat.layout + '">' +
          cat.items.map(function (item, i) { return cardHTML(item, cat, i); }).join('') +
        '</ul></section>';
    }).join('');
    document.getElementById('menu-sections').innerHTML = html;
    wireImages(document.getElementById('menu-sections'));
    observeReveal();
  }

  function renderNav() {
    var track = document.getElementById('catnav-track');
    track.innerHTML = MENU.map(function (cat) {
      return '<a class="chip" href="#' + cat.id + '" data-cat="' + cat.id + '">' +
        icon(cat.icon) + '<span>' + esc(loc(cat.title)) + '</span></a>';
    }).join('');
    setActiveChip(activeCat || MENU[0].id, false);
  }

  function renderLangSwitch() {
    var box = document.getElementById('lang-switch');
    box.innerHTML = LANGS.map(function (l) {
      return '<button type="button" lang="' + l.code + '" data-lang="' + l.code + '" aria-pressed="' + (l.code === lang) + '" title="' + esc(l.name) + '">' + l.label + '</button>';
    }).join('');
  }

  function renderInfo() {
    var list = document.getElementById('info-list');
    var soon = '<span class="soon">' + esc(t('infoSoon')) + '</span>';
    var rows = [];

    rows.push(row('pin', t('infoAddress'), INFO.address ? esc(INFO.address) : soon));
    rows.push(row('map', t('infoMaps'), INFO.mapsUrl
      ? '<a href="' + esc(INFO.mapsUrl) + '" target="_blank" rel="noopener">' + esc(t('infoMapsOpen')) + '</a>' : soon));
    rows.push(row('instagram', t('infoInstagram'), INFO.instagram
      ? '<a href="https://instagram.com/' + esc(INFO.instagram) + '" target="_blank" rel="noopener">@' + esc(INFO.instagram) + '</a>' : soon));
    rows.push(row('phone', t('infoPhone'), INFO.phone
      ? '<a href="tel:' + esc(INFO.phone.replace(/[^\d+]/g, '')) + '">' + esc(INFO.phone) + '</a>' : soon));
    rows.push(row('clock', t('infoHours'), INFO.hours ? esc(loc(INFO.hours)) : soon));

    list.innerHTML = rows.join('');

    function row(ic, label, value) {
      return '<li>' + icon(ic) + '<div><span class="info-label">' + esc(label) + '</span>' +
        '<span class="info-value">' + value + '</span></div></li>';
    }
  }

  function applyStaticText() {
    document.documentElement.lang = lang;
    document.title = t('metaTitle');
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('metaDescription'));
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n-aria]'), function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
  }

  function renderAll() {
    applyStaticText();
    renderLangSwitch();
    renderNav();
    renderMenu();
    renderInfo();
    observeSections();
  }

  function setLang(code) {
    if (!isLang(code) || code === lang) return;
    lang = code;
    storeLang(code);
    renderAll();
  }

  /* ---------- Images ---------- */
  function wireImages(root) {
    Array.prototype.forEach.call(root.querySelectorAll('img[data-fallback]'), function (img) {
      var swap = function () {
        if (img.dataset.failed) return;
        img.dataset.failed = '1';
        img.src = fallbackImage(img.getAttribute('data-fallback'));
        img.classList.add('is-fallback');
      };
      img.addEventListener('error', swap);
      if (img.complete && img.naturalWidth === 0 && img.src) swap();
    });
  }

  function initHeroImage() {
    var img = document.getElementById('hero-pizza');
    if (!img) return;
    img.addEventListener('error', function () {
      img.src = 'images/pizza-illustration.svg';
      img.classList.add('is-fallback');
    }, { once: true });
    img.src = window.HERO_IMAGE || 'images/pizza-illustration.svg';
  }

  /* ---------- Reveal on scroll ---------- */
  var revealObserver = null;
  function observeReveal() {
    var els = document.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(els, function (el) { el.classList.add('is-in'); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('is-in'); revealObserver.unobserve(e.target); }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    }
    Array.prototype.forEach.call(els, function (el) { revealObserver.observe(el); });
  }

  /* ---------- Category nav: active state ---------- */
  var activeCat = null;
  var sectionObserver = null;
  var lockSpyUntil = 0;

  function setActiveChip(id, scrollChip) {
    activeCat = id;
    var track = document.getElementById('catnav-track');
    var active = null;
    Array.prototype.forEach.call(track.querySelectorAll('.chip'), function (chip) {
      var on = chip.getAttribute('data-cat') === id;
      chip.classList.toggle('is-active', on);
      if (on) { chip.setAttribute('aria-current', 'true'); active = chip; }
      else chip.removeAttribute('aria-current');
    });
    if (active && scrollChip !== false) {
      var left = active.offsetLeft - (track.clientWidth - active.offsetWidth) / 2;
      track.scrollTo({ left: Math.max(0, left), behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  function observeSections() {
    if (!('IntersectionObserver' in window)) return;
    if (sectionObserver) sectionObserver.disconnect();
    sectionObserver = new IntersectionObserver(function (entries) {
      if (Date.now() < lockSpyUntil) return;
      entries.forEach(function (e) {
        if (e.isIntersecting && e.target.id !== activeCat) setActiveChip(e.target.id);
      });
    }, { rootMargin: '-35% 0px -60% 0px', threshold: 0 });
    MENU.forEach(function (cat) {
      var el = document.getElementById(cat.id);
      if (el) sectionObserver.observe(el);
    });
  }

  /* ---------- Events ---------- */
  function bindEvents() {
    document.getElementById('lang-switch').addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-lang]');
      if (btn) setLang(btn.getAttribute('data-lang'));
    });

    document.getElementById('catnav-track').addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (!chip) return;
      e.preventDefault();
      var id = chip.getAttribute('data-cat');
      var target = document.getElementById(id);
      if (!target) return;
      lockSpyUntil = Date.now() + 900;
      setActiveChip(id);
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', '#' + id);
    });

    var nav = document.getElementById('catnav');
    var toTop = document.getElementById('to-top');
    var ticking = false;
    function onScroll() {
      ticking = false;
      var y = window.scrollY || window.pageYOffset;
      toTop.classList.toggle('is-visible', y > 700);
      nav.classList.toggle('is-stuck', nav.getBoundingClientRect().top <= 0.5);
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();

    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- Boot ---------- */
  document.documentElement.classList.add('js');
  document.getElementById('year').textContent = new Date().getFullYear();
  initHeroImage();
  renderAll();
  bindEvents();
})();
