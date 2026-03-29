/**
 * Type definitions for Maths-Visuals platform
 */

export type Category = 'algebra' | 'geometry' | 'trigonometry' | 'statistics'
export type Difficulty = 'easy' | 'medium' | 'hard'

export interface AnimationStep {
  id: string
  title: string
  duration: number
  description: string
  visualCode?: string
  calculation?: string
  narration?: string
}

export interface RealLifeExample {
  title: string
  context: string
  scenario: string
  calculation: string
  answer: string
  unit: string
  image?: string
}

export interface Formula {
  id: string
  name: string
  latex: string
  category: Category
  difficulty: Difficulty
  description: string
  shortDescription: string
  steps: AnimationStep[]
  realLifeExamples: RealLifeExample[]
  tags: string[]
  prerequisites?: string[] // IDs of formulas to learn first
}

export interface VisualizationProps {
  formula: Formula
  currentStep: number
  isPlaying: boolean
  speed: number
}

export interface SliderConfig {
  label: string
  min: number
  max: number
  default: number
  step?: number
  color?: 'red' | 'blue' | 'green' | 'purple'
}

export interface VisualizationConfig {
  sliders: SliderConfig[]
  canvasWidth: number
  canvasHeight: number
  scale: number
}

export interface UserProgress {
  userId: string
  formulasStarted: string[] // Formula IDs
  formulasCompleted: string[] // Formula IDs
  quizzesAttempted: Record<string, number> // formula ID -> highest score
  lastVisited: Date
  totalTimeSpent: number // in minutes
}

export interface QuizQuestion {
  id: string
  formulaId: string
  type: 'multiple-choice' | 'short-answer' | 'calculation'
  question: string
  options?: string[]
  correctAnswer: string | number
  explanation: string
  difficulty: Difficulty
}

export interface QuizAttempt {
  userId: string
  quizId: string
  score: number
  totalQuestions: number
  attemptedAt: Date
  answers: Record<string, string | number>
}
