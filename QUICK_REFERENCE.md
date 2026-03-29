# Quick Reference Guide - Implementation Checklist

## 🚀 First-Time Setup (Do This Once)

```bash
# Clone/navigate to project
cd /workspaces/Maths-Visuals

# Install Next.js
npx create-next-app@latest . --typescript --tailwind --app --src

# Install dependencies
npm install framer-motion three.js @react-three/fiber math.js katex react-katex zustand

# Dev tools
npm install -D @types/three tailwindcss-animate prettier

# Start development
npm run dev
```

**Access**: http://localhost:3000

---

## 📋 Phase 1 Implementation Tasks

### Week 1: Foundation
- [ ] Create folder structure
- [ ] Setup Tailwind configuration
- [ ] Create base layout components (Header, Sidebar, Footer)
- [ ] Create Slider component
- [ ] Create PlayButton component

### Week 2: Core Visualization Engine
- [ ] Build BaseVisualization wrapper component
- [ ] Create SVG canvas setup
- [ ] Implement Framer Motion integration
- [ ] Create animation controller hook (useAnimation)
- [ ] Create calculation utilities (algebra.ts)

### Week 3: First Formula (a+b)²
- [ ] Build SquareOfSum component
- [ ] Create SVG visualization (4-part square)
- [ ] Add Framer Motion animations
- [ ] Implement interactive sliders
- [ ] Add real-life examples panel
- [ ] Create calculation display

### Week 4: Second Formula & Polish
- [ ] Build SquareOfDifference component
- [ ] Build DifferenceOfSquares component
- [ ] Add formula descriptions
- [ ] Create home/dashboard page
- [ ] Responsive design fixes
- [ ] Performance optimization

---

## 🎨 Key Component Templates

### Visualization Component Template
```typescript
'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'

export const FormulaName: React.FC = () => {
  const [a, setA] = useState(3)
  const [b, setB] = useState(2)

  return (
    <BaseVisualization
      title="Formula Title"
      formula="formula in LaTeX"
    >
      {/* Sliders */}
      <div className="grid grid-cols-2 gap-4 max-w-md">
        <Slider label="a" value={a} min={1} max={10} onChange={setA} />
        <Slider label="b" value={b} min={1} max={10} onChange={setB} />
      </div>

      {/* Visualization */}
      <svg width="400" height="400" viewBox="0 0 400 400">
        {/* SVG elements with motion animations */}
      </svg>

      {/* Results */}
      <div className="bg-blue-50 p-4 rounded">
        Results go here
      </div>
    </BaseVisualization>
  )
}
```

### Animation Hook Usage
```typescript
const animation = useAnimation(steps)

// In render:
{animation.isPlaying && <LoadingSpinner />}

// Button callbacks:
<button onClick={animation.play}>Play</button>
<button onClick={animation.pause}>Pause</button>
<button onClick={animation.reset}>Reset</button>
<button onClick={animation.nextStep}>Next</button>
```

### Framer Motion Pattern
```typescript
<motion.rect
  x={x}
  y={y}
  width={width}
  height={height}
  fill={color}
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.5, delay: 0.2 }}
/>
```

---

## 🎨 Color Quick Reference

```typescript
// When coloring elements
const colors = {
  a: '#EF4444',           // Red for a²
  b: '#3B82F6',           // Blue for b²
  ab: '#10B981',          // Green for ab
  coef: '#A855F7',        // Purple for coefficients
  bg: '#F3F4F6',          // Light gray background
  text: '#1F2937',        // Dark text
}
```

---

## 📐 Math Calculation Examples

```typescript
// Algebra
squareOfSum(3, 2)
// Returns: { left: 25, right: 25, components: { a²: 9, b²: 4, 2ab: 12 } }

squareOfDifference(5, 2)
// Returns: { left: 9, right: 9, components: { a²: 25, b²: 4, 2ab: -20 } }

differenceOfSquares(5, 3)
// Returns: { left: 16, right: 16, components: { sum: 8, diff: 2 } }
```

---

## 🎬 Animation Timing Cheatsheet

```
Quick (recognition): 300-500ms
Standard (learning): 800ms-1.5s
Detailed (explanation): 1.5-3s

Example:
  Step 1: Introduction (2s) - easeOut
  Step 2: Expand (1.5s) - easeInOut
  Step 3: Formula (1s) - easeOut
  Step 4: Interactive (until user stops)
```

---

## 📱 Responsive Breakpoints

```typescript
// Tailwind classes to use:
sm: 640px   // md:grid-cols-2
md: 768px   // md:text-lg
lg: 1024px  // lg:grid-cols-3
xl: 1280px  // xl:flex-row

// Example:
<div className="grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
  {/* Responsive grid */}
</div>
```

---

## 🧪 Testing Checklist

- [ ] Sliders update values 0-1000ms response time
- [ ] Formula calculations always correct
- [ ] Animations smooth at 60fps
- [ ] Mobile: Touch events work
- [ ] Mobile: Text readable (min 16px)
- [ ] Accessibility: Keyboard navigation
- [ ] Accessibility: High contrast
- [ ] Performance: Initial load < 3s
- [ ] Performance: Slider interactions smooth

---

## 🐛 Common Issues & Fixes

### Issue: Animations Jittery
**Solution**: Use transform instead of position changes
```typescript
// ✗ Bad
animate={{ left: 100 }}

// ✓ Good
animate={{ x: 100 }}
```

### Issue: SVG Scaling Issues
**Solution**: Use viewBox for responsive scaling
```typescript
<svg viewBox="0 0 400 400" width="100%" height="auto" />
```

### Issue: Slider Not Updating
**Solution**: Verify onChange callback is connected
```typescript
<Slider value={a} onChange={setA} /> {/* Not onChange={(v) => setA} */}
```

### Issue: Formula Not Rendering
**Solution**: Import and wrap in KaTeX
```typescript
import { InlineMath } from 'react-katex'

<InlineMath math="a^2 + b^2 = c^2" />
```

---

## 🚀 Deployment Checklist

Before pushing to production:

- [ ] All formulas tested on mobile
- [ ] Dark mode tested
- [ ] Keyboard navigation works
- [ ] Screen reader tested
- [ ] Performance optimized (Lighthouse > 80)
- [ ] Images compressed and optimized
- [ ] Environment variables set
- [ ] Analytics configured (optional)
- [ ] 404 page created
- [ ] Error boundaries added

**Deployment Command**:
```bash
npm run build
# Test build
npm start

# Deploy to Vercel (if using)
# npm install -g vercel
# vercel
```

---

## 📊 File Structure Recap

When adding a new formula:

```
1. Create Component:
   src/components/Visualizations/AlgebraVisualizations/FormulaName.tsx

2. Add Calculation:
   src/lib/calculations/algebra.ts (add export)

3. Create Types:
   src/types/formula.ts (if new category needed)

4. Add to Page:
   src/app/learn/algebra/formula-name/page.tsx

5. Update Routes:
   Update navigation with new route
```

---

## 🎓 Learning Resources

**Quick Demos to Study**:
- Framer Motion: `npx create-next-app --example framer-motion`
- Math.js: Look at math.js.org example notebooks
- Three.js: View three.js.org examples

**Practice Exercises**:
1. Create a simple Slider component from scratch
2. Build an SVG square that animates
3. Implement a formula calculation function
4. Combine all three into one component

---

## 💡 Pro Tips

1. **Always test on mobile** - Use DevTools device emulation
2. **Use CSS variables** for consistent spacing
3. **Create reusable hooks** for animation patterns
4. **Test animations** at 2x speed to catch issues
5. **Use React DevTools** to debug state changes
6. **Keep components small** - Single responsibility
7. **Comment complex math** - Future you will thank you
8. **Use TypeScript strictly** - Catch bugs early

---

## 🔗 Useful Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run lint             # Check code quality

# Debugging
npm run build --debug    # Build with source maps
node --inspect           # Debug with Inspector

# Database (if needed future)
npx prisma studio       # View database GUI
npx prisma migrate dev  # Run migrations

# Git
git status               # Check changes
git log --oneline        # View commit history
git diff file.ts         # See what changed
```

---

## 📞 Quick Help

### Where to find things?
- **Components**: src/components/
- **Math logic**: src/lib/calculations/
- **Styling**: tailwind.config.ts
- **Routes**: src/app/
- **Types**: src/types/

### How to add...?
- **New formula**: Copy SquareOfSum.tsx, modify math logic
- **New animation**: Create in ANIMATION_STORYBOARDS.md first
- **New page**: Create in src/app/ following Next.js conventions
- **New utility**: Add to src/lib/utils/

### Common imports:
```typescript
import { motion } from 'framer-motion'          // Animations
import { Slider } from '@/components/Controls/Slider' // Controls
import { InlineMath } from 'react-katex'       // Formulas
import { useAnimation } from '@/hooks/useAnimation' // Animation hook
```

---

**Last Updated**: March 28, 2026
**Current Phase**: 1 (MVP)
**Focus**: (a+b)² = a² + b² + 2ab Implementation
