import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { predictionSchema } from "@/lib/validations/prediction";

export async function POST(req: Request) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "No autorizado" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { matchId, homeScore, awayScore, confidence } = predictionSchema.parse(body);

    // Verificar que el partido existe y no ha comenzado
    const match = await db.match.findUnique({
      where: { id: matchId },
    });

    if (!match) {
      return NextResponse.json(
        { error: "Partido no encontrado" },
        { status: 404 }
      );
    }

    if (match.status !== "SCHEDULED" || new Date(match.date) <= new Date()) {
      return NextResponse.json(
        { error: "No se puede predecir este partido" },
        { status: 400 }
      );
    }

    // Crear o actualizar predicción
    const prediction = await db.prediction.upsert({
      where: {
        userId_matchId: {
          userId: session.user.id,
          matchId,
        },
      },
      update: {
        homeScore,
        awayScore,
        confidence,
      },
      create: {
        userId: session.user.id,
        matchId,
        homeScore,
        awayScore,
        confidence,
      },
    });

    return NextResponse.json(prediction);
  } catch (error: any) {
    console.error("Error al crear predicción:", error);
    return NextResponse.json(
      { error: error.message || "Error al crear predicción" },
      { status: 500 }
    );
  }
}
