import type { Module } from './practice'

export interface ModuleStats {
  module: Module
  averageScore: number
  totalSessions: number
  bestScore: number
  latestScore: number | null
  improvement: number
}

export interface TrendData {
  date: string
  score: number
  module: Module
}

export interface RadarData {
  module: string
  score: number
  fullMark: number
}

export interface TimeRangeStats {
  from: Date
  to: Date
  modules: ModuleStats[]
  trends: TrendData[]
}
