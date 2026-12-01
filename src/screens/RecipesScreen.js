import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import * as api from '../api';
import BottomBar from '../components/BottomBar';
import CategoryChips from '../components/CategoryChips';
import RecipeCard from '../components/RecipeCard';
import SearchBar from '../components/SearchBar';
import { CameraFab, EmptyState, Loading, ScreenTitle, TopAppBar } from '../components/ui';
import { gridColumns, itemWidth, pageStyle, useLayout } from '../layout';
import { BOTTOM_SPACE, BOTTOM_SPACE_WITH_FAB, colors, sizes, type } from '../theme';

export default function RecipesScreen({ navigation, suggested = false }) {
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [recipes, setRecipes] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getCategories()
      .then(setCategories)
      .catch(() => {});
  }, []);

  const load = useCallback(async () => {
    try {
      const fetcher = suggested ? api.getSuggestedRecipes : api.getRecipes;
      setRecipes(await fetcher({ category, search }));
      setError('');
    } catch (e) {
      setError(e.message);
      setRecipes([]);
    }
  }, [category, search, suggested]);

  useEffect(() => {
    const timer = setTimeout(load, 400);
    return () => clearTimeout(timer);
  }, [load]);

  const loadRef = useRef(load);
  loadRef.current = load;
  const firstFocus = useRef(true);
  useFocusEffect(
    useCallback(() => {
      if (firstFocus.current) {
        firstFocus.current = false;
        return;
      }
      loadRef.current();
    }, []),
  );

  const layout = useLayout();
  const { rail, contentWidth } = layout;
  const columns = rail ? gridColumns(contentWidth, { minItem: 220, max: 5 }) : 2;
  const cardWidth = rail ? itemWidth(contentWidth, columns) : null;
  const bottomSpace = rail ? 48 : suggested ? BOTTOM_SPACE : BOTTOM_SPACE_WITH_FAB;

  const searchBar = (
    <SearchBar
      value={search}
      onChangeText={setSearch}
      placeholder={suggested ? 'Procure nas sugestões' : 'Procure por receitas'}
    />
  );

  const emptyText = suggested
    ? 'Nenhuma sugestão ainda. Fotografe um alimento para receber receitas.'
    : 'Nenhuma receita encontrada.';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {suggested && <TopAppBar title="Receitas sugeridas" onBack={() => navigation.goBack()} />}
      <FlatList
        key={`colunas-${columns}`}
        data={recipes || []}
        keyExtractor={(item) => String(item.id)}
        numColumns={columns}
        columnWrapperStyle={rail ? styles.rowWide : styles.row}
        contentContainerStyle={[styles.content, pageStyle(layout), { paddingBottom: bottomSpace }]}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View style={[styles.header, rail && styles.headerWide]}>
            {rail ? (
              <View style={styles.titleRow}>
                {!suggested && <ScreenTitle>Receitas</ScreenTitle>}
                <View style={styles.searchWide}>{searchBar}</View>
              </View>
            ) : (
              <>
                {!suggested && <ScreenTitle>Receitas</ScreenTitle>}
                {searchBar}
              </>
            )}
            <CategoryChips categories={categories} selected={category} onSelect={setCategory} />
            {!!error && <Text style={styles.error}>{error}</Text>}
          </View>
        }
        ListEmptyComponent={recipes === null ? <Loading /> : <EmptyState text={emptyText} />}
        renderItem={({ item }) => (
          <View style={rail ? { width: cardWidth } : styles.item}>
            <RecipeCard recipe={item} onPress={() => navigation.navigate('RecipeDetail', { recipeId: item.id })} />
          </View>
        )}
      />
      {suggested ? <BottomBar navigation={navigation} active="home" /> : <CameraFab navigation={navigation} />}
    </SafeAreaView>
  );
}

export function SuggestedRecipesScreen(props) {
  return <RecipesScreen {...props} suggested />;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingTop: 8 },
  headerWide: { gap: 20, marginBottom: 24, paddingTop: 16 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 24, flexWrap: 'wrap' },
  searchWide: { flex: 1, minWidth: 360, maxWidth: 720 },
  rowWide: { gap: 16, marginBottom: 16 },
  header: { gap: 16, marginBottom: 16 },
  row: { justifyContent: 'space-between', marginBottom: 12 },
  item: { width: '48%' },
  error: { ...type.bodyMedium, color: colors.orangeDark },
});
