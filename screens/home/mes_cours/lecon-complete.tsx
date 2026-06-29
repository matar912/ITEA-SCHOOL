// screens/home/cours/lesson-complete.tsx
// ============================================
// PAGE LEÇON TERMINÉE - 22.png
// ============================================

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors } from '../../../styles/themes';
import BottomNavigation, { TabId } from '../../../components/BottomNavigation';

// ============================================
// DONNÉES
// ============================================
const lessonResult = {
  score: 100,
  scoreLabel: 'Excellent',
  dailyGoal: { current: 3, total: 3 },
};

const stats = [
  {
    id: 'time',
    icon: 'clock' as const,
    value: '12m 30s',
    label: 'Temps passé',
    sub: '+2m 15s',
    subColor: Colors.primary,
    iconColor: Colors.primary,
    iconBg: 'rgba(34,197,94,0.12)',
  },
  {
    id: 'quiz',
    icon: 'bar-chart-2' as const,
    value: '12 / 12',
    label: 'Quiz réussis',
    sub: 'Parfait ☆',
    subColor: '#A855F7',
    iconColor: '#A855F7',
    iconBg: 'rgba(168,85,247,0.12)',
  },
  {
    id: 'streak',
    icon: 'zap' as const,
    value: '7',
    label: 'Série actuelle',
    sub: 'Record ! 🔥',
    subColor: '#3B82F6',
    iconColor: '#3B82F6',
    iconBg: 'rgba(59,130,246,0.12)',
  },
  {
    id: 'xp',
    icon: 'star' as const,
    value: '+120 XP',
    label: 'XP gagnée',
    sub: '+20 XP ↑',
    subColor: '#EAB308',
    iconColor: '#EAB308',
    iconBg: 'rgba(234,179,8,0.12)',
  },
];

const badges = [
  {
    id: '1',
    icon: 'check-circle' as const,
    iconColor: Colors.primary,
    iconBg: 'rgba(34,197,94,0.12)',
    title: 'Persévérant',
    subtitle: '3 leçons terminées',
    date: '20 Mai 2024',
  },
  {
    id: '2',
    icon: 'zap' as const,
    iconColor: '#A855F7',
    iconBg: 'rgba(168,85,247,0.12)',
    title: 'Rapide',
    subtitle: 'Leçon complétée\nen moins de 15 min',
    date: '20 Mai 2024',
  },
  {
    id: '3',
    icon: 'code' as const,
    iconColor: '#3B82F6',
    iconBg: 'rgba(59,130,246,0.12)',
    title: 'Code propre',
    subtitle: '100% au quiz',
    date: '20 Mai 2024',
  },
  {
    id: '4',
    icon: 'award' as const,
    iconColor: '#EAB308',
    iconBg: 'rgba(234,179,8,0.12)',
    title: 'Excellent',
    subtitle: 'Score parfait',
    date: '20 Mai 2024',
  },
];

const nextLesson = {
  number: 6,
  title: '6. Tableaux et méthodes',
  description: 'Découvrez les méthodes essentielles pour manipuler les tableaux.',
  level: 'Intermédiaire',
  duration: '11:40',
};

// ============================================
// PROPS
// ============================================
type Props = {
  onBack?: () => void;
  onBookmark?: () => void;
  onMenu?: () => void;
  onReview?: () => void;
  onContinue?: () => void;
  onNextLesson?: () => void;
  onKeepStreak?: () => void;
  onCompleteSeries?: () => void; // ← AJOUT
  isLastLesson?: boolean; // ← AJOUT
  onNavigateToHome?: () => void;
  onNavigateToExplorer?: () => void;
  onNavigateToCourses?: () => void;
  onNavigateToFavoris?: () => void;
  onNavigateToProfil?: () => void;
};

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function LessonCompleteScreen({
  onBack,
  onBookmark,
  onMenu,
  onReview,
  onContinue,
  onNextLesson,
  onKeepStreak,
  onCompleteSeries, // ← AJOUT
  isLastLesson = false, // ← AJOUT
  onNavigateToHome,
  onNavigateToExplorer,
  onNavigateToCourses,
  onNavigateToFavoris,
  onNavigateToProfil,
}: Props) {
  const [activeNav, setActiveNav] = useState<TabId>('courses');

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

  // Gestion du bouton continuer
  const handleContinue = () => {
    if (isLastLesson && onCompleteSeries) {
      onCompleteSeries();
    } else if (onContinue) {
      onContinue();
    }
  };

  // Gestion du bouton prochaine leçon
  const handleNextLesson = () => {
    if (isLastLesson && onCompleteSeries) {
      onCompleteSeries();
    } else if (onNextLesson) {
      onNextLesson();
    }
  };

  return (
    <View style={styles.container}>
      {/* EN-TÊTE */}
      <View style={styles.header}>
        <Pressable style={styles.iconBtn} onPress={onBack}>
          <Feather name="arrow-left" size={20} color={Colors.white} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>JavaScript Moderne</Text>
          <Text style={styles.headerSub}>Leçon 5 : Fonctions avancées</Text>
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

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* HERO LEÇON TERMINÉE */}
        <View style={styles.heroCard}>
          <View style={styles.heroLeft}>
            <View style={styles.hexCheck}>
              <Feather name="check" size={32} color={Colors.primary} />
            </View>
          </View>
          <View style={styles.heroRight}>
            <Text style={styles.heroTitle}>Leçon terminée ! 🎉</Text>
            <Text style={styles.heroSub}>
              Excellent travail, Aminata ! Vous avez complété cette leçon avec succès.
            </Text>
            <View style={styles.scoreBox}>
              <Text style={styles.scoreLabel}>Score obtenu</Text>
              <View style={styles.scoreRow}>
                <Text style={styles.scoreValue}>{lessonResult.score}%</Text>
                <View style={styles.excellentBadge}>
                  <Text style={styles.excellentText}>{lessonResult.scoreLabel} ☆</Text>
                </View>
              </View>
            </View>
            <View style={styles.goalRow}>
              <Feather name="award" size={13} color="#EAB308" />
              <Text style={styles.goalText}>Objectif quotidien atteint</Text>
              <Text style={styles.goalCount}>
                {lessonResult.dailyGoal.current}/{lessonResult.dailyGoal.total} leçons
              </Text>
            </View>
            <View style={styles.goalBarBg}>
              <View style={styles.goalBarFill} />
            </View>
          </View>
        </View>

        {/* BOUTONS */}
        <View style={styles.actionRow}>
          <Pressable style={styles.reviewBtn} onPress={onReview}>
            <Feather name="rotate-ccw" size={15} color={Colors.white} />
            <Text style={styles.reviewBtnText}>Revoir la leçon</Text>
          </Pressable>
          <Pressable 
            style={styles.continueBtn} 
            onPress={handleContinue}
          >
            <Text style={styles.continueBtnText}>
              {isLastLesson ? 'Voir ma série terminée' : 'Continuer la leçon suivante'}
            </Text>
            <Feather name="chevron-right" size={16} color={Colors.white} />
          </Pressable>
        </View>

        {/* STATISTIQUES */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Vos statistiques</Text>
          <Pressable>
            <Text style={styles.seeAll}>Voir le détail &gt;</Text>
          </Pressable>
        </View>
        <View style={styles.statsGrid}>
          {stats.map((stat) => (
            <View key={stat.id} style={styles.statCard}>
              <View style={[styles.statIcon, { backgroundColor: stat.iconBg }]}>
                <Feather name={stat.icon} size={18} color={stat.iconColor} />
              </View>
              <Text style={[styles.statValue, { color: stat.iconColor }]}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <View style={[styles.statSubBadge, { backgroundColor: `${stat.iconColor}22` }]}>
                <Text style={[styles.statSubText, { color: stat.subColor }]}>{stat.sub}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* BADGES */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Badges obtenus</Text>
          <Pressable>
            <Text style={styles.seeAll}>Voir tous &gt;</Text>
          </Pressable>
        </View>
        <View style={styles.badgesGrid}>
          {badges.map((badge) => (
            <View key={badge.id} style={styles.badgeCard}>
              <View style={[styles.badgeIcon, { backgroundColor: badge.iconBg }]}>
                <Feather name={badge.icon} size={22} color={badge.iconColor} />
              </View>
              <Text style={styles.badgeTitle}>{badge.title}</Text>
              <Text style={styles.badgeSub}>{badge.subtitle}</Text>
              <Text style={styles.badgeDate}>{badge.date}</Text>
            </View>
          ))}
        </View>

        {/* PROCHAINE LEÇON */}
        <Text style={[styles.sectionTitle, { paddingHorizontal: 0, marginBottom: 10 }]}>
          {isLastLesson ? 'Série terminée !' : 'Prochaine leçon'}
        </Text>
        <View style={styles.nextLessonCard}>
          <View style={styles.nextLessonThumb}>
            <Text style={{ fontSize: 28 }}>{isLastLesson ? '🏆' : '📊'}</Text>
          </View>
          <View style={styles.nextLessonInfo}>
            <Text style={styles.nextLessonTitle}>
              {isLastLesson ? 'Tous les cours sont terminés !' : nextLesson.title}
            </Text>
            <Text style={styles.nextLessonDesc}>
              {isLastLesson 
                ? 'Félicitations ! Vous avez complété tous les cours de cette série.' 
                : nextLesson.description
              }
            </Text>
          </View>
          <Pressable 
            style={styles.startBtn} 
            onPress={handleNextLesson}
          >
            <Text style={styles.startBtnText}>
              {isLastLesson ? 'Voir série' : 'Commencer'}
            </Text>
            <Feather name="chevron-right" size={13} color={Colors.white} />
          </Pressable>
        </View>

        {/* STREAK BANNER */}
        <Pressable style={styles.streakBanner} onPress={onKeepStreak}>
          <View style={styles.streakIconWrap}>
            <Text style={{ fontSize: 24 }}>🔥</Text>
          </View>
          <View style={styles.streakInfo}>
            <Text style={styles.streakTitle}>Vous êtes en feu ! 🔥</Text>
            <Text style={styles.streakSub}>
              Continuez comme ça pour maintenir votre série et atteindre vos objectifs.
            </Text>
          </View>
          <Text style={styles.streakAction}>Garder ma série &gt;</Text>
        </Pressable>

        <View style={{ height: 20 }} />
      </ScrollView>

      <BottomNavigation activeTab={activeNav} onTabChange={handleTabChange} />
    </View>
  );
}

// ============================================
// STYLES (inchangés - garder les mêmes que précédemment)
// ============================================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 12,
    gap: 8,
  },
  headerCenter: { flex: 1, alignItems: 'center' },
  headerTitle: { color: Colors.white, fontSize: 15, fontWeight: '700' },
  headerSub: { color: Colors.textSecondary, fontSize: 11, marginTop: 2 },
  headerRight: { flexDirection: 'row', gap: 6 },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  scrollContent: { paddingHorizontal: 16, paddingBottom: 10 },

  heroCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(34,197,94,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.15)',
    borderRadius: 20,
    padding: 16,
    gap: 14,
    marginBottom: 14,
    overflow: 'hidden',
  },
  heroLeft: { justifyContent: 'flex-start', paddingTop: 4 },
  hexCheck: {
    width: 72,
    height: 72,
    borderRadius: 16,
    backgroundColor: 'rgba(34,197,94,0.12)',
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroRight: { flex: 1 },
  heroTitle: { color: Colors.white, fontSize: 18, fontWeight: '900', marginBottom: 6 },
  heroSub: { color: Colors.textSecondary, fontSize: 12, lineHeight: 17, marginBottom: 10 },
  scoreBox: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 10,
    padding: 10,
    marginBottom: 8,
  },
  scoreLabel: { color: Colors.textSecondary, fontSize: 10, marginBottom: 4 },
  scoreRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  scoreValue: { color: Colors.primary, fontSize: 26, fontWeight: '900' },
  excellentBadge: {
    backgroundColor: 'rgba(34,197,94,0.15)',
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  excellentText: { color: Colors.primary, fontSize: 11, fontWeight: '700' },
  goalRow: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 5 },
  goalText: { color: Colors.textSecondary, fontSize: 11, flex: 1 },
  goalCount: { color: Colors.white, fontSize: 11, fontWeight: '700' },
  goalBarBg: { height: 4, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 2 },
  goalBarFill: { height: 4, backgroundColor: Colors.primary, borderRadius: 2, width: '100%' },

  actionRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  reviewBtn: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
  },
  reviewBtnText: { color: Colors.white, fontSize: 13, fontWeight: '600' },
  continueBtn: {
    flex: 2,
    height: 48,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: Colors.primary,
  },
  continueBtnText: { color: Colors.white, fontSize: 13, fontWeight: '700' },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: { color: Colors.white, fontSize: 16, fontWeight: '700' },
  seeAll: { color: Colors.primary, fontSize: 12, fontWeight: '600' },

  statsGrid: { flexDirection: 'row', gap: 8, marginBottom: 24, flexWrap: 'wrap' },
  statCard: {
    flex: 1,
    minWidth: '22%',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 14,
    padding: 12,
    alignItems: 'flex-start',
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
  statValue: { fontSize: 15, fontWeight: '800' },
  statLabel: { color: Colors.textSecondary, fontSize: 10 },
  statSubBadge: {
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginTop: 4,
  },
  statSubText: { fontSize: 10, fontWeight: '600' },

  badgesGrid: { flexDirection: 'row', gap: 8, marginBottom: 24, flexWrap: 'wrap' },
  badgeCard: {
    flex: 1,
    minWidth: '22%',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    gap: 4,
  },
  badgeIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  badgeTitle: { color: Colors.white, fontSize: 11, fontWeight: '700', textAlign: 'center' },
  badgeSub: { color: Colors.textSecondary, fontSize: 9, textAlign: 'center', lineHeight: 13 },
  badgeDate: { color: Colors.textSecondary, fontSize: 9, marginTop: 2 },

  nextLessonCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    padding: 12,
    marginBottom: 12,
  },
  nextLessonThumb: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: 'rgba(168,85,247,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextLessonInfo: { flex: 1 },
  nextLessonTitle: { color: Colors.white, fontSize: 13, fontWeight: '700', marginBottom: 3 },
  nextLessonDesc: { color: Colors.textSecondary, fontSize: 11, lineHeight: 15, marginBottom: 6 },
  nextLessonMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  nextLessonMetaText: { color: Colors.textSecondary, fontSize: 10, marginRight: 6 },
  startBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
  },
  startBtnText: { color: Colors.white, fontSize: 12, fontWeight: '600' },

  streakBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(234,179,8,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(234,179,8,0.2)',
    borderRadius: 16,
    padding: 14,
  },
  streakIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(234,179,8,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  streakInfo: { flex: 1 },
  streakTitle: { color: Colors.white, fontSize: 13, fontWeight: '700', marginBottom: 3 },
  streakSub: { color: Colors.textSecondary, fontSize: 11, lineHeight: 15 },
  streakAction: { color: Colors.primary, fontSize: 12, fontWeight: '700' },
});