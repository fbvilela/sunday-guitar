// Charts are stored encrypted because the site is public. The key is in the private link, after the #,
// a part that browsers never send to the server. It is also remembered on the device.
function findKey() {
  const fromLink = location.hash.slice(1)
  try {
    if (fromLink) localStorage.setItem('key', fromLink)
    return fromLink || localStorage.getItem('key')
  } catch {
    return fromLink
  }
}

// Returns a function that loads a song's PDF, or nothing if this device has no key.
export async function openLibrary() {
  const text = findKey()
  if (!text) return
  const secret = Uint8Array.from(atob(text.replaceAll('-', '+').replaceAll('_', '/')), letter => letter.charCodeAt(0))
  const key = await crypto.subtle.importKey('raw', secret, 'AES-GCM', false, ['decrypt'])
  return async song => {
    // Check for a newer chart each time, and use the cached copy if there is none.
    const response = await fetch(`charts/${song.id}.bin`, { cache: 'no-cache' })
    if (!response.ok) throw new Error(`${song.id}: ${response.status}`)
    const file = new Uint8Array(await response.arrayBuffer())
    return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: file.subarray(0, 12) }, key, file.subarray(12)))
  }
}
