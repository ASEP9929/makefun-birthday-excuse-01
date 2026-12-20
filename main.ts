import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "I didn't forget your birthday, I remembered it confidently on the wrong day — card bought, speech rehearsed, cake nowhere to be found.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
