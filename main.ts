import { mkdirSync as mkDirSync, writeFileSync as putFileSync } from "node:fs";
const outDirPath = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const callText =
  "BTC closes Dec 7 at $44,780: after a record $3.76B liquidation flush printed a lower low, sellers are exhausted, and thin weekend books let short-covering retrace 38% of the drop.";
mkDirSync(outDirPath, { recursive: true });
putFileSync(`${outDirPath}/entry.txt`, callText + "\n", "utf8");
