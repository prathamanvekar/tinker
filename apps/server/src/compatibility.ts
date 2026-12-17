import { spawn, ChildProcess } from "node:child_process";
import { exampleDirectory } from "./paths.js";
import path from "node:path";
import { once } from "node:events";
import type { Cell } from "../../../packages/shared/src/index.js";

export async function check(
  checkout: string,
  pricing: string,
  signal?: AbortSignal,
  directory = exampleDirectory,
): Promise<Cell> {
  const children: ChildProcess[] = [];
  let logs = "";
  const start = Date.now();
  async function launch(role: string, version: string, url?: string) {
    const child = spawn(
      process.execPath,
      [path.join(directory, role + ".mjs"), version, ...(url ? [url] : [])],
      { stdio: ["ignore", "pipe", "pipe"] },
    );
    children.push(child);
    return new Promise<string>((resolve, reject) => {
      let buffer = "";
      const timer = setTimeout(
        () => reject(new Error("Service readiness timeout")),
        5000,
      );
      const abort = () => {
        clearTimeout(timer);
        reject(new Error("Cancelled"));
      };
      signal?.addEventListener("abort", abort, { once: true });
      child.stdout!.on("data", (d) => {
        buffer += d;
        logs = (logs + d).slice(-8000);
        const match = buffer.match(/READY (\d+)/);
        if (match) {
          clearTimeout(timer);
          signal?.removeEventListener("abort", abort);
          resolve("http://127.0.0.1:" + match[1]);
        }
      });
      child.stderr!.on("data", (d) => {
        logs = (logs + d).slice(-8000);
      });
      child.on("error", (e) => {
        clearTimeout(timer);
        reject(e);
      });
      child.on("exit", () => {
        clearTimeout(timer);
        reject(new Error("Service exited before readiness"));
      });
    });
  }
  let passed = false,
    detail = "";
  try {
    signal?.throwIfAborted();
    const provider = await launch("pricing", pricing);
    signal?.throwIfAborted();
    const consumer = await launch("checkout", checkout, provider);
    const response = await fetch(consumer + "/checkout", {
      signal: signal
        ? AbortSignal.any([signal, AbortSignal.timeout(5000)])
        : AbortSignal.timeout(5000),
    });
    const data = (await response.json()) as any;
    passed = response.ok && data.total === 25 && data.currency === "USD";
    detail = passed
      ? "GET /checkout → 200 · total 25 USD"
      : `HTTP ${response.status}: ${JSON.stringify(data)}`;
  } catch (e: any) {
    detail = e.message;
  } finally {
    await Promise.all(
      children.map(async (child) => {
        if (child.exitCode === null && child.signalCode === null) {
          const exited = once(child, "exit");
          child.kill();
          await exited;
        }
      }),
    );
  }
  return {
    checkout,
    pricing,
    passed,
    detail,
    logs,
    duration: Date.now() - start,
  };
}
