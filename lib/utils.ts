import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatFileSize = (bytes?: number): string => {
  if (bytes === undefined) return "";
  if (bytes < 1024) return `${bytes} bytes`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export const labelToIndex: Record<string, number> = {
  "acne": 0,
  "basal-cell-carcinoma": 1,
  "darier": 2,
  "eczema": 3,
  "epidermolysis-bullosa-pruriginosa": 4,
  "hailey-hailey-disease": 5,
  "hemangiome": 6,
  "impetigo": 7,
  "leishmanios": 8,
  "lichen": 9,
  "lupus-erythematosus-chronicus-discoides": 10,
  "melanoma": 11,
  "molluscum-contagiosum": 12,
  "nevus": 13,
  "normal-skin": 14,
  "porokeratosis": 15,
  "psoriasis": 16,
  "tinea-corporis": 17,
  "tungiasis": 18,
};

export const formatClassification = (classification: string) =>
  classification
    .replaceAll('-', ' ')
    .toLowerCase()
    .split(' ')
    .map(word => `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
    .join(' ');

export const cleanMarkdown = (text: string) =>
  text
    .replace(/^[-*_]{3,}\s*$/gm, "")
    .replace(/\n{3,}/g, "\n");