import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { FlatList, Image, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import * as api from '../api';
import ListItem from '../components/ListItem';
import Logo from '../components/Logo';
import PhotoSticker from '../components/PhotoSticker';
import RecipeCard from '../components/RecipeCard';
import { EmptyState, IconButton, PrimaryButton, SectionTitle, TextButton } from '../components/ui';
import { BOTTOM_SPACE, colors, fonts, sizes, type } from '../theme';

export default function HomeScreen({ navigation }) {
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

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
      >
        <View style={styles.header}>
          <View style={styles.brand}>
            <Logo size={40} />
            <Text style={styles.brandText}>
              Re<Text style={{ color: colors.greenDark }}>Cozinhe</Text>
            </Text>
          </View>
          <IconButton icon="bell" label="Notificações" variant="filled" />
        </View>

        <View style={styles.hero}>
          <PhotoSticker uri={latest?.image} style={styles.sticker} />
          <Text style={styles.heroLabel}>ZERO DESPERDÍCIO</Text>
          <Text style={styles.heroTitle}>Antes de descartar, descubra o que ainda pode se aproveitar</Text>
          <Text style={styles.heroText}>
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

        {!!error && <Text style={styles.error}>{error}</Text>}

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
              onPress={() => navigation.navigate('PhotoResult', { photoId: latest.id })}
            />
          ) : (
            <ListItem
              leading={<View style={styles.thumb} />}
              title="Nenhum alimento ainda"
              subtitle="Identificado agora"
            />
          )}
        </View>

        <View style={styles.sectionHeader}>
          <SectionTitle>Receitas sugeridas</SectionTitle>
          <TextButton title="Ver todas" icon="arrow-right" onPress={() => navigation.navigate('Suggested')} />
        </View>

        {recipes.length === 0 ? (
          <EmptyState text="Fotografe um alimento para ver receitas que reaproveitam ele." />
        ) : (
          <FlatList
            horizontal
            data={recipes}
            keyExtractor={(item) => String(item.id)}
            showsHorizontalScrollIndicator={false}
            style={styles.carousel}
            contentContainerStyle={{ gap: 12, paddingHorizontal: sizes.margin }}
            renderItem={({ item }) => (
              <RecipeCard
                recipe={item}
                width={160}
                onPress={() => navigation.navigate('RecipeDetail', { recipeId: item.id })}
              />
            )}
          />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: sizes.margin, paddingTop: 8, paddingBottom: BOTTOM_SPACE },
  header: { height: sizes.topAppBar, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandText: { fontFamily: fonts.title, fontSize: 22, color: colors.dark },
  hero: {
    marginTop: 8,
    backgroundColor: colors.dark,
    borderRadius: 16,
    padding: 20,
  },
  sticker: { position: 'absolute', top: -10, right: 16 },
  heroLabel: { fontFamily: fonts.medium, color: colors.greenLight, letterSpacing: 1.5, fontSize: 14, lineHeight: 20 },
  heroTitle: { ...type.headlineSmall, color: colors.white, marginTop: 12, paddingRight: 48 },
  heroText: { ...type.bodyMedium, color: '#E9E2D2', marginTop: 12 },
  heroButton: { alignSelf: 'flex-start', marginTop: 20 },
  error: { ...type.bodyMedium, color: colors.orangeDark, marginTop: 12 },
  identified: { marginTop: 12, borderRadius: 12, overflow: 'hidden' },
  thumb: { width: 56, height: 56, borderRadius: 12, backgroundColor: '#BDB49D' },
  badge: { backgroundColor: colors.dark, borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  badgeText: { ...type.labelMedium, color: colors.greenLight },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 8,
  },
  carousel: { marginHorizontal: -sizes.margin },
});
