# QA Code Review Exercise

Practice exercise for the Barti technical interview (May 13). The goal is to review the tests in `tests/legacy-tests.spec.ts`, identify all the problems, and refactor them in `tests/refactored-tests.spec.ts`.

## Setup

```bash
npm install
npx playwright install
```

## Project structure

```
qa-code-review/
├── tests/
│   ├── legacy-tests.spec.ts       ← Bad code to review
│   └── refactored-tests.spec.ts   ← Where you write your refactor
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── REVIEW-NOTES.md                ← Use this to write down findings
```

## Suggested workflow

1. **Open `tests/legacy-tests.spec.ts`** and read carefully without writing anything.
2. **Open `REVIEW-NOTES.md`** and write down every issue you find. Categorize them.
3. **Open `tests/refactored-tests.spec.ts`** and refactor applying your fixes.
4. **Bonus:** create a `pages/` folder with Page Objects, and a `fixtures/` folder with custom fixtures.

## Useful commands

```bash
npm test              # Run all tests
npm run test:ui       # Run with Playwright UI (great for debugging)
npm run test:headed   # See the browser running
npm run report        # View the HTML report
```

## Tip

Don't refactor right away. First **identify all the problems on paper** (in `REVIEW-NOTES.md`). That's exactly the exercise the interviewers will ask you to do: walk them through what you see.
