/*
  Warnings:

  - You are about to drop the column `image` on the `Footer_feedback` table. All the data in the column will be lost.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Footer_feedback" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "address" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "btn_text" TEXT NOT NULL
);
INSERT INTO "new_Footer_feedback" ("address", "btn_text", "id", "phone") SELECT "address", "btn_text", "id", "phone" FROM "Footer_feedback";
DROP TABLE "Footer_feedback";
ALTER TABLE "new_Footer_feedback" RENAME TO "Footer_feedback";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
