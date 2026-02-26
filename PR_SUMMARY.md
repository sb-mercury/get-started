# Top Nav Polish to Match Prod

## Summary

- **Move Money button**: Changed from primary (blue) style to default background with emphasized text, bordered pill shape, and proper hover state (`--ds-background-default-hovered`)
- **User menu**: Refactored into a dedicated `UserMenu` component with role badge, structured header (name + email), appearance/theme toggle, and external link icons for Privacy and Perks
- **Avatar hover**: Enabled hover state on the top nav avatar (removed `noHover`)
- **Payments page**: Removed the three stat cards (Total outstanding, Overdue, Due in next 7 days), leaving just the page header with action buttons
- **Dropdown separator fix**: Fixed double-width menu dividers with proper border/min-height constraints
- **Sidebar**: Fixed header row width and flex-shrink for consistent layout
- **CSS imports**: Migrated from relative paths to absolute `@/` aliases across all CSS modules

## Files Changed

| File | Change |
|------|--------|
| `src/components/core/TopNav.tsx` | Refactored UserMenu, enabled avatar hover, added theme/badge imports |
| `src/components/core/ThemeMenuItem.tsx` | New — appearance submenu item for user menu |
| `src/context/ThemeContext.tsx` | New — theme context provider for dark mode toggle |
| `src/components.css` | Move Money button overrides, user menu styles, dropdown separator fix, sidebar fix |
| `src/pages/Payments.tsx` | Removed stat cards section and unused imports |
| `src/App.tsx` | Updated with theme context and routing changes |
| `src/design-system/DSFileUpload/DSFileUpload.tsx` | Minor fix |
| `src/design-system/DSKeyboardKey/DSKeyboardKey.tsx` | Minor fix |
| `src/design-system/DSToast/DSToast.tsx` | Minor fix |
| `src/mixins.css` + `*.module.css` | CSS import path migration to `@/` aliases |
| `package.json` / `yarn.lock` | Removed bundled FA icon tarballs, updated deps |

## Test Plan

- [ ] Verify Move Money button appears with white background, emphasized text, and border
- [ ] Hover over Move Money button — should show default hover background (not purple/primary)
- [ ] Click Move Money — dropdown menu should still open with Send/Request/Transfer/Deposit items
- [ ] Hover over the user avatar in top nav — should show a color tint change
- [ ] Click avatar — user menu should show role badge, profile info, theme toggle, and log out
- [ ] Navigate to /payments — page should show header with buttons only, no stat cards
- [ ] Verify dark mode toggle works from the user menu
