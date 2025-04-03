-- CreateEnum
CREATE TYPE "ReportedIdeaStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- AlterTable
ALTER TABLE "users" ADD COLUMN     "is_blocked" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "is_disabled" BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE "reported_ideas" (
    "id" SERIAL NOT NULL,
    "idea_id" INTEGER NOT NULL,
    "reported_by_user_id" INTEGER NOT NULL,
    "reason" TEXT NOT NULL DEFAULT '',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" TEXT NOT NULL DEFAULT 'pending',

    CONSTRAINT "reported_ideas_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "reported_ideas" ADD CONSTRAINT "reported_ideas_reported_by_user_id_fkey" FOREIGN KEY ("reported_by_user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
