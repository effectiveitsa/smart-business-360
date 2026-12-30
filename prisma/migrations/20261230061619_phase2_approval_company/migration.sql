-- AlterTable
ALTER TABLE "Approval" ADD COLUMN     "companyId" TEXT,
ADD COLUMN     "decidedAt" TIMESTAMP(3),
ADD COLUMN     "decidedByName" TEXT;
