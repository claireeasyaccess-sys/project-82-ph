import { Stack, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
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

import { getProvinceById } from '../../data/provinces';
import { ProvincePhoto, useProvinceData } from '../../lib/ProvinceDataContext';
import { pickFromLibrary, takePhoto } from '../../lib/photoPicker';
import { useAppTheme } from '../../lib/ThemeContext';
import { SHADOW, ThemeColors } from '../../lib/theme';

export default function ProvinceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const province = getProvinceById(id);
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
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
        <Text style={{ color: colors.textPrimary }}>Province not found.</Text>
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

      {busy && <ActivityIndicator style={{ marginTop: 12 }} color={colors.primary} />}

      <FlatList
        style={styles.listContainer}
        data={photos}
        keyExtractor={(item) => item.uri}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={<Text style={styles.emptyText}>No photos yet. Add one above!</Text>}
        renderItem={({ item }) => (
          <PhotoCard
            photo={item}
            styles={styles}
            placeholderColor={colors.textMuted}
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
  styles,
  placeholderColor,
  onRemove,
  onReplace,
  onCaptionChange,
}: {
  photo: ProvincePhoto;
  styles: ReturnType<typeof createStyles>;
  placeholderColor: string;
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
        placeholderTextColor={placeholderColor}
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

function createStyles(COLORS: ThemeColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.bg },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.bg },
    header: { padding: 16 },
    region: { fontSize: 13, color: COLORS.textSecondary, fontWeight: '600', textTransform: 'uppercase' },
    name: { fontSize: 26, fontWeight: '800', color: COLORS.textPrimary, marginTop: 2, marginBottom: 12 },
    visitedButton: {
      alignSelf: 'flex-start',
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 20,
      backgroundColor: COLORS.chipInactive,
    },
    visitedButtonActive: { backgroundColor: COLORS.success },
    visitedButtonText: { fontSize: 14, fontWeight: '700', color: COLORS.textSecondary },
    visitedButtonTextActive: { color: '#fff' },
    actionsRow: { flexDirection: 'row', paddingHorizontal: 16, gap: 10 },
    actionButton: {
      flex: 1,
      backgroundColor: COLORS.primary,
      paddingVertical: 12,
      borderRadius: 12,
      alignItems: 'center',
    },
    actionButtonText: { fontSize: 14, fontWeight: '700', color: '#fff' },
    listContainer: { flex: 1 },
    list: { padding: 16, gap: 16 },
    photoCard: {
      alignItems: 'center',
      backgroundColor: COLORS.card,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: COLORS.border,
      paddingVertical: 16,
      marginBottom: 24,
      ...SHADOW,
    },
    photo: {
      width: '85%',
      aspectRatio: 4 / 3,
      borderRadius: 12,
      backgroundColor: COLORS.chipInactive,
    },
    captionInput: {
      width: '85%',
      color: COLORS.textPrimary,
      fontSize: 16,
      backgroundColor: COLORS.bg,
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
      backgroundColor: COLORS.chipInactive,
    },
    photoActionText: { fontSize: 13, fontWeight: '600', color: COLORS.textSecondary },
    photoActionDelete: { color: COLORS.danger },
    emptyText: { textAlign: 'center', color: COLORS.textMuted, marginTop: 24, fontSize: 14 },
  });
}
