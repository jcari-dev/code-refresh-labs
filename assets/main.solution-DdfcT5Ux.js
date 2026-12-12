var e=`function firstUniqueCharacter(s) {
  const counts = {};
  for (const ch of s) counts[ch] = (counts[ch] ?? 0) + 1;
  for (const ch of s) {
    if (counts[ch] === 1) return ch;
  }
  return "";
}
`;export{e as default};