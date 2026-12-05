// One Line to Your Past Self Before That Trade
// Writes one deterministic warning line to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (default /output). No clock, no randomness, no network, no secrets.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: "2:14 a.m. Tuesday — Dave's Discord tip, MOONPEPE, $4,200"
// Triple anchor: 2:14 a.m. Tuesday (concrete time) + $4,200 / MOONPEPE
// (specific digit + named coin) + Dave's Discord (named person).
// Two beats — ape the rent money on Dave's "last chance" scream, the
// candle is a March screenshot — with the twist in the last clause: Dave,
// the one screaming "last chance", sold his own bag an hour ago.
// 201 chars, 36 words.
const ENTRY =
  "Past me, 2:14 a.m. Tuesday: don't ape $4,200 of rent money into MOONPEPE because Dave's Discord screamed 'last chance' — that green candle is a screenshot from March, and Dave sold his bag an hour ago.";

function main(): void {
  // Count Unicode code points, as the gate counts characters.
  const charCount = [...ENTRY].length;
  if (charCount < 1 || charCount > 280) {
    console.error(`entry must be 1-280 characters, got ${charCount}`);
    process.exit(1);
  }
  if (ENTRY.trim().length === 0) {
    console.error("entry must not be only whitespace");
    process.exit(1);
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    console.error("entry must be a single line");
    process.exit(1);
  }
  if (ENTRY !== ENTRY.trim()) {
    console.error("entry must not have leading or trailing whitespace");
    process.exit(1);
  }
  // Triple-anchor guard: the entry must keep its concrete time, its
  // specific dollar figure, and its named tipster — drop one and the
  // line turns into generic advice.
  if (!ENTRY.includes("2:14") || !ENTRY.includes("$4,200") || !ENTRY.includes("Dave")) {
    console.error("entry lost a triple-anchor element (time, amount, or name)");
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Re-read what landed on disk and confirm it is byte-identical to ENTRY:
  // a deterministic program must reproduce its own output exactly.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== ENTRY) {
    console.error("entry.txt on disk does not match the entry");
    process.exit(1);
  }
  const wordCount = ENTRY.split(/\s+/).filter(Boolean).length;
  console.log(`wrote ${charCount} characters (${wordCount} words) to ${outPath}`);
}

main();
