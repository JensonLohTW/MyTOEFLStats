import 'server-only'
import prisma from '@/lib/prisma'
import type { Module, ModuleStats, TrendData } from '@/lib/types'

export async function getModuleStats(
  module: Module
): Promise<ModuleStats | null> {
  const sessions = await prisma.practiceSession.findMany({
    where: { module },
    orderBy: { date: 'asc' },
  })

  if (sessions.length === 0) {
    return null
  }

  const validScores = sessions
    .filter((s) => s.totalScore !== null)
    .map((s) => s.totalScore as number)

  if (validScores.length === 0) {
    return null
  }

  const averageScore =
    validScores.reduce((sum, score) => sum + score, 0) / validScores.length
  const bestScore = Math.max(...validScores)
  const latestScore = validScores[validScores.length - 1]

  const firstScore = validScores[0]
  const improvement = latestScore - firstScore

  return {
    module,
    averageScore,
    totalSessions: sessions.length,
    bestScore,
    latestScore,
    improvement,
  }
}

export async function getAllModulesStats(): Promise<ModuleStats[]> {
  const modules: Module[] = ['reading', 'listening', 'speaking', 'writing']

  const stats = await Promise.all(
    modules.map(async (module) => {
      const stat = await getModuleStats(module)
      return (
        stat || {
          module,
          averageScore: 0,
          totalSessions: 0,
          bestScore: 0,
          latestScore: null,
          improvement: 0,
        }
      )
    })
  )

  return stats
}

export async function getTrendData(
  module?: Module,
  from?: Date,
  to?: Date
): Promise<TrendData[]> {
  const sessions = await prisma.practiceSession.findMany({
    where: {
      module,
      date: {
        gte: from,
        lte: to,
      },
      totalScore: {
        not: null,
      },
    },
    orderBy: {
      date: 'asc',
    },
  })

  return sessions.map((session) => ({
    date: session.date.toISOString().split('T')[0],
    score: session.totalScore as number,
    module: session.module as Module,
  }))
}

export async function getOverallStats() {
  const totalSessions = await prisma.practiceSession.count()

  const averageScoreResult = await prisma.practiceSession.aggregate({
    _avg: {
      totalScore: true,
    },
    where: {
      totalScore: {
        not: null,
      },
    },
  })

  const totalTimeSpent = await prisma.practiceSession.aggregate({
    _sum: {
      timeSpent: true,
    },
  })

  return {
    totalSessions,
    averageScore: averageScoreResult._avg.totalScore || 0,
    totalTimeSpent: totalTimeSpent._sum.timeSpent || 0,
  }
}
