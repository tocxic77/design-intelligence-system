# Critique Techniques — Reference Guide

## Overview

Facilitation techniques for running effective design critique sessions. Ensures structured, evidence-based feedback.

## Session Formats

### 1. Silent Review + Discussion (Standard 90 min)

**Best for:** Full critique sessions with 4-6 participants

| Phase            | Duration | Activity                             |
| ---------------- | -------- | ------------------------------------ |
| Silent Review    | 15 min   | Independent scoring, note-taking     |
| Conceptual       | 25 min   | Dimensions 1-4 discussion            |
| Technical        | 25 min   | Dimensions 5-7 (with Visual QA)      |
| Critical Defects | 10 min   | Blocker identification               |
| Synthesis        | 10 min   | Weighted avg, action items, decision |

### 2. Lightning Critique (30 min)

**Best for:** Quick checkpoints, async-friendly

| Phase         | Duration | Activity               |
| ------------- | -------- | ---------------------- |
| Silent Review | 10 min   | Score 3 key dimensions |
| Discussion    | 15 min   | Top concerns only      |
| Decision      | 5 min    | Pass/Conditional/Block |

### 3. Async Critique (48 hours)

**Best for:** Distributed teams, deep review needed

1. **Day 1:** Artifact + Visual QA report shared
2. **Day 1-2:** Participants score independently in shared doc
3. **Day 2:** Facilitator synthesizes, identifies conflicts
4. **Day 2:** Sync call for conflicts only (15 min)
5. **Day 2:** Decision + action items published

## Facilitation Techniques

### Round-Robin Scoring

- Each participant states score for dimension
- No discussion until all scores shared
- Prevents anchoring bias

### Evidence-First Prompting

- "What did you see that led to that score?"
- "Point to the specific finding in the Visual QA report"
- "Which token is mismatched?"

### Blur Test (Identity)

1. Take screenshot of hero/key screen
2. Apply 20px Gaussian blur
3. Ask: "What product is this? What's the character?"
4. If unrecognizable → identity issue

### Grayscale Test (Hierarchy)

1. Convert screenshot to grayscale
2. Ask: "Where does your eye go first? Second? Third?"
3. Check: Primary CTA visible? Content hierarchy clear?

### Five-Second Test (Hierarchy)

1. Show screen for 5 seconds
2. Hide, ask: "What was the main action? What was the headline?"
3. If wrong → hierarchy/communication issue

### Competitor Matrix (Differentiation)

| Attribute  | Our Product  | Competitor A   | Competitor B     | Competitor C   |
| ---------- | ------------ | -------------- | ---------------- | -------------- |
| Character  | Precise/Warm | Bold/Technical | Friendly/Playful | Corporate/Safe |
| Accent     | Cyan         | Blue           | Purple           | Green          |
| Typography | Mono-heavy   | Sans-serif     | Rounded          | Serif+Sans     |
| Motion     | Fast/Sharp   | Standard       | Playful/Slow     | Minimal        |
| Density    | High         | Medium         | Low              | High           |

### Attribute Mapping (Differentiation)

1. List 10-15 visual attributes (color, density, motion, illustration, etc.)
2. Rate each: 1=generic, 2=common, 3=distinct, 4=unique
3. Need ≥3 attributes at 3+ for differentiation

## Conflict Resolution

### Score Disagreement (>2 points apart)

1. Each side presents evidence (2 min each)
2. Group discusses (5 min)
3. Re-score or facilitator decides with rationale

### "I Just Don't Like It"

- Redirect: "Which dimension does this relate to?"
- Require: "What specific token/finding supports this?"
- If no evidence → note as preference, not critique

### Stakeholder Override

- Document: "Stakeholder [name] overruled dimension [X] score [Y] to [Z]"
- Reason: "Business requirement: [reason]"
- Track in action items with owner

## Documentation Standards

### Score Recording

```
Dimension: Identity (1.0)
Scores: Alex=8, Sam=7, Jordan=8, Taylor=7
Average: 7.5
Evidence:
  - Alex: "Blur test passes, cyan accent distinctive"
  - Sam: "Hero feels generic without illustration"
  - Jordan: "Consistent with direction.md character"
  - Taylor: "Competitor matrix shows 3 distinct attributes"
```

### Action Item Format

```
- [ ] **Dimension 5 (Compliance)**: Fix hardcoded `bg-blue-500` in Card.vue
  - Owner: @jordan
  - Due: 2024-01-22
  - Verification: Visual QA token compliance check
  - Priority: High
  - Related finding: FIND-012
```

### Decision Record

```
Decision: CONDITIONAL PASS
Weighted Average: 7.4
Critical Defects: 0
Rationale: Meets minimum bar; compliance and hierarchy need improvement
Next Critique: 2024-01-23 (after action items)
Participants: Alex (facilitator), Sam (design), Jordan (dev), Taylor (PM)
```

## Anti-Patterns in Facilitation

| Anti-Pattern           | Symptom                               | Correction                              |
| ---------------------- | ------------------------------------- | --------------------------------------- |
| Facilitator advocates  | Facilitator argues for score          | Neutral facilitator, separate role      |
| No time-boxing         | Discussion runs long                  | Strict time limits, timer visible       |
| Groupthink             | Everyone agrees quickly               | Silent review first, round-robin        |
| Subjective language    | "Feels wrong", "Not vibey"            | "Dimension X score Y because finding Z" |
| Skipping technical     | Only conceptual discussed             | Technical dimensions mandatory          |
| No Visual QA reference | Technical discussion without evidence | Require QA report for dims 5-7          |
| No action items        | Discussion without accountability     | Every critique produces action items    |
| No follow-up           | Same issues next time                 | Schedule next critique at decision      |

## Remote Critique Adaptations

### Tool Setup

- **Screen sharing:** Presenter shares browser with Visual QA report
- **Scoring:** Shared Google Sheet / FigJam / Miro board
- **Timer:** Visible countdown (Google Timer, TimeTimer)
- **Recording:** Record for async participants

### Async-First Modifications

1. Pre-share: Artifact URL, Visual QA report, direction.md
2. Pre-work: Score all 7 dimensions in shared doc (30 min)
3. Sync call: Only discuss disagreements (15 min)
4. Facilitator synthesizes, publishes decision

### Hybrid Tips

- Remote participants score first
- In-room discusses, remote adds via chat
- Explicit check-ins: "Remote folks, any input?"

## Scaling Critique

### Large Teams (8+ participants)

- Split into 2 groups, each critiques different flows
- Share top 3 findings cross-group
- Combined synthesis

### Multiple Artifacts

- Critique one artifact per session
- Or: "Critique walk" - 10 min per screen, rotating

### Design System Critique

- Focus: Token compliance, component consistency, documentation
- Participants: Design system team + 1 consumer team rep
- Frequency: Monthly or per release

## Measuring Critique Effectiveness

### Leading Indicators

- Action item completion rate
- Time to resolve critical defects
- Critique duration trend (should stabilize)

### Lagging Indicators

- Visual QA critical findings over time
- Design critique weighted average trend
- Production incidents related to design

### Health Metrics

| Metric                 | Target        | Warning               |
| ---------------------- | ------------- | --------------------- |
| Critique frequency     | ≥ 1 per phase | < 1 per month         |
| Action item completion | ≥ 90%         | < 70%                 |
| Weighted avg trend     | Improving     | Declining 2+ sessions |
| Critical defects       | 0             | > 0                   |
