import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group, Mesh } from 'three'
import { useShowStore } from '../store/showStore'
import type { MemoryRecord } from '../types'
import { MemoryPhoto } from './MemoryPhoto'

export function MemoryStar({ memory }: { memory: MemoryRecord }) {
  const group = useRef<Group>(null)
  const halo = useRef<Mesh>(null)
  const mode = useShowStore((state) => state.mode)
  const selectedMemory = useShowStore((state) => state.selectedMemory)
  const selectMemory = useShowStore((state) => state.selectMemory)

  useFrame(({ clock }) => {
    if (!group.current || !halo.current) return
    const pulse = 1 + Math.sin(clock.elapsedTime * 2.1 + memory.order) * 0.1
    halo.current.scale.setScalar(pulse * (selectedMemory === memory.id ? 1.45 : 1))
    group.current.rotation.z = Math.sin(clock.elapsedTime * 0.22 + memory.order) * 0.04
  })

  return (
    <>
      <group
        ref={group}
        position={memory.position}
        onClick={(event) => {
          event.stopPropagation()
          if (mode === 'explore') selectMemory(memory.id)
        }}
      >
        <mesh>
          <sphereGeometry args={[0.17, 20, 20]} />
          <meshBasicMaterial color="#fff2d4" toneMapped={false} />
        </mesh>
        <mesh ref={halo}>
          <sphereGeometry args={[0.42, 20, 20]} />
          <meshBasicMaterial color="#e9c779" transparent opacity={0.16} depthWrite={false} />
        </mesh>
        <mesh visible={mode === 'explore'}>
          <sphereGeometry args={[0.9, 14, 14]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        <pointLight color="#e9c779" intensity={4} distance={8} />
      </group>
      <MemoryPhoto memory={memory} />
    </>
  )
}
