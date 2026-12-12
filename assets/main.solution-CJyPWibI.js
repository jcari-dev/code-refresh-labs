var e=`function removeDiacritics(s) {
  return s.normalize("NFD").replace(/\\p{M}/gu, "");
}
`;export{e as default};