import { mkdirSync, writeFileSync } from "node:fs";

// One-line sales pitch for the worst pizza topping imaginable:
// airplane Wi-Fi — pricey, flaky, and it always quits at the exact
// moment the food shows up. Written verbatim to /output/entry.txt.
const LINE = "Try our new pizza topped with airplane Wi-Fi — $12 extra, two bars on a good day, and it cuts out the second your slice hits the table.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
