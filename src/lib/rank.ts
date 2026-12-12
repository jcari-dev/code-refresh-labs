import type { Mode } from "./format.ts";

export interface Rank {
  stars: number;
  notes: string[];
}

/**
 * Three stars per solve. Write: solved, no hint, passed within three runs.
 * Fix: solved, no hint, within two runs. Predict: right on the first, second or later guess.
 * Runs earn the third star rather than length, so a clear solution never loses a star for being longer.
 */
export function rank(mode: Mode, tries: number, usedHint: boolean): Rank {
  if (mode === "predict") {
    const stars = Math.max(1, 4 - tries);
    return { stars, notes: [tries === 1 ? "Right on the first guess." : `Right on guess ${tries}.`] };
  }
  const notes = ["Solved."];
  let stars = 1;
  if (usedHint) notes.push("Used the hint.");
  else {
    stars++;
    notes.push("No hint needed.");
  }
  if (mode === "fix") {
    if (tries <= 2) stars++;
    notes.push(tries <= 2 ? `Fixed in ${tries === 1 ? "one run" : "two runs"}.` : `Took ${tries} runs; two or fewer earns the third star.`);
  } else {
    if (tries <= 3) stars++;
    notes.push(tries <= 3 ? (tries === 1 ? "Passed on the first run." : `Passed on run ${tries}.`) : `Took ${tries} runs; three or fewer earns the third star.`);
  }
  return { stars, notes };
}
