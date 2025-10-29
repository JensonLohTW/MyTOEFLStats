'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import {
  createPracticeSession,
  deletePracticeSession,
  updatePracticeSession,
} from '@/lib/services/practice'
import type { CreatePracticeInput } from '@/lib/types'

export async function createPracticeAction(data: CreatePracticeInput) {
  try {
    const session = await createPracticeSession(data)
    revalidatePath('/practice')
    revalidatePath('/')
    return { success: true, data: session }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : '創建失敗',
    }
  }
}

export async function updatePracticeAction(
  id: number,
  data: Partial<CreatePracticeInput>
) {
  try {
    const session = await updatePracticeSession(id, data)
    revalidatePath('/practice')
    revalidatePath(`/practice/${id}`)
    revalidatePath('/')
    return { success: true, data: session }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : '更新失敗',
    }
  }
}

export async function deletePracticeAction(id: number) {
  try {
    await deletePracticeSession(id)
    revalidatePath('/practice')
    revalidatePath('/')
    redirect('/practice')
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : '刪除失敗',
    }
  }
}
