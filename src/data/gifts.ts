// 30 sample gifts for the demo. All made up: no real products, prices or links.
// Swap this file for real catalog data later; the shape stays the same.
import type { Product } from '../types'

const ALL_AGES_ADULT = ['20s', '30s-40s', '50-plus'] as Product['ages']
const ANY_OCCASION = ['birthday', 'holiday', 'just-because'] as Product['occasions']

export const GIFTS: Product[] = [
  // ── Coffee ──────────────────────────────────────────
  {
    id: 'g01', name: 'Pour-Over Coffee Kit', price: 38, store: 'Amazon',
    description: 'Glass dripper, reusable steel filter and a gooseneck kettle for slow, café-style coffee at home.',
    whyItFits: 'For coffee lovers · under $40',
    interests: ['coffee', 'home'], ages: ALL_AGES_ADULT, occasions: ANY_OCCASION,
    relationships: ['partner', 'parent', 'sibling', 'friend'], buyUrl: 'https://example.com/g01',
  },
  {
    id: 'g02', name: 'Single-Origin Coffee Sampler', price: 24, store: 'Etsy',
    description: 'Four small bags of beans from four countries, with tasting notes for each.',
    whyItFits: 'Easy pick for a coffee fan',
    interests: ['coffee', 'travel'], ages: ALL_AGES_ADULT, occasions: [...ANY_OCCASION, 'thank-you'],
    relationships: ['friend', 'coworker', 'parent', 'sibling'], buyUrl: 'https://example.com/g02',
  },
  {
    id: 'g03', name: 'Heated Smart Mug', price: 129, store: 'Amazon',
    description: 'Keeps coffee at the exact temperature you set for up to 90 minutes.',
    whyItFits: 'For the person whose coffee always goes cold',
    interests: ['coffee', 'tech'], ages: ['30s-40s', '50-plus'], occasions: ['birthday', 'holiday', 'anniversary'],
    relationships: ['partner', 'parent'], buyUrl: 'https://example.com/g03',
  },
  // ── Cooking ─────────────────────────────────────────
  {
    id: 'g04', name: 'Cast Iron Skillet', price: 45, store: 'Target',
    description: 'A pre-seasoned 12-inch skillet that lasts for decades.',
    whyItFits: 'For home cooks · lasts forever',
    interests: ['cooking', 'home'], ages: ALL_AGES_ADULT, occasions: ANY_OCCASION,
    relationships: ['partner', 'parent', 'sibling', 'friend'], buyUrl: 'https://example.com/g04',
  },
  {
    id: 'g05', name: 'Hot Sauce Making Kit', price: 32, store: 'Etsy',
    description: 'Dried chilies, bottles, labels and recipes to make three custom hot sauces.',
    whyItFits: 'For spice fans who like a project',
    interests: ['cooking'], ages: ['20s', '30s-40s'], occasions: ['birthday', 'holiday', 'just-because'],
    relationships: ['sibling', 'friend', 'partner'], buyUrl: 'https://example.com/g05',
  },
  {
    id: 'g06', name: 'Pasta Making Class (Online)', price: 60, store: 'Etsy',
    description: 'A live two-hour video class with a chef, plus a shopping list sent ahead.',
    whyItFits: 'An experience, not more stuff',
    interests: ['cooking'], ages: ALL_AGES_ADULT, occasions: ['anniversary', 'birthday', 'just-because'],
    relationships: ['partner', 'parent'], buyUrl: 'https://example.com/g06',
  },
  // ── Gaming ──────────────────────────────────────────
  {
    id: 'g07', name: 'Retro Handheld Console', price: 79, store: 'Amazon',
    description: 'Pocket-sized console that plays classic-style games on a bright 3.5-inch screen.',
    whyItFits: 'For gamers who love the classics',
    interests: ['gaming', 'tech'], ages: ['teen', '20s', '30s-40s'], occasions: ['birthday', 'holiday', 'graduation'],
    relationships: ['sibling', 'friend', 'child', 'partner'], buyUrl: 'https://example.com/g07',
  },
  {
    id: 'g08', name: 'Co-op Board Game', price: 35, store: 'Target',
    description: 'Two to four players team up to beat the board. Rounds take about 45 minutes.',
    whyItFits: 'Great for game nights',
    interests: ['gaming'], ages: ['teen', '20s', '30s-40s', '50-plus'], occasions: ANY_OCCASION,
    relationships: ['sibling', 'friend', 'partner', 'parent', 'child'], buyUrl: 'https://example.com/g08',
  },
  {
    id: 'g09', name: 'RGB Gaming Mouse Pad', price: 22, store: 'Amazon',
    description: 'Extra-large desk mat with a soft light strip around the edge.',
    whyItFits: 'Desk upgrade under $25',
    interests: ['gaming', 'tech'], ages: ['teen', '20s'], occasions: ['birthday', 'holiday', 'just-because'],
    relationships: ['sibling', 'friend', 'child'], buyUrl: 'https://example.com/g09',
  },
  // ── Fitness ─────────────────────────────────────────
  {
    id: 'g10', name: 'Massage Gun', price: 99, store: 'Amazon',
    description: 'Quiet handheld massager with five heads and a three-hour battery.',
    whyItFits: 'For gym regulars · post-workout relief',
    interests: ['fitness'], ages: ALL_AGES_ADULT, occasions: ['birthday', 'holiday'],
    relationships: ['partner', 'sibling', 'friend', 'parent'], buyUrl: 'https://example.com/g10',
  },
  {
    id: 'g11', name: 'Insulated Water Bottle', price: 28, store: 'Target',
    description: 'Keeps drinks cold for 24 hours. Fits in car cup holders.',
    whyItFits: 'Useful every single day',
    interests: ['fitness', 'outdoors'], ages: ['teen', '20s', '30s-40s', '50-plus'], occasions: [...ANY_OCCASION, 'thank-you'],
    relationships: ['coworker', 'friend', 'sibling', 'child'], buyUrl: 'https://example.com/g11',
  },
  {
    id: 'g12', name: 'Yoga Mat and Strap Set', price: 48, store: 'Amazon',
    description: 'Thick non-slip mat with a carrying strap and a stretching band.',
    whyItFits: 'For yoga beginners and regulars',
    interests: ['fitness'], ages: ALL_AGES_ADULT, occasions: ANY_OCCASION,
    relationships: ['partner', 'parent', 'sibling', 'friend'], buyUrl: 'https://example.com/g12',
  },
  // ── Outdoors ────────────────────────────────────────
  {
    id: 'g13', name: 'Hammock with Tree Straps', price: 42, store: 'Amazon',
    description: 'Packs down to the size of a grapefruit and sets up in two minutes.',
    whyItFits: 'For hikers and campers',
    interests: ['outdoors', 'travel'], ages: ['teen', '20s', '30s-40s'], occasions: ['birthday', 'graduation', 'just-because'],
    relationships: ['sibling', 'friend', 'child', 'partner'], buyUrl: 'https://example.com/g13',
  },
  {
    id: 'g14', name: 'National Parks Scratch-Off Poster', price: 30, store: 'Etsy',
    description: 'Scratch off each park as you visit it. Comes with a tube for gifting.',
    whyItFits: 'For adventurers keeping score',
    interests: ['outdoors', 'travel', 'art'], ages: ALL_AGES_ADULT, occasions: ANY_OCCASION,
    relationships: ['partner', 'friend', 'sibling', 'parent'], buyUrl: 'https://example.com/g14',
  },
  {
    id: 'g15', name: 'Herb Garden Starter Kit', price: 26, store: 'Target',
    description: 'Seeds, pots and soil for basil, mint and cilantro on a windowsill.',
    whyItFits: 'For cooks with a sunny window',
    interests: ['outdoors', 'cooking', 'home'], ages: ALL_AGES_ADULT, occasions: [...ANY_OCCASION, 'thank-you'],
    relationships: ['parent', 'coworker', 'friend'], buyUrl: 'https://example.com/g15',
  },
  // ── Reading ─────────────────────────────────────────
  {
    id: 'g16', name: 'E-Reader', price: 139, store: 'Amazon',
    description: 'Glare-free screen, weeks of battery, holds thousands of books.',
    whyItFits: 'For big readers · a splurge pick',
    interests: ['reading', 'tech', 'travel'], ages: ['teen', '20s', '30s-40s', '50-plus'], occasions: ['birthday', 'holiday', 'graduation'],
    relationships: ['partner', 'parent', 'child'], buyUrl: 'https://example.com/g16',
  },
  {
    id: 'g17', name: 'Book Subscription (3 Months)', price: 55, store: 'Etsy',
    description: 'A hand-picked novel and a snack mailed each month for three months.',
    whyItFits: 'A gift that keeps arriving',
    interests: ['reading'], ages: ALL_AGES_ADULT, occasions: ['birthday', 'holiday', 'anniversary'],
    relationships: ['partner', 'parent', 'friend', 'sibling'], buyUrl: 'https://example.com/g17',
  },
  {
    id: 'g18', name: 'Clip-On Book Light', price: 15, store: 'Amazon',
    description: 'Warm light with three brightness levels. Charges over USB-C.',
    whyItFits: 'Stocking stuffer for readers',
    interests: ['reading'], ages: ['kid', 'teen', '20s', '30s-40s', '50-plus'], occasions: [...ANY_OCCASION, 'thank-you'],
    relationships: ['coworker', 'friend', 'child', 'sibling'], buyUrl: 'https://example.com/g18',
  },
  // ── Music ───────────────────────────────────────────
  {
    id: 'g19', name: 'Bluetooth Record Player', price: 89, store: 'Target',
    description: 'Plays vinyl with built-in speakers, or streams from your phone.',
    whyItFits: 'For music fans who love vinyl',
    interests: ['music', 'home'], ages: ['20s', '30s-40s', '50-plus'], occasions: ['birthday', 'holiday', 'anniversary'],
    relationships: ['partner', 'parent', 'sibling'], buyUrl: 'https://example.com/g19',
  },
  {
    id: 'g20', name: 'Ukulele Starter Pack', price: 49, store: 'Amazon',
    description: 'Ukulele, tuner, spare strings and a beginner songbook.',
    whyItFits: 'For someone who wants to learn an instrument',
    interests: ['music'], ages: ['kid', 'teen', '20s', '30s-40s'], occasions: ['birthday', 'holiday', 'just-because'],
    relationships: ['child', 'sibling', 'friend', 'partner'], buyUrl: 'https://example.com/g20',
  },
  // ── Tech ────────────────────────────────────────────
  {
    id: 'g21', name: 'Wireless Charging Stand', price: 34, store: 'Amazon',
    description: 'Charges a phone, earbuds and a watch at once from one plug.',
    whyItFits: 'Clears up the nightstand',
    interests: ['tech', 'home'], ages: ['20s', '30s-40s', '50-plus'], occasions: ANY_OCCASION,
    relationships: ['partner', 'parent', 'sibling', 'friend', 'coworker'], buyUrl: 'https://example.com/g21',
  },
  {
    id: 'g22', name: 'Item Tracker Tags (4-Pack)', price: 65, store: 'Amazon',
    description: 'Clip to keys, bags or luggage and find them from your phone.',
    whyItFits: 'For the person who loses their keys',
    interests: ['tech', 'travel'], ages: ALL_AGES_ADULT, occasions: ['birthday', 'holiday', 'graduation'],
    relationships: ['parent', 'partner', 'sibling'], buyUrl: 'https://example.com/g22',
  },
  {
    id: 'g23', name: 'Instant Print Camera', price: 75, store: 'Target',
    description: 'Shoots and prints credit-card-sized photos in seconds.',
    whyItFits: 'Fun for parties and trips',
    interests: ['tech', 'art', 'travel'], ages: ['teen', '20s'], occasions: ['birthday', 'graduation', 'holiday'],
    relationships: ['child', 'sibling', 'friend'], buyUrl: 'https://example.com/g23',
  },
  // ── Beauty ──────────────────────────────────────────
  {
    id: 'g24', name: 'Silk Pillowcase', price: 39, store: 'Amazon',
    description: 'Gentle on hair and skin. Machine washable.',
    whyItFits: 'Small luxury under $40',
    interests: ['beauty', 'home'], ages: ['teen', '20s', '30s-40s', '50-plus'], occasions: ANY_OCCASION,
    relationships: ['partner', 'parent', 'sibling', 'friend'], buyUrl: 'https://example.com/g24',
  },
  {
    id: 'g25', name: 'Spa Night Gift Box', price: 52, store: 'Etsy',
    description: 'Bath soak, face masks, a candle and a hand cream in a ready-to-give box.',
    whyItFits: 'For someone who needs a break',
    interests: ['beauty', 'home'], ages: ALL_AGES_ADULT, occasions: ['birthday', 'holiday', 'thank-you', 'anniversary'],
    relationships: ['parent', 'partner', 'friend', 'coworker'], buyUrl: 'https://example.com/g25',
  },
  // ── Home ────────────────────────────────────────────
  {
    id: 'g26', name: 'Weighted Blanket', price: 85, store: 'Target',
    description: 'A 15-pound blanket with a soft removable cover.',
    whyItFits: 'For cozy nights in',
    interests: ['home'], ages: ['teen', '20s', '30s-40s', '50-plus'], occasions: ['birthday', 'holiday'],
    relationships: ['partner', 'parent', 'sibling', 'child'], buyUrl: 'https://example.com/g26',
  },
  {
    id: 'g27', name: 'Custom Star Map Print', price: 45, store: 'Etsy',
    description: 'A framed print of the night sky on a date and place you choose.',
    whyItFits: 'Personal pick for an anniversary',
    interests: ['home', 'art'], ages: ALL_AGES_ADULT, occasions: ['anniversary', 'birthday'],
    relationships: ['partner'], buyUrl: 'https://example.com/g27',
  },
  // ── Art ─────────────────────────────────────────────
  {
    id: 'g28', name: 'Watercolor Starter Set', price: 29, store: 'Amazon',
    description: '24 paint colors, three brushes and a pad of thick watercolor paper.',
    whyItFits: 'For creative types · under $30',
    interests: ['art'], ages: ['kid', 'teen', '20s', '30s-40s', '50-plus'], occasions: ANY_OCCASION,
    relationships: ['child', 'friend', 'sibling', 'parent'], buyUrl: 'https://example.com/g28',
  },
  {
    id: 'g29', name: 'Build-Your-Own Robot Kit', price: 58, store: 'Amazon',
    description: 'Snap-together robot kids can program with a free tablet app.',
    whyItFits: 'For curious kids who like to build',
    interests: ['tech', 'art', 'gaming'], ages: ['kid', 'teen'], occasions: ['birthday', 'holiday'],
    relationships: ['child'], buyUrl: 'https://example.com/g29',
  },
  // ── Travel ──────────────────────────────────────────
  {
    id: 'g30', name: 'Leather Passport Wallet', price: 27, store: 'eBay',
    description: 'Holds a passport, boarding pass and cards. Can be engraved with initials.',
    whyItFits: 'For frequent flyers',
    interests: ['travel'], ages: ['20s', '30s-40s', '50-plus'], occasions: ['birthday', 'graduation', 'holiday', 'thank-you'],
    relationships: ['partner', 'friend', 'sibling', 'coworker', 'parent'], buyUrl: 'https://example.com/g30',
  },
]
