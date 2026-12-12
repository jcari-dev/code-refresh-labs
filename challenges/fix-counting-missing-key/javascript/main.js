function countLetters(text) {
  const counts = {};
  for (const ch of text) {
    counts[ch]++;
  }
  return counts;
}
