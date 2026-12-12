# Challenges

Each challenge is a folder. `path.json` lists every challenge in the order people meet them, grouped into units that build on each other.

```
challenges/
  path.json
  reverse-string/
    challenge.json
    python/main.py               starter code people see
    python/main.solution.py      reference solution, shown on the site after a solve
    javascript/main.js
    javascript/main.solution.js
    typescript/main.ts           TypeScript may skip its solution; the JavaScript one is reused
```

A language is offered when its folder exists. Run `npm run check` (or `npm run check -- <id>` for one) before opening a pull request.

## challenge.json

| Field | Needed for | What it is |
|---|---|---|
| `title` | all | Plain words for what the code does. |
| `mode` | all | `write`, `fix` or `predict`. |
| `prompt` | all | One or two sentences. |
| `fn` | write, fix | The function the tests call, in snake_case. JavaScript and TypeScript use the camelCase form. |
| `tests` | all | `{"args": [...], "expected": ...}` per case. SQL uses one case with empty args and the expected rows. Predict uses `[]`. |
| `hint` | optional | One nudge, not the answer. |
| `lesson` | fix, predict | Shown after solving: what the bug was, or why the output is what it is. |
| `predict` | predict | Per language: `{"choices": [...], "answer": "..."}`. The answer must be exactly what the code prints. |

## Modes

- **write**: the starter has the function signature and a placeholder. The reference must pass every test; the starter must not.
- **fix**: the starter is working code with one small, realistic bug, fixable in one to three lines. It must run and fail at least one test. A fix can span up to three files; `words.solution.py` replaces `words.py` in the reference. JavaScript and TypeScript files share one scope, so link them with named imports only: `import { clean } from "./words.js"`.
- **predict**: `main` prints something. People pick what it prints. JavaScript output uses this style: `[1, 2]`, `{ a: 1 }`, nested strings in double quotes.
- **SQL**: `sql/setup.sql` creates and fills tables; `main.sql` is the starter query. The rows from the last statement are compared in order, so prompts say how to sort.

## Writing rules

- Write every prompt in your own words, and keep titles plain. Don't copy problems or names from practice sites.
- One idea per challenge; it should take about five minutes.
- Tests cover the edges: empty input, one item, negatives, ties.
- Return plain data (numbers, strings, lists, dictionaries); tuples are compared as lists.
