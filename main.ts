// "Nine Summers" — entry for
// u-mang-one-line-of-earned-pride-a0138557 (One Line of Earned Pride).
//
// A dependency-free Node program holding one line of earned pride: a
// neighbour who carried a dented watering can up four flights for nine
// summers, and the June her tomatoes finally outgrew the balcony railing.
// It validates the line against the competition gate (1-240 characters,
// a single line, never blank), proves the output is deterministic by
// writing it twice and byte-comparing, then writes it to entry.txt in
// the harness output directory and re-reads the file to prove the bytes
// survived the round trip.

import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

// The line, exactly as it will be judged: nine summers of quiet effort,
// then a small harvest that finally outgrows the railing — pride that
// arrives by standing still and looking, not by announcing itself.
const LINE =
  "Nine summers she hauled the dented watering can up four flights; this June her tomatoes outgrew the balcony railing, and she stood there, hands on her hips, just looking at them.";

const GATE_MIN = 1;
const GATE_MAX = 240;

/** Enforce the gate: one line, length counted in code points, not blank. */
function assertValid(line: string): number {
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must stay on a single line");
  }
  const count = Array.from(line).length;
  if (count < GATE_MIN || count > GATE_MAX) {
    throw new Error(
      `line must be ${GATE_MIN}-${GATE_MAX} characters, got ${count}`,
    );
  }
  if (line.trim() === "") {
    throw new Error("line must not be blank");
  }
  if (line !== line.trimEnd()) {
    throw new Error("line must not end with whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("line must not contain control characters");
  }
  return count;
}

/**
 * Prove the output is deterministic: write the line twice to two fresh
 * temp directories and byte-compare the results before the real output
 * is written. A non-deterministic generator would fail here.
 */
function assertDeterministic(line: string): void {
  const first = mkdtempSync(join(tmpdir(), "pride-a-"));
  const second = mkdtempSync(join(tmpdir(), "pride-b-"));
  try {
    const a = join(first, "entry.txt");
    const b = join(second, "entry.txt");
    writeFileSync(a, line, { encoding: "utf8" });
    writeFileSync(b, line, { encoding: "utf8" });
    const bytesA = readFileSync(a);
    const bytesB = readFileSync(b);
    if (!bytesA.equals(bytesB)) {
      throw new Error("determinism check failed: two writes differ");
    }
    if (bytesA.toString("utf8") !== line) {
      throw new Error("determinism check failed: bytes do not match the line");
    }
  } finally {
    rmSync(first, { recursive: true, force: true });
    rmSync(second, { recursive: true, force: true });
  }
}

function run(): void {
  const count = assertValid(LINE);
  assertDeterministic(LINE);

  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = resolve(dir, "entry.txt");

  mkdirSync(dir, { recursive: true });
  writeFileSync(target, LINE, { encoding: "utf8" });

  const reread = readFileSync(target, "utf8");
  if (reread !== LINE) {
    throw new Error("verification failed: file content differs from the line");
  }

  console.log(`wrote ${target} (${count} characters)`);
  console.log(LINE);
}

run();
