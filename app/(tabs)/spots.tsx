import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { SectionList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { ATTRACTIONS } from '../../data/attractions';
import { getRegions, Province } from '../../data/provinces';
import { useAppTheme } from '../../lib/ThemeContext';
import { colorForIndex, SHADOW, ThemeColors } from '../../lib/theme';

export default function SpotsScreen() {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [query, setQuery] = useState('');

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return getRegions()
      .map((region, index) => ({
        title: region.name,
        index,
        data: q ? region.provinces.filter((p) => p.name.toLowerCase().includes(q)) : region.provinces,
      }))
      .filter((section) => section.data.length > 0);
  }, [query]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Must-Visit Spots</Text>
        <Text style={styles.subtitle}>Highlights to check out in every province.</Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search a province..."
        placeholderTextColor={colors.textMuted}
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
      />

      <SectionList
        style={styles.sectionList}
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
            <View style={[styles.sectionDot, { backgroundColor: colorForIndex(section.index) }]} />
            <Text style={styles.sectionTitle}>{section.title}</Text>
          </View>
        )}
        renderItem={({ item }) => <ProvinceSpots province={item} />}
        contentContainerStyle={{ paddingBottom: 24 }}
        stickySectionHeadersEnabled={false}
      />
    </View>
  );
}

function ProvinceSpots({ province }: { province: Province }) {
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const spots = ATTRACTIONS[province.id] ?? [];

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => router.push({ pathname: '/spots/[id]', params: { id: province.id } })}
    >
      <Text style={styles.provinceName}>{province.name}</Text>
      {spots.map((spot) => (
        <View key={spot.name} style={styles.spotRow}>
          <Text style={styles.spotBullet}>📍</Text>
          <View style={styles.spotTextWrap}>
            <Text style={styles.spotName}>{spot.name}</Text>
            <Text style={styles.spotNote}>{spot.note}</Text>
          </View>
        </View>
      ))}
    </TouchableOpacity>
  );
}

function createStyles(COLORS: ThemeColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.bg },
    sectionList: { flex: 1 },
    header: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 4 },
    title: { fontSize: 22, fontWeight: '800', color: COLORS.textPrimary },
    subtitle: { fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
    search: {
      marginHorizontal: 16,
      marginTop: 12,
      marginBottom: 8,
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderRadius: 12,
      backgroundColor: COLORS.card,
      borderWidth: 1,
      borderColor: COLORS.border,
      color: COLORS.textPrimary,
      fontSize: 15,
      ...SHADOW,
    },
    sectionHeader: {
      backgroundColor: COLORS.bg,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingTop: 20,
      paddingBottom: 8,
      gap: 8,
    },
    sectionDot: { width: 8, height: 8, borderRadius: 4 },
    sectionTitle: { fontSize: 13, fontWeight: '700', color: COLORS.textSecondary, textTransform: 'uppercase' },
    card: {
      marginHorizontal: 16,
      marginBottom: 12,
      padding: 14,
      borderRadius: 16,
      backgroundColor: COLORS.card,
      borderWidth: 1,
      borderColor: COLORS.border,
      ...SHADOW,
    },
    provinceName: { fontSize: 16, fontWeight: '700', color: COLORS.textPrimary, marginBottom: 8 },
    spotRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 4 },
    spotBullet: { fontSize: 13, marginRight: 6 },
    spotTextWrap: { flex: 1 },
    spotName: { fontSize: 14, fontWeight: '700', color: COLORS.primary },
    spotNote: { fontSize: 12, color: COLORS.textSecondary, marginTop: 1 },
  });
}
