// fridge-light-01 — one line spoken by the fridge light at 3 a.m.
// Deterministic: same line every run. Node stdlib only, no network.
// No chmod: the grader may not own /output, chmod would throw EPERM.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Fridge light: 3 a.m., you ate your roommate's last pork dumpling whispering 'rent includes snacks' — at breakfast blame his girlfriend; she left in March.";

function main(): void {
  // Gate: UTF-8 text, 1-160 characters, not only whitespace, single line.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 160 || LINE.trim().length === 0) {
    throw new Error(`line fails gate: ${chars} chars`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }
  // The brief's four beats, guarded so a careless edit cannot drop one:
  // the light speaking, the named leftover, the mumbled excuse, the blame.
  for (const beat of ["Fridge light", "pork dumpling", "rent includes snacks", "blame his girlfriend"]) {
    if (!LINE.includes(beat)) {
      throw new Error(`line is missing its beat: ${beat}`);
    }
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
}

main();
