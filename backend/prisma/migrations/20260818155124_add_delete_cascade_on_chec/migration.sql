-- DropForeignKey
ALTER TABLE "CheckBoxResponse" DROP CONSTRAINT "CheckBoxResponse_questionId_fkey";

-- AddForeignKey
ALTER TABLE "CheckBoxResponse" ADD CONSTRAINT "CheckBoxResponse_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "Question"("id") ON DELETE CASCADE ON UPDATE CASCADE;
