// Detail sheet for one gift: bigger photo, description, why it suits the recipient,
// and a Buy button. Opens from the deck (tap a card) or from the shortlist.
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { GiftImage } from './GiftImage'
import { formatPrice } from '../lib/price'
import { matchReasons } from '../lib/match'
import { AGE_RANGES, INTERESTS, OCCASIONS, interestColor, labelOf } from '../data/options'
import type { Product, Recipient, SwipeDirection } from '../types'

interface ProductDetailProps {
  product: Product
  recipient: Recipient
  /** Deck: show Pass / The one / Shortlist. Shortlist: show Remove. */
  mode: 'deck' | 'shortlist'
  isTheOne?: boolean
  onSwipe?: (direction: SwipeDirection) => void
  onRemove?: () => void
  onClose: () => void
}

export function ProductDetail({ product, recipient, mode, isTheOne, onSwipe, onRemove, onClose }: ProductDetailProps) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation()
        onClose()
      }
    }
    // Capture phase, so Escape closes this sheet before the shortlist sheet underneath.
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [onClose])

  const reasons = matchReasons(product, recipient)

  return (
    <motion.div
      className="sheet-backdrop detail-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.section
        className="sheet detail-sheet"
        role="dialog"
        aria-modal="true"
        aria-label={product.name}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 34 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="detail-media">
          <GiftImage product={product} />
          <button className="close-btn" onClick={onClose} aria-label="Close details">
            ✕
          </button>
        </div>

        <div className="detail-body">
          {isTheOne && <span className="badge-one">★ The one</span>}
          <div className="card-row">
            <h2>{product.name}</h2>
            <span className="price">{formatPrice(product.price)}</span>
          </div>
          <p className="why">{product.whyItFits}</p>
          <p className="detail-desc">{product.description}</p>

          {reasons.length > 0 && (
            <div className="detail-section">
              <h3>Why it suits {recipient.name}</h3>
              <ul className="reasons">
                {reasons.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="detail-section">
            <h3>Good for</h3>
            <div className="mini-chips">
              {product.interests.map((i) => (
                <span key={i} className="mini-chip" style={{ background: interestColor(i) }}>
                  {labelOf(INTERESTS, i)}
                </span>
              ))}
            </div>
            <p className="hint">
              {product.occasions.map((o) => labelOf(OCCASIONS, o)).join(' · ')}
              <br />
              Ages {product.ages.map((a) => labelOf(AGE_RANGES, a)).join(', ')}
            </p>
          </div>

          <div className="detail-buy">
            <a className="primary-btn buy-link" href={product.buyUrl} target="_blank" rel="noopener noreferrer">
              Buy at {product.store} · {formatPrice(product.price)}
            </a>
            <p className="disclosure">
              Demo link. In the finished app, SwipeShop may earn a commission when you buy through links, at no
              extra cost to you.
            </p>
          </div>
        </div>

        <div className="detail-actions">
          {mode === 'deck' && onSwipe ? (
            <>
              <button className="secondary-btn" onClick={() => onSwipe('left')}>
                ✕ Pass
              </button>
              <button className="secondary-btn one-btn" onClick={() => onSwipe('up')}>
                ★ The one
              </button>
              <button className="primary-btn" onClick={() => onSwipe('right')}>
                ♥ Shortlist
              </button>
            </>
          ) : (
            <>
              {onRemove && (
                <button className="secondary-btn" onClick={onRemove}>
                  Remove from shortlist
                </button>
              )}
              <button className="primary-btn" onClick={onClose}>
                Back to shortlist
              </button>
            </>
          )}
        </div>
      </motion.section>
    </motion.div>
  )
}
