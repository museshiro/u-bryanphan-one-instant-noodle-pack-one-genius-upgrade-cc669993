// One Instant Noodle Pack, One Genius Upgrade
// Writes the single best real-world upgrade for a packet of instant
// noodles to /output/entry.txt. Deterministic: the same sentence every run.
// The gate requires 1-180 characters, so the program refuses to write
// anything outside that range instead of failing silently.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Fry a spoonful of chilli crisp in shimmering oil just until it crackles, then pour it over the noodles \u2014 the broth turns scarlet, smoky, and tastes like a night-market stall.";

// 174 characters: safely inside the 1-180 gate, no trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 180 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-180 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
