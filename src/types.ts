// Core data shapes for the SwipeShop gift finder.
// Everything in the demo is built on these three things:
//   Product   – a gift idea shown on a swipe card
//   Recipient – the person you're shopping for (from the quiz)
//   Swipe     – what the user did with a card

export type Interest =
  | 'coffee'
  | 'cooking'
  | 'gaming'
  | 'fitness'
  | 'outdoors'
  | 'reading'
  | 'music'
  | 'tech'
  | 'beauty'
  | 'home'
  | 'art'
  | 'travel'

export type Occasion =
  | 'birthday'
  | 'holiday'
  | 'anniversary'
  | 'graduation'
  | 'thank-you'
  | 'just-because'

export type AgeRange = 'kid' | 'teen' | '20s' | '30s-40s' | '50-plus'

export type Relationship =
  | 'partner'
  | 'parent'
  | 'sibling'
  | 'friend'
  | 'coworker'
  | 'child'

export type PriceBand = 'under-25' | '25-50' | '50-100' | '100-plus'

export interface Product {
  id: string
  name: string
  /** Price in US dollars */
  price: number
  /** Store label shown on the card. Demo data only – no real links yet. */
  store: string
  /** Optional image URL. Cards fall back to a colored placeholder when missing. */
  image?: string
  description: string
  /** One short line shown on the card, e.g. "For coffee lovers · under $40" */
  whyItFits: string
  interests: Interest[]
  ages: AgeRange[]
  occasions: Occasion[]
  relationships: Relationship[]
  /** Placeholder for now. Affiliate links replace this later. */
  buyUrl: string
}

export interface Recipient {
  id: string
  /** What the user calls them: "Mom", "Jake", "Secret Santa" */
  name: string
  relationship: Relationship
  ageRange: AgeRange
  occasion: Occasion
  /** ISO date string, e.g. "2026-12-25" */
  occasionDate?: string
  budget: PriceBand
  interests: Interest[]
}

/** right = shortlist, left = pass, up = "this is the one" */
export type SwipeDirection = 'left' | 'right' | 'up'

export interface Swipe {
  productId: string
  recipientId: string
  direction: SwipeDirection
  /** Unix time in milliseconds */
  at: number
}
