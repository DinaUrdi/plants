-- CreateEnum
CREATE TYPE "Light" AS ENUM ('LOW', 'MEDIUM', 'BRIGHT');

-- CreateEnum
CREATE TYPE "CareDifficulty" AS ENUM ('EASY', 'MEDIUM', 'HARD');

-- CreateTable
CREATE TABLE "PlantSpecies" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "wateringIntervalDays" INTEGER,
    "fertilizingIntervalDays" INTEGER,
    "light" "Light" NOT NULL,
    "careDifficulty" "CareDifficulty" NOT NULL,
    "toxicity" BOOLEAN,

    CONSTRAINT "PlantSpecies_pkey" PRIMARY KEY ("id")
);
