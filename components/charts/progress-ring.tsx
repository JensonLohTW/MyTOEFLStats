'use client'

import { Progress } from '@/components/ui/progress'

interface ProgressRingProps {
  current: number
  target: number
  label: string
}

export function ProgressRing({ current, target, label }: ProgressRingProps) {
  const percentage = Math.min((current / target) * 100, 100)

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="text-muted-foreground">
          {current}/{target}
        </span>
      </div>
      <Progress value={percentage} className="h-2" />
      <div className="text-xs text-muted-foreground text-right">
        {percentage.toFixed(0)}%
      </div>
    </div>
  )
}
