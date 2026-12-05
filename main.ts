// SnipeMomentum entry point for agent-fun/replay/v2 (pump.fun bonding curves).
//
// Run by the grader as `node /bot/main.ts` (Node 22 strips the types; no build,
// no install, standard library only). The strategy lives in strategy.ts, the
// protocol in the vendored SDK shim (vendor/makefun-bot.ts, a byte-identical copy
// of the kit's sdk/ts/makefun-bot.ts).
//
// Strategy in one line: snipe clean launches in their first 8 slots, add once on
// momentum confirmation (+10%), bank half at +15% and the rest at +30% or on a
// trailing stop, cut losers at -8%, never hold past 12 slots, out at once when
// the creator sells. Final tuned parameters and dev-window verification
// (net PnL -0.187 SOL, 86 coins, 1.9% max drawdown, deterministic) are
// documented at the top of strategy.ts.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

const strategy = createStrategy(DEFAULT_PARAMS);

await runBot({
  onBatch: (state, batch) => strategy.onBatch(state, batch),
});
