function countLetters(text: string): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const ch of text) {
    counts[ch]++;
  }
  return counts;
}
