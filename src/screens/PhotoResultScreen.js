import { useEffect, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import * as api from '../api';
import { showAlert } from '../dialog';
import BottomBar from '../components/BottomBar';
import RecipeCard from '../components/RecipeCard';
import {
  EmptyState,
  Loading,
  OutlinedButton,
  PrimaryButton,
  ScreenTitle,
  SectionTitle,
  TopAppBar,
} from '../components/ui';
import { formatKg } from '../format';
import { gridColumns, itemWidth, pageStyle, useLayout } from '../layout';
import { BOTTOM_SPACE, colors, sizes, type } from '../theme';

export default function PhotoResultScreen({ navigation, route }) {
  const { photoId } = route.params;
  const [photo, setPhoto] = useState(route.params.photo || null);
  const [savingTip, setSavingTip] = useState(null);
  const layout = useLayout();

  useEffect(() => {
    if (!photo) {
      api
        .getPhoto(photoId)
        .then(setPhoto)
        .catch((error) => showAlert('Erro', error.message));
    }
  }, [photoId]);

  async function followTip(tip) {
    setSavingTip(tip.id);
    try {
      const reuse = await api.registerReuse({ tip: tip.id });
      showAlert('Boa!', `Você reaproveitou ${formatKg(reuse.saved_kg, { space: true })} de alimento.`);
    } catch (error) {
      showAlert('Erro', error.message);
    } finally {
      setSavingTip(null);
    }
  }

  if (!photo) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <TopAppBar title="Resultado da foto" onBack={() => navigation.goBack()} />
        <Loading />
      </SafeAreaView>
    );
  }

  const identified = photo.status === 'identificado';
  const food = photo.identified_ingredient?.name;

  const rightWidth = layout.twoPane ? (layout.contentWidth - 24) * 0.58 : layout.contentWidth;
  const columns = layout.rail ? gridColumns(rightWidth, { minItem: 200, max: 3 }) : 2;
  const cardWidth = layout.rail ? itemWidth(rightWidth, columns, 12) : null;

  const summary = (
    <>
      <ScreenTitle>{identified ? food : 'Não identificamos o alimento'}</ScreenTitle>
      <Image source={{ uri: photo.image }} style={styles.image} />
      {identified ? (
        <View style={styles.card}>
          <Info label="Certeza da IA" value={photo.confidence != null ? `${photo.confidence}%` : '—'} />
          {!!photo.food_part && <Info label="Parte" value={photo.food_part} />}
          {!!photo.condition && <Info label="Estado" value={photo.condition} />}
          {!!photo.estimated_weight_g && <Info label="Peso aproximado" value={`${photo.estimated_weight_g} g`} />}
          {!!photo.ai_message && <Text style={styles.message}>{photo.ai_message}</Text>}
        </View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.message}>{photo.ai_message || 'Tente fotografar o alimento mais de perto.'}</Text>
          <PrimaryButton
            title="Tirar outra foto"
            icon="camera"
            color={colors.orange}
            textColor={colors.dark}
            onPress={() => navigation.replace('Camera')}
            style={{ marginTop: 8, alignSelf: 'flex-start' }}
          />
        </View>
      )}
    </>
  );

  const extras = identified && (
    <>
      <SectionTitle style={[styles.sectionTitle, layout.twoPane && { marginTop: 0 }]}>Receitas sugeridas</SectionTitle>
      {photo.suggested_recipes.length === 0 ? (
        <EmptyState text="Nenhuma receita para este alimento." />
      ) : (
        <View style={[styles.grid, layout.rail && styles.gridWide]}>
          {photo.suggested_recipes.map((recipe) => (
            <View key={recipe.id} style={layout.rail ? { width: cardWidth } : styles.gridItem}>
              <RecipeCard
                recipe={recipe}
                onPress={() => navigation.navigate('RecipeDetail', { recipeId: recipe.id, photoId: photo.id })}
              />
            </View>
          ))}
        </View>
      )}

      {photo.reuse_tips.length > 0 && (
        <>
          <SectionTitle style={styles.sectionTitle}>Outras formas de reaproveitar</SectionTitle>
          {photo.reuse_tips.map((tip) => (
            <View key={tip.id} style={styles.tip}>
              <Text style={styles.tipTitle}>{tip.title}</Text>
              <Text style={styles.tipText}>{tip.description}</Text>
              <OutlinedButton
                title="Segui essa dica"
                icon="check"
                loading={savingTip === tip.id}
                onPress={() => followTip(tip)}
                style={styles.tipButton}
              />
            </View>
          ))}
        </>
      )}
    </>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <TopAppBar title="Resultado da foto" onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={[styles.content, pageStyle(layout), layout.rail && { paddingBottom: 48 }]}>
        {layout.twoPane ? (
          <View style={styles.panes}>
            <View style={styles.summaryPane}>{summary}</View>
            <View style={styles.extrasPane}>{extras}</View>
          </View>
        ) : (
          <>
            {summary}
            {extras}
          </>
        )}
      </ScrollView>
      <BottomBar navigation={navigation} active="home" />
    </SafeAreaView>
  );
}

function Info({ label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingTop: 8, paddingBottom: BOTTOM_SPACE },
  panes: { flexDirection: 'row', gap: 24, alignItems: 'flex-start' },
  summaryPane: { flex: 42 },
  gridWide: { justifyContent: 'flex-start', gap: 12 },
  extrasPane: { flex: 58 },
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
    gap: 12,
  },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 16 },
  infoLabel: { ...type.bodyMedium, color: colors.textSecondary },
  infoValue: { ...type.bodyMedium, fontWeight: '500', color: colors.dark, flexShrink: 1, textAlign: 'right' },
  message: { ...type.bodyMedium, color: colors.dark },
  sectionTitle: { marginTop: 28, marginBottom: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  gridItem: { width: '48%' },
  tip: { backgroundColor: colors.white, borderRadius: 12, padding: 16, marginBottom: 12 },
  tipTitle: { ...type.titleMedium, color: colors.dark },
  tipText: { ...type.bodyMedium, color: colors.textSecondary, marginTop: 4 },
  tipButton: { marginTop: 12 },
});
