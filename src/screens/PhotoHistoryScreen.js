import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { Alert, FlatList, Image, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import * as api from '../api';
import BottomBar from '../components/BottomBar';
import ListItem from '../components/ListItem';
import { EmptyState, Loading, TopAppBar } from '../components/ui';
import { shortDate } from '../format';
import { BOTTOM_SPACE, colors, sizes } from '../theme';

const STATUS_TEXT = {
  identificado: null,
  nao_alimento: 'Não é um alimento',
  falhou: 'Falha na análise',
};

export default function PhotoHistoryScreen({ navigation }) {
  const [photos, setPhotos] = useState(null);

  useFocusEffect(
    useCallback(() => {
      api
        .getPhotos()
        .then(setPhotos)
        .catch((error) => {
          setPhotos([]);
          Alert.alert('Erro', error.message);
        });
    }, []),
  );

  const list = photos || [];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <TopAppBar title="Histórico de Fotos" onBack={() => navigation.goBack()} />
      <FlatList
        data={list}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.content}
        ListEmptyComponent={
          photos === null ? <Loading /> : <EmptyState text="Você ainda não fotografou nenhum alimento." />
        }
        renderItem={({ item, index }) => (
          <View style={groupStyle(index, list.length)}>
            <ListItem
              divider={index > 0}
              leading={<Image source={{ uri: item.image }} style={styles.thumb} />}
              title={item.identified_ingredient?.name || STATUS_TEXT[item.status] || 'Foto'}
              subtitle={shortDate(item.timestamp_create)}
              trailing={item.confidence != null ? `${item.confidence}%` : null}
              onPress={() => navigation.navigate('PhotoResult', { photoId: item.id })}
            />
          </View>
        )}
      />
      <BottomBar navigation={navigation} active="profile" />
    </SafeAreaView>
  );
}

export function groupStyle(index, total) {
  return [
    styles.group,
    index === 0 && { borderTopLeftRadius: 12, borderTopRightRadius: 12 },
    index === total - 1 && { borderBottomLeftRadius: 12, borderBottomRightRadius: 12 },
  ];
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: sizes.margin, paddingTop: 8, paddingBottom: BOTTOM_SPACE },
  group: { overflow: 'hidden', backgroundColor: colors.white },
  thumb: { width: 56, height: 56, borderRadius: 8, backgroundColor: colors.placeholder },
});
