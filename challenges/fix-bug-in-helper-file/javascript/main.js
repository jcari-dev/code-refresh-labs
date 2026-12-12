import { clean } from "./words.js";

function countWords(text) {
  const counts = {};
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const key = clean(word);
    counts[key] = (counts[key] ?? 0) + 1;
  }
  return counts;
}
