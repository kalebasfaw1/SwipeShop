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

// ── Explaining a match ───────────────────────────────────────────────

const LABELS = {
  age: { kid: 'kids under 13', teen: 'teens', '20s': 'people in their 20s', '30s-40s': 'people in their 30s–40s', '50-plus': 'people 50+' },
  occasion: {
    birthday: 'a birthday', holiday: 'the holidays', anniversary: 'an anniversary',
    graduation: 'a graduation', 'thank-you': 'a thank-you', 'just-because': 'a just-because gift',
  },
} as const

/** Plain-language reasons a gift suits this recipient, best first. Shown on the detail sheet. */
export function matchReasons(p: Product, r: Recipient): string[] {
  const reasons: string[] = []
  const shared = p.interests.filter((i) => r.interests.includes(i))
  if (shared.length) reasons.push(`Matches their interest in ${joinWords(shared)}`)
  if (p.occasions.includes(r.occasion)) reasons.push(`A good fit for ${LABELS.occasion[r.occasion]}`)
  if (p.ages.includes(r.ageRange)) reasons.push(`Suited to ${LABELS.age[r.ageRange]}`)
  if (fitsBudget(p.price, r.budget)) reasons.push('Within your budget')
  return reasons
}

function joinWords(words: string[]): string {
  if (words.length <= 1) return words.join('')
  return `${words.slice(0, -1).join(', ')} and ${words[words.length - 1]}`
}
