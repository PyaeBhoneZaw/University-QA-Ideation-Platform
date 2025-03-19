-- AlterTable
ALTER TABLE "ideas" ADD COLUMN     "views" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "views" INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "acadmic_years" (
    "Id" SERIAL NOT NULL,
    "ACYear" TEXT NOT NULL,
    "Start_Date" TIMESTAMP(6) NOT NULL,
    "Closure_Date" TIMESTAMP(6) NOT NULL,
    "Final_Date" TIMESTAMP(6) NOT NULL,

    CONSTRAINT "acadmic_years_pkey" PRIMARY KEY ("Id")
);

-- CreateIndex
CREATE UNIQUE INDEX "acadmic_years_ACYear_key" ON "acadmic_years"("ACYear");
