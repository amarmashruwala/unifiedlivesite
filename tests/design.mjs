import { spawnSync } from "node:child_process";
import { homedir } from "node:os";
const result = spawnSync(
  process.execPath,
  [
    homedir() + "/.codex/skills/taste-skill/scripts/inspect.mjs",
    process.env.TEST_URL,
    "--out",
    ".taste-skill/after",
  ],
  { encoding: "utf8" },
);
console.log(
  result.stdout.slice(0, 600),
  result.stdout.slice(-150),
  result.stderr.slice(-300),
);
