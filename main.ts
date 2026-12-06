import { writeFileSync, mkdirSync } from "node:fs";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const callText =
  "BTC closes Dec 7 at $43,965: the $42,000 low has been tested three times without a daily close beneath it, and thin Sunday books let short-covering retrace half the $45,937-to-$42,000 leg before Monday sellers return.";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, callText + "\n", "utf8");