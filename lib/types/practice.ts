import type { PracticeSession, SectionResult } from '@prisma/client'

export type Module = 'reading' | 'listening' | 'speaking' | 'writing'

export const MODULES: Module[] = ['reading', 'listening', 'speaking', 'writing']

export const MODULE_NAMES: Record<Module, string> = {
  reading: '閱讀',
  listening: '聽力',
  speaking: '口說',
  writing: '寫作',
}

export interface CreatePracticeInput {
  date: Date
  tpoNumber: number
  module: Module
  totalScore?: number
  timeSpent: number
  notes?: string
  sections: CreateSectionInput[]
}

export interface CreateSectionInput {
  sectionName: string
  correctCount: number
  totalQuestions: number
  score?: number
}

export type PracticeSessionWithSections = PracticeSession & {
  sections: SectionResult[]
}

export interface PracticeStats {
  totalSessions: number
  averageScore: number
  totalTimeSpent: number
  bestScore: number
  recentSessions: PracticeSessionWithSections[]
}
