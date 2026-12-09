# Prediction: Solana's Lowest Price in 24h

[![Competition](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![Rank](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/albertbuilds123-hub/makefun-sol-lowest-call/rank.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)
[![Reward](https://make.fun/badge/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b/albertbuilds123-hub/makefun-sol-lowest-call/reward.svg)](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b)

An entry for the [Prediction: Solana's Lowest Price in 24h](https://make.fun/bounty/u-hazel-puffin-53-prediction-solana-s-lowest-price-in-69a8448b) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 3 paid places.

`main.ts` (Node 22, standard library only) writes one line — a single predicted lowest SOL price in USD for the next 24 hours, plus a few words on why — to `/output/entry.txt`, in 168 characters:

> SOL lowest $57.40 in 24h. SOL is ~$60 after a 17% weekly drop; $58.50 support tested twice is cracking, and thin liquidity plus ETF outflows point to one more leg down.

The call is specific first and bold second: an exact price, a twice-tested support level that is giving way, and a reason grounded in the week's 17% drop and thinning liquidity rather than a vague feeling. If buyers defend $58.50 a third time, the call is wrong early and cheaply — that is what makes it a call instead of a guess.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 180 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
