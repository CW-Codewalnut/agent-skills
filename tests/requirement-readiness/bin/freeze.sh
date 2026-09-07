#!/usr/bin/env bash
# Re-freeze the synthetic repository: regenerate the checksum manifest.
# Run this ONLY when deliberately changing the fixture repo, never to make a run pass.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root/repos/synthetic-service"
find . -type f -not -name '.DS_Store' | LC_ALL=C sort | xargs shasum -a 256 > "$root/repos/synthetic-service.sha256"
echo "froze $(wc -l < "$root/repos/synthetic-service.sha256" | tr -d ' ') files -> repos/synthetic-service.sha256"
