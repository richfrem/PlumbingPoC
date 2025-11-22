# Requirement Schema v1.0

**Status:** Canonical
**Last Updated:** 2025-11-21

---

## Overview

This document defines the canonical schema for Requirements in the project. Requirements document specific functional and non-functional needs that the system must satisfy.

## Schema Structure

### 1. File Naming Convention
- **Format:** `XXX_requirement_title.md`
- **XXX:** Three-digit, zero-padded sequential number (e.g., `001`, `012`)
- **Title:** Lowercase, underscore-separated descriptive name
- **Example:** `001_user_authentication_flow.md`

### 2. Header Block (Required)
All Requirements must begin with a standardized header block:

```markdown
# [Requirement Title]

**Status:** [draft | proposed | accepted | deprecated]
**Date:** YYYY-MM-DD
**Owner:** [Name/Role]
**Type:** [Functional | Non-Functional | Constraint]
**Priority:** [High | Medium | Low]
**Related ADRs:** [List of related ADR numbers, e.g., 001, 005]
**Related Tasks:** [List of related Task numbers, e.g., 010]

---

## Description

[Clear, concise description of the requirement. What is needed and why?]

## User Story (Optional but Recommended)

**As a** [role],
**I want** [feature/capability],
**So that** [benefit/value].

## Acceptance Criteria

- [ ] Criterion 1
- [ ] Criterion 2
- [ ] Criterion 3

## Non-Functional Requirements (if applicable)

- **Performance:** [e.g., Response time < 200ms]
- **Security:** [e.g., Data must be encrypted at rest]
- **Scalability:** [e.g., Support 1000 concurrent users]

## Dependencies

- [List of other requirements or systems this depends on]

## Notes

[Any additional context, assumptions, or constraints]
```

### Field Definitions

**Status:**
- `draft`: Initial draft, not yet ready for review.
- `proposed`: Ready for review and discussion.
- `accepted`: Approved and ready for implementation.
- `deprecated`: No longer a valid requirement.

**Type:**
- `Functional`: Describes what the system should do.
- `Non-Functional`: Describes how the system should perform (quality attributes).
- `Constraint`: Limitations or restrictions (e.g., regulatory, technology).

**Priority:**
- `High`: Critical for the success of the project/release.
- `Medium`: Important but can be deferred if necessary.
- `Low`: Nice to have.

## Tooling

- **Numbering:** Use `tools/scaffolds/get_next_requirement_number.py` for sequential numbering.
- **Storage:** All Requirements stored in `REQUIREMENTS/` directory.
