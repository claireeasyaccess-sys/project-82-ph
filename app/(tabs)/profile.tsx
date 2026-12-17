import { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { SocialLink, useProfile } from '../../lib/ProfileContext';
import { useProvinceData } from '../../lib/ProvinceDataContext';
import { exportBackup } from '../../lib/exportBackup';
import { pickFromLibrary, takePhoto } from '../../lib/photoPicker';
import { useAppTheme } from '../../lib/ThemeContext';
import { SHADOW, ThemeColors } from '../../lib/theme';

const PLATFORMS: { label: string; icon: string }[] = [
  { label: 'Facebook', icon: '📘' },
  { label: 'Instagram', icon: '📸' },
  { label: 'X / Twitter', icon: '🐦' },
  { label: 'TikTok', icon: '🎵' },
  { label: 'YouTube', icon: '▶️' },
  { label: 'Website', icon: '🌐' },
  { label: 'Other', icon: '🔗' },
];

function iconFor(platform: string) {
  return PLATFORMS.find((p) => p.label === platform)?.icon ?? '🔗';
}

export default function ProfileScreen() {
  const {
    profile,
    setName,
    setBio,
    setPhoto,
    removePhoto,
    setCoverPhoto,
    removeCoverPhoto,
    addLink,
    updateLink,
    removeLink,
  } = useProfile();
  const { data } = useProvinceData();
  const { mode, colors, toggleMode } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const [busy, setBusy] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [platform, setPlatform] = useState(PLATFORMS[0].label);
  const [url, setUrl] = useState('');

  async function handleExportBackup() {
    setExporting(true);
    try {
      await exportBackup(data, profile);
    } catch (err) {
      Alert.alert(
        'Export failed',
        err instanceof Error ? err.message : 'Something went wrong while creating your backup.'
      );
    } finally {
      setExporting(false);
    }
  }

  function handleAvatarPress() {
    const options: Parameters<typeof Alert.alert>[2] = [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Take Photo',
        onPress: async () => {
          setBusy(true);
          try {
            const uri = await takePhoto();
            if (uri) await setPhoto(uri);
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
            const uri = await pickFromLibrary();
            if (uri) await setPhoto(uri);
          } finally {
            setBusy(false);
          }
        },
      },
    ];
    if (profile.photoUri) {
      options.push({
        text: 'Remove Photo',
        style: 'destructive',
        onPress: () => removePhoto(),
      });
    }
    Alert.alert('Profile Photo', undefined, options);
  }

  function handleCoverPress() {
    const options: Parameters<typeof Alert.alert>[2] = [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Take Photo',
        onPress: async () => {
          setBusy(true);
          try {
            const uri = await takePhoto();
            if (uri) await setCoverPhoto(uri);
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
            const uri = await pickFromLibrary();
            if (uri) await setCoverPhoto(uri);
          } finally {
            setBusy(false);
          }
        },
      },
    ];
    if (profile.coverPhotoUri) {
      options.push({
        text: 'Remove Cover Photo',
        style: 'destructive',
        onPress: () => removeCoverPhoto(),
      });
    }
    Alert.alert('Cover Photo', undefined, options);
  }

  function resetForm() {
    setEditingId(null);
    setPlatform(PLATFORMS[0].label);
    setUrl('');
  }

  function handleSaveLink() {
    const trimmed = url.trim();
    if (!trimmed) {
      Alert.alert('Add a link', 'Please enter a URL or username first.');
      return;
    }
    if (editingId) {
      updateLink(editingId, platform, trimmed);
    } else {
      addLink(platform, trimmed);
    }
    resetForm();
  }

  function handleEditLink(link: SocialLink) {
    setEditingId(link.id);
    setPlatform(link.platform);
    setUrl(link.url);
  }

  function handleRemoveLink(id: string) {
    Alert.alert('Remove link', 'Remove this social media link?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => removeLink(id) },
    ]);
  }

  function handleOpenLink(rawUrl: string) {
    const target = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
    Linking.openURL(target).catch(() => {
      Alert.alert('Couldn\u2019t open link', target);
    });
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      <TouchableOpacity
        style={styles.coverWrap}
        onPress={handleCoverPress}
        disabled={busy}
        activeOpacity={0.85}
      >
        {profile.coverPhotoUri ? (
          <Image source={{ uri: profile.coverPhotoUri }} style={styles.cover} />
        ) : (
          <View style={[styles.cover, styles.coverPlaceholder]} />
        )}
        <View style={styles.coverBadge}>
          <Text style={styles.coverBadgeText}>📷 Edit Cover</Text>
        </View>
      </TouchableOpacity>

      <View style={styles.avatarWrap}>
        <TouchableOpacity onPress={handleAvatarPress} disabled={busy} activeOpacity={0.8}>
          {profile.photoUri ? (
            <Image source={{ uri: profile.photoUri }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarPlaceholder]}>
              <Text style={styles.avatarPlaceholderText}>👤</Text>
            </View>
          )}
          <View style={styles.avatarBadge}>
            <Text style={styles.avatarBadgeText}>✎</Text>
          </View>
        </TouchableOpacity>
      </View>

      <TextInput
        style={styles.nameInput}
        placeholder="Your name"
        placeholderTextColor={colors.textMuted}
        value={profile.name}
        onChangeText={setName}
        textAlign="center"
      />

      <View style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <TextInput
            style={styles.bioInput}
            placeholder="Write a short bio about yourself..."
            placeholderTextColor={colors.textMuted}
            value={profile.bio}
            onChangeText={setBio}
            multiline
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Social Media Links</Text>

          {profile.links.map((link) => (
            <View key={link.id} style={styles.linkRow}>
              <TouchableOpacity style={styles.linkInfo} onPress={() => handleOpenLink(link.url)}>
                <Text style={styles.linkIcon}>{iconFor(link.platform)}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.linkPlatform}>{link.platform}</Text>
                  <Text style={styles.linkUrl} numberOfLines={1}>
                    {link.url}
                  </Text>
                </View>
              </TouchableOpacity>
              <TouchableOpacity style={styles.linkAction} onPress={() => handleEditLink(link)}>
                <Text style={styles.linkActionText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.linkAction} onPress={() => handleRemoveLink(link.id)}>
                <Text style={[styles.linkActionText, styles.linkActionDelete]}>Delete</Text>
              </TouchableOpacity>
            </View>
          ))}

          <View style={styles.form}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.platformRow}>
              {PLATFORMS.map((p) => (
                <TouchableOpacity
                  key={p.label}
                  style={[styles.platformChip, platform === p.label && styles.platformChipActive]}
                  onPress={() => setPlatform(p.label)}
                >
                  <Text
                    style={[
                      styles.platformChipText,
                      platform === p.label && styles.platformChipTextActive,
                    ]}
                  >
                    {p.icon} {p.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <TextInput
              style={styles.urlInput}
              placeholder="Paste your profile link or username"
              placeholderTextColor={colors.textMuted}
              value={url}
              onChangeText={setUrl}
              autoCapitalize="none"
              autoCorrect={false}
            />

            <View style={styles.formButtons}>
              <TouchableOpacity style={styles.saveButton} onPress={handleSaveLink}>
                <Text style={styles.saveButtonText}>{editingId ? 'Update Link' : '+ Add Link'}</Text>
              </TouchableOpacity>
              {editingId && (
                <TouchableOpacity style={styles.cancelButton} onPress={resetForm}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.settingRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.settingLabel}>🌙 Dark Mode</Text>
              <Text style={styles.settingHint}>
                {mode === 'dark' ? 'Dark theme is on' : 'Light theme is on'}
              </Text>
            </View>
            <Switch
              value={mode === 'dark'}
              onValueChange={toggleMode}
              trackColor={{ false: colors.chipInactive, true: colors.primary }}
              thumbColor="#fff"
            />
          </View>

          <TouchableOpacity
            style={[styles.exportButton, exporting && styles.exportButtonDisabled]}
            onPress={handleExportBackup}
            disabled={exporting}
          >
            <Text style={styles.exportButtonText}>
              {exporting ? 'Preparing backup…' : '⬇️ Export Backup'}
            </Text>
          </TouchableOpacity>
          <Text style={styles.settingHint}>
            Saves all your province photos and profile info as a .zip file you can keep or send to
            yourself.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

function createStyles(COLORS: ThemeColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.bg },
    scrollContent: { paddingBottom: 40 },
    coverWrap: { width: '100%', height: 160, backgroundColor: COLORS.primary },
    cover: { width: '100%', height: '100%' },
    coverPlaceholder: { backgroundColor: COLORS.primary },
    coverBadge: {
      position: 'absolute',
      right: 12,
      bottom: 12,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 16,
      backgroundColor: 'rgba(0,0,0,0.45)',
    },
    coverBadgeText: { fontSize: 12, fontWeight: '600', color: '#fff' },
    content: { paddingHorizontal: 20, paddingTop: 8 },
    avatarWrap: { alignItems: 'center', marginTop: -50, marginBottom: 12 },
    avatar: {
      width: 120,
      height: 120,
      borderRadius: 60,
      backgroundColor: COLORS.chipInactive,
      borderWidth: 4,
      borderColor: COLORS.bg,
      ...SHADOW,
    },
    avatarPlaceholder: { alignItems: 'center', justifyContent: 'center' },
    avatarPlaceholderText: { fontSize: 48 },
    avatarBadge: {
      position: 'absolute',
      bottom: 2,
      right: 2,
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: COLORS.primary,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 2,
      borderColor: COLORS.bg,
    },
    avatarBadgeText: { fontSize: 14, fontWeight: '700', color: '#fff' },
    nameInput: {
      fontSize: 22,
      fontWeight: '800',
      color: COLORS.textPrimary,
      marginBottom: 24,
      paddingHorizontal: 20,
    },
    section: { marginBottom: 28 },
    sectionTitle: {
      fontSize: 12,
      fontWeight: '700',
      color: COLORS.textSecondary,
      textTransform: 'uppercase',
      marginBottom: 10,
    },
    bioInput: {
      color: COLORS.textPrimary,
      fontSize: 15,
      backgroundColor: COLORS.card,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: COLORS.border,
      padding: 14,
      minHeight: 100,
      textAlignVertical: 'top',
      ...SHADOW,
    },
    linkRow: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: COLORS.card,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: COLORS.border,
      padding: 12,
      marginBottom: 8,
      gap: 8,
      ...SHADOW,
    },
    linkInfo: { flex: 1, flexDirection: 'row', alignItems: 'center' },
    linkIcon: { fontSize: 20, marginRight: 10 },
    linkPlatform: { fontSize: 14, fontWeight: '700', color: COLORS.textPrimary },
    linkUrl: { fontSize: 12, color: COLORS.textSecondary, marginTop: 1 },
    linkAction: { paddingHorizontal: 8, paddingVertical: 6 },
    linkActionText: { fontSize: 12, fontWeight: '600', color: COLORS.primary },
    linkActionDelete: { color: COLORS.danger },
    form: {
      marginTop: 12,
      backgroundColor: COLORS.card,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: COLORS.border,
      padding: 14,
      ...SHADOW,
    },
    platformRow: { marginBottom: 10 },
    platformChip: {
      paddingHorizontal: 12,
      paddingVertical: 7,
      borderRadius: 16,
      backgroundColor: COLORS.chipInactive,
      marginRight: 8,
    },
    platformChipActive: { backgroundColor: COLORS.primary },
    platformChipText: { fontSize: 13, fontWeight: '600', color: COLORS.textSecondary },
    platformChipTextActive: { color: '#fff' },
    urlInput: {
      color: COLORS.textPrimary,
      fontSize: 14,
      backgroundColor: COLORS.bg,
      borderRadius: 10,
      paddingHorizontal: 12,
      paddingVertical: 10,
    },
    formButtons: { flexDirection: 'row', gap: 10, marginTop: 12 },
    saveButton: {
      flex: 1,
      backgroundColor: COLORS.primary,
      paddingVertical: 12,
      borderRadius: 10,
      alignItems: 'center',
    },
    saveButtonText: { fontSize: 14, fontWeight: '700', color: '#fff' },
    cancelButton: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderRadius: 10,
      backgroundColor: COLORS.chipInactive,
    },
    cancelButtonText: { fontSize: 14, fontWeight: '600', color: COLORS.textSecondary },
    settingRow: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: COLORS.card,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: COLORS.border,
      padding: 14,
      gap: 12,
      ...SHADOW,
    },
    settingLabel: { fontSize: 15, fontWeight: '700', color: COLORS.textPrimary },
    settingHint: { fontSize: 12, color: COLORS.textSecondary, marginTop: 2 },
    exportButton: {
      marginTop: 12,
      backgroundColor: COLORS.card,
      borderRadius: 14,
      borderWidth: 1,
      borderColor: COLORS.border,
      paddingVertical: 14,
      alignItems: 'center',
      ...SHADOW,
    },
    exportButtonDisabled: { opacity: 0.6 },
    exportButtonText: { fontSize: 15, fontWeight: '700', color: COLORS.primary },
  });
}
