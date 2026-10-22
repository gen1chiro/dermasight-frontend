export const originalPhotoKey = (sessionId: string) => `dermasight-original-photo-${sessionId}`;

export async function saveOriginalPhoto(sessionId: string, photo: File): Promise<void> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(photo);
  });

  sessionStorage.setItem(originalPhotoKey(sessionId), JSON.stringify(dataUrl));
}

export function removeOriginalPhoto(sessionId: string): void {
  try {
    sessionStorage.removeItem(originalPhotoKey(sessionId));
  } catch (error) {
    console.error("Error removing original photo from session storage:", error);
  }
}
