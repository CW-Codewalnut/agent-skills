#!/usr/bin/env bash
#
# Pin the exact skill + suite + runner state a set of results belongs to.
#
# Scope: the skill under test, every fixture and oracle, the runner scripts and docs, and the
# frozen repository's manifest digest. It does NOT capture the model, its version, or the
# session settings a brief was generated under — record those on the scorecard.
#
#   bin/pin.sh            write PINNED-VERSION.txt
#   bin/pin.sh --verify   check the working tree still matches it
#
# Results generated under one pin are not comparable with results generated under another.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
repo="$(cd "$root/../.." && pwd)"
out="$root/PINNED-VERSION.txt"

manifest() {
  cd "$repo"
  echo "# requirement-readiness evaluation pin"
  echo "# git branch: $(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo unknown)"
  echo "# source git head before pin commit: $(git rev-parse --short HEAD 2>/dev/null || echo unknown)"
  echo "# skill committed: $(git ls-files --error-unmatch skills/requirement-readiness/SKILL.md >/dev/null 2>&1 && echo yes || echo 'no - working tree only')"
  echo
  echo "## skill under test"
  find skills/requirement-readiness -type f -not -name '.DS_Store' | LC_ALL=C sort | xargs shasum -a 256
  echo
  echo "## fixtures and oracles"
  find tests/requirement-readiness/cases -type f -not -name '.DS_Store' | LC_ALL=C sort | xargs shasum -a 256
  echo
  echo "## runner"
  find tests/requirement-readiness/bin -type f -not -name '.DS_Store' | LC_ALL=C sort | xargs shasum -a 256
  shasum -a 256 tests/requirement-readiness/README.md tests/requirement-readiness/SCORECARD-template.md
  echo
  echo "## frozen repository manifest"
  shasum -a 256 tests/requirement-readiness/repos/synthetic-service.sha256
}

if [ "${1:-}" = "--verify" ]; then
  [ -f "$out" ] || { echo "no pin recorded — run bin/pin.sh first" >&2; exit 1; }
  if diff -q <(manifest | grep -v '^# source git head before pin commit:') <(grep -v '^# source git head before pin commit:' "$out") >/dev/null; then
    echo "PIN OK — skill and suite match PINNED-VERSION.txt"
  else
    echo "PIN DRIFT — the skill or the suite changed since the pin:" >&2
    diff <(manifest | grep -v '^# source git head before pin commit:') <(grep -v '^# source git head before pin commit:' "$out") | head -40 >&2
    exit 1
  fi
else
  manifest > "$out"
  echo "pinned $(grep -c '^[0-9a-f]\{64\}' "$out") files -> PINNED-VERSION.txt"
fi
