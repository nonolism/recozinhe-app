import { Feather } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { Image, RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';

import * as api from '../api';
import { showAlert } from '../dialog';
import { useAuth } from '../auth';
import ListItem, { ListCard } from '../components/ListItem';
import { CameraFab, IconButton, Loading, SectionTitle } from '../components/ui';
import { formatKg, monthYear } from '../format';
import { pageStyle, useLayout } from '../layout';
import { BOTTOM_SPACE_WITH_FAB, colors, fonts, sizes, type } from '../theme';

const ACHIEVEMENT_STYLE = {
  star: { icon: 'star', color: colors.textSecondary, background: '#ECEBDF' },
  heart: { icon: 'heart', color: '#C9393E', background: colors.pink },
  check: { icon: 'check', color: colors.greenDark, background: colors.greenTint },
};

export default function ProfileScreen({ navigation }) {
  const { signOut } = useAuth();
  const insets = useSafeAreaInsets();
  const layout = useLayout();
  const [profile, setProfile] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      setProfile(await api.getProfile());
    } catch (error) {
      showAlert('Erro', error.message);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  async function refresh() {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }

  function confirmSignOut() {
    showAlert('Sair', 'Deseja sair da sua conta?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sair', style: 'destructive', onPress: signOut },
    ]);
  }

  if (!profile) {
    return (
      <View style={styles.screen}>
        <Loading />
      </View>
    );
  }

  const { stats } = profile;
  const name = [profile.first_name, profile.last_name].filter(Boolean).join(' ') || profile.username;
  const initials = name.slice(0, 1).toUpperCase();

  const statsCard = (
    <View style={[styles.statsCard, layout.twoPane && { marginTop: 0 }]}>
      <ProgressRing
        percent={stats.monthly_goal_percent}
        value={formatKg(stats.saved_kg_month)}
        goal={`de ${formatKg(stats.monthly_goal_kg).replace(',0', '')}`}
      />
      <View style={styles.statsList}>
        <StatRow label="Receitas feitas" value={stats.recipes_cooked} />
        <StatRow label="Dias seguidos" value={stats.streak_days} />
        <StatRow label="Meta mensal" value={`${stats.monthly_goal_percent}%`} />
      </View>
    </View>
  );

  const achievements = (
    <View>
      <SectionTitle style={[styles.sectionTitle, layout.twoPane && { marginTop: 0 }]}>Conquistas</SectionTitle>
      <View style={styles.achievements}>
        {stats.achievements.map((achievement) => {
          const look = ACHIEVEMENT_STYLE[achievement.icon] || ACHIEVEMENT_STYLE.star;
          return (
            <View key={achievement.code} style={[styles.achievement, !achievement.unlocked && styles.locked]}>
              <View style={[styles.achievementIcon, { backgroundColor: look.background }]}>
                <Feather name={look.icon} size={20} color={look.color} />
              </View>
              <Text style={styles.achievementText}>{achievement.title}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );

  const menuCard = (
    <ListCard style={[styles.menu, layout.twoPane && { marginTop: 24 }]}>
      <ListItem
        leading={<MenuIcon icon="file-text" color={colors.greenDark} background={colors.greenTint} />}
        title="Receitas feitas"
        chevron
        onPress={() => navigation.navigate('CookedRecipes')}
      />
      <ListItem
        divider
        leading={<MenuIcon icon="camera" color={colors.orangeDark} background={colors.pink} />}
        title="Histórico de Fotos"
        chevron
        onPress={() => navigation.navigate('PhotoHistory')}
      />
    </ListCard>
  );

  return (
    <View style={styles.screen}>
      <ScrollView
        contentContainerStyle={[
          { paddingBottom: layout.rail ? 48 : BOTTOM_SPACE_WITH_FAB },
          layout.rail && pageStyle(layout, 1000),
        ]}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
      >
        <View style={[styles.banner, { height: 160 + insets.top }, layout.rail && styles.bannerWide]}>
          <IconButton
            icon="log-out"
            label="Sair da conta"
            color={colors.white}
            background={colors.darkSoft}
            onPress={confirmSignOut}
            style={[styles.logout, { top: insets.top + 12 }]}
          />
        </View>
        <View style={styles.avatarBox}>
          {profile.avatar ? (
            <Image source={{ uri: profile.avatar }} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, styles.avatarEmpty]}>
              <Text style={styles.initials}>{initials}</Text>
            </View>
          )}
        </View>

        <View style={[styles.body, layout.rail && { paddingHorizontal: 0 }]}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.since}>Reduzindo o desperdício desde {monthYear(profile.member_since)}</Text>

          {layout.twoPane ? (
            <View style={styles.panes}>
              <View style={styles.pane}>
                {statsCard}
                {menuCard}
              </View>
              <View style={styles.pane}>{achievements}</View>
            </View>
          ) : (
            <>
              {statsCard}
              {achievements}
              {menuCard}
            </>
          )}
        </View>
      </ScrollView>
      <CameraFab navigation={navigation} />
    </View>
  );
}

function ProgressRing({ percent, value, goal }) {
  const size = 96;
  const stroke = 8;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(Math.max(percent, 0), 100) / 100;

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
        <Circle cx={size / 2} cy={size / 2} r={radius} stroke="#3A362E" strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors.greenLight}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={circumference * (1 - progress)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </Svg>
      <Text style={styles.ringValue}>{value}</Text>
      <Text style={styles.ringGoal}>{goal}</Text>
    </View>
  );
}

function StatRow({ label, value }) {
  return (
    <View style={styles.statRow}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

function MenuIcon({ icon, color, background }) {
  return (
    <View style={[styles.menuIcon, { backgroundColor: background }]}>
      <Feather name={icon} size={20} color={color} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  banner: {
    backgroundColor: colors.dark,
    marginHorizontal: sizes.margin,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  bannerWide: { marginHorizontal: 0, marginTop: 16, borderRadius: 28 },
  panes: { flexDirection: 'row', gap: 24, alignItems: 'flex-start', marginTop: 24 },
  pane: { flex: 1 },
  logout: { position: 'absolute', right: 8 },
  bannerWide: { marginHorizontal: 0, marginTop: 16, borderRadius: 28 },
  panes: { flexDirection: 'row', gap: 24, alignItems: 'flex-start', marginTop: 24 },
  pane: { flex: 1 },
  avatarBox: { marginTop: -52, marginLeft: 40 },
  avatar: { width: 104, height: 104, borderRadius: 20, borderWidth: 4, borderColor: colors.white },
  avatarEmpty: { backgroundColor: colors.greenBorder, alignItems: 'center', justifyContent: 'center' },
  initials: { fontFamily: fonts.title, fontSize: 40, color: colors.dark },
  body: { paddingHorizontal: sizes.margin },
  name: { ...type.headlineMedium, color: colors.dark, marginTop: 16 },
  since: { ...type.bodyMedium, color: colors.textSecondary, marginTop: 4 },
  statsCard: {
    marginTop: 24,
    backgroundColor: colors.dark,
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  ringValue: { fontFamily: fonts.title, color: colors.white, fontSize: 22, lineHeight: 28 },
  ringGoal: { ...type.labelMedium, color: colors.onDarkSecondary },
  statsList: { flex: 1, gap: 12 },
  statRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statLabel: { ...type.bodyMedium, color: colors.onDarkSecondary },
  statValue: { ...type.titleMedium, color: colors.greenLight },
  sectionTitle: { marginTop: 28, marginBottom: 12 },
  achievements: { flexDirection: 'row', gap: 12 },
  achievement: { flex: 1, backgroundColor: colors.white, borderRadius: 12, padding: 12, minHeight: 100 },
  locked: { opacity: 0.4 },
  achievementIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  achievementText: { ...type.labelMedium, color: colors.dark, marginTop: 12 },
  menu: { marginTop: 24 },
  menuIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
});
