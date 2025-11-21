# ADR-035: Choice of Monorepo Structure

**Status:** accepted
**Date:** 2025-11-21
**Deciders:** Initial Team, Retroactively Documented by Gemini 3
**Technical Story:** Initial project setup

---

## Context

The project consists of a distinct frontend (React/Vite) and backend (Node/Express) that share a domain but have separate deployment lifecycles and dependencies. Managing them in separate repositories creates friction for full-stack features. A unified structure was needed.

## Decision

We use a **Package-Based Monorepo** structure managed by npm workspaces.

-   **Root:** Orchestration, shared config, e2e tests.
-   **packages/frontend:** The React application.
-   **packages/backend:** The Node.js API.

**Rationale:**
-   **Co-location:** Frontend and backend code for features are close together.
-   **Shared Dependencies:** npm workspaces allow efficient dependency hoisting.
-   **Unified Tooling:** Single `npm install` sets up the entire project.
-   **Atomic Commits:** Full-stack features can be committed in a single atomic change.

## Consequences

### Positive
-   Simplified developer onboarding (one repo to clone).
-   Easier coordination of breaking API changes.
-   Shared CI/CD pipeline definitions.

### Negative
-   Potential for tighter coupling if boundaries aren't respected.
-   Larger initial download size.

### Risks
-   "Spaghetti code" across boundaries if imports aren't restricted.
-   Mitigation: Strict linting rules preventing cross-package imports except for shared libraries (if added later).

### Dependencies
-   npm workspaces support (npm 7+).
