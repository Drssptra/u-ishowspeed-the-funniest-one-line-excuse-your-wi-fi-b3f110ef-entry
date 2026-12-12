import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Title: Blinking SOS on Channel 6
const line =
  "Sorry, I wasn't buffering—I was blinking SOS while 39 devices and your neighbour's microwave mugged me on channel 6, and the smart fridge escaped with your bandwidth to stream soup videos.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${line.length}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("Entry must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
