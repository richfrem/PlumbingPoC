# TASK: Audit and Enforce Input Validation

**Status:** backlog
**Priority:** Medium
**Lead:** Unassigned
**Dependencies:** None
**Related Documents:** packages/backend/api/middleware/validationMiddleware.js

---

## 1. Objective

Ensure that **every** API endpoint in the backend utilizes the existing Zod-based `validationMiddleware`. This "defense at the edge" strategy prevents malformed data from reaching controllers and database logic.

## 2. Deliverables

1.  Audit report listing all API routes and their current validation status.
2.  Zod schemas created for any routes missing validation.
3.  `validationMiddleware` applied to all routes in `packages/backend/api/routes/`.
4.  **ADR Created:** Document the standard validation patterns and library choice (ADR-XXX).

## 3. Acceptance Criteria

-   100% of API endpoints have input validation middleware attached.
-   Invalid payloads return `400 Bad Request` with specific field errors.
-   No "implicit" validation inside controllers; all checks moved to middleware/schemas.
