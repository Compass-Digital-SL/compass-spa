/* ==========================================================================
   The Stillhouse — Spa & Wellness (fictional concept by Compass Digital)

   CONFIG — edit these values for a real spa. Leave a value empty ('') when it
   is unknown: the page then shows a clear placeholder, and the WhatsApp / email
   buttons explain that they are not connected instead of failing silently.

   studioName      Name used in booking messages and the email subject.
   whatsappNumber  International format, digits only, e.g. '447700900123'.
                   Used for the wa.me handoff link.
   whatsappDisplay How the number is shown in the footer, e.g. '+44 7700 900123'.
   contactEmail    Address that receives booking requests by email.
   address         Studio address shown in the footer.
   hours           Opening hours shown in the footer.
   instagram       Instagram handle without @.
   facebook        Facebook page name or URL.
   prices          Optional prices by treatment id (see TREATMENTS below),
                   e.g. { 'relaxation-massage': '£95' }. Empty means the
                   treatment view says pricing is set by the spa.
   ========================================================================== */
const CONFIG = {
  studioName: 'The Stillhouse',
  whatsappNumber: '',
  whatsappDisplay: '',
  contactEmail: '',
  address: '',
  hours: '',
  instagram: '',
  facebook: '',
  prices: {},
};

/* Treatment details for the "View Treatment" panel. Illustrative content only. */
const TREATMENTS = {
  'relaxation-massage': {
    name: 'Relaxation Massage', cat: 'Massage & Body', img: 't-relaxation', dur: 'c. 60 min',
    desc: 'A full-body massage built around long, flowing strokes and an even rhythm. The aim is not to work on anything in particular, simply to give your body and mind permission to rest.',
    expect: ['A short conversation about pressure and areas to avoid', 'Warm oil and slow, continuous strokes', 'A few quiet minutes before you get up'],
    suited: 'A first visit, a gentle reset, or anyone who simply wants to switch off for an hour.',
  },
  'deep-tissue': {
    name: 'Deep Tissue Massage', cat: 'Massage & Body', img: 't-deep-tissue', dur: 'c. 60 min',
    desc: 'Slower, firmer massage focused on the areas you feel holding tension, such as shoulders, neck or lower back. Pressure is agreed before you begin and adjusted as you go.',
    expect: ['A check-in on focus areas and preferred pressure', 'Slow, deliberate work rather than speed', 'Regular check-ins on comfort'],
    suited: 'Guests who enjoy firm pressure. If anything feels uncomfortable, you can ask for a lighter touch at any point.',
  },
  'aromatherapy-massage': {
    name: 'Aromatherapy Massage', cat: 'Massage & Body', img: 't-aromatherapy', dur: 'c. 75 min',
    desc: 'A flowing massage using a botanical oil you choose together beforehand, from bright and fresh to soft and grounding. Unscented oil is always an option.',
    expect: ['Choosing a scent, or none at all', 'A gentle-to-medium flowing massage', 'Time to rest afterwards'],
    suited: 'Those who enjoy scent as part of relaxing. Mention any sensitivities when the spa contacts you.',
  },
  'hot-stone-massage': {
    name: 'Hot Stone Massage', cat: 'Massage & Body', img: 't-hot-stone', dur: 'c. 75 min',
    desc: 'Smooth, warmed stones are used alongside the hands to massage and rest along the body. Warmth is guided by what feels comfortable to you.',
    expect: ['A warm, unhurried massage', 'Stones placed and moved with care', 'Temperature checked with you throughout'],
    suited: 'Anyone who loves warmth and a slow pace. Let the spa know if you are sensitive to heat.',
  },
  'body-scrub': {
    name: 'Body Scrub', cat: 'Massage & Body', img: 't-body-scrub', dur: 'c. 45 min',
    desc: 'A mineral and botanical exfoliation, applied in slow circular movements, followed by a warm rinse and a light layer of oil.',
    expect: ['A gentle full-body exfoliation', 'A warm rinse', 'A light oil to finish'],
    suited: 'A refreshing treatment on its own, or as the first step of a longer ritual.',
  },
  'body-wrap': {
    name: 'Body Wrap', cat: 'Massage & Body', img: 't-body-wrap', dur: 'c. 60 min',
    desc: 'A nourishing balm is applied, then you rest wrapped in warm linen while the room stays quiet. The treatment finishes with a light massage.',
    expect: ['A nourishing balm', 'Rest, wrapped in warm linen', 'A light massage to finish'],
    suited: 'Guests who enjoy stillness and warmth. Let the spa know if you would rather not be fully wrapped.',
  },
  'signature-facial': {
    name: 'The Signature Facial', cat: 'Facial Rituals', img: 't-signature-facial', dur: 'c. 60 min',
    desc: 'The house facial: cleanse, gentle exfoliation, a mask and a slow facial massage, adapted on the day to how your skin feels.',
    expect: ['A short skin conversation first', 'Cleanse, mask and facial massage', 'Hands and scalp attention while the mask rests'],
    suited: 'Most guests, including a first facial. Mention any skin sensitivities when the spa contacts you.',
  },
  'hydrating-facial': {
    name: 'Hydrating Facial', cat: 'Facial Rituals', img: 't-hydrating-facial', dur: 'c. 50 min',
    desc: 'Layers of gentle, moisture-focused care with a cooling gel mask and light massage, for skin that feels tight, tired or dry.',
    expect: ['A gentle cleanse', 'A soft, cooling gel mask', 'Light facial massage'],
    suited: 'Skin that feels dry or tired, for example after travel or a long season.',
  },
  'botanical-facial': {
    name: 'Botanical Facial', cat: 'Facial Rituals', img: 't-botanical-facial', dur: 'c. 45 min',
    desc: 'A fresh, unfussy facial using plant-based products and cool compresses, finished with a little time to rest.',
    expect: ['Plant-based cleanse and mask', 'Cool compresses', 'A short rest to finish'],
    suited: 'Guests who prefer a simple, natural routine.',
  },
  'facial-massage': {
    name: 'Facial Massage', cat: 'Facial Rituals', img: 't-facial-massage', dur: 'c. 30 min',
    desc: 'A quiet half hour of massage for the face, scalp and neck, with very little product and nothing to think about.',
    expect: ['Gentle face and jaw massage', 'Scalp and neck massage', 'Lights low throughout'],
    suited: 'A short pause in a busy day, or an addition to a longer visit.',
  },
  'couples-experience': {
    name: 'Couples Experience', cat: 'Wellness Experiences', img: 't-couples', dur: 'c. 90 min',
    desc: 'Side-by-side treatments for two people, chosen together or separately, at the same unhurried pace.',
    expect: ['Treatments for two, side by side', 'Each guest chooses their own pressure', 'Time together afterwards'],
    suited: 'Partners, friends or family. The spa confirms what it can arrange for two on your preferred date.',
  },
  'full-body-ritual': {
    name: 'Full Body Ritual', cat: 'Wellness Experiences', img: 't-full-body', dur: 'c. 120 min',
    desc: 'A longer sequence: warm herbal compresses pressed along the body, a full massage, and time to rest afterwards with tea.',
    expect: ['Warm herbal compresses', 'A full-body massage', 'A long, quiet rest to finish'],
    suited: 'When you can set aside a whole afternoon and want one generous treatment.',
  },
  'relaxation-package': {
    name: 'Relaxation Package', cat: 'Wellness Experiences', img: 't-relaxation-package', dur: 'c. 105 min',
    desc: 'A pairing of a relaxation massage and a hydrating facial, booked together so there is nothing to plan in between.',
    expect: ['A relaxation massage', 'A hydrating facial', 'A pause between the two'],
    suited: 'An afternoon set aside for rest, or a gift for someone who rarely stops.',
  },
  'private-session': {
    name: 'Private Wellness Session', cat: 'Wellness Experiences', img: 't-private-session', dur: 'c. 90 min',
    desc: 'Time built around you. Talk through what you would like (massage, facial, or simply rest), and the session is shaped from there.',
    expect: ['An unhurried conversation first', 'A session shaped around your preferences', 'Nothing fixed in advance'],
    suited: 'Guests who are not sure which treatment to choose, or who want something more personal.',
  },
};

(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const smooth = () => (reduceMotion.matches ? 'auto' : 'smooth');

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-on'), 4200);
  }

  /* ---------- Config placeholders ---------- */
  function renderConfig() {
    const labels = {
      whatsappDisplay: 'WhatsApp number, add in CONFIG',
      contactEmail: 'Email address, add in CONFIG',
      address: 'Address, add in CONFIG',
      hours: 'Opening hours, add in CONFIG',
      instagram: 'Instagram handle, add in CONFIG',
      facebook: 'Facebook page, add in CONFIG',
    };
    $$('[data-config]').forEach((el) => {
      const key = el.dataset.config;
      const val = String(CONFIG[key] || '').trim();
      el.textContent = '';
      if (!val) {
        const ph = document.createElement('span');
        ph.className = 'placeholder';
        ph.textContent = labels[key] || 'Add in CONFIG';
        el.appendChild(ph);
        return;
      }
      if (key === 'contactEmail') {
        const a = document.createElement('a'); a.href = `mailto:${val}`; a.textContent = val; el.appendChild(a);
      } else if (key === 'whatsappDisplay' && CONFIG.whatsappNumber) {
        const a = document.createElement('a'); a.href = `https://wa.me/${CONFIG.whatsappNumber.replace(/\D/g, '')}`; a.rel = 'noopener'; a.target = '_blank'; a.textContent = val; el.appendChild(a);
      } else if (key === 'instagram') {
        const a = document.createElement('a'); a.href = `https://instagram.com/${val.replace(/^@/, '')}`; a.rel = 'noopener'; a.target = '_blank'; a.textContent = `@${val.replace(/^@/, '')}`; el.appendChild(a);
      } else {
        el.textContent = val;
      }
    });
    const y = $('#year');
    if (y) y.textContent = String(new Date().getFullYear());
  }

  /* ---------- Header & mobile menu ---------- */
  const header = $('.site-header');
  const menu = $('#menu');
  const toggle = $('.menu-toggle');
  function onScroll() { header.classList.toggle('is-solid', window.scrollY > 24); }
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.menu-toggle__label').textContent = open ? 'Close' : 'Menu';
    menu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    $('#main').inert = open;
    $('.footer').inert = open;
    if (open) { const first = $('a', menu); if (first) first.focus(); }
  }
  function initNav() {
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
    $$('a', menu).forEach((a) => a.addEventListener('click', (e) => {
      const target = a.hash ? document.querySelector(a.hash) : null;
      setMenu(false);
      if (!target) return;
      // Scroll once the menu has closed and the page can scroll again
      e.preventDefault();
      setTimeout(() => {
        target.scrollIntoView({ behavior: smooth() });
        if (history.pushState) history.pushState(null, '', a.hash);
      }, 0);
    }));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); }
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 1024 && !menu.hidden) setMenu(false); });
    // Highlight the nav item for the section in view
    const links = $$('.nav__list a');
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          const a = map.get(en.target.id);
          if (!a) return;
          if (en.isIntersecting) { links.forEach((l) => l.removeAttribute('aria-current')); a.setAttribute('aria-current', 'true'); }
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
    }
  }

  /* ---------- Dialog helpers ---------- */
  let lastFocus = null;
  function openDialog(d) {
    lastFocus = document.activeElement;
    if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
    document.body.classList.add('dialog-open');
  }
  function closeDialog(d) {
    if (typeof d.close === 'function' && d.open) d.close(); else d.removeAttribute('open');
  }
  function bindDialog(d) {
    d.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
    });
    d.addEventListener('click', (e) => { if (e.target === d) closeDialog(d); });
    $$('[data-close]', d).forEach((b) => b.addEventListener('click', () => closeDialog(d)));
  }

  /* ---------- Treatment detail ---------- */
  function initTreatments() {
    const d = $('#tr-dialog');
    bindDialog(d);
    let current = null;
    function show(id) {
      const t = TREATMENTS[id];
      if (!t) return;
      current = t;
      const img = $('#trd-img');
      img.src = `assets/img/${t.img}-800.webp`;
      img.srcset = `assets/img/${t.img}-800.webp 800w, assets/img/${t.img}-1600.webp 1600w`;
      img.sizes = '(max-width: 820px) 100vw, 45vw';
      const card = $(`[data-open-treatment="${id}"] img`);
      img.alt = card ? card.alt : '';
      $('#trd-cat').textContent = t.cat;
      $('#trd-name').textContent = t.name;
      $('#trd-dur').textContent = `${t.dur} · illustrative duration`;
      const price = CONFIG.prices && CONFIG.prices[id];
      $('#trd-price').textContent = price ? `${price} · set in CONFIG` : 'Pricing set by the spa';
      $('#trd-desc').textContent = t.desc;
      $('#trd-expect').replaceChildren(...t.expect.map((x) => { const li = document.createElement('li'); li.textContent = x; return li; }));
      $('#trd-suited').textContent = t.suited;
      openDialog(d);
      $('.tr-dialog__body', d).scrollTop = 0;
    }
    $$('[data-open-treatment]').forEach((el) => el.addEventListener('click', (e) => {
      e.preventDefault();
      show(el.dataset.openTreatment);
    }));
    $('#trd-book').addEventListener('click', (e) => {
      e.preventDefault();
      closeDialog(d);
      if (current) Booking.preselectTreatment(current.name);
    });
    $$('[data-book-treatment]').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      Booking.preselectTreatment(a.dataset.bookTreatment);
    }));
  }

  /* ---------- Rituals tabs ---------- */
  function initRituals() {
    const tabs = $$('.ritual-tab');
    const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
    function select(i, focus) {
      tabs.forEach((t, j) => {
        const on = i === j;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
        if (on) { panels[j].classList.remove('is-entering'); void panels[j].offsetWidth; panels[j].classList.add('is-entering'); }
      });
      if (focus) tabs[i].focus();
      if (window.innerWidth <= 1024) tabs[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i, false));
      t.addEventListener('keydown', (e) => {
        const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
        if (keys[e.key]) { e.preventDefault(); select((i + keys[e.key] + tabs.length) % tabs.length, true); }
        if (e.key === 'Home') { e.preventDefault(); select(0, true); }
        if (e.key === 'End') { e.preventDefault(); select(tabs.length - 1, true); }
      });
    });
    select(0, false);
    $$('[data-book-ritual]').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      Booking.preselectRitual(a.dataset.bookRitual, a.dataset.ritualTreatment, a.dataset.ritualExperience || '');
    }));
    $$('[data-book-therapist]').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      Booking.preselectTherapist(a.dataset.bookTherapist);
    }));
  }

  /* ---------- Gallery lightbox ---------- */
  function initLightbox() {
    const d = $('#lightbox');
    bindDialog(d);
    const items = $$('.space__btn');
    let idx = 0;
    function show(i) {
      idx = (i + items.length) % items.length;
      const b = items[idx];
      const img = $('#lb-img');
      img.src = b.dataset.full;
      img.alt = $('img', b).alt;
      $('#lb-title').textContent = b.dataset.title;
      $('#lb-cap').textContent = b.dataset.caption;
      $('#lb-count').textContent = `${String(idx + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    }
    items.forEach((b, i) => b.addEventListener('click', () => { show(i); openDialog(d); $('#lb-close').focus(); }));
    $('#lb-prev').addEventListener('click', () => show(idx - 1));
    $('#lb-next').addEventListener('click', () => show(idx + 1));
    $('#lb-close').addEventListener('click', () => closeDialog(d));
    d.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(idx + 1); }
    });
    let sx = null;
    d.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    d.addEventListener('touchend', (e) => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
      sx = null;
    });
  }

  /* ---------- FAQ accordion (CSS grid-rows animation) ---------- */
  function initAccordion() {
    $$('.acc__btn').forEach((btn) => {
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.addEventListener('click', () => {
        const open = btn.getAttribute('aria-expanded') !== 'true';
        btn.setAttribute('aria-expanded', String(open));
        panel.classList.toggle('is-open', open);
      });
    });
  }

  /* ==========================================================================
     Booking request
     ========================================================================== */
  const Booking = (() => {
    const form = $('#booking-form');
    const panels = $$('.step', form);
    const stepBtns = $$('#steps button');
    const lastStep = $('#step-request');
    const btnBack = $('#btn-back');
    const btnNext = $('#btn-next');
    const btnSubmit = $('#btn-submit');
    const result = $('#result');
    const nav = $('#booker-nav');
    const TOTAL = panels.length; // 7 input steps; the 8th is the prepared request
    const STEP_NAMES = ['Select a treatment', 'Choose your experience', 'Choose a therapist', 'Select a preferred date', 'Select a preferred time', 'Your details', 'Review your request'];
    const STEP_FIELDS = [['treatment'], ['experience'], ['therapist'], ['date'], ['time'], ['name', 'email', 'phone'], ['ack']];

    let step = 0;
    let reached = 0;
    let selectedDate = null;
    let submitted = false;

    const fmtLong = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const fmtMonth = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' });

    /* ---- Calendar ---- */
    const cal = { body: $('#cal-body'), title: $('#cal-month'), prev: $('#cal-prev'), next: $('#cal-next'), out: $('#cal-selected'), view: null, focus: null };
    const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const today = () => startOfDay(new Date());
    const maxDate = () => { const t = today(); return new Date(t.getFullYear() + 1, t.getMonth(), t.getDate()); };
    const sameDay = (a, b) => !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const clampDate = (d) => (d < today() ? today() : d > maxDate() ? maxDate() : d);

    function renderCalendar(focusAfter = false) {
      const y = cal.view.getFullYear();
      const m = cal.view.getMonth();
      const t = today();
      const max = maxDate();
      cal.title.textContent = fmtMonth.format(cal.view);
      cal.prev.disabled = y === t.getFullYear() && m === t.getMonth();
      cal.next.disabled = y === max.getFullYear() && m === max.getMonth();
      const first = new Date(y, m, 1);
      const offset = (first.getDay() + 6) % 7; // Monday-first
      const days = new Date(y, m + 1, 0).getDate();
      if (!cal.focus || cal.focus.getMonth() !== m || cal.focus.getFullYear() !== y) {
        cal.focus = selectedDate && selectedDate.getMonth() === m && selectedDate.getFullYear() === y
          ? selectedDate
          : clampDate(new Date(y, m, (y === t.getFullYear() && m === t.getMonth()) ? t.getDate() : 1));
      }
      const frag = document.createDocumentFragment();
      let row = document.createElement('tr');
      for (let i = 0; i < offset; i++) row.appendChild(document.createElement('td'));
      for (let d = 1; d <= days; d++) {
        const date = new Date(y, m, d);
        const td = document.createElement('td');
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'cal__day';
        b.textContent = String(d);
        b.dataset.date = iso(date);
        const disabled = date < t || date > max;
        b.disabled = disabled;
        b.setAttribute('aria-label', `${fmtLong.format(date)}${sameDay(date, t) ? ', today' : ''}${disabled ? ', not available to select' : ''}`);
        b.setAttribute('aria-selected', String(sameDay(date, selectedDate)));
        b.tabIndex = sameDay(date, cal.focus) ? 0 : -1;
        if (sameDay(date, t)) b.classList.add('is-today');
        td.appendChild(b);
        row.appendChild(td);
        if ((offset + d) % 7 === 0) { frag.appendChild(row); row = document.createElement('tr'); }
      }
      if (row.children.length) {
        while (row.children.length < 7) row.appendChild(document.createElement('td'));
        frag.appendChild(row);
      }
      cal.body.replaceChildren(frag);
      if (focusAfter) {
        const f = cal.body.querySelector(`[data-date="${iso(cal.focus)}"]`);
        if (f) f.focus();
      }
    }
    function moveFocus(date) {
      const d = clampDate(date);
      cal.focus = d;
      if (d.getMonth() !== cal.view.getMonth() || d.getFullYear() !== cal.view.getFullYear()) cal.view = new Date(d.getFullYear(), d.getMonth(), 1);
      renderCalendar(true);
    }
    function showChosen() {
      cal.out.replaceChildren();
      if (!selectedDate) { cal.out.textContent = 'No date selected yet.'; return; }
      const b = document.createElement('b'); b.textContent = 'Your preferred date';
      const s = document.createElement('span'); s.className = 'is-date'; s.textContent = fmtLong.format(selectedDate);
      cal.out.append(b, s);
    }
    function selectDate(d) {
      selectedDate = d;
      cal.focus = d;
      renderCalendar(true);
      showChosen();
      clearError('date');
      updateItinerary();
    }
    function initCalendar() {
      const t = today();
      cal.view = new Date(t.getFullYear(), t.getMonth(), 1);
      cal.prev.addEventListener('click', () => { cal.view = new Date(cal.view.getFullYear(), cal.view.getMonth() - 1, 1); cal.focus = null; renderCalendar(); });
      cal.next.addEventListener('click', () => { cal.view = new Date(cal.view.getFullYear(), cal.view.getMonth() + 1, 1); cal.focus = null; renderCalendar(); });
      cal.body.addEventListener('click', (e) => {
        const b = e.target.closest('.cal__day');
        if (!b || b.disabled) return;
        const [yy, mm, dd] = b.dataset.date.split('-').map(Number);
        selectDate(new Date(yy, mm - 1, dd));
      });
      cal.body.addEventListener('keydown', (e) => {
        const b = e.target.closest('.cal__day');
        if (!b) return;
        const [yy, mm, dd] = b.dataset.date.split('-').map(Number);
        const cur = new Date(yy, mm - 1, dd);
        const add = (n) => new Date(cur.getFullYear(), cur.getMonth(), cur.getDate() + n);
        const keys = {
          ArrowLeft: () => add(-1), ArrowRight: () => add(1), ArrowUp: () => add(-7), ArrowDown: () => add(7),
          Home: () => add(-((cur.getDay() + 6) % 7)), End: () => add(6 - ((cur.getDay() + 6) % 7)),
          PageUp: () => new Date(cur.getFullYear(), cur.getMonth() - 1, Math.min(cur.getDate(), 28)),
          PageDown: () => new Date(cur.getFullYear(), cur.getMonth() + 1, Math.min(cur.getDate(), 28)),
        };
        if (keys[e.key]) { e.preventDefault(); moveFocus(keys[e.key]()); }
      });
      renderCalendar();
    }

    /* ---- Values & validation ---- */
    const val = (name) => {
      const els = form.elements[name];
      if (!els) return '';
      if (typeof RadioNodeList !== 'undefined' && els instanceof RadioNodeList) return els.value || '';
      if (els.type === 'checkbox') return els.checked;
      return (els.value || '').trim();
    };
    const isGroup = (f) => typeof RadioNodeList !== 'undefined' && f instanceof RadioNodeList;
    function errEl(name) { return $(`[data-error="${name}"]`, form); }
    function setError(name, msg) {
      const e = errEl(name);
      if (e) { e.id = e.id || `err-${name}`; e.textContent = msg; }
      const field = form.elements[name];
      if (!field || isGroup(field) || field.type === 'radio') return;
      field.setAttribute('aria-invalid', 'true');
      const ids = new Set((field.getAttribute('aria-describedby') || '').split(' ').filter(Boolean));
      if (e) ids.add(e.id);
      field.setAttribute('aria-describedby', [...ids].join(' '));
    }
    function clearError(name) {
      const e = errEl(name);
      if (e) e.textContent = '';
      const field = form.elements[name];
      if (field && !isGroup(field)) field.removeAttribute('aria-invalid');
    }
    const RULES = {
      treatment: () => (val('treatment') ? '' : 'Choose a treatment, or “Other / Not Sure Yet”, to continue.'),
      experience: () => (val('experience') ? '' : 'Choose an experience type, or “Not sure yet”.'),
      therapist: () => (val('therapist') ? '' : 'Choose a therapist, or “No preference”.'),
      date: () => (selectedDate && selectedDate >= today() ? '' : 'Pick a preferred date on the calendar.'),
      time: () => (val('time') ? '' : 'Choose a preferred time of day, or “Flexible”.'),
      name: () => (val('name').length >= 2 ? '' : 'Enter your full name.'),
      email: () => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email')) ? '' : 'Enter a valid email address, e.g. name@example.com.'),
      phone: () => {
        const v = val('phone');
        const digits = v.replace(/\D/g, '');
        if (!/^[+\d][\d\s().-]*$/.test(v) || digits.length < 7 || digits.length > 15) return 'Enter a phone / WhatsApp number with country code (7–15 digits).';
        return '';
      },
      ack: () => (val('ack') ? '' : 'Please confirm you understand this is a request, not a confirmed appointment.'),
    };
    function validateStep(i, { show = true } = {}) {
      let firstBad = null;
      STEP_FIELDS[i].forEach((name) => {
        const msg = RULES[name]();
        if (msg) { if (show) setError(name, msg); if (!firstBad) firstBad = name; } else if (show) clearError(name);
      });
      if (firstBad && show) {
        const f = form.elements[firstBad];
        if (firstBad === 'date') { const d = cal.body.querySelector('[tabindex="0"]'); if (d) d.focus(); }
        else if (isGroup(f)) f[0].focus();
        else if (f) f.focus();
      }
      return !firstBad;
    }

    /* ---- Itinerary (live summary) ---- */
    function setIt(key, value) {
      const dd = $(`[data-it="${key}"]`);
      if (!dd) return;
      dd.textContent = value || 'Not chosen yet';
      dd.classList.toggle('is-empty', !value);
    }
    function updateItinerary() {
      setIt('treatment', val('treatment'));
      const ritual = val('ritual');
      $('[data-it-row="ritual"]').hidden = !ritual;
      setIt('ritual', ritual);
      setIt('experience', val('experience'));
      setIt('therapist', val('therapist'));
      setIt('date', selectedDate ? fmtLong.format(selectedDate) : '');
      setIt('time', val('time'));
    }

    /* ---- Navigation ---- */
    function scrollToBooker() {
      const el = $('#booker');
      const top = el.getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.55) el.scrollIntoView({ behavior: smooth(), block: 'start' });
    }
    function render() {
      const showResult = submitted && !result.hidden;
      panels.forEach((p, i) => {
        const on = !showResult && i === step;
        p.hidden = !on;
        if (on) { p.classList.remove('is-entering'); void p.offsetWidth; p.classList.add('is-entering'); }
      });
      stepBtns.forEach((b, i) => {
        b.disabled = i > reached;
        const cur = !showResult && i === step;
        b.classList.toggle('is-current', cur);
        b.classList.toggle('is-done', !cur && i <= reached && validateStep(i, { show: false }));
        if (cur) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      });
      lastStep.classList.toggle('is-current', showResult);
      const pos = showResult ? 8 : step + 1;
      $('#meter-fill').style.width = `${(pos / 8) * 100}%`;
      btnBack.disabled = step === 0;
      btnNext.hidden = step === TOTAL - 1;
      btnSubmit.hidden = step !== TOTAL - 1;
      $('#step-announcer').textContent = showResult ? 'Step 8 of 8: your request is ready to send' : `Step ${step + 1} of 8: ${STEP_NAMES[step]}`;
      const active = showResult ? lastStep : stepBtns[step];
      const list = $('#steps');
      if (active && list.scrollWidth > list.clientWidth) list.scrollTo({ left: active.parentElement.offsetLeft - 12, behavior: smooth() });
      if (step === TOTAL - 1) buildSummary();
    }
    function goTo(i, { focus = true } = {}) {
      step = Math.max(0, Math.min(TOTAL - 1, i));
      reached = Math.max(reached, step);
      result.hidden = true;
      nav.hidden = false;
      render();
      if (focus) {
        panels[step].setAttribute('tabindex', '-1');
        panels[step].focus({ preventScroll: true });
        scrollToBooker();
      }
    }
    function next() { if (validateStep(step)) goTo(step + 1); }

    /* ---- Summary & message ---- */
    function data() {
      return {
        treatment: val('treatment'), ritual: val('ritual'), experience: val('experience'), therapist: val('therapist'),
        date: selectedDate ? fmtLong.format(selectedDate) : '', time: val('time'),
        name: val('name'), email: val('email'), phone: val('phone'),
        pressure: val('pressure'), scent: val('scent'), requests: val('requests'),
      };
    }
    function buildSummary() {
      const d = data();
      const rows = [
        ['Treatment', d.treatment, 0, true],
        ...(d.ritual ? [['Ritual of interest', `${d.ritual} (concept ritual)`, 0, true]] : []),
        ['Experience', d.experience, 1, true],
        ['Therapist preference', d.therapist, 2, true],
        ['Preferred date', d.date ? `${d.date} (preferred, not confirmed)` : '', 3, true],
        ['Preferred time', d.time ? `${d.time} (preference)` : '', 4, true],
        ['Full name', d.name, 5, true],
        ['Email', d.email, 5, true],
        ['Phone / WhatsApp', d.phone, 5, true],
        ['Massage pressure', d.pressure || 'Not specified', 5],
        ['Scent', d.scent || 'Not specified', 5],
        ['Special requests', d.requests || 'None', 5],
      ];
      $('#summary').replaceChildren(...rows.map(([k, v, s, req]) => {
        const row = document.createElement('div');
        row.className = 'summary__row';
        const dt = document.createElement('dt'); dt.textContent = k;
        const dd = document.createElement('dd'); dd.textContent = v || 'Missing';
        if (req && !v) dd.classList.add('is-missing');
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'summary__edit'; b.textContent = 'Edit';
        b.setAttribute('aria-label', `Edit ${k.toLowerCase()}`);
        b.addEventListener('click', () => goTo(s));
        row.append(dt, dd, b);
        return row;
      }));
    }
    function message() {
      const d = data();
      const lines = [
        `Hello ${CONFIG.studioName}, I would like to request an appointment.`,
        '',
        `Treatment: ${d.treatment}`,
      ];
      if (d.ritual) lines.push(`Ritual of interest: ${d.ritual}`);
      lines.push(
        `Experience: ${d.experience}`,
        `Therapist preference: ${d.therapist}`,
        `Preferred date: ${d.date} (preferred date, to be confirmed by the spa)`,
        `Preferred time: ${d.time} (preference, to be confirmed)`,
        '',
        `Name: ${d.name}`,
        `Email: ${d.email}`,
        `Phone / WhatsApp: ${d.phone}`,
      );
      if (d.pressure) lines.push(`Massage pressure: ${d.pressure}`);
      if (d.scent) lines.push(`Scent preference: ${d.scent}`);
      if (d.requests) lines.push(`Special requests: ${d.requests}`);
      lines.push('', 'I understand this is a request and the appointment is not confirmed until the spa replies.');
      return lines.join('\n');
    }
    function status(msg, warn = false) {
      const s = $('#result-status');
      s.textContent = '';
      const span = document.createElement('span');
      if (warn) span.className = 'cfg';
      span.textContent = msg;
      s.appendChild(span);
    }
    function setHandoff(a, enabled, href, label, reason) {
      if (enabled) {
        a.href = href;
        a.removeAttribute('aria-disabled');
        a.removeAttribute('role');
        a.removeAttribute('tabindex');
        a.onkeydown = null;
        a.onclick = () => status(`Opening ${label} with your request. Remember: the spa still needs to confirm your appointment.`);
      } else {
        a.removeAttribute('href');
        a.setAttribute('role', 'link');
        a.setAttribute('aria-disabled', 'true');
        a.tabIndex = 0;
        a.onclick = (e) => { e.preventDefault(); status(reason, true); };
        a.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); status(reason, true); } };
      }
    }
    function submit(e) {
      e.preventDefault();
      for (let i = 0; i < TOTAL; i++) {
        if (!validateStep(i, { show: false })) { goTo(i); validateStep(i); return; }
      }
      const msg = message();
      $('#result-text').textContent = msg;
      const wa = String(CONFIG.whatsappNumber || '').replace(/\D/g, '');
      setHandoff($('#send-wa'), !!wa, `https://wa.me/${wa}?text=${encodeURIComponent(msg)}`, 'WhatsApp',
        'WhatsApp is not connected yet: the spa’s number is an empty placeholder in CONFIG (script.js). Use “Copy Summary” to send your request another way.');
      const mail = String(CONFIG.contactEmail || '').trim();
      const subject = `Appointment request: ${val('treatment')}${selectedDate ? `, ${fmtLong.format(selectedDate)}` : ''}`;
      setHandoff($('#send-mail'), !!mail, `mailto:${mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`, 'your email app',
        'Email is not connected yet: the spa’s address is an empty placeholder in CONFIG (script.js). Use “Copy Summary” to send your request another way.');
      $('#result-status').textContent = '';
      if (!wa && !mail) status('Contact details have not been added to this concept yet, so sending is turned off. You can still copy the summary.', true);
      submitted = true;
      result.hidden = false;
      nav.hidden = true;
      render();
      result.focus({ preventScroll: true });
      $('#booker').scrollIntoView({ behavior: smooth(), block: 'start' });
    }
    async function copy() {
      const text = $('#result-text').textContent;
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; } catch {
        const ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { ok = document.execCommand('copy'); } catch { ok = false; }
        ta.remove();
      }
      status(ok ? 'Summary copied. Paste it into a message to the spa. Your appointment is not confirmed until the spa replies.' : 'Copying did not work here. Select the text above and copy it manually.', !ok);
    }
    function reset() {
      form.reset();
      selectedDate = null;
      submitted = false;
      reached = 0;
      $('#f-ritual').value = '';
      $('#ritual-banner').hidden = true;
      cal.view = new Date(today().getFullYear(), today().getMonth(), 1);
      cal.focus = null;
      renderCalendar();
      showChosen();
      Object.keys(RULES).forEach(clearError);
      updateItinerary();
      goTo(0);
    }

    /* ---- Preselection from elsewhere on the page ---- */
    function checkRadio(name, value) {
      const input = $$(`input[name="${name}"]`, form).find((r) => r.value === value);
      if (!input) return false;
      input.checked = true;
      clearError(name);
      return true;
    }
    function arrive(msg) {
      updateItinerary();
      submitted = false;
      goTo(step, { focus: false });
      $('#booking').scrollIntoView({ behavior: smooth(), block: 'start' });
      toast(msg);
    }
    function clearRitual() {
      $('#f-ritual').value = '';
      $('#ritual-banner').hidden = true;
      updateItinerary();
    }
    function preselectTreatment(name) {
      if (!checkRadio('treatment', name)) return;
      clearRitual();
      if (name === 'Couples Experience' && !val('experience')) checkRadio('experience', 'Couples appointment');
      step = 0;
      arrive(`${name} is selected. Continue below to choose the rest.`);
    }
    function preselectRitual(ritual, treatment, experience) {
      checkRadio('treatment', treatment);
      if (experience) checkRadio('experience', experience);
      $('#f-ritual').value = ritual;
      $('#ritual-banner-name').textContent = ritual;
      $('#ritual-banner').hidden = false;
      step = 0;
      arrive(`${ritual} added to your request. Check the details below.`);
    }
    function preselectTherapist(name) {
      if (!checkRadio('therapist', name)) return;
      arrive(`${name} added as your therapist preference (step 03).`);
    }

    function init() {
      initCalendar();
      btnNext.addEventListener('click', next);
      btnBack.addEventListener('click', () => goTo(step - 1));
      stepBtns.forEach((b) => b.addEventListener('click', () => { const i = Number(b.dataset.goto); if (i <= reached) goTo(i); }));
      form.addEventListener('submit', submit);
      form.addEventListener('change', (e) => {
        if (e.target.name) clearError(e.target.name);
        if (e.target.name === 'treatment' && e.target.value === 'Couples Experience' && !val('experience')) checkRadio('experience', 'Couples appointment');
        updateItinerary();
        if (step === TOTAL - 1) buildSummary();
        render();
      });
      form.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && e.target.matches('input:not([type=checkbox]):not([type=radio])') && step < TOTAL - 1) { e.preventDefault(); next(); }
      });
      $('#ritual-remove').addEventListener('click', () => { clearRitual(); toast('Ritual removed from your request.'); });
      $('#copy-req').addEventListener('click', copy);
      $('#edit-again').addEventListener('click', () => { submitted = false; goTo(TOTAL - 1); });
      $('#new-req').addEventListener('click', reset);
      updateItinerary();
      showChosen();
      render();
    }
    return { init, preselectTreatment, preselectRitual, preselectTherapist };
  })();

  /* ==========================================================================
     Motion (GSAP + ScrollTrigger, optional; skipped for reduced motion)
     ========================================================================== */
  function initMotion() {
    const root = document.documentElement;
    if (!root.classList.contains('js-motion')) return;
    if (!window.gsap || !window.ScrollTrigger || reduceMotion.matches) { root.classList.remove('js-motion'); return; }
    const { gsap, ScrollTrigger } = window;
    gsap.registerPlugin(ScrollTrigger);

    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .to('[data-hero-img]', { opacity: 1, duration: 1.6, stagger: .25 })
      .fromTo('.hero__main img', { scale: 1.12 }, { scale: 1, duration: 2.4, ease: 'power2.out' }, 0)
      .to('[data-hero]', { opacity: 1, y: 0, duration: 1.1, stagger: .12, clearProps: 'transform' }, .25);

    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 88%',
      once: true,
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: .1, clearProps: 'transform' }),
    });
    gsap.utils.toArray('[data-reveal-img]').forEach((fig) => {
      const img = fig.querySelector('img');
      if (!img) return;
      gsap.to(img, { opacity: 1, scale: 1, duration: 1.8, ease: 'power2.out', clearProps: 'transform', scrollTrigger: { trigger: fig, start: 'top 90%', once: true } });
    });
    gsap.utils.toArray('[data-parallax] img').forEach((img) => {
      gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: img.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    gsap.to('.hero__fern', { rotate: 18, y: 40, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__inset', { y: -50, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

    // Lazy images change layout heights: refresh once they arrive
    let t;
    $$('img[loading="lazy"]').forEach((img) => img.addEventListener('load', () => { clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 200); }, { once: true }));
  }

  /* ---------- Boot ---------- */
  function boot() {
    renderConfig();
    initNav();
    initTreatments();
    initRituals();
    initLightbox();
    initAccordion();
    Booking.init();
    initMotion();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
