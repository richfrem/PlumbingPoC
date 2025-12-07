# Use Zod for Runtime Data Validation

**Status:** Accepted
**Date:** 2025-11-21
**Deciders:** Backend Team (Retroactively documented by Gemini 3)
**Technical Story:** Task 0077 (Standardize Input Validation)

---

## Context
JavaScript is loosely typed, and TypeScript types disappear at runtime. API endpoints receive raw JSON data that may be malformed, missing fields, or contain malicious payloads. Relying on ad-hoc checks (`if (!req.body.email) ...`) is error-prone, inconsistent, and hard to maintain.

## Decision
We will use **Zod** as our standard library for runtime schema validation.
1.  All API request bodies, query parameters, and critical internal data structures will be defined as Zod schemas.
2.  Validation will be enforced via middleware *before* reaching the controller logic.
3.  Invalid data will result in a standardized 400 Bad Request response with detailed error messages.

## Consequences

### Positive
-   **Type Safety:** Zod schemas can infer TypeScript types, ensuring the code matches the runtime validation.
-   **Developer Experience:** Concise, chainable API for defining complex rules (e.g., email format, min length).
-   **Security:** Whitelists allowed fields by default (stripping unknown keys), preventing mass-assignment vulnerabilities.
-   **Consistency:** Centralizes validation logic, making the API behavior predictable.

### Negative
-   **Performance:** Slight runtime overhead for parsing/validating large objects (negligible for typical API payloads).

### Risks
-   **Schema Drift:** If the Zod schema and the database schema diverge, valid data might be rejected or invalid data might cause DB errors.

### Dependencies
-   `zod`
