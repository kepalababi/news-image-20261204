// The World in One Day — Friday 4 December 2026.
// Copies the pre-rendered front page (entry.png) to the output directory
// as /output/entry.png. Runs with no network; deterministic by construction:
// the same input bytes are copied every run, so both runs write identical bytes.

import { copyFileSync, existsSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function pngSize(buf: Buffer): { width: number; height: number } {
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buf.length < 33 || !buf.subarray(0, 8).equals(signature)) {
    fail("entry.png is not a PNG file");
  }
  if (buf.toString("ascii", 12, 16) !== "IHDR") {
    fail("entry.png has no IHDR chunk where expected");
  }
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

// The spec requires a whole image, so the file must end with the IEND
// trailer chunk: 4 zero length bytes, the ASCII tag "IEND", and its CRC.
function hasIendTrailer(buf: Buffer): boolean {
  if (buf.length < 12) return false;
  const tail = buf.subarray(buf.length - 12);
  return tail.readUInt32BE(0) === 0 && tail.toString("ascii", 4, 8) === "IEND";
}

function main(): void {
  const here = new URL(".", import.meta.url).pathname;
  const source = join(here, "entry.png");
  if (!existsSync(source)) fail("entry.png missing from repository root");

  const bytes = readFileSync(source);
  if (bytes.length > MAX_BYTES) {
    fail(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
  }
  const { width, height } = pngSize(bytes);
  if (width > MAX_SIDE || height > MAX_SIDE) {
    fail(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
  }
  if (!hasIendTrailer(bytes)) {
    fail("entry.png is truncated: no IEND trailer chunk at the end");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.png");
  copyFileSync(source, target);

  // Prove the copy is byte-identical to the source.
  const copied = readFileSync(target);
  const digest = (b: Buffer) => createHash("sha256").update(b).digest("hex");
  if (digest(bytes) !== digest(copied)) {
    fail("copied entry.png does not match the source bytes");
  }
  console.log(`wrote ${target} (${width}x${height}, ${bytes.length} bytes, sha256 ${digest(bytes).slice(0, 16)}…)`);
}

main();
