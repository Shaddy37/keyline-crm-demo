/* Mr Real Estate 416: realtor CRM demo. Plain JS, no build step. Data lives in this browser only. */
(() => {
  'use strict';

  const KEY = 'keyline-demo-v3';
  const AGENT = 'Turgay';
  const MIN = 6e4, HR = 36e5, DAY = 864e5;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const now = () => Date.now();

  const ICONS = {
    phone: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
    off: '<path d="M10.1 13.9a14 14 0 0 0 3.732 2.668 1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2 18 18 0 0 1-12.728-5.272"/><path d="M22 2 2 22"/><path d="M4.76 13.582A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 .244.473"/>',
    search: '<path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>',
    x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    zap: '<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
    meta: '<path d="M16.247 7.761a6 6 0 0 1 0 8.478"/><path d="M19.075 4.933a10 10 0 0 1 0 14.134"/><path d="M4.925 19.067a10 10 0 0 1 0-14.134"/><path d="M7.753 16.239a6 6 0 0 1 0-8.478"/><circle cx="12" cy="12" r="2"/>',
    web: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    qr: '<rect width="5" height="5" x="3" y="3" rx="1"/><rect width="5" height="5" x="16" y="3" rx="1"/><rect width="5" height="5" x="3" y="16" rx="1"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/>',
    landing: '<rect width="18" height="7" x="3" y="3" rx="1"/><rect width="9" height="7" x="3" y="14" rx="1"/><rect width="5" height="7" x="16" y="14" rx="1"/>',
    play: '<path d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"/>',
    pause: '<rect x="14" y="3" width="5" height="18" rx="1"/><rect x="5" y="3" width="5" height="18" rx="1"/>',
    star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
    reset: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
    ext: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    mail: '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"/><rect x="2" y="4" width="20" height="16" rx="2"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><path d="M16 3.128a4 4 0 0 1 0 7.744"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><circle cx="9" cy="7" r="4"/>',
    cols: '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="M15 3v18"/>',
    cal: '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    chart: '<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
    audio: '<path d="M2 10v3"/><path d="M6 6v11"/><path d="M10 3v18"/><path d="M14 8v7"/><path d="M18 5v13"/><path d="M22 10v3"/>',
    flame: '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>',
    msg: '<path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"/>',
    bell: '<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
    skip: '<path d="M21 4v16"/><path d="M6.029 4.285A2 2 0 0 0 3 6v12a2 2 0 0 0 3.029 1.715l9.997-5.998a2 2 0 0 0 .003-3.432z"/>',
    queue: '<path d="M11 5h10"/><path d="M11 12h10"/><path d="M11 19h10"/><path d="M4 4h1v5"/><path d="M4 9h2"/><path d="M6.5 20H3.4c0-1 2.6-1.925 2.6-3.5a1.5 1.5 0 0 0-2.6-1.02"/>'
  };
  const icon = (n, cls = '') => `<svg class="i ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;
  const logo = () => '<svg class="logo" viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="currentColor"/><circle cx="9" cy="12" r="3.2" fill="none" stroke="var(--logo-ink)" stroke-width="2"/><path d="M12.2 12H19M16.5 12v2.6" fill="none" stroke="var(--logo-ink)" stroke-width="2" stroke-linecap="round"/></svg>';

  const SOURCES = {
    meta: { label: 'Meta Ads', icon: 'meta', status: 'Connected · 3 campaigns live', camps: ['Free home valuation', 'First-time buyer guide', 'Liberty Village condo launch'] },
    web: { label: 'Website', icon: 'web', status: 'Form live on your site', camps: ['Contact form', 'Home valuation page', 'Listing inquiry: 88 Queens Quay W'] },
    qr: { label: 'QR codes', icon: 'qr', status: '3 codes active', camps: ['Yard sign: 18 Elm Ridge Dr', 'Open house flyer: Leslieville', 'Postcard mailer: Etobicoke'] },
    landing: { label: 'Landing pages', icon: 'landing', status: '3 pages live', camps: ['Call back in 5 minutes', 'Pre-construction VIP list', "Seller's guide download"] }
  };
  const SK = Object.keys(SOURCES);
  const SPEND0 = { 'Free home valuation': 900, 'First-time buyer guide': 650, 'Liberty Village condo launch': 1200, 'Contact form': 0, 'Home valuation page': 0, 'Listing inquiry: 88 Queens Quay W': 0, 'Yard sign: 18 Elm Ridge Dr': 40, 'Open house flyer: Leslieville': 120, 'Postcard mailer: Etobicoke': 850, 'Call back in 5 minutes': 400, 'Pre-construction VIP list': 500, "Seller's guide download": 300 };
  const STAGES = [['new', 'New'], ['contacted', 'Contacted'], ['appointment', 'Booked'], ['showing', 'Showing'], ['offer', 'Offer'], ['closed', 'Closed']];
  const STAGE = Object.fromEntries(STAGES);
  const sIdx = k => STAGES.findIndex(s => s[0] === k);
  const SHOW = { upcoming: 'Upcoming', showed: 'Showed', noshow: 'No-show', cancelled: 'Cancelled' };
  const OUTCOMES = ['Connected', 'Voicemail', 'No answer', 'Booked appointment'];
  const FIRST = ['Priya', 'Marcus', 'Elena', 'Daniel', 'Aisha', 'Kevin', 'Sofia', 'Jordan', 'Mei', 'Omar', 'Hannah', 'Luca', 'Grace', 'Ravi', 'Natalie', 'Tyler', 'Fatima', 'Ethan', 'Chloe', 'Arjun', 'Maya', 'Noah', 'Leila', 'Jason', 'Amara', 'Liam'];
  const LAST = ['Patel', 'Chen', 'Rossi', 'Okafor', 'Singh', 'Martin', 'Kowalski', 'Nguyen', 'Haddad', 'Wong', 'Silva', 'Murphy', 'Kaur', 'Dubois', 'Ahmed', 'Campbell', 'Fraser', 'Ali'];
  const AREAS = ['Etobicoke', 'North York', 'Scarborough', 'Leslieville', 'Mississauga', 'Vaughan', 'Markham', 'Oakville', 'The Annex', 'Liberty Village', 'Brampton', 'Richmond Hill'];
  const TIMELINES = ['ASAP', '1-3 months', '3-6 months', '6-12 months', 'Just browsing'];
  const NOTES = ['Pre-approved with RBC, wants 3 bed near a good school', 'Relocating from Calgary in the spring', 'Wants a valuation before listing in March', 'Condo only, needs parking and a locker', 'Asked about pre-construction deposit structure', 'Needs to sell current home first', 'Wants detached, flexible on area', 'Best time to call is after 6 PM', 'First-time buyer, asked about the land transfer tax rebate', 'Comparing two agents, wants comps by Friday'];

  /* ---------- helpers ---------- */
  function rng(a) { return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const dayStart = (t = now()) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return +d; };
  const dayEnd = () => dayStart() + DAY;
  function hourly(t) { const d = new Date(t); d.setMinutes(0, 0, 0); const h = d.getHours(); if (h < 9) d.setHours(10 + (h % 3)); else if (h > 19) d.setHours(16 + (h % 3)); return +d; }
  const pastHour = t => { let a = hourly(t); while (a > now()) a -= DAY; return a; };
  const futureHour = t => { let a = hourly(t); while (a < now()) a += DAY; return a; };
  const firstName = n => n.split(' ')[0];
  const initials = n => n.split(' ').map(p => p[0]).join('').slice(0, 2).toUpperCase();
  const emailFor = n => { const p = n.toLowerCase().split(' '); return `${p[0]}.${(p[1] || 'x')[0]}@example.com`; };
  const money = k => k >= 1000 ? `$${Math.round(k / 10) / 100}M` : `$${k}k`;
  const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  function span(ms) { const s = Math.max(0, Math.floor(ms / 1000)); if (s < 60) return `${s}s`; const m = Math.floor(s / 60); if (m < 60) return `${m}m ${String(s % 60).padStart(2, '0')}s`; const h = Math.floor(m / 60); if (h < 24) return `${h}h ${String(m % 60).padStart(2, '0')}m`; return `${Math.floor(h / 24)}d ${h % 24}h`; }
  function short(ms) { if (ms < MIN) return `${Math.max(1, Math.round(ms / 1000))}s`; if (ms < 10 * MIN) { const t = Math.round(ms / 1000); return t % 60 ? `${Math.floor(t / 60)}m ${t % 60}s` : `${t / 60}m`; } const m = Math.round(ms / MIN); if (m < 60) return `${m}m`; const h = Math.floor(m / 60); if (h < 24) return m % 60 ? `${h}h ${m % 60}m` : `${h}h`; return `${Math.round(h / 24)}d`; }
  function ago(t) { const d = now() - t; if (d < 45e3) return 'just now'; if (d < HR) return `${Math.max(1, Math.round(d / MIN))}m ago`; if (d < DAY) return `${Math.round(d / HR)}h ago`; const n = Math.round(d / DAY); return n === 1 ? 'yesterday' : `${n}d ago`; }
  function rel(t) { const d = t - now(); if (d < 0) return ago(t); if (d < HR) return `in ${Math.max(1, Math.round(d / MIN))}m`; if (d < DAY) return `in ${Math.round(d / HR)}h`; const n = Math.round(d / DAY); return n === 1 ? 'tomorrow' : `in ${n} days`; }
  const fmtDate = t => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const fmtTime = t => new Date(t).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  const fmtWhen = t => `${new Date(t).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}, ${fmtTime(t)}`;
  function dayLabel(t) { const s = dayStart(t), d = dayStart(); if (s === d) return 'Today'; if (s === dayStart(d - HR)) return 'Yesterday'; if (s === dayStart(d + DAY + HR)) return 'Tomorrow'; return fmtDate(t); }
  const speedClass = ms => ms < 5 * MIN ? 'ok' : ms < 30 * MIN ? 'warn' : 'late';
  const isHot = l => (l.timeline === 'ASAP' || l.timeline === '1-3 months') && l.stage !== 'closed';
  const slug = s => s.toLowerCase().replace(/[^a-z]+/g, '-');
  const autoText = l => `Hi ${firstName(l.name)}, it's ${AGENT}. Got your request about ${l.type === 'Selling' ? 'selling your home' : 'buying'} in ${l.area}. Calling you in a few minutes.`;

  /* ---------- demo data ---------- */
  function seed() {
    const r = rng(416), pick = a => a[Math.floor(r() * a.length)], t0 = now();
    const leads = [], calls = [], used = new Set();
    const FRESH = [[2.6, 'meta'], [11, 'qr'], [26, 'meta'], [97, 'web']];
    const W = ['meta', 'meta', 'meta', 'meta', 'web', 'web', 'qr', 'qr', 'landing', 'landing'];
    for (let i = 0; i < 30; i++) {
      let name;
      do { name = pick(FIRST) + ' ' + pick(LAST); } while (used.has(name));
      used.add(name);
      const fresh = FRESH[i];
      const source = fresh ? fresh[1] : pick(W);
      const createdAt = fresh ? t0 - fresh[0] * MIN : awake(t0 - 3 * HR - Math.pow(r(), 1.5) * 13 * DAY);
      const type = r() < 0.7 ? 'Buying' : 'Selling';
      const l = {
        id: 'l' + i, name, phone: phoneFor(i), email: emailFor(name), source, campaign: pick(SOURCES[source].camps), type, area: pick(AREAS),
        budget: type === 'Buying' ? pick([560, 640, 720, 799, 850, 950, 1100, 1350, 1650]) : pick([890, 1050, 1250, 1480, 1900]),
        timeline: fresh && i < 2 ? 'ASAP' : pick(TIMELINES), stage: 'new', createdAt, firstCallAt: null, followUp: null, appt: null, rating: 0, log: []
      };
      l.log.push({ at: createdAt + 4000, kind: 'sms', text: autoText(l) });
      leads.push(l);
      if (fresh) continue;
      const firstCall = createdAt + (r() < 0.75 ? 1.2 + r() * 8 : 12 + r() * 70) * MIN;
      if (firstCall > t0 - 20 * MIN) continue;
      l.firstCallAt = firstCall;
      let t = firstCall;
      const n = 1 + Math.floor(r() * 3);
      for (let c = 0; c < n && t < t0; c++) {
        const outcome = c === 0 && r() < 0.3 ? 'No answer' : pick(['Connected', 'Connected', 'Voicemail', 'Connected']);
        calls.push({ id: 'c' + calls.length, leadId: l.id, at: t, outcome, duration: outcome === 'Connected' ? 70 + Math.floor(r() * 480) : outcome === 'Voicemail' ? 22 + Math.floor(r() * 18) : 0, note: outcome === 'Connected' ? pick(NOTES) : '' });
        t = awake(t + (5 + r() * 44) * HR, false);
      }
      const s = firstCall - createdAt < 5 * MIN ? r() : r() * 0.6;
      l.stage = s < 0.5 ? 'contacted' : s < 0.68 ? 'appointment' : s < 0.83 ? 'showing' : s < 0.93 ? 'offer' : 'closed';
      if (l.stage === 'appointment') {
        l.appt = { at: futureHour(t0 + (0.3 + r() * 5) * DAY), show: 'upcoming' };
      } else if (l.stage !== 'contacted') {
        l.appt = { at: pastHour(Math.max(firstCall + HR, Math.min(firstCall + (1 + r() * 3) * DAY, t0 - 2 * HR))), show: 'showed' };
        l.rating = 2 + Math.floor(r() * 4);
      } else if (r() < 0.2) {
        l.appt = { at: pastHour(Math.min(firstCall + DAY, t0 - 3 * HR)), show: r() < 0.7 ? 'noshow' : 'cancelled' };
      }
      if (l.stage !== 'closed') {
        const f = hourly(t0 + (r() * 5 - 0.6) * DAY);
        l.followUp = Math.max(f, firstCall + 2 * HR);
      }
      if (r() < 0.4) l.log.push({ at: Math.min(t0 - HR, firstCall + 2 * HR), kind: 'note', text: pick(NOTES) });
    }
    const refillBooked = n => {
      const pool = leads.filter(l => l.stage === 'contacted').sort((a, b) => b.createdAt - a.createdAt);
      while (leads.filter(l => l.stage === 'appointment').length < n && pool.length) { const l = pool.shift(); l.stage = 'appointment'; l.appt = { at: futureHour(t0 + (0.4 + r() * 4) * DAY), show: 'upcoming' }; }
    };
    refillBooked(5);
    [['closed', 2], ['offer', 2], ['showing', 3]].forEach(([k, n]) => {
      const pool = leads.filter(l => l.firstCallAt && sIdx(l.stage) >= 2 && sIdx(l.stage) < sIdx(k)).sort((a, b) => a.createdAt - b.createdAt);
      while (leads.filter(l => l.stage === k).length < n && pool.length) {
        const l = pool.shift();
        l.stage = k;
        if (!l.appt || l.appt.show !== 'showed') { l.appt = { at: pastHour(Math.max(l.firstCallAt + HR, Math.min(l.firstCallAt + 2 * DAY, t0 - 2 * HR))), show: 'showed' }; l.rating = l.rating || 4; }
        if (k === 'closed') l.followUp = null;
      }
    });
    refillBooked(4);
    return { leads, calls, seededAt: t0 };
  }
  function awake(t, cap = true) { const d = new Date(t), h = d.getHours(); if (h < 8) d.setHours(8 + (h % 4)); else if (h > 20) d.setHours(17 + (h % 4)); return cap ? Math.min(+d, now() - 3 * HR) : +d; }
  function phoneFor(i) { return `(${['416', '647', '437', '905'][i % 4]}) 555-01${String((i * 37) % 100).padStart(2, '0')}`; }

  function load() {
    let d = null;
    try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) { d = null; }
    if (!d || !Array.isArray(d.leads) || now() - d.seededAt > 8 * HR) d = seed();
    if (!d.spend) d.spend = Object.assign({}, SPEND0);
    if (typeof d.rate !== 'number') d.rate = 2.5;
    return d;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { /* private mode */ } }

  let db = load();
  save();
  const ui = { view: 'leads', rendered: '', q: '', src: 'all', stage: 'all', appt: 'all', fsrc: 'all', openId: null, call: null, queue: null };

  const byId = id => db.leads.find(l => l.id === id);
  const callsFor = id => db.calls.filter(c => c.leadId === id).sort((a, b) => b.at - a.at);
  const waiting = () => db.leads.filter(l => !l.firstCallAt);
  const isDue = l => l.firstCallAt && l.followUp && l.followUp < dayEnd() && l.stage !== 'closed';
  const dueList = () => db.leads.filter(isDue);
  function lastTouch(l) { let t = l.firstCallAt || l.createdAt; callsFor(l.id).forEach(c => { t = Math.max(t, c.at); }); l.log.forEach(e => { if (e.kind !== 'sms') t = Math.max(t, e.at); }); return t; }

  function makeLead(o) {
    const t = now();
    const l = Object.assign({ id: 'l' + t.toString(36) + Math.floor(Math.random() * 1e5).toString(36), stage: 'new', createdAt: t, firstCallAt: null, followUp: null, appt: null, rating: 0, log: [] }, o);
    l.log.push({ at: t + 4000, kind: 'sms', text: autoText(l) });
    return l;
  }
  function setStage(l, k) {
    if (!l || l.stage === k) return;
    l.stage = k;
    l.log.push({ at: now(), kind: 'stage', text: `Moved to ${STAGE[k]}` });
    if (k === 'appointment' && (!l.appt || l.appt.show !== 'upcoming')) l.appt = { at: futureHour(dayStart() + DAY + 14 * HR), show: 'upcoming' };
    if (k === 'closed') l.followUp = null;
  }

  /* ---------- small UI pieces ---------- */
  const srcTag = k => `<span class="src s-${k}"><i class="dot"></i>${SOURCES[k].label}</span>`;
  const stageTag = k => `<span class="stage st-${k}"><span class="pips">${STAGES.map((s, i) => `<i class="${i <= sIdx(k) ? 'f' : ''}"></i>`).join('')}</span>${STAGE[k]}</span>`;
  const hotTag = l => isHot(l) ? `<span class="hot" title="Wants to move within 3 months">${icon('flame')}Hot</span>` : '';
  const stat = (label, value, tone = '') => `<div class="stat ${tone}"><span class="stat-l">${label}</span><span class="stat-v">${value}</span></div>`;
  function speedPill(l) {
    if (!l.firstCallAt) { const d = now() - l.createdAt; return `<span class="speed live ${speedClass(d)}" data-since="${l.createdAt}">${icon('clock')}<span>${span(d)}</span></span>`; }
    const d = l.firstCallAt - l.createdAt;
    return `<span class="speed done ${speedClass(d)}">${icon('check')}Called in ${short(d)}</span>`;
  }
  const sparkBars = id => { let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0; const r = rng(h); return Array.from({ length: 30 }, () => `<i style="--h:${Math.round(20 + r() * 80)}%"></i>`).join(''); };

  /* ---------- shell ---------- */
  const VIEWS = { leads: ['Leads', 'users'], pipeline: ['Pipeline', 'cols'], appointments: ['Appointments', 'cal'], calls: ['Calls', 'audio'], reports: ['Reports', 'chart'], sources: ['Sources', 'meta'] };
  function shell(inner) {
    const w = waiting().length;
    return `<header class="top">
      <a class="brand" href="#/leads" aria-label="Mr Real Estate 416">${logo()}<span class="brand-n">Mr Real Estate<b>416</b></span></a>
      <nav class="nav" aria-label="Main">${Object.keys(VIEWS).map(k => `<a href="#/${k}" class="${ui.view === k ? 'on' : ''}">${icon(VIEWS[k][1])}<span>${VIEWS[k][0]}</span>${k === 'leads' && w ? `<b class="badge">${w}</b>` : ''}</a>`).join('')}</nav>
      <div class="top-r">
        <span class="lv"><i></i>Meta Ads live</span>
        <div class="sim"><button class="btn btn-dark" data-act="simmenu" aria-haspopup="true">${icon('zap')}<span>Simulate a lead</span></button>
          <div class="menu" hidden><small>Send a test lead from</small>${SK.map(k => `<button data-act="sim" data-src="${k}"><i class="dot s-${k}"></i>${SOURCES[k].label}</button>`).join('')}</div></div>
        <span class="avatar" title="${AGENT} K.">TK</span>
      </div>
    </header>
    <main class="main ${ui.view === 'pipeline' ? 'wide' : ''}">${inner}</main>`;
  }

  /* ---------- leads ---------- */
  function filteredLeads() {
    const q = ui.q.trim().toLowerCase();
    return db.leads.filter(l => (ui.src === 'all' || l.source === ui.src) && (ui.stage === 'all' || l.stage === ui.stage) && (!q || [l.name, l.phone, l.email, l.area, l.campaign].join(' ').toLowerCase().includes(q))).sort((a, b) => b.createdAt - a.createdAt);
  }
  function leadRows() {
    const rows = filteredLeads();
    if (!rows.length) return `<div class="empty"><b>No leads match.</b><span>Try another source or clear the search.</span><button class="btn" data-act="clearfilters">Clear filters</button></div>`;
    return rows.map((l, i) => `<div class="tr row lead ${l.firstCallAt ? '' : 'uncalled'}" data-act="open" data-id="${l.id}" id="row-${l.id}" style="--i:${Math.min(i, 14)}">
      <span class="c-name"><b><span class="nm">${esc(l.name)}</span>${hotTag(l)}</b><small>${esc(l.phone)}</small></span>
      <span class="c-src">${srcTag(l.source)}<small>${esc(l.campaign)}</small></span>
      <span class="c-type"><span class="type t-${l.type.toLowerCase()}">${l.type}</span></span>
      <span class="c-area">${esc(l.area)}</span>
      <span class="c-budget num">${money(l.budget)}</span>
      <span class="c-time">${esc(l.timeline)}</span>
      <span class="c-stage">${stageTag(l.stage)}</span>
      <span class="c-speed">${speedPill(l)}${isDue(l) ? `<small class="due">${icon('bell')}Follow-up due</small>` : ''}</span>
      <span class="c-act"><button class="call-btn" data-act="call" data-id="${l.id}" aria-label="Call ${esc(l.name)}">${icon('phone')}</button></span>
    </div>`).join('');
  }
  function sourceMix() {
    const recent = db.leads.filter(l => l.createdAt > now() - 30 * DAY);
    const n = k => recent.filter(l => l.source === k).length;
    return `<div class="bar">${SK.map((k, i) => n(k) ? `<i class="s-${k}" style="flex:${n(k)};animation-delay:${i * 80}ms" title="${SOURCES[k].label}: ${n(k)}"></i>` : '').join('')}</div>
      <div class="legend">${SK.map(k => `<span><i class="dot s-${k}"></i>${SOURCES[k].label} <b>${n(k)}</b></span>`).join('')}</div>`;
  }
  function viewLeads() {
    const L = db.leads, w = waiting(), due = dueList(), today = dayStart();
    const called = L.filter(l => l.firstCallAt && l.createdAt > now() - 30 * DAY);
    const avg = called.length ? called.reduce((s, l) => s + (l.firstCallAt - l.createdAt), 0) / called.length : 0;
    const h = new Date().getHours();
    const part = h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening';
    const qn = w.length + due.length;
    const line = w.length
      ? `<b>${w.length} ${w.length === 1 ? 'lead is' : 'leads are'} waiting for a call</b>${due.length ? ` and ${due.length} follow-up${due.length === 1 ? ' is' : 's are'} due today` : ''}. Whoever calls first usually wins the client.`
      : due.length ? `Every new lead has been called. <b>${due.length} follow-up${due.length === 1 ? ' is' : 's are'} due today.</b>` : 'Every lead has been called and nothing is due. Nice work.';
    const chip = (k, label, n) => `<button class="chip ${ui.src === k ? 'on' : ''}" data-act="src" data-src="${k}">${k !== 'all' ? `<i class="dot s-${k}"></i>` : ''}${label}<span class="n">${n}</span></button>`;
    return `<section class="page">
      <div class="hello"><div><h1>Good ${part}, ${AGENT}</h1><p>${line}</p></div>
        ${qn && !ui.queue ? `<button class="btn btn-go btn-lg" data-act="queue">${icon('queue')}Start call queue<span class="q-n">${qn}</span></button>` : ''}</div>
      <div class="stats">
        ${stat('New today', L.filter(l => l.createdAt >= today).length)}
        ${stat('Waiting for a call', w.length, w.length ? 'alarm' : '')}
        ${stat('Follow-ups due', due.length)}
        ${stat('Avg speed to lead', avg ? short(avg) : 'None yet', avg ? speedClass(avg) : '')}
        <div class="stat mix"><span class="stat-l">Where leads came from, last 30 days</span>${sourceMix()}</div>
      </div>
      <div class="toolbar">
        <label class="search">${icon('search')}<input data-in="q" data-fk="q" placeholder="Search name, phone, email or area" value="${esc(ui.q)}" aria-label="Search leads"></label>
        <div class="chips">${chip('all', 'All', L.length)}${SK.map(k => chip(k, SOURCES[k].label, L.filter(l => l.source === k).length)).join('')}</div>
        <select class="select" data-ch="stagefilter" aria-label="Filter by stage"><option value="all">All stages</option>${STAGES.map(([k, v]) => `<option value="${k}" ${ui.stage === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
      </div>
      <div class="table leads-table">
        <div class="tr th"><span class="c-name">Lead</span><span class="c-src">Source</span><span class="c-type">Looking to</span><span class="c-area">Area</span><span class="c-budget">Budget</span><span class="c-time">Timeline</span><span class="c-stage">Stage</span><span class="c-speed">Speed to lead</span><span class="c-act"></span></div>
        <div id="rows">${leadRows()}</div>
      </div>
    </section>`;
  }

  /* ---------- pipeline ---------- */
  function card(l) {
    return `<div class="card" draggable="true" data-act="open" data-id="${l.id}" data-drag="${l.id}">
      <div class="card-t"><b>${esc(l.name)}</b><span class="num">${money(l.budget)}</span></div>
      <div class="card-m">${srcTag(l.source)}<span class="card-area">${esc(l.area)}</span></div>
      <div class="card-f"><span>${l.firstCallAt ? (isDue(l) ? `<span class="due">${icon('bell')}Follow-up due</span>` : `Last touch ${ago(lastTouch(l))}`) : speedPill(l)}</span>${hotTag(l)}</div>
    </div>`;
  }
  function viewPipeline() {
    const open = db.leads.filter(l => l.stage !== 'closed');
    const won = db.leads.filter(l => l.stage === 'closed');
    return `<section class="page">
      <div class="hello"><div><h1>Pipeline</h1><p><b>${money(open.reduce((s, l) => s + l.budget, 0))}</b> in play across ${open.length} leads, <b>${money(won.reduce((s, l) => s + l.budget, 0))}</b> closed. Drag a card to move it.</p></div></div>
      <div class="board">${STAGES.map(([k]) => {
        const ls = db.leads.filter(l => l.stage === k).sort((a, b) => b.createdAt - a.createdAt);
        return `<div class="col" data-drop="${k}">
          <div class="col-h">${stageTag(k)}<span class="col-n">${ls.length}</span><span class="col-sum num">${ls.length ? money(ls.reduce((s, l) => s + l.budget, 0)) : ''}</span></div>
          <div class="col-b">${ls.map(card).join('') || '<div class="col-empty">Drop a lead here</div>'}</div>
        </div>`;
      }).join('')}</div>
    </section>`;
  }

  /* ---------- appointments ---------- */
  const showSelect = l => `<select class="show-sel sh-${l.appt.show}" data-ch="show" data-id="${l.id}" aria-label="Did they show up?">${Object.keys(SHOW).map(k => `<option value="${k}" ${k === l.appt.show ? 'selected' : ''}>${SHOW[k]}</option>`).join('')}</select>`;
  const stars = l => `<span class="stars" role="group" aria-label="Your rating">${[1, 2, 3, 4, 5].map(v => `<button class="${v <= l.rating ? 'on' : ''}" data-act="rate" data-id="${l.id}" data-v="${v}" aria-label="${v} star${v > 1 ? 's' : ''}">${icon('star')}</button>`).join('')}</span>`;
  function viewAppts() {
    const A = db.leads.filter(l => l.appt), t = now();
    const cnt = k => A.filter(l => l.appt.show === k).length;
    const showed = cnt('showed'), noshow = cnt('noshow');
    const rate = showed + noshow ? Math.round(showed / (showed + noshow) * 100) : 0;
    const up = A.filter(l => l.appt.show === 'upcoming').sort((a, b) => a.appt.at - b.appt.at);
    const rest = A.filter(l => l.appt.show !== 'upcoming').sort((a, b) => b.appt.at - a.appt.at);
    const list = [...up, ...rest].filter(l => ui.appt === 'all' || l.appt.show === ui.appt);
    const f = (k, label, n) => `<button class="chip ${ui.appt === k ? 'on' : ''}" data-act="appt" data-f="${k}">${label}<span class="n">${n}</span></button>`;
    const next = up.find(l => l.appt.at > t);
    return `<section class="page">
      <div class="hello"><div><h1>Appointments</h1><p>${next ? `Next up: <b>${esc(next.name)}</b>, ${fmtWhen(next.appt.at)}.` : 'Nothing booked yet.'} Change “Showed up?” right in the list.</p></div></div>
      <div class="stats">
        ${stat('Upcoming', up.length)}
        ${stat('Show rate', rate + '%', rate >= 60 ? 'ok' : 'warn')}
        ${stat('No-shows to rebook', noshow, noshow ? 'alarm' : '')}
        ${stat('Cancelled', cnt('cancelled'))}
      </div>
      <div class="toolbar"><div class="chips">${f('all', 'All', A.length)}${f('upcoming', 'Upcoming', up.length)}${f('showed', 'Showed', showed)}${f('noshow', 'No-show', noshow)}${f('cancelled', 'Cancelled', cnt('cancelled'))}</div></div>
      <div class="table appt-table">
        <div class="tr th"><span class="c-when">Booked for</span><span class="c-name">Lead</span><span class="c-type">Looking to</span><span class="c-show">Showed up?</span><span class="c-budget">Budget</span><span class="c-time">Timeline</span><span class="c-rate">Your rating</span><span class="c-stage">Stage</span><span class="c-act"></span></div>
        ${list.length ? list.map((l, i) => `<div class="tr row ap" data-act="open" data-id="${l.id}" style="--i:${Math.min(i, 14)}">
          <span class="c-when"><b>${fmtWhen(l.appt.at)}</b><small>${rel(l.appt.at)}</small></span>
          <span class="c-name"><b><span class="nm">${esc(l.name)}</span>${hotTag(l)}</b><small>${srcTag(l.source)}</small></span>
          <span class="c-type"><span class="type t-${l.type.toLowerCase()}">${l.type}</span></span>
          <span class="c-show">${showSelect(l)}</span>
          <span class="c-budget num">${money(l.budget)}</span>
          <span class="c-time">${esc(l.timeline)}</span>
          <span class="c-rate">${stars(l)}</span>
          <span class="c-stage">${stageTag(l.stage)}</span>
          <span class="c-act"><button class="call-btn" data-act="call" data-id="${l.id}" aria-label="Call ${esc(l.name)}">${icon('phone')}</button></span>
        </div>`).join('') : `<div class="empty"><b>Nothing here yet.</b><span>Pick another filter.</span></div>`}
      </div>
    </section>`;
  }

  /* ---------- calls ---------- */
  function player(c) {
    const b = sparkBars(c.id);
    return `<button class="rec" data-act="play" data-cid="${c.id}" aria-label="Play recording" title="Demo recording, no audio">${icon('play')}</button><span class="wave" id="w-${c.id}"><span class="bars">${b}</span><span class="prog"><span class="bars">${b}</span></span></span>`;
  }
  function viewCalls() {
    const C = db.calls.slice().sort((a, b) => b.at - a.at), today = dayStart();
    const td = C.filter(c => c.at >= today), talk = td.reduce((s, c) => s + c.duration, 0);
    const wk = C.filter(c => c.at > now() - 7 * DAY);
    const conn = wk.length ? Math.round(wk.filter(c => c.outcome === 'Connected' || c.outcome === 'Booked appointment').length / wk.length * 100) : 0;
    return `<section class="page">
      <div class="hello"><div><h1>Calls</h1><p>Every call logs itself with the time, length, outcome and recording.</p></div></div>
      <div class="stats">
        ${stat('Calls today', td.length)}
        ${stat('Talk time today', talk ? short(talk * 1000) : '0m')}
        ${stat('Connect rate, 7 days', conn + '%')}
        ${stat('Recorded', C.filter(c => c.duration > 20).length)}
      </div>
      <div class="table calls-table">
        <div class="tr th"><span class="c-when">When</span><span class="c-name">Lead</span><span class="c-out">Outcome</span><span class="c-len">Length</span><span class="c-rec">Recording</span><span class="c-note">Notes</span></div>
        ${C.slice(0, 80).map((c, i) => { const l = byId(c.leadId); if (!l) return ''; return `<div class="tr row call" data-act="open" data-id="${l.id}" style="--i:${Math.min(i, 14)}">
          <span class="c-when"><b>${fmtTime(c.at)}</b><small>${dayLabel(c.at)}</small></span>
          <span class="c-name"><b><span class="nm">${esc(l.name)}</span></b><small>${esc(l.phone)}</small></span>
          <span class="c-out"><span class="out o-${slug(c.outcome)}">${c.outcome}</span></span>
          <span class="c-len num">${mmss(c.duration)}</span>
          <span class="c-rec">${c.duration > 20 ? player(c) : '<small class="muted">No recording</small>'}</span>
          <span class="c-note">${c.note ? esc(c.note) : '<small class="muted">No notes</small>'}</span>
        </div>`; }).join('')}
      </div>
    </section>`;
  }

  /* ---------- sources ---------- */
  function viewSources() {
    const t = now(), end = dayEnd();
    return `<section class="page">
      <div class="hello"><div><h1>Lead sources</h1><p>Every lead lands in one inbox, tagged with exactly where it came from.</p></div></div>
      <div class="sources">${SK.map((k, si) => {
        const S = SOURCES[k], ls = db.leads.filter(l => l.source === k);
        const days = Array.from({ length: 14 }, (_, i) => { const e = end - (13 - i) * DAY; return ls.filter(l => l.createdAt >= e - DAY && l.createdAt < e).length; });
        const max = Math.max(1, ...days);
        return `<article class="source s-${k}" style="--i:${si}">
          <div class="source-h"><span class="source-i">${icon(S.icon)}</span><div><h3>${S.label}</h3><p class="status"><i></i>${S.status}</p></div>${k === 'landing' ? `<a class="src-link" href="#/form" target="_blank" rel="noopener" title="Open the landing page in a new tab">${icon('ext')}Preview</a>` : ''}</div>
          <div class="source-n"><span class="big num">${ls.filter(l => l.createdAt > t - 30 * DAY).length}</span><span>leads in 30 days</span></div>
          <div class="spark" title="Last 14 days">${days.map((d, j) => `<i class="${d ? '' : 'z'}" style="height:${d ? Math.max(14, Math.round(d / max * 100)) : 6}%;--j:${j}"></i>`).join('')}</div>
          <ul class="camps">${S.camps.map(c => `<li><span>${esc(c)}</span><b>${ls.filter(l => l.campaign === c).length}</b></li>`).join('')}</ul>
          <div class="source-a"><button class="btn" data-act="sim" data-src="${k}">${icon('zap')}Send a test lead</button></div>
        </article>`;
      }).join('')}</div>
      <div class="how"><div><h3>How it plugs in for real</h3><ul>
        <li><b>Meta Ads</b> sends every lead form fill to your CRM the second it's submitted.</li>
        <li><b>Website and landing page forms</b> post straight into the same inbox.</li>
        <li><b>Every QR code</b> gets its own tracked link, so you know which sign or flyer worked.</li>
        <li><b>Calls</b> go out from the browser, get recorded and log themselves.</li>
      </ul></div><button class="btn btn-ghost" data-act="reset">${icon('reset')}Reset demo data</button></div>
    </section>`;
  }

  /* ---------- landing page (public form) ---------- */
  function renderForm() {
    document.body.classList.add('is-form');
    ui.rendered = 'form';
    const opt = (a, f = v => v) => a.map(v => `<option value="${esc(v)}">${esc(f(v))}</option>`).join('');
    app.innerHTML = `<div class="lp">
      <header class="lp-top">${logo()}<span class="lp-brand">Mr Real Estate<b>416</b></span><span class="lp-who">${AGENT} K. · Toronto Realtor</span></header>
      <div class="lp-wrap">
        <div class="lp-copy">
          <p class="lp-k">Toronto and the GTA</p>
          <h1>Buying or selling? Get a call back in 5 minutes.</h1>
          <p>Tell me what you're after. I'll call you today with real numbers for your area, no pressure.</p>
          <ul class="lp-pts"><li>${icon('check')}Free home valuation</li><li>${icon('check')}Pre-construction VIP access</li><li>${icon('check')}Straight answers, no pressure</li></ul>
        </div>
        <form class="lp-form" id="lpform" autocomplete="on">
          <div class="seg" role="radiogroup" aria-label="I'm"><label><input type="radio" name="type" value="Buying" checked><span>I'm buying</span></label><label><input type="radio" name="type" value="Selling"><span>I'm selling</span></label></div>
          <label class="f"><span>Full name</span><input name="name" required autocomplete="name" placeholder="Jane Smith"></label>
          <div class="f2"><label class="f"><span>Phone</span><input name="phone" required type="tel" autocomplete="tel" placeholder="(416) 555-0123"></label><label class="f"><span>Email</span><input name="email" type="email" autocomplete="email" placeholder="jane@email.com"></label></div>
          <div class="f2"><label class="f"><span>Area</span><select name="area">${opt(AREAS)}</select></label><label class="f"><span>Price range</span><select name="budget">${opt([600, 800, 1000, 1300, 1700], v => (v < 1000 ? 'Up to ' : 'Around ') + money(v))}</select></label></div>
          <label class="f"><span>Timeline</span><select name="timeline">${opt(TIMELINES)}</select></label>
          <button class="btn btn-go btn-lg" type="submit">Get my call back</button>
          <p class="lp-fine">Demo landing page. Nothing you type leaves this browser.</p>
        </form>
      </div>
    </div>`;
    $('#lpform').addEventListener('submit', e => {
      e.preventDefault();
      const f = new FormData(e.target);
      db = load();
      const l = makeLead({ name: String(f.get('name')).trim() || 'New lead', phone: String(f.get('phone')).trim(), email: String(f.get('email') || '').trim(), type: f.get('type'), area: f.get('area'), budget: +f.get('budget'), timeline: f.get('timeline'), source: 'landing', campaign: 'Call back in 5 minutes' });
      db.leads.unshift(l);
      save();
      e.target.outerHTML = `<div class="lp-form lp-done"><span class="tick">${icon('check')}</span><h2>Got it, ${esc(firstName(l.name))}.</h2><p>Expect a call in the next few minutes.</p><p class="lp-fine">Demo tip: switch back to your CRM tab. This lead is already in the inbox with its speed-to-lead timer running.</p><button class="btn" data-act="formagain">Send another</button></div>`;
    });
  }

  /* ---------- drawer ---------- */
  function drawerHTML(l) {
    const t = now(), calls = callsFor(l.id);
    const ev = [{ at: l.createdAt, kind: 'in', html: `Came in from <b>${SOURCES[l.source].label}</b> · ${esc(l.campaign)}` }]
      .concat(calls.map(c => ({ at: c.at, kind: 'call', html: `<b>Call · ${c.outcome}</b>${c.duration ? ` · ${mmss(c.duration)}` : ''}${c.note ? `<p>${esc(c.note)}</p>` : ''}` })))
      .concat(l.log.map(e => ({ at: e.at, kind: e.kind, html: e.kind === 'note' ? `<b>Note</b><p>${esc(e.text)}</p>` : e.kind === 'sms' ? `<b>Auto-text sent</b><p>“${esc(e.text)}”</p>` : esc(e.text) })))
      .sort((a, b) => b.at - a.at);
    const d = l.firstCallAt ? l.firstCallAt - l.createdAt : t - l.createdAt;
    return `<div class="d-head"><div>${srcTag(l.source)}<h2>${esc(l.name)}</h2>
        <p class="d-contact"><a href="tel:${esc(l.phone.replace(/[^0-9+]/g, ''))}">${icon('phone')}${esc(l.phone)}</a>${l.email ? `<span>${icon('mail')}${esc(l.email)}</span>` : ''}</p></div>
        <button class="icon-btn" data-act="close" aria-label="Close">${icon('x')}</button></div>
      <div class="d-speed">${l.firstCallAt
        ? `<div><small>Speed to lead</small><span class="d-done ${speedClass(d)}">${icon('check')}Called in ${short(d)}</span></div>`
        : `<div><small>Waiting for a call</small><span class="speed live ${speedClass(d)}" data-since="${l.createdAt}">${icon('clock')}<span>${span(d)}</span></span></div>`}
        <button class="btn btn-go btn-lg" data-act="call" data-id="${l.id}">${icon('phone')}${l.firstCallAt ? 'Call again' : 'Call now'}</button></div>
      <div class="d-sec"><h4>Stage</h4><div class="stagebar">${STAGES.map(([k, v]) => `<button class="${k === l.stage ? 'on' : sIdx(k) < sIdx(l.stage) ? 'past' : ''}" data-act="stage" data-id="${l.id}" data-stage="${k}">${v}</button>`).join('')}</div></div>
      <dl class="d-grid">
        <div><dt>Looking to</dt><dd>${l.type} ${hotTag(l)}</dd></div><div><dt>Area</dt><dd>${esc(l.area)}</dd></div>
        <div><dt>Budget</dt><dd>${money(l.budget)}</dd></div><div><dt>Timeline</dt><dd>${esc(l.timeline)}</dd></div>
        <div><dt>Came in</dt><dd>${dayLabel(l.createdAt)}, ${fmtTime(l.createdAt)}</dd></div>
        <div><dt>Next follow-up</dt><dd class="${isDue(l) ? 'due-t' : ''}">${l.followUp ? `${dayLabel(l.followUp)}, ${fmtTime(l.followUp)}` : 'Not set'}</dd></div>
      </dl>
      <div class="d-sec"><h4>Appointment</h4>${l.appt
        ? `<div class="appt"><div><b>${fmtWhen(l.appt.at)}</b><small>${rel(l.appt.at)}</small></div>${showSelect(l)}</div>`
        : `<div class="book"><input class="field" type="datetime-local" id="bookAt" value="${bookDefault()}" aria-label="Appointment time"><button class="btn" data-act="book" data-id="${l.id}">${icon('cal')}Book</button></div>`}</div>
      <div class="d-sec"><h4>Add a note</h4><div class="note"><textarea class="field" id="noteTxt" rows="2" placeholder="Pre-approved, wants 3 bed near a good school"></textarea><button class="btn" data-act="note" data-id="${l.id}">Save note</button></div></div>
      <div class="d-sec"><h4>Activity</h4><ol class="feed">${ev.map(e => `<li class="ev ev-${e.kind} s-${l.source}"><i></i><div>${e.html}<small>${dayLabel(e.at)}, ${fmtTime(e.at)} · ${ago(e.at)}</small></div></li>`).join('')}</ol></div>`;
  }
  function bookDefault() { const d = new Date(dayStart() + DAY + 14 * HR); const p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T14:00`; }
  function renderDrawer() {
    const host = $('#drawer'), panel = host.querySelector('.drawer-p');
    const l = ui.openId ? byId(ui.openId) : null;
    if (!l) { host.classList.remove('open'); document.body.classList.remove('drawer-open'); panel.dataset.id = ''; return; }
    const same = panel.dataset.id === l.id;
    const keep = same ? panel.scrollTop : 0;
    const draft = same && $('#noteTxt') ? $('#noteTxt').value : '';
    panel.dataset.id = l.id;
    panel.innerHTML = drawerHTML(l);
    panel.scrollTop = keep;
    if (draft) $('#noteTxt').value = draft;
    document.body.classList.add('drawer-open');
    if (!host.classList.contains('open')) requestAnimationFrame(() => host.classList.add('open'));
  }

  /* ---------- dialer + call queue ---------- */
  function guide(l) {
    const f = firstName(l.name), c = l.campaign;
    const hook = { meta: 'You just filled out my form on Facebook', web: 'You reached out on my website', landing: 'You asked for a call back on my page', qr: `You scanned the code on my ${c.split(':')[0].toLowerCase()}` }[l.source];
    return l.type === 'Selling'
      ? [['Open', `“Hi ${f}, it's ${AGENT}. ${hook}. Got two minutes?”`], ['Ask', 'When do you want to move, and is the next place sorted?'], ['Book', '“I can do a free valuation visit this week. Tuesday or Thursday?”']]
      : [['Open', `“Hi ${f}, it's ${AGENT}. ${hook}. Got two minutes?”`], ['Ask', `Pre-approved yet? Must-haves in ${l.area}?`], ['Book', `“I can show you a few around ${money(l.budget)} this weekend. Saturday or Sunday?”`]];
  }
  function dialerHTML() {
    const c = ui.call, l = byId(c.id);
    const q = ui.queue ? `<div class="qbar"><span>${icon('queue')}Call queue</span><b class="num">${Math.min(ui.queue.i + 1, ui.queue.ids.length)} of ${ui.queue.ids.length}</b><button data-act="stopq">Stop</button></div>` : '';
    const head = sub => `<div class="dial-h"><span class="ava">${initials(l.name)}</span><div>${sub}<b>${esc(l.name)}</b><span class="dial-num">${esc(l.phone)} · ${SOURCES[l.source].label}</span></div>${c.phase === 'live' ? `<span class="dial-t num" id="dialT">${mmss(Math.round((now() - c.connectedAt) / 1000))}</span>` : ''}</div>`;
    if (c.phase === 'next') {
      return `<div class="dial">${q}<small class="dial-k">Next up, dialing in 3 seconds</small>${head('')}<div class="count"><i></i></div>
        <div class="dial-row"><button class="btn btn-dark" data-act="skip">${icon('skip')}Skip</button><button class="btn btn-go" data-act="dialnext">${icon('phone')}Call now</button></div></div>`;
    }
    if (c.phase === 'wrap') {
      return `<div class="dial">${q}${head(`<small>Call ended · ${mmss(c.secs)}</small>`)}
        <p class="dial-q">How did it go?</p>
        <div class="outs">${OUTCOMES.map(o => `<button class="out-btn ${c.outcome === o ? 'on' : ''}" data-act="outcome" data-o="${o}">${o}</button>`).join('')}</div>
        <textarea class="field" id="callNote" rows="2" placeholder="Quick note for next time"></textarea>
        <button class="btn btn-go btn-lg w" data-act="savecall">${icon('check')}Save to ${esc(firstName(l.name))}'s timeline</button></div>`;
    }
    return `<div class="dial">${q}${head(c.phase === 'ring' ? '<small>Calling…</small>' : '<small><span class="rec-dot">REC</span>On call</small>')}
      <div class="eq ${c.phase}">${Array.from({ length: 30 }, (_, i) => `<i style="--d:${((i * 0.137) % 1).toFixed(3)};--h:${10 + ((i * 53) % 30)}px"></i>`).join('')}</div>
      <div class="guide"><small>Call guide</small><ol>${guide(l).map(([k, v]) => `<li><b>${k}</b><span>${esc(v)}</span></li>`).join('')}</ol></div>
      <div class="dial-a"><button class="hang" data-act="hangup" aria-label="Hang up">${icon('off')}</button></div></div>`;
  }
  function renderDialer() {
    const host = $('#dialer');
    if (!ui.call || !byId(ui.call.id)) { ui.call = null; host.classList.remove('on'); return; }
    host.innerHTML = dialerHTML();
    host.className = 'on ph-' + ui.call.phase;
  }
  function startCall(id) {
    if (ui.call && ui.call.phase !== 'next') { toast('Finish the current call first'); return; }
    if (ui.call && ui.call.phase === 'next' && ui.call.id !== id) ui.queue = null;
    clearTimeout(ui.nextT);
    if (!byId(id)) return;
    ui.call = { id, phase: 'ring', start: now() };
    renderDialer();
    clearTimeout(ui.ringT);
    ui.ringT = setTimeout(() => { if (ui.call && ui.call.id === id && ui.call.phase === 'ring') { ui.call.phase = 'live'; ui.call.connectedAt = now(); renderDialer(); } }, 2400);
  }
  function hangup() {
    const c = ui.call; if (!c) return;
    clearTimeout(ui.ringT);
    c.secs = c.connectedAt ? Math.max(1, Math.round((now() - c.connectedAt) / 1000)) : 0;
    c.outcome = c.connectedAt ? 'Connected' : 'No answer';
    c.phase = 'wrap';
    renderDialer();
  }
  function queueNext() {
    ui.queue.i++;
    if (ui.queue.i < ui.queue.ids.length) {
      ui.call = { id: ui.queue.ids[ui.queue.i], phase: 'next' };
      clearTimeout(ui.nextT);
      ui.nextT = setTimeout(() => { if (ui.call && ui.call.phase === 'next') startCall(ui.call.id); }, 3200);
      return true;
    }
    ui.queue = null; ui.call = null;
    return false;
  }
  function saveCall() {
    const c = ui.call; if (!c) return;
    const l = byId(c.id);
    const note = $('#callNote') ? $('#callNote').value.trim() : '';
    const outcome = c.outcome || 'Connected';
    db.calls.push({ id: 'c' + now().toString(36), leadId: l.id, at: c.start, duration: c.secs || 0, outcome, note });
    const wasFirst = !l.firstCallAt;
    if (wasFirst) l.firstCallAt = c.start;
    if (outcome === 'Booked appointment') {
      if (sIdx(l.stage) < sIdx('appointment')) setStage(l, 'appointment');
      else l.appt = { at: futureHour(dayStart() + DAY + 14 * HR), show: 'upcoming' };
      l.log.push({ at: now(), kind: 'appt', text: `Booked for ${fmtWhen(l.appt.at)}` });
      l.followUp = null;
    } else {
      if (l.stage === 'new') setStage(l, 'contacted');
      l.followUp = futureHour(now() + (outcome === 'Connected' ? 3 : 1) * DAY);
    }
    save();
    const msg = wasFirst ? `Logged. You called ${firstName(l.name)} in ${short(l.firstCallAt - l.createdAt)}.` : `Call logged for ${firstName(l.name)}.`;
    ui.call = null;
    const more = ui.queue ? queueNext() : null;
    renderDialer(); render(); toast(msg);
    if (more === false) setTimeout(() => toast('Queue done. Everyone got a call.'), 700);
  }
  function startQueue() {
    if (ui.call) { toast('Finish the current call first'); return; }
    const ids = waiting().sort((a, b) => b.createdAt - a.createdAt).concat(dueList().sort((a, b) => a.followUp - b.followUp)).map(l => l.id);
    if (!ids.length) { toast('Nobody waiting. Nice work.'); return; }
    ui.queue = { ids, i: 0 };
    startCall(ids[0]);
  }

  /* ---------- toasts + live arrivals ---------- */
  function toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast msg';
    el.innerHTML = `${icon('check')}<span>${esc(msg)}</span>`;
    $('#toasts').prepend(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 400); }, 3200);
  }
  function toastLead(l) {
    const el = document.createElement('div');
    el.className = `toast s-${l.source}`;
    el.innerHTML = `<span class="toast-i">${icon(SOURCES[l.source].icon)}</span><div class="toast-b"><small>New lead · ${SOURCES[l.source].label}</small><b>${esc(l.name)}</b><span>${esc(l.campaign)}</span><span>${l.type} · ${money(l.budget)} · ${esc(l.area)}</span></div><div class="toast-a"><button class="btn btn-go btn-sm" data-act="call" data-id="${l.id}">${icon('phone')}Call</button><button class="btn btn-ghost btn-sm" data-act="open" data-id="${l.id}">View</button></div>`;
    $('#toasts').prepend(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 400); }, 9000);
  }
  function arrive(l) {
    toastLead(l);
    const row = $('#row-' + l.id);
    if (row) row.classList.add('fresh');
  }
  function simLead(src) {
    const r = Math.random, pick = a => a[Math.floor(r() * a.length)];
    let name, n = 0;
    do { name = pick(FIRST) + ' ' + pick(LAST); } while (db.leads.some(l => l.name === name) && n++ < 40);
    const type = r() < 0.7 ? 'Buying' : 'Selling';
    const l = makeLead({ name, phone: `(${pick(['416', '647', '437'])}) 555-01${String(Math.floor(r() * 100)).padStart(2, '0')}`, email: emailFor(name), source: src, campaign: pick(SOURCES[src].camps), type, area: pick(AREAS), budget: type === 'Buying' ? pick([620, 700, 850, 990, 1200]) : pick([950, 1150, 1400]), timeline: pick(['ASAP', '1-3 months', '1-3 months', '3-6 months']) });
    db.leads.unshift(l);
    save(); render(); arrive(l);
  }
  function autoArrivals() {
    try { if (sessionStorage.getItem('kl-auto')) return; sessionStorage.setItem('kl-auto', '1'); } catch (e) { /* ignore */ }
    let n = 0;
    const go = () => {
      if (ui.rendered === 'form' || ui.call) { setTimeout(go, 15000); return; }
      simLead(['meta', 'qr', 'meta'][n]);
      if (++n < 3) setTimeout(go, 95000);
    };
    setTimeout(go, 9000);
  }

  /* ---------- reports: is the ad money working? ---------- */
  const cash = n => n >= 1e6 ? `$${Math.round(n / 1e5) / 10}M` : n >= 1e4 ? `$${Math.round(n / 100) / 10}k` : `$${Math.round(n).toLocaleString('en-US')}`;
  const times = x => x >= 10 ? `${Math.round(x)}x` : `${Math.round(x * 10) / 10}x`;
  const comm = l => l.budget * 1000 * (db.rate || 0) / 100;
  const recent = () => db.leads.filter(l => l.createdAt >= now() - 30 * DAY);
  function funnelOf(ls) {
    return [
      ['Leads', ls.length],
      ['Called', ls.filter(l => l.firstCallAt).length],
      ['Booked', ls.filter(l => l.appt || sIdx(l.stage) >= sIdx('appointment')).length],
      ['Showed', ls.filter(l => (l.appt && l.appt.show === 'showed') || sIdx(l.stage) >= sIdx('showing')).length],
      ['Closed', ls.filter(l => l.stage === 'closed').length],
    ];
  }
  const pct = (f, i) => i ? (f[i - 1][1] ? `${Math.round(f[i][1] / f[i - 1][1] * 100)}%` : '0%') : '';
  const barW = (f, i) => `${f[i][1] ? Math.max(3, f[i][1] / Math.max(1, f[0][1]) * 100) : 0}%`;
  function funnelRows(f) {
    return f.map((row, i) => `<div class="fr" style="--i:${i}"><span class="fr-l">${row[0]}</span><span class="fr-b"><i style="width:${barW(f, i)}"></i></span><b class="fr-n num">${row[1]}</b><small class="fr-p num">${pct(f, i)}</small></div>`).join('');
  }
  function paintFunnel() {
    const f = funnelOf(recent().filter(l => ui.fsrc === 'all' || l.source === ui.fsrc));
    $$('#funnel .fr').forEach((row, i) => {
      row.querySelector('.fr-b i').style.width = barW(f, i);
      row.querySelector('.fr-n').textContent = f[i][1];
      row.querySelector('.fr-p').textContent = pct(f, i);
    });
    $$('[data-act="fsrc"]').forEach(b => b.classList.toggle('on', b.dataset.src === ui.fsrc));
  }
  function campStats() {
    const ls30 = recent();
    return SK.flatMap(k => SOURCES[k].camps.map(c => {
      const ls = ls30.filter(l => l.source === k && l.campaign === c);
      const f = funnelOf(ls);
      return { c, k, spend: Math.max(0, +db.spend[c] || 0), leads: ls.length, booked: f[2][1], closed: f[4][1], won: ls.filter(l => l.stage === 'closed').reduce((s, l) => s + comm(l), 0) };
    }));
  }
  function retTag(r) {
    if (!r.spend) return '<span class="ret free">Free</span>';
    if (!r.won) return '<span class="ret none">No closings yet</span>';
    return `<span class="ret up num">${r.won / r.spend >= 100 ? '100x+' : times(r.won / r.spend)}</span>`;
  }
  function viewReports() {
    const rows = campStats();
    const paid = rows.filter(r => r.spend > 0);
    const T = rows.reduce((a, r) => ({ spend: a.spend + r.spend, leads: a.leads + r.leads, booked: a.booked + r.booked, closed: a.closed + r.closed, won: a.won + r.won }), { spend: 0, leads: 0, booked: 0, closed: 0, won: 0 });
    const paidWon = paid.reduce((s, r) => s + r.won, 0);
    const pipe = recent().filter(l => l.stage === 'showing' || l.stage === 'offer').reduce((s, l) => s + comm(l), 0);
    const top = paid.filter(r => r.won).sort((a, b) => b.won / b.spend - a.won / a.spend)[0];
    const cheap = paid.filter(r => r.booked).sort((a, b) => a.spend / a.booked - b.spend / b.booked)[0];
    const leak = paid.filter(r => !r.booked).sort((a, b) => b.spend - a.spend)[0];
    const says = [
      top ? `<li class="good"><b>${esc(top.c)}</b> is your best money. It turned ${cash(top.spend)} into ${cash(top.won)} in commission.</li>` : '',
      cheap && (!top || cheap.c !== top.c) ? `<li class="good">Your cheapest showings come from <b>${esc(cheap.c)}</b>, at ${cash(cheap.spend / cheap.booked)} per booking.</li>` : '',
      leak ? `<li class="bad"><b>${esc(leak.c)}</b> spent ${cash(leak.spend)} this month with no bookings yet. Fix the ad or move that money.</li>` : '',
      pipe ? `<li><b>${cash(pipe)}</b> in commission is sitting in Showing and Offer right now. Those are your follow-ups this week.</li>` : '',
    ].join('');
    const f = funnelOf(recent().filter(l => ui.fsrc === 'all' || l.source === ui.fsrc));
    const called = recent().filter(l => l.firstCallAt);
    const fast = called.filter(l => l.firstCallAt - l.createdAt < 5 * MIN), slow = called.filter(l => l.firstCallAt - l.createdAt >= 5 * MIN);
    const bookRate = ls => ls.length ? Math.round(ls.filter(l => l.appt || sIdx(l.stage) >= sIdx('appointment')).length / ls.length * 100) : 0;
    const bf = bookRate(fast), bs = bookRate(slow);
    return `<section class="page">
      <div class="hello"><div><h1>Is your ad money working?</h1><p>Last 30 days, every source. Type in what you really spend and every number updates.</p></div></div>
      <div class="stats">
        ${stat('Spent, 30 days', cash(T.spend))}
        ${stat('Cost per lead', T.leads && T.spend ? cash(T.spend / T.leads) : 'None yet')}
        ${stat('Cost per booked showing', T.booked && T.spend ? cash(T.spend / T.booked) : 'None yet')}
        ${stat('Commission closed (est.)', cash(T.won), T.won ? 'ok' : '')}
        ${stat('Return on ad spend', T.spend && paidWon ? times(paidWon / T.spend) : 'None yet', paidWon ? 'ok' : '')}
      </div>
      <div class="rep">
        <div class="rep-card">
          <div class="rep-h"><h3>From first click to closing</h3>
            <div class="chips">${['all'].concat(SK).map(k => `<button class="chip ${ui.fsrc === k ? 'on' : ''}" data-act="fsrc" data-src="${k}">${k === 'all' ? 'All' : `<i class="dot s-${k}"></i>${SOURCES[k].label}`}</button>`).join('')}</div></div>
          <div class="funnel" id="funnel">${funnelRows(f)}</div>
          <div class="speedcmp">
            <div><small>Called in under 5 minutes</small><b class="num">${bf}%</b><span>booked a showing</span></div>
            <div><small>Called after 5 minutes</small><b class="num slow">${bs}%</b><span>booked a showing</span></div>
            <p>${fast.length && slow.length && bs && bf > bs ? `Fast calls book <b>${Math.round(bf / bs * 10) / 10}x</b> more showings. That's why every new lead has a timer on it.` : 'Every new lead gets a timer, because the first agent to call usually wins.'}</p>
          </div>
        </div>
        <aside class="rep-card says">
          <h3>What the numbers say</h3>
          <ul>${says || '<li>Not enough data yet. Give it a week of leads.</li>'}</ul>
          <label class="rate"><span>Your commission</span><span class="rate-in"><input data-in="rate" data-fk="rate" inputmode="decimal" value="${db.rate}" aria-label="Commission percent">%</span></label>
          <p class="fine">Commission is estimated from each lead's budget. Spend figures are demo values, so type in yours.</p>
        </aside>
      </div>
      <h3 class="rep-t">Every campaign, side by side</h3>
      <div class="table camp-table">
        <div class="tr th"><span>Campaign</span><span>Spend / month</span><span>Leads</span><span>Cost per lead</span><span>Booked</span><span>Cost per booking</span><span>Closed</span><span>Commission (est.)</span><span>Return</span></div>
        ${rows.map((r, i) => `<div class="tr cr${top && r.c === top.c ? ' best' : ''}">
          <span class="c-camp">${srcTag(r.k)}<b>${esc(r.c)}</b>${top && r.c === top.c ? '<span class="best-t">Best return</span>' : ''}</span>
          <span class="c-spend"><label class="money">$<input data-in="spend" data-camp="${esc(r.c)}" data-fk="sp${i}" inputmode="numeric" value="${r.spend}" aria-label="Monthly spend for ${esc(r.c)}"></label></span>
          <span class="num" data-l="Leads">${r.leads}</span>
          <span class="num" data-l="Cost per lead">${r.spend ? (r.leads ? cash(r.spend / r.leads) : 'No leads') : 'Free'}</span>
          <span class="num" data-l="Booked">${r.booked}</span>
          <span class="num" data-l="Cost per booking">${r.spend ? (r.booked ? cash(r.spend / r.booked) : '<span class="warn-t">No bookings</span>') : 'Free'}</span>
          <span class="num" data-l="Closed">${r.closed}</span>
          <span class="num" data-l="Commission">${cash(r.won)}</span>
          <span class="c-ret">${retTag(r)}</span>
        </div>`).join('')}
        <div class="tr tf"><span><b>Total</b></span><span class="num"><b>${cash(T.spend)}</b></span><span class="num">${T.leads}</span><span class="num">${T.leads && T.spend ? cash(T.spend / T.leads) : ''}</span><span class="num">${T.booked}</span><span class="num">${T.booked && T.spend ? cash(T.spend / T.booked) : ''}</span><span class="num">${T.closed}</span><span class="num"><b>${cash(T.won)}</b></span><span>${T.spend && paidWon ? `<span class="ret up num">${times(paidWon / T.spend)}</span>` : ''}</span></div>
      </div>
    </section>`;
  }

  /* ---------- render ---------- */
  const app = $('#app');
  document.body.insertAdjacentHTML('beforeend', '<div id="drawer"><div class="scrim" data-act="close"></div><aside class="drawer-p" role="dialog" aria-modal="true" aria-label="Lead details"></aside></div><div id="dialer" aria-live="polite"></div><div id="toasts" aria-live="polite"></div>');
  const RENDER = { leads: viewLeads, pipeline: viewPipeline, appointments: viewAppts, calls: viewCalls, reports: viewReports, sources: viewSources };
  function render() {
    const route = (location.hash.replace(/^#[/]?/, '') || 'leads').split('?')[0];
    if (route === 'form') { renderForm(); return; }
    document.body.classList.remove('is-form');
    ui.view = RENDER[route] ? route : 'leads';
    const same = ui.rendered === ui.view;
    const y = window.scrollY;
    const ae = document.activeElement, fk = ae && ae.dataset ? ae.dataset.fk : '';
    const fv = fk ? ae.value : '', fs = fk ? ae.selectionStart : 0;
    app.innerHTML = shell(RENDER[ui.view]());
    app.classList.toggle('quiet', same);
    if (same) window.scrollTo(0, y);
    if (fk) { const el = $(`[data-fk="${fk}"]`); if (el) { el.focus(); el.value = fv; try { el.setSelectionRange(fs, fs); } catch (err) { /* not a text field */ } } }
    ui.rendered = ui.view;
    renderDrawer();
  }
  function tick() {
    const t = now();
    $$('[data-since]').forEach(el => {
      const d = t - +el.dataset.since, s = el.querySelector('span');
      if (s) s.textContent = span(d);
      const c = speedClass(d);
      if (!el.classList.contains(c)) { el.classList.remove('ok', 'warn', 'late'); el.classList.add(c); }
    });
    if (ui.call && ui.call.phase === 'live') { const el = $('#dialT'); if (el) el.textContent = mmss(Math.round((t - ui.call.connectedAt) / 1000)); }
  }

  /* ---------- events ---------- */
  const closeMenus = () => $$('.menu').forEach(m => { m.hidden = true; });
  const ACT = {
    open: t => { ui.openId = t.dataset.id; renderDrawer(); },
    close: () => { ui.openId = null; renderDrawer(); },
    call: t => startCall(t.dataset.id),
    hangup,
    outcome: t => { if (!ui.call) return; ui.call.outcome = t.dataset.o; $$('.out-btn').forEach(b => b.classList.toggle('on', b === t)); },
    savecall: saveCall,
    queue: startQueue,
    dialnext: () => { if (ui.call) startCall(ui.call.id); },
    skip: () => { clearTimeout(ui.nextT); if (ui.queue) queueNext(); renderDialer(); },
    stopq: () => { clearTimeout(ui.nextT); ui.queue = null; if (ui.call && ui.call.phase === 'next') ui.call = null; renderDialer(); },
    src: t => { ui.src = t.dataset.src; render(); },
    appt: t => { ui.appt = t.dataset.f; render(); },
    stage: t => { setStage(byId(t.dataset.id), t.dataset.stage); save(); render(); },
    rate: t => { const l = byId(t.dataset.id); const v = +t.dataset.v; l.rating = l.rating === v ? 0 : v; save(); render(); },
    simmenu: t => { const m = t.parentElement.querySelector('.menu'); m.hidden = !m.hidden; },
    sim: t => { closeMenus(); simLead(t.dataset.src); },
    book: t => {
      const l = byId(t.dataset.id), v = $('#bookAt') && $('#bookAt').value;
      const at = v ? new Date(v).getTime() : NaN;
      if (!at) { toast('Pick a date and time first'); return; }
      l.appt = { at, show: at > now() ? 'upcoming' : 'showed' };
      l.log.push({ at: now(), kind: 'appt', text: `Booked for ${fmtWhen(at)}` });
      if (sIdx(l.stage) < sIdx('appointment')) { l.stage = 'appointment'; l.log.push({ at: now(), kind: 'stage', text: 'Moved to Booked' }); }
      save(); render(); toast(`Booked ${firstName(l.name)} for ${fmtWhen(at)}`);
    },
    note: t => {
      const l = byId(t.dataset.id), v = $('#noteTxt') ? $('#noteTxt').value.trim() : '';
      if (!v) { toast('Type a note first'); return; }
      $('#noteTxt').value = '';
      l.log.push({ at: now(), kind: 'note', text: v });
      save(); renderDrawer(); toast('Note saved');
    },
    play: t => {
      const w = $('#w-' + t.dataset.cid); if (!w) return;
      const on = !w.classList.contains('playing');
      $$('.wave.playing').forEach(x => x.classList.remove('playing'));
      $$('.rec').forEach(b => { b.innerHTML = icon('play'); });
      if (on) {
        void w.offsetWidth; w.classList.add('playing'); t.innerHTML = icon('pause');
        w.querySelector('.prog').addEventListener('animationend', () => { w.classList.remove('playing'); t.innerHTML = icon('play'); }, { once: true });
      }
    },
    reset: () => { if (!window.confirm('Reset the demo data? This clears anything you added.')) return; localStorage.removeItem(KEY); db = load(); save(); ui.openId = null; ui.rendered = ''; render(); toast('Demo data reset'); },
    fsrc: t => { ui.fsrc = t.dataset.src; paintFunnel(); },
    clearfilters: () => { ui.q = ''; ui.src = 'all'; ui.stage = 'all'; render(); },
    formagain: () => renderForm()
  };
  document.addEventListener('click', e => {
    if (!e.target.closest('.sim')) closeMenus();
    const t = e.target.closest('[data-act]');
    if (!t) return;
    if ((t.classList.contains('row') || t.classList.contains('card')) && e.target.closest('select, input, textarea, a')) return;
    const fn = ACT[t.dataset.act];
    if (!fn) return;
    fn(t, e);
    const toastEl = t.closest('.toast');
    if (toastEl) { toastEl.classList.add('out'); setTimeout(() => toastEl.remove(), 350); }
  });
  document.addEventListener('input', e => {
    const din = e.target.dataset && e.target.dataset.in;
    if (din === 'spend') { db.spend[e.target.dataset.camp] = Math.min(999999, parseInt(e.target.value.replace(/[^0-9]/g, ''), 10) || 0); save(); render(); return; }
    if (din === 'rate') { const v = parseFloat(e.target.value); if (!isNaN(v) && v >= 0 && v <= 10) { db.rate = v; save(); render(); } return; }
    if (din === 'q') { ui.q = e.target.value; const rows = $('#rows'); if (rows) { rows.innerHTML = leadRows(); app.classList.add('quiet'); } }
  });
  document.addEventListener('change', e => {
    const t = e.target, ch = t.dataset && t.dataset.ch;
    if (ch === 'stagefilter') { ui.stage = t.value; const rows = $('#rows'); if (rows) { rows.innerHTML = leadRows(); app.classList.add('quiet'); } }
    if (ch === 'show') {
      const l = byId(t.dataset.id); if (!l || !l.appt) return;
      l.appt.show = t.value;
      l.log.push({ at: now(), kind: 'appt', text: `Appointment marked ${SHOW[t.value]}` });
      if (t.value === 'showed' && sIdx(l.stage) < sIdx('showing')) setStage(l, 'showing');
      save(); render();
    }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if ($$('.menu').some(m => !m.hidden)) closeMenus(); else if (ui.openId) { ui.openId = null; renderDrawer(); } }
  });
  document.addEventListener('dragstart', e => {
    const c = e.target.closest && e.target.closest('[data-drag]'); if (!c) return;
    e.dataTransfer.setData('text/plain', c.dataset.drag); e.dataTransfer.effectAllowed = 'move';
    requestAnimationFrame(() => c.classList.add('dragging'));
  });
  document.addEventListener('dragend', e => {
    const c = e.target.closest && e.target.closest('[data-drag]'); if (c) c.classList.remove('dragging');
    $$('.col.over').forEach(x => x.classList.remove('over'));
  });
  document.addEventListener('dragover', e => {
    const col = e.target.closest && e.target.closest('[data-drop]'); if (!col) return;
    e.preventDefault();
    $$('.col.over').forEach(x => { if (x !== col) x.classList.remove('over'); });
    col.classList.add('over');
  });
  document.addEventListener('drop', e => {
    const col = e.target.closest && e.target.closest('[data-drop]'); if (!col) return;
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain'), l = byId(id);
    if (!l || l.stage === col.dataset.drop) { col.classList.remove('over'); return; }
    setStage(l, col.dataset.drop); save(); render();
    const el = $(`[data-drag="${id}"]`); if (el) el.classList.add('landed');
    toast(`${firstName(l.name)} moved to ${STAGE[l.stage]}`);
  });
  window.addEventListener('storage', e => {
    if (e.key !== KEY || !e.newValue || ui.rendered === 'form') return;
    const before = new Set(db.leads.map(l => l.id));
    try { db = JSON.parse(e.newValue); } catch (err) { return; }
    render();
    db.leads.filter(l => !before.has(l.id)).forEach(arrive);
  });
  window.addEventListener('hashchange', () => { ui.openId = null; render(); window.scrollTo(0, 0); });

  render();
  setInterval(tick, 1000);
  autoArrivals();
})();
