# TASK: Implement Rate Limiting for API Endpoints

**Status:** backlog
**Priority:** High
**Lead:** Unassigned
**Dependencies:** None
**Related Documents:** packages/backend/api/server.js

---

## 1. Objective

Implement rate limiting middleware for the backend API to prevent abuse, denial-of-service attacks, and excessive resource consumption. This is a critical security control for a production-ready application.

## 2. Deliverables

1.  `rateLimitMiddleware.js` created in `packages/backend/api/middleware/`.
2.  Rate limiting applied globally to all `/api` routes in `server.js`.
3.  Specific, stricter rate limits applied to sensitive endpoints (e.g., `/api/auth`, `/api/requests`).
4.  Configuration allows for environment-based tuning (e.g., higher limits in dev).
5.  **ADR Created:** Document the choice of rate limiting library and strategy (ADR-XXX).

## 3. Acceptance Criteria

-   Global rate limit is active (e.g., 100 requests per 15 minutes).
-   Auth endpoints have stricter limits (e.g., 5 attempts per hour).
-   Exceeding the limit returns a `429 Too Many Requests` status code.
-   Rate limit headers (`X-RateLimit-Limit`, `X-RateLimit-Remaining`) are present in responses.
