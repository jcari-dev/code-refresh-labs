import { langs } from "virtual:catalog";
import path from "../../challenges/path.json";
import type { Challenge, Unit } from "./format.ts";
import type { Lang } from "../runners/types.ts";
import type { Files } from "../runners/types.ts";
import { sources } from "./sources.ts";

const metas = import.meta.glob<Omit<Challenge, "id">>("/challenges/*/challenge.json", { eager: true, import: "default" });

export const units = path as Unit[];

export const challenges = new Map<string, Challenge>(
  units.flatMap((u) => u.challenges).map((id) => [id, { id, ...metas[`/challenges/${id}/challenge.json`] }]),
);

/** Every challenge id, in path order. */
export const order = [...challenges.keys()];

export function unitOf(id: string): Unit {
  return units.find((u) => u.challenges.includes(id))!;
}

export function langsOf(id: string): Lang[] {
  return langs[id] ?? [];
}

/** Loads a challenge's starter files for one language, main file first. */
export function loadFiles(id: string, lang: Lang): Files {
  const prefix = `/challenges/${id}/${lang}/`;
  const entries = Object.entries(sources)
    .filter(([p]) => p.startsWith(prefix))
    .map(([p, code]) => [p.slice(prefix.length), code] as const);
  return Object.fromEntries(entries.sort(([a], [b]) => Number(b.startsWith("main.")) - Number(a.startsWith("main."))));
}
