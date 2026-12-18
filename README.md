<div align="center">

# Tinker

Build something. Understand it, too.

A local MERN workspace that brings together a Codex coding assistant, 50 interactive technology lessons, and a repository compatibility analyzer and upgrade planner.

[Overview](#overview) · [Features](#features-and-functionality) · [Technologies](#technologies-used) · [Architecture](#application-architecture) · [Setup](#setup-and-installation) · [Running](#running-the-application) · [Screenshots](#screenshots-or-a-short-demonstration) · [Code0 Experience](#ai-development-experience---using-code0) · [Verification](#verification-and-limitations)

</div>

---

*For Code0 development experience, specific activities, and screenshots, see [AI Development Experience - Using Code0](#ai-development-experience---using-code0).*

## Overview

Tinker is a personal local workspace designed to help developers work inside Git repositories while understanding the technologies and service contracts in their codebase. Coding tasks, learning modules, and compatibility planning share one application without automatic commits, pushes, deployments, or unprompted AI calls.

---

## Features and Functionality

### Codex Coding Chat

Each connected repository has a persistent conversation backed by the official Codex SDK. Tasks run in either Ask mode (`read-only` sandbox) or Build mode (`workspace-write` sandbox), with network access disabled, `approvalPolicy` set to `never`, low reasoning effort, and a ten-minute runtime timeout. Progress streams to the browser over Server-Sent Events (SSE), and active runs can be cancelled or explicitly retried. Optional diagnostics in Settings reveal execution activity, working-tree `git status`, `git diff HEAD --` (up to 100 KB), and provider token usage when reported.

### Interactive Lessons and Personalization

Tinker includes 50 technology lessons covering core concepts, code examples, common pitfalls, and check-your-understanding questions with per-user completion tracking. Nine foundational topics (`html`, `css`, `javascript`, `typescript`, `react`, `node`, `express`, `mongodb`, and `python`) provide custom interactive widgets, while the remaining 41 use guided prediction exercises. When technologies are mentioned in chat or appear in recent diffs, Tinker can surface inline invitations that open the corresponding lesson in a separate tab without interrupting active coding work. Users can also supply an OpenAI or Gemini key for the current backend session to personalize three structured lesson fields from a code excerpt of up to 4,000 characters.

### Compatibility Analyzer and Upgrade Planner

The compatibility workspace inspects a bounded snapshot of up to 12 small text files (at most 18 KB per file and 48 KB total), excluding credential files, lockfiles, and generated directories. On explicit request, a single read-only Codex turn produces a strict JSON-schema description of discovered services, version orderings, and pairwise contracts, cached in MongoDB by project, snapshot SHA-256 fingerprint, and model. Local breadth-first search (`planUpgrade`, bounded to 1,500 states) then computes direct upgrades, ordered prerequisite steps, blocked targets, or missing-evidence gaps without further AI requests and renders an interactive SVG dependency graph. For the included `checkout.mjs` and `pricing.mjs` example, local HTTP checks can be executed on ephemeral loopback ports to replace inferred contracts with tested results.

### Accounts, Setup, and Repository Safety

Authentication uses local registration and login with `bcryptjs` password hashes, SHA-256-hashed HTTP-only cookie sessions with a seven-day expiry, strict `Origin` header validation, and rate limiting. Project routes enforce user ownership, validate that local paths resolve to Git repository roots, and restrict cloning to empty target directories using HTTPS GitHub URLs without embedded credentials. A Local setup page checks Node.js, Git, MongoDB, and the Codex CLI locally and remains accessible even when MongoDB is unavailable.

---

## Technologies Used

The frontend is built with React 19, TypeScript, Vite 7, and React Router 7, using Lucide icons, `react-markdown` with `remark-gfm`, `highlight.js` for syntax highlighting, and self-hosted DM Sans fonts. Styling uses plain CSS with light and dark theme tokens.

The backend runs on Node.js (22, 24, or 26 LTS) with Express 5, Mongoose 9, MongoDB 8, Zod 4, `bcryptjs`, `helmet`, `express-rate-limit`, `cookie-parser`, and `@openai/codex-sdk`. Shared topic detection and compatibility planning logic live in a TypeScript workspace package consumed by both applications.

Development and verification rely on npm workspaces, `concurrently`, `tsx`, `node:test`, `supertest`, `mongodb-memory-server`, ESLint 9, Prettier, and Docker Compose.

---

## Application Architecture

```text
tinker/
├── apps/
│   ├── web/                     React interface, routing, lessons, and compatibility graph
│   └── server/                  Express API, Mongoose models, Git helpers, Codex runner, and planner
├── packages/
│   └── shared/                  50-topic catalog, regex detector, and BFS upgrade planner
├── examples/
│   └── compatibility/           Included Checkout and Pricing HTTP services
└── docs/                        Compatibility planner notes, manual checklist, and Code0 log
```

In development, Vite serves the client at `http://127.0.0.1:5173` and proxies `/api` requests to the Express server at `http://127.0.0.1:3001`. Coding tasks and compatibility analyses execute inside a single backend process independently of open browser tabs, sharing a canonical per-directory lock so only one run accesses a repository at a time. Reconnecting to the SSE stream reads persisted task state without re-submitting prompts, and any tasks or analyses still marked as queued or running when the server starts are marked as interrupted.

MongoDB persists user accounts, hashed sessions, connected projects, chat messages, task records (retaining the latest 100 summary events), compatibility analyses, and lesson progress. Optional OpenAI or Gemini credentials for lesson personalization are kept solely in backend process memory keyed by session and are cleared on logout, password change, or server restart.

---

## Setup and Installation

You will need Node.js 22, 24, or 26 LTS (verified on `26.13.1`), npm, Git, and MongoDB (either a local installation or Docker). To use the live Codex coding chat or repository analysis features, install the Codex CLI globally and sign in with your existing account:

```powershell
npm install -g @openai/codex
codex login
codex login status
```

Clone or open the workspace directory, install all monorepo dependencies, and create a `.env` file from `.env.example`:

```powershell
npm install
Copy-Item .env.example .env
```

By default, `.env` configures `MONGODB_URI` (`mongodb://127.0.0.1:27017/tinker`), `PORT` (`3001`), `WEB_ORIGIN` (`http://127.0.0.1:5173`), an optional `CODEX_PATH` override if `codex` is not on your `PATH`, and explicit lightweight model defaults (`CODEX_MODEL=gpt-6.1-terra` and `CODEX_ANALYSIS_MODEL=gpt-6.1-terra`). Restart the backend whenever `.env` changes.

If you do not already have a local MongoDB service running, start the included MongoDB 8 container before launching the app:

```powershell
docker compose up -d
```

---

## Running the Application

Start both the Express API and the Vite development server concurrently:

```powershell
npm run dev
```

For a compiled production run, build both apps and start them together:

```powershell
npm run build
npm start
```

Once running, open `http://127.0.0.1:5173` in your browser. Use `127.0.0.1` rather than `localhost` so session cookies and origin checks match `WEB_ORIGIN`. After registering an account, visit Local setup to verify runtime dependencies, then connect an existing Git repository, clone a GitHub HTTPS repository into an empty folder, or choose Open included service example to create a separate Git repository at `~/.tinker/checkout-pricing-planner`.

---

## Verification and Limitations

Run typechecking, linting, automated tests, and production builds from the repository root:

```powershell
npm run typecheck
npm run lint
npm test
npm run test -w apps/web
npm run build
```

The server test suite uses `mongodb-memory-server` (the first run downloads a MongoDB binary), temporary Git repositories, mocked Codex and lesson-provider clients, and real local HTTP processes for the Checkout and Pricing matrix. Manual verification steps are documented in [docs/manual-testing.md](docs/manual-testing.md) and [docs/compatibility-planner.md](docs/compatibility-planner.md).

Tinker operates as a single-process local installation rather than an isolated multi-tenant service. Only explicit coding prompts, requested compatibility analyses, and requested lesson personalizations contact AI providers, and failed runs are never retried automatically or silently downgraded to another model. Live Codex turns and paid lesson-provider calls were not executed during automated development. Automated HTTP verification in Compatibility applies only to the unchanged two-file example (`checkout.mjs` and `pricing.mjs`). Code0-assisted reviews, changes, and verification limits are documented in [AI Development Experience](#ai-development-experience---using-code0).

---

## Screenshots or a Short Demonstration

---

## AI Development Experience - Using Code0

I used [Code0 (CodeZero)](https://marketplace.visualstudio.com/items?itemName=frigga.code0) inside VS Code for architecture exploration, request tracing, visual dependency mapping, a focused accessibility improvement, and test-coverage review. It was connected to my Codex CLI with GPT-6.1 Terra and low reasoning effort. I kept requests scoped to relevant files and approved the specific frontend change separately from the initial review.

Code0 helped connect explanations to implementation details rather than providing generic advice. The activities below include source cross-checks and captured outputs, with source inspection distinguished from runtime testing. Code0 was the development tool used to inspect and refine Tinker; Tinker's own Codex SDK integration is a separate application feature.

### Specific Tasks Where Code0 Was Used

#### 1. Understanding the MERN architecture

I asked Code0 to explain Tinker's purpose, workspace boundaries, and browser-to-database request flow using actual source references. It traced project loading from `Home.tsx` through the API helper and Vite proxy to Express and Mongoose. Cross-checking the referenced components and workspace entry points confirmed the division between `apps/web`, `apps/server`, and `packages/shared`. The result was a concrete explanation of how the MERN stack supports the application, without changing code.

<details>
<summary>Architecture review output</summary>

![Code0 explains Tinker's MERN architecture and project-loading request flow](attachments/Output%201.png)

</details>

#### 2. Tracing password changes and session handling

I used Code0 to follow the profile workflow from the sidebar link to `POST /api/me/password`, including authentication, Zod validation, bcrypt hashing, and MongoDB updates. Checking `Profile.tsx` and `profile.ts` against the explanation confirmed that matching passwords are checked in the UI and server, and a successful change preserves the current session while removing other sessions. This produced a clear account-security walkthrough and expected error cases. The activity was a source review, not a browser test of those outcomes.

<details>
<summary>Profile and password workflow output</summary>

![Code0 traces the profile route, password validation, hashing, and session invalidation](attachments/Output%202.png)

</details>

#### 3. Exploring Functions and the code graph

I catalogued the repository and explored Code0's Functions and Graph views. Functions initially reported that nothing was indexed; after cataloguing, it displayed feature groups and connections between API entry points and supporting modules. I compared the displayed module names with the source layout, including the frontend pages and components, backend planner, and shared package. These views complemented the chat explanations with a visual dependency map. The connections describe code structure, not proof that a request executes successfully.

<details>
<summary>Function mapping and repository graph</summary>

![Code0 Functions view maps API entry points to supporting modules](attachments/Function%20%26%20%20Feature%20Mapping.png)

![Expanded function mapping shows Codex, schema, snapshot, and database dependencies](attachments/Function%20%26%20%20Feature%20Mapping%20-%202.png)

![Code0 module graph connects the frontend, backend, planner, and shared package](attachments/Code%20Graph.png)

</details>

#### 4. Improving landing-page accessibility

I asked Code0 to review the landing page while preserving its design. It identified repeated decorative labels in the hero graphic and recommended hiding that graphic from screen readers. After approval, it added `aria-hidden="true"` to the `hero-aside` container in `Landing.tsx`. Source inspection confirmed the attribute is on the decorative container, with the primary heading, actions, and feature content outside it. The change is limited to accessibility markup; browser accessibility-tree and screen-reader checks remain unverified.

<details>
<summary>Accessibility recommendation and implemented change</summary>

![Code0 recommends hiding the decorative hero graphic from screen readers](attachments/Output%203%20-%201.png)

![Code0 implements the approved aria-hidden attribute and explains verification steps](attachments/Output%203%20-%202.png)

</details>

#### 5. Reviewing API tests and identifying coverage gaps

I asked Code0 to inspect the password-change test and run only `npx tsx --test apps/server/test/profile.test.ts`. It explained the assertions for rejected requests, password hashing, session revocation, and login with the replacement password. Comparing the report with the test confirmed those assertions and highlighted missing coverage for byte limits, rate limiting, and concurrent changes. The command could not run in Code0's PowerShell environment because `npx` was unavailable, so this activity provides a coverage review and a recorded environment issue, not a passing test result.

<details>
<summary>Test review and execution limitation</summary>

![Code0 reports the unavailable npx command and reviews existing assertions and coverage gaps](attachments/Output%204.png)

</details>
