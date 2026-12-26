import { type ChildProcess, spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { fileURLToPath } from "node:url";

const workspaceRoot = fileURLToPath(new URL("../../..", import.meta.url));

/** `stock`: Nuxt UI as shipped. `config`: the skin's app config. `skin`: that and its theme CSS. */
export const skinModes = ["stock", "config", "skin"] as const;
export type SkinMode = (typeof skinModes)[number];

export interface AppServer {
  url: string;
  stop: () => void;
}

export async function startReferenceApp(): Promise<AppServer> {
  const cwd = `${workspaceRoot}apps/shadcn`;
  await run("vp", ["build"], cwd);
  const port = await findFreePort();
  return serve("vp", ["preview", "--port", String(port), "--strictPort"], cwd, port);
}

export async function startSkinnedApp(mode: SkinMode): Promise<AppServer> {
  const cwd = `${workspaceRoot}apps/nuxt-ui`;
  await run("vp", ["exec", "nuxt", "build"], cwd, { SKIN_MODE: mode });
  const port = await findFreePort();
  return serve("node", [`.output/${mode}/server/index.mjs`], cwd, port, {
    PORT: String(port),
    HOST: "localhost",
  });
}

async function run(command: string, args: string[], cwd: string, env = {}) {
  const child = spawn(command, args, { cwd, env: { ...process.env, ...env } });
  let output = "";
  child.stdout.on("data", (chunk) => (output += chunk));
  child.stderr.on("data", (chunk) => (output += chunk));
  const [code] = await once(child, "exit");
  if (code !== 0) throw new Error(`${command} ${args.join(" ")} failed in ${cwd}\n${output}`);
}

async function serve(command: string, args: string[], cwd: string, port: number, env = {}) {
  let stopped = false;
  let child: ChildProcess;
  const start = () => {
    // Its own process group, so stopping it also stops the server the wrapper started.
    child = spawn(command, args, {
      cwd,
      env: { ...process.env, ...env },
      stdio: "ignore",
      detached: true,
    });
    // Under heavy load Node sometimes ends a server on a refused socket option.
    child.once("exit", () => {
      if (!stopped) start();
    });
  };
  const stop = () => {
    stopped = true;
    if (child.exitCode !== null || child.pid === undefined) return;
    try {
      process.kill(-child.pid);
    } catch {
      // Already gone.
    }
  };
  process.once("exit", stop);
  start();
  const url = `http://localhost:${port}`;
  await waitUntilReady(url);
  return { url, stop };
}

export async function waitUntilReady(url: string) {
  const deadline = Date.now() + 30_000;
  while (Date.now() < deadline) {
    try {
      await fetch(url);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  throw new Error(`${url} did not answer`);
}

async function findFreePort(): Promise<number> {
  const probe = createServer().listen(0);
  await once(probe, "listening");
  const { port } = probe.address() as { port: number };
  probe.close();
  return port;
}
