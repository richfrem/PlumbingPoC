# TASK: Implement Centralized Error Handling

**Status:** backlog
**Priority:** High
**Lead:** Unassigned
**Dependencies:** Blocks #004 (Logging)
**Related Documents:** packages/backend/api/server.js

---

## 1. Objective

Create a robust, centralized error handling mechanism to ensure all exceptions are caught, logged, and returned to the client in a consistent format. This prevents information leakage (stack traces in prod) and ensures the app doesn't crash silently.

## 2. Deliverables

1.  `AppError` class created for operational errors (extending built-in Error).
2.  Global error handling middleware refactored in `packages/backend/api/middleware/errorMiddleware.js`.
3.  Async error wrapper (or `express-async-errors`) implemented to catch promise rejections automatically.
4.  **ADR Created:** Document the error handling strategy and response format (ADR-XXX).

## 3. Acceptance Criteria

-   All API errors return a consistent JSON structure (e.g., `{ status, message, code }`).
-   Stack traces are hidden in production.
-   Operational errors (e.g., 404 Not Found, 400 Bad Request) are handled explicitly.
-   Uncaught exceptions and unhandled rejections are caught and logged before process exit.
