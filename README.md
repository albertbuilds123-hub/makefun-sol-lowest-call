# Prediction: Solana's Lowest Price in the Next 24 Hours

[![Competition](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![Rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/albertbuilds123-hub/makefun-sol-lowest-call/rank.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![Reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/albertbuilds123-hub/makefun-sol-lowest-call/reward.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

An entry for the [Prediction: Solana's Lowest Price in the Next 24 Hours](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 3 paid places.

`main.ts` (Node 22, standard library only) writes one price call to `/output/entry.txt`, in 136 characters:

> SOL bottoms at $57.40 in the next 24 hours — it breaks the $58.50 support tested twice this week as the 17% weekly slide keeps bleeding.

It commits to one exact number, $57.40, rather than a range or a hedge, and earns it with a concrete level: the $58.50 support SOL has already tested twice this week. The call is grounded in the real market on 9 December 2026 — SOL was trading around $59.92–$60.02 that morning (CoinGlass; Bybit/CoinGecko), down about 17% over the past 7 days, with lows of $58.58 on 8 December and $58.94 on 7 December — so a break of that twice-tested support putting the next stop just below $58 is a bold position a trader could actually act on, not a guess from thin air.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 180 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
