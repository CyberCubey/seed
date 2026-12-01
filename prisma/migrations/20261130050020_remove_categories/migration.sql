-- Remove category data and relation from the database
PRAGMA foreign_keys=OFF;

CREATE TABLE "new_Car" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "model" TEXT NOT NULL,
    "brandId" INTEGER NOT NULL,
    CONSTRAINT "Car_brandId_fkey" FOREIGN KEY ("brandId") REFERENCES "Brand" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

INSERT INTO "new_Car" ("id", "model", "brandId")
SELECT "id", "model", "brandId" FROM "Car";

DROP TABLE "Car";
ALTER TABLE "new_Car" RENAME TO "Car";
DROP TABLE IF EXISTS "Category";

PRAGMA foreign_keys=ON;
