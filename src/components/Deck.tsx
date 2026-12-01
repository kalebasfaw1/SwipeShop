// Simple swipe deck. Phase 3 adds stamps, undo, the shortlist and smarter ordering.
import { useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useTransform, type PanInfo } from 'framer-motion'
import { GiftImage } from './GiftImage'
import { formatPrice } from '../lib/price'
import type { Product, SwipeDirection } from '../types'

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

export function Deck({ gifts, onRetakeQuiz }: { gifts: Product[]; onRetakeQuiz: () => void }) {
  const [index, setIndex] = useState(0)
  const [log, setLog] = useState<string[]>([])
  const product = gifts[index]

  function swipe(direction: SwipeDirection) {
    const label = { left: 'Passed', right: 'Shortlisted', up: 'The one!' }[direction]
    setLog((l) => [`${label}: ${product.name}`, ...l].slice(0, 3))
    setIndex((i) => i + 1)
  }

  return (
    <>
      <section className="deck">
        <AnimatePresence mode="wait">
          {product ? (
            <DraggableCard key={product.id} product={product} onSwipe={swipe} />
          ) : (
            <div className="deck-empty">
              <p>
                {gifts.length
                  ? "You've seen every gift that matches."
                  : 'No sample gifts match those answers yet.'}
              </p>
              <div className="deck-empty-actions">
                {gifts.length > 0 && (
                  <button className="primary-btn" onClick={() => { setIndex(0); setLog([]) }}>
                    See them again
                  </button>
                )}
                <button className="secondary-btn" onClick={onRetakeQuiz}>
                  Change answers
                </button>
              </div>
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
    </>
  )
}
