# Use Tailwind CSS for Styling

**Status:** Accepted
**Date:** 2025-11-21
**Deciders:** Frontend Team (Retroactively documented by Gemini 3)
**Technical Story:** Evident in usage of utility classes (e.g., `bg-blue-600`, `text-white`) throughout components.

---

## Context
Traditional CSS or CSS-in-JS solutions can lead to large stylesheets, naming conflicts, and inconsistent designs. We needed a styling approach that promotes consistency, rapid development, and small bundle sizes.

## Decision
We use **Tailwind CSS** as our primary styling framework.

## Consequences

### Positive
-   **Speed:** Rapid UI development using utility classes.
-   **Consistency:** Design tokens (colors, spacing) are enforced by the configuration.
-   **Performance:** Unused styles are purged in production, resulting in minimal CSS files.
-   **Responsiveness:** Built-in mobile-first modifiers make responsive design easy.

### Negative
-   **Markup Clutter:** HTML/JSX can become cluttered with long class strings.
-   **Learning Curve:** Developers must memorize utility class names.

### Risks
-   **Inconsistency:** Without strict linting or component abstraction, developers might use arbitrary values (e.g., `w-[123px]`).

### Dependencies
-   `tailwindcss`
-   `postcss`
-   `autoprefixer`
