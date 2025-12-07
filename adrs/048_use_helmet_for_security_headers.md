# Use Helmet for HTTP Security Headers

**Status:** Accepted
**Date:** 2025-11-21
**Deciders:** Backend Team (Retroactively documented by Gemini 3)
**Technical Story:** Task 0079 (Implement Secure HTTP Headers)

---

## Context
Web applications are vulnerable to a variety of attacks such as Cross-Site Scripting (XSS), Clickjacking, and MIME-sniffing if appropriate HTTP response headers are not set. Manually configuring these headers is error-prone and requires constant maintenance as security best practices evolve.

## Decision
We will use the **Helmet** middleware package for Express to automatically set secure HTTP headers.

## Consequences

### Positive
-   **Security:** Immediately mitigates common attack vectors by setting headers like `Strict-Transport-Security`, `X-Frame-Options`, and `X-Content-Type-Options`.
-   **Maintenance:** Helmet is actively maintained and updates its defaults to match current security standards.
-   **Simplicity:** A single middleware call covers multiple security concerns.

### Negative
-   **Configuration:** Strict Content Security Policy (CSP) defaults can break apps that rely on inline scripts or external resources (like Supabase or Analytics), requiring careful tuning.

### Risks
-   **Broken Functionality:** If CSP is too strict, legitimate application features (e.g., loading images from a CDN) may be blocked until whitelisted.

### Dependencies
-   `helmet`
