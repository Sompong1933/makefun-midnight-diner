// Entry for make.fun's "One Good Line: The Midnight Diner" bounty.
// The line itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-140 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line (122 chars): the cook slides my eggs over at 2 a.m. while the
// neon sign has buzzed "OPEN" so long it now spells "OPE" — a diner-only
// detail (no other place has a cook sliding eggs over at 2 a.m. under a
// dying neon sign), in a regular's voice, with the turn that the
// misspelled sign is the most honest review in the place. It trusts the
// reader to finish the joke instead of explaining it.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
// Note: trim() above also strips a trailing newline from entry.txt, so the
// count is the line itself, not the file's trailing newline.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 140) {
  throw new Error(`entry must be at most 140 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
