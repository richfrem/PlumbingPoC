# TASK: Enhance Pre-commit Hooks

**Status:** backlog
**Priority:** Low
**Lead:** Unassigned
**Dependencies:** None
**Related Documents:**
- `adrs/041_git_workflow_automation.md`
- `.githooks/pre-commit` (existing Python hook)
- `docs/ci-cd/GIT_WORKFLOW.md`

---

## 1. Objective

Enhance the existing pre-commit hook to include additional code quality checks beyond secret detection, following the strategy outlined in ADR-041.

## 2. Context

We currently have a Python pre-commit hook (`.githooks/pre-commit`) that:
- ✅ Blocks `.env` files (except `.env.example`)
- ✅ Detects hardcoded secrets (API keys, tokens, passwords)
- ✅ Validates staged files before commit

ADR-041 recommends additional pre-commit validations:
- Linting (ESLint) on staged files
- Code formatting (Prettier) on staged files
- Commit message format validation (Conventional Commits)
- Optional: Unit test execution (may be slow)

## 3. Deliverables

### Phase 1: Linting and Formatting (Recommended)

1.  **Add ESLint Check:**
    -   Run `eslint` only on staged `.js`, `.jsx`, `.ts`, `.tsx` files
    -   Block commit if linting errors found
    -   Allow warnings (don't block)
    -   Provide clear error messages with file/line numbers

2.  **Add Prettier Check:**
    -   Run `prettier --check` on staged files
    -   Block commit if formatting issues found
    -   Suggest running `prettier --write` to auto-fix

3.  **Performance Optimization:**
    -   Only scan staged files (not entire codebase)
    -   Cache results where possible
    -   Keep hook execution under 2 seconds for typical commits

### Phase 2: Commit Message Validation (Optional)

4.  **Conventional Commit Validation:**
    -   Parse commit message from `.git/COMMIT_EDITMSG`
    -   Validate format: `<type>(<scope>): <subject>`
    -   Validate type is one of: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `ci`, `perf`, `revert`
    -   Validate subject line length (≤72 characters)
    -   Provide helpful error messages with examples

### Phase 3: Husky + lint-staged Integration (Future)

5.  **Migrate to Husky:**
    -   Install `husky` and `lint-staged` as dev dependencies
    -   Configure `.husky/pre-commit` to run `lint-staged`
    -   Configure `lint-staged` in `package.json`
    -   Maintain backward compatibility with current `.githooks/` approach

6.  **Auto-fix Capability:**
    -   Configure `lint-staged` to run `eslint --fix` and `prettier --write`
    -   Auto-stage fixed files
    -   Re-run validation after fixes

## 4. Implementation Notes

### Current Hook Structure

```python
# .githooks/pre-commit (existing)
#!/usr/bin/env python3

def main():
    staged_files = get_staged_files()

    # Rule 1: Block .env files
    # Rule 2: Scan for secrets
    # Rule 3: Summarize violations
```

### Proposed Enhancement

```python
# .githooks/pre-commit (enhanced)
#!/usr/bin/env python3

def main():
    staged_files = get_staged_files()
    violations = []

    # Rule 1: Block .env files
    violations.extend(check_env_files(staged_files))

    # Rule 2: Scan for secrets
    violations.extend(scan_for_secrets(staged_files))

    # Rule 3: Run ESLint on staged JS/TS files
    violations.extend(run_eslint(staged_files))

    # Rule 4: Run Prettier check on staged files
    violations.extend(run_prettier(staged_files))

    # Rule 5: Validate commit message (optional)
    # violations.extend(validate_commit_message())

    # Summarize and exit
    if violations:
        print_violations(violations)
        sys.exit(1)
```

### ESLint Integration Example

```python
def run_eslint(staged_files):
    """Run ESLint on staged JS/TS files."""
    violations = []

    # Filter for JS/TS files
    js_files = [f for f in staged_files if f.endswith(('.js', '.jsx', '.ts', '.tsx'))]

    if not js_files:
        return violations

    try:
        result = subprocess.run(
            ['npx', 'eslint', '--max-warnings', '0'] + js_files,
            capture_output=True,
            text=True
        )

        if result.returncode != 0:
            violations.append(f"ESLint errors found:\n{result.stdout}")
    except Exception as e:
        violations.append(f"ESLint check failed: {e}")

    return violations
```

### Prettier Integration Example

```python
def run_prettier(staged_files):
    """Run Prettier check on staged files."""
    violations = []

    # Filter for files Prettier can format
    formattable_files = [f for f in staged_files
                        if f.endswith(('.js', '.jsx', '.ts', '.tsx', '.json', '.md', '.css'))]

    if not formattable_files:
        return violations

    try:
        result = subprocess.run(
            ['npx', 'prettier', '--check'] + formattable_files,
            capture_output=True,
            text=True
        )

        if result.returncode != 0:
            violations.append(
                f"Prettier formatting issues found:\n{result.stdout}\n"
                f"Run 'npx prettier --write {\" \".join(formattable_files)}' to fix."
            )
    except Exception as e:
        violations.append(f"Prettier check failed: {e}")

    return violations
```

### Husky + lint-staged Configuration

```json
// package.json
{
  "devDependencies": {
    "husky": "^8.0.0",
    "lint-staged": "^15.0.0"
  },
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": [
      "eslint --fix",
      "prettier --write"
    ],
    "*.{json,md,css}": [
      "prettier --write"
    ]
  }
}
```

```bash
# .husky/pre-commit
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

# Run secret detection (keep existing Python hook)
.githooks/pre-commit

# Run lint-staged
npx lint-staged
```

## 5. Acceptance Criteria

### Phase 1: Linting and Formatting
-   [ ] ESLint runs on staged JS/TS files
-   [ ] Prettier runs on staged formattable files
-   [ ] Commit is blocked if linting errors found
-   [ ] Commit is blocked if formatting issues found
-   [ ] Hook execution completes in <2 seconds for typical commits
-   [ ] Clear error messages guide developers to fix issues
-   [ ] Documentation updated in `docs/ci-cd/GIT_WORKFLOW.md`

### Phase 2: Commit Message Validation
-   [ ] Commit message format is validated
-   [ ] Invalid format blocks commit with helpful error
-   [ ] Validation can be bypassed with `--no-verify` if needed
-   [ ] Examples provided in error messages

### Phase 3: Husky + lint-staged
-   [ ] Husky installed and configured
-   [ ] lint-staged runs on pre-commit
-   [ ] Auto-fix capability works correctly
-   [ ] Fixed files are automatically staged
-   [ ] Backward compatibility maintained

## 6. Performance Considerations

**Current hook performance:**
- Secret scanning: ~100-500ms for typical commit
- Target: Keep total hook time under 2 seconds

**Optimization strategies:**
1. Only scan staged files (not entire codebase)
2. Run checks in parallel where possible
3. Cache ESLint/Prettier results
4. Skip checks for excluded file types
5. Provide `--no-verify` escape hatch for emergencies

## 7. Rollout Strategy

1. **Phase 1 (Week 1):** Implement and test locally
2. **Phase 2 (Week 2):** Deploy to team, gather feedback
3. **Phase 3 (Week 3):** Adjust based on feedback
4. **Phase 4 (Week 4):** Document and finalize

**Communication:**
- Announce changes in team meeting
- Update `docs/GIT_WORKFLOW.md` with new checks
- Provide examples of how to fix common issues
- Explain `--no-verify` escape hatch (use sparingly!)

## 8. Risks and Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Hook too slow | Developer frustration | Optimize to <2s, provide bypass option |
| False positives | Unnecessary blocks | Fine-tune rules, allow warnings |
| Breaking existing workflow | Team resistance | Gradual rollout, gather feedback |
| Dependency on npm packages | Hook fails if deps missing | Graceful degradation, clear error messages |

## 9. Success Metrics

- **Code quality:** Reduction in linting errors in PRs
- **Consistency:** Increase in commits following conventional format
- **Developer satisfaction:** Positive feedback on hook usefulness
- **Performance:** Hook execution time <2 seconds for 90% of commits

## 10. Future Enhancements

- Integration with IDE (VS Code extension for pre-commit checks)
- Custom rules for project-specific validations
- Integration with GitHub Actions (server-side validation)
- Automated fixing with `--fix` flag option
