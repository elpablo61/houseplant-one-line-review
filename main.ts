import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Three repottings, one move, and a 2 a.m. watering by a man in socks who apologizes to my leaves, then forgets me for a week. Four stars, mostly for the drama.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
