# BookCart Playwright Automation Framework

## Tech Stack
- Playwright
- TypeScript
- Page Object Model
- API + UI + Integration tests

## Setup
```bash
npm install
npx playwright install
Run Tests
bash

npx playwright test
npx playwright test --grep @ui
npx playwright test --grep @api
npx playwright test --grep @integration
Environment Config
Update .env file for URLs and credentials.

CI Pipeline
GitHub Actions runs UI, API, and Integration tests.
Reports are uploaded as artifacts.