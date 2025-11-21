# TASK: Expand Unit Test Coverage

**Status:** backlog
**Priority:** Medium
**Lead:** Unassigned
**Dependencies:** None
**Related Documents:** tests/README.md

---

## 1. Objective

Increase unit test coverage to meet the targets defined in the Testing Strategy (ADR-009/README). Currently, coverage is minimal (2 tests). We need to validate individual components and utility functions in isolation.

## 2. Deliverables

1.  Unit tests for all utility functions in `packages/backend/api/utils/` (if any) and `packages/frontend/src/lib/`.
2.  Unit tests for validation middleware logic.
3.  Unit tests for helper functions in `packages/frontend/src/utils/`.
4.  Minimum of 20 new unit tests added.

## 3. Acceptance Criteria

-   Unit test count increases by at least 20.
-   All new tests pass.
-   Critical utility functions have positive and negative test cases.
-   `npm run test:unit` executes all new tests.
