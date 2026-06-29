// screens/home/mes_cours/mes_cours.tsx
// ============================================
// PAGE "MES COURS" - 27.png
// ============================================
// Affiche :
// - En-tête avec retour et actions
// - Onglets : En cours | Terminés | Téléchargés
// - Statistiques globales (cours en cours, temps, séries, jours)
// - Cercle de progression globale
// - Liste des cours avec progression
// - Bannière hors ligne
// - Barre de navigation en bas avec 5 onglets
// ============================================

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Dimensions,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors } from '../../../styles/themes';
import BottomNavigation, { TabId } from '../../../components/BottomNavigation';

const { width } = Dimensions.get('window');

// ============================================
// PROPS DU COMPOSANT
// ============================================
type Props = {
  onBack?: () => void;
  onNavigateToCoursePlayer?: () => void;
  onNavigateToProfil?: () => void;
  onNavigateToExplorer?: () => void;
  onNavigateToFavoris?: () => void;
  onNavigateToCertificats?: () => void;
  onNavigateToTelechargements?: () => void;
  onNavigateToNotifications?: () => void;
  onSearch?: () => void;
  onFilter?: () => void;
};

// ============================================
// DONNÉES
// ============================================
const globalStats = [
  { icon: 'download' as const, value: '12', label: 'Cours en cours', iconColor: Colors.primary, iconBg: 'rgba(34,197,94,0.12)' },
  { icon: 'clock' as const, value: '24h 15m', label: 'Temps total', iconColor: '#A855F7', iconBg: 'rgba(168,85,247,0.12)' },
  { icon: 'award' as const, value: '3', label: 'Séries terminées', iconColor: '#EAB308', iconBg: 'rgba(234,179,8,0.12)' },
  { icon: 'zap' as const, value: '7', label: 'Jours consécutifs', iconColor: '#3B82F6', iconBg: 'rgba(59,130,246,0.12)' },
];

type Course = {
  id: string;
  title: string;
  subtitle: string;
  progress: number;
  module: string;
  lessons: string;
  duration: string;
  tag: string;
  tagColor: string;
  tagBg: string;
};

const courses: Course[] = [
  {
    id: '1',
    title: 'JavaScript Moderne :\nDe débutant à expert',
    subtitle: '',
    progress: 75,
    module: 'Module 5 : Fonctions avancées',
    lessons: '12 / 16 leçons',
    duration: '6h 45m',
    tag: 'JS',
    tagColor: Colors.primary,
    tagBg: 'rgba(34,197,94,0.12)',
  },
  {
    id: '2',
    title: 'JavaScript Avancé :\nConcepts et patterns',
    subtitle: '',
    progress: 42,
    module: 'Module 3 : Programmation orientée objet',
    lessons: '6 / 14 leçons',
    duration: '7h 10m',
    tag: '{}',
    tagColor: '#A855F7',
    tagBg: 'rgba(168,85,247,0.15)',
  },
  {
    id: '3',
    title: 'TypeScript de A à Z',
    subtitle: 'Maîtrisez le typage en JavaScript',
    progress: 60,
    module: 'Section 4 : Types avancés',
    lessons: '9 / 15 leçons',
    duration: '5h 30m',
    tag: 'TS',
    tagColor: '#3B82F6',
    tagBg: 'rgba(59,130,246,0.15)',
  },
  {
    id: '4',
    title: 'Les fondamentaux de JavaScript',
    subtitle: 'Apprenez les bases pas à pas',
    progress: 90,
    module: 'Module 8 : Projets pratiques',
    lessons: '18 / 20 leçons',
    duration: '4h 20m',
    tag: 'JS',
    tagColor: '#EAB308',
    tagBg: 'rgba(234,179,8,0.15)',
  },
  {
    id: '5',
    title: 'React.js Essentiel',
    subtitle: 'Construisez des interfaces modernes',
    progress: 30,
    module: 'Module 2 : Hooks essentiels',
    lessons: '5 / 18 leçons',
    duration: '6h 15m',
    tag: '⚛️',
    tagColor: '#3B82F6',
    tagBg: 'rgba(59,130,246,0.15)',
  },
];

const tabs = ['En cours', 'Terminés', 'Téléchargés'];

// ============================================
// COMPOSANT : CARTE COURS
// ============================================
function CourseCard({ course, onPress }: { course: Course; onPress?: () => void }) {
  return (
    <TouchableOpacity style={styles.courseCard} onPress={onPress}>
      {/* Thumbnail */}
      <View style={[styles.courseThumb, { backgroundColor: course.tagBg }]}>
        <Text style={[styles.courseThumbText, { color: course.tagColor }]}>{course.tag}</Text>
        <Text style={styles.courseDuration}>{course.duration}</Text>
      </View>
      {/* Info */}
      <View style={styles.courseInfo}>
        <Text style={styles.courseTitle}>{course.title}</Text>
        {course.subtitle ? <Text style={styles.courseSubtitle}>{course.subtitle}</Text> : null}
        {/* Progress bar */}
        <View style={styles.progressRow}>
          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${course.progress}%` }]} />
          </View>
          <Text style={styles.progressPct}>{course.progress}%</Text>
        </View>
        <View style={styles.courseMeta}>
          <Text style={styles.courseModule}>{course.module}</Text>
          <Text style={styles.courseLessons}>{course.lessons}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.moreBtn}>
        <Feather name="more-vertical" size={16} color={Colors.textSecondary} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function MesCoursScreen({ 
  onBack, 
  onNavigateToCoursePlayer,
  onNavigateToProfil,
  onNavigateToExplorer,
  onNavigateToFavoris,
  onNavigateToCertificats,
  onNavigateToTelechargements,
  onNavigateToNotifications,
  onSearch,
  onFilter,
}: Props) {
  // État pour l'onglet actif
  const [activeNav, setActiveNav] = useState<TabId>('courses');
  const [activeTab, setActiveTab] = useState('En cours');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

  // ============================================
  // GESTION DU CHANGEMENT D'ONGLET NAVIGATION
  // ============================================
  const handleTabChange = (tab: TabId) => {
    setActiveNav(tab);
    switch(tab) {
      case 'home': onBack?.(); break;
      case 'explore': onNavigateToExplorer?.(); break;
      case 'courses': break;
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
            <TouchableOpacity style={styles.backButton} onPress={onBack}>
              <Feather name="chevron-left" size={24} color={Colors.white} />
            </TouchableOpacity>
            <View>
              <Text style={styles.headerTitle}>Mes cours</Text>
              <Text style={styles.headerSub}>Suivez votre apprentissage</Text>
            </View>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.iconBtn} onPress={onSearch}>
              <Feather name="search" size={18} color={Colors.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn} onPress={onFilter}>
              <Feather name="sliders" size={18} color={Colors.white} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn} onPress={onNavigateToNotifications}>
              <Feather name="bell" size={18} color={Colors.white} />
              <View style={styles.notifBadge}>
                <Text style={styles.notifBadgeText}>3</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* ==========================================
        ONGLETS
        ========================================== */}
        <View style={styles.tabsRow}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={styles.tab}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
              {activeTab === tab && <View style={styles.tabUnderline} />}
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.tabDivider} />

        {/* ==========================================
        STATS GLOBALES
        ========================================== */}
        <View style={styles.statsCard}>
          {/* Circle progress */}
          <View style={styles.circleWrap}>
            <View style={styles.circleOuter}>
              <Text style={styles.circleValue}>68%</Text>
              <Text style={styles.circleLabel}>Progression{'\n'}globale</Text>
            </View>
          </View>
          {/* Stats grid */}
          <View style={styles.statsGrid}>
            {globalStats.map((stat) => (
              <View key={stat.label} style={styles.statItem}>
                <View style={[styles.statIcon, { backgroundColor: stat.iconBg }]}>
                  <Feather name={stat.icon} size={16} color={stat.iconColor} />
                </View>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* ==========================================
        TRIER + VUE
        ========================================== */}
        <View style={styles.sortRow}>
          <TouchableOpacity style={styles.sortBtn}>
            <Text style={styles.sortLabel}>Trier par :</Text>
            <Text style={styles.sortValue}>Dernière activité</Text>
            <Feather name="chevron-down" size={13} color={Colors.primary} />
          </TouchableOpacity>
          <View style={styles.viewToggle}>
            <TouchableOpacity
              style={[styles.viewBtn, viewMode === 'list' && styles.viewBtnActive]}
              onPress={() => setViewMode('list')}
            >
              <Feather name="list" size={16} color={viewMode === 'list' ? Colors.primary : Colors.textSecondary} />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.viewBtn, viewMode === 'grid' && styles.viewBtnActive]}
              onPress={() => setViewMode('grid')}
            >
              <Feather name="grid" size={16} color={viewMode === 'grid' ? Colors.primary : Colors.textSecondary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* ==========================================
        LISTE DES COURS
        ========================================== */}
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onPress={() => onNavigateToCoursePlayer?.()}
          />
        ))}

        {/* ==========================================
        BANNIÈRE HORS LIGNE
        ========================================== */}
        <View style={styles.offlineBanner}>
          <View style={styles.offlineIcon}>
            <Feather name="download" size={20} color={Colors.primary} />
          </View>
          <View style={styles.offlineInfo}>
            <Text style={styles.offlineTitle}>Apprenez hors ligne</Text>
            <Text style={styles.offlineSub}>
              Téléchargez vos cours pour les regarder même sans connexion.
            </Text>
          </View>
          <TouchableOpacity 
            style={styles.offlineBtn}
            onPress={onNavigateToTelechargements}
          >
            <Text style={styles.offlineBtnText}>Voir mes téléchargements</Text>
            <Feather name="chevron-right" size={13} color={Colors.white} />
          </TouchableOpacity>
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
    paddingBottom: 20,
  },

  // ==========================================
  // EN-TÊTE
  // ==========================================
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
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
    color: Colors.white,
    fontSize: 24,
    fontWeight: '900',
  },
  headerSub: {
    color: Colors.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.06)',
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
  // ONGLETS
  // ==========================================
  tabsRow: {
    flexDirection: 'row',
    paddingHorizontal: 20,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  tabText: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  tabTextActive: {
    color: Colors.primary,
  },
  tabUnderline: {
    height: 2,
    width: '60%',
    backgroundColor: Colors.primary,
    marginTop: 4,
    borderRadius: 1,
  },
  tabDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },

  // ==========================================
  // STATS GLOBALES
  // ==========================================
  statsCard: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 18,
    padding: 16,
    gap: 14,
    marginVertical: 14,
    marginHorizontal: 16,
    alignItems: 'center',
  },
  circleWrap: {
    width: 80,
  },
  circleOuter: {
    width: 78,
    height: 78,
    borderRadius: 39,
    borderWidth: 5,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopColor: 'rgba(34,197,94,0.2)',
  },
  circleValue: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '900',
  },
  circleLabel: {
    color: Colors.textSecondary,
    fontSize: 9,
    textAlign: 'center',
  },
  statsGrid: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  statItem: {
    width: '45%',
    gap: 3,
  },
  statIcon: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 2,
  },
  statValue: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '800',
  },
  statLabel: {
    color: Colors.textSecondary,
    fontSize: 10,
  },

  // ==========================================
  // TRIER + VUE
  // ==========================================
  sortRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sortLabel: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  sortValue: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  viewToggle: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 8,
    overflow: 'hidden',
  },
  viewBtn: {
    padding: 7,
  },
  viewBtnActive: {
    backgroundColor: 'rgba(34,197,94,0.15)',
  },

  // ==========================================
  // CARTE COURS
  // ==========================================
  courseCard: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    padding: 12,
    marginHorizontal: 16,
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  courseThumb: {
    width: 80,
    height: 80,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    flexShrink: 0,
  },
  courseThumbText: {
    fontSize: 22,
    fontWeight: '900',
  },
  courseDuration: {
    color: Colors.white,
    fontSize: 9,
    fontWeight: '600',
  },
  courseInfo: {
    flex: 1,
  },
  courseTitle: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  courseSubtitle: {
    color: Colors.textSecondary,
    fontSize: 11,
    marginBottom: 6,
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  progressBg: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 2,
  },
  progressFill: {
    height: 4,
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  progressPct: {
    color: Colors.primary,
    fontSize: 11,
    fontWeight: '700',
    minWidth: 30,
  },
  courseMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  courseModule: {
    color: Colors.textSecondary,
    fontSize: 10,
    flex: 1,
  },
  courseLessons: {
    color: Colors.textSecondary,
    fontSize: 10,
  },
  moreBtn: {
    padding: 4,
  },

  // ==========================================
  // BANNIÈRE HORS LIGNE
  // ==========================================
  offlineBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(34,197,94,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.15)',
    borderRadius: 16,
    padding: 14,
    marginHorizontal: 16,
    marginTop: 4,
  },
  offlineIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(34,197,94,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  offlineInfo: {
    flex: 1,
  },
  offlineTitle: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 2,
  },
  offlineSub: {
    color: Colors.textSecondary,
    fontSize: 11,
    lineHeight: 15,
  },
  offlineBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  offlineBtnText: {
    color: Colors.white,
    fontSize: 11,
    fontWeight: '700',
  },

  // ==========================================
  // ESPACE
  // ==========================================
  bottomSpacer: {
    height: 80,
  },
});