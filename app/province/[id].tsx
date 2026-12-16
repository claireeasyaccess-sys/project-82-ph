import { Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { getProvinceById } from '../../data/provinces';
import { useProvinceData } from '../../lib/ProvinceDataContext';
import { pickFromLibrary, takePhoto } from '../../lib/photoPicker';

export default function ProvinceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const province = getProvinceById(id);
  const { isVisited, getPhotos, toggleVisited, addPhoto, removePhoto } = useProvinceData();
  const [busy, setBusy] = useState(false);

  if (!province) {
    return (
      <View style={styles.center}>
        <Text>Province not found.</Text>
      </View>
    );
  }

  const visited = isVisited(province.id);
  const photos = getPhotos(province.id);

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

      {busy && <ActivityIndicator style={{ marginTop: 12 }} color="#0f6e4f" />}

      <FlatList
        data={photos}
        keyExtractor={(uri) => uri}
        numColumns={3}
        contentContainerStyle={styles.grid}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No photos yet. Add one above!</Text>
        }
        renderItem={({ item }) => (
          <Pressable style={styles.photoCell} onLongPress={() => handleRemove(item)}>
            <Image source={{ uri: item }} style={styles.photo} />
          </Pressable>
        )}
      />
    </View>
  );
}

const CELL_SIZE = '31%';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: { padding: 16 },
  region: { fontSize: 13, color: '#888', fontWeight: '600', textTransform: 'uppercase' },
  name: { fontSize: 26, fontWeight: '800', color: '#1a1a1a', marginTop: 2, marginBottom: 12 },
  visitedButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#f1f3f2',
  },
  visitedButtonActive: { backgroundColor: '#0f6e4f' },
  visitedButtonText: { fontSize: 14, fontWeight: '700', color: '#444' },
  visitedButtonTextActive: { color: '#fff' },
  actionsRow: { flexDirection: 'row', paddingHorizontal: 16, gap: 10 },
  actionButton: {
    flex: 1,
    backgroundColor: '#f1f3f2',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  actionButtonText: { fontSize: 14, fontWeight: '600', color: '#1a1a1a' },
  grid: { padding: 16, gap: 8 },
  photoCell: {
    width: CELL_SIZE,
    aspectRatio: 1,
    marginRight: '2%',
    marginBottom: 8,
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#eef3f0',
  },
  photo: { width: '100%', height: '100%' },
  emptyText: { textAlign: 'center', color: '#888', marginTop: 24, fontSize: 14 },
});
