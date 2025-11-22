# TASK: Configure GitHub Advanced Security

**Status:** in-progress
**Priority:** Medium
**Lead:** Antigravity
**Dependencies:** #006 (CI/CD Pipeline - COMPLETE)
**Related Documents:**
- `docs/ci-cd/README.md` (See Phase 2, Step 5: Security Checks)
- `.github/workflows/ci.yml`
- `.github/workflows/codeql.yml` (CREATED)
- `.github/dependabot.yml` (CREATED)
- `adrs/040_security_scanning_strategy.md` (CREATED)

---

## 1. Objective

Enable and configure GitHub Advanced Security features to automatically detect vulnerabilities, secrets, and code quality issues in Pull Requests. This implements the security scanning layer documented in the CI/CD workflow diagram (parallel to CI Pipeline execution).

## 2. Context

As documented in `docs/ci-cd/README.md`, our workflow includes automated security checks that run in parallel with the CI pipeline:
- **Dependabot:** Dependency vulnerability scanning
- **CodeQL:** Static code analysis for security flaws
- **Secret Scanning:** Detection of committed secrets (API keys, tokens)

These checks report results directly in the PR interface, providing immediate feedback to developers.

## 3. Deliverables

1.  **Dependabot Configuration:** ✅ COMPLETE
    -   ✅ Create `.github/dependabot.yml`
    -   ✅ Configure npm ecosystem monitoring
    -   ✅ Set update schedule (weekly on Mondays)
    -   ✅ Configure PR labels (dependencies, security)
    -   ✅ Group minor/patch updates to reduce PR noise
    -   ✅ Added GitHub Actions monitoring

2.  **CodeQL Workflow:** ✅ COMPLETE
    -   ✅ Create `.github/workflows/codeql.yml`
    -   ✅ Configure for JavaScript/TypeScript analysis
    -   ✅ Run on PRs and pushes to `main`
    -   ✅ Configure security-extended query suite
    -   ✅ Added weekly scheduled scans

3.  **Secret Scanning:** ⏳ REQUIRES MANUAL ACTION
    -   ⏳ Enable in GitHub repository settings (requires admin access)
    -   ⏳ Configure push protection (optional but recommended)
    -   ✅ Documented in ADR-040

4.  **Local Security Tooling:** ✅ COMPLETE
    -   ✅ Documented `npm audit` in CI/CD README
    -   ✅ Added security check guidance to developer workflow

5.  **ADR Created:** ✅ COMPLETE
    -   ✅ ADR-040 documents security scanning strategy, tool selection, and rationale

6.  **Update Documentation:** ✅ COMPLETE
    -   ✅ Added comprehensive security scanning results interpretation guide to `docs/ci-cd/README.md`
    -   ✅ Includes Dependabot, CodeQL, Secret Scanning, and local `npm audit` guidance
    -   ✅ Added response procedures and escalation path

## 4. Acceptance Criteria

-   ✅ Dependabot configuration file exists and is valid
-   ⏳ Dependabot opens PRs for outdated/vulnerable packages (verify after push to GitHub)
-   ⏳ CodeQL workflow runs successfully on PRs and pushes to `main` (verify after push to GitHub)
-   ⏳ CodeQL results appear in "Security" tab (verify after first run)
-   ⏳ Secret scanning is enabled (requires manual action in repo settings)
-   ⏳ Secret scanning alerts on committed test secrets (verification test after enabling)
-   ⏳ Security check results appear in PR "Checks" section (verify after push to GitHub)
-   ✅ ADR-040 documents the security approach
-   ✅ Documentation updated with security scanning guidance

## 5. Implementation Notes

**Dependabot Example:**
```yaml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
```

**CodeQL Languages:** JavaScript, TypeScript (both frontend and backend)

**Secret Scanning:** May require GitHub Advanced Security license for private repos.
