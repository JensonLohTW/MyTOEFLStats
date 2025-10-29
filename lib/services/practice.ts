import 'server-only'
import prisma from '@/lib/prisma'
import type {
  CreatePracticeInput,
  PracticeSessionWithSections,
  Module,
} from '@/lib/types'

export async function createPracticeSession(
  data: CreatePracticeInput
): Promise<PracticeSessionWithSections> {
  return prisma.practiceSession.create({
    data: {
      date: data.date,
      tpoNumber: data.tpoNumber,
      module: data.module,
      totalScore: data.totalScore,
      timeSpent: data.timeSpent,
      notes: data.notes,
      sections: {
        create: data.sections,
      },
    },
    include: {
      sections: true,
    },
  })
}

export async function getPracticeSession(
  id: number
): Promise<PracticeSessionWithSections | null> {
  return prisma.practiceSession.findUnique({
    where: { id },
    include: {
      sections: true,
    },
  })
}

export async function getAllPracticeSessions(options?: {
  module?: Module
  limit?: number
  skip?: number
}): Promise<PracticeSessionWithSections[]> {
  return prisma.practiceSession.findMany({
    where: options?.module ? { module: options.module } : undefined,
    include: {
      sections: true,
    },
    orderBy: {
      date: 'desc',
    },
    take: options?.limit,
    skip: options?.skip,
  })
}

export async function updatePracticeSession(
  id: number,
  data: Partial<CreatePracticeInput>
): Promise<PracticeSessionWithSections> {
  const { sections, ...sessionData } = data

  return prisma.practiceSession.update({
    where: { id },
    data: {
      ...sessionData,
      sections: sections
        ? {
            deleteMany: {},
            create: sections,
          }
        : undefined,
    },
    include: {
      sections: true,
    },
  })
}

export async function deletePracticeSession(id: number): Promise<void> {
  await prisma.practiceSession.delete({
    where: { id },
  })
}

export async function getRecentPracticeSessions(
  limit: number = 10
): Promise<PracticeSessionWithSections[]> {
  return prisma.practiceSession.findMany({
    include: {
      sections: true,
    },
    orderBy: {
      date: 'desc',
    },
    take: limit,
  })
}

export async function getPracticeSessionsByModule(
  module: Module
): Promise<PracticeSessionWithSections[]> {
  return prisma.practiceSession.findMany({
    where: {
      module,
    },
    include: {
      sections: true,
    },
    orderBy: {
      date: 'desc',
    },
  })
}

export async function countPracticeSessions(
  module?: Module
): Promise<number> {
  return prisma.practiceSession.count({
    where: module ? { module } : undefined,
  })
}
