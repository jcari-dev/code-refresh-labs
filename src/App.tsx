import { useEffect, useRef } from "react";
import { challenges, units } from "./lib/challenges.ts";
import { useRoute } from "./lib/router.ts";
import { SideMap } from "./components/SideMap.tsx";
import { ThemeToggle } from "./components/ThemeToggle.tsx";
import About from "./pages/About.tsx";
import Challenge from "./pages/Challenge.tsx";
import Home from "./pages/Home.tsx";
import Unit from "./pages/Unit.tsx";
import Words from "./pages/Words.tsx";

function page(route: string[]): [string, React.ReactNode] {
  const [section, id = ""] = route;
  if (section === "challenge") return [challenges.get(id)?.title ?? "Not found", <Challenge id={id} />];
  if (section === "unit") return [units.find((u) => u.id === id)?.title ?? "Not found", <Unit id={id} />];
  if (section === "words") return ["Vocabulary", <Words />];
  if (section === "why") return ["Why this exists", <About />];
  return ["", <Home />];
}

export default function App() {
  const route = useRoute();
  const [title, content] = page(route);
  const key = route.join("/");
  const drawer = useRef<HTMLDialogElement>(null);
  const firstLoad = useRef(true);

  useEffect(() => {
    document.title = title ? `${title} · Code Refresh Labs` : "Code Refresh Labs · Five-minute coding warm-ups";
    drawer.current?.close();
    window.scrollTo(0, 0);
    // Moving focus to the new page lets screen readers announce it; the first load keeps the browser's own focus.
    if (!firstLoad.current) document.getElementById("main")?.focus({ preventScroll: true });
    firstLoad.current = false;
  }, [title, key]);

  return (
    <div className="overflow-x-clip lg:grid lg:grid-cols-[18rem_minmax(0,1fr)]">
      <a href="#main" onClick={(e) => (e.preventDefault(), document.getElementById("main")?.focus())} className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-30 focus:rounded focus:bg-chip focus:px-3 focus:py-2">
        Skip to content
      </a>
      <aside className="sticky top-0 hidden h-dvh overflow-y-auto border-r border-edge bg-side lg:block">
        <SideMap route={route} />
      </aside>
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-edge bg-page/75 px-5 py-3 backdrop-blur-md lg:hidden">
        <a href="#/" className="font-semibold tracking-tight text-ink">Code Refresh <span className="text-good">Labs</span></a>
        <div className="flex items-center gap-2">
          <ThemeToggle className="inline-flex" />
          <button type="button" onClick={() => drawer.current?.showModal()} className="rounded-lg border border-line px-3 py-1.5 text-sm text-body hover:border-line-strong focus-visible:outline-2 focus-visible:outline-emerald-700">
            Map
          </button>
        </div>
      </header>
      <dialog
        ref={drawer}
        aria-label="Map"
        onClick={(e) => e.target === e.currentTarget && drawer.current?.close()}
        className="m-0 h-dvh max-h-none w-80 max-w-[85vw] overflow-y-auto border-r border-edge bg-side p-0 text-body backdrop:bg-black/60"
      >
        <button type="button" onClick={() => drawer.current?.close()} className="absolute top-3 right-3 rounded-lg px-2 py-1 text-sm text-muted hover:text-ink">
          Close
        </button>
        <SideMap route={route} />
      </dialog>
      <main id="main" tabIndex={-1} className="mx-auto min-h-dvh w-full max-w-6xl px-5 py-8 outline-none sm:py-12 lg:px-10">
        {content}
      </main>
    </div>
  );
}
