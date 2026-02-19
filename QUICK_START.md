# Chat Panel Responsive - Quick Start Guide

## What Changed?

The chat side panel now behaves differently based on your screen size:

- **≥ 1440px (14" MacBook Pro or larger)**: Panel is a sidebar that pushes content left
- **< 1440px**: Panel is an overlay (same as before)

## How to Test

### 1. Start the dev server

```bash
npm run dev
```

The server is running at: http://localhost:5174/

### 2. Open the chat panel

1. Go to http://localhost:5174/home
2. Click the "Ask anything..." input at the bottom
3. Type: **"How is my cashflow this quarter"**
4. Press Enter

### 3. Test on large screen (≥ 1440px)

**Set your browser window to 1440px or wider**

You should see:

- ✅ Panel slides in from the right as a fixed sidebar
- ✅ Main content area shrinks to make room for panel
- ✅ Panel has no rounded corners (flush with edges)
- ✅ Panel has a left border
- ✅ You can resize the panel by dragging its left edge
- ✅ Content adjusts as you resize

### 4. Test on small screen (< 1440px)

**Resize your browser window to less than 1440px**

You should see:

- ✅ Panel appears as a floating overlay
- ✅ Panel has rounded corners and shadow
- ✅ Content stays full width behind the panel
- ✅ Panel is inset from the edges

### 5. Test responsive transitions

**With the panel open, resize your browser window**

- Drag window from 1600px → 1200px: Panel transitions from sidebar to overlay
- Drag window from 1200px → 1600px: Panel transitions from overlay to sidebar

## All Features Still Work

- ✅ Resize panel (drag left edge)
- ✅ Full screen toggle (expand button in header)
- ✅ Close panel (X button or Escape key)
- ✅ Multiple panel types (cashflow, recurring, burnrate)
- ✅ Keyboard shortcuts (Cmd+K to open command palette)

## Documentation

- **CHAT_PANEL_RESPONSIVE.md** - Feature overview and how it works
- **IMPLEMENTATION_SUMMARY.md** - Technical details for developers
- **TEST_CHECKLIST.md** - Comprehensive testing checklist

## Questions?

The implementation maintains 100% backward compatibility. All existing functionality works exactly as before on small screens, with enhanced behavior on large screens.
