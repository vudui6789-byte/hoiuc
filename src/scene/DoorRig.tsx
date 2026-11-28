import { useFrame } from '@react-three/fiber'
import { useRef } from 'react'
import type { Group, Mesh } from 'three'
import { showClock } from '../audio/ShowClock'
import { evaluateShow } from '../timeline/showDirector'

export function DoorRig() {
  const left = useRef<Group>(null)
  const right = useRef<Group>(null)
  const portal = useRef<Mesh>(null)

  useFrame(() => {
    const time = showClock.time
    const progress = evaluateShow(time).doorProgress
    if (left.current) left.current.position.x = -1.7 * progress
    if (right.current) right.current.position.x = 1.7 * progress
    if (portal.current) {
      const material = portal.current.material as { opacity: number }
      const rise = Math.max(0, Math.min(1, (time - 7) / 1.5))
      const fall = Math.max(0, Math.min(1, (10.5 - time) / 2))
      material.opacity = 0.015 + rise * fall * 0.045
    }
  })

  return (
    <group position={[0, 1.7, -10]}>
      <mesh position={[0, 1.9, 0]}>
        <boxGeometry args={[4.2, 0.22, 0.38]} />
        <meshStandardMaterial color="#152035" metalness={0.75} roughness={0.32} />
      </mesh>
      <mesh position={[-1.98, 0, 0]}>
        <boxGeometry args={[0.22, 3.6, 0.38]} />
        <meshStandardMaterial color="#152035" metalness={0.75} roughness={0.32} />
      </mesh>
      <mesh position={[1.98, 0, 0]}>
        <boxGeometry args={[0.22, 3.6, 0.38]} />
        <meshStandardMaterial color="#152035" metalness={0.75} roughness={0.32} />
      </mesh>
      <group ref={left} position={[0, 0, 0]}>
        <mesh position={[-0.88, 0, 0]}>
          <boxGeometry args={[1.72, 3.4, 0.24]} />
          <meshStandardMaterial color="#0b1220" metalness={0.65} roughness={0.42} />
        </mesh>
      </group>
      <group ref={right} position={[0, 0, 0]}>
        <mesh position={[0.88, 0, 0]}>
          <boxGeometry args={[1.72, 3.4, 0.24]} />
          <meshStandardMaterial color="#0b1220" metalness={0.65} roughness={0.42} />
        </mesh>
      </group>
      <mesh ref={portal} position={[0, 0, -0.22]}>
        <planeGeometry args={[3.45, 3.4]} />
        <meshBasicMaterial color="#fff2d4" transparent opacity={0.04} depthWrite={false} />
      </mesh>
      <pointLight color="#e9c779" intensity={15} distance={22} position={[0, 0, -1]} />
    </group>
  )
}

export function Corridor() {
  return (
    <group>
      <mesh position={[0, -0.15, -2.5]}>
        <boxGeometry args={[5, 0.18, 15]} />
        <meshStandardMaterial color="#070b12" metalness={0.2} roughness={0.6} />
      </mesh>
      {[-2.15, 2.15].map((x) => (
        <mesh key={x} position={[x, 0.02, -3]}>
          <boxGeometry args={[0.055, 0.025, 13.5]} />
          <meshBasicMaterial color="#9f8345" toneMapped={false} />
        </mesh>
      ))}
    </group>
  )
}
