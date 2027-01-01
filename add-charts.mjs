// Encrypts chart PDFs into docs/charts, so the public site holds nothing readable.
// node add-charts.mjs <PDF>...
// The key stays in ~/.config/sunday-guitar/key. Losing it means every chart must be added again.
import { webcrypto } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { identify } from './docs/songs.js'
import { openPdf, pageText } from './docs/pdf.js'

const folder = `${homedir()}/.config/sunday-guitar`
const keyFile = `${folder}/key`
if (!existsSync(keyFile)) {
  mkdirSync(folder, { recursive: true, mode: 0o700 })
  const bytes = webcrypto.getRandomValues(new Uint8Array(32))
  writeFileSync(keyFile, Buffer.from(bytes).toString('base64url'), { mode: 0o600 })
}
const secret = Buffer.from(readFileSync(keyFile, 'utf8').trim(), 'base64url')
const key = await webcrypto.subtle.importKey('raw', secret, 'AES-GCM', false, ['encrypt'])

mkdirSync('docs/charts', { recursive: true })
for (const path of process.argv.slice(2)) {
  const bytes = new Uint8Array(readFileSync(path))
  const { pages, close } = await openPdf(bytes)
  const song = identify(await pageText(pages[0]))
  await close()
  if (!song) throw new Error(`${path} is not in docs/songs.js`)
  // Each file starts with its own random 12-byte nonce.
  const iv = webcrypto.getRandomValues(new Uint8Array(12))
  const encrypted = await webcrypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes)
  writeFileSync(`docs/charts/${song.id}.bin`, Buffer.concat([iv, Buffer.from(encrypted)]))
  console.log(`${song.title} -> docs/charts/${song.id}.bin`)
}
