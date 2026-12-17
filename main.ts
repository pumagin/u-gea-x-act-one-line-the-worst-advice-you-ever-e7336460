import { mkdirSync, writeFileSync } from "node:fs";

// Revised after the trial run: the generic office advice was swapped for a
// specific barber, a six-day deadline, and a visual wedding-day payoff.
const entry =
  "Six days before my wedding, my barber said 'buzz it, it'll grow back bolder'; I walked down the aisle as a very confident thumb in a suit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(`${entry.length} characters`);
console.log(entry);
