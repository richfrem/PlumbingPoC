# TASK: Secure Netlify Functions

**Status:** Done
**Priority:** Critical
**Lead:** Antigravity
**Dependencies:** None
**Related Documents:** packages/backend/netlify/functions/triage-agent.mjs

---

## 1. Objective

Implement authentication and authorization controls for Netlify Functions (specifically `triage-agent.mjs`). Currently, these functions may be publicly accessible, allowing anyone to trigger AI costs or exploit the logic. We must ensure only authorized requests (from our own backend or authenticated users) can invoke them.

## 2. Deliverables

1.  **Shared Auth Middleware/Utility:** A reusable function for Netlify handlers to validate requests.
2.  **Token Validation:** Implementation of JWT verification (using Supabase Auth) or a shared secret mechanism for backend-to-function communication.
3.  **Update `triage-agent.mjs`:** Integrate the security check at the start of the handler.
4.  **Environment Config:** Add necessary secrets (if using shared secret) to Netlify environment variables.

## 3. Acceptance Criteria

- [x] `triage-agent` returns 401 Unauthorized if no token/secret is provided.
- [x] `triage-agent` returns 403 Forbidden if the token is invalid.
- [x] Valid requests from the application successfully invoke the function.
- [x] Unit tests cover authorized vs. unauthorized scenarios.

## Implementation Notes
- **Solution:** Implemented a shared secret mechanism using `NETLIFY_FUNCTION_SECRET`.
- **Mechanism:** The backend sends this secret in the `x-function-secret` header. The Netlify function verifies it before execution.
- **Storage:** The secret is stored in `~/.zshrc` (local) and Netlify Environment Variables (production).
- **Status:** Vulnerability closed. External access is now blocked without the secret key.
