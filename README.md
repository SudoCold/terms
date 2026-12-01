# Terms

A Windows desktop glossary bringing finance, business, MBA, accounting, investing, management, sales, marketing, board governance, and venture capital concepts into one quiet place to learn. Built with Electron, React, and Vite.

## License

Terms is open source under the [MIT License](LICENSE). You may use, modify, share, and sell copies, provided you retain the copyright and license notices. Third-party dependencies retain their own licenses.

## Open the app

[**Download Terms 3.0.4 for Windows**](https://github.com/SudoCold/terms/releases/download/v3.0.4/Terms-3.0.4-Windows.exe), then double-click the downloaded file. This is a portable Windows x64 app: no installer, account, internet connection, or Node.js installation is needed to use it. The first launch may take a moment while the bundled runtime is extracted.

![The Terms glossary](docs/screenshots/library.png)

![A term definition](docs/screenshots/definition.png)

![The Accounting subject](docs/screenshots/accounting.png)

![The Investing subject](docs/screenshots/investing.png)

![The Management subject](docs/screenshots/management.png)

![The new Sales subject](docs/screenshots/sales.png)

![The new Marketing subject](docs/screenshots/marketing.png)

![Board of Directors Essentials](docs/screenshots/board.png)

![Venture Capital](docs/screenshots/venture-capital.png)

![Random ten with opened-term markers](docs/screenshots/random-ten.png)

## Inside

- 1,000 terms: 100 each in Finance, Business, MBA, Accounting, Investing, Management, Sales, Marketing, Board of Directors Essentials, and Venture Capital.
- All 1,000 definitions rewritten in version 3.0.4 with simpler words and familiar situations, such as shop bills, teamwork, pizza slices, and saving money.
- A clickable alphabetical term list and a separate page for each definition.
- Original, kid-friendly explanations of one or two sentences each, with at most 40 words per definition and important distinctions preserved.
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

Opened markers and your current random set are also saved locally and survive app restarts. Your random set changes only when you shuffle or choose **Reset and start again** on the completed-glossary screen. The app imports known recent visits from version 1 as opened terms on first use; resetting markers prevents those old visits from being imported again.

Close earlier versions before opening version 3.0.4. All 1,000 terms from version 3.0.3 retain their IDs, names, abbreviations, and subjects; their definitions now use simpler language. Saved terms, recent history, opened markers, and your current Random 10 set carry over because the local storage format and term IDs are unchanged. No progress reset is needed.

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

The glossary is assembled in `src/data/terms.js`, which contains the original four subjects. Other subjects live in `src/data/investing.js`, `src/data/management.js`, `src/data/sales.js`, `src/data/marketing.js`, `src/data/board.js`, and `src/data/venture-capital.js`. Each source line contains a term name, optional abbreviation, and definition separated by vertical bars. Definitions are rendered as plain text. Keep names and IDs unique across all subjects when adding terms; the tests check content integrity, filtering, definition length, and compatibility with earlier saved progress.

The explanations are introductory learning material. Reference sources consulted include the SEC's [Investor.gov glossary](https://www.investor.gov/introduction-investing/investing-basics/glossary) and its [P/E ratio entry](https://www.investor.gov/introduction-investing/investing-basics/glossary/price-earnings-pe-ratio). The definitions are original summaries, rather than reproduced source text.

Additional references for the expanded glossary include OpenStax's [Principles of Finance](https://openstax.org/books/principles-finance/pages/index), [Principles of Management](https://openstax.org/books/principles-management/pages/1-introduction), [Principles of Marketing](https://openstax.org/books/principles-marketing/pages/1-1-marketing-and-the-marketing-process), [Financial Accounting](https://openstax.org/books/principles-financial-accounting/pages/1-why-it-matters), and [Managerial Accounting](https://openstax.org/books/principles-managerial-accounting/pages/1-why-it-matters), along with the IFRS Foundation's [IAS 2 inventory guidance](https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/). Accounting treatments can differ by reporting framework; definitions identify relevant distinctions where helpful.

The desktop shell follows [Electron's security guidance](https://www.electronjs.org/docs/latest/tutorial/security): isolated contexts, renderer sandboxing, disabled Node.js integration in the renderer, a restrictive content security policy, and blocked external navigation.

References consulted for version 3.0.1 include Investor.gov's [dollar-cost averaging explanation](https://www.investor.gov/introduction-investing/investing-basics/glossary/dollar-cost-averaging) and [stop-order guidance](https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-15), plus OpenStax's [management functions overview](https://openstax.org/books/introduction-business/pages/6-summary-of-learning-outcomes) and [planning process](https://openstax.org/books/principles-management/pages/17-2-the-planning-process). Investment definitions explain concepts and limitations rather than recommend particular investments.

References consulted for version 3.0.2 include OpenStax's [personal selling process](https://openstax.org/books/principles-marketing/pages/15-3-steps-in-the-personal-selling-process), [marketing communications concepts](https://openstax.org/books/principles-marketing/pages/13-key-terms), and [digital marketing concepts](https://openstax.org/books/principles-marketing/pages/16-key-terms), Huthwaite International's [SPIN methodology](https://www.huthwaiteinternational.com/spin-methodology), and MEDDICC's [qualification framework overview](https://meddicc.com/meddpicc-sales-methodology-and-process). Sales and marketing metrics should use explicitly defined scopes, periods, and attribution rules.

References consulted for version 3.0.3 include the OECD's [board responsibilities principles](https://www.oecd.org/en/publications/2023/09/g20-oecd-principles-of-corporate-governance-2023_60836fcb/full-report/component-8.html), NVCA's [model financing documents](https://nvca.org/model-legal-documents/), Y Combinator's [SAFE overview and documents](https://www.ycombinator.com/safe), and ILPA's [fund partnership principles](https://ilpa.org/industry-guidance/principles-best-practices/ilpa-principles/). These are introductory explanations: governance rules vary by jurisdiction, and financing rights depend on the actual agreements.
