export const COLORS = {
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
