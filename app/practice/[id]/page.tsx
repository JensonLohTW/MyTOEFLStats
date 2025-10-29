import { notFound } from 'next/navigation'
import { MainLayout } from '@/components/layout/main-layout'
import { PracticeDetail } from '@/components/practice/practice-detail'
import { getPracticeSession } from '@/lib/services/practice'

export default async function PracticeDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const session = await getPracticeSession(parseInt(params.id))

  if (!session) {
    notFound()
  }

  return (
    <MainLayout>
      <PracticeDetail session={session} />
    </MainLayout>
  )
}
