import { StyleSheet } from 'react-native';
import { BG, INK, ACCENT } from '../config/theme.ts';

/**
 * Shared native layout and typography for this standalone demo.
 */
export const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: BG },
  page: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    padding: 24,
    paddingBottom: 40,
    gap: 20,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12, marginBottom: 20 },
  logo: { color: ACCENT, fontSize: 26 },
  eyebrow: { fontSize: 13, fontWeight: '800', letterSpacing: 2, color: INK },
  edition: { marginLeft: 'auto', fontSize: 10, color: '#6c746e', letterSpacing: 1 },
  title: { fontSize: 46, fontWeight: '800', letterSpacing: -2, color: INK, lineHeight: 50 },
  subtitle: { fontSize: 16, lineHeight: 25, color: '#647067', marginBottom: 4 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 22,
    gap: 16,
    borderWidth: 1,
    borderColor: '#e5e8e0',
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, flexWrap: 'wrap' },
  section: { fontSize: 20, fontWeight: '700', color: INK },
  muted: { fontSize: 13, color: '#647067', lineHeight: 21 },
  large: { fontSize: 36, fontWeight: '800', color: INK },
  button: {
    minHeight: 46,
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: '#e9ece5',
  },
  active: { backgroundColor: ACCENT },
  buttonText: { fontSize: 14, fontWeight: '700', color: INK },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d7ddd2',
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
    color: INK,
    minHeight: 52,
  },
  footer: {
    fontSize: 10,
    letterSpacing: 1.5,
    color: '#778276',
    textAlign: 'center',
    marginTop: 20,
  },
  bar: { height: 8, borderRadius: 4, backgroundColor: '#e7eade', overflow: 'hidden' },
  fill: { height: 8, backgroundColor: ACCENT, borderRadius: 4 },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 20,
    backgroundColor: '#e9ece5',
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  badgeText: { fontSize: 11, letterSpacing: 1, fontWeight: '700', color: INK },
});
