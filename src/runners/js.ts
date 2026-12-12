import { camelCase, toJson } from "./grade.ts";
import type { Files, RawRun, Test } from "./types.ts";

function message(e: unknown): string {
  return e instanceof Error ? `${e.name}: ${e.message}` : String(e);
}

/**
 * Joins the files into one script: helpers first, main last.
 * Local named imports (`import { a } from "./x.js"`, on one line or several) and `export`
 * keywords are dropped, since everything shares one scope.
 */
function bundle(files: Files): string {
  const names = Object.keys(files).sort((a, b) => Number(a.startsWith("main.")) - Number(b.startsWith("main.")));
  return names
    .map((n) =>
      files[n]
        .replace(/^\s*import\s+(type\s+)?\{[^}]*\}\s*from\s*["']\.\/[^"']+["'];?/gm, "")
        .replace(/^(\s*)export\s+(default\s+)?/gm, "$1"),
    )
    .join("\n");
}

async function compile(lang: "javascript" | "typescript", code: string): Promise<string> {
  if (lang === "javascript") return code;
  const { transform } = await import("sucrase");
  return transform(code, { transforms: ["typescript"] }).code;
}

/** Console text in a fixed style, so predict answers read the same in every browser: [1, 2], { a: 1 }, "nested". */
function show(v: unknown, nested = false): string {
  if (typeof v === "string") return nested ? JSON.stringify(v) : v;
  if (Array.isArray(v)) return `[${v.map((x) => show(x, true)).join(", ")}]`;
  // These keep their contents outside their own keys, so the generic object case would print {}.
  if (v instanceof Map) return `Map(${v.size}) {${[...v].map(([k, x]) => ` ${show(k, true)} => ${show(x, true)}`).join(",")}${v.size ? " " : ""}}`;
  if (v instanceof Set) return `Set(${v.size}) {${[...v].map((x) => ` ${show(x, true)}`).join(",")}${v.size ? " " : ""}}`;
  if (v instanceof Error) return `${v.name}: ${v.message}`;
  if (v instanceof Date) return Number.isNaN(v.getTime()) ? "Invalid Date" : v.toISOString();
  if (v && typeof v === "object") {
    const parts = Object.entries(v).map(([k, x]) => `${k}: ${show(x, true)}`);
    return parts.length ? `{ ${parts.join(", ")} }` : "{}";
  }
  return String(v);
}

function format(args: unknown[]): string {
  return args.map((a) => show(a)).join(" ");
}

/** Runs the files, then calls `fn` once per test. Without `fn`, only the console output matters. */
export async function runJs(lang: "javascript" | "typescript", files: Files, tests: Test[], fn?: string): Promise<RawRun> {
  const logs: string[] = [];
  const original = { log: console.log, warn: console.warn, error: console.error };
  console.log = console.warn = console.error = (...args: unknown[]) => logs.push(format(args));
  try {
    const name = fn ? camelCase(fn) : "";
    const code = await compile(lang, bundle(files));
    const exported = name ? `\nreturn typeof ${name} === "function" ? ${name} : undefined;` : "";
    const target = new Function(`"use strict";\n${code}${exported}`)() as ((...a: unknown[]) => unknown) | undefined;
    if (name && !target) return { results: [], logs: logs.join("\n"), error: `No function named ${name} was found.` };
    const results = target
      ? tests.map((t) => {
          try {
            return { got: toJson(target(...structuredClone(t.args))) };
          } catch (e) {
            return { error: message(e) };
          }
        })
      : [];
    return { results, logs: logs.join("\n") };
  } catch (e) {
    return { results: [], logs: logs.join("\n"), error: message(e) };
  } finally {
    Object.assign(console, original);
  }
}
