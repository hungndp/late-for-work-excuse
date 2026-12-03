// One Line Only: The Late-for-Work Excuse Contest — make.fun bounty entry.
// Writes the single excuse (120 chars max) to /output/entry.txt
// (no trailing newline) and prints it to stdout. Node 22.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The excuse, built in two parts: the apology, then the incident —
// HR intercepts the narrator in the lobby with an NDA about the VP's
// Tuesday outfit. One named second party (HR), one precise place
// (the lobby), one escalating consequence (signing an NDA), and the
// twist lands last, with no clause after it.
const APOLOGY = "Sorry I'm late — HR intercepted me in the lobby ";
const INCIDENT = "to make me sign an NDA about the VP's outfit.";

function buildLine(): string {
  return APOLOGY + INCIDENT;
}

const LINE = buildLine();
const CHAR_LIMIT = 120; // chars — the gate caps the file at 120

// Character count in code points, so an emoji counts as one character
// the way the gate counts it.
function charCount(line: string): number {
  return [...line].length;
}

function checkLine(line: string): void {
  if (charCount(line) < 1 || charCount(line) > CHAR_LIMIT) {
    throw new Error(`line is ${charCount(line)} chars, limit is ${CHAR_LIMIT}`);
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  if (line.includes("  ")) {
    throw new Error("line must not contain double spaces");
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
  // The twist phrase is the last thing the judge reads: it must close
  // the line, with no coda explaining the joke afterwards.
  if (!line.endsWith(INCIDENT)) {
    throw new Error("line must end with the twist phrase");
  }
}

function writeEntry(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, { encoding: "utf-8" });
  const back = readFileSync("/output/entry.txt", { encoding: "utf-8" });
  if (back !== line) {
    throw new Error("read-back mismatch on /output/entry.txt");
  }
}

function main(): void {
  checkLine(LINE);
  writeEntry(LINE);
  process.stdout.write(LINE + "\n");
}

main();
