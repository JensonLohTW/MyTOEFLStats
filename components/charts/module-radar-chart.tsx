'use client'

import { useTheme } from 'next-themes'
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts'
import type { RadarData } from '@/lib/types'

interface ModuleRadarChartProps {
  data: RadarData[]
}

export function ModuleRadarChart({ data }: ModuleRadarChartProps) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart data={data}>
        <PolarGrid stroke={isDark ? '#374151' : '#E5E7EB'} />
        <PolarAngleAxis
          dataKey="module"
          stroke={isDark ? '#9CA3AF' : '#6B7280'}
          style={{ fontSize: 12 }}
        />
        <PolarRadiusAxis
          domain={[0, 30]}
          stroke={isDark ? '#9CA3AF' : '#6B7280'}
          style={{ fontSize: 12 }}
        />
        <Radar
          name="分數"
          dataKey="score"
          stroke={isDark ? '#60A5FA' : '#3B82F6'}
          fill={isDark ? '#60A5FA' : '#3B82F6'}
          fillOpacity={0.6}
        />
      </RadarChart>
    </ResponsiveContainer>
  )
}
