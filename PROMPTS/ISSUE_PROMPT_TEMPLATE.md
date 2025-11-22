# Issue/Idea Prompt Template

[Project Name] – [Specific Issue/Idea]

**Owner:** [Name]
**Date:** [YYYY‑MM‑DD]
**Status:** Draft / Review / Approved / Implemented

**Related Resources**
- **ADRs:** Check `ADRS/`. Use `tools/scaffolds/get_next_adr_number.py` for numbering and `ADRS/adr_schema.md` as a template.
- **Tasks:** Check `TASKS/`. Use `tools/scaffolds/get_next_task_number.py` for numbering and `TASKS/task_schema.md` as a template.
- **Requirements:** Check `REQUIREMENTS/`. Use `tools/scaffolds/get_next_requirement_number.py` for numbering and `REQUIREMENTS/requirement_schema.md` as a template.
- **Docs:** Update or reference documentation in `docs/`.

## Problem Statement
- Briefly describe the specific problem or opportunity (1‑2 sentences).
- Why does this matter to users or the business?
- Supporting evidence (metrics, user feedback, bug reports, analytics).

## Proposed Solution (High‑Level)
- One‑sentence summary of the approach.
- Sketch of the core idea (e.g., new UI component, API change, workflow tweak).

## Acceptance Criteria
| Criterion | Description |
|-----------|-------------|
| ✅ | What must be true for the solution to be considered complete? |
| ✅ | Performance / security / accessibility requirements |
| ✅ | Edge‑case handling |

## Impact & Risks
- **Impact:** Which parts of the codebase, CI/CD, or users are affected?
- **Risks:** Potential regressions, dependencies, timeline concerns.

## Implementation Notes
- Rough steps or tasks needed.
- Owner(s) and reviewers.
- Any required design or research work.

## Review Sign‑off
| Reviewer | Role | Decision |
|----------|------|----------|
|          |      |          |

---
*Use this template for any focused issue, bug, spike, or small feature idea that doesn’t warrant a full project‑level document.*
