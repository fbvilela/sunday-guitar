// Version 2: one song per page, three-note triad shapes kept in one hand position.
import { songs } from "./data.js";

const $ = (tag, attrs, kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (k === "text") n.textContent = v;
    else if (k === "html") n.innerHTML = v;
    else n.setAttribute(k, v);
  }
  for (const c of [].concat(kids || [])) if (c != null) n.append(c);
  return n;
};
const pretty = (s) => String(s).replace(/([A-G])b/g, "$1\u266d").replace(/([A-G])#/g, "$1\u266f").replace(/(^|\/)b(\d)/g, "$1\u266d$2").replace(/#(\d)/g, "\u266f$1");
const prettyNum = (s) => String(s).replace(/b(\d)/g, "\u266d$1").replace(/#(\d)/g, "\u266f$1");
const keyName = (k) => pretty(k);

let mode = "chords";
let openMode = false;
try { if (localStorage.getItem("sg-v2-mode") === "numbers") mode = "numbers"; } catch {}

const SN = "EADGBe";
const IVNAME = { R: "R", "3": "3", b3: "\u266d3", "5": "5", "4": "4", b5: "\u266d5" };

function diagram(shape) {
  const W = 132, H = 150, left = 22, top = 26, gap = 18, fh = 26;
  const base = shape.pos; // first fret shown
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 " + W + " " + H);
  svg.setAttribute("class", "fb");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", shape.name + " on " + shape.strings.split("").join("-") + " strings, frets " + shape.frets.join("-"));
  const mk = (t, a, txt) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; svg.append(e); return e; };
  const used = shape.strings.split("");
  const sIdx = (s) => SN.indexOf(s);
  for (let i = 0; i < 6; i++) {
    const x = left + i * gap;
    mk("line", { x1: x, y1: top, x2: x, y2: top + 4 * fh, class: used.includes(SN[i]) ? "str on" : "str" });
    mk("text", { x: x, y: top - 8, class: "sn" + (used.includes(SN[i]) ? " on" : "") }, SN[i] === "e" ? "e" : SN[i]);
  }
  for (let f = 0; f <= 4; f++) mk("line", { x1: left, y1: top + f * fh, x2: left + 5 * gap, y2: top + f * fh, class: "fr" });
  for (let f = 0; f < 4; f++) mk("text", { x: left + 5 * gap + 6, y: top + f * fh + fh / 2 + 4, class: "fn" }, String(base + f));
  shape.strings.split("").forEach((s, j) => {
    const x = left + sIdx(s) * gap;
    const y = top + (shape.frets[j] - base) * fh + fh / 2;
    const iv = shape.iv[j];
    mk("circle", { cx: x, cy: y, r: 8.5, class: iv === "R" ? "dot root" : "dot" });
    mk("text", { x: x, y: y + 3.6, class: "dl" }, IVNAME[iv] || iv);
    mk("text", { x: x, y: top + 4 * fh + 16, class: "fg" }, String(shape.fingers[j]));
  });
  return svg;
}


function openDiagram(shape) {
  const W = 132, H = 150, left = 22, top = 30, gap = 18, fh = 26;
  const fretted = shape.frets.filter((f) => f !== "x" && f !== "0").map(Number);
  const base = fretted.length && Math.max(...fretted) > 4 ? Math.min(...fretted) : 1;
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 " + W + " " + H);
  svg.setAttribute("class", "fb open");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", shape.name + " " + shape.frets.join(""));
  const mk = (t, a, txt) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (txt != null) e.textContent = txt; svg.append(e); return e; };
  for (let i = 0; i < 6; i++) {
    const x = left + i * gap;
    mk("line", { x1: x, y1: top, x2: x, y2: top + 4 * fh, class: "str on" });
    mk("text", { x: x, y: top + 4 * fh + 16, class: "sn on" }, "EADGBe"[i]);
    const f = shape.frets[i];
    if (f === "x" || f === "0") mk("text", { x: x, y: top - 7, class: "ox" }, f === "x" ? "\u00d7" : "\u25cb");
  }
  for (let f = 0; f <= 4; f++) mk("line", { x1: left, y1: top + f * fh, x2: left + 5 * gap, y2: top + f * fh, class: f === 0 && base === 1 ? "nut" : "fr" });
  if (base > 1) mk("text", { x: left - 8, y: top + fh / 2 + 4, class: "fn", "text-anchor": "end" }, base + "fr");
  else for (let f = 0; f < 4; f++) mk("text", { x: left + 5 * gap + 6, y: top + f * fh + fh / 2 + 4, class: "fn" }, String(f + 1));
  if (shape.barre) {
    const [bf, a, b] = shape.barre;
    const y = top + (bf - base) * fh + fh / 2;
    mk("rect", { x: left + a * gap - 8, y: y - 8, width: (b - a) * gap + 16, height: 16, rx: 8, class: "barre" });
  }
  shape.frets.forEach((f, i) => {
    if (f === "x" || f === "0") return;
    const x = left + i * gap;
    const y = top + (Number(f) - base) * fh + fh / 2;
    const fg = shape.fingers[i];
    if (shape.barre && Number(f) === shape.barre[0] && fg === "1") return;
    mk("circle", { cx: x, cy: y, r: 8.5, class: "dot" });
    mk("text", { x: x, y: y + 3.6, class: "dl" }, fg);
  });
  if (shape.barre) {
    const [bf, a, b] = shape.barre;
    const y = top + (bf - base) * fh + fh / 2;
    mk("text", { x: left + ((a + b) / 2) * gap, y: y + 3.6, class: "dl" }, "1 barre");
  }
  return svg;
}

function openCard(shape) {
  return $("figure", { class: "shape" }, [
    $("figcaption", {}, [$("b", { text: pretty(shape.name) })]),
    openDiagram(shape),
    $("div", { class: "notes", text: shape.frets.join("") }),
    $("div", { class: "notes", text: shape.notes.map(pretty).join(" ") }),
  ]);
}

function shapeCard(shape) {
  return $("figure", { class: "shape" }, [
    $("figcaption", {}, [$("b", { text: pretty(shape.name) }), $("span", { text: " fret " + shape.pos })]),
    diagram(shape),
    $("div", { class: "notes", text: shape.strings.split("").join("-") + " \u00b7 " + shape.frets.join("-") }),
    $("div", { class: "notes", text: shape.notes.map(pretty).join(" ") }),
  ]);
}

function chip(sym, info) {
  const i = info[sym];
  if (!i) return $("span", { class: "chip plain", text: sym });
  const main = mode === "numbers" ? prettyNum(i.num) : pretty(sym);
  const sub = mode === "numbers" ? pretty(sym) : prettyNum(i.num);
  return $("span", { class: "chip" }, [
    $("span", { class: "c", text: main }),
    $("span", { class: "p", text: (i.simplified ? "play " + pretty(i.play) + " " : "") + (openMode ? "" : "(" + i.pos + ")") }),
    $("span", { class: "n", text: sub }),
  ]);
}

function lyricLine(line, info) {
  const row = $("div", { class: "lyr" });
  const re = /\[([^\]]+)\]/g;
  const parts = [];
  let last = 0, m, cur = null;
  while ((m = re.exec(line))) {
    if (m.index > last) parts.push({ ch: cur, txt: line.slice(last, m.index) });
    else if (cur) parts.push({ ch: cur, txt: "" });
    cur = m[1]; last = re.lastIndex;
  }
  parts.push({ ch: cur, txt: line.slice(last) });
  for (const p of parts) {
    if (p.ch == null && !p.txt) continue;
    const seg = $("span", { class: "seg" });
    if (p.ch) {
      const i = info[p.ch];
      const label = i ? (mode === "numbers" ? prettyNum(i.num) : pretty(p.ch)) : p.ch;
      const hint = i ? (i.simplified ? pretty(i.play) + " " : "") + "(" + i.pos + ")" : "";
      seg.append($("span", { class: "over" }, [$("b", { text: label }), $("small", { text: " " + hint })]));
    } else seg.append($("span", { class: "over" }, "\u00a0"));
    seg.append($("span", { class: "w", text: p.txt || "\u00a0" }));
    row.append(seg);
  }
  return row;
}

function nav(idx) {
  const prev = songs[idx - 1], next = songs[idx + 1];
  return $("nav", { class: "top" }, [
    $("a", { href: "../", class: "v1", text: "Version 1" }),
    $("a", { href: "./", class: "menu", text: "\u2630 Songs" }),
    prev ? $("a", { href: prev.id + ".html", text: "\u2190 " + prev.n + ". " + short(prev) }) : $("span", { class: "off", text: "\u2190" }),
    next ? $("a", { href: next.id + ".html", text: next.n + ". " + short(next) + " \u2192" }) : $("span", { class: "off", text: "\u2192" }),
  ]);
}
const short = (s) => s.title.replace(/^(.{0,16}).*$/, (a, b) => (s.title.length > 16 ? b.trim() + "\u2026" : b));

function toggle(rerender) {
  const sel = $("select", { "aria-label": "Show chords or numbers" }, [$("option", { value: "chords", text: "Chords" }), $("option", { value: "numbers", text: "Numbers" })]);
  sel.value = mode;
  sel.onchange = () => { mode = sel.value; try { localStorage.setItem("sg-v2-mode", mode); } catch {} rerender(); };
  return $("label", { class: "tog" }, ["Show ", sel]);
}

function renderSong(s, idx) {
  openMode = !!s.openChords;
  const app = document.getElementById("app");
  app.innerHTML = "";
  const flowWrap = $("div");
  const drawFlow = () => {
    flowWrap.innerHTML = "";
    let lastKey = null;
    for (const p of s.parts) for (const sec of p.sections) {
      const box = $("section", { class: "sec" });
      const head = $("h3", {}, [sec.name]);
      const meta = [];
      if (sec.time) meta.push(sec.time);
      if (sec.bars) meta.push("bars " + sec.bars);
      const changed = sec.key !== lastKey;
      if (changed) meta.push("key " + keyName(sec.key));
      lastKey = sec.key;
      if (meta.length) head.append($("small", { text: "  " + meta.join(" \u00b7 ") }));
      if (changed && s.keyBanners && s.keyBanners[sec.key]) box.append($("div", { class: "capo", text: s.keyBanners[sec.key] }));
      box.append(head);
      if (sec.cue) box.append($("p", { class: "cue", text: sec.cue }));
      for (const l of sec.lyrics || []) box.append(lyricLine(l, sec.info));
      for (const l of sec.lines || []) box.append($("div", { class: "line" }, l.map((c) => chip(c, sec.info))));
      if (!(sec.lyrics || []).length && !(sec.lines || []).length) box.append($("p", { class: "cue", text: "Same as before / as called." }));
      flowWrap.append(box);
    }
  };
  const shapes = $("div");
  for (const [k, list] of Object.entries(s.shapes)) {
    if (s.keyBanners && s.keyBanners[k]) shapes.append($("div", { class: "capo", text: s.keyBanners[k] }));
    shapes.append($("h3", { class: "kh", text: s.openChords ? "Key of " + keyName(k) + " \u2014 open chords" : "Key of " + keyName(k) + (s.capo ? " shapes (capo " + s.capo + ")" : "") + " \u2014 around fret " + Math.round(list.reduce((a, x) => a + x.pos, 0) / list.length) }));
    shapes.append($("div", { class: "shapes" }, list.map((x) => (x.open ? openCard(x) : shapeCard(x)))));
  }
  app.append(
    ...[
    nav(idx),
    s.capoBanner ? $("div", { class: "capo big", text: s.capoBanner }) : null,
    s.capoNote ? $("p", { class: "cue", text: s.capoNote }) : null,
    $("header", { class: "hd" }, [
      $("p", { class: "kick", text: "Version 2 \u00b7 Song " + s.n + " of " + songs.length }),
      $("h1", { text: s.title }),
      $("p", { class: "meta", text: [s.artist, s.headerKey ? s.headerKey : s.capo ? "Capo " + s.capo + " \u00b7 sounds in " + pretty(s.keyLabel) : "Key " + pretty(s.keyLabel), s.bpm ? s.bpm + " bpm" : "", s.meter].filter(Boolean).join(" \u00b7 ") }),
      s.source ? $("p", { class: "cue", text: s.source }) : null,
    ]),
    $("section", { class: "card" }, [
      $("h2", { text: "Shapes for this song" }),
      $("p", { class: "cue", text: s.openChords ? "Standard open (cowboy) chords. \u25cb = open string, \u00d7 = don't play that string, numbers in the dots = fingers, \"barre\" = one finger across. 7ths, add9s and sus chords are played as the plain open chord (marked \"play \u2026\")." : "Three notes each, on three neighbouring strings. Gold dot = root. Numbers under the strings = fingers. Learn these first, then follow the song below. 7ths, add9s, sus2s and slash chords are played as the plain triad (marked \u201cplay \u2026\u201d)." }),
      shapes,
    ]),
    $("section", { class: "card" }, [
      $("div", { class: "flowhead" }, [$("h2", { text: "The song" }), toggle(drawFlow)]),
      s.id === "hark" ? null : $("p", { class: "cue", text: "Chords only (no lyrics for copyrighted songs). (10) = the fret where the shape starts" + (s.openChords ? ". Where a chord is simplified, it says which open chord to play." : s.capo ? ", counted from the capo (capo = 0)." : ".") }),
      flowWrap,
    ]),
    nav(idx)
  ].filter((x) => x != null));
  drawFlow();
  document.title = s.title + " \u00b7 V2";
}

function renderIndex() {
  const app = document.getElementById("app");
  app.innerHTML = "";
  app.append(
    $("nav", { class: "top" }, [$("a", { href: "../", class: "v1", text: "Version 1" })]),
    $("header", { class: "hd" }, [
      $("p", { class: "kick", text: "Version 2 \u00b7 Sunday 20 December 2026" }),
      $("h1", { text: "Triads in one position" }),
      $("p", { class: "cue", text: "Songs in F: shapes around fret 10. Songs in G: frets 9\u201315, around the 12th-fret pentatonic box. Joy in C: around fret 9\u201310. One song per page." }),
    ]),
    $("ol", { class: "songlist" }, songs.map((s) => $("li", {}, [$("a", { href: s.id + ".html" }, [$("b", { text: s.title }), $("span", { text: "  " + pretty(s.keyLabel) + (s.bpm ? " \u00b7 " + s.bpm + " bpm" : "") })])])))
  );
}

const id = document.body.dataset.song;
const idx = songs.findIndex((s) => s.id === id);
if (idx >= 0) renderSong(songs[idx], idx);
else renderIndex();
try { navigator.wakeLock && navigator.wakeLock.request("screen").catch(() => {}); } catch {}
