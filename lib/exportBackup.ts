import { Paths } from 'expo-file-system';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { fromByteArray, toByteArray } from 'base64-js';
import { strToU8, zipSync, type Zippable } from 'fflate';

import { getProvinceById } from '../data/provinces';
import type { ProvinceEntry } from './ProvinceDataContext';
import type { ProfileData } from './ProfileContext';

function extensionOf(uri: string): string {
  const match = uri.match(/\.(\w+)$/);
  return match ? match[1] : 'jpg';
}

async function readFileBytes(uri: string): Promise<Uint8Array> {
  const base64 = await FileSystem.readAsStringAsync(uri, {
    encoding: FileSystem.EncodingType.Base64,
  });
  return toByteArray(base64);
}

export async function exportBackup(
  data: Record<string, ProvinceEntry>,
  profile: ProfileData
): Promise<number> {
  const entries: Zippable = {};
  let photoCount = 0;

  const manifest = {
    exportedAt: new Date().toISOString(),
    profile: { name: profile.name, bio: profile.bio, links: profile.links },
    provinces: {} as Record<
      string,
      { name: string; visited: boolean; photos: { filename: string; caption: string }[] }
    >,
  };

  for (const [provinceId, entry] of Object.entries(data)) {
    const photoList: { filename: string; caption: string }[] = [];

    for (const photo of entry.photos) {
      try {
        const bytes = await readFileBytes(photo.uri);
        const filename = `${provinceId}-${photoCount}.${extensionOf(photo.uri)}`;
        entries[`photos/${filename}`] = bytes;
        photoList.push({ filename, caption: photo.caption });
        photoCount += 1;
      } catch {
        // Photo file is missing or unreadable; skip it.
      }
    }

    if (entry.visited || photoList.length > 0) {
      manifest.provinces[provinceId] = {
        name: getProvinceById(provinceId)?.name ?? provinceId,
        visited: entry.visited,
        photos: photoList,
      };
    }
  }

  if (profile.photoUri) {
    try {
      entries[`profile/avatar.${extensionOf(profile.photoUri)}`] = await readFileBytes(
        profile.photoUri
      );
    } catch {
      // Avatar file is missing or unreadable; skip it.
    }
  }

  if (profile.coverPhotoUri) {
    try {
      entries[`profile/cover.${extensionOf(profile.coverPhotoUri)}`] = await readFileBytes(
        profile.coverPhotoUri
      );
    } catch {
      // Cover photo file is missing or unreadable; skip it.
    }
  }

  entries['backup.json'] = strToU8(JSON.stringify(manifest, null, 2));

  const zipped = zipSync(entries, { level: 6 });
  const zipUri = `${Paths.cache.uri}project-82-ph-backup-${Date.now()}.zip`;
  await FileSystem.writeAsStringAsync(zipUri, fromByteArray(zipped), {
    encoding: FileSystem.EncodingType.Base64,
  });

  const canShare = await Sharing.isAvailableAsync();
  if (!canShare) {
    throw new Error('Sharing is not available on this device.');
  }

  await Sharing.shareAsync(zipUri, {
    mimeType: 'application/zip',
    dialogTitle: 'Save your Project 82 PH backup',
  });

  return photoCount;
}
