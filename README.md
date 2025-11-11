# TestAssignment

**UI Test Automation with Playwright**

This repository contains UI test automation for the **OrangeHRM demo application** using **Playwright** with a modern, scalable framework structure following best practices.

## Table of Contents

- [Introduction](#introduction)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Test Execution](#test-execution)
- [Configuration](#configuration)
- [Framework Architecture](#framework-architecture)
- [CI/CD Integration](#cicd-integration)

---

## Introduction

This project uses **Playwright** to perform automated testing on the **OrangeHRM demo application**. The framework is structured following industry best practices with a clean separation of concerns, making it maintainable and scalable.

### Features

- ✅ **Multi-environment support** (dev, staging) with environment-specific configurations
- ✅ **Cross-browser testing** (Chromium, Firefox, WebKit)
- ✅ **Page Object Model (POM)** with BasePage pattern for code reusability
- ✅ **Data-driven testing** using JSON test data files
- ✅ **Comprehensive logging** system for better debugging
- ✅ **Custom fixtures** for test setup and authentication
- ✅ **Random browser testing** script for varied test execution
- ✅ **Tag-based test execution** (@smoke, @regression, @ui, @login)
- ✅ **CTRf report** generation for test results
- ✅ **TypeScript** for type safety and better IDE support

---

## Project Structure

```
TestAssignment/
├── resource/                    # Test resources
│   ├── environments/           # Environment configurations
│   │   ├── dev.json
│   │   └── staging.json
│   └── testdata/              # Test data files
│       ├── login.json
│       └── search.json
├── src/
│   ├── fixture/                # Playwright fixtures
│   │   └── fixture.ts         # Custom test fixtures
│   ├── helper/                # Helper utilities
│   │   ├── environment.ts    # Environment configuration manager
│   │   ├── global-setup.ts   # Global test setup
│   │   └── logger.ts         # Logging utility
│   ├── hooks/                 # Browser context hooks
│   │   └── browserContextFixture.ts
│   └── pages/                 # Page Object Model
│       ├── base/
│       │   └── BasePage.ts    # Base page class
│       ├── HomePage.ts        # Home page object
│       └── LoginPage.ts       # Login page object
├── scripts/                    # Utility scripts
│   └── random-browser.js      # Random browser test runner
├── tests/                      # Test files
│   └── ui/
│       ├── Admin.spec.ts      # Admin page tests
│       └── Login.spec.ts      # Login tests
├── playwright.config.ts        # Playwright configuration
├── tsconfig.json              # TypeScript configuration
└── package.json               # Project dependencies
```

---

## Getting Started

### Prerequisites

- **Node.js** (version 16 or later)
- **npm** (Node Package Manager)
- **Playwright** browsers (installed automatically)

### Installation Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/vietlq4/TestAssignment.git
   cd TestAssignment
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install chromium
   # Or install all browsers:
   npx playwright install
   ```

---

## Test Execution

### Basic Commands

**Run all tests in dev environment:**
```bash
npm test
# or
npm run test:dev
```

**Run tests in staging environment:**
```bash
npm run test:staging
```

**Run tests with visible browser (headed mode):**
```bash
npm run test:dev:headed
npm run test:staging:headed
```

**Run tests on random browser:**
```bash
npm run test:random
npm run test:dev:random
npm run test:staging:random
```

**View test report:**
```bash
npm run report
```

### Advanced Options

**Run tests on specific browser:**
```bash
npm test -- --project=chromium
npm test -- --project=firefox
npm test -- --project=webkit
```

**Run tests by tag:**
```bash
npm test -- --grep @smoke
npm test -- --grep @regression
npm test -- --grep @login
```

**Run specific test file:**
```bash
npm test -- tests/ui/Login.spec.ts
```

**Run in debug mode:**
```bash
npm test -- --debug
```

**Run in UI mode:**
```bash
npm test -- --ui
```

---

## Configuration

### Environment Configuration

Environment-specific settings are stored in `resource/environments/`:

- **dev.json** - Development environment configuration
- **staging.json** - Staging environment configuration

Each environment file contains:
```json
{
  "baseUrl": "https://example.com",
  "apiUrl": "https://api.example.com",
  "timeout": 30000,
  "headless": true,
  "viewport": {
    "width": 1280,
    "height": 720
  },
  "users": {
    "admin": {
      "username": "Admin",
      "password": "admin123"
    }
  }
}
```

The environment is selected via the `test_env` environment variable:
```bash
test_env=dev npm test
test_env=staging npm test
```

### Test Data

Test data files are located in `resource/testdata/`:
- `login.json` - Login test scenarios
- `search.json` - Search test scenarios

### Playwright Configuration

The `playwright.config.ts` file contains:
- Browser projects (Chromium, Firefox, WebKit)
- Test timeout settings
- Retry configuration
- Reporter settings (list, CTRf, HTML, blob)
- Global setup configuration

---

## Framework Architecture

### Page Object Model (POM)

The framework uses the **Page Object Model** pattern with a **BasePage** class:

- **BasePage** (`src/pages/base/BasePage.ts`): Contains common page methods and utilities
- **Page Objects** (`src/pages/*.ts`): Extend BasePage and contain page-specific methods
- **Benefits**: Code reusability, maintainability, and separation of concerns

### Helper Utilities

- **Environment Helper** (`src/helper/environment.ts`): Manages environment configurations and provides access to environment-specific settings
- **Logger** (`src/helper/logger.ts`): Provides structured logging with different log levels and contexts
- **Global Setup** (`src/helper/global-setup.ts`): Handles pre-test setup (e.g., loading environment variables)

### Fixtures

Custom Playwright fixtures (`src/fixture/fixture.ts`) provide:
- **signIn**: Pre-authenticated page fixture
- **authenticatedPage**: Page with user already logged in
- **userInfo**: User credentials from environment configuration

### Test Organization

Tests are organized by feature/area:
- `tests/ui/` - UI test specifications
- Tests use tags for categorization: `@smoke`, `@regression`, `@ui`, `@login`
- Data-driven tests load scenarios from JSON files

### Logging

The logger provides:
- Multiple log levels: DEBUG, INFO, WARN, ERROR
- Context-specific logging (PAGE, TEST, STEP)
- Timestamped messages
- Formatted output for better readability

Example usage:
```typescript
logger.pageInfo('Navigating to page', 'LoginPage');
logger.testInfo('Starting test', 'LoginTest');
```

---

## CI/CD Integration

This project is integrated with **GitHub Actions** for continuous integration and continuous deployment. The workflow automatically runs tests on push, pull requests, and on a scheduled basis.

### Workflow Overview

The CI/CD pipeline uses a **simplified single-job approach** with a matrix strategy to run tests across all browsers in parallel.

**Location**: `.github/workflows/playwright.yml`

### Triggers

The workflow is triggered on:
- **Push** to `main` or `master` branches
- **Pull Request** to `main` or `master` branches
- **Schedule**: Daily at 00:50 UTC

### Test Execution Strategy

The workflow uses conditional logic to run different test suites based on the trigger:

- **Pull Requests**: Runs `@smoke` tests only (fast feedback)
- **Scheduled**: Runs `@regression` tests (comprehensive testing)
- **Push**: Runs all tests (full test suite)

### Browser Matrix

Tests run in parallel across all browsers:
- Chromium
- Firefox
- WebKit

### Workflow Steps

1. **Checkout Code**: Clones the repository
2. **Setup Node.js**: Uses the latest LTS version
3. **Install Dependencies**: Runs `npm ci` and installs Playwright browsers
4. **Run Tests**: Executes tests based on trigger type
5. **Publish Test Summary**: Generates CTRf report summary
6. **Upload Artifacts**: Uploads test reports and CTRf reports (retained for 7 days)

### Viewing Results

1. Go to the **Actions** tab in your GitHub repository
2. Click on the workflow run you want to view
3. Check the job status and test results
4. Download artifacts from the **Artifacts** section to view:
   - HTML test reports (`playwright-report/`)
   - CTRf reports (`ctrf/`)

### Artifacts

Each workflow run generates:
- **Test Reports**: HTML reports with screenshots and traces
- **CTRf Reports**: Structured test results in JSON format
- **Artifact Naming**: `test-results-{browser}-{run_number}`

### Benefits

- ✅ **Fast Feedback**: Smoke tests on PRs provide quick validation
- ✅ **Comprehensive**: Regression tests ensure full coverage
- ✅ **Parallel Execution**: All browsers tested simultaneously
- ✅ **Artifact Retention**: Reports available for 7 days
- ✅ **Simplified Maintenance**: Single job configuration

---

## Best Practices

1. **Page Objects**: All page interactions should be in page object classes
2. **Test Data**: Use JSON files in `resource/testdata/` for data-driven tests
3. **Environment Config**: Store environment-specific settings in `resource/environments/`
4. **Logging**: Use the logger for important actions and debugging
5. **Tags**: Use appropriate tags for test categorization
6. **Fixtures**: Leverage custom fixtures for common test setup

---

## Troubleshooting

### Browser Installation Issues

If browsers fail to install:
```bash
npx playwright install --force
```

### Environment Variable Issues

Ensure the `test_env` variable is set correctly:
```bash
# Check current environment
echo $test_env

# Set environment
export test_env=dev
```

### Test Timeout Issues

Adjust timeout in `playwright.config.ts` or use environment configuration:
```typescript
expect: {
  timeout: 30000
}
```

---

## Contributing

1. Follow the existing code structure and patterns
2. Add appropriate tags to tests
3. Update test data files when adding new scenarios
4. Use the logger for debugging information
5. Ensure tests are data-driven where possible

---

## License

ISC
