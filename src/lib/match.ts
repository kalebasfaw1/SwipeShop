// Picks and orders gifts for a recipient. Simple on purpose:
// phase 3 adds learning from swipes on top of this.
import type { Product, Recipient } from '../types'
import { fitsBudget } from './price'

/** Higher = better fit. Interests count most. */
export function scoreGift(p: Product, r: Recipient): number {
  const sharedInterests = p.interests.filter((i) => r.interests.includes(i)).length
  let score = sharedInterests * 3
  if (p.ages.includes(r.ageRange)) score += 2
  if (p.occasions.includes(r.occasion)) score += 1
  if (p.relationships.includes(r.relationship)) score += 1
  return score
}

const MIN_DECK_SIZE = 5

/**
 * Gifts within budget, best matches first.
 * Age-inappropriate gifts are dropped too, unless that leaves too few to swipe.
 */
export function giftsFor(r: Recipient, gifts: Product[]): Product[] {
  const inBudget = gifts.filter((p) => fitsBudget(p.price, r.budget))
  const ageFit = inBudget.filter((p) => p.ages.includes(r.ageRange))
  const pool = ageFit.length >= MIN_DECK_SIZE ? ageFit : inBudget
  return [...pool].sort((a, b) => scoreGift(b, r) - scoreGift(a, r) || a.price - b.price)
}
