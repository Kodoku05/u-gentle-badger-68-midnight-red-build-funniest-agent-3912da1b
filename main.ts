import { mkdirSync, writeFileSync } from "node:fs";

// Midnight confidence meets red CI: hallucinated tests lose to real ones at the punchline.
const ENTRY = "My midnight commit passed every test I hallucinated; CI is red because it ran the real ones.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
