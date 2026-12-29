CREATE TABLE "DomainOffer" (
    "id" TEXT NOT NULL,
    "domain" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "fee" INTEGER NOT NULL,
    "email" TEXT NOT NULL,
    "idea" TEXT,
    "status" TEXT NOT NULL DEFAULT 'offen',
    "ipHash" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "DomainOffer_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "DomainOffer_status_updatedAt_idx" ON "DomainOffer"("status", "updatedAt");
CREATE INDEX "DomainOffer_ipHash_createdAt_idx" ON "DomainOffer"("ipHash", "createdAt");
-- Eine Domain kann nur einmal zugesagt sein, auch bei zwei Klicks im selben Augenblick.
CREATE UNIQUE INDEX "DomainOffer_eine_zusage_je_domain" ON "DomainOffer"("domain") WHERE "status" IN ('zugesagt', 'bezahlt', 'uebergeben', 'fertig');
