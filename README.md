# Recruitment task - Test Automation Engineer

This repository is a slice of our Cypress-based automated testing framework.
It contains a few e-commerce UI tests and one API test suite.

## Structure

```
cypress/
  e2e/TEST/            specs (Ecom - UI, Services - API)
  elements/pages/      Page Objects (action and validation methods)
  elements/helpers/    helper functions
  fixtures/Ecom/       selectors (*Const.js files)
  fixtures/testData/   test data
  fixtures/API/        API endpoints
  support/             global Cypress configuration
cypress.config.js      run configuration
```

Conventions we use on the team:

- Page Objects are separate for each platform. Methods start with `press*`, `select*`, `type*`, `validate*`, and so on,
  log what they do via `cy.log()`, and return `this` (method chaining).
- Selectors live in `*Const.js` files, data in `testData` files, and endpoint URLs in `fixtures/API`.
- Every test name includes a ticket id in the format `[S4D-XXXXX]`.
- Secrets do not go into the repository.

## Task

Review the code as if you were doing a code review of a pull request from a teammate.

1. What is done well? Which solutions are worth keeping, and why?
2. What problems do you see? For each one, say:
   - where it is (file / method),
   - why it is a problem (for example flaky tests, tests that pass incorrectly, maintenance, security),
   - how you would fix it.
3. Which of the problems would you fix first?

All tests in this version pass. That does not mean they are correct.

## Running the tests (optional)

```
npm install
npm run cy:open
```
