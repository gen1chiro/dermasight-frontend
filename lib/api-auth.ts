import 'server-only';

export function apiAuthHeaders(): Record<string, string> {
    const key = process.env.BACKEND_API_KEY;
    if (!key) throw new Error("BACKEND_API_KEY is not configured.");

    return { 'X-API-Key': key }
}