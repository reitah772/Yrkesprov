import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Hämtar alla pokemons från databasen
export async function getPokemons() {
  return await prisma.pokemon.findMany(); // hämtar alla rader
}