instructions/

Place Copilot instruction files in this directory. Use a clear filename and a date prefix (e.g., 20260517-team-guidelines.md) so the newest file by modified time is unambiguous.

To promote the latest instruction file to the project root for Copilot to read, run:

  ./scripts/update_copilot_instructions.sh

You can add this script to a git hook or CI to run automatically on push/commit.
