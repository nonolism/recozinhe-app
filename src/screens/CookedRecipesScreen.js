import { Feather } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import * as api from '../api';
import { showAlert } from '../dialog';
import BottomBar from '../components/BottomBar';
import ListItem from '../components/ListItem';
import { EmptyState, Loading, TopAppBar } from '../components/ui';
import { formatKg, shortDate } from '../format';
import { pageStyle, useLayout } from '../layout';
import { BOTTOM_SPACE, colors, sizes } from '../theme';
import { groupStyle, LIST_WIDTH } from './PhotoHistoryScreen';

export default function CookedRecipesScreen({ navigation }) {
  const [reuses, setReuses] = useState(null);
  const layout = useLayout();

  useFocusEffect(
    useCallback(() => {
      api
        .getReuses()
        .then(setReuses)
        .catch((error) => {
          setReuses([]);
          showAlert('Erro', error.message);
        });
    }, []),
  );

  const list = reuses || [];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <TopAppBar title="Receitas feitas" onBack={() => navigation.goBack()} maxWidth={LIST_WIDTH} />
      <FlatList
        data={list}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={[styles.content, pageStyle(layout, LIST_WIDTH), layout.rail && { paddingBottom: 48 }]}
        ListEmptyComponent={
          reuses === null ? (
            <Loading />
          ) : (
            <EmptyState text='Quando você fizer uma receita, toque em "Fiz essa receita" para ela aparecer aqui.' />
          )
        }
        renderItem={({ item, index }) => (
          <View style={groupStyle(index, list.length)}>
            <ListItem
              divider={index > 0}
              leading={
                <View style={styles.icon}>
                  <Feather name={item.recipe ? 'file-text' : 'refresh-cw'} size={sizes.icon} color={colors.greenDark} />
                </View>
              }
              title={item.recipe_detail?.title || 'Dica de reaproveitamento'}
              subtitle={shortDate(item.reused_at)}
              trailing={formatKg(item.saved_kg, { space: true })}
              onPress={item.recipe ? () => navigation.navigate('RecipeDetail', { recipeId: item.recipe }) : undefined}
            />
          </View>
        )}
      />
      <BottomBar navigation={navigation} active="profile" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingTop: 8, paddingBottom: BOTTOM_SPACE },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.greenTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
