import { MainLayout } from '@/components/layout/main-layout'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import Link from 'next/link'
import { getAllPracticeSessions } from '@/lib/services/practice'
import { PracticeList } from '@/components/practice/practice-list'

export default async function PracticePage() {
  const sessions = await getAllPracticeSessions({ limit: 50 })

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">練習記錄</h1>
            <p className="text-muted-foreground">管理您的 TPO 練習歷史</p>
          </div>
          <Button asChild>
            <Link href="/practice/new">
              <Plus className="mr-2 h-4 w-4" />
              新增練習
            </Link>
          </Button>
        </div>

        <PracticeList sessions={sessions} />
      </div>
    </MainLayout>
  )
}
