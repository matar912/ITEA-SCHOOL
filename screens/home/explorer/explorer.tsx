// screens/home/explorer/explorer.tsx
// ============================================
// PAGE EXPLORER
// ============================================
// Affiche :
// - Barre de recherche
// - Catégories populaires
// - Cours populaires
// - Recommandés pour vous
// - Barre de navigation en bas
// ============================================

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  Dimensions,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import BottomNavigation, { TabId } from '../../../components/BottomNavigation';
import { Colors } from '../../../styles/themes';

const { width } = Dimensions.get('window');

// ============================================
// PROPS DU COMPOSANT
// ============================================
type Props = {
  onNavigateToHome?: () => void;
  onNavigateToCourses?: () => void;
  onNavigateToProfil?: () => void;
  onNavigateToFavoris?: () => void;
  onNavigateToCertificats?: () => void;
  onNavigateToNotifications?: () => void;
  onNavigateToSearch?: () => void;
  onRecherchePress?: () => void;
  onCoursePress?: (courseId: string) => void;
  onCategoryPress?: (categoryId: string) => void;
};

// ============================================
// DONNÉES
// ============================================
const categories = [
  { id: '1', name: 'Développement', icon: '💻' },
  { id: '2', name: 'Design', icon: '🎨' },
  { id: '3', name: 'Marketing', icon: '📊' },
  { id: '4', name: 'Business', icon: '💼' },
  { id: '5', name: 'Data Science', icon: '📈' },
];

const popularCourses = [
  {
    id: '1',
    title: 'JavaScript Moderne',
    subtitle: 'De débutant à avancé',
    rating: 4.8,
    students: 2450,
    level: 'Intermédiaire',
    duration: '12h 45m',
    progress: 65,
    icon: 'JS',
    bgColor: '#1a2744',
    tagColor: '#F0DB4F',
  },
  {
    id: '2',
    title: 'Python pour tous',
    subtitle: 'Les bases de Python',
    rating: 4.9,
    students: 3125,
    level: 'Débutant',
    duration: '15h 20m',
    progress: 40,
    icon: '🐍',
    bgColor: '#1a2e1a',
    tagColor: '#4B8BBE',
  },
  {
    id: '3',
    title: 'UI/UX Design',
    subtitle: 'Design Thinking',
    rating: 4.7,
    students: 1890,
    level: 'Intermédiaire',
    duration: '10h 30m',
    progress: 20,
    icon: '🎨',
    bgColor: '#1a1a2e',
    tagColor: '#A78BFA',
  },
];

const recommendedCourses = [
  {
    id: '4',
    title: 'Data Science',
    subtitle: 'Analyse et visualisation de données',
    rating: 4.7,
    students: 2100,
    level: 'Avancé',
    duration: '18h 40m',
    progress: 75,
    icon: '📊',
    bgColor: '#1a2e2e',
    tagColor: '#34D399',
  },
  {
    id: '5',
    title: 'Développement Web',
    subtitle: 'HTML, CSS, JavaScript',
    rating: 4.6,
    students: 1750,
    level: 'Intermédiaire',
    duration: '20h 15m',
    progress: 50,
    icon: '🌐',
    bgColor: '#2e1a2e',
    tagColor: '#60A5FA',
  },
  {
    id: '6',
    title: 'Marketing Digital',
    subtitle: 'Stratégies et outils',
    rating: 4.5,
    students: 980,
    level: 'Débutant',
    duration: '8h 30m',
    progress: 30,
    icon: '📣',
    bgColor: '#2e2e1a',
    tagColor: '#F59E0B',
  },
];

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function ExplorerScreen({ 
  onNavigateToHome, 
  onNavigateToCourses, 
  onNavigateToProfil,
  onNavigateToFavoris,
  onNavigateToCertificats,
  onNavigateToNotifications,
  onNavigateToSearch,
  onRecherchePress,
  onCoursePress,
  onCategoryPress,
}: Props) {
  const [activeTab, setActiveTab] = useState<TabId>('explore');
  const [searchText, setSearchText] = useState('');
  const [isFilterVisible, setIsFilterVisible] = useState(false);

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    switch(tab) {
      case 'home': onNavigateToHome?.(); break;
      case 'explore': break;
      case 'courses': onNavigateToCourses?.(); break;
      case 'favorites': onNavigateToFavoris?.(); break;
      case 'profile': onNavigateToProfil?.(); break;
    }
  };

  // ==========================================
  // RENDU DES CATÉGORIES
  // ==========================================
  const renderCategory = ({ item }: { item: typeof categories[0] }) => (
    <TouchableOpacity 
      style={styles.categoryCard}
      onPress={() => onCategoryPress?.(item.id)}
    >
      <Text style={styles.categoryIcon}>{item.icon}</Text>
      <Text style={styles.categoryName}>{item.name}</Text>
    </TouchableOpacity>
  );

  // ==========================================
  // RENDU DES COURS
  // ==========================================
  const renderCourseCard = ({ item }: { item: typeof popularCourses[0] }) => (
    <TouchableOpacity 
      style={styles.courseCard}
      onPress={() => onCoursePress?.(item.id)}
    >
      <View style={[styles.courseThumb, { backgroundColor: item.bgColor }]}>
        <View style={[styles.courseTag, { backgroundColor: item.tagColor }]}>
          <Text style={styles.courseTagText}>{item.icon}</Text>
        </View>
        <View style={styles.courseProgressOverlay}>
          <View style={styles.courseProgressBar}>
            <View style={[styles.courseProgressFill, { width: `${item.progress}%` }]} />
          </View>
          <Text style={styles.courseProgressText}>{item.progress}%</Text>
        </View>
      </View>
      <View style={styles.courseContent}>
        <Text style={styles.courseTitle}>{item.title}</Text>
        <Text style={styles.courseSubtitle}>{item.subtitle}</Text>
        <View style={styles.courseInfoRow}>
          <View style={styles.courseRating}>
            <Text style={styles.courseRatingStar}>★</Text>
            <Text style={styles.courseRatingText}>{item.rating}</Text>
            <Text style={styles.courseStudents}>({item.students.toLocaleString()})</Text>
          </View>
        </View>
        <View style={styles.courseDetails}>
          <View style={styles.courseDetailItem}>
            <Text style={styles.courseDetailIcon}>📊</Text>
            <Text style={styles.courseDetailText}>{item.level}</Text>
          </View>
          <View style={styles.courseDetailItem}>
            <Text style={styles.courseDetailIcon}>📅</Text>
            <Text style={styles.courseDetailText}>{item.duration}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  // ==========================================
  // RENDU PRINCIPAL
  // ==========================================
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* ==========================================
        EN-TÊTE
        ========================================== */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Explorer</Text>
        </View>

        {/* ==========================================
        BARRE DE RECHERCHE
        ========================================== */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <TouchableOpacity 
              onPress={onNavigateToSearch || onRecherchePress} 
              style={styles.searchButton}
            >
              <Feather name="search" size={18} color={Colors.textSecondary} />
            </TouchableOpacity>
            <TextInput
              style={styles.searchInput}
              placeholder="Rechercher un cours..."
              placeholderTextColor={Colors.textSecondary}
              value={searchText}
              onChangeText={setSearchText}
              onSubmitEditing={() => {
                if (searchText.trim()) {
                  onNavigateToSearch?.();
                }
              }}
              returnKeyType="search"
            />
            <TouchableOpacity onPress={() => setIsFilterVisible(true)}>
              <Feather name="sliders" size={18} color={Colors.white} />
            </TouchableOpacity>
          </View>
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
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* ==========================================
        SECTION : COURS POPULAIRES
        ========================================== */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Cours populaires</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>Voir tout</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.coursesGrid}>
            {popularCourses.map((course) => (
              <View key={course.id}>
                {renderCourseCard({ item: course })}
              </View>
            ))}
          </View>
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
          <View style={styles.coursesGrid}>
            {recommendedCourses.map((course) => (
              <View key={course.id}>
                {renderCourseCard({ item: course })}
              </View>
            ))}
          </View>
        </View>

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
  scrollContent: {
    paddingBottom: 80,
  },

  // ==========================================
  // EN-TÊTE
  // ==========================================
  header: {
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 16,
    backgroundColor: Colors.background,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.white,
  },

  // ==========================================
  // BARRE DE RECHERCHE
  // ==========================================
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.12)',
    gap: 10,
  },
  searchButton: {
    padding: 4,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: Colors.white,
    padding: 0,
  },

  // ==========================================
  // SECTION GÉNÉRIQUE
  // ==========================================
  section: {
    paddingHorizontal: 20,
    marginBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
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
  // CATÉGORIES
  // ==========================================
  categoriesList: {
    gap: 10,
  },
  categoryCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.1)',
    minWidth: 80,
    marginRight: 10,
  },
  categoryIcon: {
    fontSize: 24,
    marginBottom: 4,
  },
  categoryName: {
    fontSize: 12,
    color: Colors.white,
    fontWeight: '500',
    textAlign: 'center',
  },

  // ==========================================
  // COURS
  // ==========================================
  coursesGrid: {
    gap: 14,
  },
  courseCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.08)',
  },
  courseThumb: {
    height: 100,
    padding: 12,
    position: 'relative',
  },
  courseTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  courseTagText: {
    fontSize: 14,
    fontWeight: '700',
  },
  courseProgressOverlay: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  courseProgressBar: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  courseProgressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  courseProgressText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.white,
  },
  courseContent: {
    padding: 14,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: 2,
  },
  courseSubtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginBottom: 8,
  },
  courseInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  courseRating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  courseRatingStar: {
    fontSize: 14,
    color: '#F59E0B',
  },
  courseRatingText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
  },
  courseStudents: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  courseDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  courseDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  courseDetailIcon: {
    fontSize: 12,
  },
  courseDetailText: {
    fontSize: 12,
    color: Colors.textSecondary,
  },

  bottomSpacer: {
    height: 20,
  },
});