"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { formatShortDate } from "@/lib/utils";
import { Clock, CheckCircle2 } from "lucide-react";
import { ConfidenceLevel } from "@prisma/client";

interface MatchCardProps {
  match: {
    id: string;
    date: Date;
    status: string;
    homeTeam: {
      name: string;
      logo?: string | null;
    };
    awayTeam: {
      name: string;
      logo?: string | null;
    };
    homeScore?: number | null;
    awayScore?: number | null;
    league: {
      name: string;
    };
  };
  prediction?: {
    homeScore: number;
    awayScore: number;
    confidence: ConfidenceLevel;
    points?: number | null;
  } | null;
  onPredict?: (data: {
    homeScore: number;
    awayScore: number;
    confidence: ConfidenceLevel;
  }) => void;
}

export function MatchCard({ match, prediction, onPredict }: MatchCardProps) {
  const [homeScore, setHomeScore] = useState(prediction?.homeScore?.toString() || "");
  const [awayScore, setAwayScore] = useState(prediction?.awayScore?.toString() || "");
  const [confidence, setConfidence] = useState<ConfidenceLevel>(
    prediction?.confidence || "MEDIUM"
  );
  const [isEditing, setIsEditing] = useState(false);

  const isFinished = match.status === "FINISHED";
  const hasPrediction = !!prediction;
  const canPredict = !isFinished && new Date(match.date) > new Date();

  const handleSubmit = () => {
    if (!homeScore || !awayScore) return;
    onPredict?.({
      homeScore: parseInt(homeScore),
      awayScore: parseInt(awayScore),
      confidence,
    });
    setIsEditing(false);
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <Badge variant="outline" className="text-xs">
            {match.league.name}
          </Badge>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            {formatShortDate(match.date)}
          </div>
        </div>

        {/* Teams */}
        <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-center mb-4">
          {/* Home Team */}
          <div className="text-center">
            <div className="text-lg font-semibold">{match.homeTeam.name}</div>
            {isFinished && match.homeScore !== null && (
              <div className="text-3xl font-bold text-primary mt-2">
                {match.homeScore}
              </div>
            )}
          </div>

          {/* VS */}
          <div className="text-muted-foreground font-semibold">VS</div>

          {/* Away Team */}
          <div className="text-center">
            <div className="text-lg font-semibold">{match.awayTeam.name}</div>
            {isFinished && match.awayScore !== null && (
              <div className="text-3xl font-bold text-primary mt-2">
                {match.awayScore}
              </div>
            )}
          </div>
        </div>

        {/* Prediction Section */}
        {canPredict && (
          <div className="border-t pt-4">
            {!hasPrediction || isEditing ? (
              <div className="space-y-3">
                <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-center">
                  <Input
                    type="number"
                    min="0"
                    max="20"
                    value={homeScore}
                    onChange={(e) => setHomeScore(e.target.value)}
                    placeholder="0"
                    className="text-center text-lg font-semibold"
                  />
                  <span className="text-muted-foreground">-</span>
                  <Input
                    type="number"
                    min="0"
                    max="20"
                    value={awayScore}
                    onChange={(e) => setAwayScore(e.target.value)}
                    placeholder="0"
                    className="text-center text-lg font-semibold"
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    variant={confidence === "LOW" ? "default" : "outline"}
                    size="sm"
                    className="flex-1"
                    onClick={() => setConfidence("LOW")}
                  >
                    Baja
                  </Button>
                  <Button
                    variant={confidence === "MEDIUM" ? "default" : "outline"}
                    size="sm"
                    className="flex-1"
                    onClick={() => setConfidence("MEDIUM")}
                  >
                    Media
                  </Button>
                  <Button
                    variant={confidence === "HIGH" ? "default" : "outline"}
                    size="sm"
                    className="flex-1"
                    onClick={() => setConfidence("HIGH")}
                  >
                    Alta
                  </Button>
                </div>

                <div className="flex gap-2">
                  <Button onClick={handleSubmit} className="flex-1">
                    {hasPrediction ? "Actualizar" : "Predecir"}
                  </Button>
                  {hasPrediction && (
                    <Button
                      variant="outline"
                      onClick={() => setIsEditing(false)}
                    >
                      Cancelar
                    </Button>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-secondary">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-medium">Predicción guardada</span>
                </div>
                <div className="text-center">
                  <span className="text-2xl font-bold font-mono">
                    {prediction.homeScore} - {prediction.awayScore}
                  </span>
                  <Badge variant="outline" className="ml-2">
                    {confidence === "LOW"
                      ? "Baja"
                      : confidence === "MEDIUM"
                      ? "Media"
                      : "Alta"}
                  </Badge>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => setIsEditing(true)}
                >
                  Editar Predicción
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Results for finished matches */}
        {isFinished && hasPrediction && (
          <div className="border-t pt-4 mt-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tu predicción:</p>
                <p className="font-mono font-semibold">
                  {prediction.homeScore} - {prediction.awayScore}
                </p>
              </div>
              {prediction.points !== null && (
                <Badge
                  variant={prediction.points >= 5 ? "success" : "outline"}
                  className="text-lg px-3 py-1"
                >
                  +{prediction.points} pts
                </Badge>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
