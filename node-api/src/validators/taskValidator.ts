import { z } from 'zod';

export const SUPPORTED_LANGUAGES = ['pt', 'en', 'es'] as const;
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const createTaskSchema = z.object({
  text: z.string().min(1, 'Field "text" is required'),
  lang: z.enum(SUPPORTED_LANGUAGES, {
    errorMap: () => ({ message: 'Language not supported' }),
  }),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
