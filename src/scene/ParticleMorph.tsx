import { useFrame, useThree } from '@react-three/fiber'
import { useMemo } from 'react'
import { AdditiveBlending, BufferAttribute, BufferGeometry, ShaderMaterial } from 'three'
import { showClock } from '../audio/ShowClock'
import { sampleTwentyTarget } from '../particles/TargetSampler'
import { morphFragmentShader, morphVertexShader } from '../render/shaders/morph'
import { evaluateShow } from '../timeline/showDirector'
import type { QualityPreset } from '../types'

const countByQuality: Record<QualityPreset, number> = { low: 4000, medium: 8000, high: 16000 }

function seeded(index: number, salt: number) {
  const value = Math.sin(index * 19.19 + salt * 71.73) * 53817.289
  return value - Math.floor(value)
}

export function ParticleMorph({ quality }: { quality: QualityPreset }) {
  const pixelRatio = useThree((state) => state.viewport.dpr)
  const { geometry, material } = useMemo(() => {
    const count = countByQuality[quality]
    const from = new Float32Array(count * 3)
    const to = sampleTwentyTarget(count)
    const seeds = new Float32Array(count)
    const sizes = new Float32Array(count)
    for (let i = 0; i < count; i += 1) {
      from[i * 3] = (seeded(i, 1) - 0.5) * 110
      from[i * 3 + 1] = -18 + seeded(i, 2) * 55
      from[i * 3 + 2] = -38 - seeded(i, 3) * 82
      seeds[i] = seeded(i, 4)
      sizes[i] = 1.25 + seeded(i, 5) * 2.1
    }
    const nextGeometry = new BufferGeometry()
    nextGeometry.setAttribute('position', new BufferAttribute(from, 3))
    nextGeometry.setAttribute('aFrom', new BufferAttribute(from, 3))
    nextGeometry.setAttribute('aTo', new BufferAttribute(to, 3))
    nextGeometry.setAttribute('aSeed', new BufferAttribute(seeds, 1))
    nextGeometry.setAttribute('aSize', new BufferAttribute(sizes, 1))
    const nextMaterial = new ShaderMaterial({
      vertexShader: morphVertexShader,
      fragmentShader: morphFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
      },
    })
    return { geometry: nextGeometry, material: nextMaterial }
  }, [pixelRatio, quality])

  useFrame(({ clock }) => {
    material.uniforms.uProgress.value = evaluateShow(showClock.time).morphProgress
    material.uniforms.uTime.value = clock.elapsedTime
    material.uniforms.uPixelRatio.value = pixelRatio
  })

  return <points geometry={geometry} material={material} frustumCulled={false} />
}
