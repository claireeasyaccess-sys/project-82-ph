import * as FileSystem from 'expo-file-system/legacy';
import { Paths } from 'expo-file-system';

const PHOTOS_DIR = `${Paths.document.uri}province-photos/`;
const PROFILE_DIR = `${Paths.document.uri}profile/`;

async function ensureDir(dir: string): Promise<void> {
  const info = await FileSystem.getInfoAsync(dir);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(dir, { intermediates: true });
  }
}

export async function savePhotoForProvince(provinceId: string, sourceUri: string): Promise<string> {
  await ensureDir(PHOTOS_DIR);
  const extMatch = sourceUri.match(/\.(\w+)$/);
  const ext = extMatch ? extMatch[1] : 'jpg';
  const destUri = `${PHOTOS_DIR}${provinceId}-${Date.now()}.${ext}`;
  await FileSystem.copyAsync({ from: sourceUri, to: destUri });
  return destUri;
}

export async function saveProfilePhoto(sourceUri: string): Promise<string> {
  await ensureDir(PROFILE_DIR);
  const extMatch = sourceUri.match(/\.(\w+)$/);
  const ext = extMatch ? extMatch[1] : 'jpg';
  const destUri = `${PROFILE_DIR}avatar-${Date.now()}.${ext}`;
  await FileSystem.copyAsync({ from: sourceUri, to: destUri });
  return destUri;
}

export async function saveCoverPhoto(sourceUri: string): Promise<string> {
  await ensureDir(PROFILE_DIR);
  const extMatch = sourceUri.match(/\.(\w+)$/);
  const ext = extMatch ? extMatch[1] : 'jpg';
  const destUri = `${PROFILE_DIR}cover-${Date.now()}.${ext}`;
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
