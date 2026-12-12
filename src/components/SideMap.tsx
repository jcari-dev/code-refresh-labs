import { challenges, order, unitOf, units } from "../lib/challenges.ts";
import { MODE_DOT } from "../lib/format.ts";
import { isDone, useProgress } from "../lib/progress.ts";
import { ThemeToggle } from "./ThemeToggle.tsx";

const LINK = "block rounded-lg px-3 py-2 text-sm text-soft hover:bg-chip/70 hover:text-ink aria-[current=page]:bg-chip aria-[current=page]:text-ink";

export function RandomButton({ className }: { className: string }) {
  const pick = () => {
    const here = location.hash.slice("#/challenge/".length);
    const open = order.filter((id) => !isDone(id) && id !== here);
    const pool = open.length ? open : order.filter((id) => id !== here);
    location.hash = `#/challenge/${pool[Math.floor(Math.random() * pool.length)]}`;
  };
  return <button type="button" onClick={pick} className={className}>Random warm-up</button>;
}

export function SideMap({ route }: { route: string[] }) {
  useProgress();
  const [section, id = ""] = route;
  const current = section === "challenge" ? unitOf(id)?.id :section === "unit" ? id : undefined;
  const here = (s: string, i = "") => (section === s && id === i ? "page" : undefined);

  return (
    <nav aria-label="Map" className="flex min-h-full flex-col gap-6 p-4">
      <div className="flex items-center justify-between pl-3">
        <a href="#/" className="font-semibold tracking-tight text-ink">Code Refresh <span className="text-good">Labs</span></a>
        {/* Only in the wide sidebar: on phones the switch sits in the top bar, and the drawer has its Close button here. */}
        <ThemeToggle className="hidden lg:inline-flex" />
      </div>
      <RandomButton className="mx-3 rounded-lg border border-emerald-400/40 bg-emerald-400/10 px-3 py-2 text-sm font-medium text-good hover:bg-emerald-400/20 focus-visible:outline-2 focus-visible:outline-emerald-700" />
      <div className="space-y-1">
        <p className="px-3 pb-1 text-xs font-semibold tracking-wide text-muted uppercase">The path</p>
        {units.map((u, i) => {
          const done = u.challenges.filter((c) => isDone(c)).length;
          return (
            // The key remounts the current unit on every page change, so it is open even if it was collapsed by hand.
            <details key={u.id === current ? `${u.id}:${id}` : u.id} open={u.id === current}>
              <summary className="flex cursor-pointer list-none items-center gap-3 rounded-lg px-3 py-2 text-sm text-soft hover:bg-chip/70 hover:text-ink [&::-webkit-details-marker]:hidden">
                <span className="w-5 font-mono text-xs text-muted">{done === u.challenges.length ? "✓" : String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">{u.title}</span>
                <span className="text-xs text-muted">{done}/{u.challenges.length}</span>
              </summary>
              <ul className="my-1 ml-5 space-y-0.5 border-l border-edge pl-2">
                <li><a href={`#/unit/${u.id}`} aria-current={here("unit", u.id)} className={LINK}>Lesson</a></li>
                {u.challenges.map((cid) => (
                  <li key={cid}>
                    <a href={`#/challenge/${cid}`} aria-current={here("challenge", cid)} className={`${LINK} flex items-center gap-2`}>
                      <span aria-hidden className={`size-1.5 shrink-0 rounded-full ${MODE_DOT[challenges.get(cid)!.mode]}`} />
                      <span className="flex-1 truncate">{challenges.get(cid)!.title}</span>
                      {isDone(cid) && <span className="text-good">✓<span className="sr-only"> solved</span></span>}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          );
        })}
      </div>
      <div className="space-y-1">
        <p className="px-3 pb-1 text-xs font-semibold tracking-wide text-muted uppercase">More</p>
        <a href="#/words" aria-current={here("words")} className={`${LINK} group`}>
          Vocabulary<span className="block text-xs text-muted group-aria-[current=page]:text-body">CS words for clearer prompts</span>
        </a>
        <a href="#/why" aria-current={here("why")} className={LINK}>About and privacy</a>
        <a href="https://github.com/jcari-dev/code-refresh-labs" className={LINK}>GitHub</a>
      </div>
      <p className="mt-auto px-3 text-xs text-muted">Code runs in your browser. Progress stays on this device.</p>
    </nav>
  );
}
