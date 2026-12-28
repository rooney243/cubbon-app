/*
  Warnings:

  - You are about to drop the column `createdAt` on the `ColumnValueMapping` table. All the data in the column will be lost.
  - You are about to drop the column `sourceColumnId` on the `ColumnValueMapping` table. All the data in the column will be lost.
  - You are about to drop the column `targetColumnId` on the `ColumnValueMapping` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `ColumnValueMapping` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[tableId,position]` on the table `Column` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[sourceOptionId,targetOptionId]` on the table `ColumnValueMapping` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[name]` on the table `Table` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `sourceOptionId` to the `ColumnValueMapping` table without a default value. This is not possible if the table is not empty.
  - Added the required column `targetOptionId` to the `ColumnValueMapping` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ColumnType" AS ENUM ('TEXT', 'NUMBER', 'DATE', 'SELECT', 'BOOLEAN');

-- DropForeignKey
ALTER TABLE "ColumnValueMapping" DROP CONSTRAINT "ColumnValueMapping_sourceColumnId_fkey";

-- DropForeignKey
ALTER TABLE "ColumnValueMapping" DROP CONSTRAINT "ColumnValueMapping_targetColumnId_fkey";

-- DropIndex
DROP INDEX "ColumnValueMapping_sourceColumnId_idx";

-- DropIndex
DROP INDEX "ColumnValueMapping_sourceColumnId_targetColumnId_key";

-- DropIndex
DROP INDEX "ColumnValueMapping_targetColumnId_idx";

-- AlterTable
ALTER TABLE "Column" ADD COLUMN     "isRequired" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "position" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "type" "ColumnType" NOT NULL DEFAULT 'TEXT';

-- AlterTable
ALTER TABLE "ColumnValueMapping" DROP COLUMN "createdAt",
DROP COLUMN "sourceColumnId",
DROP COLUMN "targetColumnId",
DROP COLUMN "updatedAt",
ADD COLUMN     "sourceOptionId" TEXT NOT NULL,
ADD COLUMN     "targetOptionId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "RecordValue" ALTER COLUMN "value" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Table" ALTER COLUMN "description" DROP NOT NULL;

-- CreateTable
CREATE TABLE "ColumnOption" (
    "id" TEXT NOT NULL,
    "columnId" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "ColumnOption_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ColumnOption_columnId_value_key" ON "ColumnOption"("columnId", "value");

-- CreateIndex
CREATE UNIQUE INDEX "Column_tableId_position_key" ON "Column"("tableId", "position");

-- CreateIndex
CREATE INDEX "ColumnValueMapping_targetOptionId_idx" ON "ColumnValueMapping"("targetOptionId");

-- CreateIndex
CREATE INDEX "ColumnValueMapping_sourceOptionId_idx" ON "ColumnValueMapping"("sourceOptionId");

-- CreateIndex
CREATE UNIQUE INDEX "ColumnValueMapping_sourceOptionId_targetOptionId_key" ON "ColumnValueMapping"("sourceOptionId", "targetOptionId");

-- CreateIndex
CREATE UNIQUE INDEX "Table_name_key" ON "Table"("name");

-- AddForeignKey
ALTER TABLE "ColumnOption" ADD CONSTRAINT "ColumnOption_columnId_fkey" FOREIGN KEY ("columnId") REFERENCES "Column"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ColumnValueMapping" ADD CONSTRAINT "ColumnValueMapping_sourceOptionId_fkey" FOREIGN KEY ("sourceOptionId") REFERENCES "ColumnOption"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ColumnValueMapping" ADD CONSTRAINT "ColumnValueMapping_targetOptionId_fkey" FOREIGN KEY ("targetOptionId") REFERENCES "ColumnOption"("id") ON DELETE CASCADE ON UPDATE CASCADE;
