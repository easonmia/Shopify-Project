# Project Instructions

## Git Backup Workflow
- **Mandatory Backup:** Before performing any file modifications (`replace`, `write_file`, etc.), the agent MUST ensure the current state is backed up in Git.
- **Procedure:**
  1. Run `git status` to check for uncommitted changes.
  2. If changes exist, create a temporary backup commit or switch to a new branch (e.g., `ai-backup-YYYYMMDD-HHMMSS`).
  3. Only proceed with edits after the state is safe.