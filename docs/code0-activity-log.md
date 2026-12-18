# Code0 activity log

Code0 (CodeZero) was used inside VS Code with the Codex CLI, GPT-6.1 Terra, and low reasoning effort. The completed activities and screenshots are documented in the [README's Code0 experience section](../README.md#ai-development-experience---using-code0).

## Architecture exploration

Code0 inspected the workspace and traced project loading through React, the API helper, the Vite proxy, Express, and Mongoose. Source cross-checks confirmed the frontend, backend, and shared-package responsibilities. This was a completed source review, without runtime testing or code changes.

## Profile and password workflow review

Code0 traced profile navigation, password validation, hashing, database updates, and session invalidation. The explanation was checked against the frontend and server source. The review established expected behavior; it did not independently demonstrate browser behavior.

## Functions and code graph exploration

The repository was catalogued after Functions initially reported that nothing was indexed. Functions and Graph then displayed feature groups and module dependencies, which were compared with the source layout. Screenshots capture both views; dependency connections are structural evidence rather than runtime verification.

## Landing-page accessibility improvement

After reviewing the landing page, Code0 proposed and implemented an approved change: adding `aria-hidden="true"` to the decorative `hero-aside` container in `Landing.tsx`. Source inspection confirmed the attribute and its scope. Browser accessibility-tree and screen-reader checks remain unverified.

## Password API test review and execution attempt

Code0 reviewed `apps/server/test/profile.test.ts`, explained its assertions, and identified coverage gaps involving password byte limits, rate limiting, and concurrent changes. It attempted `npx tsx --test apps/server/test/profile.test.ts`, but PowerShell could not find `npx`. The review was completed; test execution was blocked before any test ran. That attempt provides no passing or failing application-test result.
