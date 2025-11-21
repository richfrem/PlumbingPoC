# TASK: Implement Structured Logging

**Status:** backlog
**Priority:** High
**Lead:** Unassigned
**Dependencies:** None
**Related Documents:** packages/backend/api/server.js

---

## 1. Objective

Replace ad-hoc `console.log` and `console.error` statements with a structured logging library (e.g., Winston or Pino). This ensures logs are machine-readable (JSON), have proper severity levels (INFO, WARN, ERROR), and can be easily ingested by monitoring tools in the future.

## 2. Deliverables

1.  `logger.js` utility created in `packages/backend/api/utils/`.
2.  Logger configured with JSON format for production and pretty-print for development.
3.  `console.log` and `console.error` replaced with `logger.info` and `logger.error` throughout the backend.
4.  **ADR Created:** Document the choice of logging library and standard (ADR-XXX).

## 3. Acceptance Criteria

-   No raw `console.log` statements remain in backend code.
-   Logs output in JSON format when `NODE_ENV=production`.
-   Logs include timestamps and log levels.
-   Request logging middleware (e.g., `morgan` or custom) integrates with the structured logger.
