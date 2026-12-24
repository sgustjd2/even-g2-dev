// 캔버스에 그려 G2 이미지 컨테이너로 보낼 PNG 바이트를 만든다.
// 검정(0)은 안경에서 투명, 흰색(255)은 가장 밝은 녹색이다.
export async function drawPng(width: number, height: number, draw: (g: CanvasRenderingContext2D) => void, dither = false) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const g = canvas.getContext('2d', { willReadFrequently: true })!
  g.fillStyle = '#000'
  g.fillRect(0, 0, width, height)
  draw(g)
  if (dither) floydSteinberg(g, width, height)
  const blob = await new Promise<Blob>(resolve => canvas.toBlob(b => resolve(b!), 'image/png'))
  return new Uint8Array(await blob.arrayBuffer())
}

// 16단계로 줄일 때 생기는 띠를 점으로 흩어 준다. 사진·그라데이션에만 쓴다.
function floydSteinberg(g: CanvasRenderingContext2D, w: number, h: number) {
  const image = g.getImageData(0, 0, w, h)
  const d = image.data
  const gray = new Float32Array(w * h)
  for (let i = 0; i < w * h; i++) gray[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2]
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x
      const next = Math.max(0, Math.min(15, Math.round(gray[i] / 17))) * 17
      const error = gray[i] - next
      gray[i] = next
      if (x + 1 < w) gray[i + 1] += (error * 7) / 16
      if (y + 1 < h) {
        if (x > 0) gray[i + w - 1] += (error * 3) / 16
        gray[i + w] += (error * 5) / 16
        if (x + 1 < w) gray[i + w + 1] += error / 16
      }
    }
  }
  for (let i = 0; i < w * h; i++) d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = gray[i]
  g.putImageData(image, 0, 0)
}
