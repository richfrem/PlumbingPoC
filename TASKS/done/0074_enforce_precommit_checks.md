# TASK: Enforce Linting and Testing in Pre-commit Hooks

**Status:** Done
**Priority:** High
**Lead:** Antigravity
**Dependencies:** None
**Related Documents:** .pre-commit-config.yaml, package.json

---

## 1. Objective

Configure Git pre-commit hooks to automatically run linting and unit tests before allowing a commit. This prevents broken code or style violations from entering the repository, reducing CI failures and rework.

## 2. Deliverables

1.  **Update `.pre-commit-config.yaml`:** Add hooks for:
    -   `npm run lint` (or specific linter commands)
    -   `npm run test:unit` (or a fast subset of tests)
2.  **Performance Optimization:** Ensure tests run fast enough to not be annoying (e.g., using `lint-staged` to only lint changed files, or running only related unit tests).
3.  **Documentation:** Update `docs/ci-cd/HOW_TO_COMMIT.md` to explain the new checks and how to bypass them if absolutely necessary (`git commit --no-verify`).

## 3. Acceptance Criteria

- [x] Attempting to commit code with lint errors fails the commit.
- [x] Attempting to commit code that breaks unit tests fails the commit.
- [x] A clean codebase commits successfully.
- [x] The check is reasonably fast (under 10-15 seconds ideally).

## Implementation Notes
- **Solution:** Added `lint-staged` configuration to run ESLint only on staged files for performance.
- **Hooks Added:**
  - `lint-staged`: Runs `eslint --fix` on staged JS/TS files
  - `unit-tests`: Runs `npm run test:unit` on all unit tests
- **Performance:** Lint-staged ensures only changed files are linted, keeping pre-commit fast.
- **Bypass:** Developers can use `git commit --no-verify` to skip hooks in emergencies.
