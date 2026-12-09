// The Funniest Thing Your Phone Would Say
// make.fun bounty entry: a program that writes one line to /output/entry.txt.
//
// The line itself is the entry, so the program holds it as a fixed string
// and writes it out byte for byte on every run. Nothing is random, nothing
// is read from the network, and two runs produce identical output.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I am at 4% battery with 37 tabs open, and you are asking me why nothing works? Charge me first, then we talk.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
