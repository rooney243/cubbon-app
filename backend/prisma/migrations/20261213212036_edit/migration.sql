/*
  Warnings:

  - You are about to drop the column `Describe` on the `todo` table. All the data in the column will be lost.
  - You are about to drop the column `Enclouser` on the `todo` table. All the data in the column will be lost.
  - You are about to drop the column `SMID` on the `todo` table. All the data in the column will be lost.
  - You are about to drop the column `TRID` on the `todo` table. All the data in the column will be lost.
  - Added the required column `describe` to the `todo` table without a default value. This is not possible if the table is not empty.
  - Added the required column `enclouser` to the `todo` table without a default value. This is not possible if the table is not empty.
  - Added the required column `smid` to the `todo` table without a default value. This is not possible if the table is not empty.
  - Added the required column `trid` to the `todo` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "todo" DROP COLUMN "Describe",
DROP COLUMN "Enclouser",
DROP COLUMN "SMID",
DROP COLUMN "TRID",
ADD COLUMN     "describe" TEXT NOT NULL,
ADD COLUMN     "enclouser" TEXT NOT NULL,
ADD COLUMN     "smid" TEXT NOT NULL,
ADD COLUMN     "trid" TEXT NOT NULL;
