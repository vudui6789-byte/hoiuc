import { describe, expect, it } from 'vitest'
import { cameraKeys, evaluateShow, memoryProgressAt, sampleCamera, sceneAt } from '../src/timeline/showDirector'

describe('showDirector', () => {
  it('maps the 55-second show to the six timeline phases', () => {
    expect(sceneAt(0)).toBe(0)
    expect(sceneAt(5)).toBe(1)
    expect(sceneAt(12)).toBe(2)
    expect(sceneAt(18)).toBe(3)
    expect(sceneAt(24)).toBe(4)
    expect(sceneAt(43)).toBe(5)
    expect(sceneAt(55)).toBe(5)
  })

  it('opens the door before the camera crosses the portal', () => {
    expect(evaluateShow(7).doorProgress).toBe(0)
    expect(evaluateShow(10).doorProgress).toBe(1)
    expect(sampleCamera(10).position.z).toBeGreaterThan(-10)
    expect(sampleCamera(12).position.z).toBeLessThan(-10)
  })

  it('reveals one featured memory at a time', () => {
    expect(memoryProgressAt('m01', 20.5)).toBe(1)
    expect(memoryProgressAt('m02', 20.5)).toBe(0)
    expect(memoryProgressAt('m02', 27)).toBe(1)
    expect(memoryProgressAt('m03', 33)).toBe(1)
    expect(memoryProgressAt('m04', 39)).toBe(1)
  })

  it('keeps the particle morph seekable and deterministic', () => {
    expect(evaluateShow(43).morphProgress).toBe(0)
    expect(evaluateShow(50).morphProgress).toBe(1)
    expect(evaluateShow(52).finalProgress).toBe(1)
    expect(evaluateShow(54).fadeBlack).toBe(0)
    expect(evaluateShow(55).fadeBlack).toBe(1)
  })

  it('keeps camera keys ordered and bounded', () => {
    for (let index = 1; index < cameraKeys.length; index += 1) {
      expect(cameraKeys[index].t).toBeGreaterThan(cameraKeys[index - 1].t)
    }
    for (const time of [0, 5, 9, 12, 20, 30, 45, 50, 55]) {
      const pose = sampleCamera(time)
      expect(pose.fov).toBeGreaterThanOrEqual(54)
      expect(pose.fov).toBeLessThanOrEqual(65)
      expect(Number.isFinite(pose.orientation.x)).toBe(true)
    }
  })
})
