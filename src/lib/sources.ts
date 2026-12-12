/** Every starter file (about 6 kB gzipped), shipped with the page. Reference solutions load one at a time, after a solve. */
export const sources = import.meta.glob<string>(["/challenges/*/*/*", "!/challenges/*/*/*.solution.*"], {
  query: "?raw",
  import: "default",
  eager: true,
});
