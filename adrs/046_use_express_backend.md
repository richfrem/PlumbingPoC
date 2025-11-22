# Use Express for Backend API

**Status:** Accepted
**Date:** 2025-11-21
**Deciders:** Backend Team (Retroactively documented by Gemini 3)
**Technical Story:** Found in `packages/backend/api/server.js`

---

## Context
We required a backend framework to handle API requests, routing, and middleware. The solution needed to be lightweight, widely supported, and compatible with serverless deployment targets (like Netlify Functions).

## Decision
We use **Express.js** as our backend web application framework.

## Consequences

### Positive
-   **Ecosystem:** Massive ecosystem of middleware (CORS, body-parser, rate-limit).
-   **Familiarity:** Industry standard for Node.js, reducing onboarding time.
-   **Flexibility:** Unopinionated, allowing us to structure the app as needed.
-   **Serverless Compatibility:** Can be easily wrapped (e.g., `serverless-http`) for deployment on Lambda/Netlify.

### Negative
-   **Boilerplate:** Requires manual setup for things like error handling and validation compared to opinionated frameworks (like NestJS).
-   **Async Handling:** Older versions required wrappers for async errors (though Express 5.x improves this).

### Risks
-   **Maintenance:** Express 4.x was stagnant for a long time; we must ensure we are on a supported version (currently migrating to 5.x).

### Dependencies
-   `express`
