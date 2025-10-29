import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">儀表板</h1>
            <p className="text-muted-foreground">
              追蹤您的 TOEFL 訓練進度
            </p>
          </div>
          <Button asChild>
            <Link href="/practice/new">
              <Plus className="mr-2 h-4 w-4" />
              新增練習
            </Link>
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader>
              <CardTitle>總練習次數</CardTitle>
              <CardDescription>累計完成的練習</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>平均分數</CardTitle>
              <CardDescription>所有模塊平均</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">-</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>總練習時間</CardTitle>
              <CardDescription>累計訓練時長</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0 小時</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>本週練習</CardTitle>
              <CardDescription>最近七天</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>最近練習記錄</CardTitle>
            <CardDescription>查看最近的訓練歷史</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-12 text-muted-foreground">
              <p>尚無練習記錄</p>
              <Button asChild variant="outline" className="mt-4">
                <Link href="/practice/new">開始第一次練習</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </MainLayout>
  )
}
