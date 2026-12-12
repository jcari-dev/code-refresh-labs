/// <reference types="vite/client" />

declare module "virtual:catalog" {
  /** Languages each challenge offers, in display order. */
  export const langs: Record<string, import("./lib/format.ts").Lang[]>;
}
