# Task: Implement Secure HTTP Headers with Helmet

**Status:** Proposed
**Priority:** High
**Type:** Security Hardening
**Owner:** Backend Team

## Context
The application currently lacks standard security headers (HSTS, X-Frame-Options, X-XSS-Protection, etc.). This leaves the application vulnerable to clickjacking, cross-site scripting (XSS), and other common web attacks.

## Requirements
1.  **Install `helmet`:** Add this package to `@plumbingpoc/backend`.
2.  **Configure Helmet:** Apply `helmet()` middleware in `server.js` before other middleware.
3.  **Customize Policies:**
    -   Enable **HSTS** (Strict-Transport-Security) for production.
    -   Configure **CSP** (Content Security Policy) to allow necessary scripts (Supabase, Analytics) but block unknown sources.
    -   Disable `X-Powered-By` header to hide server details.

## Acceptance Criteria
- [ ] `helmet` is installed.
- [ ] Middleware is active in `server.js`.
- [ ] Security headers are present in API responses (verify with `curl -I`).
- [ ] CSP allows legitimate app functionality without console errors.
