'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Slider } from '@/components/Controls/Slider'
import { BaseVisualization } from '@/components/Visualizations/BaseVisualization'
import { differenceOfSquares } from '@/lib/calculations/algebra'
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

export default function DifferenceOfSquaresPage() {
  const [a, setA] = useState(6)
  const [b, setB] = useState(3)

  const result = differenceOfSquares(a, b)
  const scale = 30 // pixels per unit
  const aSize = a * scale
  const bSize = b * scale

  // SVG dimensions
  const svgWidth = aSize + bSize + 200
  const svgHeight = aSize + 100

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
          title="Difference of Squares"
          formula="(a + b)(a - b) = a² - b²"
          info="A clever factorization! Two rectangles can be rearranged to show this identity."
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
                max={12}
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
              className="flex justify-center overflow-x-auto"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <svg
                width={Math.min(svgWidth, 600)}
                height={Math.min(svgHeight, 400)}
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="border-2 border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
              >
                {/* Left Side: Rectangle (a+b) × (a-b) */}
                <g>
                  {/* Rectangle */}
                  <motion.rect
                    x="50"
                    y="50"
                    width={aSize + bSize}
                    height={aSize - bSize}
                    fill={MATH_COLORS.a}
                    opacity={0.6}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.6 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  />

                  <motion.rect
                    x="50"
                    y={50 + aSize - bSize}
                    width={aSize + bSize}
                    height={bSize}
                    fill={MATH_COLORS.b}
                    opacity={0.6}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.6 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  />

                  {/* Labels */}
                  <motion.text
                    x="50"
                    y="35"
                    fill="#666"
                    fontSize="12"
                    className="dark:fill-gray-300"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                  >
                    a + b = {a + b}
                  </motion.text>

                  <motion.text
                    x={50 + (aSize + bSize) / 2}
                    y={50 + aSize / 2 + 5}
                    textAnchor="middle"
                    fill="white"
                    fontSize="16"
                    fontWeight="bold"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                  >
                    Width: a+b = {a + b}
                  </motion.text>

                  <motion.text
                    x={20}
                    y={50 + aSize / 2}
                    textAnchor="end"
                    dominantBaseline="middle"
                    fill="#666"
                    fontSize="12"
                    className="dark:fill-gray-300"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.95 }}
                  >
                    Height: a = {a}
                  </motion.text>

                  {/* Label for the whole rectangle */}
                  <motion.text
                    x={50 + (aSize + bSize) / 2}
                    y={50 + aSize / 2 - 20}
                    textAnchor="middle"
                    fill="#333"
                    fontSize="14"
                    fontWeight="bold"
                    className="dark:fill-gray-200"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.1 }}
                  >
                    (a+b) × a
                  </motion.text>
                </g>

                {/* Right Side: Two Squares (a² and b²) */}
                <g>
                  {/* a² Square */}
                  <motion.rect
                    x={150 + aSize + bSize}
                    y="50"
                    width={aSize}
                    height={aSize}
                    fill={MATH_COLORS.a}
                    opacity={0.6}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.6 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                  />

                  {/* b² Square (inside a²) */}
                  <motion.rect
                    x={150 + aSize + bSize + aSize - bSize}
                    y={50 + aSize - bSize}
                    width={bSize}
                    height={bSize}
                    fill={MATH_COLORS.b}
                    opacity={0.7}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.7 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                  />

                  {/* Labels */}
                  <motion.text
                    x={150 + aSize + bSize + aSize / 2}
                    y="35"
                    textAnchor="middle"
                    fill="#666"
                    fontSize="12"
                    className="dark:fill-gray-300"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.0 }}
                  >
                    a = {a}
                  </motion.text>

                  <motion.text
                    x={150 + aSize + bSize + aSize / 2}
                    y={50 + aSize / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="white"
                    fontSize="18"
                    fontWeight="bold"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.15 }}
                  >
                    a² = {Math.pow(a, 2)}
                  </motion.text>

                  <motion.text
                    x={
                      150 + aSize + bSize + aSize - bSize / 2 + 
                      30
                    }
                    y={50 + aSize - bSize / 2}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    fill="white"
                    fontSize="14"
                    fontWeight="bold"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                  >
                    b² = {Math.pow(b, 2)}
                  </motion.text>
                </g>

                {/* Arrow showing relationship */}
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.3 }}
                >
                  <line
                    x1={50 + (aSize + bSize) / 2}
                    y1={50 + aSize + 20}
                    x2={150 + aSize + bSize + aSize / 2}
                    y2={50 + aSize + 20}
                    stroke="#667eea"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead)"
                  />
                  <text
                    x={
                      (50 + (aSize + bSize) / 2 +
                        150 + aSize + bSize + aSize / 2) /
                      2
                    }
                    y={50 + aSize + 40}
                    textAnchor="middle"
                    fill="#667eea"
                    fontSize="12"
                    fontWeight="bold"
                  >
                    Rearrange
                  </text>
                  <defs>
                    <marker
                      id="arrowhead"
                      markerWidth="10"
                      markerHeight="10"
                      refX="9"
                      refY="3"
                      orient="auto"
                    >
                      <polygon
                        points="0 0, 10 3, 0 6"
                        fill="#667eea"
                      />
                    </marker>
                  </defs>
                </motion.g>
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
                    ({a} + {b}) × ({a} - {b}) ={' '}
                    <span className="font-bold text-blue-600 dark:text-blue-400">
                      {result.left}
                    </span>
                  </p>
                </div>

                {/* Right Side */}
                <div className="p-3 bg-white dark:bg-gray-800 rounded border-l-4 border-green-500">
                  <p className="font-mono text-sm text-gray-700 dark:text-gray-300 mb-2">
                    <span style={{ color: MATH_COLORS.a }}>a² = {result.components['a²']}</span>
                    {' - '}
                    <span style={{ color: MATH_COLORS.b }}>b² = {result.components['b²']}</span>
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
              title="Photo Frame Area"
              description="A photo frame has outer dimensions 20cm × 20cm and inner opening 14cm × 14cm. What's the frame width area?"
              formula="(a+b)(a-b) = a² - b²"
              calculation="(17 + 3)(17 - 3) = 20 × 14 = 17² - 3² = 289 - 9"
              result="Frame area = 280 cm²"
            />

            <RealLifeExample
              title="Ring/Annulus Area"
              description="A circular ring has outer radius 10 inches and inner radius 6 inches. Find the area of the ring."
              formula="(a+b)(a-b) = a² - b²"
              calculation="(10 + 6)(10 - 6) = 16 × 4 = 10² - 6² = 100 - 36"
              result="Ring area = 64π in² (approx)"
            />

            <RealLifeExample
              title="Land Plot Difference"
              description="Two square plots: one is 50m × 50m, another is 30m × 30m. Find the difference in area."
              formula="(a+b)(a-b) = a² - b²"
              calculation="(50 + 30)(50 - 30) = 80 × 20 = 50² - 30² = 2500 - 900"
              result="Area difference = 1,600 m²"
            />

            <RealLifeExample
              title="Pool Deck"
              description="A square pool is 15m × 15m. With deck, it becomes 25m × 25m. What's the deck area?"
              formula="(a+b)(a-b) = a² - b²"
              calculation="(25 + 15)(25 - 15) = 40 × 10 = 25² - 15² = 625 - 225"
              result="Deck area = 400 m²"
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
              ✨ <strong>The magic formula:</strong> (a + b)(a - b) = a² - b² is
              super powerful!
            </li>
            <li>
              🔢 <strong>Why it works:</strong> Two rectangles can be rearranged to
              form a² - b²
            </li>
            <li>
              📐 <strong>Mental math trick:</strong> 19 × 21 = (20-1)(20+1) = 20² -
              1² = 399
            </li>
            <li>
              🌟 <strong>Use this in:</strong> Quick multiplication, factoring,
              geometry problems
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
          <Link href="/learn/algebra/square-of-difference" className="block">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-gray-600 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors"
            >
              ← Previous Formula
            </motion.button>
          </Link>

          <Link href="/learn/algebra" className="block">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Back to Algebra →
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
