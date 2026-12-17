# Manual testing

1. Start MongoDB and `npm run dev`. Open http://127.0.0.1:5173. Setup must check runtime, Git, MongoDB and Codex without an AI call; recheck after changing availability.
2. Register, refresh, log out and log in. Try duplicate email, wrong password, short password and disconnected MongoDB. Failed form input must remain available.
3. Connect a Git root whose path contains spaces. Reject relative paths, child directories, mismatched remotes, credential-bearing URLs and clone destinations with unrelated files. Edit metadata; removing the project record must leave repository files intact.
4. Register another account; direct URLs and API calls must not expose the first account’s projects, messages, reports or progress.
5. Explicit live smoke check (uses allowance): Ask for a one-sentence repository description in a disposable repo. Verify response, events, unchanged files and usage if provided. Send a follow-up to verify continuation. Explicitly request a tiny Build change, inspect actual status/diff, cancel a task and prepare a retry. No automatic retry should happen.
6. Open lessons in another tab while coding continues. Refresh Chat without duplicate submission. Two project records pointing at the same directory must share a lock. Restart the backend during a task: status becomes interrupted.
7. Try all nine lesson interactions without Codex. Answer wrong/correct predictions, complete, refresh and verify progress. CSS padding changes box size; React changes state; MongoDB filters documents. Educational simulation labels remain visible.
8. Mention a supported technology in chat. Explore opens a separate tab. Later, known and completed topics suppress invitations. Disable suggestions in Settings.
9. Open the included service example. Run all six pairs: four passes and two failures. Expand logs, reopen saved reports, compare runs and calculate the bridge path. Missing combinations must be unverified. Cancel and confirm service ports close. Tests make no AI calls. Explain with Codex is a separate explicit request.
10. Optional paid-provider check: enter session-only credentials and select a small non-sensitive excerpt in a project lesson. Explicitly request personalization. Check invalid key/model and standard lesson fallback. Restart clears credentials; repeated successful identical requests use cache.
11. Check keyboard focus, laptop/mobile layout, empty/loading/error states, SSE reconnection after interruption and prompt preservation after failed submission.

Capture only real results, with private details hidden.
