// One draggable gift card. Drag it, or call swipe() through the ref
// (the buttons and arrow keys do that), and it flies off the screen.
import { useEffect, useImperativeHandle, useRef, type Ref } from 'react'
import { animate, motion, useMotionValue, useTransform, type PanInfo } from 'framer-motion'
import { GiftImage } from './GiftImage'
import { formatPrice } from '../lib/price'
import type { Product, SwipeDirection } from '../types'

/** Pixels a card must be dragged to count as a swipe. */
const SWIPE_DISTANCE = 110
/** A quick flick counts even if it's short. */
const FLICK_SPEED = 600

export interface SwipeCardHandle {
  swipe: (direction: SwipeDirection) => void
}

interface SwipeCardProps {
  product: Product
  onSwiped: (direction: SwipeDirection) => void
  /** Card from an undo: slides back in from where it left. */
  returnFrom?: SwipeDirection
  /** Called on a tap (a press that doesn't turn into a drag). */
  onOpen?: () => void
  ref?: Ref<SwipeCardHandle>
}

const OFFSCREEN: Record<SwipeDirection, { x: number; y: number }> = {
  left: { x: -600, y: 40 },
  right: { x: 600, y: 40 },
  up: { x: 0, y: -900 },
}

export function SwipeCard({ product, onSwiped, returnFrom, onOpen, ref }: SwipeCardProps) {
  const start = returnFrom ? OFFSCREEN[returnFrom] : { x: 0, y: 0 }
  const x = useMotionValue(start.x)
  const y = useMotionValue(start.y)
  const rotate = useTransform(x, [-250, 250], [-18, 18])
  const likeOpacity = useTransform(x, [20, SWIPE_DISTANCE], [0, 1])
  const nopeOpacity = useTransform(x, [-SWIPE_DISTANCE, -20], [1, 0])
  const oneOpacity = useTransform(y, [-SWIPE_DISTANCE, -20], [1, 0])
  const leaving = useRef(false)
  // Where the pointer went down, to tell a tap from a drag.
  const pressStart = useRef<{ x: number; y: number } | null>(null)

  function handlePointerDown(e: React.PointerEvent) {
    pressStart.current = { x: e.clientX, y: e.clientY }
  }

  function handlePointerUp(e: React.PointerEvent) {
    const start = pressStart.current
    pressStart.current = null
    if (!start || leaving.current) return
    const moved = Math.hypot(e.clientX - start.x, e.clientY - start.y)
    if (moved < 6) onOpen?.()
  }

  function flyOff(direction: SwipeDirection) {
    if (leaving.current) return
    leaving.current = true
    const to = OFFSCREEN[direction]
    const opts = { duration: 0.28, ease: 'easeIn' as const }
    animate(x, to.x, opts)
    animate(y, to.y, opts).then(() => onSwiped(direction))
  }

  useImperativeHandle(ref, () => ({ swipe: flyOff }))

  // Undo: slide back to the middle once, when the card first appears.
  useEffect(() => {
    if (!returnFrom) return
    const spring = { type: 'spring' as const, stiffness: 300, damping: 28 }
    animate(x, 0, spring)
    animate(y, 0, spring)
  }, [returnFrom, x, y])

  function handleDragEnd(_: unknown, info: PanInfo) {
    const { offset, velocity } = info
    const upward = offset.y < -SWIPE_DISTANCE || (velocity.y < -FLICK_SPEED && offset.y < -40)
    const mostlyVertical = Math.abs(offset.y) > Math.abs(offset.x)
    if (upward && mostlyVertical) return flyOff('up')
    if (offset.x > SWIPE_DISTANCE || (velocity.x > FLICK_SPEED && offset.x > 40)) return flyOff('right')
    if (offset.x < -SWIPE_DISTANCE || (velocity.x < -FLICK_SPEED && offset.x < -40)) return flyOff('left')
    // Not far enough: spring back to the middle.
    const spring = { type: 'spring' as const, stiffness: 400, damping: 30 }
    animate(x, 0, spring)
    animate(y, 0, spring)
  }

  return (
    <motion.article
      className="card"
      style={{ x, y, rotate }}
      drag
      dragMomentum={false}
      onDragEnd={handleDragEnd}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      aria-label={`${product.name}, ${formatPrice(product.price)}`}
    >
      <div className="card-media">
        <GiftImage product={product} />
        <motion.span className="stamp stamp-like" style={{ opacity: likeOpacity }}>
          Like
        </motion.span>
        <motion.span className="stamp stamp-nope" style={{ opacity: nopeOpacity }}>
          Nope
        </motion.span>
        <motion.span className="stamp stamp-one" style={{ opacity: oneOpacity }}>
          The one
        </motion.span>
      </div>
      <CardBody product={product} />
      {onOpen && (
        <button
          className="info-btn"
          aria-label={`Details for ${product.name}`}
          title="Details (Enter)"
          // Keep the press from starting a drag or a second open.
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          onClick={onOpen}
        >
          i
        </button>
      )}
    </motion.article>
  )
}

/** The card shown underneath the top one, so the deck looks like a stack. */
export function BackCard({ product }: { product: Product }) {
  return (
    <motion.article
      className="card back-card"
      initial={{ scale: 0.92, y: 18 }}
      animate={{ scale: 0.95, y: 10 }}
      aria-hidden
    >
      <div className="card-media">
        <GiftImage product={product} />
      </div>
      <CardBody product={product} />
    </motion.article>
  )
}

function CardBody({ product }: { product: Product }) {
  return (
    <div className="card-body">
      <div className="card-row">
        <h2>{product.name}</h2>
        <span className="price">{formatPrice(product.price)}</span>
      </div>
      <p className="why">{product.whyItFits}</p>
      <p className="store">{product.store}</p>
    </div>
  )
}
