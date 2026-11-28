import { MathUtils, Matrix4, Quaternion, Vector3 } from 'three'
import { memories } from '../data/memories'
import type { Vec3 } from '../types'

export type CameraKey = { t: number; pos: Vec3; target: Vec3; fov: number }

export type ShowFrame = {
  time: number
  scene: 0 | 1 | 2 | 3 | 4 | 5
  camera: { position: Vector3; target: Vector3; orientation: Quaternion; fov: number }
  doorProgress: number
  memoryProgress: Record<string, number>
  morphProgress: number
  finalProgress: number
  fadeBlack: number
}

export const cameraKeys: CameraKey[] = [
  { t: 0, pos: [0, 1.65, 4], target: [0, 1.7, -10], fov: 54 },
  { t: 5, pos: [0, 1.65, 4], target: [0, 1.7, -10], fov: 54 },
  { t: 7, pos: [0, 1.65, -1], target: [0, 1.7, -10], fov: 54 },
  { t: 9, pos: [0, 1.65, -5], target: [0, 1.7, -15], fov: 56 },
  { t: 10.5, pos: [0, 1.65, -8.5], target: [0, 2, -22], fov: 58 },
  { t: 12, pos: [0, 1.65, -14], target: [0, 2, -35], fov: 65 },
  { t: 14, pos: [0.7, 2.3, -22], target: [-3, 3, -48], fov: 63 },
  { t: 16, pos: [-1.5, 2.8, -30], target: [-9, 4, -48], fov: 60 },
  { t: 18, pos: [-4, 3.4, -39], target: [-9, 4, -48], fov: 58 },
  { t: 20, pos: [-8, 4.1, -36.5], target: [-9, 4, -48], fov: 56 },
  { t: 23, pos: [-8.4, 4.1, -36.4], target: [-9, 4, -48], fov: 56 },
  { t: 24, pos: [-6, 3.8, -36], target: [10, 5, -58], fov: 58 },
  { t: 26, pos: [8, 5, -46.5], target: [10, 5, -58], fov: 56 },
  { t: 29, pos: [8.5, 5.2, -46.6], target: [10, 5, -58], fov: 56 },
  { t: 30, pos: [7, 5, -47], target: [-12, 1, -72], fov: 58 },
  { t: 32, pos: [-10, 1.5, -60], target: [-12, 1, -72], fov: 56 },
  { t: 35, pos: [-10.4, 1.6, -60.1], target: [-12, 1, -72], fov: 56 },
  { t: 36, pos: [-9, 2, -60], target: [8, 8, -88], fov: 58 },
  { t: 38, pos: [7, 8, -76], target: [8, 8, -88], fov: 56 },
  { t: 42, pos: [7.4, 8.1, -76.1], target: [8, 8, -88], fov: 56 },
  { t: 43, pos: [6, 7, -76], target: [0, 5, -105], fov: 58 },
  { t: 45, pos: [3, 6, -72], target: [0, 5, -105], fov: 58 },
  { t: 48, pos: [0, 5, -69], target: [0, 5, -105], fov: 58 },
  { t: 55, pos: [0, 5, -69], target: [0, 5, -105], fov: 58 },
]

export function smooth01(value: number) {
  const x = MathUtils.clamp(value, 0, 1)
  return x * x * (3 - 2 * x)
}

function interpolateVec(a: Vec3, b: Vec3, alpha: number) {
  return new Vector3(...a).lerp(new Vector3(...b), smooth01(alpha))
}

export function sampleCamera(time: number) {
  const t = MathUtils.clamp(time, 0, 55)
  let index = cameraKeys.findIndex((key) => key.t >= t)
  if (index <= 0) index = 1
  const a = cameraKeys[index - 1]
  const b = cameraKeys[Math.min(index, cameraKeys.length - 1)]
  const alpha = b.t === a.t ? 0 : (t - a.t) / (b.t - a.t)
  const position = interpolateVec(a.pos, b.pos, alpha)
  const target = interpolateVec(a.target, b.target, alpha)
  const orientation = new Quaternion().setFromRotationMatrix(
    new Matrix4().lookAt(position, target, new Vector3(0, 1, 0)),
  )
  return { position, target, orientation, fov: MathUtils.lerp(a.fov, b.fov, smooth01(alpha)) }
}

const memoryWindows: Record<string, [number, number, number, number]> = {
  m01: [19, 20, 23, 24],
  m02: [24.8, 26, 29, 30],
  m03: [30.8, 32, 35, 36],
  m04: [36.8, 38, 42, 43],
}

export function memoryProgressAt(id: string, time: number) {
  const [revealStart, revealEnd, closeStart, closeEnd] = memoryWindows[id]
  if (time < revealStart || time >= closeEnd) return 0
  if (time < revealEnd) return smooth01((time - revealStart) / (revealEnd - revealStart))
  if (time <= closeStart) return 1
  return 1 - smooth01((time - closeStart) / (closeEnd - closeStart))
}

export function sceneAt(time: number): ShowFrame['scene'] {
  if (time < 5) return 0
  if (time < 12) return 1
  if (time < 18) return 2
  if (time < 24) return 3
  if (time < 43) return 4
  return 5
}

export function evaluateShow(time: number): ShowFrame {
  const t = MathUtils.clamp(time, 0, 55)
  return {
    time: t,
    scene: sceneAt(t),
    camera: sampleCamera(t),
    doorProgress: smooth01((t - 7) / 3),
    memoryProgress: Object.fromEntries(memories.map((memory) => [memory.id, memoryProgressAt(memory.id, t)])),
    morphProgress: smooth01((t - 43) / 7),
    finalProgress: smooth01((t - 49.5) / 1.5),
    fadeBlack: smooth01((t - 54) / 1),
  }
}
