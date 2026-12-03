#!/usr/bin/env bash
set -euo pipefail

cd -- "$(dirname -- "$0")/../.."
evidence="$PWD/evidence/flaky"

run_demo() {
  local mode="$1"
  local output="$evidence/$mode"
  CI=1 STRICT=0 DEMO_TRACE="$mode" \
    PW_HTML_REPORT="$output/html" PW_JSON_REPORT="$output/results.json" \
    npm test -- --project=chromium --config demo/flaky/playwright.config.ts \
      --output="$output/test-results"
}

run_demo retain
run_demo retry

GITHUB_STEP_SUMMARY= node scripts/ci-summary.mjs \
  "Retain=$evidence/retain/results.json" "Retry=$evidence/retry/results.json" \
  > "$evidence/job-summary.md"
