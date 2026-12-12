import { challenges, order, units } from "../lib/challenges.ts";
import { isDone, starsFor, useProgress } from "../lib/progress.ts";
import { QUOTES } from "../data/quotes.ts";
import { MICRO_TIPS } from "../data/microTips.ts";
import { Prose } from "../components/bits.tsx";
import { RandomButton } from "../components/SideMap.tsx";
import { MODE_DOT, MODE_LABEL, type Mode } from "../lib/format.ts";

const MODES: [Mode, string][] = [
  ["write", "Fill in one function until every check passes."],
  ["fix", "Working code with one small bug. Sometimes it hides in a helper file."],
  ["predict", "Read a few lines and pick what they print."],
];
const SAMPLE = challenges.get("fix-average-rounding")!;

const quote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
const tip = MICRO_TIPS[Math.floor(Math.random() * MICRO_TIPS.length)];

export default function Home() {
  useProgress();
  const solved = order.filter((id) => isDone(id));
  const stars = order.reduce((sum, id) => sum + starsFor(id), 0);
  const next = order.find((id) => !isDone(id));

  return (
    <div className="space-y-16">
      <section className="relative grid items-center gap-10 pt-4 xl:grid-cols-[1fr_26rem]">
        <div aria-hidden className="pointer-events-none absolute -top-24 -left-24 -z-10 size-[32rem] rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="space-y-6">
          <p className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm text-good">Python · JavaScript · TypeScript · SQL</p>
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-balance text-ink sm:text-6xl">
            Five-minute coding{" "}
            <span className="bg-linear-to-r from-good to-cyan-300 bg-clip-text light:to-cyan-900 text-transparent">warm-ups.</span>
          </h1>
          <p className="max-w-xl text-lg text-soft">
            Write a function, fix a bug, or guess what code prints, right in your browser. Short enough to finish, so you end on a win. No sign-up.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {next && (
              <a href={`#/challenge/${next}`} className="rounded-xl bg-emerald-400 px-6 py-3 font-semibold text-on-accent shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:bg-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 motion-reduce:hover:translate-y-0">
                {solved.length ? "Continue →" : "Start the first one →"}
              </a>
            )}
            <RandomButton className="rounded-xl border border-line px-5 py-3 font-medium text-body transition hover:border-emerald-400/50 hover:text-good focus-visible:outline-2 focus-visible:outline-emerald-700" />
            {solved.length > 0 && (
              <p className="text-sm text-muted">
                {solved.length} of {order.length} solved · <span className="text-star">★</span> {stars}
              </p>
            )}
          </div>
          <p className="text-sm text-muted italic">“{quote}”</p>
        </div>
        <a href={`#/challenge/${SAMPLE.id}`} aria-label={`Try a fix-the-bug challenge: ${SAMPLE.title}`} className="block overflow-hidden rounded-2xl border border-line/70 bg-panel/80 shadow-xl shadow-black/40 light:shadow-black/10 ring-1 ring-white/5 light:ring-black/5 transition hover:border-emerald-400/50 focus-visible:outline-2 focus-visible:outline-emerald-700">
          <span aria-hidden className="flex items-center gap-2 border-b border-edge px-4 py-3 text-xs text-muted">
            <span className="size-2.5 rounded-full bg-line" /><span className="size-2.5 rounded-full bg-line" /><span className="size-2.5 rounded-full bg-line" />
            <span className="ml-2 font-mono">main.py</span>
            <span className="ml-auto rounded-full bg-rose-400/10 px-2 py-0.5 text-bad">Fix the bug</span>
          </span>
          <span aria-hidden className="block px-4 py-4 font-mono text-sm leading-7">
            <span className="block text-soft"><span className="text-violet-300 light:text-violet-800">def</span> <span className="text-sky-300 light:text-sky-800">average</span>(numbers):</span>
            <span className="block bg-rose-500/10 text-bad">-   <span className="line-through decoration-rose-400/60">return sum(numbers) // len(numbers)</span></span>
            <span className="block bg-emerald-500/10 text-good">+   return sum(numbers) / len(numbers)</span>
          </span>
          <span aria-hidden className="flex items-center justify-between border-t border-edge px-4 py-3 text-sm">
            <span className="text-good">✓ All checks passed</span>
            <span className="text-star">★★★</span>
          </span>
        </a>
      </section>

      <section aria-label="Three kinds of challenge" className="grid gap-3 sm:grid-cols-3">
        {MODES.map(([mode, text]) => (
          <div key={mode} className="rounded-2xl border border-edge bg-panel p-4 shadow-card">
            <p className="flex items-center gap-2 font-medium text-ink">
              <span aria-hidden className={`size-2 rounded-full ${MODE_DOT[mode]}`} />
              {MODE_LABEL[mode]}
            </p>
            <p className="mt-1 text-sm text-muted">{text}</p>
          </div>
        ))}
      </section>

      <section aria-labelledby="path" className="space-y-5">
        <div className="space-y-2">
          <h2 id="path" className="text-2xl font-semibold tracking-tight text-ink">The path</h2>
          <p className="text-muted">{units.length} steps, each building on the last, from first functions to the patterns that show up everywhere.</p>
        </div>
        <ol className="grid gap-3 sm:grid-cols-2">
          {units.map((u, i) => {
            const done = u.challenges.filter((id) => isDone(id)).length;
            const complete = done === u.challenges.length;
            return (
              <li key={u.id}>
                <a href={`#/unit/${u.id}`} className="group flex h-full gap-4 rounded-2xl border border-edge bg-panel p-4 shadow-card transition hover:-translate-y-0.5 hover:border-emerald-400/40 hover:bg-chip/60 focus-visible:outline-2 focus-visible:outline-emerald-700 motion-reduce:hover:translate-y-0">
                  <span className={`grid size-10 shrink-0 place-items-center rounded-xl font-mono text-sm ${complete ? "bg-emerald-400 text-on-accent" : "bg-chip text-soft group-hover:bg-emerald-400/15 group-hover:text-good"}`}>
                    {complete ? "✓" : String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="font-medium text-ink">{u.title}</span>
                      <span className="text-sm text-muted">{done}/{u.challenges.length}</span>
                    </span>
                    <span className="mt-1 line-clamp-1 text-sm sm:line-clamp-2 text-muted">{u.teach.split(". ")[0].replace(/\.$/, "")}.</span>
                    <span className="mt-3 block h-1 overflow-hidden rounded-full bg-chip" aria-hidden>
                      <span className="block h-full rounded-full bg-linear-to-r from-emerald-500 to-teal-600" style={{ width: `${(done / u.challenges.length) * 100}%` }} />
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="tip" className="rounded-2xl border border-edge border-l-amber-500 border-l-4 bg-panel p-5 shadow-card">
        <h2 id="tip" className="text-sm font-semibold text-muted">Tip{tip.tag ? ` · ${tip.tag}` : ""}</h2>
        <p className="mt-2 text-body"><Prose text={tip.text} /></p>
      </section>
    </div>
  );
}
