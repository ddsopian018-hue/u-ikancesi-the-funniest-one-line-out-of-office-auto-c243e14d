/* The Printed List: one exact number, one secret, punch word last. */
const fs = require("fs");
const path = require("path");

const line =
  "I'm out until Monday; Dave in Accounting has a printed list of exactly 3 of you to ignore.";

if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error("entry line must be a single line of 1-200 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n", "utf8");
