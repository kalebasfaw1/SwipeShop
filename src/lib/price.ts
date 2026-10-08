import type { PriceBand } from '../types'

export const PRICE_BANDS: Record<PriceBand, { label: string; min: number; max: number }> = {
  'under-25': { label: 'Under $25', min: 0, max: 25 },
  '25-50': { label: '$25–50', min: 25, max: 50 },
  '50-100': { label: '$50–100', min: 50, max: 100 },
  '100-plus': { label: '$100+', min: 100, max: Infinity },
}

export function priceBandOf(price: number): PriceBand {
  if (price < 25) return 'under-25'
  if (price < 50) return '25-50'
  if (price < 100) return '50-100'
  return '100-plus'
}

/** True when a price fits within the budget (anything at or below the band's top). */
export function fitsBudget(price: number, budget: PriceBand): boolean {
  return price <= PRICE_BANDS[budget].max
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price)
}
