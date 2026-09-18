import { z } from 'zod';

export const recommendationSchema = z.object({
    pred_idx: z.number().int().nonnegative(),
    conf: z.number().min(0).max(1),
});