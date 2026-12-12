function countVowels(s) {
  return (s.match(/[aeiou]/gi) ?? []).length;
}
