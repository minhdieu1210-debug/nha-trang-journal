(function () {
  'use strict';

  const DATA = window.NHA_TRANG_DATA;
  const I18N = window.TRANSLATIONS;
  const STORAGE_MAP_KEY = 'nha_trang_journal_map_v1';
  const STORAGE_META_KEY = 'nha_trang_journal_trip_meta_v1';
  const STORAGE_LANG_KEY = 'nha_trang_journal_lang_v1';

  const state = {
    lang: 'en',
    route: 'home', // 'home' | 'dining' | 'shopping' | 'art' | 'place' | 'notes' | 'note' | 'map' | 'trip'
    subcategory: 'all',
    activePlaceId: null,
    activeNoteId: null,
    noteTopic: 'all',
    lastCategoryRoute: 'dining',
    colSearch: '',
    colOpenNow: false,
    wsSearch: '',
    wsCat: 'all',
    wsPrice: 'all',
    wsOpenNow: false,
    userPos: null,
    activeDay: 1,
    itinerary: { 1: [], 2: [] },
    stopMeta: {},
    dragIndex: null
  };

  let map = null;
  let markersById = {};
  let userMarker = null;
  let routePolyline = null;
  let deferredInstallPrompt = null;

  const t = (key) => (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  const placeById = (id) => DATA.places.find((p) => p.id === id);

  // Vietnam UTC+7 live Open Now calculation
  function getVietnamNow() {
    const now = new Date();
    return new Date(now.getTime() + now.getTimezoneOffset() * 60000 + 7 * 3600000);
  }

  function isPlaceOpenNow(placeId) {
    const sched = DATA.schedules && DATA.schedules[placeId];
    if (!sched) return true;
    const vn = getVietnamNow();
    if (!sched.days.includes(vn.getDay())) return false;
    const mins = vn.getHours() * 60 + vn.getMinutes();
    return sched.ranges.some(([s, e]) => mins >= s && mins <= e);
  }

  function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function getDist(place) {
    if (!state.userPos) return null;
    return haversineKm(state.userPos.lat, state.userPos.lng, place.lat, place.lng);
  }

  function formatKm(km) {
    if (km === null || Number.isNaN(km)) return '';
    return km < 1 ? `${Math.round(km * 1000)} m` : `${km.toFixed(1)} ${t('kmAway')}`;
  }

  function getCategoryLabel(cat) {
    if (cat === 'dining') return t('catDining');
    if (cat === 'shopping') return t('catShopping');
    return t('catArt');
  }

  function getTotalSaved() {
    return Object.values(state.itinerary).reduce((s, l) => s + l.length, 0);
  }

  function findPlaceDay(placeId) {
    for (const [d, list] of Object.entries(state.itinerary)) {
      if (list.includes(placeId)) return Number(d);
    }
    return null;
  }

  // Storage & Hash Persistence
  function loadStorage() {
    const lang = localStorage.getItem(STORAGE_LANG_KEY);
    if (lang === 'en' || lang === 'vi') state.lang = lang;

    try {
      const m = JSON.parse(localStorage.getItem(STORAGE_META_KEY) || '{}');
      if (m && typeof m === 'object') state.stopMeta = m;
    } catch (_) {}

    try {
      const it = JSON.parse(localStorage.getItem(STORAGE_MAP_KEY) || 'null');
      if (it && typeof it === 'object' && Object.keys(it).length > 0) {
        state.itinerary = it;
        state.activeDay = Number(Object.keys(it)[0]) || 1;
      }
    } catch (_) {}
  }

  function saveStorage() {
    try {
      localStorage.setItem(STORAGE_MAP_KEY, JSON.stringify(state.itinerary));
      localStorage.setItem(STORAGE_META_KEY, JSON.stringify(state.stopMeta));
    } catch (_) {}
  }

  function parseShareHash(raw) {
    try {
      const res = {};
      decodeURIComponent(raw)
        .split(';')
        .filter(Boolean)
        .forEach((chunk) => {
          const [dStr, ids] = chunk.split(':');
          const d = Number(dStr);
          if (!Number.isInteger(d) || d < 1 || d > 10) return;
          res[d] = (ids || '').split(',').filter((id) => Boolean(placeById(id)));
        });
      return Object.keys(res).length > 0 ? res : null;
    } catch (_) {
      return null;
    }
  }

  function encodeShareHash() {
    const parts = Object.entries(state.itinerary)
      .filter(([, ids]) => ids.length > 0)
      .map(([d, ids]) => `${d}:${ids.join(',')}`);
    return parts.length > 0 ? `#map=${encodeURIComponent(parts.join(';'))}` : '#/trip';
  }

  // SPA Hash Router
  function parseRouteFromHash() {
    const h = window.location.hash || '#/home';

    if (h.startsWith('#map=')) {
      const parsed = parseShareHash(h.slice(5));
      if (parsed) {
        state.itinerary = parsed;
        state.activeDay = Number(Object.keys(parsed)[0]) || 1;
        saveStorage();
      }
      state.route = 'trip';
      return;
    }

    const clean = h.replace(/^#\/?/, '');
    const [seg1, seg2] = clean.split('/');

    if (seg1 === 'dining' || seg1 === 'shopping' || seg1 === 'art') {
      state.route = seg1;
      state.lastCategoryRoute = seg1;
      state.subcategory = seg2 || 'all';
    } else if (seg1 === 'place' && seg2 && placeById(seg2)) {
      state.route = 'place';
      state.activePlaceId = seg2;
      state.lastCategoryRoute = placeById(seg2).category;
    } else if (seg1 === 'notes') {
      state.route = 'notes';
      state.noteTopic = seg2 || 'all';
    } else if (seg1 === 'note' && seg2 && DATA.notes && DATA.notes.some((n) => n.id === seg2)) {
      state.route = 'note';
      state.activeNoteId = seg2;
    } else if (seg1 === 'map') {
      state.route = 'map';
    } else if (seg1 === 'trip') {
      state.route = 'trip';
    } else {
      state.route = 'home';
    }
  }

  function navigateTo(hash) {
    window.location.hash = hash;
  }

  // Itinerary Actions
  function togglePlaceInTrip(placeId, targetDay) {
    const existing = findPlaceDay(placeId);
    if (existing !== null && targetDay === undefined) {
      state.itinerary[existing] = state.itinerary[existing].filter((id) => id !== placeId);
    } else {
      if (existing !== null) {
        state.itinerary[existing] = state.itinerary[existing].filter((id) => id !== placeId);
      }
      const d = targetDay || state.activeDay;
      if (!state.itinerary[d]) state.itinerary[d] = [];
      state.itinerary[d].push(placeId);
      state.activeDay = d;
    }
    saveStorage();
    renderCurrentView();
  }

  function reorderStop(dayNum, fromIdx, toIdx) {
    const list = state.itinerary[dayNum];
    if (!list || fromIdx === toIdx || toIdx < 0 || toIdx >= list.length) return;
    const [moved] = list.splice(fromIdx, 1);
    list.splice(toIdx, 0, moved);
    saveStorage();
    renderWorkspace();
    renderMapMarkers();
  }

  function addNewDay() {
    const days = Object.keys(state.itinerary).map(Number);
    const next = days.length > 0 ? Math.max(...days) + 1 : 1;
    if (next > 7) return;
    state.itinerary[next] = [];
    state.activeDay = next;
    saveStorage();
    renderWorkspace();
    renderMapMarkers();
  }

  function loadCuratedWalk(routeId) {
    const route = DATA.curatedRoutes.find((r) => r.id === routeId);
    if (!route) return;
    Object.keys(state.itinerary).forEach((d) => {
      state.itinerary[d] = state.itinerary[d].filter((id) => !route.stops.includes(id));
    });
    state.itinerary[state.activeDay] = [...route.stops];
    saveStorage();
    renderCurrentView();
    fitMapToDay(state.activeDay);
  }

  function loadSignature3DayItinerary() {
    const plan = DATA.signature3DayItinerary;
    if (!plan) return;
    state.itinerary = {
      1: [...(plan[1] || [])],
      2: [...(plan[2] || [])],
      3: [...(plan[3] || [])]
    };
    state.activeDay = 1;
    saveStorage();
    if (state.route !== 'trip') {
      navigateTo('#/trip');
    } else {
      renderCurrentView();
      fitMapToDay(1);
    }
    const status = document.getElementById('trip-status-line');
    if (status) {
      status.textContent = t('loaded3DayToast');
      setTimeout(() => (status.textContent = ''), 3200);
    }
  }

  function buildGmapsUrl(dayNum) {
    const stops = (state.itinerary[dayNum] || []).map(placeById).filter(Boolean);
    if (stops.length === 0) return 'https://www.google.com/maps/search/?api=1&query=Nha+Trang+Vietnam';
    if (stops.length === 1) return `https://www.google.com/maps/search/?api=1&query=${stops[0].lat},${stops[0].lng}`;
    const origin = `${stops[0].lat},${stops[0].lng}`;
    const dest = `${stops[stops.length - 1].lat},${stops[stops.length - 1].lng}`;
    const wp = stops.slice(1, -1).map((s) => `${s.lat},${s.lng}`).join('|');
    let url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(dest)}&travelmode=walking`;
    if (wp) url += `&waypoints=${encodeURIComponent(wp)}`;
    return url;
  }

  // Item 5: Clean square icon-only social & contact links with accessible labels & tooltips
  function buildSocialLinksHtml(place) {
    const links = place.links || {};
    const items = [];
    const gmapsUrl =
      links.googleMaps ||
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name.en + ' ' + place.address + ' Nha Trang')}`;

    items.push({
      href: gmapsUrl,
      label: links.googleRating ? `${t('linkGoogleRating')} (${links.googleRating})` : t('linkGoogleRating'),
      external: true,
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
    });
    if (links.website) {
      items.push({
        href: links.website,
        label: t('linkWebsite'),
        external: true,
        icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
      });
    }
    if (links.facebook) {
      items.push({
        href: links.facebook,
        label: t('linkFacebook'),
        external: true,
        icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>'
      });
    }
    if (links.instagram) {
      items.push({
        href: links.instagram,
        label: t('linkInstagram'),
        external: true,
        icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>'
      });
    }
    if (links.phone) {
      items.push({
        href: `tel:${links.phone.replace(/\s+/g, '')}`,
        label: `${t('linkPhone')}: ${links.phone}`,
        external: false,
        icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>'
      });
    }
    if (links.zalo) {
      items.push({
        href: links.zalo,
        label: t('linkZalo'),
        external: true,
        icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M9 9h6l-6 5h6"/></svg>'
      });
    }
    if (links.whatsapp) {
      items.push({
        href: links.whatsapp,
        label: t('linkWhatsapp'),
        external: true,
        icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>'
      });
    }

    return items
      .map(
        (it) =>
          `<a href="${it.href}" class="social-icon-btn" title="${it.label}" aria-label="${it.label}"${it.external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${it.icon}</a>`
      )
      .join('');
  }

  // Rendering: Header & Translations
  function applyTranslations() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (I18N[state.lang][k]) el.textContent = I18N[state.lang][k];
    });
    ['col-search', 'ws-search'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.placeholder = t('searchPlaceholder');
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const act = btn.getAttribute('data-lang') === state.lang;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-pressed', String(act));
    });
    const navCount = document.getElementById('nav-trip-count');
    if (navCount) navCount.textContent = `(${getTotalSaved()})`;
  }

  function syncNavHighlight() {
    const activeTab =
      state.route === 'place'
        ? state.lastCategoryRoute
        : state.route === 'note'
          ? 'notes'
          : state.route;
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.classList.toggle('is-active', el.getAttribute('data-nav') === activeTab);
    });
    syncHeaderStyle();
  }

  function syncHeaderStyle() {
    const header = document.getElementById('site-header');
    if (!header) return;
    if (state.route === 'home') {
      header.classList.toggle('over-hero', window.scrollY < 480);
    } else {
      header.classList.remove('over-hero');
    }
  }

  // Rendering: View 2 — Fume-style Collection (Dining / Shopping / Art)
  function renderCollectionView() {
    const cat = state.route;
    const subList = (DATA.subcategories && DATA.subcategories[cat]) || [];
    const catPlaces = DATA.places.filter((p) => p.category === cat);

    const sidebarEl = document.getElementById('sidebar-subcategories');
    sidebarEl.innerHTML = '';
    subList.forEach((sub) => {
      const count =
        sub.id === 'all'
          ? catPlaces.length
          : catPlaces.filter((p) => p.subcategory === sub.id).length;

      if (count === 0 && sub.id !== 'all') return;

      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `sidebar-sub-btn${state.subcategory === sub.id ? ' is-active' : ''}`;
      btn.innerHTML = `<span>${sub[state.lang]}</span><span class="sidebar-sub-count">(${count})</span>`;
      btn.addEventListener('click', () => {
        navigateTo(sub.id === 'all' ? `#/${cat}` : `#/${cat}/${sub.id}`);
      });
      li.appendChild(btn);
      sidebarEl.appendChild(li);
    });

    const activeSub = subList.find((s) => s.id === state.subcategory) || subList[0];
    document.getElementById('collection-title').textContent =
      state.subcategory === 'all' ? getCategoryLabel(cat) : activeSub[state.lang];

    const q = state.colSearch.trim().toLowerCase();
    const filtered = catPlaces.filter((p) => {
      if (state.subcategory !== 'all' && p.subcategory !== state.subcategory) return false;
      if (state.colOpenNow && !isPlaceOpenNow(p.id)) return false;
      if (!q) return true;
      return [p.name.en, p.name.vi, p.neighborhood.en, p.neighborhood.vi, p.summary.en, p.summary.vi]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    document.getElementById('collection-count').textContent = `${filtered.length} ${t('resultsCount')}`;

    const diningStrip = document.getElementById('dining-editorial-strip');
    if (diningStrip) {
      const showDiningStrip = cat === 'dining' && state.subcategory === 'all' && !q && !state.colOpenNow;
      diningStrip.hidden = !showDiningStrip;
      if (showDiningStrip) {
        diningStrip.innerHTML = `
          <div class="dining-strip-head">
            <span class="dining-strip-eyebrow">${t('diningFlavoursEyebrow')}</span>
            <p class="dining-strip-lead">${t('diningFlavoursLead')}</p>
          </div>
          <div class="dining-strip-cards">
            <a href="#/note/flavours-of-nha-trang" class="dining-strip-card">
              <span class="dining-strip-card-kicker">${t('diningCardMarketsEyebrow')}</span>
              <h2>${t('diningCardMarketsTitle')}</h2>
              <p>${t('diningCardMarketsDesc')}</p>
            </a>
            <a href="#/dining/western" class="dining-strip-card">
              <span class="dining-strip-card-kicker">${t('diningCardDelisEyebrow')}</span>
              <h2>${t('diningCardDelisTitle')}</h2>
              <p>${t('diningCardDelisDesc')}</p>
            </a>
            <a href="#/note/nha-trang-green-chili-salt-recipe" class="dining-strip-card">
              <span class="dining-strip-card-kicker">${t('diningCardRecipeEyebrow')}</span>
              <h2>${t('diningCardRecipeTitle')}</h2>
              <p>${t('diningCardRecipeDesc')}</p>
            </a>
          </div>
        `;
      }
    }

    const gridEl = document.getElementById('collection-grid');
    if (filtered.length === 0) {
      gridEl.innerHTML = `<div class="empty-box">${t('noResults')}</div>`;
      return;
    }

    gridEl.innerHTML = '';
    filtered.forEach((place) => {
      const savedDay = findPlaceDay(place.id);
      const hasImg = Array.isArray(place.images) && place.images.length > 0;
      const open = isPlaceOpenNow(place.id);
      const tagsText =
        place.tags && place.tags[state.lang]
          ? place.tags[state.lang].join(', ')
          : place.neighborhood[state.lang];

      const card = document.createElement('article');
      card.className = 'editorial-card';
      card.innerHTML = `
        <a href="#/place/${place.id}" class="editorial-card-media" aria-label="${place.name[state.lang]}">
          ${
            hasImg
              ? `<img src="${place.images[0]}" alt="${place.name[state.lang]}" loading="lazy" decoding="async">`
              : `<div class="editorial-card-fallback"><strong>${place.name[state.lang]}</strong><span>${place.neighborhood[state.lang]}</span></div>`
          }
        </a>
        <div class="editorial-card-body">
          <a href="#/place/${place.id}" class="editorial-card-title">${place.name[state.lang]}</a>
          <div class="editorial-card-tags">${tagsText}</div>
          <div class="editorial-card-foot">
            <span class="price-open-meta">
              <span>${place.priceTier}</span>
              <span class="${open ? 'open-badge' : 'closed-badge'}">${open ? t('statusOpen') : t('statusClosed')}</span>
            </span>
            <button type="button" class="pin-btn${savedDay ? ' is-saved' : ''}" data-pin>${
              savedDay ? `${t('inMyMap')} (D${savedDay})` : t('addToMap')
            }</button>
          </div>
        </div>
      `;
      card.querySelector('[data-pin]').addEventListener('click', () => togglePlaceInTrip(place.id));
      gridEl.appendChild(card);
    });
  }

  // Rendering: View 3 — Fume Studio Vertical Scroll Gallery (Desktop) + Swipe Carousel & Sticky Bar (Mobile)
  function renderDetailView() {
    const place = placeById(state.activePlaceId);
    if (!place) return;

    const backLabel = document.getElementById('detail-back-label');
    backLabel.textContent = `${t('backToList')} ${getCategoryLabel(place.category)}`;
    document.getElementById('detail-back-btn').onclick = () => navigateTo(`#/${place.category}`);

    const savedDay = findPlaceDay(place.id);
    const open = isPlaceOpenNow(place.id);
    const dist = getDist(place);
    const hasImg = Array.isArray(place.images) && place.images.length > 0;
    const days = Object.keys(state.itinerary).map(Number).sort((a, b) => a - b);

    const slidesHtml = hasImg
      ? place.images
          .map(
            (src, idx) =>
              `<figure class="detail-slide"><img src="${src}" alt="${place.name[state.lang]} ${idx + 1}" ${idx === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></figure>`
          )
          .join('')
      : `<figure class="detail-slide editorial-card-fallback"><strong>${place.name[state.lang]}</strong><span>${place.neighborhood[state.lang]}</span></figure>`;

    const dotsHtml =
      hasImg && place.images.length > 1
        ? `<div class="carousel-dots" id="detail-carousel-dots" role="tablist" aria-label="Gallery slides">
            ${place.images
              .map(
                (_, idx) =>
                  `<button type="button" class="carousel-dot${idx === 0 ? ' is-active' : ''}" data-slide="${idx}" aria-label="Photo ${idx + 1}"></button>`
              )
              .join('')}
          </div>`
        : '';

    const dayOptionsHtml = days
      .map(
        (d) =>
          `<option value="${d}"${d === (savedDay || state.activeDay) ? ' selected' : ''}>${t('dayLabel')} ${d}</option>`
      )
      .join('');

    const ctaText = savedDay ? `${t('removeStop')} (${t('dayLabel')} ${savedDay})` : t('addToMap');

    const articleEl = document.getElementById('detail-article');
    articleEl.innerHTML = `
      <div class="detail-media-wrap">
        <div class="detail-media-stack" id="detail-media-stack">${slidesHtml}</div>
        ${dotsHtml}
      </div>

      <div class="detail-content">
        <div class="detail-meta-strip">
          <span class="cat-swatch cat-swatch--${place.category}" aria-hidden="true"></span>
          <span>${getCategoryLabel(place.category)}</span>
          <span>${place.neighborhood[state.lang]}</span>
          <span>${place.priceTier}</span>
          <span class="${open ? 'open-badge' : 'closed-badge'}">${open ? t('statusOpen') : t('statusClosed')}</span>
          ${dist !== null ? `<span>${formatKm(dist)}</span>` : ''}
        </div>

        <h1>${place.name[state.lang]}</h1>

        <p class="detail-story">${(place.story && place.story[state.lang]) || place.summary[state.lang]}</p>

        <dl class="detail-facts">
          <div class="fact-block">
            <dt>${t('modalAddress')}</dt>
            <dd>${place.address}</dd>
          </div>
          <div class="fact-block">
            <dt>${t('modalHours')}</dt>
            <dd>${place.hours[state.lang]}</dd>
          </div>
          <div class="fact-block">
            <dt>${t('modalDuration')}</dt>
            <dd>${place.duration[state.lang]}</dd>
          </div>
          <div class="fact-block">
            <dt>${t('modalAssignDay')}</dt>
            <dd>
              <select id="detail-day-select" class="compact-select" aria-label="Select day">${dayOptionsHtml}</select>
            </dd>
          </div>
        </dl>

        <div class="detail-links-section">
          <div class="detail-links-title">${t('connectHeading')}</div>
          <div class="social-links-row">${buildSocialLinksHtml(place)}</div>
        </div>

        <div class="detail-plan-bar">
          <button type="button" class="btn-primary" id="detail-add-trip-btn">${ctaText}</button>
          <button type="button" class="btn-secondary" id="detail-show-map-btn">${t('viewOnMap')}</button>
        </div>
      </div>

      <div class="mobile-detail-bar" id="mobile-detail-bar">
        <span class="mobile-bar-title">${place.name[state.lang]}</span>
        <select id="mobile-bar-day" class="mobile-bar-day" aria-label="Select day">${dayOptionsHtml}</select>
        <button type="button" class="mobile-bar-cta" id="mobile-bar-cta">${savedDay ? `${t('inMyMap')} (D${savedDay})` : t('addToMap')}</button>
      </div>
    `;

    // Sync mobile swipe carousel pagination dots
    const stackEl = articleEl.querySelector('#detail-media-stack');
    const dotsWrap = articleEl.querySelector('#detail-carousel-dots');
    if (stackEl && dotsWrap) {
      const dots = Array.from(dotsWrap.querySelectorAll('.carousel-dot'));
      stackEl.addEventListener(
        'scroll',
        () => {
          if (stackEl.clientWidth <= 0) return;
          const idx = Math.round(stackEl.scrollLeft / stackEl.clientWidth);
          dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
        },
        { passive: true }
      );
      dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
          stackEl.scrollTo({ left: i * stackEl.clientWidth, behavior: 'smooth' });
        });
      });
    }

    const handleAddAction = (selectId) => {
      const chosen = Number(document.getElementById(selectId).value) || state.activeDay;
      if (savedDay !== null && savedDay === chosen) {
        togglePlaceInTrip(place.id);
      } else {
        togglePlaceInTrip(place.id, chosen);
      }
    };

    articleEl.querySelector('#detail-add-trip-btn').addEventListener('click', () => handleAddAction('detail-day-select'));
    articleEl.querySelector('#mobile-bar-cta').addEventListener('click', () => handleAddAction('mobile-bar-day'));
    articleEl.querySelector('#detail-show-map-btn').addEventListener('click', () => {
      navigateTo('#/map');
      setTimeout(() => focusPlaceOnMap(place.id), 120);
    });

    // Item 6: You may also like (3 related places, prioritizing same subcategory then same category)
    const relatedSection = document.getElementById('detail-related');
    const relatedGrid = document.getElementById('detail-related-grid');
    if (relatedSection && relatedGrid) {
      const sameSub = DATA.places.filter(
        (p) => p.id !== place.id && p.category === place.category && p.subcategory === place.subcategory
      );
      const sameCat = DATA.places.filter(
        (p) => p.id !== place.id && p.category === place.category && p.subcategory !== place.subcategory
      );
      const related = [...sameSub, ...sameCat].slice(0, 3);

      if (related.length === 0) {
        relatedSection.hidden = true;
      } else {
        relatedSection.hidden = false;
        relatedGrid.innerHTML = '';
        related.forEach((rel) => {
          const relHasImg = Array.isArray(rel.images) && rel.images.length > 0;
          const relTags =
            rel.tags && rel.tags[state.lang]
              ? rel.tags[state.lang].join(', ')
              : rel.neighborhood[state.lang];
          const card = document.createElement('article');
          card.className = 'editorial-card';
          card.innerHTML = `
            <a href="#/place/${rel.id}" class="editorial-card-media" aria-label="${rel.name[state.lang]}">
              ${
                relHasImg
                  ? `<img src="${rel.images[0]}" alt="${rel.name[state.lang]}" loading="lazy" decoding="async">`
                  : `<div class="editorial-card-fallback"><strong>${rel.name[state.lang]}</strong><span>${rel.neighborhood[state.lang]}</span></div>`
              }
            </a>
            <div class="editorial-card-body">
              <a href="#/place/${rel.id}" class="editorial-card-title">${rel.name[state.lang]}</a>
              <div class="editorial-card-tags">${relTags}</div>
              <div class="price-open-meta"><span>${rel.priceTier}</span></div>
            </div>
          `;
          relatedGrid.appendChild(card);
        });
      }
    }
  }

  // Rendering: View 4 — City Map & My Trip Workspace
  function getWsFilteredPlaces() {
    const q = state.wsSearch.trim().toLowerCase();
    const list = DATA.places.filter((p) => {
      if (state.wsCat !== 'all' && p.category !== state.wsCat) return false;
      if (state.wsPrice !== 'all' && p.priceTier !== state.wsPrice) return false;
      if (state.wsOpenNow && !isPlaceOpenNow(p.id)) return false;
      if (!q) return true;
      return [p.name.en, p.name.vi, p.neighborhood.en, p.neighborhood.vi, p.address]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
    if (state.userPos) {
      return [...list].sort((a, b) => getDist(a) - getDist(b));
    }
    return list;
  }

  function renderWorkspace() {
    const ws = document.getElementById('view-workspace');
    const isTrip = state.route === 'trip';
    ws.setAttribute('data-mobile-ws', isTrip ? 'trip' : 'map');
    document.getElementById('ws-pane-map').hidden = isTrip;
    document.getElementById('ws-pane-trip').hidden = !isTrip;

    if (!map) initMap();
    setTimeout(() => {
      if (map) {
        map.invalidateSize();
        renderMapMarkers();
      }
    }, 60);

    // Map Explore list
    const listEl = document.getElementById('ws-explore-list');
    const filtered = getWsFilteredPlaces();
    listEl.innerHTML = '';
    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="empty-box">${t('noResults')}</div>`;
    } else {
      filtered.forEach((place) => {
        const savedDay = findPlaceDay(place.id);
        const hasImg = Array.isArray(place.images) && place.images.length > 0;
        const open = isPlaceOpenNow(place.id);
        const dist = getDist(place);

        const row = document.createElement('article');
        row.className = `ws-place-row${hasImg ? ' has-thumb' : ''}`;
        row.innerHTML = `
          ${hasImg ? `<a href="#/place/${place.id}" class="ws-thumb-link"><img src="${place.images[0]}" alt="${place.name[state.lang]}" loading="lazy" decoding="async"></a>` : ''}
          <div>
            <div class="detail-meta-strip">
              <span class="cat-swatch cat-swatch--${place.category}" aria-hidden="true"></span>
              <span>${place.priceTier}</span>
              <span class="${open ? 'open-badge' : 'closed-badge'}">${open ? t('statusOpen') : t('statusClosed')}</span>
              ${dist !== null ? `<span>${formatKm(dist)}</span>` : ''}
            </div>
            <button type="button" class="ws-place-title" data-focus>${place.name[state.lang]}</button>
            <div class="editorial-card-tags">${place.neighborhood[state.lang]}</div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px;">
            <button type="button" class="pin-btn${savedDay ? ' is-saved' : ''}" data-pin>${savedDay ? `D${savedDay}` : '+'}</button>
            <a href="#/place/${place.id}" class="editorial-card-tags" style="text-decoration:underline;">${t('viewDetails')}</a>
          </div>
        `;
        row.querySelector('[data-focus]').addEventListener('click', () => focusPlaceOnMap(place.id));
        row.querySelector('[data-pin]').addEventListener('click', () => togglePlaceInTrip(place.id));
        listEl.appendChild(row);
      });
    }

    // My Trip Pane
    const tabsBar = document.getElementById('trip-day-tabs');
    const days = Object.keys(state.itinerary).map(Number).sort((a, b) => a - b);
    tabsBar.innerHTML = '';
    days.forEach((d) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      btn.className = `day-tab${state.activeDay === d ? ' is-active' : ''}`;
      btn.textContent = `${t('dayLabel')} ${d} (${state.itinerary[d].length})`;
      btn.addEventListener('click', () => {
        state.activeDay = d;
        renderWorkspace();
        fitMapToDay(d);
      });
      tabsBar.appendChild(btn);
    });
    if (days.length < 7) {
      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'day-tab';
      addBtn.textContent = `+ ${t('addDay')}`;
      addBtn.addEventListener('click', addNewDay);
      tabsBar.appendChild(addBtn);
    }

    const presetSel = document.getElementById('preset-walk-select');
    presetSel.innerHTML = `<option value="">${t('tripLoadPreset')}</option>`;
    DATA.curatedRoutes.forEach((r) => {
      const opt = document.createElement('option');
      opt.value = r.id;
      opt.textContent = `${r.title[state.lang]} (${r.stops.length})`;
      presetSel.appendChild(opt);
    });

    const stops = (state.itinerary[state.activeDay] || []).map(placeById).filter(Boolean);
    let totalMins = 0;
    let totalKm = 0;
    stops.forEach((s, i) => {
      const sched = DATA.schedules && DATA.schedules[s.id];
      totalMins += sched ? sched.durationMins : 60;
      if (i > 0) totalKm += haversineKm(stops[i - 1].lat, stops[i - 1].lng, s.lat, s.lng);
    });
    document.getElementById('metric-stops').textContent = String(stops.length);
    document.getElementById('metric-time').textContent = totalMins === 0 ? '0 hrs' : `${(totalMins / 60).toFixed(1)} hrs`;
    document.getElementById('metric-dist').textContent = `${totalKm.toFixed(1)} km`;
    document.getElementById('trip-gmaps-btn').href = buildGmapsUrl(state.activeDay);

    const stopsEl = document.getElementById('trip-stops-list');
    stopsEl.innerHTML = '';
    if (stops.length === 0) {
      stopsEl.innerHTML = `<div class="empty-box">${t('emptyDay')}</div>`;
      return;
    }

    stops.forEach((place, idx) => {
      const meta = state.stopMeta[place.id] || { slot: 'any', note: '' };
      const card = document.createElement('article');
      card.className = 'trip-stop-card';
      card.draggable = true;
      card.innerHTML = `
        <div class="trip-stop-top">
          <span class="stop-num">${idx + 1}</span>
          <div>
            <a href="#/place/${place.id}" class="editorial-card-title">${place.name[state.lang]}</a>
            <div class="editorial-card-tags">${place.address}</div>
          </div>
          <div style="display:flex;gap:4px;">
            <button type="button" class="tiny-btn" data-up aria-label="${t('moveUp')}" ${idx === 0 ? 'disabled' : ''}>↑</button>
            <button type="button" class="tiny-btn" data-down aria-label="${t('moveDown')}" ${idx === stops.length - 1 ? 'disabled' : ''}>↓</button>
            <button type="button" class="tiny-btn" data-del aria-label="${t('removeStop')}">×</button>
          </div>
        </div>
        <div class="trip-stop-meta">
          <select class="compact-select" data-slot aria-label="Time slot">
            <option value="any"${meta.slot === 'any' ? ' selected' : ''}>${t('slotAny')}</option>
            <option value="morning"${meta.slot === 'morning' ? ' selected' : ''}>${t('slotMorning')}</option>
            <option value="lunch"${meta.slot === 'lunch' ? ' selected' : ''}>${t('slotLunch')}</option>
            <option value="afternoon"${meta.slot === 'afternoon' ? ' selected' : ''}>${t('slotAfternoon')}</option>
            <option value="evening"${meta.slot === 'evening' ? ' selected' : ''}>${t('slotEvening')}</option>
          </select>
          <input type="text" class="note-input" data-note value="${meta.note.replace(/"/g, '&quot;')}" placeholder="${t('personalNotePlaceholder')}">
        </div>
      `;

      card.addEventListener('dragstart', () => { state.dragIndex = idx; });
      card.addEventListener('dragover', (e) => e.preventDefault());
      card.addEventListener('drop', (e) => {
        e.preventDefault();
        if (state.dragIndex !== null && state.dragIndex !== idx) {
          reorderStop(state.activeDay, state.dragIndex, idx);
        }
      });
      card.querySelector('[data-up]').addEventListener('click', () => reorderStop(state.activeDay, idx, idx - 1));
      card.querySelector('[data-down]').addEventListener('click', () => reorderStop(state.activeDay, idx, idx + 1));
      card.querySelector('[data-del]').addEventListener('click', () => {
        state.itinerary[state.activeDay] = state.itinerary[state.activeDay].filter((id) => id !== place.id);
        saveStorage();
        renderCurrentView();
      });
      card.querySelector('[data-slot]').addEventListener('change', (e) => {
        state.stopMeta[place.id] = { ...(state.stopMeta[place.id] || { note: '' }), slot: e.target.value };
        saveStorage();
      });
      card.querySelector('[data-note]').addEventListener('input', (e) => {
        state.stopMeta[place.id] = { ...(state.stopMeta[place.id] || { slot: 'any' }), note: e.target.value };
        saveStorage();
      });
      stopsEl.appendChild(card);
    });
  }

  // Leaflet Map (Custom Warm Linen OpenFreeMap Vector Style — zero outdated third-party commercial POIs)
  function syncMapZoomClass() {
    const el = document.getElementById('portal-map');
    if (!el || !map) return;
    el.classList.toggle('is-zoomed-in', map.getZoom() >= 15);
  }

  function supportsWebGL() {
    try {
      const c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (_) {
      return false;
    }
  }

  function initMap() {
    if (map || typeof window.L === 'undefined') return;
    map = window.L.map('portal-map', { center: DATA.center, zoom: DATA.defaultZoom, maxZoom: 19 });
    if (typeof window.L.maplibreGL === 'function' && supportsWebGL()) {
      window.L.maplibreGL({
        style: 'assets/map-style.json',
        attribution: '&copy; <a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a> &copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'
      }).addTo(map);
    } else {
      window.L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
        attribution: '&copy; Esri &amp; OpenStreetMap contributors',
        maxZoom: 19
      }).addTo(map);
    }
    map.on('zoomend', syncMapZoomClass);
    syncMapZoomClass();
  }

  function renderMapMarkers() {
    if (!map || typeof window.L === 'undefined') return;
    Object.values(markersById).forEach((m) => map.removeLayer(m));
    markersById = {};
    if (routePolyline) {
      map.removeLayer(routePolyline);
      routePolyline = null;
    }

    const activeStops = state.itinerary[state.activeDay] || [];
    const list = state.route === 'trip' ? DATA.places : getWsFilteredPlaces();
    const leftLabelIds = new Set(['brasa', 'sailing-club-divers', 'kiwami', 'roy-sushiya']);

    list.forEach((place) => {
      const savedDay = findPlaceDay(place.id);
      const stopIdx = activeStops.indexOf(place.id);
      const label = stopIdx >= 0 ? String(stopIdx + 1) : savedDay ? `D${savedDay}` : '';
      const shortName = place.name[state.lang].replace(/^(Nhà hàng |Không gian |Tổ hợp Mua sắm |Khu Suối Khoáng Nóng & Tắm Bùn |Trung Tâm Lặn Biển )/, '');
      const labelSideClass = leftLabelIds.has(place.id) ? ' nt-marker-label--left' : '';

      const icon = window.L.divIcon({
        className: 'nt-m-wrap',
        html: `<div class="nt-marker nt-marker--${place.category}${savedDay ? ' is-saved' : ''}">${label}</div><span class="nt-marker-label${labelSideClass}">${shortName}</span>`,
        iconSize: savedDay ? [34, 34] : [28, 28],
        iconAnchor: savedDay ? [17, 17] : [14, 14]
      });

      const marker = window.L.marker([place.lat, place.lng], { icon }).addTo(map);
      marker.bindPopup(() => {
        const el = document.createElement('div');
        el.className = 'popup-card';
        const img = place.images && place.images[0] ? `<img src="${place.images[0]}" alt="${place.name[state.lang]}" class="popup-thumb">` : '';
        el.innerHTML = `
          ${img}
          <div class="popup-title">${place.name[state.lang]}</div>
          <div class="editorial-card-tags">${place.neighborhood[state.lang]}</div>
          <div class="popup-actions">
            <button type="button" class="pin-btn${savedDay ? ' is-saved' : ''}" data-pp-pin>${savedDay ? `${t('inMyMap')} (D${savedDay})` : t('addToMap')}</button>
            <a href="#/place/${place.id}" class="editorial-card-tags" style="text-decoration:underline;">${t('readStory')}</a>
          </div>
        `;
        el.querySelector('[data-pp-pin]').addEventListener('click', () => togglePlaceInTrip(place.id));
        return el;
      });
      markersById[place.id] = marker;
    });

    const coords = activeStops.map(placeById).filter(Boolean).map((p) => [p.lat, p.lng]);
    if (coords.length >= 2) {
      const accent = getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim() || '#1e525c';
      routePolyline = window.L.polyline(coords, { color: accent, weight: 3, opacity: 0.85, dashArray: '6 8' }).addTo(map);
    }
  }

  function focusPlaceOnMap(placeId) {
    const p = placeById(placeId);
    if (!p || !map) return;
    map.flyTo([p.lat, p.lng], 15, { duration: 0.5 });
    if (markersById[placeId]) markersById[placeId].openPopup();
  }

  function fitMapToDay(d) {
    if (!map) return;
    const coords = (state.itinerary[d] || []).map(placeById).filter(Boolean).map((p) => [p.lat, p.lng]);
    if (coords.length >= 2) map.fitBounds(coords, { padding: [48, 48] });
    else if (coords.length === 1) map.flyTo(coords[0], 15, { duration: 0.5 });
  }

  function requestGPS() {
    const status = document.getElementById('ws-gps-status');
    const lbl = document.getElementById('ws-gps-label');
    if (!navigator.geolocation) {
      if (status) status.textContent = t('nearMeDenied');
      return;
    }
    if (lbl) lbl.textContent = t('nearMeLocating');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        state.userPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        if (lbl) lbl.textContent = t('nearMeBtn');
        if (status) status.textContent = '';
        document.getElementById('ws-gps-btn').classList.add('is-active');
        if (map && typeof window.L !== 'undefined') {
          if (userMarker) map.removeLayer(userMarker);
          const icon = window.L.divIcon({ className: 'u-gps', html: '<div class="user-gps-dot"></div>', iconSize: [16, 16], iconAnchor: [8, 8] });
          userMarker = window.L.marker([state.userPos.lat, state.userPos.lng], { icon }).addTo(map);
          map.flyTo([state.userPos.lat, state.userPos.lng], 14, { duration: 0.6 });
        }
        renderWorkspace();
      },
      () => {
        if (lbl) lbl.textContent = t('nearMeBtn');
        if (status) status.textContent = t('nearMeDenied');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  // Rendering: View 5 — Notes Index (#/notes) in alternating 50/50 Fume Studio checkerboard rows
  function renderNotesIndex() {
    const notes = DATA.notes || [];
    const topicBar = document.getElementById('notes-topic-bar');
    const listEl = document.getElementById('notes-list');
    if (!topicBar || !listEl) return;

    const topics = new Map([['all', t('notesAllTopics')]]);
    notes.forEach((n) => {
      if (!topics.has(n.topic)) topics.set(n.topic, n.topicLabel[state.lang]);
    });

    topicBar.innerHTML = '';
    topics.forEach((label, key) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chip-btn${state.noteTopic === key ? ' is-active' : ''}`;
      btn.textContent = label;
      btn.addEventListener('click', () => navigateTo(key === 'all' ? '#/notes' : `#/notes/${key}`));
      topicBar.appendChild(btn);
    });

    const filtered = state.noteTopic === 'all' ? notes : notes.filter((n) => n.topic === state.noteTopic);
    listEl.innerHTML = '';

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="container"><div class="empty-box">${t('noResults')}</div></div>`;
      return;
    }

    filtered.forEach((note, idx) => {
      const row = document.createElement('article');
      row.className = 'note-row';
      row.innerHTML = `
        <a href="#/note/${note.id}" class="note-row-media">
          <img src="${note.image}" alt="${note.title[state.lang]}" ${idx === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
        </a>
        <div class="note-row-body">
          <div class="note-meta">
            <span>${note.topicLabel[state.lang]}</span>
            <span>${note.readTime[state.lang]}</span>
          </div>
          <h2><a href="#/note/${note.id}">${note.title[state.lang]}</a></h2>
          <p>${note.excerpt[state.lang]}</p>
          <a href="#/note/${note.id}" class="note-read-link">${t('readNoteCta')}</a>
        </div>
      `;
      listEl.appendChild(row);
    });
  }

  // Rendering: View 6 — Single Note Reading Page (#/note/<id>)
  function renderNoteDetail() {
    const note = (DATA.notes || []).find((n) => n.id === state.activeNoteId);
    const bodyEl = document.getElementById('note-article-body');
    if (!note || !bodyEl) return;

    document.title = `${note.title[state.lang]} | ${t('brand')}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', note.excerpt[state.lang]);

    const mentioned = (note.relatedPlaces || []).map(placeById).filter(Boolean);
    const relatedNotes = (note.relatedNotes || [])
      .map((id) => (DATA.notes || []).find((n) => n.id === id))
      .filter(Boolean);
    const faqs = (note.faqs && note.faqs[state.lang]) || [];
    const heroAlt = (note.imageAlt && note.imageAlt[state.lang]) || note.title[state.lang];

    // Inject dynamic JSON-LD (Article + BreadcrumbList + optional FAQPage)
    let ldScript = document.getElementById('note-jsonld');
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'note-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    const graph = [
      {
        '@type': 'Article',
        headline: note.title[state.lang],
        description: note.excerpt[state.lang],
        datePublished: note.date,
        dateModified: note.date,
        inLanguage: state.lang === 'vi' ? 'vi-VN' : 'en',
        image: new URL(note.image, window.location.href).href,
        author: { '@type': 'Organization', name: t('brand') },
        publisher: { '@type': 'Organization', name: t('brand') }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('navHome'), item: new URL('#/', window.location.href).href },
          { '@type': 'ListItem', position: 2, name: t('notesPageTitle'), item: new URL('#/notes', window.location.href).href },
          { '@type': 'ListItem', position: 3, name: note.title[state.lang], item: window.location.href }
        ]
      }
    ];
    if (faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }))
      });
    }
    ldScript.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });

    bodyEl.innerHTML = `
      <header class="note-article-head">
        <div class="note-meta">
          <span>${note.topicLabel[state.lang]}</span>
          <span>${note.date}</span>
          <span>${note.readTime[state.lang]}</span>
        </div>
        <h1>${note.title[state.lang]}</h1>
        <p class="note-article-lead">${note.excerpt[state.lang]}</p>
      </header>

      <figure class="note-article-hero">
        <img src="${note.image}" alt="${heroAlt}" fetchpriority="high" decoding="async">
      </figure>

      <div class="note-prose">
        ${note.sections[state.lang]
          .map(
            (sec) => `
          <section class="note-prose-section">
            <h2>${sec.heading}</h2>
            ${sec.html ? sec.html : `<p>${sec.body}</p>`}
          </section>`
          )
          .join('')}
      </div>

      ${
        faqs.length > 0
          ? `<section class="note-faq" aria-labelledby="note-faq-heading">
              <h2 id="note-faq-heading">${t('noteFaqTitle')}</h2>
              <div class="note-faq-list">
                ${faqs
                  .map(
                    (item, idx) => `
                  <details class="note-faq-item"${idx === 0 ? ' open' : ''}>
                    <summary>${item.q}</summary>
                    <p>${item.a}</p>
                  </details>`
                  )
                  .join('')}
              </div>
            </section>`
          : ''
      }

      ${
        mentioned.length > 0
          ? `<section class="note-mentioned">
              <h2>${t('mentionedPlacesTitle')}</h2>
              <div class="collection-grid" id="note-mentioned-grid"></div>
            </section>`
          : ''
      }

      ${
        relatedNotes.length > 0
          ? `<section class="note-related-notes">
              <h2>${t('relatedNotesTitle')}</h2>
              <div class="related-notes-grid">
                ${relatedNotes
                  .map(
                    (rn) => `
                  <a href="#/note/${rn.id}" class="related-note-card">
                    <span class="related-note-meta">${rn.topicLabel[state.lang]} · ${rn.readTime[state.lang]}</span>
                    <strong>${rn.title[state.lang]}</strong>
                    <p>${rn.excerpt[state.lang]}</p>
                  </a>`
                  )
                  .join('')}
              </div>
            </section>`
          : ''
      }
    `;

    const mentionedGrid = bodyEl.querySelector('#note-mentioned-grid');
    if (mentionedGrid) {
      mentioned.forEach((place) => {
        const savedDay = findPlaceDay(place.id);
        const hasImg = Array.isArray(place.images) && place.images.length > 0;
        const card = document.createElement('article');
        card.className = 'editorial-card';
        card.innerHTML = `
          <a href="#/place/${place.id}" class="editorial-card-media">
            ${
              hasImg
                ? `<img src="${place.images[0]}" alt="${place.name[state.lang]}" loading="lazy" decoding="async">`
                : `<div class="editorial-card-fallback"><strong>${place.name[state.lang]}</strong><span>${place.neighborhood[state.lang]}</span></div>`
            }
          </a>
          <div class="editorial-card-body">
            <a href="#/place/${place.id}" class="editorial-card-title">${place.name[state.lang]}</a>
            <div class="editorial-card-tags">${place.neighborhood[state.lang]}</div>
            <div class="editorial-card-foot">
              <span class="price-open-meta"><span>${place.priceTier}</span></span>
              <button type="button" class="pin-btn${savedDay ? ' is-saved' : ''}" data-pin>${
                savedDay ? `${t('inMyMap')} (D${savedDay})` : t('addToMap')
              }</button>
            </div>
          </div>
        `;
        card.querySelector('[data-pin]').addEventListener('click', () => togglePlaceInTrip(place.id));
        mentionedGrid.appendChild(card);
      });
    }
  }

  // Main View Switcher
  function renderCurrentView() {
    document.body.setAttribute('data-route', state.route);
    applyTranslations();
    syncNavHighlight();

    const isCol = state.route === 'dining' || state.route === 'shopping' || state.route === 'art';
    const isWs = state.route === 'map' || state.route === 'trip';

    document.getElementById('view-home').hidden = state.route !== 'home';
    document.getElementById('view-collection').hidden = !isCol;
    document.getElementById('view-detail').hidden = state.route !== 'place';
    document.getElementById('view-notes').hidden = state.route !== 'notes';
    document.getElementById('view-note-detail').hidden = state.route !== 'note';
    document.getElementById('view-workspace').hidden = !isWs;
    const footerEl = document.getElementById('site-footer');
    if (footerEl) footerEl.hidden = isWs;

    if (isCol) renderCollectionView();
    if (state.route === 'place') renderDetailView();
    if (state.route === 'notes') renderNotesIndex();
    if (state.route === 'note') renderNoteDetail();
    if (isWs) renderWorkspace();

    if (state.route !== 'note') {
      document.title = 'Nha Trang Journal | Dining, Shopping, Art and City Map';
    }
    if (!isWs) window.scrollTo(0, 0);
  }

  // PWA Setup
  function initPWA() {
    const pill = document.getElementById('offline-pill');
    const syncNet = () => {
      if (!pill) return;
      pill.textContent = navigator.onLine ? t('appOfflineReady') : t('appOfflineMode');
    };
    window.addEventListener('online', syncNet);
    window.addEventListener('offline', syncNet);
    syncNet();

    if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      const btn = document.getElementById('install-pwa-btn');
      if (btn) btn.hidden = false;
    });
    const instBtn = document.getElementById('install-pwa-btn');
    if (instBtn) {
      instBtn.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
        instBtn.hidden = true;
      });
    }
  }

  function bindEvents() {
    window.addEventListener('hashchange', () => {
      parseRouteFromHash();
      renderCurrentView();
    });
    window.addEventListener('scroll', syncHeaderStyle, { passive: true });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.getAttribute('data-lang');
        if (next !== state.lang) {
          state.lang = next;
          localStorage.setItem(STORAGE_LANG_KEY, next);
          renderCurrentView();
        }
      });
    });

    document.getElementById('col-open-now').addEventListener('click', (e) => {
      state.colOpenNow = !state.colOpenNow;
      e.currentTarget.classList.toggle('is-active', state.colOpenNow);
      e.currentTarget.setAttribute('aria-pressed', String(state.colOpenNow));
      renderCollectionView();
    });
    document.getElementById('col-search').addEventListener('input', (e) => {
      state.colSearch = e.target.value;
      renderCollectionView();
    });

    document.getElementById('ws-search').addEventListener('input', (e) => {
      state.wsSearch = e.target.value;
      renderWorkspace();
    });
    document.getElementById('ws-cat').addEventListener('change', (e) => {
      state.wsCat = e.target.value;
      renderWorkspace();
    });
    document.getElementById('ws-price').addEventListener('change', (e) => {
      state.wsPrice = e.target.value;
      renderWorkspace();
    });
    document.getElementById('ws-open-now').addEventListener('click', (e) => {
      state.wsOpenNow = !state.wsOpenNow;
      e.currentTarget.classList.toggle('is-active', state.wsOpenNow);
      e.currentTarget.setAttribute('aria-pressed', String(state.wsOpenNow));
      renderWorkspace();
    });
    document.getElementById('ws-gps-btn').addEventListener('click', requestGPS);

    const load3DayBtn = document.getElementById('load-3day-btn');
    if (load3DayBtn) load3DayBtn.addEventListener('click', loadSignature3DayItinerary);
    document.addEventListener('click', (e) => {
      if (e.target.closest('[data-load-3day]')) {
        e.preventDefault();
        loadSignature3DayItinerary();
      }
    });

    const footerResetBtn = document.getElementById('footer-reset-btn');
    if (footerResetBtn) {
      footerResetBtn.addEventListener('click', () => {
        state.itinerary = { 1: [], 2: [] };
        state.activeDay = 1;
        saveStorage();
        renderCurrentView();
      });
    }
    const footerTopBtn = document.getElementById('footer-top-btn');
    if (footerTopBtn) {
      footerTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    document.getElementById('preset-walk-select').addEventListener('change', (e) => {
      if (e.target.value) {
        loadCuratedWalk(e.target.value);
        e.target.value = '';
      }
    });
    document.getElementById('clear-trip-btn').addEventListener('click', () => {
      state.itinerary = { 1: [], 2: [] };
      state.activeDay = 1;
      saveStorage();
      renderCurrentView();
    });
    document.getElementById('trip-share-btn').addEventListener('click', async () => {
      const hash = encodeShareHash();
      const url = `${window.location.origin}${window.location.pathname}${hash}`;
      const status = document.getElementById('trip-status-line');
      try {
        await navigator.clipboard.writeText(url);
        status.textContent = t('linkCopied');
        setTimeout(() => (status.textContent = ''), 2500);
      } catch (_) {
        status.textContent = url;
      }
    });
    document.getElementById('trip-print-btn').addEventListener('click', () => window.print());
  }

  // Boot
  loadStorage();
  parseRouteFromHash();
  bindEvents();
  initPWA();
  renderCurrentView();
})();
