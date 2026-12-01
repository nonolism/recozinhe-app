import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, type } from '../theme';

export default function ListItem({ leading, title, subtitle, trailing, chevron, divider, onPress, disabled }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || !onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      style={({ pressed, hovered }) => [
        styles.item,
        { minHeight: subtitle ? 72 : 56 },
        divider && styles.divider,
        (pressed || hovered) && styles.pressed,
      ]}
    >
      {leading}
      <View style={styles.texts}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>
      {typeof trailing === 'string' ? <Text style={styles.trailing}>{trailing}</Text> : trailing}
      {chevron && <Feather name="chevron-right" size={24} color={colors.textSecondary} />}
    </Pressable>
  );
}


export function ListCard({ children, style }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: colors.white,
  },
  divider: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  pressed: {
    backgroundColor: '#F3EFE4',
  },
  texts: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    ...type.bodyLarge,
    color: colors.dark,
  },
  subtitle: {
    ...type.bodyMedium,
    color: colors.textSecondary,
  },
  trailing: {
    ...type.labelLarge,
    color: colors.greenDark,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 12,
    overflow: 'hidden',
  },
});
