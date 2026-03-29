# Formula Database & Visualization Strategy

## PHASE 1: ALGEBRA FORMULAS (MVP Priority)

### Category: Algebraic Identities

| # | Formula | Visual Strategy | Animation Steps | Real-Life Example | Difficulty |
|---|---------|-----------------|-----------------|------------------|------------|
| 1 | **(a+b)² = a² + b² + 2ab** | Square divided into 4 sections | Expand → Color code → Rearrange | Land area with extended boundary | Easy |
| 2 | **(a-b)² = a² + b² - 2ab** | Square with reduced area | Contract → Show subtraction → Result | Remaining area after border cut | Easy |
| 3 | **(a+b)(a-b) = a² - b²** | Rectangle transformation | Combine → Simplify → Factor | Picture frame dimensions | Easy |
| 4 | **(a+b)³ = a³ + 3a²b + 3ab² + b³** | Cube decomposition | Stack cubes → Arrange → Formula | Water in cube-shaped tank | Medium |
| 5 | **a² - b² = (a+b)(a-b)** | Factor visualization | Show product → Expand → Factor back | Field perimeter changes | Easy |
| 6 | **a³ + b³ = (a+b)(a² - ab + b²)** | Cubic expansion | Layer cubes → Show formula | Combine liquid volumes | Medium |

### Category: Linear Equations

| # | Formula | Visual Strategy | Animation Steps | Real-Life Example | Difficulty |
|---|---------|-----------------|-----------------|------------------|------------|
| 1 | **y = mx + c** | Interactive graph with animated line | Change m → Change c → See effect | Temperature increase over time | Easy |
| 2 | **Point-Slope Form** | Line through point with slope | Place point → Draw slope → Equation | Speed starting at specific time | Medium |
| 3 | **Two-Point Line Form** | Connect two points to form line | Mark points → Draw line → Get equation | Distance between two cities | Medium |
| 4 | **Slope Concept: m = Δy/Δx** | Rise over run visualization | Show rise → Show run → Calculate | Hill climbing steepness | Easy |

### Category: Quadratic Expressions

| # | Formula | Visual Strategy | Animation Steps | Real-Life Example | Difficulty |
|---|---------|-----------------|-----------------|------------------|------------|
| 1 | **ax² + bx + c** | Parabola with coefficient changes | Change a → Shape transforms | Projectile motion of ball | Medium |
| 2 | **Vertex Form: a(x-h)² + k** | Show vertex movement | Change h → Shift h → Change k → Shift k | Peak of arch or bridge | Medium |
| 3 | **Quadratic Formula: x = (-b±√(b²-4ac))/2a** | Roots visualization | Show discriminant → Calculate roots → Mark on graph | Rocket launch and landing time | Hard |

---

## PHASE 2: GEOMETRY FORMULAS

### Category: 2D Shapes

| Formula | Visual Strategy | Animation Priority |
|---------|-----------------|------------------|
| **Circle Area: πr² = πr·r** | Pin circle, unfold into rectangle | HIGH |
| **Triangle Area: ½bh** | Two triangles → Parallelogram → Extract one | HIGH |
| **Rectangle Area: l × w** | Basic grid multiplication | MEDIUM |
| **Trapezoid Area: ½(b₁+b₂)h** | Two trapezoids form parallelogram | MEDIUM |
| **Polygon Perimeter** | Sum all sides with animated tracing | MEDIUM |
| **Sector Area: (θ/360)πr²** | Animate sector rotation | LOW |

### Category: 3D Shapes (Three.js)

| Formula | Visualization | Interaction |
|---------|----------------|-------------|
| **Cube Volume: a³** | Rotating 3D cube with unit cubes inside | Drag to change size |
| **Sphere Volume: ⁴⁄₃πr³** | Sphere with water filling animation | Slider to change radius |
| **Cylinder Volume: πr²h** | Cylinder with cross-sections | Change height and radius |
| **Cone Volume: ⅓πr²h** | Cone filling from sphere volume | Show 3:1 relationship |

---

## Animation Techniques by Type

### Technique 1: **Shape Morphing**
```
Used for: (a+b)² = a² + b² + 2ab, circle area
Tools: Framer Motion + SVG path animations
```

### Technique 2: **Color Coding & Highlighting**
```
Used for: All algebraic identities
Tools: CSS animations, SVG fills
Colors:
- a² = Red (#EF4444)
- b² = Blue (#3B82F6)
- ab = Green (#10B981)
- Constants = Purple (#A855F7)
```

### Technique 3: **Particle Assembly**
```
Used for: Geometric decomposition
Tools: Canvas API with particle system
Shows how smaller pieces build to larger shape
```

### Technique 4: **Graph Plotting**
```
Used for: Linear equations, parabolas
Tools: Plotly.js or custom Canvas
Interactive points, drag to show changes
```

### Technique 5: **3D Rotation**
```
Used for: Cube, sphere, cylinder
Tools: Three.js WebGL
Rotate to see all dimensions
```

### Technique 6: **Timeline Scrubbing**
```
Used for: Multi-step derivations
Tools: Framer Motion with scroll/slider
User controls which step to see
```

---

## Real-Life Example Template

Each formula should have 3-4 real-life examples:

### Example Structure:
```
📍 CONTEXT
- Where this is used in real world
- Age-appropriate scenario

🎯 SCENARIO
- Specific problem setup
- Visual representation
- Numbers used

📊 CALCULATION
- Show formula application
- Step-by-step calculation
- Final answer with units

✅ VERIFICATION
- Does the answer make sense?
- Alternative methods
```

### Example: (a+b)² for Land Area
```
📍 CONTEXT
Parents buying a square plot of land and extending it

🎯 SCENARIO
Original plot: 30m × 30m
Extension: 5m on each side
Final plot size: (30+5)² = 35²

📊 CALCULATION
(a+b)² = a² + b² + 2ab
(30+5)² = 30² + 5² + 2(30)(5)
= 900 + 25 + 300
= 1225 m²

✅ VERIFICATION
Direct: 35 × 35 = 1225 m² ✓
```

---

## Component Architecture for Visualizations

### Base Visualization Component
```
<Visualization>
  ├── Controls (Sliders, Buttons, Speed)
  ├── Canvas/Display Area
  │   ├── 2D Canvas (SVG/Canvas)
  │   └── 3D Canvas (Three.js)
  ├── Formula Display (KaTeX)
  ├── Real-Life Example
  └── Step Indicator
```

### Data Flow
```
User Input (Slider)
↓
State Update (Zustand)
↓
Calculate Values (Math.js)
↓
Generate Animation Timeline (Framer Motion)
↓
Render Canvas Updates
↓
Display Results
```

---

## Color Scheme for Consistency

```
Primary Mathematics Colors:
- Variables (a, b): Red variants (#EF4444, #DC2626)
- Coefficients (2, 3): Blue variants (#3B82F6, #1D4ED8)
- Results (sum, product): Green variants (#10B981, #047857)
- Operations: Purple (#A855F7)
- Background: Light (#F3F4F6)
- Highlight/Active: Amber (#F59E0B)

High Contrast for Accessibility:
- Text: #1F2937 (dark gray) on light backgrounds
- Links: #0369A1 (dark blue)
- Success: #15803D (dark green)
- Error: #991B1B (dark red)
```

---

## Animation Timing Guidelines

```
Quick Recognition: 0.3s - 0.5s
Casual Learning: 0.5s - 1.5s
Detailed Explanation: 1.5s - 3s
Interactive Pause: User-controlled

Easing Functions:
- Entrance: easeOut
- Exit: easeIn
- Transitions: easeInOut
- Natural motion: spring()
```

---

## Priority Implementation Order (MVP First 6 Weeks)

**Week 1-2: Foundation**
- [ ] Next.js + Tailwind setup
- [ ] Component structure
- [ ] Basic slider component
- [ ] Formula rendering (KaTeX)

**Week 2-3: First Formula**
- [ ] (a+b)² visualization
- [ ] SVG-based square animation
- [ ] Interactive sliders
- [ ] Real-life example panel

**Week 3-4: Variations**
- [ ] (a-b)² formula
- [ ] (a+b)(a-b) formula
- [ ] Reusable animation engine

**Week 4-5: Enhancement**
- [ ] Multiple real-life examples per formula
- [ ] Quiz/practice mode
- [ ] Speed controls
- [ ] Responsive design

**Week 5-6: Polish & Deploy**
- [ ] Performance optimization
- [ ] Mobile testing
- [ ] Accessibility (a11y)
- [ ] Deployment (Vercel)

---
