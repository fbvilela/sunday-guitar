// Static renderer. Next week this file stays put; songs.js is the set.
import { dottedEighth, nashville, scaleLegend } from "./theory.js";

const version = new URL(import.meta.url).searchParams.get("v") || "dev";
const { week } = await import(new URL(`songs.js?v=${encodeURIComponent(version)}`, import.meta.url).href);

const NOTATION_KEY = "sg-notation";
const CHART_KEY = "sg-chart";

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

function savedNotation() {
  try {
    const saved = localStorage.getItem(NOTATION_KEY);
    if (saved === "numbers" || saved === "chords") return saved;
  } catch {
    /* private mode */
  }
  return "chords";
}

function savedChart() {
  try {
    const saved = localStorage.getItem(CHART_KEY);
    if (saved === "full" || saved === "simple") return saved;
  } catch {
    /* private mode */
  }
  return "simple";
}

function hitMark() {
  return el("span", { class: "hit", text: "✕" });
}

function pairLine(chunks, key) {
  const row = el("div", { class: "lyric-line" });
  for (const item of chunks) {
    if (item === "|") {
      row.append(el("span", { class: "barline", "aria-hidden": "true" }));
      continue;
    }
    const [sym, text] = item;
    const chunk = el("span", { class: sym ? "chunk" : "chunk bare" });
    const above = el("span", { class: "above" });
    if (sym === "x" || sym === "×") above.append(hitMark());
    else if (sym) {
      above.append(el("span", { class: "as-chord", text: sym }));
      above.append(el("span", { class: "as-number", text: nashville(sym, key) }));
    }
    chunk.append(above, el("span", { class: "syllable", text: text || "" }));
    row.append(chunk);
  }
  return row;
}

function barBoxes(bars, key, voicing) {
  const row = el("div", { class: `bars ${voicing}` });
  for (const bar of bars) {
    const box = el("div", { class: "bar" });
    for (const sym of bar) {
      if (sym === "×" || sym === "x") box.append(hitMark());
      else box.append(chordToken(sym, key));
    }
    row.append(box);
  }
  return row;
}

function renderSheetRow(row, key) {
  if (row.note) return el("p", { class: "cue", text: row.note });
  const wrap = el("div", { class: "sheet-row" });
  if (row.label) wrap.append(el("p", { class: "when", text: row.label }));
  if (row.boxes) {
    wrap.append(barBoxes(row.boxes.full, key, "for-full"));
    wrap.append(barBoxes(row.boxes.simple, key, "for-simple"));
  } else {
    const full = pairLine(row.full, key);
    const simple = pairLine(row.simple, key);
    full.classList.add("for-full");
    simple.classList.add("for-simple");
    if (row.hit === "before" || row.hit === "both") {
      full.prepend(hitMark());
      simple.prepend(hitMark());
    }
    if (row.hit === "after" || row.hit === "both") {
      full.append(hitMark());
      simple.append(hitMark());
    }
    wrap.append(full, simple);
  }
  if (typeof row.aside === "string") wrap.append(el("p", { class: "aside", text: row.aside }));
  else if (row.aside) {
    wrap.append(el("p", { class: "aside for-full", text: row.aside.full }));
    wrap.append(el("p", { class: "aside for-simple", text: row.aside.simple }));
  }
  return wrap;
}

function chordToken(sym, key) {
  if (sym === "x") return el("span", { class: "chord mark", text: "×" });
  if (sym === "-") return el("span", { class: "chord mark", text: "·" });
  return el("span", { class: "chord" }, [
    el("span", { class: "as-chord", text: sym }),
    el("span", { class: "as-number", text: nashville(sym, key) }),
  ]);
}

function renderSection(section, key, songId) {
  const block = el("section", {
    class: section.lyrics || section.sheet ? "block lyric-block" : "block",
    id: songId === "hark" && section.name === "Chorus 1" ? "hark-chorus" : undefined,
  });
  block.append(el("h4", { text: section.time ? `${section.name} · ${section.time}` : section.name }));
  if (section.bars) block.append(el("p", { class: "when", text: `bars ${section.bars}` }));
  if (section.cue) block.append(el("p", { class: "cue", text: section.cue }));
  if (section.placement) block.append(el("p", { class: "cue", text: section.placement }));

  if (section.sheet) {
    for (const row of section.sheet) block.append(renderSheetRow(row, key));
    return block;
  }

  if (section.lyrics) {
    for (const line of section.lyrics) {
      const row = el("div", { class: "lyric-line" });
      for (const [sym, text] of line) {
        const chunk = el("span", { class: sym ? "chunk" : "chunk bare" });
        const above = el("span", { class: "above" });
        if (sym === "x") {
          above.append(el("span", { class: "as-chord", text: "×" }));
        } else if (sym) {
          above.append(el("span", { class: "as-chord", text: sym }));
          above.append(el("span", { class: "as-number", text: nashville(sym, key) }));
        }
        chunk.append(above);
        chunk.append(el("span", { class: "syllable", text }));
        row.append(chunk);
      }
      block.append(row);
    }
    return block;
  }

  for (const line of section.lines) {
    const row = el("div", { class: "line" });
    for (const sym of line) row.append(chordToken(sym, key));
    block.append(row);
  }
  return block;
}

function renderPart(part, songId) {
  const wrap = el("div", { class: part.change ? "part change" : "part" });
  wrap.append(
    el("div", { class: "keybanner" }, [
      el("p", { class: "kicker", text: part.change ? "Key change" : "Key" }),
      el("h3", { text: part.change ? `Now in ${part.key}` : part.key }),
      el("p", { class: "scale", text: scaleLegend(part.key) }),
      el("p", {
        class: "scale-note",
        text: part.change ? `Numbers are in ${part.key} from here.` : `Numbers are in ${part.key}.`,
      }),
    ]),
  );
  for (const section of part.sections) wrap.append(renderSection(section, part.key, songId));
  return wrap;
}

function metaLine(song) {
  return [song.keyLabel, `${song.bpm} bpm`, song.meter, ...song.tags].filter(Boolean).join(" · ");
}

function renderSong(song) {
  const ms = dottedEighth(song.bpm);
  const article = el("details", { class: "song", id: song.id });
  if (song.id === "hark") article.open = true;

  const chips = el("div", { class: "chips" }, [
    el("span", { class: "chip", text: song.keyLabel }),
    el("span", { class: "chip", text: `${song.bpm} bpm` }),
    el("span", { class: "chip", text: song.meter }),
    el("span", { class: "chip delay", text: `Delay ${ms} ms` }),
  ]);
  for (const tag of song.tags) chips.append(el("span", { class: "chip tag", text: tag }));

  article.append(
    el("summary", {}, [
      el("div", { class: "song-head" }, [
        el("span", { class: "num-badge", text: String(song.n) }),
        el("div", { class: "song-titles" }, [
          el("h2", { text: song.title }),
          el("p", { class: "artist", text: song.artist }),
        ]),
        el("span", { class: "chevron", "aria-hidden": "true" }),
      ]),
      chips,
    ]),
  );

  const body = el("div", { class: "song-body" });
  if (song.note) body.append(el("p", { class: "cue song-note", text: song.note }));
  body.append(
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
  for (const part of song.parts) body.append(renderPart(part, song.id));
  article.append(body);
  return article;
}

function renderMoment(item) {
  return el("section", { class: "moment", id: item.id }, [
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

function applyChart(mode) {
  const next = mode === "full" ? "full" : "simple";
  document.documentElement.dataset.voicing = next;
  try {
    localStorage.setItem(CHART_KEY, next);
  } catch {
    /* private mode */
  }
  const select = document.querySelector(".chart select");
  if (select) select.value = next;
}

function applyNotation(mode) {
  const next = mode === "numbers" ? "numbers" : "chords";
  document.documentElement.dataset.notation = next;
  try {
    localStorage.setItem(NOTATION_KEY, next);
  } catch {
    /* private mode */
  }
  const select = document.querySelector(".notation select");
  if (select) select.value = next;
}

function render() {
  document.title = `${week.when} · Guitar`;
  const app = document.getElementById("app");
  app.className = "";
  app.replaceChildren();
  applyNotation(savedNotation());
  applyChart(savedChart());

  const jumps = el("nav", { class: "jumps", "aria-label": "Songs" });
  for (const item of week.items) {
    if (item.type !== "song") continue;
    jumps.append(el("a", { href: `#${item.id}`, text: `${item.n} ${item.short}` }));
  }

  const notation = el("label", { class: "notation" }, [
    el("span", { text: "Show" }),
    el("select", { "aria-label": "Chord names or Nashville numbers" }, [
      el("option", { value: "chords", text: "Chords" }),
      el("option", { value: "numbers", text: "Numbers" }),
    ]),
  ]);
  const chart = el("label", { class: "notation chart" }, [
    el("span", { text: "Chart" }),
    el("select", { "aria-label": "Simplified triads or full chart chords" }, [
      el("option", { value: "simple", text: "Simplified" }),
      el("option", { value: "full", text: "Full" }),
    ]),
  ]);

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
    ]),
    el("div", { class: "controls" }, [notation, chart, el("button", { class: "theme", type: "button" })]),
    el("p", {
      class: "legend",
      text: "Simplified is plain triads. Full keeps the slash chords. Numbers restart after each key change. A slash number is the bass, like 1/3.",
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

  const hark = week.items.find((item) => item.id === "hark");
  const main = el("main", {}, [header, jumps, renderSong(hark), setlist]);
  for (const item of week.items) {
    if (item.id === "hark") continue;
    main.append(item.type === "moment" ? renderMoment(item) : renderSong(item));
  }
  main.append(
    el("footer", {}, [
      el("p", {
        text: "Dotted-8th delay is 60,000 ÷ BPM × 0.75, rounded to the nearest millisecond.",
      }),
    ]),
  );
  app.append(main);

  applyTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  applyNotation(savedNotation());
  applyChart(savedChart());
  document.querySelector(".theme").addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
  });
  notation.querySelector("select").addEventListener("change", (event) => {
    applyNotation(event.target.value);
  });
  chart.querySelector("select").addEventListener("change", (event) => {
    applyChart(event.target.value);
  });

  const openFromLink = (href) => {
    const id = (href || "").replace(/^#/, "");
    const node = document.getElementById(id);
    if (node?.tagName === "DETAILS") node.open = true;
  };
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (link) openFromLink(link.getAttribute("href"));
  });
  openFromLink(location.hash);

  const links = [...jumps.querySelectorAll("a")];
  const songs = [...main.querySelectorAll("details.song")];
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
