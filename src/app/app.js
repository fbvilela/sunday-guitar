// Sunday Guitar viewer: renders the set list, transposes to capo shapes, reorders songs.
import { parseChord, parseKey, shapeOptions, defaultShape, transposeToken } from '../chords.js';

const songs = JSON.parse(document.getElementById('songs').textContent);
const setId = document.body.dataset.set;

// ---------- persistence (per-viewer conveniences; page works without it) ----------
const store = {
  get(name, fallback) {
    try {
      const v = localStorage.getItem(`${setId}:${name}`);
      return v === null ? fallback : JSON.parse(v);
    } catch {
      return fallback;
    }
  },
  set(name, value) {
    try {
      localStorage.setItem(`${setId}:${name}`, JSON.stringify(value));
    } catch {
      /* storage unavailable: settings last for this session only */
    }
  },
};

const byId = new Map(songs.map((s) => [s.id, s]));
// A reorder made on this device is kept until the built set list itself changes.
const builtOrder = songs.map((s) => s.id).join(',');
const saved = store.get('order', null);
let order = saved && saved.base === builtOrder ? saved.ids.filter((id) => byId.has(id)) : [];
for (const s of songs) if (!order.includes(s.id)) order.push(s.id);
const shapes = store.get('shapes', {});

// ---------- DOM helpers ----------
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k === 'style') Object.assign(node.style, v);
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  for (const c of children.flat()) if (c !== null && c !== undefined && c !== false) node.append(c);
  return node;
}

/** Chord display like the charts: root (+ m) full size, extensions raised. */
function chordNode(text) {
  const c = parseChord(text);
  if (!c) return el('span', { class: 'ch-text' }, text);
  const minor = /^m(?!aj)/.test(c.suffix) ? 'm' : '';
  const ext = c.suffix.slice(minor.length);
  return el(
    'span',
    { class: 'chord' },
    c.open,
    c.rootName + minor,
    ext ? el('sup', {}, ext) : null,
    c.bassName ? '/' + c.bassName : null,
    c.close,
  );
}

function chordLineNode(text, key, shape) {
  // A chord-line token may still contain several chords (e.g. "A . E"); keep the others as text.
  return text.split(/(\s+)/).map((part) => (part.trim() ? chordNode(transposeToken(part, key, shape).text) : part));
}

function familyCss(family) {
  if (/verdana/i.test(family)) return 'Verdana, Geneva, sans-serif';
  if (/open\s*sans/i.test(family)) return '"Open Sans", "Helvetica Neue", Helvetica, Arial, sans-serif';
  if (/arial|helvetica/i.test(family)) return 'Helvetica, Arial, sans-serif';
  return '-apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif';
}

// ---------- song rendering ----------
function renderBody(song, shape) {
  const key = parseKey(song.key);
  const body = el('div', { class: 'body' });
  for (const b of song.blocks) {
    if (b.type === 'break') continue;
    if (b.type === 'heading') {
      body.append(el('h3', { class: 'section' }, b.badge ? el('span', { class: 'badge' }, b.badge) : null, b.text));
    } else if (b.type === 'note') {
      body.append(el('div', { class: 'note' }, b.text));
    } else {
      const line = el('div', { class: `line ${b.kind}` });
      b.segments.forEach((s, i) => {
        const next = b.segments[i + 1];
        const seg = el('span', { class: 'seg' });
        seg.style.marginLeft = i === 0 ? `${s.x}em` : '0';
        if (next) seg.style.minWidth = `${Math.max(0, next.x - s.x)}em`;
        if (b.kind !== 'lyrics') {
          seg.append(el('span', { class: 'ch' }, s.chord ? chordLineNode(s.chord, key, shape) : ' '));
        }
        if (b.kind !== 'chords') seg.append(el('span', { class: 'ly' }, s.lyric || ' '));
        line.append(seg);
      });
      body.append(line);
    }
  }
  return body;
}

function capoText(opt) {
  return opt.capo === 0 ? 'No capo' : `Capo ${opt.capo}`;
}

function renderSong(song) {
  const key = parseKey(song.key);
  const section = el('section', { class: 'song', id: `song-${song.id}` });
  section.style.fontFamily = familyCss(song.family);

  if (!key) {
    section.append(
      el('header', { class: 'song-head' }, el('div', { class: 'title' }, song.title), el('div', { class: 'warn' }, 'Key not found in chart')),
      renderBody(song, null),
    );
    return section;
  }

  const opts = shapeOptions(key);
  let shape = song.id in shapes ? shapes[song.id] : defaultShape(key);

  const select = el(
    'select',
    { class: 'shape', 'aria-label': 'Chord shapes' },
    el('option', { value: '' }, `As written (${key.name})`),
    opts.map((o) => el('option', { value: o.shape }, `${o.shapeKeyName} shapes · ${capoText(o)}`)),
  );
  select.value = shape || '';
  const capo = el('div', { class: 'capo' });
  const playing = el('div', { class: 'playing' });
  let body = renderBody(song, shape);

  const update = () => {
    const opt = opts.find((o) => o.shape === shape);
    const capoed = Boolean(opt && opt.capo);
    capo.textContent = capoed ? capoText(opt) : '';
    capo.hidden = !capoed;
    playing.textContent = capoed ? `play ${opt.shapeKeyName} · sounds ${key.name}` : '';
  };
  select.addEventListener('change', () => {
    shape = select.value || null;
    shapes[song.id] = shape;
    store.set('shapes', shapes);
    const fresh = renderBody(song, shape);
    body.replaceWith(fresh);
    body = fresh;
    update();
    renderSidebar();
  });
  update();

  const meta = song.header.map((runs) =>
    el('div', { class: 'meta' }, runs.map((r) => el('span', { class: r.bold ? 'b' : '' }, r.text, r.sup ? el('sup', {}, r.sup) : null))),
  );

  section.append(
    el(
      'header',
      { class: 'song-head' },
      el('div', { class: 'title' }, song.title),
      el('div', { class: 'keys' }, el('div', { class: 'key' }, el('small', {}, 'Key'), key.name), select, capo, playing),
    ),
    el('div', { class: 'metas' }, meta),
    body,
  );
  section.style.fontSize = 'var(--size)';
  return section;
}

// ---------- layout ----------
const main = document.getElementById('main');
const sections = new Map(songs.map((s) => [s.id, renderSong(s)]));
function placeSongs() {
  for (const id of order) main.append(sections.get(id));
}
placeSongs();

// ---------- sidebar ----------
const drawer = document.getElementById('drawer');
const list = document.getElementById('setlist');
const openDrawer = () => document.body.classList.add('drawer-open');
const closeDrawer = () => document.body.classList.remove('drawer-open');
document.getElementById('menu').addEventListener('click', () =>
  document.body.classList.contains('drawer-open') ? closeDrawer() : openDrawer(),
);
document.getElementById('scrim').addEventListener('click', closeDrawer);

function songSummary(song) {
  const key = parseKey(song.key);
  if (!key) return '?';
  const shape = song.id in shapes ? shapes[song.id] : defaultShape(key);
  const opt = shapeOptions(key).find((o) => o.shape === shape);
  return opt && opt.capo ? `${key.name} → ${opt.shapeKeyName} · capo ${opt.capo}` : key.name;
}

function renderSidebar() {
  list.replaceChildren(
    ...order.map((id, i) => {
      const song = byId.get(id);
      return el(
        'li',
        { 'data-id': id },
        el('button', { class: 'jump', onclick: () => jumpTo(id) }, el('span', { class: 'n' }, String(i + 1)), el('span', { class: 't' }, song.title), el('span', { class: 'k' }, songSummary(song))),
        el('span', { class: 'handle', role: 'button', 'aria-label': `Drag to reorder ${song.title}` }, '≡'),
      );
    }),
  );
}

function jumpTo(id) {
  closeDrawer();
  sections.get(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Drag to reorder with pointer events (touch on iPad, mouse on desktop).
// The held item is never detached from the DOM (that would drop the pointer stream);
// its neighbours are moved around it instead. Listeners live on window so moves are
// seen wherever the finger goes.
list.addEventListener('pointerdown', (e) => {
  const handle = e.target.closest('.handle');
  if (!handle) return;
  e.preventDefault();
  const item = handle.closest('li');
  const pointerId = e.pointerId;
  item.classList.add('dragging');

  const mid = (li) => {
    const r = li.getBoundingClientRect();
    return r.top + r.height / 2;
  };
  const move = (ev) => {
    if (ev.pointerId !== pointerId) return;
    ev.preventDefault();
    let prev = item.previousElementSibling;
    while (prev && ev.clientY < mid(prev)) {
      list.insertBefore(prev, item.nextElementSibling);
      prev = item.previousElementSibling;
    }
    let next = item.nextElementSibling;
    while (next && ev.clientY > mid(next)) {
      list.insertBefore(next, item);
      next = item.nextElementSibling;
    }
  };
  const up = (ev) => {
    if (ev.pointerId !== pointerId) return;
    window.removeEventListener('pointermove', move);
    window.removeEventListener('pointerup', up);
    window.removeEventListener('pointercancel', up);
    item.classList.remove('dragging');
    order = [...list.children].map((li) => li.dataset.id);
    store.set('order', { base: builtOrder, ids: order });
    placeSongs();
    renderSidebar();
  };
  window.addEventListener('pointermove', move, { passive: false });
  window.addEventListener('pointerup', up);
  window.addEventListener('pointercancel', up);
});

// Text size
const root = document.documentElement;
let size = store.get('size', 22);
const applySize = () => root.style.setProperty('--size', `${size}px`);
applySize();
document.getElementById('smaller').addEventListener('click', () => {
  size = Math.max(14, size - 2);
  store.set('size', size);
  applySize();
});
document.getElementById('bigger').addEventListener('click', () => {
  size = Math.min(40, size + 2);
  store.set('size', size);
  applySize();
});

// Full screen (iPad Safari uses the webkit-prefixed API)
document.getElementById('fullscreen').addEventListener('click', () => {
  const d = document;
  if (d.fullscreenElement || d.webkitFullscreenElement) (d.exitFullscreen || d.webkitExitFullscreen).call(d);
  else (root.requestFullscreen || root.webkitRequestFullscreen)?.call(root);
  closeDrawer();
});

// Keep the screen awake while playing
let wakeLock = null;
async function keepAwake() {
  if (!('wakeLock' in navigator) || wakeLock) return;
  try {
    wakeLock = await navigator.wakeLock.request('screen');
    wakeLock.addEventListener('release', () => (wakeLock = null));
  } catch {
    /* not allowed yet (needs a user gesture) */
  }
}
document.addEventListener('pointerdown', keepAwake);
document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && keepAwake());

renderSidebar();
drawer.hidden = false;

// Static hosts (GitHub Pages) let browsers cache the page for minutes. Check the
// published build id without the cache; if it moved on, load the new build under
// a fresh URL so the stale cached copy is skipped.
async function checkForUpdate() {
  try {
    const res = await fetch(new URL('version.json', location.href), { cache: 'no-store' });
    if (!res.ok) return;
    const { build } = await res.json();
    const current = document.body.dataset.build;
    const url = new URL(location.href);
    if (build && build !== current && url.searchParams.get('v') !== build) {
      url.searchParams.set('v', build);
      location.replace(url.href);
    }
  } catch {
    /* offline or opened as a local file: keep showing this build */
  }
}
checkForUpdate();
document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && checkForUpdate());
