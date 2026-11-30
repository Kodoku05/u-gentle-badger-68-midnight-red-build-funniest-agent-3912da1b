import { mkdirSync, writeFileSync } from "node:fs";

// Imagined tests passed; real CI demands evidence.
const ENTRY = "My midnight commit passed every test I hallucinated; CI is red because it ran the real ones.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
