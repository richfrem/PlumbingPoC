# TASK: Fix NPM Security Vulnerabilities

**Status:** backlog
**Priority:** High
**Lead:** Unassigned
**Dependencies:** None
**Related Documents:** package.json, package-lock.json

---

## 1. Objective

Address the 5 moderate severity vulnerabilities in the project's npm dependencies (esbuild, vite, vitest). These vulnerabilities are related to esbuild's development server allowing unauthorized requests.

## 2. Deliverables

1.  **Vulnerability Assessment:** Review the specific vulnerabilities and their impact on the project.
2.  **Update Strategy:** Determine if `npm audit fix --force` is safe or if manual version updates are needed.
3.  **Testing:** Ensure all tests pass after updates and the application still works correctly.
4.  **Documentation:** Document any breaking changes or configuration updates needed.

## 3. Acceptance Criteria

- [ ] Run `npm audit` and verify all vulnerabilities are addressed.
- [ ] All unit tests pass after dependency updates.
- [ ] Application builds and runs successfully in both dev and production modes.
- [ ] No new vulnerabilities introduced by the updates.

## Notes

### Current Vulnerabilities (as of 2025-11-21)
```
esbuild  <=0.24.2
Severity: moderate
esbuild enables any website to send any requests to the development server
fix available via `npm audit fix --force`
Will install vite@6.4.1, which is a breaking change

Affected packages:
- esbuild
- vite (0.11.0 - 6.1.6)
- @vitest/mocker (<=3.0.0-beta.4)
- vitest (multiple ranges)
- vite-node (<=2.2.0-beta.2)

Total: 5 moderate severity vulnerabilities
```

### Recommended Approach
1. Test `npm audit fix --force` in a separate branch
2. If breaking changes occur, update to latest stable versions manually
3. Run full test suite to verify compatibility
4. Update any deprecated API usage if needed
