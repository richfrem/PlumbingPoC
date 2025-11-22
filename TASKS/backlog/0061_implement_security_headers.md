# TASK: Implement Security Headers with Helmet

**Status:** backlog
**Priority:** High
**Lead:** Unassigned
**Dependencies:** None
**Related Documents:** packages/backend/api/server.js

---

## 1. Objective

Enhance application security by implementing HTTP security headers using the `helmet` middleware. This protects against common web vulnerabilities like XSS, clickjacking, and content sniffing.

## 2. Deliverables

1.  `helmet` package installed in `@plumbingpoc/backend`.
2.  Helmet middleware configured in `packages/backend/api/server.js`.
3.  Content Security Policy (CSP) configured to allow necessary external resources (e.g., Supabase, Google Maps).
4.  **ADR Created:** Document the decision to use Helmet and the specific configuration choices (ADR-XXX).

## 3. Acceptance Criteria

-   Security headers (HSTS, X-Frame-Options, X-XSS-Protection, etc.) are present in API responses.
-   Application functions correctly with CSP enabled (no console errors for blocked resources).
-   `X-Powered-By` header is removed or obscured.
