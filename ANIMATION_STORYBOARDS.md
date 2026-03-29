# Animation Storyboards & Visual Design Guide

## 🎬 Storyboard Template

Each formula needs a detailed storyboard showing:
- **Frame Number**: Sequential step
- **Visual**: What to draw
- **Animation**: How it animates
- **Duration**: How long (milliseconds)
- **Narration**: What to explain
- **Interaction**: User controls

---

## STORYBOARD 1: (a+b)² = a² + b² + 2ab

### Frame 1: Introduction (Duration: 2000ms)
```
VISUAL:
- Large square outline (color: border-gray-400)
- Side length labeled: (a+b)
- Dimensions: a=3, b=2, so total=5

ANIMATION:
- Square fades in with scale effect
- Text labels appear

NARRATION:
"We have a square with side length (a+b). 
Let's see what happens when we expand it!"

INTERACTION:
- None (auto-play)
```

### Frame 2: Show First Component - a² (Duration: 1500ms)
```
VISUAL:
- Upper-left section becomes RED
- Label appears: "a² = 9"
- Rest of square becomes light gray

ANIMATION:
- Red section animates with fill effect
- Label animates in from top

NARRATION:
"First, we have a square of side 'a'.
Its area is a² = 3² = 9 square units."

INTERACTION:
- Pause/Play buttons available
```

### Frame 3: Show Second Component - b² (Duration: 1500ms)
```
VISUAL:
- Lower-right section becomes BLUE
- Label appears: "b² = 4"
- Rest becomes light gray

ANIMATION:
- Blue section fills from bottom-right
- Label animates in

NARRATION:
"Next, we have a small square of side 'b'.
Its area is b² = 2² = 4 square units."

INTERACTION:
- Speed control slider appears
```

### Frame 4: Show Rectangle Components - 2ab (Duration: 2000ms)
```
VISUAL:
- Right-side rectangle becomes GREEN
- Bottom-side rectangle becomes GREEN
- Labels appear: "ab=6" for each

ANIMATION:
- Both rectangles pulse, then fill with green
- Arrows point from a to side length, b to other

NARRATION:
"These are two rectangles, each with sides a×b.
Each has area ab = 3×2 = 6 square units.
We have TWO of them, so 2ab = 12."

INTERACTION:
- Show calculation panel on right
```

### Frame 5: Collapse to Formula (Duration: 2000ms)
```
VISUAL:
- All colored sections remain visible
- Large formula appears at bottom: a² + b² + 2ab

ANIMATION:
- Colored sections fade slightly
- Formula text scales up

NARRATION:
"When we add all these parts together:
a² + b² + 2ab = 9 + 4 + 12 = 25"

INTERACTION:
- Show both left and right sides of equation
```

### Frame 6: Verification (Duration: 1500ms)
```
VISUAL:
- Show (3+2)² on left = 25
- Show 9 + 4 + 12 on right = 25
- Checkmark appears

ANIMATION:
- Both sides appear simultaneously
- Numbers pulse
- Green checkmark scales in

NARRATION:
"(3+2)² = 25 ✓

Both methods give us the same answer!"

INTERACTION:
- "Next" button to continue
- "Try Again" button to reset
```

### Frame 7: Interactive Exploration (Duration: Until User Stops)
```
VISUAL:
- Square with all components visible
- Sliders for 'a' and 'b' below visualization
- Real-time calculation on right

ANIMATION:
- Smooth transition of all elements
- Numbers update instantly
- Colors remain consistent

NARRATION:
"Now you can try changing the values!
Drag the sliders to see how the formula changes."

INTERACTION:
- Slider for a: [1-10]
- Slider for b: [1-10]
- All values update in real-time
```

### Frame 8: Real-Life Example (Duration: User-controlled)
```
VISUAL:
- Image of square land plot
- Original: 30m × 30m labeled
- Extended: 5m borders
- Total: 35m × 35m
- Calculation shown: (30+5)² = 900 + 25 + 300 = 1225

ANIMATION:
- Image appears with labels
- Dimension lines scale in
- Calculation builds step by step

NARRATION:
"Real-Life Example: Land Area
A square plot of land is 30m × 30m.
The owner extends it by 5m on each side.
New area = (30+5)² = 1225 m²"

INTERACTION:
- Expandable card
- Can input custom values
```

---

## STORYBOARD 2: (a-b)² = a² + b² - 2ab

### Frame 1: Introduction (Duration: 2000ms)
```
VISUAL:
- Large square (side a)
- Marked with red color

NARRATION:
"Start with a square of side 'a'.
Area = a²"

INTERACTION:
- Auto play
```

### Frame 2: Show Subtraction (Duration: 2000ms)
```
VISUAL:
- Same square, now labeled a
- Red/darker shade
- Arrow shows removing a 'b' border from all sides

NARRATION:
"Now we remove a border of thickness 'b' from this square.
This leaves us with a smaller square of side (a-b)."

INTERACTION:
- Show before/after
```

### Frame 3: Show Removed Sections (Duration: 2000ms)
```
VISUAL:
- Main square (a-b)² in center
- Four corner squares (b²/4 each) in corners
- Two side rectangles (each ab/2) on sides
- All removed parts in lighter color

NARRATION:
"The removed area consists of:
- 4 corner squares: 4 × (b² / 4) = b²
- 2 side rectangles: 2 × ab = 2ab"

INTERACTION:
- Hover to highlight each part
```

### Frame 4: Formula Derivation (Duration: 2000ms)
```
VISUAL:
- Original area: a²
- Removed area: b² + 2ab
- Remaining area: a² - b² - 2ab

Animation: Equation appears step by step

NARRATION:
"Original area - Removed area = New area
a² - (b² + 2ab) 
= a² - b² - 2ab

But wait! This is also equal to (a-b)²"

INTERACTION:
- Highlight matching parts
```

### Frame 5: Interactive Slider (Duration: User-controlled)
```
VISUALIZATION:
- Dynamic square showing (a-b)² with sliders
- Color code: original=red, removed=yellow, remaining=green
- Real-time calculations

INTERACTION:
- Slider for a: [2-10]
- Slider for b: [0-a-1]
- Prevent b ≥ a to maintain visualization
```

---

## STORYBOARD 3: (a+b)(a-b) = a² - b²

### Key Visual Concepts:

```
STEP 1: Show two rectangles
- Rectangle 1: width=(a+b), height=(a-b)
- Rectangle 2: Different arrangement

STEP 2: Rearrange Rectangle 1
- Divide into sections
- Show how it equals a² - b²

STEP 3: Overlay with Rectangle 2
- Show they're identical
- Verify area is same

STEP 4: Animation
- Morph rectangle to show the factorization
- Complete the square visualization
```

### Visual Progression:

**Frame 1-2**: Introduce (a+b) and (a-b) as dimensions
**Frame 3-4**: Calculate area using multiplication
**Frame 5-6**: Show decomposition into a² and -b²
**Frame 7-8**: Interactive verification with sliders
**Frame 9**: Real-world application (photo frames)

---

## 🎨 Design System

### Typography
```
- Headings: Font weight 700, size 24-32px
- Labels: Font weight 600, size 14-18px
- Body: Font weight 400, size 12-16px
- Math formulas: KaTeX renderer, size 18px+
```

### Color Palette
```
Primary Variables:
- a (red): #EF4444 with dark variant #991B1B
- b (blue): #3B82F6 with dark variant #1D4ED8
- ab (green): #10B981 with dark variant #047857
- Coefficients (purple): #A855F7 with dark variant #7C3AED

Neutral:
- Background: #F3F4F6 (light gray)
- Text: #1F2937 (dark gray)
- Border: #D1D5DB (medium gray)
- Highlight: #FEF3C7 (amber)

Status Colors:
- Success: #15803D (dark green)
- Error: #991B1B (dark red)
- Warning: #D97706 (dark amber)
- Info: #0369A1 (dark cyan)
```

### Spacing System
```
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
2xl: 48px
```

### Border Radius
```
sm: 4px (small details)
md: 8px (components)
lg: 12px (cards/sections)
full: 9999px (pills/badges)
```

---

## 🎞️ Animation Principles for All Formulas

### Easing Functions
```
Entrance:
- easeOut: Smooth entrance, quick exit
- cubic-bezier(0.33, 1, 0.68, 1)

Exit:
- easeIn: Slow entrance, quick exit
- cubic-bezier(0.32, 0, 0.67, 0)

Transitions:
- easeInOut: Both smooth
- cubic-bezier(0.42, 0, 0.58, 1)

Natural Movement:
- Spring physics: dampingRatio: 0.8, stiffness: 60
```

### Duration Guidelines
```
Quick reveal/hide: 300-500ms
Component entrance: 500-800ms
Complex transformation: 1000-1500ms
Detailed explanation: 1500-2500ms
Interactive response: 100-300ms
```

### Animation Triggers
```
Auto-play sequence:
1. Introduction (2s)
2. First component (1.5s)
3. Wait for interaction or continue (2s)
4. Collapse/formula (2s)
5. Interactive mode enabled

User Interactions:
- Slider drag: Immediate update
- Button click: 300ms transition
- Hover: 200ms highlight
```

---

## 📊 Canvas Implementation Tips

### SVG for Most Visualizations
```html
<svg viewBox="0 0 400 400" width="400" height="400">
  <!-- Shapes are scalable and smooth -->
  <rect width="100" height="100" fill="#EF4444" />
</svg>
```

### Canvas for Complex Animations
```typescript
// Use Canvas for:
// - Many moving elements
// - Particle systems
// - Real-time calculations
// - Complex transformations
```

### Three.js for 3D
```typescript
// Use Three.js for:
// - 3D cubes, spheres, cylinders
// - Rotating objects
// - Perspective transformations
// - Complex geometric relationships
```

---

## 🔊 Audio & Narration

### Optional Narration Features
```
- Toggleable voice narration
- Background music (optional, soft)
- Sound effects (subtle, non-intrusive)
- Auto-advance based on audio duration

Implementation:
- Audio files in public/audio/
- Web Audio API for playback control
- CC (closed captions) for all audio
```

---

## ♿ Accessibility Considerations

### Vision & Color
```
- Never rely on color alone to convey information
- Use patterns, labels, and text
- High contrast: Min WCAG AA (4.5:1 for text)
- Alternative text for all images
- Support for color-blind users
```

### Motor Control
```
- Large touch targets (min 48x48px)
- Keyboard navigation throughout
- No time-dependent interactions
- Pause/resume all animations
```

### Cognitive
```
- Clear, simple language
- Consistent patterns
- Minimize distractions
- Option to slow down or simplify
```

### Screen Readers
```
- Semantic HTML
- ARIA labels for complex widgets
- Announce step changes
- Describe visual changes in text
```

---

## 📱 Responsive Design Breakpoints

```
Mobile (320px - 640px):
- Stack controls vertically
- Reduce visualization size
- Touch-friendly buttons (48px+)
- Larger text for readability

Tablet (641px - 1024px):
- 2-column layout possible
- Larger visualizations
- Side-by-side panels

Desktop (1025px+):
- Full featured layout
- 3+ columns possible
- Interactive sidebars
```

---

## 🧪 Testing the Animations

### What to Test
```
1. Animation Timing
   - Verify each frame duration matches storyboard
   - Check easing functions look smooth
   - Ensure no stuttering or jank

2. Interaction Response
   - Slider drag updates values instantly
   - Button clicks trigger correct animations
   - No delayed responses

3. Accessibility
   - All animations can be paused
   - All content readable without animation
   - Keyboard navigation works

4. Cross-Browser Compatibility
   - Chrome, Firefox, Safari, Edge
   - Mobile browsers
   - Different animation backends
```

---

## 📦 Exporting Assets

### Before Launch
```
- Export all SVG icons as optimized files
- Create 1x and 2x resolution versions
- Generate dark mode variants
- Create loading states
- Prepare fallback images
```

