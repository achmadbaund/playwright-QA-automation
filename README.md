# Playwright QA Automation Project

Production-style QA automation project using Playwright and TypeScript to validate UI, API, and regression flows with CI/CD integration.

## Recruiter Snapshot (ATS-Friendly)
- **Role Fit:** QA Automation Engineer (Entry-Mid)
- **Core Skills:** Playwright, TypeScript, API Testing, UI Testing, Regression Testing, Cross-Browser Testing
- **Framework Design:** Page Object Model (POM), modular test structure, reusable test data
- **CI/CD:** GitHub Actions pipeline for automated test execution on push and pull request
- **Quality Focus:** Early bug detection, release confidence, and regression risk reduction

## Key Achievements
- Built an end-to-end automation framework covering UI, API, and smoke regression scenarios.
- Implemented positive and negative test cases to validate both happy path and error handling.
- Enabled cross-browser execution on Chromium, Firefox, and WebKit.
- Added HTML reporting and failure artifacts (trace, screenshot, video) for faster root-cause analysis.
- Integrated automated test runs in CI to support shift-left quality practices.

## Tech Stack
- Playwright
- TypeScript
- Node.js
- GitHub Actions

## Test Scope
- **UI Automation**
  - Successful login validation
  - Invalid login and error message handling
  - Homepage essential element checks
- **API Automation**
  - Status code validation
  - Response schema/basic payload integrity checks
- **Regression / Smoke**
  - Critical page and core component availability checks

## Project Structure
```text
playwright-qa-automation/
├── tests/
│   ├── ui/
│   │   ├── login.spec.ts
│   │   └── homepage.spec.ts
│   ├── api/
│   │   └── users.spec.ts
│   └── regression/
│       └── smoke.spec.ts
├── pages/
│   └── login.page.ts
├── utils/
│   └── test-data.ts
├── .github/workflows/test.yml
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Run Locally
```bash
npm install
npx playwright install
npx playwright test
```

## Useful Commands
```bash
npm run test:ui
npm run test:api
npm run test:regression
npm run report
```

## CI/CD Workflow
Every push and pull request to `main` triggers:
1. Dependency installation
2. Playwright browser installation
3. Full test execution
4. HTML report artifact upload

## Business Value
- Prevents regression defects before production release
- Improves release stability and confidence
- Reduces manual testing effort through repeatable automated checks

## CV / LinkedIn Ready Description
Designed and implemented a Playwright-based QA automation framework using TypeScript, covering UI, API, and regression scenarios with cross-browser execution and CI/CD integration through GitHub Actions to improve release quality and defect detection speed.
