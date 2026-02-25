# Mercury Design Prototype

A vibe-coded replica of prod for prototyping.

A lightweight React prototype repository that mirrors Mercury's design system, allowing designers to clone, run locally, and iterate on UI without backend complexity.

## On drift from mercury-web

This repo is a separate codebase from mercury-web and will drift over time. That's fine — unlike visual issues in production, drift here doesn't affect our customers' experience. The things that need parity — brand identity and how DS components look and feel — are unlikely to drift much, and if they do, the fix is straightforward (token drift, for instance, is a copy-paste of a single definition file).

Implementation details like internal component structure, state management, and data fetching are explicitly **not** goals for parity. This is a visual prototyping tool, not a mirror of production architecture.

A few things worth calling out:

- **Drift can be generative.** When a prototype introduces new component behavior, that's a starting point for evolving the real DS — not a bug.
- **Realignment is low-effort work.** Syncing tokens, updating a component's visuals, or porting a behavioral fix should be doable by anyone (product engineers, FEDUx, non-engineers) with the help of existing agent tooling. It doesn't require dedicated ownership.
- **Scope will follow use cases.** This repo exists to serve the prototyping workflows people actually need. It may grow, but only in response to real demand — not preemptive architecture.
- **Accessibility is not in scope here.** Correct accessible behavior matters in production. In a visual prototype, contributors and agents can make their own judgments about a11y without it being a gating concern.
- **We'll learn as we go.** The hypothesis that drift has minimal impact will be tested by our actual experiences with it. If we find that drift causes real problems, we'll address that then — not by over-engineering preventive measures now.

## 🚀 Quick Start

### Prerequisites

- **Node.js 20.19+ or 22.12+** (check version: `node -v`)
- Git

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd mercury-prototype

# Install dependencies
yarn install

# Start development server
yarn dev
```

The app will be available at [http://localhost:5173](http://localhost:5173)

## 📁 Project Structure

```
mercury-prototype/
├── src/
│   ├── design-system/         # DS components (DSButton, DSTable, etc.) — primary UI library
│   │   ├── DS*/               # Each component with co-located CSS Module
│   │   ├── shared/            # Shared helpers (DSInputLabel, etc.)
│   │   └── tokens/            # Color, spacing, media query tokens
│   ├── components/
│   │   ├── core/              # Product-level components
│   │   │   ├── AccountCard.tsx
│   │   │   ├── TransactionRow.tsx
│   │   │   ├── TopNav.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Layout.tsx
│   │   └── ui/                # App-level wrappers (Icon, MercuryProBadge)
│   ├── pages/                 # Page components (Dashboard, Transactions, Cards, etc.)
│   ├── features/              # Feature-specific modules (transactions toolbar, etc.)
│   ├── data/                  # Mock JSON data
│   │   ├── accounts.json
│   │   ├── transactions.json
│   │   └── users.json
│   ├── hooks/                 # Custom React hooks
│   ├── context/               # React context providers
│   ├── types/                 # TypeScript types
│   ├── icons/                 # Font Awesome Pro icon registry
│   ├── utils/                 # Utility functions
│   ├── lib/                   # Library wrappers (component-registry, etc.)
│   ├── index.css              # Design tokens (CSS custom properties)
│   ├── typography.css         # Typography classes (Arcadia font family)
│   └── utilities.css          # Layout and spacing utility classes
├── docs/
│   └── DESIGNER_GUIDE.md      # Complete designer onboarding guide
└── package.json
```

## 🎨 Design System Galleries

### Component Gallery (`/components`)

- **All core components** with live previews
- **Multiple variants** for each component (states, types, edge cases)
- **Usage tracking** - see where each component is used
- **Search functionality** to quickly find components
- **Component statistics** and metadata

### Typography Gallery (`/typography`)

- **Complete text style system** from Figma using Arcadia font family
- **Live previews** of all typography variants
- **Specifications** for each text style (size, weight, line height)
- **Real-world examples** showing typography in context
- **Code snippets** for easy implementation

### Routes

- `/dashboard` - Main product dashboard with sample data
- `/components` - Component gallery with all variants
- `/typography` - Typography system gallery with all text styles

## 🛠️ For Designers

See the complete [Designer Guide](docs/DESIGNER_GUIDE.md) for:

- One-time setup instructions
- Daily workflow
- How to modify components and data
- Submitting changes via Pull Requests
- Troubleshooting

### What You Can Safely Edit

✅ **Safe to modify:**

- `src/components/core/*` - Custom components
- `src/data/*.json` - Mock data
- `src/index.css` - Design tokens (colors, fonts, spacing)
- `src/typography.css` - Typography styles
- `src/pages/*` - Page layouts

❌ **Avoid editing:**

- `src/design-system/*` - DS components mirroring production (edit with care)
- `node_modules/` - External dependencies
- Config files

## 🧩 Component Architecture

### Design System Components (`src/design-system/`)

50+ migrated DS components from Mercury's production design system. These are the primary UI building blocks:

- **DSButton** - Buttons (primary, secondary, tertiary, destructive, floating)
- **DSTextInput** - Text inputs with label, error, help text
- **DSTable** - Data tables with sorting, selection, loading states
- **DSModal** - Dialogs and form modals
- **DSCombobox** - Searchable dropdowns with single/multi-select
- **DSCheckbox**, **DSRadioGroup**, **DSToggleSwitch** - Form controls
- And many more — see the Component Gallery at `/components`

### Product Components (`src/components/core/`)

App-level components built on top of DS primitives:

- **TopNav** - Top navigation bar
- **Sidebar** - Navigation sidebar
- **AccountCard** - Display account balance, type, APY
- **TransactionRow** - Transaction list item with merchant, amount, category
- **Layout** - Page layout wrapper

## 📊 Mock Data System

All data lives in `src/data/*.json` files:

```typescript
// Example: Add a new account in src/data/accounts.json
{
  "id": "acc_new",
  "name": "New Account",
  "type": "checking",
  "balance": 10000.00,
  "currency": "USD",
  "accountNumber": "****1234",
  "routingNumber": "****8832",
  "status": "active"
}
```

Changes to JSON files automatically update the UI via React hooks.

## 🔧 Scripts

```bash
# Development
yarn dev          # Start dev server (localhost:5173)
yarn build        # Build for production
yarn preview      # Preview production build

# Code quality
yarn fix          # Fix everything (format + lint + stylelint)
yarn format       # Format all files with Prettier
yarn format:check # Check formatting without writing
yarn lint         # Run ESLint
yarn lint:fix     # Run ESLint with auto-fix
yarn lint:css     # Run Stylelint on CSS files

# Visual Testing
yarn test:visual         # Run visual regression tests
yarn test:visual:update  # Update baseline screenshots
yarn test:visual:ui      # Open interactive test UI
yarn test:visual:report  # View test report
```

## 🧪 Visual Testing

This project uses **Playwright** for visual regression testing to catch unintended styling changes.

### How It Works

1. **Baseline screenshots** are stored for each component
2. When you run tests, Playwright compares current screenshots against baselines
3. If pixels differ beyond the threshold, the test fails and shows a visual diff
4. You can review the diff and either fix the issue or update the baseline

### Quick Start

```bash
# First time: Create baseline screenshots
yarn test:visual:update

# After making changes: Run tests to compare
yarn test:visual

# If test fails and the change is intentional:
yarn test:visual:update
```

### Test Route

Components are rendered in isolation at `/test-components/:componentId/:variant`:

- `/test-components/ds-button/all` - All button variants
- `/test-components/ds-checkbox/all` - All checkbox states
- `/test-components/ds-table/all` - All table variants

Visit `/test-components` to see all available test components.

### Interactive UI

For the best experience reviewing visual diffs:

```bash
yarn test:visual:ui
```

This opens an interactive UI where you can:

- See all test results at a glance
- Compare baseline vs current screenshots
- View pixel-level diffs highlighted
- Re-run individual tests

### What Gets Tested

| Component        | Variants             |
| ---------------- | -------------------- |
| DSButton         | Small, Large, All    |
| DSTextInput      | Default states       |
| DSCombobox       | All variants         |
| DSCheckbox       | All states           |
| DSRadioGroup     | All variants         |
| DSTable          | Default, Interactive |
| DSBadge          | All types            |
| DSModal          | Dialog, Form         |
| DSDropdown       | Default              |
| And more...      |                      |

### Screenshot Storage

Baseline screenshots are stored in:

```
src/tests/visual/*.visual.spec.ts-snapshots/
```

These should be committed to git so the whole team uses the same baselines.

## 📦 Tech Stack

- **Vite** - Lightning-fast dev server
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Mercury Design System** - 50+ migrated DS components with CSS Modules
- **Ariakit** - Accessible UI primitives (used by DS components)
- **React Router** - Client-side routing

## 🚢 Deployment

This project is optimized for **Vercel** deployment:

1. Connect your GitHub repo to Vercel
2. Configure build settings (auto-detected)
3. Every push creates a preview deployment
4. Every PR gets a unique preview URL

## 🔄 Component Registry

The component registry at `src/lib/component-registry/registry.ts` tracks all available components with their demos and metadata. Visit `/components` in the dev server to browse all registered components.

## 📝 Adding New Components

### DS Components (preferred for reusable UI)

1. Create in `src/design-system/DSComponentName/` with co-located CSS Module
2. Create demo in `src/lib/component-registry/demos/`
3. Register in `src/lib/component-registry/registry.ts`
4. See `src/design-system/README.md` for full conventions

### Product Components

1. Create in `src/components/core/`
2. Export from `src/components/core/index.ts`
3. Compose from DS components wherever possible

## 🐛 Troubleshooting

### Node.js Version Error

If you see `Vite requires Node.js version 20.19+ or 22.12+`:

**Mac:**

```bash
# Using nvm (recommended)
nvm install 22
nvm use 22

# Or using Homebrew
brew upgrade node
```

**Windows:**
Download the latest LTS from [nodejs.org](https://nodejs.org)

### Dev Server Won't Start

```bash
# Clear node modules and reinstall
rm -rf node_modules yarn.lock
yarn install
yarn dev
```

### Changes Not Appearing

1. Check terminal for errors
2. Save the file (`Cmd+S` / `Ctrl+S`)
3. Hard refresh browser (`Cmd+Shift+R` / `Ctrl+Shift+R`)
4. Restart dev server

## 🤝 Contributing

1. Create a new branch: `git checkout -b yourname/feature-description`
2. Make changes and test locally
3. Commit: `git commit -m "Description of changes"`
4. Push: `git push origin yourname/feature-description`
5. Open a Pull Request
6. Share the Vercel preview URL for feedback

## 📚 Resources

- [Designer Guide](docs/DESIGNER_GUIDE.md) - Complete guide for non-technical users
- [Typography System](docs/TYPOGRAPHY.md) - Complete typography documentation
- [Utilities Reference](docs/UTILITIES.md) - Complete styling utilities reference
- [Ariakit docs](https://ariakit.org/) - Accessible UI primitives (used by DS components)
- [Vite](https://vitejs.dev/) - Build tool documentation

## 📄 License

MIT

---

**Need Help?**

- Check the [Designer Guide](docs/DESIGNER_GUIDE.md)
- Post in #design-eng-help on Slack
- Create a GitHub Issue
