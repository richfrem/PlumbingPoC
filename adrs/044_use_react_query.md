# Use React Query for Server State Management

**Status:** Accepted
**Date:** 2025-11-21
**Deciders:** Frontend Team (Retroactively documented by Gemini 3)
**Technical Story:** Found in `packages/frontend/src/main.tsx` and `package.json`

---

## Context
Managing server state (data fetched from APIs) in React applications can be complex. Challenges include caching, deduplication, background updates, and handling loading/error states. We needed a robust solution to handle these concerns without reinventing the wheel.

## Decision
We use **TanStack Query (React Query)** as our standard library for fetching, caching, synchronizing, and updating server state in the frontend application.

## Consequences

### Positive
-   **Simplified Data Fetching:** Hooks like `useQuery` and `useMutation` reduce boilerplate code.
-   **Automatic Caching:** Data is cached and invalidated intelligently, improving performance.
-   **DevTools:** Excellent developer tools for debugging state.
-   **Optimistic Updates:** Built-in support for optimistic UI updates.

### Negative
-   **Learning Curve:** Developers must understand the "stale-while-revalidate" caching strategy.
-   **Bundle Size:** Adds to the overall bundle size (though negligible compared to benefits).

### Risks
-   **Over-fetching:** If query keys are not managed correctly, we might fetch data too often.
-   **Stale Data:** Improper invalidation logic could show users outdated information.

### Dependencies
-   `@tanstack/react-query`
