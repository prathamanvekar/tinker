<div align="center">

# Tinker

**Build something. Understand it, too.**

A local MERN developer workspace combining a Codex coding assistant, 50 interactive technology lessons, and a bounded service compatibility analyzer and upgrade planner.

[Features](#features-and-functionality) · [Technologies](#technologies-used) · [Architecture](#application-architecture) · [Setup](#setup-and-installation) · [Run](#running-the-application) · [Checks](#verification-and-limitations)

</div>

---

## Overview

Tinker helps developers make progress inside real Git repositories while understanding the technologies and service contracts involved. Coding tasks, learning modules, and compatibility planning share one local workspace without automatic commits, pushes, deployments, or hidden background AI calls.

---

## Features and Functionality

- **Codex Coding Chat**
  - **Ask & Build modes**: `Ask` runs in a `read-only` sandbox; `Build` runs in `workspace-write`, both with network access disabled, `approvalPolicy: "never"`, low reasoning effort, and a 10-minute timeout.
  - **Persistent threads & live progress**: Continues Codex conversations per project, streams task state over Server-Sent Events (SSE), and supports explicit cancellation and retry.
  - **Optional diagnostics**: Toggle execution activity, working-tree `git status`, `git diff HEAD --` (up to 100 KB), and reported token usage per browser in Settings.
- **50 Interactive Lessons & Personalization**
  - **Curated library**: 50 technology topics with core concepts, code examples, common pitfalls, check-your-understanding quizzes, and persisted completion state.
  - **Hands-on widgets**: Custom interactive simulations for 9 foundational technologies (`html`, `css`, `javascript`, `typescript`, `react`, `node`, `express`, `mongodb`, `python`) and guided prediction exercises for the remaining 41.
  - **Learning invitations**: Detects technologies mentioned in chat or recent diffs and surfaces non-intrusive invitations that open in a separate tab while coding continues.
  - **Optional excerpt personalization**: Send a selected snippet (up to 4,000 characters) to OpenAI or Gemini using session-only in-memory credentials; responses are Zod-validated and cached.
- **Compatibility Analyzer & Upgrade Planner**
  - **Bounded source snapshot**: Selects up to 12 small text files (<= 18 KB each, <= 48 KB total), excluding secrets, lockfiles, and generated directories, and fingerprints the snapshot with SHA-256.
  - **Structured AI discovery**: Runs a single read-only Codex turn against a strict JSON schema (90-second timeout, tool calls disallowed) and caches results by project, fingerprint, and model.
  - **Local upgrade planning**: Uses breadth-first search (`planUpgrade`, bounded to 1,500 states) over recorded pairwise contracts to identify direct upgrades, ordered prerequisites, blocked paths, or missing evidence—with an interactive SVG dependency graph.
  - **Two-file HTTP verification**: Spawns the included `checkout.mjs` and `pricing.mjs` services on ephemeral loopback ports (zero AI calls) to turn inferred contracts into tested evidence across the 2x3 version matrix.
- **Accounts, Setup & Repository Safety**
  - Local accounts with `bcryptjs` password hashing, SHA-256-hashed HTTP-only cookie sessions (7-day expiry), strict `Origin` checks, rate limiting, and per-user project ownership.
  - Canonical Git root validation, safe empty-directory GitHub HTTPS cloning, light/dark themes, and a **Local setup** view (`Node.js`, `Git`, `MongoDB`, `Codex CLI`) that stays accessible even when MongoDB is offline.

---

## Technologies Used

| Layer | Stack |
| --- | --- |
| **Frontend** | React 19, TypeScript, Vite 7, React Router 7, Lucide React, `react-markdown`, `remark-gfm`, `highlight.js`, `@fontsource/dm-sans` |
| **Backend** | Node.js (22, 24, or 26 LTS), Express 5, Mongoose 9, MongoDB 8, Zod 4, `bcryptjs`, `helmet`, `express-rate-limit`, `cookie-parser`, `@openai/codex-sdk` |
| **Shared** | TypeScript monorepo workspace (`@tinker/*`) for topic detection and compatibility graph planning |
| **Tooling & Tests** | npm workspaces, `concurrently`, `tsx`, `node:test`, `supertest`, `mongodb-memory-server`, ESLint 9, Prettier, Docker Compose |

---

## Application Architecture

```text
tinker/
├── apps/
│   ├── web/                     React UI, routing, CSS tokens, interactive lessons, compatibility graph
│   └── server/                  Express API, Mongoose models, Git helpers, Codex runner, planner, SSE
├── packages/
│   └── shared/                  50-topic catalog, regex detector, BFS upgrade-path planner
├── examples/
│   └── compatibility/           Included Checkout & Pricing HTTP services (checkout.mjs, pricing.mjs)
└── docs/                        Compatibility planner spec, manual test checklist, Code0 activity log
```

- **Request flow**: In development, Vite serves the frontend at `http://127.0.0.1:5173` and proxies `/api/*` requests to Express at `http://127.0.0.1:3001`.
- **Single-process task & lock model**: Coding tasks and compatibility analyses execute independently of browser tabs and share a canonical per-directory in-memory lock so only one run mutates or analyzes a repository at a time. SSE reconnection reads saved task state without re-submitting prompts, and unfinished tasks/analyses mark as `interrupted` if the server restarts.
- **Persistence**: MongoDB stores users, hashed sessions, projects, messages, tasks (latest 100 summary events), compatibility analyses, and lesson progress. Optional lesson-personalization API keys stay strictly in backend memory for the active Tinker session.

---

## Setup and Installation

### Prerequisites

- **Node.js**: 22, 24, or 26 LTS (verified on `26.13.1`; see [Node.js releases](https://github.com/nodejs/Release))
- **Git** and **npm**
- **MongoDB**: Local MongoDB instance or Docker (`compose.yaml` provides `mongo:8` on `127.0.0.1:27017`)
- **Codex CLI** *(required only for live coding chat and repository compatibility analysis)*:

```powershell
npm install -g @openai/codex
codex login
codex login status
```

### Installation

1. **Install workspace dependencies:**

   ```powershell
   npm install
   ```

2. **Configure environment variables:**

   ```powershell
   Copy-Item .env.example .env
   ```

   Key variables in `.env`:

   | Variable | Default | Purpose |
   | --- | --- | --- |
   | `MONGODB_URI` | `mongodb://127.0.0.1:27017/tinker` | MongoDB connection string |
   | `PORT` | `3001` | Express API port (`127.0.0.1`) |
   | `WEB_ORIGIN` | `http://127.0.0.1:5173` | Allowed origin for cookies and state-changing requests |
   | `CODEX_PATH` | *(auto-detected)* | Optional absolute path to the native `codex` executable |
   | `CODEX_MODEL` | `gpt-6.1-terra` | Explicit lightweight model for coding chat (no flagship fallback) |
   | `CODEX_ANALYSIS_MODEL` | `gpt-6.1-terra` | Explicit model for compatibility source analysis |

   *Restart the backend after editing `.env`.*

3. **Start MongoDB** *(skip if a local MongoDB service is already running)*:

   ```powershell
   docker compose up -d
   ```

---

## Running the Application

### Development mode

```powershell
npm run dev
```

Starts the backend (`http://127.0.0.1:3001`) and frontend (`http://127.0.0.1:5173`) concurrently.

### Production build

```powershell
npm run build
npm start
```

### First-run walkthrough

1. Open **`http://127.0.0.1:5173`** (use `127.0.0.1` rather than `localhost` so session cookies and origin checks match `WEB_ORIGIN`).
2. Register a local account and inspect **Local setup** to verify Node.js, Git, MongoDB, and Codex CLI availability.
3. Connect an existing Git repository, clone a GitHub HTTPS repo into an empty folder, or click **Open included service example** (creates a separate Git repository at `~/.tinker/checkout-pricing-planner` without modifying `examples/compatibility`).

---

## Verification and Limitations

### Automated checks

```powershell
npm run typecheck
npm run lint
npm test
npm run test -w apps/web
npm run build
```

Backend tests use `mongodb-memory-server` (the first run downloads a MongoDB binary), temporary Git repositories, mocked Codex/provider clients, and real local HTTP processes for the Checkout/Pricing matrix. See [docs/manual-testing.md](docs/manual-testing.md) and [docs/compatibility-planner.md](docs/compatibility-planner.md) for manual verification steps.

### Key notes and limitations

- **Trusted local boundary**: Single-process local runtime; not intended for untrusted multi-tenant execution.
- **Explicit AI calls only**: Only submitted coding prompts, requested compatibility analyses, and requested lesson personalizations call AI providers; no automatic retries or model fallbacks occur.
- **Live provider checks**: No live Codex model turns or paid lesson-provider API calls were run during automated development; Codex SDK event shapes and login status were checked against the [official Codex SDK](https://github.com/openai/codex/tree/main/sdk/typescript).
- **Local HTTP verification**: Automatic test execution in Compatibility is restricted to the unchanged two-file example (`checkout.mjs` and `pricing.mjs`); arbitrary commands are never executed on user repositories.
- **Code0 activity log**: Honest tracking of genuine Code0 VS Code extension follow-up work is maintained in [docs/code0-activity-log.md](docs/code0-activity-log.md).
