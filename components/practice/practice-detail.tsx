'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { format } from 'date-fns'
import { zhTW } from 'date-fns/locale'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { ArrowLeft, Trash2 } from 'lucide-react'
import { deletePracticeAction } from '@/app/actions/practice'
import type { PracticeSessionWithSections } from '@/lib/types'
import { MODULE_NAMES } from '@/lib/types'

interface PracticeDetailProps {
  session: PracticeSessionWithSections
}

export function PracticeDetail({ session }: PracticeDetailProps) {
  const router = useRouter()
  const [deleting, setDeleting] = useState(false)

  const handleDelete = async () => {
    if (!confirm('確定要刪除此練習記錄嗎？')) {
      return
    }

    setDeleting(true)
    try {
      await deletePracticeAction(session.id)
    } catch {
      alert('刪除失敗，請重試')
      setDeleting(false)
    }
  }

  const accuracyRate =
    session.sections.length > 0
      ? (
          (session.sections.reduce((sum, s) => sum + s.correctCount, 0) /
            session.sections.reduce((sum, s) => sum + s.totalQuestions, 0)) *
          100
        ).toFixed(1)
      : '0'

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => router.back()}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">
            TPO {session.tpoNumber} -{' '}
            {MODULE_NAMES[session.module as keyof typeof MODULE_NAMES]}
          </h1>
          <p className="text-muted-foreground">
            {format(new Date(session.date), 'PPP', { locale: zhTW })}
          </p>
        </div>
        <Button
          variant="destructive"
          onClick={handleDelete}
          disabled={deleting}
        >
          <Trash2 className="mr-2 h-4 w-4" />
          {deleting ? '刪除中...' : '刪除'}
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {session.totalScore && (
          <Card>
            <CardHeader>
              <CardTitle>總分</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{session.totalScore}/30</div>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>耗時</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {Math.round(session.timeSpent / 60)} 分鐘
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>正確率</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{accuracyRate}%</div>
          </CardContent>
        </Card>
      </div>

      {session.sections.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>各部分表現</CardTitle>
            <CardDescription>詳細的答題情況</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {session.sections.map((section, index) => (
                <div key={section.id}>
                  {index > 0 && <Separator className="my-4" />}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">{section.sectionName}</h3>
                      <p className="text-sm text-muted-foreground">
                        答對 {section.correctCount} / 總共{' '}
                        {section.totalQuestions} 題
                      </p>
                    </div>
                    <Badge
                      variant={
                        section.correctCount / section.totalQuestions >= 0.8
                          ? 'default'
                          : 'secondary'
                      }
                    >
                      {(
                        (section.correctCount / section.totalQuestions) *
                        100
                      ).toFixed(0)}
                      %
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {session.notes && (
        <Card>
          <CardHeader>
            <CardTitle>備註</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap">{session.notes}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
