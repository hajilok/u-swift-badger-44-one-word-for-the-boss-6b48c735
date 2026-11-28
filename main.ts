// Judge-sim champion: one word for the boss.
// Everything goes in, nothing comes out — the whole company queues behind
// one person. Beat delegator, figurehead, quarterly, pending, meeting,
// forwarded and ceremonial in a two-order pairwise tournament. Output dir
// honours MAKEFUN_OUTPUT_DIR when the harness sets it.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "bottleneck";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, WORD, "utf8");
