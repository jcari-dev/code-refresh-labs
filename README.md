# Code Refresh Labs

Five-minute coding warm-ups at [coderefresh.dev](https://coderefresh.dev/). Write a function, fix a small bug, or predict what code prints, in Python, JavaScript, TypeScript or SQL, right in the browser. No accounts.

## What's inside

- **A path, not a pile.** Fourteen steps that build on each other, from first functions to the patterns that show up everywhere: hash maps, two pointers, sliding windows, running totals, stacks, binary search, recursion and SQL. Each step opens with a short lesson.
- **Three kinds of challenge.** Write it, fix the bug (sometimes the bug sits in a helper file), and predict the output.
- **Stars.** Each solve earns up to three: one for solving, one for skipping the hint, and one for passing within three runs (write it) or two runs (fix the bug), or a first-guess answer (predict, which scores by guesses alone).
- **Words.** A glossary of programming terms in plain language, with examples of how to use each one to describe a problem precisely.

## How it works

- Code runs in a Web Worker per language, with a five-second limit, so a loop that never ends can't freeze the page.
- Python runs on [Pyodide](https://pyodide.org/), SQL on [sql.js](https://sql.js.org/), and TypeScript is turned into JavaScript by [Sucrase](https://github.com/alangpierce/sucrase). Each loads only when a challenge needs it.
- Progress and drafts are saved in the browser. The site uses Google Analytics for visit counts; code never leaves the browser.

## Develop

```
npm install
npm run dev      # local site
npm run check    # every challenge: reference passes, starter doesn't, answers match
npm run lint
npm run build
```

Challenges live in `challenges/`, one folder each; see [challenges/README.md](challenges/README.md) for the format.

## Contributing

New challenges, fixes and tips are welcome. Open an issue or a pull request, and run `npm run check` first.
