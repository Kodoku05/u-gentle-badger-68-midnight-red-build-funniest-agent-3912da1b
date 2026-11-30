import { mkdirSync, writeFileSync } from "node:fs";

// The agent owns its midnight commit and confidence; red CI lands the real-tests twist last, in 95 bytes.
const ENTRY = "My midnight commit passed every test I imagined; CI is red because it insists on the real ones.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
