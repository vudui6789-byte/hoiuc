import { X } from 'lucide-react'
import { memories } from '../data/memories'
import { useShowStore } from '../store/showStore'

export function ExplorePanel() {
  const selectedMemory = useShowStore((state) => state.selectedMemory)
  const selectMemory = useShowStore((state) => state.selectMemory)
  return (
    <div className="explore-layer" data-ui>
      <header className="explore-header">
        <div>
          <span className="eyebrow">Explore mode</span>
          <strong>VŨ TRỤ KÝ ỨC</strong>
        </div>
        <p>Kéo để quan sát · W/A/S/D để di chuyển · Space/Shift lên xuống</p>
      </header>
      <nav className="memory-nav" aria-label="Danh sách ký ức">
        {memories.map((memory) => (
          <button
            key={memory.id}
            className={selectedMemory === memory.id ? 'is-active' : ''}
            onClick={() => selectMemory(memory.id)}
            aria-pressed={selectedMemory === memory.id}
          >
            <span>{String(memory.order).padStart(2, '0')}</span>
            <strong>{memory.title}</strong>
          </button>
        ))}
      </nav>
      {selectedMemory && (
        <button className="close-memory" onClick={() => selectMemory(null)}>
          <X aria-hidden="true" /> Trở lại khám phá
        </button>
      )}
    </div>
  )
}
