"use server";

import { Result, AnalysisResult } from '@/lib/types';
import { uploadFormSchema } from "@/lib/schemas/image";
import { apiAuthHeaders } from '@/lib/api-auth';

export async function analyze(formData: FormData): Promise<Result<AnalysisResult>> {
    const parsed = uploadFormSchema.safeParse({
        image: formData.get('image'),
        consent: formData.get('consent') === 'true',
    });

    if (!parsed.success) {
        return { success: false, error: parsed.error.issues[0].message };
    }

    const imgFormData = new FormData();
    imgFormData.append('image', parsed.data.image);

    try {
        // fetch() will set multipart/form-data
        const res = await fetch(`${process.env.BACKEND_API_URL}/api/v1/analyze`, {
            method: "POST",
            headers: apiAuthHeaders(),
            body: imgFormData
        });

        if (!res.ok) {
            const errorBody = await res.json().catch(() => null);
            return { success: false, error: errorBody?.detail ?? `Request failed with status ${ res.status }`};
        }

        const data = await res.json();

        console.log(JSON.stringify(data));
        return { success: true, data };
    } catch {
        return { success: false, error: "Could not reach server" };
    }
}