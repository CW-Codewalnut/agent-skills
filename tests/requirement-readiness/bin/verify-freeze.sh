#!/usr/bin/env bash
# Verify the synthetic repository is unchanged. Run before and after every evaluation round.
# A failure voids the round: re-freeze, re-record the oracles, and start again.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root/repos/synthetic-service"
if shasum -a 256 -c "$root/repos/synthetic-service.sha256" --status; then
  echo "FROZEN OK — repos/synthetic-service matches the manifest"
else
  echo "FROZEN FAILED — the fixture repo has drifted:" >&2
  shasum -a 256 -c "$root/repos/synthetic-service.sha256" 2>&1 | grep -v ': OK$' >&2 || true
  exit 1
fi
