import { Link } from 'expo-router';
import { useMemo, useState } from 'react';
import { Image, SectionList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import { getRegions, Province, TOTAL_PROVINCES } from '../data/provinces';
import { useProvinceData } from '../lib/ProvinceDataContext';

export default function HomeScreen() {
  const { visitedCount, loaded } = useProvinceData();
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

  const progress = TOTAL_PROVINCES > 0 ? visitedCount / TOTAL_PROVINCES : 0;

  return (
    <View style={styles.container}>
      <View style={styles.progressBlock}>
        <Text style={styles.progressText}>
          {visitedCount} / {TOTAL_PROVINCES} provinces visited
        </Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${Math.round(progress * 100)}%` }]} />
        </View>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search a province..."
        placeholderTextColor="#888"
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
      />

      {loaded && (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          renderSectionHeader={({ section }) => (
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
            </View>
          )}
          renderItem={({ item }) => <ProvinceRow province={item} />}
          contentContainerStyle={{ paddingBottom: 24 }}
          stickySectionHeadersEnabled={false}
        />
      )}
    </View>
  );
}

function ProvinceRow({ province }: { province: Province }) {
  const { isVisited, getPhotos } = useProvinceData();
  const visited = isVisited(province.id);
  const photos = getPhotos(province.id);
  const thumbnail = photos[0];

  return (
    <Link href={{ pathname: '/province/[id]', params: { id: province.id } }} asChild>
      <TouchableOpacity style={styles.row} activeOpacity={0.7}>
        {thumbnail ? (
          <Image source={{ uri: thumbnail }} style={styles.thumb} />
        ) : (
          <View style={[styles.thumb, styles.thumbPlaceholder]}>
            <Text style={styles.thumbPlaceholderText}>📍</Text>
          </View>
        )}
        <Text style={styles.rowText}>{province.name}</Text>
        {visited && <Text style={styles.check}>✓</Text>}
      </TouchableOpacity>
    </Link>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  progressBlock: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 },
  progressText: { fontSize: 14, fontWeight: '600', color: '#0f6e4f', marginBottom: 6 },
  progressTrack: { height: 8, borderRadius: 4, backgroundColor: '#e3ede8', overflow: 'hidden' },
  progressFill: { height: 8, backgroundColor: '#0f6e4f', borderRadius: 4 },
  search: {
    marginHorizontal: 16,
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#f1f3f2',
    fontSize: 15,
  },
  sectionHeader: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 6,
  },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#888', textTransform: 'uppercase' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  thumb: { width: 40, height: 40, borderRadius: 8, marginRight: 12 },
  thumbPlaceholder: { backgroundColor: '#eef3f0', alignItems: 'center', justifyContent: 'center' },
  thumbPlaceholderText: { fontSize: 18 },
  rowText: { flex: 1, fontSize: 16, color: '#1a1a1a' },
  check: { fontSize: 16, color: '#0f6e4f', fontWeight: '700', marginLeft: 8 },
});
