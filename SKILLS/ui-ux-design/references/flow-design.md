# Flow Design Reference

## Task Flow Notation

### Elements

| Symbol | Meaning       | Usage                 |
| ------ | ------------- | --------------------- |
| ○      | Screen/Page   | User-facing view      |
| ◇      | Decision      | System or user choice |
| □      | System Action | Background process    |
| △      | Entry/Exit    | Start/end points      |
| →      | Transition    | User navigation       |
| ⇢      | System Flow   | Automated transition  |

### Flow Structure

```
[Entry] → [Screen A] → {Decision?} → [Screen B] → [System Action] → [Screen C] → [Exit]
                    ↓ No
              [Error Screen] → [Retry/Exit]
```

### Annotation Standards

- **User actions**: Blue arrows, labeled "User: [action]"
- **System actions**: Gray arrows, labeled "System: [action]"
- **Decisions**: Diamond with condition, Yes/No labels
- **Data**: Small note attached to arrow "Data: [object]"
- **Timing**: Optional "~[ms]" for transitions

---

## Primary Flow Template

### Required Flows (5-8 per project)

1. **Authentication**: Login → 2FA → Dashboard
2. **Core Task 1**: [Primary value action]
3. **Core Task 2**: [Secondary value action]
4. **Creation Flow**: New → Configure → Save → Success
5. **List → Detail → Action**: Browse → View → Edit/Delete
6. **Settings/Configuration**: Navigate → Modify → Save
7. **Help/Support**: Access → Search → Contact
8. **Account Management**: Profile → Billing → Team

### Per Flow Documentation

```markdown
## Flow: Create Project

**Trigger**: User clicks "New Project" from dashboard
**Goal**: Functional project with first task added

### Happy Path

1. Dashboard → Click "New Project" (User)
2. Modal opens: Name, Template, Team (Screen)
3. User fills form → Click "Create" (User)
4. System validates → Creates project (System)
5. Redirect to Project Detail (System)
6. Empty state: "Add your first task" (Screen)
7. User adds task → Success (User)

### Edge Case: Validation Error

3a. User leaves name empty → Click "Create"
4a. System shows inline error → Focus name field
5a. User corrects → Continue at step 3

### Edge Case: Permission Denied

3a. User not in team → Click "Create"
4a. System shows "Upgrade plan" CTA
5a. User upgrades OR cancels
```

---

## Wireflow Standards

### Fidelity

- **Low**: Boxes + labels, flow arrows
- **Medium**: Key UI elements (nav, primary actions, content blocks)
- **High**: Only for handoff to visual design

### Required Screens per Wireflow

- Entry screen
- Each decision point (both branches)
- Loading states
- Error states
- Success/completion screen

### Mobile + Desktop

- Show both for responsive flows
- Indicate: Stacked → side-by-side, drawer → sidebar

---

## State Matrix

### Component State Coverage

| Component | Default | Hover | Active | Focus | Loading | Disabled | Error | Success | Empty |
| --------- | ------- | ----- | ------ | ----- | ------- | -------- | ----- | ------- | ----- |
| Button    | ✅      | ✅    | ✅     | ✅    | ✅      | ✅       | -     | -       | -     |
| Input     | ✅      | ✅    | ✅     | ✅    | ✅      | ✅       | ✅    | ✅      | -     |
| Card      | ✅      | ✅    | -      | ✅    | ✅      | -        | -     | -       | ✅    |
| Table     | ✅      | -     | -      | -     | ✅      | -        | -     | -       | ✅    |
| Modal     | ✅      | -     | -      | ✅    | ✅      | -        | -     | -       | -     |
| Toast     | ✅      | -     | -      | -     | -       | -        | ✅    | ✅      | -     |

### State Documentation per Component

```markdown
### Button States

**Default**: bg-primary, text-on-primary
**Hover**: bg-primary-hover, elevation+1
**Active**: bg-primary-active, scale(0.98)
**Focus**: focus-ring (3px, accent, 2px offset)
**Loading**: spinner, disabled, text → "Loading..."
**Disabled**: 40% opacity, cursor: not-allowed
```

---

## Edge Case Catalog

### Universal Edge Cases (apply to all flows)

1. **Empty State**: No data, first-time user
2. **Loading**: Slow network, skeleton screens
3. **Error**: Network, validation, permission, server
4. **Partial**: Some data, some failed
5. **Offline**: No connection, cached data
6. **Permission**: Insufficient role, upgrade required
7. **Concurrent**: Another user modified same data
8. **Session Expired**: Redirect to login with return URL

### Flow-Specific Edge Cases

- **Creation**: Duplicate name, quota exceeded, template missing
- **Deletion**: Confirmation, cascade delete, undo window
- **Invitation**: Already member, email invalid, expired link
- **Export**: Large dataset, format error, timeout

---

## Validation Checklist

- [ ] All primary tasks have documented flows
- [ ] Each flow: Happy path + 2 edge cases minimum
- [ ] All screens in flows have state matrix entries
- [ ] Wireflows for 3-5 most complex flows
- [ ] Mobile + desktop for responsive flows
- [ ] No dead ends (every screen has exit)
- [ ] No orphan screens (every screen reachable)
- [ ] Navigation supports all flows
- [ ] Content inventory maps to screens
- [ ] System actions annotated with timing/async
