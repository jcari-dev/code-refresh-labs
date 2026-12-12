import type { PyodideAPI } from "pyodide";
import type { Files, RawRun, Test } from "./types.ts";

/**
 * Writes the files to a scratch folder, imports `main`, then calls `fn` once per test.
 * Inputs travel as JSON strings, so test data never becomes Python source.
 */
const HARNESS = `
import contextlib, importlib, io, json, math, os, shutil, sys, traceback

_DIR = "/tmp/crl"

def _where(e):
    frames = [f for f in traceback.extract_tb(e.__traceback__) if f.filename.startswith(_DIR)]
    if not frames:
        return ""
    f = frames[-1]
    return f" ({os.path.basename(f.filename)}, line {f.lineno})"

def _error(e):
    return f"{type(e).__name__}: {e}{_where(e)}"

def _finite(value):
    # JSON has no inf or nan, and the page cannot read them, so they travel as their repr.
    if isinstance(value, float) and not math.isfinite(value):
        return repr(value)
    if isinstance(value, list):
        return [_finite(v) for v in value]
    if isinstance(value, dict):
        return {k: _finite(v) for k, v in value.items()}
    return value

def _json(value):
    return _finite(json.loads(json.dumps(value, default=repr)))

def crl_run(files_json, fn, tests_json):
    files = json.loads(files_json)
    shutil.rmtree(_DIR, ignore_errors=True)
    os.makedirs(_DIR)
    for name, code in files.items():
        with open(os.path.join(_DIR, name), "w") as f:
            f.write(code)
        sys.modules.pop(name.rsplit(".", 1)[0], None)
    if _DIR not in sys.path:
        sys.path.insert(0, _DIR)
    importlib.invalidate_caches()
    out = io.StringIO()
    report = {"results": []}
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(out):
        try:
            main = importlib.import_module("main")
            if fn:
                target = getattr(main, fn, None)
                if not callable(target):
                    raise NameError(f"No function named {fn} was found.")
                for test in json.loads(tests_json):
                    try:
                        report["results"].append({"got": _json(target(*test["args"]))})
                    except BaseException as e:
                        report["results"].append({"error": _error(e)})
        except BaseException as e:
            report["error"] = _error(e)
    report["logs"] = out.getvalue().rstrip("\\n")
    return json.dumps(report)
`;

const ready = new WeakSet<PyodideAPI>();

export function runPy(py: PyodideAPI, files: Files, tests: Test[], fn?: string): RawRun {
  if (!ready.has(py)) {
    py.runPython(HARNESS);
    ready.add(py);
  }
  const run = py.globals.get("crl_run");
  try {
    return JSON.parse(run(JSON.stringify(files), fn ?? null, JSON.stringify(tests))) as RawRun;
  } finally {
    run.destroy();
  }
}
