// Picks and orders gifts for a recipient.
// 1. giftsFor: drops gifts over budget or wrong for the age, scores the rest on the quiz answers.
// 2. rankDeck: re-orders what's left after every swipe, using what the user liked and passed on.
import type { Interest, Product, Recipient, Swipe, SwipeDirection } from '../types'
import { fitsBudget } from './price'

/** Higher = better fit with the quiz answers. Interests count most. */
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
 * Gifts within budget, best quiz matches first.
 * Age-inappropriate gifts are dropped too, unless that leaves too few to swipe.
 */
export function giftsFor(r: Recipient, gifts: Product[]): Product[] {
  const inBudget = gifts.filter((p) => fitsBudget(p.price, r.budget))
  const ageFit = inBudget.filter((p) => p.ages.includes(r.ageRange))
  const pool = ageFit.length >= MIN_DECK_SIZE ? ageFit : inBudget
  return [...pool].sort((a, b) => scoreGift(b, r) - scoreGift(a, r) || a.price - b.price)
}

// ── Learning from swipes ─────────────────────────────────────────────

/** How much each kind of swipe says about the gift's interests. */
const SWIPE_WEIGHT: Record<SwipeDirection, number> = { right: 1, up: 2, left: -1 }
/** How strongly learned preferences move a gift up or down the deck. */
const LEARNING_STRENGTH = 1.5

/**
 * Adds up what the user's swipes say about each interest.
 * Liking a coffee gift nudges coffee up; passing on two kitchen gifts nudges cooking down.
 */
export function learnedInterestWeights(swipes: Swipe[], products: Map<string, Product>): Map<Interest, number> {
  const weights = new Map<Interest, number>()
  for (const s of swipes) {
    const p = products.get(s.productId)
    if (!p) continue
    for (const i of p.interests) {
      weights.set(i, (weights.get(i) ?? 0) + SWIPE_WEIGHT[s.direction])
    }
  }
  return weights
}

function learnedBoost(p: Product, weights: Map<Interest, number>): number {
  // Average over the gift's interests, so gifts with many tags don't win by default.
  const total = p.interests.reduce((sum, i) => sum + (weights.get(i) ?? 0), 0)
  return (total / Math.max(1, p.interests.length)) * LEARNING_STRENGTH
}

/**
 * The cards still to show, best first.
 * `gifts` comes from giftsFor; swiped gifts are left out.
 */
export function rankDeck(gifts: Product[], r: Recipient, swipes: Swipe[]): Product[] {
  const swiped = new Set(swipes.map((s) => s.productId))
  const byId = new Map(gifts.map((p) => [p.id, p]))
  const weights = learnedInterestWeights(swipes, byId)
  const score = (p: Product) => scoreGift(p, r) + learnedBoost(p, weights)
  return gifts
    .filter((p) => !swiped.has(p.id))
    .sort((a, b) => score(b) - score(a) || a.price - b.price)
}
