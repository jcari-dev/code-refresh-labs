var e=`function applyBackspaces(text) {
  const typed = [];
  for (const ch of text) {
    if (ch === "#") typed.pop();
    else typed.push(ch);
  }
  return typed.join("");
}
`;export{e as default};