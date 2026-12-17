import { router, Stack } from 'expo-router';
import { Dimensions, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { PROVINCES } from '../data/provinces';
import { MAP_VIEWBOX, METRO_MANILA_PATH, PROVINCE_PATHS } from '../data/provinceMap';
import { useProvinceData } from '../lib/ProvinceDataContext';

const ACCENT = '#22c55e';
const { width: SCREEN_WIDTH } = Dimensions.get('window');
const MAP_WIDTH = SCREEN_WIDTH - 32;
const MAP_HEIGHT = MAP_WIDTH * (MAP_VIEWBOX.height / MAP_VIEWBOX.width);

export default function MapScreen() {
  const { isVisited } = useProvinceData();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Map' }} />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Your Philippines</Text>
        <Text style={styles.subtitle}>Tap a province to open it.</Text>

        <View style={styles.mapWrap}>
          <Svg
            width={MAP_WIDTH}
            height={MAP_HEIGHT}
            viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`}
          >
            <Path d={METRO_MANILA_PATH} fill="#333" stroke="#000" strokeWidth={0.5} />
            {PROVINCES.map((province) => {
              const d = PROVINCE_PATHS[province.id];
              if (!d) return null;
              const visited = isVisited(province.id);
              return (
                <Path
                  key={province.id}
                  d={d}
                  fill={visited ? ACCENT : '#2c2c2e'}
                  stroke="#000"
                  strokeWidth={0.6}
                  onPress={() =>
                    router.push({ pathname: '/province/[id]', params: { id: province.id } })
                  }
                />
              );
            })}
          </Svg>
        </View>

        <View style={styles.legendRow}>
          <View style={styles.legendItem}>
            <View style={[styles.legendSwatch, { backgroundColor: ACCENT }]} />
            <Text style={styles.legendText}>Visited</Text>
          </View>
          <View style={styles.legendItem}>
            <View style={[styles.legendSwatch, { backgroundColor: '#2c2c2e' }]} />
            <Text style={styles.legendText}>Not yet</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  scrollContent: { padding: 16, alignItems: 'center', paddingBottom: 40 },
  title: { fontSize: 22, fontWeight: '800', color: '#fff', alignSelf: 'flex-start' },
  subtitle: { fontSize: 13, color: '#9a9a9a', alignSelf: 'flex-start', marginTop: 4, marginBottom: 16 },
  mapWrap: {
    backgroundColor: '#0a0a0a',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    padding: 8,
  },
  legendRow: { flexDirection: 'row', gap: 20, marginTop: 20 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legendSwatch: { width: 14, height: 14, borderRadius: 4 },
  legendText: { color: '#ddd', fontSize: 13 },
});
