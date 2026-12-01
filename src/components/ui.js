import { Feather } from '@expo/vector-icons';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { pageStyle, useLayout } from '../layout';
import { colors, sizes, type } from '../theme';

const BUTTON_HIT_SLOP = { top: 4, bottom: 4, left: 0, right: 0 };

export function PrimaryButton({ title, onPress, loading, color = colors.dark, textColor = colors.white, icon, style }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      hitSlop={BUTTON_HIT_SLOP}
      accessibilityRole="button"
      style={({ pressed, hovered }) => [
        styles.button,
        icon && styles.buttonWithIcon,
        { backgroundColor: color, opacity: pressed || loading ? 0.85 : hovered ? 0.92 : 1 },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <View style={styles.buttonContent}>
          {icon && <Feather name={icon} size={18} color={textColor} />}
          <Text style={[styles.buttonText, { color: textColor }]}>{title}</Text>
        </View>
      )}
    </Pressable>
  );
}

export function OutlinedButton({ title, onPress, loading, icon, style }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      hitSlop={BUTTON_HIT_SLOP}
      accessibilityRole="button"
      style={({ pressed, hovered }) => [
        styles.button,
        styles.outlined,
        icon && styles.buttonWithIcon,
        { opacity: pressed || loading ? 0.7 : hovered ? 0.85 : 1 },
        style,
      ]}
    >
      <View style={styles.buttonContent}>
        {loading ? (
          <ActivityIndicator size="small" color={colors.greenDark} />
        ) : (
          icon && <Feather name={icon} size={18} color={colors.greenDark} />
        )}
        <Text style={[styles.buttonText, { color: colors.greenDark }]}>{title}</Text>
      </View>
    </Pressable>
  );
}

export function TextButton({ title, onPress, color = colors.greenDark, icon, style }) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={BUTTON_HIT_SLOP}
      accessibilityRole="button"
      style={({ pressed, hovered }) => [styles.textButton, (pressed || hovered) && styles.textButtonPressed, style]}
    >
      <Text style={[styles.buttonText, { color }]}>{title}</Text>
      {icon && <Feather name={icon} size={18} color={color} />}
    </Pressable>
  );
}

export function IconButton({
  icon,
  onPress,
  label,
  variant = 'standard',
  color,
  background,
  size = sizes.iconButton,
  style,
}) {
  const filled = variant === 'filled';
  const bg = background || (filled ? colors.dark : 'transparent');
  const iconColor = color || (filled ? colors.white : colors.dark);
  const slop = Math.max(0, (sizes.touchTarget - size) / 2);
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={{ top: slop, bottom: slop, left: slop, right: slop }}
      style={({ pressed, hovered }) => [
        styles.iconButton,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: bg,
          opacity: pressed ? 0.7 : hovered ? 0.85 : 1,
        },
        style,
      ]}
    >
      <Feather name={icon} size={sizes.icon} color={iconColor} />
    </Pressable>
  );
}

export function Fab({
  icon,
  label,
  onPress,
  accessibilityLabel,
  color = colors.orange,
  textColor = colors.dark,
  loading,
}) {
  const insets = useSafeAreaInsets();
  const { rail } = useLayout();
  const bottom = rail ? 24 : sizes.navBar + insets.bottom + 16;
  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || label}
      style={({ pressed, hovered }) => [
        styles.fab,
        label && styles.fabExtended,
        {
          backgroundColor: color,
          bottom,
          right: rail ? 24 : sizes.margin,
          opacity: pressed || loading ? 0.85 : hovered ? 0.92 : 1,
        },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <>
          <Feather name={icon} size={sizes.icon} color={textColor} />
          {label && <Text style={[styles.buttonText, { color: textColor }]}>{label}</Text>}
        </>
      )}
    </Pressable>
  );
}

export function CameraFab({ navigation }) {
  const { rail } = useLayout();
  if (rail) return null;
  return <Fab icon="camera" accessibilityLabel="Fotografar alimento" onPress={() => navigation.navigate('Camera')} />;
}

export function TopAppBar({ title, onBack, maxWidth }) {
  const layout = useLayout();
  return (
    <View style={[styles.topAppBar, layout.rail && pageStyle({ margin: layout.margin - 4 }, maxWidth)]}>
      <IconButton icon="arrow-left" label="Voltar" onPress={onBack} size={sizes.touchTarget} />
      <Text style={styles.topAppBarTitle} numberOfLines={1}>
        {title}
      </Text>
    </View>
  );
}

export function ScreenTitle({ children, style }) {
  return <Text style={[styles.title, style]}>{children}</Text>;
}

export function SectionTitle({ children, style }) {
  return <Text style={[styles.sectionTitle, style]}>{children}</Text>;
}

export function Loading() {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={colors.greenDark} />
    </View>
  );
}

export function EmptyState({ text }) {
  return <Text style={styles.empty}>{text}</Text>;
}

const styles = StyleSheet.create({
  button: {
    height: sizes.button,
    borderRadius: sizes.button / 2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  buttonWithIcon: {
    paddingLeft: 16,
  },
  outlined: {
    borderWidth: 1,
    borderColor: colors.outline,
    backgroundColor: 'transparent',
    alignSelf: 'flex-start',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  buttonText: {
    ...type.labelLarge,
    color: colors.white,
  },
  textButton: {
    height: sizes.button,
    borderRadius: sizes.button / 2,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  textButtonPressed: {
    backgroundColor: 'rgba(74, 102, 54, 0.1)',
  },
  iconButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  fab: {
    position: 'absolute',
    right: sizes.margin,
    minWidth: sizes.fab,
    height: sizes.fab,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  fabExtended: {
    paddingLeft: 16,
    paddingRight: 20,
  },
  topAppBar: {
    height: sizes.topAppBar,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 4,
  },
  topAppBarTitle: {
    ...type.titleLarge,
    flex: 1,
    color: colors.dark,
  },
  title: {
    ...type.headlineMedium,
    color: colors.dark,
  },
  sectionTitle: {
    ...type.sectionTitle,
    color: colors.dark,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  empty: {
    ...type.bodyMedium,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
});
