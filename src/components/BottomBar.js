import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useLayout } from '../layout';
import { colors, sizes, type } from '../theme';

const DESTINATIONS = [
  { key: 'home', screen: 'Home', icon: 'home', label: 'Início' },
  { key: 'recipes', screen: 'Recipes', icon: 'file-text', label: 'Receitas' },
  { key: 'profile', screen: 'Profile', icon: 'user', label: 'Perfil' },
];

export default function BottomBar({ navigation, active }) {
  const insets = useSafeAreaInsets();
  const { rail } = useLayout();
  if (rail) return null;

  return (
    <View style={[styles.bar, { height: sizes.navBar + insets.bottom, paddingBottom: insets.bottom }]}>
      {DESTINATIONS.map((item) => {
        const isActive = item.key === active;
        return (
          <Pressable
            key={item.key}
            onPress={() => navigation.navigate('Main', { screen: item.screen })}
            style={styles.item}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
            accessibilityLabel={item.label}
          >
            <View style={[styles.indicator, isActive && styles.indicatorActive]}>
              <Feather name={item.icon} size={sizes.icon} color={isActive ? colors.dark : colors.onDarkSecondary} />
            </View>
            <Text style={[styles.label, isActive && styles.labelActive]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.dark,
    flexDirection: 'row',
  },
  item: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 12,
    gap: 4,
  },
  indicator: {
    width: 64,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indicatorActive: {
    backgroundColor: colors.greenLight,
  },
  label: {
    ...type.labelMedium,
    color: colors.onDarkSecondary,
  },
  labelActive: {
    color: colors.white,
    fontWeight: '700',
  },
});
