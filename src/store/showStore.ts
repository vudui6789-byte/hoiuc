import { create } from 'zustand'
import { showClock } from '../audio/ShowClock'
import type { QualityPreset, ShowMode, ShowStatus } from '../types'

type ShowState = {
  mode: ShowMode
  status: ShowStatus
  quality: QualityPreset
  selectedMemory: string | null
  muted: boolean
  uiHidden: boolean
  start: (mode: ShowMode) => void
  play: () => void
  pause: () => void
  replay: () => void
  seek: (time: number) => void
  finish: () => void
  selectMemory: (id: string | null) => void
  setQuality: (quality: QualityPreset) => void
  setMuted: (muted: boolean) => void
  toggleUi: () => void
}

export const useShowStore = create<ShowState>((set) => ({
  mode: 'cinematic',
  status: 'idle',
  quality: 'medium',
  selectedMemory: null,
  muted: false,
  uiHidden: false,
  start: (mode) => {
    showClock.pause()
    showClock.seek(mode === 'explore' ? 18 : 0)
    if (mode !== 'explore') showClock.play()
    set({ mode, status: mode === 'explore' ? 'paused' : 'playing', selectedMemory: null, uiHidden: false })
  },
  play: () => {
    showClock.play()
    set({ status: 'playing' })
  },
  pause: () => {
    showClock.pause()
    set({ status: 'paused' })
  },
  replay: () => {
    showClock.replay()
    set({ status: 'playing', selectedMemory: null })
  },
  seek: (time) => {
    const wasRunning = showClock.isRunning
    showClock.seek(time)
    if (wasRunning) showClock.play()
    set({ status: time >= 55 ? 'finished' : wasRunning ? 'playing' : 'paused' })
  },
  finish: () => {
    showClock.pause()
    showClock.seek(55)
    set({ status: 'finished' })
  },
  selectMemory: (id) => set({ selectedMemory: id }),
  setQuality: (quality) => set({ quality }),
  setMuted: (muted) => set({ muted }),
  toggleUi: () => set((state) => ({ uiHidden: !state.uiHidden })),
}))
