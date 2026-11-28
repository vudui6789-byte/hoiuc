import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import { AdditiveBlending, BufferAttribute, BufferGeometry, ShaderMaterial } from 'three'
import type { Points } from 'three'
import { starFragmentShader, starVertexShader } from '../render/shaders/starfield'
import type { QualityPreset } from '../types'

const countByQuality: Record<QualityPreset, number> = { low: 5000, medium: 12000, high: 24000 }

function seeded(index: number, salt: number) {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453
  return value - Math.floor(value)
}

export function Starfield({ quality }: { quality: QualityPreset }) {
  const pointsRef = useRef<Points>(null)
  const pixelRatio = useThree((state) => state.viewport.dpr)
  const { geometry, material } = useMemo(() => {
    const count = countByQuality[quality]
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const seeds = new Float32Array(count)
    for (let i = 0; i < count; i += 1) {
      positions[i * 3] = (seeded(i, 1) - 0.5) * 130
      positions[i * 3 + 1] = -25 + seeded(i, 2) * 65
      positions[i * 3 + 2] = -15 - seeded(i, 3) * 170
      sizes[i] = 1.2 + seeded(i, 4) * 3.8
      seeds[i] = seeded(i, 5)
    }
    const nextGeometry = new BufferGeometry()
    nextGeometry.setAttribute('position', new BufferAttribute(positions, 3))
    nextGeometry.setAttribute('aSize', new BufferAttribute(sizes, 1))
    nextGeometry.setAttribute('aSeed', new BufferAttribute(seeds, 1))
    const nextMaterial = new ShaderMaterial({
      vertexShader: starVertexShader,
      fragmentShader: starFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: { uTime: { value: 0 }, uPixelRatio: { value: pixelRatio } },
    })
    return { geometry: nextGeometry, material: nextMaterial }
  }, [pixelRatio, quality])

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.elapsedTime
    material.uniforms.uPixelRatio.value = pixelRatio
  })

  return <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />
}
