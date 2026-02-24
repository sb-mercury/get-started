# Designer Guide

This guide will help you set up and use the Mercury Design Prototype. No prior coding experience required!

## Table of Contents

1. [One-Time Setup](#one-time-setup)
2. [Daily Workflow](#daily-workflow)
3. [Making Changes](#making-changes)
4. [Submitting Your Work](#submitting-your-work)
5. [What You Can Safely Edit](#what-you-can-safely-edit)
6. [Common Tasks](#common-tasks)
7. [Troubleshooting](#troubleshooting)

---

> **⚠️ Migrated from npm to yarn**
>
> This project now uses **yarn** instead of **npm** to match
> `mercury-web`. If you had a working setup before this change, see
> [Migrating from npm to yarn](#migrating-from-npm-to-yarn) in the
> Troubleshooting section to get back up and running.

---

## One-Time Setup

### Step 1: Install Node.js

1. Go to [nodejs.org](https://nodejs.org)
2. Download the **LTS** version (the "Recommended" button)
3. Run the installer and follow the prompts
4. Restart your terminal/computer

### Step 2: Install Git (if you don't have it)

**Mac:**
```bash
xcode-select --install
```

**Windows:**
Download from [git-scm.com](https://git-scm.com/download/win)

### Step 3: Clone the Repository

1. Open Terminal (Mac) or Command Prompt (Windows)
2. Navigate to where you want the project:
   ```bash
   cd ~/Documents
   ```
3. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_ORG/mercury-prototype.git
   cd mercury-prototype
   ```

### Step 4: Install Dependencies

```bash
yarn install
```

This only needs to be done once, or when someone adds new dependencies.

---

## Daily Workflow

### Starting Your Day

1. Open your terminal
2. Navigate to the project folder:
   ```bash
   cd ~/Documents/mercury-prototype
   ```
3. Get the latest changes:
   ```bash
   git pull
   ```
4. Start the development server:
   ```bash
   yarn dev
   ```
5. Open [http://localhost:5173](http://localhost:5173) in your browser

### When You're Done

Press `Ctrl+C` in the terminal to stop the server.

---

## Making Changes

### Before Making Changes

Always create a new branch:

```bash
git checkout -b your-name/description-of-change
```

Example:
```bash
git checkout -b sarah/update-button-colors
```

### While Making Changes

- Save files normally (`Cmd+S` or `Ctrl+S`)
- The browser will automatically refresh
- If something breaks, you can always undo (`Cmd+Z`)

---

## Submitting Your Work

### Step 1: Save Your Changes

```bash
git add .
git commit -m "Brief description of what you changed"
```

Example:
```bash
git add .
git commit -m "Updated primary button color to purple"
```

### Step 2: Push to GitHub

```bash
git push origin your-branch-name
```

### Step 3: Create a Pull Request

1. Go to the repository on GitHub
2. You'll see a banner asking to create a Pull Request
3. Click "Compare & pull request"
4. Add a description of your changes
5. Click "Create pull request"

### Step 4: Get Your Preview URL

- Vercel will automatically build a preview
- A comment will appear on your PR with a unique URL
- Share this URL with teammates for feedback!

### Step 5: After Approval

Once approved, click "Merge pull request" and your changes go live!

---

## What You Can Safely Edit

### ✅ Safe to Edit

| File/Folder | What's Inside | How to Edit |
|-------------|--------------|-------------|
| `src/data/*.json` | Mock data (accounts, transactions, users) | Change values directly |
| `src/components/core/*` | Product-level components (TopNav, AccountCard, etc.) | Modify styles, layout |
| `src/pages/*` | Page layouts | Rearrange, add sections |
| `src/index.css` | Design tokens (colors, fonts, spacing) | Update CSS variables |

### ⚠️ Edit with Care

| File/Folder | Why |
|-------------|-----|
| `src/design-system/*` | DS components mirroring production — changes should match upstream |

### ❌ Avoid Editing

| File/Folder | Why |
|-------------|-----|
| `node_modules/` | External dependencies |
| `package.json` | Project configuration |
| Config files at root | Build configuration |

---

## Component & Typography Galleries

The prototype includes interactive galleries where you can view all design system elements.

### Component Gallery

1. Start the dev server (`yarn dev`)
2. Click **Components** in the navigation header
3. Or navigate to [http://localhost:5173/components](http://localhost:5173/components)

**What's in the Component Gallery:**
- **50+ Design System Components**: DSButton, DSTextInput, DSTable, DSModal, DSCombobox, and more
- **Product Components**: AccountCard, TransactionRow, TopNav
- **All Variants**: See every state and variation of each component
- **Search**: Filter components by name or description
- **Live Previews**: Interactive previews of each component state

### Typography Gallery

1. Start the dev server (`yarn dev`)
2. Click **Typography** in the navigation header
3. Or navigate to [http://localhost:5173/typography](http://localhost:5173/typography)

**What's in the Typography Gallery:**
- **All Text Styles**: Title, body, label, and micro text styles
- **Live Previews**: See how each typography style renders
- **Specifications**: Font size, weight, line height for each style
- **Real-World Examples**: Complete UI examples using typography
- **Code Snippets**: Copy-paste examples for each style

### Using the Galleries for Design Work

The galleries are perfect for:
- **Testing typography and color changes** across all elements at once
- **Comparing variants** side by side
- **Finding components** to reuse in your designs
- **Understanding text hierarchy** and component states
- **Learning the design system** quickly

---

## Common Tasks

### Changing Colors

Open `src/index.css` and find the semantic color tokens. They're organized by category:

```css
:root {
  /* Background tokens */
  --ds-background-primary: ...;         /* Primary button/action color */
  --ds-background-default: ...;         /* Page background */

  /* Text tokens */
  --ds-text-default: ...;               /* Default text color */
  --ds-text-secondary: ...;             /* Supporting text color */
}
```

Search for `--ds-background-*`, `--ds-text-*`, `--ds-border-*`, or `--ds-icon-*` to find the token you want to change.

### Typography

This app uses **Arcadia** as its exclusive font family. Arcadia is a variable font, which means you can use any weight from 100 to 900 without loading separate font files.

#### Font Families Available

- **Arcadia Text** (via `--ds-font-family-text`) - Used for all body text and UI elements
- **Arcadia Display** (via `--ds-font-family-display`) - Used for headings and display text

Both fonts support:
- Variable font weights (100-900)
- Italic styles
- Smooth weight transitions for animations

#### Using Typography in Components

The preferred way to render text is with the `DSText` component, which handles font family, size, weight, line height, and color automatically:

```tsx
import DSText from '@/design-system/DSText/DSText'

// Body text
<DSText size="body-default">This uses Arcadia</DSText>

// Display heading
<DSText tag="h1" size="title-main">Display Heading</DSText>

// Secondary text
<DSText size="body-secondary" color="text-secondary">Supporting info</DSText>

// Bold label
<DSText size="label-demi">Required</DSText>
```

You can also use CSS utility classes directly:

```tsx
<p className="text-body">Default body text</p>
<h1 className="text-title-main">Page title</h1>
<span className="text-label">Label text</span>
```

#### Font Files Location

Font files are stored in `public/fonts/`:
- `ArcadiaText-VariableVF.woff2` - Regular text
- `ArcadiaTextItalic-VariableVF.woff2` - Italic text
- `ArcadiaDisplay-VariableVF.woff2` - Display headings
- `ArcadiaDisplayItalic-VariableVF.woff2` - Display italic

Font definitions are in `src/fonts.css`, imported automatically by `src/index.css`.

### Changing Mock Data

#### Update Account Balances

Edit `src/data/accounts.json`:

```json
{
  "accounts": [
    {
      "name": "Mercury Checking",
      "balance": 125750.42    // Change this number
    }
  ]
}
```

#### Add a New Transaction

Edit `src/data/transactions.json`:

```json
{
  "transactions": [
    // Add a new object to this array:
    {
      "id": "txn_new",
      "description": "New Transaction",
      "merchant": "Company Name",
      "amount": -100.00,
      "type": "debit",
      "date": "2024-12-19",
      "category": "Software",
      "status": "completed",
      "accountId": "acc_001"
    }
  ]
}
```

### Modifying a Component

Edit files in `src/components/core/`. For example, to change the AccountCard:

```tsx
// src/components/core/AccountCard.tsx

// AccountCard uses DSCard from the design system
<DSCard className="cursor-pointer">
```

---

## Troubleshooting

### Migrating from npm to yarn

If you previously had this project working with `npm` and now
something is broken, follow these steps to switch over:

```bash
# 1. Delete the old npm artifacts
rm -rf node_modules package-lock.json

# 2. Install dependencies with yarn
yarn install

# 3. Start the dev server
yarn dev
```

That's it. Every command you used to run with `npm run <name>` is now
just `yarn <name>` (e.g. `yarn dev`, `yarn build`, `yarn lint`).

If `yarn` is not found, make sure Corepack is enabled:

```bash
corepack enable
```

Then try `yarn install` again.

### "yarn: command not found"

Yarn is bundled with Node.js via Corepack. Enable it:

```bash
corepack enable
```

If that doesn't work, Node.js may not be installed. Go back to
[One-Time Setup](#one-time-setup).

### "Cannot find module..."

Run `yarn install` to reinstall dependencies.

### The page won't load

1. Make sure the dev server is running (`yarn dev`)
2. Check the terminal for error messages
3. Try refreshing the browser

### My changes aren't showing

1. Make sure you saved the file
2. Check if the terminal shows any errors
3. Try stopping and restarting the server (`Ctrl+C`, then `yarn dev`)

### I broke something!

Don't panic! You have options:

**Option 1: Undo in your editor**
Press `Cmd+Z` (Mac) or `Ctrl+Z` (Windows)

**Option 2: Discard all changes**
```bash
git checkout .
```

**Option 3: Start fresh**
```bash
git checkout main
git pull
```

### Git says there are conflicts

Ask a developer for help, or:
```bash
git checkout main
git pull
git checkout -b your-name/new-branch
```
Then start your changes again.

---

## Need Help?

- **Slack**: Post in #design-eng-help
- **GitHub Issues**: Create an issue in the repository
- **Documentation**: Check this guide first!

---

## Glossary

| Term | Meaning |
|------|---------|
| **Repository (Repo)** | The project folder containing all code |
| **Branch** | A separate version of the code for your changes |
| **Commit** | A saved snapshot of your changes |
| **Pull Request (PR)** | A request to merge your changes into the main project |
| **Merge** | Combining your changes with the main project |
| **yarn** | Package manager - installs project dependencies (replaces npm) |

