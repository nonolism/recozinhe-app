import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import * as api from '../api';
import { showAlert } from '../dialog';
import BottomBar from '../components/BottomBar';
import { Fab, Loading, ScreenTitle, TopAppBar } from '../components/ui';
import { formatKg, recipeMeta } from '../format';
import { pageStyle, useLayout } from '../layout';
import { BOTTOM_SPACE_WITH_FAB, colors, sizes, type } from '../theme';

export default function RecipeDetailScreen({ navigation, route }) {
  const { recipeId, photoId } = route.params;
  const [recipe, setRecipe] = useState(null);
  const [saving, setSaving] = useState(false);
  const layout = useLayout();

  useEffect(() => {
    api
      .getRecipe(recipeId)
      .then(setRecipe)
      .catch((error) => showAlert('Erro', error.message));
  }, [recipeId]);

  async function markAsCooked() {
    setSaving(true);
    try {
      const body = { recipe: recipe.id };
      if (photoId) body.photo = photoId;
      const reuse = await api.registerReuse(body);
      showAlert('Parabéns!', `Você reaproveitou ${formatKg(reuse.saved_kg, { space: true })} de alimento.`);
    } catch (error) {
      showAlert('Erro', error.message);
    } finally {
      setSaving(false);
    }
  }

  if (!recipe) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <TopAppBar title="Receita" onBack={() => navigation.goBack()} />
        <Loading />
      </SafeAreaView>
    );
  }

  const header = (
    <>
      <ScreenTitle>{recipe.title}</ScreenTitle>
      <Text style={styles.meta}>
        {recipe.category?.name} · {recipeMeta(recipe)}
        {recipe.source === 'ia' ? ' · Gerada por IA' : ''}
      </Text>
    </>
  );

  const image = recipe.image ? (
    <Image source={{ uri: recipe.image }} style={styles.image} />
  ) : (
    <View style={styles.image} />
  );

  const details = (
    <View style={[styles.card, layout.twoPane && styles.cardWide]}>
      <Text style={styles.cardTitle}>Ingredientes</Text>
      {recipe.ingredients.map((item, index) => (
        <Text key={index} style={styles.bullet}>
          • {item}
        </Text>
      ))}

      <Text style={[styles.cardTitle, { marginTop: 20 }]}>Modo de Preparo</Text>
      {recipe.preparation_steps.map((step, index) => (
        <Text key={index} style={styles.bullet}>
          {index + 1}. {step}
        </Text>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <TopAppBar title="Receita" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={[styles.content, pageStyle(layout), layout.rail && styles.contentWide]}>
        {layout.twoPane ? (
          <View style={styles.panes}>
            <View style={styles.pane}>
              {header}
              {image}
            </View>
            <View style={styles.pane}>{details}</View>
          </View>
        ) : (
          <>
            {header}
            {image}
            {details}
          </>
        )}
      </ScrollView>

      <Fab
        icon="check"
        label="Fiz essa receita"
        color={colors.greenLight}
        textColor={colors.dark}
        loading={saving}
        onPress={markAsCooked}
      />
      <BottomBar navigation={navigation} active="recipes" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingTop: 8, paddingBottom: BOTTOM_SPACE_WITH_FAB },
  contentWide: { paddingBottom: 120 },
  panes: { flexDirection: 'row', gap: 24, alignItems: 'flex-start' },
  pane: { flex: 1 },
  cardWide: { marginTop: 0, borderRadius: 28, padding: 24 },
  meta: { ...type.bodyMedium, color: colors.textSecondary, marginTop: 4 },
  image: {
    width: '100%',
    aspectRatio: 1.8,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.greenBorder,
    marginTop: 16,
    backgroundColor: colors.placeholder,
  },
  card: {
    marginTop: 16,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
  },
  cardTitle: { ...type.titleMedium, color: colors.dark, marginBottom: 8 },
  bullet: { ...type.bodyLarge, color: colors.dark, marginBottom: 4 },
});
