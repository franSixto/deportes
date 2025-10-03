import { ConfidenceLevel } from "@prisma/client";
import { getMatchResult } from "./utils";

interface ScoringConfig {
  exactScore: number;
  correctResult: number;
  correctGoalDifference: number;
  oneGoalOff: number;
  participation: number;
  confidenceMultiplier: Record<ConfidenceLevel, number>;
}

export const SCORING_CONFIG: ScoringConfig = {
  exactScore: 10,
  correctResult: 5,
  correctGoalDifference: 3,
  oneGoalOff: 2,
  participation: 1,
  confidenceMultiplier: {
    LOW: 0.8,
    MEDIUM: 1.0,
    HIGH: 1.5,
  },
};

export const STREAK_BONUSES: Record<number, number> = {
  5: 5,
  10: 15,
  20: 50,
};

interface CalculatePointsParams {
  predictedHome: number;
  predictedAway: number;
  actualHome: number;
  actualAway: number;
  confidence: ConfidenceLevel;
}

export function calculatePoints({
  predictedHome,
  predictedAway,
  actualHome,
  actualAway,
  confidence,
}: CalculatePointsParams): { points: number; isCorrect: boolean } {
  let points = SCORING_CONFIG.participation;
  let isCorrect = false;

  // Resultado exacto
  if (predictedHome === actualHome && predictedAway === actualAway) {
    points = SCORING_CONFIG.exactScore;
    isCorrect = true;
  }
  // Resultado correcto (ganador)
  else if (
    getMatchResult(predictedHome, predictedAway) ===
    getMatchResult(actualHome, actualAway)
  ) {
    points = SCORING_CONFIG.correctResult;
    isCorrect = true;

    // Diferencia de goles correcta
    if (
      Math.abs(predictedHome - predictedAway) ===
      Math.abs(actualHome - actualAway)
    ) {
      points += SCORING_CONFIG.correctGoalDifference;
    }
  }
  // Un gol de diferencia
  else if (
    Math.abs(predictedHome - actualHome) <= 1 &&
    Math.abs(predictedAway - actualAway) <= 1
  ) {
    points = SCORING_CONFIG.oneGoalOff;
  }

  // Aplicar multiplicador de confianza
  points *= SCORING_CONFIG.confidenceMultiplier[confidence];

  return {
    points: Math.round(points),
    isCorrect,
  };
}

export function calculateStreakBonus(streak: number): number {
  let bonus = 0;
  for (const [streakLength, bonusPoints] of Object.entries(STREAK_BONUSES)) {
    if (streak >= parseInt(streakLength)) {
      bonus = bonusPoints;
    }
  }
  return bonus;
}

export function calculateAccuracy(
  correctPredictions: number,
  totalPredictions: number
): number {
  if (totalPredictions === 0) return 0;
  return Math.round((correctPredictions / totalPredictions) * 100 * 100) / 100;
}
