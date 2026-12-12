import { clean } from "./words.ts";

function countWords(text: string): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const key = clean(word);
    counts[key] = (counts[key] ?? 0) + 1;
  }
  return counts;
}
