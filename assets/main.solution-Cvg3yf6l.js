var e=`function stringToBinary(s) {
  return [...s].map((c) => c.charCodeAt(0).toString(2).padStart(8, "0")).join(" ");
}
`;export{e as default};