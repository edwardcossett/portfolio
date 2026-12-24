# Design System: High-Tech Workbench

## Aesthetic Overview
A blend of a "Cyberpunk Terminal" and a "Professional Builder's Workbench". It should feel like a high-end engineering environment—precise, functional, and technologically advanced.

## Visual Language
- **Theme:** Dark Mode (Primary).
- **Typography:** Monospace fonts (e.g., JetBrains Mono, Fira Code, or standard system monospace) for data and headers. Sans-serif for long-form body text for readability.
- **Accents:** Neon "Cyber" colors (Electric Blue, Matrix Green, Warning Amber).
- **Layout:** Structured Grid system. Everything should feel aligned and modular, like a dashboard or a blueprint.
- **Components:** Bordered "cards" with subtle glows, "terminal" blocks for status or logs, and progress bars.
- **Experience Timeline:** Stacked `workbench-card` blocks aligned to a thin vertical rail with circular accent node markers. Overview role rows are separated by subtle dividers; detail-page role summaries use an accent left border above the achievement list.
- **Stint Grouping:** When a company has multiple non-contiguous tenure stints, role rows are grouped under monospace `Stint //` labels and detail timelines reset with a dashed `// Gap between stints` divider.
- **Education & Credentials:** Coursework renders as chip tags, certifications as bordered rows with issuer metadata and an optional verify action, and the related capstone uses the same linked project card style as experience detail pages.

## Color Palette (Tailwind inspired)
- **Background:** `bg-black`, `bg-zinc-950` (Deep blacks and very dark grays).
- **Surface:** `bg-zinc-900`, `border-zinc-800` (Lighter grays for cards/sections).
- **Primary Accent:** `text-cyan-400`, `border-cyan-500` (Electric Blue).
- **Secondary Accent:** `text-emerald-400`, `border-emerald-500` (Matrix Green).
- **Warning/Alert:** `text-amber-500`, `border-amber-500` (Amber).
- **Text:** `text-zinc-300` (Muted gray), `text-white` (Primary headers).

## UI Elements
- **Borders:** Thin, high-contrast borders (`border-[1px]`).
- **Glows:** Subtle `drop-shadow` or `box-shadow` using neon colors on hover.
- **Buttons:** Solid background with slight glow on hover; "active" states with a terminal-like blink or color shift.
- **Transitions:** Fast, snappy transitions (e.g., `duration-200`).
- **Animations:** Typewriter effects for text, "pulsing" dots for status indicators.
