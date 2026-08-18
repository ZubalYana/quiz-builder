import { prisma } from "../../config/prisma";
import type { QuizDTO } from "./quizzesSchema";

export const quizzesRepository = {
  async create(data: QuizDTO) {
    return await prisma.quiz.create({
      data: {
        title: data.title,
        
        ...(data.questions && {
          questions: {
            create: data.questions.map((q) => ({
              text: q.text,
              type: q.type as "BOOLEAN" | "INPUT" | "CHECKBOX",
              
              ...(q.booleanResponse !== undefined && { booleanResponse: q.booleanResponse }),
              ...(q.inputResponse !== undefined && { inputResponse: q.inputResponse }),
              ...(q.checkBoxResponse !== undefined && { 
                checkBoxResponse: { create: q.checkBoxResponse } 
              }),
            })),
          },
        }),
        
      },
      include: { questions: true },
    });
  },
  
  async getAll() {
    const quizzes = await prisma.quiz.findMany({
      include: { questions: { include: { checkBoxResponse: true } } },
    });
    return quizzes.map((quiz) => ({
      id: quiz.id,
      title: quiz.title,
      numberOfQuestions: quiz.questions.length,
    }));
  },
  
  async getById(id: string) {
    return await prisma.quiz.findUnique({
      where: { id },
      include: { questions: { include: { checkBoxResponse: true } } },
    });
  },
  
  async delete(id: string) {
    return await prisma.quiz.delete({ where: { id } });
  },
};