# TASK: Optimize Admin Role Check

**Status:** backlog
**Priority:** Medium
**Lead:** Unassigned
**Dependencies:** None
**Related Documents:** packages/backend/api/middleware/authMiddleware.js

---

## 1. Objective

Optimize the `isAdmin` middleware to eliminate the database query on every request. Currently, checking if a user is an admin requires fetching the `user_profiles` row every time, adding latency and database load. We should move this check to the JWT metadata (Custom Claims) or implement a caching strategy.

## 2. Deliverables

1.  **Strategy Selection:** Decide between Supabase Custom Claims (requires an Edge Function hook on auth) or caching (Redis/Memory). *Recommendation: Custom Claims for statelessness.*
2.  **Implementation:**
    -   If Custom Claims: Create a Supabase Auth Hook to add `role: admin` to the JWT `app_metadata`.
    -   Update `isAdmin` middleware to check `req.user.app_metadata.role` instead of querying the DB.
3.  **Fallback:** Maintain the DB check as a fallback if the claim is missing (optional, for backward compatibility).

## 3. Acceptance Criteria

- [ ] `isAdmin` middleware no longer queries `user_profiles` table for users with the correct claim.
- [ ] Admin routes remain secure (non-admins cannot access).
- [ ] Performance improvement verified (reduced latency on admin endpoints).
