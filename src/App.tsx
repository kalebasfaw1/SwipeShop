import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { GIFTS } from './data/gifts'
import { BUDGETS, OCCASIONS, labelOf } from './data/options'
import { giftsFor } from './lib/match'
import { Quiz } from './components/Quiz'
import { Deck } from './components/Deck'
import { Shortlist, type ShortlistItem } from './components/Shortlist'
import { ProductDetail } from './components/ProductDetail'
import type { Recipient, Swipe, SwipeDirection } from './types'

type Screen = 'quiz' | 'deck'

const PRODUCTS_BY_ID = new Map(GIFTS.map((p) => [p.id, p]))

export default function App() {
  const [screen, setScreen] = useState<Screen>('quiz')
  const [recipient, setRecipient] = useState<Recipient | null>(null)
  // Every swipe, for every recipient. Kept in memory only for now (saving comes in phase 6).
  const [swipes, setSwipes] = useState<Swipe[]>([])
  const [shortlistOpen, setShortlistOpen] = useState(false)
  // Gift opened from the shortlist (the deck handles its own detail sheet).
  const [detailId, setDetailId] = useState<string | null>(null)

  const gifts = useMemo(() => (recipient ? giftsFor(recipient, GIFTS) : []), [recipient])
  const recipientSwipes = useMemo(
    () => (recipient ? swipes.filter((s) => s.recipientId === recipient.id) : []),
    [swipes, recipient],
  )

  const shortlist: ShortlistItem[] = useMemo(() => {
    const liked = recipientSwipes.filter((s) => s.direction !== 'left')
    // "The one" picks first, then newest first.
    const ordered = [...liked].sort((a, b) => Number(b.direction === 'up') - Number(a.direction === 'up') || b.at - a.at)
    return ordered.flatMap((s) => {
      const product = PRODUCTS_BY_ID.get(s.productId)
      return product ? [{ product, isTheOne: s.direction === 'up' }] : []
    })
  }, [recipientSwipes])

  function handleQuizDone(r: Recipient) {
    setRecipient(r)
    setScreen('deck')
  }

  function addSwipe(productId: string, direction: SwipeDirection) {
    if (!recipient) return
    setSwipes((all) => [...all, { productId, recipientId: recipient.id, direction, at: Date.now() }])
  }

  function undoLastSwipe(): Swipe | undefined {
    const last = recipientSwipes[recipientSwipes.length - 1]
    if (!last) return undefined
    setSwipes((all) => all.filter((s) => s !== last))
    return last
  }

  function reviewPassed() {
    if (!recipient) return
    setSwipes((all) => all.filter((s) => !(s.recipientId === recipient.id && s.direction === 'left')))
  }

  /** Removing from the shortlist counts as a pass, so the gift doesn't come back. */
  function removeFromShortlist(productId: string) {
    if (!recipient) return
    setSwipes((all) =>
      all.map((s) =>
        s.recipientId === recipient.id && s.productId === productId ? { ...s, direction: 'left' as const } : s,
      ),
    )
  }

  const closeShortlist = useCallback(() => setShortlistOpen(false), [])
  const closeDetail = useCallback(() => setDetailId(null), [])
  const detailItem = shortlist.find((i) => i.product.id === detailId)

  return (
    <main className="app">
      <header className="top">
        <div className="top-row">
          <h1>SwipeShop</h1>
          {screen === 'deck' && recipient && (
            <button
              className="shortlist-btn"
              onClick={() => setShortlistOpen(true)}
              aria-label={`Open shortlist, ${shortlist.length} gifts`}
            >
              ♥ <span>{shortlist.length}</span>
            </button>
          )}
        </div>
        {screen === 'deck' && recipient && (
          <button className="recipient-pill" onClick={() => setScreen('quiz')}>
            <span>
              For <strong>{recipient.name}</strong> · {labelOf(OCCASIONS, recipient.occasion)} ·{' '}
              {labelOf(BUDGETS, recipient.budget)}
            </span>
            <span className="edit">Edit</span>
          </button>
        )}
      </header>

      {screen === 'quiz' || !recipient ? (
        <Quiz initial={recipient ?? undefined} onDone={handleQuizDone} />
      ) : (
        <Deck
          gifts={gifts}
          recipient={recipient}
          swipes={recipientSwipes}
          onSwipe={addSwipe}
          onUndo={undoLastSwipe}
          onReviewPassed={reviewPassed}
          onOpenShortlist={() => setShortlistOpen(true)}
          onRetakeQuiz={() => setScreen('quiz')}
        />
      )}

      <AnimatePresence>
        {shortlistOpen && recipient && (
          <Shortlist
            recipient={recipient}
            items={shortlist}
            onRemove={removeFromShortlist}
            onOpenDetail={setDetailId}
            onClose={closeShortlist}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {shortlistOpen && detailItem && recipient && (
          <ProductDetail
            product={detailItem.product}
            recipient={recipient}
            mode="shortlist"
            isTheOne={detailItem.isTheOne}
            onRemove={() => {
              removeFromShortlist(detailItem.product.id)
              setDetailId(null)
            }}
            onClose={closeDetail}
          />
        )}
      </AnimatePresence>
    </main>
  )
}
