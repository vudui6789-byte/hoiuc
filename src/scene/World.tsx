import { Canvas } from '@react-three/fiber'
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing'
import { ACESFilmicToneMapping, SRGBColorSpace } from 'three'
import { CameraDirector } from '../camera/CameraDirector'
import { ExploreController } from '../camera/ExploreController'
import { memories } from '../data/memories'
import { useShowStore } from '../store/showStore'
import { Backdrop } from './Backdrop'
import { Corridor, DoorRig } from './DoorRig'
import { FinalMark } from './FinalMark'
import { MemoryStar } from './MemoryStar'
import { ParticleMorph } from './ParticleMorph'
import { Starfield } from './Starfield'

function WorldContent() {
  const quality = useShowStore((state) => state.quality)
  return (
    <>
      <Backdrop />
      <ambientLight intensity={0.15} color="#9fb4d1" />
      <directionalLight position={[2, 8, 4]} intensity={0.5} color="#fff2d4" />
      <Corridor />
      <DoorRig />
      <Starfield key={`stars-${quality}`} quality={quality} />
      {memories.map((memory) => <MemoryStar key={memory.id} memory={memory} />)}
      <ParticleMorph key={`morph-${quality}`} quality={quality} />
      <FinalMark />
      <CameraDirector />
      <ExploreController />
      <EffectComposer multisampling={quality === 'high' ? 4 : 0}>
        <Bloom intensity={quality === 'low' ? 0.2 : quality === 'medium' ? 0.38 : 0.55} luminanceThreshold={0.9} mipmapBlur />
        <Vignette offset={0.18} darkness={0.64} />
      </EffectComposer>
    </>
  )
}

export function World({ onContextLost }: { onContextLost: () => void }) {
  const quality = useShowStore((state) => state.quality)
  const dpr: [number, number] = quality === 'high' ? [1, 1.5] : quality === 'medium' ? [1, 1.25] : [1, 1]
  return (
    <Canvas
      dpr={dpr}
      camera={{ fov: 54, near: 0.1, far: 400, position: [0, 1.65, 4] }}
      gl={{ antialias: quality !== 'low', powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.outputColorSpace = SRGBColorSpace
        gl.toneMapping = ACESFilmicToneMapping
        gl.toneMappingExposure = 1.02
        gl.domElement.addEventListener('webglcontextlost', (event) => {
          event.preventDefault()
          onContextLost()
        })
      }}
      fallback={<div className="webgl-fallback">Thiết bị này không hỗ trợ WebGL cần thiết cho trải nghiệm.</div>}
    >
      <WorldContent />
    </Canvas>
  )
}
