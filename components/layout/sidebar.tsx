'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Target,
  Book,
  Headphones,
  MessageSquare,
  PenTool
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'

const modules = [
  { name: '閱讀', icon: Book, module: 'reading', color: 'text-blue-500' },
  { name: '聽力', icon: Headphones, module: 'listening', color: 'text-green-500' },
  { name: '口說', icon: MessageSquare, module: 'speaking', color: 'text-orange-500' },
  { name: '寫作', icon: PenTool, module: 'writing', color: 'text-purple-500' },
]

const navigation = [
  { name: '儀表板', href: '/', icon: LayoutDashboard },
  { name: '練習記錄', href: '/practice', icon: BookOpen },
  { name: '統計分析', href: '/statistics', icon: BarChart3 },
  { name: '目標管理', href: '/goals', icon: Target },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden md:flex flex-col w-64 border-r bg-background">
      <div className="p-6">
        <h2 className="text-lg font-semibold mb-4">導航</h2>
        <nav className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-accent hover:text-accent-foreground'
                )}
              >
                <Icon className="h-4 w-4" />
                {item.name}
              </Link>
            )
          })}
        </nav>
      </div>

      <Separator />

      <div className="p-6">
        <h2 className="text-lg font-semibold mb-4">模塊</h2>
        <div className="space-y-2">
          {modules.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.module}
                className="flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm hover:bg-accent transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Icon className={cn('h-4 w-4', item.color)} />
                  <span>{item.name}</span>
                </div>
                <Badge variant="secondary" className="text-xs">
                  0/30
                </Badge>
              </div>
            )
          })}
        </div>
      </div>
    </aside>
  )
}
