// Phase 1 check screen: proves the project, mock data and swipe library
// all work together. Phase 3 replaces this with the full swipe deck.
import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useTransform, type PanInfo } from 'framer-motion'
import { GIFTS } from './data/gifts'
import { GiftImage } from './components/GiftImage'
import { formatPrice } from './lib/price'
import type { Product, SwipeDirection } from './types'

const SWIPE_DISTANCE = 120 // pixels a card must travel to count as a swipe

function DraggableCard({ product, onSwipe }: { product: Product; onSwipe: (d: SwipeDirection) => void }) {
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-200, 200], [-15, 15])

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.y < -SWIPE_DISTANCE) onSwipe('up')
    else if (info.offset.x > SWIPE_DISTANCE) onSwipe('right')
    else if (info.offset.x < -SWIPE_DISTANCE) onSwipe('left')
  }

  return (
    <motion.article
      className="card"
      style={{ x, rotate }}
      drag
      dragSnapToOrigin
      onDragEnd={handleDragEnd}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
    >
      <GiftImage product={product} />
      <div className="card-body">
        <div className="card-row">
          <h2>{product.name}</h2>
          <span className="price">{formatPrice(product.price)}</span>
        </div>
        <p className="why">{product.whyItFits}</p>
        <p className="store">{product.store}</p>
      </div>
    </motion.article>
  )
}

export default function App() {
  const [index, setIndex] = useState(0)
  const [log, setLog] = useState<string[]>([])
  const product = GIFTS[index]

  function swipe(direction: SwipeDirection) {
    const label = { left: 'Passed', right: 'Shortlisted', up: 'The one!' }[direction]
    setLog((l) => [`${label}: ${product.name}`, ...l].slice(0, 4))
    setIndex((i) => i + 1)
  }

  return (
    <main className="app">
      <header className="top">
        <h1>SwipeShop</h1>
        <span className="count">
          {Math.min(index + 1, GIFTS.length)} / {GIFTS.length}
        </span>
      </header>

      <section className="deck">
        <AnimatePresence mode="wait">
          {product ? (
            <DraggableCard key={product.id} product={product} onSwipe={swipe} />
          ) : (
            <div className="done">
              <p>That's every sample gift.</p>
              <button onClick={() => { setIndex(0); setLog([]) }}>Start over</button>
            </div>
          )}
        </AnimatePresence>
      </section>

      {product && (
        <nav className="actions" aria-label="Swipe actions">
          <button className="pass" onClick={() => swipe('left')} aria-label="Pass">✕</button>
          <button className="one" onClick={() => swipe('up')} aria-label="This is the one">★</button>
          <button className="like" onClick={() => swipe('right')} aria-label="Shortlist">♥</button>
        </nav>
      )}

      <ul className="log">
        {log.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
    </main>
  )
}
