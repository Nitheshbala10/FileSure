# FileSure - Testing Documentation

## 1. Testing Objectives

The testing strategy evaluates application correctness,
search relevance, accessibility, reliability, performance
and cross-browser compatibility.

## 2. Testing Frameworks

- Vitest
- React Testing Library
- Playwright
- V8 Code Coverage
- Automated accessibility testing

## 3. Unit Testing

Unit tests cover:

- Search algorithms.
- Filtering and sorting.
- Company record validation.
- CSV ingestion.
- Query validation.
- Text normalization.
- Search relevance metrics.
- Formatting utilities.
- Performance utilities.
- Edge-case handling.

## 4. Integration Testing

Integration tests cover:

- Application rendering.
- Search input interaction.
- Search state management.
- Search result rendering.
- Component interaction.
- Error boundary behavior.

## 5. End-to-End Testing

The Playwright test suite verifies:

- Company directory loading.
- Exact company number search.
- Current and previous company name search.
- Fuzzy search.
- Abbreviation normalization.
- Invalid search queries.
- Combined search and filtering.
- Status filtering.
- Pagination.
- Keyboard interaction.
- Responsive layouts.
- Network failure recovery.
- Empty dataset rejection.
- Safe rendering of HTML-like input.
- Automated accessibility checks.

## 6. Recorded Cross-Browser Results

| Browser | Passed | Failed |
|---|---:|---:|
| Chromium | 20 | 0 |
| Firefox | 20 | 0 |
| WebKit | 20 | 0 |
| Mobile Chromium | 20 | 0 |
| Total | 80 | 0 |

Recorded execution time: 30.4 seconds.

Recorded E2E pass rate: 100%.

These results represent the previously completed local test run.

## 7. Recorded Code Coverage

| Metric | Previous | Improved |
|---|---:|---:|
| Statements | 75.94% | 91.14% |
| Branches | 67.34% | 85.20% |
| Functions | 79.06% | 86.86% |
| Lines | 75.90% | 91.25% |

## 8. Coverage Thresholds

Previously established mandatory thresholds:

- Statements: 80%.
- Branches: 70%.
- Lines: 80%.

The recorded coverage results exceed these thresholds.

Refer to vitest.config.ts for the authoritative configuration.

## 9. Running Tests

Run lint:

    npm run lint

Run coverage tests:

    npm run test:coverage

Run end-to-end tests:

    npm run test:e2e

Open the Playwright report:

    npx playwright show-report

Build the application:

    npm run build

## 10. Continuous Integration

GitHub Actions is configured to execute quality checks,
coverage tests, production builds and cross-browser tests.

## 11. Testing Limitations

Automated accessibility tests do not guarantee complete
WCAG compliance.

Mobile Chromium uses browser device emulation and does
not replace physical mobile-device testing.

Synthetic datasets do not represent all production data conditions.

Coverage does not guarantee the absence of defects.
