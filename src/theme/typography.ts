import { TextStyle } from 'react-native';

export const typography: Record<string, TextStyle> = {
  displayLarge: { fontSize: 32, fontWeight: '800', letterSpacing: -0.5, color: '#F5F5F5' },
  displayMedium: { fontSize: 28, fontWeight: '800', color: '#F5F5F5' },
  titleLarge: { fontSize: 20, fontWeight: '800', color: '#F5F5F5' },
  bodyLarge: { fontSize: 16, fontWeight: '600', color: '#F5F5F5' },
  bodyMedium: { fontSize: 15, fontWeight: '500', color: '#F5F5F5' },
  bodySmall: { fontSize: 14, fontWeight: '400', color: '#F5F5F5' },
  caption: { fontSize: 13, fontWeight: '600', color: '#8A8A8A' },
  label: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.88,
    textTransform: 'uppercase',
    color: '#8A8A8A',
  },
  micro: { fontSize: 10, fontWeight: '600', letterSpacing: 0.5, color: '#8A8A8A' },
};
