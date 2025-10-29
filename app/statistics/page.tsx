import { MainLayout } from '@/components/layout/main-layout'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card'
import { ScoreTrendChart } from '@/components/charts/score-trend-chart'
import { ModuleRadarChart } from '@/components/charts/module-radar-chart'
import { getAllModulesStats, getTrendData } from '@/lib/services/statistics'
import { MODULE_NAMES } from '@/lib/types'

export default async function StatisticsPage() {
  const moduleStats = await getAllModulesStats()
  const trendData = await getTrendData()
  const radarData = moduleStats.map((stat) => ({
    module: MODULE_NAMES[stat.module],
    score: stat.averageScore,
    fullMark: 30,
  }))

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">統計分析</h1>
          <p className="text-muted-foreground">查看您的訓練數據與進度</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>分數趨勢</CardTitle>
              <CardDescription>各模塊的分數變化</CardDescription>
            </CardHeader>
            <CardContent>
              <ScoreTrendChart data={trendData} />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>模塊雷達圖</CardTitle>
              <CardDescription>各模塊平均分數對比</CardDescription>
            </CardHeader>
            <CardContent>
              <ModuleRadarChart data={radarData} />
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>模塊統計</CardTitle>
            <CardDescription>各模塊的詳細數據</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {moduleStats.map((stat) => (
                <div
                  key={stat.module}
                  className="border rounded-lg p-4 space-y-2"
                >
                  <h3 className="font-semibold">{MODULE_NAMES[stat.module]}</h3>
                  <div className="space-y-1 text-sm">
                    <p className="flex justify-between">
                      <span className="text-muted-foreground">平均分數</span>
                      <span className="font-medium">
                        {stat.averageScore.toFixed(1)}
                      </span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-muted-foreground">最高分數</span>
                      <span className="font-medium">{stat.bestScore}</span>
                    </p>
                    <p className="flex justify-between">
                      <span className="text-muted-foreground">練習次數</span>
                      <span className="font-medium">{stat.totalSessions}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
