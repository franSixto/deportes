import { z } from "zod";
import { ConfidenceLevel } from "@prisma/client";

export const predictionSchema = z.object({
  matchId: z.string().cuid(),
  homeScore: z.number().int().min(0).max(20),
  awayScore: z.number().int().min(0).max(20),
  confidence: z.nativeEnum(ConfidenceLevel),
});

export type PredictionInput = z.infer<typeof predictionSchema>;
