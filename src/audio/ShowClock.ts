import { showConfig } from '../data/memories'

export class ShowClock {
  private offset = 0
  private startedAt = 0
  private running = false
  revision = 0

  get isRunning() {
    return this.running
  }

  get time() {
    if (!this.running) return this.offset
    return Math.min(showConfig.durationSec, this.offset + (performance.now() - this.startedAt) / 1000)
  }

  play() {
    if (this.running || this.offset >= showConfig.durationSec) return
    this.startedAt = performance.now()
    this.running = true
  }

  pause() {
    if (!this.running) return
    this.offset = this.time
    this.running = false
  }

  seek(nextTime: number) {
    this.offset = Math.max(0, Math.min(showConfig.durationSec, nextTime))
    this.startedAt = performance.now()
    this.revision += 1
  }

  replay() {
    this.running = false
    this.offset = 0
    this.revision += 1
    this.play()
  }
}

export const showClock = new ShowClock()
