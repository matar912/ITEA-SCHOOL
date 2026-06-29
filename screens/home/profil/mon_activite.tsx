// screens/home/profil/mon_activite.tsx
// ============================================
// PAGE MON ACTIVITÉ
// ============================================
// Affiche :
// - En-tête avec retour et titre
// - Statistiques globales (cours, temps, certificats, série)
// - Activité récente (cours en cours)
// - Historique des cours
// - Barre de navigation en bas
// ============================================

import { useState } from 'react';
import { View, Text, Pressable, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors } from '../../../styles/themes';
import BottomNavigation, { TabId } from '../../../components/BottomNavigation';

// ============================================
// DONNÉES
// ============================================
type ActivityCourse = {
  id: string;
  title: string;
  chapter: string;
  progress: number;
  tag: string;
  tagColor: string;
  tagBg: string;
  date?: string;
};

const recentActivities: ActivityCourse[] = [
  {
    id: '1',
    title: 'JavaScript Moderne',
    chapter: 'Chapitre 4 : Fonctions avancées',
    progress: 65,
    tag: 'JS',
    tagColor: Colors.primary,
    tagBg: 'rgba(34,197,94,0.12)',
  },
  {
    id: '2',
    title: 'Python pour tous',
    chapter: 'Les bases de Python',
    progress: 40,
    tag: 'PY',
    tagColor: '#3B82F6',
    tagBg: 'rgba(59,130,246,0.12)',
  },
  {
    id: '3',
    title: 'UI/UX Design',
    chapter: 'Design Thinking',
    progress: 20,
    tag: 'UX',
    tagColor: '#A855F7',
    tagBg: 'rgba(168,85,247,0.12)',
  },
];

const historyCourses: ActivityCourse[] = [
  {
    id: '4',
    title: 'Data Science',
    chapter: 'Analyse et visualisation de données',
    progress: 75,
    tag: 'DS',
    tagColor: '#34D399',
    tagBg: 'rgba(52,211,153,0.12)',
    date: '12 Mai 2024',
  },
  {
    id: '5',
    title: 'Développement Web',
    chapter: 'HTML, CSS, JavaScript',
    progress: 50,
    tag: '🌐',
    tagColor: '#60A5FA',
    tagBg: 'rgba(96,165,250,0.12)',
    date: '10 Mai 2024',
  },
  {
    id: '6',
    title: 'Marketing Digital',
    chapter: 'Stratégies et outils',
    progress: 30,
    tag: '📣',
    tagColor: '#F59E0B',
    tagBg: 'rgba(245,158,11,0.12)',
    date: '08 Mai 2024',
  },
];

const stats = [
  { icon: 'book-open' as const, value: '12', label: 'Cours suivis', iconColor: Colors.primary, iconBg: 'rgba(34,197,94,0.12)' },
  { icon: 'clock' as const, value: '48h 30m', label: "Temps d'apprentissage", iconColor: '#A855F7', iconBg: 'rgba(168,85,247,0.12)' },
  { icon: 'award' as const, value: '7', label: 'Certificats', iconColor: '#EAB308', iconBg: 'rgba(234,179,8,0.12)' },
  { icon: 'zap' as const, value: '15', label: 'Série actuelle (jours)', iconColor: '#3B82F6', iconBg: 'rgba(59,130,246,0.12)' },
];

// ============================================
// PROPS
// ============================================
type Props = {
  onBack?: () => void;
  onCoursePress?: (id: string) => void;
  onNavigateToHome?: () => void;
  onNavigateToExplorer?: () => void;
  onNavigateToCourses?: () => void;
  onNavigateToFavoris?: () => void;
  onNavigateToProfil?: () => void;
  onNavigateToNotifications?: () => void;
};

// ============================================
// COMPOSANT : CARTE D'ACTIVITÉ
// ============================================
function ActivityCard({ 
  course, 
  onPress,
  showDate = false,
}: { 
  course: ActivityCourse; 
  onPress?: () => void;
  showDate?: boolean;
}) {
  return (
    <TouchableOpacity style={styles.activityCard} onPress={onPress}>
      <View style={[styles.activityIconContainer, { backgroundColor: course.tagBg }]}>
        <Text style={[styles.activityIcon, { color: course.tagColor }]}>{course.tag}</Text>
      </View>
      <View style={styles.activityContent}>
        <Text style={styles.activityTitle}>{course.title}</Text>
        <Text style={styles.activityChapter}>{course.chapter}</Text>
        <View style={styles.activityProgressContainer}>
          <View style={styles.activityProgressBar}>
            <View style={[styles.activityProgressFill, { width: `${course.progress}%` }]} />
          </View>
          <Text style={styles.activityProgressText}>{course.progress}%</Text>
        </View>
        {showDate && course.date && (
          <Text style={styles.activityDate}>🕐 {course.date}</Text>
        )}
      </View>
      <TouchableOpacity style={styles.continueBtn}>
        <Text style={styles.continueBtnText}>▶</Text>
        <Text style={styles.continueBtnLabel}>Continuer</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function MonActiviteScreen({
  onBack,
  onCoursePress,
  onNavigateToHome,
  onNavigateToExplorer,
  onNavigateToCourses,
  onNavigateToFavoris,
  onNavigateToProfil,
  onNavigateToNotifications,
}: Props) {
  const [activeNav, setActiveNav] = useState<TabId>('profile');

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
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* ==========================================
        EN-TÊTE AVEC RETOUR
        ========================================== */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Pressable style={styles.backButton} onPress={onBack}>
              <Feather name="chevron-left" size={24} color={Colors.white} />
            </Pressable>
            <View>
              <Text style={styles.headerTitle}>Mon activité</Text>
              <Text style={styles.headerSub}>Suivez votre progression</Text>
            </View>
          </View>
          <Pressable style={styles.notifButton} onPress={onNavigateToNotifications}>
            <Feather name="bell" size={20} color={Colors.white} />
            <View style={styles.notifBadge}>
              <Text style={styles.notifBadgeText}>3</Text>
            </View>
          </Pressable>
        </View>

        {/* ==========================================
        STATISTIQUES
        ========================================== */}
        <View style={styles.statsContainer}>
          {stats.map((stat, index) => (
            <View key={stat.label} style={[styles.statItem, index < stats.length - 1 && styles.statBorder]}>
              <View style={[styles.statIcon, { backgroundColor: stat.iconBg }]}>
                <Feather name={stat.icon} size={18} color={stat.iconColor} />
              </View>
              <Text style={styles.statNumber}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* ==========================================
        SECTION : ACTIVITÉ RÉCENTE
        ========================================== */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Activité récente</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          {recentActivities.map((course) => (
            <ActivityCard
              key={course.id}
              course={course}
              onPress={() => onCoursePress?.(course.id)}
            />
          ))}
        </View>

        {/* ==========================================
        SECTION : HISTORIQUE
        ========================================== */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Historique</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          {historyCourses.map((course) => (
            <ActivityCard
              key={course.id}
              course={course}
              showDate={true}
              onPress={() => onCoursePress?.(course.id)}
            />
          ))}
        </View>

        <View style={styles.bottomSpacer} />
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
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },

  // ==========================================
  // EN-TÊTE
  // ==========================================
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: 55,
    paddingBottom: 16,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.2)',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.white,
  },
  headerSub: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  notifButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifBadge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    width: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifBadgeText: {
    color: Colors.white,
    fontSize: 9,
    fontWeight: '700',
  },

  // ==========================================
  // STATISTIQUES
  // ==========================================
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
    paddingVertical: 16,
    marginBottom: 24,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  statBorder: {
    borderRightWidth: 1,
    borderRightColor: 'rgba(255,255,255,0.08)',
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: Colors.white,
  },
  statLabel: {
    fontSize: 10,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 13,
  },

  // ==========================================
  // SECTION GÉNÉRIQUE
  // ==========================================
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
  },
  seeAll: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },

  // ==========================================
  // CARTE D'ACTIVITÉ
  // ==========================================
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.08)',
    gap: 12,
  },
  activityIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  activityIcon: {
    fontSize: 14,
    fontWeight: '700',
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: 2,
  },
  activityChapter: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 6,
  },
  activityProgressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  activityProgressBar: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  activityProgressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  activityProgressText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.white,
  },
  activityDate: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  continueBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Colors.primary,
    borderRadius: 22,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  continueBtnText: {
    fontSize: 12,
    color: Colors.white,
  },
  continueBtnLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.white,
  },

  // ==========================================
  // ESPACE
  // ==========================================
  bottomSpacer: {
    height: 80,
  },
});