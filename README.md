# SwipeShop

A gift finder you swipe through. Take a short quiz about who you're shopping for, then swipe right on gift ideas to shortlist them.

This is the demo build. All products are made up and the buy links go to example.com.

## Run it

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev
```

Open the link it prints (usually http://localhost:5173). To try it on your phone, run `npm run dev -- --host` and open the "Network" address on a phone on the same Wi-Fi.

## What's here

```
src/
  types.ts              Product, Recipient and Swipe data shapes
  data/gifts.ts         30 sample gifts
  data/options.ts       Labels for quiz answers (interests, occasions, ages, budgets…)
  lib/price.ts          Price bands, budget checks, price formatting
  lib/match.ts          Picks gifts for a recipient and re-ranks them as you swipe
  components/Quiz.tsx   Recipient quiz (phase 2)
  components/Deck.tsx   Swipe deck: buttons, undo, keyboard, end screen (phase 3)
  components/SwipeCard  One draggable card with LIKE / NOPE / THE ONE stamps
  components/Shortlist  Sheet listing the gifts you liked
  components/ProductDetail  Detail sheet: description, why it suits them, Buy (phase 4)
  components/GiftImage  Product photo, or a colored placeholder
  App.tsx               Switches screens and keeps every swipe
  index.css             Styles and placeholder brand colors
```

Swiping uses [Framer Motion](https://motion.dev).

### Controls

| Action | Swipe | Button | Key |
| --- | --- | --- | --- |
| Shortlist | right | ♥ | → |
| Pass | left | ✕ | ← |
| This is the one | up | ★ | ↑ |
| Undo | | ↺ | Z or Backspace |
| Details | tap the card | i | Enter or I |

## Next

- ~~Phase 2: recipient quiz~~ done
- ~~Phase 3: full swipe deck~~ done
- ~~Phase 4: product detail sheet~~ done
- Phase 5: gift shortlist
