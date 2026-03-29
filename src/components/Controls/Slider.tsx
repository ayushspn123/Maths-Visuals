'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  color?: 'red' | 'blue' | 'green' | 'purple'
}

const colorClasses = {
  red: 'accent-math-red',
  blue: 'accent-math-blue',
  green: 'accent-math-green',
  purple: 'accent-math-purple',
}

const colorLabels = {
  red: 'text-math-red',
  blue: 'text-math-blue',
  green: 'text-math-green',
  purple: 'text-math-purple',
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
  return (
    <motion.div
      className="w-full space-y-2"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex justify-between items-center">
        <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          {label}
        </label>
        <motion.span
          key={value}
          className={`text-lg font-bold ${colorLabels[color]}`}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          {value}
        </motion.span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer 
          ${colorClasses[color]} hover:h-3 transition-all`}
        style={{
          accentColor: {
            red: '#EF4444',
            blue: '#3B82F6',
            green: '#10B981',
            purple: '#A855F7',
          }[color],
        }}
      />
      <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </motion.div>
  )
}
