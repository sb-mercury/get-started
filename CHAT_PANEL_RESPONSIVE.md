# Chat Panel Responsive Implementation

## Summary

The chat side panel now behaves differently based on screen size:

- **Large screens (≥ 1440px)**: Panel acts as a sidebar, pushing content to the left
- **Small screens (< 1440px)**: Panel remains as an overlay (existing behavior)

## Changes Made

### 1. ActionToolbar.tsx

- Added window width tracking with `LARGE_SCREEN_BREAKPOINT = 1440` (14-inch MacBook Pro size)
- Added `isLargeScreen` boolean to determine behavior
- Updated body classes:
  - `ds-panel-open-side` when panel is open in sidebar mode on large screens
  - CSS variable `--chat-panel-width` set dynamically for content adjustment
- Modified panel className logic to apply `ds-chat-panel-as-sidebar` on large screens
- Updated panel positioning based on screen size

### 2. components.css

- Added `.ds-chat-panel-as-sidebar` styles for large screen panel mode:
  - Full height (no rounded corners)
  - Border on left side
  - No shadow
  - Lower z-index (100 vs 300) since it's not an overlay
  - Custom padding (32px horizontal)
  
- Added animations for sidebar mode:
  - `panelSidebarSlideIn` - slides from right
  - `panelSidebarSlideOut` - slides to right on close
  - Respects prefers-reduced-motion setting
  
- Added content adjustment styles:
  - `body.ds-panel-open-side` applies right margin to main content
  - Margin equals panel width (dynamic via CSS variable)
  - Smooth transition (disabled during resize)
  
- Added action toolbar adjustments:
  - `.ds-action-container` adjusts right position when panel open
  - Smooth transition (disabled during resize)
  
- Added demo FAB hiding:
  - FAB hidden when panel is open in sidebar mode
  - Prevents overlap with panel content

## How It Works

### Large Screens (≥ 1440px)

1. When chat panel opens, it appears as a fixed sidebar on the right
2. Main content area gets a right margin equal to panel width
3. Content is pushed left, similar to how left sidebar works
4. Panel can be resized, and content adjusts accordingly
5. Full screen mode still available via expand button

### Small Screens (< 1440px)

1. Panel appears as floating overlay (existing behavior)
2. Content remains full width beneath overlay
3. Panel has rounded corners and shadow
4. All existing functionality preserved

## Testing Instructions

1. **Start dev server**: `npm run dev`
2. **Navigate to**: http://localhost:5174/home
3. **Open chat panel**: 
   - Click "Ask anything..." input
   - Type "How is my cashflow this quarter"
   - Press Enter

### Large Screen Test (≥ 1440px)

- Set browser window to 1440px or wider
- Open panel → Should appear as sidebar
- Content should push left
- Resize panel → Content should adjust smoothly
- Click expand button → Should go full screen

### Small Screen Test (< 1440px)

- Set browser window to less than 1440px
- Open panel → Should appear as overlay with rounded corners
- Content should remain behind panel
- Resize panel → Panel stays as overlay
- All existing behavior should work

## Edge Cases Handled

- Window resize while panel is open → Behavior updates automatically
- Resizing panel → Content adjusts in real-time on large screens
- Transitions disabled during drag for performance
- Reduced motion preferences respected
