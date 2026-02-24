---
name: ds-refresh
description: Sync DS components with upstream mercury-web. Diffs CSS, props, and markup for visual/behavioral changes, produces a change report, and applies approved updates.
---

# DS Component Refresh

Sync one or more design system components in `src/design-system/` with
their upstream source in mercury-web. This is a **visual/behavioral
sync only** — it preserves vibe-design's simplifications (no analytics,
no ForForm, no dataTestIds, etc.) and only pulls changes that affect
how the component looks or works.

## Invocation

```
/ds-refresh DSButton              # one component
/ds-refresh DSButton DSModal      # specific set
/ds-refresh --all                 # sweep all components
```

---

## 0. Resolve Upstream Source

Try the local sibling repo first. Fall back to GitHub API.

```
if ../mercury-web/ exists:
  read files from ../mercury-web/src/design-system/<Name>/
else:
  fetch via: gh api repos/MercuryTechnologies/mercury-web/contents/src/design-system/<Name>/
  decode base64 content from the JSON response
  skip stories (*.stories.tsx) and tests (*.test.tsx) to save API calls
```

When using the GitHub API:
- List directory: `gh api repos/MercuryTechnologies/mercury-web/contents/src/design-system/<Name>/ --jq '.[].name'`
- Read file: `gh api repos/MercuryTechnologies/mercury-web/contents/src/design-system/<Name>/<file> --jq '.content' | base64 -d`
- Recurse into `Subcomponents/` and `Variants/` the same way.

---

## 1. Phase 1 — Report (always runs first)

For each component, produce a structured change report. **Do not
modify any files during this phase.**

### 1a. Identify local files

List all `.tsx` and `.module.css` files in
`src/design-system/<Name>/` (including subdirectories). Note the
component header comment — it records what was stripped during
migration.

### 1b. Diff CSS

Compare upstream `styles.module.css` (and any subcomponent CSS)
against the local `<Name>.module.css`.

Focus on:
- Selector changes (new, removed, renamed)
- Property value changes (colors, spacing, sizing, transitions)
- Token changes (e.g. `--ds-background-button-hover` renamed)
- New/removed interactive states (`:hover`, `:focus-visible`,
  `:disabled`, `[data-state]`, `[aria-*]`)
- Media query changes

Ignore (these are expected divergences):
- `data-testid` selectors
- Session-replay attribute selectors
- `@import` path differences (`~/` vs `@/`)
- Mixin inlining differences
- `.isIOSBrowser` conditionals

### 1c. Diff props and markup

Compare the component's TypeScript props interface and JSX structure.

Flag:
- New props that affect rendering
- Removed props
- Changed default values
- Structural markup changes (new wrapper divs, changed element types)
- New ARIA attributes or keyboard handling
- New/changed `forwardRef` usage

Ignore:
- `dataTestId` / `dataTestIds` prop additions
- `analyticsEvent` / `trackEvent` additions
- `ForForm` variant additions
- Feature flag conditionals
- Session replay attribute additions

### 1d. Classify each difference

| Category | Examples | Action |
|----------|----------|--------|
| **Visual** | CSS property change, new selector, token rename | Sync |
| **Behavioral** | New prop, changed keyboard nav, ARIA change | Sync |
| **Internal-only** | Analytics, test IDs, ForForm, feature flags | Skip |

### 1e. Output the report

For each component, output:

```
## <Name> — N visual changes, N behavioral changes

### CSS (<upstream-file> → <local-file>)
- ADDED: `<selector> { <property>: <value> }`
- CHANGED: `<old-value>` → `<new-value>` in `<selector>`
- REMOVED: `<selector>` (was `<properties>`)

### Props / Markup
- NEW PROP: `propName?: Type` — description of what it does
- CHANGED: `propName` default `oldVal` → `newVal`
- REMOVED PROP: `propName` (was used for ...)
- MARKUP: new `<div>` wrapper around `<children>` (affects layout)

### Skipped (internal-only)
- New `dataTestIds.component` wiring
- New `analyticsEvent` prop

### No changes
(if nothing changed)
```

For `--all` sweeps, group the output:

```
## Summary: N/59 components have upstream changes

### Changed (N)
- DSButton — 3 visual, 1 behavioral
- DSModal — 1 visual

### Unchanged (N)
- DSAvatar, DSBadge, DSBanner, ...

### Errors (N)
- DSFoo — could not fetch upstream (404)
```

**Stop here and wait for user approval before proceeding.**

---

## 2. Phase 2 — Apply (on approval)

For each approved change:

### 2a. Apply CSS changes

Follow the ds-migration skill's CSS conventions:
- Use `var(--ds-*)` tokens (never hardcode hex/rgb)
- Use `--ds-background-*` (not `--ds-bg-*`)
- Use `@import '../../mixins.css'` + `@mixin` syntax for
  focus-ring, visually-hidden, transparent-outline
- Replace `@mixin shadow-L1` with `box-shadow: var(--ds-shadow-L1)`

### 2b. Apply prop/markup changes

Follow the ds-migration skill's dependency swap table:
- `classnames` → `cn` from `@/lib/utils`
- `FontAwesomeIcon` → keep as-is in DS code (DS components use
  FontAwesomeIcon directly, not the Icon wrapper)
- `~/` paths → `@/` paths
- If a new icon is needed, add it to `src/icons/generate-icons.cjs`
  and regenerate

### 2c. Update component header

Add or update the "Last synced" line in the component's header
comment:

```tsx
/**
 * Design System — ComponentName
 * Migrated from mercury-web/src/design-system/DSComponentName/
 * Last synced: YYYY-MM-DD
 *
 * [existing notes about what was stripped]
 */
```

### 2d. Verify build

```bash
yarn build         # must pass
yarn lint          # no new warnings
yarn lint:css      # must pass
```

---

## 3. Phase 3 — Visual Verification

After applying changes, guide the user through visual comparison.

### 3a. Mercury-web Storybook

If `../mercury-web/` exists locally:
- Suggest: `cd ../mercury-web && yarn storybook` (runs on `localhost:6006`)
- Provide the direct story URL when possible:
  `http://localhost:6006/?path=/story/design-system-<name>--default`

If mercury-web isn't local:
- Note that visual comparison requires the upstream storybook
- Suggest cloning mercury-web or checking the hosted storybook if available

### 3b. Vibe-design Gallery

- Provide: `http://localhost:5173/components/<name>`
- If `yarn dev` isn't running, suggest starting it

### 3c. Compare side-by-side

Prompt the user:

```
Visual verification:
  Storybook: http://localhost:6006/?path=/story/design-system-<name>--default
  Gallery:   http://localhost:5173/components/<name>

Compare the following for each variant:
  - Colors and backgrounds match
  - Spacing and sizing match
  - Hover/focus/disabled states match
  - Transitions and animations match
  - Typography (size, weight, line-height) matches
```

### 3d. Demo coverage check

If the refresh added a new prop or variant that the gallery demo
doesn't cover:
- Flag it: "New prop `loading` is not shown in the gallery demo"
- Offer to add a demo variant for the new functionality

---

## What to NEVER sync

These are vibe-design simplifications that must be preserved
regardless of upstream changes:

| Category | Examples |
|----------|----------|
| Analytics/tracking | `trackEvent()`, `useAnalytics`, Segment |
| Error reporting | Sentry, Bugsnag, `reportError()` |
| Form framework | `ForForm` variants, `ProvideForm`, `MercuryForm` |
| Session replay | `data-sentry-mask`, `data-fullstory-mask` |
| Feature flags | `useFeatureFlag()`, LaunchDarkly |
| Test IDs | `dataTestId`, `dataTestIds`, `data-testid` |
| Router integration | `useNavigate`, `useLocation`, `<Link to>` |
| Server state | React Query, API calls, GraphQL |

If upstream adds a **new** feature that depends on one of these
(e.g. a new prop gated behind a feature flag), strip the gating
but keep the visual/behavioral feature if it makes sense standalone.

---

## Common Pitfalls

| Pitfall | Fix |
|---------|-----|
| Syncing a `ForForm` variant addition | Skip entirely — ForForm doesn't exist here |
| New upstream dependency not installed | Check `package.json`, install if needed (`yarn add <pkg>`) |
| Upstream renamed a CSS token | Update both the CSS Module and any inline `style` references |
| Upstream restructured subcomponents | May require more extensive rework — flag to user before applying |
| New icon not in registry | Add to `src/icons/generate-icons.cjs`, run `node src/icons/generate-icons.cjs` |
| Upstream added `data-testid` to JSX | Don't copy the attribute or the prop |
| CSS diff is huge due to reformatting | Focus on property-level changes, ignore whitespace/ordering |
