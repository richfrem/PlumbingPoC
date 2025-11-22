# TASK: Manual GitHub Repository Setup Process

**Status:** In‑Progress
**Priority:** High
**Lead:** Richard Fremmerlid
**Dependencies:** None
**Related Documents:**
- `docs/ci-cd/GITHUB_REPO_SETUP.md`
- `TASKS/in-progress/0067_MANUAL_SETUP_GUIDE.md`

## Objective
Create a checklist to walk through the manual steps required to fully configure GitHub Advanced Security and CI/CD for the PlumbingPOC repository.

## Acceptance Criteria
- All steps in `GITHUB_REPO_SETUP.md` are completed and verified.
- GitHub Actions workflows (`ci.yml` and `codeql.yml`) are visible and passing on the `dev` branch.
- Secret Scanning is enabled with push protection.
- Branch protection rules are applied to `dev` (and later `main`).
- Documentation is updated with any additional notes.

## Checklist
- [x] **Enable GitHub Actions**
  - Verify Settings → Actions → General allows all actions.
- [x] **Verify CI workflow** (`.github/workflows/ci.yml`) is detected in the Actions tab.
- [x] **Verify CodeQL workflow** (`.github/workflows/codeql.yml`) is detected.
- [x] **Enable Secret Scanning** (Settings → Code security and analysis → Secret scanning).
  - *Note: If option is missing, it requires a public repo or GHAS license. Rely on local pre-commit hooks.*
- [x] **Enable Push protection** (optional but recommended).
- [x] **Confirm Dependabot** is active (Security → Dependabot).
  - [x] Dependabot alerts enabled
  - [x] Dependabot security updates enabled
  - [x] Grouped security updates enabled
- [x] **Run manual test steps** from `GITHUB_REPO_SETUP.md` (push config, test secret scanning, etc.).
- [x] **Configure branch protection** for `dev` (require status checks, PR reviews).
- [x] **Document any issues** and update `docs/ci-cd/README.md` if needed.

## Notes
- Use the commands and screenshots from `GITHUB_REPO_SETUP.md` as a guide.
- Mark each step as done when verified.
- Once all steps are completed, move this task to `TASKS/done/` and update the status.
