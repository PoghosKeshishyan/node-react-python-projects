/*
  Warnings:

  - You are about to drop the column `descr` on the `Slider` table. All the data in the column will be lost.
  - Added the required column `description` to the `Slider` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Slider" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "btn_text" TEXT NOT NULL,
    "btn_url" TEXT NOT NULL,
    "authorId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Slider_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Slider" ("authorId", "btn_text", "btn_url", "createdAt", "id", "image", "title", "updatedAt") SELECT "authorId", "btn_text", "btn_url", "createdAt", "id", "image", "title", "updatedAt" FROM "Slider";
DROP TABLE "Slider";
ALTER TABLE "new_Slider" RENAME TO "Slider";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
