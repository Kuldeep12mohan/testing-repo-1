# greenfield-demo

A tiny Node project used to try the SDLC factory on an empty-style repository.

- `npm run build` checks the sources parse.
- `npm test` runs the tests (Node's built-in test runner, no dependencies).

## API

- `greet(name)` returns `Hello, <Name>!` with the name title-cased; an empty or missing name greets `world`.
- `titleCase(text)` trims, collapses whitespace and capitalizes each word (`"ada lovelace"` -> `"Ada Lovelace"`); non-strings give `""`.

```js
import { greet, titleCase } from "./src/index.js";
```

Layout: `src/` holds the code, `test/` the tests.
