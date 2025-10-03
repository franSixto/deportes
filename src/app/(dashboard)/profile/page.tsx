import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Trophy, Target, TrendingUp, Flame, Award } from "lucide-react";

async function getUserProfile(userId: string) {
  const user = await db.user.findUnique({
    where: { id: userId },
    include: {
      achievements: {
        include: {
          achievement: true,
        },
        orderBy: {
          unlockedAt: "desc",
        },
      },
      predictions: {
        where: {
          points: {
            not: null,
          },
        },
        orderBy: {
          createdAt: "desc",
        },
        take: 10,
        include: {
          match: {
            include: {
              homeTeam: true,
              awayTeam: true,
              league: true,
            },
          },
        },
      },
    },
  });

  return user;
}

export default async function ProfilePage() {
  const session = await auth();
  const userId = session?.user?.id!;

  const user = await getUserProfile(userId);

  if (!user) {
    return <div>Usuario no encontrado</div>;
  }

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={user.image || ""} />
              <AvatarFallback className="text-2xl">
                {user.name?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold">{user.name}</h1>
              <p className="text-muted-foreground text-lg">@{user.username}</p>
              <p className="text-sm text-muted-foreground mt-2">
                Miembro desde {new Date(user.createdAt).toLocaleDateString("es-ES", {
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>

            <div className="flex gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">
                  {user.totalPoints}
                </div>
                <div className="text-sm text-muted-foreground">Puntos</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">
                  {user.totalPredictions}
                </div>
                <div className="text-sm text-muted-foreground">Predicciones</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Precisión"
          value={`${user.accuracy.toFixed(1)}%`}
          icon={<Target className="h-5 w-5 text-primary" />}
          description="Predicciones correctas"
        />
        <StatsCard
          title="Racha Actual"
          value={user.currentStreak}
          icon={<Flame className="h-5 w-5 text-destructive" />}
          description="Aciertos consecutivos"
        />
        <StatsCard
          title="Mejor Racha"
          value={user.bestStreak}
          icon={<TrendingUp className="h-5 w-5 text-secondary" />}
          description="Récord personal"
        />
        <StatsCard
          title="Aciertos"
          value={user.correctPredictions}
          icon={<Trophy className="h-5 w-5 text-accent" />}
          description={`De ${user.totalPredictions} predicciones`}
        />
      </div>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5" />
            Logros Desbloqueados ({user.achievements.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {user.achievements.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">
              Aún no has desbloqueado ningún logro. ¡Sigue prediciendo!
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {user.achievements.map((ua) => (
                <div
                  key={ua.id}
                  className="flex items-start gap-3 p-4 rounded-lg border bg-card"
                >
                  <div className="text-3xl">{ua.achievement.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold">{ua.achievement.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {ua.achievement.description}
                    </p>
                    <Badge variant="outline" className="mt-2">
                      +{ua.achievement.points} pts
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Predictions */}
      <Card>
        <CardHeader>
          <CardTitle>Predicciones Recientes</CardTitle>
        </CardHeader>
        <CardContent>
          {user.predictions.length === 0 ? (
            <div className="py-8 text-center text-muted-foreground">
              No has realizado predicciones aún
            </div>
          ) : (
            <div className="space-y-3">
              {user.predictions.map((prediction) => (
                <div
                  key={prediction.id}
                  className="flex items-center justify-between p-3 rounded-lg border"
                >
                  <div className="flex-1">
                    <p className="font-medium text-sm">
                      {prediction.match.homeTeam.name} vs{" "}
                      {prediction.match.awayTeam.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {prediction.match.league.name}
                    </p>
                  </div>
                  <div className="text-center mx-4">
                    <p className="font-mono font-semibold">
                      {prediction.homeScore} - {prediction.awayScore}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Tu predicción
                    </p>
                  </div>
                  {prediction.match.homeScore !== null && (
                    <>
                      <div className="text-center mx-4">
                        <p className="font-mono font-semibold">
                          {prediction.match.homeScore} -{" "}
                          {prediction.match.awayScore}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Resultado
                        </p>
                      </div>
                      <Badge
                        variant={
                          prediction.points && prediction.points >= 5
                            ? "success"
                            : "outline"
                        }
                      >
                        {prediction.points ? `+${prediction.points}` : "0"} pts
                      </Badge>
                    </>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function StatsCard({
  title,
  value,
  icon,
  description,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  description: string;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-mono">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
      </CardContent>
    </Card>
  );
}
