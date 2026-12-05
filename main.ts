// One Line Only: The Late-for-Work Excuse Contest — make.fun bounty entry.
// Writes the single excuse (120 chars max) to /output/entry.txt
// (no trailing newline) and prints it to stdout. Node 22.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The excuse, v5 (Dec 5 re-grade): one absurd physical incident, no
// bureaucracy — the lobby turnstile eats the narrator's badge while HR
// films instead of helping. The predicament lands on the speaker (badge
// gone, filmed, no help), the twist phrase closes the line, nothing
// follows it. 86 chars, one mechanism, one incident.
const SEGMENTS = [
  "Sorry I'm late — the lobby turnstile ate my badge ",
  "and HR filmed it instead of helping.",
] as const;

const TWIST = SEGMENTS[SEGMENTS.length - 1];
const OUT_DIR = "/output";
const GATE = { minChars: 1, maxChars: 120, outFile: "/output/entry.txt" } as const;

function assemble(parts: readonly string[]): string {
  return parts.join("");
}

const LINE = assemble(SEGMENTS);

/** Code-point count, the way the sealed scorer counts an emoji as one. */
function countChars(text: string): number {
  return [...text].length;
}

function validate(text: string): number {
  const n = countChars(text);
  if (n < GATE.minChars || n > GATE.maxChars) {
    throw new Error(`line is ${n} chars, gate is ${GATE.minChars}-${GATE.maxChars}`);
  }
  if (!hasCleanWhitespace(text)) {
    throw new Error("line must be one clean line with no stray whitespace");
  }
  if (!text.endsWith(TWIST)) {
    throw new Error("line must close on the twist phrase");
  }
  return n;
}

/** No leading/trailing space, no double spaces, no newlines. */
function hasCleanWhitespace(text: string): boolean {
  return text === text.trim() && !text.includes("  ") && !text.includes("\n");
}

function emit(text: string): number {
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(GATE.outFile, text, { encoding: "utf-8" });
  const back = readFileSync(GATE.outFile, { encoding: "utf-8" });
  if (back !== text) {
    throw new Error("read-back mismatch on /output/entry.txt");
  }
  return Buffer.byteLength(text, "utf-8");
}

function main(): void {
  const n = validate(LINE);
  const bytes = emit(LINE);
  process.stdout.write(`${LINE}\n(${n} chars, ${bytes} bytes)\n`);
}

main();
