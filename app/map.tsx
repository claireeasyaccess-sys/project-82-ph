import { router, Stack } from 'expo-router';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, {
  Defs,
  FeDropShadow,
  Filter,
  LinearGradient,
  Path,
  Stop,
} from 'react-native-svg';

import { PROVINCES } from '../data/provinces';
import { MAP_VIEWBOX, METRO_MANILA_PATH, PROVINCE_PATHS } from '../data/provinceMap';
import { useProvinceData } from '../lib/ProvinceDataContext';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const MAP_WIDTH = SCREEN_WIDTH - 32;
const MAP_HEIGHT = MAP_WIDTH * (MAP_VIEWBOX.height / MAP_VIEWBOX.width);
const MIN_SCALE = 1;
const MAX_SCALE = 6;

export default function MapScreen() {
  const { isVisited } = useProvinceData();

  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);

  function clampTranslation() {
    'worklet';
    const maxX = (MAP_WIDTH * (scale.value - 1)) / 2;
    const maxY = (MAP_HEIGHT * (scale.value - 1)) / 2;
    translateX.value = Math.min(maxX, Math.max(-maxX, translateX.value));
    translateY.value = Math.min(maxY, Math.max(-maxY, translateY.value));
    savedTranslateX.value = translateX.value;
    savedTranslateY.value = translateY.value;
  }

  const pinchGesture = Gesture.Pinch()
    .onUpdate((e) => {
      const next = savedScale.value * e.scale;
      scale.value = Math.min(MAX_SCALE, Math.max(MIN_SCALE, next));
    })
    .onEnd(() => {
      savedScale.value = scale.value;
      clampTranslation();
    });

  const panGesture = Gesture.Pan()
    .minDistance(10)
    .onUpdate((e) => {
      translateX.value = savedTranslateX.value + e.translationX;
      translateY.value = savedTranslateY.value + e.translationY;
    })
    .onEnd(() => {
      clampTranslation();
    });

  const doubleTapGesture = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      scale.value = withTiming(1);
      savedScale.value = 1;
      translateX.value = withTiming(0);
      translateY.value = withTiming(0);
      savedTranslateX.value = 0;
      savedTranslateY.value = 0;
    });

  const composedGesture = Gesture.Race(
    doubleTapGesture,
    Gesture.Simultaneous(pinchGesture, panGesture)
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Map' }} />
      <View style={styles.header}>
        <Text style={styles.title}>Your Philippines</Text>
        <Text style={styles.subtitle}>Tap a province to open it. Pinch to zoom, drag to pan.</Text>
      </View>

      <View style={styles.mapWrap}>
        <GestureDetector gesture={composedGesture}>
          <Animated.View style={[styles.mapInner, animatedStyle]}>
            <Svg
              width={MAP_WIDTH}
              height={MAP_HEIGHT}
              viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`}
            >
              <Defs>
                <LinearGradient id="visitedGrad" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor="#4ade80" />
                  <Stop offset="1" stopColor="#15803d" />
                </LinearGradient>
                <LinearGradient id="unvisitedGrad" x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor="#3a3a3c" />
                  <Stop offset="1" stopColor="#1c1c1e" />
                </LinearGradient>
                <Filter id="mapShadow" x="-20%" y="-20%" width="140%" height="140%">
                  <FeDropShadow dx={2} dy={4} stdDeviation={3} floodColor="#000" floodOpacity={0.6} />
                </Filter>
              </Defs>

              <Path
                d={METRO_MANILA_PATH}
                fill="#444"
                stroke="#000"
                strokeWidth={0.5}
                filter="url(#mapShadow)"
              />

              {PROVINCES.map((province) => {
                const d = PROVINCE_PATHS[province.id];
                if (!d) return null;
                const visited = isVisited(province.id);
                return (
                  <Path
                    key={province.id}
                    d={d}
                    fill={visited ? 'url(#visitedGrad)' : 'url(#unvisitedGrad)'}
                    stroke="#000"
                    strokeWidth={0.6}
                    filter="url(#mapShadow)"
                    onPress={() =>
                      router.push({ pathname: '/province/[id]', params: { id: province.id } })
                    }
                  />
                );
              })}
            </Svg>
          </Animated.View>
        </GestureDetector>
      </View>

      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          <View style={[styles.legendSwatch, { backgroundColor: '#22c55e' }]} />
          <Text style={styles.legendText}>Visited</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendSwatch, { backgroundColor: '#2c2c2e' }]} />
          <Text style={styles.legendText}>Not yet</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { padding: 16, paddingBottom: 8 },
  title: { fontSize: 22, fontWeight: '800', color: '#fff' },
  subtitle: { fontSize: 13, color: '#9a9a9a', marginTop: 4 },
  mapWrap: {
    flex: 1,
    marginHorizontal: 16,
    marginBottom: 8,
    backgroundColor: '#0a0a0a',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapInner: {
    width: MAP_WIDTH,
    height: Math.min(MAP_HEIGHT, SCREEN_HEIGHT),
    alignItems: 'center',
    justifyContent: 'center',
  },
  legendRow: { flexDirection: 'row', gap: 20, justifyContent: 'center', paddingBottom: 24 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legendSwatch: { width: 14, height: 14, borderRadius: 4 },
  legendText: { color: '#ddd', fontSize: 13 },
});
