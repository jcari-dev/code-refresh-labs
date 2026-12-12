var e=`function groupWordsByLength(words) {
  const groups = {};
  for (const word of words) {
    groups[word.length] ??= [];
    groups[word.length].push(word);
  }
  return groups;
}
`;export{e as default};