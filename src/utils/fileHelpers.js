const ALLOWED = ['image/jpeg', 'image/png', 'image/webp']
const ALLOWED_EXT = /\.(jpe?g|png|webp)$/i

export function nameFromFileName(fileName) {
  const withoutExt = fileName.replace(/\.[^./\\]+$/, '')
  return withoutExt
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function isImage(file) {
  return ALLOWED.includes(file.type) || ALLOWED_EXT.test(file.name)
}

export function filesToParticipants(fileList) {
  return Array.from(fileList)
    .filter(isImage)
    .map((file) => ({
      id: file.name,
      name: nameFromFileName(file.name),
      fileName: file.name,
      blob: file,
      imageUrl: URL.createObjectURL(file),
    }))
}

export function participantFromRecord(rec) {
  return {
    id: rec.id,
    name: rec.name,
    fileName: rec.fileName,
    blob: rec.blob,
    imageUrl: URL.createObjectURL(rec.blob),
  }
}
