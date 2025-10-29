'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Plus, Trash2 } from 'lucide-react'
import { createPracticeAction } from '@/app/actions/practice'
import { MODULES, MODULE_NAMES } from '@/lib/types'
import type { CreateSectionInput } from '@/lib/types'

export function PracticeForm() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [tpoNumber, setTpoNumber] = useState('')
  const [module, setModule] = useState('')
  const [totalScore, setTotalScore] = useState('')
  const [timeSpent, setTimeSpent] = useState('')
  const [notes, setNotes] = useState('')
  const [sections, setSections] = useState<CreateSectionInput[]>([
    { sectionName: '', correctCount: 0, totalQuestions: 0 },
  ])

  const addSection = () => {
    setSections([
      ...sections,
      { sectionName: '', correctCount: 0, totalQuestions: 0 },
    ])
  }

  const removeSection = (index: number) => {
    setSections(sections.filter((_, i) => i !== index))
  }

  const updateSection = (
    index: number,
    field: keyof CreateSectionInput,
    value: string | number
  ) => {
    const newSections = [...sections]
    newSections[index] = { ...newSections[index], [field]: value }
    setSections(newSections)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const result = await createPracticeAction({
        date: new Date(date),
        tpoNumber: parseInt(tpoNumber),
        module: module as 'reading' | 'listening' | 'speaking' | 'writing',
        totalScore: totalScore ? parseFloat(totalScore) : undefined,
        timeSpent: parseInt(timeSpent) * 60,
        notes: notes || undefined,
        sections: sections.filter((s) => s.sectionName && s.totalQuestions > 0),
      })

      if (result.success) {
        router.push('/practice')
      } else {
        alert(result.error)
      }
    } catch {
      alert('提交失敗，請重試')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>基本信息</CardTitle>
          <CardDescription>填寫練習的基本資料</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">練習日期</Label>
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tpoNumber">TPO 編號</Label>
              <Input
                id="tpoNumber"
                type="number"
                min="1"
                value={tpoNumber}
                onChange={(e) => setTpoNumber(e.target.value)}
                placeholder="例如：54"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="module">模塊</Label>
            <Select value={module} onValueChange={setModule} required>
              <SelectTrigger id="module">
                <SelectValue placeholder="選擇模塊" />
              </SelectTrigger>
              <SelectContent>
                {MODULES.map((mod) => (
                  <SelectItem key={mod} value={mod}>
                    {MODULE_NAMES[mod]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="totalScore">總分（0-30）</Label>
              <Input
                id="totalScore"
                type="number"
                min="0"
                max="30"
                step="0.1"
                value={totalScore}
                onChange={(e) => setTotalScore(e.target.value)}
                placeholder="選填"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="timeSpent">耗時（分鐘）</Label>
              <Input
                id="timeSpent"
                type="number"
                min="1"
                value={timeSpent}
                onChange={(e) => setTimeSpent(e.target.value)}
                placeholder="例如：54"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">備註</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="記錄本次練習的心得或筆記"
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>各部分表現</CardTitle>
              <CardDescription>記錄每個部分的答題情況</CardDescription>
            </div>
            <Button type="button" variant="outline" size="sm" onClick={addSection}>
              <Plus className="mr-2 h-4 w-4" />
              添加部分
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {sections.map((section, index) => (
            <div key={index} className="flex gap-4 items-end">
              <div className="flex-1 space-y-2">
                <Label htmlFor={`section-name-${index}`}>部分名稱</Label>
                <Input
                  id={`section-name-${index}`}
                  value={section.sectionName}
                  onChange={(e) =>
                    updateSection(index, 'sectionName', e.target.value)
                  }
                  placeholder="例如：Passage 1"
                />
              </div>

              <div className="w-32 space-y-2">
                <Label htmlFor={`correct-${index}`}>答對</Label>
                <Input
                  id={`correct-${index}`}
                  type="number"
                  min="0"
                  value={section.correctCount || ''}
                  onChange={(e) =>
                    updateSection(index, 'correctCount', parseInt(e.target.value) || 0)
                  }
                />
              </div>

              <div className="w-32 space-y-2">
                <Label htmlFor={`total-${index}`}>總題數</Label>
                <Input
                  id={`total-${index}`}
                  type="number"
                  min="1"
                  value={section.totalQuestions || ''}
                  onChange={(e) =>
                    updateSection(index, 'totalQuestions', parseInt(e.target.value) || 0)
                  }
                />
              </div>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeSection(index)}
                disabled={sections.length === 1}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex gap-4 justify-end">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={loading}
        >
          取消
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? '保存中...' : '保存練習'}
        </Button>
      </div>
    </form>
  )
}
