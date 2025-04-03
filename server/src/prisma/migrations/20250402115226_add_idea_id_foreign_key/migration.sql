-- AddForeignKey
ALTER TABLE "reported_ideas" ADD CONSTRAINT "reported_ideas_idea_id_fkey" FOREIGN KEY ("idea_id") REFERENCES "ideas"("id") ON DELETE CASCADE ON UPDATE CASCADE;
