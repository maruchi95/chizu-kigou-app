import './Controls.css'

export default function Controls({ onPrev, onNext, onShuffle, onReset, canPrev, canNext }) {
  return (
    <div className="controls">
      <div className="controls-nav">
        <button className="btn btn-nav" onClick={onPrev} disabled={!canPrev} aria-label="まえのカード">
          ◀ まえ
        </button>
        <button className="btn btn-nav" onClick={onNext} disabled={!canNext} aria-label="つぎのカード">
          つぎ ▶
        </button>
      </div>
      <div className="controls-actions">
        <button className="btn btn-shuffle" onClick={onShuffle} aria-label="シャッフル">
          🔀 シャッフル
        </button>
        <button className="btn btn-reset" onClick={onReset} aria-label="リセット">
          🔄 リセット
        </button>
      </div>
    </div>
  )
}
