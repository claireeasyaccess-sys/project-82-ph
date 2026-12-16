import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library/legacy';
import { Alert } from 'react-native';

async function saveToCameraRollIfAllowed(uri: string) {
  try {
    const perm = await MediaLibrary.requestPermissionsAsync();
    if (perm.granted) {
      await MediaLibrary.saveToLibraryAsync(uri);
    }
  } catch {
    // Saving to the camera roll is a nice-to-have; ignore failures.
  }
}

export async function pickFromLibrary(): Promise<string | null> {
  const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permissionResult.granted) {
    Alert.alert('Permission required', 'Permission to access your photos is required.');
    return null;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [4, 3],
    quality: 0.9,
  });

  if (result.canceled || !result.assets?.length) return null;
  return result.assets[0].uri;
}

export async function takePhoto(): Promise<string | null> {
  const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
  if (!permissionResult.granted) {
    Alert.alert('Permission required', 'Permission to access your camera is required.');
    return null;
  }

  const result = await ImagePicker.launchCameraAsync({
    allowsEditing: true,
    aspect: [4, 3],
    quality: 0.9,
  });

  if (result.canceled || !result.assets?.length) return null;
  const uri = result.assets[0].uri;
  await saveToCameraRollIfAllowed(uri);
  return uri;
}
