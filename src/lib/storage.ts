import { ref, uploadBytes, getDownloadURL, deleteObject, type StorageReference } from "firebase/storage";
import { storage } from "./firebase";

export async function uploadStoryImage(
  file: File,
  storyId: string,
  type: "cover" | "additional"
): Promise<{ url: string; path: string }> {
  const timestamp = Date.now();
  const extension = file.name.split(".").pop()?.toLowerCase() || "webp";
  const fileName = `${type}-${timestamp}.${extension}`;
  const path = `stories/${storyId}/${fileName}`;
  const storageRef = ref(storage, path);

  const metadata = {
    contentType: file.type,
    cacheControl: "public,max-age=31536000,immutable",
  };

  await uploadBytes(storageRef, file, metadata);
  const url = await getDownloadURL(storageRef);

  return { url, path };
}

export async function deleteStoryImage(path: string): Promise<void> {
  const storageRef = ref(storage, path);
  await deleteObject(storageRef);
}

export async function uploadMultipleImages(
  files: File[],
  storyId: string
): Promise<{ url: string; path: string }[]> {
  const uploads = files.map((file) =>
    uploadStoryImage(file, storyId, "additional")
  );
  return Promise.all(uploads);
}

export function getOptimizedImageUrl(url: string, width: number, height?: number): string {
  // For Firebase Storage, we can't do on-the-fly resizing without Cloud Functions
  // Return original URL - in production, you'd use Cloud Functions or Cloudinary
  return url;
}

export function validateImageFile(file: File): { valid: boolean; error?: string } {
  const maxSize = 5 * 1024 * 1024; // 5MB
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];

  if (!allowedTypes.includes(file.type)) {
    return { valid: false, error: "Invalid file type. Please upload JPEG, PNG, WebP, or GIF." };
  }

  if (file.size > maxSize) {
    return { valid: false, error: "File size must be less than 5MB." };
  }

  return { valid: true };
}