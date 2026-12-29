# Snap Notes

[![CI](https://github.com/abbas-4/Snap-Notes/actions/workflows/ci.yml/badge.svg)](https://github.com/abbas-4/Snap-Notes/actions/workflows/ci.yml)

A flashcard app with spaced repetition and study analytics. It runs entirely in the browser: no
account, no server, nothing to install.

**[Try it here](https://abbas-4.github.io/Snap-Notes/)**

![The Snap Notes analytics page with sample data, showing study totals and a chart of cards reviewed](docs/screenshot.jpg)

## What it does

- **Review** schedules each card for the day you are about to forget it.
- **Study, Quiz, Learn and Match** are four more ways to practise the same cards.
- **Decks** keep subjects apart, and every mode can run on a single deck.
- **Analytics** shows accuracy, streaks, goals, weak cards and what to study next.
- **Import and export** back up your cards as a JSON file.

## How it is built

React 19, TypeScript (strict), Vite, Tailwind CSS, React Router and Zod. Tested with Vitest and
React Testing Library, and deployed to GitHub Pages by GitHub Actions.

Parts worth a look:

- **[Spaced repetition](src/domain/srs.ts)**: an SM-2-inspired scheduler written as pure functions
  that take the current time as an argument, so every rule can be tested.
- **[Analytics](src/domain/analytics.ts)**: every figure is calculated from recorded study sessions.
  The charts are hand-drawn SVG with keyboard support. [How it works](docs/analytics.md).
- **[Storage](src/storage/localStore.ts)**: everything saved is validated on the way in and out. If
  saved cards cannot be read, they are left untouched and offered as a download.
- **[Migration](src/storage/migrations.ts)**: this began as a
  [single HTML file](legacy/index.html). Cards saved in that version move over on the first visit,
  and the originals are never changed.

```
src/domain/     Study logic: scheduling, quiz and match rounds, analytics. No React.
src/storage/    localStorage, validation, import/export, migration
src/ui/         React pages and components
legacy/         The original single-file app, still published at /legacy/index.html
```

## Run it locally

You need Node.js 24.

```bash
git clone https://github.com/abbas-4/Snap-Notes.git
cd Snap-Notes
npm ci
npm run dev
```

`npm test` runs the tests, `npm run lint` checks the code, and `npm run build` makes a production
build.

## License

[MIT](LICENSE)
