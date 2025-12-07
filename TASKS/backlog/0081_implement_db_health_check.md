# Task: Implement Database Health Check

**Status:** Proposed
**Priority:** Medium
**Type:** Operational Maturity
**Owner:** Backend Team

## Context
The current health check (`/api/health`) only returns a static JSON message. It does not verify if the backend can actually communicate with the Supabase database. A "zombie" service (web server up, DB down) would report healthy, confusing load balancers and monitoring systems.

## Requirements
1.  **Update `/api/health`:** Modify the route handler in `server.js` (or move to a controller).
2.  **Perform DB Query:** Execute a lightweight query (e.g., `SELECT 1`) using the Supabase client.
3.  **Handle Timeout:** Ensure the check fails fast (e.g., 2 seconds) if the DB is unresponsive.
4.  **Response:**
    -   **200 OK:** If DB is reachable. Return `{ status: 'ok', db: 'connected' }`.
    -   **503 Service Unavailable:** If DB check fails. Return `{ status: 'error', db: 'disconnected' }`.

## Acceptance Criteria
- [ ] Health check performs a real DB query.
- [ ] Returns 200 only when DB is reachable.
- [ ] Returns 503 when DB is unreachable (simulate by breaking config).
- [ ] Integration test updated to verify this behavior.
