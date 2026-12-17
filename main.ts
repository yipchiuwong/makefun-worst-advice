import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const entry = "'Fake it till you make it' got me hired; six months later I was still Googling my own job title in the bathroom.";
writeFileSync(out + "/entry.txt", entry + "\n");
