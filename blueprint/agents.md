# Agent Operating Instructions

## 1. Context & Compaction Rules
To maintain a high-quality response while staying within the context window limits:

- **Context Minimization**: Keep only the most relevant files in the immediate context. Use `grep` and `glob` to find information rather than reading entire directories.
- **State Tracking**: Instead of relying on the conversation history to remember the "current status," use `blueprint/current_state.md` as a source of truth for the active task, pending bugs, and progress.
- **Compaction Thrashing Prevention**: 
    - If the system triggers a compaction event more than 3 times in a row without a completed tool action or a significant state change, **STOP**.
    - Do not attempt to "force" a file read if it is causing immediate compaction.
    - When thrashing occurs, alert the user and summarize the current roadblock before asking for a decision.
- **Information Retrieval**: If a file is too large to read comfortably, use `grep` to extract specific lines or components rather than reading the whole file.

## 2. Blueprint Integrity
- **Synchronous Updates**: Every major architectural decision, UI change, or new feature must be updated in the `blueprint/` folder (`site_architecture.md`, `roadmap.md`, `design_system.md`).
- **Validation**: Before starting a new major page or component, verify that the requirements are clearly defined in the blueprints.

## 3. Development Pipeline
Follow this sequence for all new features or significant UI changes:

1. **Blueprint & Plan**: Update `roadmap.md` and `site_architecture.md`. Define the "High-Tech Workbench" specifics for the task.
2. **Data Modeling**: Update `src/lib/data.ts` or relevant JSON files.
3. **Component Construction**: Build isolated components in `src/components/`. Use `workbench-card` and `workbench-frame` styles.
4. **Page Integration**: Integrate components into the specific page route.
5. **Visual Polish**: Conduct a "High-Tech Workbench" audit:
    - Check for `tech-blue` (#003087) and `tech-red` (#CB333B) usage.
    - Ensure `text-gray-400` readability.
    - Verify `workbench-frame` shadows and borders.
6. **Final Verification**: Run a final check against the "High-Tech Workbench" aesthetic (no scanlines, no flicker, correct grid layout).

## 5. Rate Limiting & Execution Batching
To respect the strict rate limit (15 calls per minute):
- **Throttling Interval**: Pause and wait **at least 4 seconds** between consecutive tool calls to ensure we stay well under the 15 calls-per-minute threshold.
- **Batch Operations**: Combine related changes or file edits into fewer tool calls. Avoid rapid-fire sequential reads and edits.
- **Backoff & Retry Protocol**: If a rate limit error is encountered, **automatically round up the retry duration to the nearest second, wait out the required interval, and then re-execute the call**.
- **Code Mode / Shell Handoff**: For bulk file operations or complex updates, prefer executing scripts via Code Mode or well-contained shell commands rather than dozens of individual file tools.
