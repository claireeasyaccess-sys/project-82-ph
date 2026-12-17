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

import { getRegions, Province, TOTAL_PROVINCES } from '../../data/provinces';
import { useProvinceData } from '../../lib/ProvinceDataContext';
import { useAppTheme } from '../../lib/ThemeContext';
import { colorForIndex, SHADOW, ThemeColors } from '../../lib/theme';

const COLUMNS = 4;
const GRID_PADDING = 16;
const COLUMN_GAP = 28;
const ROW_GAP = 36;
const HERO_ASPECT_RATIO = 1774 / 887;
const HERO_MAX_HEIGHT = 260;
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const HERO_HEIGHT = Math.min(SCREEN_WIDTH / HERO_ASPECT_RATIO, HERO_MAX_HEIGHT);
const CARD_WIDTH = (SCREEN_WIDTH - GRID_PADDING * 2 - COLUMN_GAP * (COLUMNS - 1)) / COLUMNS;

export default function HomeScreen() {
  const { visitedCount, loaded } = useProvinceData();
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [query, setQuery] = useState('');
  const [heroFailed, setHeroFailed] = useState(false);

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return getRegions()
      .map((region, index) => ({
        title: region.name,
        index,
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
          source={require('../../assets/hero-banner.png')}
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

      <TextInput
        style={styles.search}
        placeholder="Search a province..."
        placeholderTextColor={colors.textMuted}
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
      />

      {loaded && (
        <SectionList
          style={styles.sectionList}
          sections={sections}
          keyExtractor={(_, index) => `row-${index}`}
          renderSectionHeader={({ section }) => (
            <View style={styles.sectionHeader}>
              <View style={[styles.sectionDot, { backgroundColor: colorForIndex(section.index) }]} />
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
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);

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
  const { colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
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

function createStyles(COLORS: ThemeColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.bg },
    sectionList: { flex: 1 },
    hero: { width: SCREEN_WIDTH, height: HERO_HEIGHT },
    heroFallback: { backgroundColor: COLORS.primarySoft, alignItems: 'center', justifyContent: 'center' },
    heroFallbackText: { color: COLORS.textSecondary, fontSize: 12 },
    versionText: { textAlign: 'center', color: COLORS.textMuted, fontSize: 10, paddingVertical: 6 },
    welcomeBlock: { paddingHorizontal: 16, paddingTop: 24, paddingBottom: 4 },
    welcomeTitle: { fontSize: 22, fontWeight: '800', color: COLORS.textPrimary, marginBottom: 6 },
    welcomeDescription: { fontSize: 13, lineHeight: 18, color: COLORS.textSecondary },
    progressBlock: { paddingHorizontal: 16, paddingTop: 14, paddingBottom: 8 },
    progressText: { fontSize: 14, fontWeight: '700', color: COLORS.primary, marginBottom: 6 },
    progressTrack: { height: 8, borderRadius: 4, backgroundColor: COLORS.chipInactive, overflow: 'hidden' },
    progressFill: { height: 8, backgroundColor: COLORS.primary, borderRadius: 4 },
    search: {
      marginHorizontal: 16,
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
      paddingTop: 28,
      paddingBottom: 10,
      gap: 8,
    },
    sectionDot: { width: 8, height: 8, borderRadius: 4 },
    sectionTitle: {
      fontSize: 13,
      fontWeight: '700',
      color: COLORS.textSecondary,
      textTransform: 'uppercase',
    },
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
      borderRadius: 14,
      backgroundColor: COLORS.card,
      borderWidth: 1,
      borderColor: COLORS.border,
      ...SHADOW,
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
      backgroundColor: COLORS.success,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 1.5,
      borderColor: COLORS.card,
    },
    badgeText: { color: '#fff', fontSize: 11, fontWeight: '800' },
    cardName: { marginTop: 6, fontSize: 11, color: COLORS.textPrimary, fontWeight: '600', textAlign: 'center' },
  });
}
