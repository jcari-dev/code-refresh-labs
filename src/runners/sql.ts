import type { SqlJsStatic } from "sql.js";
import { toJson } from "./grade.ts";
import type { Files, RawRun } from "./types.ts";

/** Loads setup.sql into a fresh database, then reports the rows from the last statement in main.sql that returns any. */
export function runSql(SQL: SqlJsStatic, files: Files): RawRun {
  const db = new SQL.Database();
  try {
    db.exec(files["setup.sql"] ?? "");
    const sets = db.exec(files["main.sql"]);
    const rows = sets.length ? sets[sets.length - 1].values : [];
    return { results: [{ got: toJson(rows) }], logs: "" };
  } catch (e) {
    return { results: [], logs: "", error: e instanceof Error ? e.message : String(e) };
  } finally {
    db.close();
  }
}
