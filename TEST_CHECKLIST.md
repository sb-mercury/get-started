# Chat Panel Responsive Behavior Test Checklist

## Setup

1. Start dev server: `npm run dev`
2. Open browser to http://localhost:5174/home
3. Open browser dev tools to adjust viewport size

---

## Test 1: Large Screen Behavior (≥ 1440px)

### Initial State

- [x] Set browser width to 1440px or larger
- [x] Verify page loads correctly

### Open Panel

- [ ] Click "Ask anything..." input
- [ ] Type "How is my cashflow this quarter"
- [ ] Press Enter
- [ ] **Expected**: Panel slides in from right as a sidebar
- [ ] **Expected**: Content area shrinks to accommodate panel
- [ ] **Expected**: Panel has no rounded corners
- [ ] **Expected**: Panel has left border
- [ ] **Expected**: Panel has no shadow
- [ ] **Expected**: Transition is smooth
- [ ] **Expected**: Action toolbar (bottom input) adjusts position
- [ ] **Expected**: Demo settings FAB (if visible) is hidden

### Resize Panel

- [ ] Hover over left edge of panel
- [ ] **Expected**: Cursor changes to resize cursor
- [ ] Click and drag left (to make panel wider)
- [ ] **Expected**: Panel width increases
- [ ] **Expected**: Content area adjusts in real-time
- [ ] **Expected**: Smooth resize without jumps
- [ ] Drag right (to make panel narrower)
- [ ] **Expected**: Panel width decreases (minimum 300px)
- [ ] **Expected**: Content area adjusts

### Toggle Full Screen

- [ ] Click expand button in panel header
- [ ] **Expected**: Panel expands to full width (minus sidebar)
- [ ] **Expected**: Smooth animation
- [ ] Click minimize button
- [ ] **Expected**: Panel returns to previous width
- [ ] **Expected**: Content area reappears

### Close Panel

- [ ] Click X button or press Escape
- [ ] **Expected**: Panel slides out to right
- [ ] **Expected**: Content area expands to full width
- [ ] **Expected**: Smooth transition

---

## Test 2: Small Screen Behavior (< 1440px)

### Initial State

- [x] Set browser width to less than 1440px (e.g., 1200px)
- [x] Verify page loads correctly

### Open Panel

- [ ] Click "Ask anything..." input
- [ ] Type "How is my cashflow this quarter"
- [ ] Press Enter
- [ ] **Expected**: Panel appears as floating overlay
- [ ] **Expected**: Panel has rounded corners (12px radius)
- [ ] **Expected**: Panel has shadow
- [ ] **Expected**: Panel is inset 16px from edges
- [ ] **Expected**: Content area stays full width (behind panel)
- [ ] **Expected**: Transition is smooth

### Resize Panel

- [ ] Hover over left edge of panel
- [ ] Click and drag to resize
- [ ] **Expected**: Panel width changes
- [ ] **Expected**: Panel remains as overlay (doesn't push content)
- [ ] **Expected**: Panel maintains rounded corners and shadow

### Toggle Full Screen

- [ ] Click expand button
- [ ] **Expected**: Panel expands to full width (minus sidebar)
- [ ] **Expected**: Rounded corners disappear
- [ ] Click minimize button
- [ ] **Expected**: Panel returns to overlay mode

### Close Panel

- [ ] Click X button or press Escape
- [ ] **Expected**: Panel slides out
- [ ] **Expected**: Content remains unchanged

---

## Test 3: Responsive Transitions

### Resize Window While Panel Open (Large → Small)

- [ ] Set browser width to 1600px
- [ ] Open chat panel
- [ ] **Expected**: Panel in sidebar mode
- [ ] Resize browser to 1200px
- [ ] **Expected**: Panel transitions to overlay mode
- [ ] **Expected**: Content expands to full width
- [ ] **Expected**: Panel gets rounded corners and shadow

### Resize Window While Panel Open (Small → Large)

- [ ] Set browser width to 1200px
- [ ] Open chat panel
- [ ] **Expected**: Panel in overlay mode
- [ ] Resize browser to 1600px
- [ ] **Expected**: Panel transitions to sidebar mode
- [ ] **Expected**: Content shrinks to accommodate panel
- [ ] **Expected**: Panel loses rounded corners and shadow

---

## Test 4: Edge Cases

### Resize to Minimum Width

- [ ] Open panel on large screen
- [ ] Drag resize handle all the way right
- [ ] **Expected**: Panel stops at 300px minimum width
- [ ] **Expected**: Content doesn't overlap panel

### Resize Near Full Screen Threshold

- [ ] Open panel on large screen
- [ ] Drag resize handle left until panel is ~60% of viewport
- [ ] **Expected**: Panel snaps to full screen when released
- [ ] **Expected**: Smooth snap animation

### Multiple Open/Close Cycles

- [ ] Open and close panel 3 times
- [ ] **Expected**: No visual glitches
- [ ] **Expected**: Consistent animation each time
- [ ] **Expected**: Content adjusts correctly each time

### Reduced Motion

- [ ] Enable reduced motion in OS accessibility settings
- [ ] Open panel
- [ ] **Expected**: Fade animation only (no slide/scale)
- [ ] Close panel
- [ ] **Expected**: Fade animation only

---

## Visual Inspection

### Panel in Sidebar Mode (Large Screen)

- [ ] Panel is flush with right edge (no gap)
- [ ] Panel is full height
- [ ] Panel has visible left border
- [ ] Content area has clean edge against panel
- [ ] No visual gaps or overlaps

### Panel in Overlay Mode (Small Screen)

- [ ] Panel is inset 16px from edges
- [ ] Panel has rounded corners (visible at all 4 corners)
- [ ] Panel has subtle shadow
- [ ] Content visible behind panel

### During Resize

- [ ] No flickering or jumping
- [ ] Resize handle visible and responsive
- [ ] Cursor indicates resizable area
- [ ] No layout shifts

---

## Browser Compatibility

Test in:

- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (if on Mac)

---

## Performance

- [ ] No lag during resize
- [ ] Smooth animations (60fps)
- [ ] No console errors
- [ ] No memory leaks (open/close 10+ times)
