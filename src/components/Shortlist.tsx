// Gifts you swiped right or up on, in a sheet that slides up over the deck.
// Phase 5 adds sorting, side-by-side compare and "mark as bought".
import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { GiftImage } from './GiftImage'
import { formatPrice } from '../lib/price'
import type { Product, Recipient } from '../types'

export interface ShortlistItem {
  product: Product
  isTheOne: boolean
}

interface ShortlistProps {
  recipient: Recipient
  items: ShortlistItem[]
  onRemove: (productId: string) => void
  onOpenDetail: (productId: string) => void
  onClose: () => void
}

export function Shortlist({ recipient, items, onRemove, onOpenDetail, onClose }: ShortlistProps) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && !document.querySelector('.detail-sheet')) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div
      className="sheet-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.section
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-label={`Shortlist for ${recipient.name}`}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', stiffness: 320, damping: 34 }}
        onClick={(e) => e.stopPropagation()}
      >
        <header className="sheet-head">
          <div>
            <h2>Shortlist for {recipient.name}</h2>
            <p className="hint">
              {items.length === 0
                ? 'Nothing yet'
                : `${items.length} gift${items.length === 1 ? '' : 's'}`}
            </p>
          </div>
          <button className="link-btn" onClick={onClose}>
            Done
          </button>
        </header>

        {items.length === 0 ? (
          <p className="sheet-empty">Swipe right on a gift, or tap ♥, to save it here.</p>
        ) : (
          <ul className="shortlist">
            {items.map(({ product, isTheOne }) => (
              <li key={product.id} className="shortlist-item">
                <button
                  className="shortlist-open"
                  onClick={() => onOpenDetail(product.id)}
                  aria-label={`Details for ${product.name}`}
                >
                  <span className="thumb">
                    <GiftImage product={product} />
                  </span>
                  <span className="shortlist-info">
                    {isTheOne && <span className="badge-one">★ The one</span>}
                    <strong>{product.name}</strong>
                    <span className="hint">
                      {formatPrice(product.price)} · {product.store}
                    </span>
                  </span>
                </button>
                <div className="shortlist-actions">
                  <a className="buy-btn" href={product.buyUrl} target="_blank" rel="noopener noreferrer">
                    Buy
                  </a>
                  <button className="link-btn small" onClick={() => onRemove(product.id)}>
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </motion.section>
    </motion.div>
  )
}
