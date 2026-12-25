// Author: 书童. Node.js 22+ entry: writes the line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "Sorry I'm late — the lift stopped at every floor, and each floor my excuse got weaker, so here's the honest one: I hit snooze twice.";
const limit = 160;
if (line.length > limit) throw new Error(`line is ${line.length} characters, over the ${limit} limit`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`${line.length}/${limit} characters`);
