// Mathematical color scheme - consistent across all visualizations
export const MATH_COLORS = {
  a: '#EF4444', // Red for variable a / a²
  b: '#3B82F6', // Blue for variable b / b²
  ab: '#10B981', // Green for product ab
  coefficient: '#A855F7', // Purple for coefficients
  accent: '#F59E0B', // Amber for accents and highlights
} as const

export const DARK_VARIANTS = {
  a: '#991B1B', // Dark red
  b: '#1D4ED8', // Dark blue
  ab: '#047857', // Dark green
  coefficient: '#7C3AED', // Dark purple
  accent: '#D97706', // Dark amber
} as const

export const NEUTRAL_COLORS = {
  background: '#F3F4F6', // Light gray
  backgroundDark: '#1F2937', // Dark gray
  border: '#D1D5DB', // Medium gray
  text: '#1F2937', // Dark text
  textLight: '#6B7280', // Light text
  white: '#FFFFFF',
  black: '#000000',
} as const

export const STATUS_COLORS = {
  success: '#15803D', // Dark green for success
  error: '#991B1B', // Dark red for errors
  warning: '#D97706', // Dark amber for warnings
  info: '#0369A1', // Dark cyan for info
} as const

// CSS class mappings for Tailwind
export const COLOR_CLASSES = {
  a: 'text-math-red',
  b: 'text-math-blue',
  ab: 'text-math-green',
  coefficient: 'text-math-purple',
  accent: 'text-math-amber',
  bg: {
    a: 'bg-math-red',
    b: 'bg-math-blue',
    ab: 'bg-math-green',
    coefficient: 'bg-math-purple',
  },
} as const
