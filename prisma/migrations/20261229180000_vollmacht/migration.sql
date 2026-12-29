-- CreateTable
CREATE TABLE "Mandate" (
    "id" TEXT NOT NULL,
    "ownerEmail" TEXT NOT NULL,
    "helper" TEXT NOT NULL,
    "kind" TEXT NOT NULL DEFAULT 'helfer',
    "rules" JSONB NOT NULL,
    "validUntil" TEXT NOT NULL,
    "signature" TEXT NOT NULL,
    "signedAt" TIMESTAMP(3) NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "dismissed" JSONB NOT NULL DEFAULT '{}',
    "revokedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Mandate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MandateRequest" (
    "id" TEXT NOT NULL,
    "mandateId" TEXT NOT NULL,
    "action" TEXT NOT NULL,
    "what" TEXT NOT NULL,
    "cents" INTEGER,
    "partner" TEXT,
    "reason" TEXT,
    "rule" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "decidedBy" TEXT,
    "signature" TEXT,
    "decidedAt" TIMESTAMP(3),
    "result" TEXT,
    "resultCents" INTEGER,
    "resultRef" TEXT,
    "resultAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MandateRequest_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Mandate_tokenHash_key" ON "Mandate"("tokenHash");

-- CreateIndex
CREATE INDEX "Mandate_ownerEmail_idx" ON "Mandate"("ownerEmail");

-- CreateIndex
CREATE INDEX "MandateRequest_mandateId_createdAt_idx" ON "MandateRequest"("mandateId", "createdAt");

-- CreateIndex
CREATE INDEX "MandateRequest_mandateId_status_createdAt_idx" ON "MandateRequest"("mandateId", "status", "createdAt");

-- AddForeignKey
ALTER TABLE "MandateRequest" ADD CONSTRAINT "MandateRequest_mandateId_fkey" FOREIGN KEY ("mandateId") REFERENCES "Mandate"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
