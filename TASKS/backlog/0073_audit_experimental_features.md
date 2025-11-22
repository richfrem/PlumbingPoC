# TASK: Audit and Consolidate Experimental Features

**Status:** backlog
**Priority:** Low
**Lead:** Unassigned
**Dependencies:** None
**Related Documents:** tests/e2e/, agents/

---

## 1. Objective

Conduct a cleanup and consolidation audit of experimental features that were partially implemented or affected by previous data loss. Specifically, we need to address the "MCP Test Agents" and the incomplete Page Object Model (POM) implementation in the E2E test suite. The goal is to either fully integrate these patterns or deprecate them to reduce technical debt and confusion.

## 2. Deliverables

1.  **MCP Agent Audit:**
    -   **Context:** Previous attempts at automated E2E testing via MCP agents yielded low ROI and high maintenance costs.
    -   **Action:** Likely deprecate/archive these agents to clear clutter.
    -   **Goal:** Focus on standard Playwright E2E tests (POM) instead of complex agent-driven testing.
    -   **Separation:** Move production config files (`triage-agent.yaml`, `quote-agent.yaml`) to `packages/backend/config/` so the `agents/` folder can be safely ignored or archived.

2.  **E2E Testing Strategy (POM):**
    -   Review `tests/e2e/` for the partial Page Object Model implementation.
    -   Decide on a standard: Strict POM or a hybrid approach.
    -   Refactor existing tests to match the chosen standard (likely completing the POM migration for better maintainability).

3.  **Cleanup:**
    -   Remove any "ghost files" or dead code identified during the audit.
    -   Update documentation to reflect the active toolset.

## 3. Acceptance Criteria

- [ ] A decision is made and documented regarding the future of MCP Test Agents.
- [ ] The E2E testing strategy is standardized (e.g., "We use POM for all new tests").
- [ ] At least one "broken" or "incomplete" feature is either fixed or removed.
- [ ] The codebase is free of known "dead" experimental code.

## Notes

### Context & History
- **Experimental Nature:** The `agents/` directory (excluding YAML configs) and parts of the E2E suite were experimental attempts at "AI-driven development" and "Agentic Testing." They were never fully integrated into the production flow.
- **Hybrid State:** The E2E tests are in a "hybrid" state (partial POM) because the migration was interrupted.
- **Data Loss Event:** A previous automated agent accidentally executed a `git reset/clean` operation, deleting uncommitted work on these experimental features. This explains why some "glue" code or latest iterations might be missing.
- **Strategic Shift:** We are moving away from these complex experimental agents for testing and back to standard, reliable Playwright patterns (POM).
