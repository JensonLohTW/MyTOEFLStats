-- CreateTable
CREATE TABLE "PracticeSession" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "date" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tpoNumber" INTEGER NOT NULL,
    "module" TEXT NOT NULL,
    "totalScore" REAL,
    "timeSpent" INTEGER NOT NULL,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "SectionResult" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "sessionId" INTEGER NOT NULL,
    "sectionName" TEXT NOT NULL,
    "correctCount" INTEGER NOT NULL,
    "totalQuestions" INTEGER NOT NULL,
    "score" REAL,
    CONSTRAINT "SectionResult_sessionId_fkey" FOREIGN KEY ("sessionId") REFERENCES "PracticeSession" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Goal" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "module" TEXT NOT NULL,
    "targetScore" REAL NOT NULL,
    "targetDate" DATETIME,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateIndex
CREATE INDEX "PracticeSession_date_idx" ON "PracticeSession"("date");

-- CreateIndex
CREATE INDEX "PracticeSession_module_idx" ON "PracticeSession"("module");

-- CreateIndex
CREATE INDEX "PracticeSession_tpoNumber_idx" ON "PracticeSession"("tpoNumber");

-- CreateIndex
CREATE INDEX "SectionResult_sessionId_idx" ON "SectionResult"("sessionId");

-- CreateIndex
CREATE INDEX "Goal_module_isActive_idx" ON "Goal"("module", "isActive");
