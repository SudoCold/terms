# Terms

A Windows desktop glossary bringing finance, business, and MBA concepts into one quiet place to learn. Built with Electron, React, and Vite.

## Open the app

[**Download Terms 2.0.0 for Windows**](https://github.com/SudoCold/terms/releases/download/v2.0.0/Terms-2.0.0-Windows.exe), then double-click the downloaded file. This is a portable Windows x64 app: no installer, account, internet connection, or Node.js installation is needed to use it. The first launch may take a moment while the bundled runtime is extracted.

![The Terms glossary](docs/screenshots/library.png)

![A term definition](docs/screenshots/definition.png)

![Random ten with opened-term markers](docs/screenshots/random-ten.png)

## Inside

- 174 terms: 65 finance, 55 business, and 54 MBA concepts.
- A clickable alphabetical term list and a separate page for each definition.
- Original prose definitions in complete sentences, with more than one sentence where helpful.
- Search by name or abbreviation, including P/E, EBITDA, SWOT, and ROI.
- Subject and first-letter filters, plus ascending or descending sorting.
- Saved terms and the 50 most recently viewed terms, stored locally.
- A daily recommendation and a random term discovery button.
- Persistent purple highlights and “Opened” checkmarks for terms you have clicked.
- A **Reset clicked terms** button that clears all opened markers while preserving bookmarks and recent history.
- **Random 10** gives you up to ten unopened terms, with a progress indicator and a stable set you can open one by one.
- **Shuffle 10 terms** excludes every term you have already opened. If fewer than ten remain, it shows only those remaining terms; after you finish the glossary, reset clicked terms to start again.
- Keyboard navigation, visible focus states, reduced-motion support, and a compact layout.

Press **Ctrl+K** to focus search. Use **Back to all terms** on a definition page to return to the glossary. Click a bookmark to save or unsave a term.

Your saved terms and recent history are stored in Electron's local user data for this app, normally under `%APPDATA%/Terms` in the packaged version. The app makes no network requests during ordinary use. Moving the executable does not move the saved data to another computer.

Opened markers and your current random set are also saved locally and survive app restarts. Your random set changes only when you shuffle or choose **Reset and start again** on the completed-glossary screen. Version 2 imports the known recent visits from version 1 as opened terms on first use; resetting markers prevents those old visits from being imported again. Close version 1 before opening version 2 so both versions can use the same local app data.

## Develop

Use Node.js 22.12 or later.

```powershell
npm ci
npm run setup
npm run desktop
```

`npm run dev` opens a development server at `http://127.0.0.1:5173` for browser-based UI work. `npm start` opens the last production build in Electron; run `npm run build` after changing source files.

```powershell
npm test
npm run build
npm run test:desktop
npm run test:learning
npm run package
node scripts/smoke-portable.mjs
```

Packaging writes the single portable executable and the unpacked application to `release/`. Download caches stay inside `.cache/`. The generated executable is unsigned.

The desktop integration test exercises the actual Electron window with Playwright. It uses a separate profile in `.cache/test-profile`, writes screenshots to `test-results/`, and does not change the app's ordinary user data. To run the same checks against the packaged application:

```powershell
node scripts/smoke-test.mjs release/win-unpacked/Terms.exe
```

## Edit the glossary

The content lives in `src/data/terms.js`. Each source line contains a term name, optional abbreviation, and definition separated by vertical bars. Definitions are rendered as plain text. Keep IDs unique when adding terms; the tests check content integrity and filtering behavior.

The explanations are introductory learning material. Reference sources consulted include the SEC's [Investor.gov glossary](https://www.investor.gov/introduction-investing/investing-basics/glossary) and its [P/E ratio entry](https://www.investor.gov/introduction-investing/investing-basics/glossary/price-earnings-pe-ratio). The definitions are original summaries, rather than reproduced source text.

The desktop shell follows [Electron's security guidance](https://www.electronjs.org/docs/latest/tutorial/security): isolated contexts, renderer sandboxing, disabled Node.js integration in the renderer, a restrictive content security policy, and blocked external navigation.
