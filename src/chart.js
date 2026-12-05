// Turn positioned PDF text (from pdfjs) into a song model.
// Pure module: no Node or DOM APIs, so it can also run in the browser.
//
// Input: pages = [{ width, height, items: [{ str, x, y, w, h, bold, italic }] }]
//   x, y are PDF user-space (origin bottom-left, y = baseline), h = font size.
//
// Output: {
//   title, header: [Run[]], key, blocks: Block[]
// }
//   Run   = { text, sup?, bold? }
//   Block = { type: 'heading', badge, text }
//         | { type: 'line', kind: 'chords'|'lyrics'|'pair', indent, segments: Segment[] }
//         | { type: 'note', text }
//         | { type: 'break' }                     (column / page boundary)
//   Segment = { x, chord?: string, lyric?: string }   (x in em, relative to column left)

import { isChord } from './chords.js';

const SECTION_RE =
  /\b(INTRO|VERSE|PRE-?CHORUS|CHORUS|POST-?CHORUS|BRIDGE|OUTRO|TURNAROUND|INSTRUMENTAL|INTERLUDE|VAMP|TAG|ENDING|REFRAIN|HOOK|BREAKDOWN|SOLO|BREAK|CODA|RAP|EXHORTATION|SPONTANEOUS)\b/;
const KEY_RE = /Key\s*[-:]\s*([A-G][#b]?m?)\b/;

function mode(values) {
  const counts = new Map();
  for (const v of values) counts.set(v, (counts.get(v) || 0) + 1);
  let best = null;
  let bestCount = 0;
  for (const [v, c] of counts) if (c > bestCount) [best, bestCount] = [v, c];
  return best;
}

const round1 = (n) => Math.round(n * 10) / 10;

/** Attach raised, smaller glyph runs (chord suffixes like E⁵, I²) to the run they follow. */
function mergeSuperscripts(items) {
  const result = [];
  const bases = [];
  const ascending = items.map((it) => ({ ...it, sup: '' })).sort((a, b) => a.y - b.y || a.x - b.x);
  for (const it of ascending) {
    // Ascending y: bases (lower baseline) are seen before their superscripts.
    const base = bases.find(
      (b) =>
        b.bold === it.bold &&
        it.h < b.h &&
        it.y > b.y &&
        it.y - b.y < b.h * 0.8 &&
        it.x - (b.x + b.w) > -1.5 && it.x - (b.x + b.w) < b.h * 0.5,
    );
    if (base) {
      base.sup += it.str;
      base.w += it.w;
    } else {
      bases.push(it);
      result.push(it);
    }
  }
  return result;
}

/** Group items into text lines (top to bottom), each line's items sorted by x. */
function groupLines(items) {
  const sorted = [...items].sort((a, b) => b.y - a.y || a.x - b.x);
  const lines = [];
  for (const it of sorted) {
    const line = lines.find((l) => Math.abs(l.y - it.y) <= Math.max(l.h, it.h) * 0.3);
    if (line) {
      line.items.push(it);
      line.h = Math.max(line.h, it.h);
    } else {
      lines.push({ y: it.y, h: it.h, items: [it] });
    }
  }
  for (const l of lines) l.items.sort((a, b) => a.x - b.x);
  return lines.sort((a, b) => b.y - a.y);
}

const lineText = (line) =>
  line.items.map((i) => i.str + i.sup).join(' ').replace(/\s+/g, ' ').trim();

/** Split each item into whitespace-separated tokens with estimated x. */
function tokens(line) {
  const out = [];
  for (const it of line.items) {
    const len = it.str.length + it.sup.length;
    const charW = len ? it.w / len : 0;
    const re = /\S+/g;
    let m;
    const parts = [];
    while ((m = re.exec(it.str))) {
      const x = it.x + m.index * charW;
      parts.push({ text: m[0], x, end: x + m[0].length * charW });
    }
    if (!parts.length && it.sup) parts.push({ text: '', x: it.x, end: it.x });
    if (parts.length && it.sup) {
      const last = parts[parts.length - 1];
      last.text += it.sup;
      last.end = it.x + it.w;
    }
    for (const p of parts) {
      // Glyph runs that touch (e.g. "(A" + "2" + ")") are one token.
      const prev = out[out.length - 1];
      const openParen = prev && (prev.text.match(/\(/g) || []).length > (prev.text.match(/\)/g) || []).length;
      if (prev && p.x - prev.end < 0.5) {
        prev.text += p.text;
        prev.end = p.end;
      } else if (prev && openParen && !isChord(prev.text) && !p.text.startsWith('(')) {
        // Keep a parenthetical annotation such as "(To Turn. / Ch. 1)" in one piece.
        prev.text += ' ' + p.text;
        prev.end = p.end;
      } else {
        out.push(p);
      }
    }
  }
  return out;
}

/** Find a vertical gutter that splits the page body into two columns. */
function findColumnSplit(items, width) {
  const occ = new Uint8Array(Math.ceil(width) + 1);
  for (const it of items) {
    for (let x = Math.floor(it.x); x <= Math.min(occ.length - 1, Math.ceil(it.x + it.w)); x++) occ[x] = 1;
  }
  let best = null;
  let start = null;
  const lo = Math.floor(width * 0.25);
  const hi = Math.ceil(width * 0.75);
  for (let x = lo; x <= hi + 1; x++) {
    if (x <= hi && !occ[x]) {
      if (start === null) start = x;
    } else if (start !== null) {
      if (!best || x - start > best.size) best = { at: (start + x) / 2, size: x - start };
      start = null;
    }
  }
  if (!best || best.size < 15) return null;
  const left = items.filter((i) => i.x + i.w < best.at).length;
  const right = items.filter((i) => i.x > best.at).length;
  if (left < 10 || right < 10) return null;
  return best.at;
}

function classify(line, lyricSize) {
  const text = lineText(line);
  const boldShare = line.items.filter((i) => i.bold).length / line.items.length;
  if (boldShare >= 0.5) {
    if (SECTION_RE.test(text) && text.split(' ').length <= 6) return 'heading';
    return tokens(line).some((t) => isChord(t.text)) || /N\.C\./.test(text) ? 'chords' : 'bold';
  }
  if (line.h < lyricSize * 0.95) return 'note';
  return 'lyrics';
}

function headingBlock(line) {
  const text = lineText(line);
  const toks = text.split(' ');
  if (toks.length > 1 && toks[0].length <= 3 && !SECTION_RE.test(toks[0])) {
    return { type: 'heading', badge: toks[0], text: toks.slice(1).join(' ') };
  }
  return { type: 'heading', badge: null, text };
}

/**
 * Build segments: each chord anchors a segment; lyrics are split at chord x positions.
 * All x in em relative to the column's left edge.
 */
function buildSegments(chordLine, lyricLine, left, size) {
  const em = (x) => round1((x - left) / size);
  const chords = chordLine ? tokens(chordLine) : [];
  const anchors = chords.map((c) => ({ x: c.x, chord: c.text, lyric: '' }));

  const pieces = [];
  if (lyricLine) {
    for (const it of lyricLine.items) {
      const text = it.str + it.sup;
      const charW = text.length ? it.w / text.length : 0;
      // Split this run wherever a chord anchor falls inside it.
      const cuts = anchors
        .map((a) => a.x)
        .filter((ax) => ax > it.x + charW * 0.5 && ax < it.x + it.w - charW * 0.5)
        .map((ax) => Math.round((ax - it.x) / charW));
      let prev = 0;
      for (const c of [...cuts, text.length]) {
        if (c > prev) pieces.push({ x: it.x + prev * charW, end: it.x + c * charW, text: text.slice(prev, c) });
        prev = c;
      }
    }
  }

  // Segments start at each chord anchor, plus at the first lyric if it precedes every chord.
  const segs = anchors.map((a) => ({ ...a }));
  if (pieces.length && (!segs.length || pieces[0].x < segs[0].x - size * 0.3)) {
    segs.unshift({ x: pieces[0].x, chord: null, lyric: '' });
  }
  segs.sort((a, b) => a.x - b.x);

  let prevPiece = null;
  let prevOwner = null;
  for (const p of pieces) {
    // Owning segment: the last one starting at or before this piece (with tolerance).
    let owner = segs[0];
    for (const s of segs) if (s.x <= p.x + size * 0.3) owner = s;
    // A word gap that falls on a segment boundary stays as a trailing space.
    if (prevOwner && prevOwner !== owner && p.x - prevPiece.end > size * 0.15) prevOwner.lyric += ' ';
    prevPiece = p;
    prevOwner = owner;
    if (owner.lyric) {
      const gap = p.x - owner.lastEnd;
      // Ordinary word gaps become one space; only wide, deliberate gaps keep their width.
      if (gap > size * 0.15) owner.lyric += gap < size ? ' ' : ' '.repeat(Math.round(gap / (size * 0.3)));
    } else if (p.x - owner.x > size * 0.3) {
      owner.lyric = ' '.repeat(Math.round((p.x - owner.x) / (size * 0.3)));
    }
    owner.lyric += p.text;
    owner.lastEnd = p.end;
  }

  return segs.map((s) => {
    const seg = { x: em(s.x) };
    if (s.chord) seg.chord = s.chord;
    if (s.lyric) seg.lyric = s.lyric;
    return seg;
  });
}

function runsOf(line) {
  return line.items.map((i) => {
    const r = { text: i.str.trim() };
    if (i.sup) r.sup = i.sup;
    if (i.bold) r.bold = true;
    return r;
  }).filter((r) => r.text || r.sup);
}

export function parseChart(pages) {
  const all = pages.flatMap((p) => p.items);
  const regular = all.filter((i) => !i.bold && i.str.trim());
  const lyricSize = round1(mode(regular.map((i) => round1(i.h))) || 12);
  const titleItem = pages[0].items.reduce((a, b) => (b.h > a.h ? b : a));
  const title = titleItem.str.trim();

  const header = [];
  const blocks = [];
  let key = null;

  pages.forEach((page, pageIndex) => {
    const items = mergeSuperscripts(page.items.filter((i) => i.str.trim() || i.sup));
    let lines = groupLines(items);

    // Header: on page 1 everything above the first section heading; later pages drop the
    // repeated title / page-number line.
    if (pageIndex === 0) {
      const firstHeading = lines.findIndex((l) => classify(l, lyricSize) === 'heading');
      const headerLines = lines.slice(0, Math.max(0, firstHeading));
      for (const l of headerLines) {
        const t = lineText(l);
        const k = KEY_RE.exec(t);
        if (k && !key) key = k[1];
        const runs = runsOf(l).filter((r) => r.text !== title);
        const page = runs.findIndex((r) => r.text === 'Page:');
        if (page >= 0) runs.splice(page, runs.slice(page + 1).findIndex((r) => !/^[\d/]+$/.test(r.text)) + 1 || runs.length - page);
        if (runs.length) header.push(runs);
      }
      lines = lines.slice(Math.max(0, firstHeading));
    } else {
      lines = lines.filter((l) => !/Page:\s*\d+\s*\/\s*\d+/.test(lineText(l)) && !(l.h > lyricSize * 1.3 && lineText(l).startsWith(title)));
    }

    // Footer / copyright: small print.
    lines = lines.filter((l) => l.h >= lyricSize * 0.7);

    const body = lines.flatMap((l) => l.items);
    const split = findColumnSplit(body, page.width);
    const columns = split === null ? [lines] : [
      groupLines(body.filter((i) => i.x < split)),
      groupLines(body.filter((i) => i.x >= split)),
    ];

    for (const colLines of columns) {
      if (!colLines.length) continue;
      if (blocks.length) blocks.push({ type: 'break' });
      const left = Math.min(...colLines.flatMap((l) => l.items.map((i) => i.x)));
      const kinds = colLines.map((l) => classify(l, lyricSize));
      for (let i = 0; i < colLines.length; i++) {
        const line = colLines[i];
        const kind = kinds[i];
        if (kind === 'heading') {
          blocks.push(headingBlock(line));
        } else if (kind === 'note') {
          blocks.push({ type: 'note', text: lineText(line) });
        } else if (kind === 'chords' || kind === 'bold') {
          const next = colLines[i + 1];
          const pairs = next && kinds[i + 1] === 'lyrics' && line.y - next.y < lyricSize * 1.6;
          blocks.push({
            type: 'line',
            kind: pairs ? 'pair' : 'chords',
            segments: buildSegments(line, pairs ? next : null, left, lyricSize),
          });
          if (pairs) i++;
        } else {
          blocks.push({ type: 'line', kind: 'lyrics', segments: buildSegments(null, line, left, lyricSize) });
        }
      }
    }
  });

  // Font family of the lyrics, e.g. "VerdanaRegular" -> "Verdana".
  const family = (mode(regular.map((i) => i.font || '')) || '').replace(/[-_]?(Regular|Roman|Book|MT)$/i, '');
  return { title, header, key, lyricSize, family, blocks };
}
