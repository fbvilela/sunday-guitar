// Chord math for the weekly guide: Nashville numbers and G–B–e grip checks.
// No DOM, so a quick node import can confirm every voicing before a reload.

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
const SPELL = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"];

// Visual order: high e on top, then B, then G.
export const STRING_ORDER = ["e", "B", "G"];
export const OPEN = { e: 4, B: 11, G: 7 };
export const FRET_LO = 5;
export const FRET_HI = 11;

const BASE_IV = ["R", "b2", "2", "b3", "3", "4", "b5", "5", "b6", "6", "b7", "7"];

const KINDS = {
  maj: [0, 4, 7],
  m: [0, 3, 7],
  5: [0, 7],
  dim: [0, 3, 6],
  sus4: [0, 5, 7],
  sus2: [0, 2, 7],
  add9: [0, 2, 4, 7],
  add4: [0, 4, 5, 7],
  m7: [0, 3, 7, 10],
  m9: [0, 2, 3, 7, 10],
  m7sus: [0, 5, 7, 10],
  maj7: [0, 4, 7, 11],
  maj9: [0, 2, 4, 7, 11],
  7: [0, 4, 7, 10],
};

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

export function kindOf(suffix) {
  switch (suffix) {
    case "":
      return "maj";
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
      return "sus4";
    case "sus2":
    case "2(no3)":
      return "sus2";
    case "2":
    case "add2":
    case "add9":
      return "add9";
    case "5":
      return "5";
    case "dim":
    case "°":
      return "dim";
    case "add4":
      return "add4";
    default:
      throw new Error(`Unknown chord suffix: ${suffix}`);
  }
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

export function spell(pc) {
  return SPELL[pc];
}

function labelInterval(semi, suffix, semis) {
  if (semi === 2 && (semis.includes(4) || /9/.test(suffix))) return "9";
  if (semi === 2) return "2";
  return BASE_IV[semi];
}

export function voicing(shape) {
  const { root, suffix } = parseSymbol(shape.name);
  const rootPc = PC[root];
  const played = STRING_ORDER.map((id) => {
    if (!Object.prototype.hasOwnProperty.call(shape.frets, id)) {
      throw new Error(`${shape.name} is missing the ${id} string`);
    }
    const fret = shape.frets[id];
    if (fret == null) return { id, fret: null, pc: null, semi: null, label: null };
    const pc = (OPEN[id] + fret) % 12;
    const semi = (pc - rootPc + 12) % 12;
    return { id, fret, pc, semi, label: null };
  });
  const semis = played.filter((note) => note.semi != null).map((note) => note.semi);
  for (const note of played) {
    if (note.semi != null) note.label = labelInterval(note.semi, suffix, semis);
  }
  return played;
}

export function fretCode(shape) {
  const text = (value) => (value == null ? "x" : String(value));
  return `${text(shape.frets.G)}–${text(shape.frets.B)}–${text(shape.frets.e)}`;
}

function allowed(sym) {
  const { root, suffix } = parseSymbol(sym);
  const steps = KINDS[kindOf(suffix)];
  return new Set(steps.map((step) => (PC[root] + step) % 12));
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
      const covered = new Map();
      for (const shape of part.shapes) {
        let notes;
        try {
          notes = voicing(shape);
        } catch (error) {
          errors.push(`${song.title} ${part.key}: ${error.message}`);
          continue;
        }
        const played = notes.filter((note) => note.fret != null);
        if (played.length < 2) errors.push(`${song.title}: ${shape.name} needs at least two notes`);
        for (const note of played) {
          if (!Number.isInteger(note.fret) || note.fret < FRET_LO || note.fret > FRET_HI) {
            errors.push(`${song.title}: ${shape.name} fret ${note.fret} is outside ${FRET_LO}–${FRET_HI}`);
          }
        }
        const pcs = played.map((note) => note.pc);
        const check = (sym) => {
          let allow;
          try {
            allow = allowed(sym);
          } catch (error) {
            errors.push(`${song.title}: ${error.message}`);
            return;
          }
          for (const pc of pcs) {
            if (!allow.has(pc)) {
              errors.push(
                `${song.title} key ${part.key}: ${shape.title} plays ${spell(pc)} which is not in ${sym}`,
              );
            }
          }
        };
        check(shape.name);
        for (const sym of shape.covers) {
          if (covered.has(sym)) errors.push(`${song.title} key ${part.key}: ${sym} is on two grips`);
          covered.set(sym, shape.title);
          check(sym);
        }
      }
      for (const section of part.sections) {
        for (const line of section.lines) {
          for (const sym of line) {
            if (sym === "x" || sym === "-") continue;
            try {
              nashville(sym, part.key);
            } catch (error) {
              errors.push(`${song.title} ${section.name}: ${error.message}`);
            }
            if (!covered.has(sym)) {
              errors.push(`${song.title} key ${part.key} ${section.name}: no grip for ${sym}`);
            }
          }
        }
      }
    }
  }
  return errors;
}

export function describe(week) {
  const lines = [];
  for (const item of week.items) {
    if (item.type !== "song") continue;
    lines.push(`\n== ${item.n}. ${item.title} · ${dottedEighth(item.bpm)} ms`);
    for (const part of item.parts) {
      lines.push(`-- ${part.key} · ${scaleLegend(part.key)}`);
      const symbols = [];
      for (const section of part.sections) {
        for (const line of section.lines) {
          for (const sym of line) {
            if (sym !== "x" && sym !== "-" && !symbols.includes(sym)) symbols.push(sym);
          }
        }
      }
      lines.push(symbols.map((sym) => `${sym} ${nashville(sym, part.key)}`).join(" | "));
      for (const shape of part.shapes) {
        const notes = voicing(shape)
          .map((note) =>
            note.fret == null ? `${note.id} mute` : `${note.id}${note.fret}:${spell(note.pc)}=${note.label}`,
          )
          .join(" ");
        lines.push(`  ${shape.title} [${fretCode(shape)}] ${notes}`);
      }
    }
  }
  return lines.join("\n");
}
