import DSCard from '@/design-system/DSCard/DSCard'
import DSText from '@/design-system/DSText/DSText'

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="ds-guide-section">
      <DSText tag="h2" size="title-main">
        {title}
      </DSText>
      {children}
    </section>
  )
}

function SubSection({title, children}: {title: string; children: React.ReactNode}) {
  return (
    <div className="ds-guide-subsection">
      <DSText tag="h3" size="title-secondary">
        {title}
      </DSText>
      {children}
    </div>
  )
}

function CodeBlock({children}: {children: string}) {
  return <pre className="ds-guide-code-block">{children}</pre>
}

function InlineCode({children}: {children: React.ReactNode}) {
  return <code className="ds-guide-inline-code">{children}</code>
}

function Callout({children}: {children: React.ReactNode}) {
  return (
    <DSCard className="ds-card ds-guide-callout" noHover shadow={false} border>
      {children}
    </DSCard>
  )
}

function TableRow({cells}: {cells: string[]}) {
  return (
    <tr>
      {cells.map(cell => (
        <td key={cell} className="ds-guide-table-cell">
          <DSText size="body-secondary">{cell}</DSText>
        </td>
      ))}
    </tr>
  )
}

export function DesignerGuide() {
  return (
    <div className="ds-page-stack ds-guide">
      <div className="pb-4">
        <DSText tag="h1" size="title-hero">
          Designer Guide
        </DSText>
        <DSText tag="p" size="body-large" color="text-secondary" className="mt-2">
          Set up and use the Mercury Design Prototype. No prior coding experience
          required!
        </DSText>
      </div>

      {/* Table of Contents */}
      <DSCard className="ds-card" noHover shadow={false} border>
        <div className="ds-card-header">
          <DSText tag="div" size="title-minor" className="ds-card-title">
            Table of Contents
          </DSText>
        </div>
        <nav className="ds-card-content">
          <ol className="ds-guide-toc">
            <li>
              <a href="#one-time-setup">One-Time Setup</a>
            </li>
            <li>
              <a href="#daily-workflow">Daily Workflow</a>
            </li>
            <li>
              <a href="#making-changes">Making Changes</a>
            </li>
            <li>
              <a href="#submitting-your-work">Submitting Your Work</a>
            </li>
            <li>
              <a href="#what-you-can-safely-edit">What You Can Safely Edit</a>
            </li>
            <li>
              <a href="#galleries">Component &amp; Typography Galleries</a>
            </li>
            <li>
              <a href="#common-tasks">Common Tasks</a>
            </li>
            <li>
              <a href="#troubleshooting">Troubleshooting</a>
            </li>
            <li>
              <a href="#glossary">Glossary</a>
            </li>
          </ol>
        </nav>
      </DSCard>

      <Callout>
        <div className="ds-card-header">
          <DSText size="body-default-demi">Migrated from npm to yarn</DSText>
        </div>
        <div className="ds-card-content">
          <DSText size="body-secondary" color="text-secondary">
            This project now uses <strong>yarn</strong> instead of{' '}
            <strong>npm</strong> to match mercury-web. If you had a working setup
            before this change, see{' '}
            <a href="#migrating-from-npm-to-yarn">Migrating from npm to yarn</a> in
            the Troubleshooting section to get back up and running.
          </DSText>
        </div>
      </Callout>

      {/* One-Time Setup */}
      <Section id="one-time-setup" title="One-Time Setup">
        <SubSection title="Step 1: Install Node.js">
          <ol className="ds-guide-list">
            <li>
              <DSText size="body-default">
                Go to{' '}
                <a href="https://nodejs.org" target="_blank" rel="noreferrer">
                  nodejs.org
                </a>
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                Download the <strong>LTS</strong> version (the "Recommended" button)
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                Run the installer and follow the prompts
              </DSText>
            </li>
            <li>
              <DSText size="body-default">Restart your terminal/computer</DSText>
            </li>
          </ol>
        </SubSection>

        <SubSection title="Step 2: Install Git (if you don't have it)">
          <DSText size="body-default-demi">Mac:</DSText>
          <CodeBlock>xcode-select --install</CodeBlock>
          <DSText size="body-default-demi">Windows:</DSText>
          <DSText size="body-default">
            Download from{' '}
            <a
              href="https://git-scm.com/download/win"
              target="_blank"
              rel="noreferrer"
            >
              git-scm.com
            </a>
          </DSText>
        </SubSection>

        <SubSection title="Step 3: Clone the Repository">
          <ol className="ds-guide-list">
            <li>
              <DSText size="body-default">
                Open Terminal (Mac) or Command Prompt (Windows)
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                Navigate to where you want the project:
              </DSText>
              <CodeBlock>cd ~/Documents</CodeBlock>
            </li>
            <li>
              <DSText size="body-default">Clone the repository:</DSText>
              <CodeBlock>
                {`git clone https://github.com/YOUR_ORG/mercury-prototype.git
cd mercury-prototype`}
              </CodeBlock>
            </li>
          </ol>
        </SubSection>

        <SubSection title="Step 4: Install Dependencies">
          <CodeBlock>yarn install</CodeBlock>
          <DSText size="body-secondary" color="text-secondary">
            This only needs to be done once, or when someone adds new dependencies.
          </DSText>
        </SubSection>
      </Section>

      {/* Daily Workflow */}
      <Section id="daily-workflow" title="Daily Workflow">
        <SubSection title="Starting Your Day">
          <ol className="ds-guide-list">
            <li>
              <DSText size="body-default">Open your terminal</DSText>
            </li>
            <li>
              <DSText size="body-default">Navigate to the project folder:</DSText>
              <CodeBlock>cd ~/Documents/mercury-prototype</CodeBlock>
            </li>
            <li>
              <DSText size="body-default">Get the latest changes:</DSText>
              <CodeBlock>git pull</CodeBlock>
            </li>
            <li>
              <DSText size="body-default">Start the development server:</DSText>
              <CodeBlock>yarn dev</CodeBlock>
            </li>
            <li>
              <DSText size="body-default">
                Open{' '}
                <a href="http://localhost:5173" target="_blank" rel="noreferrer">
                  http://localhost:5173
                </a>{' '}
                in your browser
              </DSText>
            </li>
          </ol>
        </SubSection>

        <SubSection title="When You're Done">
          <DSText size="body-default">
            Press <InlineCode>Ctrl+C</InlineCode> in the terminal to stop the server.
          </DSText>
        </SubSection>
      </Section>

      {/* Making Changes */}
      <Section id="making-changes" title="Making Changes">
        <SubSection title="Before Making Changes">
          <DSText size="body-default">Always create a new branch:</DSText>
          <CodeBlock>git checkout -b your-name/description-of-change</CodeBlock>
          <DSText size="body-secondary" color="text-secondary">
            Example:
          </DSText>
          <CodeBlock>git checkout -b sarah/update-button-colors</CodeBlock>
        </SubSection>

        <SubSection title="While Making Changes">
          <ul className="ds-guide-list">
            <li>
              <DSText size="body-default">
                Save files normally (<InlineCode>Cmd+S</InlineCode> or{' '}
                <InlineCode>Ctrl+S</InlineCode>)
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                The browser will automatically refresh
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                If something breaks, you can always undo (
                <InlineCode>Cmd+Z</InlineCode>)
              </DSText>
            </li>
          </ul>
        </SubSection>
      </Section>

      {/* Submitting Your Work */}
      <Section id="submitting-your-work" title="Submitting Your Work">
        <SubSection title="Step 1: Save Your Changes">
          <CodeBlock>
            {`git add .
git commit -m "Brief description of what you changed"`}
          </CodeBlock>
          <DSText size="body-secondary" color="text-secondary">
            Example:
          </DSText>
          <CodeBlock>
            {`git add .
git commit -m "Updated primary button color to purple"`}
          </CodeBlock>
        </SubSection>

        <SubSection title="Step 2: Push to GitHub">
          <CodeBlock>git push origin your-branch-name</CodeBlock>
        </SubSection>

        <SubSection title="Step 3: Create a Pull Request">
          <ol className="ds-guide-list">
            <li>
              <DSText size="body-default">Go to the repository on GitHub</DSText>
            </li>
            <li>
              <DSText size="body-default">
                You'll see a banner asking to create a Pull Request
              </DSText>
            </li>
            <li>
              <DSText size="body-default">Click "Compare &amp; pull request"</DSText>
            </li>
            <li>
              <DSText size="body-default">Add a description of your changes</DSText>
            </li>
            <li>
              <DSText size="body-default">Click "Create pull request"</DSText>
            </li>
          </ol>
        </SubSection>

        <SubSection title="Step 4: Get Your Preview URL">
          <ul className="ds-guide-list">
            <li>
              <DSText size="body-default">
                Vercel will automatically build a preview
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                A comment will appear on your PR with a unique URL
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                Share this URL with teammates for feedback!
              </DSText>
            </li>
          </ul>
        </SubSection>

        <SubSection title="Step 5: After Approval">
          <DSText size="body-default">
            Once approved, click "Merge pull request" and your changes go live!
          </DSText>
        </SubSection>
      </Section>

      {/* What You Can Safely Edit */}
      <Section id="what-you-can-safely-edit" title="What You Can Safely Edit">
        <SubSection title="Safe to Edit">
          <div className="ds-guide-table-wrapper">
            <table className="ds-guide-table">
              <thead>
                <tr>
                  <th>File / Folder</th>
                  <th>What's Inside</th>
                  <th>How to Edit</th>
                </tr>
              </thead>
              <tbody>
                <TableRow
                  cells={[
                    'src/data/*.json',
                    'Mock data (accounts, transactions, users)',
                    'Change values directly',
                  ]}
                />
                <TableRow
                  cells={[
                    'src/components/core/*',
                    'Custom components',
                    'Modify styles, layout',
                  ]}
                />
                <TableRow
                  cells={['src/pages/*', 'Page layouts', 'Rearrange, add sections']}
                />
                <TableRow
                  cells={[
                    'src/index.css',
                    'Design tokens (colors, fonts, spacing)',
                    'Update CSS variables',
                  ]}
                />
              </tbody>
            </table>
          </div>
        </SubSection>

        <SubSection title="Avoid Editing">
          <div className="ds-guide-table-wrapper">
            <table className="ds-guide-table">
              <thead>
                <tr>
                  <th>File / Folder</th>
                  <th>Why</th>
                </tr>
              </thead>
              <tbody>
                <TableRow
                  cells={[
                    'src/components/ui/*',
                    'App-level wrappers (Icon, MercuryProBadge)',
                  ]}
                />
                <TableRow cells={['node_modules/', 'External dependencies']} />
                <TableRow cells={['package.json', 'Project configuration']} />
                <TableRow cells={['Config files at root', 'Build configuration']} />
              </tbody>
            </table>
          </div>
        </SubSection>
      </Section>

      {/* Galleries */}
      <Section id="galleries" title="Component & Typography Galleries">
        <DSText size="body-default">
          The prototype includes interactive galleries where you can view all design
          system elements.
        </DSText>

        <SubSection title="Component Gallery">
          <ol className="ds-guide-list">
            <li>
              <DSText size="body-default">
                Start the dev server (<InlineCode>yarn dev</InlineCode>)
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                Click <strong>Components</strong> in the navigation
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                Or navigate to <a href="/components/list">/components/list</a>
              </DSText>
            </li>
          </ol>
          <DSText size="body-default-demi" className="mt-2">
            What's in the Component Gallery:
          </DSText>
          <ul className="ds-guide-list">
            <li>
              <DSText size="body-default">
                <strong>All Core Components</strong> — Header, AccountCard,
                TransactionRow
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                <strong>All Variants</strong> — Every state and variation of each
                component
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                <strong>Search</strong> — Filter components by name or description
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                <strong>Live Previews</strong> — Interactive previews of each
                component state
              </DSText>
            </li>
          </ul>
        </SubSection>

        <SubSection title="Typography Gallery">
          <ol className="ds-guide-list">
            <li>
              <DSText size="body-default">
                Start the dev server (<InlineCode>yarn dev</InlineCode>)
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                Click <strong>Typography</strong> in the navigation
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                Or navigate to <a href="/typography">/typography</a>
              </DSText>
            </li>
          </ol>
        </SubSection>

        <SubSection title="Using the Galleries for Design Work">
          <DSText size="body-default">The galleries are perfect for:</DSText>
          <ul className="ds-guide-list">
            <li>
              <DSText size="body-default">
                Testing typography and color changes across all elements
              </DSText>
            </li>
            <li>
              <DSText size="body-default">Comparing variants side by side</DSText>
            </li>
            <li>
              <DSText size="body-default">
                Finding components to reuse in your designs
              </DSText>
            </li>
            <li>
              <DSText size="body-default">Learning the design system quickly</DSText>
            </li>
          </ul>
        </SubSection>
      </Section>

      {/* Common Tasks */}
      <Section id="common-tasks" title="Common Tasks">
        <SubSection title="Changing Colors">
          <DSText size="body-default">
            Open <InlineCode>src/index.css</InlineCode> and update the CSS variables:
          </DSText>
          <CodeBlock>
            {`:root {
  --color-primary: #5746af;     /* Change this hex code */
  --color-accent: #00d4aa;       /* Or this one */
}`}
          </CodeBlock>
        </SubSection>

        <SubSection title="Typography">
          <DSText size="body-default">
            This app uses <strong>Arcadia</strong> as its exclusive font family.
            Arcadia is a variable font supporting weights from 100 to 900 without
            separate font files.
          </DSText>
          <DSText size="body-default-demi" className="mt-3">
            Font Families Available:
          </DSText>
          <ul className="ds-guide-list">
            <li>
              <DSText size="body-default">
                <strong>Arcadia</strong> (via <InlineCode>--font-sans</InlineCode>) —
                All body text and UI elements
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                <strong>Arcadia Display</strong> (via{' '}
                <InlineCode>--font-display</InlineCode>) — Headings and display text
              </DSText>
            </li>
          </ul>
        </SubSection>

        <SubSection title="Changing Mock Data">
          <DSText size="body-default-demi">Update Account Balances:</DSText>
          <DSText size="body-default">
            Edit <InlineCode>src/data/accounts.json</InlineCode>:
          </DSText>
          <CodeBlock>
            {`{
  "accounts": [
    {
      "name": "Mercury Checking",
      "balance": 125750.42
    }
  ]
}`}
          </CodeBlock>
          <DSText size="body-default-demi" className="mt-3">
            Add a New Transaction:
          </DSText>
          <DSText size="body-default">
            Edit <InlineCode>src/data/transactions.json</InlineCode>:
          </DSText>
          <CodeBlock>
            {`{
  "id": "txn_new",
  "description": "New Transaction",
  "merchant": "Company Name",
  "amount": -100.00,
  "type": "debit",
  "date": "2024-12-19",
  "category": "Software",
  "status": "completed",
  "accountId": "acc_001"
}`}
          </CodeBlock>
        </SubSection>
      </Section>

      {/* Troubleshooting */}
      <Section id="troubleshooting" title="Troubleshooting">
        <SubSection title="Migrating from npm to yarn">
          <DSText size="body-default" id="migrating-from-npm-to-yarn">
            If you previously had this project working with{' '}
            <InlineCode>npm</InlineCode> and now something is broken:
          </DSText>
          <CodeBlock>
            {`# 1. Delete the old npm artifacts
rm -rf node_modules package-lock.json

# 2. Install dependencies with yarn
yarn install

# 3. Start the dev server
yarn dev`}
          </CodeBlock>
          <DSText size="body-secondary" color="text-secondary">
            Every command you used to run with{' '}
            <InlineCode>npm run {'<name>'}</InlineCode> is now just{' '}
            <InlineCode>yarn {'<name>'}</InlineCode>.
          </DSText>
        </SubSection>

        <SubSection title={'"yarn: command not found"'}>
          <DSText size="body-default">
            Yarn is bundled with Node.js via Corepack. Enable it:
          </DSText>
          <CodeBlock>corepack enable</CodeBlock>
          <DSText size="body-secondary" color="text-secondary">
            If that doesn't work, Node.js may not be installed. Go back to{' '}
            <a href="#one-time-setup">One-Time Setup</a>.
          </DSText>
        </SubSection>

        <SubSection title={'"Cannot find module..."'}>
          <DSText size="body-default">
            Run <InlineCode>yarn install</InlineCode> to reinstall dependencies.
          </DSText>
        </SubSection>

        <SubSection title="The page won't load">
          <ol className="ds-guide-list">
            <li>
              <DSText size="body-default">
                Make sure the dev server is running (
                <InlineCode>yarn dev</InlineCode>)
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                Check the terminal for error messages
              </DSText>
            </li>
            <li>
              <DSText size="body-default">Try refreshing the browser</DSText>
            </li>
          </ol>
        </SubSection>

        <SubSection title="My changes aren't showing">
          <ol className="ds-guide-list">
            <li>
              <DSText size="body-default">Make sure you saved the file</DSText>
            </li>
            <li>
              <DSText size="body-default">
                Check if the terminal shows any errors
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                Try stopping and restarting the server (
                <InlineCode>Ctrl+C</InlineCode>, then{' '}
                <InlineCode>yarn dev</InlineCode>)
              </DSText>
            </li>
          </ol>
        </SubSection>

        <SubSection title="I broke something!">
          <DSText size="body-default">Don't panic! You have options:</DSText>
          <DSText size="body-default-demi" className="mt-2">
            Option 1: Undo in your editor
          </DSText>
          <DSText size="body-default">
            Press <InlineCode>Cmd+Z</InlineCode> (Mac) or{' '}
            <InlineCode>Ctrl+Z</InlineCode> (Windows)
          </DSText>
          <DSText size="body-default-demi" className="mt-2">
            Option 2: Discard all changes
          </DSText>
          <CodeBlock>git checkout .</CodeBlock>
          <DSText size="body-default-demi" className="mt-2">
            Option 3: Start fresh
          </DSText>
          <CodeBlock>
            {`git checkout main
git pull`}
          </CodeBlock>
        </SubSection>

        <SubSection title="Git says there are conflicts">
          <DSText size="body-default">Ask a developer for help, or:</DSText>
          <CodeBlock>
            {`git checkout main
git pull
git checkout -b your-name/new-branch`}
          </CodeBlock>
          <DSText size="body-secondary" color="text-secondary">
            Then start your changes again.
          </DSText>
        </SubSection>
      </Section>

      {/* Need Help */}
      <Callout>
        <div className="ds-card-header">
          <DSText size="body-default-demi">Need Help?</DSText>
        </div>
        <div className="ds-card-content">
          <ul className="ds-guide-list">
            <li>
              <DSText size="body-default">
                <strong>Slack</strong> — Post in #design-eng-help
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                <strong>GitHub Issues</strong> — Create an issue in the repository
              </DSText>
            </li>
            <li>
              <DSText size="body-default">
                <strong>Documentation</strong> — Check this guide first!
              </DSText>
            </li>
          </ul>
        </div>
      </Callout>

      {/* Glossary */}
      <Section id="glossary" title="Glossary">
        <div className="ds-guide-table-wrapper">
          <table className="ds-guide-table">
            <thead>
              <tr>
                <th>Term</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <TableRow
                cells={[
                  'Repository (Repo)',
                  'The project folder containing all code',
                ]}
              />
              <TableRow
                cells={['Branch', 'A separate version of the code for your changes']}
              />
              <TableRow cells={['Commit', 'A saved snapshot of your changes']} />
              <TableRow
                cells={[
                  'Pull Request (PR)',
                  'A request to merge your changes into the main project',
                ]}
              />
              <TableRow
                cells={['Merge', 'Combining your changes with the main project']}
              />
              <TableRow
                cells={[
                  'yarn',
                  'Package manager — installs project dependencies (replaces npm)',
                ]}
              />
            </tbody>
          </table>
        </div>
      </Section>
    </div>
  )
}
