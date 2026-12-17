export const LIGHT_COLORS = {
  bg: '#F7F7FA',
  card: '#FFFFFF',
  border: '#ECECEE',
  primary: '#FF5B00',
  primaryDark: '#E04E00',
  primarySoft: '#FFE8DB',
  success: '#00BFA6',
  successSoft: '#D9F7F1',
  danger: '#FF4D6D',
  textPrimary: '#1A1A1A',
  textSecondary: '#767676',
  textMuted: '#AFAFAF',
  chipInactive: '#F1F1F4',
};

export const DARK_COLORS = {
  bg: '#000000',
  card: '#1C1C1E',
  border: 'rgba(255,255,255,0.1)',
  primary: '#FF6A33',
  primaryDark: '#FF5B00',
  primarySoft: '#3A2415',
  success: '#00BFA6',
  successSoft: '#123C36',
  danger: '#FF6B6B',
  textPrimary: '#FFFFFF',
  textSecondary: '#9A9A9A',
  textMuted: '#6B6B6E',
  chipInactive: '#2C2C2E',
};

export type ThemeColors = typeof LIGHT_COLORS;

// Fixed tab bar styling that stays the same in both light and dark mode,
// so the bottom navigation never clashes with either theme.
export const TAB_BAR = {
  background: '#161618',
  active: '#FF7A3D',
  inactive: '#8E8E93',
  border: 'rgba(255,255,255,0.08)',
};

export const REGION_COLORS = [
  '#FF5B00',
  '#00BFA6',
  '#7C5CFC',
  '#FFB300',
  '#FF4D8D',
  '#2F80ED',
  '#2BB673',
  '#FF8A3D',
];

export function colorForIndex(index: number): string {
  return REGION_COLORS[index % REGION_COLORS.length];
}

export const SHADOW = {
  shadowColor: '#000',
  shadowOpacity: 0.06,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 3 },
  elevation: 2,
};
