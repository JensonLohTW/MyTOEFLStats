'use client'

import { useTheme } from 'next-themes'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import type { TrendData } from '@/lib/types'
import { MODULE_NAMES } from '@/lib/types'

interface ScoreTrendChartProps {
  data: TrendData[]
}

export function ScoreTrendChart({ data }: ScoreTrendChartProps) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const colors = {
    reading: isDark ? '#60A5FA' : '#3B82F6',
    listening: isDark ? '#34D399' : '#10B981',
    speaking: isDark ? '#FB923C' : '#F97316',
    writing: isDark ? '#C084FC' : '#A855F7',
  }

  const groupedData = data.reduce((acc, item) => {
    const existing = acc.find((d) => d.date === item.date)
    if (existing) {
      existing[item.module] = item.score
    } else {
      acc.push({ date: item.date, [item.module]: item.score })
    }
    return acc
  }, [] as Record<string, number | string>[])

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={groupedData}>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke={isDark ? '#374151' : '#E5E7EB'}
        />
        <XAxis
          dataKey="date"
          stroke={isDark ? '#9CA3AF' : '#6B7280'}
          style={{ fontSize: 12 }}
        />
        <YAxis
          domain={[0, 30]}
          stroke={isDark ? '#9CA3AF' : '#6B7280'}
          style={{ fontSize: 12 }}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: isDark ? '#1F2937' : '#FFFFFF',
            borderColor: isDark ? '#374151' : '#E5E7EB',
            color: isDark ? '#F9FAFB' : '#111827',
          }}
        />
        <Legend />
        {Object.keys(MODULE_NAMES).map((module) => (
          <Line
            key={module}
            type="monotone"
            dataKey={module}
            name={MODULE_NAMES[module as keyof typeof MODULE_NAMES]}
            stroke={colors[module as keyof typeof colors]}
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
}
