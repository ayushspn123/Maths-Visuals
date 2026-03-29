/**
 * Mathematical calculations for Algebra formulas
 * All functions return calculation results with detailed breakdowns
 */

export interface AlgebraResult {
  left: number // Left side of equation (e.g., (a+b)²)
  right: number // Right side of equation (e.g., a² + b² + 2ab)
  components: Record<string, number> // Individual components
  isValid: boolean // Whether left === right
}

/**
 * (a+b)² = a² + b² + 2ab
 * Algebraic identity for square of a sum
 */
export function squareOfSum(a: number, b: number): AlgebraResult {
  const left = Math.pow(a + b, 2)
  const aPow2 = Math.pow(a, 2)
  const bPow2 = Math.pow(b, 2)
  const twoAB = 2 * a * b
  const right = aPow2 + bPow2 + twoAB

  return {
    left: Math.round(left * 100) / 100,
    right: Math.round(right * 100) / 100,
    components: {
      'a²': Math.round(aPow2 * 100) / 100,
      'b²': Math.round(bPow2 * 100) / 100,
      '2ab': Math.round(twoAB * 100) / 100,
    },
    isValid: Math.abs(left - right) < 0.0001,
  }
}

/**
 * (a-b)² = a² + b² - 2ab
 * Algebraic identity for square of a difference
 */
export function squareOfDifference(a: number, b: number): AlgebraResult {
  const left = Math.pow(a - b, 2)
  const aPow2 = Math.pow(a, 2)
  const bPow2 = Math.pow(b, 2)
  const twoAB = 2 * a * b
  const right = aPow2 + bPow2 - twoAB

  return {
    left: Math.round(left * 100) / 100,
    right: Math.round(right * 100) / 100,
    components: {
      'a²': Math.round(aPow2 * 100) / 100,
      'b²': Math.round(bPow2 * 100) / 100,
      '2ab': Math.round(twoAB * 100) / 100,
    },
    isValid: Math.abs(left - right) < 0.0001,
  }
}

/**
 * (a+b)(a-b) = a² - b²
 * Algebraic identity for difference of squares
 */
export function differenceOfSquares(a: number, b: number): AlgebraResult {
  const left = (a + b) * (a - b)
  const aPow2 = Math.pow(a, 2)
  const bPow2 = Math.pow(b, 2)
  const right = aPow2 - bPow2

  return {
    left: Math.round(left * 100) / 100,
    right: Math.round(right * 100) / 100,
    components: {
      'a²': Math.round(aPow2 * 100) / 100,
      'b²': Math.round(bPow2 * 100) / 100,
      '(a+b)': Math.round((a + b) * 100) / 100,
      '(a-b)': Math.round((a - b) * 100) / 100,
    },
    isValid: Math.abs(left - right) < 0.0001,
  }
}

/**
 * (a+b)³ = a³ + 3a²b + 3ab² + b³
 * Algebraic identity for cube of a sum
 */
export function cubeOfSum(a: number, b: number): AlgebraResult {
  const left = Math.pow(a + b, 3)
  const aPow3 = Math.pow(a, 3)
  const threeA2B = 3 * Math.pow(a, 2) * b
  const threeAB2 = 3 * a * Math.pow(b, 2)
  const bPow3 = Math.pow(b, 3)
  const right = aPow3 + threeA2B + threeAB2 + bPow3

  return {
    left: Math.round(left * 100) / 100,
    right: Math.round(right * 100) / 100,
    components: {
      'a³': Math.round(aPow3 * 100) / 100,
      '3a²b': Math.round(threeA2B * 100) / 100,
      '3ab²': Math.round(threeAB2 * 100) / 100,
      'b³': Math.round(bPow3 * 100) / 100,
    },
    isValid: Math.abs(left - right) < 0.0001,
  }
}

/**
 * Validate if a formula is correct
 */
export function validateFormula(result: AlgebraResult): boolean {
  return result.isValid && Math.abs(result.left - result.right) < 0.0001
}

/**
 * Get formatted string for calculation
 */
export function formatCalculation(
  label: string,
  value: number,
  precision = 2
): string {
  return `${label} = ${value.toFixed(precision)}`
}
