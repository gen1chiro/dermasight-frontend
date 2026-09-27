"use server";

import { Result, QualityCheckResult } from '@/lib/types';

export async function checkQuality(file: File): Promise<Result<QualityCheckResult>> {
    const formData = new FormData();
    formData.append('image', file);

    try {
        const res = await fetch(`${process.env.BACKEND_API_URL}/api/v1/check-quality`, {
            method: "POST",
            body: formData
        });

        if (!res.ok) {
            const errorBody = await res.json().catch(() => null);
            return { success: false, error: errorBody?.detail ?? `Request failed with status ${res.status}` };
        }

        const data = await res.json();

        return { success: true, data };
    } catch (error) {
        return { success: false, error: "Could not reach server" };
    }
}
