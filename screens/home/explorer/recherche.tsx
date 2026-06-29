// screens/home/explorer/recherche.tsx
// ============================================
// PAGE RECHERCHE - Résultats de recherche
// ============================================
// Affiche :
// - En-tête avec retour et titre
// - Barre de recherche
// - Recherches populaires
// - Catégories
// - Résultats de recherche
// - Filtres
// ============================================

import { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Colors } from '../../../styles/themes';
import BottomNavigation, { TabId } from '../../../components/BottomNavigation';

// ============================================
// DONNÉES
// ============================================
const popularSearches = [
  { id: '1', label: 'JavaScript', icon: '📈' },
  { id: '2', label: 'React', icon: '⚛️' },
  { id: '3', label: 'Node.js', icon: '🟢' },
  { id: '4', label: 'TypeScript', icon: 'TS' },
  { id: '5', label: 'Python', icon: '🐍' },
];

const categories = [
  { id: '1', label: 'Développement', count: 128, icon: 'code' as const, iconColor: Colors.primary, iconBg: 'rgba(34,197,94,0.12)' },
  { id: '2', label: 'Web', count: 96, icon: 'monitor' as const, iconColor: '#A855F7', iconBg: 'rgba(168,85,247,0.12)' },
  { id: '3', label: 'Mobile', count: 72, icon: 'smartphone' as const, iconColor: '#3B82F6', iconBg: 'rgba(59,130,246,0.12)' },
  { id: '4', label: 'Backend', count: 64, icon: 'database' as const, iconColor: '#F97316', iconBg: 'rgba(249,115,22,0.12)' },
  { id: '5', label: 'Data Science', count: 53, icon: 'bar-chart-2' as const, iconColor: '#EAB308', iconBg: 'rgba(234,179,8,0.12)' },
];

type CourseResult = {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: string;
  levelColor: string;
  rating: number;
  reviews: string;
  learners: string;
  price: 'Gratuit' | 'Premium';
  priceColor: string;
  tag: string;
  tagBg: string;
};

const searchResults: CourseResult[] = [
  {
    id: '1',
    title: 'JavaScript Moderne : De débutant à expert',
    description: 'Maîtrisez JavaScript avec les concepts modernes (ES6+) et les bonnes pratiques.',
    duration: '6h 45m',
    level: 'Intermédiaire',
    levelColor: Colors.primary,
    rating: 4.9,
    reviews: '2,430',
    learners: '12.4k',
    price: 'Gratuit',
    priceColor: Colors.primary,
    tag: 'JS',
    tagBg: 'rgba(34,197,94,0.12)',
  },
  {
    id: '2',
    title: 'Les fondamentaux de JavaScript',
    description: 'Apprenez les bases de JavaScript pas à pas avec des exemples pratiques.',
    duration: '4h 20m',
    level: 'Débutant',
    levelColor: '#3B82F6',
    rating: 4.8,
    reviews: '1,890',
    learners: '8.7k',
    price: 'Gratuit',
    priceColor: Colors.primary,
    tag: 'JS',
    tagBg: 'rgba(234,179,8,0.15)',
  },
  {
    id: '3',
    title: 'JavaScript Avancé : Concepts et patterns',
    description: 'Approfondissez vos connaissances avec les design patterns et concepts avancés.',
    duration: '7h 10m',
    level: 'Avancé',
    levelColor: '#A855F7',
    rating: 4.9,
    reviews: '1,320',
    learners: '6.2k',
    price: 'Premium',
    priceColor: '#A855F7',
    tag: '{}',
    tagBg: 'rgba(168,85,247,0.15)',
  },
  {
    id: '4',
    title: 'JavaScript pour le Web : Projets pratiques',
    description: 'Réalisez 10 projets concrets pour renforcer vos compétences en JavaScript.',
    duration: '3h 30m',
    level: 'Intermédiaire',
    levelColor: Colors.primary,
    rating: 4.7,
    reviews: '980',
    learners: '4.1k',
    price: 'Gratuit',
    priceColor: Colors.primary,
    tag: 'JS',
    tagBg: 'rgba(59,130,246,0.15)',
  },
];

// ============================================
// PROPS
// ============================================
type Props = {
  onBack?: () => void;
  onCoursePress?: (id: string) => void;
  onCategoryPress?: (id: string) => void;
  onSearch?: (query: string) => void;
  onApplyFilters?: (filters: any) => void;
  onNavigateToHome?: () => void;
  onNavigateToCourses?: () => void;
  onNavigateToProfil?: () => void;
  onNavigateToFavoris?: () => void;
  onNavigateToNotifications?: () => void;
};

// ============================================
// COMPOSANT : CARTE RÉSULTAT
// ============================================
function CourseResultCard({
  course,
  onPress,
  onBookmark,
}: {
  course: CourseResult;
  onPress?: () => void;
  onBookmark?: () => void;
}) {
  return (
    <Pressable style={styles.resultCard} onPress={onPress}>
      <View style={[styles.resultThumb, { backgroundColor: course.tagBg }]}>
        <Text style={[styles.resultThumbText, { color: course.levelColor }]}>{course.tag}</Text>
        <Text style={styles.resultDuration}>{course.duration}</Text>
      </View>
      <View style={styles.resultInfo}>
        <Text style={styles.resultTitle} numberOfLines={2}>{course.title}</Text>
        <Text style={styles.resultDesc} numberOfLines={2}>{course.description}</Text>
        <View style={styles.resultMeta}>
          <View style={[styles.levelChip, { borderColor: course.levelColor }]}>
            <Text style={[styles.levelText, { color: course.levelColor }]}>{course.level}</Text>
          </View>
          <Feather name="star" size={11} color="#EAB308" />
          <Text style={styles.ratingText}>{course.rating} ({course.reviews})</Text>
          <Feather name="users" size={11} color={Colors.textSecondary} />
          <Text style={styles.learnersText}>{course.learners}</Text>
          <Text style={[styles.priceText, { color: course.priceColor }]}>{course.price}</Text>
        </View>
      </View>
      <Pressable style={styles.bookmarkBtn} onPress={onBookmark}>
        <Feather name="bookmark" size={16} color={Colors.textSecondary} />
      </Pressable>
    </Pressable>
  );
}

// ============================================
// COMPOSANT PRINCIPAL
// ============================================
export default function RechercheScreen({
  onBack,
  onCoursePress,
  onCategoryPress,
  onSearch,
  onApplyFilters,
  onNavigateToHome,
  onNavigateToCourses,
  onNavigateToProfil,
  onNavigateToFavoris,
  onNavigateToNotifications,
}: Props) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<TabId>('explore');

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

  const handleSearch = () => {
    if (searchQuery.trim()) {
      onSearch?.(searchQuery);
      // Ici tu peux filtrer les résultats ou naviguer vers Explorer avec la recherche
    }
  };

  return (
    <View style={styles.container}>
      {/* ==========================================
      EN-TÊTE AVEC RETOUR
      ========================================== */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={onBack}>
          <Feather name="chevron-left" size={24} color={Colors.white} />
        </Pressable>
        <Text style={styles.headerTitle}>Recherche</Text>
        <Pressable style={styles.filtersBtn}>
          <Feather name="sliders" size={14} color={Colors.primary} />
          <Text style={styles.filtersBtnText}>Filtres</Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* ==========================================
        BARRE DE RECHERCHE
        ========================================== */}
        <View style={styles.searchBar}>
          <Feather name="search" size={18} color={Colors.textSecondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Rechercher un cours, un sujet..."
            placeholderTextColor={Colors.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
            autoFocus={true}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery('')}>
              <Feather name="x" size={18} color={Colors.textSecondary} />
            </Pressable>
          )}
        </View>

        {/* ==========================================
        RECHERCHES POPULAIRES
        ========================================== */}
        <Text style={styles.sectionTitle}>Recherches populaires</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.popularRow}
        >
          {popularSearches.map((item) => (
            <Pressable
              key={item.id}
              style={styles.popularChip}
              onPress={() => {
                setSearchQuery(item.label);
                onSearch?.(item.label);
              }}
            >
              <Text style={styles.popularIcon}>{item.icon}</Text>
              <Text style={styles.popularLabel}>{item.label}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* ==========================================
        CATÉGORIES
        ========================================== */}
        <View style={styles.catHeader}>
          <Text style={styles.sectionTitle}>Catégories</Text>
          <Pressable>
            <Text style={styles.seeAll}>Voir tout &gt;</Text>
          </Pressable>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesRow}
        >
          {categories.map((cat) => (
            <Pressable
              key={cat.id}
              style={styles.catCard}
              onPress={() => onCategoryPress?.(cat.id)}
            >
              <View style={[styles.catIcon, { backgroundColor: cat.iconBg }]}>
                <Feather name={cat.icon} size={22} color={cat.iconColor} />
              </View>
              <Text style={styles.catLabel}>{cat.label}</Text>
              <Text style={styles.catCount}>{cat.count} cours</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* ==========================================
        RÉSULTATS
        ========================================== */}
        <View style={styles.resultsHeader}>
          <View>
            <Text style={styles.resultsTitle}>
              Résultats pour{' '}
              <Text style={{ color: Colors.primary }}>
                {searchQuery || '...'}
              </Text>
            </Text>
            <Text style={styles.resultsCount}>{searchResults.length} résultats trouvés</Text>
          </View>
          <Pressable style={styles.sortBtn}>
            <Text style={styles.sortBtnText}>Pertinence</Text>
            <Feather name="chevron-down" size={13} color={Colors.white} />
          </Pressable>
        </View>

        {searchResults.map((course) => (
          <CourseResultCard
            key={course.id}
            course={course}
            onPress={() => onCoursePress?.(course.id)}
          />
        ))}

        {/* ==========================================
        BANNIÈRE "PAS TROUVÉ"
        ========================================== */}
        <View style={styles.notFoundBanner}>
          <View style={styles.notFoundIcon}>
            <Text style={{ fontSize: 26 }}>🔍</Text>
          </View>
          <View style={styles.notFoundInfo}>
            <Text style={styles.notFoundTitle}>Vous ne trouvez pas ce que vous cherchez ?</Text>
            <Text style={styles.notFoundSub}>
              Parcourez tous nos cours ou faites une demande de sujet.
            </Text>
          </View>
          <Pressable style={styles.notFoundBtn}>
            <Text style={styles.notFoundBtnText}>Voir tous les cours</Text>
            <Feather name="chevron-right" size={13} color={Colors.white} />
          </Pressable>
        </View>

        <View style={{ height: 20 }} />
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
  container: { flex: 1, backgroundColor: Colors.background },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.white,
  },
  filtersBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderWidth: 1,
    borderColor: Colors.primary,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  filtersBtnText: {
    color: Colors.primary,
    fontSize: 12,
    fontWeight: '600',
  },

  scrollContent: { paddingHorizontal: 20, paddingBottom: 20 },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 50,
    marginBottom: 20,
  },
  searchInput: { flex: 1, color: Colors.white, fontSize: 14 },

  sectionTitle: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  seeAll: {
    color: Colors.primary,
    fontSize: 13,
    fontWeight: '600',
  },

  popularRow: { gap: 8, paddingBottom: 20 },
  popularChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  popularIcon: { fontSize: 14 },
  popularLabel: { color: Colors.white, fontSize: 13, fontWeight: '600' },

  catHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoriesRow: { gap: 10, paddingBottom: 20 },
  catCard: {
    width: 100,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 14,
    padding: 12,
    alignItems: 'center',
    gap: 6,
  },
  catIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  catLabel: { color: Colors.white, fontSize: 12, fontWeight: '700', textAlign: 'center' },
  catCount: { color: Colors.textSecondary, fontSize: 10 },

  resultsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 14,
  },
  resultsTitle: { color: Colors.white, fontSize: 16, fontWeight: '700' },
  resultsCount: { color: Colors.textSecondary, fontSize: 12, marginTop: 2 },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  sortBtnText: { color: Colors.white, fontSize: 12 },

  resultCard: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  resultThumb: {
    width: 80,
    height: 80,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  resultThumbText: { fontSize: 20, fontWeight: '900' },
  resultDuration: { color: Colors.white, fontSize: 10, fontWeight: '600' },
  resultInfo: { flex: 1 },
  resultTitle: { color: Colors.white, fontSize: 13, fontWeight: '700', marginBottom: 4 },
  resultDesc: { color: Colors.textSecondary, fontSize: 11, lineHeight: 16, marginBottom: 7 },
  resultMeta: { flexDirection: 'row', alignItems: 'center', gap: 5, flexWrap: 'wrap' },
  levelChip: { borderWidth: 1, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 2 },
  levelText: { fontSize: 10, fontWeight: '600' },
  ratingText: { color: Colors.textSecondary, fontSize: 10 },
  learnersText: { color: Colors.textSecondary, fontSize: 10 },
  priceText: { fontSize: 11, fontWeight: '700' },
  bookmarkBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  notFoundBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(34,197,94,0.06)',
    borderWidth: 1,
    borderColor: 'rgba(34,197,94,0.15)',
    borderRadius: 16,
    padding: 14,
    marginTop: 6,
  },
  notFoundIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(34,197,94,0.10)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notFoundInfo: { flex: 1 },
  notFoundTitle: { color: Colors.white, fontSize: 12, fontWeight: '700', marginBottom: 3 },
  notFoundSub: { color: Colors.textSecondary, fontSize: 11, lineHeight: 15 },
  notFoundBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: Colors.primary,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  notFoundBtnText: { color: Colors.white, fontSize: 11, fontWeight: '700' },
});