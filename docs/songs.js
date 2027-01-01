// The set, in playing order. The charts are licensed, so only titles and keys belong here.
// `title` and `keyLine` must both appear on a PDF's first page for it to be recognised.
export const songs = [
  { id: 'praise', title: "Can't Help But Praise", key: 'D', keyLine: 'Key: D ', font: '"Open Sans", sans-serif' },
  { id: 'glory', title: 'Come and Get Your Glory', key: 'C', keyLine: 'Key: C ', font: '"Open Sans", sans-serif' },
  { id: 'witnessed', title: "I've Witnessed It", key: 'F', keyLine: 'Key - F |', font: 'Verdana, sans-serif' },
  { id: 'forever', title: 'Forever & Amen', key: 'G', keyLine: 'Key - G |', font: 'Verdana, sans-serif' },
]

export function identify(firstPageText) {
  return songs.find(song => firstPageText.includes(song.title) && firstPageText.includes(song.keyLine))
}
