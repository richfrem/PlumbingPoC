# Task: Add Request Correlation IDs to Logs

**Status:** Proposed
**Priority:** Medium
**Type:** Operational Maturity
**Owner:** Backend Team

## Context
Current logs (`packages/backend/api/utils/logger.js`) capture messages but do not link log entries belonging to the same request. In a production environment with concurrent traffic, this makes debugging impossible as logs from different requests are interleaved.

## Requirements
1.  **Install `express-request-id` (or similar):** Add a middleware to generate a unique ID (UUID) for every incoming request.
2.  **Attach ID to Context:** Ensure the ID is available to the logger (e.g., via `req.id` or `AsyncLocalStorage`).
3.  **Update Logger Format:** Modify `winston` configuration to include `requestId` in the JSON output.
4.  **Log Request Start/End:** Add middleware to log the start and completion (with duration and status code) of every request, including the ID.

## Acceptance Criteria
- [ ] Every log entry includes a `requestId` field.
- [ ] Request start and end are logged with the same ID.
- [ ] 500 errors include the `requestId` for easier lookup.
