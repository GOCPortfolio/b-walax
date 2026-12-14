/* ==========================================================================
   Benita & Dede Walax — wedding invitation
   ALL text and settings live in the CONFIG object below.
   The app code underneath it should never need editing.
   ========================================================================== */
const CONFIG = {
  // Your live web address (used in share messages, calendar and link previews)
  siteUrl: "https://gocportfolio.github.io/b-walax/",

  couple: { altNames: "Benita and Dede Walax" },
  bride:  { title: "", given: "Benita Chikaodi", surname: "Anyiam", hero: "Benita",     parents: "" },   // parents: e.g. "Daughter of Mr & Mrs ..."
  groom:  { title: "",   given: "Dede Walax",      surname: "Ihezie", hero: "Dede Walax", parents: "" },   // parents: e.g. "Son of Mr & Mrs ..."
  card: {
    familyA: "LATE MR. KELVIN I. ANYIAM & MRS. FELICIA ANYIAM of Orsu L.G.A.",
    familyB: "LATE REV. E. U. IHEZIE & MRS. F. N. IHEZIE of Ihitte/Uboma L.G.A.",
    familiesNote: "Both in Imo State",
    request: "Respectfully request the honour of your presence at the Holy Matrimony of their beloved children",
    closing: "As they begin their journey of love and togetherness"
  },
  seal:   { letters: "B-W" },
  hashtag: "#B-WALAX2026",
  tagline: "Two Hearts, One Love, One Forever",

  date: {
    iso: "2026-12-22T10:00:00+01:00",                  // exact start, Lagos time (WAT, UTC+1)
    durationHours: 6,
    long: "Tuesday, 22nd December 2026",
    time: "10:00 AM PROMPT",
    tz: "WAT",
    city: "Owerri, Imo State",
    calendarTitle: "Wedding of Benita & Dede Walax",
    icsFile: "benita-and-dede-walax-wedding.ics"
  },

  colours: [
    { name: "Olive Green",    hex: "#5B6330" },
    { name: "Coffee Brown",   hex: "#4A2E1B" },
    { name: "Champagne Gold", hex: "#D9BD88", metallic: true },
    { name: "White",          hex: "#FFFFFF" }
  ],

  // Hero photos that fade into each other (add or remove slides freely)
  hero: {
    interval: 6000,
    slides: [
      { src: "assets/photos/hero-1.webp", alt: "Benita and Dede Walax in cream, holding each other close" },
      { src: "assets/photos/hero-2.webp", alt: "Benita in cream and Dede Walax in olive green, posing together" },
      { src: "assets/photos/hero-3.webp", alt: "Benita and Dede Walax seated together in olive and cream, looking into the distance" }
    ]
  },

  venues: [
    {
      role: "Ceremony",
      name: "Assemblies of God Church, Amakaohia",
      sub: "",
      address: "By First Bank, Orlu Road, Owerri",
      mapQuery: "Assemblies of God Church Amakaohia, Orlu Road, Amakaohia, Owerri, Imo State, Nigeria",
      mapsUrl: "https://share.google/l8t1Ovq54AWus89Qp"
    },
    {
      role: "Reception",
      name: "Foret Event Centre",
      sub: "Follows immediately after the ceremony",
      address: "Off PH Road, beside Priceless Supermarket, Owerri",
      mapQuery: "Forest Event Centre, PH Road by Concord Junction, Owerri, Imo State, Nigeria",
      mapsUrl: "https://share.google/uggdfu2TyFlOFfxEF"
    }
  ],

  father: { name: "", role: "" },                      // PLACEHOLDER: fill to show the "Father of the Day" section

  party: [
    { title: "Groomsmen", names: ["Chukwuemeka Nwokeke (Iroko)", "Mr. Austin Abuchi", "Amb. Prince Nnadozie", "Hon. Sam Okpara", "Mr. Tee Tochi Nnademere", "Ohaji Reginald Chijioke", "Patrick Stanley", "Uchenna Carolus", "Valentine Chijioke", "Sherrif Onuimo", "Njoku Prince", "Rex Okoronkwo", "Victor Nwoko", "Ebube Mbah", "Sunny Arum", "Charles Okafor"] },
    { title: "Men in Suits", names: ["Smart", "Touch", "Sly", "Kingsley", "Daniel", "David"] },
    { title: "Bridal Train", names: ["Favy", "Ann", "Sunshine", "Sommzy", "Princess", "Faith"] },
    { title: "Ashiebi", names: ["Shuga", "Diya", "Jane", "Golden Pearl", "Debby", "Mimi", "Mira", "Omenwa", "Nurse Presh", "Presh", "Big Nana", "Omah", "Luchy", "Sommy", "Ujunwa"] }
  ],

  story: {                                              // PLACEHOLDER: fill to show the "Our Story" section
    intro: "",
    moments: [
      // { label: "Where it began", title: "", text: "", photo: "assets/photos/g07.webp", alt: "" }
    ],
    closing: ""
  },

  // Gallery: full = assets/photos/ID.webp, thumbnail = assets/photos/ID-sm.webp
  gallery: [
    { id: "g01", w: 1200, h: 1414, tw: 560, th: 660, alt: "Dede Walax in a black suit with Benita leaning on his shoulder" },
    { id: "g02", w: 1200, h: 1110, tw: 560, th: 518, alt: "Benita kissing Dede Walax's cheek as they embrace" },
    { id: "g03", w: 1200, h: 1501, tw: 560, th: 701, alt: "Benita in a burgundy satin gown with Dede Walax in a black suit behind her" },
    { id: "g04", w: 1200, h: 985,  tw: 560, th: 460, alt: "Benita and Dede Walax in black, cheek to cheek" },
    { id: "g05", w: 1200, h: 1500, tw: 560, th: 700, alt: "Dede Walax standing beside Benita seated on a cream sofa in burgundy" },
    { id: "g06", w: 1200, h: 1500, tw: 560, th: 700, alt: "Dede Walax seated in black with Benita resting her hands on his shoulders" },
    { id: "g07", w: 1200, h: 1508, tw: 560, th: 704, alt: "Dede Walax in black from behind, Benita smiling over his shoulder" },
    { id: "g08", w: 1200, h: 1403, tw: 560, th: 655, alt: "Benita smiling in a black dress, leaning on Dede Walax's arm" },
    { id: "g09", w: 1200, h: 1500, tw: 560, th: 700, alt: "Benita and Dede Walax in cream on a velvet chair" },
    { id: "g10", w: 1200, h: 1432, tw: 560, th: 668, alt: "Dede Walax seated on a sofa with Benita behind him and pampas grass beside them" },
    { id: "g11", w: 1200, h: 1500, tw: 560, th: 700, alt: "Dede Walax standing as Benita in burgundy looks up at him, pampas grass beside them" },
    { id: "g12", w: 1200, h: 1797, tw: 560, th: 839, alt: "Benita and Dede Walax on a grand staircase" },
    { id: "g13", w: 1200, h: 1797, tw: 560, th: 839, alt: "Benita in burgundy and Dede Walax in black, close together by the staircase" }
  ],

  toast: [
    "To a love that grows stronger,",
    "a home filled with peace and happiness,",
    "and a marriage forever blessed by God.",
    "\u2764\uFE0F Two Hearts, One Love, One Forever. \uD83D\uDC8D",
    "B-WALAX 2026 \u2764\uFE0F"
  ],

  rsvp: {
    // Google Apps Script Web App URL (see README). Leave "" to disable online RSVP.
    endpoint: "https://script.google.com/macros/s/AKfycbzKJcZEpQih5ZoXkjdCk8JCA7LYlpaujzE5uUO9ubhKfeho6OyyPmXcnW7c7t_3eaqNHw/exec",
    lead: "Kindly let us know if you can join us. After you accept, you will receive a personal QR pass to show at the entrance.",
    maxGuests: 10,
    passPrefix: "BW",
    qrMode: "url",                       // "url" = scanning with any phone camera opens the check-in page; "code" = QR holds only the code
    whatsapp: "2348039321330",           // international format, no +
    call: "+2348039321330",
    contactName: "Our wedding coordinator"   // PLACEHOLDER: add a name if you like
  },

  gifts: {                                // PLACEHOLDER: fill in to show the "Gifts" section
    message: "Your presence is the greatest gift. Should you wish to bless us further, you may use the details below. Thank you for your love.",
    bank: "",
    accountName: "",
    accountNumber: ""
  },

  faq: [
    { q: "What is the dress code?", a: ["We would love to see you in our colours of the day:"], swatches: true },
    { q: "Where can I park?", a: ["Parking details will be shared closer to the day. Please contact the person below if you need help on arrival."] },
    { q: "Where can I stay?", a: ["For hotel suggestions near the venues in Owerri, please contact the person below and we will gladly help."] },
    { q: "Who can I contact?", a: [{ text: "{contactName}: " }, { phone: true }] },
    { q: "How does my QR pass work?", a: ["When you RSVP and accept, you receive a personal QR pass. Save or screenshot it, and show it at the entrance on the wedding day so our team can confirm your invitation quickly."] },
    { q: "Who created this beautiful wedding website?", a: [
        "This website was proudly designed by G.O.C | Brand Strategist × AI, where we create beautiful, personalized digital wedding experiences.",
        "Planning your wedding? Let's create yours too!",
        { link: { label: "Chat with us on WhatsApp (+2348027134537)", href: "https://wa.me/2348027134537" } }
    ] }
  ],

  vendors: [
    { role: "MC", name: "MC Zubby" },
    { role: "DJ", name: "DJ Skuba" },
    { role: "Photography", name: "GIG Studio & Wizzycraft Studio" },
    { role: "Videography", name: "Samolivefilms" },
    { role: "Videography", name: "cfkfilmz" },
    { role: "Event Decoration", name: "Jokan Links" },
    { role: "Food", name: "Flavia's Place" },
    { role: "Food", name: "NANA TASTY Kitchen" },
    { role: "Website Design & Development", name: "G.O.C | Brand Strategist \u00D7 AI" }
  ],

  footer: {
    thanks: "Thank you for being part of our story. Your love, prayers and presence mean the world to us.",
    photo: "assets/photos/g03-sm.webp", photoW: 560, photoH: 701,
    photoAlt: "Benita in burgundy and Dede Walax in black",
    shareMessage: "You are invited to celebrate the wedding of Benita & Dede Walax on Tuesday, 22nd December 2026."
  },

  music: { volume: 0.6, fadeMs: 2500 },
  florals: { variant: "warm" }             // "warm" = recoloured to gold/olive; "original" = the blue flowers as supplied
};

/* ===== Tiny QR Code encoder (byte mode, error correction M, versions 1-10) ===== */
const QR = (function () {
  const EC = { // version: [ec codewords per block, [[blocks, data codewords per block], ...]]
    1: [10, [[1, 16]]], 2: [16, [[1, 28]]], 3: [26, [[1, 44]]], 4: [18, [[2, 32]]], 5: [24, [[2, 43]]],
    6: [16, [[4, 27]]], 7: [18, [[4, 31]]], 8: [22, [[2, 38], [2, 39]]], 9: [22, [[3, 36], [2, 37]]], 10: [26, [[4, 43], [1, 44]]]
  };
  const ALIGN = { 1: [], 2: [6, 18], 3: [6, 22], 4: [6, 26], 5: [6, 30], 6: [6, 34], 7: [6, 22, 38], 8: [6, 24, 42], 9: [6, 26, 46], 10: [6, 28, 50] };
  const EXP = new Array(512), LOG = new Array(256);
  (function () { let x = 1; for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; } for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255]; })();
  const mul = (a, b) => (a && b) ? EXP[LOG[a] + LOG[b]] : 0;
  function generator(n) {
    let g = [1];
    for (let i = 0; i < n; i++) { const next = new Array(g.length + 1).fill(0); for (let j = 0; j < g.length; j++) { next[j] ^= g[j]; next[j + 1] ^= mul(g[j], EXP[i]); } g = next; }
    return g;
  }
  function remainder(data, gen) {
    const n = gen.length - 1, res = new Array(n).fill(0);
    for (const b of data) { const f = b ^ res.shift(); res.push(0); if (f) for (let i = 0; i < n; i++) res[i] ^= mul(gen[i + 1], f); }
    return res;
  }
  const bit = (v, i) => ((v >>> i) & 1) !== 0;
  function utf8(str) { return Array.from(new TextEncoder().encode(str)); }

  function encode(text) {
    const bytes = utf8(text);
    let ver = 0;
    for (let v = 1; v <= 10; v++) {
      const cap = EC[v][1].reduce((s, b) => s + b[0] * b[1], 0);
      const ccBits = v < 10 ? 8 : 16;
      if (4 + ccBits + bytes.length * 8 <= cap * 8) { ver = v; break; }
    }
    if (!ver) throw new Error('QR: text too long');
    const [ecLen, groups] = EC[ver];
    const dataCap = groups.reduce((s, b) => s + b[0] * b[1], 0);
    // --- bit stream
    const bits = [];
    const put = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
    put(4, 4); put(bytes.length, ver < 10 ? 8 : 16); bytes.forEach(b => put(b, 8));
    put(0, Math.min(4, dataCap * 8 - bits.length));
    while (bits.length % 8) bits.push(0);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) { let v = 0; for (let j = 0; j < 8; j++) v = (v << 1) | bits[i + j]; data.push(v); }
    for (let pad = 0xEC; data.length < dataCap; pad ^= 0xEC ^ 0x11) data.push(pad);
    // --- split into blocks + error correction
    const gen = generator(ecLen), blocks = [];
    let off = 0;
    groups.forEach(([count, len]) => { for (let i = 0; i < count; i++) { const d = data.slice(off, off + len); off += len; blocks.push({ d, e: remainder(d, gen) }); } });
    const maxLen = Math.max(...blocks.map(b => b.d.length));
    const all = [];
    for (let i = 0; i < maxLen; i++) blocks.forEach(b => { if (i < b.d.length) all.push(b.d[i]); });
    for (let i = 0; i < ecLen; i++) blocks.forEach(b => all.push(b.e[i]));
    // --- matrix
    const size = 17 + 4 * ver;
    const mod = Array.from({ length: size }, () => new Array(size).fill(false));
    const fn = Array.from({ length: size }, () => new Array(size).fill(false));
    const setF = (x, y, d) => { mod[y][x] = d; fn[y][x] = true; };
    for (let i = 0; i < size; i++) { setF(6, i, i % 2 === 0); setF(i, 6, i % 2 === 0); }
    const finder = (cx, cy) => { for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const dist = Math.max(Math.abs(dx), Math.abs(dy)), x = cx + dx, y = cy + dy; if (x >= 0 && x < size && y >= 0 && y < size) setF(x, y, dist !== 2 && dist !== 4); } };
    finder(3, 3); finder(size - 4, 3); finder(3, size - 4);
    const al = ALIGN[ver], n = al.length;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      if ((i === 0 && j === 0) || (i === 0 && j === n - 1) || (i === n - 1 && j === 0)) continue;
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) setF(al[i] + dx, al[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
    function drawFormat(mask) {
      const d = (0 << 3) | mask; // ECC level M = 00
      let rem = d; for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
      const b = ((d << 10) | rem) ^ 0x5412;
      for (let i = 0; i <= 5; i++) setF(8, i, bit(b, i));
      setF(8, 7, bit(b, 6)); setF(8, 8, bit(b, 7)); setF(7, 8, bit(b, 8));
      for (let i = 9; i < 15; i++) setF(14 - i, 8, bit(b, i));
      for (let i = 0; i < 8; i++) setF(size - 1 - i, 8, bit(b, i));
      for (let i = 8; i < 15; i++) setF(8, size - 15 + i, bit(b, i));
      setF(8, size - 8, true);
    }
    drawFormat(0);
    if (ver >= 7) {
      let rem = ver; for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1F25);
      const b = (ver << 12) | rem;
      for (let i = 0; i < 18; i++) { const c = bit(b, i), a = size - 11 + (i % 3), q = Math.floor(i / 3); setF(a, q, c); setF(q, a, c); }
    }
    // codewords
    let k = 0;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) {
        const x = right - j, upward = ((right + 1) & 2) === 0, y = upward ? size - 1 - vert : vert;
        if (!fn[y][x] && k < all.length * 8) { mod[y][x] = bit(all[k >>> 3], 7 - (k & 7)); k++; }
      }
    }
    const MASKS = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x, y) => x % 3 === 0, (x, y) => (x + y) % 3 === 0,
      (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => x * y % 2 + x * y % 3 === 0,
      (x, y) => (x * y % 2 + x * y % 3) % 2 === 0, (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0];
    const applyMask = m => { for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fn[y][x] && MASKS[m](x, y)) mod[y][x] = !mod[y][x]; };
    function penalty() {
      let p = 0;
      const lines = [];
      for (let y = 0; y < size; y++) lines.push(mod[y].map(v => v ? 1 : 0));
      for (let x = 0; x < size; x++) lines.push(mod.map(r => r[x] ? 1 : 0));
      lines.forEach(l => {
        let run = 1;
        for (let i = 1; i <= l.length; i++) { if (i < l.length && l[i] === l[i - 1]) run++; else { if (run >= 5) p += 3 + (run - 5); run = 1; } }
        const s = l.join('');
        const re = /(?=(00001011101|10111010000))/g; let m; while ((m = re.exec(s))) { p += 40; re.lastIndex = m.index + 1; }
      });
      for (let y = 0; y < size - 1; y++) for (let x = 0; x < size - 1; x++) { const c = mod[y][x]; if (c === mod[y][x + 1] && c === mod[y + 1][x] && c === mod[y + 1][x + 1]) p += 3; }
      let dark = 0; mod.forEach(r => r.forEach(v => { if (v) dark++; }));
      const total = size * size; p += (Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1) * 10;
      return p;
    }
    let best = 0, bestP = Infinity;
    for (let m = 0; m < 8; m++) { applyMask(m); drawFormat(m); const p = penalty(); if (p < bestP) { bestP = p; best = m; } applyMask(m); }
    applyMask(best); drawFormat(best);
    return { size, modules: mod, version: ver };
  }
  return { encode };
})();


/* ==========================================================================
   APP CODE (no need to edit below)
   ========================================================================== */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  const get = (o, p) => p.split('.').reduce((a, k) => (a == null ? a : a[k]), o);
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const enc = encodeURIComponent;
  const C = CONFIG;
  const start = new Date(C.date.iso);
  const end = new Date(start.getTime() + C.date.durationHours * 3600e3);
  const query = new URLSearchParams(location.search);
  const guest = (query.get('guest') || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 60);

  /* ---------- fill text from CONFIG ---------- */
  $$('[data-cfg]').forEach(n => {
    const v = get(C, n.dataset.cfg);
    if (v == null || v === '') { if (n.hasAttribute('data-hide-empty')) n.hidden = true; return; }
    n.textContent = v;
  });
  $$('[data-cfg-attr]').forEach(n => n.dataset.cfgAttr.split(';').forEach(pair => {
    const [attr, path] = pair.split(':'); const v = get(C, path); if (v) n.setAttribute(attr, v);
  }));
  $$('[data-florals]').forEach(i => { i.src = 'assets/florals-' + C.florals.variant + '.webp'; });

  /* ---------- colours ---------- */
  const sw = $('#swatches');
  C.colours.forEach(c => {
    const li = el('li'); const dot = el('span', 'sw' + (c.metallic ? ' metal' : '')); dot.style.background = c.hex;
    li.append(dot, el('span', null, c.name)); sw.append(li);
  });

  /* ---------- guest greeting ---------- */
  if (guest) {
    $('#introGuest').textContent = 'Dear ' + guest; $('#introGuest').hidden = false;
    $('#cardGuest').textContent = 'Dear ' + guest; $('#cardGuest').hidden = false;
    $('#rName').value = guest;
  }

  /* ---------- toast ---------- */
  const toastEl = $('#toast'); let toastT;
  function toast(msg) { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), 2600); }

  /* ==========================================================
     MUSIC
     ========================================================== */
  const audio = $('#music'), soundBtn = $('#soundBtn');
  let fadeT;
  function syncSound() {
    const on = !audio.paused;
    soundBtn.classList.toggle('is-on', on); soundBtn.setAttribute('aria-pressed', String(on));
    soundBtn.setAttribute('aria-label', on ? 'Mute music' : 'Play music');
  }
  function fadeTo(v, ms, done) {
    clearInterval(fadeT); const from = audio.volume, steps = Math.max(1, Math.round(ms / 80)); let i = 0;
    fadeT = setInterval(() => { i++; try { audio.volume = Math.min(1, Math.max(0, from + (v - from) * i / steps)); } catch (e) {} if (i >= steps) { clearInterval(fadeT); if (done) done(); } }, 80);
  }
  function playMusic() {
    try { audio.volume = 0; } catch (e) {}
    const p = audio.play();
    if (p && p.then) p.then(() => { syncSound(); fadeTo(C.music.volume, C.music.fadeMs); }).catch(() => syncSound());
  }
  function startMusic() { if (store.get('bw_muted') === '1') { syncSound(); return; } playMusic(); }
  soundBtn.addEventListener('click', () => {
    if (audio.paused) { store.set('bw_muted', '0'); playMusic(); }
    else { store.set('bw_muted', '1'); fadeTo(0, 400, () => { audio.pause(); syncSound(); }); audio.pause(); syncSound(); }
  });
  audio.addEventListener('play', syncSound); audio.addEventListener('pause', syncSound);
  syncSound();

  /* ==========================================================
     HERO SLIDER
     ========================================================== */
  const hero = (function () {
    const wrap = $('#heroSlides'), dotsBox = $('#heroDots'), media = $('#heroMedia');
    const items = C.hero.slides.map((s, i) => {
      const d = el('div', 'slide'); d.setAttribute('role', 'group'); d.setAttribute('aria-roledescription', 'slide'); d.setAttribute('aria-label', (i + 1) + ' of ' + C.hero.slides.length);
      const im = new Image(); im.width = 960; im.height = 1200; im.alt = s.alt; im.decoding = 'async';
      if (i === 0) { im.src = s.src; im.fetchPriority = 'high'; } else im.dataset.src = s.src;
      d.append(im); wrap.append(d);
      const b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Show photo ' + (i + 1)); b.addEventListener('click', () => { go(i); restart(); }); dotsBox.append(b);
      return { d, im, b };
    });
    let cur = -1, timer = null, started = false;
    async function ensure(i) { const im = items[i].im; if (!im.src && im.dataset.src) im.src = im.dataset.src; try { if (im.decode) await im.decode(); } catch (e) {} }
    async function go(i) {
      i = (i + items.length) % items.length; if (i === cur) return;
      await ensure(i);
      items.forEach((it, k) => { it.d.classList.toggle('is-active', k === i); it.b.setAttribute('aria-current', String(k === i)); });
      cur = i; ensure((i + 1) % items.length);
    }
    function restart() { clearInterval(timer); if (!reduceMotion && started && items.length > 1) timer = setInterval(() => go(cur + 1), C.hero.interval); }
    function begin() { if (started) return; started = true; go(0).then(restart); }
    // swipe
    let sx = null;
    media.addEventListener('pointerdown', e => { sx = e.clientX; });
    media.addEventListener('pointerup', e => { if (sx == null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 45) { go(cur + (dx < 0 ? 1 : -1)); restart(); } });
    media.addEventListener('pointercancel', () => { sx = null; });
    document.addEventListener('visibilitychange', () => { if (document.hidden) clearInterval(timer); else restart(); });
    return { begin };
  })();

  /* ==========================================================
     ENVELOPE INTRO
     ========================================================== */
  const intro = $('#intro'), page = $('#page'), seal = $('#seal');
  let introDone = false, opening = false;
  function finishIntro() {
    if (introDone) return; introDone = true;
    intro.remove(); document.body.classList.remove('intro-lock'); document.body.classList.add('intro-done');
    page.removeAttribute('inert'); window.scrollTo(0, 0);
    hero.begin();
    const m = $('#main'); try { m.focus({ preventScroll: true }); } catch (e) {}
  }
  function sparkBurst() {
    const box = $('#sparks'); const n = 16;
    for (let i = 0; i < n; i++) {
      const s = el('span', 'spark'); box.append(s);
      const a = (Math.PI * 2 * i) / n + Math.random() * .4, d = 50 + Math.random() * 70;
      const sc = .6 + Math.random() * 1.1;
      s.animate([{ transform: 'translate(0,0) scale(.2)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d + 'px) scale(' + sc + ')', opacity: 0 }],
        { duration: 700 + Math.random() * 300, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
    }
  }
  async function openEnvelope() {
    if (opening || introDone) return; opening = true;
    startMusic();
    intro.classList.add('is-opening');
    if (reduceMotion || !intro.animate) {
      if (intro.animate) await intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: 'forwards' }).finished.catch(() => {});
      return finishIntro();
    }
    const A = (n, kf, o) => n.animate(kf, Object.assign({ fill: 'forwards', easing: 'cubic-bezier(.4,0,.2,1)' }, o));
    const L = $('.seal-l'), R = $('.seal-r'), flap = $('#envFlap'), card = $('#envCard'), envWrap = $('.env-wrap');
    // 1. seal presses in, then cracks in two with a sparkle burst
    A(seal, [{ transform: 'translate(-50%,-50%) scale(1)' }, { transform: 'translate(-50%,-50%) scale(.88)' }], { duration: 180 });
    await wait(180);
    sparkBurst();
    A(L, [{ transform: 'none', opacity: 1 }, { transform: 'translate(-55%,22%) rotate(-26deg)', opacity: 0 }], { duration: 650 });
    A(R, [{ transform: 'none', opacity: 1 }, { transform: 'translate(55%,22%) rotate(26deg)', opacity: 0 }], { duration: 650 });
    await wait(300);
    // 2. flap opens in 3D
    A(flap, [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(-180deg)' }], { duration: 800, easing: 'ease-in-out' });
    setTimeout(() => { flap.style.zIndex = 0; }, 400);
    await wait(650);
    // 3. photo slides out of the envelope
    const up = card.offsetHeight * 0.8;
    A(card, [{ transform: 'translateY(0)' }, { transform: 'translateY(' + (-up) + 'px)' }], { duration: 850, easing: 'cubic-bezier(.3,.7,.3,1)' });
    await wait(950);
    // 4. photo scales up to fill the screen (aspect-ratio aware), envelope drops away
    const r = card.getBoundingClientRect();
    card.getAnimations().forEach(a => a.cancel());
    card.style.cssText = 'position:fixed;margin:0;z-index:10;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;--cw:' + r.width + 'px;';
    card.classList.add('intro-card-fly'); intro.append(card);
    const w = r.width, h = r.height;
    const s = Math.min(innerWidth * 0.94 / w, innerHeight * 0.8 / h);
    const dx = innerWidth / 2 - (r.left + w / 2), dy = innerHeight / 2 - (r.top + h / 2);
    A(card, [{ transform: 'translate(0,0) scale(1)' }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')' }], { duration: 900, easing: 'cubic-bezier(.5,0,.2,1)' });
    A(envWrap, [{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(55vh)', opacity: 0 }], { duration: 700, easing: 'ease-in' });
    await wait(900);
    // 5. cross-fade into the page
    await intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: 'forwards' }).finished.catch(() => {});
    finishIntro();
  }
  seal.addEventListener('click', openEnvelope);
  $('#skipIntro').addEventListener('click', async () => {
    if (introDone) return; opening = true; startMusic();
    if (intro.animate) await intro.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: 'forwards' }).finished.catch(() => {});
    finishIntro();
  });
  if (query.has('nointro')) finishIntro();
  else { try { seal.focus({ preventScroll: true }); } catch (e) {} }

  /* ==========================================================
     REVEAL ON SCROLL
     ========================================================== */
  (function () {
    const targets = Array.from(new Set($$('.sec .wrap > *:not([hidden]), .moment, .venue, .faq-item, .footer .wrap > *, .reveal')));
    targets.forEach(t => t.classList.add('reveal'));
    if (reduceMotion || !('IntersectionObserver' in window)) { targets.forEach(t => t.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    targets.forEach(t => io.observe(t));
  })();

  /* ==========================================================
     COUNTDOWN
     ========================================================== */
  const cdN = { d: $('#cdD'), h: $('#cdH2'), m: $('#cdM'), s: $('#cdS') };
  const pad = n => String(n).padStart(2, '0');
  function setN(n, v) { if (n.textContent !== v) { n.textContent = v; if (!reduceMotion) { n.classList.remove('flip'); void n.offsetWidth; n.classList.add('flip'); } } }
  function tick() {
    const diff = start.getTime() - Date.now();
    if (diff <= 0) { $('#cdGrid').hidden = true; $('#cdDone').hidden = false; $('#cdDone').textContent = 'We are married!'; return false; }
    const d = Math.floor(diff / 864e5), h = Math.floor(diff % 864e5 / 36e5), m = Math.floor(diff % 36e5 / 6e4), s = Math.floor(diff % 6e4 / 1e3);
    setN(cdN.d, pad(d)); setN(cdN.h, pad(h)); setN(cdN.m, pad(m)); setN(cdN.s, pad(s)); return true;
  }
  if (tick()) { const iv = setInterval(() => { if (!tick()) clearInterval(iv); }, 1000); }

  /* ==========================================================
     CALENDAR
     ========================================================== */
  const utc = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const V = C.venues;
  const locText = V.map(v => v.name + ', ' + v.address).join(' | ');
  const descText = V.map(v => v.role + ': ' + v.name + ', ' + v.address).join('\n') + '\nRSVP and details: ' + C.siteUrl;
  $('#gcalBtn').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + enc(C.date.calendarTitle) + '&dates=' + utc(start) + '/' + utc(end) +
    '&details=' + enc(descText) + '&location=' + enc(V[0].name + ', ' + V[0].address) + '&ctz=Africa%2FLagos';
  function icsEsc(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n'); }
  function fold(line) { const out = []; while (line.length > 74) { out.push(line.slice(0, 74)); line = ' ' + line.slice(74); } out.push(line); return out.join('\r\n'); }
  function buildICS() {
    const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//' + C.date.calendarTitle + '//Wedding Invitation//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VEVENT', 'UID:' + utc(start) + '-wedding@' + (new URL(C.siteUrl).hostname), 'DTSTAMP:' + utc(new Date()), 'DTSTART:' + utc(start), 'DTEND:' + utc(end),
      'SUMMARY:' + icsEsc(C.date.calendarTitle), 'LOCATION:' + icsEsc(locText), 'DESCRIPTION:' + icsEsc(descText), 'URL:' + C.siteUrl,
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Wedding tomorrow', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'];
    return lines.map(fold).join('\r\n') + '\r\n';
  }
  $('#icsBtn').addEventListener('click', () => {
    const blob = new Blob([buildICS()], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob); const a = document.createElement('a');
    a.href = url; a.download = C.date.icsFile; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast('Calendar file downloaded');
  });

  /* ==========================================================
     VENUES
     ========================================================== */
  const vl = $('#venueList');
  V.forEach(v => {
    const card = el('article', 'venue');
    card.append(el('h3', 'caps', v.role), el('p', 'v-name', v.name));
    if (v.sub) card.append(el('p', 'v-addr', v.sub));
    card.append(el('p', 'v-addr', v.address));
    const row = el('div', 'btn-row');
    const open = el('a', 'btn btn--gold', 'Open in Google Maps');
    open.href = v.mapsUrl || ('https://www.google.com/maps/search/?api=1&query=' + enc(v.mapQuery));
    const dir = el('a', 'btn btn--ghost-dark', 'Get directions');
    dir.href = 'https://www.google.com/maps/dir/?api=1&destination=' + enc(v.mapQuery);
    [open, dir].forEach(a => { a.target = '_blank'; a.rel = 'noopener'; }); row.append(open, dir); card.append(row); vl.append(card);
  });

  const cv = $('#cardVenues');
  V.forEach((v, i) => { const d = el('div', 'cv');
    if (i === 0) d.append(el('p', 'cv-name', v.name.toUpperCase()), el('p', 'cv-addr', v.address));
    else d.append(el('p', 'cv-lead', 'Reception follows immediately at'), el('p', 'cv-name', v.name.toUpperCase()), el('p', 'cv-addr', v.address));
    cv.append(d); });

  /* ---------- optional sections ---------- */
  if (C.father.name) { $('#father').hidden = false; $('#fatherName').textContent = C.father.name; if (C.father.role) $('#fatherRole').textContent = C.father.role; else $('#fatherRole').hidden = true; }
  if (C.story.moments.length || C.story.intro || C.story.closing) {
    $('#story').hidden = false; $('#storyIntro').textContent = C.story.intro; $('#storyIntro').hidden = !C.story.intro; $('#storyClose').textContent = C.story.closing; $('#storyClose').hidden = !C.story.closing;
    C.story.moments.forEach(m => {
      const li = el('li', 'moment'); const fr = el('div', 'frame'); const im = new Image(); im.src = m.photo; im.alt = m.alt || m.title; im.loading = 'lazy'; im.decoding = 'async'; im.width = 600; im.height = 700; fr.append(im);
      li.append(fr, el('p', 'm-label', m.label), el('h3', null, m.title), el('p', null, m.text)); $('#timeline').append(li);
    });
  }
  if (C.party && C.party.length) {
    $('#party').hidden = false;
    C.party.forEach(g => { const b = el('div', 'party-grp'); b.append(el('h3', 'caps', g.title)); const ul = el('ul', 'party-names'); g.names.forEach(n => ul.append(el('li', null, n))); b.append(ul); $('#partyList').append(b); });
  }
  if (C.gifts.accountNumber) {
    $('#gifts').hidden = false; $('#giftMsg').textContent = C.gifts.message; $('#bankName').textContent = C.gifts.bank; $('#bankNum').textContent = C.gifts.accountNumber; $('#bankAcc').textContent = C.gifts.accountName;
    $('#copyBtn').addEventListener('click', async () => {
      const num = C.gifts.accountNumber; let ok = false;
      try { await navigator.clipboard.writeText(num); ok = true; } catch (e) {
        const t = el('textarea'); t.value = num; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0;top:0'; document.body.append(t); t.select();
        try { ok = document.execCommand('copy'); } catch (e2) {} t.remove();
      }
      toast(ok ? 'Account number copied' : 'Please copy the number manually');
    });
  }
  if (C.vendors.length) {
    $('#vendors').hidden = false;
    C.vendors.forEach(v => { const li = el('li'); li.append(el('span', 'v-role', v.role), el('span', 'v-who', v.name)); $('#vendorList').append(li); });
  }

  /* ---------- toast text, footer ---------- */
  const tl = $('#toastLines'); C.toast.forEach(t => tl.append(el('span', null, t)));
  $('#rsvpLead').textContent = C.rsvp.lead;
  const fi = $('#footImg'); fi.src = C.footer.photo; fi.alt = C.footer.photoAlt; fi.width = C.footer.photoW; fi.height = C.footer.photoH;
  $('#thanksMsg').textContent = C.footer.thanks;
  $('#shareWa').href = 'https://wa.me/?text=' + enc(C.footer.shareMessage + ' ' + C.siteUrl);

  /* ==========================================================
     GALLERY + LIGHTBOX
     ========================================================== */
  const mas = $('#masonry');
  C.gallery.forEach((g, i) => {
    const f = el('figure'); const b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Open photo ' + (i + 1) + ': ' + g.alt);
    const im = new Image(); im.src = 'assets/photos/' + g.id + '-sm.webp'; im.alt = g.alt; im.width = g.tw; im.height = g.th; im.loading = 'lazy'; im.decoding = 'async';
    b.append(im); f.append(b); mas.append(f); b.addEventListener('click', () => openLb(i, b));
  });
  const lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap'), lbCount = $('#lbCount');
  let lbI = 0, lbFrom = null;
  function showLb(i) {
    const n = C.gallery.length; lbI = (i + n) % n; const g = C.gallery[lbI];
    lbImg.src = 'assets/photos/' + g.id + '.webp'; lbImg.alt = g.alt; lbCap.textContent = g.alt; lbCount.textContent = (lbI + 1) + ' / ' + n;
    [1, -1].forEach(d => { const o = C.gallery[(lbI + d + n) % n]; new Image().src = 'assets/photos/' + o.id + '.webp'; });
  }
  function openLb(i, from) { lbFrom = from; lb.hidden = false; document.body.style.overflow = 'hidden'; showLb(i); $('#lbClose').focus(); }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; if (lbFrom) lbFrom.focus(); }
  $('#lbClose').addEventListener('click', closeLb); $('#lbPrev').addEventListener('click', () => showLb(lbI - 1)); $('#lbNext').addEventListener('click', () => showLb(lbI + 1));
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb(); else if (e.key === 'ArrowLeft') showLb(lbI - 1); else if (e.key === 'ArrowRight') showLb(lbI + 1);
    else if (e.key === 'Tab') { const f = [$('#lbClose'), $('#lbPrev'), $('#lbNext')]; const i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
  });
  (function () {
    const fig = $('.lb-fig'); let sx = null, sy = null;
    fig.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
    fig.addEventListener('pointerup', e => { if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; sx = null; if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) showLb(lbI + (dx < 0 ? 1 : -1)); });
    fig.addEventListener('pointercancel', () => { sx = null; });
  })();

  /* ==========================================================
     FAQ
     ========================================================== */
  const phoneDisp = C.rsvp.call.replace(/^\+234/, '0').replace(/(\d{4})(\d{3})(\d{4})/, '$1 $2 $3');
  const fq = $('#faqList');
  C.faq.forEach((f, i) => {
    const item = el('div', 'faq-item'); const h = el('h3'); const b = el('button', 'faq-q'); b.type = 'button'; b.id = 'fq' + i; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'fa' + i); b.textContent = f.q; h.append(b);
    const pnl = el('div', 'faq-a'); pnl.id = 'fa' + i; pnl.setAttribute('role', 'region'); pnl.setAttribute('aria-labelledby', b.id);
    const wrap = el('div'); const inn = el('div', 'in');
    let p = el('p');
    f.a.forEach(part => {
      if (typeof part === 'string') { if (p.childNodes.length) { inn.append(p); p = el('p'); } p.textContent = part; inn.append(p); p = el('p'); }
      else if (part.text) { p.append(document.createTextNode(part.text.replace('{contactName}', C.rsvp.contactName))); }
      else if (part.phone) {
        const a = el('a', null, phoneDisp); a.href = 'tel:' + C.rsvp.call; p.append(a);
        if (C.rsvp.whatsapp && ('+' + C.rsvp.whatsapp) !== C.rsvp.call) { p.append(document.createTextNode(' (WhatsApp: ')); const w = el('a', null, '+' + C.rsvp.whatsapp); w.href = 'https://wa.me/' + C.rsvp.whatsapp; p.append(w, document.createTextNode(')')); }
        else { p.append(document.createTextNode(' (call or WhatsApp)')); }
        inn.append(p); p = el('p');
      } else if (part.link) { const a = el('a', null, part.link.label); a.href = part.link.href; a.target = '_blank'; a.rel = 'noopener'; p.append(a); inn.append(p); p = el('p'); }
    });
    if (f.swatches) { const row = el('div', 'faq-sw'); C.colours.forEach(c => { const s = el('span'); const d = el('i'); d.style.background = c.hex; if (c.metallic) d.style.background = 'linear-gradient(135deg,#F6E7BE,#D4AF6A 45%,#B58E45)'; s.append(d, document.createTextNode(c.name)); row.append(s); }); inn.append(row); }
    wrap.append(inn); pnl.append(wrap); item.append(h, pnl); fq.append(item);
    b.addEventListener('click', () => {
      const open = b.getAttribute('aria-expanded') === 'true';
      $$('.faq-q', fq).forEach(x => { x.setAttribute('aria-expanded', 'false'); x.parentElement.nextElementSibling.classList.remove('open'); });
      if (!open) { b.setAttribute('aria-expanded', 'true'); pnl.classList.add('open'); }
    });
  });

  /* ==========================================================
     RSVP + QR PASS
     ========================================================== */
  const form = $('#rsvpForm'), done = $('#rsvpDone'), note = $('#rNote'), gsel = $('#rGuests');
  for (let i = 1; i <= C.rsvp.maxGuests; i++) { const o = el('option', null, i === 1 ? '1 (just me)' : String(i)); o.value = i; gsel.append(o); }
  $$('input[name=attending]').forEach(r => r.addEventListener('change', () => { $('#guestsField').hidden = r.value.startsWith('Regret') && r.checked; }));
  const waMsg = () => 'Hello! This is ' + ($('#rName').value.trim() || '[my name]') + '. ' + (form.attending.value ? 'I ' + (form.attending.value.startsWith('Joy') ? 'joyfully accept' : 'regretfully decline') + ' the invitation' : 'I would like to RSVP') +
    ' to the wedding of ' + C.bride.hero + ' & ' + C.groom.hero + ' on ' + C.date.long + (form.attending.value.startsWith('Joy') ? ' (' + gsel.value + ' guest' + (gsel.value > 1 ? 's' : '') + ').' : '.');
  const waLink = $('#waRsvp'), callLink = $('#callRsvp');
  const upWa = () => { waLink.href = 'https://wa.me/' + C.rsvp.whatsapp + '?text=' + enc(waMsg()); };
  form.addEventListener('input', upWa); form.addEventListener('change', upWa); upWa();
  callLink.href = 'tel:' + C.rsvp.call;

  function fieldErr(id, msg) { const inp = document.getElementById(id), err = document.getElementById(id + 'Err'); err.textContent = msg || ''; const f = inp.closest('.field'); f.classList.toggle('invalid', !!msg); if (inp.setAttribute) inp.setAttribute('aria-invalid', msg ? 'true' : 'false'); }
  function validate() {
    let ok = true, first = null;
    const name = $('#rName').value.trim(), phone = $('#rPhone').value.replace(/[\s\-().]/g, '');
    if (name.length < 2) { fieldErr('rName', 'Please enter your full name.'); ok = false; first = first || $('#rName'); } else fieldErr('rName');
    if (!/^\+?\d{7,15}$/.test(phone)) { fieldErr('rPhone', 'Please enter a valid phone number, e.g. 0803 000 0000.'); ok = false; first = first || $('#rPhone'); } else fieldErr('rPhone');
    if (!form.attending.value) { $('#rAttErr').textContent = 'Please choose one option.'; ok = false; first = first || $('input[name=attending]'); } else $('#rAttErr').textContent = '';
    if (first) first.focus(); return ok;
  }
  function genCode() {
    const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; const b = new Uint8Array(8);
    if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(b); else for (let i = 0; i < 8; i++) b[i] = Math.floor(Math.random() * 256);
    return C.rsvp.passPrefix + '-' + Array.from(b, x => abc[x & 31]).join('');
  }
  const passUrl = code => C.rsvp.qrMode === 'code' ? code : C.rsvp.endpoint + (C.rsvp.endpoint.includes('?') ? '&' : '?') + 'v=' + enc(code);

  async function drawPass(cv, p) {
    try { await Promise.race([Promise.all([document.fonts.load('44px "Great Vibes"'), document.fonts.load('22px "Cinzel"')]), wait(1500)]); } catch (e) {}
    const W = 720, H = 1040, x = cv.getContext('2d'); cv.width = W; cv.height = H;
    x.fillStyle = '#FBF7EC'; x.fillRect(0, 0, W, H);
    x.strokeStyle = '#C8A465'; x.lineWidth = 3; x.strokeRect(18, 18, W - 36, H - 36); x.strokeStyle = '#7C5A1D'; x.lineWidth = 1; x.strokeRect(30, 30, W - 60, H - 60);
    x.textAlign = 'center'; x.fillStyle = '#7C5A1D';
    x.font = '500 22px Cinzel, "Times New Roman", serif'; if ('letterSpacing' in x) x.letterSpacing = '6px'; x.fillText('WEDDING ENTRY PASS', W / 2, 96);
    if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.fillStyle = '#2E1B10'; x.font = '64px "Great Vibes", "Brush Script MT", cursive'; x.fillText(C.bride.hero + ' & ' + C.groom.hero, W / 2, 178);
    x.fillStyle = '#6B5A48'; x.font = '500 20px Cinzel, serif'; if ('letterSpacing' in x) x.letterSpacing = '3px'; x.fillText(C.date.long.toUpperCase(), W / 2, 226); if ('letterSpacing' in x) x.letterSpacing = '0px';
    const q = QR.encode(passUrl(p.code)), cell = Math.floor(470 / (q.size + 8)), qs = cell * (q.size + 8), qx = (W - qs) / 2, qy = 262;
    x.fillStyle = '#fff'; x.fillRect(qx - 12, qy - 12, qs + 24, qs + 24); x.strokeStyle = '#C8A465'; x.lineWidth = 2; x.strokeRect(qx - 12, qy - 12, qs + 24, qs + 24);
    x.fillStyle = '#1d120a'; for (let r = 0; r < q.size; r++) for (let c = 0; c < q.size; c++) if (q.modules[r][c]) x.fillRect(qx + (c + 4) * cell, qy + (r + 4) * cell, cell, cell);
    const y0 = qy + qs + 56;
    x.fillStyle = '#2E1B10'; x.font = '600 34px "Cormorant Garamond", Georgia, serif'; x.fillText(p.name.length > 30 ? p.name.slice(0, 29) + '…' : p.name, W / 2, y0);
    x.fillStyle = '#7C5A1D'; x.font = '500 26px Cinzel, serif'; if ('letterSpacing' in x) x.letterSpacing = '4px'; x.fillText(p.code, W / 2, y0 + 48); if ('letterSpacing' in x) x.letterSpacing = '0px';
    x.fillStyle = '#6B5A48'; x.font = '500 24px "Cormorant Garamond", Georgia, serif'; x.fillText('Admits ' + p.guests + (p.guests > 1 ? ' guests' : ' guest'), W / 2, y0 + 88);
    x.font = '400 20px "Cormorant Garamond", Georgia, serif'; x.fillText(C.date.time + ' ' + C.date.tz + '  |  ' + C.venues[0].name, W / 2, y0 + 124);
  }
  function showDone(p, accepted, saved) {
    form.hidden = true; $('#viewPass').hidden = true; done.hidden = false;
    $('#doneTitle').textContent = accepted ? 'Thank you, ' + p.name.split(' ')[0] + '!' : 'Thank you for letting us know';
    $('#doneText').textContent = accepted ? 'Your RSVP has been received. We can\u2019t wait to celebrate with you.' : 'We\u2019re sorry you can\u2019t make it, and we will be thinking of you on the day.';
    const box = $('#passBox'); box.hidden = !accepted;
    if (accepted) drawPass($('#passCanvas'), p);
    done.focus();
  }
  form.addEventListener('submit', async e => {
    e.preventDefault(); note.textContent = ''; note.classList.remove('bad');
    if (!validate()) return;
    if (form.website.value) { form.hidden = true; done.hidden = false; return; }   // honeypot: bots
    if (!C.rsvp.endpoint) { note.textContent = 'Online RSVP is not switched on yet. Please use the WhatsApp or Call buttons below.'; note.classList.add('bad'); return; }
    const accepted = form.attending.value.startsWith('Joy');
    const payload = { name: $('#rName').value.trim(), phone: $('#rPhone').value.trim(), attending: form.attending.value, guests: accepted ? Number(gsel.value) : 0, message: $('#rMsg').value.trim(), code: accepted ? genCode() : '', submittedAt: new Date().toISOString() };
    const btn = $('#rSubmit'); btn.disabled = true; btn.textContent = 'Sending…';
    try {
      await fetch(C.rsvp.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) });
      if (accepted) store.set('bw_pass', JSON.stringify({ name: payload.name, guests: payload.guests, code: payload.code }));
      showDone(payload, accepted);
    } catch (err) {
      note.textContent = 'We could not send your RSVP. Please check your connection and try again, or use the WhatsApp button below.'; note.classList.add('bad');
    } finally { btn.disabled = false; btn.textContent = 'Send RSVP'; }
  });
  $('#rAgain').addEventListener('click', () => { done.hidden = true; form.hidden = false; form.reset(); $('#guestsField').hidden = false; if (guest) $('#rName').value = guest; upWa(); refreshViewPass(); $('#rName').focus(); });
  function savedPass() { try { const p = JSON.parse(store.get('bw_pass') || 'null'); return p && p.code ? p : null; } catch (e) { return null; } }
  function refreshViewPass() { $('#viewPass').hidden = !(savedPass() && C.rsvp.endpoint); }
  $('#viewPass').addEventListener('click', () => { const p = savedPass(); if (p) showDone(p, true); });
  refreshViewPass();
  function passBlob() { return new Promise(r => $('#passCanvas').toBlob(r, 'image/png')); }
  $('#passDl').addEventListener('click', async () => {
    const p = savedPass(); const b = await passBlob(); const url = URL.createObjectURL(b); const a = document.createElement('a');
    a.href = url; a.download = 'B-Walax-entry-pass' + (p ? '-' + p.code : '') + '.png'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); toast('Pass downloaded');
  });
  $('#passShare').addEventListener('click', async () => {
    const b = await passBlob(); const f = new File([b], 'wedding-entry-pass.png', { type: 'image/png' });
    try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'My wedding entry pass' }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    $('#passDl').click();
  });
})();
