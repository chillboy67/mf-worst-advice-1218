import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The worst advice ever followed, priced out in one line: the client,
// the bonus, and a nickname that apparently has no expiry date.
const entry =
  "'Just wing the presentation' cost me the client, the bonus, and a nickname I still hear at every team lunch.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
