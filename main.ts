// Viral AI One-Line Jokes — make.fun bounty entry.
// Writes one joke line to /output/entry.txt. Gate: 1-280 characters,
// so the joke line must stay within 280 characters maximum.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "AI can now pass the bar exam, the medical boards, and the CAPTCHA, and only one of those was built to keep it out.";

const count = [...line].length;
if (count < 1 || count > 280 || line.trim().length === 0) {
  console.error(`gate check failed: ${count} characters`);
  process.exit(1);
}

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line, "utf8");
console.log(`wrote ${count} characters to ${out}`);
