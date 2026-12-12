import { useSyncExternalStore } from "react";
import { LANG_EXT, LANGS } from "./format.ts";
import type { Files, Lang } from "../runners/types.ts";

// The completed key matches the original site, so earlier solves carry over.
const doneKey = (id: string, lang: Lang) => `${id}:${lang}:completed`;
const starsKey = (id: string, lang: Lang) => `${id}:${lang}:stars`;
const codeKey = (id: string, lang: Lang) => `${id}:${lang}:code`;
const attemptKey = (id: string, lang: Lang) => `${id}:${lang}:attempt`;

/**
 * The original site saved each draft as plain text under `:draft`.
 * Moves them to the new shape once, so returning visitors find their unfinished code.
 */
function moveOldDrafts() {
  for (const key of Object.keys(localStorage)) {
    const match = /^(.+):(python|javascript):draft$/.exec(key);
    if (!match) continue;
    const [, id, lang] = match as unknown as [string, string, Lang];
    const draft = localStorage.getItem(key);
    if (draft && !localStorage.getItem(codeKey(id, lang))) {
      localStorage.setItem(codeKey(id, lang), JSON.stringify({ [`main.${LANG_EXT[lang]}`]: draft }));
    }
    localStorage.removeItem(key);
  }
}
try {
  moveOldDrafts();
} catch {
  // Storage can be blocked (private modes, strict settings); the site still works without it.
}

/** What counts toward stars, kept across visits so a reload can't reset it. */
export interface Attempt {
  runs: number;
  hint: boolean;
  wrong: string[];
}

export function loadAttempt(id: string, lang: Lang): Attempt {
  const saved = localStorage.getItem(attemptKey(id, lang));
  return { runs: 0, hint: false, wrong: [], ...(saved ? (JSON.parse(saved) as Partial<Attempt>) : {}) };
}

export function updateAttempt(id: string, lang: Lang, change: Partial<Attempt>): Attempt {
  const next = { ...loadAttempt(id, lang), ...change };
  localStorage.setItem(attemptKey(id, lang), JSON.stringify(next));
  return next;
}

const listeners = new Set<() => void>();
let version = 0;

function changed() {
  version++;
  listeners.forEach((l) => l());
}

/** Re-renders the caller whenever progress changes. */
export function useProgress() {
  return useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => version,
  );
}

export function isDone(id: string, lang?: Lang): boolean {
  if (lang) return localStorage.getItem(doneKey(id, lang)) === "true";
  return LANGS.some((l) => isDone(id, l));
}

/** Best stars in any language. Solves from before stars existed count as one. */
export function starsFor(id: string): number {
  return Math.max(isDone(id) ? 1 : 0, ...LANGS.map((l) => Number(localStorage.getItem(starsKey(id, l)) ?? 0)));
}

/** Records a solve, keeping the best star count. */
export function markDone(id: string, lang: Lang, stars: number) {
  localStorage.setItem(doneKey(id, lang), "true");
  const best = Number(localStorage.getItem(starsKey(id, lang)) ?? 0);
  if (stars > best) localStorage.setItem(starsKey(id, lang), String(stars));
  changed();
}

export function loadCode(id: string, lang: Lang): Files | null {
  const saved = localStorage.getItem(codeKey(id, lang));
  return saved ? (JSON.parse(saved) as Files) : null;
}

export function saveCode(id: string, lang: Lang, files: Files | null) {
  if (files) localStorage.setItem(codeKey(id, lang), JSON.stringify(files));
  else localStorage.removeItem(codeKey(id, lang));
}

export function preferredLang(): Lang {
  return (localStorage.getItem("lang") as Lang | null) ?? "python";
}

export function setPreferredLang(lang: Lang) {
  if (lang !== "sql") localStorage.setItem("lang", lang);
}
