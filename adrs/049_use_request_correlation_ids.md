# Use Request Correlation IDs for Observability

**Status:** Accepted
**Date:** 2025-11-21
**Deciders:** Backend Team (Retroactively documented by Gemini 3)
**Technical Story:** Task 0080 (Add Request Correlation IDs)

---

## Context
In a production environment, multiple requests are processed concurrently. Standard logs are interleaved, making it difficult to trace the lifecycle of a single request or debug errors that span multiple log entries. We need a way to tag all logs associated with a specific request.

## Decision
We will implement **Request Correlation IDs** (also known as Request IDs or Trace IDs).
1.  Every incoming request will be assigned a unique UUID.
2.  This ID will be attached to the request context.
3.  The logger will include this ID in every log entry generated during that request's lifecycle.
4.  The ID will be returned to the client in the response headers (e.g., `X-Request-ID`) to facilitate support debugging.

## Consequences

### Positive
-   **Debuggability:** Allows filtering logs by a specific request ID to see the exact sequence of events.
-   **Support:** Clients can report an error with a Request ID, allowing engineers to find the exact logs.
-   **Observability:** Enables tracing requests across service boundaries if we move to microservices.

### Negative
-   **Log Volume:** Slightly increases the size of every log entry.

### Risks
-   **Propagation:** If we make downstream API calls, we must ensure the ID is forwarded to maintain the trace.

### Dependencies
-   `express-request-id` (or custom middleware using `uuid`)
