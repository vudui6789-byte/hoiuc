import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import { Euler, MathUtils, Vector3 } from 'three'
import { memories } from '../data/memories'
import { useShowStore } from '../store/showStore'

const forward = new Vector3()
const right = new Vector3()
const move = new Vector3()

export function ExploreController() {
  const camera = useThree((state) => state.camera)
  const mode = useShowStore((state) => state.mode)
  const selectedMemory = useShowStore((state) => state.selectedMemory)
  const selectMemory = useShowStore((state) => state.selectMemory)
  const keys = useRef(new Set<string>())
  const yaw = useRef(0)
  const pitch = useRef(0)
  const dragging = useRef(false)
  const previousPointer = useRef({ x: 0, y: 0 })

  useEffect(() => {
    if (mode !== 'explore') return
    camera.position.set(-4, 3.4, -39)
    camera.lookAt(-9, 4, -48)
    const initialEuler = new Euler().setFromQuaternion(camera.quaternion, 'YXZ')
    yaw.current = initialEuler.y
    pitch.current = initialEuler.x

    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement)?.matches('input, select, button')) return
      if (event.key === 'Escape') selectMemory(null)
      keys.current.add(event.code)
    }
    const onKeyUp = (event: KeyboardEvent) => keys.current.delete(event.code)
    const onPointerDown = (event: PointerEvent) => {
      if ((event.target as HTMLElement)?.closest('[data-ui]')) return
      dragging.current = true
      previousPointer.current = { x: event.clientX, y: event.clientY }
    }
    const onPointerMove = (event: PointerEvent) => {
      if (!dragging.current || useShowStore.getState().selectedMemory) return
      const dx = event.clientX - previousPointer.current.x
      const dy = event.clientY - previousPointer.current.y
      yaw.current -= dx * 0.0024
      pitch.current = MathUtils.clamp(pitch.current - dy * 0.0024, -Math.PI * 0.416, Math.PI * 0.416)
      previousPointer.current = { x: event.clientX, y: event.clientY }
    }
    const onPointerUp = () => { dragging.current = false }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    window.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
    }
  }, [camera, mode, selectMemory])

  useFrame((_, delta) => {
    if (mode !== 'explore') return
    const selected = memories.find((memory) => memory.id === selectedMemory)
    if (selected) {
      const target = new Vector3(...selected.position)
      const destination = target.clone().add(new Vector3(0, 0, 11.5))
      camera.position.lerp(destination, 1 - Math.exp(-delta * 2.8))
      camera.lookAt(target)
      return
    }

    camera.quaternion.setFromEuler(new Euler(pitch.current, yaw.current, 0, 'YXZ'))
    forward.set(0, 0, -1).applyQuaternion(camera.quaternion)
    forward.y = 0
    forward.normalize()
    right.crossVectors(forward, camera.up).normalize()
    move.set(0, 0, 0)
    if (keys.current.has('KeyW') || keys.current.has('ArrowUp')) move.add(forward)
    if (keys.current.has('KeyS') || keys.current.has('ArrowDown')) move.sub(forward)
    if (keys.current.has('KeyD') || keys.current.has('ArrowRight')) move.add(right)
    if (keys.current.has('KeyA') || keys.current.has('ArrowLeft')) move.sub(right)
    if (keys.current.has('Space')) move.y += 1
    if (keys.current.has('ControlLeft') || keys.current.has('ShiftLeft')) move.y -= 1
    if (move.lengthSq() > 0) camera.position.addScaledVector(move.normalize(), delta * 5)
    camera.position.x = MathUtils.clamp(camera.position.x, -55, 55)
    camera.position.y = MathUtils.clamp(camera.position.y, -18, 35)
    camera.position.z = MathUtils.clamp(camera.position.z, -122, -14)
  }, -9)

  return null
}
