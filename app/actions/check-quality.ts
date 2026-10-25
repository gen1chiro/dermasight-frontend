"use server";

import { Result, QualityCheckResult } from '@/lib/types';
import { apiAuthHeaders } from '@/lib/api-auth';

export async function checkQuality(file: File): Promise<Result<QualityCheckResult>> {
    const formData = new FormData();
    formData.append('image', file);

    try {
        const res = await fetch(`${process.env.BACKEND_API_URL}/api/v1/check-quality`, {
            method: "POST",
            headers: apiAuthHeaders(),
            body: formData
        });

        if (!res.ok) {
            const errorBody = await res.json().catch(() => null);
            return { success: false, error: errorBody?.detail ?? `Request failed with status ${res.status}` };
        }

        const data = await res.json();

        return { success: true, data };
    } catch {
        return { success: false, error: "Could not reach server" };
    }
}
