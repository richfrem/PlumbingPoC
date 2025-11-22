# Use Rate Limiting for API Protection

**Status:** Accepted
**Date:** 2025-11-21
**Deciders:** Backend Team (Retroactively documented by Gemini 3)
**Technical Story:** Task 0076 (Implement Rate Limiting)

---

## Context
Publicly accessible APIs are targets for abuse, including brute-force attacks (guessing passwords), denial-of-service (flooding the server), and scraping. Without controls, a single malicious or buggy client can degrade service for all users.

## Decision
We will implement **Rate Limiting** using `express-rate-limit`.
-   **Global Limit:** A baseline limit applied to all routes to prevent general abuse.
-   **Strict Limit:** Tighter limits applied to sensitive endpoints (Authentication, Form Submission) to prevent brute-force and spam.

## Consequences

### Positive
-   **Availability:** Protects server resources from being exhausted by a single source.
-   **Security:** Mitigates brute-force attacks on login endpoints.
-   **Cost Control:** Prevents spikes in usage that could incur costs (e.g., excessive DB reads or third-party API calls).

### Negative
-   **False Positives:** Legitimate users behind a shared IP (e.g., corporate NAT, university wifi) might be blocked if limits are too aggressive.
-   **State Management:** Default memory store does not scale across multiple server instances (requires Redis for distributed limiting).

### Risks
-   **Configuration:** Setting limits too low can frustrate legitimate users.
-   **Bypass:** Sophisticated attackers can rotate IP addresses to bypass IP-based limits.

### Dependencies
-   `express-rate-limit`
