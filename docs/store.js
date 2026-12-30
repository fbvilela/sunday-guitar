// A small key-value store for the PDFs and settings kept on this device.
function result(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function run(mode, action) {
  const opening = indexedDB.open('sunday-guitar', 1)
  opening.onupgradeneeded = () => opening.result.createObjectStore('files')
  const db = await result(opening)
  try {
    const transaction = db.transaction('files', mode)
    const request = action(transaction.objectStore('files'))
    // A write only counts once its transaction completes. Running out of space aborts it.
    await new Promise((resolve, reject) => {
      transaction.oncomplete = resolve
      transaction.onabort = () => reject(transaction.error)
    })
    return request.result
  } finally {
    db.close()
  }
}

export const load = key => run('readonly', files => files.get(key))
export const save = (key, value) => run('readwrite', files => files.put(value, key))
export const remove = key => run('readwrite', files => files.delete(key))
