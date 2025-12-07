# Use Supabase for Backend-as-a-Service

**Status:** Accepted
**Date:** 2025-11-21
**Deciders:** Architecture Team (Retroactively documented by Gemini 3)
**Technical Story:** Found in `packages/backend/config/supabase/index.js` and `package.json` dependencies.

---

## Context
Building a scalable backend from scratch involves managing databases, authentication, real-time subscriptions, and storage. To accelerate development and reduce operational overhead, we sought a Backend-as-a-Service (BaaS) provider.

## Decision
We use **Supabase** as our primary backend infrastructure provider. This includes:
-   **PostgreSQL** for the relational database.
-   **GoTrue** for authentication.
-   **Realtime** for live updates.
-   **Storage** for file uploads.

## Consequences

### Positive
-   **Speed:** Instant provision of a production-ready Postgres database.
-   **Auth Integration:** Seamless handling of users, sessions, and row-level security (RLS).
-   **Open Source:** Based on open standards (Postgres), reducing vendor lock-in compared to Firebase.
-   **DX:** Excellent JavaScript client (`@supabase/supabase-js`).

### Negative
-   **Complexity:** RLS policies can be complex to write and debug.
-   **Vendor Reliance:** Heavy reliance on Supabase's specific implementation of Auth and Realtime.

### Risks
-   **Security Misconfiguration:** Incorrect RLS policies can expose sensitive data.
-   **Rate Limits:** Free/Pro tiers have limits on database connections and API calls.

### Dependencies
-   `@supabase/supabase-js`
