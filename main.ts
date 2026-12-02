import { mkdirSync, writeFileSync } from "node:fs";

// One changelog line: the 3 a.m. wake-up "fix" makes the bug worse.
// A flat, factual release-note voice, a concrete moment (3 a.m.), and the
// punch lands last: the "fix" replays every embarrassing thing you have
// ever said, so the patch is worse than the bug it claims to fix.
const LINE =
  "v2.4.1 — Fixed the 3 a.m. wake-up bug. It now wakes you at 3 a.m. with a full replay of every embarrassing thing you have ever said.";

if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`Entry must be 1-160 non-blank characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
console.log(LINE);
console.log(`Wrote /output/entry.txt (${LINE.length} characters)`);
