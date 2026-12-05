// Debug helper: print the parsed model of a chart as plain text.
// Usage: node bin/preview.js <file.pdf>
import { extractPages } from '../src/extract-node.js';
import { parseChart } from '../src/chart.js';

const song = parseChart(await extractPages(process.argv[2]));
console.log(`# ${song.title}  key=${song.key}  lyricSize=${song.lyricSize}`);
for (const runs of song.header) console.log('  hdr:', runs.map((r) => r.text + (r.sup ? `^${r.sup}` : '')).join(' '));
for (const b of song.blocks) {
  if (b.type === 'break') console.log('------');
  else if (b.type === 'heading') console.log(`\n[${b.badge ? b.badge + '] [' : ''}${b.text}]`);
  else if (b.type === 'note') console.log(`        (${b.text})`);
  else {
    let top = '';
    let bottom = '';
    for (const s of b.segments) {
      const col = Math.round(s.x * 2.2);
      top = top.padEnd(Math.max(col, top.length ? top.length + 1 : 0)) + (s.chord || '');
      bottom = bottom.padEnd(Math.max(col, bottom.length)) + (s.lyric || '');
    }
    if (b.kind !== 'lyrics') console.log(top);
    if (b.kind !== 'chords') console.log(bottom);
  }
}
