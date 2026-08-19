# Personal Portfolio

My portfolio site - projects, technical background, and contact details.

**Live:** https://orenongil.com <!-- replace once the domain is attached -->

## Stack

React 19 and plain CSS, scaffolded with Create React App.

## Running locally

```bash
npm install
npm start        # http://localhost:3000
npm test         # headless component checks
npm run build    # production bundle → build/
```

## Structure

```
src/
  App.js            composition root — renders each section in order
  App.css           shared design tokens (color, width, radius, shadow)
  components/
    Navbar/ Hero/ Projects/ Skills/ Education/ Contact/
```

One folder per component, each holding its own `.js` and `.css`. Every component's root
element carries a `data-testid` matching its folder name.

Content that repeats - the project cards, skill groups, coursework - is defined as an
array at the top of its component and rendered with `map`, so adding an entry is a data
change rather than a block of copy-pasted JSX.

## The test

`src/App.test.js` reads the subdirectory names of `src/components` from disk and asserts
that each one appears in the rendered output. That makes the filesystem the source of
truth: creating a component folder and forgetting to wire it into `App.js` fails the
suite, which is the easiest mistake to make here and the hardest to notice by eye.

## Deployment

Cloudflare Pages builds from `main` on every push (`npm run build`, output in `build/`).
