# Agent Skills

A collection of PR workflow skills for AI coding agents. Skills are packaged instructions that extend agent capabilities.

Skills follow the [Agent Skills](https://skills.sh) format.

## Available Skills

### pr-document-writer

Generate PR titles (conventional commit format) and descriptions by analyzing the current branch's diff against the base branch. Automatically detects project PR templates or uses a sensible default.

Use when:

- "Write a PR"
- "Describe my changes"
- "Open a pull request"
- "Generate PR description"

Features:

- Conventional commit title generation (`feat`, `fix`, `refactor`, etc.)
- Auto-detects `.github/pull_request_template.md` and other common template locations
- Can create or update PRs via GitHub tools when available

### pr-scorer

Score a PR across three quality dimensions — like Core Web Vitals, but for PRs. Produces a detailed `scores.md` report with actionable feedback.

Use when:

- "Score my PR"
- "Rate my changes"
- "How good is this PR?"
- "Check PR readiness"

Scoring categories:

- **Code Quality** (always scored) — readability, organization, error handling, DRY, complexity
- **Non-Functional Requirements** (conditional) — performance, security, scalability, accessibility
- **Test Coverage** (always scored) — test presence, edge cases, assertion quality

### kt-doc

Generate comprehensive Knowledge Transfer documentation for any frontend module. Dispatches three parallel exploration agents to analyze UI flows, data/API layers, and cross-cutting concerns, then synthesizes findings into a 12-section KT document.

Use when:

- "Document this module"
- "Create KT"
- "Knowledge transfer"
- "Onboarding doc"
- "What does this module do"

Features:

- Auto-detects framework (Next.js, Nuxt, Angular, Svelte, React, Vue, etc.)
- Produces non-technical documentation readable by product owners, new developers, and coding agents
- Covers user flows, business rules, API dependencies, cross-module interactions, analytics, and tech debt

### story-readiness

Assess an epic or user story at refinement and certify whether it is ready for implementation — before a developer picks it up. Scores five dimensions and applies the Basic/Outcome/Diagnostic measurement ladder as a hard gate, then rewrites the gaps into paste-ready story text.

Use when:

- "Is this story ready?"
- "Refine this ticket"
- "Can a dev pick this up?"
- "Check definition of ready"
- "Score this user story"

Scoring dimensions:

- **Problem & Outcome** (20%) — who it is for, what changes for them, why now, what is out of scope
- **Acceptance Criteria** (25%) — testable and binary, failure paths covered, complete against the outcome
- **Measurability** (25%) — Basic / Outcome / Diagnostic declared at the levels the story type demands
- **Scope & Dependencies** (15%) — one deliverable, sized to fit, dependencies named
- **Technical Clarity & Risk** (15%) — surfaces, contracts, non-functional needs, rollout

Features:

- Reads the codebase to check the story against reality — finds the queue the author did not mention, the event that already exists, the failure path that is currently silent
- Classifies the story first, so dimensions that do not apply are marked N/A rather than padding the score
- Handles epics on their own terms — outcome named, decomposition complete, funnel spanning the child stories
- Re-certifies on a second run, verifying closed gaps against the story text rather than the claim
- Hard gates that override the average — a missing person id or an uninstrumented async boundary fails regardless of total
- Produces a `readiness.md` report plus paste-ready acceptance criteria, a measurement block, and a contract entry stub

## Installation

Refer to the [skills.sh docs](https://skills.sh/docs) for setup instructions.

```
npx skills add CW-Codewalnut/agent-skills
```

## Usage

Skills are automatically available once installed. The agent will use them when relevant tasks are detected.

```
Write a PR description for my changes
```

```
Score my PR
```

```
/kt-doc src/features/checkout
```

```
Is this story ready for implementation?
```

## Skill Structure

Each skill contains:

- `SKILL.md` — Instructions for the agent
- `assets/` — Supporting templates and references

## License

MIT
