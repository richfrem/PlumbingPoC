# Task: Investigate and Fix UI Flashing/Responsiveness Issues

**Status:** Proposed
**Priority:** High
**Type:** Bug Fix / UX Improvement
**Owner:** Frontend Team

## Context
Users are reporting degraded UI experience characterized by:
-   **Flashing Screens:** Visible flickering or layout shifts during interactions.
-   **Unresponsive Buttons:** Buttons sometimes require a double-click to register an action.
-   **Delayed Feedback:** Lack of immediate visual feedback when an action is triggered.

These issues suggest potential problems with:
-   **React State Management:** Excessive re-renders or improper state updates.
-   **Event Handling:** Race conditions or blocking operations in event handlers.
-   **Loading States:** Missing or jarring loading indicators (layout shift).
-   **Focus Management:** Accessibility focus jumping unexpectedly.

## Requirements
1.  **Reproduction:**
    -   Identify specific flows where this occurs (e.g., submitting a quote, opening a modal, navigating tabs).
    -   Use React DevTools Profiler to record rendering performance during these actions.
2.  **Diagnosis:**
    -   Check for "prop drilling" causing unnecessary re-renders of large component trees.
    -   Verify `useEffect` dependency arrays to ensure effects aren't firing in loops.
    -   Inspect button `onClick` handlers for async operations that don't disable the button immediately (leading to double-clicks).
    -   Check for `key` prop issues in lists that might cause React to trash the DOM.
3.  **Remediation:**
    -   **Debounce/Throttle:** Apply to rapid inputs if necessary.
    -   **Optimistic UI:** Show immediate feedback (spinners/disabled states) *before* the async operation completes.
    -   **Memoization:** Use `React.memo`, `useMemo`, and `useCallback` where expensive calculations or re-renders are identified.
    -   **Layout Stability:** Reserve space for loading content to prevent layout shifts (CLS).

## Acceptance Criteria
- [ ] Root cause(s) of flashing and double-clicks identified and documented.
- [ ] Buttons show immediate visual feedback (disabled/loading state) on first click.
- [ ] Unnecessary re-renders reduced in critical paths (verified via Profiler).
- [ ] UI transitions are smooth without jarring flashes.
