import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { colors, sizes, type } from '../theme';

export default function TextField({
  label,
  value,
  onChangeText,
  supportingText,
  labelBackground = colors.background,
  ...inputProps
}) {
  const [focused, setFocused] = useState(false);
  const floating = focused || !!value;

  return (
    <View>
      <View style={[styles.box, focused && styles.boxFocused]}>
        <Text
          style={[
            styles.label,
            floating ? styles.labelFloating : styles.labelResting,
            floating && { backgroundColor: labelBackground },
            focused && styles.labelFocused,
          ]}
          pointerEvents="none"
        >
          {label}
        </Text>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          accessibilityLabel={label}
          {...inputProps}
        />
      </View>
      {!!supportingText && <Text style={styles.supporting}>{supportingText}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    height: sizes.textField,
    borderWidth: 1,
    borderColor: colors.outline,
    borderRadius: 4,
    justifyContent: 'center',
  },
  boxFocused: {
    borderWidth: 2,
    borderColor: colors.greenDark,
  },
  label: {
    position: 'absolute',
    color: colors.textSecondary,
  },
  labelResting: {
    ...type.bodyLarge,
    left: 16,
    top: 15,
  },
  labelFloating: {
    ...type.bodySmall,
    left: 12,
    top: -9,
    paddingHorizontal: 4,
  },
  labelFocused: {
    color: colors.greenDark,
  },
  input: {
    ...type.bodyLarge,
    height: '100%',
    paddingHorizontal: 16,
    paddingVertical: 0,
    color: colors.dark,
  },
  supporting: {
    ...type.bodySmall,
    color: colors.textSecondary,
    marginTop: 4,
    marginHorizontal: 16,
  },
});
