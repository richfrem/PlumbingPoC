# Task: Create Integration Tests for Auth Flows

**Status:** Proposed
**Priority:** High
**Type:** Testing
**Owner:** QA / Backend Team

## Context
While `health.test.ts` and `requests.test.ts` exist, there are no integration tests for the critical Authentication flows (`/api/auth/*` or protected routes). We rely on manual testing or unit tests, which don't verify the actual API behavior with middleware.

## Requirements
1.  **Create `tests/integration/api/auth.test.ts`:** New test file.
2.  **Test Scenarios:**
    -   **Protected Route Access:** Verify 401 when accessing a protected route without a token.
    -   **Valid Token Access:** Verify 200 when accessing with a mocked valid token.
    -   **Admin Access:** Verify 403 when a non-admin user tries to access admin-only routes.
3.  **Mocking:** Use `vi.mock` to mock the Supabase client in `authMiddleware.js` so we don't hit the real Auth API during tests.

## Acceptance Criteria
- [ ] `auth.test.ts` created.
- [ ] Tests pass for 401 (No Token), 200 (Valid Token), and 403 (Forbidden).
- [ ] CI pipeline runs these tests successfully.
