import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Our new pizza is topped with airplane Wi-Fi — $12, barely works, and it cuts out the second your slice arrives.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
