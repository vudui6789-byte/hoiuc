export type Vec3 = [number, number, number]
export type ShowMode = 'cinematic' | 'explore' | 'operator'
export type ShowStatus = 'idle' | 'playing' | 'paused' | 'finished'
export type QualityPreset = 'low' | 'medium' | 'high'

export type MemoryRecord = {
  id: string
  year: null
  title: string
  subtitle: string
  alt: string
  position: Vec3
  size: [number, number]
  order: number
  featured: true
}
