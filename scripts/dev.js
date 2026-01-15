/* global require, __dirname, process, console */
/* eslint-disable @typescript-eslint/no-require-imports */
const { spawn } = require("child_process");
const { config } = require("dotenv");
const path = require("path");

// Load .env.local
config({ path: path.resolve(__dirname, "../.env.local") });

const port = process.env.PORT || "3000";
const command = process.argv[2] || "dev";

const args = command === "dev"
  ? ["dev", "-p", port]
  : ["start", "-p", port];

console.log(`Starting Next.js ${command} on port ${port}...`);

const child = spawn("npx", ["next", ...args], {
  stdio: "inherit",
  shell: true,
});

child.on("close", (code) => {
  process.exit(code);
});
