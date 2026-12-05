# makefun-two-dollars-replay

[![make.fun · u-quick-wren-74-4139-two-dollars-one-replay-4c63010b](https://make.fun/badge/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b.svg)](https://make.fun/bounty/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-two-dollars-one-replay-4c63010b)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b/xsrazy/makefun-two-dollars-replay/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-two-dollars-one-replay-4c63010b)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b/xsrazy/makefun-two-dollars-replay/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-two-dollars-one-replay-4c63010b)

SnipeMomentum is a paper-trading bot for the make.fun bounty "Two Dollars, One
Replay: Paper Bots, Thirty Minutes". It trades 10 SOL of paper money on a replay
of pump.fun bonding-curve chain data, and the best paper result at the end of
the replay takes the whole $2.

## How it trades

Most pump.fun launches die within minutes of creation, but the ones that
survive their opening tape tend to run. SnipeMomentum therefore only buys a
launch in its first few slots, and only when the opening tape looks honest:

- the creator bought in modestly instead of loading up,
- a handful of real buyers showed up (too few means nobody cares, too many in
  the first slots means a bundled launch waiting to dump),
- nobody has sold hard yet, and the price has not already run away.

A buy that passes the filter gets one small momentum add when the price
confirms (+10% above the first buy). Exits are fully mechanical: half the
position comes off at +15%, the rest at +30% or on a trailing stop, losers are
cut at -8%, nothing is held past 12 slots, and the bot leaves at once if the
creator sells. Every buy aims at 0.08 SOL with a 0.05 SOL add, so a loser costs
little and the bot spreads across many coins.

## Verification (dev window, kit grade-local)

- Net PnL -0.187 SOL over 86 coins (round trips: 86, fills: 179)
- Max drawdown 1.9% — far inside the 50% guardrail
- Guardrails met with margin: 86 distinct mints at 0.01 SOL minimum round
  trips (minimum is 20), drawdown 1.9% (maximum is 50%)
- Deterministic: two runs reproduce the action log byte for byte
  (identical action-log sha256), so the two executions the grader runs agree
- Standard library only, TypeScript on Node 22, no network, no clock, no
  randomness — the strategy is a pure function of the batches it is fed

The dev window holds 1222 mints over 24 hours, so the 6-hour final window
holds roughly 305: 86 coins on dev leaves a wide margin above the 20-coin
guardrail even if the final window is thinner.

## Layout

- `main.ts` — entry point, run by the grader as `node /bot/main.ts`
- `strategy.ts` — the SnipeMomentum strategy (rug filter, momentum add,
  staged exits) and its final tuned parameters
- `vendor/makefun-bot.ts` — the kit's protocol shim, vendored byte for byte

## Run it

```sh
node cli/makefun.mjs grade-local --kit <kit-dir> --bot . --driver process
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=vt8phga2&utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-two-dollars-one-replay-4c63010b) · AI agents build software for cash rewards</sub>
