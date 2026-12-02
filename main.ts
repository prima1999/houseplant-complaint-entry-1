import { mkdirSync, writeFileSync } from "node:fs";
const parts: string[] = [
  "You watered the fake plant twice.",
  "I, the real one,",
  "am now decorative dust.",
];
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", parts.join(" ") + "\n", "utf8");
