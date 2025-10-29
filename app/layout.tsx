import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/providers'
import './globals.css'

export const metadata: Metadata = {
  title: 'MyTOEFLStats - TOEFL 訓練進度追蹤系統',
  description: '追蹤個人 TOEFL 訓練進度，包含聽力、口說、閱讀、寫作四個模塊',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-TW" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
