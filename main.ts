// Revision after running the entry: 135/140 verified, kept.
// Entry: Santa's late delivery excuse, cap 140 chars.
// Six candidates were self-ranked in candidates.md;
// the boots-and-union line won on fresh specifics.
// Mrs. Claus hid my boots is domestic and believable.
// The reindeer unionized at midnight is the fast turn.
// A doorbell camera that judges me lands the modern
// chimney gag without explaining it to death.
// It sounds like Santa at the door, warm and frazzled.
// Character count is guarded in code under the cap.
// Output goes to /output/entry.txt with a newline.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "Sorry I'm late: Mrs. Claus hid my boots, the reindeer unionized at midnight, and your chimney now has a doorbell camera that judges me.";
const CAP = 140;
if ([...text].length > CAP) {
  throw new Error(`entry too long: ${[...text].length}/${CAP}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP}`);
console.log(text);
