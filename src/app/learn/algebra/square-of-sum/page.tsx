'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Slider } from '@/components/Controls/Slider'
import { BaseVisualization } from '@/components/Visualizations/BaseVisualization'
import { squareOfSum } from '@/lib/calculations/algebra'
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

export default function SquareOfSumPage() {
  const [a, setA] = useState(3)
  const [b, setB] = useState(2)
  const [animationStep, setAnimationStep] = useState(0)
  const [showAnimation, setShowAnimation] = useState(true)

  const result = squareOfSum(a, b)
  const scale = 40 // pixels per unit
  const boxSize = (a + b) * scale

  // Dimensions for SVG
  const svgSize = boxSize + 100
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

        {/* Main Content */}
        <BaseVisualization
          title="Square of a Sum"
          formula="(a + b)² = a² + b² + 2ab"
          info="Explore how squaring a sum breaks down into four parts. Adjust the values below to see how the visualization changes!"
        >
          {/* Controls Section */}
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
                min={1}
                max={10}
                step={1}
                onChange={setA}
                color="red"
              />
              <Slider
                label="b = "
                value={b}
                min={1}
                max={10}
                step={1}
                onChange={setB}
                color="blue"
              />
            </motion.div>

            {/* Visualization - SVG Square */}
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
                {/* Main Border */}
                <rect
                  x={startX}
                  y={startY}
                  width={boxSize}
                  height={boxSize}
                  fill="none"
                  stroke="#374151"
                  strokeWidth="2"
                />

                {/* a² Section (Top-Left - RED) */}
                <motion.rect
                  x={startX}
                  y={startY}
                  width={a * scale}
                  height={a * scale}
                  fill={MATH_COLORS.a}
                  opacity={0.7}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.7 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                />
                <motion.text
                  x={startX + (a * scale) / 2}
                  y={startY + (a * scale) / 2 + 5}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="white"
                  fontSize="16"
                  fontWeight="bold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  a²={a * a}
                </motion.text>

                {/* b² Section (Bottom-Right - BLUE) */}
                <motion.rect
                  x={startX + a * scale}
                  y={startY + a * scale}
                  width={b * scale}
                  height={b * scale}
                  fill={MATH_COLORS.b}
                  opacity={0.7}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.7 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                />
                <motion.text
                  x={startX + a * scale + (b * scale) / 2}
                  y={startY + a * scale + (b * scale) / 2 + 5}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="white"
                  fontSize="16"
                  fontWeight="bold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  b²={b * b}
                </motion.text>

                {/* ab Rectangle 1 (Top-Right - GREEN) */}
                <motion.rect
                  x={startX + a * scale}
                  y={startY}
                  width={b * scale}
                  height={a * scale}
                  fill={MATH_COLORS.ab}
                  opacity={0.7}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.7 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                />
                <motion.text
                  x={startX + a * scale + (b * scale) / 2}
                  y={startY + (a * scale) / 2 + 5}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="white"
                  fontSize="14"
                  fontWeight="bold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                >
                  ab={a * b}
                </motion.text>

                {/* ab Rectangle 2 (Bottom-Left - GREEN) */}
                <motion.rect
                  x={startX}
                  y={startY + a * scale}
                  width={a * scale}
                  height={b * scale}
                  fill={MATH_COLORS.ab}
                  opacity={0.7}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.7 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                />
                <motion.text
                  x={startX + (a * scale) / 2}
                  y={startY + a * scale + (b * scale) / 2 + 5}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="white"
                  fontSize="14"
                  fontWeight="bold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 1 }}
                >
                  ab={a * b}
                </motion.text>

                {/* Dimension labels */}
                <motion.text
                  x={startX + (a + b) * scale + 15}
                  y={startY + (a + b) * scale / 2}
                  fill="#666"
                  fontSize="12"
                  className="dark:fill-gray-300"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.1 }}
                >
                  a+b
                </motion.text>
              </svg>
            </motion.div>

            {/* Results Section */}
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              {/* Equation Display */}
              <div className="p-6 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border-2 border-blue-300 dark:border-blue-700">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                  Result
                </h3>

                {/* Left Side */}
                <div className="mb-4 p-3 bg-white dark:bg-gray-800 rounded border-l-4 border-blue-500">
                  <p className="font-mono text-lg text-gray-900 dark:text-white">
                    ({a} + {b})² = <span className="font-bold text-blue-600 dark:text-blue-400">{result.left}</span>
                  </p>
                </div>

                {/* Right Side Breakdown */}
                <div className="p-3 bg-white dark:bg-gray-800 rounded border-l-4 border-green-500">
                  <p className="font-mono text-sm text-gray-700 dark:text-gray-300 mb-2">
                    <span style={{ color: MATH_COLORS.a }}>a² = {result.components['a²']}</span>
                    {' + '}
                    <span style={{ color: MATH_COLORS.b }}>b² = {result.components['b²']}</span>
                    {' + '}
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
              title="Land Plot Extension"
              description="A square plot of land is 30m × 30m. The owner extends it by 5m on each side. What's the new area?"
              formula="(a + b)² = a² + b² + 2ab"
              calculation="(30 + 5)² = 30² + 5² + 2(30)(5) = 900 + 25 + 300"
              result="New area = 1,225 m²"
            />

            <RealLifeExample
              title="Square Garden Design"
              description="A garden is 20m × 20m. You add a 3m border around it for walking. What's the total area including the border?"
              formula="(a + b)² = a² + b² + 2ab"
              calculation="(20 + 3)² = 20² + 3² + 2(20)(3) = 400 + 9 + 120"
              result="Total area = 529 m²"
            />

            <RealLifeExample
              title="Box Dimension"
              description="A storage box has 15cm × 15cm dimensions. Adding 2cm material on all sides, what's the new area of the base?"
              formula="(a + b)² = a² + b² + 2ab"
              calculation="(15 + 2)² = 15² + 2² + 2(15)(2) = 225 + 4 + 60"
              result="New base area = 289 cm²"
            />

            <RealLifeExample
              title="Picture Frame"
              description="A photo is 25cm × 25cm. Adding a 4cm frame border around it, what's the total area?"
              formula="(a + b)² = a² + b² + 2ab"
              calculation="(25 + 4)² = 25² + 4² + 2(25)(4) = 625 + 16 + 200"
              result="Total area = 841 cm²"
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
              ✨ <strong>(a + b)² breaks into 4 parts:</strong> a², b², and two
              rectangles of ab
            </li>
            <li>
              🔢 <strong>The formula:</strong> (a + b)² = a² + b² + 2ab (not a² + b²!)
            </li>
            <li>
              📐 <strong>Visual proof:</strong> The square's area can be calculated
              by adding up all the colored sections
            </li>
            <li>
              🌟 <strong>Use this in:</strong> Algebra, geometry, real estate, and
              design calculations
            </li>
          </ul>
        </motion.div>

        {/* Navigation to Next Formula */}
        <motion.div
          className="mt-16 flex justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors"
          >
            ← Previous Formula
          </motion.button>

          <Link href="/learn/algebra/square-of-difference" className="block">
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
