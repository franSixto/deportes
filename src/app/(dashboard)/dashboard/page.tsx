import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, Target, TrendingUp, Flame } from "lucide-react";
import { MatchCard } from "@/components/matches/match-card";

async function getUserStats(userId: string) {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: {
      totalPoints: true,
      totalPredictions: true,
      correctPredictions: true,
      accuracy: true,
      currentStreak: true,
    },
  });

  return user;
}

async function getUpcomingMatches() {
  const matches = await db.match.findMany({
    where: {
      status: "SCHEDULED",
      date: {
        gte: new Date(),
      },
    },
    include: {
      homeTeam: true,
      awayTeam: true,
      league: true,
      predictions: true,
    },
    orderBy: {
      date: "asc",
    },
    take: 10,
  });

  return matches;
}

async function getRecentMatches() {
  const matches = await db.match.findMany({
    where: {
      status: "FINISHED",
    },
    include: {
      homeTeam: true,
      awayTeam: true,
      league: true,
      predictions: true,
    },
    orderBy: {
      date: "desc",
    },
    take: 10,
  });

  return matches;
}

export default async function DashboardPage() {
  const session = await auth();
  const userId = session?.user?.id!;

  const [stats, upcomingMatches, recentMatches] = await Promise.all([
    getUserStats(userId),
    getUpcomingMatches(),
    getRecentMatches(),
  ]);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold mb-2">
          ¡Bienvenido, {session?.user?.name}!
        </h1>
        <p className="text-muted-foreground">
          Aquí puedes ver tus estadísticas y realizar nuevas predicciones
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Puntos Totales"
          value={stats?.totalPoints || 0}
          icon={<Trophy className="h-4 w-4 text-accent" />}
          gradient="gradient-ranking"
        />
        <StatsCard
          title="Predicciones"
          value={stats?.totalPredictions || 0}
          icon={<Target className="h-4 w-4 text-primary" />}
          gradient="gradient-primary"
        />
        <StatsCard
          title="Precisión"
          value={`${stats?.accuracy || 0}%`}
          icon={<TrendingUp className="h-4 w-4 text-secondary" />}
          gradient="gradient-success"
        />
        <StatsCard
          title="Racha Actual"
          value={stats?.currentStreak || 0}
          icon={<Flame className="h-4 w-4 text-destructive" />}
        />
      </div>

      {/* Matches Section */}
      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming">Próximos Partidos</TabsTrigger>
          <TabsTrigger value="recent">Resultados</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingMatches.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No hay partidos próximos disponibles
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {upcomingMatches.map((match) => {
                const userPrediction = match.predictions.find(
                  (p) => p.userId === userId
                );
                return (
                  <MatchCard
                    key={match.id}
                    match={match}
                    prediction={userPrediction}
                  />
                );
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="recent" className="space-y-4">
          {recentMatches.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                No hay resultados recientes
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {recentMatches.map((match) => {
                const userPrediction = match.predictions.find(
                  (p) => p.userId === userId
                );
                return (
                  <MatchCard
                    key={match.id}
                    match={match}
                    prediction={userPrediction}
                  />
                );
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function StatsCard({
  title,
  value,
  icon,
  gradient,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  gradient?: string;
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-mono">{value}</div>
      </CardContent>
    </Card>
  );
}
