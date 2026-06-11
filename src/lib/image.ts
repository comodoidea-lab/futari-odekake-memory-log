/**
 * 写真を Firestore に保存できるサイズ（1ドキュメント1MiB制限）まで
 * 圧縮して data URL にする。
 */
export async function compressImage(
  file: File,
  maxSize = 800,
  quality = 0.7,
): Promise<string> {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height))
  const width = Math.round(bitmap.width * scale)
  const height = Math.round(bitmap.height * scale)

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas is not supported')
  ctx.drawImage(bitmap, 0, 0, width, height)
  bitmap.close()

  let q = quality
  let dataUrl = canvas.toDataURL('image/jpeg', q)
  // 250KB 程度に収まるまで品質を下げる
  while (dataUrl.length > 250 * 1024 && q > 0.3) {
    q -= 0.1
    dataUrl = canvas.toDataURL('image/jpeg', q)
  }
  return dataUrl
}
