# Agent Skills

A collection of developer workflow skills for AI coding agents. Skills are packaged instructions that extend agent capabilities.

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

### requirement-readiness

Assess whether a developer has enough clarity to **start** implementing a requirement and whether the work is credibly estimable — a definition of *development start*, not of done. Reads the supplied material and the repository first, assesses seven checkpoints, then helps close the gaps: drafting acceptance criteria, edge cases, a contract, a test approach, or recommending a prototype.

Use when:

- "Can I start this ticket?"
- "What should I clarify before I build this?"
- "Do I have enough to estimate this?"
- "What am I missing in this story?"
- "Help me mock this up so we can agree on it"

Seven checkpoints:

- **Requirements & expected behaviour** — actor, outcome, scope, binary acceptance criteria, business rules, edge cases, failure behaviour
- **API contracts & integration** — the shape at every boundary, with availability and evidence recorded separately
- **Designs & interaction** — main flow plus loading, empty, success, validation and error states; N/A for backend-only changes
- **Architecture & boundaries** — where the change goes and which existing pattern to follow, proportional to the change
- **Coding standards** — the rules from `AGENTS.md`, contribution guides, lint and test config that bear on *this* change
- **Test expectations** — scenarios mapped to the cheapest level that would actually fail, and a standing warning about tests that mirror the implementation
- **Test data & setup** — fixtures, roles, boundary values and environment access, each marked exists / generable / depends on someone

Features:

- Reads the material and the repository **before** asking anything — a question the ticket already answers is how readiness tools get abandoned
- Four-level evidence model — **Confirmed**, **Observed**, **Proposed**, **Unverified** — with one rule doing most of the work: repository evidence proves current state, never intended business behaviour
- Classifies the change so a copy tweak stays brief while a payment integration gets all seven checkpoints in depth
- Labels every gap **Blocking**, **Assumption**, **Deferred** or **N/A**, and applies a deterministic verdict rule with an explicit materiality test
- Agreement must record who agreed, what exactly, and when — the skill never marks its own proposal, contract or prototype as approved
- Recommends a lightweight prototype when interaction uncertainty materially affects implementation; creates files only when authorized
- Produces a compact brief in chat, verdict **Ready**, **Ready with agreed assumptions** or **Not ready**, always followed by the shortest path to Ready

Sits downstream of product-management and discovery work: it can consume a PRD or refined requirement where one exists, but never requires one.

See the [detailed operating guide, package map, validation evidence, and known limits](skills/requirement-readiness/README.md).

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
Can I start this ticket, or what should I clarify first?
```

## Skill Structure

Each skill contains:

- `SKILL.md` — Agent-facing instructions and source of truth
- `assets/` — Reusable output templates or files
- `references/` — Calibration examples and supporting guidance loaded only when relevant

Not every skill needs every supporting directory. A skill-specific `README.md` may provide a human-facing operating and validation guide; it does not replace `SKILL.md`.

## License

MIT
