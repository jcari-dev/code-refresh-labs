var e=`function sameLetters(a, b) {
  const counts = {};
  for (const ch of a) counts[ch] = (counts[ch] ?? 0) + 1;
  for (const ch of b) counts[ch] = (counts[ch] ?? 0) - 1;
  return Object.values(counts).every((n) => n === 0);
}
`;export{e as default};