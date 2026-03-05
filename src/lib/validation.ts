import { z } from 'zod';

export const step1Schema = z.object({
  senderName: z.string().min(2, 'Минимум 2 символа'),
  senderPhone: z
    .string()
    .min(1, 'Укажите телефон')
    .regex(
      /^(\+7|8)[\s\-]?\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/,
      'Формат: +7 (XXX) XXX-XX-XX или 8XXXXXXXXXX'
    ),
  senderCity: z.string().min(1, 'Укажите город отправления'),
});

export const step2Schema = z.object({
  recipientName: z.string().min(1, 'Укажите имя получателя'),
  destinationCity: z.string().min(1, 'Укажите город назначения'),
  cargoType: z.enum(['documents', 'fragile', 'ordinary']),
  weight: z
    .number()
    .min(0.1, 'Минимум 0.1 кг')
    .max(30, 'Максимум 30 кг'),
});

export type Step1Data = z.infer<typeof step1Schema>;
export type Step2Data = z.infer<typeof step2Schema>;

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

