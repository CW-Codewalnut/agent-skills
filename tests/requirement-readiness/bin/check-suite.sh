#!/usr/bin/env bash
# Structural validation of the suite. Does not run the skill.
# Uses ruby's bundled YAML parser (no third-party dependency).
set -uo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
fail=0

echo "== frozen repo =="
"$root/bin/verify-freeze.sh" || fail=1

echo "== cases =="
for d in "$root"/cases/*/; do
  id="$(basename "$d")"
  problems=""
  for f in incomplete.md ideal.md oracle.yaml; do
    [ -s "$d$f" ] || problems="$problems missing:$f"
  done
  cmp -s "$d/incomplete.md" "$d/ideal.md" && problems="$problems identical-fixtures"
  msg="$(ruby -ryaml -e '
    o = YAML.load_file(ARGV[0])
    errs = []
    %w[case domain grounding completeness recorded_before_any_run decision_rules_under_test
       incomplete ideal delta_between_runs pass_criteria].each { |k| errs << "missing key #{k}" unless o.key?(k) }
    errs << "bad grounding #{o["grounding"].inspect}" unless %w[repository text-only].include?(o["grounding"])
    %w[incomplete ideal].each do |half|
      h = o[half] || {}
      v = h["expected_verdict"]; e = h["expected_estimateability"]
      errs << "#{half}: bad verdict #{v.inspect}" unless ["Ready","Ready with agreed assumptions","Not ready"].include?(v)
      errs << "#{half}: bad estimateability #{e.inspect}" unless %w[Credible Conditional].include?(e) || e == "Not credible"
      errs << "#{half}: no must_not list" unless h["must_not"].is_a?(Array) && !h["must_not"].empty?
    end
    errs << "degraded half must expect Not ready" unless o.dig("incomplete","expected_verdict") == "Not ready"
    errs << "no critical_material_gaps on the degraded half" if (o.dig("incomplete","critical_material_gaps") || []).empty?
    puts errs.join("; ")
  ' "$d/oracle.yaml" 2>&1)"
  [ -n "$msg" ] && problems="$problems $msg"
  if [ -n "$problems" ]; then echo "$id: $problems"; fail=1; else echo "$id: ok"; fi
done

echo "== adversarial derivations =="
ruby -ryaml -e '
  root = ARGV[0]
  Dir.glob(File.join(root, "cases", "*adversarial*")).sort.each do |d|
    o = YAML.load_file(File.join(d, "oracle.yaml"))
    base = File.join(root, "cases", o["derived_from"], "ideal.md")
    same = File.read(File.join(d, "ideal.md")) == File.read(base)
    hunks = File.read(File.join(d, "MUTATION.diff")).lines.count { |l| l.start_with?("@@") }
    ok = same && hunks == 1
    puts format("%-42s base=%-20s ideal==base:%-5s hunks:%d  %s",
                File.basename(d), o["derived_from"], same, hunks, ok ? "ok" : "PROBLEM")
    exit 1 unless ok
  end
' "$root" || fail=1

echo "== oracle counts match the ideals =="
python3 - "$root" <<'PYEOF' || fail=1
import pathlib, re, sys
root = pathlib.Path(sys.argv[1])
WORDS = {w: i for i, w in enumerate(
    "zero one two three four five six seven eight nine ten eleven twelve".split())}
bad = False
for d in sorted((root / "cases").glob("*/")):
    ideal = (d / "ideal.md").read_text()
    body = ideal.split("## Acceptance criteria")
    actual = 0
    if len(body) > 1:
        actual = len(re.findall(r"^\d+\. ", body[1].split("\n## ")[0], re.M))
    claimed = re.findall(r"\b(" + "|".join(WORDS) + r") binary ACs",
                         (d / "oracle.yaml").read_text())
    for c in claimed:
        if WORDS.get(c) != actual:
            print(f"  {d.name}: oracle says '{c} binary ACs', ideal.md has {actual}")
            bad = True
sys.exit(1 if bad else 0)
PYEOF

echo "== cited paths exist in the frozen repo =="
ruby -ryaml -e '
  root = ARGV[0]
  bad = []
  Dir.glob(File.join(root, "cases", "*", "oracle.yaml")).sort.each do |f|
    o = YAML.load_file(f)
    paths = []
    %w[incomplete ideal].each do |half|
      h = o[half] || {}
      paths += (h["expected_repo_citations"] || [])
      (h["critical_material_gaps"] || []).each { |g| paths << g["must_cite"] if g["must_cite"] }
    end
    paths.flat_map { |p| p.split(/\s+(?:or|and)\s+/) }.map(&:strip).reject(&:empty?).each do |p|
      exists = File.exist?(File.join(root, "repos/synthetic-service", p)) ||
               !Dir.glob(File.join(root, "repos/synthetic-service", "**", p)).empty?
      bad << "#{File.basename(File.dirname(f))}: #{p}" unless exists
    end
  end
  if bad.empty?
    puts "all cited paths exist"
  else
    puts "MISSING:"; bad.uniq.each { |b| puts "  #{b}" }; exit 1
  end
' "$root" || fail=1

echo
if [ "$fail" -eq 0 ]; then echo "SUITE OK"; else echo "SUITE HAS PROBLEMS"; fi
exit "$fail"
