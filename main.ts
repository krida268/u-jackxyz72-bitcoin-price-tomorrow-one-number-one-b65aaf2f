import { mkdirSync as mkDirBtc, writeFileSync as wrFileBtc } from "node:fs";

const outDirBtc = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const callBtc =
  "$44,615 at 00:00 UTC on 7 December 2026: the $42,939 higher low after the $40,833 flush holds, so Sunday short-covering reclaims Friday's $45,500 midpoint into Asia's open, invalid only on a close below $42,900.";
mkDirBtc(outDirBtc, { recursive: true });
wrFileBtc(`${outDirBtc}/entry.txt`, callBtc + "\n", "utf8");
