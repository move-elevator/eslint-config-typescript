# @move-elevator/eslint-config-typescript

A shareable Eslint configuration for TypeScript projects.

## Installation

```bash
npm i -D @move-elevator/eslint-config-typescript
```

### Peer Dependencies

This package requires the following peer dependencies:

```bash
npm i -D @eslint/js eslint eslint-plugin-perfectionist eslint-plugin-prefer-arrow-functions globals typescript typescript-eslint
```

## Usage

Create an Eslint config file like `eslint.config.mjs` in your project root and extend this configuration:

```javascript
import config from '@move-elevator/eslint-config-typescript'

export default [
  ...config,
  {
    // your custom rules
  }
]
```

### Type-aware linting

`.ts` files are linted with type information, so every linted `.ts` file must be covered by a
`tsconfig.json`. The [project service](https://typescript-eslint.io/packages/parser#projectservice)
uses the nearest `tsconfig.json` above each file. A file that no `tsconfig.json` includes fails with
"was not found by the project service": add it to a tsconfig `include`, or add it to the ESLint
`ignores`. Plain `.js`/`.mjs` files (e.g. `eslint.config.mjs`, `vite.config.mjs`) are not type-checked
and need no tsconfig.

Relative paths are resolved from the working directory, so run ESLint from the project root. If you run
it from elsewhere, set the root yourself:

```javascript
{
  languageOptions: {
    parserOptions: { tsconfigRootDir: import.meta.dirname },
  },
}
```

Type-aware linting builds a TypeScript program and is noticeably slower than plain linting (roughly twice
as long on a typical project).

## What's Included

This configuration extends:

- `@eslint/js` recommended rules
- `typescript-eslint` recommended rules (`.js`, `.mjs` and `.ts`)
- `typescript-eslint` strict-type-checked rules (`.ts` only)
- `eslint-plugin-perfectionist` alphabetical sorting rules

Additional rules:

- `no-undef`: error (disabled for `.ts` files — TypeScript resolves identifiers itself)
- `prefer-arrow-functions/prefer-arrow-functions`: error
- `quotes`: single quotes required
- `semi`: no semicolons

Complexity limits:

- `complexity`: 15 — above that a function has too many paths to test and review; the ESLint default
  of 20 lets real outliers through, 10 flags readable handlers with a few guard clauses
- `max-depth`: 4 — deeper nesting is a sign to return early or extract a function
- `max-lines`: 300 (without blank lines and comments) — a module that does one thing fits; larger
  files are usually several components in one
- `max-lines-per-function` is not enabled: `describe()` blocks in tests exceed any useful limit, and long
  functions in source code are already caught by `complexity`

Deviations from strict-type-checked:

- `@typescript-eslint/no-confusing-void-expression`: `ignoreArrowShorthand` — `items.forEach(item => item.remove())` is the house arrow-function style
- `@typescript-eslint/no-unnecessary-boolean-literal-compare`: off — explicit `=== true` / `=== false` comparisons are the house style
- `@typescript-eslint/restrict-template-expressions`: `allowNumber` — numbers in templates like `` `${width}px` `` are everyday DOM code
- `@typescript-eslint/unbound-method`: off in `*.test.ts` and `*.spec.ts` — `expect(object.method).toHaveBeenCalled()` is not an unbound call

## License

[MIT](LICENSE.md)
