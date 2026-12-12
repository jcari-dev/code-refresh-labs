# Code Refresh Labs

Five-minute coding warm-ups you can finish. Write a function, fix a small bug, or predict what code prints, in Python, JavaScript, TypeScript or SQL, right in the browser. No sign-up.

**[Try it at coderefresh.dev](https://coderefresh.dev/)**

<picture>
  <source media="(prefers-color-scheme: light)" srcset="docs/challenge-light.webp">
  <img src="docs/challenge-dark.webp" alt="A sliding-window challenge in Python. The prompt asks for the largest sum of k neighbouring numbers. The results panel reads 4 of 6 checks passed: two failing cases show their input, the expected answer in green and the returned answer in red, and each passing case sits on its own row with a tick.">
</picture>

## What's inside

- **A path, not a pile.** 96 challenges in 14 steps that build on each other, from first functions to hash maps, two pointers, sliding windows, running totals, stacks, binary search, recursion and SQL. Each step opens with a short lesson.
- **Three kinds of challenge.** Write it (72), fix the bug (16) and predict the output (8). Most come in Python, JavaScript and TypeScript; the SQL step has 7 of its own.
- **Feedback you can act on.** Every check shows its input, the expected answer and what your code returned, so a failing run points straight at the problem.
- **Stars for good habits.** Up to three per solve: one for solving, one for skipping the hint, and one for passing within three runs (two when fixing a bug). Predict challenges score by guesses. After a solve you can open a reference solution to compare.
- **Words.** A glossary of 63 programming terms in plain language, with examples of how to use each one to describe a problem precisely.
- **Dark or light.** Dark by default; one click switches, and the choice is remembered.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="docs/home-light.webp">
    <img src="docs/home-dark.webp" width="592" alt="The home page: the heading Five-minute coding warm-ups, a Continue button, progress of 16 of 96 solved, and a sample fix-the-bug card. The map of all 14 steps runs down the left.">
  </picture>
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="docs/phone-light.webp">
    <img src="docs/phone-dark.webp" width="171" alt="The same challenge on a phone: the prompt, an example, a hint, the code editor and the Run button stack in one column.">
  </picture>
</p>

## Easy to use

- Works on a phone or a laptop.
- In the editor, Tab indents and Shift+Tab outdents. Ctrl+Enter or Ctrl+S runs your code (Cmd on a Mac). Escape, then Tab, moves on to the Run button.
- Text clears 7:1 contrast in both themes, and pass and fail are marked with ✓ and ✗ as well as colour.
- Every control is a real button, link or form field, so the site works from the keyboard, and focus moves to each new page so screen readers start there.

## How it works

- Code runs in a Web Worker per language with a five-second limit, so a loop that never ends can't freeze the page or block the next run.
- Python runs on [Pyodide](https://pyodide.org/), SQL on [sql.js](https://sql.js.org/), and TypeScript is turned into JavaScript by [Sucrase](https://github.com/alangpierce/sucrase). Each loads only when a challenge needs it; Pyodide comes from the jsDelivr CDN the first time Python runs.
- The site is static: no server and no accounts. Progress, drafts and the theme are saved in the browser. Google Analytics counts visits; your code never leaves the browser.

## Run it locally

```sh
npm install
npm run dev      # local site at http://localhost:5173
npm run check    # every challenge: reference passes, starter doesn't, predict answers match
npm run lint
npm run build
```

## Add a challenge

Each challenge is a folder in `challenges/` with a `challenge.json`, a starter and a reference solution per language. [challenges/README.md](challenges/README.md) describes the format and the writing rules. Run `npm run check -- <id>` to test one challenge.

## Project layout

```text
challenges/        one folder per challenge, plus path.json for the order
scripts/check.ts   runs every reference and starter against its tests
src/pages/         Home, Unit, Challenge, Words and About
src/components/    the editor, the map, the theme switch
src/lib/           progress, stars, routing, the run queue, the theme
src/runners/       the Web Worker and the Python, JavaScript and SQL runners
```

## Deploy

`npm run deploy` builds the site and publishes `dist/` to the `gh-pages` branch, which GitHub Pages serves at [coderefresh.dev](https://coderefresh.dev/).

## Contributing

New challenges, fixes and tips are welcome. Open an issue with one of the templates, or send a pull request after `npm run check` passes.

## Built with

React 19, TypeScript, Vite, Tailwind CSS 4 and CodeMirror 6.

## License

[MIT](LICENSE). The challenges and their reference answers are covered too.
