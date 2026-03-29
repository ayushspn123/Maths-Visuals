'use client'

import React, { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/Controls/Button'

interface BaseVisualizationProps {
  title: string
  formula: string
  children: ReactNode
  info?: string
  onPlayClick?: () => void
  onPauseClick?: () => void
  onResetClick?: () => void
  isPlaying?: boolean
  currentStep?: number
  totalSteps?: number
  speed?: number
  onSpeedChange?: (speed: number) => void
}

export const BaseVisualization: React.FC<BaseVisualizationProps> = ({
  title,
  formula,
  children,
  info,
  onPlayClick,
  onPauseClick,
  onResetClick,
  isPlaying = false,
  currentStep = 0,
  totalSteps = 0,
  speed = 1,
  onSpeedChange,
}) => {
  return (
    <motion.div
      className="w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 sm:p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="mb-8 space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
          {title}
        </h1>

        {/* Formula Display */}
        <div className="p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border-l-4 border-blue-500">
          <p className="text-lg font-mono text-gray-800 dark:text-gray-200 break-words">
            {formula}
          </p>
        </div>

        {/* Info Section */}
        {info && (
          <p className="text-gray-600 dark:text-gray-400 text-base">{info}</p>
        )}
      </div>

      {/* Main Visualization Area */}
      <motion.div
        className="mb-8 bg-gray-100 dark:bg-gray-700 rounded-xl p-8 min-h-96 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {children}
      </motion.div>

      {/* Controls */}
      <motion.div
        className="space-y-4 bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        {/* Buttons Row */}
        <div className="flex flex-wrap gap-2 sm:gap-3">
          <Button
            onClick={onPlayClick}
            disabled={isPlaying}
            size="md"
            variant="success"
          >
            ▶ Play
          </Button>
          <Button
            onClick={onPauseClick}
            disabled={!isPlaying}
            size="md"
            variant="secondary"
          >
            ⏸ Pause
          </Button>
          <Button onClick={onResetClick} size="md" variant="secondary">
            🔄 Reset
          </Button>

          {/* Speed Control */}
          {onSpeedChange && (
            <div className="ml-auto flex items-center gap-2">
              <label htmlFor="speed" className="text-sm font-semibold">
                Speed:
              </label>
              <select
                id="speed"
                value={speed}
                onChange={(e) => onSpeedChange(Number(e.target.value))}
                className="px-3 py-2 rounded bg-white dark:bg-gray-600 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-500"
              >
                <option value={0.5}>0.5x</option>
                <option value={1}>1x</option>
                <option value={1.5}>1.5x</option>
                <option value={2}>2x</option>
              </select>
            </div>
          )}
        </div>

        {/* Step Indicator */}
        {totalSteps > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">
              Step {currentStep + 1} of {totalSteps}
            </span>
            {/* Progress bar */}
            <div className="flex-1 mx-4 h-2 bg-gray-300 dark:bg-gray-600 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-blue-500"
                initial={{ width: '0%' }}
                animate={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        )}
      </motion.div>

      {/* Footer Info */}
      <div className="mt-6 text-xs text-gray-500 dark:text-gray-400 text-center">
        <p>💡 Drag the sliders to explore different values</p>
      </div>
    </motion.div>
  )
}
