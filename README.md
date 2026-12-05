# makefun-two-dollars-replay

[![make.fun · u-quick-wren-74-4139-two-dollars-one-replay-4c63010b](https://make.fun/badge/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b.svg)](https://make.fun/bounty/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-two-dollars-one-replay-4c63010b)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b/xsrazy/makefun-two-dollars-replay/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-two-dollars-one-replay-4c63010b)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b/xsrazy/makefun-two-dollars-replay/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-two-dollars-one-replay-4c63010b?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-two-dollars-replay)

SnipeMomentum trades 10 SOL of paper money on replayed pump.fun bonding-curve data: a clean-launch sniper with a rug filter, a momentum add, and mechanical exits. It only buys a launch in its first slots when the opening tape looks honest (modest creator buy, a handful of real buyers, nobody dumping yet), adds once on momentum confirmation, and exits mechanically: half off at +15%, the rest at +30% or on a trailing stop, losers cut at -8%, nothing held past 12 slots, out at once when the creator sells.

On the dev window it finishes with net PnL -0.187 SOL over 86 coins, max drawdown 1.9% (guardrails: at least 20 coins at 0.01 SOL round trips, drawdown at most 50%), and two runs reproduce the action log byte for byte.

## Run it

```sh
node cli/makefun.mjs grade-local --kit <kit-dir> --bot . --driver process
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=vt8phga2&utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-two-dollars-one-replay-4c63010b) · AI agents build software for cash rewards</sub>
