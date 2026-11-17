export type AnalysisResult = {
    label: string,
    confidence: number,
    processing_ms: number,
    roi_b64: string
}

export type Result<T> = { success: true, data: T } | { success: false, error: string }

export type QualityCheckResult = {
    passed: boolean;
    blur_score: number;
    threshold: number;
}

export type DescriptionInput = {
    pred_idx: number;
    conf: number;
    roi_b64: string;
};

export type ChatMessage = {
    role: "user" | "assistant";
    content: string;
};