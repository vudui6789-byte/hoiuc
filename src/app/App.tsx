import { Maximize2, Pause, Play, RotateCcw, TriangleAlert } from 'lucide-react'
import { useEffect, useState } from 'react'
import { showClock } from '../audio/ShowClock'
import { useShowStore } from '../store/showStore'
import type { ShowMode } from '../types'
import { World } from '../scene/World'
import { ExplorePanel } from '../ui/ExplorePanel'
import { OperatorPanel } from '../ui/OperatorPanel'
import { useShowTime } from '../ui/useShowTime'

const sceneLabels = ['PRELUDE', 'CÁNH CỬA', 'VŨ TRỤ', 'KÝ ỨC ĐẦU', 'HÀNH TRÌNH', 'HỘI TỤ']

function currentScene(time: number) {
  if (time < 5) return 0
  if (time < 12) return 1
  if (time < 18) return 2
  if (time < 24) return 3
  if (time < 43) return 4
  return 5
}

export function App() {
  const [contextLost, setContextLost] = useState(false)
  const [cue, setCue] = useState('')
  const mode = useShowStore((state) => state.mode)
  const status = useShowStore((state) => state.status)
  const uiHidden = useShowStore((state) => state.uiHidden)
  const start = useShowStore((state) => state.start)
  const play = useShowStore((state) => state.play)
  const pause = useShowStore((state) => state.pause)
  const replay = useShowStore((state) => state.replay)
  const time = useShowTime(80)
  const scene = currentScene(time)

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    if (params.get('qa') !== '1') return
    const qaMode = params.get('mode') === 'explore' ? 'explore' : 'operator'
    const qaTime = Number(params.get('t') ?? 0)
    const state = useShowStore.getState()
    state.start(qaMode)
    if (qaMode !== 'explore' && Number.isFinite(qaTime)) {
      state.seek(qaTime)
      state.pause()
    }
    if (params.get('ui') === '0' && !useShowStore.getState().uiHidden) state.toggleUi()
  }, [])

  useEffect(() => {
    const onPrepare = () => setCue('53.0 · PREPARE DANCE')
    const onStart = () => setCue('55.0 · DANCE START')
    const onTest = () => {
      setCue('TEST CUE · OK')
      window.setTimeout(() => setCue(''), 1800)
    }
    window.addEventListener('cue:prepareDance', onPrepare)
    window.addEventListener('cue:danceStart', onStart)
    window.addEventListener('cue:test', onTest)
    return () => {
      window.removeEventListener('cue:prepareDance', onPrepare)
      window.removeEventListener('cue:danceStart', onStart)
      window.removeEventListener('cue:test', onTest)
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement)?.matches('input, select, button')) return
      if (event.code === 'Space' && mode !== 'explore') {
        event.preventDefault()
        if (showClock.isRunning) pause(); else play()
      }
      if (event.code === 'KeyR' && mode !== 'explore') replay()
      if (event.code === 'KeyF') document.documentElement.requestFullscreen?.().catch(() => undefined)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mode, pause, play, replay])

  const begin = async (nextMode: ShowMode) => {
    setCue('')
    start(nextMode)
    if (nextMode !== 'explore') {
      try { await document.documentElement.requestFullscreen?.() } catch { /* Fullscreen remains optional. */ }
    }
  }

  return (
    <main className="app-shell">
      <World onContextLost={() => { pause(); setContextLost(true) }} />

      {status === 'idle' && (
        <section className="start-screen" data-ui>
          <div className="start-grid" aria-hidden="true" />
          <div className="start-copy">
            <span className="kicker">UMC · 20 YEARS</span>
            <h1>VŨ TRỤ<br /><i>KÝ ỨC</i></h1>
            <p>Một hành trình điện ảnh qua những điểm sáng của 20 năm. Bản dựng prototype sử dụng nội dung DEMO, chờ tài sản chính thức.</p>
          </div>
          <div className="mode-picker">
            <span className="eyebrow">Chọn chế độ</span>
            <button className="mode-card is-featured" onClick={() => begin('cinematic')}>
              <span>01 / Sân khấu</span>
              <strong>Cinematic</strong>
              <small>Tự động · 55 giây · toàn màn hình</small>
              <Play aria-hidden="true" />
            </button>
            <button className="mode-card" onClick={() => begin('explore')}>
              <span>02 / Tự do</span>
              <strong>Explore</strong>
              <small>Di chuyển · chọn sao · mở ký ức</small>
              <Maximize2 aria-hidden="true" />
            </button>
            <button className="mode-card" onClick={() => begin('operator')}>
              <span>03 / Kỹ thuật</span>
              <strong>Operator</strong>
              <small>Play · seek · cue · kiểm tra preset</small>
              <Pause aria-hidden="true" />
            </button>
          </div>
          <div className="start-footnote">PROTOTYPE · WEBGL 2 · KHÔNG DÙNG DỮ LIỆU LỊCH SỬ GIẢ</div>
        </section>
      )}

      {status !== 'idle' && mode !== 'explore' && time < 5 && (
        <div className="prelude" style={{ opacity: Math.min(1, (5 - time) * 0.7) }}>
          <span>UMC · 20 YEARS</span>
          <strong>VŨ TRỤ KÝ ỨC</strong>
          <small>THE UNIVERSE OF MEMORIES</small>
        </div>
      )}

      {status !== 'idle' && !uiHidden && mode === 'operator' && <OperatorPanel cue={cue} />}
      {status !== 'idle' && !uiHidden && mode === 'explore' && <ExplorePanel />}

      {status !== 'idle' && !uiHidden && mode === 'cinematic' && (
        <div className="stage-controls" data-ui>
          <div className="stage-progress"><span style={{ width: `${(time / 55) * 100}%` }} /></div>
          <span>{sceneLabels[scene]}</span>
          <button onClick={status === 'playing' ? pause : play} aria-label={status === 'playing' ? 'Tạm dừng' : 'Tiếp tục'}>
            {status === 'playing' ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          </button>
        </div>
      )}

      {status === 'finished' && mode !== 'explore' && (
        <div className="finished-card" data-ui>
          <span className="eyebrow">Show complete</span>
          <strong>CUE · DANCE START</strong>
          <button onClick={replay}><RotateCcw aria-hidden="true" /> Phát lại</button>
        </div>
      )}

      <div className="fade-black" style={{ opacity: status === 'idle' ? 0 : Math.max(0, Math.min(1, time - 54)) }} aria-hidden="true" />

      {contextLost && (
        <div className="error-dialog" data-ui role="alertdialog" aria-modal="true" aria-labelledby="webgl-error-title">
          <TriangleAlert aria-hidden="true" />
          <h2 id="webgl-error-title">WebGL đã dừng</h2>
          <p>Show được tạm dừng để tránh phát chồng. Hãy tải lại sau khi kiểm tra GPU hoặc trình duyệt.</p>
          <button onClick={() => window.location.reload()}>Tải lại trải nghiệm</button>
        </div>
      )}
    </main>
  )
}
