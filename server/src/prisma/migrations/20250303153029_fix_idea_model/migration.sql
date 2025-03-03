-- AddForeignKey
ALTER TABLE "ideas" ADD CONSTRAINT "ideas_Author_Id_fkey" FOREIGN KEY ("Author_Id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
