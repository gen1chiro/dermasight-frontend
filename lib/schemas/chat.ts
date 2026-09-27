import { z } from 'zod';

const userMessageSchema = z.object({
    role: z.literal("user"),
    content: z
      .string()
      .min(1, { message: "Message content must not be blank." })
      .max(1000, { message: "Message content must not exceed 1000 characters." }),
});

const assistantMessageSchema = z.object({
    role: z.literal("assistant"),
    content: z.string().min(1),
});

export const chatMessageSchema = z.discriminatedUnion("role", [
    userMessageSchema,
    assistantMessageSchema,
]);

export const chatRequestSchema = z.object({
    pred_idx: z.number().int().nonnegative(),
    conf: z.number().min(0).max(1),
    messages: z.array(chatMessageSchema).min(1),
    patient_history: z.array(z.record(z.string(), z.any())).optional(),
});

export type ChatRequestInput = z.input<typeof chatRequestSchema>;
