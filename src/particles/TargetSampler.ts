export function sampleTwentyTarget(count: number) {
  const canvas = document.createElement('canvas')
  canvas.width = 520
  canvas.height = 260
  const context = canvas.getContext('2d', { willReadFrequently: true })!
  context.clearRect(0, 0, canvas.width, canvas.height)
  context.fillStyle = '#fff'
  context.font = '900 228px Arial Black, Arial, sans-serif'
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillText('20', canvas.width / 2, canvas.height / 2 + 7)
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data
  const candidates: Array<[number, number]> = []
  for (let y = 0; y < canvas.height; y += 3) {
    for (let x = 0; x < canvas.width; x += 3) {
      if (pixels[(y * canvas.width + x) * 4 + 3] > 128) candidates.push([x, y])
    }
  }

  const targets = new Float32Array(count * 3)
  for (let i = 0; i < count; i += 1) {
    const [x, y] = candidates[(i * 73) % candidates.length]
    const jitter = Math.sin(i * 29.17) * 0.09
    targets[i * 3] = ((x / canvas.width) - 0.5) * 24 + jitter
    targets[i * 3 + 1] = 5 + (0.5 - y / canvas.height) * 12 + Math.cos(i * 13.1) * 0.08
    targets[i * 3 + 2] = -105 + Math.sin(i * 3.71) * 0.55
  }
  return targets
}
