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
  lib/match.ts          Picks and orders gifts for a recipient
  components/Quiz.tsx   Recipient quiz (phase 2)
  components/Deck.tsx   Simple swipe deck
  components/GiftImage  Product photo, or a colored placeholder
  App.tsx               Switches between the quiz and the deck
  index.css             Styles and placeholder brand colors
```

Swiping uses [Framer Motion](https://motion.dev).

## Next

- ~~Phase 2: recipient quiz~~ done
- Phase 3: full swipe deck (stamps, undo, filtering by quiz answers)
- Phase 4: product detail sheet
- Phase 5: gift shortlist
