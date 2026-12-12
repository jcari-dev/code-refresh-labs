import { LANG_LABEL } from "./format.ts";
import type { Lang, RunRequest, RunResult } from "../runners/types.ts";

const TIME_LIMIT_MS = 5000;

/** One worker per language, so a stuck loop only costs that language a restart. */
const workers = new Map<Lang, { worker: Worker; ready: Promise<unknown> }>();

/** Runs in one language wait their turn here, so two never share a worker at once. */
const queues = new Map<Lang, Promise<unknown>>();

function ask<T>(worker: Worker, message: unknown): Promise<T> {
  return new Promise((resolve, reject) => {
    worker.onmessage = (e) => (e.data?.crash ? reject(new Error(e.data.crash)) : resolve(e.data as T));
    worker.onerror = (e) => reject(new Error(e.message));
    worker.postMessage(message);
  });
}

function stop(lang: Lang, worker: Worker) {
  worker.terminate();
  if (workers.get(lang)?.worker === worker) workers.delete(lang);
}

const failed = (error: string): RunResult => ({ cases: [], logs: "", error });

/** Starts the language's runtime in the background, so the first run is quick. */
export function warm(lang: Lang) {
  let entry = workers.get(lang);
  if (!entry) {
    const worker = new Worker(new URL("../runners/worker.ts", import.meta.url), { type: "module" });
    const ready = ask(worker, { warm: lang });
    // A failed start is reported by the next run; nobody may be waiting for it yet.
    ready.catch(() => undefined);
    entry = { worker, ready };
    workers.set(lang, entry);
  }
  return entry;
}

/** Never rejects: every failure comes back as a result with an error, so the page can always recover. */
async function runNow(req: RunRequest): Promise<RunResult> {
  // The worker is looked up when the run starts, because the run before it may have stopped the old one.
  const { worker, ready } = warm(req.lang);
  try {
    await ready;
  } catch (e) {
    // Stopping the worker means the next run starts a fresh one and downloads the runtime again.
    stop(req.lang, worker);
    return failed(`Couldn't load ${LANG_LABEL[req.lang]}. Check the connection, then press Run to try again. (${(e as Error).message})`);
  }
  let timer = 0;
  const timeout = new Promise<RunResult>((resolve) => {
    timer = window.setTimeout(() => {
      stop(req.lang, worker);
      resolve(failed(`Stopped after ${TIME_LIMIT_MS / 1000} seconds. Is there a loop that never ends?`));
    }, TIME_LIMIT_MS);
  });
  try {
    return await Promise.race([ask<RunResult>(worker, req), timeout]);
  } catch (e) {
    stop(req.lang, worker);
    return failed(`Something went wrong running the code: ${(e as Error).message}`);
  } finally {
    clearTimeout(timer);
    // JavaScript code can change built-ins like Array.prototype, so each run gets a clean worker.
    if (req.lang === "javascript" || req.lang === "typescript") stop(req.lang, worker);
  }
}

export function run(req: RunRequest): Promise<RunResult> {
  const job = (queues.get(req.lang) ?? Promise.resolve()).then(() => runNow(req));
  queues.set(req.lang, job);
  return job;
}
