import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { SectionList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { ATTRACTIONS } from '../../data/attractions';
import { getRegions, Province } from '../../data/provinces';

const ACCENT = '#22c55e';

export default function SpotsScreen() {
  const [query, setQuery] = useState('');

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return getRegions()
      .map((region) => ({
        title: region.name,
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
        placeholderTextColor="#777"
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
      />

      <SectionList
        sections={sections}
        keyExtractor={(item) => item.id}
        renderSectionHeader={({ section }) => (
          <View style={styles.sectionHeader}>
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
  const spots = ATTRACTIONS[province.id] ?? [];

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.7}
      onPress={() => router.push({ pathname: '/province/[id]', params: { id: province.id } })}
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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 4 },
  title: { fontSize: 22, fontWeight: '800', color: '#fff' },
  subtitle: { fontSize: 13, color: '#9a9a9a', marginTop: 4 },
  search: {
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#1c1c1e',
    color: '#fff',
    fontSize: 15,
  },
  sectionHeader: {
    backgroundColor: '#000',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 8,
  },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#777', textTransform: 'uppercase' },
  card: {
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#1c1c1e',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  provinceName: { fontSize: 16, fontWeight: '700', color: '#fff', marginBottom: 8 },
  spotRow: { flexDirection: 'row', alignItems: 'flex-start', marginTop: 4 },
  spotBullet: { fontSize: 13, marginRight: 6 },
  spotTextWrap: { flex: 1 },
  spotName: { fontSize: 14, fontWeight: '600', color: ACCENT },
  spotNote: { fontSize: 12, color: '#9a9a9a', marginTop: 1 },
});
