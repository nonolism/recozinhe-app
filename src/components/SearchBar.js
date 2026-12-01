import { Feather } from '@expo/vector-icons';
import { StyleSheet, TextInput, View } from 'react-native';

import { colors, sizes, type } from '../theme';

export default function SearchBar({ value, onChangeText, placeholder }) {
  return (
    <View style={styles.box}>
      <Feather name="search" size={sizes.icon} color={colors.textSecondary} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textSecondary}
        returnKeyType="search"
        autoCorrect={false}
        accessibilityLabel={placeholder}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceContainer,
    borderRadius: sizes.searchBar / 2,
    paddingHorizontal: 16,
    height: sizes.searchBar,
    gap: 16,
  },
  input: {
    ...type.bodyLarge,
    flex: 1,
    color: colors.dark,
    paddingVertical: 0,
  },
});
