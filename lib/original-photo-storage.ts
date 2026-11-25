export const originalPhotoKey = (sessionId: string) =>
  `dermasight-original-photo-${sessionId}`;

interface SaveOptions {
  maxDimension?: number; // longest side in px
  quality?: number;      // 0 to 1
  mimeType?: "image/jpeg" | "image/webp";
}

export const ALLOWED_PHOTO_TYPES = [
  "image/jpeg",
  "image/png",
  "image/heic",
  "image/webp",
];

export const isHeic = (file: File) =>
  file.type === "image/heic" ||
  file.type === "image/heif" ||
  /\.(heic|heif)$/i.test(file.name);

export async function decodeImage(file: File): Promise<ImageBitmap> {
  const opts = { imageOrientation: "from-image" } as const;

  try {
    return await createImageBitmap(file, opts);
  } catch (err) {
    if (!isHeic(file)) throw err;
    // Native decode failed (Chrome, Firefox, Edge): convert HEIC to JPEG first.
    // Lazy-loaded so the large library only downloads when needed.
    const { default: heic2any } = await import("heic2any");
    const converted = await heic2any({
      blob: file,
      toType: "image/jpeg",
      quality: 0.9,
    });
    const blob = Array.isArray(converted) ? converted[0] : converted;
    return createImageBitmap(blob, opts);
  }
}

async function resizeImage(
  file: File,
  { maxDimension = 1024, quality = 0.8, mimeType = "image/jpeg" }: SaveOptions = {}
): Promise<string> {
  const bitmap = await decodeImage(file);

  const scale = Math.min(1, maxDimension / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    throw new Error("Could not get canvas context");
  }

  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();

  return canvas.toDataURL(mimeType, quality);
}

export async function saveOriginalPhoto(
  sessionId: string,
  photo: File,
  options?: SaveOptions
): Promise<void> {
  const dataUrl = await resizeImage(photo, options);
  sessionStorage.setItem(originalPhotoKey(sessionId), JSON.stringify(dataUrl));
}

export function removeOriginalPhoto(sessionId: string): void {
  try {
    sessionStorage.removeItem(originalPhotoKey(sessionId));
  } catch (error) {
    console.error("Error removing original photo from session storage:", error);
  }
}
