import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { ATTRACTIONS } from '../../data/attractions';
import { getProvinceById } from '../../data/provinces';
import { useProvinceData } from '../../lib/ProvinceDataContext';

const ACCENT = '#22c55e';

export default function SpotsDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const province = getProvinceById(id);
  const { isVisited } = useProvinceData();

  if (!province) {
    return (
      <View style={styles.center}>
        <Text style={{ color: '#fff' }}>Province not found.</Text>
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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#000' },
  content: { padding: 16, paddingBottom: 32 },
  header: { marginBottom: 20 },
  region: { fontSize: 13, color: '#777', fontWeight: '600', textTransform: 'uppercase' },
  name: { fontSize: 26, fontWeight: '800', color: '#fff', marginTop: 2 },
  visitedBadge: {
    alignSelf: 'flex-start',
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: ACCENT,
  },
  visitedBadgeText: { fontSize: 13, fontWeight: '700', color: '#000' },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#777',
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  spotCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#1c1c1e',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    padding: 14,
    marginBottom: 10,
  },
  spotBullet: { fontSize: 16, marginRight: 10 },
  spotName: { fontSize: 15, fontWeight: '700', color: ACCENT },
  spotNote: { fontSize: 13, color: '#9a9a9a', marginTop: 2 },
  emptyText: { color: '#777', fontSize: 14 },
});
