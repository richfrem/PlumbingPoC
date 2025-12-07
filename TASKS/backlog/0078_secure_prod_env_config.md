# Task: Secure Production Environment Configuration

**Status:** Proposed
**Priority:** Medium
**Type:** DevOps / Security
**Owner:** DevOps Lead

## Context
The file `packages/backend/api/server.js` currently imports `dotenv` and configures it with a relative path `../../.env`. While the comment notes this is safe for Netlify, relying on `dotenv` in production code can be risky if not strictly managed. We should ensure a clean separation between local dev (using .env) and production (using environment variables injected by the platform).

## Requirements
1.  **Conditional Loading:** Wrap the `dotenv` configuration in a check for `process.env.NODE_ENV !== 'production'`.
2.  **Verification:** Verify that Netlify (or the target production environment) is correctly injecting variables without the need for the `.env` file.
3.  **Documentation:** Update `INTERNAL_DEV_README.md` to explicitly state how env vars are handled in Prod vs. Dev.

## Acceptance Criteria
- [ ] `server.js` only loads `.env` in non-production environments.
- [ ] Production deployment succeeds and can access necessary secrets.
- [ ] Documentation updated.
