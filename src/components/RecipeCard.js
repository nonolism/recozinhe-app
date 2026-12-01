import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { recipeMeta } from '../format';
import { colors, type } from '../theme';

export default function RecipeCard({ recipe, onPress, width }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${recipe.title}, ${recipeMeta(recipe)}`}
      style={({ pressed, hovered }) => [styles.card, width ? { width } : styles.fill, (pressed || hovered) && styles.pressed]}
    >
      {recipe.image ? <Image source={{ uri: recipe.image }} style={styles.image} /> : <View style={styles.image} />}
      <View style={styles.content}>
        <Text style={styles.category}>{recipe.category?.name?.toUpperCase()}</Text>
        <Text style={styles.title} numberOfLines={2}>
          {recipe.title}
        </Text>
        <Text style={styles.meta}>{recipeMeta(recipe)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    overflow: 'hidden',
  },
  
  fill: {
    flex: 1,
  },
  pressed: {
    opacity: 0.85,
  },
  image: {
    width: '100%',
    aspectRatio: 1.6,
    backgroundColor: colors.placeholder,
  },
  content: {
    padding: 12,
    gap: 4,
  },
  category: {
    ...type.labelMedium,
    color: colors.greenDark,
  },
  title: {
    ...type.titleMedium,
    lineHeight: 22,
    color: colors.dark,
  },
  meta: {
    ...type.bodySmall,
    color: colors.textSecondary,
  },
});
