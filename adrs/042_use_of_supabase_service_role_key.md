# Use of Supabase Service Role Key in Backend

**Status:** accepted
**Date:** 2025-11-21
**Deciders:** Antigravity (Retroactive)
**Technical Story:** Initial Backend Implementation

---

## Context

The backend API requires the ability to perform privileged operations that may be restricted by Row Level Security (RLS) policies in the database, such as:
-   Checking user roles (`isAdmin` middleware).
-   Managing data across tenants or users for administrative purposes.
-   Running background jobs (cron tasks) where no user session exists.

Supabase provides a `SERVICE_ROLE_KEY` which bypasses RLS.

## Decision

We use the `SERVICE_ROLE_KEY` to initialize the server-side Supabase client (`packages/backend/api/config/supabase/database.js`). This client is treated as a trusted system component with full access privileges.

**Constraints:**
1.  This key **MUST NEVER** be exposed to the frontend (client-side).
2.  This key **MUST** be stored in secure environment variables (`.env` locally, Netlify env vars in production).
3.  Usage of this client must be limited to administrative or system-level tasks.

## Consequences

### Positive
-   Allows implementation of administrative features without complex RLS policy workarounds.
-   Enables background processing and system-level data management.

### Negative
-   **Security Risk:** If the backend is compromised or the client is misused, RLS protections are nullified.
-   **Complexity:** Developers must be conscious of *which* client they are using (User-scoped vs. Service-scoped) to avoid accidental data leaks.

### Risks
-   Accidental exposure of the key in client bundles (mitigated by `.env` separation and `VITE_` prefix rules).
-   Over-reliance on Service Role for standard operations, defeating the purpose of RLS.

### Dependencies
-   Supabase Project Configuration.
