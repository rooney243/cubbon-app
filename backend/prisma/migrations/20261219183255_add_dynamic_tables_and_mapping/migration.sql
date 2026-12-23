/*
  Warnings:

  - A unique constraint covering the columns `[tableId,name]` on the table `Column` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateTable
CREATE TABLE "ColumnValueMapping" (
    "id" TEXT NOT NULL,
    "sourceColumnId" TEXT NOT NULL,
    "targetColumnId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ColumnValueMapping_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ColumnValueMapping_sourceColumnId_idx" ON "ColumnValueMapping"("sourceColumnId");

-- CreateIndex
CREATE INDEX "ColumnValueMapping_targetColumnId_idx" ON "ColumnValueMapping"("targetColumnId");

-- CreateIndex
CREATE UNIQUE INDEX "ColumnValueMapping_sourceColumnId_targetColumnId_key" ON "ColumnValueMapping"("sourceColumnId", "targetColumnId");

-- CreateIndex
CREATE INDEX "Column_tableId_idx" ON "Column"("tableId");

-- CreateIndex
CREATE UNIQUE INDEX "Column_tableId_name_key" ON "Column"("tableId", "name");

-- CreateIndex
CREATE INDEX "Record_tableId_idx" ON "Record"("tableId");

-- AddForeignKey
ALTER TABLE "ColumnValueMapping" ADD CONSTRAINT "ColumnValueMapping_sourceColumnId_fkey" FOREIGN KEY ("sourceColumnId") REFERENCES "Column"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ColumnValueMapping" ADD CONSTRAINT "ColumnValueMapping_targetColumnId_fkey" FOREIGN KEY ("targetColumnId") REFERENCES "Column"("id") ON DELETE CASCADE ON UPDATE CASCADE;
