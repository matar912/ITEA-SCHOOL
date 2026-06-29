// screens/home/accueil/accueil.tsx
// ============================================
// PAGE D'ACCUEIL DE L'APPLICATION
// ============================================
// Affiche :
// - En-tête avec recherche et notifications
// - Section "Continuer à apprendre"
// - Section "Recommandés pour vous"
// - Section "Catégories populaires"
// - Section "Parcours d'apprentissage"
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
import BottomNavigation, { TabId } from '../../../components/BottomNavigation';
import { Colors } from '../../../styles/themes';
import {
  continuingCourses,
  recommendedCourses,
  learningPaths,
  categories,
  Course,
} from '../../../data/coursesData';

const { width } = Dimensions.get('window');

// ============================================
// PROPS DU COMPOSANT
// ============================================
type Props = {
  onLogout?: () => void;
  onNavigateToCourses?: () => void;
  onNavigateToCourseDetail?: () => void;
  onNavigateToProfil?: () => void;
  onNavigateToExplorer?: () => void;
  onNavigateToFavoris?: () => void;
  onNavigateToCertificats?: () => void;
  onNavigateToNotifications?: () => void;
  onNavigateToSearch?: () => void;
};

export default function AccueilScreen({ 
  onLogout, 
  onNavigateToCourses, 
  onNavigateToCourseDetail,
  onNavigateToProfil,
  onNavigateToExplorer,
  onNavigateToFavoris,
  onNavigateToCertificats,
  onNavigateToNotifications,
  onNavigateToSearch,
}: Props) {
  // État pour gérer les favoris
  const [favorites, setFavorites] = useState<string[]>([]);
  // État pour la navigation active
  const [activeTab, setActiveTab] = useState<TabId>('home');

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    switch(tab) {
      case 'home': break;
      case 'explore': onNavigateToExplorer?.(); break;
      case 'courses': onNavigateToCourses?.(); break;
      case 'favorites': onNavigateToFavoris?.(); break;
      case 'profile': onNavigateToProfil?.(); break;
    }
  };

  // ============================================
  // FONCTIONS
  // ============================================
  // Fonction pour ajouter/retirer des favoris
  const toggleFavorite = (courseId: string) => {
    if (favorites.includes(courseId)) {
      setFavorites(favorites.filter(id => id !== courseId));
    } else {
      setFavorites([...favorites, courseId]);
    }
  };

  // ============================================
  // COMPOSANT : CARTE "CONTINUER À APPRENDRE"
  // ============================================
  const renderContinuingCard = ({ item }: { item: Course }) => (
    <TouchableOpacity 
      style={styles.continuingCard}
      onPress={onNavigateToCourseDetail}
    >
      <View style={styles.continuingHeader}>
        <Text style={styles.continuingCategory}>{item.category}</Text>
        <Text style={styles.continuingChapter}>{item.chapter}</Text>
      </View>
      <Text style={styles.continuingTitle}>{item.title}</Text>
      <View style={styles.progressContainer}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${item.progress ?? 0}%` }]} />
        </View>
        <Text style={styles.progressText}>{item.progress ?? 0}%</Text>
      </View>
      <Text style={styles.continuingTime}>{item.timeRemaining}</Text>
      <TouchableOpacity style={styles.resumeButton}>
        <Text style={styles.resumeButtonText}>Reprendre</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  // ============================================
  // COMPOSANT : CARTE "RECOMMANDÉ"
  // ============================================
  const renderRecommendedCard = ({ item }: { item: Course }) => {
    const isFavorite = favorites.includes(item.id);
    
    return (
      <TouchableOpacity 
        style={styles.recommendedCard}
        onPress={onNavigateToCourseDetail}
      >
        <View style={styles.recommendedImagePlaceholder}>
          <Text style={styles.recommendedImageText}>📚</Text>
        </View>
        <View style={styles.recommendedContent}>
          <View style={styles.recommendedHeader}>
            <Text style={styles.recommendedTitle}>{item.title}</Text>
            <TouchableOpacity 
              style={styles.favoriteButton}
              onPress={() => toggleFavorite(item.id)}
            >
              <Text style={[
                styles.favoriteIcon,
                isFavorite && styles.favoriteIconActive
              ]}>
                ♡
              </Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.recommendedChapter}>{item.chapter}</Text>
          <View style={styles.recommendedInfo}>
            <Text style={styles.recommendedRating}>⭐ {item.rating}</Text>
            <Text style={styles.recommendedStudents}>
              ({item.students?.toLocaleString()})
            </Text>
          </View>
          <Text style={styles.recommendedDuration}>📅 {item.duration}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  // ============================================
  // COMPOSANT : CARTE "PARCOURS D'APPRENTISSAGE"
  // ============================================
  const renderLearningPathCard = ({ item }: { item: Course }) => (
    <TouchableOpacity style={styles.learningPathCard}>
      <Text style={styles.learningPathTitle}>{item.title}</Text>
      <Text style={styles.learningPathChapter}>{item.chapter}</Text>
      <View style={styles.learningPathInfo}>
        <Text style={styles.learningPathStudents}>
          📈 +{item.students?.toLocaleString()}k apprenants
        </Text>
        <Text style={styles.learningPathDuration}>📅 {item.duration}</Text>
      </View>
    </TouchableOpacity>
  );

  // ============================================
  // COMPOSANT : CATÉGORIE
  // ============================================
  const renderCategory = ({ item }: { item: { id: string; name: string; icon: string } }) => (
    <TouchableOpacity style={styles.categoryCard}>
      <Text style={styles.categoryIcon}>{item.icon}</Text>
      <Text style={styles.categoryName}>{item.name}</Text>
    </TouchableOpacity>
  );

  // ============================================
  // RENDU PRINCIPAL
  // ============================================
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* ==========================================
        EN-TÊTE AVEC RECHERCHE ET NOTIFICATIONS
        ========================================== */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Bonjour, Alex 👋</Text>
            <Text style={styles.subGreeting}>
              Que voulez-vous apprendre aujourd'hui ?
            </Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.iconButton} onPress={onNavigateToSearch}>
              <Text style={styles.iconText}>🔍</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} onPress={onNavigateToNotifications}>
              <Text style={styles.iconText}>🔔</Text>
              <View style={styles.notificationBadge}>
                <Text style={styles.badgeText}>3</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* ==========================================
        BARRE DE RECHERCHE RAPIDE
        ========================================== */}
        <View style={styles.searchBarContainer}>
          <TouchableOpacity style={styles.searchBar} onPress={onNavigateToSearch}>
            <Feather name="search" size={18} color={Colors.textSecondary} />
            <Text style={styles.searchPlaceholder}>Rechercher un cours...</Text>
          </TouchableOpacity>
        </View>

        {/* ==========================================
        SECTION : CONTINUER À APPRENDRE
        ========================================== */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Continuer à apprendre</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={continuingCourses}
            renderItem={renderContinuingCard}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        </View>

        {/* ==========================================
        SECTION : RECOMMANDÉS POUR VOUS
        ========================================== */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recommandés pour vous</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={recommendedCourses}
            renderItem={renderRecommendedCard}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        </View>

        {/* ==========================================
        SECTION : CATÉGORIES POPULAIRES
        ========================================== */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Catégories populaires</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={categories}
            renderItem={renderCategory}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        </View>

        {/* ==========================================
        SECTION : PARCOURS D'APPRENTISSAGE
        ========================================== */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Parcours d'apprentissage</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={learningPaths}
            renderItem={renderLearningPathCard}
            keyExtractor={(item) => item.id}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          />
        </View>

        {/* Espace pour la barre de navigation */}
        <View style={styles.bottomSpacer} />
      </ScrollView>

      {/* ==========================================
      BARRE DE NAVIGATION EN BAS
      ========================================== */}
      <BottomNavigation activeTab={activeTab} onTabChange={handleTabChange} />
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

  // ==========================================
  // EN-TÊTE
  // ==========================================
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 16,
    backgroundColor: Colors.background,
  },
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  greeting: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.white,
  },
  subGreeting: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.2)',
    position: 'relative',
  },
  iconText: {
    fontSize: 18,
  },
  notificationBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.background,
  },
  badgeText: {
    color: Colors.white,
    fontSize: 10,
    fontWeight: '700',
  },

  // ==========================================
  // BARRE DE RECHERCHE
  // ==========================================
  searchBarContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.2)',
    gap: 10,
  },
  searchPlaceholder: {
    fontSize: 15,
    color: Colors.textSecondary,
    flex: 1,
  },

  // ==========================================
  // SECTION GÉNÉRIQUE
  // ==========================================
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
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
  horizontalList: {
    paddingLeft: 20,
    paddingRight: 8,
  },

  // ==========================================
  // CARTE "CONTINUER À APPRENDRE"
  // ==========================================
  continuingCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    width: width * 0.7,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.2)',
  },
  continuingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  continuingCategory: {
    fontSize: 12,
    color: Colors.primary,
    fontWeight: '600',
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  continuingChapter: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  continuingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: 12,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  progressText: {
    fontSize: 14,
    color: Colors.white,
    fontWeight: '600',
  },
  continuingTime: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 12,
  },
  resumeButton: {
    backgroundColor: Colors.primary,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    alignSelf: 'flex-start',
  },
  resumeButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },

  // ==========================================
  // CARTE "RECOMMANDÉ"
  // ==========================================
  recommendedCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    marginRight: 12,
    width: width * 0.6,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.2)',
    overflow: 'hidden',
  },
  recommendedImagePlaceholder: {
    width: '100%',
    height: 120,
    backgroundColor: 'rgba(34, 197, 94, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  recommendedImageText: {
    fontSize: 40,
  },
  recommendedContent: {
    padding: 12,
  },
  recommendedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  recommendedTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
    flex: 1,
  },
  favoriteButton: {
    padding: 4,
    marginLeft: 8,
  },
  favoriteIcon: {
    fontSize: 20,
    color: Colors.textSecondary,
  },
  favoriteIconActive: {
    color: Colors.primary,
  },
  recommendedChapter: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  recommendedInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  recommendedRating: {
    fontSize: 13,
    color: Colors.white,
  },
  recommendedStudents: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  recommendedDuration: {
    fontSize: 13,
    color: Colors.textSecondary,
  },

  // ==========================================
  // CATÉGORIES
  // ==========================================
  categoryCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.2)',
    minWidth: 80,
  },
  categoryIcon: {
    fontSize: 28,
    marginBottom: 6,
  },
  categoryName: {
    fontSize: 13,
    color: Colors.white,
    fontWeight: '500',
    textAlign: 'center',
  },

  // ==========================================
  // PARCOURS D'APPRENTISSAGE
  // ==========================================
  learningPathCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    width: width * 0.75,
    borderWidth: 1,
    borderColor: 'rgba(34, 197, 94, 0.2)',
  },
  learningPathTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
    marginBottom: 6,
  },
  learningPathChapter: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 12,
    lineHeight: 20,
  },
  learningPathInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  learningPathStudents: {
    fontSize: 13,
    color: Colors.primary,
  },
  learningPathDuration: {
    fontSize: 13,
    color: Colors.textSecondary,
  },

  bottomSpacer: {
    height: 80,
  },
});