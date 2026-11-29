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
    - Card Title
    - Tech Stack Tags (e.g., `[Python]`, `[Browserbase]`)
    - Brief Description
    - "View Case Study" button (leads to a detailed view or modal).
- **Interactivity:** Hover effects with glow accents (neon green/blue).

### 3. Experience Timeline
- **Content:** Professional experience from `resume_data.json`.
- **Design:** A vertical timeline with "node" points. Each node shows Company, Role, and key achievements.

### 4. Technical Toolkit (The "Gear")
- **Content:** Skills from `resume_data.json`.
- **Design:** Categorized badges (Tools, Technical, Soft Skills).
- **Interactivity:** Filterable categories (e.g., click "Tools" to show only tools).

### 5. Education & Credentials
- **Content:** Education and Certifications from `resume_data.json`.
- **Design:** Minimalist, high-contrast list.

### 6. Contact & Footer
- **Content:** Social links (LinkedIn, GitHub), contact email.
- **Design:** Simple terminal-style footer.

## Current Status
- **Phase:** Phase 5 (Deployment & Final Polish)
- **Status:** Core pages and components implemented; currently performing final visual audit and responsiveness checks.
