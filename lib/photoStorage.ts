import * as FileSystem from 'expo-file-system/legacy';
import { Paths } from 'expo-file-system';

const PHOTOS_DIR = `${Paths.document.uri}province-photos/`;

async function ensurePhotosDir(): Promise<void> {
  const info = await FileSystem.getInfoAsync(PHOTOS_DIR);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(PHOTOS_DIR, { intermediates: true });
  }
}

export async function savePhotoForProvince(provinceId: string, sourceUri: string): Promise<string> {
  await ensurePhotosDir();
  const extMatch = sourceUri.match(/\.(\w+)$/);
  const ext = extMatch ? extMatch[1] : 'jpg';
  const destUri = `${PHOTOS_DIR}${provinceId}-${Date.now()}.${ext}`;
  await FileSystem.copyAsync({ from: sourceUri, to: destUri });
  return destUri;
}

export async function deletePhotoFile(uri: string): Promise<void> {
  try {
    const info = await FileSystem.getInfoAsync(uri);
    if (info.exists) {
      await FileSystem.deleteAsync(uri, { idempotent: true });
    }
  } catch {
    // Already gone or inaccessible; nothing more to do.
  }
}
