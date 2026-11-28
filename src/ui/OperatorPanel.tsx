import {
  Eye,
  EyeOff,
  Fullscreen,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react'
import { memories } from '../data/memories'
import { useShowStore } from '../store/showStore'
import { useShowTime } from './useShowTime'

const sceneStops = [
  { label: 'Prelude', time: 0 },
  { label: 'Cửa', time: 5 },
  { label: 'Vũ trụ', time: 12 },
  { label: 'Ký ức', time: 18 },
  { label: 'Hành trình', time: 24 },
  { label: 'Hội tụ', time: 43 },
]

function formatTime(value: number) {
  const seconds = Math.max(0, Math.min(55, value))
  return `00:${seconds.toFixed(1).padStart(4, '0')}`
}

export function OperatorPanel({ cue }: { cue: string }) {
  const time = useShowTime(80)
  const status = useShowStore((state) => state.status)
  const quality = useShowStore((state) => state.quality)
  const muted = useShowStore((state) => state.muted)
  const uiHidden = useShowStore((state) => state.uiHidden)
  const play = useShowStore((state) => state.play)
  const pause = useShowStore((state) => state.pause)
  const replay = useShowStore((state) => state.replay)
  const seek = useShowStore((state) => state.seek)
  const setQuality = useShowStore((state) => state.setQuality)
  const setMuted = useShowStore((state) => state.setMuted)
  const toggleUi = useShowStore((state) => state.toggleUi)

  return (
    <aside className="operator-panel" data-ui aria-label="Bảng điều khiển operator">
      <div className="operator-heading">
        <div>
          <span className="eyebrow">Operator console</span>
          <strong>SHOW / 55 GIÂY</strong>
        </div>
        <div className={`cue-state ${cue ? 'is-live' : ''}`} aria-live="polite">
          <span className="cue-dot" />
          {cue || 'CUE SẴN SÀNG'}
        </div>
      </div>

      <div className="transport-row">
        <button className="icon-button is-primary" onClick={status === 'playing' ? pause : play} aria-label={status === 'playing' ? 'Tạm dừng' : 'Phát'}>
          {status === 'playing' ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
        </button>
        <button className="icon-button" onClick={replay} aria-label="Phát lại từ đầu"><RotateCcw aria-hidden="true" /></button>
        <div className="time-readout">
          <strong>{formatTime(time)}</strong>
          <span>/ 00:55.0</span>
        </div>
        <button className="icon-button" onClick={() => setMuted(!muted)} aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}>
          {muted ? <VolumeX aria-hidden="true" /> : <Volume2 aria-hidden="true" />}
        </button>
        <button className="icon-button" onClick={() => document.documentElement.requestFullscreen?.()} aria-label="Toàn màn hình"><Fullscreen aria-hidden="true" /></button>
        <button className="icon-button" onClick={toggleUi} aria-label={uiHidden ? 'Hiện giao diện sân khấu' : 'Ẩn giao diện sân khấu'}>
          {uiHidden ? <Eye aria-hidden="true" /> : <EyeOff aria-hidden="true" />}
        </button>
      </div>

      <label className="timeline-label">
        <span className="sr-only">Vị trí timeline</span>
        <input type="range" min="0" max="55" step="0.05" value={time} onChange={(event) => seek(Number(event.target.value))} />
      </label>

      <div className="scene-jumps" aria-label="Nhảy tới cảnh">
        {sceneStops.map((stop) => (
          <button key={stop.label} onClick={() => seek(stop.time)} className={time >= stop.time && time < (sceneStops[sceneStops.indexOf(stop) + 1]?.time ?? 56) ? 'is-active' : ''}>
            <span>{String(sceneStops.indexOf(stop) + 1).padStart(2, '0')}</span>{stop.label}
          </button>
        ))}
      </div>

      <div className="operator-grid">
        <label>
          <span>Chất lượng</span>
          <select value={quality} onChange={(event) => setQuality(event.target.value as 'low' | 'medium' | 'high')}>
            <option value="low">Low · 4k morph</option>
            <option value="medium">Stage · 8k morph</option>
            <option value="high">High · 16k morph</option>
          </select>
        </label>
        <button className="cue-test" onClick={() => window.dispatchEvent(new CustomEvent('cue:test'))}>
          <Zap aria-hidden="true" /> Test cue
        </button>
      </div>

      <div className="asset-status">
        <span>ASSET STATUS</span>
        <strong>PROTOTYPE</strong>
        <small>{memories.length} ảnh DEMO · chờ logo · chờ nhạc</small>
      </div>
    </aside>
  )
}
