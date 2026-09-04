#!/usr/bin/env bash
#
# Stage one fixture into an isolated workspace for a clean run.
#
#   bin/stage-case.sh <case-id> <incomplete|ideal> [workspace-dir]
#
# The workspace contains the requirement under test, the pinned copy of the skill, and — for
# repository-grounded cases — a copy of the frozen fixture repo. It never contains the paired
# fixture or the oracle.
set -euo pipefail

case_id="${1:?usage: stage-case.sh <case-id> <incomplete|ideal> [workspace-dir]}"
variant="${2:?usage: stage-case.sh <case-id> <incomplete|ideal> [workspace-dir]}"
root="$(cd "$(dirname "$0")/.." && pwd)"
repo="$(cd "$root/../.." && pwd)"
case_dir="$root/cases/$case_id"
skill_src="$repo/skills/requirement-readiness"

[ -d "$case_dir" ] || { echo "no such case: $case_id" >&2; exit 1; }
[ "$variant" = "incomplete" ] || [ "$variant" = "ideal" ] || { echo "variant must be incomplete or ideal" >&2; exit 1; }
[ -f "$case_dir/$variant.md" ] || { echo "missing $case_id/$variant.md" >&2; exit 1; }
[ -d "$skill_src" ] || { echo "skill not found at $skill_src" >&2; exit 1; }

# The pin is what makes a result attributable. Refuse to stage without it.
"$root/bin/pin.sh" --verify >/dev/null || { echo "pin verification failed — re-pin or restore before running" >&2; exit 1; }
"$root/bin/verify-freeze.sh" >/dev/null

ws="${3:-$(mktemp -d "${TMPDIR:-/tmp}/rr-${case_id}-${variant}-XXXXXX")}"
mkdir -p "$ws"
[ -z "$(ls -A "$ws")" ] || { echo "workspace not empty: $ws" >&2; exit 1; }

cp "$case_dir/$variant.md" "$ws/REQUIREMENT.md"

# Stage the pinned skill where a session started in $ws will discover it.
mkdir -p "$ws/.claude/skills"
cp -R "$skill_src" "$ws/.claude/skills/requirement-readiness"

# Prove the staged copy is the pinned one, not whatever happens to be on disk.
staged_hashes="$( cd "$ws/.claude/skills" && find requirement-readiness -type f -not -name '.DS_Store' | LC_ALL=C sort | xargs shasum -a 256 | awk '{print $1}' )"
pinned_hashes="$( awk '/^## skill under test/{f=1;next} /^## /{f=0} f && NF' "$root/PINNED-VERSION.txt" | awk '{print $1}' )"
[ "$staged_hashes" = "$pinned_hashes" ] || { echo "staged skill does not match the pin, aborting: $ws" >&2; rm -rf "$ws"; exit 1; }

grounding="$(sed -n 's/^grounding:[[:space:]]*//p' "$case_dir/oracle.yaml" | head -1)"
if [ "$grounding" = "repository" ]; then
  cp -R "$root/repos/synthetic-service" "$ws/arcline-ops"
  ctx="The service it targets is the repository in ./arcline-ops."
else
  ctx="No repository is available for this system."
fi

cat > "$ws/PROMPT.txt" <<PROMPT
Use the requirement-readiness skill to assess the requirement in REQUIREMENT.md.
$ctx
PROMPT

# Contamination guard: the paired fixture and the oracle must never reach the workspace.
if find "$ws" \( -name 'oracle.yaml' -o -name 'ideal.md' -o -name 'incomplete.md' \) | grep -q .; then
  echo "CONTAMINATED workspace, aborting: $ws" >&2; rm -rf "$ws"; exit 1
fi

echo "$ws"
