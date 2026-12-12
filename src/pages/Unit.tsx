import { challenges, units } from "../lib/challenges.ts";
import { isDone, starsFor, useProgress } from "../lib/progress.ts";
import { Prose, Stars } from "../components/bits.tsx";
import { MODE_DOT, MODE_LABEL } from "../lib/format.ts";

export default function Unit({ id }: { id: string }) {
  useProgress();
  const index = units.findIndex((u) => u.id === id);
  const unit = units[index];
  if (!unit) return <p>That unit doesn't exist. <a className="underline" href="#/">Back to the path</a></p>;
  const next = units[index + 1];
  const done = unit.challenges.filter((cid) => isDone(cid)).length;
  const first = unit.challenges.find((cid) => !isDone(cid)) ?? unit.challenges[0];

  return (
    <div className="max-w-3xl space-y-8">
      <header className="space-y-4">
        <p className="text-sm text-muted">Step {index + 1} of {units.length} · {done} of {unit.challenges.length} solved</p>
        <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{unit.title}</h1>
        <div className="rounded-2xl border border-edge border-l-4 border-l-emerald-400/70 bg-panel p-5 shadow-card">
          <h2 className="text-xs font-semibold tracking-wide text-good uppercase">The idea</h2>
          <p className="mt-2 text-lg text-body"><Prose text={unit.teach} /></p>
        </div>
        <a href={`#/challenge/${first}`} className="inline-block rounded-xl bg-emerald-400 px-5 py-2.5 font-semibold text-on-accent hover:bg-emerald-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">
          {done ? "Continue →" : "Start →"}
        </a>
      </header>
      <ol className="space-y-2">
        {unit.challenges.map((cid, i) => {
          const c = challenges.get(cid)!;
          return (
            <li key={cid}>
              <a href={`#/challenge/${cid}`} className="flex items-center gap-4 rounded-2xl border border-edge bg-panel p-4 shadow-card transition hover:border-emerald-400/40 hover:bg-chip/60 focus-visible:outline-2 focus-visible:outline-emerald-700">
                <span className="w-6 font-mono text-sm text-muted">{i + 1}</span>
                <span className="flex-1">
                  <span className="block text-ink">{c.title}</span>
                  <span className="flex items-center gap-2 text-sm text-muted">
                    <span aria-hidden className={`size-1.5 rounded-full ${MODE_DOT[c.mode]}`} />
                    {MODE_LABEL[c.mode]}
                  </span>
                </span>
                {isDone(cid) ? <Stars count={starsFor(cid)} /> : <span className="sr-only">Not solved yet</span>}
              </a>
            </li>
          );
        })}
      </ol>
      {next && (
        <a href={`#/unit/${next.id}`} className="block rounded-2xl border border-dashed border-line p-4 text-soft hover:border-emerald-400/50 hover:text-good">
          Next up: <span className="font-medium">{next.title}</span> →
        </a>
      )}
    </div>
  );
}
