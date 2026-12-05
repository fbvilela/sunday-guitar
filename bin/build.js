// Build a single self-contained HTML set list from a folder of chart PDFs.
// Usage: node bin/build.js "<folder>" [--out dist/<name>.html] [--json]
//   --json also writes the parsed song model next to the HTML (debugging).
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import { extractPages } from '../src/extract-node.js';
import { parseChart } from '../src/chart.js';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const args = process.argv.slice(2);
const folder = args.find((a) => !a.startsWith('--'));
if (!folder) {
  console.error('Usage: node bin/build.js "<folder of PDFs>" [--out file.html]');
  process.exit(1);
}
const name = path.basename(path.resolve(folder));
const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const outIndex = args.indexOf('--out');
const out = outIndex >= 0 ? args[outIndex + 1] : path.join(root, 'dist', `${slug}.html`);

const files = (await fs.readdir(folder)).filter((f) => f.toLowerCase().endsWith('.pdf')).sort();
const songs = [];
for (const file of files) {
  const song = parseChart(await extractPages(path.join(folder, file)));
  const id = crypto.createHash('sha1').update(file).digest('hex').slice(0, 10);
  songs.push({ id, file, ...song });
  console.log(`${song.key ? song.key.padEnd(3) : '?? '} ${song.title}  (${song.blocks.length} blocks)  ← ${file}`);
}

// Optional setlist.txt in the folder: one song per line (title, or the start of it).
// Lines starting with # are ignored. Songs not listed go last.
const normalize = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const setlistPath = path.join(folder, 'setlist.txt');
const setlist = await fs.readFile(setlistPath, 'utf8').catch((err) => {
  if (err.code === 'ENOENT') return null;
  throw err;
});
if (setlist !== null) {
  const ranked = [];
  for (const line of setlist.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))) {
    const want = normalize(line);
    const match = songs.filter((s) => normalize(s.title).startsWith(want) || normalize(s.file).startsWith(want));
    if (match.length !== 1) {
      console.error(`setlist.txt: "${line}" matches ${match.length} songs (${match.map((m) => m.title).join(', ') || 'none'})`);
      process.exit(1);
    }
    if (ranked.includes(match[0])) {
      console.error(`setlist.txt: "${line}" is listed twice`);
      process.exit(1);
    }
    ranked.push(match[0]);
  }
  const rest = songs.filter((s) => !ranked.includes(s));
  for (const s of rest) console.warn(`setlist.txt: "${s.title}" not listed, placed last`);
  songs.splice(0, songs.length, ...ranked, ...rest);
  console.log(`\nOrder: ${songs.map((s) => s.title).join(' → ')}`);
}

const bundle = await esbuild.build({
  entryPoints: [path.join(root, 'src/app/app.js')],
  bundle: true,
  format: 'iife',
  target: ['safari15'],
  minify: false,
  write: false,
});

// JSON inside <script>: escape "<" so chart text can never close the tag.
const json = JSON.stringify(songs).replace(/</g, '\\u003c');
const escapeHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const css = await fs.readFile(path.join(root, 'src/app/styles.css'), 'utf8');
// Build id: changes whenever the songs, order, code or styles change.
const build = crypto.createHash('sha1').update(json).update(bundle.outputFiles[0].text).update(css).digest('hex').slice(0, 12);
const template = await fs.readFile(path.join(root, 'src/app/index.html'), 'utf8');
const html = template
  .replaceAll('{{TITLE}}', escapeHtml(name))
  .replace('{{SET_ID}}', escapeHtml(slug))
  .replace('{{BUILD}}', build)
  .replace('{{CSS}}', () => css)
  .replace('{{SONGS}}', () => json)
  .replace('{{JS}}', () => bundle.outputFiles[0].text);

await fs.mkdir(path.dirname(out), { recursive: true });
await fs.writeFile(out, html);
// Polled by the page (bypassing the HTTP cache) to pick up new builds.
await fs.writeFile(path.join(path.dirname(out), 'version.json'), JSON.stringify({ build }) + '\n');
if (args.includes('--json')) await fs.writeFile(out.replace(/\.html$/, '.json'), JSON.stringify(songs, null, 2));
console.log(`\nWrote ${out}`);
