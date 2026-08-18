import z from 'zod';

export const QuestionSchema = z.object({
  text: z.string().min(1).max(300),
  type: z.enum(['BOOLEAN', 'INPUT', 'CHECKBOX']),
  booleanResponse: z.boolean().optional(),
  inputResponse: z.string().min(1).max(500).optional(),
  checkBoxResponse: z.array(z.object({
    text: z.string().min(1),
    checked: z.boolean(),
  })).optional(),
});
export const QuizSchema = z.object({
    title: z.string().min(1).max(200),
    questions: z.array(QuestionSchema).optional()
});

export type QuizDTO = z.infer<typeof QuizSchema>