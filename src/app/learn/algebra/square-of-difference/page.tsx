'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Slider } from '@/components/Controls/Slider'
import { BaseVisualization } from '@/components/Visualizations/BaseVisualization'
import { squareOfDifference } from '@/lib/calculations/algebra'
import { MATH_COLORS } from '@/lib/constants/colors'

interface RealLifeExampleProps {
  title: string
  description: string
  formula: string
  calculation: string
  result: string
}

const RealLifeExample: React.FC<RealLifeExampleProps> = ({
  title,
  description,
  formula,
  calculation,
  result,
}) => {
  return (
    <motion.div
      className="p-6 rounded-lg bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-2 border-amber-200 dark:border-amber-700"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h4 className="text-lg font-bold text-amber-900 dark:text-amber-200 mb-2">
        {title}
      </h4>
      <p className="text-sm text-amber-800 dark:text-amber-300 mb-3">
        {description}
      </p>
      <div className="space-y-2 font-mono text-sm">
        <p className="text-amber-900 dark:text-amber-200">
          <span className="font-bold">Formula:</span> {formula}
        </p>
        <p className="text-amber-800 dark:text-amber-300">
          <span className="font-bold">Calculation:</span> {calculation}
        </p>
        <p className="text-amber-700 dark:text-amber-400 font-bold">
          <span>Result:</span> {result}
        </p>
      </div>
    </motion.div>
  )
}

export default function SquareOfDifferencePage() {
  const [a, setA] = useState(5)
  const [b, setB] = useState(2)

  const result = squareOfDifference(a, b)
  const scale = 35 // pixels per unit
  const outerSize = a * scale
  const innerSize = (a - b) * scale
  const borderWidth = b * scale

  // SVG dimensions
  const svgSize = outerSize + 100
  const startX = 50
  const startY = 50

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Go Back Link */}
        <motion.a
          href="/learn/algebra"
          className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mb-8 font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          ← Back to Algebra
        </motion.a>

        <BaseVisualization
          title="Square of a Difference"
          formula="(a - b)² = a² + b² - 2ab"
          info="Explore how squaring a difference works. Watch as we remove borders from a square!"
        >
          {/* Controls */}
          <div className="w-full space-y-8">
            {/* Parameter Sliders */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-md mx-auto"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Slider
                label="a = "
                value={a}
                min={3}
                max={10}
                step={1}
                onChange={setA}
                color="red"
              />
              <Slider
                label="b = "
                value={b}
                min={1}
                max={a - 1}
                step={1}
                onChange={setB}
                color="blue"
              />
            </motion.div>

            {/* Visualization */}
            <motion.div
              className="flex justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <svg
                width={Math.min(svgSize, 500)}
                height={Math.min(svgSize, 500)}
                viewBox={`0 0 ${svgSize} ${svgSize}`}
                className="border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
              >
                {/* Outer square (a²) */}
                <motion.rect
                  x={startX}
                  y={startY}
                  width={outerSize}
                  height={outerSize}
                  fill={MATH_COLORS.a}
                  opacity={0.3}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                />

                {/* Border rectangles to show subtraction */}
                {/* Top border */}
                <motion.rect
                  x={startX}
                  y={startY}
                  width={outerSize}
                  height={borderWidth}
                  fill={MATH_COLORS.ab}
                  opacity={0.7}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.7 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                />

                {/* Bottom border */}
                <motion.rect
                  x={startX}
                  y={startY + outerSize - borderWidth}
                  width={outerSize}
                  height={borderWidth}
                  fill={MATH_COLORS.ab}
                  opacity={0.7}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.7 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                />

                {/* Right border (excluding corners already drawn) */}
                <motion.rect
                  x={startX + outerSize - borderWidth}
                  y={startY + borderWidth}
                  width={borderWidth}
                  height={innerSize}
                  fill={MATH_COLORS.ab}
                  opacity={0.7}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.7 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                />

                {/* Left border (excluding corners) */}
                <motion.rect
                  x={startX}
                  y={startY + borderWidth}
                  width={borderWidth}
                  height={innerSize}
                  fill={MATH_COLORS.ab}
                  opacity={0.7}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.7 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                />

                {/* Inner square (a-b)² - highlighted */}
                <motion.rect
                  x={startX + borderWidth}
                  y={startY + borderWidth}
                  width={innerSize}
                  height={innerSize}
                  fill={MATH_COLORS.b}
                  opacity={0.8}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.8 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                />

                {/* Labels */}
                <motion.text
                  x={startX + outerSize / 2}
                  y={startY + outerSize / 2}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="white"
                  fontSize="18"
                  fontWeight="bold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1 }}
                >
                  (a-b)² = {result.left}
                </motion.text>

                {/* Dimension labels */}
                <motion.text
                  x={startX + outerSize / 2}
                  y={startY - 10}
                  textAnchor="middle"
                  fill="#666"
                  fontSize="12"
                  className="dark:fill-gray-300"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.1 }}
                >
                  a = {a}
                </motion.text>

                <motion.text
                  x={startX + borderWidth + innerSize / 2}
                  y={startY + outerSize + 20}
                  textAnchor="middle"
                  fill="#666"
                  fontSize="12"
                  className="dark:fill-gray-300"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  a - b = {a - b}
                </motion.text>
              </svg>
            </motion.div>

            {/* Results */}
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="p-6 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-2 border-blue-300 dark:border-blue-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                  Result
                </h3>

                {/* Left Side */}
                <div className="mb-4 p-3 bg-white dark:bg-gray-800 rounded border-l-4 border-blue-500">
                  <p className="font-mono text-lg text-gray-900 dark:text-white">
                    ({a} - {b})² = <span className="font-bold text-blue-600 dark:text-blue-400">{result.left}</span>
                  </p>
                </div>

                {/* Right Side */}
                <div className="p-3 bg-white dark:bg-gray-800 rounded border-l-4 border-green-500">
                  <p className="font-mono text-sm text-gray-700 dark:text-gray-300 mb-2">
                    <span style={{ color: MATH_COLORS.a }}>a² = {result.components.a²}</span>
                    {' + '}
                    <span style={{ color: MATH_COLORS.b }}>b² = {result.components.b²}</span>
                    {' - '}
                    <span style={{ color: MATH_COLORS.ab }}>2ab = {result.components['2ab']}</span>
                  </p>
                  <p className="font-mono text-lg text-gray-900 dark:text-white font-bold">
                    = <span className="text-green-600 dark:text-green-400">{result.right}</span>
                  </p>
                </div>

                {/* Verification */}
                <div className="mt-3 p-3 bg-green-50 dark:bg-green-900/20 rounded border border-green-300 dark:border-green-700 flex items-center gap-2">
                  <span className="text-2xl">✓</span>
                  <p className="text-green-800 dark:text-green-300 font-semibold">
                    {result.isValid ? 'Both sides are equal!' : 'Calculation error'}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </BaseVisualization>

        {/* Real-Life Examples */}
        <motion.div
          className="mt-16 space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            🌍 Real-Life Applications
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <RealLifeExample
              title="Reducing Land Area"
              description="A large square plot is 50m × 50m. You sell off 8m strips from all sides. What's the remaining area?"
              formula="(a - b)² = a² + b² - 2ab"
              calculation="(50 - 8)² = 50² + 8² - 2(50)(8) = 2500 + 64 - 800"
              result="Remaining area = 1,764 m²"
            />

            <RealLifeExample
              title="Picture Mat Cuts"
              description="A cardboard sheet is 40cm × 40cm. You cut out a 6cm border all around. What's the inner area?"
              formula="(a - b)² = a² + b² - 2ab"
              calculation="(40 - 6)² = 40² + 6² - 2(40)(6) = 1600 + 36 - 480"
              result="Inner area = 1,156 cm²"
            />

            <RealLifeExample
              title="Reducing Tank Size"
              description="A square water tank is 30 feet on each side. An internal barrier reduces usable space to 24 feet. How much is usable?"
              formula="(a - b)² = a² + b² - 2ab"
              calculation="(30 - 6)² = 30² + 6² - 2(30)(6) = 900 + 36 - 360"
              result="Usable area = 576 ft²"
            />

            <RealLifeExample
              title="Classroom Layout"
              description="A classroom is 28m × 28m. Storage cabinets take up 4m on each side. What's the teaching area?"
              formula="(a - b)² = a² + b² - 2ab"
              calculation="(28 - 4)² = 28² + 4² - 2(28)(4) = 784 + 16 - 224"
              result="Teaching area = 576 m²"
            />
          </div>
        </motion.div>

        {/* Key Takeaways */}
        <motion.div
          className="mt-16 p-8 rounded-xl bg-purple-50 dark:bg-purple-900/20 border border-purple-300 dark:border-purple-700"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            📚 Key Takeaways
          </h2>
          <ul className="space-y-2 text-gray-700 dark:text-gray-300">
            <li>
              ✨ <strong>(a - b)² removes borders:</strong> Start with a²,  then
              subtract the removed parts
            </li>
            <li>
              🔢 <strong>The formula:</strong> (a - b)² = a² + b² - 2ab (note the
              minus sign!)
            </li>
            <li>
              📐 <strong>Visual proof:</strong> The inner square equals the outer
              square minus all border rectangles
            </li>
            <li>
              🌟 <strong>Use this in:</strong> Area reductions, space planning, and
              material calculations
            </li>
          </ul>
        </motion.div>

        {/* Navigation */}
        <motion.div
          className="mt-16 flex justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Link href="/learn/algebra/square-of-sum" className="block">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors"
            >
              ← Previous Formula
            </motion.button>
          </Link>

          <Link href="/learn/algebra/difference-of-squares" className="block">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Next Formula →
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
