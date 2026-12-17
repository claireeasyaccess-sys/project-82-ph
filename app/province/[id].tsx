import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { ATTRACTIONS } from '../../data/attractions';
import { getProvinceById } from '../../data/provinces';
import { ProvincePhoto, useProvinceData } from '../../lib/ProvinceDataContext';
import { pickFromLibrary, takePhoto } from '../../lib/photoPicker';

const ACCENT = '#22c55e';

export default function ProvinceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const province = getProvinceById(id);
  const {
    isVisited,
    getPhotos,
    toggleVisited,
    addPhoto,
    removePhoto,
    replacePhoto,
    setPhotoCaption,
  } = useProvinceData();
  const [busy, setBusy] = useState(false);

  if (!province) {
    return (
      <View style={styles.center}>
        <Text style={{ color: '#fff' }}>Province not found.</Text>
      </View>
    );
  }

  const visited = isVisited(province.id);
  const photos = getPhotos(province.id);
  const spots = ATTRACTIONS[province.id] ?? [];

  async function handleAdd(fn: () => Promise<string | null>) {
    setBusy(true);
    try {
      const uri = await fn();
      if (uri) await addPhoto(province!.id, uri);
    } catch (e) {
      const detail = e instanceof Error ? e.message : String(e);
      Alert.alert('Something went wrong', detail);
    } finally {
      setBusy(false);
    }
  }

  function handleRemove(uri: string) {
    Alert.alert('Remove photo', 'Remove this photo from this province?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => removePhoto(province!.id, uri) },
    ]);
  }

  function handleReplace(uri: string) {
    Alert.alert('Replace photo', 'Choose a new photo for this entry', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Take Photo',
        onPress: async () => {
          setBusy(true);
          try {
            const newUri = await takePhoto();
            if (newUri) await replacePhoto(province!.id, uri, newUri);
          } catch (e) {
            const detail = e instanceof Error ? e.message : String(e);
            Alert.alert('Something went wrong', detail);
          } finally {
            setBusy(false);
          }
        },
      },
      {
        text: 'Choose from Library',
        onPress: async () => {
          setBusy(true);
          try {
            const newUri = await pickFromLibrary();
            if (newUri) await replacePhoto(province!.id, uri, newUri);
          } catch (e) {
            const detail = e instanceof Error ? e.message : String(e);
            Alert.alert('Something went wrong', detail);
          } finally {
            setBusy(false);
          }
        },
      },
    ]);
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: province.name }} />

      <View style={styles.header}>
        <Text style={styles.region}>{province.region}</Text>
        <Text style={styles.name}>{province.name}</Text>

        <TouchableOpacity
          style={[styles.visitedButton, visited && styles.visitedButtonActive]}
          onPress={() => toggleVisited(province.id)}
        >
          <Text style={[styles.visitedButtonText, visited && styles.visitedButtonTextActive]}>
            {visited ? '✓ Visited' : 'Mark as visited'}
          </Text>
        </TouchableOpacity>
      </View>

      {spots.length > 0 && (
        <View style={styles.spotsBlock}>
          <Text style={styles.spotsTitle}>Worth visiting</Text>
          {spots.map((spot) => (
            <View key={spot.name} style={styles.spotRow}>
              <Text style={styles.spotBullet}>📍</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.spotName}>{spot.name}</Text>
                <Text style={styles.spotNote}>{spot.note}</Text>
              </View>
            </View>
          ))}
        </View>
      )}

      <View style={styles.actionsRow}>
        <TouchableOpacity
          style={styles.actionButton}
          disabled={busy}
          onPress={() => handleAdd(takePhoto)}
        >
          <Text style={styles.actionButtonText}>📷 Take Photo</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.actionButton}
          disabled={busy}
          onPress={() => handleAdd(pickFromLibrary)}
        >
          <Text style={styles.actionButtonText}>🖼️ Add from Library</Text>
        </TouchableOpacity>
      </View>

      {busy && <ActivityIndicator style={{ marginTop: 12 }} color={ACCENT} />}

      <FlatList
        data={photos}
        keyExtractor={(item) => item.uri}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Text style={styles.emptyText}>No photos yet. Add one above!</Text>}
        renderItem={({ item }) => (
          <PhotoCard
            photo={item}
            onRemove={() => handleRemove(item.uri)}
            onReplace={() => handleReplace(item.uri)}
            onCaptionChange={(caption) => setPhotoCaption(province!.id, item.uri, caption)}
          />
        )}
      />
    </View>
  );
}

function PhotoCard({
  photo,
  onRemove,
  onReplace,
  onCaptionChange,
}: {
  photo: ProvincePhoto;
  onRemove: () => void;
  onReplace: () => void;
  onCaptionChange: (caption: string) => void;
}) {
  const [draft, setDraft] = useState(photo.caption);

  return (
    <View style={styles.photoCard}>
      <Image source={{ uri: photo.uri }} style={styles.photo} />
      <TextInput
        style={styles.captionInput}
        placeholder="Add a description..."
        placeholderTextColor="#666"
        value={draft}
        onChangeText={setDraft}
        onBlur={() => onCaptionChange(draft)}
        multiline
      />
      <View style={styles.photoActionsRow}>
        <TouchableOpacity style={styles.photoActionButton} onPress={onReplace}>
          <Text style={styles.photoActionText}>🔄 Replace</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.photoActionButton} onPress={onRemove}>
          <Text style={[styles.photoActionText, styles.photoActionDelete]}>🗑️ Delete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#000' },
  header: { padding: 16 },
  region: { fontSize: 13, color: '#777', fontWeight: '600', textTransform: 'uppercase' },
  name: { fontSize: 26, fontWeight: '800', color: '#fff', marginTop: 2, marginBottom: 12 },
  visitedButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#1c1c1e',
  },
  visitedButtonActive: { backgroundColor: ACCENT },
  visitedButtonText: { fontSize: 14, fontWeight: '700', color: '#ddd' },
  visitedButtonTextActive: { color: '#000' },
  spotsBlock: {
    marginHorizontal: 16,
    marginBottom: 16,
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#1c1c1e',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  spotsTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#777',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  spotRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 6 },
  spotBullet: { fontSize: 13, marginRight: 6 },
  spotName: { fontSize: 14, fontWeight: '600', color: ACCENT },
  spotNote: { fontSize: 12, color: '#9a9a9a', marginTop: 1 },
  actionsRow: { flexDirection: 'row', paddingHorizontal: 16, gap: 10 },
  actionButton: {
    flex: 1,
    backgroundColor: '#1c1c1e',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  actionButtonText: { fontSize: 14, fontWeight: '600', color: '#fff' },
  list: { padding: 16, gap: 16 },
  photoCard: {
    alignItems: 'center',
    backgroundColor: '#1c1c1e',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    paddingVertical: 16,
    marginBottom: 24,
  },
  photo: {
    width: '85%',
    aspectRatio: 4 / 3,
    borderRadius: 12,
    backgroundColor: '#2c2c2e',
  },
  captionInput: {
    width: '85%',
    color: '#fff',
    fontSize: 16,
    backgroundColor: '#2c2c2e',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginTop: 10,
    minHeight: 48,
  },
  photoActionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  photoActionButton: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#2c2c2e',
  },
  photoActionText: { fontSize: 13, fontWeight: '600', color: '#ddd' },
  photoActionDelete: { color: '#ff6b6b' },
  emptyText: { textAlign: 'center', color: '#777', marginTop: 24, fontSize: 14 },
});
