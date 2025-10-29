import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('開始填充種子數據...')

  // 創建示例目標
  const readingGoal = await prisma.goal.create({
    data: {
      module: 'reading',
      targetScore: 28,
      targetDate: new Date('2025-12-31'),
      isActive: true,
    },
  })

  const listeningGoal = await prisma.goal.create({
    data: {
      module: 'listening',
      targetScore: 27,
      targetDate: new Date('2025-12-31'),
      isActive: true,
    },
  })

  console.log('目標創建完成:', { readingGoal, listeningGoal })

  // 創建示例練習記錄
  const practice1 = await prisma.practiceSession.create({
    data: {
      date: new Date('2025-10-20'),
      tpoNumber: 54,
      module: 'reading',
      totalScore: 24,
      timeSpent: 3240,
      notes: '第一次練習 TPO 54 閱讀',
      sections: {
        create: [
          { sectionName: 'Passage 1', correctCount: 12, totalQuestions: 14 },
          { sectionName: 'Passage 2', correctCount: 10, totalQuestions: 13 },
          { sectionName: 'Passage 3', correctCount: 11, totalQuestions: 13 },
        ],
      },
    },
    include: {
      sections: true,
    },
  })

  const practice2 = await prisma.practiceSession.create({
    data: {
      date: new Date('2025-10-22'),
      tpoNumber: 55,
      module: 'listening',
      totalScore: 22,
      timeSpent: 2760,
      notes: 'TPO 55 聽力練習',
      sections: {
        create: [
          {
            sectionName: 'Conversation 1',
            correctCount: 5,
            totalQuestions: 5,
          },
          { sectionName: 'Lecture 1', correctCount: 4, totalQuestions: 6 },
          { sectionName: 'Lecture 2', correctCount: 5, totalQuestions: 6 },
          {
            sectionName: 'Conversation 2',
            correctCount: 4,
            totalQuestions: 5,
          },
          { sectionName: 'Lecture 3', correctCount: 5, totalQuestions: 6 },
          { sectionName: 'Lecture 4', correctCount: 4, totalQuestions: 6 },
        ],
      },
    },
    include: {
      sections: true,
    },
  })

  console.log('練習記錄創建完成:', { practice1, practice2 })
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
