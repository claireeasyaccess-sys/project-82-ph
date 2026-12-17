import { Stack, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { ATTRACTIONS } from '../../data/attractions';
import { getProvinceById } from '../../data/provinces';
import { useProvinceData } from '../../lib/ProvinceDataContext';
import { useAppTheme } from '../../lib/ThemeContext';
import { SHADOW, ThemeColors } from '../../lib/theme';

export default function SpotsDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const province = getProvinceById(id);
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { isVisited } = useProvinceData();

  if (!province) {
    return (
      <View style={styles.center}>
        <Text style={{ color: colors.textPrimary }}>Province not found.</Text>
      </View>
    );
  }

  const spots = ATTRACTIONS[province.id] ?? [];
  const visited = isVisited(province.id);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: province.name }} />

      <View style={styles.header}>
        <Text style={styles.region}>{province.region}</Text>
        <Text style={styles.name}>{province.name}</Text>
        {visited && (
          <View style={styles.visitedBadge}>
            <Text style={styles.visitedBadgeText}>✓ You've visited this province</Text>
          </View>
        )}
      </View>

      <Text style={styles.sectionTitle}>Worth Visiting</Text>
      {spots.length === 0 ? (
        <Text style={styles.emptyText}>No spots listed yet for this province.</Text>
      ) : (
        spots.map((spot) => (
          <View key={spot.name} style={styles.spotCard}>
            <Text style={styles.spotBullet}>📍</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.spotName}>{spot.name}</Text>
              <Text style={styles.spotNote}>{spot.note}</Text>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

function createStyles(COLORS: ThemeColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.bg },
    center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.bg },
    content: { padding: 16, paddingBottom: 32 },
    header: { marginBottom: 20 },
    region: { fontSize: 13, color: COLORS.textSecondary, fontWeight: '600', textTransform: 'uppercase' },
    name: { fontSize: 26, fontWeight: '800', color: COLORS.textPrimary, marginTop: 2 },
    visitedBadge: {
      alignSelf: 'flex-start',
      marginTop: 10,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 16,
      backgroundColor: COLORS.success,
    },
    visitedBadgeText: { fontSize: 13, fontWeight: '700', color: '#fff' },
    sectionTitle: {
      fontSize: 13,
      fontWeight: '700',
      color: COLORS.textSecondary,
      textTransform: 'uppercase',
      marginBottom: 10,
    },
    spotCard: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      backgroundColor: COLORS.card,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: COLORS.border,
      padding: 14,
      marginBottom: 10,
      ...SHADOW,
    },
    spotBullet: { fontSize: 16, marginRight: 10 },
    spotName: { fontSize: 15, fontWeight: '700', color: COLORS.primary },
    spotNote: { fontSize: 13, color: COLORS.textSecondary, marginTop: 2 },
    emptyText: { color: COLORS.textMuted, fontSize: 14 },
  });
}
