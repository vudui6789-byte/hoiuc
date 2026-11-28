import { useFrame, useThree } from '@react-three/fiber'
import { useRef } from 'react'
import { showClock } from '../audio/ShowClock'
import { useShowStore } from '../store/showStore'
import { evaluateShow } from '../timeline/showDirector'

export function CameraDirector() {
  const camera = useThree((state) => state.camera)
  const mode = useShowStore((state) => state.mode)
  const finish = useShowStore((state) => state.finish)
  const lastTime = useRef(0)
  const lastRevision = useRef(showClock.revision)
  const finishHandled = useRef(false)

  useFrame(() => {
    if (mode === 'explore') return
    const time = showClock.time
    const frame = evaluateShow(time)
    camera.position.copy(frame.camera.position)
    camera.quaternion.copy(frame.camera.orientation)
    if ('fov' in camera && camera.fov !== frame.camera.fov) {
      camera.fov = frame.camera.fov
      camera.updateProjectionMatrix()
    }

    if (lastRevision.current !== showClock.revision) {
      lastRevision.current = showClock.revision
      lastTime.current = time
      finishHandled.current = time >= 55
      return
    }

    if (showClock.isRunning) {
      if (lastTime.current < 53 && time >= 53) window.dispatchEvent(new CustomEvent('cue:prepareDance'))
      if (lastTime.current < 55 && time >= 55) window.dispatchEvent(new CustomEvent('cue:danceStart'))
    }

    if (time >= 55 && !finishHandled.current) {
      finishHandled.current = true
      finish()
    }
    lastTime.current = time
  }, -10)

  return null
}
