var e=`function countLetters(text: string): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const ch of text) {
    counts[ch] = (counts[ch] ?? 0) + 1;
  }
  return counts;
}
`;export{e as default};