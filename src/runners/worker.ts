/// <reference lib="webworker" />
import { grade } from "./grade.ts";
import { runJs } from "./js.ts";
import { runPy } from "./py.ts";
import { runSql } from "./sql.ts";
import type { PyodideAPI } from "pyodide";
import type { SqlJsStatic } from "sql.js";
import type { RawRun, RunRequest } from "./types.ts";

// Keep in step with the pyodide version in package.json, which the challenge check uses.
const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v314.0.8/full/";

let python: Promise<PyodideAPI> | undefined;
let sql: Promise<SqlJsStatic> | undefined;

function loadPython() {
  python ??= import(/* @vite-ignore */ `${PYODIDE}pyodide.mjs`).then(
    (m: typeof import("pyodide")) => m.loadPyodide({ indexURL: PYODIDE }),
  );
  return python;
}

function loadSql() {
  sql ??= Promise.all([import("sql.js"), import("sql.js/dist/sql-wasm.wasm?url")]).then(([m, wasm]) =>
    m.default({ locateFile: () => wasm.default }),
  );
  return sql;
}

async function execute(req: RunRequest): Promise<RawRun> {
  switch (req.lang) {
    case "python":
      return runPy(await loadPython(), req.files, req.tests, req.fn);
    case "sql":
      return runSql(await loadSql(), req.files);
    default:
      return runJs(req.lang, req.files, req.tests, req.fn);
  }
}

self.onmessage = async (e: MessageEvent<{ warm: RunRequest["lang"] } | RunRequest>) => {
  try {
    if ("warm" in e.data) {
      if (e.data.warm === "python") await loadPython();
      if (e.data.warm === "sql") await loadSql();
      // Loaded here so the download never counts against the run's time limit.
      if (e.data.warm === "typescript") await import("sucrase");
      self.postMessage("ready");
    } else {
      self.postMessage(grade(e.data.tests, await execute(e.data)));
    }
  } catch (err) {
    // Usually a runtime that failed to download; the page reports it and starts a fresh worker next time.
    self.postMessage({ crash: err instanceof Error ? err.message : String(err) });
  }
};
