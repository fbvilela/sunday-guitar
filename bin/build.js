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
const template = await fs.readFile(path.join(root, 'src/app/index.html'), 'utf8');
const css = await fs.readFile(path.join(root, 'src/app/styles.css'), 'utf8');
const html = template
  .replaceAll('{{TITLE}}', escapeHtml(name))
  .replace('{{SET_ID}}', escapeHtml(slug))
  .replace('{{CSS}}', () => css)
  .replace('{{SONGS}}', () => json)
  .replace('{{JS}}', () => bundle.outputFiles[0].text);

await fs.mkdir(path.dirname(out), { recursive: true });
await fs.writeFile(out, html);
if (args.includes('--json')) await fs.writeFile(out.replace(/\.html$/, '.json'), JSON.stringify(songs, null, 2));
console.log(`\nWrote ${out}`);
