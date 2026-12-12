const link = "text-good hover:underline";

export default function About() {
  return (
    <div className="max-w-2xl space-y-8 text-soft">
      <h1 className="text-3xl font-semibold tracking-tight text-ink">Why this exists</h1>
      <p className="text-lg">
        Some days you want to code without turning it into a grind. You want to sit down, write something small, and move on with your day. Code Refresh is for those days.
      </p>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-ink">How it works</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Short challenges you can finish in one sitting, in an order that builds up step by step.</li>
          <li>Three kinds: write a function, fix a small bug, or predict what code prints.</li>
          <li>Every solve earns up to three stars, so there is a reason to come back and do one better.</li>
          <li>Your code runs in your browser. Nothing you write is sent anywhere.</li>
        </ul>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-ink">Privacy</h2>
        <p>
          There are no accounts. Progress and drafts are saved in your browser only. The site uses Google Analytics to count visits and see which pages people use; it never sees your code.
        </p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-ink">Built with</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li><a className={link} href="https://pyodide.org/">Pyodide</a> runs Python in the browser.</li>
          <li><a className={link} href="https://sql.js.org/">sql.js</a> runs SQLite in the browser.</li>
          <li><a className={link} href="https://github.com/alangpierce/sucrase">Sucrase</a> turns TypeScript into JavaScript.</li>
          <li><a className={link} href="https://codemirror.net/">CodeMirror</a> is the editor.</li>
          <li><a className={link} href="https://react.dev/">React</a>, <a className={link} href="https://vite.dev/">Vite</a> and <a className={link} href="https://tailwindcss.com/">Tailwind CSS</a> build the site.</li>
        </ul>
      </section>
      <p>
        Ideas, new challenges and fixes are welcome on <a className={link} href="https://github.com/jcari-dev/code-refresh-labs">GitHub</a>.
      </p>
    </div>
  );
}
