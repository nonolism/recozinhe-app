import { Feather } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';

import { colors, sizes, type } from '../theme';

const ORDER = ['sopas', 'petiscos', 'doces', 'bebidas', 'pratos'];
const position = (slug) => (ORDER.includes(slug) ? ORDER.indexOf(slug) : ORDER.length);

export default function CategoryChips({ categories, selected, onSelect }) {
  const sorted = [...categories].sort((a, b) => position(a.slug) - position(b.slug));
  const options = [{ slug: '', name: 'Todas' }, ...sorted];
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
      style={styles.scroll}
    >
      {options.map((category) => {
        const isActive = category.slug === selected;
        return (
          <Pressable
            key={category.slug || 'todas'}
            onPress={() => onSelect(category.slug)}
            hitSlop={{ top: 8, bottom: 8 }}
            accessibilityRole="button"
            accessibilityState={{ selected: isActive }}
            style={[styles.chip, isActive ? styles.chipActive : styles.chipIdle]}
          >
            {isActive && <Feather name="check" size={18} color={colors.dark} />}
            <Text style={styles.text}>{category.name}</Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
    marginHorizontal: -sizes.margin,
  },
  row: {
    gap: 8,
    paddingHorizontal: sizes.margin,
    paddingVertical: 8,
  },
  chip: {
    height: sizes.chip,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  chipIdle: {
    borderWidth: 1,
    borderColor: colors.outline,
    paddingHorizontal: 16,
  },
  chipActive: {
    backgroundColor: colors.chipSelected,
    paddingLeft: 8,
    paddingRight: 16,
  },
  text: {
    ...type.labelLarge,
    color: colors.dark,
  },
});
