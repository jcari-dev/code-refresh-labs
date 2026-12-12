import { existsSync, readdirSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

/**
 * virtual:catalog lists each challenge's languages, so the site knows them without loading any code.
 */
function catalog(): Plugin {
  const id = "virtual:catalog";
  return {
    name: "catalog",
    resolveId: (source) => (source === id ? "\0" + id : undefined),
    load(resolved) {
      if (resolved !== "\0" + id) return;
      const langs: Record<string, string[]> = {};
      for (const challenge of readdirSync("challenges", { withFileTypes: true })) {
        if (!challenge.isDirectory()) continue;
        langs[challenge.name] = [];
        for (const lang of ["python", "javascript", "typescript", "sql"]) {
          if (existsSync(`challenges/${challenge.name}/${lang}`)) langs[challenge.name].push(lang);
        }
      }
      return `export const langs = ${JSON.stringify(langs)};`;
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), catalog()],
  worker: { format: "es" },
});
