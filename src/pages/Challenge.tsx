import { lazy, Suspense, useRef, useState, type ReactNode } from "react";
import { challenges, langsOf, loadFiles, order, unitOf } from "../lib/challenges.ts";
import { LANG_EXT, LANG_LABEL, literal, MODE_DOT, MODE_LABEL, type Challenge as Info } from "../lib/format.ts";
import { isDone, loadAttempt, loadCode, markDone, preferredLang, saveCode, setPreferredLang, starsFor, updateAttempt, useProgress } from "../lib/progress.ts";
import { rank, type Rank } from "../lib/rank.ts";
import { run, warm } from "../lib/run.ts";
import { camelCase, passed } from "../runners/grade.ts";
import type { Files, Json, Lang, RunResult } from "../runners/types.ts";
import { Prose, Rows, Stars } from "../components/bits.tsx";

// Waits one frame so the prompt paints before the editor download competes with it on slow connections.
const Editor = lazy(() => new Promise((done) => requestAnimationFrame(() => setTimeout(done))).then(() => import("../components/Editor.tsx")));

const button = "rounded-lg px-4 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:opacity-50";
const primary = `${button} bg-emerald-400 font-semibold text-on-accent shadow-lg shadow-emerald-500/20 hover:bg-emerald-300`;
const quiet = `${button} border border-line text-body hover:border-line-strong`;

/** Where the button after a solve leads. */
interface Next {
  href: string;
  label: string;
}

/** The code as plain text while the editor loads, laid out like the editor so nothing jumps. */
function Plain({ code }: { code: string }) {
  return (
    <pre className="min-h-40 overflow-x-auto rounded-lg bg-code py-1 pr-2 pl-10 font-mono text-[14px] leading-[1.4] text-code-text">{code}</pre>
  );
}

export default function Challenge({ id }: { id: string }) {
  const c = challenges.get(id);
  useProgress();
  if (!c) return <p>That challenge doesn't exist. <a className="underline" href="#/">Back to the path</a></p>;
  const langs = langsOf(id);
  const unit = unitOf(id);
  const index = unit.challenges.indexOf(id);
  const nextId = order[order.indexOf(id) + 1];
  const nextUnit = nextId ? unitOf(nextId) : undefined;
  // The last challenge of a unit leads to the next unit's lesson, so its idea is read before its challenges.
  const next: Next | undefined = !nextId
    ? undefined
    : nextUnit && nextUnit.id !== unit.id
      ? { href: `#/unit/${nextUnit.id}`, label: "Next lesson" }
      : { href: `#/challenge/${nextId}`, label: "Next challenge" };
  return (
    <article className="space-y-6">
      <header className="space-y-2">
        <p className="text-sm text-muted">
          <a href={`#/unit/${unit.id}`} className="hover:text-body">{unit.title}</a> · {index + 1} of {unit.challenges.length}
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{c.title}</h1>
        <p className="flex items-center gap-3 text-sm">
          <span className="flex items-center gap-2 rounded-full bg-chip px-2.5 py-0.5 text-soft">
            <span aria-hidden className={`size-1.5 rounded-full ${MODE_DOT[c.mode]}`} />
            {MODE_LABEL[c.mode]}
          </span>
          {isDone(id) && <Stars count={starsFor(id)} />}
        </p>
      </header>
      <Workspace key={id} c={c} langs={langs} next={next} />
    </article>
  );
}

function Workspace({ c, langs, next }: { c: Info; langs: Lang[]; next?: Next }) {
  const [lang, setLang] = useState<Lang>(langs.includes(preferredLang()) ? preferredLang() : langs[0]);
  const pick = (l: Lang) => {
    setLang(l);
    setPreferredLang(l);
  };
  return (
    <>
      {langs.length > 1 && (
        <fieldset className="flex flex-wrap gap-2">
          <legend className="sr-only">Language</legend>
          {langs.map((l) => (
            <label key={l} className="cursor-pointer rounded-full border border-line px-3 py-1 text-sm text-soft has-checked:border-emerald-600 has-checked:bg-emerald-500/15 has-checked:text-good has-checked:ring-1 has-checked:ring-emerald-600 has-focus-visible:outline-2 has-focus-visible:outline-emerald-700">
              <input type="radio" name="lang" className="sr-only" checked={l === lang} onChange={() => pick(l)} />
              {LANG_LABEL[l]}
            </label>
          ))}
        </fieldset>
      )}
      {c.mode === "predict" ? <Predict key={lang} c={c} lang={lang} next={next} /> : <Solve key={lang} c={c} lang={lang} next={next} />}
    </>
  );
}

// Reference solutions are split out of the page; each file loads only when asked for after a solve.
const references = import.meta.glob<string>("/challenges/*/*/*.solution.*", { query: "?raw", import: "default" });

interface RefFile {
  /** The starter file it replaces, such as main.py or words.py. */
  name: string;
  load: () => Promise<string>;
}

/** A challenge's reference files, main first. TypeScript falls back to the JavaScript ones where it has none of its own. */
function referenceFor(id: string, lang: Lang): { files: RefFile[]; note?: string } | undefined {
  const filesOf = (l: Lang) =>
    Object.entries(references)
      .filter(([path]) => path.startsWith(`/challenges/${id}/${l}/`))
      .map(([path, load]) => ({ name: path.slice(path.lastIndexOf("/") + 1).replace(".solution", ""), load }))
      .sort((a, b) => Number(!a.name.startsWith("main.")) - Number(!b.name.startsWith("main.")));
  const own = filesOf(lang);
  if (own.length) return { files: own };
  const js = lang === "typescript" ? filesOf("javascript") : [];
  return js.length ? { files: js, note: "Written in JavaScript, which runs as TypeScript too." } : undefined;
}

/** Shows the reference solution on request, as one way to solve it rather than a score. */
function Reference({ id, lang }: { id: string; lang: Lang }) {
  const [files, setFiles] = useState<{ name: string; code: string }[]>();
  const [failed, setFailed] = useState(false);
  const ref = referenceFor(id, lang);
  if (!ref) return null;
  const load = () => {
    if (files) return;
    setFailed(false);
    Promise.all(ref.files.map(async (f) => ({ name: f.name, code: await f.load() }))).then(setFiles, () => setFailed(true));
  };
  const pre = "overflow-x-auto rounded-lg bg-code p-3 font-mono text-sm text-code-text";
  return (
    <details onToggle={(e) => e.currentTarget.open && load()} className="rounded-lg border border-edge bg-panel p-3">
      <summary className="cursor-pointer text-sm font-medium text-good">See one way to solve it</summary>
      {ref.note && <p className="mt-2 text-xs text-muted">{ref.note}</p>}
      {failed ? (
        <p className="mt-2 text-sm text-bad">Couldn't load it. Check the connection, then close and open this again.</p>
      ) : files ? (
        files.map((f) => (
          <div key={f.name} className="mt-2">
            {/* The name is shown when the answer isn't simply the main file, as when the fix is in a helper. */}
            {(files.length > 1 || !f.name.startsWith("main.")) && <p className="mb-1 font-mono text-xs text-muted">{f.name}</p>}
            <pre className={pre}>{f.code}</pre>
          </div>
        ))
      ) : (
        <pre className={`mt-2 ${pre}`}>Loading…</pre>
      )}
    </details>
  );
}

function Solved({ result, lesson, next, children }: { result: Rank; lesson?: string; next?: Next; children?: ReactNode }) {
  return (
    <section aria-label="Solved" className="animate-pop space-y-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5 motion-reduce:animate-none">
      <p className="flex items-center gap-3 text-lg font-semibold text-good">
        Solved <Stars count={result.stars} />
      </p>
      <p className="text-sm text-soft">{result.notes.join(" ")}</p>
      {lesson && <p className="text-body"><Prose text={lesson} /></p>}
      {children}
      {next ? <a href={next.href} className={`inline-block ${primary}`}>{next.label}</a> :<a href="#/" className={`inline-block ${primary}`}>Back to the path</a>}
    </section>
  );
}

function Predict({ c, lang, next }: { c: Info; lang: Lang; next?: Next }) {
  const p = c.predict![lang]!;
  // Wrong guesses are kept across visits, so a reload doesn't restore the first-guess stars.
  const [wrong, setWrong] = useState<string[]>(() => loadAttempt(c.id, lang).wrong.filter((w) => p.choices.includes(w)));
  const [result, setResult] = useState<Rank>();
  const code = loadFiles(c.id, lang)[`main.${LANG_EXT[lang]}`];

  function guess(choice: string) {
    if (result || wrong.includes(choice)) return;
    if (choice !== p.answer) {
      const nextWrong = [...wrong, choice];
      updateAttempt(c.id, lang, { wrong: nextWrong });
      return setWrong(nextWrong);
    }
    const r = rank("predict", wrong.length + 1, false);
    markDone(c.id, lang, r.stars);
    setResult(r);
  }

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <div className="space-y-3">
        <p className="text-body"><Prose text={c.prompt} /></p>
        <Suspense fallback={<Plain code={code} />}>
          <Editor value={code} lang={lang} label="Code to read" readOnly />
        </Suspense>
      </div>
      <div className="space-y-4">
        <fieldset className="grid gap-2">
          <legend className="mb-2 text-sm text-muted">Pick one</legend>
          {p.choices.map((choice) => {
            const isWrong = wrong.includes(choice);
            const isRight = !!result && choice === p.answer;
            return (
              <button
                key={choice}
                type="button"
                // aria-disabled rather than disabled, so the clicked button keeps keyboard focus.
                aria-disabled={isWrong || !!result}
                onClick={() => guess(choice)}
                className={`${button} border text-left font-mono aria-disabled:cursor-default ${isRight ? "border-emerald-600 bg-emerald-500/15 text-good" : isWrong ? "border-rose-500/50 text-bad line-through" : "border-line text-body hover:border-line-strong"}`}
              >
                {choice}
              </button>
            );
          })}
        </fieldset>
        <p role="status" className="text-sm text-muted">{!result && wrong.length > 0 && "Not that one. Read it line by line and try again."}</p>
        {result && <Solved result={result} lesson={c.lesson} next={next} />}
      </div>
    </div>
  );
}

function Solve({ c, lang, next }: { c: Info; lang: Lang; next?: Next }) {
  const [starter] = useState(() => loadFiles(c.id, lang));
  const [files, setFiles] = useState<Files>(() => ({ ...starter, ...loadCode(c.id, lang) }));
  const [open, setOpen] = useState(`main.${LANG_EXT[lang]}`);
  const [version, setVersion] = useState(0);
  const [running, setRunning] = useState(false);
  const busy = useRef(false);
  const [output, setOutput] = useState<RunResult>();
  const [hintSeen, setHintSeen] = useState(() => loadAttempt(c.id, lang).hint);
  const [result, setResult] = useState<Rank>();

  const editable = (name: string) => name !== "setup.sql";

  function edit(name: string, code: string) {
    setFiles((f) => {
      const nextFiles = { ...f, [name]: code };
      saveCode(c.id, lang, Object.fromEntries(Object.entries(nextFiles).filter(([n]) => editable(n))));
      return nextFiles;
    });
  }

  async function go() {
    // A ref, not the state, so two quick shortcuts can't start two runs before the page re-renders.
    if (busy.current) return;
    busy.current = true;
    setRunning(true);
    try {
      const r = await run({ lang, files, fn: c.fn, tests: c.tests });
      // Runs and the hint are saved, so stars count the same after a reload.
      const attempt = updateAttempt(c.id, lang, { runs: loadAttempt(c.id, lang).runs + 1 });
      setOutput(r);
      if (passed(r)) {
        const solved = rank(c.mode, attempt.runs, attempt.hint);
        markDone(c.id, lang, solved.stars);
        // A later pass after more runs can rank lower; the best result stays on screen.
        setResult((best) => (best && best.stars > solved.stars ? best : solved));
      }
    } finally {
      busy.current = false;
      setRunning(false);
    }
  }

  function showHint() {
    if (hintSeen) return;
    updateAttempt(c.id, lang, { hint: true });
    setHintSeen(true);
  }

  function reset() {
    if (!confirm("Go back to the starting code? Your changes to this challenge will be lost.")) return;
    saveCode(c.id, lang, null);
    setFiles(starter);
    setVersion((v) => v + 1);
    setOutput(undefined);
  }

  const call = c.fn && (lang === "python" ? c.fn : camelCase(c.fn));
  const example = c.tests[0];

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="space-y-4 self-start rounded-2xl border border-edge bg-panel p-5 shadow-card">
        <p className="text-body"><Prose text={c.fn && call ? c.prompt.replaceAll(c.fn, call) : c.prompt} /></p>
        {example && (
          <div className="space-y-1">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-muted">Example</h2>
            {lang === "sql" ? (
              <div className="rounded-lg bg-well p-3"><Rows rows={example.expected as Json[][]} /></div>
            ) : (
              <pre className="overflow-x-auto rounded-lg bg-well p-3 font-mono text-sm text-body">
                {call}({example.args.map((a) => literal(a, lang)).join(", ")}){"\n"}→ {literal(example.expected, lang)}
              </pre>
            )}
          </div>
        )}
        {c.hint && (
          <details className="rounded-lg border border-amber-300/30 bg-amber-300/5 p-3 light:border-amber-500/40 light:bg-amber-100/50" onToggle={(e) => e.currentTarget.open && showHint()}>
            <summary className="cursor-pointer text-sm text-soft">Show a hint</summary>
            <p className="mt-2 text-sm text-soft"><Prose text={c.hint} /></p>
          </details>
        )}
      </div>

      {/* The runtime starts loading on first touch, so people who only browse never download Python. */}
      <div className="space-y-3" onPointerDown={() => warm(lang)} onFocusCapture={() => warm(lang)}>
        {Object.keys(files).length > 1 && (
          <div role="group" aria-label="Files" className="flex gap-1 overflow-x-auto">
            {Object.keys(files).map((name) => (
              <button key={name} type="button" aria-pressed={name === open} onClick={() => setOpen(name)} className={`rounded-md px-3 py-1 font-mono text-sm ${name === open ? "bg-chip text-ink" : "text-muted hover:text-body"}`}>
                {name}
              </button>
            ))}
          </div>
        )}
        <Suspense fallback={<Plain code={files[open]} />}>
          <Editor
            key={`${open}-${version}`}
            value={files[open]}
            lang={lang}
            label={`${open}${editable(open) ? "" : " (read only)"}`}
            readOnly={!editable(open)}
            onChange={(code) => edit(open, code)}
            onRun={go}
          />
        </Suspense>
        <div className="flex flex-wrap items-center gap-2">
          {/* aria-disabled rather than disabled, so keyboard focus stays on the button during a run. */}
          <button type="button" className={`${primary} aria-disabled:cursor-wait`} onClick={go} aria-disabled={running}>
            {running ? "Running…" : "Run"}
          </button>
          <button type="button" className={quiet} onClick={reset}>Reset code</button>
          <span className="ml-auto hidden text-xs text-muted sm:inline">Ctrl + Enter or Ctrl + S runs</span>
        </div>
        <div aria-live="polite">{output && <Output output={output} lang={lang} />}</div>
        {result && (
          <Solved result={result} lesson={c.lesson} next={next}>
            <Reference id={c.id} lang={lang} />
          </Solved>
        )}
      </div>
    </div>
  );
}

function Output({ output, lang }: { output: RunResult; lang: Lang }) {
  const ok = output.cases.filter((x) => x.ok).length;
  return (
    <section className={`space-y-3 rounded-2xl border bg-panel p-4 shadow-card ${!output.error && ok === output.cases.length ? "border-emerald-400/70" : "border-rose-400/70"}`}>
      {output.error ? (
        <p className="font-mono text-sm whitespace-pre-wrap text-bad">{output.error}</p>
      ) : (
        <p className={`text-lg font-bold ${ok === output.cases.length ? "text-good" : "text-ink"}`}>
          {ok} of {output.cases.length} {output.cases.length === 1 ? "check" : "checks"} passed
        </p>
      )}
      <ul className="space-y-2">
        {!output.error && output.cases.map((x, i) =>
          x.ok ? (
            <li key={i} className="rounded-lg border-l-4 border-emerald-600 bg-well px-3 py-2 font-mono text-sm text-body">
              <span className="font-bold text-good">✓</span> {lang === "sql" ? "Rows match" : x.args.map((a) => literal(a, lang)).join(", ")}
            </li>
          ) : (
            <li key={i} className="space-y-1 rounded-lg border-l-4 border-rose-600 bg-well p-3 font-mono text-sm">
              {lang === "sql" ? (
                <>
                  <p className="text-good">Expected</p>
                  <Rows rows={x.expected as Json[][]} />
                  <p className="text-bad">Got</p>
                  {x.error ? <p className="text-bad">{x.error}</p> : <Rows rows={(x.got ?? []) as Json[][]} />}
                </>
              ) : (
                <>
                  <p className="text-body">✗ input: {x.args.map((a) => literal(a, lang)).join(", ")}</p>
                  <p className="text-good">expected: {literal(x.expected, lang)}</p>
                  <p className="text-bad">{x.error ?? `got: ${literal(x.got ?? null, lang)}`}</p>
                </>
              )}
            </li>
          ),
        )}
      </ul>
      {output.logs && (
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-muted">Printed</h3>
          <pre className="mt-1 max-h-48 overflow-auto font-mono text-sm whitespace-pre-wrap text-soft">{output.logs}</pre>
        </div>
      )}
    </section>
  );
}
