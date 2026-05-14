import './Flashcard.css'

export default function Flashcard({ symbol, isFlipped, onFlip }) {
  return (
    <div
      className="card-scene"
      onClick={onFlip}
      role="button"
      aria-label="カードをめくる"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onFlip()}
    >
      <div className={`card ${isFlipped ? 'card--flipped' : ''}`}>
        <div className="card-face card-front" style={{ '--accent': symbol.color }}>
          <div className="card-symbol">
            <img src={symbol.imageUrl} alt={symbol.name} />
          </div>
          <div className="card-front-label">なんのきごう？</div>
        </div>

        <div className="card-face card-back" style={{ '--accent': symbol.color }}>
          <div className="card-name">{symbol.name}</div>
          <div className="card-reading">（{symbol.reading}）</div>
          <div className="card-symbol card-symbol--small">
            <img src={symbol.imageUrl} alt={symbol.name} />
          </div>
          <div className="card-description">{symbol.description}</div>
        </div>
      </div>
    </div>
  )
}
