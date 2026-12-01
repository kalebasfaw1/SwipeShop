// Labels for every quiz answer. The quiz screens read from here,
// so adding an interest or occasion only takes one line.
import type { AgeRange, Interest, Occasion, PriceBand, Relationship } from '../types'

export const RELATIONSHIPS: { value: Relationship; label: string }[] = [
  { value: 'partner', label: 'Partner' },
  { value: 'parent', label: 'Parent' },
  { value: 'sibling', label: 'Sibling' },
  { value: 'friend', label: 'Friend' },
  { value: 'coworker', label: 'Coworker' },
  { value: 'child', label: 'Child' },
]

export const AGE_RANGES: { value: AgeRange; label: string }[] = [
  { value: 'kid', label: 'Under 13' },
  { value: 'teen', label: '13–19' },
  { value: '20s', label: '20s' },
  { value: '30s-40s', label: '30s–40s' },
  { value: '50-plus', label: '50+' },
]

export const OCCASIONS: { value: Occasion; label: string }[] = [
  { value: 'birthday', label: 'Birthday' },
  { value: 'holiday', label: 'Holiday' },
  { value: 'anniversary', label: 'Anniversary' },
  { value: 'graduation', label: 'Graduation' },
  { value: 'thank-you', label: 'Thank you' },
  { value: 'just-because', label: 'Just because' },
]

export const BUDGETS: { value: PriceBand; label: string }[] = [
  { value: 'under-25', label: 'Under $25' },
  { value: '25-50', label: 'Up to $50' },
  { value: '50-100', label: 'Up to $100' },
  { value: '100-plus', label: 'Any price' },
]

export const INTERESTS: { value: Interest; label: string; color: string }[] = [
  { value: 'coffee', label: 'Coffee', color: '#8a5a3c' },
  { value: 'cooking', label: 'Cooking', color: '#c2552d' },
  { value: 'gaming', label: 'Gaming', color: '#5b3fd1' },
  { value: 'fitness', label: 'Fitness', color: '#0f8a6a' },
  { value: 'outdoors', label: 'Outdoors', color: '#3f7a2e' },
  { value: 'reading', label: 'Reading', color: '#7a4b8f' },
  { value: 'music', label: 'Music', color: '#c23a6b' },
  { value: 'tech', label: 'Tech', color: '#2d6bc2' },
  { value: 'beauty', label: 'Beauty', color: '#c2467f' },
  { value: 'home', label: 'Home', color: '#9a7a2b' },
  { value: 'art', label: 'Art', color: '#d07a1c' },
  { value: 'travel', label: 'Travel', color: '#1f8aa0' },
]

export const MAX_INTERESTS = 5

export function interestColor(i: Interest): string {
  return INTERESTS.find((x) => x.value === i)?.color ?? '#777'
}

/** Looks up the display label for any quiz answer. */
export function labelOf<T extends string>(list: { value: T; label: string }[], value: T | undefined): string {
  return list.find((x) => x.value === value)?.label ?? ''
}
