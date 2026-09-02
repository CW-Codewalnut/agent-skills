# Story Readiness Report

**Story:** {{story title or ticket key}}
**Type:** {{classification from Step 2}}
**Assessed at:** refinement, before implementation

---

## Verdict

# {{Ready for implementation | Ready with gaps | Not ready}}

**{{overall score}}/100**

{{One or two sentences: the single reason for this verdict. If a hard gate triggered, name it here and nowhere else first.}}

### Certification line

```
Readiness: {{score}}/100 — {{verdict}}
Measurement: Basic {{✓|✗|N/A}} · Outcome {{✓ event.name|✗|N/A}} · Diagnostic {{✓ fields|✗|N/A}}
Certified at refinement · gaps: {{none | short list}}
```

{{If this is a re-assessment: previous verdict and score, what changed, which gaps closed and which are new. Omit the section entirely on a first run.}}

---

## Grounding

{{Findings from reading the codebase, each with a file path. If grounding was not performed — no repository, or the target code does not exist yet — say so here and mark which findings below are unverified.}}

| Check | Finding |
| --- | --- |
| Named surfaces exist | {{...}} |
| Async boundaries on the path | {{file:line, or none found}} |
| Existing event for this outcome | {{event name, or none}} |
| Measurement contract exists | {{yes / no — if no, measurement gates are suspended and reported as a dependency}} |
| Failure path currently silent | {{file:line, or no}} |
| Nearest equivalent implementation | {{path, or none}} |
| Touches auth / money / migrations | {{what it guards or writes}} |

---

## Scores

| Dimension | Weight | Score | Label |
| --- | --- | --- | --- |
| Problem & Outcome | 20% | {{n}}/100 | {{label}} |
| Acceptance Criteria | 25% | {{n}}/100 | {{label}} |
| Measurability | 25% | {{n}}/100 | {{label}} |
| Scope & Dependencies | 15% | {{n}}/100 | {{label}} |
| Technical Clarity & Risk | 15% | {{n}}/100 | {{label}} |
| **Overall** | | **{{n}}/100** | **{{label}}** |

{{If any dimension is N/A, state which and why, and note that its weight was redistributed.}}

---

## Hard gates

| Gate | Status |
| --- | --- |
| Required measurement levels present | {{pass/fail}} |
| Outcome event has a person id distinct from the entity id | {{pass/fail/N/A}} |
| Async boundaries carry context | {{pass/fail/N/A}} |
| No dimension below 50 | {{pass/fail}} |
| Acceptance criteria exist | {{pass/fail}} |

{{For each failure: one paragraph on what is missing and what it costs downstream.}}

---

## Dimension detail

### 1. Problem & Outcome — {{n}}/100

{{Per criterion: the score, and the story's own words that earned or lost it. Name what is absent precisely.}}

### 2. Acceptance Criteria — {{n}}/100

{{As above.}}

### 3. Measurability — {{n}}/100

| Level | Required | Present | Note |
| --- | --- | --- | --- |
| Basic | {{yes/no}} | {{yes/no}} | {{silent failure paths this story introduces, if any}} |
| Outcome | {{yes/no}} | {{yes/no}} | {{event name and shape, or what is missing from it}} |
| Diagnostic | {{yes/no}} | {{yes/no}} | {{failure fields, and whether they are copied onto the outcome event}} |

{{Then the per-criterion detail.}}

### 4. Scope & Dependencies — {{n}}/100

{{As above. List unstated dependencies explicitly.}}

### 5. Technical Clarity & Risk — {{n}}/100

{{As above.}}

---

## Apply — paste-ready fixes

### Rewritten acceptance criteria

{{Full replacement list in testable, binary form, covering the failure paths the original missed. Omit this section if the criteria passed.}}

### Measurement block

```
## Measurement

Basic:      {{...}}
Outcome:    {{event.name}} — person: {{...}} · entity: {{...}}
            properties: {{name (type), ...}}
Diagnostic: {{fields}} copied onto the outcome event.
Answers:    "{{the question}}" — owner: {{who opens the dashboard}}
```

### Contract entry

{{Stub for any new event, in the project's measurements.yaml format. Omit if the event already exists — reference it instead.}}

### Questions for the product owner

{{Numbered. Each with one line on why the answer changes the implementation. Never answered here.}}

### Split proposal

{{Only if the story failed the one-deliverable criterion. The stories it should become, each with its own outcome.}}

---

## What would move the verdict

{{The two or three changes with the largest effect, in order. Each stated as an action someone can take in the ticket today.}}
