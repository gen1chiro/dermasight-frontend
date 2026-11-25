import { z } from 'zod'
import { isHeic } from '../original-photo-storage';

// Change if needed
export const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/heic', 'image/webp', 'image/heif', '.heic'];
export const MAX_SIZE = 3 * 1024 * 1024; // 3MB

export const imageFileSchema = z
  .instanceof(File)
  .refine((file) => ACCEPTED_TYPES.includes(file.type) || isHeic(file), {
    message: 'Unsupported file type. Use JPEG, PNG, HEIC, or WEBP.',
  })
  .refine((file) => file.size <= MAX_SIZE, {
    message: 'File too large (max 3MB).',
  })
  .refine((file) => file.size > 0, {
    message: 'File is empty',
  })

export const uploadFormSchema = z.object({
  image: imageFileSchema.nullable().refine((file) => file !== null, {
    message: 'Please upload or select an image before analyzing.',
  }),
  consent: z.literal(true, {
    error: 'You must acknowledge this before continuing.',
  }),
})

export type UploadFormInput = z.input<typeof uploadFormSchema>
export type UploadFromData = z.infer<typeof uploadFormSchema>