const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.pokemon.createMany({
    data: [
      { pokemon: "charmander", weight: 10, height: 80, base_experience: 3 },
      { pokemon: "bulbasaur", weight: 14, height: 90, base_experience: 2 },
      { pokemon: "abra", weight: 9, height: 100, base_experience: 3 }
    ],
  });
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());