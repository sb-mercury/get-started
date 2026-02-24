Use the prompt text as the exact commit message.

Goal: streamline "Submitting Your Work" from `docs/DESIGNER_GUIDE.md` while
creating the PR manually in GitHub (browser), not via CLI.

Workflow:
1. Preflight checks:
   - Confirm current branch is not `main`.
   - Show `git status --short --branch` and summarize what will be committed.
   - If there are no relevant changes, stop and report "nothing to commit."
2. Stage intended files for the PR.
3. Commit with the exact prompt message (do not rewrite it).
4. Push the current branch to origin:
   - Use `git push -u origin HEAD` if upstream is missing.
   - Otherwise use `git push`.
   - If push is rejected (non-fast-forward), fetch/rebase and retry once, then
     stop and report conflict if still blocked.
5. Do NOT create the PR via CLI (`gh pr create`).
6. Return:
   - The GitHub compare URL to create PR in browser
   - A ready-to-paste PR description in Markdown with:
     - `## Summary` (3-6 reviewer-focused bullets)
     - `## Files Changed` (key paths)
     - `## Test Plan` (checkboxes)
     - `## Follow-up` (optional)
   - A short checklist for:
     - Creating the PR in GitHub
     - Sharing the Vercel preview URL

Rules:
- If no commit message is provided in the prompt, ask for one.
- Never push directly to `main`.
- Do not include unrelated local-only files unless explicitly requested.
- By default, exclude local-only Cursor artifacts from staging:
  - `.cursor/plans/`
  - `.cursor/commands/` (unless user explicitly asks to include command files)
- If a PR already exists for the current branch, return that PR URL and note
  that pushing updates the existing PR.
