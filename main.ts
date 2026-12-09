import { mkdirSync, writeFileSync } from "node:fs";

// ETH near $1,432, 24h range $1,407-$1,467.20, down about 15% on the week.
// Catalyst: U.S. spot Ether ETF outflows, 15 sessions, $33.6m on Dec 7.
// Invalidation: reclaiming the exact 24h high proves the short call wrong.
const direction = "ETH falls tomorrow as U.S. spot Ether ETFs extend";
const catalyst = "a 15-session outflow streak that took $33.6m out on Dec 7;";
const level = "$1,467.20";
const invalidation = `a trade above ${level} proves me wrong.`;
const call = [direction, catalyst, invalidation].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call, "utf8");
console.log(call.length);
