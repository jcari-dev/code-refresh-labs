import type { Json, Lang, Test } from "../runners/types.ts";

export type Mode = "write" | "fix" | "predict";

export interface Challenge {
  id: string;
  title: string;
  mode: Mode;
  prompt: string;
  /** Function the tests call, in snake_case; JavaScript and TypeScript use camelCase. */
  fn?: string;
  tests: Test[];
  hint?: string;
  /** Shown once solved: what the bug was, or why the output is what it is. */
  lesson?: string;
  /** Predict mode: the choices and the right one, per language. */
  predict?: Partial<Record<Lang, { choices: string[]; answer: string }>>;
}

export interface Unit {
  id: string;
  title: string;
  /** A short lesson shown before the unit's challenges. */
  teach: string;
  challenges: string[];
}

export const LANG_EXT: Record<Lang, string> = { python: "py", javascript: "js", typescript: "ts", sql: "sql" };

export const LANGS = Object.keys(LANG_EXT) as Lang[];

export const LANG_LABEL: Record<Lang, string> = {
  python: "Python",
  javascript: "JavaScript",
  typescript: "TypeScript",
  sql: "SQL",
};

export const MODE_LABEL: Record<Mode, string> = { write: "Write it", fix: "Fix the bug", predict: "Predict the output" };
export const MODE_DOT: Record<Mode, string> = { write: "bg-emerald-600", fix: "bg-rose-600", predict: "bg-sky-600" };

/** A value written the way the chosen language would write it. */
export function literal(v: Json, lang: Lang): string {
  if (v === null) return lang === "python" ? "None" : "null";
  if (typeof v === "boolean") return lang === "python" ? (v ? "True" : "False") : String(v);
  if (typeof v === "string") return JSON.stringify(v);
  if (Array.isArray(v)) return `[${v.map((x) => literal(x, lang)).join(", ")}]`;
  if (typeof v === "object") {
    const parts = Object.entries(v).map(([k, x]) => `${JSON.stringify(k)}: ${literal(x, lang)}`);
    return `{${parts.join(", ")}}`;
  }
  return String(v);
}

