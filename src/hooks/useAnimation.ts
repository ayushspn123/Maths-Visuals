'use client'

import { useState, useCallback } from 'react'

export interface AnimationStep {
  id: string
  duration: number
  onStep?: () => void
}

export const useAnimation = (steps: AnimationStep[] = []) => {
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

  const goToStep = useCallback((step: number) => {
    if (step >= 0 && step < steps.length) {
      setCurrentStep(step)
    }
  }, [steps.length])

  return {
    currentStep,
    isPlaying,
    speed,
    play,
    pause,
    reset,
    nextStep,
    prevStep,
    goToStep,
    setSpeed,
    totalSteps: steps.length,
    progress: steps.length > 0 ? (currentStep + 1) / steps.length : 0,
  }
}
