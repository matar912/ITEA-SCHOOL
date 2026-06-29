// screens/home/favoris/favoris.tsx
// ============================================
// PAGE FAVORIS
// ============================================
// Affiche :
// - En-tête avec titre "Favoris"
// - Onglets : Cours | Catégories | Enseignants
// - Liste des cours sauvegardés
// - Bannière Premium
// - Barre de navigation en bas
// ============================================

import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  FlatList,
  Dimensions,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import BottomNavigation, { TabId } from '../../../components/BottomNavigation';
import { Colors } from '../../../styles/themes';

const { width } = Dimensions.get('window');

// ============================================
// DONNÉES STATIQUES
// ============================================
type SavedCourse = {
  id: string;
  title: string;
  subtitle: string;
  icon: string; // ← Changé de thumbnail à icon
  bgColor: string; // ← Ajout de la couleur de fond
  level: string;
  duration: string;
  lessonsCount: number;
  progressPercent: number;
};

const savedCoursesData: SavedCourse[] = [
  {
    id: '1',
    title: 'JavaScript Moderne',
    subtitle: 'Chapitre 4 : Fonctions avancées',
    icon: '📜', // Icône JS
    bgColor: '#1a2744',
    level: 'Intermédiaire',
    duration: '12h 45m',
    lessonsCount: 68,
    progressPercent: 65,
  },
  {
    id: '2',
    title: 'Python pour tous',
    subtitle: 'Les bases de Python',
    icon: '🐍', // Icône Python
    bgColor: '#1a2e1a',
    level: 'Débutant',
    duration: '15h 20m',
    lessonsCount: 54,
    progressPercent: 40,
  },
  {
    id: '3',
    title: 'UI/UX Design',
    subtitle: 'Design Thinking',
    icon: '🎨', // Icône Design
    bgColor: '#1a1a2e',
    level: 'Intermédiaire',
    duration: '10h 30m',
    lessonsCount: 45,
    progressPercent: 20,
  },
  {
    id: '4',
    title: 'Data Science',
    subtitle: 'Analyse et visualisation de données',
    icon: '📊', // Icône Data Science
    bgColor: '#1a2e2e',
    level: 'Avancé',
    duration: '18h 40m',
    lessonsCount: 72,
    progressPercent: 75,
  },
  {
    id: '5',
    title: 'Marketing Digital',
    subtitle: 'Stratégies et outils',
    icon: '📣', // Icône Marketing
    bgColor: '#2e2e1a',
    level: 'Débutant',
    duration: '8h 30m',
    lessonsCount: 36,
    progressPercent: 30,
  },
];

const tabs = [
  { key: 'cours', label: 'Cours', icon: 'folder' as const },
  { key: 'categories', label: 'Catégories', icon: 'bookmark' as const },
  { key: 'enseignants', label: 'Enseignants', icon: 'user' as const },
];

// ============================================
// PROPS DU COMPOSANT
// ============================================
type Props = {
  onCoursePress?: (courseId: string) => void;
  onUpgradePress?: () => void;
  onNavigateToHome?: () => void;
  onNavigateToCourses?: () => void;
  onNavigateToProfil?: () => void;
  onNavigateToExplorer?: () => void;
  onNavigateToCertificats?: () => void;
  onNavigateToNotifications?: () => void;
  onNavigateToFavoris?: () => void;
};

// ============================================
// COMPOSANT : CARTE DE COURS SAUVEGARDÉ
// ============================================
function SavedCourseCard({ course }: { course: SavedCourse }) {
  return (
    <Pressable style={styles.card}>
      <View style={[styles.iconWrapper, { backgroundColor: course.bgColor }]}>
        <Text style={styles.courseIcon}>{course.icon}</Text>
        <View style={styles.playButton}>
          <Feather name="play" size={14} color={Colors.white} />
        </View>
      </View>

      <View style={styles.cardInfo}>
        <View style={styles.cardTitleRow}>
          <Text style={styles.cardTitle}>{course.title}</Text>
          <Feather name="more-vertical" size={18} color={Colors.textSecondary} />
        </View>
        <Text style={styles.cardSubtitle}>{course.subtitle}</Text>

        <View style={styles.cardMetaRow}>
          <View style={styles.cardMetaItem}>
            <Feather name="bar-chart-2" size={13} color={Colors.textSecondary} />
            <Text style={styles.cardMetaText}>{course.level}</Text>
          </View>
          <Text style={styles.cardPercent}>{course.progressPercent}%</Text>
        </View>

        <View style={styles.progressTrack}>
          <View
            style={[styles.progressFill, { width: `${course.progressPercent}%` }]}
          />
        </View>

        <Text style={styles.cardFooterText}>
          {course.duration} · {course.lessonsCount} leçons
        </Text>
      </View>
    </Pressable>
  );
}

// ============================================
// COMPOSANT : BANNIÈRE PREMIUM
// ============================================
function PremiumBanner() {
  return (
    <View style={styles.premiumBanner}>
      <View style={styles.premiumIcon}>
        <Feather name="award" size={20} color={Colors.primary} />
      </View>
      <View style={styles.premiumTextBlock}>
        <Text style={styles.premiumTitle}>Accédez à tous les contenus</Text>
        <Text style={styles.premiumSubtitle}>
          Passez à Premium pour débloquer tous les cours, certificats et
          contenus exclusifs.
        </Text>
      </View>
    </View>
  );
}

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function FavorisScreen({
  onCoursePress,
  onUpgradePress,
  onNavigateToHome,
  onNavigateToCourses,
  onNavigateToProfil,
  onNavigateToExplorer,
  onNavigateToCertificats,
  onNavigateToNotifications,
  onNavigateToFavoris,
}: Props) {
  const [activeTab, setActiveTab] = useState('cours');
  const [activeNav, setActiveNav] = useState<TabId>('favorites');

  const handleTabChange = (tab: TabId) => {
    setActiveNav(tab);
    switch(tab) {
      case 'home': onNavigateToHome?.(); break;
      case 'explore': onNavigateToExplorer?.(); break;
      case 'courses': onNavigateToCourses?.(); break;
      case 'favorites': break;
      case 'profile': onNavigateToProfil?.(); break;
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={savedCoursesData}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            <Text style={styles.screenTitle}>Favoris</Text>

            <View style={styles.tabsRow}>
              {tabs.map((tab) => {
                const isActive = tab.key === activeTab;
                return (
                  <Pressable
                    key={tab.key}
                    style={styles.tab}
                    onPress={() => setActiveTab(tab.key)}
                  >
                    <View style={styles.tabContent}>
                      <Feather
                        name={tab.icon}
                        size={15}
                        color={isActive ? Colors.primary : Colors.textSecondary}
                      />
                      <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                        {tab.label}
                      </Text>
                    </View>
                    <View style={[styles.tabUnderline, isActive && styles.tabUnderlineActive]} />
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.savedHeader}>
              <View style={styles.savedIcon}>
                <Feather name="bookmark" size={18} color={Colors.primary} />
              </View>
              <View style={styles.savedTextBlock}>
                <Text style={styles.savedTitle}>Vos cours sauvegardés</Text>
                <Text style={styles.savedCount}>{savedCoursesData.length} cours</Text>
              </View>
              <Pressable style={styles.sortButton}>
                <Text style={styles.sortText}>Trier</Text>
                <Feather name="sliders" size={14} color={Colors.white} />
              </Pressable>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <Pressable onPress={() => onCoursePress?.(item.id)}>
            <SavedCourseCard course={item} />
          </Pressable>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        ListFooterComponent={
          <Pressable onPress={onUpgradePress} style={styles.footerContainer}>
            <PremiumBanner />
          </Pressable>
        }
      />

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
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 80,
  },

  screenTitle: {
    color: Colors.white,
    fontSize: 26,
    fontWeight: '800',
    marginBottom: 16,
  },

  tabsRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
    marginBottom: 20,
    gap: 24,
  },
  tab: {
    paddingBottom: 12,
  },
  tabContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  tabLabel: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
  },
  tabLabelActive: {
    color: Colors.primary,
  },
  tabUnderline: {
    height: 2,
    marginTop: 8,
    borderRadius: 1,
    backgroundColor: 'transparent',
  },
  tabUnderlineActive: {
    backgroundColor: Colors.primary,
  },

  savedHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.12)',
    borderRadius: 16,
    padding: 14,
    marginBottom: 20,
  },
  savedIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(34,197,94,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  savedTextBlock: {
    flex: 1,
  },
  savedTitle: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
  savedCount: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  sortText: {
    color: Colors.white,
    fontSize: 13,
    fontWeight: '600',
  },

  card: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
    overflow: 'hidden',
  },
  iconWrapper: {
    width: 110,
    height: 110,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  courseIcon: {
    fontSize: 40,
  },
  playButton: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -14 }, { translateY: -14 }],
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardInfo: {
    flex: 1,
    padding: 12,
    gap: 6,
    justifyContent: 'center',
  },
  cardTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTitle: {
    color: Colors.white,
    fontSize: 15,
    fontWeight: '700',
  },
  cardSubtitle: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  cardMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  cardMetaText: {
    color: Colors.textSecondary,
    fontSize: 12,
  },
  cardPercent: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  progressTrack: {
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
    backgroundColor: Colors.primary,
  },
  cardFooterText: {
    color: Colors.textSecondary,
    fontSize: 11,
  },

  premiumBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: 'rgba(34,197,94,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.15)',
    borderRadius: 16,
    padding: 16,
  },
  premiumTextBlock: {
    flex: 1,
  },
  premiumIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(34,197,94,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  premiumTitle: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  premiumSubtitle: {
    color: Colors.textSecondary,
    fontSize: 12,
    lineHeight: 16,
  },
  footerContainer: {
    marginTop: 20,
  },
});