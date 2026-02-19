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

### Dependencies

Prefer the same underlying library as the source component (e.g. Ariakit
for Select) to keep behaviour parity high. Shared dependencies across this
repo (Radix, FontAwesome, clsx) are fine to use in helpers.
