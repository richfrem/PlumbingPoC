# Task: Implement Rate Limiting on API Routes

**Status:** Proposed
**Priority:** High
**Type:** Security Hardening
**Owner:** Backend Team

## Context
The current API (`packages/backend/api/server.js`) exposes several endpoints (`/api/auth`, `/api/requests`, etc.) without any visible rate limiting. This leaves the application vulnerable to:
-   Brute-force attacks on authentication endpoints.
-   Denial of Service (DoS) attacks by flooding the server with requests.
-   Resource exhaustion.

## Requirements
1.  **Install `express-rate-limit`:** Add this package to `@plumbingpoc/backend`.
2.  **Configure Global Limiter:** Apply a sensible default limit to all routes (e.g., 100 requests per 15 minutes).
3.  **Configure Strict Limiter:** Apply a stricter limit to sensitive routes:
    -   `/api/auth/*` (Login/Signup)
    -   `/api/requests` (Submission)
4.  **Environment Configuration:** Allow limits to be tuned via environment variables (e.g., `RATE_LIMIT_WINDOW_MS`, `RATE_LIMIT_MAX`).
5.  **Response:** Return a standard `429 Too Many Requests` error with a `Retry-After` header.

## Acceptance Criteria
- [ ] `express-rate-limit` is installed.
- [ ] Global rate limiter middleware is applied in `server.js`.
- [ ] Strict rate limiter is applied to auth and submission routes.
- [ ] Manual testing confirms 429 response when limit is exceeded.
- [ ] Unit/Integration tests verify the middleware is active.
