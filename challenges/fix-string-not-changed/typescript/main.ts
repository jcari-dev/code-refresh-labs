function makeSlug(title: string): string {
  let slug = title.toLowerCase();
  slug.replaceAll(" ", "-");
  return slug;
}
