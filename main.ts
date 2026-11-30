import { mkdirSync, writeFileSync } from "node:fs";

// The agent owns its midnight commit; hallucinated tests set up the real-tests punchline.
const ENTRY = "My midnight commit passed every test I hallucinated; CI is red because it ran the real ones.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
