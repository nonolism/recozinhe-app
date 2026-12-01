import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useLayout } from '../layout';
import { colors, fonts, type } from '../theme';
import Logo from './Logo';
import PhotoSticker from './PhotoSticker';

export default function AuthLayout({ children }) {
  const { twoPane, rail } = useLayout();

  const form = (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView
        contentContainerStyle={[styles.content, rail && styles.contentWide]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={rail ? styles.formWide : null}>{children}</View>
      </ScrollView>
    </KeyboardAvoidingView>
  );

  if (!twoPane) return <SafeAreaView style={styles.safe}>{form}</SafeAreaView>;

  return (
    <View style={[styles.safe, styles.row]}>
      <View style={styles.brandPane}>
        <View style={styles.brandTop}>
          <Logo size={48} color={colors.white} />
          <Text style={styles.brandName}>
            Re<Text style={{ color: colors.greenLight }}>Cozinhe</Text>
          </Text>
        </View>
        <View>
          <PhotoSticker style={styles.sticker} />
          <Text style={styles.brandLabel}>ZERO DESPERDÍCIO</Text>
          <Text style={styles.brandTitle}>Antes de descartar, descubra o que ainda pode se aproveitar</Text>
          <Text style={styles.brandText}>
            Fotografe o que sobrou, o que vai vencer ou o que seria descartado. A gente te mostra o que fazer.
          </Text>
        </View>
        <View />
      </View>
      <View style={styles.formPane}>{form}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  row: { flexDirection: 'row' },
  content: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 24, paddingVertical: 40 },
  contentWide: { alignItems: 'center' },
  formWide: { width: '100%', maxWidth: 440 },
  brandPane: {
    flex: 1,
    maxWidth: 640,
    margin: 16,
    borderRadius: 28,
    backgroundColor: colors.dark,
    padding: 48,
    justifyContent: 'space-between',
  },
  brandTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  brandName: { fontFamily: fonts.title, fontSize: 28, color: colors.white },
  sticker: {
    alignSelf: 'flex-start',
    marginBottom: 48,
    transform: [{ rotate: '-8deg' }, { scale: 1.6 }],
    marginLeft: 20,
  },
  brandLabel: { fontFamily: fonts.medium, color: colors.greenLight, letterSpacing: 1.5, fontSize: 14, lineHeight: 20 },
  brandTitle: { fontFamily: fonts.title, fontSize: 45, lineHeight: 52, color: colors.white, marginTop: 16 },
  brandText: { ...type.bodyLarge, color: '#E9E2D2', marginTop: 20, maxWidth: 480 },
  formPane: { flex: 1 },
});
