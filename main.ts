// Texts From Your Future Self — one funny text from your future self.
// The joke: politeness to chatbots pays off after the robot takeover —
// a fresh angle (not the obvious "still broke / still tired"), with a
// specific voice and a fast punchline inside the 200-character gate.
// Node 22, standard library only.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Hey, it's you from 2036. The robots took over and kept me as a pet because I always said please to chatbots. You're welcome. Now go water the plants.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read it back: a partial write or encoding slip must never reach the gate.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("entry.txt does not match the line");
console.log(`wrote ${outPath} (${LINE.length} characters)`);
