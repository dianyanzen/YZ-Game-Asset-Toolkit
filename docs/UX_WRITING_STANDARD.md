# International product design and UX writing

English is the source language for the entire product: application, installer, errors, tooltips, onboarding, tutorials, documentation, generated instructions, examples, packaging and public contribution materials. Use clear international English and consistent US spelling for technical terms. Future translations may be added through a separate localization layer; do not mix languages in the default interface.

## Design principles

- Start with a useful action. Home guides a first-time creator to a sample or project, not a wall of settings.
- Focused workspaces show relevant tools; All tools remains available for experienced creators. Keep progress and recovery discoverable.
- Prefer familiar words: Create, Open, Save, Play test, Download. Explain sprite sheet, frames and onion skin where first used.
- Write short, direct sentences. Avoid buzzwords, exaggerated claims, robotic filler and promotional superlatives.
- Errors should explain what happened, what is preserved and how to recover. Do not blame the user or claim success before a job finishes.
- Use clear action hierarchy, readable type, consistent spacing, visible focus and labeled form controls. Aim for WCAG 2.2 AA; compliance requires an actual audit.
- Use color plus text for state, meaningful labels for icons, keyboard-accessible navigation and responsive layouts. Maintain touch targets around 44 px where practical.
- Show contextual help at the point of need. Hide advanced configuration unless requested; never require a terminal for the supported beginner path.
- State limitations, costs, privacy and provider readiness accurately. Confirm before replacing work; retain editable files.

## Terminology

| Use | Meaning |
| --- | --- |
| Project | Recipe and map settings for a game |
| Animation | Editable sequence of image frames |
| Sprite sheet | One image containing multiple frames; atlas in technical files |
| Play test | Try the current game before downloading it |
| Download | Save a file or ZIP to your computer |
| Apply changes | Replace the selected frame with an edited draft |
| Discard draft | Leave the original frame unchanged |

## Review gate

Every user-facing change needs an English copy review, terminology check, keyboard and responsive browser test, and applicable error/recovery tests. Review generated standalone HTML, installer payload, bundled instructions, examples and docs, not just source files. Update browser tests when labels or navigation change. Do not mark unrun user studies or accessibility audits as passing.

## Current implementation

Focused workspaces, a Home introduction, consistent navigation and UI styling, reviewed English interface copy and installer, and a first-use guide. No external humanizer library or AI service is required; humanization means editing for clarity and natural action-oriented language. The automated copy guard detects selected known legacy language markers; it is not a complete language detector. Full browser verification and independent international usability review remain pending.
