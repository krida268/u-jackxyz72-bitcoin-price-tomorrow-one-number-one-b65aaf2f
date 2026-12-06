import { mkdirSync as btcFadeMk, writeFileSync as btcFadeWr } from "node:fs";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const callText = "$43,287 at 00:00 UTC on 7 December 2026: a 1.1% fade because the $42,000 shelf held so cleanly dip-buyers stepped away, leaving thin Sunday covering stalled with no reclaim of Friday's $45,500 close into Asia's Monday open ahead of the ETF print and pre-Fed trim.";
btcFadeMk(outDir, { recursive: true });
btcFadeWr(`${outDir}/entry.txt`, callText);
