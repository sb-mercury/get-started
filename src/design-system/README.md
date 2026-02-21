# Design System

Migrated components from `mercury-web/src/design-system/`.

## Migration Rules

### Visual fidelity

Components are based on mercury-web visually. Token values, spacing,
typography, shadows, and interactive states (hover, focus, disabled, error)
must match the production design system.

### No app-level integrations

Components do **not** include:

- Error service integrations (e.g. Sentry, error reporting hooks)
- Analytics / tracking events (e.g. Segment, custom event emitters)
- Form-framework wrappers (e.g. `DSSelectForForm`, `MercuryForm` bindings)

They are pure UI primitives that accept props and render markup.

### Styling convention

Each component gets a **dedicated CSS Module** (`ComponentName.module.css`)
co-located with its `.tsx` file. Styles are never placed in the global
`components.css` file.

CSS Modules are scoped by default, so class names can stay short and
descriptive without risk of collision.

### Props

Keep props as flat as possible when migrating. Remove mercury-web internals
that do not apply here (e.g. `dataTestIds`, internal utility imports).
Preserve the nested `classNames` object shape when the original component
uses it, for fidelity with the source.

### Import parity with mercury-web

DS component files should mirror MW imports wherever possible so the
two codebases stay easy to diff.

- **Class names** — `import classnames from 'classnames'`, not `cn`
  from `@/lib/utils`. MW uses `classnames` everywhere.
- **Icons** — `import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'`
  and render `<FontAwesomeIcon icon={...} />` directly. Do **not** use
  the `Icon` wrapper (`@/components/ui/icon`) inside DS components — it
  adds a 24×24 container with padding that distorts sizing in compact
  contexts. The `Icon` wrapper is for app-level code only.
- **Icon colors** — Use FontAwesomeIcon's native `color` prop
  (`color={colorNameToVar('icon-error')}`), not `style={{color: ...}}`.

### Dependencies

Prefer the same underlying library as the source component (e.g. Ariakit
for Select) to keep behaviour parity high. Shared dependencies across this
repo (Radix, FontAwesome, classnames) are fine to use in helpers.

### Gallery & documentation updates (REQUIRED)

Every migration **must** update the documentation galleries so the new
work is visible to the rest of the team. Treat these as part of the
migration — not a follow-up task.

#### Components

1. Create a demo file in `src/lib/component-registry/demos/` with at
   least one demo component per variant.
2. Register the component in `src/lib/component-registry/registry.ts`
   (name, category, description, variants, and the demo component).
3. Wire up variant-specific rendering in
   `src/pages/ComponentDetail.tsx` if the component needs stateful
   demos (add it to the `if/else` chain and the render-as-component
   list).

#### Tokens (colors, spacing, typography, etc.)

1. If new **semantic color tokens** are added to
   `tokens/colors/semantic/lightTheme.ts`, add matching entries to the
   appropriate section in `src/pages/ColorsGallery.tsx`. Create a new
   section if the token category (e.g. border, icon, data-viz) does
   not exist yet.
2. If new **foundational (aura) colors** are added, verify they appear
   automatically via the `groupAuraTokens()` helper in
   `ColorsGallery.tsx`.
3. Typography or spacing token additions must be reflected in the
   corresponding gallery page (`TypographyGallery.tsx`,
   `BorderRadiusGallery.tsx`, etc.).

#### Verification checklist

Before considering a migration complete, confirm:

- [ ] The component or token is visible in the relevant `/components`,
      `/colors`, `/typography`, or `/border-radius` gallery page.
- [ ] All variants render correctly in the gallery preview.
- [ ] `npm run build` passes with no new errors or warnings.
