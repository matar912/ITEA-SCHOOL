// screens/home/cours/series-overview.tsx
// ============================================
// PAGE VUE D'ENSEMBLE SÉRIE - 24.png
// ============================================
// Affiche :
// - En-tête avec retour et actions
// - Onglets (Vue d'ensemble, Leçons, Statistiques, Certificat)
// - Carte de félicitations avec progression
// - Statistiques détaillées
// - Compétences apprises
// - Actions recommandées
// - Séries recommandées
// - Navigation bas avec BottomNavigation
// ============================================

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors } from '../../../styles/themes';
import BottomNavigation, { TabId } from '../../../components/BottomNavigation';

// ============================================
// DONNÉES
// ============================================
const tabs = ['Vue d\'ensemble', 'Leçons', 'Statistiques', 'Certificat'];

const progressStats = [
  {
    id: 'lessons',
    icon: 'check-circle' as const,
    iconColor: Colors.primary,
    iconBg: 'rgba(34,197,94,0.12)',
    value: '24 / 24',
    label: 'Leçons complétées',
    sub: '100%',
    subBg: 'rgba(34,197,94,0.15)',
    subColor: Colors.primary,
  },
  {
    id: 'time',
    icon: 'clock' as const,
    iconColor: '#EAB308',
    iconBg: 'rgba(234,179,8,0.12)',
    value: '12h 45m',
    label: 'Temps total',
    sub: 'Bravo !',
    subBg: 'rgba(234,179,8,0.15)',
    subColor: '#EAB308',
  },
  {
    id: 'streak',
    icon: 'zap' as const,
    iconColor: '#3B82F6',
    iconBg: 'rgba(59,130,246,0.12)',
    value: '7',
    label: 'Série actuelle',
    sub: 'Record ! 🔥',
    subBg: 'rgba(59,130,246,0.15)',
    subColor: '#3B82F6',
  },
  {
    id: 'xp',
    icon: 'star' as const,
    iconColor: '#A855F7',
    iconBg: 'rgba(168,85,247,0.12)',
    value: '+480 XP',
    label: 'XP gagnée',
    sub: 'Niveau supérieur !',
    subBg: 'rgba(168,85,247,0.15)',
    subColor: '#A855F7',
  },
];

const skills = [
  'Variables et types', 'Fonctions', 'Closures', 'Callbacks',
  'Fonctions fléchées', 'Async/Await', 'Modules', 'DOM',
  'Tableaux et méthodes', 'Objets et destructuration', 'Et plus encore...',
];

const nextActions = [
  {
    id: '1',
    icon: 'send' as const,
    iconColor: Colors.primary,
    iconBg: 'rgba(34,197,94,0.12)',
    title: 'Passer à la série suivante',
    subtitle: 'Approfondissez vos compétences',
    badge: 'Recommandé',
  },
  {
    id: '2',
    icon: 'compass' as const,
    iconColor: '#EAB308',
    iconBg: 'rgba(234,179,8,0.12)',
    title: "Explorer d'autres séries",
    subtitle: 'Découvrez de nouveaux sujets',
    badge: null,
  },
  {
    id: '3',
    icon: 'award' as const,
    iconColor: '#A855F7',
    iconBg: 'rgba(168,85,247,0.12)',
    title: 'Relever un défi pratique',
    subtitle: 'Mettez en pratique vos connaissances',
    badge: null,
  },
];

const recommendedSeries = [
  { id: '1', title: 'Node.js Avancé', lessons: 18, level: 'Intermédiaire', levelColor: Colors.primary, emoji: '🚀' },
  { id: '2', title: 'React.js Essentiel', lessons: 16, level: 'Intermédiaire', levelColor: '#3B82F6', emoji: '⚛️' },
  { id: '3', title: 'TypeScript de A à Z', lessons: 20, level: 'Intermédiaire', levelColor: '#A855F7', emoji: 'TS' },
];

// ============================================
// PROPS
// ============================================
type Props = {
  onBack?: () => void;
  onBookmark?: () => void;
  onMenu?: () => void;
  onViewCertificate?: () => void;
  onShareSuccess?: () => void;
  onActionPress?: (id: string) => void;
  onSeriesPress?: (id: string) => void;
  onNavigateToHome?: () => void;
  onNavigateToExplorer?: () => void;
  onNavigateToCourses?: () => void;
  onNavigateToFavoris?: () => void;
  onNavigateToProfil?: () => void;
};

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function SeriesOverviewScreen({
  onBack,
  onBookmark,
  onMenu,
  onViewCertificate,
  onShareSuccess,
  onActionPress,
  onSeriesPress,
  onNavigateToHome,
  onNavigateToExplorer,
  onNavigateToCourses,
  onNavigateToFavoris,
  onNavigateToProfil,
}: Props) {
  const [activeTab, setActiveTab] = useState("Vue d'ensemble");
  const [activeNav, setActiveNav] = useState<TabId>('courses');

  // ============================================
  // GESTION DU CHANGEMENT D'ONGLET NAVIGATION
  // ============================================
  const handleTabChange = (tab: TabId) => {
    setActiveNav(tab);
    switch(tab) {
      case 'home': onNavigateToHome?.(); break;
      case 'explore': onNavigateToExplorer?.(); break;
      case 'courses': onNavigateToCourses?.(); break;
      case 'favorites': onNavigateToFavoris?.(); break;
      case 'profile': onNavigateToProfil?.(); break;
    }
  };

  return (
    <View style={styles.container}>
      {/* ==========================================
      EN-TÊTE
      ========================================== */}
      <View style={styles.header}>
        <Pressable style={styles.iconBtn} onPress={onBack}>
          <Feather name="arrow-left" size={20} color={Colors.white} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>JavaScript Moderne</Text>
          <View style={styles.headerBadge}>
            <Feather name="check-circle" size={12} color={Colors.primary} />
            <Text style={styles.headerBadgeText}>Série terminée</Text>
          </View>
        </View>
        <View style={styles.headerRight}>
          <Pressable style={styles.iconBtn} onPress={onBookmark}>
            <Feather name="bookmark" size={17} color={Colors.white} />
          </Pressable>
          <Pressable style={styles.iconBtn} onPress={onMenu}>
            <Feather name="more-horizontal" size={17} color={Colors.white} />
          </Pressable>
        </View>
      </View>

      {/* ==========================================
      ONGLETS
      ========================================== */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsRow}
      >
        {tabs.map((tab) => (
          <Pressable key={tab} style={styles.tab} onPress={() => setActiveTab(tab)}>
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
            {activeTab === tab && <View style={styles.tabUnderline} />}
          </Pressable>
        ))}
      </ScrollView>
      <View style={styles.tabDivider} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* ==========================================
        HERO
        ========================================== */}
        <View style={styles.heroCard}>
          <View style={styles.heroLeft}>
            <Text style={styles.heroTitle}>Félicitations ! 🎉</Text>
            <Text style={styles.heroSub}>
              Vous avez complété avec succès la série{' '}
              <Text style={{ color: Colors.primary, fontWeight: '700' }}>JavaScript Moderne</Text>.
            </Text>
            <View style={styles.seriesDoneBadge}>
              <Feather name="check-circle" size={12} color={Colors.primary} />
              <Text style={styles.seriesDoneText}>Série terminée</Text>
            </View>
            <Pressable style={styles.certBtn} onPress={onViewCertificate}>
              <Text style={styles.certBtnText}>Voir mon certificat</Text>
              <Feather name="chevron-right" size={14} color={Colors.white} />
            </Pressable>
            <Pressable style={styles.shareBtn} onPress={onShareSuccess}>
              <Feather name="share" size={13} color={Colors.white} />
              <Text style={styles.shareBtnText}>Partager ma réussite</Text>
            </Pressable>
          </View>
          <View style={styles.heroRight}>
            <View style={styles.trophyWrap}>
              <Text style={styles.trophyText}>JS</Text>
            </View>
          </View>
        </View>

        {/* ==========================================
        PROGRESSION
        ========================================== */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Votre progression</Text>
          <View style={styles.statsGrid}>
            {progressStats.map((stat) => (
              <View key={stat.id} style={styles.statCard}>
                <View style={[styles.statIcon, { backgroundColor: stat.iconBg }]}>
                  <Feather name={stat.icon} size={20} color={stat.iconColor} />
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
                <View style={[styles.statSubBadge, { backgroundColor: stat.subBg }]}>
                  <Text style={[styles.statSubText, { color: stat.subColor }]}>{stat.sub}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* ==========================================
        CE QUE VOUS AVEZ APPRIS
        ========================================== */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Ce que vous avez appris</Text>
          <View style={styles.skillsWrap}>
            {skills.map((skill) => (
              <View key={skill} style={styles.skillChip}>
                <Feather name="check-circle" size={11} color={Colors.primary} />
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ==========================================
        QUE FAIRE MAINTENANT
        ========================================== */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Que faire maintenant ?</Text>
          {nextActions.map((action, i) => (
            <Pressable
              key={action.id}
              style={[styles.actionRow, i < nextActions.length - 1 && styles.actionBorder]}
              onPress={() => onActionPress?.(action.id)}
            >
              <View style={[styles.actionIcon, { backgroundColor: action.iconBg }]}>
                <Feather name={action.icon} size={18} color={action.iconColor} />
              </View>
              <View style={styles.actionInfo}>
                <Text style={styles.actionTitle}>{action.title}</Text>
                <Text style={styles.actionSub}>{action.subtitle}</Text>
              </View>
              {action.badge && (
                <View style={styles.recommendedBadge}>
                  <Text style={styles.recommendedText}>{action.badge}</Text>
                </View>
              )}
              <Feather name="chevron-right" size={16} color={Colors.textSecondary} />
            </Pressable>
          ))}
        </View>

        {/* ==========================================
        SÉRIES RECOMMANDÉES
        ========================================== */}
        <View style={styles.recommendedHeader}>
          <Text style={styles.sectionTitle}>Séries recommandées pour vous</Text>
          <Pressable>
            <Text style={styles.seeAll}>Voir tout &gt;</Text>
          </Pressable>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.recommendedList}
        >
          {recommendedSeries.map((s) => (
            <Pressable
              key={s.id}
              style={styles.recCard}
              onPress={() => onSeriesPress?.(s.id)}
            >
              <View style={styles.recThumb}>
                <Text style={styles.recThumbText}>{s.emoji}</Text>
              </View>
              <View style={styles.recInfo}>
                <Text style={styles.recTitle}>{s.title}</Text>
                <Text style={styles.recLessons}>{s.lessons} leçons</Text>
                <Text style={[styles.recLevel, { color: s.levelColor }]}>{s.level}</Text>
              </View>
              <Feather name="chevron-right" size={14} color={Colors.textSecondary} />
            </Pressable>
          ))}
        </ScrollView>

        <View style={{ height: 20 }} />
      </ScrollView>

      {/* ==========================================
      BARRE DE NAVIGATION EN BAS
      ========================================== */}
      <BottomNavigation activeTab={activeNav} onTabChange={handleTabChange} />
    </View>
  );
}

// ============================================
// STYLES
// ============================================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 8,
    gap: 8,
  },
  headerCenter: { flex: 1, alignItems: 'center' },
  headerTitle: { color: Colors.white, fontSize: 15, fontWeight: '700' },
  headerBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 },
  headerBadgeText: { color: Colors.primary, fontSize: 12, fontWeight: '600' },
  headerRight: { flexDirection: 'row', gap: 6 },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  tabsRow: { paddingHorizontal: 16, gap: 20 },
  tab: { alignItems: 'center', paddingVertical: 10 },
  tabText: { color: Colors.textSecondary, fontSize: 13, fontWeight: '600' },
  tabTextActive: { color: Colors.primary },
  tabUnderline: { height: 2, width: '100%', backgroundColor: Colors.primary, marginTop: 4, borderRadius: 1 },
  tabDivider: { height: 1, backgroundColor: 'rgba(255,255,255,0.06)' },

  scrollContent: { paddingHorizontal: 16, paddingBottom: 10 },

  heroCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(34,197,94,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.15)',
    borderRadius: 20,
    padding: 16,
    gap: 12,
    marginVertical: 14,
    alignItems: 'flex-start',
  },
  heroLeft: { flex: 1 },
  heroTitle: { color: Colors.white, fontSize: 20, fontWeight: '900', marginBottom: 8 },
  heroSub: { color: Colors.textSecondary, fontSize: 12, lineHeight: 17, marginBottom: 10 },
  seriesDoneBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(34,197,94,0.10)',
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginBottom: 12,
  },
  seriesDoneText: { color: Colors.primary, fontSize: 11, fontWeight: '700' },
  certBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    paddingVertical: 10,
    marginBottom: 8,
  },
  certBtnText: { color: Colors.white, fontSize: 13, fontWeight: '700' },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
  },
  shareBtnText: { color: Colors.white, fontSize: 13 },
  heroRight: { width: 100, alignItems: 'center' },
  trophyWrap: {
    width: 90,
    height: 90,
    borderRadius: 16,
    backgroundColor: 'rgba(34,197,94,0.12)',
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trophyText: { color: Colors.primary, fontSize: 32, fontWeight: '900' },

  sectionCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
  },
  sectionTitle: { color: Colors.white, fontSize: 16, fontWeight: '700', marginBottom: 12 },

  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  statCard: {
    width: '47%',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 12,
    padding: 12,
    gap: 4,
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  statValue: { color: Colors.white, fontSize: 16, fontWeight: '800' },
  statLabel: { color: Colors.textSecondary, fontSize: 11 },
  statSubBadge: {
    alignSelf: 'flex-start',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 4,
  },
  statSubText: { fontSize: 10, fontWeight: '600' },

  skillsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  skillChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  skillText: { color: Colors.white, fontSize: 12 },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
  },
  actionBorder: { borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.06)' },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionInfo: { flex: 1 },
  actionTitle: { color: Colors.white, fontSize: 14, fontWeight: '700' },
  actionSub: { color: Colors.textSecondary, fontSize: 11, marginTop: 2 },
  recommendedBadge: {
    backgroundColor: 'rgba(34,197,94,0.12)',
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  recommendedText: { color: Colors.primary, fontSize: 10, fontWeight: '700' },

  recommendedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  seeAll: { color: Colors.primary, fontSize: 12, fontWeight: '600' },
  recommendedList: { gap: 10, paddingBottom: 4 },
  recCard: {
    width: 160,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 14,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  recThumb: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(34,197,94,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  recThumbText: { fontSize: 16 },
  recInfo: { flex: 1 },
  recTitle: { color: Colors.white, fontSize: 11, fontWeight: '700' },
  recLessons: { color: Colors.textSecondary, fontSize: 10, marginTop: 2 },
  recLevel: { fontSize: 10, fontWeight: '600', marginTop: 2 },
});