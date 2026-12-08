// The swipe deck: a stack of gift cards, buttons underneath, undo,
// keyboard shortcuts, and a screen for when you run out of gifts.
import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BackCard, SwipeCard, type SwipeCardHandle } from './SwipeCard'
import { rankDeck } from '../lib/match'
import { ProductDetail } from './ProductDetail'
import type { Product, Recipient, Swipe, SwipeDirection } from '../types'

interface DeckProps {
  /** Gifts that fit the quiz answers (from giftsFor). */
  gifts: Product[]
  recipient: Recipient
  /** This recipient's swipes, oldest first. */
  swipes: Swipe[]
  onSwipe: (productId: string, direction: SwipeDirection) => void
  /** Removes the last swipe and returns it, if there was one. */
  onUndo: () => Swipe | undefined
  onReviewPassed: () => void
  onOpenShortlist: () => void
  onRetakeQuiz: () => void
}

const FEEDBACK: Record<SwipeDirection, string> = {
  right: 'Added to shortlist',
  up: 'Marked as the one',
  left: 'Passed',
}

export function Deck({
  gifts,
  recipient,
  swipes,
  onSwipe,
  onUndo,
  onReviewPassed,
  onOpenShortlist,
  onRetakeQuiz,
}: DeckProps) {
  const cardRef = useRef<SwipeCardHandle>(null)
  // A card brought back by undo goes on top and slides in from where it left.
  const [undone, setUndone] = useState<{ productId: string; direction: SwipeDirection } | null>(null)
  const [feedback, setFeedback] = useState<{ text: string; id: number } | null>(null)
  const [detailOpen, setDetailOpen] = useState(false)

  const ordered = useMemo(() => {
    const ranked = rankDeck(gifts, recipient, swipes)
    if (!undone) return ranked
    const back = ranked.find((p) => p.id === undone.productId)
    return back ? [back, ...ranked.filter((p) => p !== back)] : ranked
  }, [gifts, recipient, swipes, undone])

  const top = ordered[0]
  const next = ordered[1]
  const deckIds = useMemo(() => new Set(gifts.map((g) => g.id)), [gifts])
  const passedCount = swipes.filter((s) => s.direction === 'left' && deckIds.has(s.productId)).length
  const likedCount = swipes.filter((s) => s.direction !== 'left').length
  const canUndo = swipes.length > 0

  function handleSwiped(direction: SwipeDirection) {
    if (!top) return
    onSwipe(top.id, direction)
    setUndone(null)
    setFeedback({ text: `${FEEDBACK[direction]}: ${top.name}`, id: Date.now() })
  }

  function undo() {
    const last = onUndo()
    if (!last) return
    setUndone({ productId: last.productId, direction: last.direction })
    setFeedback({ text: 'Undone', id: Date.now() })
  }

  // Keyboard: ← pass, → shortlist, ↑ the one, Backspace or Z to undo.
  // Re-subscribes each render so it always sees the current deck.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const t = e.target as HTMLElement
      if (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA') return
      if (document.querySelector('.sheet')) return // shortlist is open
      if (e.key === 'ArrowLeft') cardRef.current?.swipe('left')
      else if (e.key === 'ArrowRight') cardRef.current?.swipe('right')
      else if (e.key === 'ArrowUp') cardRef.current?.swipe('up')
      else if (e.key === 'Backspace' || e.key.toLowerCase() === 'z') undo()
      else if ((e.key === 'Enter' || e.key.toLowerCase() === 'i') && top && !(t.tagName === 'BUTTON' && e.key === 'Enter'))
        setDetailOpen(true)
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <>
      <section className="deck">
        {top ? (
          <div className="stack">
            {next && <BackCard key={`back-${next.id}`} product={next} />}
            <SwipeCard
              key={top.id + (undone?.productId === top.id ? '-undo' : '')}
              ref={cardRef}
              product={top}
              onSwiped={handleSwiped}
              returnFrom={undone?.productId === top.id ? undone.direction : undefined}
              onOpen={() => setDetailOpen(true)}
            />
          </div>
        ) : (
          <div className="deck-empty">
            <h2>That's every gift for {recipient.name}</h2>
            <p>
              {gifts.length === 0
                ? 'No sample gifts match those answers. Try a bigger budget or different interests.'
                : `You shortlisted ${likedCount} and passed on ${passedCount}.`}
            </p>
            <div className="deck-empty-actions">
              {likedCount > 0 && (
                <button className="primary-btn" onClick={onOpenShortlist}>
                  See your shortlist
                </button>
              )}
              {passedCount > 0 && (
                <button className="secondary-btn" onClick={onReviewPassed}>
                  Look at passed gifts again
                </button>
              )}
              <button className="secondary-btn" onClick={onRetakeQuiz}>
                Change answers
              </button>
            </div>
          </div>
        )}
      </section>

      <nav className="actions" aria-label="Swipe actions">
        <button className="undo" onClick={undo} disabled={!canUndo} aria-label="Undo last swipe" title="Undo (Z)">
          ↺
        </button>
        <button className="pass" onClick={() => cardRef.current?.swipe('left')} disabled={!top} aria-label="Pass" title="Pass (←)">
          ✕
        </button>
        <button className="one" onClick={() => cardRef.current?.swipe('up')} disabled={!top} aria-label="This is the one" title="The one (↑)">
          ★
        </button>
        <button className="like" onClick={() => cardRef.current?.swipe('right')} disabled={!top} aria-label="Shortlist" title="Shortlist (→)">
          ♥
        </button>
      </nav>

      <AnimatePresence>
        {detailOpen && top && (
          <ProductDetail
            product={top}
            recipient={recipient}
            mode="deck"
            onClose={() => setDetailOpen(false)}
            onSwipe={(direction) => {
              setDetailOpen(false)
              // Let the sheet start closing, then send the card off the same way a swipe would.
              setTimeout(() => cardRef.current?.swipe(direction), 220)
            }}
          />
        )}
      </AnimatePresence>

      <div className="feedback" role="status">
        <AnimatePresence mode="wait">
          {feedback && (
            <motion.p
              key={feedback.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {feedback.text}
            </motion.p>
          )}
        </AnimatePresence>
        {top && <span className="remaining">{ordered.length} left</span>}
      </div>
    </>
  )
}
