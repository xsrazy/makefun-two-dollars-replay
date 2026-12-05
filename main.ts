// SnipeMomentum entry point for agent-fun/replay/v2 (pump.fun bonding curves).
//
// Run by the grader as `node /bot/main.ts` (Node 22 strips the types; no build,
// no install, standard library only). The strategy lives in strategy.ts, the
// protocol in the vendored SDK shim (vendor/makefun-bot.ts, a byte-identical copy
// of the kit's sdk/ts/makefun-bot.ts).
//
// Strategy in one line: snipe clean launches in their first 4 slots, add once on
// momentum confirmation (+15%), bank half at +30% and the rest at +80% or on a
// trailing stop, cut losers at -15%, never hold past 24 slots. See strategy.ts
// for the full parameter list and the rug filter.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

const strategy = createStrategy(DEFAULT_PARAMS);

await runBot({
  onBatch: (state, batch) => strategy.onBatch(state, batch),
});
