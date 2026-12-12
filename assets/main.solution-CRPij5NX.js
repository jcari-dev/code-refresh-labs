var e=`function zipTwoLists(a, b) {
  const n = Math.min(a.length, b.length);
  return a.slice(0, n).flatMap((x, i) => [x, b[i]]);
}
`;export{e as default};