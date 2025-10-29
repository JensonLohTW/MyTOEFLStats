import 'server-only'
import prisma from '@/lib/prisma'
import type { Module } from '@/lib/types'

export async function createGoal(data: {
  module: Module
  targetScore: number
  targetDate?: Date
}) {
  return prisma.goal.create({
    data: {
      module: data.module,
      targetScore: data.targetScore,
      targetDate: data.targetDate,
      isActive: true,
    },
  })
}

export async function getActiveGoals() {
  return prisma.goal.findMany({
    where: {
      isActive: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })
}

export async function getGoalByModule(module: Module) {
  return prisma.goal.findFirst({
    where: {
      module,
      isActive: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })
}

export async function updateGoal(
  id: number,
  data: {
    targetScore?: number
    targetDate?: Date
    isActive?: boolean
  }
) {
  return prisma.goal.update({
    where: { id },
    data,
  })
}

export async function deleteGoal(id: number) {
  await prisma.goal.delete({
    where: { id },
  })
}

export async function deactivateGoal(id: number) {
  return prisma.goal.update({
    where: { id },
    data: {
      isActive: false,
    },
  })
}
