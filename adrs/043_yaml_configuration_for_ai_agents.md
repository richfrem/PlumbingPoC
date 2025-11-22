# YAML Configuration for AI Agents

**Status:** accepted
**Date:** 2025-11-21
**Deciders:** Antigravity (Retroactive)
**Technical Story:** Triage Agent Implementation

---

## Context

AI Agents (like the Triage Agent) require complex configuration, including:
-   System prompts.
-   Model selection (e.g., `gpt-4o`, `gpt-5-nano`).
-   Output schemas (JSON structures).
-   Workflow nodes/steps.

Hardcoding these in JavaScript/TypeScript makes them difficult to modify, visualize, or share with non-technical stakeholders. We need a format that separates "Agent Behavior" from "Agent Logic."

## Decision

We use **YAML** files (e.g., `agents/triage-agent.yaml`) to define the configuration and behavior of AI agents.

**The YAML schema includes:**
-   `id`: Unique identifier.
-   `nodes`: List of execution steps (prompts, models, outputs).
-   `output`: Schema definitions for structured responses.

## Consequences

### Positive
-   **Readability:** YAML is human-readable and supports multi-line strings (great for prompts).
-   **Portability:** Agent definitions can be moved or versioned independently of the code.
-   **Flexibility:** Models and prompts can be tuned without redeploying the application logic (if config is fetched remotely, though currently it is bundled).

### Negative
-   **Parsing Overhead:** Requires runtime parsing of YAML.
-   **Validation:** No compile-time type checking for the YAML structure (requires runtime schema validation).

### Risks
-   Invalid YAML syntax causing runtime crashes.
-   Desynchronization between the YAML schema and the code that consumes it.

### Dependencies
-   `yaml` npm package.
