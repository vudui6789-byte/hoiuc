import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import { CanvasTexture, LinearFilter, SRGBColorSpace } from 'three'
import type { Mesh, MeshBasicMaterial } from 'three'
import { showClock } from '../audio/ShowClock'
import { evaluateShow } from '../timeline/showDirector'

function createMarkTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1400
  canvas.height = 360
  const context = canvas.getContext('2d')!
  context.clearRect(0, 0, canvas.width, canvas.height)
  context.strokeStyle = 'rgba(233,199,121,.62)'
  context.lineWidth = 2
  context.strokeRect(46, 46, 1308, 268)
  context.fillStyle = '#fff2d4'
  context.font = '600 56px Arial, sans-serif'
  context.textAlign = 'center'
  context.fillText('KỶ NIỆM 20 NĂM THÀNH LẬP', 700, 142)
  context.fillStyle = '#e9c779'
  context.font = '500 39px Arial, sans-serif'
  context.fillText('CÔNG TY ĐIỆN TỬ UMC', 700, 208)
  context.fillStyle = '#96a2b4'
  context.font = '400 25px Arial, sans-serif'
  context.fillText('VỊ TRÍ LOGO CHÍNH THỨC  ·  PROTOTYPE', 700, 264)
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.minFilter = LinearFilter
  return texture
}

export function FinalMark() {
  const mesh = useRef<Mesh>(null)
  const texture = useMemo(() => createMarkTexture(), [])
  useEffect(() => () => texture.dispose(), [texture])

  useFrame(() => {
    if (!mesh.current) return
    const progress = evaluateShow(showClock.time).finalProgress
    const material = mesh.current.material as MeshBasicMaterial
    material.opacity = progress
    mesh.current.scale.setScalar(0.82 + progress * 0.18)
    mesh.current.visible = progress > 0.005
  })

  return (
    <mesh ref={mesh} position={[0, -2.5, -104.5]}>
      <planeGeometry args={[14, 3.6]} />
      <meshBasicMaterial map={texture} transparent opacity={0} depthWrite={false} toneMapped={false} />
    </mesh>
  )
}
