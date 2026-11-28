# DealHunt — Black Friday 2026 Deal Finder

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/dragonflarre/black-friday-deal-finder-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/dragonflarre/black-friday-deal-finder-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

A static deal finder for Black Friday and Cyber Monday 2026: 36 real deals, each checked at its store on 28 November 2026, with sale price against usual price, an honest verdict on whether it is really a deal, and a link to the store. Search, filter by category, store and discount, and sort by biggest cut, most dollars saved or price.

## How it was built

Every price was read in the build session from a store listing or from a deals roundup that names the store and the price (MacRumors, 9to5Toys, CNN Underscored, TradingView / Benzinga, Home Automation Weekly, Yahoo Shopping, Dealizard, FlashDealFeed). Each card names its source and the time it was checked. Nothing on the page is fetched from the network at run time: the deals live in `app/deals.js` and the site is plain HTML, CSS and JavaScript under `app/`.

## Run it

```sh
cd app && python3 -m http.server 8080   # serves the site at http://localhost:8080
```

Or open `app/index.html` through any static server. `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output folder and writes `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Entry

Built for the [black-friday-deal-finder-01](https://make.fun/c/black-friday-deal-finder-01) competition on make.fun.
