# Site Architecture: Engineer's Workbench

## Overview
A portfolio website for Edward Cossett, showcasing expertise in Agentic Ops, AI Workflows, and Browser Automation. The site will have a "High-Tech Workbench" aesthetic—dark mode, monospace fonts, and interactive elements.

## Design System: "High-Tech Workbench"
- **Aesthetic:** Cyberpunk Terminal + Professional Builder's Workbench.
- **Color Palette:** Louisiana Tech Blue (#003087) and Red (#CB333B).
- **Typography:** Monospace fonts for terminal-like feel.
- **Visual Effects:** Semi-gradients and borders (no scanlines, no flicker, no grid effects).
- **Key Components:**
    - `workbench-frame`: Outer container with stylized borders and shadows.
    - `workbench-card`: Inner content blocks with neon accents.
    - Mesh Gradient Background: Subtle textured background.
    - Grain/Noise Overlay: Low-opacity texture for tactile feel.

## Pages & Sections
### 1. Home (Hero Section)
- **Content:** Title (Intelligent Automation Engineer | Agentic Systems, AI Workflows & Browser Automation | Security-Focused), Summary.
- **Interactivity:** A "Typewriter" effect for the title and a "Terminal Heartbeat" status indicator.
- **Call to Action:** "Explore My Workbench" (Scroll to projects).

### 2. Project Portfolio (The "Workbench")
- **Content:** Grid of project cards based on `projects` in `resume_data.json`.
- **Component Design:**
    - Card Title (links to `/projects/[slug]`)
    - Tech Stack Tags (e.g., `[Python]`, `[Browserbase]`)
    - Brief Description
    - "View Details" button
- **Detail Page (`/projects/[slug]`):** Overview, highlights, technologies, primary project link, and a "Related Experience" section linking back to the matching company experience page when the project role references one.
- **Interactivity:** Hover effects with glow accents (neon green/blue).

### 3. Experience Timeline
- **Content:** Professional experience from `resume_data.json`, including company slugs, locations, and concise one-line role summaries.
- **Overview (`/experience`):** A vertical timeline with node markers. Each company card shows the company name, its date range(s), location, and a divided row per role with the role title, dates, and short summary, plus a "View Details" link. If a company has non-contiguous stints (e.g., returning after working elsewhere), the card displays separate date ranges and groups role rows under `Stint //` labels.
- **Detail Page (`/experience/[slug]`):** A connected vertical role timeline with each role as a `workbench-card` containing the title, dates, summary, and full achievement list. If a company has multiple stints, roles are grouped into separate timeline segments labeled by stint with a dashed gap divider between them. Includes a "Related Projects" section linking to related project detail pages.
- **Cross-Linking:** Project detail pages link back to their related company experience page.

### 4. Technical Toolkit (The "Gear")
- **Content:** Skills from `resume_data.json`.
- **Design:** Categorized badges (Tools, Technical, Soft Skills).
- **Interactivity:** Filterable categories (e.g., click "Tools" to show only tools).

### 5. Education & Credentials
- **Route:** `/education` (nav label "Education"), linked from the home page card grid.
- **Content:** `education` (institution, degree, dates, program URL, program summary, coursework) and `certifications` (name, issuer, date, optional credential URL) from `resume_data.json`.
- **Design:** Workbench cards for academic background with program summary and external program link, coursework chips, certification rows with issuer metadata and conditional verify links, and a related capstone project card.
- **Cross-Linking:** The education page links to the Campus Beat capstone project via `education.relatedProjectSlug`; the project detail page links back to `/education` via a "Related Education" section.

### 6. Contact & Footer
- **Content:** Social links (LinkedIn, GitHub), contact email.
- **Design:** Simple terminal-style footer.

## Current Status
- **Phase:** Phase 5 (Deployment & Final Polish)
- **Status:** Core pages and components implemented; currently performing final visual audit and responsiveness checks.
