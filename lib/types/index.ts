export * from './practice'
export * from './statistics'

export interface Goal {
  id: number
  module: string
  targetScore: number
  targetDate: Date | null
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}
