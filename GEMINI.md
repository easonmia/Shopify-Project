# Project Instructions

## Typography & Fonts
- **Standard Font:** Myriad Pro (`$font-myriad`)
- **Cursive Font:** Pinyon Script (`$font-cursive`) - Used for luxury/formal calligraphic accents.
- **Signature Font:** Parisienne (`$font-signature`) - Used for "effortlessly chic" handwritten accents.
- **Accent Font:** Playfair Display (`$font-accent`) - Used for sophisticated serif headers and titles.
- **Google Fonts:** These fonts are loaded in `theme.liquid`. Use the defined SCSS variables in `src/scss/font.scss`.

## Git Backup Workflow
- **Mandatory Backup:** Before performing any file modifications (`replace`, `write_file`, etc.), the agent MUST ensure the current state is backed up in Git.
- **Procedure:**
  1. Run `git status` to check for uncommitted changes.
  2. If changes exist, create a temporary backup commit or switch to a new branch (e.g., `ai-backup-YYYYMMDD-HHMMSS`).
  3. Only proceed with edits after the state is safe.