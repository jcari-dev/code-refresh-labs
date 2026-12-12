// Checks every challenge: the reference solution passes, the starter does not,
// predict answers match what the code really prints, and the path lists each challenge once.
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { loadPyodide } from "pyodide";
import initSqlJs from "sql.js";
import { grade, passed } from "../src/runners/grade.ts";
import { runJs } from "../src/runners/js.ts";
import { runPy } from "../src/runners/py.ts";
import { runSql } from "../src/runners/sql.ts";
import { LANG_EXT, LANGS, type Challenge, type Unit } from "../src/lib/format.ts";
import type { Files, Lang, RunResult, Test } from "../src/runners/types.ts";

const ROOT = "challenges";
const only = process.argv[2];
const [py, SQL] = await Promise.all([loadPyodide(), initSqlJs()]);
const problems: string[] = [];

function read(dir: string): { starter: Files; reference: Files } {
  const starter: Files = {};
  const reference: Files = {};
  for (const name of readdirSync(dir)) {
    const code = readFileSync(join(dir, name), "utf8");
    if (name.includes(".solution.")) reference[name.replace(".solution.", ".")] = code;
    else starter[name] = code;
  }
  return { starter, reference: { ...starter, ...reference } };
}

async function run(lang: Lang, files: Files, tests: Test[], fn?: string): Promise<RunResult> {
  if (lang === "python") return grade(tests, runPy(py, files, tests, fn));
  if (lang === "sql") return grade(tests, runSql(SQL, files));
  return grade(tests, await runJs(lang, files, tests, fn));
}

function describe(r: RunResult): string {
  if (r.error) return r.error;
  const bad = r.cases.find((c) => !c.ok);
  return bad ? `args ${JSON.stringify(bad.args)}: expected ${JSON.stringify(bad.expected)}, got ${bad.error ?? JSON.stringify(bad.got)}` : "";
}

const path = JSON.parse(readFileSync(join(ROOT, "path.json"), "utf8")) as Unit[];
const listed = path.flatMap((u) => u.challenges);
const folders = readdirSync(ROOT, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
for (const id of folders) if (!listed.includes(id)) problems.push(`${id}: not in path.json`);
for (const id of listed) {
  if (!folders.includes(id)) problems.push(`${id}: listed in path.json but has no folder`);
  if (listed.indexOf(id) !== listed.lastIndexOf(id)) problems.push(`${id}: listed twice in path.json`);
}

let count = 0;
for (const id of folders.filter((f) => !only || f === only)) {
  const dir = join(ROOT, id);
  const c = JSON.parse(readFileSync(join(dir, "challenge.json"), "utf8")) as Challenge;
  const langs = LANGS.filter((l) => existsSync(join(dir, l)));
  if (!langs.length) problems.push(`${id}: no language folders`);
  for (const lang of langs) {
    const where = `${id} [${lang}]`;
    const { starter, reference: own } = read(join(dir, lang));
    let reference = own;
    if (!starter[`main.${LANG_EXT[lang]}`]) problems.push(`${where}: no main.${LANG_EXT[lang]}`);

    if (c.mode === "predict") {
      const p = c.predict?.[lang];
      if (!p) { problems.push(`${where}: no predict choices`); continue; }
      const out = await run(lang, starter, []);
      if (out.error || out.logs !== p.answer) problems.push(`${where}: prints ${JSON.stringify(out.error ?? out.logs)}, answer says ${JSON.stringify(p.answer)}`);
      if (!p.choices.includes(p.answer)) problems.push(`${where}: answer is not one of the choices`);
      if (new Set(p.choices).size !== p.choices.length) problems.push(`${where}: duplicate choices`);
      continue;
    }

    // TypeScript may borrow the JavaScript reference when it has none of its own.
    if (lang === "typescript" && Object.keys(reference).every((n) => starter[n] === reference[n])) {
      const js = read(join(dir, "javascript")).reference;
      reference = { ...starter, ...Object.fromEntries(Object.entries(js).map(([n, code]) => [n.replace(/\.js$/, ".ts"), code])) };
    }
    if (Object.keys(reference).every((n) => starter[n] === reference[n])) problems.push(`${where}: no reference solution`);
    const good = await run(lang, reference, c.tests, c.fn);
    if (!passed(good)) problems.push(`${where}: reference fails: ${describe(good)}`);
    const bad = await run(lang, starter, c.tests, c.fn);
    if (passed(bad)) problems.push(`${where}: starter already passes`);
    if (c.mode === "fix" && bad.error) problems.push(`${where}: buggy code should run and fail a test, but it errors: ${bad.error}`);
  }
  count++;
}

console.log(`Checked ${count} challenges.`);
if (problems.length) {
  console.log(problems.map((p) => `  - ${p}`).join("\n"));
  process.exit(1);
}
