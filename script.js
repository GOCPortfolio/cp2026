'use strict';
/* ==========================================================================
   CYNTHIA & PROMISE: WEDDING INVITATION
   Everything you may want to change lives in CONFIG below.
   The code underneath ("APP") never needs editing.
   ========================================================================== */
const CONFIG = {
  site: {
    url: 'https://gocportfolio.github.io/cp2026/',   // final address (also used in share message and calendar)
  },
  couple: {
    bride: { title: 'Mrs', given: 'Cynthia', surname: 'Ide', known: 'Cynthia', parents: 'Daughter of the late Mr & Mrs Ovie Ide' },
    groom: { title: 'Mr', given: 'Promise', surname: 'Ibangha', known: 'Promise', parents: 'Son of the late Mr & Mrs Effiong Ibangha' },
    seal: 'C & P',
    hashtag: '#CynthiaWedsPromise',     // PLACEHOLDER: confirm
    tagline: 'Worth The Wait'           // PLACEHOLDER: confirm
  },
  date: {
    iso: '2026-12-30T11:00:00+01:00',   // Lagos time (UTC+1). Used by countdown and calendar.
    display: 'Wednesday, 30th December 2026',
    time: '11:00 AM',
    durationHours: 4,
    city: 'Bayelsa'
  },
  venues: [
    { label: 'Ceremony',  name: 'Domaris Garden & Suites', address: 'Bayelsa State, Nigeria', mapQuery: 'Domaris Garden and Suites, Bayelsa, Nigeria', mapsUrl: '' },
    { label: 'Reception', name: 'Domaris Garden & Suites', address: 'Bayelsa State, Nigeria', mapQuery: 'Domaris Garden and Suites, Bayelsa, Nigeria', mapsUrl: '' }
    // mapsUrl: optional. Paste a full Google Maps share link here to override the search.
  ],
  colours: [
    { name: 'Purple', hex: '#9103a3' },
    { name: 'White',  hex: '#ffffff' },
    { name: 'Gold',   hex: '#ffaf1a', metal: true }
  ],
  father: { name: 'H.H Chief Dr Boma Spero\u2011Jack', role: '' },        // set name to '' to hide the section
  story: {
    intro: 'And now, as I look forward to a new chapter with Cynthia, I see something beautiful in the journey. Perhaps some things took longer because there were lessons I needed to learn, growth I needed to experience, and a future I needed to prepare for.',
    moments: [
      { label: 'Chapter one', title: 'A Heart Kept Open', photo: 'assets/print-embrace.webp', alt: 'Cynthia and Promise in matching printed outfits, noses touching',
        text: 'Today, I am not writing this because my journey was perfect. I am writing because, despite everything, I did not allow my past to make me bitter or close my heart to love.' },
      { label: 'Chapter two', title: 'The Gift of Patience', photo: 'assets/traditional-stand.webp', alt: 'Promise smiling down at Cynthia in traditional attire',
        text: 'If there is one part of my life that has taught me the true meaning of patience, it is my love life.' },
      { label: 'Chapter three', title: '', photo: 'assets/traditional-embrace.webp', alt: 'Promise resting his head on Cynthia\u2019s shoulder', text: '' }   // PLACEHOLDER: empty moments are hidden
    ],
    closing: ''                                       // PLACEHOLDER: closing line, hidden while empty
  },
  gallery: [
    { src: 'assets/formal-purple.webp',       thumb: 'assets/formal-purple-sm.webp',       w: 1000, h: 1503, alt: 'Cynthia and Promise in purple and white, smiling together' },
    { src: 'assets/traditional-smile.webp',   thumb: 'assets/traditional-smile-sm.webp',   w: 1000, h: 1400, alt: 'Cynthia and Promise in traditional attire with coral beads' },
    { src: 'assets/romance-purple.webp',      thumb: 'assets/romance-purple-sm.webp',      w: 1000, h: 1488, alt: 'Cynthia and Promise nose to nose in purple and white' },
    { src: 'assets/print-embrace.webp',       thumb: 'assets/print-embrace-sm.webp',       w: 1000, h: 1503, alt: 'Promise and Cynthia embracing in matching printed outfits' },
    { src: 'assets/traditional-embrace.webp', thumb: 'assets/traditional-embrace-sm.webp', w: 1000, h: 1426, alt: 'Promise kissing Cynthia\u2019s shoulder, both in traditional attire' },
    { src: 'assets/traditional-stand.webp',   thumb: 'assets/traditional-stand-sm.webp',   w: 1000, h: 1503, alt: 'Cynthia seated and Promise standing, smiling at each other' }
  ],
  toast: [                                            // PLACEHOLDER: warm default, edit freely. Last line is highlighted.
    'Raise your glasses, family and friends,',
    'to two hearts that learned patience and found each other.',
    'May your home be filled with laughter,',
    'your days with grace and your years with joy.',
    'May love lead you and faith keep you.',
    'Cynthia and Promise, to a lifetime together!'
  ],
  rsvp: {
    endpoint: 'https://script.google.com/macros/s/AKfycbwBfEEtPswicZDidey1kuHefjYJCVcmYl2m5hFolSFpVS_bYcr9XgWvZs7gVre8eCqqzw/exec',
    whatsapp: '2348037661900',                        // international format, no +
    phone: '08037661900',
    maxGuests: 6,
    passPrefix: 'CP26'
  },
  gifts: {
    message: 'Your presence is the greatest gift. Should you wish to bless us further, a gift towards our new home would be warmly appreciated.',
    bank: 'First Bank',
    accountName: 'Promise Ibangha',
    accountNumber: '3234274023'
  },
  faq: {
    dress: 'We would love to see you in our colours of the day.',
    parking: 'Parking details will be shared closer to the day. Please contact our coordinator below with any questions.',            // PLACEHOLDER
    accommodation: 'Accommodation details will be shared closer to the day. Please contact our coordinator below with any questions.', // PLACEHOLDER
    contactName: 'Mr Akan Ibangha',
    contactPhone: '08037661900'
  },
  vendors: [
    { role: 'Photography', name: 'Sam Royal', phone: '0803 059 5680' },
    { role: 'Outfit', name: 'Ibifi-ayi Republic', phone: '0803 866 3748' },
    { role: 'Make-up', name: 'Beauty Best Glams', phone: '0703 488 3276' }
  ],
  developer: {
    role: 'Website design',
    name: 'G.O.C | Brand Strategist \u00d7 AI',
    whatsapp: '',                                     // PLACEHOLDER: G.O.C WhatsApp number, e.g. 2348012345678. Button stays hidden until set.
    faqAnswer: 'This website was proudly designed by G.O.C | Brand Strategist \u00d7 AI, where we create beautiful, personalized digital wedding experiences.',
    faqInvite: 'Planning your wedding? Let\u2019s create yours too!'
  },
  footer: { thanks: 'Thank you for celebrating with us. Your love, prayers and presence mean the world to us.' },
  shareMessage: 'You are invited to celebrate the wedding of {names}.',
  music: { src: 'assets/music.mp3', volume: 0.6 }
};

/* ==========================================================================
   APP: no need to edit below this line
   ========================================================================== */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const get = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } }
  };
  const C = CONFIG;
  const names = `${C.couple.bride.known} & ${C.couple.groom.known}`;
  const params = new URLSearchParams(location.search);
  const guestName = (params.get('guest') || '').replace(/[<>]/g, '').trim().slice(0, 60);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const intl = num => { const d = String(num).replace(/\D/g, ''); return d.startsWith('0') ? '234' + d.slice(1) : d; };
  const telHref = num => 'tel:+' + intl(num);
  const enc = encodeURIComponent;

  /* ---------- fill data-cfg ---------- */
  function fillConfig() {
    $$('[data-cfg]').forEach(n => { const v = get(C, n.dataset.cfg); if (v != null) n.textContent = v; });
    document.title = `${names} | ${C.couple.hashtag}`;
    // scalloped wax-seal edge
    const pts = [];
    for (let i = 0; i < 144; i++) {
      const t = (i / 144) * Math.PI * 2, r = 47.6 + 2.4 * Math.abs(Math.cos(t * 13));
      pts.push(`${(50 + r * Math.cos(t)).toFixed(2)}% ${(50 + r * Math.sin(t)).toFixed(2)}%`);
    }
    document.documentElement.style.setProperty('--scallop', `polygon(${pts.join(',')})`);
    const wa = $('#waRsvp'), call = $('#callRsvp');
    call.href = telHref(C.rsvp.phone);
    call.textContent = 'Call to RSVP';
    call.setAttribute('aria-label', 'Call to RSVP on ' + C.rsvp.phone);
    wa.href = rsvpWaHref();
  }

  /* ---------- guest greeting ---------- */
  function guestGreeting() {
    if (!guestName) return;
    const g = $('#envGuest'); g.textContent = 'Dear ' + guestName; g.hidden = false;
    const d = el('p', 'script gold-dark', 'Dear ' + guestName + ',');
    d.style.cssText = 'font-size:2rem;margin-bottom:6px';
    $('.blessing').before(d);
    $('#rName').value = guestName;
  }

  /* ---------- toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2400);
  }

  /* ---------- music ---------- */
  const bgm = $('#bgm'), soundBtn = $('#soundBtn');
  let fadeT;
  function setSoundUI() {
    const on = !bgm.paused;
    soundBtn.classList.toggle('is-muted', !on);
    soundBtn.setAttribute('aria-pressed', String(!on));
    soundBtn.setAttribute('aria-label', on ? 'Mute music' : 'Play music');
  }
  function fadeTo(v, ms, done) {
    clearInterval(fadeT);
    const from = bgm.volume, steps = Math.max(1, Math.round(ms / 50)); let i = 0;
    fadeT = setInterval(() => {
      i++; bgm.volume = Math.min(1, Math.max(0, from + (v - from) * (i / steps)));
      if (i >= steps) { clearInterval(fadeT); if (done) done(); }
    }, 50);
  }
  function playMusic() {
    if (store.get('cp-muted') === '1') { setSoundUI(); return; }
    bgm.src = bgm.getAttribute('src') || C.music.src;
    bgm.volume = 0;
    const p = bgm.play();
    const after = () => { setSoundUI(); fadeTo(C.music.volume, 1800); };
    if (p && p.then) p.then(after).catch(setSoundUI); else after();
  }
  soundBtn.addEventListener('click', () => {
    if (!bgm.paused) { store.set('cp-muted', '1'); fadeTo(0, 350, () => { bgm.pause(); setSoundUI(); }); soundBtn.classList.add('is-muted'); }
    else { store.set('cp-muted', '0'); bgm.volume = 0; bgm.play().then(() => { setSoundUI(); fadeTo(C.music.volume, 1200); }).catch(setSoundUI); }
  });
  bgm.addEventListener('pause', setSoundUI); bgm.addEventListener('play', setSoundUI);

  /* ---------- intro ---------- */
  const intro = $('#intro'), main = $('#main'), footer = $('#footer');
  const lockables = [main, footer, $('.skip-link')];
  let opened = false, finished = false;

  function sparkles(origin) {
    const host = intro, r = origin.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (let i = 0; i < 22; i++) {
      const s = el('span', 'sparkle'); s.style.left = cx + 'px'; s.style.top = cy + 'px'; host.appendChild(s);
      const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 90;
      s.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 },
        { transform: `translate(${Math.cos(a) * d - 3}px,${Math.sin(a) * d - 3}px) scale(${.6 + Math.random()})`, opacity: 0 }],
        { duration: 700 + Math.random() * 500, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' }).finished.then(() => s.remove());
    }
  }

  function finishIntro(instant) {
    if (finished) return; finished = true;
    const done = () => {
      if (intro) intro.remove();
      document.body.classList.remove('intro-on');
      lockables.forEach(n => n && (n.inert = false));
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
      onSiteReady();
    };
    if (!intro || instant) { done(); return; }
    intro.classList.add('done');
    const a = intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: instant === 'fast' ? 250 : 550, easing: 'ease', fill: 'forwards' });
    lockables.forEach(n => n && (n.inert = false));
    a.finished.then(done, done);
  }

  async function openEnvelope() {
    if (opened) return; opened = true;
    playMusic();
    $('#sealBtn').blur(); $('#sealBtn').style.outline = 'none';
    const hint = $('#envHint'); hint.style.animation = 'none'; hint.style.opacity = '0'; hint.style.transition = 'opacity .3s';
    if (reduceMotion()) { finishIntro(); return; }
    const alive = () => !finished;
    const seal = $('#seal'), L = $('.sh-l'), R = $('.sh-r'), roses = $('.seal-roses'), flap = $('#envFlap');
    const card = $('#envCard'), env = $('#envelope');
    // 1. press and crack
    await seal.animate([{ transform: 'scale(1)' }, { transform: 'scale(.86)' }, { transform: 'scale(.92)' }], { duration: 280, easing: 'ease-out', fill: 'forwards' }).finished;
    if (!alive()) return;
    sparkles($('#sealBtn'));
    const crack = { duration: 650, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' };
    L.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(-55%,14%) rotate(-24deg)', opacity: 0 }], crack);
    R.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(55%,14%) rotate(24deg)', opacity: 0 }], crack);
    roses.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translate(-12%,-12%) scale(.92)' }], crack);
    await wait(230); if (!alive()) return;
    // 2. flap opens in 3D
    setTimeout(() => { flap.style.zIndex = 1; }, 360);
    await flap.animate([{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(180deg)' }], { duration: 760, easing: 'ease-in-out', fill: 'forwards' }).finished;
    if (!alive()) return;
    // 3. photo slides out
    const cr = card.getBoundingClientRect(), er = env.getBoundingClientRect();
    const rise = cr.bottom - (er.top + er.height * 0.17) + 6;
    const shift = Math.max(0, 28 - (cr.top - rise));          // keep the risen photo fully on screen
    const riseOpt = { duration: 760, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' };
    if (shift) env.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${shift}px)` }], riseOpt);
    await card.animate([{ transform: 'translateX(-50%)' }, { transform: `translateX(-50%) translateY(${-rise}px)` }], riseOpt).finished;
    if (!alive()) return;
    // 4. lift the card out of the envelope, then fly to fill the screen
    const r = card.getBoundingClientRect();
    card.getAnimations().forEach(a => a.cancel());
    intro.appendChild(card);
    card.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;margin:0;bottom:auto;transform:none;z-index:20`;
    const s = Math.min(innerWidth * 0.94 / r.width, innerHeight * 0.8 / r.height);
    const dx = innerWidth / 2 - (r.left + r.width / 2), dy = innerHeight / 2 - (r.top + r.height / 2);
    const fly = card.animate([{ transform: 'none' }, { transform: `translate(${dx}px,${dy}px) scale(${s})` }], { duration: 950, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' });
    env.animate([{ transform: `translateY(${shift}px)`, opacity: 1 }, { transform: 'translateY(70vh)', opacity: 0 }], { duration: 750, delay: 350, easing: 'ease-in', fill: 'forwards' });
    await fly.finished;
    if (!alive()) return;
    finishIntro();
  }

  function initIntro() {
    if (params.has('nointro') || !intro) { finishIntro(true); return; }
    lockables.forEach(n => n && (n.inert = true));
    $('#sealBtn').addEventListener('click', openEnvelope);
    $('#skipBtn').addEventListener('click', () => { if (!opened) { opened = true; playMusic(); } finishIntro('fast'); });
    setTimeout(() => $('#sealBtn').focus({ preventScroll: true }), 50);
    intro.addEventListener('keydown', e => {      // keep focus inside the intro
      if (e.key !== 'Tab') return;
      const f = [$('#skipBtn'), $('#sealBtn'), soundBtn].filter(Boolean); const i = f.indexOf(document.activeElement);
      e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    });
  }

  /* ---------- hero slider ---------- */
  function initHero() {
    const slides = $$('.slide'), dots = $('#heroDots');
    let cur = 0, timer = null, paused = false;
    const btns = slides.map((s, k) => {
      const b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Show photo ' + (k + 1) + ' of ' + slides.length);
      b.addEventListener('click', () => { go(k); restart(); }); dots.appendChild(b); return b;
    });
    function mark() { btns.forEach((b, k) => b.setAttribute('aria-current', String(k === cur))); }
    function ensure(s) {
      if (s.dataset.src) { s.src = s.dataset.src; delete s.dataset.src; }
      return s.decode ? s.decode().catch(() => {}) : Promise.resolve();
    }
    async function go(n) {
      if (n === cur) return;
      const nxt = slides[n]; await ensure(nxt);
      const prev = slides[cur];
      prev.classList.remove('is-active'); prev.classList.add('leaving'); setTimeout(() => prev.classList.remove('leaving'), 1800);
      nxt.classList.add('is-active'); cur = n; mark();
    }
    function restart() { clearInterval(timer); if (reduceMotion()) return; timer = setInterval(() => { if (!paused && !document.hidden) go((cur + 1) % slides.length); }, 5500); }
    mark();
    // load the other photos quietly, then start
    setTimeout(() => slides.slice(1).forEach(s => { if (s.dataset.src) { s.src = s.dataset.src; delete s.dataset.src; } }), 600);
    const hero = $('#hero');
    ['pointerenter', 'focusin'].forEach(e => hero.addEventListener(e, () => { paused = true; }));
    ['pointerleave', 'focusout'].forEach(e => hero.addEventListener(e, () => { paused = false; }));
    restart();
  }

  /* ---------- invitation card swatches ---------- */
  function swatchItem(c) {
    const li = el('li', 'sw-i'); const d = el('span', 'sw-dot' + (c.metal ? ' metal' : '')); d.style.background = c.hex;
    li.append(d, el('span', 'sw-n', c.name)); return li;
  }
  function buildSwatches() {
    C.colours.forEach(c => $('#cardSwatches').appendChild(swatchItem(c)));
  }

  /* ---------- countdown + calendar ---------- */
  const start = new Date(C.date.iso), end = new Date(start.getTime() + C.date.durationHours * 3600000);
  function initCountdown() {
    const cells = { d: $('#cdD'), h: $('#cdH'), m: $('#cdM'), s: $('#cdS') }, cd = $('#cd'), done = $('#cdDone'), title = $('#cdTitle');
    const set = (k, v) => { const t = String(v).padStart(2, '0'); if (cells[k].textContent !== t) { cells[k].textContent = t; if (!reduceMotion()) { cells[k].classList.remove('flip'); void cells[k].offsetWidth; cells[k].classList.add('flip'); } } };
    function tick() {
      const now = Date.now(), diff = start.getTime() - now;
      if (diff > 0) {
        const s = Math.floor(diff / 1000);
        set('d', Math.floor(s / 86400)); set('h', Math.floor(s % 86400 / 3600)); set('m', Math.floor(s % 3600 / 60)); set('s', s % 60);
        cd.hidden = false; done.hidden = true; title.textContent = 'Counting down';
      } else {
        cd.hidden = true; done.hidden = false;
        if (now < end.getTime()) { done.textContent = 'Today is the day!'; title.textContent = 'The wait is over'; }
        else { done.textContent = 'We are married!'; title.textContent = 'With love'; $('.btn-row', $('#countdown')).hidden = true; }
      }
    }
    tick(); setInterval(tick, 1000);
  }
  const utc = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const venue0 = C.venues[0];
  const eventTitle = `${names}'s Wedding`;
  const eventDesc = `Join us to celebrate the wedding of ${C.couple.bride.given} ${C.couple.bride.surname} and ${C.couple.groom.given} ${C.couple.groom.surname}. ${C.couple.hashtag}. RSVP: ${C.rsvp.phone}. Invitation: ${C.site.url}`;
  function initCalendar() {
    $('#gcalBtn').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
      + '&text=' + enc(eventTitle) + '&dates=' + utc(start) + '/' + utc(end)
      + '&details=' + enc(eventDesc) + '&location=' + enc(venue0.mapQuery) + '&ctz=Africa%2FLagos';
    $('#icsBtn').addEventListener('click', () => {
      const esc = t => t.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
      const fold = l => { const o = []; while (l.length > 73) { o.push(l.slice(0, 73)); l = ' ' + l.slice(73); } o.push(l); return o.join('\r\n'); };
      const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Cynthia and Promise Wedding//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
        'UID:' + utc(start) + '-wedding@' + (new URL(C.site.url).hostname), 'DTSTAMP:' + utc(new Date()),
        'DTSTART:' + utc(start), 'DTEND:' + utc(end), 'SUMMARY:' + esc(eventTitle), 'DESCRIPTION:' + esc(eventDesc), 'LOCATION:' + esc(venue0.mapQuery),
        'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Wedding tomorrow', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].map(fold);
      const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      const a = el('a'); a.href = URL.createObjectURL(blob); a.download = `${C.couple.bride.known}-and-${C.couple.groom.known}-Wedding.ics`;
      document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    });
  }

  /* ---------- venues ---------- */
  function buildVenues() {
    C.venues.forEach(v => {
      const q = enc(v.mapQuery);
      const open = v.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${q}`;
      const dir = v.mapsUrl || `https://www.google.com/maps/dir/?api=1&destination=${q}`;
      const art = el('article', 'venue reveal'), inn = el('div', 'venue-in');
      const row = el('div', 'btn-row');
      const a1 = el('a', 'btn btn-gold', 'Open in Google Maps'), a2 = el('a', 'btn btn-ghost-dark', 'Get directions');
      a1.href = open; a2.href = dir; [a1, a2].forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
      a1.dataset.map = 'open'; a2.dataset.map = 'directions';
      row.append(a1, a2);
      inn.append(el('p', 'v-label', v.label), el('h3', null, v.name), el('p', 'v-addr', v.address), el('p', 'v-time', C.date.time), row);
      art.appendChild(inn); $('#venueList').appendChild(art);
    });
    if (C.father.name) { $('#father').hidden = false; if (!C.father.role) $('.fd-role').hidden = true; }
  }

  /* ---------- story ---------- */
  function buildStory() {
    const ms = C.story.moments.filter(m => m.text && m.text.trim());
    const tl = $('#timeline'); if (ms.length < 3) tl.classList.add(ms.length === 2 ? 'two' : 'one');
    ms.forEach(m => {
      const d = el('div', 'moment reveal');
      d.append(el('p', 'm-label', m.label));
      if (m.title) d.append(el('h3', null, m.title));
      d.append(el('p', null, m.text));
      if (m.photo) { const f = el('div', 'frame'), i = el('img'); i.src = m.photo; i.alt = m.alt || ''; i.loading = 'lazy'; i.decoding = 'async'; i.width = 800; i.height = 1000; f.appendChild(i); d.appendChild(f); }
      tl.appendChild(d);
    });
    if (C.story.closing) $('#storyClose').hidden = false;
    if (!ms.length) tl.hidden = true;
  }

  /* ---------- gallery + lightbox ---------- */
  function buildGallery() {
    const m = $('#masonry');
    C.gallery.forEach((g, i) => {
      const b = el('button', 'g-item reveal'); b.type = 'button'; b.setAttribute('aria-label', 'Open photo ' + (i + 1) + ': ' + g.alt);
      const im = el('img'); im.src = g.thumb; im.alt = g.alt; im.width = Math.round(g.w / 2.08); im.height = Math.round(g.h / 2.08); im.loading = 'lazy'; im.decoding = 'async';
      b.appendChild(im); b.addEventListener('click', () => openLB(i)); m.appendChild(b);
    });
    const lb = $('#lb'), img = $('#lbImg'), cap = $('#lbCap'), cnt = $('#lbCount'), close = $('#lbClose'), prev = $('#lbPrev'), next = $('#lbNext');
    let idx = 0, last = null; const N = C.gallery.length;
    function show(i) {
      idx = (i + N) % N; const g = C.gallery[idx];
      img.src = g.src; img.alt = g.alt; cap.textContent = g.alt; cnt.textContent = `${idx + 1} / ${N}`;
      [1, -1].forEach(d => { const p = new Image(); p.src = C.gallery[(idx + d + N) % N].src; });
    }
    function openLB(i) {
      last = document.activeElement; show(i); lb.hidden = false; document.body.style.overflow = 'hidden';
      [main, footer].forEach(n => n.inert = true); close.focus();
    }
    function closeLB() {
      lb.hidden = true; document.body.style.overflow = ''; [main, footer].forEach(n => n.inert = false);
      if (last && last.focus) last.focus();
    }
    close.addEventListener('click', closeLB); prev.addEventListener('click', () => show(idx - 1)); next.addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
    document.addEventListener('keydown', e => {
      if (lb.hidden) return;
      if (e.key === 'Escape') closeLB(); else if (e.key === 'ArrowRight') show(idx + 1); else if (e.key === 'ArrowLeft') show(idx - 1);
      else if (e.key === 'Tab') { const f = [close, prev, next]; const i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
    });
    let sx = null;
    lb.addEventListener('pointerdown', e => { if (e.target.closest('.lb-btn')) return; sx = e.clientX; });
    lb.addEventListener('pointerup', e => { if (sx == null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); });
    lb.addEventListener('pointercancel', () => { sx = null; });
  }

  /* ---------- toast section ---------- */
  function buildToast() {
    const box = $('#toastLines');
    C.toast.forEach((t, i) => box.appendChild(el('p', 'reveal' + (i === C.toast.length - 1 ? ' hl' : ''), t)));
  }

  /* ---------- gifts ---------- */
  function initGifts() {
    $('#copyAcct').addEventListener('click', async () => {
      const t = C.gifts.accountNumber; let ok = false;
      try { await navigator.clipboard.writeText(t); ok = true; } catch (e) {
        const ta = el('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;left:-999px;top:0';
        document.body.appendChild(ta); ta.select(); try { ok = document.execCommand('copy'); } catch (e2) { ok = false; } ta.remove();
      }
      toast(ok ? 'Account number copied' : 'Could not copy. Please select the number.');
    });
  }

  /* ---------- FAQ ---------- */
  function buildFaq() {
    const list = $('#faqList'), items = [];
    const dressA = el('div'); dressA.append(el('p', null, C.faq.dress));
    const row = el('ul', 'sw-row'); C.colours.forEach(c => row.appendChild(swatchItem(c))); dressA.appendChild(row);
    items.push(['Dress code', dressA]);
    items.push(['Parking', el('p', null, C.faq.parking)]);
    items.push(['Accommodation', el('p', null, C.faq.accommodation)]);
    const cA = el('div'); const ap = el('p'); ap.append(C.faq.contactName + ': ');
    const ca = el('a', null, C.faq.contactPhone); ca.href = telHref(C.faq.contactPhone); ap.appendChild(ca);
    if (intl(C.faq.contactPhone) !== intl(C.rsvp.whatsapp)) { ap.append(' (WhatsApp: ' + C.rsvp.whatsapp + ')'); }
    cA.appendChild(ap); items.push(['Who can I contact?', cA]);
    const dA = el('div'); dA.append(el('p', null, C.developer.faqAnswer), el('p', null, C.developer.faqInvite));
    if (C.developer.whatsapp) {
      const w = el('a', 'btn btn-wa', 'Chat with us on WhatsApp'); w.href = 'https://wa.me/' + intl(C.developer.whatsapp) + '?text=' + enc('Hello G.O.C, I saw the wedding website of ' + names + ' and I would like one for my wedding.');
      w.target = '_blank'; w.rel = 'noopener'; dA.appendChild(w);
    }
    items.push(['Who created this beautiful wedding website?', dA]);
    items.forEach(([q, a], i) => {
      const it = el('div', 'faq-item'), h = el('h3');
      const b = el('button', 'faq-q'); b.type = 'button'; b.id = 'fq' + i; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'fa' + i);
      b.append(el('span', null, q), el('span', 'pm')); b.lastChild.setAttribute('aria-hidden', 'true');
      const p = el('div', 'faq-a'); p.id = 'fa' + i; p.setAttribute('role', 'region'); p.setAttribute('aria-labelledby', b.id);
      const inn = el('div', 'faq-a-in'); inn.appendChild(a); p.appendChild(inn);
      h.appendChild(b); it.append(h, p); list.appendChild(it);
      b.addEventListener('click', () => toggle(b));
    });
    function toggle(btn) {
      const open = btn.getAttribute('aria-expanded') === 'true';
      $$('.faq-q', list).forEach(x => { x.setAttribute('aria-expanded', 'false'); const p = $('#' + x.getAttribute('aria-controls')); p.classList.remove('open'); p.style.height = '0px'; });
      if (!open) { btn.setAttribute('aria-expanded', 'true'); const p = $('#' + btn.getAttribute('aria-controls')); p.classList.add('open'); p.style.height = p.firstElementChild.scrollHeight + 'px'; }
    }
    window.addEventListener('resize', () => { const o = $('.faq-a.open', list); if (o) o.style.height = o.firstElementChild.scrollHeight + 'px'; });
  }

  /* ---------- vendors ---------- */
  function buildVendors() {
    const ul = $('#vendorList');
    const all = C.vendors.concat(C.developer && C.developer.name ? [{ role: C.developer.role, name: C.developer.name }] : []);
    all.forEach(v => {
      const li = el('li'); li.append(el('p', 'v-role', v.role), el('p', 'v-name', v.name));
      if (v.phone) { const a = el('a', 'v-tel', v.phone); a.href = telHref(v.phone); li.appendChild(a); }
      ul.appendChild(li);
    });
  }

  /* ---------- footer ---------- */
  function initFooter() {
    const msg = C.shareMessage.replace('{names}', names) + ' ' + C.site.url;
    $('#waShare').href = 'https://wa.me/?text=' + enc(msg);
  }

  /* ==================== RSVP + QR PASS ==================== */
  function rsvpWaHref() {
    const f = $('#rsvpForm'); const name = (f.elements.name.value || '').trim(); const att = (f.elements.attending.value || '');
    const g = f.elements.guests.value;
    let t = `Hello! ${name ? 'This is ' + name + '. ' : ''}`;
    if (att === 'Joyfully accept') t += `I joyfully accept the invitation to the wedding of ${names} on ${C.date.display}. Number of guests: ${g}.`;
    else if (att === 'Regretfully decline') t += `I regret that I am unable to attend the wedding of ${names} on ${C.date.display}.`;
    else t += `I would like to RSVP for the wedding of ${names} on ${C.date.display}.`;
    return `https://wa.me/${C.rsvp.whatsapp}?text=${enc(t)}`;
  }
  function genCode() {
    const A = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', b = new Uint8Array(8);
    (window.crypto || window.msCrypto).getRandomValues(b);
    return C.rsvp.passPrefix + '-' + Array.from(b, x => A[x % A.length]).join('');
  }
  let qrLoading = null;
  function loadQR() {
    if (window.qrcode) return Promise.resolve();
    if (!qrLoading) qrLoading = new Promise((res, rej) => { const s = el('script'); s.src = 'assets/vendor/qrcode.js'; s.onload = res; s.onerror = () => { qrLoading = null; rej(new Error('qr')); }; document.head.appendChild(s); });
    return qrLoading;
  }
  function drawQR(canvas, text, target) {
    const qr = window.qrcode(0, 'M'); qr.addData(text); qr.make();
    const n = qr.getModuleCount(), quiet = 2, cell = Math.max(2, Math.floor(target / (n + quiet * 2))), px = cell * (n + quiet * 2);
    canvas.width = canvas.height = px; const x = canvas.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, px, px); x.fillStyle = '#1d0425';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) x.fillRect((c + quiet) * cell, (r + quiet) * cell, cell, cell);
    return canvas;
  }

  function initRsvp() {
    const f = $('#rsvpForm'), note = $('#rNote'), done = $('#rsvpDone'), pass = $('#pass');
    const E = { name: $('#rNameErr'), phone: $('#rPhoneErr'), attending: $('#rAttErr') };
    $('#rGuests').innerHTML = ''; for (let i = 1; i <= C.rsvp.maxGuests; i++) { const o = el('option', null, String(i)); o.value = i; $('#rGuests').appendChild(o); }
    const wa = () => { $('#waRsvp').href = rsvpWaHref(); };
    f.addEventListener('input', wa); f.addEventListener('change', wa);
    f.addEventListener('change', () => { $('#guestsField').hidden = f.elements.attending.value === 'Regretfully decline'; });
    const setErr = (k, msg) => {
      const field = k === 'attending' ? f.querySelector('fieldset') : f.elements[k].closest('.field');
      E[k].textContent = msg || ''; field.classList.toggle('invalid', !!msg);
      const inp = k === 'attending' ? null : f.elements[k]; if (inp) inp.setAttribute('aria-invalid', msg ? 'true' : 'false');
    };
    function validate() {
      let firstBad = null;
      const name = f.elements.name.value.trim(), phone = f.elements.phone.value.replace(/[\s\-().]/g, '');
      if (name.length < 2) { setErr('name', 'Please enter your full name.'); firstBad = firstBad || f.elements.name; } else setErr('name');
      if (!/^\+?\d{7,15}$/.test(phone)) { setErr('phone', 'Please enter a valid phone number.'); firstBad = firstBad || f.elements.phone; } else setErr('phone');
      if (!f.elements.attending.value) { setErr('attending', 'Please choose one option.'); firstBad = firstBad || f.querySelector('input[name=attending]'); } else setErr('attending');
      if (firstBad) { firstBad.focus(); return false; } return true;
    }
    ['name', 'phone'].forEach(k => f.elements[k].addEventListener('input', () => { if (E[k].textContent) validate(); }));

    async function showDone(rec) {
      f.hidden = true; done.hidden = false;
      const accept = rec.attending === 'Joyfully accept';
      $('#doneTitle').textContent = accept ? 'Thank you, ' + rec.name.split(' ')[0] + '!' : 'We will miss you';
      $('#doneText').textContent = accept ? 'Your RSVP has been received. We cannot wait to celebrate with you.' : 'Thank you for letting us know. You will be in our hearts on the day.';
      pass.hidden = !accept;
      if (accept) {
        $('#passName').textContent = rec.name; $('#passCode').textContent = rec.code;
        $('#passMeta').textContent = `Admits ${rec.guests} guest${rec.guests > 1 ? 's' : ''} \u00b7 ${C.date.display}, ${C.date.time}`;
        try { await loadQR(); drawQR($('#qrCanvas'), rec.code, 480); } catch (e) { $('#passMeta').textContent += ' (QR could not load, please screenshot your code)'; }
        pass.dataset.ready = '1';
      }
      done.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' });
    }

    f.addEventListener('submit', async e => {
      e.preventDefault();
      if (f.elements.website.value) { return; }                 // honeypot
      if (!validate()) return;
      const accept = f.elements.attending.value === 'Joyfully accept';
      const rec = {
        name: f.elements.name.value.trim(), phone: f.elements.phone.value.trim(), attending: f.elements.attending.value,
        guests: accept ? Number(f.elements.guests.value) : 0, message: f.elements.message.value.trim(),
        code: accept ? genCode() : '', submittedAt: new Date().toISOString()
      };
      if (!C.rsvp.endpoint) { note.className = 'form-note bad'; note.textContent = 'Online RSVP is not switched on yet. Please use the WhatsApp or Call buttons below.'; return; }
      const btn = $('#rSubmit'); btn.disabled = true; btn.textContent = 'Sending...'; note.className = 'form-note'; note.textContent = '';
      try {
        await fetch(C.rsvp.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(rec) });
      } catch (err) {
        btn.disabled = false; btn.textContent = 'Send my RSVP';
        note.className = 'form-note bad'; note.textContent = 'We could not send your RSVP. Please check your connection and try again, or use WhatsApp below.'; return;
      }
      btn.disabled = false; btn.textContent = 'Send my RSVP';
      store.set('cp-rsvp', JSON.stringify(rec));
      showDone(rec);
    });

    $('#rsvpAgain').addEventListener('click', () => {
      store.del('cp-rsvp'); done.hidden = true; f.hidden = false; f.reset(); $('#guestsField').hidden = false; if (guestName) f.elements.name.value = guestName;
      $('#waRsvp').href = rsvpWaHref(); f.elements.name.focus();
    });

    // returning guest: show their pass again
    try { const old = JSON.parse(store.get('cp-rsvp') || 'null'); if (old && old.name && old.attending) showDone(old); } catch (e) { /* ignore */ }

    // save pass as an image
    $('#passSave').addEventListener('click', async () => {
      const rec = JSON.parse(store.get('cp-rsvp') || 'null'); if (!rec || !rec.code) return;
      try { await loadQR(); } catch (e) { toast('Could not create the image'); return; }
      try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) { /* ignore */ }
      const W = 900, H = 1380, cv = el('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
      const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#2b0634'); g.addColorStop(1, '#4a0b59'); x.fillStyle = g; x.fillRect(0, 0, W, H);
      x.strokeStyle = '#ffaf1a'; x.lineWidth = 4; x.strokeRect(30, 30, W - 60, H - 60); x.lineWidth = 1.5; x.strokeRect(44, 44, W - 88, H - 88);
      x.textAlign = 'center'; x.fillStyle = '#ffe3a1';
      x.font = '600 26px Montserrat, Arial, sans-serif'; x.fillText('Y O U   A R E   I N V I T E D', W / 2, 130);
      x.fillStyle = '#ffaf1a'; let fs = 110; x.font = fs + 'px "Great Vibes", "Snell Roundhand", cursive'; while (x.measureText(names).width > 720 && fs > 40) { fs -= 4; x.font = fs + 'px "Great Vibes", "Snell Roundhand", cursive'; } x.fillText(names, W / 2, 270);
      x.fillStyle = '#fdf6ea'; x.font = '600 34px Cinzel, Georgia, serif'; x.fillText(C.date.display.toUpperCase(), W / 2, 350);
      x.font = '28px "Cormorant Garamond", Georgia, serif'; x.fillText(`${C.date.time}  \u00b7  ${C.venues[0].name}, ${C.date.city}`, W / 2, 396);
      const q = drawQR(el('canvas'), rec.code, 560), qs = 560;
      x.fillStyle = '#fff'; x.fillRect(W / 2 - qs / 2 - 22, 450, qs + 44, qs + 44); x.imageSmoothingEnabled = false; x.drawImage(q, W / 2 - qs / 2, 472, qs, qs);
      x.fillStyle = '#fdf6ea'; x.font = '600 44px Cinzel, Georgia, serif'; x.fillText(rec.name.toUpperCase(), W / 2, 1130);
      x.fillStyle = '#ffaf1a'; x.font = '600 40px Montserrat, Arial, sans-serif'; x.fillText(rec.code, W / 2, 1192);
      x.fillStyle = '#fdf6ea'; x.font = 'italic 32px "Cormorant Garamond", Georgia, serif'; x.fillText(`Admits ${rec.guests} guest${rec.guests > 1 ? 's' : ''}`, W / 2, 1245);
      x.font = '26px "Cormorant Garamond", Georgia, serif'; x.fillText('Please show this pass at the entrance', W / 2, 1300);
      cv.toBlob(b => {
        const a = el('a'); a.href = URL.createObjectURL(b); a.download = `Entry-pass-${rec.code}.png`; document.body.appendChild(a); a.click();
        setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 800); toast('Pass saved to your device');
      }, 'image/png');
    });
  }

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    const items = $$('.reveal');
    if (reduceMotion() || !('IntersectionObserver' in window)) { items.forEach(n => n.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(n => io.observe(n));
  }

  let readyDone = false;
  function onSiteReady() { if (readyDone) return; readyDone = true; initHero(); initReveal(); }

  /* ---------- boot ---------- */
  fillConfig(); guestGreeting(); buildSwatches(); buildVenues(); buildStory(); buildGallery(); buildToast();
  initGifts(); buildFaq(); buildVendors(); initFooter(); initCountdown(); initCalendar(); initRsvp();
  setSoundUI(); initIntro();
})();
