/*
  Warnings:

  - You are about to drop the column `inputReponse` on the `Question` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Question" DROP COLUMN "inputReponse",
ADD COLUMN     "inputResponse" TEXT;
