# TASK: Audit Supabase Service Role Usage

**Status:** backlog
**Priority:** Critical
**Lead:** Unassigned
**Dependencies:** None
**Related Documents:** packages/backend/api/config/supabase/database.js

---

## 1. Objective

Audit and restrict the usage of the Supabase `SERVICE_ROLE_KEY` in the backend. The `database.js` export currently uses the Service Role key, which bypasses all Row Level Security (RLS). We need to ensure this "God Mode" client is only used when absolutely necessary (e.g., admin overrides, background jobs) and that standard user operations use a client scoped to the user's auth context.

## 2. Deliverables

1.  **Audit Report:** Identify all imports of `packages/backend/api/config/supabase/database.js`.
2.  **Refactoring:**
    -   For user-centric operations, ensure we are passing the user's JWT to `createClient` (or using `authMiddleware`'s `req.user` context if applicable) to respect RLS.
    -   Explicitly comment/mark usages where Service Role is intentional.
3.  **Code Safety:** Consider renaming the default export to `adminDatabase` or `sudoDatabase` to make its privileged nature explicit.

## 3. Acceptance Criteria

- [ ] All usages of the Service Role client are reviewed and justified.
- [ ] User-facing read/write operations respect RLS policies where possible.
- [ ] "God Mode" client usage is minimized and clearly documented in code.
