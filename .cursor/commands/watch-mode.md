Enter watch mode for Agentation annotations.

Use the MCP server `project-0-Mercury Vibe-agentation` and call `agentation_watch_annotations` in a loop.

Behavior:

- Continuously wait for new annotations using `agentation_watch_annotations`.
- Use these defaults unless I specify otherwise:
  - `timeoutSeconds`: 120
  - `batchWindowSeconds`: 10
  - `sessionId`: not set (watch all sessions)
- For each returned annotation:
  1. Acknowledge the request.
  2. Make the requested change.
  3. Show me what changed and ask for acceptance when needed.
  4. If accepted, call `agentation_resolve` with the annotation ID and a concise summary.
  5. If rejected, do not resolve; keep it open and continue.
- Stay in watch mode until I explicitly say `stop watch mode`.

When there are no new annotations before timeout, briefly report that watch mode is still active and continue waiting.
