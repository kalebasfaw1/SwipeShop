import type { Product } from '../types'
import { interestColor } from '../data/options'

/**
 * Shows the product photo, or a colored placeholder when there isn't one yet.
 * The placeholder color comes from the product's first interest.
 */
export function GiftImage({ product }: { product: Product }) {
  if (product.image) {
    return <img className="gift-image" src={product.image} alt={product.name} draggable={false} />
  }
  const color = interestColor(product.interests[0])
  const initials = product.name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
  return (
    <div
      className="gift-image placeholder"
      style={{ background: `linear-gradient(150deg, ${color}, ${color}bb)` }}
      role="img"
      aria-label={product.name}
    >
      <span>{initials}</span>
    </div>
  )
}
