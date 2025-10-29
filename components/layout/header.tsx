import Link from 'next/link'
import { BookOpen } from 'lucide-react'
import { ThemeToggle } from './theme-toggle'
import { Separator } from '@/components/ui/separator'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-primary" />
          <span className="font-bold text-xl">MyTOEFLStats</span>
        </Link>

        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              儀表板
            </Link>
            <Link
              href="/practice"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              練習記錄
            </Link>
            <Link
              href="/statistics"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              統計分析
            </Link>
            <Link
              href="/goals"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              目標管理
            </Link>
          </nav>

          <Separator orientation="vertical" className="h-6" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
