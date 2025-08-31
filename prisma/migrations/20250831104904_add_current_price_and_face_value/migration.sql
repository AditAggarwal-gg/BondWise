/*
  Warnings:

  - Added the required column `currentPrice` to the `Bond` table without a default value. This is not possible if the table is not empty.
  - Added the required column `faceValue` to the `Bond` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Bond" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "isin" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "issuer" TEXT NOT NULL,
    "issueSize" REAL NOT NULL,
    "yield" REAL NOT NULL,
    "couponRate" REAL NOT NULL,
    "maturityDate" DATETIME NOT NULL,
    "creditRating" TEXT NOT NULL,
    "currentPrice" REAL NOT NULL,
    "faceValue" REAL NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Bond" ("couponRate", "createdAt", "creditRating", "id", "isin", "issueSize", "issuer", "maturityDate", "name", "yield") SELECT "couponRate", "createdAt", "creditRating", "id", "isin", "issueSize", "issuer", "maturityDate", "name", "yield" FROM "Bond";
DROP TABLE "Bond";
ALTER TABLE "new_Bond" RENAME TO "Bond";
CREATE UNIQUE INDEX "Bond_isin_key" ON "Bond"("isin");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
