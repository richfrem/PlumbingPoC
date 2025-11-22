# Task: Standardize Input Validation with Zod Middleware

**Status:** Proposed
**Priority:** High
**Type:** Refactor / Security
**Owner:** Backend Team

## Context
While `zod` is present in the project dependencies, its usage appears sporadic. Some controllers may be manually validating input or relying on the database to catch errors. A robust API requires a unified validation layer that runs *before* the controller logic.

## Requirements
1.  **Create Validation Middleware:** Implement a generic Express middleware (e.g., `validateRequest(schema)`) that accepts a Zod schema.
2.  **Define Schemas:** Create Zod schemas for all write operations (POST/PUT):
    -   `userProfileSchema` (for `userRoutes.js`)
    -   `quoteRequestSchema` (for `requestRoutes.js`)
3.  **Apply Middleware:** Attach the validation middleware to the respective routes in `packages/backend/api/routes/*.js`.
4.  **Error Handling:** Ensure validation errors are caught and passed to the `globalErrorHandler` with a 400 Bad Request status and clear details.

## Acceptance Criteria
- [ ] Generic Zod middleware created.
- [ ] Schemas defined for User Profile and Quote Request.
- [ ] Middleware applied to at least `userRoutes` and `requestRoutes`.
- [ ] Invalid requests return 400 with specific field error messages.
