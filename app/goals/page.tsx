import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { getActiveGoals } from '@/lib/services/goals'
import { MODULE_NAMES } from '@/lib/types'
import { ProgressRing } from '@/components/charts/progress-ring'

export default async function GoalsPage() {
  const goals = await getActiveGoals()

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">目標管理</h1>
            <p className="text-muted-foreground">設定並追蹤您的學習目標</p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            新增目標
          </Button>
        </div>

        {goals.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-12 text-muted-foreground">
                <p>尚未設定任何目標</p>
                <Button variant="outline" className="mt-4">
                  設定第一個目標
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {goals.map((goal) => (
              <Card key={goal.id}>
                <CardHeader>
                  <CardTitle>
                    {MODULE_NAMES[goal.module as keyof typeof MODULE_NAMES]} 目標
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ProgressRing
                    current={0}
                    target={goal.targetScore}
                    label="目標分數"
                  />
                  {goal.targetDate && (
                    <p className="text-sm text-muted-foreground mt-4">
                      目標日期：
                      {new Date(goal.targetDate).toLocaleDateString('zh-TW')}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  )
}
