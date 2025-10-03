import { db } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award } from "lucide-react";

async function getGlobalRanking() {
  const users = await db.user.findMany({
    orderBy: {
      totalPoints: "desc",
    },
    take: 50,
    select: {
      id: true,
      username: true,
      name: true,
      image: true,
      totalPoints: true,
      totalPredictions: true,
      correctPredictions: true,
      accuracy: true,
      currentStreak: true,
    },
  });

  return users;
}

async function getWeeklyRanking() {
  // Obtener fecha de inicio de semana (lunes)
  const now = new Date();
  const dayOfWeek = now.getDay();
  const diff = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  const monday = new Date(now);
  monday.setDate(now.getDate() - diff);
  monday.setHours(0, 0, 0, 0);

  const predictions = await db.prediction.groupBy({
    by: ["userId"],
    where: {
      createdAt: {
        gte: monday,
      },
      points: {
        not: null,
      },
    },
    _sum: {
      points: true,
    },
    _count: {
      id: true,
    },
  });

  const userIds = predictions.map((p) => p.userId);
  const users = await db.user.findMany({
    where: {
      id: {
        in: userIds,
      },
    },
    select: {
      id: true,
      username: true,
      name: true,
      image: true,
    },
  });

  const ranking = predictions
    .map((p) => {
      const user = users.find((u) => u.id === p.userId);
      return {
        ...user,
        weeklyPoints: p._sum.points || 0,
        weeklyPredictions: p._count.id,
      };
    })
    .sort((a, b) => b.weeklyPoints - a.weeklyPoints)
    .slice(0, 50);

  return ranking;
}

export default async function RankingsPage() {
  const [globalRanking, weeklyRanking] = await Promise.all([
    getGlobalRanking(),
    getWeeklyRanking(),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Rankings</h1>
        <p className="text-muted-foreground">
          Compite con otros usuarios y escala posiciones
        </p>
      </div>

      <Tabs defaultValue="global" className="space-y-4">
        <TabsList>
          <TabsTrigger value="global">Global</TabsTrigger>
          <TabsTrigger value="weekly">Semanal</TabsTrigger>
        </TabsList>

        <TabsContent value="global">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-accent" />
                Ranking Global
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {globalRanking.map((user, index) => (
                  <RankingRow
                    key={user.id}
                    position={index + 1}
                    user={{
                      name: user.name || user.username,
                      username: user.username,
                      image: user.image,
                    }}
                    points={user.totalPoints}
                    stats={{
                      predictions: user.totalPredictions,
                      accuracy: user.accuracy,
                      streak: user.currentStreak,
                    }}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="weekly">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Medal className="h-5 w-5 text-primary" />
                Ranking Semanal
              </CardTitle>
            </CardHeader>
            <CardContent>
              {weeklyRanking.length === 0 ? (
                <div className="py-8 text-center text-muted-foreground">
                  No hay datos para esta semana
                </div>
              ) : (
                <div className="space-y-2">
                  {weeklyRanking.map((user, index) => (
                    <RankingRow
                      key={user.id}
                      position={index + 1}
                      user={{
                        name: user.name || user.username || "",
                        username: user.username || "",
                        image: user.image,
                      }}
                      points={user.weeklyPoints}
                      stats={{
                        predictions: user.weeklyPredictions,
                      }}
                    />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function RankingRow({
  position,
  user,
  points,
  stats,
}: {
  position: number;
  user: {
    name: string;
    username: string;
    image?: string | null;
  };
  points: number;
  stats?: {
    predictions?: number;
    accuracy?: number;
    streak?: number;
  };
}) {
  const getMedalIcon = () => {
    if (position === 1)
      return <Trophy className="h-6 w-6 text-yellow-500" />;
    if (position === 2)
      return <Medal className="h-6 w-6 text-gray-400" />;
    if (position === 3)
      return <Award className="h-6 w-6 text-amber-600" />;
    return null;
  };

  return (
    <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
      {/* Position */}
      <div className="w-12 text-center">
        {position <= 3 ? (
          getMedalIcon()
        ) : (
          <span className="text-lg font-bold text-muted-foreground">
            {position}
          </span>
        )}
      </div>

      {/* User Info */}
      <Avatar className="h-10 w-10">
        <AvatarImage src={user.image || ""} />
        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
      </Avatar>

      <div className="flex-1">
        <p className="font-semibold">{user.name}</p>
        <p className="text-sm text-muted-foreground">@{user.username}</p>
      </div>

      {/* Stats */}
      <div className="hidden md:flex gap-4 text-sm">
        {stats?.predictions !== undefined && (
          <div className="text-center">
            <p className="text-muted-foreground">Predicciones</p>
            <p className="font-semibold">{stats.predictions}</p>
          </div>
        )}
        {stats?.accuracy !== undefined && (
          <div className="text-center">
            <p className="text-muted-foreground">Precisión</p>
            <p className="font-semibold">{stats.accuracy}%</p>
          </div>
        )}
        {stats?.streak !== undefined && stats.streak > 0 && (
          <Badge variant="outline" className="gap-1">
            🔥 {stats.streak}
          </Badge>
        )}
      </div>

      {/* Points */}
      <div className="text-right">
        <Badge className="text-lg px-3 py-1 font-mono gradient-ranking">
          {points} pts
        </Badge>
      </div>
    </div>
  );
}
