# Technical Setup & Implementation Guide

## 🚀 Quick Start Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager
- Git (already installed)

### Step 1: Initialize Next.js Project

```bash
cd /workspaces/Maths-Visuals
npx create-next-app@latest . --typescript --tailwind --eslint --app
```

Choose these options:
- TypeScript: Yes ✓
- ESLint: Yes ✓
- Tailwind CSS: Yes ✓
- App Router: Yes ✓
- src/ directory: Yes ✓

### Step 2: Install Required Dependencies

```bash
# Animation & Graphics
npm install framer-motion three.js @react-three/fiber @react-three/drei

# Math & Visualization
npm install math.js katex react-katex plotly.js-dist-min chart.js react-chartjs-2

# UI & Utilities
npm install zustand clsx class-variance-authority
npm install -D tailwindcss-animate

# Development Tools
npm install -D @types/three @types/math.js prettier eslint-config-prettier

# Testing (optional for MVP)
npm install -D jest @testing-library/react @testing-library/jest-dom
```

### Step 3: Configure Tailwind CSS

Update `tailwind.config.ts`:

```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      animation: {
        'slide-in': 'slideIn 0.3s ease-out',
        'fade-in': 'fadeIn 0.3s ease-out',
        'scale-up': 'scaleUp 0.4s ease-out',
      },
      keyframes: {
        slideIn: {
          from: { transform: 'translateX(-100%)', opacity: '0' },
          to: { transform: 'translateX(0)', opacity: '1' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        scaleUp: {
          from: { transform: 'scale(0.9)', opacity: '0' },
          to: { transform: 'scale(1)', opacity: '1' },
        },
      },
      colors: {
        math: {
          red: '#EF4444',
          blue: '#3B82F6',
          green: '#10B981',
          purple: '#A855F7',
          amber: '#F59E0B',
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
export default config
```

### Step 4: Setup Project Structure

```bash
# Create folders
mkdir -p src/components/Visualizations/AlgebraVisualizations
mkdir -p src/components/Canvas
mkdir -p src/components/Controls
mkdir -p src/components/Layout
mkdir -p src/components/UI
mkdir -p src/lib/animations
mkdir -p src/lib/calculations
mkdir -p src/lib/utils
mkdir -p src/lib/constants
mkdir -p src/hooks
mkdir -p src/state
mkdir -p src/types
mkdir -p public/images
```

---

## 📝 Core Component Examples

### 1. Slider Control Component

```typescript
// src/components/Controls/Slider.tsx
'use client'

import React from 'react'

interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  color?: 'red' | 'blue' | 'green'
}

export const Slider: React.FC<SliderProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  color = 'blue',
}) => {
  const colorClass = {
    red: 'accent-math-red',
    blue: 'accent-math-blue',
    green: 'accent-math-green',
  }[color]

  return (
    <div className="w-full space-y-2">
      <div className="flex justify-between">
        <label className="text-sm font-semibold text-gray-700">{label}</label>
        <span className="text-lg font-bold text-math-blue">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer ${colorClass}`}
      />
      <div className="flex justify-between text-xs text-gray-500">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  )
}
```

### 2. Animation Controller Hook

```typescript
// src/hooks/useAnimation.ts
'use client'

import { useState, useCallback } from 'react'

interface AnimationStep {
  duration: number
  onStep: () => void
}

export const useAnimation = (steps: AnimationStep[]) => {
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)

  const play = useCallback(() => {
    setIsPlaying(true)
  }, [])

  const pause = useCallback(() => {
    setIsPlaying(false)
  }, [])

  const reset = useCallback(() => {
    setCurrentStep(0)
    setIsPlaying(false)
  }, [])

  const nextStep = useCallback(() => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1)
    }
  }, [currentStep, steps.length])

  const prevStep = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1)
    }
  }, [currentStep])

  return {
    currentStep,
    isPlaying,
    speed,
    play,
    pause,
    reset,
    nextStep,
    prevStep,
    setSpeed,
    totalSteps: steps.length,
  }
}
```

### 3. Formula Data Types

```typescript
// src/types/formula.ts
export interface Formula {
  id: string
  name: string
  latex: string
  category: 'algebra' | 'geometry' | 'trigonometry' | 'statistics'
  difficulty: 'easy' | 'medium' | 'hard'
  description: string
  steps: AnimationStep[]
  realLifeExamples: RealLifeExample[]
}

export interface AnimationStep {
  id: string
  title: string
  duration: number
  description: string
  visualCode: string
  calculation?: string
}

export interface RealLifeExample {
  title: string
  context: string
  scenario: string
  calculation: string
  answer: string
  unit: string
}

export interface VisualizationProps {
  formula: Formula
  currentStep: number
  isPlaying: boolean
  speed: number
}
```

### 4. Base Visualization Component

```typescript
// src/components/Visualizations/BaseVisualization.tsx
'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Slider } from '@/components/Controls/Slider'
import { useAnimation } from '@/hooks/useAnimation'

interface BaseVisualizationProps {
  children: React.ReactNode
  title: string
  formula: string
  onParameterChange?: (params: Record<string, number>) => void
}

export const BaseVisualization: React.FC<BaseVisualizationProps> = ({
  children,
  title,
  formula,
}) => {
  const animation = useAnimation([])

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-gray-800">{title}</h1>
        <div className="text-xl text-gray-600 p-4 bg-blue-50 rounded">
          <code>{formula}</code>
        </div>
      </div>

      {/* Main Canvas */}
      <div className="bg-gray-100 rounded-lg p-8 min-h-96 flex items-center justify-center">
        {children}
      </div>

      {/* Controls */}
      <div className="space-y-4 bg-gray-50 p-4 rounded-lg">
        <div className="flex gap-4">
          <button
            onClick={animation.play}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            ▶ Play
          </button>
          <button
            onClick={animation.pause}
            className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
          >
            ⏸ Pause
          </button>
          <button
            onClick={animation.reset}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            🔄 Reset
          </button>
        </div>
      </div>

      {/* Step Indicator */}
      <div className="text-center text-sm text-gray-600">
        Step {animation.currentStep + 1} of {animation.totalSteps}
      </div>
    </div>
  )
}
```

### 5. First Formula: (a+b)² Visualization

```typescript
// src/components/Visualizations/AlgebraVisualizations/SquareOfSum.tsx
'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { BaseVisualization } from '../BaseVisualization'
import { Slider } from '@/components/Controls/Slider'

export const SquareOfSum: React.FC = () => {
  const [a, setA] = useState(3)
  const [b, setB] = useState(2)
  const size = 200
  const scale = size / (a + b)

  return (
    <BaseVisualization
      title="Square of a Sum"
      formula="(a + b)² = a² + b² + 2ab"
    >
      <div className="space-y-8 w-full">
        {/* Parameters */}
        <div className="grid grid-cols-2 gap-4 max-w-md">
          <Slider
            label="a ="
            value={a}
            min={1}
            max={10}
            onChange={setA}
            color="red"
          />
          <Slider
            label="b ="
            value={b}
            min={1}
            max={10}
            onChange={setB}
            color="blue"
          />
        </div>

        {/* Visualization */}
        <div className="flex justify-center">
          <svg width="400" height="400" viewBox="0 0 400 400">
            {/* a² section */}
            <motion.rect
              x="50"
              y="50"
              width={a * scale}
              height={a * scale}
              fill="#EF4444"
              stroke="#991B1B"
              strokeWidth="2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 0.5 }}
            />
            {/* b² section */}
            <motion.rect
              x={50 + a * scale}
              y={50 + a * scale}
              width={b * scale}
              height={b * scale}
              fill="#3B82F6"
              stroke="#1D4ED8"
              strokeWidth="2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            />
            {/* ab rectangle 1 */}
            <motion.rect
              x={50 + a * scale}
              y="50"
              width={b * scale}
              height={a * scale}
              fill="#10B981"
              stroke="#047857"
              strokeWidth="2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            />
            {/* ab rectangle 2 */}
            <motion.rect
              x="50"
              y={50 + a * scale}
              width={a * scale}
              height={b * scale}
              fill="#10B981"
              stroke="#047857"
              strokeWidth="2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            />

            {/* Labels */}
            <text
              x={50 + (a * scale) / 2}
              y={50 + (a * scale) / 2 + 10}
              textAnchor="middle"
              fill="white"
              fontSize="18"
              fontWeight="bold"
            >
              a² = {a * a}
            </text>
            <text
              x={50 + a * scale + (b * scale) / 2}
              y={50 + a * scale + (b * scale) / 2 + 10}
              textAnchor="middle"
              fill="white"
              fontSize="18"
              fontWeight="bold"
            >
              b² = {b * b}
            </text>
            <text
              x={50 + a * scale + (b * scale) / 2}
              y={50 + (a * scale) / 2 + 10}
              textAnchor="middle"
              fill="white"
              fontSize="14"
              fontWeight="bold"
            >
              ab = {a * b}
            </text>
          </svg>
        </div>

        {/* Results */}
        <div className="bg-blue-50 p-4 rounded-lg space-y-2">
          <div className="text-lg font-semibold">
            ({a} + {b})² = {(a + b) * (a + b)}
          </div>
          <div className="text-base text-gray-700">
            {a}² + {b}² + 2({a})({b}) = {a * a} + {b * b} + {2 * a * b} ={' '}
            {a * a + b * b + 2 * a * b}
          </div>
        </div>
      </div>
    </BaseVisualization>
  )
}
```

### 6. Math Constants & Helper Functions

```typescript
// src/lib/constants/colors.ts
export const MATH_COLORS = {
  a: '#EF4444',      // Red
  b: '#3B82F6',      // Blue
  ab: '#10B981',     // Green
  coefficient: '#A855F7', // Purple
  accent: '#F59E0B', // Amber
} as const

export const DARK_VARIANTS = {
  a: '#991B1B',
  b: '#1D4ED8',
  ab: '#047857',
  coefficient: '#7C3AED',
  accent: '#D97706',
} as const
```

```typescript
// src/lib/calculations/algebra.ts
export function squareOfSum(a: number, b: number) {
  return {
    left: Math.pow(a + b, 2),
    right: Math.pow(a, 2) + Math.pow(b, 2) + 2 * a * b,
    components: {
      aPow2: Math.pow(a, 2),
      bPow2: Math.pow(b, 2),
      twoAB: 2 * a * b,
    },
  }
}

export function squareOfDifference(a: number, b: number) {
  return {
    left: Math.pow(a - b, 2),
    right: Math.pow(a, 2) + Math.pow(b, 2) - 2 * a * b,
    components: {
      aPow2: Math.pow(a, 2),
      bPow2: Math.pow(b, 2),
      twoAB: 2 * a * b,
    },
  }
}

export function differenceOfSquares(a: number, b: number) {
  return {
    left: Math.pow(a, 2) - Math.pow(b, 2),
    right: (a + b) * (a - b),
    components: {
      sum: a + b,
      difference: a - b,
    },
  }
}
```

---

## 📱 Page Structure

### Home Page (Dashboard)

```typescript
// src/app/page.tsx
'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const categories = [
  { id: 'algebra', name: 'Algebra', count: 6 },
  { id: 'geometry', name: 'Geometry', count: 8 },
  { id: 'trigonometry', name: 'Trigonometry', count: 5 },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4">
          📐 Maths Visuals
        </h1>
        <p className="text-center text-gray-600 mb-12">
          Learn mathematics through interactive visualizations
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
            >
              <Link
                href={`/learn/${cat.id}`}
                className="block p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <h2 className="text-2xl font-bold text-blue-600 mb-2">
                  {cat.name}
                </h2>
                <p className="text-gray-600">{cat.count} formulas</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
```

### Learn Page

```typescript
// src/app/learn/[category]/page.tsx
'use client'

import { SquareOfSum } from '@/components/Visualizations/AlgebraVisualizations/SquareOfSum'

export default function LearnPage({ params }: { params: { category: string } }) {
  const visualizations: Record<string, React.ComponentType> = {
    'square-of-sum': SquareOfSum,
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Visualization */}
        <SquareOfSum />
      </div>
    </div>
  )
}
```

---

## 🔧 Development Workflow

### Running the Project

```bash
npm run dev
# Open http://localhost:3000
```

### Building for Production

```bash
npm run build
npm start
```

### Linting & Formatting

```bash
npm run lint
npx prettier --write .
```

---

## 📊 Performance Optimization Tips

1. **Lazy Load Components**
   ```typescript
   const SquareOfSum = dynamic(() => 
     import('@/components/Visualizations/AlgebraVisualizations/SquareOfSum'),
     { loading: () => <Skeleton /> }
   )
   ```

2. **Memoize Heavy Calculations**
   ```typescript
   const result = useMemo(() => squareOfSum(a, b), [a, b])
   ```

3. **Use Canvas for Complex Animations**
   - SVG for simple shapes
   - Canvas for many elements
   - Three.js for 3D

4. **Image Optimization**
   - Use Next.js Image component
   - WebP format for diagrams

---

## 🧪 Testing Strategy

```typescript
// Example test
import { render, screen } from '@testing-library/react'
import { SquareOfSum } from '@/components/Visualizations/AlgebraVisualizations/SquareOfSum'

describe('SquareOfSum', () => {
  it('renders with initial values', () => {
    render(<SquareOfSum />)
    expect(screen.getByText(/Square of a Sum/i)).toBeInTheDocument()
  })
})
```

