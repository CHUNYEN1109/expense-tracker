---
name: deploy
description: Deploy the expense tracker to staging. Runs all tests, builds the production bundle, and pushes to the staging branch on origin. Stops at the first failure.
disable-model-invocation: true
---

# Deploy to staging

Run these steps in order from the project root. If any step fails, stop right away, show the error output, and do not go on to the next step. Never deploy code that failed a check.

## 1. Pre-flight

- Run `git status --porcelain`. If there are uncommitted changes, stop and ask the user whether to commit them first. Staging must match a commit.
- Note the current branch and commit (`git rev-parse --abbrev-ref HEAD`, `git rev-parse --short HEAD`) for the final report.

## 2. Run all tests

- If `package.json` has a `test` script, run `npm test` (with `CI=true` so it doesn't watch). Every test must pass.
- Always run `npm run lint` too. It must exit with no errors.
- If there is no `test` script, say so plainly ("no tests are configured; only lint was run") and ask the user whether to continue. Do not count a missing test suite as passing.

## 3. Build the production bundle

- Run `npm run build`.
- It must exit 0 and produce `dist/index.html`. Warnings (such as chunk size) are fine but mention them in the report.

## 4. Push to staging

- Staging is the `staging` branch on the `origin` remote. Never push to `upstream`.
- Push the current commit: `git push origin HEAD:staging`.
- If the push is rejected as non-fast-forward, stop and ask the user. Do not force-push unless they say so.

## 5. Report

End with a short summary:

```
Deploy: <succeeded | failed at step N>
Commit: <branch>@<sha>
Tests: <passed | none configured, lint only>
Build: <ok, plus any warnings>
Staging: origin/staging <updated | not pushed>
```
