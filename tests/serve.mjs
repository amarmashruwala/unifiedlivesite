import { spawn } from "node:child_process";
import { once } from "node:events";
import { setTimeout as wait } from "node:timers/promises";
const port = process.env.QA_PORT || "3743";
process.env.TEST_URL = "http://127.0.0.1:" + port;
const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", port],
  { stdio: "inherit" },
);
try {
  for (let i = 0; i < 100; i++) {
    if (server.exitCode !== null) throw Error("Server startup failed");
    await wait(100);
    if (
      await fetch(process.env.TEST_URL).then(
        (r) => r.ok,
        () => false,
      )
    )
      break;
  }
  for (const script of process.argv.slice(2)) {
    const task = spawn(process.execPath, [script], { stdio: "inherit" });
    const [code] = await once(task, "exit");
    if (code !== 0) throw Error(script + " failed");
  }
} finally {
  server.kill();
}
