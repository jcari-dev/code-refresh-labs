import { useState } from "react";
import vocabulary from "../data/vocabulary.json";
import { units } from "../lib/challenges.ts";

interface Term {
  term: string;
  also?: string[];
  means: string;
  example: string;
  say: string;
  unit?: string;
}

const groups = vocabulary as { group: string; terms: Term[] }[];

const slug = (text: string) => text.toLowerCase().replace(/\W+/g, "-");

export default function Words() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const match = (t: Term) => !q || [t.term, ...(t.also ?? []), t.means].join(" ").toLowerCase().includes(q);

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight text-ink">Vocabulary</h1>
        <p className="max-w-2xl text-lg text-soft">
          The words programmers use, in plain language. Tap one to see it in a sentence you could send to a teammate or an AI assistant.
        </p>
        <label className="block max-w-sm">
          <span className="sr-only">Filter words</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter, e.g. stack"
            className="w-full rounded-lg border border-line bg-panel px-3 py-2 text-ink placeholder:text-muted focus:border-emerald-600 focus:outline-none"
          />
        </label>
      </header>
      <p role="status" className="text-muted">{q && !groups.some((g) => g.terms.some(match)) ? "No words match." : ""}</p>
      {groups.map((g) => {
        const terms = g.terms.filter(match);
        if (!terms.length) return null;
        return (
          <section key={g.group} aria-labelledby={slug(g.group)} className="space-y-3">
            <h2 id={slug(g.group)} className="text-xl font-semibold text-ink">{g.group}</h2>
            <div className="grid items-start gap-2 md:grid-cols-2">
              {terms.map((t) => (
                <details key={t.term} open={!!q} className="group rounded-xl border border-edge bg-panel shadow-card open:border-line">
                  <summary className="flex cursor-pointer list-none items-center gap-3 p-4 [&::-webkit-details-marker]:hidden">
                    <span className="flex-1 font-medium text-ink">
                      {t.term}
                      {t.also && <span className="ml-2 text-sm font-normal text-muted">also {t.also.join(", ")}</span>}
                    </span>
                    <span aria-hidden className="text-muted transition group-open:rotate-45">+</span>
                  </summary>
                  <div className="space-y-2 px-4 pb-4 text-sm">
                    <p className="text-soft">{t.means}</p>
                    <p className="font-mono text-muted">{t.example}</p>
                    <p className="border-l-2 border-emerald-500/60 pl-3 text-body">
                      <span className="sr-only">Say it like this: </span>“{t.say}”
                    </p>
                    {t.unit && (
                      <a href={`#/unit/${t.unit}`} className="inline-block text-good hover:underline">
                        Practice: {units.find((u) => u.id === t.unit)?.title}
                      </a>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
