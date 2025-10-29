import { MainLayout } from '@/components/layout/main-layout'
import { PracticeForm } from '@/components/practice/practice-form'

export default function NewPracticePage() {
  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">新增練習記錄</h1>
          <p className="text-muted-foreground">記錄您的 TPO 練習數據</p>
        </div>

        <PracticeForm />
      </div>
    </MainLayout>
  )
}
