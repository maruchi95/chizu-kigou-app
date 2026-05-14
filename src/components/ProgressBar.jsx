import './ProgressBar.css'

export default function ProgressBar({ current, total }) {
  const pct = (current / total) * 100
  return (
    <div className="progress-container">
      <div className="progress-label">
        <span className="progress-current">{current}</span>
        <span> / {total}</span>
        <span className="progress-text">まい</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={1}
        aria-valuemax={total}
      >
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}
