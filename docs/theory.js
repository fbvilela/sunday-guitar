// Nashville numbers for the weekly guide. No DOM, so node can check the set.

export const PC = {
  C: 0,
  "C#": 1,
  Db: 1,
  D: 2,
  "D#": 3,
  Eb: 3,
  E: 4,
  F: 5,
  "F#": 6,
  Gb: 6,
  G: 7,
  "G#": 8,
  Ab: 8,
  A: 9,
  "A#": 10,
  Bb: 10,
  B: 11,
};

const FLAT_KEYS = new Set(["F", "Bb", "Eb", "Ab", "Db", "Gb"]);
const FLAT_NAMES = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];
const SHARP_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

export function dottedEighth(bpm) {
  return Math.round((60000 / bpm) * 0.75);
}

export function parseSymbol(sym) {
  const slash = sym.indexOf("/");
  const upper = slash === -1 ? sym : sym.slice(0, slash);
  const bass = slash === -1 ? null : sym.slice(slash + 1);
  const match = /^([A-G](?:#|b)?)(.*)$/.exec(upper);
  if (!match || (bass && !/^([A-G](?:#|b)?)$/.test(bass))) {
    throw new Error(`Bad chord symbol: ${sym}`);
  }
  if (PC[match[1]] == null || (bass && PC[bass] == null)) {
    throw new Error(`Bad note in: ${sym}`);
  }
  return { sym, upper, root: match[1], suffix: match[2], bass };
}

function quality(suffix) {
  switch (suffix) {
    case "":
      return "";
    case "m":
      return "m";
    case "m7":
      return "m7";
    case "m9":
      return "m9";
    case "m7(4)":
      return "m7sus";
    case "7":
      return "7";
    case "ma7":
    case "maj7":
      return "maj7";
    case "ma9":
    case "maj9":
      return "maj9";
    case "sus":
    case "sus4":
    case "(4)":
    case "4":
      return "sus";
    case "sus2":
    case "2(no3)":
      return "sus2";
    case "2":
    case "add2":
    case "add9":
      return "²";
    case "5":
      return "no3";
    case "dim":
    case "°":
      return "°";
    case "add4":
      return "add4";
    default:
      throw new Error(`Unknown chord suffix: ${suffix}`);
  }
}

export function degree(note, key) {
  const semi = (PC[note] - PC[key] + 12) % 12;
  if (semi === 0) return "1";
  if (semi === 2) return "2";
  if (semi === 4) return "3";
  if (semi === 5) return "4";
  if (semi === 7) return "5";
  if (semi === 9) return "6";
  if (semi === 11) return "7";
  const sharp = note.includes("#");
  if (semi === 1) return sharp ? "#1" : "b2";
  if (semi === 3) return sharp ? "#2" : "b3";
  if (semi === 6) return sharp ? "#4" : "b5";
  if (semi === 8) return sharp ? "#5" : "b6";
  if (semi === 10) return sharp ? "#6" : "b7";
  throw new Error(`No degree for ${note} in ${key}`);
}

export function nashville(sym, key) {
  if (sym === "x" || sym === "-") return "";
  const { root, suffix, bass } = parseSymbol(sym);
  const num = `${degree(root, key)}${quality(suffix)}`;
  return bass ? `${num}/${degree(bass, key)}` : num;
}

export function scaleLegend(key) {
  const names = FLAT_KEYS.has(key) ? FLAT_NAMES : SHARP_NAMES;
  const root = PC[key];
  return [0, 2, 4, 5, 7, 9, 11]
    .map((step, index) => `${index + 1} ${names[(root + step) % 12]}`)
    .join(" · ");
}

function checkSymbol(song, section, sym, key, errors) {
  if (!sym || sym === "x" || sym === "×" || sym === "-") return;
  try {
    nashville(sym, key);
  } catch (error) {
    errors.push(`${song} ${section}: ${error.message}`);
  }
}

export function validate(week) {
  const errors = [];
  const songs = week.items.filter((item) => item.type === "song");
  if (songs.map((song) => song.n).join(",") !== "1,2,3,4,5,6") {
    errors.push("Songs must stay numbered 1–6 in service order.");
  }
  for (const song of songs) {
    if (!Number.isFinite(song.bpm) || song.bpm <= 0) errors.push(`${song.title}: bad bpm`);
    for (const part of song.parts) {
      if (PC[part.key] == null) errors.push(`${song.title}: bad key ${part.key}`);
      if (part.shapes) errors.push(`${song.title} ${part.key}: fretboard shapes are no longer part of the set`);
      for (const section of part.sections) {
        for (const line of section.lines || []) {
          for (const sym of line) checkSymbol(song.title, section.name, sym, part.key, errors);
        }
        for (const line of section.lyrics || []) {
          for (const [sym, text] of line) {
            if (typeof text !== "string") errors.push(`${song.title} ${section.name}: lyric chunk needs text`);
            if (sym) checkSymbol(song.title, section.name, sym, part.key, errors);
          }
        }
        for (const row of section.sheet || []) {
          for (const chunks of [row.full, row.simple]) {
            for (const item of chunks || []) {
              if (Array.isArray(item) && item[0]) checkSymbol(song.title, section.name, item[0], part.key, errors);
            }
          }
          for (const bars of [row.boxes?.full, row.boxes?.simple]) {
            for (const bar of bars || []) {
              for (const sym of bar) checkSymbol(song.title, section.name, sym, part.key, errors);
            }
          }
        }
        if (!section.lines && !section.lyrics && !section.sheet) {
          errors.push(`${song.title} ${section.name}: section has no chords`);
        }
      }
    }
  }
  const hark = songs.find((song) => song.id === "hark");
  const blob = JSON.stringify(hark);
  if (/confidence|verified|inferred|praisecharts|librosa/i.test(blob)) {
    errors.push("Hark still contains confidence notes or sources.");
  }
  if (
    hark?.note !==
    "Chords re-timed from the rehearsal track (1 bar = 2 s). Chords change every 1–2 bars, not every line."
  ) {
    errors.push("Hark note is missing.");
  }
  const verse = hark?.parts?.[0]?.sections?.find((section) => section.name === "Verse 1");
  const first = verse?.sheet?.find((row) => row.full);
  if (first?.full?.[0]?.[0] !== "Bb/D" || first?.simple?.[0]?.[0] !== "Bb" || first?.label !== "bars 13–14") {
    errors.push("Verse 1 no longer starts on the pick-up Hark.");
  }
  return errors;
}
