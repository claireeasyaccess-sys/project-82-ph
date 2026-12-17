import { Link } from 'expo-router';
import * as Updates from 'expo-updates';
import { useMemo, useState } from 'react';
import {
  Dimensions,
  Image,
  SectionList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { getRegions, Province, TOTAL_PROVINCES } from '../data/provinces';
import { useProvinceData } from '../lib/ProvinceDataContext';

const COLUMNS = 4;
const GRID_PADDING = 16;
const COLUMN_GAP = 28;
const ROW_GAP = 36;
const HERO_ASPECT_RATIO = 1774 / 887;
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const HERO_HEIGHT = SCREEN_WIDTH / HERO_ASPECT_RATIO;
const CARD_WIDTH = (SCREEN_WIDTH - GRID_PADDING * 2 - COLUMN_GAP * (COLUMNS - 1)) / COLUMNS;

export default function HomeScreen() {
  const { visitedCount, loaded } = useProvinceData();
  const [query, setQuery] = useState('');
  const [heroFailed, setHeroFailed] = useState(false);

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return getRegions()
      .map((region) => ({
        title: region.name,
        data: [q ? region.provinces.filter((p) => p.name.toLowerCase().includes(q)) : region.provinces],
      }))
      .filter((section) => section.data[0].length > 0);
  }, [query]);

  const progress = TOTAL_PROVINCES > 0 ? visitedCount / TOTAL_PROVINCES : 0;

  return (
    <View style={styles.container}>
      {heroFailed ? (
        <View style={[styles.hero, styles.heroFallback]}>
          <Text style={styles.heroFallbackText}>Banner image failed to load</Text>
        </View>
      ) : (
        <Image
          source={require('../assets/hero-banner.png')}
          style={styles.hero}
          resizeMode="cover"
          onError={() => setHeroFailed(true)}
        />
      )}

      <View style={styles.welcomeBlock}>
        <Text style={styles.welcomeTitle}>Welcome, Explorer! 🇵🇭</Text>
        <Text style={styles.welcomeDescription}>
          Track your journey across all 82 provinces of the Philippines. Mark the ones you've
          visited and save your favorite photos from each trip.
        </Text>
      </View>

      <View style={styles.progressBlock}>
        <Text style={styles.progressText}>
          {visitedCount} / {TOTAL_PROVINCES} provinces visited
        </Text>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${Math.round(progress * 100)}%` }]} />
        </View>
      </View>

      <Link href="/map" asChild>
        <TouchableOpacity style={styles.mapButton} activeOpacity={0.8}>
          <Text style={styles.mapButtonText}>🗺️ View Map</Text>
        </TouchableOpacity>
      </Link>

      <TextInput
        style={styles.search}
        placeholder="Search a province..."
        placeholderTextColor="#777"
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
      />

      {loaded && (
        <SectionList
          sections={sections}
          keyExtractor={(_, index) => `row-${index}`}
          renderSectionHeader={({ section }) => (
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
            </View>
          )}
          renderItem={({ item }) => <ProvinceGrid provinces={item} />}
          contentContainerStyle={{ paddingBottom: 24 }}
          stickySectionHeadersEnabled={false}
          ListFooterComponent={
            <Text style={styles.versionText}>
              {Updates.isEmbeddedLaunch
                ? 'build: embedded (no OTA update)'
                : `update: ${Updates.updateId ?? 'unknown'} · ${Updates.createdAt?.toLocaleString() ?? ''}`}
            </Text>
          }
        />
      )}
    </View>
  );
}

function ProvinceGrid({ provinces }: { provinces: Province[] }) {
  return (
    <View style={styles.grid}>
      {provinces.map((province, index) => (
        <ProvinceCard
          key={province.id}
          province={province}
          spaced={index % COLUMNS !== COLUMNS - 1}
        />
      ))}
    </View>
  );
}

function ProvinceCard({ province, spaced }: { province: Province; spaced: boolean }) {
  const { isVisited, getPhotos } = useProvinceData();
  const visited = isVisited(province.id);
  const photos = getPhotos(province.id);
  const thumbnail = photos[0]?.uri;

  return (
    <Link href={{ pathname: '/province/[id]', params: { id: province.id } }} asChild>
      <TouchableOpacity
        style={StyleSheet.flatten([styles.card, spaced && { marginRight: COLUMN_GAP }])}
        activeOpacity={0.7}
      >
        <View style={styles.cardImageWrap}>
          {thumbnail ? (
            <Image source={{ uri: thumbnail }} style={styles.cardImage} />
          ) : (
            <View style={[styles.cardImage, styles.cardPlaceholder]}>
              <Text style={styles.cardPlaceholderText}>📍</Text>
            </View>
          )}
          {visited && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>✓</Text>
            </View>
          )}
        </View>
        <Text style={styles.cardName} numberOfLines={2}>
          {province.name}
        </Text>
      </TouchableOpacity>
    </Link>
  );
}

const ACCENT = '#22c55e';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  hero: { width: SCREEN_WIDTH, height: HERO_HEIGHT },
  heroFallback: { backgroundColor: '#1c1c1e', alignItems: 'center', justifyContent: 'center' },
  heroFallbackText: { color: '#777', fontSize: 12 },
  versionText: { textAlign: 'center', color: '#444', fontSize: 10, paddingVertical: 6 },
  welcomeBlock: { paddingHorizontal: 16, paddingTop: 24, paddingBottom: 4 },
  welcomeTitle: { fontSize: 22, fontWeight: '800', color: '#fff', marginBottom: 6 },
  welcomeDescription: { fontSize: 13, lineHeight: 18, color: '#9a9a9a' },
  progressBlock: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 8 },
  progressText: { fontSize: 14, fontWeight: '600', color: ACCENT, marginBottom: 6 },
  progressTrack: { height: 8, borderRadius: 4, backgroundColor: '#1c1c1e', overflow: 'hidden' },
  progressFill: { height: 8, backgroundColor: ACCENT, borderRadius: 4 },
  mapButton: {
    marginHorizontal: 16,
    marginTop: 4,
    marginBottom: 10,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#1c1c1e',
    alignItems: 'center',
  },
  mapButtonText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  search: {
    marginHorizontal: 16,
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
    paddingTop: 28,
    paddingBottom: 10,
  },
  sectionTitle: { fontSize: 13, fontWeight: '700', color: '#777', textTransform: 'uppercase' },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
  },
  card: { width: CARD_WIDTH, marginBottom: ROW_GAP },
  cardImageWrap: { position: 'relative' },
  cardImage: {
    width: CARD_WIDTH,
    height: CARD_WIDTH,
    borderRadius: 10,
    backgroundColor: '#1c1c1e',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
  },
  cardPlaceholder: { alignItems: 'center', justifyContent: 'center' },
  cardPlaceholderText: { fontSize: 20 },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { color: '#000', fontSize: 11, fontWeight: '800' },
  cardName: { marginTop: 4, fontSize: 11, color: '#ddd', textAlign: 'center' },
});
