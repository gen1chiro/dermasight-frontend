export type AnalysisResult = {
    label: string,
    confidence: number,
    processing_ms: number,
    roi_b64: string
}

export type Result<T> = { success: true, data: T } | { success: false, error: string }

export type RecommendationInput = {
    pred_idx: number;
    conf: number;
};