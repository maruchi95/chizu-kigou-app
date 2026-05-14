import { useState, useCallback, useEffect } from 'react'
import { symbols } from './data/symbols.js'
import Flashcard from './components/Flashcard.jsx'
import Controls from './components/Controls.jsx'
import ProgressBar from './components/ProgressBar.jsx'
import './App.css'

function shuffleArray(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function App() {
  const [deck, setDeck] = useState(symbols)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)

  const current = deck[currentIndex]

  const navigate = useCallback((direction) => {
    setIsFlipped(false)
    setTimeout(() => {
      setCurrentIndex((i) =>
        direction === 'next'
          ? Math.min(i + 1, deck.length - 1)
          : Math.max(i - 1, 0)
      )
    }, 150)
  }, [deck.length])

  const goNext = useCallback(() => navigate('next'), [navigate])
  const goPrev = useCallback(() => navigate('prev'), [navigate])

  const handleFlip = useCallback(() => setIsFlipped((f) => !f), [])

  const handleShuffle = useCallback(() => {
    setIsFlipped(false)
    setTimeout(() => {
      setDeck(shuffleArray(symbols))
      setCurrentIndex(0)
    }, 150)
  }, [])

  const handleReset = useCallback(() => {
    setIsFlipped(false)
    setTimeout(() => {
      setDeck(symbols)
      setCurrentIndex(0)
    }, 150)
  }, [])

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'ArrowRight') goNext()
      else if (e.key === 'ArrowLeft') goPrev()
      else if (e.key === ' ') { e.preventDefault(); handleFlip() }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [goNext, goPrev, handleFlip])

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">🗾 地図記号カード</h1>
        <p className="app-subtitle">地図記号をおぼえよう！</p>
      </header>

      <ProgressBar current={currentIndex + 1} total={deck.length} />

      <Flashcard symbol={current} isFlipped={isFlipped} onFlip={handleFlip} />

      <Controls
        onPrev={goPrev}
        onNext={goNext}
        onShuffle={handleShuffle}
        onReset={handleReset}
        canPrev={currentIndex > 0}
        canNext={currentIndex < deck.length - 1}
      />

      <p className="flip-hint">カードをクリックしてうらを見てみよう！</p>
    </div>
  )
}
