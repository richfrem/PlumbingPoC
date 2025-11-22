# ADR-036: Choice of Supabase for Auth and Database

**Status:** accepted
**Date:** 2025-11-21
**Deciders:** Initial Team, Retroactively Documented by Gemini 3
**Technical Story:** Initial project setup

---

## Context

The application requires a robust relational database and a secure authentication system. Building these from scratch is time-consuming and prone to security risks. We needed a managed solution that provides both.

## Decision

We use **Supabase** as our backend-as-a-service provider.

-   **Database:** PostgreSQL (managed by Supabase).
-   **Auth:** Supabase Auth (GoTrue) for user management and JWT generation.
-   **Realtime:** Supabase Realtime for live updates.

**Rationale:**
-   **PostgreSQL:** Industry-standard, powerful relational database.
-   **Integrated Auth:** Seamless integration between auth users and database RLS (Row Level Security).
-   **Developer Experience:** Excellent client libraries and dashboard.
-   **Open Source:** Based on open-source technologies, reducing vendor lock-in fears compared to Firebase.

## Consequences

### Positive
-   Rapid development of auth flows.
-   Strong security model via RLS.
-   Built-in realtime capabilities.

### Negative
-   Dependency on Supabase infrastructure.
-   RLS logic can become complex to debug.

### Risks
-   Vendor lock-in (mitigated by underlying Postgres).
-   Mitigation: Avoid using proprietary Supabase features where standard SQL suffices.

### Dependencies
-   `@supabase/supabase-js` client library.
