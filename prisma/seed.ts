import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed de la base de datos...");

  // Crear deportes
  const football = await prisma.sport.upsert({
    where: { slug: "football" },
    update: {},
    create: {
      name: "Fútbol",
      slug: "football",
      icon: "⚽",
      isActive: true,
    },
  });

  console.log("✅ Deportes creados");

  // Crear ligas
  const premierLeague = await prisma.league.upsert({
    where: { slug: "premier-league" },
    update: {},
    create: {
      name: "Premier League",
      slug: "premier-league",
      country: "Inglaterra",
      season: "2024/25",
      sportId: football.id,
      isActive: true,
    },
  });

  const laLiga = await prisma.league.upsert({
    where: { slug: "la-liga" },
    update: {},
    create: {
      name: "La Liga",
      slug: "la-liga",
      country: "España",
      season: "2024/25",
      sportId: football.id,
      isActive: true,
    },
  });

  console.log("✅ Ligas creadas");

  // Crear equipos de Premier League
  const teams = [
    { name: "Manchester City", slug: "manchester-city", leagueId: premierLeague.id },
    { name: "Arsenal", slug: "arsenal", leagueId: premierLeague.id },
    { name: "Liverpool", slug: "liverpool", leagueId: premierLeague.id },
    { name: "Chelsea", slug: "chelsea", leagueId: premierLeague.id },
    { name: "Manchester United", slug: "manchester-united", leagueId: premierLeague.id },
    { name: "Tottenham", slug: "tottenham", leagueId: premierLeague.id },
    // La Liga
    { name: "Real Madrid", slug: "real-madrid", leagueId: laLiga.id },
    { name: "Barcelona", slug: "barcelona", leagueId: laLiga.id },
    { name: "Atlético Madrid", slug: "atletico-madrid", leagueId: laLiga.id },
    { name: "Sevilla", slug: "sevilla", leagueId: laLiga.id },
  ];

  for (const team of teams) {
    await prisma.team.upsert({
      where: { slug: team.slug },
      update: {},
      create: team,
    });
  }

  console.log("✅ Equipos creados");

  // Crear partidos de ejemplo
  const now = new Date();
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(15, 0, 0, 0);

  const dayAfter = new Date(now);
  dayAfter.setDate(dayAfter.getDate() + 2);
  dayAfter.setHours(18, 0, 0, 0);

  const threeDays = new Date(now);
  threeDays.setDate(threeDays.getDate() + 3);
  threeDays.setHours(20, 0, 0, 0);

  const manCity = await prisma.team.findUnique({ where: { slug: "manchester-city" } });
  const arsenal = await prisma.team.findUnique({ where: { slug: "arsenal" } });
  const liverpool = await prisma.team.findUnique({ where: { slug: "liverpool" } });
  const chelsea = await prisma.team.findUnique({ where: { slug: "chelsea" } });
  const realMadrid = await prisma.team.findUnique({ where: { slug: "real-madrid" } });
  const barcelona = await prisma.team.findUnique({ where: { slug: "barcelona" } });

  if (manCity && arsenal && liverpool && chelsea && realMadrid && barcelona) {
    await prisma.match.create({
      data: {
        homeTeamId: manCity.id,
        awayTeamId: arsenal.id,
        leagueId: premierLeague.id,
        date: tomorrow,
        status: "SCHEDULED",
        round: 1,
      },
    });

    await prisma.match.create({
      data: {
        homeTeamId: liverpool.id,
        awayTeamId: chelsea.id,
        leagueId: premierLeague.id,
        date: dayAfter,
        status: "SCHEDULED",
        round: 1,
      },
    });

    await prisma.match.create({
      data: {
        homeTeamId: realMadrid.id,
        awayTeamId: barcelona.id,
        leagueId: laLiga.id,
        date: threeDays,
        status: "SCHEDULED",
        round: 1,
      },
    });

    console.log("✅ Partidos creados");
  }

  // Crear logros
  const achievements = [
    {
      name: "Primera Predicción",
      description: "Realiza tu primera predicción",
      icon: "🎯",
      points: 10,
      category: "inicio",
    },
    {
      name: "Predictor Activo",
      description: "Realiza 10 predicciones",
      icon: "📊",
      points: 50,
      category: "actividad",
    },
    {
      name: "Racha de 5",
      description: "Consigue 5 aciertos consecutivos",
      icon: "🔥",
      points: 100,
      category: "racha",
    },
    {
      name: "Racha de 10",
      description: "Consigue 10 aciertos consecutivos",
      icon: "⚡",
      points: 250,
      category: "racha",
    },
    {
      name: "Semana Perfecta",
      description: "Acierta todos los resultados de una semana",
      icon: "⭐",
      points: 500,
      category: "precision",
    },
    {
      name: "Experto",
      description: "Alcanza 80% de precisión con más de 20 predicciones",
      icon: "🎓",
      points: 300,
      category: "precision",
    },
  ];

  for (const achievement of achievements) {
    await prisma.achievement.upsert({
      where: { name: achievement.name },
      update: {},
      create: achievement,
    });
  }

  console.log("✅ Logros creados");

  console.log("🎉 Seed completado exitosamente!");
}

main()
  .catch((e) => {
    console.error("❌ Error en seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
