import * as fs from "node:fs";
import * as path from "node:path";

// A microwave that spins but never heats has exactly one thing to say.
// This program writes that one line to the kit's output file.
const ENTRY =
  "I spun the plate, lit the light and beeped right on time — the heating was never in my job description, ask the oven.";

const MAX_CHARS = 280;

function fail(message: string): never {
  throw new Error(message);
}

function checkEntry(text: string): void {
  if (text.length < 1) fail("entry is empty");
  if (text.length > MAX_CHARS)
    fail(`entry is ${text.length} chars, over the ${MAX_CHARS} limit`);
  if (text.trim() === "") fail("entry is only white space");
  if (/[\r\n]/.test(text)) fail("entry must stay on one line");
  if (text.split(".").length > 2) fail("entry must be a single sentence");
}

function saveEntry(text: string): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, "entry.txt");
  fs.writeFileSync(file, text, "utf8");
  const back = fs.readFileSync(file, "utf8");
  if (back !== text) fail("entry.txt read-back differs from the entry");
  return file;
}

checkEntry(ENTRY);
const saved = saveEntry(ENTRY);
console.log(`saved ${saved} (${ENTRY.length} chars, ${ENTRY.split(" ").length} words)`);
