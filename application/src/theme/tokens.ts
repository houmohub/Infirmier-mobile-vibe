export const palette = {
  light: {
    primary: '#1567D2',
    primaryDark: '#0D4FA8',
    primarySoft: '#E8F1FD',
    accent: '#0FB5A6',
    accentSoft: '#E2F7F5',
    bg: '#F6F8FB',
    surface: '#FFFFFF',
    text: '#1A2233',
    text2: '#5B6B7F',
    text3: '#8A97A8',
    border: '#E3E9F0',
    danger: '#E5484D',
    dangerSoft: '#FDEBEC',
    warning: '#B45309',
    warningSoft: '#FEF3C7',
    success: '#188554',
    successSoft: '#E5F6EE',
    toastText: '#F6F8FB',
  },
  dark: {
    primary: '#6AA5F8',
    primaryDark: '#3F82E0',
    primarySoft: '#17263E',
    accent: '#2DD4BF',
    accentSoft: '#0F2F2C',
    bg: '#0F1720',
    surface: '#182230',
    text: '#E6EDF5',
    text2: '#9FB0C3',
    text3: '#6C7D91',
    border: '#26344A',
    danger: '#F2666B',
    dangerSoft: '#3A1D20',
    warning: '#F5A524',
    warningSoft: '#3A2C10',
    success: '#46C98A',
    successSoft: '#12301F',
    toastText: '#0F1720',
  },
} as const;

export type Palette = (typeof palette)[keyof typeof palette];

export const spacing = {
  xs: 4,
  s: 8,
  m: 12,
  l: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radius = {
  s: 8,
  m: 12,
  l: 16,
  pill: 999,
} as const;

export const type = {
  caption: { fontSize: 11, fontWeight: '400' as const },
  label: { fontSize: 12, fontWeight: '600' as const },
  body: { fontSize: 14, fontWeight: '400' as const },
  bodyStrong: { fontSize: 14, fontWeight: '700' as const },
  cardTitle: { fontSize: 15, fontWeight: '700' as const },
  section: { fontSize: 18, fontWeight: '800' as const },
  screen: { fontSize: 28, fontWeight: '800' as const },
} as const;

export const touch = {
  minHeight: 52,
  minTarget: 48,
};

export const shadow = (p: Palette) => ({
  shadowColor: '#101828',
  shadowOpacity: 0.06,
  shadowRadius: 8,
  shadowOffset: { width: 0, height: 2 },
  elevation: 2,
});
