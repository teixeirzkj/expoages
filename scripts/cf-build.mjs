// Build para a Cloudflare (OpenNext) com CF_BUILD=1, que desliga cacheComponents no next.config.ts.
import { spawnSync } from "node:child_process";

const args = process.argv.slice(2); // ex.: ["deploy"] ou ["preview"]
const run = (cmd) => {
  const r = spawnSync(cmd, { stdio: "inherit", shell: true, env: { ...process.env, CF_BUILD: "1" } });
  if (r.status !== 0) process.exit(r.status ?? 1);
};
run("npx opennextjs-cloudflare build");
if (args[0]) run(`npx opennextjs-cloudflare ${args[0]}`);
