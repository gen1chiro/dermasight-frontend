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
    "eczema": 2,
    "herpes-zoster": 3,
    "lupus-erythematosus-chronicus-discoides": 4,
    "melanoma": 5,
    "nevus": 6,
    "normal-skin": 7,
    "psoriasis": 8,
    "tinea-corporis": 9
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

export async function consumeEventStream(
  response: Response,
  handlers: {
    onToken: (text: string) => void;
    onError?: () => void;
  }
): Promise<boolean> {
  const reader = response.body!.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let errored = false;

  while (true) {
    const {done, value} = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, {stream: true});
    const events = buffer.split("\n\n");
    buffer = events.pop()!;

    for (const event of events) {
      if (!event.trim()) continue;
      const lines = event.split("\n");
      const eventType = lines
        .find((l) => l.startsWith("event:"))
        ?.slice(6)
        .trim();
      const rawData = lines
        .filter((l) => l.startsWith("data:"))
        .map((l) => l.slice(5).trimStart())
        .join("\n");

      if (eventType === "token") {
        const {text} = JSON.parse(rawData);
        handlers.onToken(text);
      }

      if (eventType === "error") {
        errored = true;
        handlers.onError?.();
      }
    }
  }

  return errored;
}