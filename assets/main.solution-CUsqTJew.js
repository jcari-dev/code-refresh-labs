var e=`function countLetters(text) {
  const counts = {};
  for (const ch of text) {
    counts[ch] = (counts[ch] ?? 0) + 1;
  }
  return counts;
}
`;export{e as default};