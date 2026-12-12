import type { Json, RawRun, RunResult, Test } from "./types.ts";

export function camelCase(snake: string): string {
  return snake.replace(/_([a-z0-9])/g, (_, c: string) => c.toUpperCase());
}

/** Round-trips a value through JSON so every runner reports plain data. */
export function toJson(value: unknown): Json {
  if (value === undefined) return null;
  return JSON.parse(JSON.stringify(value)) as Json;
}

function equal(a: Json, b: Json): boolean {
  if (a === b) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((x, i) => equal(x, b[i]));
  }
  if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every((k) => k in b && equal(a[k], b[k]));
  }
  return false;
}

export function grade(tests: Test[], raw: RawRun): RunResult {
  const cases = tests.map((t, i) => {
    const r = raw.results[i];
    if (!r) return { ...t, ok: false };
    if ("error" in r) return { ...t, error: r.error, ok: false };
    return { ...t, got: r.got, ok: equal(r.got, t.expected) };
  });
  return { cases, logs: raw.logs, error: raw.error };
}

export function passed(result: RunResult): boolean {
  return !result.error && result.cases.length > 0 && result.cases.every((c) => c.ok);
}
