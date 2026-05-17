#!/usr/bin/env bash
set -euo pipefail
ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
INSTR_DIR="$ROOT_DIR/instructions"
DEST="$ROOT_DIR/.copilot-instructions.md"

python3 - "$INSTR_DIR" "$DEST" <<'PY'
import os,sys
instr=sys.argv[1]
dst=sys.argv[2]
files=[os.path.join(instr,f) for f in os.listdir(instr) if os.path.isfile(os.path.join(instr,f)) and f not in ('README.md','.keep')]
if not files:
    print('No instruction files found in', instr, file=sys.stderr)
    sys.exit(1)
latest=max(files, key=os.path.getmtime)
with open(latest,'rb') as fr, open(dst,'wb') as fw:
    fw.write(fr.read())
print('Copied', os.path.basename(latest), '->', dst)
PY
