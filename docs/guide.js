// Static renderer. Next week this file stays put; songs.js is the set.
import {
  FRET_HI,
  FRET_LO,
  STRING_ORDER,
  dottedEighth,
  fretCode,
  nashville,
  scaleLegend,
  voicing,
} from "./theory.js";

const version = new URL(import.meta.url).searchParams.get("v") || "dev";
const { week } = await import(new URL(`songs.js?v=${encodeURIComponent(version)}`, import.meta.url).href);

const NS = "http://www.w3.org/2000/svg";

function el(tag, props = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value == null) continue;
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else node.setAttribute(key, value);
  }
  for (const child of children) if (child) node.append(child);
  return node;
}

function svg(name, attrs = {}) {
  const node = document.createElementNS(NS, name);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

function whenCssReady() {
  const link = document.getElementById("css");
  if (!link || link.sheet) return Promise.resolve();
  return new Promise((resolve) => {
    const done = () => resolve();
    link.addEventListener("load", done, { once: true });
    link.addEventListener("error", done, { once: true });
    setTimeout(done, 600);
  });
}

function slashNote(shape) {
  const slashes = shape.covers.filter((sym) => sym.includes("/"));
  if (!slashes.length) return "";
  const bits = slashes.map((sym) => `${sym.split("/")[1]} (${sym})`);
  return `Bass covers ${bits.join(", ")}.`;
}

function fretboard(shape) {
  const notes = voicing(shape);
  const fretW = 40;
  const left = 36;
  const count = FRET_HI - FRET_LO + 1;
  const width = left + count * fretW + 14;
  const height = 128;
  const stringY = { e: 44, B: 74, G: 104 };
  const board = svg("svg", {
    viewBox: `0 0 ${width} ${height}`,
    class: "board",
    role: "img",
  });
  const spoken = notes
    .map((note) => (note.fret == null ? `${note.id} muted` : `${note.id} fret ${note.fret}, ${note.label}`))
    .join("; ");
  const title = svg("title");
  title.textContent = `${shape.title}. ${spoken}. G B e frets ${fretCode(shape)}. High e is the top string.`;
  board.append(title);

  board.append(svg("rect", { class: "neck", x: left, y: 28, width: count * fretW, height: 90, rx: 8 }));

  for (let index = 0; index <= count; index += 1) {
    const x = left + index * fretW;
    board.append(svg("line", { class: "wire", x1: x, y1: 28, x2: x, y2: 118 }));
  }
  for (const id of STRING_ORDER) {
    board.append(
      svg("line", { class: "string", x1: left, y1: stringY[id], x2: left + count * fretW, y2: stringY[id] }),
    );
  }
  for (let fret = FRET_LO; fret <= FRET_HI; fret += 1) {
    const num = svg("text", {
      class: "fret-num",
      x: left + (fret - FRET_LO) * fretW + fretW / 2,
      y: 16,
      "text-anchor": "middle",
    });
    num.textContent = String(fret);
    board.append(num);
  }

  for (const note of notes) {
    const name = svg("text", {
      class: note.id === "e" ? "string-name hi" : "string-name",
      x: 4,
      y: stringY[note.id],
      dy: "0.35em",
    });
    name.textContent = note.id;
    board.append(name);
    if (note.fret == null) {
      const mute = svg("text", {
        class: "mute-x",
        x: left - 10,
        y: stringY[note.id],
        dy: "0.35em",
        "text-anchor": "middle",
      });
      mute.textContent = "×";
      board.append(mute);
      continue;
    }
    const cx = left + (note.fret - FRET_LO) * fretW + fretW / 2;
    const cy = stringY[note.id];
    board.append(svg("circle", { class: note.label === "R" ? "dot root" : "dot", cx, cy, r: 12 }));
    const label = svg("text", { class: "iv", x: cx, y: cy, dy: "0.35em", "text-anchor": "middle" });
    label.textContent = note.label;
    board.append(label);
  }
  return board;
}

function chordPill(sym, key, previous) {
  if (sym === "x") {
    return el("span", { class: "chord mark" }, [
      el("span", { class: "sym", text: "×" }),
      el("span", { class: "num", text: "break" }),
    ]);
  }
  if (sym === "-") {
    return el("span", { class: "chord mark" }, [
      el("span", { class: "sym", text: "·" }),
      el("span", { class: "num", text: previous || "hold" }),
    ]);
  }
  const num = nashville(sym, key);
  return el("span", { class: "chord" }, [
    el("span", { class: "sym", text: sym }),
    el("span", { class: "num", text: num }),
  ]);
}

function renderSection(section, key) {
  const block = el("section", { class: "block" });
  const head = el("div", { class: "block-head" }, [el("h4", { text: section.name })]);
  block.append(head);
  if (section.cue) block.append(el("p", { class: "cue", text: section.cue }));
  for (const line of section.lines) {
    const row = el("div", { class: "line" });
    let previous = "";
    for (const sym of line) {
      const pill = chordPill(sym, key, previous);
      row.append(pill);
      if (sym !== "x" && sym !== "-") previous = nashville(sym, key);
    }
    block.append(row);
  }
  return block;
}

function renderPart(song, part) {
  const wrap = el("div", { class: part.change ? "part change" : "part" });
  const banner = el("div", { class: "keybanner" }, [
    el("p", { class: "kicker", text: part.change ? "Key change" : "Key" }),
    el("h3", { text: part.change ? `Now in ${part.key}` : part.key }),
    el("p", { class: "scale", text: scaleLegend(part.key) }),
    el("p", {
      class: "scale-note",
      text: part.change
        ? `Numbers under the chords are in ${part.key} from here.`
        : `Numbers under the chords are in ${part.key}.`,
    }),
  ]);
  wrap.append(banner);

  const grips = el("div", { class: "grips", id: `${song.id}-${part.key}-grips` });
  grips.append(
    el("div", { class: "grips-head" }, [
      el("h3", { text: `Grips in ${part.key}` }),
      el("a", { href: `#${song.id}-${part.key}-chords`, text: "Chords" }),
    ]),
  );
  grips.append(
    el("p", {
      class: "grip-count",
      text: `${part.shapes.length} ${part.shapes.length === 1 ? "grip" : "grips"} · frets 5–11 · high e on top`,
    }),
  );
  const grid = el("div", { class: "shapes" });
  for (const shape of part.shapes) {
    const card = el("article", { class: "shape" }, [
      el("h4", { text: shape.title }),
      fretboard(shape),
      el("p", { class: "frets", text: `G–B–e  ${fretCode(shape)}` }),
    ]);
    const slash = slashNote(shape);
    if (slash) card.append(el("p", { class: "note", text: slash }));
    if (shape.note) card.append(el("p", { class: "note", text: shape.note }));
    grid.append(card);
  }
  grips.append(grid);
  wrap.append(grips);

  const chords = el("div", { class: "chords", id: `${song.id}-${part.key}-chords` });
  for (const section of part.sections) chords.append(renderSection(section, part.key));
  wrap.append(chords);
  return wrap;
}

function metaLine(song) {
  return [song.keyLabel, `${song.bpm} bpm`, song.meter, ...song.tags].filter(Boolean).join(" · ");
}

function renderSong(song) {
  const ms = dottedEighth(song.bpm);
  const article = el("article", { class: "song", id: song.id });
  article.append(
    el("header", { class: "song-head" }, [
      el("span", { class: "num-badge", text: String(song.n) }),
      el("div", { class: "song-titles" }, [
        el("h2", { text: song.title }),
        el("p", { class: "artist", text: song.artist }),
      ]),
    ]),
  );
  const chips = el("div", { class: "chips" }, [
    el("span", { class: "chip", text: song.keyLabel }),
    el("span", { class: "chip", text: `${song.bpm} bpm` }),
    el("span", { class: "chip", text: song.meter }),
    el("span", { class: "chip delay", text: `Delay ${ms} ms` }),
  ]);
  for (const tag of song.tags) chips.append(el("span", { class: "chip tag", text: tag }));
  article.append(chips);

  article.append(
    el("div", { class: "howto" }, [
      el("h3", { text: "How to play it" }),
      el("p", {}, [el("span", { class: "label", text: "Dynamics" }), document.createTextNode(song.play.dynamics)]),
      el("p", {}, [el("span", { class: "label", text: "Rhythm" }), document.createTextNode(song.play.rhythm)]),
      el("p", {}, [
        el("span", { class: "label", text: "Delay" }),
        document.createTextNode(`${ms} ms, dotted 8th. ${song.play.delay}`),
      ]),
    ]),
  );

  for (const part of song.parts) article.append(renderPart(song, part));
  return article;
}

function renderMoment(item, compact) {
  return el("section", { class: compact ? "moment compact" : "moment", id: compact ? undefined : item.id }, [
    el("p", { class: "kicker", text: item.kicker }),
    el("h2", { text: item.title }),
    el("p", { text: item.detail }),
  ]);
}

function renderSetRow(item) {
  if (item.type === "moment") {
    return el("li", { class: "set-moment" }, [
      el("p", { class: "kicker", text: item.kicker }),
      el("p", { class: "set-title", text: item.title }),
      el("p", { class: "set-meta", text: item.detail }),
    ]);
  }
  return el("li", {}, [
    el("a", { class: "set-row", href: `#${item.id}` }, [
      el("span", { class: "num-badge", text: String(item.n) }),
      el("span", { class: "set-copy" }, [
        el("span", { class: "set-title", text: item.title }),
        el("span", { class: "set-meta", text: metaLine(item) }),
      ]),
    ]),
  ]);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("sg-theme", theme);
  } catch {
    /* private mode */
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "light" ? "#f4efe4" : "#100e0c");
  const button = document.querySelector(".theme");
  if (!button) return;
  const next = theme === "dark" ? "light" : "dark";
  button.textContent = next === "light" ? "Light" : "Dark";
  button.setAttribute("aria-label", `Switch to ${next} colors`);
}

function render() {
  document.title = `${week.when} · Guitar`;
  const app = document.getElementById("app");
  app.className = "";
  app.replaceChildren();

  const jumps = el("nav", { class: "jumps", "aria-label": "Songs" });
  for (const item of week.items) {
    if (item.type !== "song") continue;
    jumps.append(el("a", { href: `#${item.id}`, text: `${item.n} ${item.short}` }));
  }

  const header = el("header", { class: "hero" }, [
    el("div", { class: "hero-top" }, [
      el("div", {}, [
        el("p", { class: "eyebrow", text: `${week.church} · ${week.city}` }),
        el("h1", { text: week.when.replace(/\s+20\d{2}$/, "") }),
        el("p", { class: "year", text: (week.when.match(/20\d{2}/) || [""])[0] }),
        el("p", { class: "times" }, [
          el("span", { text: `Rehearsal ${week.rehearsal}` }),
          el("span", { text: `Service ${week.serviceTime}` }),
        ]),
      ]),
      el("button", { class: "theme", type: "button" }),
    ]),
    el("p", {
      class: "legend",
      text: "High e is the top string. Frets run left to right, always 5 through 11, so every grip sits in the same window. The ivory dot is the root. Brass dots are the other chord tones, labelled R, 3, 5, or the color tone actually fretted. Slash chords: play the chord before the slash. Bass plays the note after it.",
    }),
  ]);

  const setlist = el("section", { class: "setlist", "aria-label": "Setlist" }, [
    el("h2", { text: "Set" }),
    el(
      "ol",
      {},
      week.items.map((item) => renderSetRow(item)),
    ),
  ]);

  const main = el("main", {}, [header, jumps, setlist]);
  for (const item of week.items) {
    main.append(item.type === "moment" ? renderMoment(item) : renderSong(item));
  }
  main.append(
    el("footer", {}, [
      el("p", {
        text: "Dotted-8th delay is 60,000 ÷ BPM × 0.75, rounded to the nearest millisecond. Grips are on the G, B, and high e strings.",
      }),
    ]),
  );
  app.append(main);

  applyTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  document.querySelector(".theme").addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
  });

  const links = [...jumps.querySelectorAll("a")];
  const songs = [...main.querySelectorAll("article.song")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          for (const link of links) {
            const on = link.getAttribute("href") === `#${entry.target.id}`;
            if (on) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px" },
    );
    for (const song of songs) observer.observe(song);
  }
}

function keepAwake() {
  if (!("wakeLock" in navigator)) return;
  navigator.wakeLock.request("screen").catch(() => {});
}

await whenCssReady();
render();
document.addEventListener("pointerdown", keepAwake, { once: true });
