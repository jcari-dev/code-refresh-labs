export type Lang = "python" | "javascript" | "typescript" | "sql";

export type Json = null | boolean | number | string | Json[] | { [key: string]: Json };

export interface Test {
  args: Json[];
  expected: Json;
}

/** Code files by name, e.g. { "main.py": "...", "utils.py": "..." }. */
export type Files = Record<string, string>;

export interface RunRequest {
  lang: Lang;
  files: Files;
  /** Function to call, in snake_case. Omitted for SQL and for plain scripts. */
  fn?: string;
  tests: Test[];
}

/** What a language runner reports before grading. */
export interface RawRun {
  results: ({ got: Json } | { error: string })[];
  logs: string;
  error?: string;
}

export interface Case {
  args: Json[];
  expected: Json;
  got?: Json;
  error?: string;
  ok: boolean;
}

export interface RunResult {
  cases: Case[];
  logs: string;
  error?: string;
}
