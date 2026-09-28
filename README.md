# Personal Portfolio

My portfolio site - projects, technical background, and contact details.

**Live:** https://orenongil.com <!-- replace once the domain is attached -->

## Stack

React 19 and plain CSS, in TypeScript, built with Vite. Linted with oxlint.

## Running locally

```bash
npm install
npm run dev      # http://localhost:5173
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
  main.tsx          entry point — mounts App into #root
  App.tsx           composition root — renders each section in order
  App.css           shared design tokens (color, width, radius, shadow)
  index.css         font stack
  components/
    Navbar/ Hero/ Projects/ Skills/ Education/ Contact/
```

One folder per component, each holding its own `.tsx` and `.css`. Every component's root
element carries a `data-testid` matching its folder name.

Content that repeats - the project cards, skill groups, coursework - is defined as an
array at the top of its component and rendered with `map`, so adding an entry is a data
change rather than a block of copy-pasted JSX.

## Tests

**There are currently none.** `src/App.test.js` ran under Create React App's bundled
Jest, which went away with `react-scripts`; a Vitest setup hasn't been wired up yet.

The old test is still in history and worth restoring - it read the subdirectory names of
`src/components` from disk and asserted each appeared in the rendered output, making the
filesystem the source of truth. Creating a component folder and forgetting to wire it
into `App.tsx` failed the suite, which is the easiest mistake to make here and the
hardest to notice by eye.

```bash
git show a378fe2:src/App.test.js
```

Restoring it needs `vitest` and `jsdom` installed, `"node"` added to the `types` array in
`tsconfig.app.json` (it imports `fs/promises`, and setting `types` explicitly disables
TypeScript's default auto-inclusion of `@types/*`), and its `__dirname` replaced with
`fileURLToPath(new URL('.', import.meta.url))`, which does not exist under ESM.

## Deployment

Cloudflare Pages builds from `main` on every push (`npm run build`, output in `dist/`).
