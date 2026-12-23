-- AlterTable
ALTER TABLE "Record" ADD COLUMN     "teamId" TEXT;

-- CreateIndex
CREATE INDEX "Record_teamId_idx" ON "Record"("teamId");

-- AddForeignKey
ALTER TABLE "Record" ADD CONSTRAINT "Record_teamId_fkey" FOREIGN KEY ("teamId") REFERENCES "team"("id") ON DELETE SET NULL ON UPDATE CASCADE;
