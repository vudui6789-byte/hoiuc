import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { CanvasTexture, LinearFilter, SRGBColorSpace, ShaderMaterial } from 'three'
import type { Mesh } from 'three'
import { showClock } from '../audio/ShowClock'
import { revealFragmentShader, revealVertexShader } from '../render/shaders/reveal'
import { useShowStore } from '../store/showStore'
import { evaluateShow } from '../timeline/showDirector'
import type { MemoryRecord } from '../types'

function createDemoTexture(memory: MemoryRecord) {
  const canvas = document.createElement('canvas')
  canvas.width = 1600
  canvas.height = 900
  const context = canvas.getContext('2d')!
  const gradient = context.createLinearGradient(0, 0, 1600, 900)
  gradient.addColorStop(0, '#07101e')
  gradient.addColorStop(0.5, '#14243d')
  gradient.addColorStop(1, '#070b14')
  context.fillStyle = gradient
  context.fillRect(0, 0, canvas.width, canvas.height)

  context.globalAlpha = 0.45
  for (let i = 0; i < 26; i += 1) {
    const x = (i * 269) % canvas.width
    const y = (i * 173) % canvas.height
    const radius = 18 + ((i * 37) % 90)
    const glow = context.createRadialGradient(x, y, 0, x, y, radius)
    glow.addColorStop(0, '#fff2d4')
    glow.addColorStop(1, 'rgba(233,199,121,0)')
    context.fillStyle = glow
    context.beginPath()
    context.arc(x, y, radius, 0, Math.PI * 2)
    context.fill()
  }
  context.globalAlpha = 1
  context.strokeStyle = 'rgba(233,199,121,.58)'
  context.lineWidth = 3
  context.strokeRect(42, 42, 1516, 816)

  context.fillStyle = '#e9c779'
  context.font = '600 34px Arial, sans-serif'
  context.letterSpacing = '8px'
  context.fillText(`KÝ ỨC ${String(memory.order).padStart(2, '0')}  ·  DEMO`, 94, 126)
  context.fillStyle = '#fff2d4'
  context.font = '600 74px Arial, sans-serif'
  context.letterSpacing = '0px'
  context.fillText(memory.title, 94, 650)
  context.fillStyle = '#b9c2cf'
  context.font = '400 31px Arial, sans-serif'
  context.fillText(memory.subtitle, 98, 714)
  context.fillStyle = '#8f9bab'
  context.font = '400 24px Arial, sans-serif'
  context.fillText('Thay ảnh và caption trong public/memories.json', 98, 776)

  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.minFilter = LinearFilter
  texture.magFilter = LinearFilter
  return texture
}

export function MemoryPhoto({ memory }: { memory: MemoryRecord }) {
  const mesh = useRef<Mesh>(null)
  const mode = useShowStore((state) => state.mode)
  const selectedMemory = useShowStore((state) => state.selectedMemory)
  const texture = useMemo(() => createDemoTexture(memory), [memory])
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: revealVertexShader,
        fragmentShader: revealFragmentShader,
        uniforms: { uTexture: { value: texture }, uProgress: { value: 0 } },
        transparent: true,
        depthWrite: false,
      }),
    [texture],
  )

  useEffect(() => () => texture.dispose(), [texture])

  useFrame(() => {
    const cinematicProgress = evaluateShow(showClock.time).memoryProgress[memory.id]
    const target = mode === 'explore' ? (selectedMemory === memory.id ? 1 : 0) : cinematicProgress
    material.uniforms.uProgress.value += (target - material.uniforms.uProgress.value) * 0.09
    if (mesh.current) mesh.current.visible = material.uniforms.uProgress.value > 0.008
  })

  return (
    <mesh
      ref={mesh}
      position={[memory.position[0], memory.position[1], memory.position[2] - 0.18]}
      material={material}
      renderOrder={3}
    >
      <planeGeometry args={memory.size} />
    </mesh>
  )
}
