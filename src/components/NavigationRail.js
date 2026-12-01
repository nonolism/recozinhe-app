import { Feather } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { RAIL_WIDTH } from '../layout';
import { colors, sizes, type } from '../theme';
import Logo from './Logo';

const DESTINATIONS = [
  { key: 'home', screen: 'Home', icon: 'home', label: 'Início' },
  { key: 'recipes', screen: 'Recipes', icon: 'file-text', label: 'Receitas' },
  { key: 'profile', screen: 'Profile', icon: 'user', label: 'Perfil' },
];

export default function NavigationRail({ active, onNavigate, onCamera }) {
  return (
    <View style={styles.rail}>
      <View style={styles.logo}>
        <Logo size={36} color={colors.white} />
      </View>
      <Pressable
        onPress={onCamera}
        accessibilityRole="button"
        accessibilityLabel="Fotografar alimento"
        style={({ pressed, hovered }) => [styles.fab, (pressed || hovered) && styles.fabHover]}
      >
        <Feather name="camera" size={sizes.icon} color={colors.dark} />
      </Pressable>
      <View style={styles.destinations}>
        {DESTINATIONS.map((item) => {
          const isActive = item.key === active;
          return (
            <Pressable
              key={item.key}
              onPress={() => onNavigate(item.screen)}
              style={styles.item}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={item.label}
            >
              {({ hovered }) => (
                <>
                  <View
                    style={[styles.indicator, isActive ? styles.indicatorActive : hovered && styles.indicatorHover]}
                  >
                    <Feather
                      name={item.icon}
                      size={sizes.icon}
                      color={isActive ? colors.dark : colors.onDarkSecondary}
                    />
                  </View>
                  <Text style={[styles.label, isActive && styles.labelActive]}>{item.label}</Text>
                </>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  rail: {
    width: RAIL_WIDTH,
    backgroundColor: colors.dark,
    alignItems: 'center',
    paddingTop: 16,
  },
  logo: { height: 48, justifyContent: 'center' },
  fab: {
    width: sizes.fab,
    height: sizes.fab,
    borderRadius: 16,
    backgroundColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  fabHover: { opacity: 0.9 },
  destinations: { marginTop: 40, gap: 12, alignSelf: 'stretch' },
  item: { alignItems: 'center', gap: 4, minHeight: 56 },
  indicator: { width: 56, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  indicatorActive: { backgroundColor: colors.greenLight },
  indicatorHover: { backgroundColor: 'rgba(255,255,255,0.08)' },
  label: { ...type.labelMedium, color: colors.onDarkSecondary },
  labelActive: { color: colors.white, fontWeight: '700' },
});
