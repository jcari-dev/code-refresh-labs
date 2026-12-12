var e=`function makeSlug(title: string): string {
  let slug = title.toLowerCase();
  slug = slug.replaceAll(" ", "-");
  return slug;
}
`;export{e as default};