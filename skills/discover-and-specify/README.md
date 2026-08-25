# Discover and Specify

Turn vague requests, fragmented evidence, and complex business rules into reviewed, traceable, and testable specifications through iterative stakeholder discovery.

The authoritative agent instructions are in [SKILL.md](SKILL.md).

## When to use it

Use this skill when a request still contains important uncertainty about business outcomes, terminology, policy, actors, workflows, exceptions, integrations, non-functional requirements, or acceptance criteria. It is also useful for brownfield discovery where current behavior and intended behavior may differ.

Do not use it for a small, already-clear change that can proceed directly to implementation.

## Usage

Invoke the skill explicitly in a Codex prompt:

```text
Use $discover-and-specify for this requirement:
"We need a system for employees to apply for leave."
```

You can also provide supporting evidence and constraints at the start:

```text
Use $discover-and-specify to revise this requirement.
Inspect the supplied policy, API contract, and current workflow.
Keep the specification product-agnostic and place generated artifacts in specs/leave-management/.
```

## Deploy to Codex and Claude Code

The same skill directory works in both products because its `SKILL.md` uses portable Agent Skills frontmatter. For a personal installation available across projects, symlink the repository directory into each product’s user-level skill location:

```bash
repo_root="/path/to/your/agentic-skills"
skill_source="${repo_root}/skills/discover-and-specify"

mkdir -p "${HOME}/.agents/skills" "${HOME}/.claude/skills"
ln -s "${skill_source}" "${HOME}/.agents/skills/discover-and-specify"
ln -s "${skill_source}" "${HOME}/.claude/skills/discover-and-specify"
```

Replace `/path/to/your/agentic-skills` with the absolute path to the cloned repository. The commands fail safely if either destination already exists. Because both destinations are symlinks, future changes pulled into this repository are immediately shared by both installations.

To deploy only within another repository, place or vendor the complete skill directory at both project-scoped locations:

```text
<project>/.agents/skills/discover-and-specify/   # Codex
<project>/.claude/skills/discover-and-specify/   # Claude Code
```

Commit project-scoped copies when the whole team should receive them. Keep `SKILL.md`, `references/`, and any examples or scripts together so relative links continue to work.

### Verify the installation

- In Codex, invoke `$discover-and-specify` in a prompt. Codex detects newly installed skills automatically; restart Codex if it does not appear.
- In Claude Code, run `/skills` and confirm `discover-and-specify` is listed, then invoke `/discover-and-specify`. If the top-level `~/.claude/skills` directory was created after the session started, restart Claude Code once.

See the official [Codex Skills documentation](https://developers.openai.com/codex/skills/) and [Claude Code Skills documentation](https://code.claude.com/docs/en/skills) for other scopes such as plugins, managed deployment, and repository-specific discovery.

During discovery, Codex will:

1. Establish the problem, outcomes, actors, evidence, and scope boundary.
2. Inspect authorized source material before asking for discoverable facts.
3. Build shared terminology, rules, states, workflows, dependencies, and ownership.
4. Ask high-impact decision questions with recommended answers.
5. Maintain decisions and uncertainty as confirmed facts, assumptions, conflicts, risks, or open questions.
6. Derive stable `BR-*`, `FR-*`, and `NFR-*` requirements with acceptance criteria and verification methods.
7. Classify material capabilities and journeys for Basic, Outcome, or Diagnostic tracing without instrumenting every control.
8. Define the minimum product-usage and service-experience evidence needed for named decisions.
9. Recalculate the Requirements Readiness Score after material changes.
10. Present an explicit approval checkpoint before implementation handoff.

The skill performs discovery and specification only. It does not authorize or begin implementation while approval is pending.

### Interactive interviews

When the active Codex client or mode provides a structured question tool, the skill uses it for decision questions with known, mutually exclusive choices. A recommended option appears first with a short explanation of its impact.

The skill normally asks one high-impact question at a time, but it may batch up to three independent questions when you ask to move faster. Dependent decisions, open-ended policy answers, factual values, and document requests stay in ordinary chat. If no structured question tool is available, the interview continues in chat without losing functionality.

## Visual workflow

```mermaid
flowchart TD
    A[Initial request and evidence] --> B[Establish discovery frame]
    B --> C[Select artifact depth]
    C --> D[Harvest authorized evidence]
    D --> E[Build domain model]
    E --> F[Identify highest-impact gap]
    F --> G[Ask, investigate, or recommend]
    G --> H[Update decisions, scenarios, rules, and ledger]
    H --> I[Derive requirements and acceptance criteria]
    I --> P[Classify measurement depth<br/>Basic, Outcome, or Diagnostic]
    P --> J[Score readiness and evaluate gates]

    J --> K{Score ≥ 85, no critical blockers, and all non-approval gates pass?}
    K -- No --> F
    K -- Yes --> L[State: Ready for Approval<br/>Exit: Ready]

    L --> M{Designated authority decision}
    M -- Revise --> F
    M -- Approve recorded version --> N[State: Approved<br/>Exit: Ready]
    N --> O[Planning or implementation handoff]
```

## Readiness and approval states

| State | Exit status | Meaning | Implementation authorized? |
|---|---|---|---|
| `Draft` | `Not ready` | Score is below 85, a critical blocker exists, or a non-approval gate fails. | No |
| `Ready for Approval` | `Ready` | Discovery has converged and the package is ready for authority review. | No |
| `Approved` | `Ready` | The designated authority explicitly approved the recorded specification version. | Yes |

`Ready` means ready for the approval checkpoint. A readiness score never substitutes for approval.

## Generated artifacts

Use the smallest artifact set that keeps the domain understandable. `SPEC.md` is always the authoritative entry point.

A narrow requirement may need only:

```text
specification/
└── SPEC.md
```

A broader or higher-risk discovery may use:

```text
specification/
├── SPEC.md
├── DOMAIN.md
├── GLOSSARY.md
├── SCENARIOS.md
├── DECISIONS.md
└── DISCOVERY-LEDGER.md
```

Readiness scoring and its history may be kept in a linked `READINESS.md` when they would make the authoritative specification harder to review.

For detailed formats and scoring behavior, see:

- [Artifact templates](references/artifact-templates.md)
- [Domain discovery lenses](references/domain-discovery-lenses.md)
- [Product usage and service experience tracing](references/measurement-tracing.md)
- [Readiness scoring](references/readiness-scoring.md)

## Worked example

The leave-application package demonstrates an end-to-end discovery conversation, readiness history, approval separation, and behavioral validation:

- [Specification](examples/leave-application-system/SPEC.md)
- [Readiness assessment](examples/leave-application-system/READINESS.md)
- [Validation report](examples/leave-application-system/VALIDATION.md)

The example contains domain-specific HR decisions for demonstration. Do not copy those policy values into unrelated specifications.

## Skill structure

```text
discover-and-specify/
├── SKILL.md
├── README.md
├── references/
│   ├── artifact-templates.md
│   ├── domain-discovery-lenses.md
│   ├── measurement-tracing.md
│   └── readiness-scoring.md
└── examples/
    └── leave-application-system/
```
