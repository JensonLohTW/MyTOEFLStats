'use client'

import Link from 'next/link'
import { format } from 'date-fns'
import { zhTW } from 'date-fns/locale'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Eye } from 'lucide-react'
import type { PracticeSessionWithSections } from '@/lib/types'
import { MODULE_NAMES } from '@/lib/types'

interface PracticeListProps {
  sessions: PracticeSessionWithSections[]
}

export function PracticeList({ sessions }: PracticeListProps) {
  if (sessions.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="text-center py-12 text-muted-foreground">
            <p>尚無練習記錄</p>
            <Button asChild variant="outline" className="mt-4">
              <Link href="/practice/new">開始第一次練習</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="grid gap-4">
      {sessions.map((session) => (
        <Card key={session.id}>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <CardTitle className="flex items-center gap-2">
                  TPO {session.tpoNumber} -{' '}
                  {MODULE_NAMES[session.module as keyof typeof MODULE_NAMES]}
                  {session.totalScore && (
                    <Badge variant="secondary">{session.totalScore}/30</Badge>
                  )}
                </CardTitle>
                <CardDescription>
                  {format(new Date(session.date), 'PPP', { locale: zhTW })} •
                  耗時 {Math.round(session.timeSpent / 60)} 分鐘
                </CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/practice/${session.id}`}>
                  <Eye className="mr-2 h-4 w-4" />
                  查看
                </Link>
              </Button>
            </div>
          </CardHeader>
          {session.sections.length > 0 && (
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {session.sections.map((section) => (
                  <Badge key={section.id} variant="outline">
                    {section.sectionName}: {section.correctCount}/
                    {section.totalQuestions}
                  </Badge>
                ))}
              </div>
            </CardContent>
          )}
        </Card>
      ))}
    </div>
  )
}
