#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BUILT_DIR="$PROJECT_DIR/dist"
DEPLOYMENT_DIR="${RUNNER_TEMP:-/home/runner/work/_temp}/omgithub-web"
DEPLOYMENT_FILE="$DEPLOYMENT_DIR/deployment-output.json"

run_timed() {
  /usr/bin/time -p "$@"
}

cd "$PROJECT_DIR"
run_timed npm ci --no-audit --no-fund
run_timed npm run build
run_timed mkdir -p "$DEPLOYMENT_DIR"
run_timed node -e 'const fs=require("node:fs");const path=require("node:path");const project=process.argv[1];const directory=process.argv[2];const out=process.argv[3];fs.writeFileSync(out,JSON.stringify({project,directory:path.resolve(directory)},null,2)+"\n")' "$PROJECT_DIR" "$BUILT_DIR" "$DEPLOYMENT_FILE"

export PORT="${PORT:-3000}"
run_timed node "$PROJECT_DIR/server.js"
