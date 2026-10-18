# Personal Portfolio

My portfolio site - projects, technical background, and contact details.

**Live:** https://orenongil.com <!-- replace once the domain is attached -->

## Stack

React 19 and plain CSS, in TypeScript, built with Vite. Linted with oxlint. Tested with
Vitest and Testing Library in jsdom.

## Running locally

```bash
npm install
npm run dev      # http://localhost:5173
npm test         # vitest in watch mode; `npx vitest run` for a single pass
npm run lint     # oxlint
npm run build    # tsc -b && vite build, output in dist/
npm run preview  # serve the production build locally
```

Typecheck on its own with `npx tsc -b`. Note that `tsc --noEmit` is *not* equivalent
here: `tsconfig.json` is solution-style (`"files": []` plus references to
`tsconfig.app.json` and `tsconfig.node.json`), so a plain `--noEmit` run at the root
checks nothing and exits clean. Build mode (`-b`) is what walks the references. Add
`--force` to bypass the `.tsbuildinfo` cache.

## Structure

```
src/
  main.tsx          entry point - mounts App into #root
  App.tsx           composition root - renders each section inside ThemeProvider
  ThemeContext.tsx  theme state - picks the initial theme, applies it to <html>
  App.css           design tokens (color, width, radius, shadow) for both themes
  index.css         font stack
  components/
    Navbar/ Hero/ Projects/ Skills/ Education/ Contact/ ThemeToggle/
tests/              Vitest suites
setupVitest.ts      registers the jest-dom matchers
```

One folder per component, each holding its own `.tsx` and `.css`.

Content that repeats - the project cards, skill groups, coursework - is defined as an
array at the top of its component and rendered with `map`, so adding an entry is a data
change rather than a block of copy-pasted JSX.

## Theme

The site follows the OS colour preference (`prefers-color-scheme`) until the visitor uses
the toggle. From then on their choice is saved in `localStorage` and takes priority.
Nothing is saved before that click, so a visitor who never chose keeps following their OS.

## Tests

- `tests/ThemeToggle.test.tsx` - how the initial theme is chosen (stored choice vs. OS
  preference) and what a click changes: the toggle state, `data-theme` on `<html>`, and
  the saved choice.
- `tests/App.test.tsx` - every in-page `#anchor` link points at an element that exists.

jsdom doesn't implement `matchMedia`, so each test stubs it with `vi.stubGlobal`.

## CI and deployment

GitHub Actions runs the build and the test suite on every push
(`.github/workflows/ci.yml`).

Cloudflare Pages builds from `main` on every push (`npm run build`, output in `dist/`).
It deploys independently of CI, so a failing CI run does not block a deploy.
