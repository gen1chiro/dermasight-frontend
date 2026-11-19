import { z } from 'zod';

export const descriptionSchema = z.object({
    pred_idx: z.number().int().nonnegative(),
    conf: z.number().min(0).max(1),
    roi_b64: z.string().startsWith('data:image/png;base64,'),
});