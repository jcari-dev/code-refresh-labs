var e=`function encodeByLength(s) {
  return (s.match(/(.)\\1*/gs) ?? []).map((run) => run.length + run[0]).join("");
}
`;export{e as default};