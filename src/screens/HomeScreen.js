import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { FlatList, Image, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import * as api from '../api';
import ListItem from '../components/ListItem';
import Logo from '../components/Logo';
import PhotoSticker from '../components/PhotoSticker';
import RecipeCard from '../components/RecipeCard';
import { EmptyState, IconButton, OutlinedButton, PrimaryButton, SectionTitle, TextButton } from '../components/ui';
import { gridColumns, itemWidth, pageStyle, useLayout } from '../layout';
import { BOTTOM_SPACE, colors, fonts, sizes, type } from '../theme';

export default function HomeScreen({ navigation }) {
  const layout = useLayout();
  const { twoPane, rail, contentWidth } = layout;
  const [latest, setLatest] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const [photo, suggested] = await Promise.all([api.getLatestPhoto(), api.getSuggestedRecipes()]);
      setLatest(photo);
      setRecipes(suggested);
      setError('');
    } catch (e) {
      setError(e.message);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  async function refresh() {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }

  const openLatest = () => navigation.navigate('PhotoResult', { photoId: latest.id });
  const openRecipe = (item) => navigation.navigate('RecipeDetail', { recipeId: item.id });

  const hero = (
    <View style={[styles.hero, twoPane && styles.heroWide]}>
      <PhotoSticker uri={latest?.image} style={[styles.sticker, twoPane && styles.stickerWide]} />
      <Text style={styles.heroLabel}>ZERO DESPERDÍCIO</Text>
      <Text style={[styles.heroTitle, twoPane && styles.heroTitleWide]}>
        Antes de descartar, descubra o que ainda pode se aproveitar
      </Text>
      <Text style={[styles.heroText, twoPane && styles.heroTextWide]}>
        Fotografe o que sobrou, o que vai vencer ou o que seria descartado. A gente te mostra o que fazer.
      </Text>
      <PrimaryButton
        title="Fotografar"
        icon="camera"
        color={colors.orange}
        textColor={colors.dark}
        style={styles.heroButton}
        onPress={() => navigation.navigate('Camera')}
      />
    </View>
  );

  const identified = twoPane ? (
    <View style={styles.latestCard}>
      <Text style={styles.latestLabel}>Identificado agora</Text>
      {latest ? (
        <>
          <Pressable onPress={openLatest} accessibilityRole="button" accessibilityLabel="Abrir resultado da foto">
            <Image source={{ uri: latest.image }} style={styles.latestImage} />
          </Pressable>
          <View style={styles.latestRow}>
            <Text style={styles.latestName} numberOfLines={2}>
              {latest.identified_ingredient?.name || 'Foto'}
            </Text>
            {latest.confidence != null && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{latest.confidence}%</Text>
              </View>
            )}
          </View>
          <OutlinedButton title="Ver resultado" icon="arrow-right" onPress={openLatest} />
        </>
      ) : (
        <>
          <View style={[styles.latestImage, styles.latestEmpty]}>
            <PhotoSticker />
          </View>
          <Text style={styles.latestName}>Nenhum alimento ainda</Text>
        </>
      )}
    </View>
  ) : (
    <View style={styles.identified}>
      {latest ? (
        <ListItem
          leading={<Image source={{ uri: latest.image }} style={styles.thumb} />}
          title={latest.identified_ingredient?.name}
          subtitle="Identificado agora"
          trailing={
            latest.confidence != null ? (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{latest.confidence}%</Text>
              </View>
            ) : null
          }
          chevron
          onPress={openLatest}
        />
      ) : (
        <ListItem leading={<View style={styles.thumb} />} title="Nenhum alimento ainda" subtitle="Identificado agora" />
      )}
    </View>
  );

  const columns = gridColumns(contentWidth, { minItem: 200, max: 5 });
  const cardWidth = itemWidth(contentWidth, columns);
  const suggested =
    recipes.length === 0 ? (
      <EmptyState text="Fotografe um alimento para ver receitas que reaproveitam ele." />
    ) : rail ? (
      <View style={styles.grid}>
        {recipes.slice(0, columns * 2).map((item) => (
          <RecipeCard key={item.id} recipe={item} width={cardWidth} onPress={() => openRecipe(item)} />
        ))}
      </View>
    ) : (
      <FlatList
        horizontal
        data={recipes}
        keyExtractor={(item) => String(item.id)}
        showsHorizontalScrollIndicator={false}
        style={styles.carousel}
        contentContainerStyle={{ gap: 12, paddingHorizontal: sizes.margin }}
        renderItem={({ item }) => <RecipeCard recipe={item} width={160} onPress={() => openRecipe(item)} />}
      />
    );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={[styles.content, pageStyle(layout), rail && styles.contentWide]}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
      >
        <View style={styles.header}>
          {rail ? (
            <Text style={styles.pageTitle}>Início</Text>
          ) : (
            <View style={styles.brand}>
              <Logo size={40} />
              <Text style={styles.brandText}>
                Re<Text style={{ color: colors.greenDark }}>Cozinhe</Text>
              </Text>
            </View>
          )}
          <IconButton icon="bell" label="Notificações" variant="filled" />
        </View>

        {twoPane ? (
          <View style={styles.panes}>
            <View style={{ flex: 2 }}>{hero}</View>
            <View style={{ flex: 1 }}>{identified}</View>
          </View>
        ) : (
          <>
            {hero}
            {identified}
          </>
        )}

        {!!error && <Text style={styles.error}>{error}</Text>}

        <View style={styles.sectionHeader}>
          <SectionTitle>Receitas sugeridas</SectionTitle>
          <TextButton title="Ver todas" icon="arrow-right" onPress={() => navigation.navigate('Suggested')} />
        </View>
        {suggested}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingTop: 8, paddingBottom: BOTTOM_SPACE },
  contentWide: { paddingTop: 16, paddingBottom: 48 },
  header: { height: sizes.topAppBar, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandText: { fontFamily: fonts.title, fontSize: 22, color: colors.dark },
  pageTitle: { ...type.headlineMedium, color: colors.dark },
  panes: { flexDirection: 'row', gap: 24, marginTop: 8, alignItems: 'stretch' },
  hero: { marginTop: 8, backgroundColor: colors.dark, borderRadius: 16, padding: 20 },
  heroWide: { marginTop: 0, flex: 1, borderRadius: 28, padding: 40, justifyContent: 'center' },
  sticker: { position: 'absolute', top: -10, right: 16 },
  stickerWide: { top: 24, right: 40, transform: [{ rotate: '10deg' }, { scale: 1.5 }] },
  heroLabel: { fontFamily: fonts.medium, color: colors.greenLight, letterSpacing: 1.5, fontSize: 14, lineHeight: 20 },
  heroTitle: { ...type.headlineSmall, color: colors.white, marginTop: 12, paddingRight: 48 },
  heroTitleWide: { fontFamily: fonts.title, fontSize: 36, lineHeight: 44, paddingRight: 120, maxWidth: 640 },
  heroText: { ...type.bodyMedium, color: '#E9E2D2', marginTop: 12 },
  heroTextWide: { ...type.bodyLarge, maxWidth: 520 },
  heroButton: { alignSelf: 'flex-start', marginTop: 20 },
  error: { ...type.bodyMedium, color: colors.orangeDark, marginTop: 12 },
  identified: { marginTop: 12, borderRadius: 12, overflow: 'hidden' },
  thumb: { width: 56, height: 56, borderRadius: 12, backgroundColor: '#BDB49D' },
  latestCard: { flex: 1, backgroundColor: colors.white, borderRadius: 28, padding: 24, gap: 16 },
  latestLabel: { ...type.titleMedium, color: colors.textSecondary },
  latestImage: { width: '100%', aspectRatio: 1.6, borderRadius: 16, backgroundColor: colors.placeholder },
  latestEmpty: { alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surfaceContainer },
  latestRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  latestName: { ...type.titleLarge, color: colors.dark, flexShrink: 1 },
  badge: { backgroundColor: colors.dark, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  badgeText: { ...type.labelMedium, color: colors.greenLight },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 12,
  },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  carousel: { marginHorizontal: -sizes.margin },
});
