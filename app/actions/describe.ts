'use server';

import type { DescriptionInput, Result } from "@/lib/types";
import { descriptionSchema } from "@/lib/schemas/describe";

export async function describe(input: DescriptionInput): Promise<Result<string>> {
    const parsed = descriptionSchema.safeParse(input);
    if (!parsed.success) {
        return {
            success: false,
            error: parsed.error.issues[0].message
        }
    }

    try {
        const response = await fetch(`${process.env.BACKEND_API_URL}/api/v1/recommend`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(parsed.data),
            cache: 'no-store'
        })

        if (!response.ok) {
            return {
                success: false,
                error: `Recommendation request failed (${response.status}).`
            }
        }

        const body = await response.text();
        const events = body.replace(/\r\n/g, '\n').split('\n\n');
        let recommendation = '';
        let completed = false;

        for (const e of events) {
            if (!e.trim()) continue;

            const lines = e.split('\n');
            const eType = lines
                .find(line => line.startsWith('event:'))
                ?.slice(6)
                .trim();
            const data = lines
                .filter(line => line.startsWith('data'))
                .map(line => line.slice(5).trimStart())
                .join('\n');
            
            if (eType === 'error') {
                return {
                    success: false,
                    error: 'Recommendation generation was unsuccessful. Please try again.'
                }
            }

            if (eType === 'token') {
                const payload = JSON.parse(data);
                if (typeof payload?.text !== 'string') {
                    return {
                        success: false,
                        error: 'Invalid recommendation response format.'
                    }
                }

                recommendation += payload.text;
            }

            if (eType === 'done') {
                completed = true
            }
        }

        if (!completed || !recommendation.trim()) {
            return {
                success: false,
                error: 'Incomplete recommendation. Please try again.'
            }
        }

        return {
            success: true,
            data: recommendation
        }
    } catch {
        return {
            success: false,
            error: 'Could not retrieve recommendations. Please try again.'
        }
    }
}