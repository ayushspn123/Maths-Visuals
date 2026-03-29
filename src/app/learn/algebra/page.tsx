'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

const formulas = [
  {
    id: 'square-of-sum',
    name: '(a+b)² = a² + b² + 2ab',
    description: 'Square of a sum',
    difficulty: 'easy',
  },
  {
    id: 'square-of-difference',
    name: '(a-b)² = a² + b² - 2ab',
    description: 'Square of a difference',
    difficulty: 'easy',
  },
  {
    id: 'difference-of-squares',
    name: '(a+b)(a-b) = a² - b²',
    description: 'Difference of squares',
    difficulty: 'easy',
  },
  {
    id: 'linear-equation',
    name: 'y = mx + c',
    description: 'Linear equations',
    difficulty: 'easy',
  },
  {
    id: 'quadratic',
    name: 'ax² + bx + c',
    description: 'Quadratic expressions',
    difficulty: 'medium',
  },
  {
    id: 'cube-of-sum',
    name: '(a+b)³ = a³ + 3a²b + 3ab² + b³',
    description: 'Cube of a sum',
    difficulty: 'medium',
  },
]

const difficultyColors = {
  easy: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  hard: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
}

export default function AlgebraPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-900/80 sticky top-0 z-40">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80">
            <span className="text-2xl">📐</span>
            <span className="font-bold text-gray-900 dark:text-white">
              Maths-Visuals
            </span>
          </Link>
          <Link
            href="/"
            className="text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 flex items-center gap-2"
          >
            ← Back to Home
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            📘 Algebra Formulas
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Learn algebraic identities, equations, and formulas through interactive
            visualizations and real-world applications.
          </p>
        </motion.div>

        {/* Formulas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {formulas.map((formula, idx) => (
            <motion.div
              key={formula.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
            >
              <Link href={`/learn/algebra/${formula.id}`} className="block h-full">
                <div className="h-full p-6 rounded-xl bg-white dark:bg-gray-800 shadow-md hover:shadow-xl transition-shadow border-l-4 border-blue-500">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-mono font-bold text-lg text-gray-900 dark:text-white break-words">
                      {formula.name}
                    </h3>
                    <span
                      className={`ml-2 px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${difficultyColors[formula.difficulty as keyof typeof difficultyColors]}`}
                    >
                      {formula.difficulty}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {formula.description}
                  </p>
                  <div className="text-blue-600 dark:text-blue-400 font-semibold flex items-center gap-1">
                    Explore → 
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Info Section */}
        <motion.div
          className="mt-16 p-8 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            💡 How to Use These Visualizations
          </h2>
          <ul className="space-y-2 text-gray-700 dark:text-gray-300">
            <li>✅ Use the <strong>sliders</strong> to change variable values</li>
            <li>✅ Watch the <strong>animations</strong> show how formulas work</li>
            <li>✅ See <strong>real-world applications</strong> at the bottom</li>
            <li>✅ Click <strong>Play/Pause</strong> to control animations</li>
            <li>✅ Adjust <strong>Speed</strong> to go at your own pace</li>
          </ul>
        </motion.div>
      </div>
    </div>
  )
}
