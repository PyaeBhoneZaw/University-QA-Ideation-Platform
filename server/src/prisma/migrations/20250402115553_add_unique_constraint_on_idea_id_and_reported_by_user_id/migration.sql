/*
  Warnings:

  - A unique constraint covering the columns `[idea_id,reported_by_user_id]` on the table `reported_ideas` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "reported_ideas_idea_id_reported_by_user_id_key" ON "reported_ideas"("idea_id", "reported_by_user_id");
