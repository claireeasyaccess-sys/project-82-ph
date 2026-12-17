import { router } from 'expo-router';
import { useMemo, useRef } from 'react';
import { Animated, Dimensions, PanResponder, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';

import { PROVINCES } from '../../data/provinces';
import { MAP_VIEWBOX, METRO_MANILA_PATH, PROVINCE_PATHS } from '../../data/provinceMap';
import { useProvinceData } from '../../lib/ProvinceDataContext';
import { useAppTheme } from '../../lib/ThemeContext';
import { SHADOW, ThemeColors } from '../../lib/theme';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const MAP_WIDTH = SCREEN_WIDTH - 32;
const MAP_HEIGHT = MAP_WIDTH * (MAP_VIEWBOX.height / MAP_VIEWBOX.width);
const MIN_SCALE = 1;
const MAX_SCALE = 6;
const DOUBLE_TAP_MS = 300;

function distanceBetween(touches: { pageX: number; pageY: number }[]) {
  const [a, b] = touches;
  return Math.hypot(a.pageX - b.pageX, a.pageY - b.pageY);
}

export default function MapScreen() {
  const { isVisited } = useProvinceData();
  const { mode, colors } = useAppTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const unvisitedStops =
    mode === 'dark' ? (['#3A3A3C', '#2C2C2E'] as const) : (['#E4E4EA', '#C9C9D2'] as const);
  const metroFill = mode === 'dark' ? '#2C2C2E' : '#D8D8DE';

  const scaleRef = useRef(1);
  const translateRef = useRef({ x: 0, y: 0 });
  const gestureStart = useRef({ scale: 1, x: 0, y: 0, distance: 0, panX: 0, panY: 0 });
  const lastTap = useRef(0);

  const animatedValue = useRef(
    new Animated.ValueXY({ x: 0, y: 0 })
  ).current;
  const scaleValue = useRef(new Animated.Value(1)).current;

  function applyTransform() {
    scaleValue.setValue(scaleRef.current);
    animatedValue.setValue(translateRef.current);
  }

  function clamp() {
    const maxX = Math.max(0, (MAP_WIDTH * (scaleRef.current - 1)) / 2);
    const maxY = Math.max(0, (MAP_HEIGHT * (scaleRef.current - 1)) / 2);
    translateRef.current = {
      x: Math.min(maxX, Math.max(-maxX, translateRef.current.x)),
      y: Math.min(maxY, Math.max(-maxY, translateRef.current.y)),
    };
    applyTransform();
  }

  function resetZoom() {
    scaleRef.current = 1;
    translateRef.current = { x: 0, y: 0 };
    Animated.parallel([
      Animated.timing(scaleValue, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.timing(animatedValue, { toValue: { x: 0, y: 0 }, duration: 200, useNativeDriver: true }),
    ]).start();
  }

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_evt, gestureState) =>
        Math.abs(gestureState.dx) > 4 || Math.abs(gestureState.dy) > 4,
      onPanResponderGrant: (evt) => {
        const touches = evt.nativeEvent.touches;
        gestureStart.current.scale = scaleRef.current;
        gestureStart.current.panX = translateRef.current.x;
        gestureStart.current.panY = translateRef.current.y;
        if (touches.length === 2) {
          gestureStart.current.distance = distanceBetween(touches as any);
        } else if (touches.length === 1) {
          const now = Date.now();
          if (now - lastTap.current < DOUBLE_TAP_MS) {
            resetZoom();
          }
          lastTap.current = now;
        }
      },
      onPanResponderMove: (evt, gestureState) => {
        const touches = evt.nativeEvent.touches;
        if (touches.length === 2) {
          const dist = distanceBetween(touches as any);
          if (gestureStart.current.distance > 0) {
            const nextScale =
              (gestureStart.current.scale * dist) / gestureStart.current.distance;
            scaleRef.current = Math.min(MAX_SCALE, Math.max(MIN_SCALE, nextScale));
            applyTransform();
          }
        } else if (touches.length === 1 && scaleRef.current > 1) {
          translateRef.current = {
            x: gestureStart.current.panX + gestureState.dx,
            y: gestureStart.current.panY + gestureState.dy,
          };
          applyTransform();
        }
      },
      onPanResponderRelease: () => {
        clamp();
      },
    })
  ).current;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>How many provinces have you visited?</Text>
        <Text style={styles.subtitle}>Tap a province to open it. Pinch to zoom, drag to pan.</Text>
      </View>

      <View style={styles.mapWrap} {...panResponder.panHandlers}>
        <Animated.View
          style={[
            styles.mapInner,
            {
              transform: [
                { translateX: animatedValue.x },
                { translateY: animatedValue.y },
                { scale: scaleValue },
              ],
            },
          ]}
        >
          <Svg
            width={MAP_WIDTH}
            height={MAP_HEIGHT}
            viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`}
          >
            <Defs>
              <LinearGradient id="visitedGrad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor="#2DE0C2" />
                <Stop offset="1" stopColor="#00A98D" />
              </LinearGradient>
              <LinearGradient id="unvisitedGrad" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={unvisitedStops[0]} />
                <Stop offset="1" stopColor={unvisitedStops[1]} />
              </LinearGradient>
            </Defs>

            <Path d={METRO_MANILA_PATH} fill={metroFill} stroke={colors.card} strokeWidth={0.5} />

            {PROVINCES.map((province) => {
              const d = PROVINCE_PATHS[province.id];
              if (!d) return null;
              const visited = isVisited(province.id);
              return (
                <Path
                  key={province.id}
                  d={d}
                  fill={visited ? 'url(#visitedGrad)' : 'url(#unvisitedGrad)'}
                  stroke={colors.card}
                  strokeWidth={0.6}
                  onPress={() =>
                    router.push({ pathname: '/province/[id]', params: { id: province.id } })
                  }
                />
              );
            })}
          </Svg>
        </Animated.View>
      </View>

      <View style={styles.legendRow}>
        <View style={styles.legendItem}>
          <View style={[styles.legendSwatch, { backgroundColor: colors.success }]} />
          <Text style={styles.legendText}>Visited</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendSwatch, { backgroundColor: unvisitedStops[1] }]} />
          <Text style={styles.legendText}>Not yet</Text>
        </View>
      </View>
    </View>
  );
}

function createStyles(COLORS: ThemeColors) {
  return StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.bg },
    header: { padding: 16, paddingBottom: 8 },
    title: { fontSize: 22, fontWeight: '800', color: COLORS.textPrimary },
    subtitle: { fontSize: 13, color: COLORS.textSecondary, marginTop: 4 },
    mapWrap: {
      flex: 1,
      marginHorizontal: 16,
      marginBottom: 8,
      backgroundColor: COLORS.card,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: COLORS.border,
      overflow: 'hidden',
      alignItems: 'center',
      justifyContent: 'center',
      ...SHADOW,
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
    legendText: { color: COLORS.textSecondary, fontSize: 13 },
  });
}
