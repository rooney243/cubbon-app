/*
  Warnings:

  - Added the required column `Enclouser` to the `todo` table without a default value. This is not possible if the table is not empty.
  - Added the required column `SMID` to the `todo` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "todo" ADD COLUMN     "Enclouser" TEXT NOT NULL,
ADD COLUMN     "SMID" TEXT NOT NULL;
